# 07 – Prototype controls and start points

Helpers that are not part of the product: switching personas, start points, reset and a translation check. They help us to demonstrate the prototype and to show single situations quickly. They must look clearly different from the product.

The user test (Task 9) is planned separately: a small, informal test with a few people. The prototype contains no test tooling (no test log, no questionnaire).

## 1. Prototype bar

Thin dark bar (#2B2F36, white text) at the top of every screen: "Prototype · fictional data" and a button "Controls". Not printed, not part of the phone frame. Desktop shortcut Alt + P.

## 2. Control panel

Side panel (desktop) or full-screen sheet (phone):

1. **Persona:** Anna · Dewi · Budi · Rina. Switching keeps the demo state (drafts are discarded, spec/02 §8). If the current language is not offered for the new persona, switch to EN.
2. **Language:** the languages of the current persona (spec/06 §4); plus `xx` (pseudo-locale, Could).
3. **Start point (preset):** A–F (§3), with the confirmation "Reset the demo to this start point?".
4. **Reset:** preset A and the start page.
5. **Translation check** (Should): missing keys within the coverage of spec/06 §4 and remaining `// REVIEW` marks per language.
6. **About:** spec version (from CHANGELOG), build date.

## 3. Start points (presets)

| Preset | Demo today | State | Shows |
|---|---|---|---|
| A | Mon 04.09.2028 | ST-009, -011, -012; ST-014 does not exist; form prefill `imported`/China | start of the label's flow |
| B | Mon 04.09.2028 | ST-014, plan `indonesia`, request sent, plan locked (H1–H4). Unclear (R3). Documents 0 of 3. | producer receives the request |
| C | Wed 13.09.2028 | E0 saved (Indonesia, own factory); E1 (date correct 11.09.2028, visibility only producer) and E3 (visible to label) waiting for approval; E2 requested (H1–H8). Meets (R4). Documents 0 of 3. | owner approval, mill upload |
| D | Fri 03.11.2028 | E1–E3 complete (H1–H10), time jump done, shipment registered (H12). E4 and E5 open. | exporter at shipment; label sees blockers |
| E | Fri 03.11.2028 | E4 confirmed, E5 uploaded and approved (H13, H14, H10 approval of E5 at 03.11. 09:22 WIB by the time rule). Ready for the pack. | label creates the evidence pack |
| F | Mon 06.11.2028 | Pack created (H15); claim date not recorded. | end of the story, claim date |

**A preset resets:** all demo data (styles, items, documents, drafts, history, shipment, forum posts written in the session, view choices such as "Next step / All tasks", time jump flag). **A preset keeps:** language and the open control panel.

## 4. URL parameters (direct links)

`index.html?persona=producer&lang=en&preset=B` opens directly at the persona's start screen (skips S-00 and S-01). Useful to send a link to a teammate or a test person.

- Parameters: `persona` = label | producer | owner | mill; `lang` = en | de | id; `preset` = A–F.
- After applying them, remove them from the address bar (`history.replaceState`), so that a reload keeps the current progress instead of resetting to the preset.

## 5. Ideas for the small test (Task 9, not binding)

The team decides how to test. These situations fit the prototype and the start points:

- Label (desktop, preset A): "Your company plans a basic T-shirt from cotton jersey made in China. Can it enter the EU duty-free under the CEPA? What can you change?"
- Producer (mobile, preset B): "Find out what you need to do next, give the production data and upload the fabric invoice. Only your company should see it." (Does the person notice the wrong invoice date?)
- Owner (mobile, preset C): "Check the documents your staff submitted and decide."
- Label (desktop, preset D, then E): "Can you already prepare the documents for your customs broker? What does it cost?"
- Short questions afterwards: "What is the difference between the two results?", "Who makes the statement on origin?", "Who can see the fabric invoice?", "Does 'complete' mean that customs will accept the claim?"
