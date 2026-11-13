# Design and development guidelines

What the prototype actually does, for Task 8. Data, rules and legal
texts follow the team brief in `brief/`; the interface was redesigned
afterwards into two company accounts (see README, "Where this build
departs from the team brief").

## 1. Principles

1. **One core, two accounts.** Same data, rules and state for both
   companies; each sees its own steps of one shared process.
2. **Internationalisation first.** No text, date or number is
   hard-coded: everything goes through `t()` and `js/format.js`.
3. **Surface and deep culture.** Besides language and formats, the
   business logic adapts too: owner approval, "next step first",
   visibility of documents, polite reminders (Kersten et al. 2002).
4. **Clear, calm, honest.** Two separate results, no legal promises,
   AI output always labelled, neutral words, simulations named.

## 2. Technology

Plain HTML5, CSS3 and JavaScript (ES2020). No framework, no build
step, no package, no CDN, no web font, no external request. Classic
`<script>` tags in a fixed order, one namespace `window.FOC`, hash
routing, state in `localStorage` with an in-memory fallback. Icons are
inline SVG from Lucide (ISC licence, noted in `js/icons.js`).

## 3. How the apple-design skill was applied

The interface was rebuilt with the `apple-design` skill (Apple's WWDC
design guidance translated for the web). What it changed, by principle:

| Principle | In the prototype | Where |
|---|---|---|
| Response: feedback on press, no delay | every button, tile, row and tab reacts on `:active` (slight scale, darker fill) within 100 ms; no artificial waits on the input path | `.btn:active` etc. in `css/style.css` |
| Materials: translucent chrome | header, bottom tab bar and sticky action bars are blurred translucent layers the content scrolls under; a dialog dims the page behind it | `--material`, `backdrop-filter` |
| Spatial consistency | a dialog is a sheet that rises from the bottom edge on a phone and leaves the same way; menus grow out of their button (`transform-origin`) | `.dialog`, `.menu` |
| Interruptible motion | open/close states are CSS transitions from the current value, not locked keyframes; nothing blocks input while it moves | `.dialog-scrim.is-closing` |
| Typography | system font; tracking tight on titles (−0.02em), open on small text; leading tight on titles, 1.5 on body; sizes and spacing in `rem` so the user's text size is respected | type rules, `--s1…--s7` |
| Simplicity | one primary action per screen; one accent colour; status colour only inside badges; five navigation items | next-step card, `NAV` in `js/ui.js` |
| Wayfinding | every screen has a title, an active navigation item and a back link; the process stepper says where the process stands and whose turn it is | `FOC.ui.shell`, `FOC.ui.stepper` |
| Feedback: status, completion, warning, error | badges and stepper; toasts after every action; neutral notices; inline validation | `FOC.ui.toast`, `.field-error` |
| Agency and forgiveness | Undo after sending the request; "Withdraw and check again"; a confirmation only for the one destructive action (reset) | `js/actions.js` |
| Specific labels | navigation names its contents: Styles, Shipments, Tasks, Approvals, Learn | `nav.*` strings |
| Reduced motion / transparency / contrast | each has its own media query: no travel or scale; solid chrome; stronger borders and darker secondary text | end of `css/style.css` |

Not taken over: gesture-driven springs with velocity hand-off need a
spring library, and the prototype allows no external code. Nothing in
it is dragged or flicked, so CSS transitions cover every motion. SF
fonts and SF Symbols are Apple assets and are not used. A dark theme
was left out so that the documented contrast ratios stay valid.

## 4. Design tokens

Colours are the brief's tokens (`css/style.css`, `:root`):

| Token | Value | Use | Contrast on white |
|---|---|---|---|
| `--bg` / `--surface` | `#F6F7F9` / `#FFFFFF` | page / cards | – |
| `--text` | `#1C2430` | main text | 15.6:1 |
| `--text-muted` | `#5A6472` | secondary text | 6.0:1 |
| `--border-input` | `#7D8796` | input borders | 3.6:1 |
| `--primary` | `#1D4E89` | buttons, links, focus | 8.4:1 with white |
| `--meets-text` / `-bg` | `#1B6B43` / `#E6F4EC` | meets the rule, complete | 5.7:1 |
| `--notmeet-text` / `-bg` | `#9A3324` / `#FBEAE7` | does not meet the rule | 6.3:1 |
| `--unclear-text` / `-bg` | `#7A4F00` / `#FFF3D6` | unclear, returned | 6.5:1 |
| `--needed-text` / `-bg` | `#3E4C5E` / `#EEF1F5` | still needed, later | 7.7:1 |
| `--approval-text` / `-bg` | `#3B4BA0` / `#ECEFFC` | waiting for approval | 6.8:1 |
| `--ai-text` / `-bg` | `#5B3E96` / `#F1ECFA` | AI-read | 7.0:1 |

The brand colour is a deep blue that belongs to neither country's flag.
Departures from the brief's tokens, made in the redesign: card radius
14 px (brief: 8/12), control radius 10 px, spacing in `rem`.

Status is never colour alone — each badge has an icon and a word:
check (meets, complete), cross (does not meet), question mark
(unclear), empty circle (still needed), hourglass (waiting for
approval), arrow back (returned), lock (held by the producer, later),
paper plane (requested), a literal "AI" tag (AI-read).

## 5. One responsive layout

| Width | Navigation | Content |
|---|---|---|
| < 1024 px | bottom tab bar, five items | one column; tables turn into cards, each value naming its column; dialogs are bottom sheets |
| ≥ 1024 px | left side bar, same five items | up to 66 rem; results and documents sit side by side; dialogs are centred panels |

Which navigation shows depends on the screen width only, never on the
account. Touch targets are at least 44 px; inputs are 16 px so iOS does
not zoom; safe-area insets are respected.

## 6. Adaptation per country

| Aspect | German importer | Indonesian exporter | Level |
|---|---|---|---|
| Home screen | next step, then counters and the table of all styles | next step, then the steps in order | deep |
| Hierarchy | staff act alone | owner approval before a document counts; can be switched off | deep |
| Communication | direct, formal "Sie" | "Anda", greetings with Ibu/Bapak, every request shows the person behind it | surface + deep |
| Problems | open points listed plainly | neutral words, no ranking; a return carries a polite comment | deep |
| Confidentiality | sees the status of a restricted document, not the file | decides who sees each document; the mill's name stays hidden | deep |
| Formats and time | de-DE / en-GB, Berlin first | id-ID, Jakarta (WIB) first | surface |
| Reminders | – | only 08:00–20:00 WIB, not on public holidays | deep |

National scores (Hofstede) are averages, not descriptions of people;
these are hypotheses for the test.

## 7. Internationalisation and formats

`en`, `de`, `id`; one sentence per key with `{placeholders}`; a missing
key falls back to English. History entries store keys, so they re-read
in the current language.

| Example | en | de | id |
|---|---|---|---|
| Date | 15/09/2028 | 15.09.2028 | 15/09/2028 |
| Time | 17:00 | 17:00 | 17.00 |
| Euro | €38,400.00 | 38.400,00 € | €38.400,00 |
| Rupiah | IDR 122,500,000 | 122.500.000 IDR | Rp122.500.000 |

Deadlines always show both time zones, the reader's own first. A
deadline typed in a form is always read as Jakarta time.

## 8. Accessibility

Semantic HTML, a label for every input, a visible 3 px focus ring,
toasts in `aria-live`, dialogs that take and return focus and close on
Escape, 4.5:1 text contrast, 44 px targets, no horizontal scrolling at
360 px, and the three user-preference modes of section 3.
