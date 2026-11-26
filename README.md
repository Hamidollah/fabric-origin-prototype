# Origin Check — Fabric Origin Check & Learning Circles

A clickable web prototype for the COIL case study *Global Information
and Knowledge Management* (Hochschule Ruhr West and Telkom University).

It shows how a German fashion label and its Indonesian producer check
one garment against the CEPA rules of origin, collect the evidence,
prepare the statement on origin, and learn the rules.

**All companies, people and documents are fictional.** "Muster",
"Contoh" and "Beispiel" all mean "example".

The app never makes a legal decision. It reports a self-check and says
so wherever a result is shown.

## Start it

Double-click `index.html`. No server, no build step, no npm, no
internet connection. To open it on a phone, put the folder on any
static web host (GitHub Pages, Cloudflare Pages, Netlify …).

## How it is used

The prototype is used like a real web app: sign in, start the process,
carry it through. There are two accounts.

| Account | Company | What it does |
|---|---|---|
| German company · importer | Musterlabel GmbH, Cologne | checks a style, requests the evidence, creates the evidence pack, records the duty claim |
| Indonesian company · exporter | PT Contoh Garmen Bandung | enters production data, uploads documents, approves them, registers the shipment, makes out the statement on origin |

One browser holds the whole demo, so one person can play both sides:
do a step as the importer, choose **Switch account** in the account
menu (top right), sign in as the exporter, continue. Whenever the other
company has the turn, the screen says so and offers the switch.

### The process, five stages

Both accounts show the same five stages at the top of the process, with
the current stage and whose turn it is:

| # | Stage | Whose turn | Steps |
|---|---|---|---|
| 1 | Check fabric | importer | create the style file → self-check → change the fabric plan → request evidence |
| 2 | Collect evidence | exporter | production data → fabric invoice → knitting record from the mill → production order confirmation → owner approval |
| 3 | Shipment | exporter | register the shipment → confirm actual production → statement on origin → commercial invoice |
| 4 | Evidence pack | importer | export check → confirm use for a duty claim → evidence pack → data for the import declaration to the customs broker |
| 5 | Duty claim | importer | record the claim date → retention period |

Every home screen leads with **one next step** — a sentence and a
button — and keeps the full list right below it.

### Two parties without an account

- **The fabric mill** (PT Contoh Rajut Majalaya) is a third company.
  When the exporter asks it for the knitting record, the answer arrives
  automatically after a few seconds.
- **The owner** (Budi Santoso) is a second user of the exporter's
  company. On the exporter's sign-in page you choose who signs in: Dewi
  (export staff) or Budi (owner). Only Budi sees *Approvals* and can
  approve or return a document; Dewi sees "Waiting for Bapak Budi". Only
  the owner can switch the approval step off in the company profile.

### All parties of the order

*Who is involved* (account menu, company profile, demo bar) shows every
party, not only the two accounts: the importer, the exporter's staff
and owner, the fabric mill, the customs broker, German customs and the
WeaveBridge moderators. For each: role, what it delivers, what it sees
and what it does not see, and how it appears in the demo. The page
follows the visibility rules: the importer sees "the fabric mill", never
its name.

### Data for the import declaration

From the evidence pack (and from *Shipments*) the importer opens *Data
for the import declaration*: what the app has checked, ready for the
customs broker, and apart from it what only the broker can add (customs
value, mass, current codes). *Download data file* makes a real JSON
file in the browser; *Send to customs broker* is simulated. The broker,
not the app, files the declaration in ATLAS. Background and sources:
`docs/eu-systems-concept.md`.

### Showing it (demo bar, two windows)

`index.html?demo=1` adds a presenter's bar at the bottom: six chapters
of the story (the prepared states A–F), the three people, and nothing
else. See `docs/demo-script.md` for a five-minute run.

The demo data are shared between all windows of one browser, while the
sign-in and the language belong to one window. So an importer window
and an exporter window can stand side by side and follow each other.

### Reset

