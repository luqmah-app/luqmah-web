import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { PendingReply, Product } from "@/lib/types";
import ReviewReplyPage from "./page";

const apiFetch = vi.fn();
vi.mock("@/lib/api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/api")>()),
  apiFetch: (...a: unknown[]) => apiFetch(...a),
}));
vi.mock("@/lib/auth", () => ({ useAuth: () => ({ token: "tok" }) }));
const push = vi.fn();
let replyId = "5";
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push, replace: vi.fn() }),
  useParams: () => ({ replyId }),
}));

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

const product: Product = {
  id: 9,
  barcode: "012345678905",
  name: "Gummy Bears",
  company: "Sweet Co",
  manufacturerEmail: null,
  ingredients: "sugar, gelatin",
  status: "DOUBTFUL",
  verdictReason: "Gelatin: source not stated.",
  flaggedIngredients: ["Gelatin"],
  disclaimers: [],
  reVerifying: false,
  dataSource: "OPEN_FOOD_FACTS",
  expiresAt: null,
};

/** Routes GETs by path; POSTs get `post`. */
function mockApi(list: PendingReply[], post: () => Promise<unknown> = () => Promise.resolve({})) {
  apiFetch.mockImplementation((path: string, opts: { method?: string }) => {
    if (opts.method === "POST") return post();
    if (path === "/api/admin/replies/pending") return Promise.resolve(list);
    if (path === "/api/products/9") return Promise.resolve(product);
    return Promise.reject(new Error(`unexpected ${path}`));
  });
}

const posts = () => apiFetch.mock.calls.filter(([, o]) => o.method === "POST");

beforeEach(() => {
  apiFetch.mockReset();
  push.mockReset();
  replyId = "5";
});

