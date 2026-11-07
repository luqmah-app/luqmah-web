import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

// next/font/google is a build-time transform; stub it with the CSS variable each font exposes.
vi.mock("next/font/google", () => {
  const font = (variable: string) => () => ({ variable });
  return {
    Gloock: font("--font-gloock"),
    Archivo: font("--font-archivo"),
    Reem_Kufi: font("--font-reem-kufi"),
  };
});

import RootLayout from "./layout";

describe("RootLayout", () => {
  it("sets lang=en, exposes the three font variables and renders children", () => {
    render(
      <RootLayout params={Promise.resolve({})}>
        <p>page child</p>
      </RootLayout>,
      { container: document },
    );

    expect(document.documentElement.lang).toBe("en");
    expect(document.documentElement).toHaveClass(
      "--font-gloock",
      "--font-archivo",
      "--font-reem-kufi",
    );
    expect(screen.getByText("page child")).toBeInTheDocument();
  });
});
