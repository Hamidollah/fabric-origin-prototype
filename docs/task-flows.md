# Task flows

The flows the prototype supports, in the order the demo story runs them.
Screen IDs follow the team brief (`07_Prototype`, spec/03 and spec/04).

Every flow can be reached in one click from the prototype control panel
(the dark bar at the top → **Controls** → **Start point**), so none of
them has to be reached by replaying the earlier ones.

| Start point | Demo today | Opens |
|---|---|---|
| A | Mon 04.09.2028 | the label's dashboard, before the style file exists |
| B | Mon 04.09.2028 | the producer, request just received |
| C | Wed 13.09.2028 | the owner, two documents waiting |
| D | Fri 03.11.2028 | the exporter at the shipment |
| E | Fri 03.11.2028 | the label, ready to build the evidence pack |
| F | Mon 06.11.2028 | the label, pack created, claim date open |

## The chain across all four roles

```mermaid
flowchart TD
  A["Label: create style file, choose fabric plan"] --> B{"Self-check"}
  B -- "does not meet" --> C["Label: change fabric plan (or no duty claim)"]
  C --> B
  B -- "unclear" --> D["Label: send request (plan locked)"]
  D --> E["Producer: planned production data E0"]
  E --> F{"Self-check"}
  F -- "does not meet" --> G["Producer corrects E0, or label decides: no duty claim"]
  F -- "meets" --> H["Producer: upload E1 and E3, ask mill for E2"]
  H --> I["Mill: upload E2 (visible only to producer)"]
  H --> J{"Owner approval on?"}
  J -- "yes" --> K{"Owner decides"}
  K -- "return" --> L["Producer: check fields again, resubmit"]
  L --> K
  K -- "approve" --> M["E1 and E3 complete"]
  J -- "no" --> M
  I --> N{"All documents complete and consistent?"}
  M --> N
  N -- "no" --> O["Unclear (R6): producer checks fields"]
  O --> N
  N -- "yes" --> P["Shipment registered (demo clock jumps to 03.11.2028)"]
  P --> Q["Exporter: confirm actual production E4, statement data, upload invoice E5"]
  Q --> R{"Label: export check"}
  R -- "blockers" --> S["Wait for the exporter"]
  S --> R
  R -- "ok" --> T["Label: confirm duty-claim use, fee, evidence pack to customs broker"]
  T --> U["Broker: import declaration with the claim in ATLAS"]
  U --> V["Label: record claim date, retention shown"]
```

## Flow 1 — Label checks a new style

Start point **A**, persona Anna Becker.

```mermaid
flowchart LR
  L1["L-01 Dashboard"] --> L2["L-02 New style file"]
  L2 --> L3a["L-03 Style file<br/>does not meet the rule"]
  L3a --> LC2["Learn card LC2"]
  L3a --> CH["Change fabric plan"]
  CH --> L3b["L-03 Style file<br/>unclear"]
```

1. **L-01** Dashboard: three read-only styles, counters, the note that
   the importer is responsible for the claim.
2. **L-02** New style file: everything fixed except the fabric plan,
   prefilled "imported knitted fabric / China". The case fee of €150 is
   stated before the click, not after.
3. **L-03** Style file: **does not meet the rule**, with the reason and
   the exact CEPA rule text. A box offers the learn card and the way out.
4. Change the fabric plan to "knitted in Indonesia" → **unclear**: the
   production data are still needed.

What the flow is meant to show: the decision that settles origin is the
fabric decision, and it happens months before shipment.

## Flow 2 — Label requests the evidence

Start point **A** or **B**, persona Anna Becker.

1. **L-03** → **L-04** request dialog.
2. The four required items are shown ticked and **cannot** be unticked:
   they follow from the rule, not from a preference.
3. The deadline is typed as a date and a time and is always read as
   Jakarta time; the preview shows both zones.
4. The message is prefilled in English or German and is sent with its
   language, so Dewi sees a machine translation **and** the original.
5. On send: the fabric plan locks, and an Undo stays available for a few
   seconds.

## Flow 3 — Producer answers the request

Start point **B**, persona Dewi Lestari.

