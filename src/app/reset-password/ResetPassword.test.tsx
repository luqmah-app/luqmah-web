import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ResetPassword } from "./ResetPassword";

const updateUser = vi.fn();
vi.mock("@/lib/supabase", () => ({
  supabaseConfigured: true,
  getSupabase: () => ({ auth: { updateUser } }),
}));

beforeEach(() => updateUser.mockReset());

async function submit(password: string, confirm: string) {
  render(<ResetPassword />);
  await userEvent.type(screen.getByLabelText("New password"), password);
  await userEvent.type(screen.getByLabelText("Confirm new password"), confirm);
  await userEvent.click(screen.getByRole("button", { name: "Save password" }));
}

describe("ResetPassword", () => {
  it("rejects a password shorter than 8 characters", async () => {
    await submit("short", "short");
    expect(screen.getByRole("alert")).toHaveTextContent("Use at least 8 characters.");
    expect(updateUser).not.toHaveBeenCalled();
  });

  it("rejects passwords that do not match", async () => {
    await submit("longenough1", "longenough2");
    expect(screen.getByRole("alert")).toHaveTextContent("The passwords do not match.");
    expect(updateUser).not.toHaveBeenCalled();
  });

  it("saves the password and shows the success state", async () => {
    updateUser.mockResolvedValueOnce({ error: null });
    await submit("longenough1", "longenough1");
    expect(updateUser).toHaveBeenCalledWith({ password: "longenough1" });
    expect(await screen.findByText("Password changed. You can sign in to the Luqmah app.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Admin? Sign in here" })).toHaveAttribute("href", "/admin/login");
  });

  it("shows the Supabase error", async () => {
    updateUser.mockResolvedValueOnce({ error: new Error("Auth session missing!") });
    await submit("longenough1", "longenough1");
    expect(await screen.findByRole("alert")).toHaveTextContent("Auth session missing!");
  });
});
