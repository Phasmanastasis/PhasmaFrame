---
name: BPCare
description: Hypertension follow-up record book for seniors in rural Philippines
colors:
  navy: "#1a2744"
  red: "#c0392b"
  bg: "#faf8f5"
  text: "#1a1a1a"
  muted: "#4b5563"
  border: "#d1d5db"
  white: "#ffffff"
typography:
  display:
    fontFamily: "system-ui, ui-sans-serif, sans-serif"
    fontSize: "2rem"
    fontWeight: 900
    lineHeight: 1.2
  headline:
    fontFamily: "system-ui, ui-sans-serif, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 900
    lineHeight: 1.2
  title:
    fontFamily: "system-ui, ui-sans-serif, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.3
  body:
    fontFamily: "system-ui, ui-sans-serif, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "system-ui, ui-sans-serif, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.04em"
rounded:
  pill: "9999px"
  card: "12px"
  input: "12px"
  sm: "8px"
spacing:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
components:
  button-primary:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "0 2rem"
    height: "56px"
  button-secondary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.navy}"
    rounded: "{rounded.pill}"
    padding: "0 2rem"
    height: "56px"
  button-danger:
    backgroundColor: "{colors.red}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "0 2rem"
    height: "56px"
  card:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.card}"
    padding: "1.25rem"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.text}"
    rounded: "{rounded.input}"
    padding: "0.75rem 1rem"
    height: "56px"
---

# Design System: BPCare

## Overview

**Creative North Star: "The Health Record Book for the Hands"**

BPCare is designed as a large-print clinical record book held in a senior's palm — not a dashboard optimized for small screens and expert eyes. Every decision prioritizes readability at arm's length under bright outdoor sunlight in rural Philippines. The visual language is direct, authoritative, and warm: the confidence of a trusted health document without the clinical coldness of a hospital form.

The palette is anchored by deep navy and warm off-white, with a warm red reserved exclusively for elevated blood pressure values. This creates an immediately legible signal system: calm when readings are normal, urgent when they are not — no icons or mental decoding required. Typography scales large and uses only system fonts for maximum rendering fidelity on low-end Android devices. There are no decorative elements, gradients, or glass effects; depth comes from white card surfaces against the warm off-white background, not from shadows.

The two-role architecture (Patient/Caregiver and BHW) means every screen knows its audience. Patient screens are action-forward: one big button, one clear reading, get in and get out. BHW screens are review-forward: table-dense, status-rich, and designed to scan a patient list quickly before a home visit.

