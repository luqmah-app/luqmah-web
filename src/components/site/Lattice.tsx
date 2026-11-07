// Parent must be `relative`: this SVG is absolute inset-0 -z-10.
export function Lattice() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-[0.09]"
    >
      <defs>
        <pattern id="khatam" width="40" height="40" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1" className="text-teal">
            <path d="M10 10H30V30H10Z" />
            <path d="M20 5.86L34.14 20L20 34.14L5.86 20Z" />
            <path d="M10 10L0 0M30 10L40 0M30 30L40 40M10 30L0 40" />
            <path d="M20 5.86V0M34.14 20H40M20 34.14V40M5.86 20H0" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#khatam)" />
    </svg>
  );
}
