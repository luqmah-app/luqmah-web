import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import CompanyContactsPage from "./page";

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
  { id: 1, companyName: "Sweet Co", market: "US", email: "a@sweet.co", source: "MANUAL", score: null, updatedAt: "2026-01-01T00:00:00Z" },
  { id: 2, companyName: "Salty Inc", market: "US", email: "b@salty.com", source: "HUNTER", score: 72, updatedAt: "2026-01-01T00:00:00Z" },
];

beforeEach(() => {
  apiFetch.mockReset();
  role = "ADMIN";
});

describe("CompanyContactsPage", () => {
  it("lists company, email, source and score", async () => {
    apiFetch.mockResolvedValueOnce(rows);
    render(<CompanyContactsPage />);
    expect(await screen.findByText("Sweet Co")).toBeInTheDocument();
    expect(screen.getByText("b@salty.com")).toBeInTheDocument();
    expect(screen.getByText("Manual")).toBeInTheDocument();
    expect(screen.getByText("Hunter")).toBeInTheDocument();
    expect(screen.getByText("72")).toBeInTheDocument();
  });

  it("saves a contact with PUT and refreshes the list", async () => {
    apiFetch.mockResolvedValueOnce(rows).mockResolvedValueOnce(rows[0]).mockResolvedValueOnce(rows);
    render(<CompanyContactsPage />);
    await screen.findByText("Sweet Co");
    await userEvent.type(screen.getByLabelText("Company"), "New Co");
    await userEvent.type(screen.getByLabelText("Email"), "n@new.co");
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(apiFetch).toHaveBeenCalledWith("/api/admin/company-contacts", {
      token: "tok",
      method: "PUT",
      body: { companyName: "New Co", email: "n@new.co" },
    });
    await vi.waitFor(() => expect(apiFetch).toHaveBeenCalledTimes(3));
  });

  it("Edit fills the form from a row", async () => {
    apiFetch.mockResolvedValueOnce(rows);
    render(<CompanyContactsPage />);
    await screen.findByText("Salty Inc");
    await userEvent.click(screen.getByRole("button", { name: /^Edit.*Salty Inc$/ }));
    expect(screen.getByLabelText("Company")).toHaveValue("Salty Inc");
    expect(screen.getByLabelText("Email")).toHaveValue("b@salty.com");
  });

  it("tells a scholar they have no access and does not fetch", () => {
    role = "SCHOLAR";
    render(<CompanyContactsPage />);
    expect(screen.getByText("You don't have access")).toBeInTheDocument();
    expect(apiFetch).not.toHaveBeenCalled();
  });
});
