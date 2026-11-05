> **Note added after the team brief arrived.**
>
> This file is the original brief this prototype was first built from.
> The team's own brief — `07_Prototype`, spec version 1.4 of 4 November
> 2026 — is now the single source of truth, and the build follows it
> wherever the two differ: the companies and people, the demo style and
> its numbers, the exact CEPA rule and statement texts, the six start
> points A–F, the shipment phase (E4/E5), the consistency check, the
> claim date and the design tokens all come from there.
>
> What this file still contributes and the team brief does not: the
> instruction to use the `apple-design` skill, the PWA basics, and the
> three documentation files under `docs/`.
>
> Sections below that describe a different demo world (KT-01, Mill A,
> the 180 g/m² reading error, the four moderator task presets) have been
> superseded. See `README.md` for what the build actually does.

# Prototype specification: Fabric Origin Check & Learning Circles

You are building a clickable web prototype for a student team in the COIL course "Global Information and Knowledge Management" (Hochschule Ruhr West, Germany, and Telkom University, Indonesia). Read this whole file before you start. Keep the code simple and well commented, because the students must be able to explain every part of it in an oral exam.

## 1. How to work

Skills: before planning, load and read the skill `apple-design`, which is installed on this machine, and use it for all UI and UX design decisions. Also check which other skills are available and use every skill that helps with this task, for example for frontend design, accessibility, testing or documentation. This spec has priority. If a skill recommends something that conflicts with it, for example web fonts, a CDN, a framework, iOS-only patterns or Apple assets such as SF Symbols or SF Pro font files, follow this spec and name the conflict in your plan.

1. Before you write any code, reply with a short plan: the list of screens, the list of files, the skills you will use and what for, and anything in this spec that is unclear or contradictory. Then wait for our OK.
2. Build in stages and check each stage before you continue:
   1. Skeleton: folder structure, i18n, state, routing, start screen with role picker and moderator section
   2. German label screens (optimized for laptops)
   3. Indonesian producer, owner and fabric mill screens (optimized for phones)
   4. Learn and community screens
   5. Polish: accessibility, responsive checks, documentation, screenshots
3. If git is available, initialize a repository and commit after each stage with a clear message.
4. Do not add features, libraries or services that this spec does not ask for. If something seems necessary, ask first.
5. Write all code comments and documentation in English. Keep functions small and clearly named. Avoid clever tricks.
6. At the end, report: what you built, what is simulated, which decisions you made yourself, which skills you used and for what, every placeholder the team must fill in, and how to publish the folder on GitHub Pages.

## 2. The app idea (context)

"Fabric Origin Check & Learning Circles" is a shared platform for a German fashion label, its Indonesian garment producer and the producer's fabric mill. Under the planned EU–Indonesia trade agreement (CEPA), a garment can enter the EU duty-free only if it meets the product-specific rules of origin. For most garments this depends on where the fabric was knitted or woven. The app collects the proof from all companies involved. It shows whether the documents are complete and, separately, the result of a fixed rule self-check (meets the rule, does not meet the rule, unclear). Learn cards, a case library and learning circles (a forum) teach the rules.

Principles:
- The app never makes legal decisions. Every rule result is a self-check and must say so.
- AI only reads documents and translates. It never sets a rule result. AI output is labelled as AI and stays "unconfirmed" until a user confirms it.
- Fabric mills can keep their identity confidential. The label sees the mill only as "Mill A (identity confidential)". The technical data (yarn, weight, knitting or weaving, location) stays visible.
- One core, two interfaces: German labels work on a desktop dashboard. Indonesian producers and mills work on a mobile-first web app.

## 3. Scope

Build: company profile and roles (light version), dashboard, style file, rule self-check, evidence requests, upload with confirmation, optional owner approval, evidence pack, learn cards and glossary, case library, learning circles preview, three languages with local formats. Use one main demo style: a knitted cotton T-shirt.

Do not build, not even as fake buttons: real login or two-factor authentication, billing and payment, notifications (e-mail, push), administration, the AI explanation assistant, any backend, any real OCR, AI or translation service, any real PDF service, data sync between devices. Describe these briefly in the README under "Not part of the prototype".

The prototype must look and feel like a real app (high fidelity).
- Really working: navigation, language switch, role switch, status changes, forms, choosing a photo or file on the device, printing.
- Simulated with prepared data and marked as demo: document reading by AI, machine translation, the evidence pack PDF, share links.

## 4. Roles and demo story

Roles, chosen on the start screen (no login):
1. Sourcing staff of the German label (optimized for laptops)
2. Merchandiser of the Indonesian producer (optimized for phones)
3. Owner of the Indonesian producer (optimized for phones)
4. Staff of the fabric mill (optimized for phones)

All views must work on phones and laptops. Only the optimization differs.

