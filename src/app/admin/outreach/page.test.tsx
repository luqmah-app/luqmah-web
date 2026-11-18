import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "@/lib/api";
import OutreachPage from "./page";

const apiFetch = vi.fn();
vi.mock("@/lib/api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/api")>()),
  apiFetch: (...a: unknown[]) => apiFetch(...a),
}));
let role = "ADMIN";
vi.mock("@/lib/auth", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/auth")>()),
  useAuth: () => ({ token: "tok", me: { role } }),
}));

const pending = [
  { productId: 4, productName: "Gummy Bears", company: "Sweet Co", barcode: "123", manufacturerEmail: "a@sweet.co" },
  { productId: 5, productName: "Jelly", company: "Jam Inc", barcode: "456", manufacturerEmail: "b@jam.co" },
];
const companies = [
  {
    company: "Sweet Co",
    productCount: 2,
    products: [
      { productId: 14, productName: "Fruit Gummies", barcode: "1" },
      { productId: 15, productName: "Lollipop", barcode: "2" },
    ],
  },
  { company: "Jam Inc", productCount: 1, products: [{ productId: 16, productName: "Marmalade", barcode: "3" }] },
];
const noReply = [
  { productId: 24, productName: "Wafers", company: "Crunch Co", manufacturerEmail: "c@crunch.co", sentAt: "2026-11-03T12:00:00Z", daysWaiting: 21 },
];

let lists: Record<string, unknown>;
function serve(over: Record<string, unknown> = {}) {
  lists = {
    "/api/admin/outreach/pending": pending,
    "/api/admin/outreach/missing-contact": companies,
    "/api/admin/outreach/no-reply": noReply,
    ...over,
  };
  apiFetch.mockImplementation(async (path: string) => {
    if (path in lists) return lists[path];
    return "ok";
  });
}

const tab = (name: RegExp) => within(screen.getByRole("group", { name: "Outreach lists" })).getByRole("button", { name });
const calls = (path: string) => apiFetch.mock.calls.filter((c) => c[0] === path);

beforeEach(() => {
  apiFetch.mockReset();
  role = "ADMIN";
});

describe("OutreachPage tabs", () => {
  it("shows three tabs with counts for an admin, Ready to send first", async () => {
    serve();
    render(<OutreachPage />);
    expect(await screen.findByText("Gummy Bears")).toBeInTheDocument();
    await waitFor(() => expect(tab(/No reply/)).toHaveTextContent("1"));
    expect(tab(/Ready to send/)).toHaveTextContent("2");
    expect(tab(/Missing contact/)).toHaveTextContent("2");
    expect(tab(/Ready to send/)).toHaveAttribute("aria-pressed", "true");
  });

  it("hides No reply from a scholar and never fetches it", async () => {
    role = "SCHOLAR";
    serve();
    render(<OutreachPage />);
    await screen.findByText("Gummy Bears");
    const group = screen.getByRole("group", { name: "Outreach lists" });
    expect(within(group).getAllByRole("button")).toHaveLength(2);
    expect(within(group).queryByRole("button", { name: /No reply/ })).toBeNull();
    expect(calls("/api/admin/outreach/no-reply")).toHaveLength(0);
  });
});

describe("Ready to send", () => {
  it("sends the email with resend=false and removes the row", async () => {
    serve();
    render(<OutreachPage />);
    await screen.findByText("Gummy Bears");
    await userEvent.click(screen.getAllByRole("button", { name: "Send email" })[0]);
    expect(apiFetch).toHaveBeenLastCalledWith("/api/products/4/send-manufacturer-email", {
      token: "tok",
      method: "POST",
      query: { resend: false },
    });
    await waitFor(() => expect(screen.queryByText("Gummy Bears")).toBeNull());
    expect(screen.getByText("Jelly")).toBeInTheDocument();
    expect(tab(/Ready to send/)).toHaveTextContent("1");
  });

  it("shows Email failed to send on 502 and keeps the row", async () => {
    serve();
    render(<OutreachPage />);
    await screen.findByText("Gummy Bears");
    apiFetch.mockRejectedValueOnce(new ApiError(502, "boom"));
    await userEvent.click(screen.getAllByRole("button", { name: "Send email" })[0]);
    expect(await screen.findByRole("alert")).toHaveTextContent("Email failed to send");
    expect(screen.getByText("Gummy Bears")).toBeInTheDocument();
  });

  it("links product names to the product page", async () => {
    serve();
    render(<OutreachPage />);
    expect((await screen.findByText("Jelly")).closest("a")).toHaveAttribute("href", "/admin/products/5");
  });

  it("shows Nothing waiting when empty", async () => {
    serve({ "/api/admin/outreach/pending": [] });
    render(<OutreachPage />);
    expect(await screen.findByText("Nothing waiting")).toBeInTheDocument();
  });
});

