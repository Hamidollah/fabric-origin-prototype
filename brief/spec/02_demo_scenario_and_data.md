# 02 – Demo scenario, data and logic

All data are fictional. Use them exactly as written. The story plays in September–December 2028: after our project (pilot Oct 2027 – Mar 2028, evaluation Apr 2028), with the CEPA assumed to be in force and the regular prices of Task 2a (pilot users paid nothing). The CEPA texts used are the negotiated texts published by the European Commission in 2025, which are provisional until signature.

## 1. The story and the cross-role flow

1. **Mon 04.09.2028 – early check.** Anna (Musterlabel) creates the style file "Basic Tee" with a jersey knitted in China. Self-check: **does not meet the rule**. She reads the learn card and changes the plan to fabric knitted in Indonesia. Self-check: **unclear** (production data needed). She sends the request to Dewi (PT Contoh Garmen), due Fri 15.09.2028, 17:00 WIB. From now on the fabric plan is locked.
2. **Tue 12.09.2028 – evidence.** Dewi enters the planned production data. Self-check: **meets the rule**. She uploads the fabric invoice (D1) and corrects one wrongly read field, keeps it visible only to her company, uploads the production order confirmation (D3, visible to the label) and asks the mill for the knitting record. Both uploads wait for the owner's approval.
3. **Wed 13.09.2028.** Rina (mill) uploads the knitting record (D2). Budi (owner) approves D1 and D3. Documents: **complete (3 of 3)**; all documents refer to the same fabric lot RJ-2028-0906.
4. **Fri 03.11.2028 – shipment.** Production is finished. PT Contoh Garmen registers shipment SH-2028-031. Dewi confirms that cutting and sewing were completed as planned (E4), opens the prepared data for the statement on origin, and uploads the commercial invoice with the signed statement (D4, E5). Budi approves it.
5. **Mon 06.11.2028 – evidence pack.** Anna checks the shipment, confirms that she will use the evidence for a duty claim (fee €384.00) and shares the evidence pack, which includes the commercial invoice with the statement, with her customs broker.
6. **Fri 01.12.2028 – claim.** The customs broker files the import declaration with the preference claim in ATLAS. On Mon 04.12.2028 Anna records the claim date; the app shows the retention periods.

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
  N -- "yes" --> P["Shipment registered"]
  P --> Q["Exporter: confirm actual production E4, prepared statement data, upload invoice with statement E5"]
  Q --> R{"Label: export check"}
  R -- "blockers" --> S["Wait for producer"]
  S --> R
  R -- "ok" --> T["Label: confirm duty-claim use, fee, evidence pack to customs broker"]
  T --> U["Broker: import declaration with claim in ATLAS"]
  U --> V["Label: record claim date, retention shown"]
