import { Clock } from "lucide-react";
import type { ProductStatus } from "@/lib/types";
import { VERDICT } from "./verdict";

export function VerdictPill({ status, reVerifying }: { status: ProductStatus; reVerifying?: boolean }) {
  const v = VERDICT[status];
  const pill = (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full py-1 pr-2.5 pl-2 text-[13px] leading-[1.2] font-bold whitespace-nowrap ${v.tint} ${v.text}`}
    >
      <span aria-hidden="true" className={`size-2 rounded-full ${v.solid}`} />
      {v.label}
    </span>
  );
  if (!reVerifying) return pill;
  return (
    <span className="inline-flex flex-wrap items-center gap-2.5">
      {pill}
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-muted">
        <Clock size={13} aria-hidden="true" />
        Re-checking
      </span>
    </span>
  );
}
