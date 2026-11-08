import type { ProductStatus } from "@/lib/types";
import { VerdictTag } from "./VerdictTag";

type Row = { name: string; note: string; status: ProductStatus };

const STAGGER_MS = 120;
const ROW_MS = 420;

export function HalalFactsPanel({
  productName,
  summary,
  rows,
  verdict,
  footnote,
  animate = false,
}: {
  productName: string;
  summary: string;
  rows: Row[];
  verdict: ProductStatus;
  footnote?: string;
  animate?: boolean;
}) {
  // Rows fill in top to bottom; the verdict tag lands after the last row. motion-safe skips it all under reduced motion.
  const rowAnim = animate ? "motion-safe:animate-row-in" : "";
  const delay = (i: number) => (animate ? { animationDelay: `${i * STAGGER_MS}ms` } : undefined);

  return (
    <section className="bg-panel px-4 pt-3 pb-4 text-ink outline-3 outline-offset-6 outline-gold shadow-[0_0_0_9px_var(--sand),0_0_0_10px_var(--gold),0_18px_40px_rgba(60,40,20,.12)] sm:px-[22px] sm:pt-4 sm:pb-[18px]">
      <div className="flex items-center justify-between pb-2.5">
        <h2 className="font-sans text-[40px] leading-none font-black [font-stretch:90%] tracking-[-0.02em] sm:text-[60px]">
          Halal Facts
        </h2>
        <span lang="ar" dir="rtl" className="font-arabic text-2xl font-bold text-teal sm:text-[34px]">
          حلال
        </span>
      </div>
      <div className="h-2.5 bg-ink" />
      <div className="flex justify-between gap-3 py-2 text-[15px] font-extrabold sm:text-[19px]">
        <span>{productName}</span>
        <span>{summary}</span>
      </div>
      <ul>
        {rows.map((row, i) => (
          <li
            key={row.name}
            className={`flex items-baseline justify-between gap-3 border-b border-[#CFC6B2] dark:border-ink/20 py-2.5 text-base last:border-b-0 sm:text-[22px] ${rowAnim}`}
            style={delay(i)}
          >
            <div className="flex-1 sm:flex">
              <b className="block font-extrabold sm:w-[200px] sm:shrink-0">{row.name}</b>
              <span className="opacity-85">{row.note}</span>
            </div>
            <span className="sm:[&>span]:text-lg lg:[&>span]:text-xl">
              <VerdictTag status={row.status} />
            </span>
          </li>
        ))}
      </ul>
      <div className="h-2.5 bg-ink" />
      <div className="flex items-center justify-between gap-3 pt-3 pb-1">
        <b className="text-[32px] font-black tracking-[-0.01em] sm:text-[42px]">Verdict</b>
        <span
          className={`[&>span]:text-xl sm:[&>span]:text-[28px] ${animate ? "inline-block motion-safe:animate-tag-land" : ""}`}
          style={delay(rows.length - 1 + ROW_MS / STAGGER_MS)}
        >
          <VerdictTag status={verdict} size="lg" />
        </span>
      </div>
      {footnote && <p className="mt-2.5 text-[13px] leading-[1.4] opacity-85">{footnote}</p>}
    </section>
  );
}
