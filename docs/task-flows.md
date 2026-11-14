# Task flows

The flows of the prototype, in the order the demo story runs. Two
company accounts take part: the German importer (Musterlabel GmbH) and
the Indonesian exporter (PT Contoh Garmen Bandung). The exporter's
company has two users: Dewi Lestari (export staff) and Budi Santoso
(owner). To change sides, use **Switch account** in the account menu;
`docs/demo-script.md` shows the faster way with the demo bar.

## The whole process

```mermaid
flowchart TD
  A["Importer: sign in, create style file, choose fabric plan"] --> B{"Self-check"}
  B -- "does not meet" --> C["Importer: change fabric plan"]
  C --> B
  B -- "unclear" --> D["Importer: request evidence (plan locked)"]
  D --> E["Exporter: production data"]
  E --> F{"Self-check"}
  F -- "does not meet" --> G["Exporter: check the data"]
  G --> F
  F -- "meets" --> H["Exporter: upload fabric invoice and order confirmation, ask the mill"]
  H --> I["Mill (simulated): knitting record arrives"]
  H --> J{"Owner approval on?"}
  J -- "yes" --> K{"Approve or return"}
  K -- "return with comment" --> L["Exporter: check fields again"]
  L --> K
  K -- "approve" --> M["Documents complete"]
  J -- "no" --> M
  I --> N{"Complete and consistent?"}
  M --> N
  N -- "no (R6)" --> O["Exporter: withdraw and check again"]
  O --> J
  N -- "yes" --> P["Exporter: register the shipment"]
  P --> Q["Exporter: confirm actual production, statement on origin, upload invoice"]
  Q --> R{"Importer: export check"}
  R -- "open points" --> Q
  R -- "ok" --> S["Importer: confirm duty-claim use, evidence pack"]
  S --> T["Importer: record claim date"]
```

## Flow 1 — Importer checks a style and requests evidence

1. **Welcome → Sign in** as Musterlabel GmbH.
2. **Styles**: the next-step card says "Check a new style".
3. **New style file**: everything fixed except the fabric plan
   (prefilled: imported fabric, China). The €150 case fee is stated
   before the click.
4. **Style file**: *does not meet the rule*, with the reason and the
   quoted CEPA rule. Change the fabric plan to "knitted in Indonesia"
   → *unclear*.
5. **Request evidence**: the four items cannot be unticked; the
   deadline is read as Jakarta time and shown in both zones; the message
   goes out with its language. Undo is available for a few seconds.
6. The stepper moves to stage 2; the screen says the exporter has the
   turn and offers the account switch.

## Flow 2 — Exporter collects the evidence

1. **Sign in** as PT Contoh Garmen Bandung. **Tasks** shows the request,
   the next step and all seven steps.
2. **Production data**: two questions; saving runs the self-check →
   *meets the rule*.
3. **Fabric invoice**: document → check fields → visibility. Every
   field is "AI-read · not confirmed" until confirmed. **The invoice
   date is read wrongly on purpose** (17/09 instead of 11/09) and
   nothing points at it; there is no "confirm all".
4. **Knitting record**: ask the mill. Its answer arrives automatically
   after a few seconds.
5. **Production order confirmation**: same three steps, shared with the
   importer by default.
6. Dewi's screen now says "Waiting for Bapak Budi": she cannot approve
   her own documents.

## Flow 2b — The owner approves

1. **Sign in** as PT Contoh Garmen Bandung and choose Budi Santoso
   (owner). His start screen is **Approvals**, a list only he sees.
2. Open a document: the image, the confirmed fields (corrected ones
   marked), who will see it.
3. **Approve**, or **Return with a comment** (suggestions one tap
   away). A returned document becomes Dewi's next step; the importer
   never sees that it was returned.

Leaving the upload before Submit discards it.

## Flow 3 — Exporter ships

1. **Register the shipment** — available when all documents are
   complete and the self-check says "meets the rule". The story moves
   to 3 November 2028.
2. **Confirm actual production** (E4).
3. **Statement on origin**: the prepared data and the CEPA Annex 3-C
   text as a draft, with "Copy text".
4. **Commercial invoice** (E5): upload, approve.

If the self-check stops showing "meets the rule", this screen closes
again on its own.

## Flow 4 — Importer prepares the duty claim

1. **Overview**: the state in one sentence, the order with "Ready for
   customs?" (what the broker needs, whose turn it is) and "What is at
   stake" (duty against fees).
2. **Export check**: what must be true; open points in neutral words.
3. **Confirm**: fee (1 % of €38,400.00 = €384.00) and the required
   confirmation that the importer is responsible for the claim.
4. **Evidence pack**: cover, product and rule, commercial invoice,
   evidence index (restricted documents listed as held by the
   exporter), history, record keeping. Print or share.
5. **Record the claim date** → retention until 01/12/2031.

## Flow 5 — Learning and asking

1. **Learn → Courses**: read two learn cards, answer three questions;
   a wrong answer gets the explanation and the card to read.
2. A **?** next to a step opens the learn card that explains it.
3. **Learning circles**: one list of all threads, filter by circle;
   **Ask or share** starts a question or an experience; a reply can be
   marked helpful; an advisor's good answer is suggested for the case
   library.

## Questions for a test

- What is the difference between the two results?
- Who makes out the statement on origin?
- Who can see the fabric invoice?
- Does "complete" mean customs will accept the claim?
