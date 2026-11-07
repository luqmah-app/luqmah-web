import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { VerdictTag } from "./VerdictTag";
import type { ProductStatus } from "@/lib/types";

describe("VerdictTag", () => {
  it.each<ProductStatus>(["HALAL", "DOUBTFUL", "HARAM", "UNKNOWN"])(
    "renders the %s word label",
    (status) => {
      render(<VerdictTag status={status} />);
      expect(screen.getByText(status)).toBeInTheDocument();
    },
  );
});
