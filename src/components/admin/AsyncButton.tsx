"use client";

import { useRef, useState, type ReactNode } from "react";
import { ApiError } from "@/lib/api";

export function errorMessage(e: unknown): string {
  if (e instanceof ApiError) return e.message;
  return "Could not reach the server. Try again.";
}

export function AsyncButton({
  onClick,
  children,
  className = "",
}: {
  onClick: () => Promise<void>;
  children: ReactNode;
  className?: string;
}) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const busy = useRef(false); // blocks a second click before React re-renders

  async function run() {
    if (busy.current) return;
    busy.current = true;
    setPending(true);
    setError(null);
    try {
      await onClick();
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      busy.current = false;
      setPending(false);
    }
  }

  return (
    <span className="inline-flex flex-col gap-1">
      <button
        type="button"
        onClick={run}
        disabled={pending}
        className={`rounded-sm border border-ink/30 px-3 py-1.5 font-sans text-sm font-semibold disabled:opacity-50 ${className}`}
      >
        {children}
      </button>
      {error && (
        <span role="alert" className="font-sans text-xs text-haram break-words">
          {error}
        </span>
      )}
    </span>
  );
}
