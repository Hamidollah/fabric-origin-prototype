# 10 – Shared core contract (German and Indonesian side)

Both sides build on the same core. This file fixes the interface between the core and the screens, so that the German desktop and the Indonesian mobile view can be built separately and still work together. Changes to this contract are agreed by both sides and written into CHANGELOG.md.

## 1. Ownership

| Part | Files | Owner |
|---|---|---|
| Core: namespace, state, actions, selectors, rules, format, i18n core, router, controls, demo data | `js/namespace.js`, `js/state.js`, `js/rules.js`, `js/format.js`, `js/i18n.js`, `js/router.js`, `js/controls.js`, `data/demo.js`, structure and EN/DE parts of `data/content.js` | German builder; changes agreed with the Indonesian team |
| Shared components (neutral, unstyled structure) | `js/components.js` | German builder |
| Desktop screens and design | `js/screens/label.js`, desktop parts of `js/screens/shared.js`, `css/desktop.css` | German members |
| Mobile screens and design, Indonesian texts | `js/screens/mobile.js`, mobile parts of `js/screens/shared.js`, `css/mobile.css`, `i18n/id.js`, ID content in `data/content.js` | Indonesian members |
| Base styles | `css/base.css`: reset, prototype bar, phone frame, desktop tokens only | German builder |

## 2. Rules for screens

1. Screens never change the state directly. They call **actions** (§4).
2. Screens never read data of other roles from the raw state. They use **selectors** (§5); the selectors apply the visibility rules of spec/02 §8 centrally.
3. Screens get all texts from `FOC.t()` or content, and all dates, times and numbers from `FOC.format`.
4. CSS is scoped: the app root has `data-view="desktop"` or `data-view="mobile"`. `css/desktop.css` only uses selectors under `[data-view="desktop"]`, `css/mobile.css` only under `[data-view="mobile"]`. Shared components output semantic HTML with neutral class names (`foc-badge`, `foc-card`, …) and no inline styles, so that each side styles them itself. The mobile team may also write its own mobile components.

## 3. State schema (`FOC.state`, saved under `foc-state`)

```js
{
  specVersion: "1.4",
  preset: "A",                       // last applied preset
  demoNow: "2028-09-04T07:00:00Z",   // demo today (spec/02 §2)
  timeJumpDone: false,
  persona: "label",                  // label | producer | owner | mill
  lang: "en",                        // en | de | id | xx
  approvalSetting: { contohgarmen: true, contohrajut: false },
  style: null | {                    // ST-2028-014 (the read-only styles are fixtures in data/demo.js)
    createdAt, fabricPlan, fabricCountry, planLocked,
    request: null | { sentAt, dueAt, message: { text, lang, fixture: true|false } },
    productionData: null | { knittingCountry: "ID"|"OTHER", makingUp: "OWN_FACTORY_ID"|"OUTSIDE_ID", savedAt },
    actualProduction: null | { asPlanned: true, confirmedAt }
  },
  items: {                           // E1, E2, E3, E5
    E1: { state, docId: "D1", visibility: "producer" | "producerAndLabel" | "millAndProducer",   // E2: millAndProducer (fixed); E5: producerAndLabel (fixed)
          fields: { invoiceDate: { value, confirmed, edited }, … },
          submittedAt, decisions: [ { decision: "approve"|"return", comment: { text, lang }, at } ] },
    …
  },
  millRequest: null | { sentAt, dueAt, message: { text, lang, fixture } },
  shipment: null | { id: "SH-2028-031", registeredAt, packCreatedAt, claimDate },
  history: [ { id: "H6", at, actor, template, params } ],
  posts: [ { threadId, author, anonymous, text, lang, at } ],
  ui: { producerView: "next" | "all" },
  draft: null | { itemId, step, fields, visibility }   // discarded on persona switch or leaving the flow
}
```


## 4. Actions (`FOC.actions`)

Each action checks its preconditions, changes the state, adds the history entries of spec/02 §13 with the time rule of spec/02 §2, runs the time-jump check, saves the state and returns `{ ok, error }`. Errors are i18n keys (e.g. `error.planLocked`).

