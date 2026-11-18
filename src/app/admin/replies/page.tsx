"use client";

import { ArrowRight, Info } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { errorMessage } from "@/components/admin/AsyncButton";
import { DataState } from "@/components/admin/DataState";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { VerdictPill } from "@/components/ui/VerdictPill";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { formatDateTime, timeAgo } from "@/lib/time";
import type { PendingReply } from "@/lib/types";

const th =
  "border-b border-line px-4 py-3.5 text-left text-xs font-bold tracking-[0.08em] whitespace-nowrap text-muted uppercase";
const td = "border-b border-line p-4 align-top text-[15px] leading-[1.45]";

/** UNKNOWN from the AI means it could not tell, so it reads as no suggestion. */
const hasSuggestion = (r: Pick<PendingReply, "suggestedStatus">) =>
  !!r.suggestedStatus && r.suggestedStatus !== "UNKNOWN";

function ProductLookup() {
  const router = useRouter();
  const [productId, setProductId] = useState("");

  function go(e: FormEvent) {
    e.preventDefault();
    const id = productId.trim();
    if (/^\d+$/.test(id)) router.push(`/admin/products/${id}`);
  }

  return (
    <form onSubmit={go} className="flex items-end gap-2">
      <Field
        id="product-id"
        label="Go to product id"
        inputMode="numeric"
        pattern="[0-9]+"
        required
        value={productId}
        onChange={(e) => setProductId(e.target.value)}
        className="w-36"
      />
      <Button type="submit" variant="secondary" size="sm" className="mb-1.5">
        Open
      </Button>
    </form>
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

  return (
    <div>
      <div className="mb-7 flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-4xl leading-[1.1] font-extrabold">Replies to review</h1>
          <p className="max-w-[46rem] text-base leading-[1.55] text-body">
            Manufacturer replies with the AI&apos;s suggested verdict. Nothing changes until a scholar
            or admin approves.
          </p>
        </div>
        <ProductLookup />
      </div>
      <DataState
        loading={replies === null && !error}
        error={error}
        empty={replies?.length === 0}
        emptyText="Nothing waiting"
      >
        <div className="overflow-x-auto rounded-card border border-line bg-white">
          <table className="w-full min-w-[860px] border-collapse">
            <thead>
              <tr>
                <th scope="col" className={th}>Product</th>
                <th scope="col" className={th}>Current verdict</th>
                <th scope="col" className={th}>AI suggests</th>
                <th scope="col" className={th}>Received</th>
                <th scope="col" className={th}>
                  <span className="sr-only">Action</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {replies?.map((r) => (
                <tr key={r.replyId}>
                  <td className={`${td} break-words`}>
                    <div className="font-bold">{r.productName || "Unnamed product"}</div>
                    <div className="text-[13px] text-muted">{r.company || "Unknown company"}</div>
                  </td>
                  <td className={td}>
                    <VerdictPill status={r.currentStatus} />
                  </td>
                  <td className={td}>
                    <div className="flex flex-col items-start gap-1.5">
                      {hasSuggestion(r) ? (
                        <VerdictPill status={r.suggestedStatus!} />
                      ) : (
                        <span className="text-muted">No suggestion</span>
                      )}
                      {r.suggestedReason && (
                        <span className="break-words text-body">{r.suggestedReason}</span>
                      )}
                    </div>
                  </td>
                  <td className={`${td} whitespace-nowrap`}>
                    <time dateTime={r.receivedAt} title={formatDateTime(r.receivedAt)}>
                      {timeAgo(r.receivedAt)}
                    </time>
                  </td>
                  <td className={td}>
                    <Link
                      href={`/admin/replies/${r.replyId}`}
                      className="inline-flex items-center gap-1.5 font-bold whitespace-nowrap text-ember hover:text-ink"
                    >
                      Review
                      <span className="sr-only">
                        {" "}
                        reply about {r.productName || "unnamed product"}
                      </span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-5 flex items-center gap-2 text-sm text-muted">
          <Info size={18} aria-hidden="true" className="shrink-0" />
          AI suggestions can be wrong. Always read the reply before approving.
        </p>
      </DataState>
    </div>
  );
}
