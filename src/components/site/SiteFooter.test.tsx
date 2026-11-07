import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

describe("SiteFooter", () => {
  it("links Admin to the login page and has a Privacy link", () => {
    render(<SiteFooter />);
    expect(screen.getByRole("link", { name: "Admin" })).toHaveAttribute("href", "/admin/login");
    expect(screen.getByRole("link", { name: "Privacy" })).toBeInTheDocument();
  });
});

describe("SiteHeader", () => {
  it("has public links and no admin link", () => {
    render(<SiteHeader />);
    expect(screen.getByRole("link", { name: "How verdicts work" })).toHaveAttribute("href", "/how-verdicts-work");
    expect(screen.getByRole("link", { name: "Privacy" })).toBeInTheDocument();
    const hrefs = screen.getAllByRole("link").map((a) => a.getAttribute("href"));
    expect(hrefs.some((h) => h?.startsWith("/admin"))).toBe(false);
  });
});
