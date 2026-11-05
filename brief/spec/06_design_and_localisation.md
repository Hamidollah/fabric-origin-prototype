# 06 – Design system, country adaptation and localisation

This file contains the "development and design guidelines" that Task 8 asks for. Follow it exactly; the Task 8 text will describe it.

## 1. Principles

1. **One core, two interfaces.** Same data and rules for everybody; a desktop interface for the German label and a mobile interface for the Indonesian users (Task 3a).
2. **Internationalization first, then localization.** No text, date or number is hard-coded; everything goes through `t()` and `format.js`. Then each version is adapted to its users (lecture "Localization / Internationalization", W3C definitions).
3. **Surface and deep culture.** We adapt not only the surface (language, formats, layout) but also the business logic (approval, default view, reminders, visibility) – culture-aware internationalization after Kersten et al. (2002).
4. **Clear, calm, honest.** Two separate results, no legal promises, AI always labelled, neutral words.

## 2. Adaptation per country (design guideline table)

The German column is binding. The Indonesian column contains our hypotheses from the culture model; the Indonesian team keeps, changes or drops them and records its decisions in spec/09 §5.

| Aspect | German label (desktop) | Indonesian producer and mill (mobile) – hypothesis | Level | Reason (case study) |
|---|---|---|---|---|
| Device and layout | Desktop dashboard, side navigation, tables, several items at once | Mobile-first, one task per screen, cards, bottom navigation, touch targets ≥ 44 px | Surface | Task 1 user attributes (laptops vs. smartphones), NFR09 |
| Default view | Full checklist and all styles | "Next step" first; "All tasks" one tap away | Deep | Uncertainty avoidance DE 65 vs. ID 48 (Task 0), NFR07 |
| Hierarchy | Staff act alone | Optional owner approval; private approvals list for the owner | Deep | Power distance DE 35 vs. ID 78, UC6 |
| Communication | Direct, factual, formal "Sie" | Polite, warm, "Anda", greetings with "Ibu"/"Bapak", thanks after every action; every request shows the person and company behind it | Surface + deep | Hall: low vs. high context; trust through relationships (Task 0), NFR06 |
| Problems and feedback | Blockers listed explicitly | Neutral words ("still needed"), reminders only to the responsible person, no ranking, no alarm banners | Deep | Face-saving, indirect criticism (Task 0), NFR06 |
| Language | EN/DE | EN/ID; legal terms in ID with the English term in brackets at first use on a screen; original text always visible | Surface | NFR01–NFR03 |
| Formats and time | de-DE / en-GB, Berlin time first | id-ID, Jakarta time (WIB) first | Surface | NFR04 |
| Working hours | – | Reminder note: only 08:00–20:00 local time, not on public holidays | Deep | NFR08 |
| Learning | Learn cards and case library (codification) | Learning circles with examples in Bahasa Indonesia (personalization) | Deep | Individualism DE 79 vs. ID 5; SECI (Task 1) |
| Confidentiality | Sees only the status of restricted documents | Decides who sees each document; mill name hidden from the label | Deep | Supplier confidentiality (Task 0) |
| Colours and icons | Same brand and status colours | Same; muted tones, no red alerts | Surface | NFR06, accessibility |

National scores are averages, not descriptions of persons. These adaptations are hypotheses; we discuss them with the Indonesian members (spec/09) and in the small test (Task 9).

## 3. Design tokens (css/base.css)

These tokens are binding for the German desktop view, the start page and the prototype controls. The mobile view uses the design of the Indonesian team (spec/09); it must keep icon + text for every status and a contrast of at least 4.5:1 for text.

Colours (contrast ratios checked against WCAG 2.1):

| Token | Value | Use | Contrast |
|---|---|---|---|
| `--bg` | #F6F7F9 | page background | – |
| `--surface` | #FFFFFF | cards, tables | – |
| `--text` | #1C2430 | main text | 15.6:1 on white |
| `--text-muted` | #5A6472 | secondary text | 6.0:1 on white, 5.6:1 on --bg |
| `--border` | #D8DDE3 | dividers (decoration only) | – |
| `--border-input` | #7D8796 | input borders | 3.6:1 on white |
| `--primary` | #1D4E89 | primary buttons, links, focus ring | 8.4:1 with white |
| `--meets-text` / `--meets-bg` | #1B6B43 / #E6F4EC | meets the rule, complete | 5.7:1 |
| `--notmeet-text` / `--notmeet-bg` | #9A3324 / #FBEAE7 | does not meet the rule (badge only, never a banner) | 6.3:1 |
| `--unclear-text` / `--unclear-bg` | #7A4F00 / #FFF3D6 | unclear, fields not confirmed, returned | 6.5:1 |
| `--needed-text` / `--needed-bg` | #3E4C5E / #EEF1F5 | still needed, not requested | 7.7:1 |
| `--approval-text` / `--approval-bg` | #3B4BA0 / #ECEFFC | waiting for owner approval | 6.8:1 |
| `--ai-text` / `--ai-bg` | #5B3E96 / #F1ECFA | "AI-read" chips | 7.0:1 |

