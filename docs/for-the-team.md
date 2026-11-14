# Open points for the team

State: 14 November 2026, branch `feature/review-fixes-and-redesign`.

## 1. For the whole team to decide

| Question | Why it matters |
|---|---|
| Product name: the logo says **WeaveBridge**, the documentation says "Fabric Origin Check & Learning Circles", the header's hidden label says "Origin Check". | One name in the documentation, the slides and the prototype. Suggestion: "WeaveBridge" as the brand, "Fabric Origin Check & Learning Circles" as the descriptive line (this is how the footer shows it now). |
| The prototype now departs from spec 1.4 in more points (README, "Where this build departs from the team brief"). | Record them in `07_Prototype/CHANGELOG.md` and `00_Project_Status.md`. |
| Live demo or video in the final presentation? | `docs/demo-script.md` works for both. |

## 2. For the Indonesian team members

1. **Fill in `brief/spec/09_indonesia_design_decisions.md`.** Sections
   1–5: languages, terms, look, tone, and keep / change / drop for each
   cultural hypothesis.
2. **Your interface is one file: `css/country-id.css`.** Warm paper
   tone, copper accent, 17 px text, full-width buttons, roomy rows.
   Is that right for Indonesian users, or does it look foreign? Change
   the values at the top of the file.
3. **Terms.** Now used everywhere, from the glossary proposal: berkas
   model (style file), laporan produksi rajut (knitting record), pabrik
   kain (fabric mill), penjahitan termasuk pemotongan (making-up),
   kelompok belajar (learning circle), pemeriksaan mandiri (self-check).
   Still open: pernyataan asal barang or DAB; agen kepabeanan or PPJK.
4. **Review `lang/id.js`.** It is an AI draft. New since 14 Nov and
   marked `// REVIEW`: the blocks `owner`, `overview`, `course`,
   `forum`, `help`, `demo`, `exp.meta`, `history.H7Label/H9Label`.
5. **Learn cards and cases have no Indonesian version**
   (`data/mock-data.js`, add an `id:` text next to `en:` and `de:`).
   Until then the app shows them in English with a note.
6. **Draft translations of the two new forum threads**
   (`data/mock-data.js`, `thread4`, `thread5`).
7. **Confirm the owner's role**: does the owner approve documents
   before they go to the customer in practice (UC6)?

## 3. For the German team members

- Review the German texts marked `// REVIEW` in `lang/de.js` (new
  blocks: `owner`, `overview`, `course`, `forum`, `help`).
- Open `index.html` by double-click once and click through
  `docs/demo-script.md`. The automated check ran on a local web server
  only.
- Check two windows side by side when opened by double-click.

## 4. Changes the documentation needs

| Where | Change |
|---|---|
| Task 3a, "Scope of the clickable prototype" | Rewrite to the build: two company accounts; the exporter's company has two users (staff, owner); the mill is simulated; importer overview with "Ready for customs?" and "What is at stake"; two courses with questions, help links, forum with threads; assistant, notifications, billing, administration not built; fee as text. Remove the [CHECK]. |
| Task 3a, "One core, two interfaces" | Add: "In the prototype both interfaces share one responsive layout and differ through a country layer (design, density, first screen)." |
| Task 3b, UC4+5 | "In the prototype the fabric mill is simulated." |
| Task 3b, UC6 | "Shown with a separate sign-in for the owner." |
| Task 3b, NFR01 | "Prototype: interface in EN/DE/ID (DE and ID drafted with AI, review open); learn cards and cases in EN/DE." |
| Task 3b, NFR07 | Matches the build again: the importer starts with the full overview, the exporter with the next step. |
| Task 3b, export of own records | In the prototype for the importer only. |
| Task 4a, L1 | The course questions are a first version of the "short rule quiz". |
| Task 8 | Use `docs/design-guidelines.md` (principles, development rules, research, brand, page frame, country table), `docs/task-flows.md`, `docs/qa-log.md`, `docs/screenshots/`. Name the tools: HTML5/CSS/JS, GitHub, Claude Code. Fill the AI usage box. |
| Task 9 | Test each side separately with a direct link (`docs/demo-script.md`); the prototype does not sync between devices. |
