import Link from "next/link";
import { Logo } from "./Logo";

const navLink =
  "inline-flex min-h-11 items-center px-1 text-[15px] font-semibold text-ink no-underline hover:text-ember";

// Phones: logo and the "App coming soon" note share the first row, the nav link sits on a second row.
// From sm up: logo on the left, nav link then the note on the right.
export function SiteHeader() {
  return (
    <header className="border-b border-line bg-oat px-6 py-2.5">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-5 gap-y-1">
        <Link href="/" aria-label="Luqmah home" className="inline-flex min-h-11 items-center">
          <Logo width={148} />
        </Link>
        <nav aria-label="Primary" className="order-last flex w-full items-center gap-x-5 sm:order-none sm:ml-auto sm:w-auto">
          <Link href="/how-verdicts-work" className={navLink}>
            How verdicts work
          </Link>
        </nav>
        <span className="inline-flex min-h-9 items-center rounded-full bg-peach px-4 text-[14px] font-bold text-ink">
          App coming soon
        </span>
      </div>
    </header>
  );
}
