# Nielsen's 10 usability heuristics — checklist

Each heuristic mapped to concrete places in this build, used as the
design checklist while building and as the review checklist afterwards.

## 1. Visibility of system status

- The rule self-check and the document status are two separate badges,
  each with colour, icon and text, rendered together by
  `FOC.ui.resultCards()` so they cannot drift apart or be merged into a
  single "OK".
- Every evidence item shows its own state everywhere it appears
  (`FOC.ui.itemBadge`), in the wording of whoever is reading.
- The producer's request screen counts the steps: "2 of 4 of your steps
  done" (`FOC.rules.producerProgress`).
- Reading a document is visibly simulated for ~1.5 s before the fields
  appear, so the "AI-read · not confirmed" badges have a cause.
- Every completed action produces a toast through an `aria-live` region.
- The dark prototype bar states, on every screen, that this is a
  prototype with fictional data.

## 2. Match between the system and the real world

- The glossary (S-05) is the vocabulary the whole app uses, in three
  languages, and no screen uses a synonym for a term it defines.
- The mill appears to the label the way the business relationship
  actually works — "Indonesia (mill name held by the producer)" — not as
  an anonymised identifier.
- Documents look like documents: four A4-shaped SVGs with the issuing
  company's letterhead, a stamp box and a "CONTOH / DEMO" watermark.
- Dates, times, numbers and money use each reader's own locale, and a
  deadline shows both Jakarta and Berlin time with the reader's own zone
  first.

## 3. User control and freedom

- Undo stays available for about six seconds after sending the evidence
  request.
- "Withdraw and check again" lets the company that uploaded a document
  take it back, re-check the fields and resubmit — this is how a
  consistency problem (R6) can always be fixed.
- An upload exists only after Submit. Leaving the flow or switching
  persona discards the draft and leaves the item untouched.
- Every dialog closes on Escape, on the scrim, and on Cancel, and
  returns focus to whatever opened it.
- The owner can return a document with a comment instead of being forced
  to approve or do nothing.

## 4. Consistency and standards

- One set of components in `js/ui.js` (badge, card, dialog, toast,
  translated text, person card, time pair) produces every screen on both
  sides, with neutral class names so each side can style them its own
  way.
- One route table (`#/{persona}/{screen}`), so the shared screens work
  identically for all four personas.
- One token file for colour, spacing, radius and shadow.
- Terminology is fixed by the brief's glossary, in all three languages.

## 5. Error prevention

- The required evidence items in the request dialog cannot be unticked:
  they follow from the rule, so a request that could never produce a
  positive self-check cannot be sent.
- Submit stays disabled until every AI-read field has been confirmed or
  corrected.
- "Create evidence pack" stays disabled until the confirmation checkbox
  is ticked, and the whole step is unreachable while the export check
  reports a blocker.
- The fabric plan locks once the request is out, so the evidence being
  collected cannot stop matching the plan it was collected for.
- Production data lock once the actual production is confirmed.
- A deadline typed in a form is always read as Jakarta time, so a German
  user cannot accidentally set a deadline in their own zone.
- Out-of-scope controls are shown disabled with a plain note rather than
  silently doing nothing.

## 6. Recognition rather than recall

- The producer's default view is one card: the next step, with the
  requester's name, company and role on it.
- Every request shows who is asking (`FOC.ui.personCard`), not just a
  company.
- The style file keeps the rule text, the rule version and the reason on
  the same screen as the result, so nobody has to remember why.
- The evidence pack's index lists every item, including the ones the
  label cannot open, with the reason it cannot.
- The glossary and the learn cards are reachable from the main
  navigation of every persona.

## 7. Flexibility and efficiency of use

- "Next step" and "All tasks" are one tap apart; the choice is
  remembered.
- Direct links carry persona, language and start point
  (`?persona=producer&lang=en&preset=B`), so a teammate or a test
  participant can be sent straight to one situation.
- Alt+P opens the prototype controls from anywhere.
- The label's dashboard is dense on purpose: the whole table and the
  full checklist at once, which is what a sourcing manager at a desk
  wants.
- "Copy text" on the statement on origin, with a visible fallback if the
  clipboard is blocked.

## 8. Aesthetic and minimalist design

- One brand colour; status colour appears only in badges, never as a
  full-width banner — a negative result is information, not an alarm.
- The mobile side shows one task per screen with one primary action.
- The glossary screen has three language columns and nothing else: it
  answers "what do we call this?", not "what does it mean?".
- Legal text appears where it is needed (next to a result, on the
  exporter data, on the pack) and nowhere else.

## 9. Help users recognise, diagnose and recover from errors

- The wording rules forbid *missing*, *overdue*, *failed*, *late*,
  *error*, *warning* and *rejected*. The app says "still needed", "due
  on", "not yet", "returned with comment".
- A negative rule result is always followed by what can be done about
  it: a learn card and the way to change the fabric plan.
- The export check lists blockers as facts about the shipment, never as
  somebody's fault: "Commercial invoice with statement on origin: not
  received yet."
- An action that cannot run returns a plain sentence explaining the
  precondition (`js/actions.js` returns an i18n key, never a code).
- A returned document arrives with the owner's comment attached and a
  direct route back into the field check.

## 10. Help and documentation

- Five learn cards, each with the rule in plain words, an example, the
  source and the rule version.
- A case library of three anonymised cases, one deliberately marked
  outdated with a banner telling the reader not to use it.
- Three learning circles with threads in Bahasa Indonesia, German and
  English, each post shown as a translation with its original.
- "Self-check, not a legal decision" appears next to every rule result,
  on the exporter data, in the export confirmation and on the evidence
  pack.

## Accessibility pass (WCAG basics)

| Check | Where |
|---|---|
| Text contrast ≥ 4.5:1 | token table in `docs/design-guidelines.md` |
| Visible focus | 3px ring, 2px offset, on every focusable element |
| Keyboard reachable | real buttons and links throughout; table rows respond to Enter and Space |
| Labels | every input has a `<label>`; icon-only buttons carry `aria-label` |
| Live regions | toasts in `aria-live="polite"` |
| Dialogs | focus moves to the title, returns to the opener, Escape closes |
| Touch targets | ≥ 44 × 44px on mobile |
| Reduced motion | `prefers-reduced-motion` respected |
| No horizontal scrolling | verified at 360px and 1366px, in English, German and the pseudo-locale |
| Colour never alone | every status carries an icon and a word |
