import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "@/lib/api";
import PendingPage from "./page";

const apiFetch = vi.fn();
vi.mock("@/lib/api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/api")>()),
  apiFetch: (...a: unknown[]) => apiFetch(...a),
}));
vi.mock("@/lib/auth", () => ({ useAuth: () => ({ token: "tok" }) }));

const rows = [
  { productId: 4, productName: "Gummy Bears", company: "Sweet Co", barcode: "123", manufacturerEmail: "a@sweet.co" },
  { productId: 5, productName: "Jelly", company: "Jam Inc", barcode: "456", manufacturerEmail: "b@jam.co" },
];

beforeEach(() => apiFetch.mockReset());

describe("PendingPage", () => {
  it("sends the email with resend=false and removes the row", async () => {
    apiFetch.mockResolvedValueOnce(rows).mockResolvedValueOnce("ok");
    render(<PendingPage />);
    await screen.findByText("Gummy Bears");
    await userEvent.click(screen.getAllByRole("button", { name: "Send email" })[0]);
    expect(apiFetch).toHaveBeenLastCalledWith("/api/products/4/send-manufacturer-email", {
      token: "tok",
      method: "POST",
      query: { resend: false },
    });
    expect(screen.queryByText("Gummy Bears")).toBeNull();
    expect(screen.getByText("Jelly")).toBeInTheDocument();
  });

  it("shows Email failed to send on 502 and keeps the row", async () => {
    apiFetch.mockResolvedValueOnce(rows).mockRejectedValueOnce(new ApiError(502, "boom"));
    render(<PendingPage />);
    await screen.findByText("Gummy Bears");
    await userEvent.click(screen.getAllByRole("button", { name: "Send email" })[0]);
    expect(await screen.findByRole("alert")).toHaveTextContent("Email failed to send");
    expect(screen.getByText("Gummy Bears")).toBeInTheDocument();
  });

  it("links product names to the product page", async () => {
    apiFetch.mockResolvedValueOnce(rows);
    render(<PendingPage />);
    expect((await screen.findByText("Jelly")).closest("a")).toHaveAttribute("href", "/admin/products/5");
  });
});
