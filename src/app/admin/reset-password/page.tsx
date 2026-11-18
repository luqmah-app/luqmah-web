"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { AuthCard } from "@/components/admin/AuthCard";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { getSupabase, supabaseConfigured } from "@/lib/supabase";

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
    <AuthCard title={mode === "update" ? "Set a new password" : "Reset password"}>
      {!supabaseConfigured ? (
        <p role="alert" className="text-[15px] text-haram-text">
          Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.
        </p>
      ) : mode === "sent" ? (
        <p className="text-[15px] leading-[1.55] text-body">
          If an account exists for that email, a reset link is on its way.
        </p>
      ) : (
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <Field
            id="reset-value"
            label={mode === "update" ? "New password" : "Email"}
            type={mode === "update" ? "password" : "email"}
            required
            autoComplete={mode === "update" ? "new-password" : "email"}
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          {error && (
            <p role="alert" className="text-[15px] break-words text-haram-text">
              {error}
            </p>
          )}
          <Button type="submit" disabled={busy} className="w-full">
            {mode === "update" ? "Save password" : "Send reset link"}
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
