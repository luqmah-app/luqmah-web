"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { errorMessage } from "@/components/admin/AsyncButton";
import { DataState } from "@/components/admin/DataState";
import { Button } from "@/components/ui/Button";
import { IngredientChip } from "@/components/ui/IngredientChip";
import { VERDICT } from "@/components/ui/verdict";
import { VerdictPill } from "@/components/ui/VerdictPill";
import { ApiError, apiFetch } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { formatDateTime } from "@/lib/time";
import type { PendingReply, Product, ProductStatus } from "@/lib/types";

type Mode = "accept" | "override";
const CHOICES: ProductStatus[] = ["HALAL", "DOUBTFUL", "HARAM"];

function initialChoice(r: PendingReply): ProductStatus {
  if (r.suggestedStatus && r.suggestedStatus !== "UNKNOWN") return r.suggestedStatus;
  return r.currentStatus === "UNKNOWN" ? "DOUBTFUL" : r.currentStatus;
}

function Card({ title, aside, className = "", children }: {
  title: string;
  aside?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      className={`flex flex-col gap-4 rounded-card border border-line p-6 ${className || "bg-white"}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-[22px] leading-[1.2] font-extrabold">{title}</h2>
        {aside}
      </div>
      {children}
    </section>
  );
}

function ModeOption({ value, mode, title, sub, onPick }: {
  value: Mode;
  mode: Mode;
  title: string;
  sub: string;
  onPick: (m: Mode) => void;
}) {
  const on = value === mode;
  return (
    <label
      className={`flex cursor-pointer items-start gap-3 rounded-note border-2 bg-white px-4 py-3.5 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-ink ${on ? "border-ink" : "border-field"}`}
    >
      <input
        type="radio"
        name="decision"
        value={value}
        checked={on}
        onChange={() => onPick(value)}
        className="sr-only"
      />
      <span
        aria-hidden="true"
        className="mt-px box-border flex size-5 shrink-0 items-center justify-center rounded-full border-2 border-ink"
      >
        <span className={`size-2.5 rounded-full ${on ? "bg-ink" : "bg-transparent"}`} />
      </span>
      <span className="flex flex-col gap-0.5">
        <span className="text-base font-bold">{title}</span>
        <span className="text-sm text-body">{sub}</span>
      </span>
    </label>
  );
}

export default function ReviewReplyPage() {
  const { token } = useAuth();
  const router = useRouter();
  const { replyId } = useParams<{ replyId: string }>();
  const [reply, setReply] = useState<PendingReply | null>(null);
  const [missing, setMissing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [product, setProduct] = useState<Product | null>(null);
  const [productError, setProductError] = useState<string | null>(null);
  const [mode, setMode] = useState<Mode>("accept");
  const [status, setStatus] = useState<ProductStatus>("HALAL");
  const [reason, setReason] = useState("");
  const [reasonMissing, setReasonMissing] = useState(false);
  const [confirmReject, setConfirmReject] = useState(false);
  // One decision at a time: the backend has no lock against a second approve or reject.
  const [busy, setBusy] = useState(false);
  const busyRef = useRef(false); // blocks a second click before React re-renders
  const [actionError, setActionError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;
    // No single-reply endpoint: find it in the pending list.
    apiFetch<PendingReply[]>("/api/admin/replies/pending", { token })
      .then((list) => {
        const found = list.find((r) => String(r.replyId) === replyId);
        if (!found) {
          setMissing(true);
          return;
        }
        setReply(found);
        setStatus(initialChoice(found));
        if (!found.suggestedStatus || found.suggestedStatus === "UNKNOWN") setMode("override");
        apiFetch<Product>(`/api/products/${found.productId}`, { token })
          .then(setProduct)
          .catch((e) =>
            setProductError(
              e instanceof ApiError && e.status === 404 ? "Product not found" : errorMessage(e),
            ),
          );
      })
      .catch((e) => setError(errorMessage(e)));
  }, [token, replyId]);

  async function decide(path: "approve" | "reject", query?: Record<string, string | undefined>) {
    if (busyRef.current || !reply) return;
    busyRef.current = true;
    setBusy(true);
    setActionError(null);
    try {
      await apiFetch(`/api/admin/replies/${reply.replyId}/${path}`, {
        token: token!,
        method: "POST",
        query,
      });
      router.push("/admin/replies");
    } catch (e) {
      setActionError(errorMessage(e));
      busyRef.current = false;
      setBusy(false);
    }
  }

  const back = (
    <Link
      href="/admin/replies"
      className="mb-[18px] inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-ember hover:text-ink"
    >
      <ArrowLeft size={16} aria-hidden="true" />
      Replies to review
    </Link>
  );

  if (missing) {
    return (
      <div>
        {back}
        <p className="text-base text-body">This reply was already reviewed or doesn&apos;t exist.</p>
      </div>
    );
  }

  const suggested =
    reply?.suggestedStatus && reply.suggestedStatus !== "UNKNOWN" ? reply.suggestedStatus : null;
  const current = reply ? VERDICT[reply.currentStatus] : null;

  return (
    <div>
      {back}
      <DataState loading={reply === null && !error} error={error} empty={false} emptyText="">
        {reply && current && (
          <>
            <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
              <div className="flex min-w-0 flex-col gap-1.5">
                <h1 className="font-display text-[length:clamp(1.75rem,1.4rem+0.8vw,2rem)] leading-[1.15] font-extrabold break-words">
                  {reply.productName || "Unnamed product"}
                </h1>
                <p className="text-[15px] break-words text-muted">
                  {reply.company || "Unknown company"}
                  {product?.barcode && <> · UPC {product.barcode}</>} ·{" "}
                  <Link href={`/admin/products/${reply.productId}`} className="text-ember hover:text-ink">
                    Product #{reply.productId}
                  </Link>
                </p>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-muted">
                Current verdict <VerdictPill status={reply.currentStatus} />
              </div>
            </div>

            <div className="flex flex-wrap items-start gap-6">
              <div className="flex min-w-0 shrink grow basis-[460px] flex-col gap-6">
                <Card title="Manufacturer's reply">
                  <div className="flex flex-col gap-1 text-sm text-muted">
                    <p className="break-words">
                      <strong className="text-ink">Subject:</strong> {reply.subject || "(no subject)"}
                    </p>
                    <p>
                      <strong className="text-ink">Received:</strong>{" "}
                      <time dateTime={reply.receivedAt}>{formatDateTime(reply.receivedAt)}</time>
                    </p>
                  </div>
                  <div className="h-px bg-line" />
                  <p className="text-base leading-[1.65] break-words whitespace-pre-wrap">{reply.body}</p>
                </Card>

                <Card
                  title={
                    reply.currentStatus === "UNKNOWN"
                      ? "Why it's being checked"
                      : `Why it's ${current.label.toLowerCase()} now`
                  }
                >
                  {productError ? (
                    <p role="alert" className="break-words text-haram-text">
                      {productError}
                    </p>
                  ) : !product ? (
                    <p className="text-muted">Loading</p>
                  ) : (
                    <>
                      {product.flaggedIngredients.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {product.flaggedIngredients.map((i) => (
                            <IngredientChip key={i} status={product.status}>
                              {i}
                            </IngredientChip>
                          ))}
                        </div>
                      )}
                      <p className="text-[15px] leading-[1.55] break-words text-body">
                        {product.verdictReason || "No reason recorded."}
                      </p>
                    </>
                  )}
                </Card>
              </div>

              <div className="flex min-w-0 shrink grow basis-[380px] flex-col gap-6">
                <Card
                  title="AI suggestion"
                  className="bg-oat"
                  aside={
                    <span className="text-xs font-bold tracking-[0.08em] text-muted uppercase">
                      Suggestion only
                    </span>
                  }
                >
                  <div>
                    {suggested ? (
                      <VerdictPill status={suggested} />
                    ) : (
                      <span className="text-muted">No suggestion</span>
                    )}
                  </div>
                  {reply.suggestedReason && (
                    <p className="text-[15px] leading-[1.55] break-words text-body">
                      {reply.suggestedReason}
                    </p>
                  )}
                </Card>

                <Card title="Your decision">
                  <fieldset className="flex flex-col gap-2.5">
                    <legend className="sr-only">Decision</legend>
                    {suggested && (
                      <ModeOption
                        value="accept"
                        mode={mode}
                        title="Approve the suggestion"
                        sub={`Sets the verdict to ${VERDICT[suggested].label} with the AI's reason.`}
                        onPick={setMode}
                      />
                    )}
                    <ModeOption
                      value="override"
                      mode={mode}
                      title="Set a different verdict"
                      sub="Pick the verdict and write the reason users will see."
                      onPick={setMode}
                    />
                  </fieldset>

                  {mode === "override" && (
                    <div className="flex flex-col gap-3.5">
                      <div role="group" aria-label="New verdict" className="grid grid-cols-3 gap-2">
                        {CHOICES.map((s) => {
                          const v = VERDICT[s];
                          const Icon = v.icon;
                          const on = s === status;
                          return (
                            <button
                              key={s}
                              type="button"
                              aria-pressed={on}
                              onClick={() => setStatus(s)}
                              className={`inline-flex h-11 min-w-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border-[1.5px] border-field text-[15px] font-bold ${on ? "bg-ink text-oat" : "bg-white text-ink"}`}
                            >
                              <Icon size={16} strokeWidth={2.6} aria-hidden="true" />
                              {v.label}
                            </button>
                          );
                        })}
                      </div>
                      <div className="flex flex-col gap-2">
                        <label htmlFor="review-reason" className="text-sm font-bold">
                          Reason users will see
                        </label>
                        <textarea
                          id="review-reason"
                          rows={3}
                          value={reason}
                          onChange={(e) => {
                            setReason(e.target.value);
                            setReasonMissing(false);
                          }}
                          placeholder="Required. Replaces the current reason."
                          aria-invalid={reasonMissing || undefined}
                          aria-describedby={reasonMissing ? "review-reason-error" : undefined}
                          className={`box-border resize-y rounded-input bg-white px-3.5 py-3 font-sans text-[15px] text-ink ${reasonMissing ? "border-2 border-haram-solid" : "border-[1.5px] border-field focus:border-2 focus:border-ink focus-visible:outline-none!"}`}
                        />
                        {reasonMissing && (
                          <p id="review-reason-error" role="alert" className="text-[13px] text-haram-text">
                            Enter the reason users will see.
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {!confirmReject && (
                    <div className="flex flex-wrap gap-2.5">
                      <Button
                        disabled={busy}
                        onClick={() => {
                          if (mode === "accept" && suggested) return void decide("approve");
                          // A different verdict needs its own reason, same as a product override.
                          if (!reason.trim()) return setReasonMissing(true);
                          void decide("approve", { status, reason: reason.trim() });
                        }}
                      >
                        Approve: {VERDICT[mode === "accept" && suggested ? suggested : status].label}
                      </Button>
                      <Button variant="secondary" disabled={busy} onClick={() => setConfirmReject(true)}>
                        Reject reply
                      </Button>
                    </div>
                  )}
                  {confirmReject && (
                    <div className="flex flex-col gap-3 rounded-note border-2 border-haram-solid bg-haram-tint p-4">
                      <p className="text-[15px] font-bold text-haram-text">
                        Reject this reply? The current verdict stays as it is.
                      </p>
                      <div className="flex flex-wrap items-start gap-2.5">
                        <Button variant="destructive" size="sm" disabled={busy} onClick={() => void decide("reject")}>
                          Yes, reject
                        </Button>
                        <Button
                          variant="secondary"
                          size="sm"
                          disabled={busy}
                          onClick={() => setConfirmReject(false)}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  )}
                  {actionError && (
                    <p role="alert" className="text-sm break-words text-haram-text">
                      {actionError}
                    </p>
                  )}
                  <p className="text-sm leading-normal text-muted">
                    Rejecting keeps the current verdict. People following this product are emailed
                    only if the verdict changes.
                  </p>
                </Card>
              </div>
            </div>
          </>
        )}
      </DataState>
    </div>
  );
}
