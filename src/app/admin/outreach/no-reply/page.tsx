"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ApiError, apiFetch } from "@/lib/api";
import { isAdmin, useAuth } from "@/lib/auth";
import type { NoReplyOutreach } from "@/lib/types";
import { AsyncButton, errorMessage } from "@/components/admin/AsyncButton";
import { DataState } from "@/components/admin/DataState";

export default function NoReplyPage() {
  const { token, me } = useAuth();
  const allowed = isAdmin(me);
  const [rows, setRows] = useState<NoReplyOutreach[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token || !allowed) return;
    apiFetch<NoReplyOutreach[]>("/api/admin/outreach/no-reply", { token })
      .then(setRows)
      .catch((e) => setError(errorMessage(e)));
  }, [token, allowed]);

  async function resend(id: number) {
    try {
      await apiFetch(`/api/products/${id}/send-manufacturer-email`, {
        token: token!,
        method: "POST",
        query: { resend: true },
      });
    } catch (e) {
      if (e instanceof ApiError && e.status === 502) throw new ApiError(502, "Email failed to send");
      throw e;
    }
    setRows((r) => (r ? r.filter((x) => x.productId !== id) : r));
  }

  if (!allowed) return <p className="font-sans">You don&apos;t have access</p>;

  return (
    <div>
      <h1 className="font-display text-3xl">No reply</h1>
      <DataState
        loading={rows === null && !error}
        error={error}
        empty={rows?.length === 0}
        emptyText="Nothing waiting"
      >
        <ul className="mt-4 flex flex-col gap-3">
          {rows?.map((r) => (
            <li
              key={r.productId}
              className="flex flex-wrap items-center justify-between gap-3 border border-ink/15 bg-panel p-4 font-sans"
            >
              <div className="min-w-0 flex-1">
                <h2 className="font-display text-lg break-words">
                  <Link href={`/admin/products/${r.productId}`} className="underline">
                    {r.productName || "Unnamed product"}
                  </Link>
                </h2>
                <p className="text-sm text-ink/70 break-words">{r.company || "Unknown company"}</p>
                <p className="text-sm break-words">{r.manufacturerEmail}</p>
                <p className="text-sm font-semibold">
                  {r.daysWaiting} {r.daysWaiting === 1 ? "day" : "days"} waiting
                </p>
              </div>
              <AsyncButton onClick={() => resend(r.productId)}>Resend</AsyncButton>
            </li>
          ))}
        </ul>
      </DataState>
    </div>
  );
}
