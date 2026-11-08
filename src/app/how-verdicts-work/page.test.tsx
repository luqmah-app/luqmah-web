import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HowVerdictsWork from "./page";

describe("How verdicts work", () => {
  it("has a heading for each verdict and says a person approves every change", () => {
    const { container } = render(<HowVerdictsWork />);

    for (const status of ["HALAL", "DOUBTFUL", "HARAM"]) {
      expect(
        screen.getAllByRole("heading").some((h) => h.textContent?.includes(status)),
      ).toBe(true);
    }
    expect(screen.getByText(/A person approves every change/)).toBeInTheDocument();
    expect(container.textContent).not.toContain("—");
  });
});
