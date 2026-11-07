# Luqmah Web Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the Luqmah website: three static public pages (home, how verdicts work, privacy) and role-gated admin/scholar pages that drive the existing Spring Boot admin API.

**Architecture:** Next.js App Router. Public pages are static and make no backend calls. Admin pages are client components: the browser signs in with Supabase, calls `POST /api/auth/sync`, reads the role from `GET /api/auth/me`, and sends the Supabase JWT as `Authorization: Bearer` on every API call through one fetch wrapper.

**Tech Stack:** Next.js (latest from `create-next-app`), React, TypeScript, Tailwind CSS, `@supabase/supabase-js`, Vitest + React Testing Library + jsdom.

**Spec:** `docs/superpowers/specs/2026-11-07-luqmah-web-design.md`. Look: `docs/design/approved-home.png` and `docs/design/approved-home.html`. Direction contract: `.impeccable/surfaces/app-page-tsx.md`. Product context: `PRODUCT.md`.

## Global Constraints

- Scope is marketing and admin only. No barcode lookup, public sign-up, history, or waitlist pages.
- Public pages make no backend calls.
- Admin sign-in is Supabase email and password only. No sign-up page.
- Host-agnostic: no Vercel-only features (no `@vercel/*` packages, no edge-only APIs).
- Env vars: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_API_BASE_URL` (default `https://luqmah-backend.onrender.com`). Never commit values.
- Colors: sand `#EFE6D6`, panel `#FFFCF5`, ink `#2B2621`, teal accent `#3D6B63`, gold frame `#A98B57`. HALAL green on pale green, DOUBTFUL clay `#B4472E` on `#F7E3D3` with outline. HARAM gets its own strong treatment (Task 2).
- Fonts: Gloock (headlines), Archivo (label and UI), Reem Kufi (Arabic brand name only), all via `next/font/google`.
- Background: line-only 8-point star lattice (40px tile, paths in `docs/design/approved-home.html`, pattern id `khatam`), teal at about 9% opacity. Not behind admin tables.
- Every verdict shows a word label. Never color alone.
- No fake trust signals: no testimonials, counts, press, certification or app store badges.
- English only. Light and dark mode. Public pages mobile-first. Admin pages desktop-first and usable on a phone.
- No em dashes in UI copy.
- Few dependencies: ask before adding any not listed in Tech Stack.
- Commits: author Adham only. No Claude co-author or attribution lines.

## Review Focus

1. Expired or revoked Supabase session while on an admin page: a `401`/`403` from the API signs the user out and sends them to `/admin/login`, not an endless error. Test in Task 5.
2. Render cold start: the first API call can take 30+ seconds. Admin pages show a loading state, not an error, until the request finishes or fails. Test in Task 7.
3. Double submit: approve, reject, send, override and save buttons are disabled while their request runs. Test in Task 7.
4. Empty queues show a plain "Nothing waiting" message, not a blank table. Test in Task 7 and Task 8.
5. Long values (product names, emails, AI reply bodies) wrap or truncate without breaking the layout on a 375px screen. Covered by the finish review in Task 11, plus `break-words` on those cells.

---

## File Structure

```
src/app/layout.tsx                    fonts, theme tokens, html shell
src/app/globals.css                   Tailwind + color tokens (light/dark) + lattice background class
src/app/page.tsx                      home
src/app/how-verdicts-work/page.tsx
src/app/privacy/page.tsx
src/app/admin/layout.tsx              AuthProvider + AdminGuard + admin nav
src/app/admin/page.tsx                admin home: counts per queue + product id lookup
src/app/admin/login/page.tsx
src/app/admin/reset-password/page.tsx
src/app/admin/replies/page.tsx
src/app/admin/outreach/pending/page.tsx
src/app/admin/outreach/missing-contact/page.tsx
src/app/admin/outreach/no-reply/page.tsx
src/app/admin/products/[id]/page.tsx
src/app/admin/company-contacts/page.tsx
src/app/admin/users/page.tsx
src/components/site/                  Logo, SiteHeader, SiteFooter, Lattice
src/components/HalalFactsPanel.tsx    the label, used by home (example) and admin product page
src/components/VerdictTag.tsx
src/components/admin/                 DataState (loading/empty/error), AsyncButton
src/lib/api.ts                        apiFetch + ApiError
src/lib/types.ts                      response types mirroring backend records
src/lib/supabase.ts                   browser client
src/lib/auth.tsx                      AuthProvider, useAuth
src/lib/site.ts                       CONTACT_EMAIL and other site constants
```

