"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import type { PendingReply, ProductStatus } from "@/lib/types";
import { AsyncButton, errorMessage } from "@/components/admin/AsyncButton";
import { DataState } from "@/components/admin/DataState";
import { VerdictTag } from "@/components/VerdictTag";

const CHOICES: ProductStatus[] = ["HALAL", "DOUBTFUL", "HARAM"];

function initialChoice(r: PendingReply): ProductStatus {
  if (r.suggestedStatus && r.suggestedStatus !== "UNKNOWN") return r.suggestedStatus;
  return r.currentStatus === "UNKNOWN" ? "DOUBTFUL" : r.currentStatus;
}

function ReplyRow({
  reply,
  token,
  onDone,
}: {
  reply: PendingReply;
  token: string;
  onDone: () => void;
}) {
  const [status, setStatus] = useState<ProductStatus>(initialChoice(reply));
  const [reason, setReason] = useState("");
  // One action at a time per row: the backend has no lock against a second approve or reject.
  const [busy, setBusy] = useState(false);
  const busyRef = useRef(false); // blocks a sibling click before React re-renders
  const base = `/api/admin/replies/${reply.replyId}`;
  const hasSuggestion = !!reply.suggestedStatus && reply.suggestedStatus !== "UNKNOWN";

  async function post(path: string, query?: Record<string, string | undefined>) {
    if (busyRef.current) return;
    busyRef.current = true;
    setBusy(true);
    try {
      await apiFetch(`${base}/${path}`, { token, method: "POST", query });
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
    onDone();
  }

  return (
    <li className="border border-ink/15 bg-panel p-4 font-sans">
      <h2 className="font-display text-xl break-words">
        <Link href={`/admin/products/${reply.productId}`} className="underline">
          {reply.productName || "Unnamed product"}
        </Link>
      </h2>
      <p className="text-sm text-ink/70 break-words">{reply.company || "Unknown company"}</p>
      <dl className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
        <div className="flex items-center gap-2">
          <dt>Current</dt>
          <dd>
            <VerdictTag status={reply.currentStatus} />
          </dd>
        </div>
        <div className="flex items-center gap-2">
          <dt>AI suggests</dt>
          <dd>
            {reply.suggestedStatus ? (
              <VerdictTag status={reply.suggestedStatus} />
            ) : (
              "No suggestion"
            )}
          </dd>
        </div>
      </dl>
      {reply.suggestedReason && (
        <p className="mt-2 text-sm break-words">{reply.suggestedReason}</p>
      )}
      <p className="mt-3 font-semibold break-words">{reply.subject}</p>
      <p className="mt-1 whitespace-pre-wrap text-sm break-words">{reply.body}</p>

      <div className="mt-4 flex flex-wrap items-start gap-2">
        {hasSuggestion && (
          <AsyncButton
            onClick={() => post("approve")}
            disabled={busy}
            className="bg-teal text-panel"
          >
            Approve suggestion
          </AsyncButton>
        )}
        <AsyncButton onClick={() => post("reject")} disabled={busy}>
          Reject
        </AsyncButton>
      </div>

      <div className="mt-4 flex flex-wrap items-end gap-2">
        <label className="flex flex-col text-xs">
          Status
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as ProductStatus)}
            className="mt-1 border border-ink/30 bg-panel px-2 py-1.5 text-sm"
          >
            {CHOICES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label className="flex min-w-48 flex-1 flex-col text-xs">
          Reason
          <input
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="mt-1 border border-ink/30 bg-panel px-2 py-1.5 text-sm"
          />
        </label>
        <AsyncButton
          onClick={() => post("approve", { status, reason: reason.trim() || undefined })}
          disabled={busy}
        >
          Approve with this status
        </AsyncButton>
      </div>
    </li>
  );
}

export default function RepliesPage() {
  const { token } = useAuth();
  const [replies, setReplies] = useState<PendingReply[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;
    apiFetch<PendingReply[]>("/api/admin/replies/pending", { token })
      .then(setReplies)
      .catch((e) => setError(errorMessage(e)));
  }, [token]);

  const remove = (id: number) =>
    setReplies((r) => (r ? r.filter((x) => x.replyId !== id) : r));

  return (
    <div>
      <h1 className="font-display text-3xl">Replies</h1>
      <DataState
        loading={replies === null && !error}
        error={error}
        empty={replies?.length === 0}
        emptyText="Nothing waiting"
      >
        <ul className="mt-4 flex flex-col gap-4">
          {replies?.map((r) => (
            <ReplyRow key={r.replyId} reply={r} token={token!} onDone={() => remove(r.replyId)} />
          ))}
        </ul>
      </DataState>
    </div>
  );
}
