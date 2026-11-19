import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { Confirm } from "./Confirm";

const replace = vi.fn();
let search = "";
vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace, push: vi.fn() }),
  useSearchParams: () => new URLSearchParams(search),
}));

const verifyOtp = vi.fn();
vi.mock("@/lib/supabase", () => ({
  supabaseConfigured: true,
  getSupabase: () => ({ auth: { verifyOtp } }),
}));

beforeEach(() => {
  replace.mockReset();
  verifyOtp.mockReset();
});

describe("Confirm", () => {
  it.each(["signup", "magiclink", "email", "email_change"])(
    "confirms a %s link",
    async (type) => {
      search = `token_hash=abc&type=${type}`;
      verifyOtp.mockResolvedValueOnce({ error: null });
      render(<Confirm />);
      expect(await screen.findByRole("heading", { name: "Email confirmed" })).toBeInTheDocument();
      expect(verifyOtp).toHaveBeenCalledWith({ token_hash: "abc", type });
      expect(screen.getByRole("link", { name: "Go to the homepage" })).toHaveAttribute("href", "/");
    },
  );

  it.each(["recovery", "invite"])("sends a %s link on to /reset-password", async (type) => {
    search = `token_hash=abc&type=${type}`;
    verifyOtp.mockResolvedValueOnce({ error: null });
    render(<Confirm />);
    await vi.waitFor(() => expect(replace).toHaveBeenCalledWith("/reset-password"));
  });

  it("shows the expired message when verification fails", async () => {
    search = "token_hash=old&type=signup";
    verifyOtp.mockResolvedValueOnce({ error: new Error("Token has expired or is invalid") });
    render(<Confirm />);
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "This link has expired or was already used. Request a new one from the app.",
    );
  });

  it.each(["", "type=signup", "token_hash=abc", "token_hash=abc&type=bogus"])(
    "rejects a bad link without calling Supabase (%s)",
    (query) => {
      search = query;
      render(<Confirm />);
      expect(screen.getByRole("alert")).toHaveTextContent("This link has expired or was already used.");
      expect(verifyOtp).not.toHaveBeenCalled();
    },
  );
});
