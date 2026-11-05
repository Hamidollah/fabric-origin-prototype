# 01 – Scope, product rules and requirement coverage

## 1. Background in five sentences

The EU–Indonesia trade agreement CEPA removes EU duties of up to 12 % on clothing, but only if a garment meets the product-specific rules of origin. For a cut-and-sewn knitted garment (Chapter 61) the rule is "knitting and making-up (including cutting)": the fabric must be knitted in Indonesia and the garment cut and sewn there (materials originating in the EU also count, but the prototype does not evaluate this case). Whether a garment qualifies is decided when the fabric is chosen, months before shipment. The knowledge and the proof are spread across the German label (importer), the Indonesian producer (exporter) and the fabric mill. Our app lets them check the rule early, collect connected evidence and learn the rules.

The app does not make legal decisions. The exporter makes out the statement on origin on its commercial invoice; the importer claims the lower duty in the import declaration and is responsible for the claim; customs can check it later.

## 2. Goal of the prototype

1. Show one complete, believable chain from the case study: early fabric decision → evidence from producer and mill → confirmation of the actual production → exporter's statement on origin → evidence pack for the customs broker → records for a later customs check.
2. Show the adaptation to each country: a German desktop dashboard designed by the German members and an Indonesian mobile view designed by the Indonesian members (assignment: "designs should be developed for the countries of the initial languages"; lecture: "prototyping and participating is essential").
3. Be usable for a small, informal test with a few people in both countries (Task 9, planned separately).

## 3. Scope

### In scope (functions from Task 3a)

| No. | Function | What the prototype shows |
|---|---|---|
| 1 | Company accounts and verification | Demo sign-in with two-factor screen; company profile with verification status, team roles, owner approval switch (producer only) |
| 2 | Style file | Create the demo style (fabric plan imported / Indonesia / undecided); compact read-only view of three other styles |
| 3 | Rule self-check | Result "meets / does not meet / unclear" with reason, rule text, version; consistency check of documents; document status separately |
| 4 | Evidence requests and upload | Request from label; production data; demo document upload; AI-read fields that the user confirms; visibility; request to the mill; owner approval with return |
| 5 | Dashboard | All styles with both results, open evidence, deadlines in Berlin and Jakarta time |
| 6 | Evidence pack and exporter data | Exporter data for the statement (only if the rule is met), confirmation of actual production, commercial invoice with statement, export check with blockers, evidence pack, claim date; export of own records (Could) |
| 7 | Learn cards and glossary | Five learn cards; glossary (spec/06 §6) |
| 9 | Case library | Three anonymised demo cases, one marked as outdated |
| 10 | Learning circles | Three circles, demo threads, anonymous posting, translation with original |
| 11 | Languages and formats | Language switch, local formats, two time zones, translated text with original |

### Out of scope (not built)

- 8 Explanation assistant, 12 Notifications, 13 Billing (the fee is shown as text only), 14 Administration.
- Real sign-in, registration, real uploads, camera, OCR, AI, machine translation, e-mail, server PDF, payments, customs broker access, EU cumulation, subcontracting, woven garments as a full flow.

If a user clicks something out of scope, show the neutral note "Not part of the prototype." (key `common.notInPrototype`). Prefer not to show such buttons at all.

## 4. Personas (all fictional)

| ID | Name | Company | Role | View | Languages in the prototype |
|---|---|---|---|---|---|
| `label` | Anna Becker | Musterlabel GmbH, Cologne (DE) | Sourcing manager | Desktop | EN, DE |
| `producer` | Dewi Lestari | PT Contoh Garmen Bandung (ID) | Export and merchandising staff | Mobile | EN, ID (spec/09) |
| `owner` | Budi Santoso | PT Contoh Garmen Bandung (ID) | Owner (Pemilik) | Mobile | EN, ID (spec/09) |
| `mill` | Rina Wulandari | PT Contoh Rajut Majalaya (ID) | Admin, fabric mill | Mobile | EN, ID (spec/09) |

Content-only people: Thomas Krüger (customs broker, Beispiel Zollservice GmbH, Hamburg), Sari Putri (community manager of the platform), Hendra Wijaya (FTA advisor, moderator). Moderators are shown with their role, not with a company. "Muster", "Contoh" and "Beispiel" mean "example".

## 5. Priorities (if time runs short)

The "Must" set is complete on its own: the whole chain can be played from preset A without using the control panel.

