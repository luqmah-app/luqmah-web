"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AsyncButton, errorMessage } from "@/components/admin/AsyncButton";
import { DataState } from "@/components/admin/DataState";
import { card, pageIntro, pageTitle, tableWrap, td, th } from "@/components/admin/styles";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { apiFetch } from "@/lib/api";
import { isAdmin, useAuth } from "@/lib/auth";
import type { CompanyContact } from "@/lib/types";

const SOURCE: Record<CompanyContact["source"], string> = { MANUAL: "Manual", HUNTER: "Hunter" };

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

  if (!allowed) return <p className="text-body">You don&apos;t have access</p>;

  return (
    <div>
      <div className="mb-7 flex flex-col gap-2">
        <h1 className={pageTitle}>Contacts</h1>
        <p className={pageIntro}>
          Manufacturer emails by company. A manual contact always wins over one found by Hunter.
        </p>
      </div>
      <form
        onSubmit={(e: FormEvent) => e.preventDefault()}
        aria-label="Add or edit a contact"
        className={`${card} mb-6`}
      >
        <h2 className="font-display text-[22px] leading-[1.2] font-extrabold">Add or edit a contact</h2>
        <div className="flex flex-wrap items-start gap-3">
          <div className="min-w-0 shrink grow basis-56">
            <Field
              id="contact-company"
              label="Company"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="w-full"
            />
          </div>
          <div className="min-w-0 shrink grow basis-56">
            <Field
              id="contact-email"
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full"
            />
          </div>
          {/* Lines the button up with the inputs. */}
          <span className="mt-[34px]">
            <AsyncButton onClick={save}>Save</AsyncButton>
          </span>
        </div>
      </form>
      <DataState
        loading={rows === null && !error}
        error={error}
        empty={rows?.length === 0}
        emptyText="No contacts yet"
      >
        <div className={tableWrap}>
          <table className="w-full min-w-[640px] border-collapse">
            <thead>
              <tr>
                <th scope="col" className={th}>Company</th>
                <th scope="col" className={th}>Email</th>
                <th scope="col" className={th}>Source</th>
                <th scope="col" className={th}>Score</th>
                <th scope="col" className={th}>
                  <span className="sr-only">Action</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows?.map((r) => (
                <tr key={r.id}>
                  <td className={`${td} font-bold break-words`}>{r.companyName}</td>
                  <td className={`${td} break-all`}>{r.email}</td>
                  <td className={td}>{SOURCE[r.source] ?? r.source}</td>
                  <td className={td}>
                    {r.score ?? <span className="text-muted">None</span>}
                  </td>
                  <td className={td}>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => {
                        setCompanyName(r.companyName);
                        setEmail(r.email);
                      }}
                    >
                      Edit<span className="sr-only">{` contact for ${r.companyName}`}</span>
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DataState>
    </div>
  );
}
