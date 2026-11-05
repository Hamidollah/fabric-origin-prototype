# Design and development guidelines

This file is the "development and design guidelines" part of Task 8. It
describes what the prototype actually does, not what we hoped it would
do. Everything here follows the team brief in `07_Prototype` (spec
version 1.4, 4 November 2026); where this prototype deviates, it says
so.

## 1. Principles

1. **One core, two interfaces.** The same data, rules and state serve
   everybody. The German label works in a desktop dashboard, the
   Indonesian producer, owner and fabric mill in a mobile-first view.
2. **Internationalisation first, then localisation.** No text, date or
   number is hard-coded. Everything goes through `t()` and
   `js/format.js`. Only then is each version adapted to its users.
3. **Surface and deep culture.** We adapt the surface (language,
   formats, layout) *and* the business logic (approval, default view,
   reminders, visibility) — culture-aware internationalisation after
   Kersten et al. (2002).
4. **Clear, calm, honest.** Two separate results, no legal promises, AI
   always labelled, neutral words.

## 2. Tools and technology

- Plain HTML5, CSS3 and JavaScript (ES2020). No framework, no
  TypeScript, no build step, no npm package, no CDN, no web font, no
  external request of any kind.
- Runs two ways without changes: double-click `index.html` (`file://`)
  and published on GitHub Pages. Therefore classic `<script src>` tags
  in a fixed order, no ES modules, no `fetch()` of local files, one
  global namespace `window.FOC`.
- Hash routing, so both ways work with no server-side routing.
- State in `localStorage` (key `foc-state`) inside `try/catch`, with an
  in-memory fallback if storage is unavailable.
- Icons: inline SVG from the open-source Lucide set, with its ISC
  licence note in `js/icons.js`. No icon library is loaded at runtime.
- Fonts: the system font stack. No web fonts.

## 3. Design tokens

Binding for the German desktop view, the start page and the prototype
controls (brief spec/06 §3). The Indonesian mobile view is the
Indonesian team's to design (`spec/09`); whatever they choose must keep
an icon and a text for every status and at least 4.5:1 contrast for
text.

Defined in `css/style.css` under `:root`.

| Token | Value | Use | Contrast |
|---|---|---|---|
| `--bg` | `#F6F7F9` | page background | – |
| `--surface` | `#FFFFFF` | cards, tables | – |
| `--text` | `#1C2430` | main text | 15.6:1 on white |
| `--text-muted` | `#5A6472` | secondary text | 6.0:1 on white, 5.6:1 on `--bg` |
| `--border` | `#D8DDE3` | dividers (decoration only) | – |
| `--border-input` | `#7D8796` | input borders | 3.6:1 on white |
| `--primary` | `#1D4E89` | primary buttons, links, focus ring | 8.4:1 with white |
| `--meets-text` / `--meets-bg` | `#1B6B43` / `#E6F4EC` | meets the rule, complete | 5.7:1 |
| `--notmeet-text` / `--notmeet-bg` | `#9A3324` / `#FBEAE7` | does not meet the rule (badge only, never a banner) | 6.3:1 |
| `--unclear-text` / `--unclear-bg` | `#7A4F00` / `#FFF3D6` | unclear, fields not confirmed, returned | 6.5:1 |
| `--needed-text` / `--needed-bg` | `#3E4C5E` / `#EEF1F5` | still needed, not requested | 7.7:1 |
| `--approval-text` / `--approval-bg` | `#3B4BA0` / `#ECEFFC` | waiting for owner approval | 6.8:1 |
| `--ai-text` / `--ai-bg` | `#5B3E96` / `#F1ECFA` | "AI-read" chips | 7.0:1 |
| `--proto-bar` | `#2B2F36` | the prototype bar, deliberately outside the palette | – |

The brand colour is a deep blue that belongs to neither country's flag.
Indonesia's flag is red and white, Germany's black, red and gold; a
brand built from either would read as taking a side.

### Status design

Colour is never the only signal. Every status is colour **and** icon
**and** text, so it survives greyscale printing, colour blindness and a
stylesheet that fails to load.

| Status | Icon | Token pair |
|---|---|---|
| Meets the rule / Complete | check in circle | meets |
| Does not meet the rule | cross in circle | notmeet |
| Unclear | question mark in circle | unclear |
| Still needed / Not requested | empty circle | needed |
| Fields not confirmed | pencil | unclear |
| Waiting for owner approval | hourglass | approval |
| Returned with comment | curved arrow back | unclear |
| AI-read | a small literal "AI" tag | ai |
| Held by the exporter / producer | lock | meets |
| Requested from the mill | paper plane | needed |
| In progress at the producer (label view) | clock | needed |

### Typography, spacing, shape

- Font stack: `system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", Arial, sans-serif`.
- Desktop: body 15px, tables 14px, H1 24px, H2 18px, H3 16px.
- Mobile: body 16px (inputs too, so iOS does not zoom on focus), small
  14px, H1 22px, H2 18px.
- Line height 1.5. Numbers in tables use `font-variant-numeric: tabular-nums`.
- 4px base grid (4, 8, 12, 16, 24, 32). Card radius 8px desktop, 12px
  mobile. Shadow `0 1px 2px rgba(0,0,0,.08)`.
- Focus: a 3px outline in `--primary` with a 2px offset, on everything
  focusable.

## 4. Adaptation per country

The German column is binding. The Indonesian column holds our
hypotheses from the culture model; the Indonesian team keeps, changes or
drops them in `spec/09` and in the small test of Task 9. National scores
are averages, not descriptions of people.

