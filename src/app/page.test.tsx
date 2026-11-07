import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("Home", () => {
  it("shows the headline, the coming-soon block and the verdicts link, with no input", () => {
    const { container } = render(<Home />);

    expect(
      screen.getByRole("heading", { level: 1, name: "The label every package should carry." }),
    ).toBeInTheDocument();
    expect(screen.getByText("Coming soon")).toBeInTheDocument();
    expect(screen.getByText("The Luqmah app for iPhone and Android")).toBeInTheDocument();
    expect(
      within(screen.getByRole("main")).getByRole("link", { name: "How verdicts work" }),
    ).toHaveAttribute("href", "/how-verdicts-work");
    expect(container.querySelector("input")).toBeNull();
  });
});