*Reset demo* is in the account menu and at the bottom of the welcome
page. It clears the progress of both accounts.

## What is real and what is simulated

**Really working:** sign-in flow, navigation, three languages, the rule
engine (R1–R6), the consistency check, all status changes, forms,
approval and return, visibility rules, the evidence pack, printing,
the demo clock, storage in the browser, the data file for the import
declaration (made in the browser).

**Simulated and labelled as such:** reading a document ("AI"), machine
translation, the fabric mill's answer, the share link, sending the
declaration data to the customs broker, the fee.

**Not part of the prototype:** real authentication, any backend or sync
between devices, real OCR/AI/translation services, real uploads,
notifications, billing, administration.

## Languages

English, German and Bahasa Indonesia, switchable at any time from the
globe menu, in either account. German and Indonesian are drafts written
with Claude Code and are **not reviewed by native speakers**; the
Indonesian draft was written on the team's explicit instruction,
overriding the brief's original rule (see the header of `lang/id.js`).

## Folder structure

```
index.html              load order of every script
css/style.css           components, layout mechanics, print layout
css/theme.css           brand colours, page frame, navigation, footer
css/country-de.css      the German importer's interface
css/country-id.css      the Indonesian exporter's interface (owned by the Indonesian members)
js/config.js            settings the team may change
js/icons.js             inline SVG icons (Lucide, ISC licence)
js/i18n.js              t(), language handling
js/format.js            dates, two time zones, numbers, money
js/state.js             state, storage, the demo clock, history
js/rules.js             rule engine, process stages, next steps
js/actions.js           every change to the state goes through here
js/presets.js           prepared states A-F (address bar and demo bar)
js/router.js            hash routing with a sign-in guard
js/ui.js                header, navigation, stepper, badges, dialogs
js/views/start.js       welcome page and sign-in
js/views/label.js       the importer's screens
js/views/producer.js    the exporter's screens
js/views/shared.js      learn, learning circles, company profile
lang/en.js de.js id.js  interface strings
data/mock-data.js       all demo data and content
assets/docs/*.svg       the four demo documents D1–D4
assets/brand/           the WeaveBridge mark: favicon, logo (the .png is the master, the .webp is what the header loads)
assets/fonts/           Inter, self-hosted
assets/icon-*.png       app icons for a phone's home screen, drawn from the mark
manifest.json           web app manifest (linked by js/app.js on a web host only)
brief/                  the team brief (reference)
docs/                   design guidelines, task flows, demo script, heuristics, screenshots
```

## How it works

**State.** One object in `localStorage` (`foc-state`), with an
in-memory fallback. Screens never write to it: they call an action in
`js/actions.js`, which checks its preconditions, writes the history
entry and saves. Screens read through selectors in `js/rules.js`, which
apply the visibility rules in one place — that is why the importer can
never be shown the mill's name by accident.

**History.** Entries store keys and raw values, never finished
sentences, so the whole history re-reads correctly after a language
switch.

**The demo clock.** The story runs September–December 2028 on scripted
times; the app never uses today's date for content. Registering the
shipment moves the story to 3 November 2028, after production.

**Routing.** Hash routes, `#/label/…` and `#/producer/…`. A guard sends
anyone who is not signed in to that account to its sign-in page.

**Development shortcuts.** `index.html?preset=C&persona=producer&lang=de`
opens a prepared state (A–F, see `js/presets.js`). These are not part
of the interface; they exist for testing and for the screenshots.

## Where this build departs from the team brief

`brief/` holds the team brief (spec 1.4). Demo data, rule logic, legal
texts and visibility rules follow it. These points were changed
afterwards, on the product owner's decision:

