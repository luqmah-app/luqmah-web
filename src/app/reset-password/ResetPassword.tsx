"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { AUTH_LINK, AUTH_TITLE, NOT_CONFIGURED } from "@/components/site/AuthPanel";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { getSupabase, supabaseConfigured } from "@/lib/supabase";

const MIN_LENGTH = 8;

/** Sets a new password using the recovery session that /auth/confirm created. */
export function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (password.length < MIN_LENGTH) return setError(`Use at least ${MIN_LENGTH} characters.`);
    if (password !== confirm) return setError("The passwords do not match.");
    const supabase = getSupabase();
    if (!supabase) return;
    setBusy(true);
    setError(null);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) setError(error.message);
    else setDone(true);
  }

  if (!supabaseConfigured) {
    return (
      <p role="alert" className="text-[15px] text-haram-text">
        {NOT_CONFIGURED}
      </p>
    );
  }

  if (done) {
    return (
      <>
        <h1 className={AUTH_TITLE}>Password changed</h1>
        <p>Password changed. You can sign in to the Luqmah app.</p>
        <Link href="/admin/login" className={AUTH_LINK}>
          Admin? Sign in here
        </Link>
      </>
    );
  }

  return (
    <>
      <h1 className={AUTH_TITLE}>Set a new password</h1>
      <form onSubmit={onSubmit} className="flex flex-col gap-4">
        <Field
          id="new-password"
          label="New password"
          type="password"
          required
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Field
          id="confirm-password"
          label="Confirm new password"
          type="password"
          required
          autoComplete="new-password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />
        {error && (
          <p role="alert" className="text-[15px] break-words text-haram-text">
            {error}
          </p>
        )}
        <Button type="submit" disabled={busy} className="w-full">
          {busy ? "Saving..." : "Save password"}
        </Button>
      </form>
    </>
  );
}
