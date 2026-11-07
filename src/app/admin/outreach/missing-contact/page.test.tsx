import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import MissingContactPage from "./page";

const apiFetch = vi.fn();
vi.mock("@/lib/api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/api")>()),
  apiFetch: (...a: unknown[]) => apiFetch(...a),
}));
vi.mock("@/lib/auth", () => ({ useAuth: () => ({ token: "tok" }) }));

const companies = [
  {
    company: "Sweet Co",
    productCount: 2,
    products: [
      { productId: 4, productName: "Gummy Bears", barcode: "1" },
      { productId: 5, productName: "Lollipop", barcode: "2" },
    ],
  },
  { company: "Jam Inc", productCount: 1, products: [{ productId: 6, productName: "Jelly", barcode: "3" }] },
];

beforeEach(() => apiFetch.mockReset());

describe("MissingContactPage", () => {
  it("lists companies in API order with counts", async () => {
    apiFetch.mockResolvedValueOnce(companies);
    render(<MissingContactPage />);
    const heads = await screen.findAllByRole("heading", { level: 2 });
    expect(heads.map((h) => h.textContent)).toEqual(["Sweet Co (2 products)", "Jam Inc (1 product)"]);
  });

  it("saves an email for one product", async () => {
    apiFetch.mockResolvedValueOnce(companies).mockResolvedValueOnce("ok");
    render(<MissingContactPage />);
    const row = (await screen.findByText("Gummy Bears")).closest("li")!;
    await userEvent.type(within(row).getByLabelText("Email"), "x@sweet.co");
    await userEvent.click(within(row).getByRole("button", { name: "Save" }));
    expect(apiFetch).toHaveBeenLastCalledWith("/api/products/4/manufacturer-email", {
      token: "tok",
      method: "PATCH",
      query: { email: "x@sweet.co", saveForCompany: undefined },
    });
    expect(screen.queryByText("Gummy Bears")).toBeNull();
  });

  it("sends saveForCompany when Use for all is checked", async () => {
    apiFetch.mockResolvedValueOnce(companies).mockResolvedValueOnce("ok");
    render(<MissingContactPage />);
    const row = (await screen.findByText("Gummy Bears")).closest("li")!;
    await userEvent.type(within(row).getByLabelText("Email"), "x@sweet.co");
    await userEvent.click(within(row).getByLabelText("Use for all Sweet Co products"));
    await userEvent.click(within(row).getByRole("button", { name: "Save" }));
    expect(apiFetch).toHaveBeenLastCalledWith("/api/products/4/manufacturer-email", {
      token: "tok",
      method: "PATCH",
      query: { email: "x@sweet.co", saveForCompany: "Sweet Co" },
    });
  });

  it("does not call the API for an invalid email", async () => {
    apiFetch.mockResolvedValueOnce(companies);
    render(<MissingContactPage />);
    const row = (await screen.findByText("Gummy Bears")).closest("li")!;
    await userEvent.type(within(row).getByLabelText("Email"), "nope");
    await userEvent.click(within(row).getByRole("button", { name: "Save" }));
    expect(apiFetch).toHaveBeenCalledTimes(1);
  });
});
