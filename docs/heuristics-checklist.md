# Nielsen's 10 usability heuristics - checklist

Each heuristic mapped to concrete places in the prototype, used as a
design checklist while building (spec section 10).

## 1. Visibility of system status

- Every rule result and document status is its own badge: color + icon
  + text, always visible, never a hidden state (`js/ui.js` `badge()`,
  used on L1 Dashboard, L3 Style file, P1-P6, O1).
- Upload shows a real progress bar (`js/views/producer.js`
  `startUploadSimulation`), and pauses with an explicit message if the
  device goes offline, resuming automatically when it's back.
- Every action gets a toast (`FOC.ui.toast`): style created, evidence
  requested, submitted, approved, returned, link copied.
- The header always shows "Viewing as ..." so the current role is
  never ambiguous mid-task.

## 2. Match between system and the real world

- Microcopy avoids system jargon: "Document still needed" instead of
  "Missing" or "404", "Self-check, not a legal decision" instead of a
  raw boolean, plain-language field names (spec section 7).
- The mill is shown to the label exactly as the business relationship
  works in real life - "Mill A (identity confidential)" - never a
  database ID.
- Dates and currency use each user's own local format (`de-DE`,
  `id-ID`, `en-GB`) and deadlines show the user's own time zone first.

## 3. User control and freedom

- Undo (about 6 seconds) after sending an evidence request, submitting
  evidence, and approving (`FOC.config.undoWindowMs`, used in
  `js/views/label.js` and `js/views/producer.js`).
- "Reset demo" and "Cancel" are always available from the start
  screen's moderator panel and every dialog.
- The owner can always "Return with comment" instead of being forced
  to approve - a correction path is always one tap away.
- Back links (`chevronLeft` + "Back") on every drill-down screen
  (Learn card, Glossary, Case library, Case detail).

## 4. Consistency and standards

- One shared header, one shared dialog, one shared toast, one shared
  badge component (`js/ui.js`) used by every screen - nothing is a
  one-off.
- The same evidence-checklist data model and the same three evidence
  types (production record, fabric invoice, mill statement) are used
  for every style, with no special-cased screens per style.
- The same visibility choice ("Producer and exporter only" /
  "Also the label and its customs broker") appears with identical
  wording everywhere it's shown (P5, L3's checklist, the evidence
  pack's included/restricted lists).

## 5. Error prevention

- Required fields are marked, and the New style form validates inline
  on submit with a specific message per field, focusing the first
  invalid field rather than a generic banner (`js/views/label.js`
  `validateNewStyle`).
- Submitting evidence is impossible until the "I compared all fields
  with the original document" checkbox is checked (P4) - the confirm
  button stays disabled, not just warned against.
- The evidence pack's print/copy actions stay disabled until the duty
  claim checkbox is checked, so nobody can act on a pack they haven't
  explicitly decided to use.
- "Reset demo" uses a custom confirmation dialog rather than a
  one-click destructive action.

## 6. Recognition rather than recall

- P1 "My tasks" shows the single next step as a big card instead of
  asking the user to remember what's outstanding across every style.
- The HS heading suggestion is pre-filled from the chosen garment type,
  so the user doesn't need to already know the code.
- Every AI-read field shows its original value pre-filled (not a blank
  field to retype), with the document preview right above it to check
  against.
- The visibility and due-date choices show their current/default value
  rather than a blank control.

## 7. Flexibility and efficiency of use

- Moderator shortcuts ("Start task 1" - "4") skip straight to each
  task's starting state for a usability test, instead of replaying
  every prior step by hand.
- "Use sample document" is a one-tap shortcut around taking a real
  photo, for testing or when a real document isn't at hand.
- Glossary and case library both support search, and cases also
  support filtering by result, for a user who already knows roughly
  what they're looking for.

## 8. Aesthetic and minimalist design

- One brand color, neutral greys, generous white space, 8px spacing
  grid (`docs/design-guidelines.md` section 5) - no decorative noise.
- Each phone screen shows exactly one primary action, fixed at the
  bottom, rather than a wall of buttons (spec section 10).
- Progressive disclosure: the full evidence checklist and the full
  history are both tucked behind a "Show full checklist" / scroll,
  not shown by default alongside the one thing that matters right now.

## 9. Help users recognize, diagnose, and recover from errors

- Inline, field-level validation messages instead of a popup or a
  silent failure (New style form).
- The low-confidence AI field is visually highlighted and labelled
  "Please check", not just left for the user to notice on their own.
- A returned document always carries the owner's actual comment, not
  just a "returned" status - the merchandiser knows exactly what to
  fix before re-uploading.
- localStorage access is wrapped in try/catch; if it's unavailable,
  the start screen shows a plain-language notice instead of the app
  silently failing to save.

## 10. Help and documentation

- Every rule result carries its one-sentence reason, its rule version,
  and the fixed legal note inline - help is attached to the moment it's
  needed, not in a separate manual.
- Learn cards are linked directly from the rule self-check panel
  ("Learn more about this rule") and from the "does not meet the rule"
  state ("See alternatives"), not just reachable from a generic menu.
- The Glossary explains domain terms (CEPA, rules of origin, ex-works
  price, ...) in place, in the user's own language.
- "Give feedback" is reachable from the header on every screen and
  from each task's natural completion screen, per spec section 5.
