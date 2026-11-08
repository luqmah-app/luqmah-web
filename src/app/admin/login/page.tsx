"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { Logo } from "@/components/site/Logo";
import { useAuth } from "@/lib/auth";
import { supabaseConfigured } from "@/lib/supabase";

const inputClass = "mt-1 w-full border border-ink/25 bg-sand px-3 py-2 focus:border-teal focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-teal";

export default function LoginPage() {
  const { status, error, signIn } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (status === "signedIn") router.replace("/admin");
  }, [status, router]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setFormError(null);
    try {
      await signIn(email, password);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Sign-in failed.");
    } finally {
      setSubmitting(false);
    }
  }

  const shownError = formError ?? error;

  return (
    <main className="mx-auto mt-16 w-full max-w-sm px-4">
      <Logo />
      <div className="mt-6 border border-ink/15 bg-panel p-6">
        <h1 className="font-display text-3xl">Admin sign in</h1>
        {!supabaseConfigured ? (
          <p role="alert" className="mt-4 text-sm text-doubt">
            Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and
            NEXT_PUBLIC_SUPABASE_ANON_KEY.
          </p>
        ) : (
          <form onSubmit={onSubmit} className="mt-4 space-y-4 text-sm">
            <label className="block font-semibold">
              Email
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
              />
            </label>
            <label className="block font-semibold">
              Password
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputClass}
              />
            </label>
            {shownError && (
              <p role="alert" className="text-doubt">
                {shownError}
              </p>
            )}
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-teal px-4 py-2 font-semibold text-panel disabled:opacity-60"
            >
              {submitting ? "Signing in..." : "Sign in"}
            </button>
            <Link href="/admin/reset-password" className="block text-teal hover:underline">
              Forgot your password?
            </Link>
          </form>
        )}
      </div>
    </main>
  );
}