Status badges: pill shape, icon + text, never colour alone.

| Status | Icon |
|---|---|
| Meets the rule / Complete | check in circle |
| Does not meet the rule | cross in circle |
| Unclear | question mark in circle |
| Still needed / Not requested | empty circle |
| Fields not confirmed | pencil |
| Waiting for owner approval | hourglass |
| Returned with comment | curved arrow back |
| AI-read | small "AI" text tag |
| Held by the exporter / producer | lock |
| Requested from the mill | paper plane |
| In progress at the producer (label view) | clock |
| Waiting for approval at the producer (label view) | hourglass |

Typography:
- Font stack: `system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", Arial, sans-serif`.
- Desktop: body 15 px, table 14 px, H1 24 px, H2 18 px, H3 16 px.
- Mobile: body 16 px (also inputs, to avoid zoom on iPhone), small 14 px, H1 22 px, H2 18 px.
- Line height 1.5; numbers in tables with `font-variant-numeric: tabular-nums`.

Spacing and shape: 4 px base grid (4, 8, 12, 16, 24, 32). Card radius 8 px desktop, 12 px mobile. Shadow `0 1px 2px rgba(0,0,0,.08)`. Focus: 3 px outline in `--primary` with 2 px offset.

Components (js/components.js): Button (primary, secondary, text), Badge, Card, Table (desktop), List item (mobile), Segmented control, Radio group, Bottom sheet (mobile), Dialog (desktop), Toast (`aria-live="polite"`), Translated-text block, Field-confirmation row, Person card (initials avatar + name + company + role), Time pair (two time zones).

## 4. Languages and strings

- Codes: `en` (master), `de`, `id`. Locales for formatting: `en` → en-GB, `de` → de-DE, `id` → id-ID; the pseudo-locale `xx` formats like en-GB.
- Default language at the first start: English (assignment: "initial content in English"). The chosen language is kept when the persona changes. Test links set the language with `?lang=` (spec/07).
- Set `<html lang>` to the current language (screen readers, hyphenation). Use `hyphens: auto` for narrow table cells (long German words).
- String files `i18n/en.js`, `de.js`, `id.js` assign to `FOC.i18n.en = { "key": "text", … }`. Placeholders in braces: `"Request sent to {name}"`. No string concatenation for sentences; always one key per sentence with placeholders (word order differs between languages).
- Each key may have a localisation note for translators as a comment above it (like the W3C Internationalization Tag Set "localization note"), for example `// Neutral wording, never "missing"`.
- Fallback: missing key → English text, and the key is collected in `FOC.i18n.missing` (shown in the translation check, spec/07).
- **Prototype language coverage** (a documented deviation from NFR01, which requires all three languages everywhere in the real product; spec/01 §7):

| Key prefix | Screens | EN | DE | ID |
|---|---|---|---|---|
| `label.` | L-screens | required | required | – |
| `mobile.` | P-, O-, M-screens | required | – | required once the Indonesian team supplies it |
| `shared.`, `common.`, `rule.`, `pack.` | S-screens, statuses, rule texts, pack cover | required | required | required once the Indonesian team supplies it |

- English is always complete (course language). Whether Indonesian users see Indonesian, English or both is decided by the Indonesian team (spec/09 §1).
- Language switch: label EN | DE; mobile personas as in spec/09 (until then EN only); start page EN | DE | ID.
- **Who writes the texts (one rule, in this order):**
  1. EN: from this spec; where the spec gives no exact text, Claude Code writes plain English.
  2. DE: German texts given in the spec are used exactly. All other German texts are drafted by Claude Code with the glossary and marked `// REVIEW`; German members review them and remove the mark.
  3. ID: Claude Code never writes new Indonesian text itself (unless spec/09 §1 says "Claude Code may draft ID texts: yes"). Indonesian texts that this spec supplies – demo originals (forum threads 1 and 3, the mill request message P-07, the text in documents D1–D3) and proposals (P-02 translation, thread 2 translation, glossary column) – are inserted **verbatim** and marked `// REVIEW`. The Indonesian team reviews, changes or replaces them (spec/09) and removes the mark. Decisions in spec/09 always override.
  4. Interface strings of the mobile screens stay English until the Indonesian team supplies Indonesian texts.