| Aspect | German label (desktop) | Indonesian side (mobile) – hypothesis | Level | Reason |
|---|---|---|---|---|
| Device and layout | Desktop dashboard, side navigation, tables, many items at once | Mobile-first, one task per screen, cards, bottom navigation, touch targets ≥ 44px | Surface | Task 1 user attributes (laptops vs. smartphones) |
| Default view | Full checklist and all styles | "Next step" first, "All tasks" one tap away | Deep | Uncertainty avoidance DE 65 vs. ID 48, NFR07 |
| Hierarchy | Staff act alone | Optional owner approval, private approvals list | Deep | Power distance DE 35 vs. ID 78, UC6 |
| Communication | Direct, factual, formal "Sie" | Polite, warm, "Anda", greetings with "Ibu"/"Bapak", every request shows the person and company behind it | Surface + deep | Hall: low vs. high context; trust through relationships |
| Problems and feedback | Blockers listed explicitly | Neutral words, reminders only to the person responsible, no ranking, no alarm banners | Deep | Face-saving, indirect criticism, NFR06 |
| Language | EN / DE | EN / ID | Surface | NFR01–NFR03 |
| Formats and time | de-DE / en-GB, Berlin time first | id-ID, Jakarta time (WIB) first | Surface | NFR04 |
| Working hours | – | A reminder goes out only 08:00–20:00 local time, not on public holidays | Deep | NFR08 |
| Learning | Learn cards and case library (codification) | Learning circles with examples in Bahasa Indonesia (personalisation) | Deep | Individualism DE 79 vs. ID 5; SECI |
| Confidentiality | Sees only the status of restricted documents | Decides who sees each document; the mill's name is hidden from the label | Deep | Supplier confidentiality |

Where this shows up in the code:

- `js/rules.js` `knittingText()` — the label reads "Indonesia (mill name
  held by the producer)" unless the producer shared the invoice.
- `js/rules.js` `itemStateFor()` — the label reads "In progress at the
  producer" where the producer reads "Returned with comment".
- `js/ui.js` `historyList()` — the label's history names no mill and no
  return; an approval reaches it as the producer's decision.
- `js/views/mobile.js` `producerTasks()` — "Next step" is the default.
- `js/views/shared.js` `approvalSwitchCard()` — owner approval, on for
  the producer, fixed off for the mill.

## 5. Internationalisation

- Codes: `en` (master), `de`, `id`. Formatting locales: en-GB, de-DE,
  id-ID. `xx` is a pseudo-locale for testing text expansion, reachable
  only from the control panel.
- One sentence per key with `{placeholders}`; sentences are never built
  by joining fragments, because word order differs between languages.
- A key missing in the active language falls back to English and is
  recorded, so the control panel's translation check can list it.
- `<html lang>` follows the chosen language.
- Layouts hold at 40 % longer text: the pseudo-locale produces no
  overflow at 1366px desktop or 360px mobile.

### Who writes which language

This follows the brief's single rule (spec/06 §4):

| | Who writes it | State in this build |
|---|---|---|
| English | the builder | complete |
| German | texts fixed by the brief used verbatim; the rest drafted and marked `// REVIEW` | complete for the label side, 9 entries await review |
| Bahasa Indonesia | **the Indonesian team only** | only the terms the brief itself supplies; everything else falls back to English on purpose |

`lang/id.js` is deliberately short. The brief forbids the builder from
writing new Indonesian text, so the mobile interface stays English until
the Indonesian members supply their strings. An older set of unreviewed
Indonesian drafts is kept in `lang/id.draft-unreviewed.js`, which
`index.html` does **not** load; it is a starting point only if `spec/09`
decides that drafts are welcome.

### Formats

| Example | en (en-GB) | de (de-DE) | id (id-ID) |
|---|---|---|---|
| Date | 15/09/2028 | 15.09.2028 | 15/09/2028 |
| Weekday + date | Fri 15/09/2028 | Fr 15.09.2028 | Jum 15/09/2028 |
| Time | 17:00 | 17:00 | 17.00 |
| Euro | €38,400.00 | 38.400,00 € | €38.400,00 |
| Rupiah | IDR 122,500,000 | 122.500.000 IDR | Rp122.500.000 |
| Number | 1,250 | 1.250 | 1.250 |

Two details `Intl` does not give for free, both handled in
`js/format.js`:

- The weekday and the date are formatted separately and joined with one
  space, because browsers disagree about putting a comma between them.
- id-ID must print `Rp122.500.000` with no space after `Rp`; some
  browsers insert a non-breaking space, which is stripped.

Deadlines always show both time zones, the reader's own first, and each
part carries its own date when the two zones fall on different days.
A deadline typed into a form is always read as Jakarta time, whatever
the device clock says — the deadline belongs to the person who has to
meet it.

## 6. Accessibility

- Semantic HTML: `header`, `nav`, `main`, real `button`s, tables with
  `th`, every input with a label.
- Visible focus everywhere (3px ring, 2px offset).
- Toasts announce through `aria-live="polite"`; dialogs move focus to
  their title and return it to the opener, and close on Escape.
- Touch targets at least 44 × 44px on mobile.
- Text contrast at least 4.5:1 (see the token table).
- `prefers-reduced-motion` is respected.
- No horizontal scrolling at 360px or 1366px, in English, German or the
  pseudo-locale.

## 7. What came from the `apple-design` skill

Adopted as principles, not as platform patterns, because many Indonesian
users are on Android and the label side runs on a laptop:

- Clear hierarchy through type and spacing rather than borders and
  boxes.
- Restraint with colour: one brand colour, status colour used only in
  badges, never as a banner.
- One primary action per screen on mobile, sticky at the bottom of a
  flow.
- Materials and depth kept to a single soft shadow; no decorative
  motion.

Not adopted, and why: SF Symbols and SF Pro are Apple assets and would
break the "no external files, no web fonts" rule; iOS-only navigation
patterns would feel foreign on Android.
