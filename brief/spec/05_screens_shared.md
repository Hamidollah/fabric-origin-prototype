# 05 – Shared screens: start, login, company, learning

These screens exist in both views (desktop for the label, mobile for the Indonesian personas). Content in three languages (EN, DE, ID). Learn cards, cases and forum posts are content, stored per language in `data/content.js`.

Texts in this file are the English masters. German versions are fixed where given; other German texts are drafted and reviewed as in spec/06 §4. All Indonesian texts in this file (including the demo posts written in Indonesian) are proposals for the Indonesian team: they decide whether to use, change or replace them (spec/09), as long as the meaning and the legal content stay the same. On mobile, these screens follow the Indonesian design (spec/09). For the log, content screens carry the content ID, e.g. `S-04:LC2`, `S-07:case1`, `S-09:thread3`.

## S-00 Start page (route `#/start`, default)

- Title "Fabric Origin Check & Learning Circles", subtitle "Clickable prototype · all companies, people and documents are fictional".
- Language switch EN | DE | ID.
- Four persona cards: Anna Becker (German label, desktop) · Dewi Lestari (producer, mobile) · Budi Santoso (producer owner, mobile) · Rina Wulandari (fabric mill, mobile). Each card: initials avatar, name, company, role, device icon.
- Click on a card → S-01 for that persona.
- Footer: "Case study Global Information and Knowledge Management · Hochschule Ruhr West and Telkom University · 2026".

## S-01 Sign in (function 1, NFR13 shown as concept)

1. E-mail (prefilled with a fictional address, for example anna.becker@musterlabel.example) and password (prefilled dots). Button "Sign in".
2. Two-step verification: "Enter the 6-digit code from your authenticator app." Six-digit input; any six digits are accepted. Alternative button "Use a passkey" (accepts immediately). Small note "Prototype: any code works."
3. Go to the persona's start screen (L-01, P-01, O-01 or M-01).

Presets and URL parameters skip the sign-in (spec/07).

## S-02 Company profile (function 1, UC1, UC6)

- Company name, country, city, type, identifiers (demo values from spec/02 §3).
- Verification card: badge "Verified", date, method (for example "VAT ID checked automatically (EU VIES); EORI and commercial register checked by hand" or "NIB document compared with the official OSS search"), "Authority of the admin checked by Sari Putri (community manager)".
- Team list: name, role, "Two-step sign-in active" icon.
- PT Contoh Garmen: switch "Owner approval before sharing" (on). Only Budi can change it; Dewi sees it read-only with "Changed only by the owner". Effect as in spec/02 §8 (applies to documents submitted after the change; waiting documents stay waiting). Explanation: "In many companies the owner decides what is shared with customers. You can switch this on or off."
- PT Contoh Rajut: the setting is shown read-only as "Owner approval: off" (fixed in the prototype).
- Read-only for the label persona's own company except a disabled "Invite colleague (not in prototype)".

## S-03 Learn cards (list) and S-04 learn card (detail) – function 7, UC8

List: cards with title, one-line summary, tag, "Read" link. Readable without sign-in in the real app (here: always).

| Card | One-line summary | Tag | Related |
|---|---|---|---|
| LC1 | The rule for cut-and-sewn knitted garments. | Chapter 61 | LC2, LC3 |
| LC2 | What you can do if the fabric is knitted abroad. | Chapter 61 | LC1 |
| LC3 | Who writes the statement and who claims the duty. | Procedures | LC4 |
| LC4 | How long importers and exporters keep records. | Procedures | LC3 |
| LC5 | The printing alternative for woven garments. | Chapter 62 | LC1 |

Detail: title, text, example, "Source" line, "Rule text version", note "Self-check content, not legal advice." and links to related cards.

### LC1 – Knitted garments: knitting and making-up
- Text: "For knitted clothing (Chapter 61) that is cut and sewn, the CEPA rule is 'knitting and making-up (including cutting)'. The fabric must be knitted in Indonesia, and the garment must be cut and sewn in Indonesia. The yarn may come from another country. Fabric originating in the EU also counts."
- Example: "A T-shirt is sewn in Bandung from jersey knitted in Majalaya with imported yarn: the rule can be met. The same T-shirt made from jersey knitted in China and not further processed in Indonesia does not meet the rule."
- Source: CEPA Chapter 3, Annex 3-B (Chapter 61) and Art. 3.3 (cumulation). Rule text version of 2025 (negotiated text).

### LC2 – If your fabric is imported
- Text: "If the fabric of a cut-and-sewn knitted garment is knitted outside Indonesia and the EU, the garment does not meet the rule. Options: use fabric knitted in Indonesia, use fabric originating in the EU, or ship without the CEPA preference and pay the normal duty (up to 12 % for clothing). Check price, quality and delivery time before you change the fabric. Garments knitted to shape follow a different rule. In rare cases, further processing in Indonesia can give imported fabric its own origin (for example flocking together with dyeing or printing, CEPA Annex 3-B, Chapter 60); ask an expert before you rely on this."
- Example: "A label changes from jersey knitted in China to jersey knitted in West Java before it places the order."
- Source: CEPA Annex 3-B (Chapters 60 and 61); EU tariff (duty up to 12 % for clothing).

