import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Terms from "./page";

describe("Terms", () => {
  it("has the title, says verdicts are guidance, and links the contact email", () => {
    const { container } = render(<Terms />);

    expect(screen.getByRole("heading", { level: 1, name: "Terms of use" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Verdicts are guidance" })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "support@luqmah.app" })[0]).toHaveAttribute(
      "href",
      "mailto:support@luqmah.app",
    );
    expect(container.textContent).not.toContain("[");
    expect(container.textContent).not.toContain("—");
  });
});
