> ## Read this before following the file list below
>
> This is the team brief, kept in the repository so that everyone —
> especially the Indonesian members, who own `spec/09` — has it after a
> clone. It is **reference material**, not the build instruction for
> this repository.
>
> Two things in this file do not match what was built:
>
> 1. **The file structure.** This brief lists `js/screens/`, `i18n/`,
>    `data/demo.js` and `data/content.js`. The prototype was built from
>    an earlier brief and uses `js/views/`, `lang/` and
>    `data/mock-data.js` instead. The split of responsibilities is the
>    same (core, shared components, desktop screens, mobile screens);
>    only the paths differ. See the root `README.md` for the real
>    structure.
> 2. **"Build iteration 1 as described in spec/08."** The prototype is
>    already built. Do not start it again.
>
> Everything else in this brief — the demo data, the rule logic, the
> legal texts, the visibility rules, the language rule, the start
> points — **is** what the prototype follows, and is the source of
> truth if anything disagrees.
>
> This file sits in `brief/` and not in the repository root on purpose:
> in the root, Claude Code would read it automatically and start
> building against a structure that does not exist here.

# CLAUDE.md – instructions for building the prototype

You build a clickable prototype for a university case study. Read this file and every file in `spec/` completely before you write code. The spec is the single source of truth. If the spec is unclear or two parts contradict each other, stop and ask; do not guess.

## Your task

Build the prototype "Fabric Origin Check & Learning Circles" exactly as described in `spec/`. Work in the iterations of `spec/08_build_plan_and_acceptance.md`. After each iteration, check the acceptance list of that iteration and report what passed and what did not.

## Technology (fixed)

- Plain HTML5, CSS3 and JavaScript (ES2020). No framework, no TypeScript, no build step, no npm packages, no CDN links, no web fonts from the internet, no external requests of any kind.
- It must run in two ways without changes: (1) double-click `index.html` (file:// protocol) and (2) GitHub Pages.
  Therefore: use classic `<script src="...">` tags in a fixed order, no ES modules, no `fetch()` of local JSON. Data and texts are JavaScript files that assign to one global namespace object `window.FOC`.
- Hash routing with the routes and screen IDs of spec/10 §6. URL parameters: spec/07 §4.
- State, actions and selectors exactly as in `spec/10_shared_core_contract.md`. Save the state to `localStorage` (key `foc-state`) inside try/catch; if storage fails, keep working in memory. Presets and reset restore exact start states (spec/07 §3).
- Icons: inline SVG, drawn by you, simple line icons. No icon libraries.
- Fonts: system font stack (spec/06).
- Target browsers: current Chrome, Edge, Firefox, Safari; Chrome on Android; Safari on iOS.

## File structure (keep it)

```
index.html
css/base.css          reset, prototype bar, phone frame, desktop tokens (spec/10 §1)
css/desktop.css       desktop design, scoped to [data-view="desktop"]
css/mobile.css        mobile design, scoped to [data-view="mobile"] (owned by the Indonesian team)
css/print.css         evidence pack print layout
js/namespace.js       window.FOC = {} and small helpers
js/i18n.js            t(key, params), language handling, missing-key check, pseudo-locale
js/format.js          dates, times (two time zones), numbers, currencies (spec/06)
js/state.js           state, actions, selectors, presets A–F, save/load/reset, time rule and time jump (spec/10)
js/rules.js           rule self-check, consistency check, document status (spec/02 §7–8)
js/components.js      badges, cards, buttons, dialogs, toasts, translated-text block
js/router.js          hash routing, persona and language switch
js/controls.js        prototype control panel (spec/07)
js/screens/label.js   screens L-01 … L-08
js/screens/mobile.js  screens P-01 … P-09, O-01 … O-02, M-01 … M-03
js/screens/shared.js  screens S-00 … S-09
i18n/en.js  i18n/de.js  i18n/id.js     interface strings
data/demo.js          companies, people, styles, documents, history
data/content.js       learn cards, glossary, cases, forum posts (per language)
assets/docs/*.svg     the four demo documents D1–D4 (spec/02 §9)
CHANGELOG.md          one line per change of the spec
README.md, CLAUDE.md, spec/   the brief (do not delete)
```

## Rules you must follow

1. No hard-coded user-facing text in HTML or JS. Every visible string comes from `t('key')` or from the language-specific content in `data/content.js`. String keys are English, dot-separated, meaningful (`label.dashboard.title`).
2. Languages follow the single rule of spec/06 §4: English is complete; German texts given in the spec are used exactly, other German texts are drafted by you and marked `// REVIEW`; **you never write new Indonesian text** unless spec/09 §1 explicitly allows drafts. Indonesian texts supplied in the spec (demo originals and proposals) are inserted verbatim and marked `// REVIEW`; spec/09 decisions override them. Mobile interface strings stay English until the Indonesian team supplies Indonesian texts. Missing keys fall back to English and appear in the translation check.
3. Use the English and German glossary terms of spec/06 exactly. Indonesian terms come only from the Indonesian team (spec/09). Never invent other words for status values or legal terms.
4. Rule result and document status are always two separate badges with separate labels. Never merge them into one "OK".
5. Never write that the app makes a legal decision. Show the note "Self-check, not a legal decision" wherever spec says so.
6. Mobile screens (P-, O-, M-screens and the mobile versions of S-screens): functions, content and logic come from spec/04 and spec/02; design, navigation, wording and Indonesian terms come from `spec/09_indonesia_design_decisions.md`, which the Indonesian team owns. If spec/09 is not filled in yet, build these screens only as plain functional placeholders in English (simple HTML, default spacing, no own colour or layout ideas) with a small label "Placeholder – design by the Indonesian team". NFR06 still applies: no blaming words, no ranking, reminders only to the responsible person.
6a. Screens change the state only through actions and read other roles' data only through selectors (spec/10 §2). Visibility rules live in the selectors, never in the screens.
7. Colour is never the only signal: every status has an icon and a text.
8. Accessibility basics: semantic HTML, every input has a label, visible focus, keyboard usable on desktop, touch targets at least 44 × 44 px on mobile, contrast at least 4.5:1 for text.
9. Dates, numbers and money only through `js/format.js`. Deadlines always show Berlin and Jakarta time.
10. Use only the demo data from spec/02. Do not invent companies, people, numbers, rules or legal statements. If you need content that the spec does not give, ask.
11. Keep it small and readable: short functions, comments where logic is not obvious, no dead code. Total size of all files without the SVG documents: aim for under 500 KB.
12. Do not add features that are not in the spec, even if they seem useful. List ideas at the end of your report instead.

## How to work

- Before coding an iteration: list the screens and acceptance items of that iteration and how you will build them. For mobile screens, check spec/09 first.
- Build, then open the page and click through every flow of the iteration in both views and all required languages. Use the browser at 1366 × 768 for desktop and 390 × 844 (and 360 × 740) for mobile. If you cannot open a browser yourself, say so clearly in your report and list exactly what a team member must click to check it.
- Run the translation check in the control panel. Fix missing keys in the required languages.
- Report: what is done, what failed, open questions. Then commit with a clear message, for example `Iteration 1: label dashboard and style file`.

## What you must not do

- No real authentication, no real file upload to a server, no camera access, no calls to AI or translation services.
- No analytics, cookies, tracking or test logging.
- No real company names, brands, logos or photos of real people. Avatars are initials in a circle.