### LC3 – Statement on origin: who does what
- Text: "The exporter in Indonesia makes out the statement on origin on the invoice or on any other document that describes the product, with at least one English version, and is responsible that it is correct. A statement is valid for 12 months. The importer in Germany claims the lower duty in the import declaration and is responsible for the claim. Customs can check the claim before or after the goods are released."
- Example: "PT Contoh Garmen writes the statement on its commercial invoice. Musterlabel's customs broker enters the preference claim in the German customs system ATLAS."
- Source: CEPA Art. 3.17, 3.19, 3.24, Annex 3-C.

### LC4 – Keep your records
- Text: "Importers keep the statement on origin at least three years from the claim. Exporters keep copies of the statement and all records that show the origin at least four years from the statement. National law can require longer periods. Records may be kept in electronic form."
- Example: "An importer that claims the lower duty for a shipment in December 2028 keeps the statement on origin at least until December 2031."
- Source: CEPA Art. 3.22.

### LC5 – Woven garments: printing as a standalone operation
- Text: "For most woven garments (Chapter 62) the rule is weaving and making-up in Indonesia. Alternative: making-up, including cutting, of fabric that was printed before as a standalone operation. Printing counts only together with at least two preparatory or finishing operations (for example scouring, bleaching or heat setting) and if the value of all non-originating materials together is at most 50 % of the ex-works price. Printing a logo on a finished garment is not enough. Embroidered garments for women, girls and babies have their own rule."
- Example: "Imported woven viscose is printed, scoured and heat-set in Indonesia and then cut and sewn. If all non-originating materials together (fabric, thread, buttons) are 42 % of the ex-works price, the rule can be met."
- Source: CEPA Annex 3-A, Note 6(d), and Annex 3-B (Chapter 62).

## S-05 Glossary (function 7, sample of NFR03)

Table with search field: English | Deutsch | Bahasa Indonesia, with all terms of spec/06 §6, including the local fabric words.

## S-06 Case library (list) and S-07 case (detail) – function 9, UC8/UC10

List with filters (Chapter 61 / Chapter 62 / Current / Outdated). Each case: title, tags, status badge (Current / Outdated), "Demo review: Hendra Wijaya (FTA advisor, fictional) · rule set {version}". All cases are fictional demo cases.

### Case 1 – Knitted polo: local fabric chosen before the order (Current)
- Situation: "A German label planned a polo shirt from piqué knitted outside Indonesia. The self-check showed 'does not meet the rule'."
- What happened: "The producer offered piqué from a mill in West Java. Price and quality were tested with a sample. The style met the rule; the mill's documents stayed with the producer."
- Lesson: "Check the fabric before the order and ask the producer early for local fabric options."
- Tags: Chapter 61 · knitting · West Java. Rule set: R61-CS v0.1.
- Source line: "From a discussion in the learning circle 'Knitwear producers Bandung' (not shown), published with the consent of the companies involved (demo)."

### Case 2 – Printed woven blouse: value data needed (Current)
- Situation: "A printed viscose blouse used imported fabric that was printed, scoured and heat-set in Indonesia."
- What happened: "The result stayed 'unclear' until the producer calculated the values: all non-originating materials together (fabric, thread, buttons) were 42 % of the ex-works price, below the 50 % limit."
- Lesson: "Collect value data early: ex-works price and value of all non-originating materials."
- Tags: Chapter 62 · printing · value limit. Rule set: R62-PR v0.1 (demo).

### Case 3 – Hoodie: case based on an older rule set (Outdated)
- Banner: "Outdated: this case is based on the demo rule set R61-CS v0.0. Do not use it for new decisions."
- Situation and lesson: short placeholder text "Kept for history only." 
- Tags: Chapter 61 · outdated. Rule set: R61-CS v0.0 (demo).

## S-08 Learning circles (list) and S-09 thread – function 10, UC9/UC10

List of circles with name, language(s), members, last activity:
- "Knitwear producers Bandung" – Bahasa Indonesia – 24 members – last activity 29.08.2028
- "German labels – first CEPA shipments" – Deutsch, English – 17 members – last activity 31.08.2028
- "Woven garments and printing" – all languages – 31 members – last activity 25.08.2028

Post dates: question = last activity minus one day, answer = last activity (format by locale). Anonymous posts show no company; named users show their company; moderators show their role only.

Thread view: posts with author line, original language, and the translated-text block (spec/06 §5). Author types: named user with company, "Anonymous member (verified company)", moderator badge "FTA advisor" or "Community manager". A marked answer shows "Good answer · suggested for the case library".

