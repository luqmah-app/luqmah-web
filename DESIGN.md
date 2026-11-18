---
name: Luqmah
description: A warm oat-and-persimmon halal ingredient checker with rounded, friendly surfaces and verdicts that always pair a color with an icon and a word.
colors:
  persimmon: "#F25C2A"
  ember: "#C93F12"
  ink: "#2A1810"
  ink-raised: "#3A2A21"
  oat: "#FFF3E6"
  admin-bg: "#FFF9F2"
  butter: "#FFD27A"
  white: "#FFFFFF"
  peach: "#FFE2D2"
  photo-placeholder: "#FFE7CF"
  text-body: "#4E3A2E"
  text-muted: "#6B5448"
  on-dark-muted: "#CDB8A5"
  line: "#F0E2D4"
  note-border: "#EAD6C2"
  field-border: "#E3CBB5"
  halal-solid: "#2E9A63"
  halal-tint: "#E3F4EA"
  halal-text: "#14563A"
  doubtful-solid: "#F2B33D"
  doubtful-tint: "#FFF1CC"
  doubtful-text: "#6B4A00"
  haram-solid: "#8C1239"
  haram-tint: "#FBE3EA"
  haram-text: "#7A1535"
  unknown-solid: "#8A7768"
  unknown-tint: "#F3EAE1"
  unknown-text: "#4E3A2E"
typography:
  display:
    fontFamily: "Baloo Bhaijaan 2, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 6vw, 4.5rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Baloo Bhaijaan 2, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4vw, 2.75rem)"
    fontWeight: 800
    lineHeight: 1.1
  title:
    fontFamily: "Baloo Bhaijaan 2, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 800
    lineHeight: 1.2
  verdict-title:
    fontFamily: "Baloo Bhaijaan 2, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 800
    lineHeight: 1.1
  button:
    fontFamily: "Baloo Bhaijaan 2, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 800
  body:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  lead:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 700
  caption:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
  table-head:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    letterSpacing: "0.08em"
rounded:
  chip: "10px"
  input: "14px"
  note: "16px"
  card: "20px"
  card-lg: "24px"
  sheet: "28px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "48px"
  section: "96px"
  container: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.persimmon}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: "56px"
    padding: "0 26px"
  button-secondary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: "56px"
    padding: "0 26px"
  button-destructive:
    backgroundColor: "{colors.haram-solid}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: "56px"
    padding: "0 26px"
  button-small:
    backgroundColor: "{colors.persimmon}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    height: "40px"
    padding: "0 16px"
  button-link:
    textColor: "{colors.ember}"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.input}"
    height: "52px"
    padding: "0 16px"
  verdict-banner-doubtful:
    backgroundColor: "{colors.doubtful-tint}"
    textColor: "{colors.doubtful-text}"
    rounded: "{rounded.card}"
    padding: "16px"
  verdict-pill-halal:
    backgroundColor: "{colors.halal-tint}"
    textColor: "{colors.halal-text}"
    rounded: "{rounded.full}"
    padding: "4px 10px 4px 8px"
  ingredient-chip-doubtful:
    backgroundColor: "{colors.doubtful-tint}"
    textColor: "{colors.doubtful-text}"
    rounded: "{rounded.chip}"
    padding: "5px 10px"
  note-card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.text-body}"
    rounded: "{rounded.note}"
    padding: "14px"
  product-card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "12px"
  feature-card:
    backgroundColor: "{colors.oat}"
    textColor: "{colors.text-body}"
    rounded: "{rounded.card-lg}"
    padding: "28px"
  admin-card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "24px"
  admin-sidebar:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.oat}"
  site-footer:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.oat}"
    padding: "48px 24px"
---

# Design System: Luqmah

Source of truth for the brand is `docs/design/handoff/BRAND.md` (logo, palette, verdict table, type sizes, component specs) with tokens in `docs/design/handoff/tokens/`. This file records how the shipped site (`src/app/globals.css`, `src/components/ui`, `site`, `admin`) applies it. It does not restate BRAND.md at length.

## Overview

**Creative North Star: "A Friendly Bite"**

Luqmah is a morsel, not a lab report. Oat ground, white cards, persimmon actions, ink for text and for the dark bands. Everything is soft: pill buttons, 20 to 28px card corners, rounded Baloo headings. The mood is a trustworthy neighbor explaining what is in your food, in plain words, with the reason.

The site is light only (`color-scheme: light`, no dark theme). Admin uses the same tokens in a calmer register: a slightly paler oat page, an ink sidebar, white bordered cards and tables.

**Key Characteristics:**
- Warm oat page, white cards, one loud color (Persimmon) reserved for primary actions and the logo.
- Verdicts are never color alone: solid-color icon circle or dot, plus the label word, plus the tint and text pair.
- Baloo Bhaijaan 2 (700/800) speaks; Figtree informs.
- Flat. Surfaces separate by tone (oat, white, ink) and 1px lines, not shadows.
- Stacks to one column on phones; 1200px container, 24px side padding.

## Colors

Names and values are in the frontmatter; roles below.

### Primary
- **Persimmon**: primary buttons, "Get the app", the logo mark, step numerals. Always carries Ink text, never white. Not for small text on light grounds.
- **Ember**: links and accent text on light grounds (hover goes to Ink).

### Secondary
- **Butter**: note and mail icon circles, the admin role badge, selection highlight. Accent only.

### Neutral
- **Oat** page ground; **Admin Bg** page ground inside the signed-in admin; **White** cards and alternating bands; **Ink** text, footer, donate band, admin sidebar (**Ink Raised** for hover and current item); **Peach** icon circles and counts; **Photo Placeholder** product image well.
- **Body** paragraphs; **Muted** captions and labels; **On Dark Muted** secondary text on Ink.
- **Line** dividers and table rules; **Note Border** note cards and chips; **Field Border** inputs and secondary buttons.

