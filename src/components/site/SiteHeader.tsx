import Link from "next/link";
import { Logo } from "./Logo";

const navLink =
  "inline-flex min-h-11 items-center px-1 text-[15px] font-semibold text-ink no-underline hover:text-ember";

// Phones: logo and "Get the app" share the first row, the nav links sit on a second row.
// From sm up: logo on the left, nav links then "Get the app" on the right, as in the design.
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
          {/* placeholder: no donate page yet */}
          <a href="#" className={navLink}>
            Donate
          </a>
        </nav>
        {/* placeholder: App Store and Google Play links not live yet */}
        <a
          href="#"
          className="inline-flex min-h-11 items-center rounded-full bg-persimmon px-5 text-[15px] font-bold text-ink no-underline"
        >
          Get the app
        </a>
      </div>
    </header>
  );
}