```mermaid
flowchart LR
  P1["P-01 Tasks<br/>Next step"] --> P2["P-02 Request"]
  P2 --> P3["P-03 Production data E0"]
  P3 --> P4["P-04 Choose document"]
  P4 --> P5["P-05 Confirm fields"]
  P5 --> P6["P-06 Who can see it"]
  P6 --> P2
  P2 --> P7["P-07 Ask the mill E2"]
```

1. **P-01** opens on one card: the next step. "All tasks" is one tap
   away.
2. **P-03** Two questions (where knitted, where cut and sewn) and the
   note that the label sees the countries, not the mill's name. Saving
   re-runs the self-check → **meets the rule**.
3. **P-04 / P-05 / P-06** Upload the fabric invoice: the demo document,
   a simulated read, then every field with an "AI-read · not confirmed"
   badge.
   **The invoice date is read wrongly on purpose** (17/09 instead of
   11/09) and nothing points at it. Whether a real person catches it is
   the question the test is there to answer.
4. **P-06** The producer chooses who sees the document. The invoice
   stays with the producer by default; the production order is shared.
5. **P-07** Ask the mill for the knitting record, with the deadline in
   both zones and the note that the mill's document stays between the
   two Indonesian companies.

Nothing is stored until Submit: leaving the flow or switching persona
discards the draft and leaves the item exactly as it was.

## Flow 4 — Owner decides

Start point **C**, persona Budi Santoso.

1. **O-01** Approvals, with "Only you see this list".
2. **O-02** Detail: the document, the confirmed fields with corrections
   marked, who will see it, and what it is used for.
3. **Approve**, or **Return with a comment** — with polite suggestion
   chips, because the comment is read by a colleague.
4. A return clears every confirmation on that document and sends it back
   to Dewi, who sees the comment as her next step.

## Flow 5 — Mill uploads

Start point **C**, persona Rina Wulandari.

**M-01** → **M-02** → **M-03**. The mill sees the request from Dewi as a
machine translation with the Indonesian original, uploads the knitting
record, and is done. Visibility is fixed to the two Indonesian
companies. The mill never sees the rule result or anything of the
label's.

## Flow 6 — Exporter at the shipment

Start point **D**, persona Dewi Lestari.

1. **P-09** Shipment SH-2028-031.
2. **E4** Confirm that cutting and sewing really happened as planned.
   From here the planned production data are locked.
3. The prepared data and the **statement on origin** (CEPA Annex 3-C) in
   a grey box labelled as a draft, with the footnote about the exporter
   reference number, and a "Copy text" button.
4. **E5** Upload the commercial invoice carrying the signed statement.
   Visibility is fixed to the producer and the label.

The gate: this screen offers nothing unless the self-check says "meets
the rule" **and** the documents are complete. If either changes later,
it closes again on its own.

## Flow 7 — Label prepares the duty claim

Start points **D** (blocked) and **E** (ready), persona Anna Becker.

```mermaid
flowchart LR
  L5["L-05 Shipments"] --> L6a["L-06 Check"]
  L6a -- "blockers" --> L5
  L6a -- "ok" --> L6b["L-06 Confirm + fee"]
  L6b --> L7["L-07 Evidence pack"]
  L7 --> CD["Record claim date"]
```

1. **L-05** Shipments: the current one and the earlier polo shipment as
   a summary row.
2. **L-06** step 1, the check. Anything not yet true is listed as a
   blocker in neutral words, and Continue stays disabled. From start
   point D this is where the label sees that the exporter still has work.
3. **L-06** step 2: the fee (1 % of €38,400.00 = €384.00, capped at
   €1,500) and a required confirmation that the evidence will be used
   for a duty claim and that the importer is responsible for it.
4. **L-07** The evidence pack, laid out for printing: cover, product and
   rule, the commercial invoice with the statement, the evidence index,
   the history, and the retention note. Documents the producer kept to
   itself are listed as held by the exporter, never hidden.
5. **Record claim date** → the retention date appears (3 years from the
   claim for the importer, 4 years from the statement for the exporter).

## What a test might ask afterwards

From the brief's own list of comprehension questions:

- What is the difference between the two results?
- Who makes out the statement on origin?
- Who can see the fabric invoice?
- Does "complete" mean that customs will accept the claim?
