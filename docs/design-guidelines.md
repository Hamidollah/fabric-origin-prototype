# Design and development guidelines

## Current visual direction: Studio, 15 November 2026

`css/studio.css` is the final screen-only visual layer, loaded after the
shared component and country styles. It uses a linen-coloured canvas,
dark green desktop navigation and muted green task surfaces in both
accounts. The entry page pairs a serif introduction and CSS textile
illustration with two company choices identified by flags. Inter remains
the interface font; the introductory serif uses the local Georgia stack.

Example styles are collapsed before the first active style is created.
The estimate keeps its qualification visible while its calculation is
expandable. Versioned local asset URLs ensure a refreshed preview loads
the current stylesheet and scripts. Screenshots in `screenshots/redesign/`
show this direction; the older notes below record the earlier iterations.

References reviewed: [Linear](https://linear.app/),
[Flexport](https://www.flexport.com/), and the
[Alberta workspace pattern](https://design.alberta.ca/examples/workspace/).

What the prototype does and why, for Task 8. Data, rules and legal
texts follow the team brief in `brief/` (spec 1.4). Where the build
departs from it, the README says so.

## Layout revision, 15 November 2026

The revised workspace puts the next action before supporting information.
The importer sees the active order and the estimate side by side; the six
customs checks and recent history open on demand using native `details`
elements. The checklist's completion count remains visible when closed.
The exporter sees the next task before the process tracker.

Both accounts now share a muted green-grey page ground and teal accent;
Germany and Indonesia are distinguished by labelled flags at sign-in.
Waiting states use a neutral surface; actionable steps use a pale teal
tint. The header has no decorative colour strip. Component sizing and
breakpoints are defined in `css/theme.css`. Current reference images are in
`docs/screenshots/redesign/`. Earlier screenshots document the old layout.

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
`assets/fonts/`), Lucide icons (ISC licence, `js/icons.js`). While
Inter is still loading on a slow connection, the text is set in Arial
scaled to Inter's line length, so nothing moves when Inter arrives.

Two rules follow from "runs by double-click": nothing in `index.html`
may need a web server (the manifest is linked by `js/app.js` on a host
only), and no file is minified, so every file can be read as written.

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
5. **A measured quality pass** (pass 5): Lighthouse and axe-core in a
   browser, plus the skills `web-quality-audit`, `accessibility`,
   `performance`, `core-web-vitals`, `best-practices`, `seo`
   (addyosmani/web-quality-skills) and the current versions of
   `web-design-guidelines`, `frontend-design` and `impeccable` as
   checklists. The scripts of `impeccable` were again not run.

## 4. Brand and tokens

The WeaveBridge mark (`assets/brand/`, made by the team) gives three
colours. Each has one job (`css/theme.css`):

| Colour | Token | Job | Contrast on white |
|---|---|---|---|
| Deep blue-green `#183B46` | `--primary` | primary buttons | 12.0:1 |
| Teal `#086D68` | `--accent` | links, the current navigation item, focus ring | 6.2:1 |
| Copper `#B67750` / `#875336` for text | `--brand-copper`, `--copper-text` | supporting details inherited from the brand | 6.3:1 (text shade) |

Colour identifies the active navigation item, completed and current
stages, actionable next steps, and the labelled saving estimate. The
accent is teal across both accounts.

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

Type: locally hosted variable Inter, with regular running text and
medium/semibold headings. Sizes use `rem`; page headings scale with the
viewport. Secondary text is `#596976`.
Form inputs stay at 16 px to avoid automatic zoom on mobile browsers.

## 5. Page frame

Every page has the same three parts.

| Part | Content |
|---|---|
| Header | logo (home), language menu, account menu (person, company, switch account, reset) |
| Navigation | 1280 px and wider: sticky left sidebar; 1024–1279 px: strip below the header; below 1024 px: fixed bottom tab bar. The same items appear in each. |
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
| Device and layout | page up to 82 rem, scannable tables; mobile rows become compact labelled cards | phone first, 16 px body text, full-width primary actions, roomy rows | surface | Task 1: laptops vs. smartphones; NFR09 |
| First screen | next action, active order, estimate, styles; customs checklist and history expand on demand | one next step, then process tracker and task list | deep | NFR07; revised to reduce competing information |
| Hierarchy | staff act alone | the owner has his own sign-in and approves or returns a document; a private list; can be switched off | deep | power distance DE 35 vs. ID 78, UC6 |
| Communication | direct, formal "Sie", open points listed plainly | "Anda", greeting with Ibu/Bapak, the person and company behind every request, thanks after an action | surface + deep | Hall: low vs. high context, NFR06 |
| Problems | "open", with whose turn it is | neutral words, no ranking, a return carries a polite comment; the importer never sees a return | deep | face saving (Task 0), NFR06 |
| Confidentiality | sees the status of a restricted document, not the file | decides who sees each document, and is told so before the upload; the mill's name stays hidden | deep | supplier confidentiality (Task 0) |
| Formats and time | de-DE / en-GB, Berlin first | id-ID, Jakarta (WIB) first | surface | NFR04 |
| Colour and shape | shared green-grey ground, teal accent, 12 px panels and 8 px controls | same shared palette and component geometry | surface | a consistent workspace across both company accounts |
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

Semantic HTML, a label for every input, a visible focus ring, text
contrast of at least 4.5:1, touch targets of 44 px in navigation and
buttons, reduced motion respected, no horizontal scrolling at 320 px.

| Rule | How it is done |
|---|---|
| Every control has a name | the account button keeps company and person in its text on a phone (hidden from the eye only); the language button says "Language: English EN" |
| Menus work with the keyboard | Enter or Arrow down opens, arrows and Home/End move, Escape closes and returns to the button, Tab leaves and closes |
| A dialog keeps the focus | focus on the title, Tab goes round inside, Escape closes, focus returns to the button that opened it |
| A redraw never drops the focus | after an action, a tab, a filter or a language change the same control has the focus again (`focusKey` in `js/ui.js`) |
| A message is heard | toasts in an `aria-live` region; a toast waits while the pointer or the focus is on it; a form message has `role="alert"`, marks the empty field and moves the focus there |
| A text in another language says so | originals in the forum, English fall-back texts, rule quotes and the statement on origin carry `lang`, so a screen reader pronounces them correctly |
| Links go, buttons do | whatever opens another page is an `<a>` (account cards, tabs, rows) |
| Motion has a reason | a new screen fades in; the same screen drawn again does not |

Measured with Lighthouse 13.6 and axe-core 4.14 (see `docs/qa-log.md`,
pass 5). Not checked: a screen reader pass and real devices.
