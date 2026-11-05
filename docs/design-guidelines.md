# Design guidelines

This document explains the design decisions behind the prototype: the
tools used, the visual system, how the two countries' interfaces
differ, how translation works, the accessibility rules applied, and
which principles were taken from the `apple-design` skill.

## 1. Tools and technology

- Plain HTML5, CSS and JavaScript. No framework (React, Vue, ...), no
  build step, no package manager, no CDN, no external requests, no
  tracking. Everything runs by opening `index.html` directly in a
  browser (the `file://` protocol) or from a static host like GitHub
  Pages.
- Icons: [Lucide](https://lucide.dev) (ISC license), copied once as
  static inline SVG into `js/icons.js` with the license note. The app
  never fetches them at runtime.
- System font stack only (`-apple-system, BlinkMacSystemFont, "Segoe
  UI", Roboto, "Helvetica Neue", Arial, sans-serif`) - no web fonts, no
  SF Pro files bundled (see section 6).
- All of this is open source or built-in to the browser; nothing here
  needs a license purchase or an account.

## 2. Colors

One brand color (a deep teal, not the flag colors of either country)
plus neutral greys, and six status colors that are always paired with
an icon and a text label - never color alone (spec section 9). Every
pairing below was measured and meets WCAG AA (4.5:1) for normal text;
ratios use the W3C relative-luminance formula.

| Token | Hex | Used for |
|---|---|---|
| `--color-brand` | `#11726d` | Primary buttons, active nav, links |
| `--color-brand-dark` | `#0b4f4c` | App name, hover state, header accents |
| `--color-brand-tint` | `#e3f1f0` | Demo banner, active-nav background |
| `--color-text` | `#1c2024` | Body text |
| `--color-text-secondary` | `#3f4650` | Secondary text, table headers |
| `--color-text-muted` | `#5b6573` | Hints, captions, dates |
| `--color-border` | `#d8dee2` | Borders (decorative, not text) |
| `--color-surface` | `#ffffff` | Cards, panels, dialogs |
| `--color-bg` | `#f4f6f7` | Page background |

Status colors (icon always included - see section 4):

| State | Color | Tint background | Icon |
|---|---|---|---|
| Meets the rule / Complete | `#17732f` | `#e7f6ea` | check |
| Unclear | `#4a5b66` | `#eaeef0` | question mark |
| Does not meet the rule | `#c4291c` | `#fbe9e7` | cross |
| Document still needed | `#a34f09` | `#fcefe2` | triangle warning |
| Waiting for approval | `#1d5fb8` | `#e8f0fc` | clock |
| Returned with comment | `#8a5a00` | `#fbf1dc` | message |

Measured contrast ratios (foreground text or icon color against the
background it actually renders on):

| Pairing | Ratio | WCAG AA (4.5:1) |
|---|---|---|
| Brand teal on white | 5.75:1 | Pass |
| Brand teal-dark on white | 9.39:1 | Pass |
| Body text on white | 16.39:1 | Pass |
| Secondary text on white | 9.53:1 | Pass |
| Muted text on white | 5.91:1 | Pass |
| Success on white / on its tint | 5.95:1 / 5.32:1 | Pass |
| Unclear on white / on its tint | 7.05:1 / 6.04:1 | Pass |
| Fail on white / on its tint | 5.70:1 / 4.87:1 | Pass |
| Needed on white / on its tint | 5.71:1 / 5.05:1 | Pass |
| Waiting on white / on its tint | 6.21:1 / 5.41:1 | Pass |
| Returned on white / on its tint | 5.93:1 / 5.28:1 | Pass |
| White text on brand / on danger red | 5.75:1 / 5.70:1 | Pass |

Two colors were deliberately darkened from an earlier draft once this
check was run: the success green (`#1a7f37` to `#17732f`) and the
"document still needed" orange (`#b4560a` to `#a34f09`) both measured
just under 4.5:1 against their own tint background (4.54:1 and 4.35:1)
- close enough to look fine by eye, but a real AA failure. The darker
shades keep the same hue and pass with margin.

## 3. Typography

- Body text: 16px minimum, line-height 1.5 (spec section 9).
- Headings use weight and size together to build hierarchy, not size
  alone (`apple-design` skill, section 15): `h1` is 1.75rem/700,
  `h2` is 1.375rem/600.
- `h1` gets slightly negative tracking (`-0.01em`) as a large heading;
  body text stays at normal tracking, which is more legible at small
  sizes - the skill's "tracking is size-specific" rule.
- No fixed widths on text or buttons, so text that runs 40% longer
  (German, Indonesian) wraps instead of clipping (spec section 8).

## 4. Status design

Every status is color + icon + text together (spec section 9). This
also serves Nielsen's "visibility of system status" heuristic and
helps colorblind users, who cannot rely on hue alone. See
`docs/heuristics-checklist.md` for where this shows up on each screen.

## 5. Spacing, shape and components

- 8px spacing grid (`--space-1` 4px through `--space-6` 48px - the
  first step is a half-step for tight contexts like icon gaps).
- Rounded corners (`--radius` 12px for cards/panels/dialogs,
  `--radius-small` 8px for buttons/inputs/chips), soft shadows, and
  generous white space, per spec section 9.
- Shared components live in `js/ui.js` (header, toast, confirmation
  dialog, badges, empty states) so every screen looks and behaves the
  same way - Nielsen's "consistency and standards".
- Touch targets are at least 44x44px on every interactive element
  (buttons, nav links, checkboxes, chips).

## 6. Icons

Lucide icons, inlined as SVG in `js/icons.js` with the ISC license
note (see that file's header comment). Icons are never shown without a
visible text label next to them, so meaning never depends on
recognizing a symbol alone. SF Symbols are not used - only Lucide's
open icon set, per spec section 9's explicit instruction.

## 7. Cultural and platform adaptation

The brand (teal, system font, spacing, component shapes) is identical
in both interfaces, so the product reads as one app in both countries
- but the two layouts are tuned for how each role actually works
(the prototype's core adaptation hypothesis, spec section 9):

- **German label (laptop-optimized):** a sidebar, a dense data table
  on the dashboard, and the full evidence checklist visible at once.
  Desktop users doing sourcing work expect to scan a lot of
  information quickly.
- **Indonesian producer, owner and mill (phone-optimized):** a bottom
  navigation bar, one step per screen for the upload flow (request to
  upload to check fields to visibility to submitted), and a single large
  "next step" card instead of a full list by default. This matches
  touch-first, often on-the-move use, and reduces the chance of
  mis-tapping a small target.
- Both layouts share the exact same data and the same shared screens
  (Learn, Glossary, Case library, Learning circles) - only the chrome
  (sidebar vs. bottom nav) and information density change.

## 8. Internationalization approach

- Three languages: English (default/fallback), German, Bahasa
  Indonesia. See `js/i18n.js` for the lookup/fallback engine and
  `README.md` for how to edit the `lang/*.js` files.
- No hard-coded UI text - every string goes through `t("some.key")`.
  The start screen's "Translation check" (`js/i18n.js`
  `findMissingKeys`) statically audits every key in English against
  German and Indonesian, so gaps are caught even on screens nobody
  has clicked through yet.
- Content (learn cards, cases, forum posts) stays English by default;
  spec section 8 asks for German and Indonesian specifically for the
  main learn card, the label's request message, and the Indonesian
  forum post - those three are fully trilingual, authored directly in
  `data/mock-data.js` (learn cards, forum posts) or `lang/*.js` (the
  request message template).
- Machine translation is always simulated, never a real service
  (spec's explicit rule): prepared translations are shown with the
  "Machine translation" label and the original text collapsed below
  it, one tap to expand.
- Date, number and currency formatting uses the native `Intl` API with
  the three locale tags from spec section 8 (`de-DE`, `id-ID`,
  `en-GB`) - see `FOC.i18n.format` in `js/i18n.js`.
- Deadlines show both time zones, viewer's own first, with the zone
  abbreviation written literally (`WIB`, `CET`/`CEST`) rather than
  trusting `Intl`'s time zone name, which spec section 8 warns is
  inconsistent across browsers (e.g. "GMT+1" instead of "CET"). CEST
  vs. CET is resolved with the real EU daylight-saving rule (last
  Sunday of March to last Sunday of October), not a hardcoded guess.

## 9. Accessibility (WCAG basics)

- Text contrast at least 4.5:1 everywhere (section 2 above).
- Every interactive element has a visible focus ring
  (`:focus-visible`, 3px brand-colored outline).
- Every action is reachable by keyboard: real `<button>` and `<a>`
  elements (never a `<div onclick>`), a skip-to-content link as the
  first focusable element, and focus is only moved programmatically on
  an actual route change - never on the page's initial load or a
  same-route re-render like a language switch, which would otherwise
  strand a keyboard user's very first Tab press past the header.
- Every form field has a real `<label for>` (or, where a heading right
  above it already names the field visually, a screen-reader-only
  `.visually-hidden` label so the accessible name still exists).
- Toasts live in an `aria-live="polite"` region so screen readers
  announce them without interrupting whatever the user is doing.
- Images have meaningful `alt` text where they convey information (a
  sample document's preview) and empty `alt=""` where they are a
  redundant enlarged duplicate whose content the dialog title already
  states.
- `prefers-reduced-motion: reduce` turns off all transitions and
  animations.

## 10. What came from the `apple-design` skill, and what didn't

Used: instant feedback on press (`:active` scale, not waiting for
`click`), spatial consistency (a dialog that opens from the center
closes back to the center; a panel never exits a different way than it
entered), translucent chrome for the header and bottom nav
(`backdrop-filter` with content scrolling underneath, not an opaque
bar), hierarchy built from weight + size together rather than size
alone, and the reduced-motion handling in section 9.

Not used, and why: the skill's gesture/drag physics (pointer capture,
velocity handoff, momentum projection, rubber-banding) assume a
JavaScript spring library like Motion/Framer Motion - this spec
explicitly forbids any framework or library, and nothing in this
prototype is a draggable, flickable, or swipeable surface, so there
was no real interaction to apply that physics to. Where the skill
recommends a spring curve, this prototype uses a plain CSS
`cubic-bezier`/`ease-out` transition instead - visually similar for a
single click-triggered transition, just without the ability to
interrupt and re-target mid-flight that a real spring gives you. SF
Symbols and SF Pro are explicitly excluded by spec section 9 even
though the skill's typography section would otherwise default to
them - Lucide icons and the system font stack are used instead, which
the skill itself also treats as an acceptable default.