Tests live next to their file as `*.test.tsx` / `*.test.ts`.

---

### Task 1: Scaffold, tokens, fonts, test setup

**Files:**
- Create: project via `create-next-app`, `vitest.config.ts`, `src/test/setup.ts`, `src/app/layout.tsx`, `src/app/globals.css`, `.env.example`, `src/app/layout.test.tsx`

**Interfaces:**
- Produces: Tailwind color names `sand`, `panel`, `ink`, `teal`, `gold`, `halal`, `halal-bg`, `doubt`, `doubt-bg`, `haram`, `haram-bg`; font CSS variables `--font-gloock`, `--font-archivo`, `--font-reem-kufi`; `npm test` runs Vitest once.

- [ ] **Step 1:** In `C:\Repos\luqmah-web` run `npx create-next-app@latest . --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm`. Keep the existing `docs/`, `.impeccable/`, `PRODUCT.md`. Record the installed Next and Tailwind versions in the commit message.
- [ ] **Step 2:** Install `vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event` as dev deps. Add `"test": "vitest run"` to `package.json`. Setup file imports `@testing-library/jest-dom/vitest`.
- [ ] **Step 3: Write the failing test** `layout.test.tsx`: render a page child inside the root layout body and assert `document.documentElement.lang === "en"`.
- [ ] **Step 4:** Run `npm test`. Expected: FAIL (lang not set or layout default differs).
- [ ] **Step 5:** Implement layout: `lang="en"`, the three fonts via `next/font/google` exposed as the CSS variables above, metadata title "Luqmah". In `globals.css` define the colors as CSS variables on `:root`, dark values under `@media (prefers-color-scheme: dark)`, and map them to Tailwind (Tailwind v4: `@theme inline`; v3: `tailwind.config.ts`). Dark palette: ground `#1E1B17`, panel `#2A2621`, ink `#EFE6D6`, teal `#7FB3A8`, gold `#A98B57`.
- [ ] **Step 6:** Write `.env.example` with the three env var names and an empty value each.
- [ ] **Step 7:** Run `npm test` and `npm run build`. Expected: PASS, build succeeds.
- [ ] **Step 8:** Commit: `Scaffold Next.js app with Luqmah tokens, fonts and tests`.

### Task 2: VerdictTag, Logo, Lattice, header and footer

**Files:**
- Create: `src/components/VerdictTag.tsx`, `src/components/site/{Logo,Lattice,SiteHeader,SiteFooter}.tsx`, `src/lib/types.ts` (only `ProductStatus` for now), tests for VerdictTag and SiteFooter.

**Interfaces:**
- Produces: `type ProductStatus = "UNKNOWN" | "DOUBTFUL" | "HALAL" | "HARAM"`; `<VerdictTag status={ProductStatus} size?: "sm" | "lg" />`; `<Lattice />` (absolutely positioned SVG pattern, `aria-hidden`); `<SiteHeader />`; `<SiteFooter />`.

- [ ] **Step 1: Write the failing tests.**
  - `VerdictTag` renders the text `HALAL`, `DOUBTFUL`, `HARAM`, `UNKNOWN` for each status.
  - `SiteFooter` contains a link named `Admin` with `href="/admin/login"`, and a link named `Privacy`.
  - `SiteHeader` has links `How verdicts work` and `Privacy`, and no link to `/admin`.
- [ ] **Step 2:** Run `npm test`. Expected: FAIL (modules missing).
- [ ] **Step 3:** Implement. VerdictTag styles: HALAL `bg-halal-bg text-halal`; DOUBTFUL `bg-doubt-bg text-doubt outline outline-2 outline-doubt`; HARAM solid `bg-haram text-panel` (`--haram: #7A1F1A`); UNKNOWN ink on sand. Logo: the 8-point star symbol from `approved-home.html` in teal, "Luqmah" in Gloock, "لقمة" in Reem Kufi with `lang="ar" dir="rtl"`.
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5:** Commit: `Add verdict tag, logo, lattice and site chrome`.

### Task 3: HalalFactsPanel and home page

**Files:**
- Create: `src/components/HalalFactsPanel.tsx`, `src/app/page.tsx`, tests for both.

