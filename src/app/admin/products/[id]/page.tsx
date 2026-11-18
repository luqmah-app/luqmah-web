"use client";

import { ArrowRight, Clock } from "lucide-react";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { AsyncButton, errorMessage } from "@/components/admin/AsyncButton";
import { DataState } from "@/components/admin/DataState";
import { card, label, select, tableWrap, td, th } from "@/components/admin/styles";
import { Field } from "@/components/ui/Field";
import { IngredientChip } from "@/components/ui/IngredientChip";
import { NoteCard } from "@/components/ui/NoteCard";
import { VERDICT } from "@/components/ui/verdict";
import { VerdictBanner } from "@/components/ui/VerdictBanner";
import { VerdictPill } from "@/components/ui/VerdictPill";
import { ApiError, apiFetch } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { formatDate } from "@/lib/time";
import type { DataSource, Product, ProductStatus, VerdictHistoryEntry } from "@/lib/types";

const CHOICES: ProductStatus[] = ["HALAL", "DOUBTFUL", "HARAM"];

// BRAND.md section 4.
const SOURCE: Record<DataSource, string> = {
  OPEN_FOOD_FACTS: "Open Food Facts",
  MANUFACTURER: "the manufacturer",
  MANUAL: "our team",
};

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={card}>
      <h2 className="font-display text-[22px] leading-[1.2] font-extrabold">{title}</h2>
      {children}
    </section>
  );
}

export default function ProductPage() {
  const { token } = useAuth();
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [history, setHistory] = useState<VerdictHistoryEntry[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState("");
  const [reason, setReason] = useState("");
  const [invalid, setInvalid] = useState(false);
  const [reloadFailed, setReloadFailed] = useState(false);

  const fetchAll = useCallback(
    () =>
      Promise.all([
        apiFetch<Product>(`/api/products/${id}`, { token: token! }),
        apiFetch<VerdictHistoryEntry[]>(`/api/verdict/history/${id}`, { token: token! }),
      ]),
    [id, token],
  );
  const apply = ([p, h]: [Product, VerdictHistoryEntry[]]) => {
    setProduct(p);
    setHistory(h);
  };

  useEffect(() => {
    if (!token) return;
    fetchAll()
      .then(apply)
      .catch((e) =>
        setError(e instanceof ApiError && e.status === 404 ? "Product not found" : errorMessage(e)),
      );
  }, [token, fetchAll]);

  async function override() {
    if (!status || !reason.trim()) {
      setInvalid(true);
      return;
    }
    setInvalid(false);
    setReloadFailed(false);
    await apiFetch(`/api/verdict/override/${id}`, {
      token: token!,
      method: "POST",
      query: { newStatus: status, reason: reason.trim() },
    });
    setStatus("");
    setReason("");
    // The override is saved by now: a failed reload must not read as a failed override.
    try {
      apply(await fetchAll());
    } catch {
      setReloadFailed(true);
    }
  }

  const flagged = product?.flaggedIngredients ?? [];
  const notes = product?.disclaimers ?? [];

  return (
    <div>
      <DataState loading={product === null && !error} error={error} empty={false} emptyText="">
        {product && (
          <>
            <div className="mb-6 flex flex-col gap-1.5">
              <h1 className="font-display text-[length:clamp(1.75rem,1.4rem+0.8vw,2rem)] leading-[1.15] font-extrabold break-words">
                {product.name || "Unnamed product"}
              </h1>
              <p className="text-[15px] break-words text-muted">
                {product.company || "Unknown company"}
              </p>
            </div>

            <div className="flex flex-wrap items-start gap-6">
              <div className="flex min-w-0 shrink grow basis-[460px] flex-col gap-6">
                <section className="flex flex-col gap-3">
                  <h2 className="sr-only">Verdict</h2>
                  <VerdictBanner
                    status={product.status}
                    summary={product.verdictReason || "No reason recorded."}
                  />
                  {product.reVerifying && (
                    <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted">
                      <Clock size={16} aria-hidden="true" />
                      Re-checking
                    </p>
                  )}
                  {flagged.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {flagged.map((i) => (
                        <IngredientChip key={i} status={product.status}>
                          {i}
                        </IngredientChip>
                      ))}
                    </div>
                  )}
                  <p className="text-sm text-muted">
                    Ingredients from{" "}
                    {product.dataSource ? SOURCE[product.dataSource] : "an unknown source"}
                    {product.expiresAt && <> · Next re-check {formatDate(product.expiresAt)}</>}
                  </p>
                </section>

                {notes.length > 0 && (
                  <section className="flex flex-col gap-2.5">
                    <h2 className="font-display text-[22px] leading-[1.2] font-extrabold">Notes</h2>
                    {notes.map((n, i) => (
                      <NoteCard key={i}>
                        <span className="break-words">{n}</span>
                      </NoteCard>
                    ))}
                  </section>
                )}

                <Card title="Details">
                  <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 text-[15px]">
                    <dt className="font-bold">Barcode</dt>
                    <dd className="break-words">{product.barcode || "None"}</dd>
                    <dt className="font-bold">Manufacturer email</dt>
                    <dd className="break-all">{product.manufacturerEmail || "None"}</dd>
                  </dl>
                  {product.ingredients && (
                    <div className="flex flex-col gap-1">
                      <h3 className="text-[15px] font-bold">Ingredients</h3>
                      <p className="text-[15px] leading-[1.55] break-words text-body">
                        {product.ingredients}
                      </p>
                    </div>
                  )}
                </Card>
              </div>

              <div className="flex min-w-0 shrink grow basis-[380px] flex-col gap-6">
                <Card title="Override verdict">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="override-status" className={label}>
                      New status
                    </label>
                    <select
                      id="override-status"
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      className={select}
                    >
                      <option value="">Choose status</option>
                      {CHOICES.map((s) => (
                        <option key={s} value={s}>
                          {VERDICT[s].label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <Field
                    id="override-reason"
                    label="Reason"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="Required. Users see this reason."
                  />
                  <div>
                    <AsyncButton onClick={override}>Override verdict</AsyncButton>
                  </div>
                  {invalid && (
                    <p role="alert" className="text-sm text-haram-text">
                      Choose a status and enter a reason
                    </p>
                  )}
                  {reloadFailed && (
                    <p role="alert" className="text-sm text-haram-text">
                      Saved; reload failed
                    </p>
                  )}
                </Card>

                <Card title="History">
                  {history.length === 0 ? (
                    <p className="text-[15px] text-muted">No changes yet</p>
                  ) : (
                    <div className={tableWrap}>
                      <table className="w-full border-collapse">
                        <thead>
                          <tr>
                            <th scope="col" className={th}>Previous</th>
                            <th scope="col" className={th}>New</th>
                            <th scope="col" className={th}>Date</th>
                          </tr>
                        </thead>
                        <tbody>
                          {history.map((h) => (
                            <tr key={h.id}>
                              <td className={td}>
                                <span className="inline-flex items-center gap-2">
                                  {h.previousStatus ? (
                                    <VerdictPill status={h.previousStatus} />
                                  ) : (
                                    <span className="text-muted">None</span>
                                  )}
                                  <ArrowRight size={16} aria-hidden="true" className="text-muted" />
                                </span>
                              </td>
                              <td className={td}>
                                <VerdictPill status={h.newStatus} />
                              </td>
                              <td className={`${td} whitespace-nowrap`}>{formatDate(h.changedAt)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </Card>
              </div>
            </div>
          </>
        )}
      </DataState>
    </div>
  );
}