```

## 2. Demo clock and event times

- Each preset has a fixed "demo today" (spec/07 §3). The app never uses the real date for content.
- Every action has a scripted time (§13). The stored event time is the later of the scripted time and "previous event time + 2 minutes". So the history is always in the order in which things really happened in the session.
- "Demo today" = the later of the preset date and the date of the latest event.
- **Time jump (once per session):** when E1–E3 are complete **and** the rule result is MEETS for the first time, the demo jumps to Fri 03.11.2028, 08:00 WIB, and adds the event "shipment registered" (H12). Toast: "Demo: time jumps to 03.11.2028 – production finished, shipment registered." As long as the result is not MEETS, the story stays in September and the problem can be fixed (§8, "Withdraw and check again"). If the result changes later (e.g. R6 after the E5 upload), P-09 and the export check are closed again until it is fixed.

## 3. Companies and people

| Key | Name | Country, city | Type | Identifier (demo) | Verification | Owner approval |
|---|---|---|---|---|---|---|
| `musterlabel` | Musterlabel GmbH | Germany, Cologne | Fashion label (importer) | VAT ID DE000000000 (demo), EORI DE0000000000000 (demo) | Verified 11.01.2028: VAT ID checked automatically (EU VIES); EORI and commercial register checked by hand; authority of the admin checked by Sari Putri | not applicable |
| `contohgarmen` | PT Contoh Garmen Bandung | Indonesia, Bandung (West Java) | Garment producer and exporter | NIB 0000000000000 (demo) | Verified 12.01.2028: NIB document compared with the OSS search by Sari Putri; authority of the admin checked (video call) | **on**, switch for Budi |
| `contohrajut` | PT Contoh Rajut Majalaya | Indonesia, Majalaya, Bandung Regency | Fabric mill | NIB 0000000000001 (demo) | Verified 13.01.2028 (same method) | **off, fixed** (read-only in the prototype) |
| `contohbusana` | PT Contoh Busana Solo | Indonesia, Surakarta (Central Java) | Garment producer | NIB 0000000000002 (demo) | Verified 14.01.2028 | – (not shown) |
| `beispielzoll` | Beispiel Zollservice GmbH | Germany, Hamburg | Customs broker (receives the evidence pack) | – | – | – |

Team members on the profiles: Musterlabel: Anna Becker (admin, sourcing manager), Jonas Weber (compliance). PT Contoh Garmen: Budi Santoso (owner, admin), Dewi Lestari (export and merchandising), Agus Pratama (production manager). PT Contoh Rajut: Rina Wulandari (admin), Yusuf Hidayat (knitting supervisor).

Sign-in e-mails use the reserved domain `.example`: anna.becker@musterlabel.example, dewi@contohgarmen.example, budi@contohgarmen.example, rina@contohrajut.example.

## 4. Styles on the label dashboard

| Style ID | Name | HS subheading | Producer | Rule self-check | Documents | Next deadline | Last update |
|---|---|---|---|---|---|---|---|
| ST-2028-009 | Polo shirt, cotton piqué | 6105 10 | PT Contoh Garmen Bandung | Meets the rule | Complete (3 of 3) | – | 18.08.2028 |
| ST-2028-011 | Printed blouse, viscose, woven | 6206 40 | PT Contoh Busana Solo | Unclear | Still needed (1 of 4 complete) | Fri 24.11.2028, 17:00 WIB | 30.08.2028 |
| ST-2028-012 | Hoodie, cotton fleece | 6110 20 | PT Contoh Garmen Bandung | Does not meet the rule | Not requested | – | 21.08.2028 |
| ST-2028-014 | Basic Tee, cotton jersey | 6109 10 | PT Contoh Garmen Bandung | from the logic | from the logic | while items are open | from history |

The first three are read-only. They open the compact view L-03R (spec/03) with only these fields plus their reason:

- ST-2028-009: "Knitting in Indonesia and making-up in Indonesia confirmed. Shipment SH-2028-024 used for a duty claim (confirmed 18.08.2028)." Rule: Chapter 61, knitting and making-up.
- ST-2028-011: "Woven garment (Chapter 62). The alternative rule 'making-up preceded by printing (as standalone operation)' needs at least two preparatory or finishing operations, and the value of all non-originating materials may be at most 50 % of the ex-works price. Value data are still needed." Rule: Chapter 62, weaving and making-up, or making-up preceded by printing.
- ST-2028-012: "The fabric is knitted in China and not further processed in Indonesia. Decision by Musterlabel: no duty claim for this style." Rule: Chapter 61, knitting and making-up.

## 5. The demo style ST-2028-014

| Field | Value | Editable in L-02? |
|---|---|---|
| Name | Basic Tee, cotton jersey | no (shown read-only) |
| Garment type | T-shirt, knitted, cut and sewn | no |
| HS subheading / CN code | 6109 10 / 6109 10 00 (T-shirts, singlets and other vests of cotton, knitted or crocheted) | no |
| Duty without CEPA preference | 12 % | – |
| Duty with CEPA preference | 0 % (CEPA Annex 2-A with Appendix 2-A-2, tariff schedule of the Union: CN 6109 10 00, base rate 12 %, staging category A = duty-free upon entry into force; checked in `06_Research_Final/_sources/cepa_eu_tariff.txt` and `cepa_02a_staging.txt`) | – |
| Material | 100 % cotton, single jersey, 160 g/m² | no |
| Producer (exporter) | PT Contoh Garmen Bandung | no |
| Order | PO MUS-2028-044, 6,000 pieces, shipment November 2028 | no |
| Fabric plan | `imported` + country / `indonesia` / `undecided` | **yes**, until the request is sent |
| Case fee | €150, recorded when the style file is created | – |

Fabric plan options:

| Key | Label (EN) | Effect |
|---|---|---|
| `imported` | Imported knitted fabric, not further processed in Indonesia + country (China, Vietnam, Türkiye, India, other) | does not meet the rule (R1) |
| `indonesia` | Fabric knitted in Indonesia (the producer chooses the mill) | unclear until production data exist (R3) |
| `undecided` | Not decided yet | unclear (R2), no checklist, no request |

After a reset and in preset A the form is prefilled with `imported` / China.

## 6. The rule (demo rule set)

- Rule set: **CEPA Annex 3-B, Chapter 61, headings 61.01–61.17** – demo rule set `R61-CS`, version 0.1. Source line: "Negotiated text of 2025 (demo). To be replaced by the text published in the Official Journal."
- Product type (quote): "Obtained by sewing together or otherwise assembling, two or more pieces of knitted or crocheted fabric which have been either cut to form or obtained directly to form"
- Rule (quote): **"Knitting and making-up (including cutting)."**
- Plain language: "The fabric must be knitted in Indonesia, and the garment must be cut and sewn in Indonesia. The yarn may be imported. Materials originating in the EU also count (CEPA Art. 3.3), but this case is not checked in the prototype."
- Other rule in this chapter ("Others", quote): "Spinning of natural and/or man-made staple fibres or extrusion of man-made filament yarn, in each case accompanied by knitting (knitted to shape products); or Dyeing of yarn of natural fibres accompanied by knitting (knitted to shape products)." Shown as "Not applicable: this garment is cut and sewn."

## 7. Rule logic (js/rules.js)

Inputs: `fabricPlan`, `fabricCountry`, `productionData` (E0: `knittingCountry` ∈ {ID, OTHER}, `makingUp` ∈ {OWN_FACTORY_ID, OUTSIDE_ID}), confirmed document fields (§9).

```
if productionData == null:
    imported  -> DOES_NOT_MEET (R1)
    undecided -> UNCLEAR (R2)
    indonesia -> UNCLEAR (R3)
