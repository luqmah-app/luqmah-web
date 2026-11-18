import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "@/lib/api";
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

const roleCard = () => screen.getByRole("region", { name: "Change a role" });
const deleteCard = () => screen.getByRole("region", { name: "Delete an account" });

async function fill() {
  await userEvent.type(within(roleCard()).getByLabelText("Email"), "a+b@x.com");
  await userEvent.selectOptions(screen.getByLabelText("Role"), "SCHOLAR");
  await userEvent.click(screen.getByRole("button", { name: "Set role" }));
}

async function askDelete(email = "a+b@x.com") {
  await userEvent.type(within(deleteCard()).getByLabelText("Email"), email);
  await userEvent.click(screen.getByRole("button", { name: "Delete account" }));
}

describe("UsersPage roles", () => {
  it("patches the role with an encoded email", async () => {
    apiFetch.mockResolvedValueOnce({ email: "a+b@x.com", role: "SCHOLAR" });
    render(<UsersPage />);
    await fill();
    expect(apiFetch).toHaveBeenCalledWith(`/api/admin/users/${encodeURIComponent("a+b@x.com")}/role`, {
      token: "tok",
      method: "PATCH",
      query: { role: "SCHOLAR" },
    });
    expect(await screen.findByText("a+b@x.com is now Scholar")).toBeInTheDocument();
  });

  it("explains a 404", async () => {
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

describe("UsersPage delete", () => {
  it("asks for confirmation before deleting, then deletes with an encoded email", async () => {
    apiFetch.mockResolvedValueOnce({ status: "deleted" });
    render(<UsersPage />);
    await askDelete();
    expect(apiFetch).not.toHaveBeenCalled();
    expect(screen.getByText(/This permanently deletes their account and history\./)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Yes, delete" }));
    expect(apiFetch).toHaveBeenCalledWith(`/api/admin/users/${encodeURIComponent("a+b@x.com")}`, {
      token: "tok",
      method: "DELETE",
    });
    expect(await screen.findByText("a+b@x.com was deleted")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Yes, delete" })).toBeNull();
  });

  it("cancels without calling the API", async () => {
    render(<UsersPage />);
    await askDelete();
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(screen.queryByText(/permanently deletes/)).toBeNull();
    expect(apiFetch).not.toHaveBeenCalled();
  });

  it("asks for an email first", async () => {
    render(<UsersPage />);
    await userEvent.click(screen.getByRole("button", { name: "Delete account" }));
    expect(screen.getByText("Enter the account's email.")).toBeInTheDocument();
    expect(screen.queryByText(/permanently deletes/)).toBeNull();
  });

  it.each([
    [
      new ApiError(400, "Admin accounts can't be deleted. Change the role first."),
      "Admin accounts can't be deleted. Change the role first.",
    ],
    [new ApiError(400, "You can't delete your own account."), "You can't delete your own account."],
    [new ApiError(503, "Service Unavailable"), "Account deletion isn't set up yet"],
    [new ApiError(404, "User not found"), "No user with that email."],
  ])("shows the reason when deletion fails (%s)", async (err, text) => {
    apiFetch.mockRejectedValueOnce(err);
    render(<UsersPage />);
    await askDelete();
    await userEvent.click(screen.getByRole("button", { name: "Yes, delete" }));
    expect(await screen.findByRole("alert")).toHaveTextContent(text);
    expect(screen.getByRole("button", { name: "Yes, delete" })).toBeEnabled();
  });
});