**Interfaces:**
- Consumes: `VerdictTag`, `Lattice`, `SiteHeader`, `SiteFooter`.
- Produces: `<HalalFactsPanel productName: string; summary: string; rows: {name: string; note: string; status: ProductStatus}[]; verdict: ProductStatus; footnote?: string; animate?: boolean />`.

- [ ] **Step 1: Write the failing tests.**
  - Panel renders heading `Halal Facts`, each row's name, note and tag, and a `Verdict` row with the verdict tag.
  - Home renders an `h1` with text `The label every package should carry.`, the text `Coming soon`, the text `The Luqmah app for iPhone and Android`, a link `How verdicts work` to `/how-verdicts-work`, and **no** `input` element.
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Implement to match `docs/design/approved-home.png`: copy, sizes, gold double frame, panel bars, layout from `approved-home.html`. Example rows: Sugar / Plant source / HALAL, Soy lecithin / Plant source / HALAL, Natural flavors / No alcohol, confirmed / HALAL, Gelatin / Source unknown / DOUBTFUL; verdict DOUBTFUL; footnote ends with "Example product." Signature motion when `animate`: rows fade and rise in top to bottom (60ms stagger, 240ms each, ease-out), the verdict tag lands last; none under `prefers-reduced-motion: reduce`. On phones the panel sits below the headline.
- [ ] **Step 4:** Run `npm test` and `npm run build`. Expected: PASS; `/` is listed as static (○) in the build output.
- [ ] **Step 5:** Commit: `Add Halal Facts panel and home page`.

### Task 4: How verdicts work and privacy pages

**Files:**
- Create: `src/app/how-verdicts-work/page.tsx`, `src/app/privacy/page.tsx`, `src/lib/site.ts`, a test per page.

**Interfaces:**
- Produces: `export const CONTACT_EMAIL: string` in `src/lib/site.ts`.

- [ ] **Step 1: Write the failing tests.**
  - How verdicts work has headings that mention `HALAL`, `DOUBTFUL` and `HARAM`, and the text `A person approves every change`.
  - Privacy renders `CONTACT_EMAIL` as a `mailto:` link and contains no `[` character in its text.
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** How verdicts work copy, from the spec and `PRODUCT.md`: every ingredient is checked against a scholar-reviewed list; anything not on the list is treated as HALAL; DOUBTFUL means a source is unknown, never a guess either way; Luqmah emails the manufacturer; AI only suggests from the reply, a person approves every change. Privacy: the text of `docs/privacy-policy-draft.md` without the draft note and bracket notes; the account deletion line says "email us at CONTACT_EMAIL". Set `CONTACT_EMAIL` to the value Adham gives. **If he has not given one, stop and ask.** Do not invent an address.
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5:** Commit: `Add how verdicts work and privacy pages`.

### Task 5: API client and response types

**Files:**
- Create: `src/lib/api.ts`, `src/lib/api.test.ts`. Modify: `src/lib/types.ts`.

**Interfaces:**
- Produces:
  - `class ApiError extends Error { status: number }`
  - `apiFetch<T>(path: string, opts: { token: string; method?: "GET" | "POST" | "PUT" | "PATCH"; query?: Record<string, string | boolean | undefined>; body?: unknown }): Promise<T>`. It returns parsed JSON, or the text for non-JSON bodies.
  - `setUnauthorizedHandler(fn: () => void): void`. It is called on any `401` or `403`.
  - Types mirroring backend records: `Product {id, barcode, name, company, manufacturerEmail, ingredients, status, verdictReason, flaggedIngredients: string[], disclaimers: string[], reVerifying: boolean}`, `PendingReply {replyId, productId, productName, company, currentStatus, subject, body, receivedAt, suggestedStatus, suggestedReason}`, `PendingOutreach {productId, productName, company, barcode, manufacturerEmail}`, `NoReplyOutreach {productId, productName, company, manufacturerEmail, sentAt, daysWaiting}`, `MissingContactCompany {company, productCount, products: {productId, productName, barcode}[]}`, `CompanyContact {id, companyName, market, email, source: "HUNTER" | "MANUAL", score: number | null, updatedAt}`, `VerdictHistoryEntry {id, previousStatus, newStatus, changedAt}`, `Me {email, role: "USER" | "ADMIN" | "SCHOLAR"}`.