### Verdict
Four sets, each solid / tint / text: Halal green, Doubtful amber, Haram plum, Unknown (shown as "Checking") taupe. The mapping lives in `src/components/ui/verdict.ts`; use it, do not hand-pick.

### Named Rules
**The Ink On Persimmon Rule.** Text on Persimmon is Ink. Accent text on a light ground is Ember, not Persimmon.

**The Green Means Halal Rule.** Halal green is only the Halal verdict. It is never a brand, success or decoration color.

**The Never Color Alone Rule.** Every verdict shows its icon (or dot) and its label; text on a tint uses that verdict's text color.

## Typography

**Display and headings:** Baloo Bhaijaan 2, weights 700 and 800, Latin and Arabic subsets (`--font-baloo`, `font-display`). Also used for buttons and verdict labels.
**Body:** Figtree 400 to 700 (`--font-figtree`, `font-sans`) for text, forms and tables.
**Arabic:** the same Baloo; the Arabic name appears inside the logo lockup SVGs.

### Hierarchy
- **Display** (Baloo 800, fluid 44 to 72px, 1.02, -0.01em): home h1 only.
- **Headline** (Baloo 800, fluid 32 to 44px, 1.1): section h2s.
- **Title** (Baloo 800, 22px, 1.2): card h3s. Admin page titles are 36px.
- **Verdict title** (Baloo 800, 24px) and **Button** (Baloo 800, 19px; 15px small).
- **Lead** (Figtree 20px, 1.6) intro under the h1; **Body** (16px, 1.55, Body color); 14px small and 13px caption in Muted.
- **Label** (Figtree 700, 14px) for form labels and chips; **Table head** (12px 700 uppercase, 0.08em tracking) for admin table headers.
- Prose measure: 40 to 46rem.

### Named Rules
**The Baloo Voice Rule.** Baloo for headings, buttons and verdict words. Figtree for everything read at length or filled in.

## Layout

One column on phones, 24px side padding, centered 1200px container. Section bands alternate oat and white with 80 to 96px vertical padding. Card grids use `repeat(auto-fit, minmax(min(320px,100%), 1fr))` with 20px gaps. The hero is a wrapping flex row: copy (min 460px) and a 390px phone picture. Header and footer share the container; header nav drops to its own row on phones. Admin is a wrapping flex row: ink sidebar (240px basis), then content; tables scroll horizontally in a rounded wrapper. Tap targets are at least 44px tall.

## Elevation & Depth

Flat. Cards are white on oat or oat on white. Lines (1px Line, 1px Note Border) do the rest. The header has a 1px bottom line.

### Named Rules
**The Flat Surface Rule.** Cards, buttons and banners carry no shadow. The one shadow is the example phone picture on the home hero (a 10px Ink bezel ring plus a soft drop), which depicts a device and is not a pattern for UI.

Focus: global 2px Ink outline with 3px offset on `:focus-visible`; inputs instead show a 2px Ink border.

## Shapes

Generous and round. Buttons, pills, icon circles and the header CTA are fully rounded. Inputs 14px, chips 10px, note cards 16px, cards 20px, feature and step cards 24px, bottom sheets 28px. Product photo wells 14px. The example phone is 52px.

## Components

Built in `src/components/ui`, `site`, `admin`; specs in BRAND.md section 6.

- **Button** (`Button.tsx`): 56px (40px small), pill, Baloo 800. Primary Persimmon with Ink text; secondary white with 1.5px Field Border; destructive Haram solid with white text; link variant Ember, underlined, Figtree 600.
- **Field**: 52px, 14px radius, label above (14/700). Focus is a 2px Ink border; error is a 2px Haram border with a 13px Haram-text message, `aria-invalid` and `aria-describedby`.
- **Verdict Banner**: tint, 20px radius, 44px solid icon circle (Lucide, 2.6 stroke; Doubtful uses a bare question mark in Doubtful text color), title and summary in the verdict text color.
- **Verdict Pill**: tint, 8px solid dot, 13/700 label; "Re-checking" with a clock beside it when `reVerifying`.
- **Ingredient Chip**: tint, 10px radius, 14/700 in verdict text.
- **Note Card**: white, 1px Note Border, 16px radius, 32px Butter circle with an info icon.
- **Product Card**: white, 20px radius, 56px photo well, company, name, `UPC` barcode.
- **Site Header / Footer**: oat header with the horizontal logo, nav links in Ink going Ember on hover, Persimmon "Get the app" pill. Ink footer with reversed logo, Oat links underlining on hover, Open Food Facts ODbL credit line.
- **Admin**: Ink sidebar with Ink Raised current item and a Butter role badge; white cards (20px, 1px Line, 24px padding); tables in a rounded white wrapper with uppercase 12px heads and 15px cells; selects match Field.
- **Icons**: Lucide, 2px stroke, rounded, 18 to 24px, `aria-hidden` when paired with text.
- **Logo**: SVG lockups from `public/brand`; Persimmon, Oat or Ink mark only, never recolored.
- **Motion**: none authored. Add none without need.

## Do's and Don'ts

### Do
- Use `VERDICT` from `verdict.ts` for any verdict color, icon or label.
- Put Ink text on Persimmon; use Ember for accent text and links.
- Keep buttons pills and cards 20 to 24px round.
- Credit Open Food Facts wherever ingredient data shows.

### Don't
- Don't put white text on Persimmon or use green for anything but Halal.
- Don't show a verdict as color alone.
- Don't recolor, outline, shadow, stretch or rotate the logo.
- Don't add drop shadows to cards or banners.
- Don't add a dark theme.