- One review marker for all languages: `// REVIEW`. Before the prototype is shown to people outside the team, no `// REVIEW` may remain in the language they use (UI strings and content).
- Pseudo-locale `xx` (only in the control panel): English text made 40 % longer and wrapped in ⟦ ⟧, to test text expansion (NFR05). No screen may cut text or break the layout in `xx` at 1366 px desktop and 360 px mobile.
- Content (learn cards, cases, posts) lives in `data/content.js` per language. Demo posts keep their original language and show translations (§5).

## 5. Translated-text block (NFR02)

One rule for all user-written content (request messages, mill requests, return comments, forum posts): store the text **and** its language (= interface language when it was written). Prepared translations exist only for the unchanged demo texts (fixtures). If the reader's language differs from the original language: show the prepared translation if the text is an unchanged fixture; otherwise show the original with the note "Machine translation is simulated only for the demo texts."

Layout of the block:

- Shows the translation first, with a small grey label "Machine translation" (DE "Maschinelle Übersetzung", ID "Terjemahan mesin") and the original language.
- Below it the original text. Desktop: always fully visible, in muted text. Mobile: one line with "…" and a "Show original" link; tap expands.
- If the reader's language equals the original language, show only the original, without label.

## 6. Glossary (use these terms in all texts)

English and German are fixed. The Indonesian column is a proposal; the final Indonesian terms are decided by the Indonesian team (spec/09 §2) and then replace this column.

ID terms marked with * must be confirmed by our Indonesian members before the test. Specific questions for them: is "pernyataan asal barang" right, or is "Deklarasi Asal Barang (DAB)" the established term for an exporter's statement? Is "PPJK" understandable for a customs broker in Germany, or is "agen kepabeanan" better?

| English | Deutsch | Bahasa Indonesia |
|---|---|---|
| rules of origin | Ursprungsregeln | ketentuan asal barang |
| statement on origin | Erklärung zum Ursprung | pernyataan asal barang* |
| self-check | Selbstprüfung | pemeriksaan mandiri* |
| Self-check, not a legal decision | Selbstprüfung, keine rechtliche Entscheidung | Pemeriksaan mandiri, bukan keputusan hukum* |
| meets the rule | erfüllt die Regel | memenuhi ketentuan |
| does not meet the rule | erfüllt die Regel nicht | tidak memenuhi ketentuan |
| unclear | unklar | belum jelas |
| still needed | noch benötigt | masih diperlukan |
| complete | vollständig | lengkap |
| not requested | nicht angefordert | belum diminta |
| waiting for owner approval | wartet auf Freigabe durch den Inhaber | menunggu persetujuan pemilik |
| waiting for approval at the producer (label view) | wartet auf Freigabe beim Produzenten | menunggu persetujuan di produsen* |
| in progress at the producer (label view) | in Bearbeitung beim Produzenten | sedang diproses di produsen* |
| requested from the mill | beim Stoffhersteller angefordert | sudah diminta ke pabrik kain* |
| held by the producer / exporter | liegt beim Produzenten / Ausführer | disimpan oleh produsen / eksportir* |
| Confirm (field) | Bestätigen | Konfirmasi* |
| returned with comment | mit Kommentar zurückgegeben | dikembalikan dengan komentar |
| AI-read · not confirmed | von KI gelesen · nicht bestätigt | dibaca AI · belum dikonfirmasi* |
| evidence | Nachweis | bukti |
| evidence pack | Nachweispaket | paket bukti |
| style file | Artikelakte | berkas model* |
| knitting | Stricken | perajutan |
| making-up (including cutting) | Konfektionierung (einschließlich Zuschneiden) | penjahitan (termasuk pemotongan)* |
| fabric mill | Stoffhersteller | pabrik kain |
| knitting record | Strickprotokoll | laporan produksi rajut |
| importer / exporter | Einführer / Ausführer | importir / eksportir |
| customs broker | Zollagent | agen kepabeanan (PPJK)* |
| duty claim | Präferenzantrag | klaim tarif preferensi* |
| ex-works price | Ab-Werk-Preis | harga ex-works* |
| owner approval | Freigabe durch den Inhaber | persetujuan pemilik |
| learning circle | Lernkreis | kelompok belajar* |
| case library | Fallbibliothek | pustaka kasus* |
| learn card | Lernkarte | kartu belajar* |
| machine translation | maschinelle Übersetzung | terjemahan mesin |

