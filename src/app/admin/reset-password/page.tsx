"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { Logo } from "@/components/site/Logo";
import { getSupabase, supabaseConfigured } from "@/lib/supabase";

const inputClass = "mt-1 w-full border border-ink/25 bg-sand px-3 py-2 focus:border-teal focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-teal";
const buttonClass = "w-full bg-teal px-4 py-2 font-semibold text-panel disabled:opacity-60";

export default function ResetPasswordPage() {
  const router = useRouter();
  // "update" once the email link brings the user back with a recovery session.
  const [mode, setMode] = useState<"request" | "sent" | "update">("request");
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) return;
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") {
        setValue("");
        setMode("update");
      }
    });
    return () => data.subscription.unsubscribe();
  }, []);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const supabase = getSupabase();
    if (!supabase) return;
    setBusy(true);
    setError(null);
    const { error } =
      mode === "update"
        ? await supabase.auth.updateUser({ password: value })
        : await supabase.auth.resetPasswordForEmail(value, {
            redirectTo: `${window.location.origin}/admin/reset-password`,
          });
    setBusy(false);
    if (error) setError(error.message);
    else if (mode === "update") router.replace("/admin");
    else setMode("sent");
  }

  return (
    <main className="mx-auto mt-16 w-full max-w-sm px-4">
      <Logo />
      <div className="mt-6 border border-ink/15 bg-panel p-6 text-sm">
        <h1 className="font-display text-3xl">
          {mode === "update" ? "Set a new password" : "Reset password"}
        </h1>
        {!supabaseConfigured ? (
          <p role="alert" className="mt-4 text-doubt">
            Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and
            NEXT_PUBLIC_SUPABASE_ANON_KEY.
          </p>
        ) : mode === "sent" ? (
          <p className="mt-4">If an account exists for that email, a reset link is on its way.</p>
        ) : (
          <form onSubmit={onSubmit} className="mt-4 space-y-4">
            <label className="block font-semibold">
              {mode === "update" ? "New password" : "Email"}
              <input
                type={mode === "update" ? "password" : "email"}
                required
                autoComplete={mode === "update" ? "new-password" : "email"}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className={inputClass}
              />
            </label>
            {error && (
              <p role="alert" className="text-doubt">
                {error}
              </p>
            )}
            <button type="submit" disabled={busy} className={buttonClass}>
              {mode === "update" ? "Save password" : "Send reset link"}
            </button>
          </form>
        )}
        <Link href="/admin/login" className="mt-4 block text-teal hover:underline">
          Back to sign in
        </Link>
      </div>
    </main>
  );
}