else:                                    # production data override the plan
    if knittingCountry != ID or makingUp != OWN_FACTORY_ID -> DOES_NOT_MEET (R5)
    else if consistencyProblems(confirmed fields, productionData, style) not empty -> UNCLEAR (R6)
    else -> MEETS (R4)
```

Consistency checks (only on confirmed fields; the invoice date is **not** checked: the wrongly read date shows why every AI-read field must be compared with the document):

| Check | Fields |
|---|---|
| Same fabric lot | D1 lot = D2 lot = D3 fabric lot |
| Same fabric quantity | D1 quantity = D2 quantity |
| Knitting location | D2 knitting location country = E0 knitting country |
| Cutting and sewing location | D3 location country = Indonesia (E0 own factory) |
| Same style and quantity | D3 style = D4 style = ST-2028-014; D3 quantity = D4 quantity = 6,000 |

Reasons (EN master; keys `rule.reason.R1` … `R6`; all values from the saved data):

- R1: "The planned fabric is knitted in {country} and not further processed in Indonesia. For this cut-and-sewn garment, knitting and making-up must take place in Indonesia."
- R2: "The fabric is not decided yet. The result depends on where the fabric is knitted."
- R3: "Production data from {producer} are still needed: where is the fabric knitted, and where is the garment cut and sewn?"
- R4: "Knitting: {knittingText}. Making-up including cutting: {makingUpText}. This meets the rule, based on the data provided by {producer} on {date}."
- R5: "Based on the data provided by {producer} on {date}, {failedPart} does not take place in Indonesia." ({failedPart} = "knitting", "making-up" or "knitting and making-up")
- R6: "The documents do not match each other or the production data yet ({checkList}). Please check the fields and use 'Withdraw and check again' on the document concerned." For the label: "The documents do not match each other or the production data yet. The producer is checking." For the mill (if its D2 is concerned): a task "Please check the knitting record again" with the field name.

`{knittingText}`: producer and mill personas "Indonesia (PT Contoh Rajut Majalaya)"; label "Indonesia (mill name held by the producer)", unless a complete document that names the mill is visible to the label (E1, if the producer shared it); then "Indonesia (PT Contoh Rajut Majalaya)". `{makingUpText}`: "Indonesia (PT Contoh Garmen Bandung)".

The result text in every screen is generated from the current data. Every result shows the rule version and "Self-check, not a legal decision".

## 8. Evidence items, states and visibility

| ID | Item | Phase | Provided by | Visibility | Approval |
|---|---|---|---|---|---|
| E0 | Planned production data (where knitted, where cut and sewn) | early check | Producer (data) | label sees countries, not the mill | no (data, not a document; UC6 covers documents) |
| E1 | Fabric purchase invoice (D1) | early check | Producer | default "only our company", producer may choose "and Musterlabel" | yes, if on |
| E2 | Knitting record of lot RJ-2028-0906 (D2) | early check | Mill, after the producer's request | fixed: mill and PT Contoh Garmen only | no (mill: off) |
| E3 | Production order confirmation (D3, planned production) | early check | Producer | default "PT Contoh Garmen and Musterlabel", producer may choose "only our company" | yes, if on |
| E4 | Confirmation of actual production (completed as planned) | shipment | Producer (data) | label sees it | no (data) |
| E5 | Commercial invoice with the statement on origin (D4) | shipment | Producer (exporter) | fixed: PT Contoh Garmen and Musterlabel | yes, if on |

Document states (E1, E2, E3, E5):

| Key | Producer / mill text | Label text | Label can open |
|---|---|---|---|
| `needed` | Still needed | Still needed | no |
| `requested` (E2) | Requested from the mill | Still needed | no |
| `awaitingApproval` | Waiting for owner approval | Waiting for approval at the producer | no |
| `returned` | Returned with comment | In progress at the producer | no |
| `complete` | Complete | Complete (if visible to the label) / Complete · held by the producer (lock) | only if visible |

Rules:

- **Upload drafts:** an upload exists only after "Submit" on P-06 (mill: M-02). Leaving P-04/P-05/P-06 before that, or switching persona, discards the draft; the item stays as it was. No history entry.
- **After submit** the fields are locked. They can change only after the owner returns the document, or when the uploading company uses **"Withdraw and check again"**: available to the uploader (Dewi for E1, E3, E5; Rina for E2) as long as the document is not part of a created evidence pack. Effect: the item goes back to `returned` for the uploader (fields not confirmed, visibility kept), the uploader confirms again and submits (owner approval again if on). History: "{user} withdrew {document} to check it again." (template HX).
- **Return:** the owner writes a comment (placeholder "For example: please check the invoice date."). All fields of that document go back to "not confirmed", visibility stays, the item is `returned` for the producer. Dewi opens P-05, confirms again, submits → `awaitingApproval`. Replacing the document is not part of the prototype.
- **E0** can be changed by Dewi (P-03) until E4 is confirmed; each change re-runs the self-check and is logged. After E4 it is locked.
- **Fabric plan** is locked once the request is sent.
- **Owner approval switch** (Budi, S-02): a change applies to documents submitted after the change. Documents already waiting stay waiting until Budi decides. The change is logged.
- **Counting:**
  - Producer progress on a request: "{n} of 4 of your steps done" (E0 saved, E1 submitted, E2 requested, E3 submitted).
  - Document status of a style: "Complete (3 of 3)" when E1–E3 are complete, else "Still needed ({n} of 3 complete)", before a checklist exists "Not requested". E5 is shown separately on the shipment.
  - Dashboard "Open evidence items": number of E1–E3 not complete, over all clickable styles.

## 9. Demo documents (assets/docs)

Four SVG images that look like scanned A4 documents (white paper, black text, grey stamp box, light shadow), about 600 × 850 px, watermark "CONTOH / DEMO". The marked fields (§7) carry the lot and order references that connect the chain: fabric invoice → knitting lot → production order → commercial invoice.

### D1 – Fabric invoice (`d1_fabric_invoice.svg`)

```
PT CONTOH RAJUT MAJALAYA
Jl. Contoh No. 1, Majalaya, Kabupaten Bandung, Jawa Barat
FAKTUR PENJUALAN
No.: CRM/INV/2028/0457            Tanggal: 11/09/2028
Kepada: PT Contoh Garmen Bandung, Jl. Contoh Raya No. 2, Bandung
No | Uraian barang                                              | Jumlah   | Harga satuan | Total
1  | Kain single jersey, 100% katun, 160 g/m², putih, Lot RJ-2028-0906 | 1.250 kg | Rp98.000/kg  | Rp122.500.000
                                                                  Total: Rp122.500.000
