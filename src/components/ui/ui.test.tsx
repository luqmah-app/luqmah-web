import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { ProductStatus } from "@/lib/types";
import { Button } from "./Button";
import { Field } from "./Field";
import { IngredientChip } from "./IngredientChip";
import { NoteCard } from "./NoteCard";
import { ProductCard } from "./ProductCard";
import { VERDICT } from "./verdict";
import { VerdictBanner } from "./VerdictBanner";
import { VerdictPill } from "./VerdictPill";

const LABELS: [ProductStatus, string][] = [
  ["HALAL", "Halal"],
  ["DOUBTFUL", "Doubtful"],
  ["HARAM", "Haram"],
  ["UNKNOWN", "Checking"],
];

describe("Button", () => {
  it("renders a button that forwards type and disabled", () => {
    render(
      <Button type="submit" disabled>
        Save
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Save" });
    expect(button).toHaveAttribute("type", "submit");
    expect(button).toBeDisabled();
    expect(button.className).toContain("bg-persimmon");
    expect(button.className).toContain("text-ink");
  });

  it("renders a link when given href", () => {
    render(
      <Button href="/donate" variant="secondary">
        Donate
      </Button>,
    );
    expect(screen.getByRole("link", { name: "Donate" })).toHaveAttribute("href", "/donate");
  });

  it("uses Haram solid with white text for destructive and 40px for sm", () => {
    render(
      <Button variant="destructive" size="sm">
        Delete
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Delete" });
    expect(button.className).toContain("bg-haram-solid");
    expect(button.className).toContain("text-white");
    expect(button.className).toContain("h-10");
  });
});

describe("verdict", () => {
  it.each(LABELS)("maps %s to %s", (status, label) => {
    expect(VERDICT[status].label).toBe(label);
  });
});

describe("VerdictBanner", () => {
  it.each(LABELS)("shows the %s label, summary and an icon", (status, label) => {
    const { container } = render(<VerdictBanner status={status} summary="One line." />);
    expect(screen.getByText(label)).toBeInTheDocument();
    expect(screen.getByText("One line.")).toBeInTheDocument();
    expect(container.querySelector("svg")).not.toBeNull();
  });
});

describe("VerdictPill", () => {
  it("shows the label", () => {
    render(<VerdictPill status="HARAM" />);
    expect(screen.getByText("Haram")).toBeInTheDocument();
    expect(screen.queryByText("Re-checking")).toBeNull();
  });

  it("shows Re-checking when reVerifying", () => {
    render(<VerdictPill status="DOUBTFUL" reVerifying />);
    expect(screen.getByText("Doubtful")).toBeInTheDocument();
    expect(screen.getByText("Re-checking")).toBeInTheDocument();
  });
});

describe("IngredientChip", () => {
  it("renders the ingredient in the verdict colors", () => {
    render(<IngredientChip status="DOUBTFUL">Gelatin</IngredientChip>);
    const chip = screen.getByText("Gelatin");
    expect(chip.className).toContain("bg-doubtful-tint");
    expect(chip.className).toContain("text-doubtful-text");
  });
});

describe("NoteCard", () => {
  it("defaults the title to Note", () => {
    render(<NoteCard>Trace alcohol.</NoteCard>);
    expect(screen.getByText("Note")).toBeInTheDocument();
    expect(screen.getByText("Trace alcohol.")).toBeInTheDocument();
  });
});

describe("ProductCard", () => {
  it("shows company, name and barcode, with the image when given", () => {
    const { container } = render(
      <ProductCard name="Granola Bars" company="Acme" barcode="012345678905" imageUrl="https://x/img.jpg" />,
    );
    expect(screen.getByText("Acme")).toBeInTheDocument();
    expect(screen.getByText("Granola Bars")).toBeInTheDocument();
    expect(screen.getByText("UPC 012345678905")).toBeInTheDocument();
    expect(container.querySelector("img")).toHaveAttribute("src", "https://x/img.jpg");
  });

  it("shows the placeholder square without an image", () => {
    const { container } = render(<ProductCard name="Bars" company="Acme" barcode="1" />);
    expect(container.querySelector("img")).toBeNull();
  });
});

describe("Field", () => {
  it("labels the input", () => {
    render(<Field label="Email" id="email" type="email" />);
    const input = screen.getByLabelText("Email");
    expect(input).toHaveAttribute("type", "email");
    expect(input).not.toHaveAttribute("aria-invalid");
  });

  it("links the error message to the input", () => {
    render(<Field label="Email" id="email" error="Enter a valid email address." />);
    const input = screen.getByLabelText("Email");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Enter a valid email address.");
  });
});
