import Link from "next/link";
import { Logo } from "./Logo";

const footerLink =
  "inline-flex min-h-11 items-center text-[15px] text-oat no-underline hover:underline";

export function SiteFooter() {
  return (
    <footer className="bg-ink px-6 py-12 text-oat">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-start justify-between gap-x-12 gap-y-6">
        <div className="flex flex-col gap-3.5">
          <Logo variant="reverse" />
          <p className="max-w-[24rem] text-[15px] leading-[1.55] text-on-dark-muted">
            Free halal ingredient checks for packaged food in the US. Built by volunteers and funded by
            donations.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-7">
          <Link href="/how-verdicts-work" className={footerLink}>
            How verdicts work
          </Link>
          <Link href="/privacy" className={footerLink}>
            Privacy policy
          </Link>
          {/* placeholder: no terms page yet */}
          <a href="#" className={footerLink}>
            Terms of use
          </a>
          {/* placeholder: no contact page or address yet */}
          <a href="#" className={footerLink}>
            Contact
          </a>
          {/* Not in the design: our own entry point to the admin pages. */}
          <Link href="/admin/login" className={footerLink}>
            Admin
          </Link>
        </nav>
      </div>
      <div className="mx-auto mt-8 max-w-[1200px] border-t border-on-dark-line pt-5 text-[13px] leading-normal text-on-dark-muted">
        © {new Date().getFullYear()} Luqmah · Ingredient data from Open Food Facts, available under the
        Open Database License.
      </div>
    </footer>
  );
}