Invent fictional names for all companies and people. Show "Demo data: all companies and people are fictional" on the start screen. Never use real brands, companies, mills, people, logos or official emblems.

Main demo style "KT-01 Basic knit T-shirt":
- HS heading 6109.10, suggested by the app, the user can change it
- 100 % cotton single jersey, 180 g/m²
- Fabric knitted by Mill A in West Java, garment cut and sewn by the producer in Central Java
- Planned order of 3,000 pieces
- Calculate all dates relative to today, so the demo never looks outdated

Evidence checklist of KT-01:
1. Production record (cutting and sewing), provided by the producer
2. Fabric invoice from the mill to the producer (amount in IDR), provided by the producer
3. Mill statement on where the fabric was knitted, provided by Mill A. The request reaches the mill through the producer. The label never sees the mill's name. The mill sees the producer and the label.

Rule logic (demo):
- "Unclear" while the knitting location or the cutting and sewing location is not confirmed by evidence
- "Meets the rule" when both are confirmed in Indonesia or the EU
- Always show the reason in one sentence, the rule version and the note "Self-check, not a legal decision"
- Show the document status separately, for example "2 of 3 complete". Rule result and document status are two different badges with their own labels.

Further styles on the dashboard (static, for realism):
- One "Does not meet the rule": a woven printed shirt with fabric woven outside Indonesia and the EU, with a link to the learn card about alternatives
- One "Meets the rule" with complete documents
- One "Unclear" with evidence requested

Demo shipment for the evidence pack: invoice value €40,000. Show the fee as information only: 1 % of the invoice value, at most €1,500 (here €400). No payment flow.

Special cases that must be visible:
- A document is still needed (initial state).
- One AI-read field is wrong: the mill statement says 180 g/m², the AI reads "108 g/m²" with low confidence. The user corrects it. The history records the correction.
- The owner returns a document with a comment. The merchandiser sees the comment and uploads a new version.

## 5. Task flows (also the tasks for our usability test)

- Task 1, label: create the style file KT-01, see the rule result "Unclear" and the checklist, request all missing evidence.
- Task 2, merchandiser (the mill uses the same pattern for its document): open the request, upload a photo or file or use the sample document, check and correct the AI fields, confirm them, choose who may see the document, submit.
- Task 3, owner: open the approval, read the short summary, approve and share, or return it with a comment.
- Task 4, label: see the updated status ("Meets the rule", documents complete), create the evidence pack for the shipment, confirm the duty claim decision, preview it and print or save it as PDF.

There is no backend, so nothing syncs between devices. Solve it like this:
- Save the demo state in the browser (localStorage with a version number, wrapped in try/catch, with an in-memory fallback). In one browser all roles share the state, so one person can play the whole chain.
- The start screen has a collapsible section "For test moderators" with the buttons "Start task 1" to "Start task 4". Each button sets the prepared state for that task and opens the right role and screen. Also "Reset demo" (with a custom confirmation dialog, no browser alert) and "Translation check".
- Empty states are friendly, for example "No open requests right now".
- A "Give feedback" link to a questionnaire appears in the menu and on the success screen at the end of each task. The URL comes from js/config.js as a placeholder. The team inserts a Google Forms link.

## 6. Screens

Header on every screen: app name, current role ("Viewing as ..."), "Switch role", language switch. A small banner says "Prototype with demo data".

Start
- S1 Start: app name and one sentence about the app, language switch, four role cards, demo data note, collapsible "For test moderators" section.

Label (on laptops a sidebar with Dashboard, Evidence packs, Learn, Learning circles, Company)
- L1 Dashboard: table of all styles with style number, name, producer, rule result, document status and next deadline. Button "New style". On small screens the table becomes cards.
- L2 New style: short form in sections with required fields marked: garment type, HS heading suggestion, fabric type (knitted or woven), materials, production steps with country and region, producer. Inline validation.
- L3 Style file: overview, rule self-check (rule, version, result with reason, legal note, link to the learn card), evidence checklist with responsible company and status, history (who, what, when, including corrections and approvals).
- L4 Request evidence: dialog with a prefilled polite message, due date and responsible company. Confirmation toast with Undo.
- L5 Evidence pack: shipment data, the checkbox "I decide to use this evidence for a duty claim. The self-check is not a legal decision.", fee information, preview with cover page, index, included documents, restricted documents listed as "Held by the exporter", rule version and history. Buttons "Print or save as PDF" (print stylesheet) and "Copy share link (demo)".
- L6 Company: profile with a verification badge (demo, for example "VAT ID checked"), team members with roles.

