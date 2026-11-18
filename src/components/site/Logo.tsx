type Lockup = "horizontal" | "stacked" | "latin" | "arabic";
type Variant = "default" | "reverse" | "on-persimmon";

// Width / height from each lockup SVG's viewBox in public/brand, so the height is reserved up front.
const ASPECT: Record<Lockup, number> = {
  horizontal: 718.72 / 139,
  stacked: 321.9 / 378.27,
  latin: 466.9 / 115,
  arabic: 338 / 126,
};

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
      height={Math.round(width / ASPECT[lockup])}
      style={{ height: "auto" }}
    />
  );
}
