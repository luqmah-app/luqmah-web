import type { ProductStatus } from "@/lib/types";
import { VERDICT } from "./verdict";

export function VerdictBanner({ status, summary }: { status: ProductStatus; summary: string }) {
  const v = VERDICT[status];
  const Icon = v.icon;
  return (
    <div className={`flex items-start gap-3.5 rounded-card p-4 ${v.tint}`}>
      <span
        className={`flex size-11 shrink-0 items-center justify-center rounded-full ${v.solid} ${v.iconColor}`}
      >
        <Icon size={24} strokeWidth={2.6} aria-hidden="true" />
      </span>
      <div className="flex flex-col gap-1">
        <p className={`font-display text-2xl leading-[1.1] font-extrabold ${v.text}`}>{v.label}</p>
        <p className={`text-[15px] leading-[1.4] ${v.text}`}>{summary}</p>
      </div>
    </div>
  );
}
