> **Note.** This folder holds the team brief as reference material. Its
> "How to start" section describes setting up a repository from
> scratch; that has already happened — you are reading this inside that
> repository. For how to run and edit the prototype, see the `README.md`
> in the root.
>
> The Indonesian members start with `spec/09_indonesia_design_decisions.md`
> (still empty) and `spec/04_screens_indonesia_mobile.md`.

# Prototype – Fabric Origin Check & Learning Circles

This folder is the complete brief for our clickable prototype (case study Task 8). The user test (Task 9) is planned separately as a small, informal test with a few people.
It is written for the whole team and for Claude Code. Everyone works from the same files.

Status: version 1.4, 4 November 2026 (after three independent reviews; see CHANGELOG.md). Freeze of all results: Sunday 29 November 2026.

## What we build

A clickable HTML5 prototype with fictional demo data. It shows how a German fashion label and an Indonesian producer and fabric mill check one garment against the CEPA rules of origin, collect the evidence and learn the rules.

- German label: desktop web dashboard in English and German. Design, functions and the English texts are specified here; key German texts are given, the other German texts are drafted with the glossary and reviewed by the German members.
- Indonesian producer, producer owner and fabric mill: mobile web view in Bahasa Indonesia (and English, as the Indonesian team decides). Here we fix only functions, structure and logic. Design, wording and Indonesian terms are decided by the Indonesian team (spec/09).
- Learning pages (learn cards, glossary, case library, learning circles): content in all three languages; on mobile they follow the Indonesian design.
- No backend, no real login, no real AI, no real files. Everything is simulated in the browser.

It is a prototype, not the real product. The real system (Keycloak, cloud hosting, OCR, DeepL and so on) is described in Task 3a and is not built now.

## Files

| File                                    | Content                                                                                                                       |
|-----------------------------------------|-------------------------------------------------------------------------------------------------------------------------------|
| `CLAUDE.md`                             | Instructions for Claude Code: technology, rules, order of work. Claude Code reads it automatically.                           |
| `spec/01_scope_and_rules.md`            | Goal, scope, personas, priorities, product rules, requirement coverage (demonstrated / simulated / omitted / changed)         |
| `spec/02_demo_scenario_and_data.md`     | Demo story with cross-role flowchart, data, rule and consistency logic, evidence states, visibility, documents D1–D4, history |
| `spec/03_screens_label_desktop.md`      | All screens of the German label (desktop)                                                                                     |
| `spec/04_screens_indonesia_mobile.md`   | Producer, owner and fabric mill (mobile): functions, structure, logic; what is fixed and what is free                         |
| `spec/05_screens_shared.md`             | Login, company profile, learn cards, glossary, case library, learning circles                                                 |
| `spec/06_design_and_localisation.md`    | Design system, adaptation per country, languages, formats, wording rules, glossary                                            |
| `spec/07_prototype_controls.md`         | Persona switch, start points (presets), reset, direct links, ideas for the small test                                         |
| `spec/08_build_plan_and_acceptance.md`  | Iterations, deadlines, acceptance checklist, publishing, how we work together                                                 |
| `spec/09_indonesia_design_decisions.md` | Owned by the Indonesian team: their decisions on languages, terms, look and feel, communication style, cultural adaptations   |
| `spec/10_shared_core_contract.md`       | The technical contract between both sides: ownership, state, actions, selectors, routes, CSS scoping                          |
| `CHANGELOG.md`                          | One line per change of the spec                                                                                               |

## How to start (for the person who sets it up)

1. Create a new GitHub repository, for example `fabric-origin-prototype`. Copy all files of this folder into it (CLAUDE.md in the root).
2. Invite the other team members to the repository. The Indonesian members start with `spec/09_indonesia_design_decisions.md` and `spec/04` (what is fixed, what is free).
3. Open the repository folder in Claude Code and start with: "Read CLAUDE.md and all files in spec/. Then build iteration 1 as described in spec/08."
4. After each iteration: open `index.html` in the browser (double-click works), check the acceptance list in spec/08, commit and push.
5. Publish with GitHub Pages so that everybody can open it, also on the phone (spec/08, section "Publishing").

If somebody does not use Git: download the repository as ZIP, open `index.html`. Changes always go back through one person who commits them.

## Who decides what

| Part                                                                                                 | Decided by                                    | Where                                                              |
|------------------------------------------------------------------------------------------------------|-----------------------------------------------|--------------------------------------------------------------------|
| Functions, screens and their content, flows, rule logic, states, visibility, demo data               | Whole team (this spec, based on Task 2 and 3) | spec/01–05, 07                                                     |
| German desktop: design, German and English texts                                                     | German members                                | spec/03, spec/06                                                   |
| Indonesian mobile: design, navigation, wording, Indonesian terms, which cultural adaptations to keep | Indonesian members                            | spec/09 (spec/04 and spec/06 contain only proposals for this part) |
| Changes to requirements of the documentation (for example NFR07 or UC6)                              | Whole team, in WhatsApp                       | then CHANGELOG.md and the documentation                            |

Checks before any test: Indonesian members check the Indonesian process steps (FOB/CMT, PEB, statement on origin) and all ID texts; German members check DE texts, the label workflow and the evidence pack; everybody checks the acceptance list in spec/08.

## Are Tasks 4–7 needed first? (checked 4 Nov 2026)

No, they are not prerequisites. The prototype depends on Task 2 and Task 3, which are done. When Tasks 4–7 are written, check them for effects on the prototype: Task 5 describes the tools used here; Task 6 uses the iterations of spec/08 as an example; Task 7a may add risks that the prototype should show. Task 8 is prepared in spec/01 §7, spec/06, spec/09 and spec/10; Task 9 (small test) is planned separately.

## Changes against the documentation (to update before the freeze)

The full list is in spec/01 §7 ("C" = changed, "O" = omitted). The most important:

1. **UC7 (Task 3b):** the exporter's data for the statement on origin come before the label's evidence pack (the statement is on the export invoice), and the pack contains the commercial invoice with the statement and the confirmation of the actual production.
2. **NFR01 (Task 3b):** the prototype has a reduced language coverage per role (spec/06 §4); the real product keeps all three languages everywhere.
3. **NFR07 and NFR11 (Task 3b):** their test criteria ("≥ 80 % of producer testers", "at least 5 Indonesian testers") do not fit a small test with a few people; adjust them to the real test.
4. **Task 3a "Scope of the clickable prototype":** update to what was really built.
5. **Export of own records (Task 3b):** built only if time allows (Could); otherwise named as omitted in Task 8.

## Fixed decisions (do not change without the team)

- Plain HTML5, CSS and JavaScript, no framework, no build step, no external libraries or CDNs.
- One demo style (knitted cotton T-shirt) is fully clickable. Other styles are read-only.
- Functions 1–7 and 9–11 of Task 3a are shown. The explanation assistant (8), notifications (12), billing (13) and administration (14) are not built; the fee is only shown as text.
- All companies, people and documents are fictional. No real company names, no real logos.
- The demo story plays in September–December 2028, after our project, so the regular prices of Task 2a apply (pilot users pay nothing).
- The app never shows a legal decision. Rule result and document status are always shown separately.