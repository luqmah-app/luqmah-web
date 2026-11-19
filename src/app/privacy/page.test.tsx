import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Privacy from "./page";

const site = vi.hoisted(() => ({ email: "" }));
vi.mock("@/lib/site", () => ({
  get CONTACT_EMAIL() {
    return site.email;
  },
}));

afterEach(() => {
  site.email = "";
});

describe("Privacy", () => {
  it("links the contact email with mailto: when one is set", () => {
    site.email = "help@example.com";
    const { container } = render(<Privacy />);

    const links = screen.getAllByRole("link", { name: "help@example.com" });
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) expect(link).toHaveAttribute("href", "mailto:help@example.com");
    expect(container.textContent).not.toContain("[");
    expect(container.textContent).not.toContain("—");
  });

  it("says contact details come before launch when no email is set", () => {
    const { container } = render(<Privacy />);

    expect(screen.getAllByText(/Contact details will be added before launch\./).length).toBeGreaterThan(0);
    expect(container.querySelector('article a[href^="mailto:"]')).toBeNull();
    expect(container.textContent).not.toContain("[");
  });
});
