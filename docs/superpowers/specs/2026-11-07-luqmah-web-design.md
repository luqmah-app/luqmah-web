# Luqmah web: design

Date: 2026-11-07. Owner: Adham. Repo (to create): private `Muslims-Who-Code/luqmah-web`.

## Why

The mobile app is not in the stores yet. Luqmah needs a public home on the web, and admins and
scholars need a place to review manufacturer replies and handle outreach before launch. Today that
work only exists as backend endpoints.

## Scope (decided by Adham)

The website is for **marketing and admin only**. Shoppers use the mobile app. The site has no
barcode lookup, no public accounts, no history, and no waitlist.

## Goals

- A public site that explains Luqmah and says the app is coming soon.
- Admins and scholars can do all their review and outreach work from the site.
- It hosts the privacy policy the app stores need.
- The look is professional and calm, with a light Islamic touch. It must not look AI-generic.

## Non-goals (v1)

- Barcode lookup or any shopper feature on the web.
- Public sign-up, user accounts, or history.
- Languages other than English.
- An app-launch email signup.
- Naming scholars publicly.
- Choosing a host. The build stays host-agnostic (no Vercel-only features).

## Anti-goals

- Bright green plus crescent "halal" styling.
- Bold tile-color palettes or heavy ornament (the user rejected both).
- Made-up trust signals: no fake testimonials, user counts, press, certification badges, or app
  store badges before the app is live.
- A verdict shown by color alone. Every verdict has a word label.

## Stack and constraints

- Next.js (App Router), React, TypeScript, Tailwind CSS.
- Backend: the existing Spring Boot API at `luqmah-backend.onrender.com`.
- Admin sign-in: the same Supabase project as the mobile app, email and password only. Sign in with
  Supabase on the client, call `POST /api/auth/sync`, then send the Supabase JWT as
  `Authorization: Bearer`. Admin and scholar accounts are made by signing up in the app (or in the
  Supabase dashboard), then given a role. The site has no sign-up page.
- Light mode only (changed by Adham on 2026-11-08; dark mode was removed). Public pages are mobile-first. Admin pages are desktop-first but must work on
  a phone.
- The site never runs AI. Verdicts come from the backend only.

## Pages

### Public

| Page | What it does |
|---|---|
| `/` Home | Example Halal Facts panel, headline, short explanation, "app coming soon", link to how verdicts work |
| `/how-verdicts-work` | Plain explanation: the scholar-reviewed ingredient list, what HALAL, DOUBTFUL and HARAM mean, how manufacturers are asked, and that a human approves every change |
| `/privacy` | Privacy policy (draft in `docs/privacy-policy-draft.md`, needs a contact email and a review) |

Public pages make no backend calls. A small "Admin" link sits in the footer.

### Admin and scholar (`/admin`, role-gated)

`/admin/login` and `/admin/reset-password` use Supabase. The role comes from `GET /api/auth/me`. A
plain USER who signs in is shown "no access". The pages hide what a role cannot use, and the backend
still enforces every check.

| Page | Roles | Backend |
|---|---|---|
| Reply review queue | ADMIN, SCHOLAR | `GET /api/admin/replies/pending`, `POST /api/admin/replies/{id}/approve`, `POST /api/admin/replies/{id}/reject` |
| Pending outreach (Hunter contacts waiting to send) | ADMIN, SCHOLAR | `GET /api/admin/outreach/pending`, `POST /api/products/{id}/send-manufacturer-email` |
| Missing contacts (grouped by company) | ADMIN, SCHOLAR | `GET /api/admin/outreach/missing-contact`, `PATCH /api/products/{id}/manufacturer-email` |
| No reply | ADMIN | `GET /api/admin/outreach/no-reply` |
| Product detail: verdict, reason, flagged ingredients, override (with a new reason), history | ADMIN, SCHOLAR | `GET /api/products/{id}`, `POST /api/verdict/override/{id}?newStatus=&reason=`, `GET /api/verdict/history/{id}` |
| Company contacts | ADMIN | `GET`/`PUT /api/admin/company-contacts` |
| User roles | ADMIN | `PATCH /api/admin/users/{email}/role` |

Products are reached from the rows in these queues, or by typing a product id. There is no name
search.

## Backend changes made for this (done, in HalalSnap-Backend)

- `GET /api/verdict/history/{id}` no longer returns who made a change. It used to expose reviewer
  emails publicly. This means the admin history view shows what changed and when, not who.
- `POST /api/verdict/override/{id}` takes an optional `reason`. When given, it replaces the verdict
  reason, so an overridden product does not keep a reason that contradicts it.

## Look (approved by Adham)

The approved picture is `docs/design/approved-home.png` (its HTML sketch is next to it). The
direction contract is in `.impeccable/surfaces/app-page-tsx.md`.

- **Idea:** the verdict is a "Halal Facts" label, styled like a nutrition facts box.
- **Colors:** warm sand background `#EFE6D6`, off-white panel `#FFFCF5`, near-black ink `#2B2621`,
  deep teal accent `#3D6B63`, and a thin antique-gold frame `#A98B57`.
- **Verdict tags:** HALAL is green on pale green. DOUBTFUL is clay on pale clay, with an outline.
  HARAM needs its own strong treatment, decided during the build.
- **Pattern:** a faint, line-only 8-point star lattice across the page background, in teal at about
  9% opacity. No color tiles.
- **Fonts:** Gloock for headlines, Archivo for the label and UI, Reem Kufi for the Arabic brand
  name only.
- **Logo:** a placeholder 8-point star next to "Luqmah لقمة". A real logo can replace it later.
- **Admin pages:** same colors and fonts, but plainer and denser for daily work. No background
  pattern behind tables.
- **Dark mode:** derived from the same palette during the build and shown to Adham before shipping.

## Calls made by Claude (check these)

- Public pages make no backend calls, so they can be static.
- Admin login lives at `/admin/login`, linked from the footer, not the main nav.
- When a domain is picked, two settings must change: add it to `FRONTEND_URL` on Render (for CORS),
  and add it to the Supabase Site URL and redirect list (for the reset-password link).

## Left to the builder

- Folder structure, data fetching approach, and form library (keep dependencies few).
- Loading, empty, and error states for every admin page.
- Exact mobile layout. On phones the panel sits below the headline.

## Done means

- Every admin page works against the live backend with real ADMIN and SCHOLAR accounts.
- Verdicts always show a word label.
- A finish review is done against the direction contract, and `DESIGN.md` is written.
- `README.md` explains setup, the env vars (Supabase URL and anon key, API base URL), and how to run it.
