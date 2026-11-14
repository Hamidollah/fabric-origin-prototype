# Design and development guidelines

What the prototype does and why, for Task 8. Data, rules and legal
texts follow the team brief in `brief/` (spec 1.4). Where the build
departs from it, the README says so.

## 1. Principles

1. **One core, two interfaces.** Both companies work on the same data,
   rules and state. The German importer and the Indonesian exporter
   each get their own interface on top of it (Task 3a).
2. **Internationalization first, then localization** (lecture 08, W3C
   definitions). No text, date or number is written into a screen:
   texts come from `lang/*.js` through `t()`, formats from
   `js/format.js`. Localization then adapts each interface.
3. **Surface culture and deep culture** (Kersten, Kersten and Rakowski
   2002). We adapt the surface (language, formats, layout, density,
   colour) and the business logic underneath (who approves, what a
   user sees first, who sees which document, how a problem is worded).
4. **Clear, calm, honest.** Two separate results, no legal promise, AI
   output labelled and confirmed by a person, neutral words, every
   simulation named.

## 2. Technology and development rules

Plain HTML5, CSS3 and JavaScript (ES2020). No framework, no build
step, no package, no CDN, no request to the internet at run time. It
runs from a double-clicked `index.html` and from any static host.

| Rule | Where |
|---|---|
| Classic `<script>` tags in a fixed order, one namespace `window.FOC` | `index.html` |
| Screens never change the state; they call an action, which checks its preconditions, writes the history and saves | `js/actions.js` |
| Screens never work out a status; they ask a selector, which applies the visibility rules in one place | `js/rules.js` |
| Every text has a key; one sentence per key with `{placeholders}`; a missing key falls back to English | `js/i18n.js`, `lang/` |
| Dates, time zones, numbers and money only through one module | `js/format.js` |
| Demo data are shared by all windows (`localStorage`); sign-in and language belong to one window (`sessionStorage`) | `js/state.js` |
| All demo content in one file | `data/mock-data.js` |

Fonts and icons are in the repository: Inter (SIL Open Font License,
`assets/fonts/`), Lucide icons (ISC licence, `js/icons.js`).

## 3. How the design was made

1. **Research before design.** Real products and design systems were
   opened and compared before any screen was drawn (protocol:
   `design-bibliothek/recherchen/2026-11-14_58203d7e_origin-check-prototyp.md`).
2. **What was taken, as a principle, never as a copy:**

| Source | Principle taken |
|---|---|
| Flexport's customer app (logistics) | the objects of the work as navigation in the top bar; the state in one sentence; flat surfaces with lines instead of floating cards |
| IBM Carbon Design System | few status marks, plain text where nothing is to do; a status is always icon + shape + colour + word; step labels as verb + noun; a small fixed type scale with two weights |
| Discourse (forum software) | the forum as a list of rows: title, kind, replies, last activity |
| Dashboard Design Patterns (research collection) | a number comes with its meaning: threshold (done / open), source and disclaimer next to it |

3. **Skills used as checklists** (Claude Code skills, read and applied
   by hand): `frontend-design` (one clear direction: utilitarian,
   information first), `impeccable` product register (no glass effect,
   no card in a card, no coloured side stripes, no tracked-capitals
   label above every block, no "big number" tiles), `make-interfaces-
   feel-better` (tabular numbers, balanced headings, 40 px touch
   areas, no `transition: all`), `web-design-guidelines` (labels,
   focus, contrast). The scripts of `impeccable` were not run.
4. **A check loop** after building: `docs/qa-log.md`.

## 4. Brand and tokens

The WeaveBridge mark (`assets/brand/`, made by the team) gives three
colours. Each has one job (`css/theme.css`):

| Colour | Token | Job | Contrast on white |
|---|---|---|---|
| Navy `#183047` | `--primary` | text, the primary button | 13.5:1 |
| Teal `#0B6E70` (darkened from the mark) | `--accent` | links, the current navigation item, focus ring | 6.0:1 |
| Copper `#C98A64` / `#7E4A2A` for text | `--brand-copper`, `--copper-text` | people (avatar ring) and the accent of the Indonesian interface | 6.9:1 (text shade) |

Where colour is used beyond text and buttons, it has a job: the
brand line at the top of the header, the navigation strip on a light
accent tint, done and current stages in the accent colour, the state
of the process on a tinted band, and the possible saving as the one
large number in green. The accent is teal for the importer and copper
for the exporter, so the same rules give each country its own colour.

Status colours appear only inside status badges, and never alone:
check (meets the rule, complete), cross (does not meet the rule),
question mark (unclear), empty circle (still needed), hourglass
(waiting for approval), arrow back (returned), lock (held by the
producer), paper plane (requested), "AI" tag (AI-read).

