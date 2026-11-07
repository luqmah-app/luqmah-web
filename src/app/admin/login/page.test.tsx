import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import LoginPage from "./page";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: vi.fn(), push: vi.fn() }),
}));
vi.mock("@/lib/supabase", () => ({ supabaseConfigured: true }));

const signIn = vi.fn();
vi.mock("@/lib/auth", () => ({
  useAuth: () => ({
    status: "signedOut",
    token: null,
    me: null,
    error: null,
    signIn,
    signOut: vi.fn(),
  }),
}));

describe("LoginPage", () => {
  it("submits email and password to signIn", async () => {
    signIn.mockResolvedValueOnce(undefined);
    render(<LoginPage />);
    await userEvent.type(screen.getByLabelText("Email"), "a@x.com");
    await userEvent.type(screen.getByLabelText("Password"), "pw123456");
    await userEvent.click(screen.getByRole("button", { name: "Sign in" }));
    expect(signIn).toHaveBeenCalledWith("a@x.com", "pw123456");
  });

  it("shows the error and re-enables the button when signIn rejects", async () => {
    let reject!: (e: Error) => void;
    signIn.mockReturnValueOnce(new Promise((_, r) => (reject = r)));
    render(<LoginPage />);
    await userEvent.type(screen.getByLabelText("Email"), "a@x.com");
    await userEvent.type(screen.getByLabelText("Password"), "bad");
    await userEvent.click(screen.getByRole("button", { name: "Sign in" }));
    expect(screen.getByRole("button", { name: "Signing in..." })).toBeDisabled();
    reject(new Error("Invalid login credentials"));
    expect(await screen.findByRole("alert")).toHaveTextContent("Invalid login credentials");
    expect(screen.getByRole("button", { name: "Sign in" })).toBeEnabled();
  });
});
