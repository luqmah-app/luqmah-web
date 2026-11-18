# Luqmah brand and UI spec

This folder is the handoff for the Luqmah rebrand. It covers the logo, brand kit, mobile app screens, website and admin pages.

- `assets/`: logo, app icon, favicon and social files, ready to use
- `tokens/`: colors, verdict colors, fonts, radii and sizes (`tokens.json`, `tokens.ts`, `tokens.css`)
- `design-source/`: the source of every screen as HTML with inline styles. Read these for exact spacing, sizes, colors and copy. They were made in a design canvas, so a few non-standard tags appear: `<x-dc>` and `<helmet>` are wrappers, `<sc-for>` is a loop, `<sc-if>` is a condition, `<dc-import name="Result">` embeds `Result.dc.html`, and `{{name}}` is a value from the small script at the bottom of the file. Text like `[Brand]`, `[barcode]` and `you@example.com` is placeholder data.

Verdict data in this spec follows the backend README (Luqmah Backend, Spring Boot API).

---

## 1. Logo

The mark is a round morsel with a bite taken out of the top right. لقمة means "a morsel" or "a bite".

| File | Use |
|---|---|
| `assets/logo/luqmah-mark.svg` | The mark in Persimmon. Also `-oat` and `-ink` versions. PNGs at 1024 px. |
| `assets/logo/luqmah-lockup-horizontal.svg` | Primary lockup: mark, "luqmah", divider, لقمة. Use wherever it fits. |
| `assets/logo/luqmah-lockup-stacked.svg` | Square spaces: splash, social posts. |
| `assets/logo/luqmah-lockup-latin.svg` | Mark and "luqmah" only. Nav bars and tight spaces. |
| `assets/logo/luqmah-lockup-arabic.svg` | Mark and لقمة only, mark on the right. Arabic-first materials. |

Every lockup comes in three versions: default (for Oat or white), `-reverse` (for Ink), and `-on-persimmon`. All text is converted to outlines, so no font is needed to display them.

Rules:
- **Clear space:** keep at least x on every side, where x is a quarter of the mark's height.
- **Minimum size:** the mark works down to 16 px. Lockups need at least 140 px of width. Below that, use the mark alone.
- **Colors:** the mark is only ever Persimmon, Oat or Ink. On Oat or white: Persimmon mark, Ink type. On Ink: Persimmon mark, Oat type, Persimmon Arabic. On Persimmon: Oat mark, Ink type.
- **Don't:** recolor it (never verdict green), stretch it, add outlines, shadows or gradients, or rotate it. The bite always sits at the top right.
- In code, prefer the SVG path over a mask. The path is in `assets/logo/luqmah-mark.svg` (viewBox 0 0 100 100).

## 2. App icons and web files

| File | Where it goes |
|---|---|
| `assets/app-icons/ios-app-icon-1024.png` | iOS app icon. Full bleed, no transparency, no rounded corners (iOS rounds it). |
| `assets/app-icons/android-adaptive-foreground-1024.png` + `android-adaptive-background-1024.png` | Android adaptive icon layers. Background color is `#F25C2A`. |
| `assets/app-icons/android-monochrome-1024.png` | Android 13+ themed icon. |
| `assets/app-icons/play-store-icon-512.png` | Google Play listing icon. |
| `assets/app-icons/splash-icon-1024.png` | Splash image (Oat mark, transparent). Splash background `#F25C2A`. |
| `assets/app-icons/app-icon-rounded-preview-1024.png` | Marketing preview only. Don't use as the real icon. |
| `assets/web/favicon.svg`, `favicon.ico`, `favicon-16.png`, `favicon-32.png` | Website favicons. |
| `assets/web/apple-touch-icon.png` | 180 px, for iOS home screen bookmarks. |
| `assets/web/icon-192.png`, `icon-512.png`, `icon-*-maskable.png` | Web app manifest icons. |
| `assets/web/og-image.png` | 1200 by 630 social share image for the website. |
| `assets/social/avatar-1080.png` | Profile picture for social accounts. Safe inside a circle crop. |

## 3. Colors

