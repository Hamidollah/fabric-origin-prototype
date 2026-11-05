# 04 – Screens of producer, owner and fabric mill (mobile): functions, structure, logic

Personas: Dewi Lestari (producer staff), Budi Santoso (owner), Rina Wulandari (fabric mill). Languages: Bahasa Indonesia and English (final choice: Indonesian team, spec/09). `{timePair}` = two-zone format with WIB first (spec/06 §7).

## What is fixed and what is free

**Fixed** (from the case study; needed so that flows, presets and tests work):
- The screens and their purpose (IDs below), the information each screen must show, the actions it must offer, and the flows at the end of this file.
- The logic of spec/02: rule result and document status separate; states and visibility (§8); owner approval and return; AI-read fields count only after confirmation, without a warning on the wrong date; drafts are discarded if not submitted; the mill never sees the rule result or the label's data; P-09 only with a positive self-check; "Self-check, not a legal decision"; the English statement text (CEPA Annex 3-C).
- Requirements of Task 3b: machine translation with the original (NFR02), local formats and both time zones with WIB first (NFR04), polite and neutral messages, no ranking, reminders only to the responsible person (NFR06), "Next step" view with a switch to all tasks (NFR07), status with icon and text, text contrast ≥ 4.5:1, touch targets ≥ 44 px.
- Technology: the shared core contract (spec/10); works at 360 and 390 px width.

**Free** (Indonesian team, spec/09): colours, fonts, icons, layout, navigation pattern, amount of information per screen, wording, forms of address, Indonesian terms, how the cultural adaptations are shown. All button texts and sentences in this file are English working texts or proposals. Changes to "fixed" parts are decided by the whole team (README).

On a phone the mobile view uses the full screen; on a desktop browser it is shown in a centred phone frame of 390 × 844 px.

## Mobile shell (proposal)

- Top bar: back arrow, title, language switch, initials avatar (opens S-02).
- Bottom navigation: producer Tasks · Styles · Learn · Circles; owner Approvals · Tasks · Learn · Circles; mill Tasks · Learn · Circles.
- One main action per screen. Every request shows who asks (avatar, name, company, role).

## Producer – Dewi Lestari

### P-01 Tasks (start screen)

Two views: **Next step** (default) and **All tasks** (NFR07).
- Next step: one card, the most urgent open item. Priority: returned document > open request steps (E0, E1, E3, then asking the mill) > shipment steps (E4, E5 on P-09). Example: "Request from Anna Becker (Musterlabel GmbH) · Basic Tee · production data and 3 documents · due {timePair}" → "Start". Nothing open: "You have no open tasks. Thank you!"
- All tasks: all open and finished items grouped by style, producer texts of spec/02 §8.
- Returned document: "Returned with a comment from Bapak Budi" + comment → opens P-05 for this document.

### P-02 Request detail

1. Requester: Anna Becker · Musterlabel GmbH · Sourcing manager.
2. Message as translated-text block (spec/06 §5). Proposed ID translation of the unchanged EN or DE prefill (the Indonesian team may change it): "Ibu Dewi yang terhormat, untuk Basic Tee baru kami, kami ingin memeriksa ketentuan asal barang CEPA. Mohon tambahkan data produksi dan dokumen yang tercantum dalam permintaan ini. Terima kasih banyak! Salam hormat, Anna Becker". An EN reader of the DE prefill sees the EN prefill as translation.
3. Due: `{timePair}`.
4. Steps with progress "{n} of 4 of your steps done" (counting spec/02 §8): E0 "Enter data" (P-03) · E1 "Upload" (P-04) · E2 "Ask your mill" (P-07) · E3 "Upload" (P-04). Each with its state.

### P-03 Production data (E0, planned)

1. "Where is the fabric knitted?" – Indonesia · Another country · (disabled) "In the EU – not checked in the prototype".
   If Indonesia: "Which mill?" – "PT Contoh Rajut Majalaya (verified)"; disabled "Add a new mill (not in prototype)".
2. "Where is the garment cut and sewn?" – In our factory in Bandung (Indonesia) · Outside Indonesia · (disabled) "At another company in Indonesia – not in prototype".
3. Info with lock icon: "Musterlabel sees the countries, not the name of your mill."
4. "Save" → result screen with both badges and the reason **generated from the saved data** (R4, R5 or R6). Next suggested step accordingly. H5.

E0 can be opened again and changed until E4 is confirmed (spec/02 §8).

### P-04 Upload (E1, E3, E5)

1. Sheet "Add document": "Take a photo" / "Choose a file" → both open "Choose a demo document" with only the document of this item. Note "Prototype: demo documents only."
2. Preview, then "Reading the document … (AI)" for about 1.5 seconds → P-05.

### P-05 Confirm the fields

- Banner: "Please compare each field with the document. Only confirmed fields count."
- Thumbnail; tap → full screen with zoom.
- Field rows: name, value, mark "AI-read · not confirmed"; actions "Confirm" and "Edit". Edit: text input, date input for dates, select for location countries (Indonesia / other country), number input for quantities. Then "Corrected by you" or "Confirmed by you".
- "{n} of {total} confirmed"; "Continue" only when all fields are confirmed or corrected.
- No warning for the wrong date. Consistency problems (spec/02 §7) are not shown here; they appear later as "unclear" with the reason.
- Leaving before submit discards the draft (spec/02 §8).

