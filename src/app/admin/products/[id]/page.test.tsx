import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "@/lib/api";
import type { Product, VerdictHistoryEntry } from "@/lib/types";
import ProductPage from "./page";

const apiFetch = vi.fn();
vi.mock("@/lib/api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/api")>()),
  apiFetch: (...a: unknown[]) => apiFetch(...a),
}));
vi.mock("@/lib/auth", () => ({ useAuth: () => ({ token: "tok" }) }));
vi.mock("next/navigation", () => ({ useParams: () => ({ id: "9" }) }));

const product = (over: Partial<Product> = {}): Product => ({
  id: 9,
  barcode: "0123456789012",
  name: "Gummy Bears",
  company: "Sweet Co",
  manufacturerEmail: "qa@sweet.example",
  ingredients: "sugar, gelatin",
  status: "DOUBTFUL",
  verdictReason: "Gelatin source unknown",
  flaggedIngredients: ["gelatin"],
  disclaimers: ["May contain traces of pork"],
  reVerifying: false,
  dataSource: "OPEN_FOOD_FACTS",
  expiresAt: "2026-12-01T00:00:00",
  ...over,
});

const history: VerdictHistoryEntry[] = [
  { id: 2, previousStatus: "DOUBTFUL", newStatus: "HALAL", changedAt: "2026-02-03T12:00:00Z" },
];

function serve(p: Product = product()) {
  apiFetch.mockImplementation(async (path: string) => {
    if (path === "/api/products/9") return p;
    if (path === "/api/verdict/history/9") return history;
    return "ok";
  });
}

beforeEach(() => {
  apiFetch.mockReset();
});

describe("ProductPage", () => {
  it("shows the product details and the manufacturer email", async () => {
    serve(product({ reVerifying: true }));
    render(<ProductPage />);
    expect(await screen.findByRole("heading", { name: "Gummy Bears" })).toBeInTheDocument();
    expect(screen.getByText("Sweet Co")).toBeInTheDocument();
    expect(screen.getByText("0123456789012")).toBeInTheDocument();
    expect(screen.getByText("Gelatin source unknown")).toBeInTheDocument();
    expect(screen.getByText("gelatin")).toBeInTheDocument();
    expect(screen.getByText("May contain traces of pork")).toBeInTheDocument();
    expect(screen.getByText("qa@sweet.example")).toBeInTheDocument();
    expect(screen.getByText("Re-checking")).toBeInTheDocument();
    expect(screen.getAllByText("Doubtful").length).toBeGreaterThan(0);
    expect(screen.getByText("Note")).toBeInTheDocument();
    expect(screen.getByText(/Ingredients from Open Food Facts · Next re-check Dec 1, 2026/)).toBeInTheDocument();
  });

  it("falls back when the source, re-check date and lists are missing", async () => {
    serve(
      product({
        name: null as unknown as string,
        company: null as unknown as string,
        dataSource: null,
        expiresAt: null,
        verdictReason: null,
        flaggedIngredients: null as unknown as string[],
        disclaimers: null as unknown as string[],
      }),
    );
    render(<ProductPage />);
    expect(await screen.findByRole("heading", { name: "Unnamed product" })).toBeInTheDocument();
    expect(screen.getByText("Unknown company")).toBeInTheDocument();
    expect(screen.getByText("No reason recorded.")).toBeInTheDocument();
    expect(screen.getByText("Ingredients from an unknown source")).toBeInTheDocument();
    expect(screen.queryByText("Notes")).toBeNull();
  });

  it("hides the Re-checking badge when not re-verifying", async () => {
    serve();
    render(<ProductPage />);
    await screen.findByRole("heading", { name: "Gummy Bears" });
    expect(screen.queryByText("Re-checking")).toBeNull();
  });

  it("lists history with no changed-by column", async () => {
    serve();
    render(<ProductPage />);
    const table = await screen.findByRole("table");
    const headers = within(table).getAllByRole("columnheader").map((h) => h.textContent);
    expect(headers).toEqual(["Previous", "New", "Date"]);
    expect(within(table).getByText("Feb 3, 2026")).toBeInTheDocument();
  });

  it("requires a status and a reason before overriding", async () => {
    serve();
    const user = userEvent.setup();
    render(<ProductPage />);
    await screen.findByRole("heading", { name: "Gummy Bears" });
    await user.click(screen.getByRole("button", { name: "Override verdict" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Choose a status and enter a reason");
    expect(apiFetch.mock.calls.some((c) => c[1]?.method === "POST")).toBe(false);
  });

  it("offers only HALAL, DOUBTFUL and HARAM", async () => {
    serve();
    render(<ProductPage />);
    await screen.findByRole("heading", { name: "Gummy Bears" });
    const opts = within(screen.getByLabelText("New status")).getAllByRole("option");
    expect(opts.map((o) => o.textContent)).toEqual(["Choose status", "Halal", "Doubtful", "Haram"]);
    expect(opts.map((o) => o.getAttribute("value"))).toEqual(["", "HALAL", "DOUBTFUL", "HARAM"]);
  });

  it("posts the override then reloads product and history", async () => {
    serve();
    const user = userEvent.setup();
    render(<ProductPage />);
    await screen.findByRole("heading", { name: "Gummy Bears" });
    await user.selectOptions(screen.getByLabelText("New status"), "HARAM");
    await user.type(screen.getByLabelText("Reason"), "Pork gelatin confirmed");
    apiFetch.mockClear();
    await user.click(screen.getByRole("button", { name: "Override verdict" }));
    await waitFor(() =>
      expect(apiFetch).toHaveBeenCalledWith("/api/verdict/override/9", {
        token: "tok",
        method: "POST",
        query: { newStatus: "HARAM", reason: "Pork gelatin confirmed" },
      }),
    );
    await waitFor(() => {
      const paths = apiFetch.mock.calls.map((c) => c[0]);
      expect(paths).toContain("/api/products/9");
      expect(paths).toContain("/api/verdict/history/9");
    });
  });

  it("resets the status choice after a successful override", async () => {
    serve();
    const user = userEvent.setup();
    render(<ProductPage />);
    await screen.findByRole("heading", { name: "Gummy Bears" });
    await user.selectOptions(screen.getByLabelText("New status"), "HARAM");
    await user.type(screen.getByLabelText("Reason"), "Pork gelatin confirmed");
    await user.click(screen.getByRole("button", { name: "Override verdict" }));
    await waitFor(() => expect(screen.getByLabelText("New status")).toHaveValue(""));
    expect(screen.getByLabelText("Reason")).toHaveValue("");
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("shows Saved; reload failed, not an override error, when only the reload fails", async () => {
    serve();
    const user = userEvent.setup();
    render(<ProductPage />);
    await screen.findByRole("heading", { name: "Gummy Bears" });
    await user.selectOptions(screen.getByLabelText("New status"), "HARAM");
    await user.type(screen.getByLabelText("Reason"), "Pork gelatin confirmed");
    apiFetch.mockImplementation(async (path: string) => {
      if (path === "/api/verdict/override/9") return "ok";
      throw new TypeError("Failed to fetch");
    });
    await user.click(screen.getByRole("button", { name: "Override verdict" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Saved; reload failed");
    expect(screen.getAllByRole("alert")).toHaveLength(1);
    expect(screen.queryByText(/Could not reach the server/)).toBeNull();
    expect(screen.getByLabelText("New status")).toHaveValue("");
  });

  it("shows Product not found on 404", async () => {
    apiFetch.mockRejectedValue(new ApiError(404, "Product not found"));
    render(<ProductPage />);
    expect(await screen.findByText("Product not found")).toBeInTheDocument();
  });
});