describe("ReviewReplyPage", () => {
  it("shows the reply, the current reason and the AI suggestion", async () => {
    mockApi([reply()]);
    render(<ReviewReplyPage />);
    expect(await screen.findByRole("heading", { name: "Gummy Bears" })).toBeInTheDocument();
    expect(screen.getByText("Re: gelatin question")).toBeInTheDocument();
    expect(screen.getByText(/Our gelatin is bovine and certified\./)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Why it's doubtful now" })).toBeInTheDocument();
    expect(await screen.findByText("Gelatin")).toBeInTheDocument();
    expect(screen.getByText("Gelatin: source not stated.")).toBeInTheDocument();
    expect(screen.getByText(/UPC 012345678905/)).toBeInTheDocument();
    expect(screen.getByText("Bovine, certified")).toBeInTheDocument();
    expect(screen.getByText("Suggestion only")).toBeInTheDocument();
    expect(apiFetch).toHaveBeenCalledWith("/api/products/9", { token: "tok" });
  });

  it("approves the suggestion with no status and goes back", async () => {
    mockApi([reply()]);
    render(<ReviewReplyPage />);
    expect(await screen.findByRole("radio", { name: /Approve the suggestion/ })).toBeChecked();
    await userEvent.click(screen.getByRole("button", { name: "Approve: Halal" }));
    expect(posts()).toEqual([
      ["/api/admin/replies/5/approve", { token: "tok", method: "POST", query: undefined }],
    ]);
    expect(push).toHaveBeenCalledWith("/admin/replies");
  });

  it("approves a different status with a reason", async () => {
    mockApi([reply()]);
    render(<ReviewReplyPage />);
    await userEvent.click(await screen.findByRole("radio", { name: /Set a different verdict/ }));
    await userEvent.click(screen.getByRole("button", { name: "Haram" }));
    expect(screen.getByRole("button", { name: "Haram" })).toHaveAttribute("aria-pressed", "true");
    await userEvent.type(screen.getByLabelText("Reason users will see"), "  Pork gelatin ");
    await userEvent.click(screen.getByRole("button", { name: "Approve: Haram" }));
    expect(posts()).toEqual([
      [
        "/api/admin/replies/5/approve",
        { token: "tok", method: "POST", query: { status: "HARAM", reason: "Pork gelatin" } },
      ],
    ]);
    expect(push).toHaveBeenCalledWith("/admin/replies");
  });

  it("requires a reason for a different verdict", async () => {
    mockApi([reply()]);
    render(<ReviewReplyPage />);
    await userEvent.click(await screen.findByRole("radio", { name: /Set a different verdict/ }));
    await userEvent.type(screen.getByLabelText("Reason users will see"), "   ");
    await userEvent.click(screen.getByRole("button", { name: "Approve: Halal" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Enter the reason users will see.");
    expect(posts()).toHaveLength(0);
  });

  it("asks before rejecting, and Cancel calls nothing", async () => {
    mockApi([reply()]);
    render(<ReviewReplyPage />);
    await userEvent.click(await screen.findByRole("button", { name: "Reject reply" }));
    expect(screen.getByText(/Reject this reply\?/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(posts()).toHaveLength(0);
    expect(screen.getByRole("button", { name: "Reject reply" })).toBeInTheDocument();
  });

  it("rejects the reply", async () => {
    mockApi([reply()], () => Promise.resolve("Reply rejected"));
    render(<ReviewReplyPage />);
    await userEvent.click(await screen.findByRole("button", { name: "Reject reply" }));
    await userEvent.click(screen.getByRole("button", { name: "Yes, reject" }));
    expect(posts()).toEqual([
      ["/api/admin/replies/5/reject", { token: "tok", method: "POST", query: undefined }],
    ]);
    expect(push).toHaveBeenCalledWith("/admin/replies");
  });

  it("says so when the reply is not pending", async () => {
    replyId = "77";
    mockApi([reply()]);
    render(<ReviewReplyPage />);
    expect(
      await screen.findByText("This reply was already reviewed or doesn't exist."),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Replies to review" })).toHaveAttribute(
      "href",
      "/admin/replies",
    );
    expect(screen.queryByRole("button", { name: "Reject reply" })).toBeNull();
  });

  it("disables every decision button while one is pending and ignores a second click", async () => {
    let resolve!: (v: unknown) => void;
    mockApi([reply()], () => new Promise((r) => (resolve = r)));
    render(<ReviewReplyPage />);
    await userEvent.click(await screen.findByRole("button", { name: "Reject reply" }));
    const reject = screen.getByRole("button", { name: "Yes, reject" });
    const cancel = screen.getByRole("button", { name: "Cancel" });
    await userEvent.click(reject);
    expect(reject).toBeDisabled();
    expect(cancel).toBeDisabled();
    await userEvent.click(reject);
    expect(posts()).toHaveLength(1);
    await act(async () => resolve("Reply rejected"));
  });

  it("shows the error and re-enables the buttons on failure", async () => {
    mockApi([reply()], () => Promise.reject(new TypeError("down")));
    render(<ReviewReplyPage />);
    await userEvent.click(await screen.findByRole("button", { name: "Reject reply" }));
    const reject = screen.getByRole("button", { name: "Yes, reject" });
    await userEvent.click(reject);
    expect(await screen.findByRole("alert")).toHaveTextContent("Could not reach the server");
    expect(reject).toBeEnabled();
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(screen.getByRole("button", { name: "Approve: Halal" })).toBeEnabled();
    expect(push).not.toHaveBeenCalled();
  });

  it.each([
    ["no suggestion", null],
    ["an UNKNOWN suggestion", "UNKNOWN" as const],
  ])("hides Approve the suggestion for %s", async (_name, suggestedStatus) => {
    mockApi([reply({ suggestedStatus })]);
    render(<ReviewReplyPage />);
    expect(await screen.findByRole("radio", { name: /Set a different verdict/ })).toBeChecked();
    expect(screen.queryByRole("radio", { name: /Approve the suggestion/ })).toBeNull();
    // Starts on the current verdict when there is no usable suggestion.
    await userEvent.type(screen.getByLabelText("Reason users will see"), "Checked");
    await userEvent.click(screen.getByRole("button", { name: "Approve: Doubtful" }));
    expect(posts()[0][1].query).toEqual({ status: "DOUBTFUL", reason: "Checked" });
  });

  it("shows the load error", async () => {
    apiFetch.mockRejectedValue(new TypeError("Failed to fetch"));
    render(<ReviewReplyPage />);
    expect(await screen.findByRole("alert")).toHaveTextContent("Could not reach the server");
  });
});
