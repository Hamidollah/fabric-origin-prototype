# 08 – Build plan, acceptance and teamwork

## 1. Iterations and dates (proposal, the team confirms)

The freeze is Sunday 29 November 2026. The interim presentation date is still open (most likely mid or late November); iteration 1 gives us screenshots for it.

| Step | Target date | Content | Who |
|---|---|---|---|
| Iteration 1 | Tue 10 Nov | Complete shared core per spec/10 (state, all actions and selectors, rules incl. consistency check, format, i18n, router, components, basic controls), S-00, L-01 to L-04 and L-03R, presets A–C, and all mobile screens of the early check (P-01 to P-07, O-01, O-02, M-01 to M-03) as plain functional placeholders. Languages: EN complete, DE for the label screens. | German builder with Claude Code |
| In parallel | until Thu 12 Nov | Indonesian team fills spec/09 (languages, terms, look and feel, communication style, hypotheses, sketches) and decides who builds the mobile screens. | Indonesian members |
| Review 1 | Thu 12 Nov | Whole team clicks through; agree on spec/09; list of changes | All |
| Iteration 2 | Mon 16 Nov | German track: L-05 to L-08, S-screens on desktop, presets D–F, time jump, P-09 logic, translation check, print layout, Should/Could items. Indonesian track: all mobile screens (P-01 to P-09, O-, M-screens, mobile S-screens) in the Indonesian design of spec/09, ID texts as decided. Priorities of spec/01 §5 if time is short. | German builder; Indonesian members (or builder following spec/09) |
| Review 2 + pilot test | Tue 17 – Wed 18 Nov | Indonesian members check the mobile side and all ID texts; German members check DE; one trial run per side; fixes | All |
| Small test (Task 9) | Thu 19 – Tue 24 Nov | Informal test with a few people, planned separately (ideas in spec/07 §5) | All |
| Fixes and documentation | Wed 25 – Sat 28 Nov | Small fixes only; screenshots, user flows and design guidelines (German and Indonesian) for Task 8; results for Task 9 | All |
| Freeze | Sun 29 Nov | No changes after this date except broken links | – |

These iterations are a small example of our process model (Task 6): build, review, adapt, test. Use the same names there.

## 2. Acceptance checklist

Each item is checked by a person (not only by Claude Code) and ticked in the pull request or in our notes.

Items marked (Should) or (Could) apply only if the feature is built (spec/01 §5).

### Iteration 1

- [ ] `index.html` opens by double-click and via GitHub Pages without console errors.
- [ ] No visible text in HTML/JS outside the i18n and content files.
- [ ] Core follows spec/10: screens change state only through actions and read other roles' data only through selectors.
- [ ] S-00 shows four personas; choosing one opens its start screen.
- [ ] L-01 in preset A: 3 styles, two separate badges each, ST-011 deadline as stacked `{timePair}`; rows open L-03R with only the fields of spec/02 §4.
- [ ] L-02 shows fixture data read-only; only the fabric plan is editable; creating with "imported/China" gives R1 with the exact rule texts, version and "Self-check, not a legal decision".
- [ ] Plan "Indonesia" → R3 and checklist E0–E3 "Still needed"; plan "Not decided yet" → R2 without checklist.
- [ ] L-04: all four items checked and not changeable; deadline interpreted as Jakarta time; conversion shown correctly in DE and EN; after sending, the fabric plan is locked.
- [ ] P-01 "Next step" by default, switch to "All tasks"; P-02 shows requester, message (EN only original), due date with WIB first, "{n} of 4 of your steps done".
- [ ] P-03: "Indonesia + own factory" → R4; "Another country" or "Outside Indonesia" → R5 with the generated reason; label sees countries but never the mill name.
- [ ] P-04/P-05: seven D1 fields AI-read and not confirmed; Continue only when all are confirmed or corrected; date corrected with a date input; leaving before submit discards the draft (no history entry).
- [ ] Consistency: editing the D1 lot or quantity to a different value gives R6 (unclear) after submission; "Withdraw and check again" lets the uploader correct it; the invoice date is not checked.
- [ ] P-06: E1 default "only our company"; preview line "Musterlabel will see …"; after submit "waiting for owner approval"; L-03 shows "Waiting for approval at the producer" without a document link.
- [ ] P-07 → E2 "Requested from the mill"; M-01 to M-03: D2 submitted with fixed visibility; mill sees no rule result.
- [ ] O-01/O-02: approve → complete; return with comment → fields reset to not confirmed, Dewi sees "Returned with a comment", confirms again, resubmits; the label sees only "In progress at the producer".
- [ ] History uses the actual values and is always in the order of the actions (time rule of spec/02 §2).
- [ ] 1366 × 768 desktop, 360 × 740 and 390 × 844 mobile: no horizontal scrolling, no cut text; phone frame on desktop; placeholders labelled "Placeholder – design by the Indonesian team".
- [ ] Reload keeps the state; Reset returns to preset A; presets A–C give exactly the states of spec/07 §3.