| Token | Hex | Use |
|---|---|---|
| Persimmon | `#F25C2A` | Primary. Logo, primary buttons, highlights. Not for small text on light backgrounds. |
| Ember | `#C93F12` | Links and accent text on light backgrounds (passes contrast where Persimmon doesn't). |
| Ink | `#2A1810` | Text, dark surfaces, text on Persimmon buttons. |
| Oat | `#FFF3E6` | Main app and website background. |
| Butter | `#FFD27A` | Secondary accents: note icons, the mail icon, highlighted reply text. |
| White | `#FFFFFF` | Cards on Oat. |
| Muted text | `#6B5448` | Captions, labels, secondary text. |
| Body text | `#4E3A2E` | Paragraphs. |
| Line | `#F0E2D4` | Dividers. |
| Field border | `#E3CBB5` | Input and secondary button borders. |
| Peach | `#FFE2D2` | Icon circles, active tab background. |

Primary buttons are Ink text on Persimmon. White text on Persimmon fails contrast, so don't use it.

## 4. Verdicts

| API `status` | Label | Solid | Tint | Text | Icon |
|---|---|---|---|---|---|
| `HALAL` | Halal | `#2E9A63` | `#E3F4EA` | `#14563A` | check, white |
| `DOUBTFUL` | Doubtful | `#F2B33D` | `#FFF1CC` | `#6B4A00` | question mark, `#6B4A00` |
| `HARAM` | Haram | `#8C1239` | `#FBE3EA` | `#7A1535` | x, white |
| `UNKNOWN` | Checking | `#8A7768` | `#F3EAE1` | `#4E3A2E` | clock, white |

Green is only for the Halal verdict. It is never a brand color.

Each verdict always shows its icon and label, never color alone. Text on a tint uses that verdict's Text color.

How the verdict screen maps to the API (`GET /api/products/scan/{barcode}`):
- **Banner:** label from `status`, plus a one-line summary.
- **Why:** each entry in `flaggedIngredients` as a chip in the verdict tint, then `verdictReason` as a paragraph.
- **Notes:** one note card per entry in `disclaimers` (Butter icon circle, title "Note"). Hide the section when the list is empty or null.
- **Re-checking:** when `reVerifying` is true, show the clock icon and "Re-checking" next to the verdict.
- **Ingredients:** the `ingredients` text with each flagged ingredient highlighted in the verdict tint and text color.
- **Verdict history:** from `GET /api/verdict/history/{productId}`: `previousStatus`, arrow, `newStatus`, `changedAt`. Hide when empty.
- **Source line:** "Ingredients from {source} · Next re-check {expiresAt}". `OPEN_FOOD_FACTS` is "Open Food Facts", `MANUFACTURER` is "the manufacturer", `MANUAL` is "our team". Always show it, since Open Food Facts data must be credited (ODbL).
- **Scholar line:** "Based on our scholar-reviewed ingredient list." with a link to How verdicts work.

## 5. Typography

- **Baloo Bhaijaan 2** (700, 800): logo text, headings, verdict labels, buttons. It covers both Latin and Arabic.
- **Figtree** (400 to 700): body text, ingredient lists, forms, tables.
- Both are on Google Fonts. In Expo: `@expo-google-fonts/baloo-bhaijaan-2` and `@expo-google-fonts/figtree`.

Sizes (px): screen title 32/800, sheet title 26/800, verdict title 24/800, card title 22/800, button 19/800, nav title 18/700, body 16 or 15, small 14, caption 13, section label 12/700 uppercase with 0.12em tracking. The website uses fluid sizes (see `tokens.json`).

## 6. Components

All of these are drawn in `design-source/Components.dc.html`.

- **Buttons:** 56 px tall, fully rounded. Primary (Persimmon, Ink text), Secondary (white, 1.5 px Field border), Destructive (Haram solid, white text), Text link (Ember). Small admin buttons are 40 px.
- **Verdict banner:** tint background, 20 px radius, 44 px icon circle in the solid color, title 24/800 and summary 15 in the verdict text color.
- **Verdict pill:** tint background, 8 px solid dot, label 13/700.
- **Flagged ingredient chip:** tint background, 10 px radius, 14/700.
- **Note card:** white, 1 px `#EAD6C2` border, 16 px radius, 32 px Butter icon circle with an info icon.
- **Product card:** white, 20 px radius, 56 px photo square (Open Food Facts image when available), company, name, barcode.
- **Inputs:** 52 px tall, 14 px radius, label above. Focus is a 2 px Ink border. Error is a 2 px Haram border with a message in Haram text below.
- **Tab bar:** Scan, History, Settings. The active tab has a Peach pill behind its icon.
- **Bottom sheet:** white, 28 px top corners, handle, over a `rgba(42, 24, 16, 0.55)` overlay.
- **Icons:** 24 px grid, 2 px stroke, rounded caps and joins. Any outline icon set in that style works (for example Lucide).

## 7. Mobile app screens

Files are in `design-source/`. The canvas groups them into three rows.

**Scanning and verdicts**
| Screen | File | API and notes |
|---|---|---|
| Splash | `Splash.dc.html` | Persimmon background, stacked lockup, "Know what's in every bite." |
| Scan | `Scan.dc.html` | Camera with a Persimmon frame. "Type the barcode instead" uses the same scan endpoint. Guests send `X-Device-Id`. |
| Checking | `Checking.dc.html` | While the scan request is in flight or `status` is `UNKNOWN`. After about 5 seconds, show the cold-start note (Render can take 30 to 50 seconds). |
| Verdict · Doubtful | `Result.dc.html` | Why, What happens next, All ingredients, source line, Follow button. Follow calls `POST /api/waitlist/join/{productId}`. |
| Verdict · Halal | `VerdictHalal.dc.html` | Shows a disclaimer note and verdict history. |
| Verdict · Haram | `VerdictHaram.dc.html` | Shows the ingredient list expanded, with the flagged ingredient highlighted. |
| Not found | `NotFound.dc.html` | When the scan returns 404. Links to Open Food Facts so people can add the product. |

**Accounts and following**
| Screen | File | API and notes |
|---|---|---|
| Sign in to follow | `SheetFollow.dc.html` | A guest taps Follow. |
| Sign up / Log in | `SignUp.dc.html`, `LogIn.dc.html` | Supabase email and password, then `POST /api/auth/sync`. Both offer "Continue as a guest". |
| Verify email | `VerifyEmail.dc.html` | After sign-up, and when join returns 400 "email not verified". |
| Guest scan limit | `SheetLimit.dc.html` | When a guest scan returns 429 "Daily scan limit reached". |

**History, settings and donations**
| Screen | File | API and notes |
|---|---|---|
| History | `History.dc.html` | `GET /api/products/history` (paginated). Each row shows a verdict pill, plus "Re-checking" when `reVerifying` is true. |
| History · guest | `HistoryGuest.dc.html` | Signed-out state. |
| Settings | `Settings.dc.html` | Account, Sign out (also call `POST /api/notifications/unregister`), Delete account, Donate, About links, version. |
| Delete account | `SheetDelete.dc.html` | `DELETE /api/auth/account`, then sign out locally. On 502, show "Couldn't delete your account. Try again." |
| Donation prompt | `Donate.dc.html` | One-time or monthly, amounts are examples. The payment provider is not decided yet. |

Follow states on the Doubtful screen: not signed in opens the sign-in sheet. Email not verified opens Verify email. On success, or a 400 "already on the waitlist", the button changes to "Following". Only Doubtful products can be followed.

## 8. Website

| Page | File | Notes |
|---|---|---|
| Homepage | `Home.dc.html` | Hero with the Doubtful verdict screen inside a phone, the six "What makes Luqmah different" points, How it works, the Donate band and the footer. The App Store and Google Play links are placeholders. |
| How verdicts work | `HowVerdicts.dc.html` | The three verdicts, default permissibility, strictest-wins, the doubtful-product process, where AI is and isn't used, re-checks and history, madhhab notes, and who reviews the list (placeholder, to be filled in by the team). |

Every page uses the Oat background, a 1200 px max-width container and 24 px side padding, and stacks to one column on phones. The footer credits Open Food Facts.

The old site's sand, deep teal and star pattern are replaced by this palette.

## 9. Admin pages

Admin pages are for the `ADMIN` and `SCHOLAR` roles, and the sidebar is Ink.

| Page | File | API |
|---|---|---|
| Replies to review | `AdminReplies.dc.html` | `GET /api/admin/replies/pending`: product, current verdict, AI's `suggestedStatus` and `suggestedReason`, received time. |
| Review a reply | `AdminReview.dc.html` | Reply subject and body, current flagged ingredients and reason, AI suggestion. "Approve the suggestion" calls `POST /replies/{id}/approve` with no status. "Set a different verdict" adds `status` and an optional `reason`. "Reject reply" calls `POST /replies/{id}/reject`. |
| Outreach | `AdminOutreach.dc.html` | Ready to send: `GET /outreach/pending` and `POST /api/products/{id}/send-manufacturer-email`. Missing contact: `GET /outreach/missing-contact` and `PATCH /api/products/{id}/manufacturer-email?saveForCompany=`. No reply (ADMIN only): `GET /outreach/no-reply` and send with `resend=true`. |

Contacts (`/company-contacts`) and Team (`/users/{email}/role`, `DELETE /users/{email}`) are ADMIN only and aren't drawn. Build them with the same table, button and input styles as Outreach. Hide ADMIN-only items from scholars.

## 10. Things the backend doesn't support yet

- There's no endpoint to list the products a user follows, or to leave a waitlist. The app has no Following tab for that reason. If you add `GET /api/waitlist`, a Following screen can reuse the History row style.
- Users can't see whether a manufacturer has been emailed, so the Doubtful screen explains the process without showing a status.
- There's no "last checked" date, so the source line uses `expiresAt` as the next re-check.
- The donation provider, App Store and Google Play links, the privacy and terms pages, and the names of the reviewing scholars are placeholders.
- The disclaimer wording on the screens is sample text. The real text comes from `disclaimers` in the API.
