# 03 – Screens of the German label (desktop)

Persona: Anna Becker, Musterlabel GmbH. Languages: EN and DE. Design: spec/06. Dates and times only through format.js: `{timePair}` = two-zone format with Berlin first (spec/06 §7), `{date}` = local date.

## App shell (all L-screens)

- Top bar: "Fabric Origin Check", company "Musterlabel GmbH" with "Verified" badge, user "Anna Becker" (initials avatar), language switch EN | DE.
- Left navigation: Styles, Shipments, Learn (learn cards, glossary), Case library, Learning circles, Company.
- Main area max. 1280 px; no horizontal scrolling at 1366 × 768. Below 1024 px: hint "This view is made for desktop screens", still usable.

## L-01 Styles dashboard (start screen)

1. Title "Styles"; primary button "New style file" (disabled with "(already created)" once ST-2028-014 exists; the prototype has one demo style).
2. Counters: Styles · Meets the rule · Unclear · Does not meet the rule · Open evidence items (definition spec/02 §8).
3. Filter chips: All · Meets the rule · Unclear · Does not meet the rule · Documents still needed.
4. Table: Style (name, ID) | HS | Producer | Rule self-check | Documents | Next deadline | Last update. "Next deadline" = `{timePair}` in two lines (stacked); "–" if nothing is open. ST-2028-014 opens L-03; the other rows open L-03R.
5. Note: "Self-check, not a legal decision. The importer is responsible for the duty claim."

In preset A, ST-2028-014 does not exist.

## L-02 New style file

Read-only summary block (fixture data, spec/02 §5): name, garment type, HS 6109 10 / CN 6109 10 00 with "Duty without CEPA preference: 12 %. With CEPA preference: 0 %. Please confirm the code with your customs broker.", material, producer, order. Small note: "In the prototype these data are fixed."

Editable: **Fabric plan** (radio, spec/02 §5; prefill `imported` / China) with helper text "Where the fabric is knitted decides the result for knitted garments."

Fee box: "A new style case costs €150. It is charged once, whatever the result."

Button "Create style file and run self-check" → creates ST-2028-014, H1, H2, opens L-03.

## L-03 Style file (ST-2028-014)

Header: name, ID, HS 6109 10, producer, "Created {date} by Anna Becker".

Two result cards (never merged):
1. **Rule self-check:** badge, reason generated from the data (spec/02 §7; label versions), "Rule: CEPA Annex 3-B, Chapter 61 – knitting and making-up (including cutting)", "Rule text: negotiated text of 2025 (demo) · rule set R61-CS v0.1", "Self-check, not a legal decision".
2. **Documents:** badge (spec/02 §8), E1–E3 with label texts, link "Open evidence checklist".

Tabs: Overview | Rule | Evidence checklist | History.
- **Overview:** fixture data, fabric plan (with "locked" note after the request), duty 12 % / 0 %, "Case fee €150 recorded", shipment link once SH-2028-031 exists.
- **Rule:** product type, exact rule texts, plain-language text, knitted-to-shape rule "Not applicable", links to LC1 and LC2.
- **Evidence checklist:** E0–E3: Item | Provided by | Status (label text) | Document. E0 text generated from data, e.g. "Knitting: Indonesia (mill name held by the producer). Cutting and sewing: Indonesia (PT Contoh Garmen Bandung)". "View" only for complete documents visible to the label (image + confirmed fields, read-only); otherwise lock icon "Held by the producer" or "–".
- **History:** label view of spec/02 §13, newest first.
- Button "Export my records" (Could): printable list of the style's history and the documents visible to the label, with the note "Free of charge. Also possible when the result is negative or unclear."

Actions:

| State | Shown |
|---|---|
| Plan `imported`, does not meet | Box "How can this style meet the rule?" with link to LC2, button "Change fabric plan" (dialog with the plan radio) |
| Plan `undecided` | Button "Change fabric plan"; no checklist |
| Plan `indonesia`, no request yet | Primary "Request production data and evidence" (L-04), secondary "Change fabric plan" |
| Request sent (plan locked) | "Request sent to Dewi Lestari (PT Contoh Garmen Bandung) on {date} · due {timePair}"; button "Send a reminder" → dialog "In the real app, a reminder goes to Dewi only during her working hours (08:00–20:00 WIB, not on public holidays)." [OK] |
| Does not meet after production data (R5) | Box "The producer's data do not meet the rule. Options: ask the producer whether the data are correct, or decide not to claim the CEPA preference for this style." (no extra function; learn card link LC2) |
| Unclear R6 | "The documents do not match yet. The producer is checking." |
| Meets and complete | "Ready for a shipment" + link to L-05 (once the shipment exists) |

## L-03R Compact read-only style view (ST-2028-009, -011, -012)

Shows only: name, ID, HS, producer, rule self-check badge, documents badge, rule name (spec/02 §4), reason text, last update, note "Read-only demo style". No tabs, no checklist, no history.

## L-04 Request evidence (dialog)

