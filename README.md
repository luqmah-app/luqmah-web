# Luqmah website

Marketing site and admin console for Luqmah, a halal food barcode scanner. Shoppers use the
Luqmah mobile app to scan products. This site explains how verdicts work and gives admins and
scholars a place to review manufacturer replies, outreach and contacts.

## Requirements

- Node 22 or newer. `@supabase/supabase-js` 2.119 requires Node 22+.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and fill in the values:

   - `NEXT_PUBLIC_SUPABASE_URL`: the Supabase project URL.
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: the Supabase anon (public) key.
   - `NEXT_PUBLIC_API_BASE_URL`: the backend URL. Defaults to `https://luqmah-backend.onrender.com`.

   Never commit `.env.local`.

## Commands

- `npm run dev`: start the dev server on http://localhost:3000.
- `npm test`: run the tests (Vitest).
- `npm run lint`: run ESLint.
- `npm run build`: production build. Run it with `npm start`.

## Before launch

- Set `CONTACT_EMAIL` in `src/lib/site.ts`. It is empty for now.
- Add the site's domain to `FRONTEND_URL` on Render, so the backend allows it (CORS).
- Add the domain to the Supabase Auth Site URL and redirect list, including
  `<domain>/admin/reset-password`.
- Make sure the host runs Node 22 or newer.
