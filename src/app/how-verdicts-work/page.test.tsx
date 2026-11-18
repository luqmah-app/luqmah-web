import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HowVerdictsWork from "./page";

describe("How verdicts work", () => {
  it("has a heading for each verdict and says a person decides", () => {
    const { container } = render(<HowVerdictsWork />);

    for (const label of ["Halal", "Doubtful", "Haram"]) {
      expect(screen.getByRole("heading", { level: 3, name: label })).toBeInTheDocument();
    }
    expect(screen.getByRole("heading", { level: 3, name: "A person decides" })).toBeInTheDocument();
    expect(screen.getByText(/a person makes the final call/)).toBeInTheDocument();
    expect(screen.getByText(/re-checked against the latest list every two months/)).toBeInTheDocument();
    expect(container.textContent).not.toContain("—");
  });
});
