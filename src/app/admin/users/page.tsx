"use client";

import { useState } from "react";
import { ApiError, apiFetch } from "@/lib/api";
import { isAdmin, useAuth } from "@/lib/auth";
import type { Role } from "@/lib/types";
import { AsyncButton } from "@/components/admin/AsyncButton";

const field = "w-full rounded-sm border border-ink/30 bg-panel px-2 py-1.5 font-sans text-sm";

export default function UsersPage() {
  const { token, me } = useAuth();
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("USER");
  const [done, setDone] = useState<string | null>(null);

  async function setUserRole() {
    setDone(null);
    const target = email.trim();
    try {
      await apiFetch(`/api/admin/users/${encodeURIComponent(target)}/role`, {
        token: token!,
        method: "PATCH",
        query: { role },
      });
    } catch (e) {
      if (e instanceof ApiError && e.status === 404)
        throw new ApiError(404, "No user with that email. They need to sign up in the app first.");
      throw e;
    }
    setDone(`${target} is now ${role}`);
  }

  if (!isAdmin(me)) return <p className="font-sans">You don&apos;t have access</p>;

  return (
    <div>
      <h1 className="font-display text-3xl">User roles</h1>
      <form
        onSubmit={(e) => e.preventDefault()}
        className="mt-4 flex flex-wrap items-end gap-3 border border-ink/15 bg-panel p-4"
      >
        <label className="min-w-48 flex-1 font-sans text-sm">
          Email
          <input type="email" className={field} value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label className="font-sans text-sm">
          Role
          <select className={field} value={role} onChange={(e) => setRole(e.target.value as Role)}>
            <option value="USER">USER</option>
            <option value="SCHOLAR">SCHOLAR</option>
            <option value="ADMIN">ADMIN</option>
          </select>
        </label>
        <AsyncButton onClick={setUserRole}>Set role</AsyncButton>
      </form>
      {done && (
        <p role="status" className="mt-3 font-sans text-sm break-words">
          {done}
        </p>
      )}
    </div>
  );
}
