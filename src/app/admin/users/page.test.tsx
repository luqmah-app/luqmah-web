import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import UsersPage from "./page";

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

beforeEach(() => {
  apiFetch.mockReset();
  role = "ADMIN";
});

async function fill() {
  await userEvent.type(screen.getByLabelText("Email"), "a+b@x.com");
  await userEvent.selectOptions(screen.getByLabelText("Role"), "SCHOLAR");
  await userEvent.click(screen.getByRole("button", { name: "Set role" }));
}

describe("UsersPage", () => {
  it("patches the role with an encoded email", async () => {
    apiFetch.mockResolvedValueOnce({ email: "a+b@x.com", role: "SCHOLAR" });
    render(<UsersPage />);
    await fill();
    expect(apiFetch).toHaveBeenCalledWith(`/api/admin/users/${encodeURIComponent("a+b@x.com")}/role`, {
      token: "tok",
      method: "PATCH",
      query: { role: "SCHOLAR" },
    });
    expect(await screen.findByText("a+b@x.com is now SCHOLAR")).toBeInTheDocument();
  });

  it("explains a 404", async () => {
    const { ApiError } = await import("@/lib/api");
    apiFetch.mockRejectedValueOnce(new ApiError(404, "User not found"));
    render(<UsersPage />);
    await fill();
    expect(
      await screen.findByText("No user with that email. They need to sign up in the app first."),
    ).toBeInTheDocument();
  });

  it("tells a scholar they have no access", () => {
    role = "SCHOLAR";
    render(<UsersPage />);
    expect(screen.getByText("You don't have access")).toBeInTheDocument();
    expect(apiFetch).not.toHaveBeenCalled();
  });
});