### Iteration 2

- [ ] Time jump: when E1–E3 become complete and the result is MEETS, the demo jumps once to 03.11.2028, H12 is added, SH-2028-031 appears on L-05 with "Waiting for the exporter".
- [ ] P-09 gate: with R5 or R6 no statement data are shown, only the note and the reason; with R4 and complete documents: E4 confirmation, prepared data, statement draft with the footnote note, "Copy text", E5 upload with fixed visibility and owner approval.
- [ ] L-06 in preset D lists the blocker "Commercial invoice with statement on origin: not received yet"; in preset E all checks pass; fee text €384.00; checkbox required.
- [ ] L-07: cover page in EN and DE, and in ID once the Indonesian team supplied the `pack.` texts; D4 included as page 3; evidence index built from visibility (happy path: E3 included, E1/E2 held by the exporter); record-keeping note; print preview without prototype bar and buttons.
- [ ] (Should) Claim date: "not yet recorded" until recorded; afterwards the retention dates 01.12.2031 (importer) and, for the producer, 03.11.2032.
- [ ] (Should) S-01 sign-in: any 6-digit code and "Use a passkey" work; presets and URL parameters skip it.
- [ ] (Should) S-02: Budi can switch owner approval for PT Contoh Garmen (applies to new submissions only); the mill setting is read-only "off".
- [ ] Learn cards LC1–LC5, cases 1–3 (case 3 "Outdated"), circles and threads 1–3 with translation blocks; (Should) glossary; (Should) posting with the anonymity switch, original only with the simulation note.
- [ ] Formats as spec/06 §7 in all used languages; time pair order by persona; separate dates when the calendar day differs.
- [ ] (Should) Translation check: 0 missing keys within the coverage of spec/06 §4; no `// REVIEW` left in the test language.
- [ ] Presets D–F give exactly the states of spec/07 §3; URL parameters are removed from the address bar after use; reload does not reset.
- [ ] (Could) Export of own records on L-03 and P-08b, without fee.
- [ ] (Could) Pseudo-locale xx: no cut text at 1366 px and 360 px.
- [ ] Keyboard on desktop: Tab/Enter/Escape; visible focus.
- [ ] Lighthouse (mobile) on P-01 and P-05: scores noted for Task 8 (no target).
- [ ] Mobile screens in the Indonesian design of spec/09, no placeholder labels left; Indonesian members confirm NFR06 (0 blaming texts).
- [ ] German members confirm all DE texts.

## 3. Publishing (GitHub Pages)

1. GitHub repository → Settings → Pages → Source "Deploy from a branch" → branch `main`, folder `/ (root)` → Save.
2. After about a minute the prototype is at `https://<account>.github.io/<repository>/`.
3. GitHub Pages on the free plan needs a public repository. Our data are fictional, so this is fine. (With the free GitHub Student Developer Pack, Pages also works for private repositories.)
4. Direct links, for example: `…/index.html?persona=producer&lang=en&preset=B` (language as decided in spec/09).
5. Before each test day: check the link on one Android phone and one iPhone.

## 4. How we work together

- The spec is the rule book. If something should change, first change the spec file (and write a line in `CHANGELOG.md`), then the code. Big changes are discussed in the WhatsApp group first.
- One German builder keeps the overview of the shared core and the desktop; the Indonesian team owns the mobile side. Changes to the shared core (state, rules, data) are agreed between both, because both sides depend on it.
- Work in small steps: one branch per change (`feature/owner-approval`), pull request, one other person clicks through and approves, then merge into `main`. `main` must always work.
- Commit messages in English, short and clear.
- Claude Code: start every session with "Read CLAUDE.md and the spec files relevant for <task>." Ask it to report against the acceptance list.
- Team members without Git: test the GitHub Pages link and write findings into the shared notes (Google Drive) with screen ID, language, device and a screenshot.

## 5. What goes into the documentation later

- **Task 8:** tools and technology (HTML5, CSS, JavaScript, GitHub, GitHub Pages, Claude Code); development guideline: shared core contract (spec/10); design guidelines: German desktop (spec/06) and Indonesian mobile (spec/09, with the reasons of the Indonesian team), plus the country table; task flows of label and producer (spec/03, spec/04) and the cross-role flowchart (spec/02 §1), with screenshots; requirement coverage: demonstrated, simulated, omitted, changed (spec/01 §7); Lighthouse and accessibility notes; AI usage box (filled by the team).
- **Task 9:** planned separately (small informal test); the prototype offers start points and direct links (spec/07).
- **Task 5:** the prototype tools and our collaboration tools (WhatsApp, Google Drive, GitHub).
- **Task 6:** the iterations of §1 as an example of the process.
