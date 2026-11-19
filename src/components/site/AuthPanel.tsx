import type { ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

/** Public-site frame for the pages that auth email links open (/auth/confirm, /reset-password). */
export function AuthPanel({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col bg-oat text-ink">
      <SiteHeader />
      <main className="flex-1 px-4 pt-10 pb-14 md:pt-16 md:pb-20">
        <div className="mx-auto box-border flex w-full max-w-[460px] flex-col gap-5 rounded-card border border-line bg-white p-[clamp(20px,5vw,28px)] text-[17px] leading-[1.55] text-body">
          {children}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

export const AUTH_TITLE = "font-display text-[28px] leading-[1.15] font-extrabold text-ink";
export const AUTH_LINK =
  "inline-flex min-h-11 items-center self-start text-[15px] font-semibold text-ember underline hover:text-ink";
export const NOT_CONFIGURED =
  "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.";