- Recipient: Dewi Lestari, PT Contoh Garmen Bandung.
- Required items, shown checked and **not changeable** ("Required for this rule"): Production data (E0) · Fabric purchase invoice (E1) · Knitting record of the fabric lot (E2, "your producer asks its mill") · Production order confirmation (E3).
- Deadline: date and time fields, prefilled Fri 15.09.2028, 17:00, **always interpreted as Jakarta time (WIB)**, independent of the device time zone. Under the fields: "= {timePair}".
- Message (editable), prefilled EN: "Dear Ibu Dewi, for our new Basic Tee we would like to check the CEPA rule of origin. Could you please add the production data and the documents listed in this request? Thank you very much! Best regards, Anna Becker"
  Prefilled DE: "Liebe Ibu Dewi, für unser neues Basic Tee möchten wir die CEPA-Ursprungsregel prüfen. Könnten Sie bitte die Produktionsdaten und die in dieser Anfrage genannten Dokumente ergänzen? Vielen Dank! Viele Grüße, Anna Becker"
- Hint: "Dewi reads the app in Bahasa Indonesia. She sees a machine translation and your original text."
- Tip: "Many Indonesians use one name or are addressed by their first name with 'Ibu' (Ms) or 'Bapak' (Mr)."
- "Send request" / "Cancel". On send: H4, plan locked, toast "Request sent to Dewi Lestari". The message is stored with its text and its language (spec/06 §5).

## L-05 Shipments

- Summary row SH-2028-024 – Polo shirt – "Use for a duty claim confirmed {18.08.2028}" – invoice value €25,600.00 – fee €256.00 (no pack view).
- SH-2028-031 (exists from the time jump or preset D): Basic Tee, 6,000 pcs, invoice CGB/EXP/2028/118 of {03.11.2028}, €38,400.00. Status:
  - if the rule result is not MEETS: "Self-check: {result} – no evidence pack possible" – button "Check readiness"
  - "Waiting for the exporter" (MEETS, but E4 or E5 not complete) – button "Check readiness" (L-06 shows the blockers)
  - "Ready for evidence pack" – button "Create evidence pack" (L-06)
  - "Evidence pack created" – "View pack" (L-07); claim date "not yet recorded" with button "Record claim date" (Should; spec/02 §12) or the recorded date with the retention note.

## L-06 Create evidence pack (UC7)

Step 1 – Check (checklist with icons; texts in the label version):
- Rule self-check: meets the rule.
- Evidence E1–E3 complete.
- Actual production confirmed by the exporter (E4).
- Commercial invoice with statement on origin received (E5).
- Rule version unchanged since the self-check.

Unfulfilled items are listed as blockers in neutral words ("Commercial invoice with statement on origin: not received yet.", "Fabric purchase invoice: waiting for approval at the producer."). "Continue" is disabled.

Step 2 – Confirm:
- Summary: shipment, invoice with "Statement on origin: on commercial invoice CGB/EXP/2028/118 (made out by the exporter)", value, style.
- Fee box: "Fee for this shipment: 1 % of €38,400.00 = €384.00 (at most €1,500 per shipment). It is charged once. Exporting the same pack again is free."
- Required checkbox: "We will use this evidence for a duty claim. The self-check is not a legal decision; as importer we are responsible for the claim."
- "Create evidence pack" → H15, status "Evidence pack created", L-07.

## L-07 Evidence pack (printable)

Above the page (not printed): "Language of the cover page: EN | DE | ID" (NFR01; following pages in the interface language), "Print / save as PDF", "Share with customs broker".

1. Cover: "Evidence pack – CEPA origin, EU–Indonesia" · shipment · importer · exporter · invoice number, date, value · "Statement on origin: on the commercial invoice (included, page 3)" · created {date} by Anna Becker · claim date (or "not yet recorded") · "Self-check, not a legal decision. Prepared for the importer and its customs broker."
2. Product and rule: ST-2028-014, CN 6109 10 00, rule R61-CS with exact text, result, reason, rule source.
3. Commercial invoice with the statement on origin (D4 image and confirmed fields).
4. Evidence index, built from the visibility rules (spec/02 §8): E0 (countries; mill per {knittingText}), E4 (actual production confirmed on {date}); E1–E3 each "Included" (image and confirmed fields) if visible to the label, otherwise "Held by the exporter. The exporter can share it with authorised recipients, for example customs on request." Happy path: E3 included, E1 and E2 held.
5. History (label view, Berlin time).
6. Record keeping: "The importer keeps the statement on origin at least three years from the claim (CEPA Art. 3.22; national law may require longer). We recommend keeping this pack for the same time." Plus the retention date if the claim date is recorded.

"Share with customs broker" → dialog "Secure link for Thomas Krüger (Beispiel Zollservice GmbH), valid 30 days", fake link `https://share.example/pack/SH-2028-031`, note "In the prototype the link does not work."

## L-08 Company (label)

Screen S-02 (spec/05) in the label's view; log ID `L-08`.

## Label user flows (task flows for Task 8)

1. Check a new style: L-01 → L-02 → L-03 (does not meet) → LC2 → change fabric plan → L-03 (unclear).
2. Request evidence: L-03 → L-04 → L-03 (request sent, plan locked).
3. Follow progress: L-01 → L-03 → evidence checklist.
4. Prepare the duty claim: L-05 → L-06 (check, maybe blockers) → confirm → L-07 → share → record claim date.
The decisions and hand-overs between the roles are in the flowchart of spec/02 §1.
