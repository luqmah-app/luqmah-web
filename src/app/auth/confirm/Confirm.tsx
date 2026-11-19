"use client";

import type { EmailOtpType } from "@supabase/supabase-js";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AUTH_LINK, AUTH_TITLE, NOT_CONFIGURED } from "@/components/site/AuthPanel";
import { getSupabase, supabaseConfigured } from "@/lib/supabase";

const TYPES: EmailOtpType[] = ["signup", "invite", "magiclink", "email", "email_change", "recovery"];

/** Verifies the token_hash link from a Luqmah auth email. */
export function Confirm() {
  const router = useRouter();
  const params = useSearchParams();
  const tokenHash = params.get("token_hash");
  const rawType = params.get("type");
  const type = TYPES.find((t) => t === rawType);
  const [status, setStatus] = useState<"checking" | "confirmed" | "failed">("checking");
  // Tokens are single use, so React's dev double effect must not verify twice.
  const started = useRef(false);

  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase || !tokenHash || !type || started.current) return;
    started.current = true;
    supabase.auth.verifyOtp({ token_hash: tokenHash, type }).then(({ error }) => {
      if (error) setStatus("failed");
      // invited users have no password yet, so they set one the same way as a reset
      else if (type === "recovery" || type === "invite") router.replace("/reset-password");
      else setStatus("confirmed");
    });
  }, [tokenHash, type, router]);

  if (!supabaseConfigured) {
    return (
      <p role="alert" className="text-[15px] text-haram-text">
        {NOT_CONFIGURED}
      </p>
    );
  }

  if (!tokenHash || !type || status === "failed") {
    return (
      <>
        <h1 className={AUTH_TITLE}>Link not valid</h1>
        <p role="alert">This link has expired or was already used. Request a new one from the app.</p>
        <Link href="/" className={AUTH_LINK}>
          Go to the homepage
        </Link>
      </>
    );
  }

  if (status === "confirmed") {
    return (
      <>
        <h1 className={AUTH_TITLE}>Email confirmed</h1>
        <p>Email confirmed. You can go back to the Luqmah app and sign in.</p>
        <Link href="/" className={AUTH_LINK}>
          Go to the homepage
        </Link>
      </>
    );
  }

  return <p>Checking your link...</p>;
}
