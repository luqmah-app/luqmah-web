import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-ink/15">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-6 lg:px-20 font-sans text-sm">
        <span>Luqmah</span>
        <div className="flex gap-5">
          <Link href="/privacy" className="hover:underline">
            Privacy
          </Link>
          <Link href="/admin/login" className="hover:underline">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