Local fabric and trade words (function 7: "local fabric names"), shown in the glossary in the same three columns:

| Bahasa Indonesia | English | Deutsch |
|---|---|---|
| kaos | T-shirt | T-Shirt |
| kain rajut | knitted fabric | Strickstoff (Maschenware) |
| kain tenun | woven fabric | Webstoff |
| katun | cotton | Baumwolle |
| sablon | screen printing | Siebdruck |
| konveksi | small garment workshop | kleiner Konfektionsbetrieb |

The glossary screen (S-05) shows the three language columns only; no extra explanation column.

## 7. Formats (js/format.js, NFR04)

Use `Intl.DateTimeFormat` and `Intl.NumberFormat`. Format the weekday (`weekday: 'short'`) and the date (`day: '2-digit', month: '2-digit', year: 'numeric'`) separately and join them with one space, so that browser differences (commas) do not matter. Small differences such as "Fr" vs. "Fr." are accepted. Expected outputs:

| Example | en (en-GB) | de (de-DE) | id (id-ID) |
|---|---|---|---|
| Date | 15/09/2028 | 15.09.2028 | 15/09/2028 |
| Weekday + date | Fri 15/09/2028 | Fr 15.09.2028 or Fr. 15.09.2028 | Jum 15/09/2028 |
| Time | 17:00 | 17:00 | 17.00 |
| Euro | €38,400.00 | 38.400,00 € | €38.400,00 |
| Rupiah | IDR 122,500,000 | 122.500.000 IDR | Rp122.500.000 |
| Number | 1,250 kg | 1.250 kg | 1.250 kg |

Rule for id-ID: no space between "Rp" and the amount, no decimals for rupiah (NFR04). Remove the space that some browsers insert.

Two time zones (`{timePair}`): `formatTimePair(utcDate, viewerZone, layout)`. The **language** decides the formats; the **persona** decides the order (label: Berlin first; Indonesian personas: Jakarta first). If the calendar date differs between the two zones, both parts show their own date. The deadline 2028-09-15 10:00 UTC gives:
- one line (default): label in DE "Fr 15.09.2028, 12:00 (Berlin) · 17:00 WIB (Jakarta)"; label in EN "Fri 15/09/2028, 12:00 (Berlin) · 17:00 WIB (Jakarta)"; producer in EN "Fri 15/09/2028, 17:00 WIB (Jakarta) · 12:00 (Berlin)"; producer in ID (if the team keeps this format) "Jum 15/09/2028, 17.00 WIB (Jakarta) · 12.00 (Berlin)".
- Example with different dates: 2028-09-15 20:00 UTC → label "Fri 15/09/2028, 22:00 (Berlin) · Sat 16/09/2028, 03:00 WIB (Jakarta)".
- Deadline inputs are always interpreted in Jakarta time, whatever the time zone of the device.
- two lines (`layout = 'stacked'`, used only in the L-01 table): first zone in line 1, second zone in line 2.
The words "Berlin", "Jakarta" and "WIB" come from i18n keys. Time zones: `Europe/Berlin`, `Asia/Jakarta`. Summer time is handled by Intl (September: 5 hours difference, November: 6 hours).

## 8. Wording rules (NFR06)

- Never use: missing, overdue, failed, late, error (towards users), warning, rejected. Use: still needed, due on, not yet, returned with comment.
- Thank the user after every completed action.
- Requests start with a greeting and "please".
- Indonesian wording, forms of address and tone are decided by the Indonesian team (spec/09 §4). Our proposal: "Anda", "silakan", "mohon", "terima kasih".
- Naming (proposal, to be confirmed by the Indonesian team): many Indonesians use one name or are addressed by first name. In greetings "Ibu"/"Bapak" + first name (Ibu Dewi, Bapak Budi, Ibu Rina). In lists the full name as given.
- No comparisons or rankings between suppliers anywhere.
- German: "Sie", short and factual. English: short plain sentences (B1 level).
- Legal statements only as written in spec/02 and spec/05; do not add legal claims.

## 9. Accessibility (NFR17 basics) and performance

- Semantic HTML (header, nav, main, button, table with th), labels for inputs, `aria-live` for toasts, focus moves to the dialog title when a dialog opens and back when it closes.
- Keyboard: all desktop actions reachable with Tab/Enter/Space; Escape closes dialogs.
- Contrast as in §3; text resizable to 200 % without loss.
- Performance: no libraries; images are small SVGs; first screen should load fast on a slow phone (NFR09 is a goal for the real system; we measure the prototype with Lighthouse for Task 8).