describe("Missing contact", () => {
  async function open() {
    serve();
    render(<OutreachPage />);
    await screen.findByText("Gummy Bears");
    await userEvent.click(tab(/Missing contact/));
    return (await screen.findByText("Fruit Gummies")).closest("li")!;
  }

  it("lists companies in API order with counts", async () => {
    await open();
    const heads = screen.getAllByRole("heading", { level: 2 });
    expect(heads.map((h) => h.textContent)).toEqual(["Sweet Co", "Jam Inc"]);
    expect(screen.getByText("2 doubtful products")).toBeInTheDocument();
    expect(screen.getByText("1 doubtful product")).toBeInTheDocument();
  });

  it("saves an email for one product", async () => {
    const row = await open();
    await userEvent.type(within(row).getByLabelText("Manufacturer email"), "x@sweet.co");
    await userEvent.click(within(row).getByRole("button", { name: "Save" }));
    expect(apiFetch).toHaveBeenLastCalledWith("/api/products/14/manufacturer-email", {
      token: "tok",
      method: "PATCH",
      query: { email: "x@sweet.co", saveForCompany: undefined },
    });
    await waitFor(() => expect(screen.queryByText("Fruit Gummies")).toBeNull());
    expect(screen.getByText("1 doubtful product", { selector: "section:first-child p" })).toBeInTheDocument();
  });

  it("sends saveForCompany when Use for every product is checked", async () => {
    const row = await open();
    await userEvent.type(within(row).getByLabelText("Manufacturer email"), "x@sweet.co");
    await userEvent.click(within(row).getByLabelText("Use for every product from this company"));
    await userEvent.click(within(row).getByRole("button", { name: "Save" }));
    expect(apiFetch).toHaveBeenLastCalledWith("/api/products/14/manufacturer-email", {
      token: "tok",
      method: "PATCH",
      query: { email: "x@sweet.co", saveForCompany: "Sweet Co" },
    });
  });

  it("does not call the API for an invalid email", async () => {
    const row = await open();
    const before = apiFetch.mock.calls.length;
    await userEvent.type(within(row).getByLabelText("Manufacturer email"), "nope");
    await userEvent.click(within(row).getByRole("button", { name: "Save" }));
    expect(within(row).getByText("Enter a valid email address.")).toBeInTheDocument();
    expect(apiFetch.mock.calls.length).toBe(before);
  });
});

describe("No reply", () => {
  async function open() {
    serve();
    render(<OutreachPage />);
    await screen.findByText("Gummy Bears");
    await userEvent.click(tab(/No reply/));
    await screen.findByText("Wafers");
  }

  it("shows the email, sent date, days waiting and the footer note", async () => {
    await open();
    expect(screen.getByText("c@crunch.co")).toBeInTheDocument();
    expect(screen.getByText("Nov 3, 2026")).toBeInTheDocument();
    expect(screen.getByText("21 days")).toBeInTheDocument();
    expect(screen.getByText(/Resending restarts the 7-day clock/)).toBeInTheDocument();
  });

  it("resends with resend=true and removes the row", async () => {
    await open();
    await userEvent.click(screen.getByRole("button", { name: "Resend" }));
    await userEvent.click(screen.getByRole("button", { name: "Yes, resend" }));
    expect(apiFetch).toHaveBeenLastCalledWith("/api/products/24/send-manufacturer-email", {
      token: "tok",
      method: "POST",
      query: { resend: true },
    });
    await waitFor(() => expect(screen.queryByText("Wafers")).toBeNull());
    expect(screen.getByText("Nothing waiting")).toBeInTheDocument();
  });

  it("asks before resending, and Cancel calls nothing", async () => {
    await open();
    const before = apiFetch.mock.calls.length;
    await userEvent.click(screen.getByRole("button", { name: "Resend" }));
    expect(screen.getByText("Email c@crunch.co again?")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(apiFetch.mock.calls.length).toBe(before);
    expect(screen.getByRole("button", { name: "Resend" })).toBeInTheDocument();
  });

  it("keeps the row and shows the error when the resend fails", async () => {
    await open();
    apiFetch.mockRejectedValueOnce(new ApiError(502, "bad gateway"));
    await userEvent.click(screen.getByRole("button", { name: "Resend" }));
    await userEvent.click(screen.getByRole("button", { name: "Yes, resend" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Email failed to send");
    expect(screen.getByText("Wafers")).toBeInTheDocument();
  });
});

it("falls back when product name and company are null", async () => {
  serve({
    "/api/admin/outreach/pending": [
      { ...pending[0], productName: null, company: null },
    ],
  });
  render(<OutreachPage />);
  expect(await screen.findByText("Unnamed product")).toBeInTheDocument();
  expect(screen.getByText("Unknown company")).toBeInTheDocument();
});
