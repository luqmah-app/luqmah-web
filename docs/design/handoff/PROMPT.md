I'm rebranding Luqmah and finishing the frontend. The design handoff is in `luqmah-handoff/` in this repo. Read `luqmah-handoff/BRAND.md` first. It's the spec. The exact layout, spacing, colors and copy for every screen are in `luqmah-handoff/design-source/*.dc.html`. Treat those as the reference for how each screen should look. `BRAND.md` explains the few non-standard tags in them.

The backend is the Luqmah Spring Boot API (README in the backend repo). Don't change the backend, and don't call endpoints that don't exist. Section 10 of `BRAND.md` lists the places where the design needs something the API doesn't have yet. Leave those as described there.

Before writing any code, look through this repo and tell me:
1. Where the mobile app, the website and the admin pages live, and what each one is built with
2. How you plan to bring in the tokens, fonts and assets for each
3. The order you'll build things in

Wait for my OK before you start.

Then work in this order:

1. **Brand foundation.** Add the tokens from `luqmah-handoff/tokens/` (use `tokens.ts` in the app and `tokens.css` on the website). Load Baloo Bhaijaan 2 (700, 800) and Figtree (400 to 700). Replace the old sand, deep teal and star-pattern styling.
2. **Logo and icons.** Use the files in `luqmah-handoff/assets/` as listed in `BRAND.md` section 2: the iOS icon, the Android adaptive and monochrome icons, the splash, the favicons, the web manifest icons, the Open Graph image and the logo lockups. Follow the logo rules in section 1.
3. **Shared components** from section 6: buttons, verdict banner, pill and chips, note card, product card, inputs, tab bar, bottom sheet. Build them once and reuse them everywhere.
4. **Mobile app screens** from section 7, wired to the API as described there. Include every state: Checking with the cold-start note, Not found, guest scan limit (429), sign-in to follow, verify email, already following, and delete account.
5. **Website pages** from section 8: the homepage and How verdicts work.
6. **Admin pages** from section 9: Replies to review, Review a reply, and Outreach. Show ADMIN-only items only to admins.

Rules:
- Match the design files. Where they disagree with `BRAND.md`, follow `BRAND.md` and tell me.
- The verdict screen must show `status`, `flaggedIngredients`, `verdictReason`, every entry in `disclaimers`, the Re-checking label when `reVerifying` is true, and the Open Food Facts source line.
- Verdict colors always come with their icon and label, never color alone. Keep touch targets at least 44 px and give every input a label.
- Text in brackets, like `[Brand]` or the App Store links, is a placeholder. Don't invent real values. List the ones that are left at the end.
- Ask me before adding any dependency other than the fonts and an SVG or icon library.
- After each step, tell me what changed and how to check it before moving on.
