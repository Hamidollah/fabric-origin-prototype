# Fabric Origin Check & Learning Circles — clickable prototype

A clickable web prototype for the COIL case study *Global Information
and Knowledge Management* (Hochschule Ruhr West and Telkom University).

It shows how a German fashion label, its Indonesian garment producer and
the producer's fabric mill check one garment against the CEPA rules of
origin, collect the evidence, prepare the statement on origin, and learn
the rules.

**All companies, people and documents are fictional.** "Muster",
"Contoh" and "Beispiel" all mean "example". Sign-in addresses use the
reserved `.example` domain, so they can never reach a real mailbox.

The app never makes a legal decision. It reports a self-check and says
so on every screen that shows a result.

## Start it

Double-click `index.html`. That is the whole installation: no server, no
build step, no npm, no internet connection.

For the Indonesian mobile view on a desktop browser, the app draws a
390 × 844 phone frame so both views can be shown side by side on one
laptop.

### Publish it on GitHub Pages

1. Create a repository, for example `fabric-origin-prototype`, and push
   this folder to it.
2. On GitHub: **Settings → Pages**.
3. Under **Source** choose **Deploy from a branch**.
4. Branch `main`, folder `/ (root)`. Save.
5. After a minute the page is at
   `https://<user>.github.io/<repository>/`.

Hash routing is used precisely so that both ways work with no
server-side routing.

## The demo story

The story runs September–December 2028, with fixed dates. The app never
uses today's real date for content, so the demo never looks out of date.

| | |
|---|---|
| Mon 04.09.2028 | Anna Becker (Musterlabel GmbH, Cologne) creates the style file for a basic T-shirt with jersey knitted in China. Self-check: **does not meet the rule**. She reads the learn card, switches to fabric knitted in Indonesia, and sends the request to the producer. |
| Tue 12.09.2028 | Dewi Lestari (PT Contoh Garmen Bandung) enters the production data (**meets the rule**), uploads the fabric invoice — correcting one wrongly read field — asks the mill for the knitting record, and uploads the production order confirmation. |
| Wed 13.09.2028 | Rina Wulandari (PT Contoh Rajut Majalaya) uploads the knitting record. Budi Santoso, the owner, approves the two documents. Documents **complete (3 of 3)**, all referring to fabric lot RJ-2028-0906. |
| Fri 03.11.2028 | Production is finished, shipment SH-2028-031 is registered. Dewi confirms the actual production, opens the prepared statement data, and uploads the commercial invoice carrying the signed statement. |
| Mon 06.11.2028 | Anna checks the shipment, confirms she will use the evidence for a duty claim (fee €384.00) and shares the evidence pack with the customs broker. |
| Mon 04.12.2028 | Anna records the claim date. The app shows the retention periods. |

## Driving the prototype

The dark bar at the top of every screen is **not part of the product**.
Its **Controls** button (or Alt+P) opens the control panel:

- **Persona** — switch between Anna, Dewi, Budi and Rina. The demo state
  is kept; an unfinished upload is discarded.
- **Language** — the languages the current persona offers, plus a
  pseudo-locale that makes English 40 % longer to test text expansion.
- **Start point A–F** — jump to one situation without replaying the
  earlier ones (see `docs/task-flows.md` for what each one opens).
- **Reset demo** — back to start point A.
- **Translation check** — which keys fall back to English, and how much
  content still waits for review.

### Direct links

`index.html?persona=producer&lang=en&preset=B`

- `persona` = `label` | `producer` | `owner` | `mill`
- `lang` = `en` | `de` | `id`
- `preset` = `A`–`F`
- Add a hash to land on one screen:
  `index.html?preset=F&persona=label#/label/pack/SH-2028-031`

The parameters are removed from the address bar after they are applied,
so reloading keeps your progress instead of resetting to the preset.

## What is real and what is simulated

**Really working:** navigation, routing, the language switch, the
persona switch, the rule engine, the consistency check, all status
changes, forms and validation, owner approval and return, visibility
rules, the evidence pack, printing, the demo clock, localStorage.

**Simulated with prepared data, and labelled as such:** reading a
document ("AI"), machine translation, the share link, the fee. These are
simulations, not stubs: the app says what is simulated rather than
pretending.

**Not part of the prototype**, and not faked either:

- Real sign-in. The sign-in and two-step screens demonstrate the concept
  and accept any six digits; they say so.
- Any backend, any data sync between devices. One browser holds the
  whole demo, which is what lets one person play all four roles.
- Real OCR, AI or translation services.
- Real file upload, camera, PDF generation on a server.
- Notifications, billing and payment, administration, the explanation
  assistant. The fee is shown as information only.

## Folder structure

```
index.html              load order of every script
manifest.json           PWA basics (no service worker)
css/style.css           tokens, components, print layout
js/config.js            settings the team may change
js/icons.js             inline SVG icons (Lucide, ISC licence)
js/i18n.js              t(), language handling, pseudo-locale
js/format.js            dates, two time zones, numbers, money
js/state.js             state, storage, the demo clock, history
js/rules.js             the rule engine R1-R6 and every selector
js/actions.js           every change to the state goes through here
js/presets.js           the six start points
js/router.js            hash routing
js/ui.js                shared components
js/controls.js          the prototype control panel
js/views/start.js       S-00 start, S-01 sign in
js/views/label.js       L-01 .. L-07 (the German desktop side)
js/views/mobile.js      P-, O- and M-screens (the Indonesian side)
js/views/shared.js      S-02 .. S-09 (company, learn, glossary, cases, circles)
lang/en.js              English, the master
lang/de.js              German
lang/id.js              Bahasa Indonesia (see the note below)
lang/id.draft-unreviewed.js   NOT loaded; see the note below
data/mock-data.js       all demo data and content
assets/docs/*.svg       the four demo documents D1-D4
docs/                   design guidelines, task flows, heuristics, screenshots
```

