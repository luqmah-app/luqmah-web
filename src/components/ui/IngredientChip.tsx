import type { ReactNode } from "react";
import type { ProductStatus } from "@/lib/types";
import { VERDICT } from "./verdict";

export function IngredientChip({ status, children }: { status: ProductStatus; children: ReactNode }) {
  const v = VERDICT[status];
  return (
    <span className={`inline-block rounded-chip px-2.5 py-[5px] text-sm font-bold ${v.tint} ${v.text}`}>
      {children}
    </span>
  );
}
