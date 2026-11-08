import { act, render, screen, waitFor, within } from "@testing-library/react";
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

const reply = (over: Partial<PendingReply> = {}): PendingReply => ({
  replyId: 5,
  productId: 9,
  productName: "Gummy Bears",
  company: "Sweet Co",
  currentStatus: "DOUBTFUL",
  subject: "Re: gelatin question",
  body: "Our gelatin is bovine and certified.\nRegards",
  receivedAt: "2026-01-01T00:00:00Z",
  suggestedStatus: "HALAL",
  suggestedReason: "Bovine, certified",
  ...over,
});

beforeEach(() => {
  apiFetch.mockReset();
});
afterEach(() => {
  vi.useRealTimers();
});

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
  });

  it("shows an error message when the request fails", async () => {
    apiFetch.mockRejectedValue(new TypeError("Failed to fetch"));
    render(<RepliesPage />);
    expect(await screen.findByRole("alert")).toHaveTextContent("Could not reach the server");
  });

  it("shows every reply field and links the product", async () => {
    apiFetch.mockResolvedValue([reply()]);
    render(<RepliesPage />);
    expect(await screen.findByRole("link", { name: "Gummy Bears" })).toHaveAttribute(
      "href",
      "/admin/products/9",
    );
    expect(screen.getByText("Sweet Co")).toBeInTheDocument();
    const tagged = (label: string) =>
      within(screen.getByText(label).parentElement!).getByText(/^(HALAL|DOUBTFUL|HARAM)$/);
    expect(tagged("Current")).toHaveTextContent("DOUBTFUL");
    expect(tagged("AI suggests")).toHaveTextContent("HALAL");
    expect(screen.getByText("Bovine, certified")).toBeInTheDocument();
    expect(screen.getByText("Re: gelatin question")).toBeInTheDocument();
    expect(screen.getByText(/Our gelatin is bovine and certified\./)).toBeInTheDocument();
  });

  it("approves the suggestion with no status and removes the row", async () => {
    apiFetch.mockResolvedValueOnce([reply()]).mockResolvedValueOnce({ productId: 9, status: "HALAL" });
    render(<RepliesPage />);
    await userEvent.click(await screen.findByRole("button", { name: "Approve suggestion" }));
    expect(apiFetch).toHaveBeenLastCalledWith("/api/admin/replies/5/approve", {
      token: "tok",
      method: "POST",
      query: undefined,
    });
    await waitFor(() => expect(screen.queryByText("Gummy Bears")).toBeNull());
    expect(screen.getByText("Nothing waiting")).toBeInTheDocument();
  });

  it("approves with a chosen status and reason", async () => {
    apiFetch.mockResolvedValueOnce([reply()]).mockResolvedValueOnce({});
    render(<RepliesPage />);
    await userEvent.selectOptions(await screen.findByLabelText("Status"), "HARAM");
    await userEvent.type(screen.getByLabelText("Reason"), "Pork gelatin");
    await userEvent.click(screen.getByRole("button", { name: "Approve with this status" }));
    expect(apiFetch).toHaveBeenLastCalledWith("/api/admin/replies/5/approve", {
      token: "tok",
      method: "POST",
      query: { status: "HARAM", reason: "Pork gelatin" },
    });
  });

  it("rejects a reply", async () => {
    apiFetch.mockResolvedValueOnce([reply()]).mockResolvedValueOnce("Reply rejected");
    render(<RepliesPage />);
    await userEvent.click(await screen.findByRole("button", { name: "Reject" }));
    expect(apiFetch).toHaveBeenLastCalledWith("/api/admin/replies/5/reject", {
      token: "tok",
      method: "POST",
      query: undefined,
    });
    await waitFor(() => expect(screen.queryByText("Gummy Bears")).toBeNull());
  });

  it("disables the button while pending and ignores a second click", async () => {
    let resolve!: (v: unknown) => void;
    apiFetch
      .mockResolvedValueOnce([reply()])
      .mockReturnValueOnce(new Promise((r) => (resolve = r)));
    render(<RepliesPage />);
    const btn = await screen.findByRole("button", { name: "Reject" });
    await userEvent.click(btn);
    expect(btn).toBeDisabled();
    await userEvent.click(btn);
    expect(apiFetch).toHaveBeenCalledTimes(2); // list + one reject
    await act(async () => resolve("Reply rejected"));
  });

  it("shows the error inline and re-enables the button on failure", async () => {
    apiFetch.mockResolvedValueOnce([reply()]).mockRejectedValueOnce(new TypeError("down"));
    render(<RepliesPage />);
    const btn = await screen.findByRole("button", { name: "Reject" });
    await userEvent.click(btn);
    expect(await screen.findByRole("alert")).toHaveTextContent("Could not reach the server");
    expect(btn).toBeEnabled();
    expect(screen.getByText("Gummy Bears")).toBeInTheDocument();
  });

  it("disables the row's other actions while one is pending", async () => {
    let resolve!: (v: unknown) => void;
    apiFetch
      .mockResolvedValueOnce([reply()])
      .mockReturnValueOnce(new Promise((r) => (resolve = r)));
    render(<RepliesPage />);
    await userEvent.click(await screen.findByRole("button", { name: "Reject" }));
    const approve = screen.getByRole("button", { name: "Approve suggestion" });
    const approveWith = screen.getByRole("button", { name: "Approve with this status" });
    expect(approve).toBeDisabled();
    expect(approveWith).toBeDisabled();
    await userEvent.click(approve);
    await userEvent.click(approveWith);
    expect(apiFetch).toHaveBeenCalledTimes(2); // list + one reject
    await act(async () => resolve("Reply rejected"));
  });

  it("re-enables the row's actions when the pending one fails", async () => {
    apiFetch.mockResolvedValueOnce([reply()]).mockRejectedValueOnce(new TypeError("down"));
    render(<RepliesPage />);
    await userEvent.click(await screen.findByRole("button", { name: "Reject" }));
    await screen.findByRole("alert");
    expect(screen.getByRole("button", { name: "Approve suggestion" })).toBeEnabled();
    expect(screen.getByRole("button", { name: "Approve with this status" })).toBeEnabled();
  });

  it.each([
    ["no suggestion", null],
    ["an UNKNOWN suggestion", "UNKNOWN" as const],
  ])("hides Approve suggestion for %s", async (_name, suggestedStatus) => {
    apiFetch.mockResolvedValue([reply({ suggestedStatus })]);
    render(<RepliesPage />);
    await screen.findByRole("button", { name: "Reject" });
    expect(screen.queryByRole("button", { name: "Approve suggestion" })).toBeNull();
    expect(screen.getByRole("button", { name: "Approve with this status" })).toBeInTheDocument();
  });
});