1. **Must:** S-00, L-01 to L-07 (incl. L-03R), P-01 to P-07, P-09, O-01, O-02, M-01 to M-03, learn cards (S-03, S-04), case library (S-06, S-07), circles read-only with translation (S-08, S-09), presets A–F, language switch, formats.
2. **Should:** P-08, S-01 sign-in, S-02 company with owner approval switch, S-05 glossary, posting in circles, claim date (L-05), translation check.
3. **Could:** export of own records (L-03, P-08b), pseudo-locale, share dialog, print polish.

Acceptance items in spec/08 that belong to a Should or Could feature apply only if the feature is built. Cut from the bottom, never from "Must".

## 6. Product rules (must never be broken)

1. **Two separate results.** Every style shows (a) the rule self-check result and (b) the document status, as two badges with their own labels.
2. **Not a legal decision.** "Self-check, not a legal decision" appears next to every rule result, on the exporter data, in the export confirmation and on the evidence pack.
3. **No positive statement without a positive check.** The exporter data for the statement on origin (P-09) exist only if the rule result is "meets the rule" and E1–E3 are complete. The evidence pack needs in addition the confirmed actual production (E4) and the commercial invoice with the statement (E5).
4. **Human confirmation of AI.** AI-read fields count only after the user confirmed or corrected them. AI never sets the rule result.
5. **Consistent evidence.** If confirmed document fields contradict each other or the production data (spec/02 §7), the rule result is "unclear" until it is fixed.
6. **Supplier controls visibility.** The uploading company decides who sees its document. The label sees restricted documents only as "Held by the producer/exporter" plus the status. Further sharing of a mill document needs the mill's consent (not in the prototype; mill documents stay with the producer).
7. **Owner approval.** If switched on at the producer, submitted documents count only after approval. Pending or returned documents block the next steps.
8. **Polite messages.** No blaming words, no ranking of suppliers, reminders only to the responsible person.
9. **Translation with original.** Machine-translated text always shows the label "Machine translation" and the original.
10. **Fictional data only.**

## 7. Requirement coverage (prototype vs. documentation)

D = demonstrated, S = simulated, O = omitted, C = changed against the documentation (to be updated there).

| Requirement | Status | Note |
|---|---|---|
| Functions 1–7, 9–11 | D/S | as in §3; sign-in, OCR, translation simulated |
| Functions 8, 12, 13, 14 | O | fee shown as text only |
| UC1 Register and verify | S | profile shows verification result; no registration flow |
| UC2+3 Style file and self-check | D | plus consistency check (R6) |
| UC4+5 Request and provide evidence | D | |
| UC6 Owner approval | D | including return |
| UC7 Evidence pack | D, **C** | exporter data come before the pack (statement is on the export invoice); pack needs E4 and E5. UC7 to be corrected |
| UC8 Learn | D | without assistant |
| UC9+10 Circles and cases | D/S | publishing a case shown as read-only example |
| UC11 Maintain rules | O | |
| NFR01 Three languages | **C** | prototype: label EN/DE, mobile EN/ID, learning content EN/DE/ID; real product: all three everywhere |
| NFR02, NFR04, NFR06, NFR07, NFR15 | D | |
| NFR03 Glossary | D (sample) | about 35 terms instead of ≥ 100 |
| NFR05 Text expansion | D (Could) | pseudo-locale |
| NFR08 Working hours | S | text in the reminder dialog |
| NFR09, NFR16 | O | measured only with Lighthouse for information |
| NFR10, NFR12, NFR13 | S/O | concept only (2FA screen) |
| NFR07, NFR11 (test criteria) | **C** | the documented criteria (≥ 80 % of testers, ≥ 5 Indonesian testers) do not fit the small test of Task 9; to be adjusted |
| NFR14 Retention | D/S | statement date and claim date recorded; storage is the browser |
| NFR17 Accessibility | D (basics) | |
| Export of own records (Task 3b) | Could | if not built: listed as omitted in Task 8 |

## 8. Traceability

| Spec part | Case study source |
|---|---|
| Functions, use cases | Task 3a (functions 1–14), Task 3b (UC1–UC11) |
| Country adaptation | Task 0 culture model, Task 1 cultural model of the target group, lecture "Localization / Internationalization" (Kersten et al. 2002: surface and deep culture) |
| Process steps | Task 2a "Business processes and where the app adds value" |
| User flows | Lecture "Process Business & UI/UX Design" (task flow, flow chart, screen flow); cross-role flowchart in spec/02 §1 |
