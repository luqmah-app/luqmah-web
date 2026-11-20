import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";

const DIFFERENT = [
  "Organic intelligence first. AI is only a tool.",
  "Honest about uncertainty",
  "The reason, not just the answer",
  "We go to the source",
  "People make the final call",
  "Respects different views",
];

describe("Home", () => {
  it("shows the headline, the six points, the verdicts link and the credit, with no input", () => {
    const { container } = render(<Home />);

    expect(screen.getByRole("heading", { level: 1, name: /Know what.s in every bite\./ })).toBeInTheDocument();
    for (const title of DIFFERENT) {
      expect(screen.getByRole("heading", { level: 3, name: title })).toBeInTheDocument();
    }
    expect(screen.getByRole("link", { name: "Read how verdicts work" })).toHaveAttribute("href", "/how-verdicts-work");
    expect(screen.getByText(/Ingredient data from Open Food Facts/)).toBeInTheDocument();
    expect(container.querySelector("input")).toBeNull();
  });
});
