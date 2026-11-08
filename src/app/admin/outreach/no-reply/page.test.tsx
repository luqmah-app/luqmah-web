import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "@/lib/api";
import NoReplyPage from "./page";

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

const rows = [
  { productId: 4, productName: "Gummy Bears", company: "Sweet Co", manufacturerEmail: "a@sweet.co", sentAt: "2026-01-01T00:00:00Z", daysWaiting: 21 },
];

beforeEach(() => {
  apiFetch.mockReset();
  role = "ADMIN";
});

describe("NoReplyPage", () => {
  it("shows days waiting and resends with resend=true", async () => {
    apiFetch.mockResolvedValueOnce(rows).mockResolvedValueOnce("ok");
    render(<NoReplyPage />);
    expect(await screen.findByText(/21 days/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Resend" }));
    expect(apiFetch).toHaveBeenLastCalledWith("/api/products/4/send-manufacturer-email", {
      token: "tok",
      method: "POST",
      query: { resend: true },
    });
  });

  it("shows Nothing waiting when empty", async () => {
    apiFetch.mockResolvedValueOnce([]);
    render(<NoReplyPage />);
    expect(await screen.findByText("Nothing waiting")).toBeInTheDocument();
  });

  it("tells a scholar they have no access and does not fetch", () => {
    role = "SCHOLAR";
    render(<NoReplyPage />);
    expect(screen.getByText("You don't have access")).toBeInTheDocument();
    expect(apiFetch).not.toHaveBeenCalled();
  });

  it("removes the row after a successful resend so it cannot be re-sent", async () => {
    apiFetch.mockResolvedValueOnce(rows).mockResolvedValueOnce("ok");
    render(<NoReplyPage />);
    await userEvent.click(await screen.findByRole("button", { name: "Resend" }));
    await waitFor(() => expect(screen.queryByText("Gummy Bears")).toBeNull());
    expect(screen.queryByRole("button", { name: "Resend" })).toBeNull();
    expect(screen.getByText("Nothing waiting")).toBeInTheDocument();
  });

  it("keeps the row and shows the error when the resend fails", async () => {
    apiFetch.mockResolvedValueOnce(rows).mockRejectedValueOnce(new ApiError(502, "bad gateway"));
    render(<NoReplyPage />);
    await userEvent.click(await screen.findByRole("button", { name: "Resend" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Email failed to send");
    expect(screen.getByText("Gummy Bears")).toBeInTheDocument();
  });
});
