import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

describe("SiteFooter", () => {
  it("has the footer links, the Admin link and the Open Food Facts credit", () => {
    render(<SiteFooter />);
    expect(screen.getByRole("link", { name: "Admin" })).toHaveAttribute("href", "/admin/login");
    expect(screen.getByRole("link", { name: "Privacy policy" })).toHaveAttribute("href", "/privacy");
    expect(screen.getByRole("link", { name: "How verdicts work" })).toHaveAttribute("href", "/how-verdicts-work");
    expect(screen.getByRole("link", { name: "Terms of use" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Contact" })).toBeInTheDocument();
    expect(screen.getByText(/Ingredient data from Open Food Facts/)).toBeInTheDocument();
  });
});

describe("SiteHeader", () => {
  it("has public links and no admin link", () => {
    render(<SiteHeader />);
    expect(screen.getByRole("link", { name: "How verdicts work" })).toHaveAttribute("href", "/how-verdicts-work");
    expect(screen.getByRole("link", { name: "Donate" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Get the app" })).toBeInTheDocument();
    const hrefs = screen.getAllByRole("link").map((a) => a.getAttribute("href"));
    expect(hrefs.some((h) => h?.startsWith("/admin"))).toBe(false);
  });
});