Producer, owner and mill (on phones a bottom navigation with at most 5 items: Tasks, Styles, Learn, Circles, Profile. For the owner the first item is Approvals.)
- P1 My tasks: starts with the next step as a large card (role-based default view). One tap on "Show full checklist" shows everything.
- P2 Request: what is needed and why in one sentence, link to the learn card, due date in Jakarta and Berlin time, the label's message as machine translation with the original below.
- P3 Upload: buttons "Take photo" (camera), "Choose file" (image or PDF) and "Use sample document". Say clearly that the file never leaves the device. Simulated progress. If the device goes offline, the progress pauses with "Waiting for connection. Your upload continues automatically."
- P4 Check fields: document preview next to or above the fields (tap to enlarge). Every field has the badge "AI · unconfirmed". The low-confidence field is highlighted with "Please check". Fields can be edited. The user confirms with the checkbox "I compared all fields with the original document". Submitting is possible only after confirming.
- P5 Who may see this document: "Producer and exporter only (the label sees only the status)" or "Also the label and its customs broker". Note that lawful customs checks remain possible. Default for the invoice and the mill statement: producer and exporter only.
- P6 Submitted: status "Waiting for owner approval" or "Shared". Returned state with the owner's comment and the button "Upload new version".
- O1 Approvals (owner): list and detail with a short summary, "Approve and share" and "Return with comment" with polite suggestion chips. Undo after approving.
- P7 Profile: company, verification badge (demo, for example "NIB checked by the community manager"), team and roles, switch "Owner approves before sharing" (on for the producer, off for the mill), language.

Shared (both layouts)
- K1 Learn cards: list and detail. Main card: knitted garments (chapter 61). Second card: alternatives for woven garments (printing as a standalone operation).
- K2 Glossary: about 15 trade and fabric terms in three languages, searchable.
- K3 Case library: two anonymised, reviewed cases with product, rule, result and rule version. Search and filter.
- K4 Learning circles: one circle "Knitwear producers West Java" with three posts: one written in Bahasa Indonesia (shown as machine translation with the original), one anonymous to other users, one answer by an FTA advisor marked "Turned into a case". Writing a post works locally with the note "Saved on this device only".

## 7. Content rules

Do not invent legal or trade facts. For learn cards, explanations and cases use only these statements from our documentation:
- "A garment can only enter the EU duty-free if it meets the product-specific CEPA rules of origin. For most garments, this depends on where the fabric was knitted or woven."
- "For most garments this means that the fabric is made (knitted or woven) and the garment is made up (cut and sewn) in Indonesia or the EU."
- "Some woven garments have alternatives, for example printing the fabric as a standalone operation with at least two further preparation or finishing steps, if non-originating materials stay within 50 % of the ex-works price. Simple logo printing is not enough."
- "The app does not make legal decisions. Under the CEPA, the Indonesian exporter confirms the origin with a statement on the invoice. The German importer then claims the lower duty and is responsible for this claim."
- Rule version label: "Rule set v0.1 (demo), based on the negotiated CEPA text, for information only until signature"

The exact legal rule text is a placeholder: "[TO BE INSERTED BY THE TEAM: exact product-specific rule for HS 6109 from CEPA Annex 3-B]". Keep all content, demo data and placeholders in data/mock-data.js, so the team can edit them in one place. List every placeholder in the README.

Microcopy:
- Polite and neutral, never blaming. Write "Document still needed", not "Missing" or "Overdue".
- No rankings and no lists of slow suppliers.
- Formal address: German "Sie", Indonesian "Anda".
- Short sentences, plain words.

## 8. Languages and formats

- Languages: English (default), German, Bahasa Indonesia. The switch shows the language names in their own language ("English", "Deutsch", "Bahasa Indonesia"), no flags. The choice is saved and sets the html lang attribute.
- No hard-coded text. Every UI string uses a string ID, for example t("dashboard.title"). Missing keys fall back to English and are listed by the "Translation check".
- All UI strings exist in all three languages. The German and Indonesian texts are drafts: mark the files with "DRAFT, needs review by a native speaker". Content (learn cards, cases, posts) is in English, plus German and Indonesian for the main learn card, the label's request message and the Indonesian forum post.
- Formats with the Intl API: de-DE (31.12.2027, 1.234,56 €), id-ID (31/12/2027, Rp1.234.567), en-GB (31/12/2027, €1,234.56).
- Deadlines show both times with clear labels, the user's own time zone first, for example "17:00 Jakarta (WIB) · 11:00 Berlin (CET)". Do not rely on Intl for the "WIB" label.
- Layouts must work with texts that are 40 % longer than English: no fixed widths on buttons and labels, text wraps.
- Machine translations always carry the label "Machine translation" and show the original below (one line on small screens, expand with one tap).

## 9. UI design guidelines

