# Nielsen's 10 usability heuristics — checklist

Each heuristic mapped to concrete places in this build.

1. **Visibility of system status.** The process stepper on both home
   screens (stage, "your turn" / "with …"); two separate result badges;
   a state badge on every step and document; "5 of 7 done"; a counter
   on the Approvals tab; a toast after every action; a note on fictional data in
   every footer.
2. **Match with the real world.** Screens are named for what they hold
   (Styles, Shipments, Tasks, Approvals). Documents look like
   documents. Dates, money and time zones follow the reader's locale.
   The mill appears to the importer as the business relationship has
   it: "mill name held by the producer".
3. **User control and freedom.** Undo after sending the request;
   "Withdraw and check again"; an upload exists only after Submit; back
   link on every sub-screen; dialogs close on Escape, scrim and Cancel;
   switch account and reset from the account menu.
4. **Consistency and standards.** One set of components for both
   accounts (`js/ui.js`); the same navigation as a strip under the header or
   tab bar; one token file; the glossary's terms everywhere.
5. **Error prevention.** Required evidence cannot be unticked; Continue
   stays disabled until every field is confirmed; the pack cannot be
   created while a check is open or the confirmation is unticked; steps
   that are not yet possible are shown locked with the reason; the
   fabric plan and production data lock when later steps depend on
   them; a screen of the other account redirects to sign-in.
6. **Recognition rather than recall.** One next-step card with one
   button; every request shows the person and company behind it; the
   rule text and reason sit next to the result; the welcome page says
   where a running demo stands.
7. **Flexibility and efficiency.** Table on wide screens, cards on
   phones; suggestion chips for a return comment; copy button for the
   statement; address-bar shortcuts for the team (`?preset=`).
8. **Aesthetic and minimalist design.** One accent colour; status
   colour only in badges; one primary action per screen; learn cards,
   glossary and cases under one navigation item; details behind tabs
   and disclosures.
9. **Help with errors.** No "missing", "overdue", "failed" or
   "rejected" — "still needed", "returned with comment". A negative
   result comes with the way out. A refused action explains its
   precondition in a sentence.
10. **Help and documentation.** Five learn cards, a three-language
    glossary, a case library, learning circles; "Self-check, not a legal
    decision" wherever a result is shown; simulations are named.

## Accessibility

Contrast ≥ 4.5:1 (token table); visible focus ring; real buttons and
labels; `aria-live` toasts; menus and dialogs usable with the keyboard
alone, and the focus survives every redraw; 44 px targets; no
horizontal scrolling at 320 px; reduced motion, reduced transparency
and higher contrast each handled; status never colour alone; texts in
another language are marked with `lang`.