| Status | Text / background | Contrast |
|---|---|---|
| meets the rule, complete | `#1B6B43` / `#E6F4EC` | 5.7:1 |
| does not meet the rule | `#9A3324` / `#FBEAE7` | 6.3:1 |
| unclear, returned | `#7A4F00` / `#FFF3D6` | 6.5:1 |
| still needed | `#3E4C5E` / `#EEF1F5` | 7.7:1 |
| waiting for approval | `#3B4BA0` / `#ECEFFC` | 6.8:1 |
| AI-read | `#5B3E96` / `#F1ECFA` | 7.0:1 |

Type: Inter, one family, two weights in running interface text;
sizes in `rem`. Secondary text is dark (`#3F4B5B`, 8.9:1), not grey.

## 5. Page frame

Every page has the same three parts.

| Part | Content |
|---|---|
| Header | logo (home), language menu, account menu (person, company, switch account, reset) |
| Navigation | wide screens: a strip under the header; phones: a tab bar at the bottom. Same items in both. |
| Footer | product name, "Self-check, not a legal decision", the note on fictional data, the case-study line |

Navigation items name what they hold: Overview, Shipments, Learn,
Learning circles, Profile (importer); Tasks, Learn, Learning circles,
Profile (exporter staff); Approvals, Documents, Learn, Learning
circles, Profile (owner).

## 6. Adaptation per country

The stylesheet has one layer per country: `css/country-de.css` and
`css/country-id.css`. The page gets `data-country="de"` in the
importer's account and `data-country="id"` in the exporter's. The
Indonesian layer is owned by the Indonesian team members (brief
spec/09); what is there now is a first proposal for them to change.

| Aspect | German importer | Indonesian exporter | Level | Reason |
|---|---|---|---|---|
| Device and layout | wide page (74 rem), dense tables, small type | phone first, 17 px text, one task per screen, full-width buttons, roomy rows | surface | Task 1: laptops vs. smartphones; NFR09 |
| First screen | the whole picture: state, order, "Ready for customs?", "What is at stake", all styles | one next step, then the steps in order | deep | uncertainty avoidance DE 65 vs. ID 48 (Task 0), NFR07 |
| Hierarchy | staff act alone | the owner has his own sign-in and approves or returns a document; a private list; can be switched off | deep | power distance DE 35 vs. ID 78, UC6 |
| Communication | direct, formal "Sie", open points listed plainly | "Anda", greeting with Ibu/Bapak, the person and company behind every request, thanks after an action | surface + deep | Hall: low vs. high context, NFR06 |
| Problems | "open", with whose turn it is | neutral words, no ranking, a return carries a polite comment; the importer never sees a return | deep | face saving (Task 0), NFR06 |
| Confidentiality | sees the status of a restricted document, not the file | decides who sees each document, and is told so before the upload; the mill's name stays hidden | deep | supplier confidentiality (Task 0) |
| Formats and time | de-DE / en-GB, Berlin first | id-ID, Jakarta (WIB) first | surface | NFR04 |
| Colour and shape | cool neutral, teal accent, 6 px corners | warm paper tone, copper accent, 10–12 px corners | surface | hypothesis, to be decided by the Indonesian members |
| Learning | courses and case library (codification) | the same, plus learning circles in Bahasa Indonesia (personalization) | deep | individualism DE 79 vs. ID 5; SECI (Task 1) |

National scores (Hofstede) are averages, not descriptions of people.
Each row is a hypothesis for the test in Task 9.

## 7. Internationalization and formats

`en` (master), `de`, `id`. German and Indonesian are drafts until a
native speaker has reviewed them (`// REVIEW` marks in the files).
Content that does not exist in a language is shown in English with a
note; it never switches silently.

| Example | en | de | id |
|---|---|---|---|
| Date | 15/09/2028 | 15.09.2028 | 15/09/2028 |
| Time | 17:00 | 17:00 | 17.00 |
| Euro | €38,400.00 | 38.400,00 € | €38.400,00 |
| Rupiah | IDR 122,500,000 | 122.500.000 IDR | Rp122.500.000 |

A deadline shows both time zones, the reader's own first. A deadline
typed in a form is always read as Jakarta time. Layouts are checked
with a pseudo-language that is 40 % longer (`?lang=xx`).

## 8. Accessibility

Semantic HTML, a label for every input, a visible focus ring, toasts
in an `aria-live` region, dialogs that take and return focus and close
on Escape, text contrast of at least 4.5:1, touch targets of 44 px in
navigation and buttons, no horizontal scrolling at 375 px, reduced
motion respected. Not checked: a screen reader pass and real devices.
