import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Me } from "@/lib/types";
import { AdminGuard } from "./AdminGuard";

const replace = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace, push: vi.fn() }),
  usePathname: () => "/admin",
}));

const signOut = vi.fn();
let auth: { status: string; me: Me | null; token: string | null };
vi.mock("@/lib/auth", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/auth")>()),
  useAuth: () => ({ ...auth, error: null, signIn: vi.fn(), signOut }),
}));

beforeEach(() => {
  replace.mockReset();
  signOut.mockReset();
});

const renderGuard = () =>
  render(
    <AdminGuard>
      <p>secret</p>
    </AdminGuard>,
  );

const navNames = () =>
  within(screen.getByRole("navigation", { name: "Admin" }))
    .getAllByRole("link")
    .map((a) => a.textContent);

describe("AdminGuard", () => {
  it("redirects to the login page when signed out", () => {
    auth = { status: "signedOut", me: null, token: null };
    renderGuard();
    expect(replace).toHaveBeenCalledWith("/admin/login");
    expect(screen.queryByText("secret")).toBeNull();
  });

  it("blocks USER with a sign-out button", async () => {
    auth = { status: "signedIn", me: { email: "u@x.com", role: "USER" }, token: "t" };
    renderGuard();
    expect(screen.getByText("You don't have access")).toBeInTheDocument();
    expect(screen.queryByText("secret")).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Sign out" }));
    expect(signOut).toHaveBeenCalled();
  });

  it("lets SCHOLAR in with the review nav only", () => {
    auth = { status: "signedIn", me: { email: "s@x.com", role: "SCHOLAR" }, token: "t" };
    renderGuard();
    expect(screen.getByText("secret")).toBeInTheDocument();
    expect(navNames()).toEqual(["Replies", "Pending outreach", "Missing contacts"]);
  });

  it("shows all six nav items to ADMIN", () => {
    auth = { status: "signedIn", me: { email: "a@x.com", role: "ADMIN" }, token: "t" };
    renderGuard();
    expect(screen.getByText("secret")).toBeInTheDocument();
    expect(navNames()).toEqual([
      "Replies",
      "Pending outreach",
      "Missing contacts",
      "No reply",
      "Company contacts",
      "Users",
    ]);
    expect(screen.getByRole("link", { name: "Users" })).toHaveAttribute("href", "/admin/users");
  });
});
