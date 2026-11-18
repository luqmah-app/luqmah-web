"use client";

import { Info } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AsyncButton, errorMessage } from "@/components/admin/AsyncButton";
import { DataState } from "@/components/admin/DataState";
import { pageIntro, pageTitle, tableWrap, td, th } from "@/components/admin/styles";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { ApiError, apiFetch } from "@/lib/api";
import { isAdmin, useAuth } from "@/lib/auth";
import { formatDate } from "@/lib/time";
import type { MissingContactCompany, NoReplyOutreach, PendingOutreach } from "@/lib/types";

type Tab = "ready" | "missing" | "no-reply";

/** A list fetched once on load: rows are null while loading. */
function useList<T>(path: string, enabled: boolean) {
  const { token } = useAuth();
  const [rows, setRows] = useState<T[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    if (!token || !enabled) return;
    apiFetch<T[]>(path, { token })
      .then(setRows)
      .catch((e) => setError(errorMessage(e)));
  }, [token, enabled, path]);
  return { rows, setRows, error };
}

const without =
  (id: number) =>
  <T extends { productId: number }>(rows: T[] | null) =>
    rows ? rows.filter((r) => r.productId !== id) : rows;

function ProductCell({ id, name, company }: { id: number; name: string; company: string }) {
  return (
    <td className={`${td} break-words`}>
      <Link href={`/admin/products/${id}`} className="font-bold text-ink hover:text-ember">
        {name || "Unnamed product"}
      </Link>
      <div className="text-[13px] text-muted">{company || "Unknown company"}</div>
    </td>
  );
}

/** Resend asks first: it emails the manufacturer again and restarts the 7-day clock. */
function ResendButton({ email, onResend }: { email: string; onResend: () => Promise<void> }) {
  const [confirming, setConfirming] = useState(false);
  if (!confirming)
    return (
      <Button variant="secondary" size="sm" onClick={() => setConfirming(true)}>
        Resend
      </Button>
    );
  return (
    <div className="flex flex-col gap-2.5">
      <p className="text-sm font-bold break-words">Email {email || "the manufacturer"} again?</p>
      <div className="flex flex-wrap items-start gap-2">
        <AsyncButton onClick={onResend}>Yes, resend</AsyncButton>
        <Button variant="secondary" size="sm" onClick={() => setConfirming(false)}>
          Cancel
        </Button>
      </div>
    </div>
  );
}

function MissingProductRow({
  productId,
  productName,
  company,
  token,
  onSaved,
}: {
  productId: number;
  productName: string;
  company: string;
  token: string;
  onSaved: () => void;
}) {
  const [email, setEmail] = useState("");
  const [forAll, setForAll] = useState(false);
  const [invalid, setInvalid] = useState(false);

  async function save() {
    const value = email.trim();
    // The Save button is not a form submit, so the browser's own type="email" check never runs.
    if (!/^[^\s@]+@[^\s@]+$/.test(value)) {
      setInvalid(true);
      return;
    }
    setInvalid(false);
    await apiFetch(`/api/products/${productId}/manufacturer-email`, {
      token,
      method: "PATCH",
      query: { email: value, saveForCompany: forAll ? company : undefined },
    });
    onSaved();
  }

  return (
    <li className="flex flex-col gap-3 border-t border-line pt-4">
      <Link
        href={`/admin/products/${productId}`}
        className="self-start font-bold break-words text-ink hover:text-ember"
      >
        {productName || "Unnamed product"}
      </Link>
      <div className="flex flex-wrap items-start gap-2.5">
        <div className="min-w-0 shrink grow basis-60">
          <Field
            id={`mc-${productId}`}
            label="Manufacturer email"
            type="email"
            placeholder="name@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={invalid ? "Enter a valid email address." : undefined}
            className="w-full"
          />
        </div>
        {/* Lines the button up with the input: label (20px) + gap (8px) + half the height gap. */}
        <span className="mt-[34px]">
          <AsyncButton onClick={save}>Save</AsyncButton>
        </span>
      </div>
      {company && (
        <label className="flex min-h-11 cursor-pointer items-center gap-2.5 text-sm text-body">
          <input
            type="checkbox"
            checked={forAll}
            onChange={(e) => setForAll(e.target.checked)}
            className="size-5 accent-ink"
          />
          Use for every product from this company
        </label>
      )}
    </li>
  );
}

