"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { apiFetch } from "@/lib/api";
import { isAdmin, useAuth } from "@/lib/auth";

const QUEUES = [
  { label: "Replies", href: "/admin/replies", api: "/api/admin/replies/pending", adminOnly: false },
  { label: "Pending outreach", href: "/admin/outreach/pending", api: "/api/admin/outreach/pending", adminOnly: false },
  { label: "Missing contacts", href: "/admin/outreach/missing-contact", api: "/api/admin/outreach/missing-contact", adminOnly: false },
  { label: "No reply", href: "/admin/outreach/no-reply", api: "/api/admin/outreach/no-reply", adminOnly: true },
];

export default function AdminHome() {
  const { token, me } = useAuth();
  const router = useRouter();
  const [counts, setCounts] = useState<Record<string, number | "error">>({});
  const [productId, setProductId] = useState("");
  const admin = isAdmin(me);
  const queues = QUEUES.filter((q) => admin || !q.adminOnly);

  useEffect(() => {
    if (!token) return;
    for (const q of QUEUES) {
      if (q.adminOnly && !admin) continue;
      apiFetch<unknown[]>(q.api, { token }).then(
        (list) => setCounts((c) => ({ ...c, [q.api]: list.length })),
        () => setCounts((c) => ({ ...c, [q.api]: "error" })),
      );
    }
  }, [token, admin]);

  function goToProduct(e: FormEvent) {
    e.preventDefault();
    const id = productId.trim();
    if (/^\d+$/.test(id)) router.push(`/admin/products/${id}`);
  }

  return (
    <div className="max-w-4xl">
      <h1 className="font-display text-3xl">Queues</h1>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {queues.map((q) => {
          const count = counts[q.api];
          return (
            <li key={q.api}>
              <Link
                href={q.href}
                className="flex items-baseline justify-between border border-ink/15 bg-panel px-4 py-3 hover:border-teal"
              >
                <span className="font-semibold">{q.label}</span>
                <span className="font-display text-2xl">
                  {count === undefined ? "..." : count === "error" ? "Could not load" : count}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <form onSubmit={goToProduct} className="mt-8 flex flex-wrap items-end gap-2 text-sm">
        <label className="font-semibold">
          Go to product id
          <input
            inputMode="numeric"
            pattern="[0-9]+"
            required
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
            className="mt-1 block w-40 border border-ink/25 bg-panel px-3 py-2 focus:border-teal focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-teal"
          />
        </label>
        <button type="submit" className="bg-teal px-4 py-2 font-semibold text-panel">
          Open
        </button>
      </form>
    </div>
  );
}
