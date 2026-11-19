"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { AuthCard } from "@/components/admin/AuthCard";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { getSupabase, supabaseConfigured } from "@/lib/supabase";

// The reset email links to /auth/confirm, which sends the user on to /reset-password.
export default function ResetPasswordPage() {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const supabase = getSupabase();
    if (!supabase) return;
    setBusy(true);
    setError(null);
    const { error } = await supabase.auth.resetPasswordForEmail(email);
    setBusy(false);
    if (error) setError(error.message);
    else setSent(true);
  }

  return (
    <AuthCard title="Reset password">
      {!supabaseConfigured ? (
        <p role="alert" className="text-[15px] text-haram-text">
          Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.
        </p>
      ) : sent ? (
        <p className="text-[15px] leading-[1.55] text-body">
          If an account exists for that email, a reset link is on its way.
        </p>
      ) : (
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <Field
            id="reset-value"
            label="Email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {error && (
            <p role="alert" className="text-[15px] break-words text-haram-text">
              {error}
            </p>
          )}
          <Button type="submit" disabled={busy} className="w-full">
            Send reset link
          </Button>
        </form>
      )}
      <Link
        href="/admin/login"
        className="inline-flex min-h-11 items-center self-center text-[15px] font-semibold text-ember hover:text-ink"
      >
        Back to sign in
      </Link>
    </AuthCard>
  );
}