export default function OutreachPage() {
  const { token, me } = useAuth();
  const admin = isAdmin(me);
  const [tab, setTab] = useState<Tab>("ready");
  const ready = useList<PendingOutreach>("/api/admin/outreach/pending", true);
  const missing = useList<MissingContactCompany>("/api/admin/outreach/missing-contact", true);
  const noReply = useList<NoReplyOutreach>("/api/admin/outreach/no-reply", admin);

  async function send(id: number, resend: boolean) {
    try {
      await apiFetch(`/api/products/${id}/send-manufacturer-email`, {
        token: token!,
        method: "POST",
        query: { resend },
      });
    } catch (e) {
      if (e instanceof ApiError && e.status === 502) throw new ApiError(502, "Email failed to send");
      throw e;
    }
    // Removed so it can't be sent twice.
    if (resend) noReply.setRows(without(id));
    else ready.setRows(without(id));
  }

  // shortcut: saving for a whole company leaves its other rows listed until reload
  const removeMissing = (company: string, productId: number) =>
    missing.setRows((cs) =>
      cs
        ? cs
            .map((c) =>
              c.company === company
                ? {
                    ...c,
                    productCount: c.productCount - 1,
                    products: c.products.filter((p) => p.productId !== productId),
                  }
                : c,
            )
            .filter((c) => c.products.length > 0)
        : cs,
    );

  const tabs: { id: Tab; label: string; count: number | undefined }[] = [
    { id: "ready", label: "Ready to send", count: ready.rows?.length },
    { id: "missing", label: "Missing contact", count: missing.rows?.length },
    ...(admin ? [{ id: "no-reply" as const, label: "No reply", count: noReply.rows?.length }] : []),
  ];

  return (
    <div>
      <div className="mb-7 flex flex-col gap-2">
        <h1 className={pageTitle}>Outreach</h1>
        <p className={pageIntro}>
          Doubtful products we still need to ask about. Emails use the standard template, with the
          exact question scholars need for each flagged ingredient.
        </p>
      </div>

      <div
        role="group"
        aria-label="Outreach lists"
        className="mb-6 flex flex-wrap gap-x-6 gap-y-1 border-b border-line"
      >
        {tabs.map((t) => {
          const on = t.id === tab;
          return (
            <button
              key={t.id}
              type="button"
              aria-pressed={on}
              onClick={() => setTab(t.id)}
              className={`flex h-12 cursor-pointer items-center gap-2 border-b-[3px] px-0.5 text-base text-ink ${on ? "border-persimmon font-extrabold" : "border-transparent font-semibold"}`}
            >
              {t.label}
              {t.count !== undefined && (
                <span className="box-border inline-flex h-[22px] min-w-[22px] items-center justify-center rounded-[11px] bg-peach px-[7px] text-xs font-bold">
                  {t.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div>
        {tab === "ready" && (
          <DataState
            loading={ready.rows === null && !ready.error}
            error={ready.error}
            empty={ready.rows?.length === 0}
            emptyText="Nothing waiting"
          >
            <div className={tableWrap}>
              <table className="w-full min-w-[640px] border-collapse">
                <thead>
                  <tr>
                    <th scope="col" className={th}>Product</th>
                    <th scope="col" className={th}>Manufacturer email</th>
                    <th scope="col" className={th}>
                      <span className="sr-only">Action</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {ready.rows?.map((r) => (
                    <tr key={r.productId}>
                      <ProductCell id={r.productId} name={r.productName} company={r.company} />
                      <td className={`${td} break-all`}>{r.manufacturerEmail}</td>
                      <td className={td}>
                        <AsyncButton onClick={() => send(r.productId, false)}>Send email</AsyncButton>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </DataState>
        )}

        {tab === "missing" && (
          <DataState
            loading={missing.rows === null && !missing.error}
            error={missing.error}
            empty={missing.rows?.length === 0}
            emptyText="Nothing waiting"
          >
            <div className="flex flex-col gap-3.5">
              {missing.rows?.map((c) => (
                <section
                  key={c.company}
                  className="flex flex-col gap-4 rounded-card border border-line bg-white px-6 py-[22px]"
                >
                  <div className="flex flex-col gap-1.5">
                    <h2 className="font-display text-xl leading-[1.2] font-extrabold break-words">
                      {c.company || "Unknown company"}
                    </h2>
                    <p className="text-sm text-muted">
                      {c.productCount} doubtful {c.productCount === 1 ? "product" : "products"}
                    </p>
                  </div>
                  <ul className="flex flex-col gap-4">
                    {c.products.map((p) => (
                      <MissingProductRow
                        key={p.productId}
                        productId={p.productId}
                        productName={p.productName}
                        company={c.company}
                        token={token!}
                        onSaved={() => removeMissing(c.company, p.productId)}
                      />
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </DataState>
        )}

        {tab === "no-reply" && admin && (
          <DataState
            loading={noReply.rows === null && !noReply.error}
            error={noReply.error}
            empty={noReply.rows?.length === 0}
            emptyText="Nothing waiting"
          >
            <div className={tableWrap}>
              <table className="w-full min-w-[760px] border-collapse">
                <thead>
                  <tr>
                    <th scope="col" className={th}>Product</th>
                    <th scope="col" className={th}>Emailed</th>
                    <th scope="col" className={th}>Waiting</th>
                    <th scope="col" className={th}>
                      <span className="sr-only">Action</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {noReply.rows?.map((r) => (
                    <tr key={r.productId}>
                      <ProductCell id={r.productId} name={r.productName} company={r.company} />
                      <td className={td}>
                        <div className="break-all">{r.manufacturerEmail || "No email"}</div>
                        {r.sentAt && (
                          <div className="text-[13px] text-muted">{formatDate(r.sentAt)}</div>
                        )}
                      </td>
                      <td className={`${td} font-bold whitespace-nowrap`}>
                        {r.daysWaiting} {r.daysWaiting === 1 ? "day" : "days"}
                      </td>
                      <td className={td}>
                        <ResendButton
                          email={r.manufacturerEmail}
                          onResend={() => send(r.productId, true)}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </DataState>
        )}
      </div>

      {tab === "no-reply" && admin && (
        <p className="mt-4 flex items-center gap-2 text-sm text-muted">
          <Info size={18} aria-hidden="true" className="shrink-0" />
          Resend only if the address works: a bounced address needs a new contact, which can&apos;t
          be changed here. Resending restarts the 7-day clock.
        </p>
      )}
    </div>
  );
}
