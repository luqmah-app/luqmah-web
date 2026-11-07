"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { Logo } from "@/components/site/Logo";
import { canReview, isAdmin, useAuth } from "@/lib/auth";

const NAV = [
  { label: "Replies", href: "/admin/replies", adminOnly: false },
  { label: "Pending outreach", href: "/admin/outreach/pending", adminOnly: false },
  { label: "Missing contacts", href: "/admin/outreach/missing-contact", adminOnly: false },
  { label: "No reply", href: "/admin/outreach/no-reply", adminOnly: true },
  { label: "Company contacts", href: "/admin/company-contacts", adminOnly: true },
  { label: "Users", href: "/admin/users", adminOnly: true },
];

const buttonClass =
  "border border-ink/25 bg-panel px-3 py-1.5 text-sm font-semibold hover:border-teal hover:text-teal";

export function AdminGuard({ children }: { children: ReactNode }) {
  const { status, me, signOut } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (status === "signedOut") router.replace("/admin/login");
  }, [status, router]);

  if (status !== "signedIn" || !me) {
    return (
      <p className="p-8 text-sm opacity-70">
        {status === "signedOut" ? "Redirecting to sign in..." : "Loading..."}
      </p>
    );
  }

  if (!canReview(me)) {
    return (
      <main className="mx-auto mt-16 max-w-md border border-ink/15 bg-panel p-8">
        <h1 className="font-display text-3xl">You don&apos;t have access</h1>
        <p className="mt-3 text-sm">
          {me.email} is not an admin or scholar account. Ask an admin to change your role.
        </p>
        <button type="button" onClick={() => void signOut()} className={`${buttonClass} mt-6`}>
          Sign out
        </button>
      </main>
    );
  }

  const admin = isAdmin(me);
  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b-4 border-gold bg-sand-deep">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 px-4 py-3 lg:px-8">
          <Link href="/admin" aria-label="Admin home">
            <Logo />
          </Link>
          <nav aria-label="Admin" className="flex flex-1 flex-wrap gap-x-5 gap-y-1 text-sm font-semibold">
            {NAV.filter((item) => admin || !item.adminOnly).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname.startsWith(item.href) ? "page" : undefined}
                className="hover:underline aria-[current=page]:text-teal aria-[current=page]:underline"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3 text-sm">
            <span className="opacity-70">
              {me.email} ({me.role})
            </span>
            <button type="button" onClick={() => void signOut()} className={buttonClass}>
              Sign out
            </button>
          </div>
        </div>
      </header>
      <main className="w-full flex-1 px-4 py-6 lg:px-8">{children}</main>
    </div>
  );
}
