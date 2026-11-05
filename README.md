# Fabric Origin Check & Learning Circles (prototype)

A clickable prototype for a shared platform between a German fashion
label, its Indonesian garment producer, and the producer's fabric
mill. It checks whether a garment meets the CEPA rules of origin
(self-check only, never a legal decision), collects the evidence that
backs that check, and teaches the rules through learn cards, a case
library, and a small peer forum ("learning circles").

**Demo data: all companies and people are fictional.** This is a
prototype for a usability test, not a product - see "Not part of the
prototype" below for what's deliberately missing.

## How to run it

Double-click `index.html`. That's it - it opens directly from disk
(the `file://` protocol) in Chrome, Edge or Firefox, no server, no
install, no build step.

## How to publish it on GitHub Pages

1. Create a new GitHub repository (or use an existing one) and push
   this entire folder to it.
2. On GitHub, open the repository's **Settings -> Pages**.
3. Under "Build and deployment", set **Source** to "Deploy from a
   branch", pick the branch you pushed (e.g. `main`) and the root
   folder (`/`), then save.
4. Wait a minute for GitHub to build it, then open the URL GitHub
   shows on that same settings page (something like
   `https://<your-username>.github.io/<your-repo>/`).

No further configuration is needed: the app uses hash-based routing
(`#/label/dashboard`, not a server route), so it works the same way on
GitHub Pages as it does from a double-clicked file.

## Folder structure

```
index.html              entry point, fixed <script> load order
manifest.json           PWA manifest (name, icons, theme color)
css/style.css           the one stylesheet (mobile-first, two breakpoints)
js/config.js            feedback URL placeholder, demo settings
js/icons.js             inline Lucide icon set (see its header for the license)
js/i18n.js              translation engine + Intl date/number/currency formatting
js/state.js             demo state, localStorage persistence, reset
js/router.js            hash router
js/ui.js                shared components: header, toasts, dialogs, badges
js/views/start.js        S1 start screen + moderator panel
js/views/label.js        L1-L6, the German label's screens
js/views/producer.js     P1-P7 and O1, the producer/owner/mill screens
js/views/learn.js        K1-K4, the shared learn/glossary/cases/circles screens
js/app.js                wires everything together, registers routes
data/mock-data.js        ALL demo content, numbers and placeholders
lang/en.js, de.js, id.js  UI strings in the three languages
assets/                  app icons and the three sample "documents" (SVG)
docs/design-guidelines.md, task-flows.md, heuristics-checklist.md, screenshots/
```

## How the three core systems work

**Routing** (`js/router.js`): a small hash router. Views call
`FOC.router.register("#/label/style/:id", renderFn)`; the router
matches the current `location.hash` against every registered pattern
by segment count, pulls out any `:param`, and calls that screen's
render function. `FOC.router.navigate(path)` changes the hash (or
re-renders in place if the hash is already there - used after a
language switch). Hash routing was required so the app works
identically from `file://` and from a static host - no server route to
configure either way.

**State** (`js/state.js`): one JavaScript object, kept in memory and
mirrored to `localStorage` after every change (wrapped in try/catch -
if storage is blocked, the app falls back to memory-only and tells the
user via a banner on the start screen). Because it's one shared object
with no backend, every role in the same browser sees the same data -
that's how one person can play through the whole producer-to-label
chain during a usability test. `FOC.state.get("some.path")` /
`.set("some.path", value)` read and write it; `.subscribe(fn)` re-runs
`fn` on every change (used to keep the header's role/language display
in sync).

**i18n** (`js/i18n.js` + `lang/*.js`): every UI string is a dot-path
key, e.g. `t("dashboard.title")`. Each language file sets
`FOC.lang.<code>` to a nested object of strings. A key missing from
German or Indonesian silently falls back to English and is recorded;
the start screen's **Translation check** (in "For test moderators")
surfaces every such gap across *all* keys, not just the ones a tester
happened to click through. `FOC.i18n.format` wraps the native `Intl`
API for dates, numbers and currency in each language's locale.

## How to edit texts and demo data

- **UI strings** (buttons, labels, headings): edit `lang/en.js`,
  `lang/de.js`, `lang/id.js`. Keep the same nested key structure across
  all three files - run "Translation check" on the start screen after
  editing to confirm nothing is missing.
- **Demo content and numbers** (companies, people, the KT-01 style, the
  evidence checklist, learn cards, glossary, cases, forum posts, the
  rule engine): all in `data/mock-data.js`, in one place, with comments
  marking each section. Nothing else in the codebase hard-codes demo
  content.
- **The feedback form link**: `js/config.js`, `feedbackUrl`.

## What's really working vs. simulated

**Really working:** navigation between every screen, the language
switch (with saved preference), the role switch, every status and rule
result (computed live from the evidence, never hard-coded), all forms
and their inline validation, choosing a real photo or file from the
device (the file name is read; the file itself never leaves the
device or gets uploaded anywhere), the online/offline pause during the
simulated upload (try it with devtools' network throttling set to
"Offline"), and printing (a real print stylesheet, try "Print or save
as PDF" on the evidence pack).

**Simulated, and labelled as such in the UI:** the AI reading of
uploaded documents (prepared field values, including the spec's fixed
example of a misread fabric weight), machine translation (prepared
translations, not a translation API), the evidence pack's PDF (the
browser's own print-to-PDF, not a generated file), and the "Copy share
link" (a placeholder link, with a fallback dialog to copy it by hand
since the Clipboard API needs a secure context that `file://` doesn't
provide).

## Not part of the prototype

Per spec, deliberately not built, not even as a fake/disabled button:
real login or two-factor authentication, billing or payment,
notifications (email, push), an administration area, the AI
explanation assistant, any real backend, any real OCR/AI/translation
service, any real PDF generation service, and data sync between
devices (there is no backend - see "State" above for how the demo
gets around that within one browser).

## Placeholders the team must fill in

1. **`js/config.js`** - `feedbackUrl`: replace with the real Google
   Forms link for the usability-test questionnaire.
2. **`data/mock-data.js`** - `legal.exactRulePlaceholder`: the exact
   product-specific CEPA rule text for HS 6109 (knitted garments),
   currently `[TO BE INSERTED BY THE TEAM: ...]`.
3. **`data/mock-data.js`** - the second learn card's
   `exactRulePlaceholder`: the exact product-specific CEPA rule text
   for woven garments, same placeholder format.
4. **`lang/de.js`** - marked "DRAFT, needs review by a native speaker"
   at the top of the file. The German throughout is a careful attempt,
   not a professional translation.
5. **`lang/id.js`** - same, for Bahasa Indonesia.

## Final checks (what we verified, and how)

All run in headless Chromium via Playwright, at 360x800 (phone) and
1366x768-900 (laptop), in English and German:

- Opens and runs with zero console errors.
- All four task flows work end to end, including via "Reset demo" and
  the "Start task 1"-"4" shortcuts (see `docs/task-flows.md`).
- No horizontal scrolling, no cut-off text, at both widths, in all
  three languages (German and Indonesian text run noticeably longer
  than English).
- Full keyboard tab order is correct on every screen tested, with a
  visible focus ring throughout.
- Every rule result shows its legal note; every AI field shows its
  "AI - unconfirmed" badge; every machine translation shows its
  original underneath.
- Translation check: 0 missing keys in German and Indonesian.
- First-view payload: about 215 KB for the HTML/CSS/JS that blocks
  first render (budget was 500 KB); about 240 KB including the app
  icons and sample documents.
- Screenshots of every screen at both widths are in
  `docs/screenshots/`.
