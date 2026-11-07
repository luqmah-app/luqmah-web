import Link from "next/link";
import { Logo } from "./Logo";

export function SiteHeader() {
  return (
    <header className="border-b border-ink/15">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4"
      >
        <Link href="/" aria-label="Luqmah home">
          <Logo />
        </Link>
        <div className="flex gap-5 font-sans text-sm">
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
