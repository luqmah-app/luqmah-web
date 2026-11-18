import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

// next/font/google is a build-time transform; stub it with the CSS variable each font exposes.
vi.mock("next/font/google", () => {
  const font = (variable: string) => () => ({ variable });
  return {
    Baloo_Bhaijaan_2: font("--font-baloo"),
    Figtree: font("--font-figtree"),
  };
});

import RootLayout from "./layout";

describe("RootLayout", () => {
  it("sets lang=en, exposes the two font variables and renders children", () => {
    render(
      <RootLayout params={Promise.resolve({})}>
        <p>page child</p>
      </RootLayout>,
      { container: document },
    );

    expect(document.documentElement.lang).toBe("en");
    expect(document.documentElement).toHaveClass("--font-baloo", "--font-figtree");
    expect(screen.getByText("page child")).toBeInTheDocument();
  });
});
