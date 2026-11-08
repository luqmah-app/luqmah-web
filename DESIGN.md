---
name: Luqmah
description: A halal verdict styled as a nutrition-facts label on warm sand, with one teal accent and antique-gold framing.
colors:
  sand: "#efe6d6"
  sand-deep: "#e4d7c0"
  panel: "#fffcf5"
  ink: "#2b2621"
  teal: "#3d6b63"
  gold: "#a98b57"
  halal: "#2a6e5b"
  halal-bg: "#ddede6"
  doubt: "#b4472e"
  doubt-bg: "#f7e3d3"
  haram: "#7a1f1a"
  haram-bg: "#f1d9d6"
  sand-dark: "#1e1b17"
  sand-deep-dark: "#27231e"
  panel-dark: "#2a2621"
  ink-dark: "#efe6d6"
  teal-dark: "#7fb3a8"
  halal-dark: "#6fbfa5"
  halal-bg-dark: "#1f3a33"
  doubt-dark: "#e08a6e"
  doubt-bg-dark: "#3a2419"
  haram-dark: "#e0736a"
  haram-bg-dark: "#3a1a18"
typography:
  display:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "clamp(44px, 6vw, 84px)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "40px"
    fontWeight: 400
    lineHeight: 1.05
  title:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "30px"
    fontWeight: 400
  panel-title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "60px"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "21px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 900
    letterSpacing: "0.03em"
  arabic:
    fontFamily: "Reem Kufi, sans-serif"
    fontSize: "34px"
    fontWeight: 700
rounded:
  none: "0px"
  sm: "2px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "56px"
  gutter-desktop: "80px"
components:
  verdict-tag-halal:
    backgroundColor: "{colors.halal-bg}"
    textColor: "{colors.halal}"
    rounded: "{rounded.none}"
    padding: "2px 8px"
  verdict-tag-doubtful:
    backgroundColor: "{colors.doubt-bg}"
    textColor: "{colors.doubt}"
    rounded: "{rounded.none}"
    padding: "2px 8px"
  verdict-tag-haram:
    backgroundColor: "{colors.haram}"
    textColor: "{colors.panel}"
    rounded: "{rounded.none}"
    padding: "2px 8px"
  verdict-tag-unknown:
    backgroundColor: "{colors.sand}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "2px 8px"
  halal-facts-panel:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "16px 22px 18px"
  site-header:
    backgroundColor: "{colors.sand-deep}"
    textColor: "{colors.ink}"
    height: "76px"
  coming-soon-pill:
    backgroundColor: "{colors.teal}"
    textColor: "{colors.panel}"
    rounded: "{rounded.none}"
    padding: "8px 12px"
  admin-button:
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "6px 12px"
  admin-button-primary:
    backgroundColor: "{colors.teal}"
    textColor: "{colors.panel}"
    rounded: "{rounded.none}"
    padding: "8px 16px"
  admin-card:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "16px"
  admin-input:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "6px 8px"
---

# Design System: Luqmah

## Overview

**Creative North Star: "The Label on the Box"**

Luqmah's verdict is a label, not a dashboard. The Halal Facts panel borrows the structure of a nutrition-facts box: heavy ink rules, a bold product line, one row per ingredient, a large verdict at the foot. Everything else (header, copy, admin) stays quiet around it. The ground is warm sand under a faint line-drawn eight-point star lattice; the panel is off-white in a thin antique-gold double frame.

The system is flat and typographic. Depth comes from ink rules, gold frames and tonal steps between sand, sand-deep and panel, not from cards with soft shadows. One accent, deep teal, carries the call to action, emphasis words and Arabic. Verdicts are word labels, never color tiles or icons. No heavy ornament: the lattice is a whisper (9% opacity).

Light is the default; dark follows `prefers-color-scheme` and re-keys every token, keeping the same hierarchy. The admin area reuses the same tokens in a plainer register: bordered panels, Archivo text, Gloock headings.

**Key Characteristics:**
- Label-first: the verdict is a structured document, not a badge on a card.
- Warm sand ground, one teal accent, gold only as framing.
- Square corners almost everywhere (0px; 2px on admin buttons).
- Gloock for display, Archivo for everything functional, Reem Kufi for Arabic only.
- Motion is one choreographed moment: rows fill in, the verdict tag lands last.

## Colors

Warm neutrals with a single desaturated teal, plus three verdict hues that are semantic only.