- [ ] **Step 1: Write the failing tests** (mock `global.fetch`):
  - Sends `Authorization: Bearer t` and builds the URL from `NEXT_PUBLIC_API_BASE_URL` + path + query, skipping `undefined` query values.
  - `404` with body `{"error":"Product not found"}` throws `ApiError` with `status 404` and message `Product not found`.
  - `403` calls the unauthorized handler once and throws `ApiError` 403.
  - A `200` text body `Reply rejected` resolves to the string.
- [ ] **Step 2:** Run `npm test src/lib/api.test.ts`. Expected: FAIL.
- [ ] **Step 3:** Implement. A non-JSON error body becomes the message `Request failed (<status>)`.
- [ ] **Step 4:** Run the tests. Expected: PASS.
- [ ] **Step 5:** Commit: `Add API client and response types`.

### Task 6: Supabase auth, login, reset password, admin guard

**Files:**
- Create: `src/lib/supabase.ts`, `src/lib/auth.tsx`, `src/app/admin/layout.tsx`, `src/app/admin/login/page.tsx`, `src/app/admin/reset-password/page.tsx`, `src/app/admin/page.tsx`, `src/components/admin/AdminGuard.tsx`, tests for guard and login.

**Interfaces:**
- Consumes: `apiFetch`, `setUnauthorizedHandler`, `Me`.
- Produces: `useAuth(): { status: "loading" | "signedOut" | "signedIn"; token: string | null; me: Me | null; signIn(email, password): Promise<void>; signOut(): Promise<void> }`; `isAdmin(me)`, `canReview(me)` (ADMIN or SCHOLAR).

- [ ] **Step 1: Write the failing tests** (mock `useAuth`):
  - Guard with `signedOut` redirects to `/admin/login`.
  - Guard with role `USER` shows `You don't have access` and a sign-out button, and does not render children.
  - Guard with `SCHOLAR` renders children. The admin nav shows `Replies`, `Pending outreach`, `Missing contacts`, and hides `No reply`, `Company contacts`, `Users`.
  - Guard with `ADMIN` shows all six nav items.
  - Login form submits email and password to `signIn`. A rejected `signIn` shows the error text and re-enables the button.
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Implement. After a Supabase session exists: call `POST /api/auth/sync`, then `GET /api/auth/me`. On sync `401`, sign out. Register `setUnauthorizedHandler` to sign out and route to `/admin/login`. Reset password: request form calls `supabase.auth.resetPasswordForEmail(email, { redirectTo: <origin>/admin/reset-password })`; the same page, opened from the email link (`PASSWORD_RECOVERY` event), shows a new-password form calling `updateUser`. Admin home: one card per queue the role can see, with its item count, plus a "Go to product id" input that routes to `/admin/products/<id>`.
- [ ] **Step 4:** Run `npm test` and `npm run build`. Expected: PASS.
- [ ] **Step 5:** Commit: `Add Supabase admin sign-in and role guard`.

### Task 7: Reply review queue

**Files:**
- Create: `src/components/admin/DataState.tsx`, `src/components/admin/AsyncButton.tsx`, `src/app/admin/replies/page.tsx`, test.

**Interfaces:**
- Consumes: `apiFetch`, `PendingReply`, `VerdictTag`, `useAuth`.
- Produces: `<DataState loading error empty emptyText children />`, `<AsyncButton onClick: () => Promise<void> />` (disabled while pending, shows the error inline on failure).

- [ ] **Step 1: Write the failing tests** (mock `apiFetch`):
  - While loading, shows `Loading` (and after 5s, `The server is waking up, this can take a minute`). Never an error.
  - An empty list shows `Nothing waiting`.
  - Each reply shows product name, company, current status tag, AI suggested status tag and reason, subject and full body.
  - `Approve suggestion` calls `POST /api/admin/replies/{id}/approve` with no `status`, then removes the row.
  - Choosing a different status and typing a reason calls approve with `status` and `reason`.
  - `Reject` calls `POST /api/admin/replies/{id}/reject`.
  - The button is disabled while its request is pending. A second click sends nothing.
- [ ] **Step 2:** Run the tests. Expected: FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** Run the tests. Expected: PASS.
- [ ] **Step 5:** Commit: `Add reply review queue`.

### Task 8: Outreach pages

**Files:**
- Create: `src/app/admin/outreach/{pending,missing-contact,no-reply}/page.tsx`, a test per page.

