"use client";

import { useState } from "react";
import { AsyncButton } from "@/components/admin/AsyncButton";
import { card, label, pageIntro, pageTitle, select } from "@/components/admin/styles";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { ApiError, apiFetch } from "@/lib/api";
import { isAdmin, useAuth } from "@/lib/auth";
import type { Role } from "@/lib/types";

const ROLES: [Role, string][] = [
  ["USER", "User"],
  ["SCHOLAR", "Scholar"],
  ["ADMIN", "Admin"],
];
const cardTitle = "font-display text-[22px] leading-[1.2] font-extrabold";

function RoleForm({ token, myEmail }: { token: string; myEmail: string }) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("USER");
  const [missing, setMissing] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const target = email.trim();
  const self = target.toLowerCase() === myEmail.toLowerCase();

  async function setUserRole() {
    setDone(null);
    if (!target) {
      setMissing(true);
      return;
    }
    setMissing(false);
    // Making someone an admin, or changing your own role, gets a second look first.
    if (!confirming && (role === "ADMIN" || self)) {
      setConfirming(true);
      return;
    }
    try {
      await apiFetch(`/api/admin/users/${encodeURIComponent(target)}/role`, {
        token,
        method: "PATCH",
        query: { role },
      });
    } catch (e) {
      if (e instanceof ApiError && e.status === 404)
        throw new ApiError(404, "No user with that email. They need to sign up in the app first.");
      throw e;
    }
    setConfirming(false);
    setDone(`${target} is now ${ROLES.find(([r]) => r === role)![1]}`);
  }

  return (
    <section aria-labelledby="role-title" className={card}>
      <h2 id="role-title" className={cardTitle}>
        Change a role
      </h2>
      <div className="flex flex-wrap items-start gap-3">
        <div className="min-w-0 shrink grow basis-64">
          <Field
            id="role-email"
            label="Email"
            type="email"
            value={email}
            error={missing ? "Enter the account's email." : undefined}
            onChange={(e) => {
              setEmail(e.target.value);
              setConfirming(false);
            }}
            className="w-full"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="role-select" className={label}>
            Role
          </label>
          <select
            id="role-select"
            className={select}
            value={role}
            onChange={(e) => {
              setRole(e.target.value as Role);
              setConfirming(false);
            }}
          >
            {ROLES.map(([value, text]) => (
              <option key={value} value={value}>
                {text}
              </option>
            ))}
          </select>
        </div>
        {/* Lines the button up with the inputs. */}
        {!confirming && (
          <span className="mt-[34px]">
            <AsyncButton onClick={setUserRole}>Set role</AsyncButton>
          </span>
        )}
      </div>
      {confirming && (
        <div className="flex flex-col gap-3 rounded-note border-2 border-haram-solid bg-haram-tint p-4">
          <p className="text-[15px] font-bold break-words text-haram-text">
            {self
              ? `Change your own role to ${ROLES.find(([r]) => r === role)![1]}?${role === "ADMIN" ? "" : " You will lose admin access."}`
              : `Make ${target} an admin? Admins can change roles and delete accounts.`}
          </p>
          <div className="flex flex-wrap items-start gap-2.5">
            <AsyncButton variant="destructive" onClick={setUserRole}>
              Yes, set role
            </AsyncButton>
            <Button variant="secondary" size="sm" onClick={() => setConfirming(false)}>
              Cancel
            </Button>
          </div>
        </div>
      )}
      {done && (
        <p role="status" className="text-[15px] break-words text-body">
          {done}
        </p>
      )}
    </section>
  );
}

function DeleteForm({ token }: { token: string }) {
  const [email, setEmail] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [missing, setMissing] = useState(false);
  const [done, setDone] = useState<string | null>(null);

  async function remove() {
    const target = email.trim();
    try {
      await apiFetch(`/api/admin/users/${encodeURIComponent(target)}`, { token, method: "DELETE" });
    } catch (e) {
      if (e instanceof ApiError && e.status === 404) throw new ApiError(404, "No user with that email.");
      if (e instanceof ApiError && e.status === 503)
        throw new ApiError(503, "Account deletion isn't set up yet");
      throw e; // a 400 carries the backend's reason (admin account, yourself, never signed in)
    }
    setConfirming(false);
    setEmail("");
    setDone(`${target} was deleted`);
  }

  return (
    <section aria-labelledby="delete-title" className={card}>
      <h2 id="delete-title" className={cardTitle}>
        Delete an account
      </h2>
      <p className="text-[15px] text-body">
        For scholar and shopper accounts. Admin accounts can&apos;t be deleted.
      </p>
      <div className="flex flex-wrap items-start gap-3">
        <div className="min-w-0 shrink grow basis-64">
          <Field
            id="delete-email"
            label="Email"
            type="email"
            value={email}
            error={missing ? "Enter the account's email." : undefined}
            onChange={(e) => {
              setEmail(e.target.value);
              setConfirming(false);
            }}
            className="w-full"
          />
        </div>
        {!confirming && (
          <span className="mt-[34px]">
            <Button
              variant="destructive"
              size="sm"
              onClick={() => {
                const has = !!email.trim();
                setDone(null);
                setMissing(!has);
                setConfirming(has);
              }}
            >
              Delete account
            </Button>
          </span>
        )}
      </div>
      {confirming && (
        <div className="flex flex-col gap-3 rounded-note border-2 border-haram-solid bg-haram-tint p-4">
          <p className="text-[15px] font-bold break-words text-haram-text">
            Delete {email.trim()}? This permanently deletes their account and history.
          </p>
          <div className="flex flex-wrap items-start gap-2.5">
            <AsyncButton variant="destructive" onClick={remove}>
              Yes, delete
            </AsyncButton>
            <Button variant="secondary" size="sm" onClick={() => setConfirming(false)}>
              Cancel
            </Button>
          </div>
        </div>
      )}
      {done && (
        <p role="status" className="text-[15px] break-words text-body">
          {done}
        </p>
      )}
    </section>
  );
}

export default function UsersPage() {
  const { token, me } = useAuth();

  if (!isAdmin(me)) return <p className="text-body">You don&apos;t have access</p>;

  return (
    <div>
      <div className="mb-7 flex flex-col gap-2">
        <h1 className={pageTitle}>Team</h1>
        <p className={pageIntro}>
          Give scholars and admins access to the review panel. People sign up in the app first.
        </p>
      </div>
      <div className="flex flex-col gap-6">
        <RoleForm token={token!} myEmail={me!.email} />
        <DeleteForm token={token!} />
      </div>
    </div>
  );
}
