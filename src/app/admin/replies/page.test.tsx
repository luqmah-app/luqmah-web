import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { PendingReply } from "@/lib/types";
import RepliesPage from "./page";

const apiFetch = vi.fn();
vi.mock("@/lib/api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/api")>()),
  apiFetch: (...a: unknown[]) => apiFetch(...a),
}));
vi.mock("@/lib/auth", () => ({ useAuth: () => ({ token: "tok" }) }));
const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push, replace: vi.fn() }) }));

const reply = (over: Partial<PendingReply> = {}): PendingReply => ({
  replyId: 5,
  productId: 9,
  productName: "Gummy Bears",
  company: "Sweet Co",
  currentStatus: "DOUBTFUL",
  subject: "Re: gelatin question",
  body: "Our gelatin is bovine and certified.\nRegards",
  receivedAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
  suggestedStatus: "HALAL",
  suggestedReason: "Bovine, certified",
  ...over,
});

beforeEach(() => {
  apiFetch.mockReset();
  push.mockReset();
});
afterEach(() => {
  vi.useRealTimers();
});

const cells = () => within(screen.getAllByRole("row")[1]).getAllByRole("cell");

describe("RepliesPage", () => {
  it("shows Loading, then the waking-up note after 5s, never an error", async () => {
    vi.useFakeTimers();
    apiFetch.mockReturnValue(new Promise(() => {}));
    render(<RepliesPage />);
    expect(screen.getByText("Loading")).toBeInTheDocument();
    expect(screen.queryByText(/waking up/)).toBeNull();
    await act(async () => {
      vi.advanceTimersByTime(5000);
    });
    expect(screen.getByText("The server is waking up, this can take a minute")).toBeInTheDocument();
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("shows Nothing waiting for an empty list", async () => {
    apiFetch.mockResolvedValue([]);
    render(<RepliesPage />);
    expect(await screen.findByText("Nothing waiting")).toBeInTheDocument();
    expect(apiFetch).toHaveBeenCalledWith("/api/admin/replies/pending", { token: "tok" });
  });

  it("shows an error message when the request fails", async () => {
    apiFetch.mockRejectedValue(new TypeError("Failed to fetch"));
    render(<RepliesPage />);
    expect(await screen.findByRole("alert")).toHaveTextContent("Could not reach the server");
  });

  it("shows a row per reply with pills, reason, time and a Review link", async () => {
    apiFetch.mockResolvedValue([reply()]);
    render(<RepliesPage />);
    expect(await screen.findByText("Gummy Bears")).toBeInTheDocument();
    const [product, current, suggests, received, action] = cells();
    expect(product).toHaveTextContent("Sweet Co");
    expect(current).toHaveTextContent("Doubtful");
    expect(suggests).toHaveTextContent("Halal");
    expect(suggests).toHaveTextContent("Bovine, certified");
    expect(received).toHaveTextContent("2 hours ago");
    expect(within(action).getByRole("link", { name: /Review/ })).toHaveAttribute(
      "href",
      "/admin/replies/5",
    );
    expect(screen.getByText(/AI suggestions can be wrong/)).toBeInTheDocument();
    // The reply body is read on the review page, not here.
    expect(screen.queryByText(/Our gelatin/)).toBeNull();
  });

  it.each([
    ["no suggestion", null],
    ["an UNKNOWN suggestion", "UNKNOWN" as const],
  ])("shows No suggestion for %s", async (_name, suggestedStatus) => {
    apiFetch.mockResolvedValue([reply({ suggestedStatus })]);
    render(<RepliesPage />);
    await screen.findByText("Gummy Bears");
    expect(cells()[2]).toHaveTextContent("No suggestion");
    expect(cells()[2]).not.toHaveTextContent("Checking");
  });

  it("falls back when the product name and company are null", async () => {
    apiFetch.mockResolvedValue([
      reply({ productName: null as unknown as string, company: null as unknown as string }),
    ]);
    render(<RepliesPage />);
    expect(await screen.findByText("Unnamed product")).toBeInTheDocument();
    expect(screen.getByText("Unknown company")).toBeInTheDocument();
  });

  it("opens a product by id", async () => {
    apiFetch.mockResolvedValue([]);
    render(<RepliesPage />);
    await userEvent.type(screen.getByLabelText("Go to product id"), "42");
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    expect(push).toHaveBeenCalledWith("/admin/products/42");
  });
});
