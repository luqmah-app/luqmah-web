// The mark: a round morsel with a bite at the top right (BRAND.md section 1).
// Path from docs/design/handoff/assets/logo/luqmah-mark.svg (viewBox 0 0 100 100).
const MARK_PATH =
  "M48.20 6.04A44 44 0 1 0 93.96 51.80A16 16 0 0 1 78.07 32.87A16 16 0 0 1 67.15 22.03A16 16 0 0 1 48.20 6.04Z";

const MARK_FILL = { persimmon: "#F25C2A", oat: "#FFF3E6", ink: "#2A1810" } as const;

export function LogoMark({
  size = 32,
  color = "persimmon",
}: {
  size?: number;
  color?: keyof typeof MARK_FILL;
}) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 100 100">
      <path d={MARK_PATH} fill={MARK_FILL[color]} />
    </svg>
  );
}

type Lockup = "horizontal" | "stacked" | "latin" | "arabic";
type Variant = "default" | "reverse" | "on-persimmon";

/** A logo lockup (text is outlined in the SVG, so no font is needed). Use at 140 px wide or more. */
export function Logo({
  lockup = "horizontal",
  variant = "default",
  width = 168,
}: {
  lockup?: Lockup;
  variant?: Variant;
  width?: number;
}) {
  const suffix = variant === "default" ? "" : `-${variant}`;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static SVG, no optimization needed
    <img
      src={`/brand/luqmah-lockup-${lockup}${suffix}.svg`}
      alt="Luqmah"
      width={width}
      style={{ height: "auto" }}
    />
  );
}