- Apply the `apple-design` skill to the whole interface: clear visual hierarchy, typography, spacing, restrained use of color and motion, consistent components. Adopt its principles, not platform-specific patterns. Many Indonesian users have Android phones, so every pattern must also feel natural on Android and on a laptop. Do not bundle SF Symbols or SF Pro font files. Keep the Lucide icons and the system font stack defined below.
- A calm, professional look that fits both countries. One brand color (for example a deep teal or indigo) plus neutral greys. Do not use the flag colors of either country as the brand. Document all colors with hex values and contrast ratios in docs/design-guidelines.md.
- Status design: always color plus icon plus text, never color alone.
  - Meets the rule and Complete: green, check icon
  - Unclear: grey-blue, question icon
  - Does not meet the rule: red, cross icon, always followed by a constructive next step ("See alternatives")
  - Document still needed: orange, not red
  - Waiting for approval: blue
  - Returned with comment: amber
- System font stack, no web fonts. Body text at least 16 px, line height about 1.5.
- Spacing on an 8 px grid, rounded corners, soft shadows, generous white space.
- Icons: the open source set Lucide, copied as inline SVG into js/icons.js with its license note. Icons always have a text label.
- Cultural adaptation (hypotheses for our test): the German desktop view is dense, with a table and the full checklist. The Indonesian mobile view shows one step per screen, large buttons and progressive disclosure. The brand stays the same, so the platform is recognizable in both countries.

## 10. UX and usability rules

- Use Nielsen's 10 usability heuristics as the design checklist. Write docs/heuristics-checklist.md that maps each heuristic to concrete places in the prototype.
- WCAG basics: text contrast at least 4.5:1, visible focus, every action reachable by keyboard, real buttons and form labels, alt texts, aria-live for toasts, respect prefers-reduced-motion.
- On phones: touch targets at least 44 × 44 px, one primary action per screen (sticky at the bottom), no horizontal scrolling.
- Feedback after every action (toast). Undo for about 6 seconds after sending a request, submitting evidence and approving.
- Error prevention: required fields, inline validation, submit disabled until the AI fields are confirmed.
- Loading, empty, success and error states for every screen.
- A first-time producer must be able to finish Task 2 in under 10 minutes without help.

## 11. Technical rules

- Plain HTML5, CSS and JavaScript. No framework, no build step, no package manager, no CDN, no external requests, no tracking.
- It must run by double-clicking index.html (file://). Therefore: no ES modules and no fetch of local files. Use classic script tags in a fixed order and one global namespace (for example window.FOC). Data and texts live in .js files.
- Hash routing (for example #/label/dashboard), so it works on file:// and on GitHub Pages.
- Mobile-first CSS with breakpoints at 768 px and 1024 px.
- The first view loads at most 500 KB in total.
- PWA basics: manifest.json with name, short name, start URL, display standalone, theme color and app icons (PNG 192 and 512 px if you can create them, otherwise SVG, note it in the README), plus an apple-touch-icon. No service worker.
- Sample documents as SVG in assets/, fictional, with a visible "DEMO" watermark.

File structure:

```
index.html
manifest.json
css/style.css
js/config.js          feedback URL and demo settings
js/icons.js
js/i18n.js
js/state.js           demo state, localStorage, reset, task presets
js/router.js
js/ui.js              shared components: header, badges, toast, dialogs
js/views/start.js
js/views/label.js
js/views/producer.js  producer, owner and mill
js/views/learn.js     learn cards, glossary, cases, circles
js/app.js             starts everything
data/mock-data.js     all demo data, content and placeholders
lang/en.js
lang/de.js
lang/id.js
assets/               app icons, sample documents
docs/design-guidelines.md
docs/task-flows.md
docs/heuristics-checklist.md
docs/screenshots/
README.md
```

## 12. Documentation

- README.md: what the prototype is, how to start it (double-click), how to publish it on GitHub Pages step by step, folder structure, how i18n, state and routing work, how to edit texts and demo data, what is real and what is simulated, what is not part of the prototype, list of all placeholders.
- docs/design-guidelines.md: tools and technology (open source, HTML5), design system (colors, typography, spacing, components, icons), adaptation per country and culture, internationalization approach, accessibility and usability rules, and which principles you took from the apple-design skill. Short and concrete.
- docs/task-flows.md: the four task flows step by step and as Mermaid diagrams.

## 13. Final checks (report the results)

- Opens by double-click in Chrome, Edge and Firefox without console errors.
- All four tasks work from start to end, also after "Reset demo" and via "Start task 1" to "Start task 4".
- At 360 × 800 and 1366 × 768, in German and in Indonesian: no horizontal scrolling, no cut-off text.
- Every action is reachable by keyboard and the focus is visible.
- Every rule result shows the legal note, every AI field its badge, every machine translation its original.
- Translation check: 0 missing keys in German and Indonesian.
- The first view loads at most 500 KB.
- If you can run a headless browser (for example Playwright), save screenshots of every screen at 360 px and 1366 px width in docs/screenshots/.
