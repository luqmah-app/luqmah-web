# 🌐 Luqmah website

Marketing site and admin console for Luqmah, a halal food barcode scanner. Shoppers use the
Luqmah mobile app to scan products. This site explains how verdicts work and gives admins and
scholars a place to review manufacturer replies, outreach and contacts.

![Admin console: sign in, review a manufacturer reply with the AI suggestion, approve it, then open Outreach](docs/demo/admin-demo.gif)

*Admin console, recorded locally with sample data.*

![Public site: homepage and How verdicts work](docs/demo/site-demo.gif)

## ✅ Requirements

- Node 22 or newer. `@supabase/supabase-js` 2.119 requires Node 22+.

## 🚀 Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and fill in the values:

   - `NEXT_PUBLIC_SUPABASE_URL`: the Supabase project URL.
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: the Supabase anon (public) key.
   - `NEXT_PUBLIC_API_BASE_URL`: the backend URL. Defaults to `https://api.luqmah.app`.

   Never commit `.env.local`.

## ⌨️ Commands

- `npm run dev`: start the dev server on http://localhost:3000.
- `npm test`: run the tests (Vitest).
- `npm run lint`: run ESLint.
- `npm run build`: production build. Run it with `npm start`.

## ☁️ Deploy

Live at https://luqmah.app. It runs in Docker on the same OVH VPS as the backend (setup in
`luqmah-backend/deploy/README.md`). Every push to `main` runs the tests and redeploys.

- The backend's `FRONTEND_URL` is `https://luqmah.app` (CORS).
- Supabase Auth Site URL is `https://luqmah.app`; the redirect list includes
  `https://luqmah.app/admin/reset-password`.
- Account emails link to `/auth/confirm`. The Supabase email templates are in
  `docs/email-templates/supabase/`.