**Interfaces:**
- Consumes: `apiFetch`, `DataState`, `AsyncButton`, `PendingOutreach`, `MissingContactCompany`, `NoReplyOutreach`.

- [ ] **Step 1: Write the failing tests.**
  - Pending: each row has `Send email`, which calls `POST /api/products/{id}/send-manufacturer-email` with `resend=false` and removes the row. A `502` shows `Email failed to send` and keeps the row.
  - Missing contact: companies are listed in API order with their product count. Saving an email for one product calls `PATCH /api/products/{id}/manufacturer-email` with `email`. With "Use for all <company> products" checked, it also sends `saveForCompany=<company>`.
  - No reply: rows show days waiting. `Resend` calls send-manufacturer-email with `resend=true`. The empty state is `Nothing waiting`.
- [ ] **Step 2:** Run the tests. Expected: FAIL.
- [ ] **Step 3:** Implement. Validate the email field with `type="email"` before sending.
- [ ] **Step 4:** Run the tests. Expected: PASS.
- [ ] **Step 5:** Commit: `Add outreach pages`.

### Task 9: Admin product page with override and history

**Files:**
- Create: `src/app/admin/products/[id]/page.tsx`, test.

**Interfaces:**
- Consumes: `apiFetch`, `Product`, `VerdictHistoryEntry`, `HalalFactsPanel` is not used here (the product has no per-ingredient rows); use `VerdictTag`.

- [ ] **Step 1: Write the failing tests.**
  - Shows name, company, barcode, status tag, `verdictReason`, `flaggedIngredients`, `disclaimers`, a `Re-checking` badge when `reVerifying`, and the manufacturer email.
  - The override form requires a new status and a reason. It calls `POST /api/verdict/override/{id}` with `newStatus` and `reason`, then reloads the product and history.
  - History lists previous status, new status and date. It has no "changed by" column.
  - Product `404` shows `Product not found`.
- [ ] **Step 2:** Run the tests. Expected: FAIL.
- [ ] **Step 3:** Implement. Rows on the replies, outreach and no-reply pages link product names here.
- [ ] **Step 4:** Run the tests. Expected: PASS.
- [ ] **Step 5:** Commit: `Add admin product page with override and history`.

### Task 10: Company contacts and user roles (ADMIN)

**Files:**
- Create: `src/app/admin/company-contacts/page.tsx`, `src/app/admin/users/page.tsx`, a test per page.

- [ ] **Step 1: Write the failing tests.**
  - Contacts table shows company, email, source (`MANUAL` or `HUNTER`) and score. The add/edit form calls `PUT /api/admin/company-contacts` with body `{companyName, email}` and refreshes the list.
  - Users form takes an email and a role (`USER`, `SCHOLAR`, `ADMIN`) and calls `PATCH /api/admin/users/{encodeURIComponent(email)}/role?role=`. A `404` shows `No user with that email. They need to sign up in the app first.`
  - A SCHOLAR visiting either page sees `You don't have access`.
- [ ] **Step 2:** Run the tests. Expected: FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** Run the tests. Expected: PASS.
- [ ] **Step 5:** Commit: `Add company contacts and user roles pages`.

### Task 11: README, finish review, DESIGN.md, push

**Files:**
- Create: `README.md` (replace the scaffold one), `DESIGN.md` (from the documenter).

- [ ] **Step 1:** README: what the site is, `npm install`, `.env.local` from `.env.example`, `npm run dev`, `npm test`, and the deploy checklist: add the domain to `FRONTEND_URL` on Render, and to the Supabase Site URL and redirect list including `/admin/reset-password`.
- [ ] **Step 2:** Run `npm test`, `npm run lint`, `npm run build`. Expected: all pass.
- [ ] **Step 3:** Screenshot `/`, `/how-verdicts-work`, `/privacy` and two admin pages at 1440px and 375px, light and dark. Fix overflow and contrast issues found, in one batch.
- [ ] **Step 4:** Run the `impeccable:impeccable-finish-reviewer` agent against `.impeccable/surfaces/app-page-tsx.md` and `docs/design/approved-home.png`. Fix its material findings. Then run `impeccable:impeccable-documenter` to write `DESIGN.md`.
- [ ] **Step 5:** Show Adham the dark-mode screenshots before pushing (the spec requires it).
- [ ] **Step 6:** Commit: `Add README and DESIGN.md`. Push to `origin main` only after Adham approves.
