# Demo script

How to show the prototype in about six minutes, live or as a recording.
All data are fictional. Updated 26 November 2026 for the lecturer's
feedback: all parties of the order, the data for the EU customs systems,
and the AI reading that a person always checks.

## Before you start

1. Open `index.html?demo=1&lang=en` (double-click `index.html`, then add
   `?demo=1&lang=en` to the address). A dark **Demo** bar appears at the
   bottom. It is a presenter's tool, not part of the product.
2. Click **1 Start** in the bar. This resets the story.
3. Browser zoom 100 %, window at least 1366 px wide for the importer.
   For the exporter, narrow the window to phone width or use the
   browser's device view (390 px).
4. For a recording: hide bookmarks and other tabs, record the browser
   window only, and click **1 Start** right before each take.

The six buttons jump to prepared states of the same story and sign in
the person whose turn it is. The three name buttons switch the person
without changing the state. `x` hides the bar; `?demo=1` brings it back.

## The six-minute run

| Time | Click | Say |
|---|---|---|
| 0:00 | **1 Start** (Anna, importer) | "Anna buys for a German label. She plans a T-shirt from jersey knitted in China and wants to know before the order whether it can enter the EU duty-free under the CEPA." |
| 0:20 | *New style file* → *Create style file and run self-check* | "The fabric plan is the only thing she chooses. The self-check says: does not meet the rule. The rule is quoted from the agreement. And it says: self-check, not a legal decision." |
| 0:50 | *Change fabric plan* → *Fabric knitted in Indonesia* → save | "She can still change the fabric. Now the result is unclear: the app needs data from the producer." |
| 1:10 | **2 Request sent** (Dewi, exporter, phone width) | "Dewi works for the producer in Bandung. She sees one next step, the deadline in Jakarta time first, and Anna's message as machine translation with the original." |
| 1:40 | *Planned production data* → save | "Two questions. The self-check runs on her answers: meets the rule. Anna sees the countries, not the name of the mill." |
| 2:00 | *Fabric purchase invoice* → choose file → demo document | "The AI only reads. Nothing counts until Dewi has confirmed it, and the app makes no legal decision. One date is read wrongly on purpose (17 instead of 11 September), and nothing points at it." Correct the date, confirm, *Only our company*, submit. |
| 2:40 | **3 Owner approves** (Budi) | "In many Indonesian companies the owner decides what leaves the company. Budi has his own sign-in and his own list. He approves, or returns a document with a comment." Open one document, approve. |
| 3:10 | **4 Shipment** (Dewi) | "All documents are complete. Dewi confirms the actual production. Only now does the app show the data for the statement on origin, as a draft: the exporter signs and is responsible." |
| 3:40 | **5 Evidence pack** (Anna) | "Anna's overview: where the order stands, what the customs broker needs, what is at stake: 4,608 euros of duty against 534 euros of fees. She confirms that she is responsible for the claim and creates the evidence pack." Tick the box, create the pack, scroll through it. |
| 4:20 | In the pack: *Data for the import declaration* → *Send to customs broker* | "No double entry: what the app has already checked goes to the customs broker as data. What only the broker knows, like freight for the customs value, is listed apart. The broker files in ATLAS, the German customs system; later the same data can go to the EU Customs Data Hub. Sending is simulated here; the data file is real." |
| 4:50 | **6 Duty claim** → *Shipments* → *Record claim date* | "After the broker has filed the claim, the app shows how long to keep the records: three years for the importer, four for the exporter." |
| 5:10 | Demo bar: *Who is involved* | "Two accounts, six parties. Each sees what its step needs. The mill's name stays with the exporter. Customs is not a user of the app; it gets the declaration from the broker." |
| 5:30 | *Learn* → a course → answer one question; *Learning circles* | "The rules are learned at the step where they are needed: short courses, and a forum where producers and labels ask and share. A good answer can be suggested for the case library." |

If something does not react during a live demo, click the chapter
button again. It rebuilds that state exactly.

## Two windows side by side

Open the prototype in two windows of the same browser: sign in as the
importer in one and as the exporter in the other. They share the demo
data, so a step in one window shows up in the other without a reload.
Each window keeps its own person and its own language.

This works when the prototype is served from a web address (GitHub
Pages or a local server). When opened by double-click (`file://`), some
browsers do not pass changes between windows; reload the other window
in that case.

## Direct links

`index.html?preset=C&persona=owner&lang=id` opens a prepared state
directly. `preset` = A–F, `persona` = label | producer | owner,
`lang` = en | de | id, `demo` = 1 | 0.

| Preset | State | Whose turn |
|---|---|---|
| A | nothing created yet | importer |
| B | request sent | exporter (Dewi) |
| C | two documents wait for approval | owner (Budi) |
| D | evidence complete, shipment registered | exporter (Dewi) |
| E | exporter finished | importer |
| F | evidence pack created | importer |
