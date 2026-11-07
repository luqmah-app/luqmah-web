import Link from "next/link";
import { Logo } from "./Logo";

export function SiteHeader() {
  return (
    <header className="border-b-[6px] border-gold bg-sand-deep">
      <nav
        aria-label="Main"
        className="flex h-16 items-center justify-between gap-3 px-4 lg:h-[76px] lg:px-20"
      >
        <Link href="/" aria-label="Luqmah home">
          <Logo />
        </Link>
        <div className="flex gap-3 font-sans text-[13px] font-semibold whitespace-nowrap opacity-85 sm:gap-9 sm:text-base">
          <Link href="/how-verdicts-work" className="hover:underline">
            How verdicts work
          </Link>
          <Link href="/privacy" className="hover:underline">
            Privacy
          </Link>
        </div>
      </nav>
    </header>
  );
}
