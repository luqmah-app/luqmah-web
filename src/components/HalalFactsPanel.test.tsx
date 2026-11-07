import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HalalFactsPanel } from "./HalalFactsPanel";

const rows = [
  { name: "Sugar", note: "Plant source", status: "HALAL" as const },
  { name: "Gelatin", note: "Source unknown", status: "DOUBTFUL" as const },
];

describe("HalalFactsPanel", () => {
  it("renders the heading, each row with its tag, and the verdict", () => {
    render(
      <HalalFactsPanel
        productName="Gummy Bears"
        summary="2 ingredients checked"
        rows={rows}
        verdict="DOUBTFUL"
        footnote="Example product."
      />,
    );

    expect(screen.getByRole("heading", { name: "Halal Facts" })).toBeInTheDocument();
    expect(screen.getByText("Gummy Bears")).toBeInTheDocument();
    expect(screen.getByText("2 ingredients checked")).toBeInTheDocument();

    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(2);
    rows.forEach((row, i) => {
      expect(within(items[i]).getByText(row.name)).toBeInTheDocument();
      expect(within(items[i]).getByText(row.note)).toBeInTheDocument();
      expect(within(items[i]).getByText(row.status)).toBeInTheDocument();
    });

    const verdict = screen.getByText("Verdict").parentElement!;
    expect(within(verdict).getByText("DOUBTFUL")).toBeInTheDocument();
    expect(screen.getByText("Example product.")).toBeInTheDocument();
  });
});