**Key Characteristics:**
- 18px base body text, 24px+ headings — sized for seniors at reading distance
- Deep navy (#1a2744) structural color; warm off-white (#faf8f5) background
- Warm red (#c0392b) used only for elevated BP values (systolic ≥140 or diastolic ≥90)
- 56px minimum tap targets on all interactive elements
- Mobile-first, max 672px content column, no horizontal scroll on any screen
- System-ui font stack only — no web fonts loaded over slow connections
- No decorative elements: no gradients, no icons without labels, no glass

## Colors

The palette uses restraint as a clinical tool — navy for structure, off-white for calm, red only where the reading demands attention.

### Primary
- **Deep Navy** (#1a2744): The structural color. Used for NavBar backgrounds, primary button fills, page headings, patient identity headers, and table headers. Conveys authority and trust without coldness.

### Secondary (Alert / Critical)
- **Warm Red** (#c0392b): Reserved exclusively for elevated blood pressure values (systolic ≥140 or diastolic ≥90), danger buttons, and error states. Its rarity is the system's signal — if you see red, pay attention.

### Neutral
- **Warm Off-White** (#faf8f5): Page background. The slight warmth (yellowish undertone) reduces eye strain under bright outdoor light compared to pure white.
- **Pure White** (#ffffff): Card and input surfaces. Creates a subtle but real lift from the background without needing shadows.
- **Deep Ink** (#1a1a1a): Primary body text. Near-black for maximum contrast on off-white backgrounds.
- **Slate Muted** (#4b5563): Secondary text — dates, measurers, helper text, captions. Readable but clearly subordinate.
- **Warm Border** (#d1d5db): All dividers, card borders, input strokes. Subtle but present; no hairline borders.

### Named Rules
**The One Red Rule.** Warm Red (#c0392b) appears only on elevated BP values, danger buttons, and error states. Using it elsewhere collapses the urgency signal seniors depend on to recognize a critical reading at a glance.

## Typography

**Display/Body Font:** system-ui, ui-sans-serif, sans-serif (no web fonts loaded)

**Character:** Neutral, unhurried, and legible. System-ui renders crisply on Android and iOS without a network round-trip. No display font is used — this is a record book, not a brand experience. Weight and size do all the hierarchy work.

### Hierarchy
- **Display** (900 weight, 2.5rem, line-height 1): Blood pressure readings only — the one number a senior needs to read instantly. Colored navy or red based on BP status.
- **Headline** (900 weight, 2rem, line-height 1.2): Page titles (`h1`). One per screen.
- **Title** (800 weight, 1.25–1.5rem, line-height 1.3): Section headings, patient names in identity cards, card titles.
- **Body** (400 weight, 1rem/18px, line-height 1.6): All prose, list items, table rows. The 18px floor is enforced at `:root`.
- **Label** (700 weight, 0.85–0.9rem, 0.04–0.05em letter-spacing, uppercase): Input labels, section overlines, status chips, table column headers.

### Named Rules
**The No-Web-Font Rule.** No external font files are loaded. Connection speeds in rural Philippines are inconsistent; system fonts render immediately and still achieve full legibility at the large sizes this system uses.

## Layout

Single-column, mobile-first layout with a 672px (`max-w-2xl`) content column. No sidebars, no multi-column patterns on phone, no horizontal scroll. The NavBar is sticky top and always 56px tall.

On tablet (≥640px), the BHW dashboard statistics row uses a 3-column grid and the patient list rows gain more breathing room, but the content column does not grow beyond 672px — the narrow column is intentional, not a failure to use space.

Vertical rhythm is set by 1.5rem (`gap-6`) between sections and 1rem (`gap-4`) between cards within a section. Horizontal padding is 1rem (`px-4`) on the content column.

All inputs and buttons are full-width within the content column. No inline or side-by-side form controls except for the confirm/cancel button pair on step flows.

## Elevation & Depth

This system is flat-by-default. No `box-shadow` values appear anywhere in the codebase. Depth is created entirely through surface color:

- Page background: #faf8f5 (warm off-white)
- Card / input surfaces: #ffffff (pure white)
- NavBar / identity headers: #1a2744 (navy, maximum contrast layer)

Cards are distinguished from the page background by a 2px solid #d1d5db border, not by shadows. This ensures legibility under direct sunlight where shadows are invisible.

### Named Rules
**The No-Shadow Rule.** No `box-shadow` is used on any component. Depth is conveyed through surface color and border strokes only. Shadows disappear in bright outdoor light — this system does not rely on them.

## Shapes

The form language is purposefully rounded — pill-shaped for buttons (9999px), gently rounded for cards and inputs (12px), never sharp-cornered. Round corners signal approachability and reduce perceived aggression in a medical context.

- **Pill** (9999px radius): All buttons and action chips. Full-width pill buttons are the primary call-to-action pattern.
- **Card** (12px radius): All content cards, identity headers, tables, step flow containers.
- **Input** (12px radius): All text inputs, selects, textareas. Matches card radius for visual consistency.
- **Status Chips** (9999px radius): Small pill chips for "Bago" (new) and "Nasuri na" (reviewed) patient status.

Borders are consistently 2px — never 1px, never 3px except on focus rings. The 2px weight makes borders legible to seniors and on lower-DPI screens.

## Components

### Buttons

Large, full-width pill buttons are the primary action pattern. Every button is labeled with text; icon-only buttons do not exist in this system.

- **Shape:** Full-pill radius (9999px); full content-column width
- **Size:** Minimum 56px height, 1.125–1.25rem font, 700–900 weight
- **Primary:** Navy background (#1a2744), white text, no border. Used for the main action on any screen.
- **Secondary:** White background, navy border (2px), navy text. Used for secondary or cancel-style actions alongside a primary.
- **Danger:** Warm red background (#c0392b), white text. Used only for destructive confirmation or rejection actions.
- **Focus:** 3px solid navy outline, 2px offset. All buttons have `cursor: pointer` and `opacity: 0.5` when disabled.

### Cards / Containers

- **Corner Style:** Gently rounded (12px)
- **Background:** White (#ffffff) on warm off-white page
- **Shadow Strategy:** None (see Elevation & Depth)
- **Border:** 2px solid #d1d5db (warm border)
- **Internal Padding:** 1.25rem all sides

Patient identity header cards use navy background with white text instead of the standard white-on-off-white pattern, creating a high-contrast anchor at the top of patient screens.

### Inputs / Fields

- **Style:** White background, 2px solid #d1d5db border, 12px radius, 56px minimum height
- **Typography:** 1.125–1.25rem font size, 700 weight for number inputs (BP values are large and bold)
- **Focus:** 3px solid navy outline (via `:focus-visible`), border color shifts to navy
- **Labels:** 1rem, 700 weight, navy color, positioned above the input with 0.4rem gap
- **Error State:** Red (#c0392b) border and background tint (#fef2f2), red-colored error text

### Navigation

- **Style:** Sticky top, 56px tall, deep navy background (#1a2744), white text and icons
- **Content:** "BPCare" app name on the left, optional back arrow (←) on the left when not on home
- **No hamburger, no dropdown nav.** Navigation is always visible, always text-labeled.
- **Mobile treatment:** Same as desktop — single-column, sticky top. No collapse behavior needed.

### ReadingCard (Signature Component)

The ReadingCard is the most distinctive component in the system. It displays a single blood pressure reading with the BP value at 2.5rem/800 weight as the dominant element, colored navy when normal or warm red when elevated. A "MATAAS" pill badge in red appears on elevated readings — the Filipino word for "high/elevated" — ensuring immediate recognition for senior users who may not process numerical thresholds.

Secondary information (heart rate, date, measurer) appears below in 1rem muted text. An optional note appears in a warm off-white inset block within the card.

### Step Flow (Signature Component)

A numbered step indicator shows progress through multi-step flows (Send Record, Receive Record). Steps are represented as navy circles with white numbers; completed steps show a checkmark. Connectors between steps are navy when completed, border-gray when pending. Navigation uses full-width pill buttons at the bottom of each step.

## Do's and Don'ts

### Do:
- **Do** use navy (#1a2744) as the primary structural color for all headers, primary buttons, and emphasis.
- **Do** size all tap targets to a minimum of 56px height and full content-column width.
- **Do** color BP values red (#c0392b) when systolic ≥140 or diastolic ≥90, and navy otherwise — on every screen where BP values appear.
- **Do** use 2px borders on all cards and inputs. 1px borders are not legible enough for the target audience.
- **Do** label every button with text. Icon-only buttons are not permitted.
- **Do** use system-ui font stack only. No web fonts.
- **Do** set the base font size to at least 18px (1.125rem) for all body text.

### Don't:
- **Don't** use warm red (#c0392b) for anything except elevated BP values, danger buttons, and error states. Its urgency signal depends on its rarity.
- **Don't** add gradients, glass/backdrop-filter effects, or decorative imagery. This is a medical record tool, not a consumer app.
- **Don't** add box-shadows. The target use environment (outdoor, bright sunlight) makes shadows invisible and unreliable for conveying depth.
- **Don't** use icon-only buttons. All interactive elements must have a visible text label.
- **Don't** create multi-column form layouts on mobile. All inputs are full-width, stacked vertically.
- **Don't** use font sizes below 18px for any body or interactive text. Labels may go to 0.85rem but must compensate with higher weight (700+).
- **Don't** use dark mode. The app is designed for daytime outdoor use where a white-background screen is most legible.
