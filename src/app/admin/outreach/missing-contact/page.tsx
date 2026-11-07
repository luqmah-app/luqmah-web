"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import type { MissingContactCompany } from "@/lib/types";
import { AsyncButton, errorMessage } from "@/components/admin/AsyncButton";
import { DataState } from "@/components/admin/DataState";

function ProductRow({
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
  const input = useRef<HTMLInputElement>(null);

  async function save() {
    if (!input.current?.reportValidity()) return;
    await apiFetch(`/api/products/${productId}/manufacturer-email`, {
      token,
      method: "PATCH",
      query: { email: email.trim(), saveForCompany: forAll ? company : undefined },
    });
    onSaved();
  }

  return (
    <li className="border-t border-ink/15 py-3">
      <Link href={`/admin/products/${productId}`} className="underline break-words">
        {productName || "Unnamed product"}
      </Link>
      <div className="mt-2 flex flex-wrap items-end gap-2">
        <label className="flex min-w-48 flex-1 flex-col text-xs">
          Email
          <input
            ref={input}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 border border-ink/30 bg-panel px-2 py-1.5 text-sm"
          />
        </label>
        <AsyncButton onClick={save} className="bg-teal text-panel">
          Save
        </AsyncButton>
      </div>
      <label className="mt-2 flex items-center gap-2 text-xs">
        <input type="checkbox" checked={forAll} onChange={(e) => setForAll(e.target.checked)} />
        Use for all {company} products
      </label>
    </li>
  );
}

export default function MissingContactPage() {
  const { token } = useAuth();
  const [companies, setCompanies] = useState<MissingContactCompany[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;
    apiFetch<MissingContactCompany[]>("/api/admin/outreach/missing-contact", { token })
      .then(setCompanies)
      .catch((e) => setError(errorMessage(e)));
  }, [token]);

  // shortcut: saving for a whole company leaves its other rows listed until reload
  const remove = (company: string, productId: number) =>
    setCompanies((cs) =>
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

  return (
    <div>
      <h1 className="font-display text-3xl">Missing contact</h1>
      <DataState
        loading={companies === null && !error}
        error={error}
        empty={companies?.length === 0}
        emptyText="Nothing waiting"
      >
        <div className="mt-4 flex flex-col gap-4">
          {companies?.map((c) => (
            <section key={c.company} className="border border-ink/15 bg-panel p-4 font-sans">
              <h2 className="font-display text-xl break-words">
                {c.company || "Unknown company"} ({c.productCount}{" "}
                {c.productCount === 1 ? "product" : "products"})
              </h2>
              <ul className="mt-2">
                {c.products.map((p) => (
                  <ProductRow
                    key={p.productId}
                    productId={p.productId}
                    productName={p.productName}
                    company={c.company}
                    token={token!}
                    onSaved={() => remove(c.company, p.productId)}
                  />
                ))}
              </ul>
            </section>
          ))}
        </div>
      </DataState>
    </div>
  );
}