Hormat kami, (stamp box) Rina Wulandari
```

AI-read fields (7). One is read wrongly on purpose (the second "1" of the date read as "7"):

| Field | AI value | Correct value | Consistency field |
|---|---|---|---|
| Supplier | PT Contoh Rajut Majalaya | same | |
| Invoice number | CRM/INV/2028/0457 | same | |
| Invoice date | **17.09.2028** (wrong) | **11.09.2028** | no (shows human confirmation) |
| Fabric | Single jersey, 100 % cotton, 160 g/m² | same | |
| Fabric lot | RJ-2028-0906 | same | yes |
| Quantity | 1,250 kg | same | yes |
| Total value | IDR 122,500,000 (format by locale) | same | |

### D2 – Knitting record (`d2_knitting_record.svg`)

```
PT CONTOH RAJUT MAJALAYA
LAPORAN PRODUKSI RAJUT
No. Lot: RJ-2028-0906
Pelanggan: PT Contoh Garmen Bandung
Periode rajut: 06/09/2028 – 09/09/2028
Lokasi rajut: Majalaya, Kabupaten Bandung, Indonesia
Mesin: rajut bundar
Benang: katun Ne 30/1 (impor)
Hasil: kain single jersey 160 g/m², 1.250 kg
Disetujui: Yusuf Hidayat, Pengawas Rajut (stamp box)
```

AI-read fields (all correct): Mill · Lot number (consistency) · Knitting period · Knitting location, country Indonesia (consistency; edited with a select Indonesia / other country) · Fabric · Quantity 1,250 kg (consistency).

### D3 – Production order confirmation, planned (`d3_production_order.svg`)

```
PT CONTOH GARMEN BANDUNG
KONFIRMASI PESANAN PRODUKSI
No.: CGB/PO/2028/044          Tanggal: 05/09/2028
Pembeli: Musterlabel GmbH, Köln, Jerman   PO pembeli: MUS-2028-044
Model: ST-2028-014 Basic Tee
Kain: single jersey katun, Lot RJ-2028-0906 (pemasok sesuai catatan kami)
Jumlah: 6.000 pcs
Proses: potong, jahit, finishing – pabrik PT Contoh Garmen Bandung, Jl. Contoh Raya No. 2, Bandung, Indonesia
Rencana produksi: 18/09/2028 – 13/10/2028
Disetujui: Budi Santoso, Direktur (stamp box)
```

D3 does not name the mill, because it is visible to the label. AI-read fields (all correct): Order number · Buyer and PO · Style ST-2028-014 (consistency) · Fabric lot RJ-2028-0906 (consistency) · Quantity 6,000 pcs (consistency) · Cutting and sewing location, country Indonesia (consistency; select) · Planned production period.

### D4 – Commercial invoice with statement on origin (`d4_commercial_invoice.svg`, in English)

```
PT CONTOH GARMEN BANDUNG
Jl. Contoh Raya No. 2, Bandung, West Java, Indonesia
COMMERCIAL INVOICE
No.: CGB/EXP/2028/118          Date: 03/11/2028
Buyer: Musterlabel GmbH, Cologne, Germany      Buyer's PO: MUS-2028-044
Item: ST-2028-014 Basic Tee, 100% cotton single jersey, knitted   CN 6109 10 00
Quantity: 6,000 pcs    Unit price: EUR 6.40    Total: EUR 38,400.00
Terms: FOB Tanjung Priok, Jakarta
The exporter of the products covered by this document (Exporter Reference No          ) declares that,
except where otherwise clearly indicated, these products are of Indonesia preferential origin.
Bandung, 03.11.2028
Budi Santoso, PT Contoh Garmen Bandung (signature and stamp box)
```

AI-read fields (all correct): Invoice number · Invoice date · Buyer and PO · Style ST-2028-014 (consistency) · Quantity 6,000 pcs (consistency) · Total EUR 38,400.00 · "Statement on origin found: yes". The exporter reference number is left blank in D4 because no number has been assigned (Annex 3-C, footnote 4); therefore the statement is signed (footnote 7).

The upload sheet offers only the document of the item: E1 → D1, E3 → D3, E5 → D4, mill request → D2.

## 10. Shipments

| Field | SH-2028-031 (demo) |
|---|---|
| Registered | by PT Contoh Garmen at the time jump (H12) or in presets D–F |
| Style | ST-2028-014 Basic Tee, 6,000 pieces |
| Commercial invoice | CGB/EXP/2028/118, 03.11.2028, €38,400.00 (FOB Tanjung Priok, Jakarta), with statement on origin (E5) |
| Customs broker | Thomas Krüger, Beispiel Zollservice GmbH, Hamburg |
| Fee | 1 % of €38,400.00 = €384.00 (at most €1,500 per shipment); invoice in EUR, so no exchange rate |
| Claim date | "not yet recorded" until the label records it (Should) |

Earlier shipment SH-2028-024 (Polo shirt): shown only as a summary row – use for a duty claim confirmed 18.08.2028, invoice value €25,600.00, fee €256.00. No pack view.

## 11. Exporter data for the statement on origin (P-09) and actual production (E4)

Available to the producer only if: shipment registered **and** rule result MEETS **and** E1–E3 complete. Otherwise P-09 shows: "The data for a statement on origin are not available, because the self-check does not show 'meets the rule' with complete documents." and the current reason; no statement text.

Steps on P-09:
1. **E4 – Confirm actual production:** "Cutting and sewing of 6,000 pcs (style ST-2028-014, fabric lot RJ-2028-0906) were completed in our factory in Bandung, Indonesia, from 18/09/2028 to 13/10/2028." Options: "Yes, completed as planned" / "No, something changed" (→ note "Please contact Musterlabel. Not part of the prototype."). Confirmation adds H13; E0 is locked from now on.
2. **Prepared data** (shown after E4): invoice CGB/EXP/2028/118 of 03/11/2028 · Basic Tee, CN 6109 10 00, 6,000 pcs · origin Indonesia · rule R61-CS v0.1 · evidence E1–E4 with holder.
3. **Statement text (draft)** from CEPA Annex 3-C, English version, in a grey box labelled "Draft – the exporter completes, signs and is responsible":
   > The exporter of the products covered by this document (Exporter Reference No ...) declares that, except where otherwise clearly indicated, these products are of Indonesia preferential origin.
   > (Place and date) – (Printed name and signature of the exporter)
   Note under the box: "Exporter reference number: the field may be left blank if no number has been assigned under Indonesian rules (Annex 3-C, footnote 4). If a number has been assigned, a signature is not required (footnote 7). The Indonesian rules for the CEPA are not yet published." Button "Copy text".
4. **E5 – Upload the commercial invoice with the statement:** upload D4 (P-04/P-05 flow), visibility fixed "PT Contoh Garmen and Musterlabel", owner approval if on.

## 12. Claim date and retention

- The label records the claim date after the customs broker filed the import declaration (Should): dialog on L-05 "Record claim date", date input prefilled 01.12.2028, note "Date of the import declaration with the preference claim (from your customs broker)". Event H16.
- Shown afterwards on L-05 and L-07: "Keep the statement on origin at least until 01.12.2031 (3 years from the claim, CEPA Art. 3.22; national law may require longer)." For the producer (P-09): "Keep your records at least until 03.11.2032 (4 years from the statement; national law may require longer)."
- Storage note in the prototype: "In the real app the records stay stored for the retention period. In this prototype they are stored only in your browser."

## 13. History (templates and scripted times)

Templates use the saved values (country, numbers, decisions). Times: Europe/Berlin for the label, Asia/Jakarta for the Indonesian personas. Germany: summer time until 29.10.2028 (UTC+2, 5 hours to Jakarta), then UTC+1 (6 hours). The label's history says "the fabric mill" instead of the mill name and shows owner decisions only as "Document approved by the producer" (no returns).

| No. | Scripted time (UTC) | Berlin | WIB | Template (EN) |
|---|---|---|---|---|
| H1 | 2028-09-04 08:12 | 04.09. 10:12 | 15:12 | {user} created the style file. Case fee €150 recorded. |
| H2 | 2028-09-04 08:14 | 10:14 | 15:14 | Self-check: {result} ({short reason}). |
| H3 | 2028-09-04 08:20 | 10:20 | 15:20 | {user} changed the fabric plan to "{plan}". Self-check: {result}. |
| H4 | 2028-09-04 08:25 | 10:25 | 15:25 | Request sent to {company}, due {deadline}. Fabric plan locked. |
| H5 | 2028-09-12 07:05 | 12.09. 09:05 | 14:05 | {user} {provided/changed} the production data. Self-check: {result}. |
| H6 | 2028-09-12 07:20 | 09:20 | 14:20 | {user} submitted the fabric invoice ({n} fields confirmed, {k} corrected). Visible to: {visibility}. {Waiting for owner approval. / Complete.} |
| H7 | 2028-09-12 07:31 | 09:31 | 14:31 | {user} asked {mill} for the knitting record. |
| H8 | 2028-09-12 07:40 | 09:40 | 14:40 | {user} submitted the production order confirmation (…). Visible to: {visibility}. {…} |
| H9 | 2028-09-13 01:10 | 13.09. 03:10 | 08:10 | {user} submitted the knitting record. Visible to: PT Contoh Garmen Bandung. |
| H10 | 2028-09-13 02:02 | 04:02 | 09:02 | {owner} approved {document}. / {owner} returned {document} with a comment. |
| H11 | 2028-09-13 03:15 | 05:15 | 10:15 | {user} confirmed {document} again and submitted it. |
| H12 | 2028-11-03 01:00 | 03.11. 02:00 | 08:00 | PT Contoh Garmen Bandung registered shipment SH-2028-031 (6,000 pcs, invoice CGB/EXP/2028/118). |
| H13 | 2028-11-03 02:00 | 03:00 | 09:00 | {user} confirmed the actual production (completed as planned). |
| H14 | 2028-11-03 02:20 | 03:20 | 09:20 | {user} submitted the commercial invoice with the statement on origin. {…} |
| H15 | 2028-11-06 10:30 | 06.11. 11:30 | 17:30 | {user} created the evidence pack for SH-2028-031 and confirmed its use for a duty claim. Fee €384.00. |
| H16 | 2028-12-04 09:00 | 04.12. 10:00 | 16:00 | {user} recorded the claim date 01.12.2028. |
| HX | (current event time) | | | {owner} switched the owner approval {on/off}. / {user} exported own records. / {user} withdrew {document} to check it again. |

Repeated actions (another approval, another return, another E0 change) reuse the template and get their time from the rule in §2.