### Primary
- **Deep Mosque Teal** (#3d6b63; dark #7fb3a8): the only accent. Emphasis words in the headline, the Coming soon pill, the primary admin button, Arabic script, links, selection and focus ring.

### Secondary
- **Antique Gold** (#a98b57, same in both themes): framing only. The panel's outline and ring, the Coming soon block outline, the header's 6px bottom rule. Never text, never fill.

### Neutral
- **Sand** (#efe6d6; dark #1e1b17): page ground.
- **Sand Deep** (#e4d7c0; dark #27231e): header band.
- **Panel** (#fffcf5; dark #2a2621): label, article and admin surfaces.
- **Ink** (#2b2621; dark #efe6d6): text and heavy rules; hairlines use ink at 15-30% opacity.

### Verdict
- **Halal Green** (#2a6e5b on #ddede6; dark #6fbfa5 on #1f3a33): HALAL tag.
- **Clay** (#b4472e on #f7e3d3; dark #e08a6e on #3a2419): DOUBTFUL tag and warning text.
- **Oxblood** (#7a1f1a, pale #f1d9d6; dark text #e0736a): HARAM tag fill, and error text in admin.

### Named Rules
**The One Accent Rule.** Teal is the only accent. Gold frames; verdict colors mean verdicts; none of them decorate.

**The Word Not Tile Rule.** A verdict is always the word, set in a tag. Never a colored block, dot or icon standing in for it.

**The Redundant Cue Rule.** DOUBTFUL carries an outline and HARAM a solid fill, so the verdict never relies on hue alone.

## Typography

**Display Font:** Gloock (Georgia, serif fallback)
**Body Font:** Archivo, with width axis (system-ui fallback)
**Arabic Font:** Reem Kufi, Arabic subset, never for Latin text

**Character:** A high-contrast display serif for the voice, a plain grotesque for the facts. Archivo at 90% width and weight 900 gives the panel its nutrition-label density.

### Hierarchy
- **Display** (Gloock 400, 44 / 64 / 84px at base / sm / lg, line-height 1.02, -0.01em): home h1 only; last phrase in teal.
- **Headline** (Gloock 400, 40px, 56px from sm, line-height 1.05): public page h1s (how verdicts work, privacy).
- **Title** (Gloock 400, 30px; 20px and 18px for list items): admin page headings and entry names. The wordmark is Gloock 20px, 30px from lg.
- **Panel title** (Archivo 900, 40px, 60px from sm, width 90%, -0.02em): "Halal Facts". Verdict word: 32px, 42px from sm.
- **Body** (Archivo 400, 18px, 21px from lg, 85% opacity, max 560px; long-form 65ch): marketing and article copy. Panel rows 16px, 22px from sm.
- **Label** (Archivo 900, 12px, uppercase, 0.03em): verdict tags; lg tags 16px, up to 28px inside the panel. Admin UI text is Archivo 14px / 12px.
- **Arabic** (Reem Kufi 700, 24px, 34px from sm, teal): the word حلال in the panel and لقمة in the logo, `lang="ar" dir="rtl"`.

### Named Rules
**The Gloock Voice Rule.** Gloock speaks (headlines, names). Archivo informs (every fact, row, control). Never swap them.

## Layout

Single column on mobile (375px, 16-24px gutters). At lg the home page becomes two columns, a 600px panel left and copy right (`lg:grid-cols-[600px_1fr]`, 84px gap, 80px side padding), inside a 1440px max container. The panel is DOM-last on mobile and `order-first` at lg. Article pages use a 65ch column; admin login uses `max-w-sm`; queues are full-width stacks of bordered panels. Spacing is Tailwind's 4px scale: 12px for control gaps, 16px for panel padding, 40 to 64px between page sections, 56px between home blocks. Header height is 64px, 76px at lg. Admin rows use `flex-wrap` with `min-w-48` fields so controls reflow instead of overflowing; long strings use `break-words`.

## Elevation & Depth

Flat and tonal. Surfaces separate by color step (sand, sand-deep, panel) and by rules: 10px ink bars inside the panel, a 6px gold rule under the header, 1px ink/15% borders on footer and admin panels. The one shadow belongs to the Halal Facts panel.

### Shadow Vocabulary
- **Gold double frame** (`outline: 3px gold, offset 6px; box-shadow: 0 0 0 9px var(--sand), 0 0 0 10px var(--gold), 0 18px 40px rgba(60,40,20,.12)`): Halal Facts panel only. Rings plus one soft ambient drop; no hard offset shadow.
- **Gold hairline** (`outline: 1px gold, offset 4px`): Coming soon block and article panel.

### Named Rules
**The Panel Is the Only Lifted Thing Rule.** Nothing else on the site carries a drop shadow. Admin cards use a hairline border.

## Shapes

Square and printed. Tags, panels, chips, cards and inputs are 0px radius. Admin secondary buttons take 2px (`rounded-sm`). No pills; the only circle is the logo's center dot. Framing is done with rules, outlines and offset double frames. The logo is a 16-point star with a sand center; the background lattice is a 40px khatam tile (square, rotated square, corner spokes), 1px teal stroke at 9% opacity.

## Components

### Verdict Tag
Character: a stamped word. Archivo 900 uppercase, 0.03em tracking, square.
- **HALAL:** halal-bg fill, halal text.
- **DOUBTFUL:** doubt-bg fill, doubt text, 2px doubt outline.
- **HARAM:** solid haram fill, panel text (ink text in dark).
- **UNKNOWN:** sand fill, ink text, 1px ink/30% outline.
- **Sizes:** sm (12px, 8x2 padding), lg (16px, 16x6 padding).

### Halal Facts Panel (signature)
Character: a nutrition label. Panel surface in a gold double frame. Title row (Archivo 900 "Halal Facts" plus Arabic حلال in teal); 10px ink bar; product line (bold, name left, summary right); ingredient rows (bold name in a 200px column from sm, note at 85% opacity, tag right, hairline separators); 10px ink bar; "Verdict" with large tag; optional 13px footnote.
- **Motion:** with `animate`, rows slide up 6px and fade in over 420ms (`cubic-bezier(0.16,1,0.3,1)`), staggered 120ms. The verdict tag scales from 1.25 and lands after the last row. Wrapped in `motion-safe`, so reduced motion shows the final state.

### Navigation
Sand-deep header band with a 6px gold bottom border. Logo (star, Gloock wordmark, teal Arabic) left; two Archivo 600 text links right at 85% opacity, underline on hover. No admin link in public nav. Footer: 1px ink/15% top rule, "Luqmah" left, Privacy and Admin links right, 14px.

### Coming Soon Block
Panel-colored box with a 1px gold outline; a teal square chip (900 weight, uppercase, 0.08em) beside bold 21px text. A status label for one fact, not a pattern for section headings.

### Links
Primary text link: teal, bold, underlined with 5px offset. Footer and nav links underline on hover.

### Admin Controls
- **Button** (`AsyncButton`): transparent, 1px ink/30% border, 2px radius, 14px Archivo 600, 50% opacity when pending; inline error beneath in oxblood (`role="alert"`). A second click is blocked while pending.
- **Primary submit:** full-width teal fill, panel text, 60% opacity disabled.
- **Inputs:** 1px ink/30% border, panel fill, 14px text, 6x8 padding, square; label above at 12px.
- **Cards:** panel fill, 1px ink/15% border, 16px padding, Archivo.
- **Data state** (`DataState`): loading, error (oxblood) and empty (ink/70%) as plain paragraphs; after 5s loading adds "The server is waking up, this can take a minute".

### Focus
`:focus-visible` shows a 2px teal outline, 3px offset, everywhere. Selection is teal with panel text.

## Do's and Don'ts

### Do:
- **Do** express every verdict as the word in a Verdict Tag, with a non-hue cue for DOUBTFUL and HARAM.
- **Do** use the theme names (`bg-panel`, `text-teal`, `text-halal`, ...); dark mode comes free from the re-keyed variables.
- **Do** frame with rules and outlines: 10px ink bars, gold outline, 6px gold header rule.
- **Do** keep corners square (0px), 2px at most.
- **Do** put Arabic in Reem Kufi with `lang="ar" dir="rtl"`, in teal.
- **Do** gate motion with `motion-safe`.
- **Do** break long admin strings (`break-words`) and wrap control rows.

### Don't:
- **Don't** use a color tile, dot, emoji or icon in place of the verdict word.
- **Don't** add a second accent or use gold for text or fills.
- **Don't** add drop shadows, rounded cards, or ornament beyond the 9% lattice.
- **Don't** set body text in Gloock, or Arabic outside Reem Kufi.
- **Don't** build the home as hero + phone mockup + feature cards; the label is the hero.
- **Don't** add admin links to public navigation.

## Not canonized

Hard-coded one-offs in `HalalFactsPanel` and `VerdictTag` bypass the tokens: row border `#CFC6B2` (light), HARAM dark fill `dark:bg-[#7a1f1a]`, and the panel shadow's `rgba(60,40,20,.12)`. Gold has no dark variant. Treat these as drift, not palette.