New post (bottom of a thread or "New question" in a circle): text field, switch "Post anonymously to other users" with the note "Your company stays verified in the background. Moderators can see who you are." Button "Post". The post is stored with its text and its language (= interface language at the time of writing). It appears in the original only, with the note "Machine translation is simulated only for the demo posts." Posts are part of the demo state and are removed by a preset or reset.

### Thread 1 (circle "Knitwear producers Bandung")

Question – Anonymous member (verified company), original ID:
- ID: "Kain kami dirajut di Majalaya dari benang impor. Apakah kaos kami tetap memenuhi ketentuan CEPA?"
- EN: "Our fabric is knitted in Majalaya from imported yarn. Does our T-shirt still meet the CEPA rule?"
- DE: "Unser Stoff wird in Majalaya aus importiertem Garn gestrickt. Erfüllt unser T-Shirt trotzdem die CEPA-Regel?"

Answer – Hendra Wijaya, FTA advisor (moderator, fictional), original ID, marked "Good answer · suggested for the case library":
- ID: "Ya, bisa. Untuk pakaian rajut yang dipotong dan dijahit, ketentuannya adalah perajutan dan penjahitan (termasuk pemotongan) di Indonesia. Benang boleh impor. Simpan laporan produksi rajut sebagai bukti."
- EN: "Yes, it can. For cut-and-sewn knitted garments, the rule is knitting and making-up (including cutting) in Indonesia. The yarn may be imported. Keep the knitting record as evidence."
- DE: "Ja, das ist möglich. Für zugeschnittene und genähte Strickbekleidung lautet die Regel: Stricken und Konfektionierung (einschließlich Zuschneiden) in Indonesien. Das Garn darf importiert sein. Bewahren Sie das Strickprotokoll als Nachweis auf."

### Thread 2 (circle "German labels – first CEPA shipments")

Question – Jonas Weber, Musterlabel GmbH, original DE:
- DE: "Unser Zollagent fragt nach der Erklärung zum Ursprung. Wo finde ich sie?"
- EN: "Our customs broker is asking for the statement on origin. Where do I find it?"
- ID: "Agen kepabeanan kami menanyakan pernyataan asal barang. Di mana saya bisa menemukannya?"

Answer – Sari Putri, community manager, original EN:
- EN: "The exporter makes out the statement on origin on its commercial invoice. In the app the exporter uploads this invoice, and you find it in the evidence pack under Shipments."
- DE: "Der Ausführer gibt die Erklärung zum Ursprung auf seiner Handelsrechnung ab. In der App lädt der Ausführer diese Rechnung hoch, und Sie finden sie im Nachweispaket unter Sendungen."
- ID: "Eksportir membuat pernyataan asal barang pada faktur komersialnya. Di aplikasi, eksportir mengunggah faktur tersebut, dan Anda dapat menemukannya di paket bukti pada menu Pengiriman."

### Thread 3 (circle "Woven garments and printing")

Question – Anonymous member (verified company), original ID:
- ID: "Apakah sablon logo pada kaos sudah cukup untuk aturan pencetakan (printing)?"
- EN: "Is screen printing a logo on a T-shirt enough for the printing rule?"
- DE: "Reicht ein Siebdruck-Logo auf einem T-Shirt für die Druck-Regel?"

Answer – Hendra Wijaya, FTA advisor, original ID:
- ID: "Tidak. Sablon logo pada kaos jadi tidak menggantikan ketentuan yang berlaku. Kaos rajut yang dipotong dan dijahit (Bab 61) mengikuti ketentuan perajutan dan penjahitan. Alternatif pencetakan (printing) yang kita bahas di sini berlaku untuk pakaian tenun (Bab 62): kainnya harus dicetak sebelum dipotong, dengan minimal dua proses persiapan atau penyempurnaan, dan nilai seluruh bahan yang tidak berstatus asal paling banyak 50% dari harga ex-works."
- EN: "No. Printing a logo on a finished T-shirt does not replace the rule. A knitted T-shirt that is cut and sewn (Chapter 61) follows the rule 'knitting and making-up'. The printing alternative discussed here belongs to woven garments (Chapter 62): the fabric must be printed before cutting, with at least two preparatory or finishing operations, and all non-originating materials together may be at most 50 % of the ex-works price."
- DE: "Nein. Ein Logo-Druck auf einem fertigen T-Shirt ersetzt die Regel nicht. Ein zugeschnittenes und genähtes Strick-T-Shirt (Kapitel 61) folgt der Regel 'Stricken und Konfektionierung'. Die hier besprochene Druck-Alternative gehört zu gewebter Bekleidung (Kapitel 62): Dort muss der Stoff vor dem Zuschneiden bedruckt werden, mit mindestens zwei vorbereitenden oder veredelnden Arbeitsgängen, und alle Vormaterialien ohne Ursprungseigenschaft dürfen zusammen höchstens 50 % des Ab-Werk-Preises ausmachen."