## How it works

**State.** One object in `localStorage` under `foc-state`, wrapped in
`try/catch` with an in-memory fallback. Screens never write to it: they
call an action in `js/actions.js`, which checks its preconditions, writes
the history entry and saves. Screens never read another role's data
directly either: they ask a selector in `js/rules.js`, which applies the
visibility rules centrally. That is why the label can never accidentally
be shown the mill's name.

**The demo clock.** Each start point has a fixed "demo today", and each
action has a scripted time. The time stored is the later of the scripted
time and "the previous event plus two minutes", so the history always
reads in the order things really happened in the session.

**Routing.** Hash routes, `#/{persona}/{screen}`. A `?tab=` or
`?filter=` tail is not part of the path.

**i18n.** `t('some.key')` with `{placeholders}`. One sentence per key —
never built by joining fragments, because word order differs between
languages. A missing key falls back to English and is recorded for the
translation check.

## Editing the prototype

| What | Where |
|---|---|
| Interface text | `lang/en.js`, `lang/de.js`, `lang/id.js` |
| Companies, people, styles, documents, fees | `data/mock-data.js` |
| Learn cards, cases, circles, glossary | `data/mock-data.js` |
| The rule texts and the statement on origin | `data/mock-data.js`, under `legal` |
| Colours, spacing, type | the `:root` block in `css/style.css` |
| Feedback link, timings, language coverage | `js/config.js` |

## The team brief

`brief/` holds the team's own brief (spec version 1.4), copied in so
that everybody has it after a clone — above all the Indonesian members,
who own `spec/09` and cannot fill it in if they never receive it.

It is reference material, not a build instruction: `brief/CLAUDE.md`
carries a note saying so, and it deliberately does **not** sit in the
repository root, where Claude Code would read it automatically and
start building against a file structure this repository does not use.

Where the brief and this build disagree about data, rules or texts, the
brief wins — that is what the last round of changes was about.

## Open points for the team

### The Indonesian side

`lang/id.js` is deliberately short. The team brief gives one rule about
who writes which language, and it says the builder must not write new
Indonesian text. So this file holds only the Indonesian terms the brief
itself supplies, and every other key falls back to English on purpose.
The mobile screens carry a visible note — "Placeholder – design by the
Indonesian team" — because `spec/09` has not been filled in yet.

What the Indonesian members decide:

1. Which languages the mobile view offers, and which is the default.
2. The Indonesian column of the glossary. Terms marked `*` in the
   glossary screen are proposals awaiting confirmation. Two open
   questions from the brief: is a statement on origin *pernyataan asal
   barang* or *Deklarasi Asal Barang (DAB)*? Is a customs broker *agen
   kepabeanan* or *PPJK*?
3. Colours, layout, navigation and how much goes on one screen.
4. Form of address and tone, and how a returned document is shown so
   that nobody loses face.
5. Which of our cultural hypotheses to keep (see
   `docs/design-guidelines.md` §4).

An older set of unreviewed Indonesian drafts is kept in
`lang/id.draft-unreviewed.js`. `index.html` does **not** load it. It is a
starting point only if the Indonesian team decides drafts are welcome.

### Placeholders to fill in

| Placeholder | Where | Needed for |
|---|---|---|
| Feedback form URL | `js/config.js`, `feedbackUrl` | before anyone outside the team uses the prototype |
| German texts marked `// REVIEW` | `lang/de.js`, `data/mock-data.js` | review by the German members (9 content entries) |
| Indonesian texts marked `// REVIEW` | `data/mock-data.js` | review by the Indonesian members (22 entries) |
| The Indonesian interface strings | `lang/id.js` | the mobile view in Bahasa Indonesia |
| `spec/09` design decisions | the team brief | removing the placeholder note from the mobile screens |

The control panel's **Translation check** lists both the keys that fall
back to English and the number of entries still marked for review, so
these never have to be counted by hand.

### Rule texts are provisional

The rule set is `R61-CS v0.1`, quoted from the CEPA text negotiated in
2025 and published by the European Commission. It is provisional until
signature, and every screen that shows it says so. When the text appears
in the Official Journal, replace the quotes in `data/mock-data.js` under
`legal` and raise the version.

## Checks run on this build

- Opens by double-click and over a local server with no console errors.
- All six start points build the exact state the brief describes.
- The whole chain plays through: create → request → production data →
  three uploads → owner approval → time jump → E4 → statement → E5 →
  export check → evidence pack → claim date.
- The consistency check (R6) turns the result to "unclear" when the
  fabric lot stops matching, and back to "meets the rule" when it is
  fixed.
- The label never sees the mill's name, a returned document or the
  owner's decisions — verified on the evidence pack and in the history.
- Every key the app composes at runtime resolves in English; German has
  no gaps inside its agreed coverage.
- No horizontal scrolling at 360px or 1366px, in English, German or the
  pseudo-locale.
- `docs/screenshots/` holds every screen at both widths.

Not checked here, and left to the team: a screen-reader pass, and the
small user test itself (Task 9).