### P-06 Who can see this document?

- E1 and E3: options "Only PT Contoh Garmen Bandung (our company)" / "PT Contoh Garmen Bandung and Musterlabel GmbH" (defaults spec/02 §8). E5: fixed "PT Contoh Garmen Bandung and Musterlabel GmbH" (shown as information).
- Preview line "Musterlabel will see: …" (e.g. "Fabric purchase invoice – complete – held by you" or "the document with all fields").
- Explanation: "If customs needs the document later, you can share it yourself, or the request comes to you through the Indonesian authorities (CEPA Art. 3.25)."
- "Submit" → owner approval on: "Sent to Bapak Budi for approval. Thank you!"; off: "Thank you. The document is complete." H6 / H8 / H14.

### P-07 Ask your mill (E2)

- Mill PT Contoh Rajut Majalaya (verified), contact Rina Wulandari; item "Knitting record for fabric lot RJ-2028-0906 (single jersey, 1,250 kg)"; deadline Thu 14.09.2028, 17:00 WIB as `{timePair}`.
- Message (ID original, editable; proposal): "Ibu Rina, mohon unggah laporan produksi rajut untuk kain single jersey lot RJ-2028-0906 (1.250 kg) pesanan kami. Terima kasih banyak. Salam, Dewi". EN translation for EN readers (only if unchanged): "Ibu Rina, please upload the knitting record for the single jersey fabric, lot RJ-2028-0906 (1,250 kg), of our order. Thank you very much. Regards, Dewi". If changed: original only with the simulation note.
- Info: "The mill's document is visible only to your company and the mill."
- "Send request" → E2 `requested`, H7.

### P-08a Styles (list) and P-08b Style detail

- P-08a: ST-2028-009, -012, -014 with both badges.
- P-08b for ST-2028-014: rule card (badge, reason with mill name, rule in plain words, version, "Self-check, not a legal decision"), steps E0–E5 with producer states, "Withdraw and check again" on submitted documents (spec/02 §8), "Export my records" (Could, as on L-03). Other styles: compact read-only (like L-03R).

### P-09 Shipment SH-2028-031: actual production and statement on origin

Visible from the time jump or preset D. Content and gate exactly as spec/02 §11:
1. Gate: if not (MEETS and E1–E3 complete) → only the note "not available" with the current reason.
2. E4 "Confirm actual production" (Yes, completed as planned / No, something changed).
3. Prepared data and the statement **draft** with the footnote note and "Copy text" (clipboard in try/catch; fallback "Please select the text and copy it.").
4. E5 "Upload the commercial invoice with your statement" (P-04 → P-05 → P-06 with fixed visibility).
5. Notices: "You make out and sign the statement on origin on your invoice and you are responsible for it. The app only prepares the data." · "Keep your records at least until 03.11.2032 (4 years from the statement, CEPA Art. 3.22; national law may require longer). In the real app they stay stored; in this prototype only in your browser."

## Owner – Budi Santoso

### O-01 Approvals (start screen)

"Your approval is needed" and the count. Cards: document, style, "Submitted by Dewi Lestari, {date time WIB}", visibility. Info "Only you see this list." Nothing pending: "No documents are waiting for your approval. Thank you!"

### O-03 Company tasks

The owner's "Tasks" tab: the company's task list like P-01 "All tasks", read-only.

### O-02 Approval detail

Thumbnail, confirmed fields (corrected fields marked "Corrected by Dewi"), "Who will see it", "Used for: Basic Tee for Musterlabel GmbH". Actions "Approve" and "Return with a comment" (textarea; placeholder "For example: please check the invoice date."). The comment is stored with its language and shown to Dewi with the translated-text rule of spec/06 §5 (original only plus the simulation note if her language differs). Effects: spec/02 §8. After the last approval: "Thank you, Bapak Budi. The documents are approved." H10.

## Fabric mill – Rina Wulandari

### M-01 Tasks (start screen)

Next step card: "Request from Dewi Lestari (PT Contoh Garmen Bandung) · knitting record for fabric lot RJ-2028-0906 · due {timePair}" with the message. "Upload document". Before the request: "You have no open tasks. Thank you!"

### M-02 Upload and confirm

P-04/P-05 with D2 (all fields correct). After submitting, Rina can use "Withdraw and check again" (spec/02 §8), for example after a task "Please check the knitting record again". Visibility fixed: "Visible to: PT Contoh Garmen Bandung (your customer). Further sharing needs your consent (not part of the prototype)." No owner approval (fixed off). Submit → H9, E2 `complete`.

### M-03 Done

"Thank you, Ibu Rina. PT Contoh Garmen Bandung has received the knitting record." The mill never sees the rule result or the label's data.

## Mobile user flows (task flows for Task 8)

1. Producer answers a request: P-01 → P-02 → P-03 → P-04 → P-05 → P-06 → P-02 (again for E3) → P-07.
2. Owner decides: O-01 → O-02 → (approve) O-01 / (return) → producer P-01 → P-05 → P-06 → O-01. Company tasks: O-03.
3. Mill uploads: M-01 → M-02 → M-03.
4. Exporter at shipment: P-01 → P-09 (E4 → statement draft → E5) → owner O-02.
Decisions and hand-overs between roles: flowchart in spec/02 §1.
