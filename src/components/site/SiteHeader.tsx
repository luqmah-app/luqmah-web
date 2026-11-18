import Link from "next/link";
import { Logo } from "./Logo";

const navLink =
  "inline-flex min-h-11 items-center px-1 text-base font-semibold text-ink no-underline hover:text-ember";

export function SiteHeader() {
  return (
    <header className="border-b border-line bg-oat px-6 py-4">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <Link href="/" aria-label="Luqmah home" className="inline-flex">
          <Logo />
        </Link>
        <nav aria-label="Primary" className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <Link href="/how-verdicts-work" className={navLink}>
            How verdicts work
          </Link>
          {/* placeholder: no donate page yet */}
          <a href="#" className={navLink}>
            Donate
          </a>
          {/* placeholder: App Store and Google Play links not live yet */}
          <a
            href="#"
            className="inline-flex min-h-11 items-center rounded-full bg-persimmon px-5 text-base font-bold text-ink no-underline"
          >
            Get the app
          </a>
        </nav>
      </div>
    </header>
  );
}
