# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js, React, TypeScript, Tailwind CSS (user's choice). Runs in Docker on the OVH VPS at luqmah.app; keep the build host-agnostic. Talks to the Spring Boot backend (`api.luqmah.app`) and the same Supabase Auth accounts as the mobile app.

## Users

- **Shoppers (primary):** Muslims in the US checking whether a packaged food is halal, usually on a phone, often in a store aisle or at home after buying. Their job: type a barcode, get a clear verdict and the reason, and follow a product that is still being checked.
- **Admins and scholars (secondary):** a small internal team reviewing manufacturer replies, sending outreach, filling in missing manufacturer contacts, and overriding verdicts.

## Product Purpose

Tell a shopper, honestly and with reasons, whether a product is HALAL, DOUBTFUL or HARAM, and keep improving doubtful verdicts by asking manufacturers. Success: shoppers trust the verdict enough to act on it, and doubtful products get resolved over time.

## Positioning

- Verdicts come only from a scholar-reviewed ingredient list, never from AI guessing on the scan.
- DOUBTFUL is said honestly when an ingredient's source is unknown, instead of guessing either way.
- Luqmah asks manufacturers directly; a human reviews every reply before a verdict changes.

## Operating Context

- Barcode lookup only (no name search). Unknown products are fetched from OpenFoodFacts and judged on first lookup.
- Guests get 10 lookups per day per device; signed-in users are unlimited.
- Verdicts carry a reason, the flagged ingredients, optional disclaimers (e.g. a Hanafi note on shellfish), and a "re-checking" state.
- Signed-in users can see scan history and join a doubtful product's waitlist to be told when it's resolved.
- The mobile app (iPhone and Android) is coming soon; it is not in the stores yet.

## Capabilities and Constraints

- English only for v1.
- Scope: marketing and admin only. Shoppers use the mobile app.
- Public pages: home, how verdicts work, privacy policy. No public accounts or barcode lookup.
- Admin and scholar pages: reply review queue, pending outreach, missing manufacturer contacts, no-reply list, verdict override, company contacts (admin only), user roles (admin only).
- No app-launch email signup in v1.
- Scholars are not named publicly yet.

## Brand Commitments

- Name: **Luqmah** (لقمة, "a morsel"). Technical identifiers still say `halalsnap`.
- No logo, colors or typography exist yet.
- Must not read as AI-generic, and must avoid the "halal = bright green + crescent" cliché.
- Feel: calm, trustworthy, warm, professional.

## Evidence on Hand

- Real verdict data from the live backend (products, reasons, flagged ingredients, disclaimers).
- No testimonials, user counts, press, certifications or partner logos exist. Do not fabricate any.

## Product Principles

1. Honest over reassuring: say DOUBTFUL when it's doubtful, and always show why.
2. The reason is the product: a verdict without its ingredient-level reason is incomplete.
3. Human judgment on religious questions: AI suggests, people decide.
4. Fast in the aisle: a shopper with a phone and a barcode should get an answer in seconds.

## Accessibility & Inclusion

- Mobile-first; verdicts must never rely on color alone (always a word label).
- Arabic appears only as the brand name in v1.
