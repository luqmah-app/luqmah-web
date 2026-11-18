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

const apiFetch = vi.fn();
vi.mock("@/lib/api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/api")>()),
  apiFetch: (...a: unknown[]) => apiFetch(...a),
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
  apiFetch.mockReset();
  apiFetch.mockResolvedValue([]);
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
    .map((a) => a.getAttribute("href"));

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
    expect(navNames()).toEqual(["/admin/replies", "/admin/outreach"]);
    expect(screen.queryByText("Contacts")).toBeNull();
    expect(screen.queryByText("Team")).toBeNull();
    expect(screen.getByText("s@x.com")).toBeInTheDocument();
    expect(screen.getByText("Scholar")).toBeInTheDocument();
  });

  it("shows all four nav items to ADMIN", () => {
    auth = { status: "signedIn", me: { email: "a@x.com", role: "ADMIN" }, token: "t" };
    renderGuard();
    expect(screen.getByText("secret")).toBeInTheDocument();
    expect(navNames()).toEqual([
      "/admin/replies",
      "/admin/outreach",
      "/admin/company-contacts",
      "/admin/users",
    ]);
    expect(screen.getByRole("link", { name: /^Team/ })).toHaveAttribute("href", "/admin/users");
  });

  it("shows the pending reply count on Replies to review", async () => {
    auth = { status: "signedIn", me: { email: "a@x.com", role: "ADMIN" }, token: "t" };
    apiFetch.mockResolvedValue([{}, {}, {}]);
    renderGuard();
    expect(
      await screen.findByRole("link", { name: /^Replies to review\s*3\s*waiting$/ }),
    ).toHaveAttribute("href", "/admin/replies");
    expect(apiFetch).toHaveBeenCalledWith("/api/admin/replies/pending", { token: "t" });
  });

  it("signs out from the sidebar", async () => {
    auth = { status: "signedIn", me: { email: "a@x.com", role: "ADMIN" }, token: "t" };
    renderGuard();
    await userEvent.click(screen.getByRole("button", { name: "Sign out" }));
    expect(signOut).toHaveBeenCalled();
  });
});