| Action | Precondition | History |
|---|---|---|
| `createStyle(plan, country)` | no style yet | H1, H2 |
| `changeFabricPlan(plan, country)` | not `planLocked` | H3 |
| `sendRequest(dueAtUtc, message)` | plan `indonesia` | H4 |
| `saveProductionData(knittingCountry, makingUp)` | request sent; no `actualProduction` | H5 |
| `startUpload(itemId)`, `confirmField(key)`, `editField(key, value)`, `setVisibility(value)`, `cancelDraft()` | E1/E3: persona producer, request sent, state `needed` or `returned`. E2: persona mill, state `requested` or `returned`. E5: persona producer, `exporterData()` not null, E4 confirmed, state `needed` or `returned`. For `returned`: fields start as not confirmed | – |
| `submitUpload()` | all fields confirmed | H6 / H8 / H9 / H14 / H11 (after return) |
| `sendMillRequest(dueAtUtc, message)` | E2 `needed` | H7 |
| `withdrawDocument(itemId)` | persona = uploader of the item; item `awaitingApproval` or `complete`; no evidence pack created | HX |
| `decideApproval(itemId, decision, comment)` | item `awaitingApproval`; persona owner | H10 |
| `setApprovalSetting(companyKey, on)` | persona owner; company `contohgarmen` | HX |
| `confirmActualProduction(asPlanned)` | shipment registered; exporter data gate open | H13 |
| `createEvidencePack(confirmed)` | export check ok; `confirmed === true` | H15 |
| `recordClaimDate(date)` | pack created | H16 |
| `exportOwnRecords(persona)` | style exists | HX |
| `addPost(threadId, text, anonymous)` | verified persona | – |
| `applyPreset(letter)`, `reset()` | – | preset history |

## 5. Selectors (`FOC.select`), all with the viewing persona

| Selector | Returns |
|---|---|
| `ruleResult(viewer)` | `{ result, reasonKey, params }` (spec/02 §7, texts per viewer) |
| `docStatus(viewer)` | overall document status and E1–E3 states with viewer texts |
| `item(itemId, viewer)` | state key, text key, `canOpen`, fields (only if allowed), visibility |
| `tasks(persona)` | ordered task list; first element = "Next step" |
| `approvals()` | items waiting for the owner |
| `exporterData()` | `null` if the gate of spec/02 §11 is closed, else the data and the statement draft |
| `exportCheck()` | `{ ok, blockers: [textKey, …] }` (spec/03 L-06) |
| `history(viewer)` | entries with viewer rules (mill name hidden for the label, no returns for the label) |
| `dashboard()` | rows and counters for L-01 |

## 6. Routes and screen IDs

| Route | Screen ID |
|---|---|
| `#/start` | S-00 |
| `#/signin/{persona}` | S-01 |
| `#/{persona}/company` | S-02 (label: L-08) |
| `#/{persona}/learn`, `#/{persona}/learn/{cardId}` | S-03, S-04 |
| `#/{persona}/glossary` | S-05 |
| `#/{persona}/cases`, `#/{persona}/cases/{caseId}` | S-06, S-07 |
| `#/{persona}/circles`, `#/{persona}/circles/{threadId}` | S-08, S-09 |
| `#/label/dashboard` | L-01 |
| `#/label/new` | L-02 |
| `#/label/style/{styleId}` | L-03 (ST-2028-014) or L-03R |
| `#/label/request/{styleId}` | L-04 (dialog over L-03) |
| `#/label/shipments` | L-05 |
| `#/label/export/{shipmentId}` | L-06 |
| `#/label/pack/{shipmentId}` | L-07 |
| `#/producer/tasks` | P-01 |
| `#/producer/request/{styleId}` | P-02 |
| `#/producer/production/{styleId}` | P-03 |
| `#/producer/upload/{itemId}/{step}` (`choose`, `confirm`, `visibility`) | P-04, P-05, P-06 |
| `#/producer/mill-request/{styleId}` | P-07 |
| `#/producer/styles`, `#/producer/styles/{styleId}` | P-08a, P-08b |
| `#/producer/shipment/{shipmentId}` | P-09 |
| `#/owner/approvals`, `#/owner/approval/{itemId}`, `#/owner/tasks` | O-01, O-02, O-03 |
| `#/mill/tasks`, `#/mill/upload/E2/{step}`, `#/mill/done` | M-01, M-02, M-03 |

The mobile team may add sub-routes for its own navigation, as long as these routes keep working (presets and test links use them).
