"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { isAdmin, useAuth } from "@/lib/auth";
import type { CompanyContact } from "@/lib/types";
import { AsyncButton, errorMessage } from "@/components/admin/AsyncButton";
import { DataState } from "@/components/admin/DataState";

const field = "w-full rounded-sm border border-ink/30 bg-panel px-2 py-1.5 font-sans text-sm";

export default function CompanyContactsPage() {
  const { token, me } = useAuth();
  const allowed = isAdmin(me);
  const [rows, setRows] = useState<CompanyContact[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");

  const [version, setVersion] = useState(0); // bump to refetch

  useEffect(() => {
    if (!token || !allowed) return;
    apiFetch<CompanyContact[]>("/api/admin/company-contacts", { token })
      .then(setRows)
      .catch((e) => setError(errorMessage(e)));
  }, [token, allowed, version]);

  async function save() {
    await apiFetch("/api/admin/company-contacts", {
      token: token!,
      method: "PUT",
      body: { companyName: companyName.trim(), email: email.trim() },
    });
    setCompanyName("");
    setEmail("");
    setVersion((v) => v + 1);
  }

  if (!allowed) return <p className="font-sans">You don&apos;t have access</p>;

  return (
    <div>
      <h1 className="font-display text-3xl">Company contacts</h1>
      <form
        onSubmit={(e) => e.preventDefault()}
        className="mt-4 flex flex-wrap items-end gap-3 border border-ink/15 bg-panel p-4"
      >
        <label className="min-w-48 flex-1 font-sans text-sm">
          Company
          <input className={field} value={companyName} onChange={(e) => setCompanyName(e.target.value)} />
        </label>
        <label className="min-w-48 flex-1 font-sans text-sm">
          Email
          <input type="email" className={field} value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <AsyncButton onClick={save}>Save</AsyncButton>
      </form>
      <DataState
        loading={rows === null && !error}
        error={error}
        empty={rows?.length === 0}
        emptyText="No contacts yet"
      >
        <ul className="mt-4 flex flex-col gap-2">
          {rows?.map((r) => (
            <li
              key={r.id}
              className="flex flex-wrap items-center justify-between gap-3 border border-ink/15 bg-panel p-3 font-sans text-sm"
            >
              <div className="min-w-0 flex-1">
                <p className="font-semibold break-words">{r.companyName}</p>
                <p className="break-words">{r.email}</p>
                <p className="text-ink/70">
                  <span>{r.source}</span>
                  {r.score !== null && <> · score <span>{r.score}</span></>}
                </p>
              </div>
              <button
                type="button"
                className="rounded-sm border border-ink/30 px-3 py-1.5 font-semibold"
                onClick={() => {
                  setCompanyName(r.companyName);
                  setEmail(r.email);
                }}
              >
                Edit
              </button>
            </li>
          ))}
        </ul>
      </DataState>
    </div>
  );
}