| Brief | This build | Why |
|---|---|---|
| four personas (label, producer staff, owner, mill) | two company accounts | one view per company is easier to follow and to test |
| prototype bar with a control panel and start points A–F | none in the interface; real sign-in, account menu, reset | the prototype should behave like a real web app |
| automatic time jump when evidence is complete | "Register the shipment" is a step of the exporter | an explicit step is clearer than a silent jump |
| the mill uploads in its own account | the mill is simulated | only two accounts |
| the owner approves in his own account | the owner is a second user of the exporter's company, with his own sign-in | keeps the hierarchy visible (UC6) without a third company account |
| the label starts with the styles table | the importer starts with an overview: state in one sentence, the order with "Ready for customs?" and "What is at stake", then the styles | the importer should see the whole picture first (Task 1, NFR07) |
| five learn cards, three threads | plus two short courses with questions, help links at the steps, a forum list with five threads, new threads, "helpful" | learning should be more than cards (Task 2a: explain the rule at the step) |
| two-step sign-in screen | one sign-in screen with a note | less friction in a test |
| language tied to the persona; no Indonesian by Claude Code | all three languages everywhere | product owner's decision |
| desktop view for the label, phone frame for the others | one responsive layout with a country layer per account (`css/country-de.css`, `css/country-id.css`) | must work on a phone and a laptop for either company; each country still gets its own design |
| the evidence pack ends the importer's flow; no interfaces | plus *Data for the import declaration*: a real data file and a simulated hand-over to the customs broker; still no backend and no interface | lecturer's feedback (Nov 2026): show how the data reach the EU systems without double entry |
| the customs broker and customs appear only inside content | *Who is involved* lists all six parties with what each sees, without new accounts | lecturer's feedback (Nov 2026): different views for different stakeholders |

## Open points for the team

| What | Where |
|---|---|
| Feedback form URL (the link stays hidden until it is set) | `js/config.js` |
| Native-speaker review of German and Indonesian | `lang/de.js`, `lang/id.js`, `data/mock-data.js` |
| Two glossary questions: *pernyataan asal barang* vs. *DAB*; *agen kepabeanan* vs. *PPJK* | `data/mock-data.js` glossary |
| Indonesian team's design decisions (`brief/spec/09`) | still empty |
| Rule texts are provisional until the CEPA text is in the Official Journal | `data/mock-data.js`, `legal` |
| Preference code 300, the document code for the CEPA statement on origin and the REX question: confirm with a customs broker once the CEPA applies | `lang/*.js` (`customs`), `docs/eu-systems-concept.md` |
| Native-speaker review of the new texts for *Who is involved* and the customs page (German and Indonesian drafts) | `lang/de.js`, `lang/id.js` (`parties`, `customs`) |

## Checks run on this build

- The whole process plays through both accounts, start to finish,
  through the real screens (27 checkpoints), including a returned
  document, the simulated mill and the sign-in guard.
- Account switch, reset, approval switch, discarded upload drafts and
  the history after a language switch were each tested.
- Every string key resolves in English, German and Indonesian.
- No horizontal scrolling at 360 px across all screens of both accounts
  in German, Indonesian and a 40 %-longer pseudo-language.
- `docs/screenshots/` shows the main screens at 1366 px and 390 px.
- Quality pass of 15 Nov 2026 (`docs/qa-log.md`, pass 5): Lighthouse
  100 for accessibility, best practices and SEO on the welcome page and
  both home screens; axe-core without a finding on every screen at
  1366 px and 390 px; no horizontal scrolling at 320 px in all three
  languages and the pseudo-language; menus, dialogs, tabs and forms
  tested with the keyboard alone; no console message when opened by
  double-click.

The 15 November design revision is documented in
`docs/design-guidelines.md`; current desktop and mobile reference images
are in `docs/screenshots/redesign/`. Older screenshots show the previous
design.

- 26 Nov 2026 (feedback round): *Who is involved* and *Data for the
  import declaration* checked in English, German, Indonesian and the
  pseudo-language without horizontal scrolling at 320 px; every new
  string key resolves in all three languages; sending writes the
  history for both accounts; the data file downloads; the importer
  never sees the mill's name on the new page.

Not checked here: a screen-reader pass, real devices, and the user test
itself (Task 9).
