"use client";

import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { ApiError, apiFetch } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import type { Product, ProductStatus, VerdictHistoryEntry } from "@/lib/types";
import { AsyncButton, errorMessage } from "@/components/admin/AsyncButton";
import { DataState } from "@/components/admin/DataState";
import { VerdictTag } from "@/components/VerdictTag";

const CHOICES: ProductStatus[] = ["HALAL", "DOUBTFUL", "HARAM"];

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { dateStyle: "medium", timeZone: "UTC" });

function List({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <section className="mt-4">
      <h2 className="font-semibold">{title}</h2>
      <ul className="list-disc pl-5 text-sm">
        {items.map((i, n) => (
          <li key={n} className="break-words">
            {i}
          </li>
        ))}
      </ul>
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

  return (
    <div className="font-sans">
      <DataState loading={product === null && !error} error={error} empty={false} emptyText="">
        {product && (
          <>
            <h1 className="font-display text-3xl break-words">{product.name || "Unnamed product"}</h1>
            <p className="text-sm text-ink/70 break-words">{product.company || "Unknown company"}</p>
            <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
              <dt>Barcode</dt>
              <dd className="break-words">{product.barcode}</dd>
              <dt>Status</dt>
              <dd className="flex flex-wrap items-center gap-2">
                <VerdictTag status={product.status} />
                {product.reVerifying && (
                  <span className="border border-ink/30 px-2 py-0.5 text-xs">Re-checking</span>
                )}
              </dd>
              <dt>Manufacturer email</dt>
              <dd className="break-words">{product.manufacturerEmail || "None"}</dd>
            </dl>
            {product.verdictReason && (
              <p className="mt-3 text-sm break-words">{product.verdictReason}</p>
            )}
            <List title="Flagged ingredients" items={product.flaggedIngredients} />
            <List title="Disclaimers" items={product.disclaimers} />

            <section className="mt-6 border border-ink/15 bg-panel p-4">
              <h2 className="font-semibold">Override verdict</h2>
              <div className="mt-2 flex flex-wrap items-end gap-2">
                <label className="flex flex-col text-xs">
                  New status
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="mt-1 border border-ink/30 bg-panel px-2 py-1.5 text-sm"
                  >
                    <option value="">Choose status</option>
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
                <AsyncButton onClick={override}>Override verdict</AsyncButton>
              </div>
              {invalid && (
                <p role="alert" className="mt-2 text-xs text-haram">
                  Choose a status and enter a reason
                </p>
              )}
              {reloadFailed && (
                <p role="alert" className="mt-2 text-xs text-haram">
                  Saved; reload failed
                </p>
              )}
            </section>

            <section className="mt-6">
              <h2 className="font-semibold">History</h2>
              {history.length === 0 ? (
                <p className="text-sm">No changes yet</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="mt-2 w-full text-left text-sm">
                    <thead>
                      <tr>
                        <th className="pr-4">Previous</th>
                        <th className="pr-4">New</th>
                        <th>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {history.map((h) => (
                        <tr key={h.id} className="border-t border-ink/15">
                          <td className="py-1 pr-4">
                            {h.previousStatus ? <VerdictTag status={h.previousStatus} /> : "None"}
                          </td>
                          <td className="py-1 pr-4">
                            <VerdictTag status={h.newStatus} />
                          </td>
                          <td className="py-1">{formatDate(h.changedAt)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </>
        )}
      </DataState>
    </div>
  );
}
