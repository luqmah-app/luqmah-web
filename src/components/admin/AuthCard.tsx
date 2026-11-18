import type { ReactNode } from "react";
import { Logo } from "@/components/site/Logo";

/** The centered card the sign-in and reset-password pages sit in, outside the admin shell. */
export function AuthCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="mx-auto box-border flex w-full max-w-[420px] flex-col items-center gap-6 px-4 py-12">
      <Logo />
      <div className="box-border flex w-full flex-col gap-5 rounded-card border border-line bg-white p-[clamp(20px,5vw,28px)]">
        <div className="flex flex-col gap-2">
          <span className="self-start rounded-full bg-butter px-2.5 py-1 text-xs font-bold tracking-[0.08em] text-ink uppercase">
            Review panel
          </span>
          <h1 className="font-display text-[28px] leading-[1.15] font-extrabold">{title}</h1>
        </div>
        {children}
      </div>
    </main>
  );
}
