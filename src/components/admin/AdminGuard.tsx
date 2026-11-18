"use client";

import { BookOpen, Inbox, Mail, User, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Logo } from "@/components/site/Logo";
import { Button } from "@/components/ui/Button";
import { apiFetch } from "@/lib/api";
import { canReview, isAdmin, useAuth } from "@/lib/auth";
import type { PendingReply } from "@/lib/types";

type NavItem = { label: string; href: string; icon: LucideIcon; adminOnly: boolean };

const NAV: NavItem[] = [
  { label: "Replies to review", href: "/admin/replies", icon: Inbox, adminOnly: false },
  { label: "Outreach", href: "/admin/outreach", icon: Mail, adminOnly: false },
  { label: "Contacts", href: "/admin/company-contacts", icon: BookOpen, adminOnly: true },
  { label: "Team", href: "/admin/users", icon: User, adminOnly: true },
];

const ROLE_LABEL = { ADMIN: "Admin", SCHOLAR: "Scholar", USER: "User" } as const;

export function AdminGuard({ children }: { children: ReactNode }) {
  const { status, me, token, signOut } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [pending, setPending] = useState<number | null>(null);
  const allowed = canReview(me);

  useEffect(() => {
    if (status === "signedOut") router.replace("/admin/login");
  }, [status, router]);

  // Re-counted on every navigation, so the badge drops after a reply is approved or rejected.
  useEffect(() => {
    if (!token || !allowed) return;
    apiFetch<PendingReply[]>("/api/admin/replies/pending", { token }).then(
      (list) => setPending(list.length),
      () => setPending(null),
    );
  }, [token, allowed, pathname]);

  if (status !== "signedIn" || !me) {
    return (
      <p className="p-8 text-sm text-muted">
        {status === "signedOut" ? "Redirecting to sign in..." : "Loading..."}
      </p>
    );
  }

  if (!allowed) {
    return (
      <main className="mx-auto mt-16 w-full max-w-md px-4">
        <div className="rounded-card border border-line bg-white p-8">
          <h1 className="font-display text-[28px] leading-[1.15] font-extrabold">
            You don&apos;t have access
          </h1>
          <p className="mt-3 text-[15px] break-words text-body">
            {me.email} is not an admin or scholar account. Ask an admin to change your role.
          </p>
          <Button variant="secondary" size="sm" onClick={() => void signOut()} className="mt-6">
            Sign out
          </Button>
        </div>
      </main>
    );
  }

  const admin = isAdmin(me);
  return (
    <div className="flex flex-1 flex-wrap bg-admin-bg text-ink">
      <aside className="box-border flex shrink grow basis-56 flex-col gap-6 bg-ink px-3 py-6 text-oat">
        <div className="flex flex-col gap-2.5 px-2">
          <Link href="/admin/replies" aria-label="Luqmah admin home" className="self-start">
            <Logo lockup="latin" variant="reverse" width={140} />
          </Link>
          <span className="self-start rounded-full bg-butter px-2.5 py-1 text-xs font-bold tracking-[0.08em] text-ink uppercase">
            Review panel
          </span>
        </div>
        <nav aria-label="Admin" className="flex flex-col gap-1">
          {NAV.filter((item) => admin || !item.adminOnly).map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname.startsWith(item.href) ? "page" : undefined}
                className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-[15px] font-semibold text-oat no-underline hover:bg-ink-raised aria-[current=page]:bg-ink-raised"
              >
                <Icon size={18} aria-hidden="true" />
                {item.label}
                {item.href === "/admin/replies" && !!pending && (
                  <span className="ml-auto box-border flex h-6 min-w-6 items-center justify-center rounded-xl bg-persimmon px-2 text-[13px] font-bold text-ink">
                    {pending}
                    <span className="sr-only"> waiting</span>
                  </span>
                )}
                {item.adminOnly && (
                  <span className="ml-auto text-[11px] font-bold tracking-[0.08em] text-on-dark-muted uppercase">
                    Admin
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto flex flex-col gap-1.5 px-2 text-sm text-on-dark-muted">
          <span className="break-all">{me.email}</span>
          <span>{ROLE_LABEL[me.role]}</span>
          <button
            type="button"
            onClick={() => void signOut()}
            className="inline-flex min-h-11 cursor-pointer items-center self-start font-semibold text-oat underline hover:text-butter"
          >
            Sign out
          </button>
        </div>
      </aside>
      <main className="box-border min-w-0 shrink grow-[999] basis-[560px] px-[clamp(16px,3.5vw,40px)] py-8">
        {children}
      </main>
    </div>
  );
}
