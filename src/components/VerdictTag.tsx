import type { ProductStatus } from "@/lib/types";

const STYLES: Record<ProductStatus, string> = {
  HALAL: "bg-halal-bg text-halal",
  DOUBTFUL: "bg-doubt-bg text-doubt outline outline-2 outline-doubt",
  HARAM: "bg-haram text-panel dark:bg-[#7a1f1a] dark:text-ink",
  UNKNOWN: "bg-sand text-ink outline outline-1 outline-ink/30",
};

const SIZES = { sm: "px-2 py-0.5 text-xs", lg: "px-4 py-1.5 text-base" };

export function VerdictTag({
  status,
  size = "sm",
}: {
  status: ProductStatus;
  size?: "sm" | "lg";
}) {
  return (
    <span
      className={`inline-block rounded-sm font-sans font-bold uppercase tracking-wider ${SIZES[size]} ${STYLES[status]}`}
    >
      {status}
    </span>
  );
}
