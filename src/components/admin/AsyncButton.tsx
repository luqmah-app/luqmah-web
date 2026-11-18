"use client";

import { useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { ApiError } from "@/lib/api";

export function errorMessage(e: unknown): string {
  if (e instanceof ApiError) return e.message;
  return "Could not reach the server. Try again.";
}

export function AsyncButton({
  onClick,
  children,
  className = "",
  variant = "primary",
  disabled = false,
}: {
  onClick: () => Promise<void>;
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "destructive";
  /** Disabled from outside, e.g. while a sibling action in the same row is pending. */
  disabled?: boolean;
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
    <span className="inline-flex flex-col items-start gap-1">
      <Button
        size="sm"
        variant={variant}
        onClick={() => void run()}
        disabled={pending || disabled}
        className={`whitespace-nowrap ${className}`}
      >
        {children}
      </Button>
      {error && (
        <span role="alert" className="text-[13px] break-words text-haram-text">
          {error}
        </span>
      )}
    </span>
  );
}
