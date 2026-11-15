# Check loop

After each stage the prototype was checked, the findings fixed, and
the check repeated until a full pass found nothing new. Checked by
Claude (Fable 5.2) in a browser on a local web server. Not checked:
opening by double-click (`file://`), real phones, a screen reader, the
print preview. A person should repeat the click-through before a test.

What a full pass covers:

- every screen of the importer, the exporter's staff member and the
  owner, in four prepared states (A, C, D, F), in English, German,
  Indonesian and the 40 %-longer pseudo-language, at 1366 px and
  375 px: no raw key, no "undefined", no horizontal scrolling, no
  console error;
- the product rules of the brief (spec/01 section 6);
- the special cases: "does not meet" and change of plan, return with a
  comment, "withdraw and check again", R5 and R6, language switch in
  the middle, reset, reload, switch of account and of person.

## Pass 1 – 14 Nov 2026, after the review fixes

| Finding | Fix |
|---|---|
| No "Self-check, not a legal decision" on the statement data | note added to the statement card |
| Rule-version check always ticked without saying it is simulated | text says it is simulated |
| "Open evidence items" counted a read-only style | counts the clickable style only |
| German history: "hat der Stoffhersteller … gebeten" | own sentences for the importer's view |
| Reminder button shown when nothing was open | shown only while steps are open |

Re-check: all five confirmed in the browser, no console error.

## Pass 2 – 14 Nov 2026, after owner sign-in, overview, courses, forum, demo bar

| Finding | Fix |
|---|---|
| Staff member could approve her own documents | only the owner can; action refuses, screen redirects |
| Navigating in the importer's window would have thrown away the exporter's unfinished upload (shared data) | only the uploading person's window discards a draft |
| Threads answered by a moderator were not shown as answered | answered = a moderator replied or a good answer is marked |
| "1 replies" | "Replies: 1" in all three languages |
| Learn cards and cases fell back to English without saying so | a note says the text is not yet available in the language |

Re-check: full sweep at both widths, 0 findings; quiz, new thread,
"helpful", link from thread to case, sync between windows (simulated
with a storage event) all confirmed.

## Pass 3 – 14 Nov 2026, after the new design

Checked against the research protocol, the user's taste file, the
skills named in `design-guidelines.md` section 3, and the brief.

| Finding | Fix |
|---|---|
| Stage line inside the order block was a card in a card | flattened inside the block |
| Course feedback used a coloured side stripe | full frame and tint |
| Tracked capitals above every block ("eyebrows"), table heads in capitals | plain small bold labels |
| Five "big number" tiles on the overview | one row of plain counters above the table |
| Glass effect on header and tab bar | solid surfaces |
| Step rows on a phone squeezed the title into a narrow column | status moves under the text below 560 px |
| Help link had a 24 px touch area | 40 px |
| First navigation item said "Styles" but opens the overview | "Overview" |

Re-check: full sweep at 1366 px and 375 px, 0 findings, no console
error. Small touch targets left: links inside a sentence (allowed) and
the style names in the table (the whole row is clickable).

Known and left as it is:

- Middle dots as separators in sub-lines (the user dislikes them in
  documents); changing them touches many strings in three languages.
- The Indonesian layer has no Indonesian reference behind it; it is a
  proposal for the Indonesian team members.
- German and Indonesian texts are unreviewed drafts.

## Pass 4 – 14 Nov 2026, a little more colour

Request: more colour, without overdoing it. Each colour got a job:

| Change | Job |
|---|---|
| Three-colour brand line at the top of the header (navy, teal, copper as hard stops) | brand, without a coloured surface |
| Navigation strip on a light accent tint, icons in the accent colour | shows where the navigation is |
| Done and current stages in the accent colour (teal for the importer, copper for the exporter) | progress, and each country in its own colour |
| State of the process on a tinted band; order block with a tinted head | the two places a user looks first |
| Possible saving after fees as the one large number, in the "meets" green, labelled as an estimate | what the app is worth to the importer (Task 2a) |
| Secondary buttons, active filter, course score in the accent colour | interaction, not decoration |
| Footer on a panel | the page clearly ends |

Finding in the pass: a second, bluish tint for the waiting state made
four hues in one block. Fix: one tint for the state band.

Re-check: full sweep at 1366 px and 375 px, 0 findings, no console
error. White text on teal 6.0:1 and on copper 6.9:1; the saving in
green on its tint 5.7:1.

Finding after pass 4, while checking the new screenshots: thread 1
(T-shirt from imported yarn) linked to case 1 (polo shirt from local
piqué). The two are about different garments. Fix: link removed; the
mark "Good answer · suggested for the case library" still shows that a
moderator can turn an answer into a case (UC10).

## Pass 5 – 15 Nov 2026, workspace and responsive design

Request: make the interface clearer, more modern, and responsive.

- Replaced the decorative header stripe and tinted navigation band with
  a neutral frame, a left sidebar from 1280 px, horizontal navigation
  at 1024–1279 px, and bottom navigation on smaller screens.
- Reworked type hierarchy, spacing, buttons, inputs, lists, and status
  labels in the shared theme. Inter stays self-hosted.
- Moved the active order and estimate into adjacent panels. The customs
  checklist shows a completion count and expands on demand; recent
  history follows the styles list in a separate disclosure.
- Put the exporter's next action before its process tracker.
- Made mobile style rows into compact labelled cards, with status and
  dates grouped into two columns. No data fields were removed.
- Added the new interface labels to English, German, and Indonesian.

Verification used installed Playwright Chromium in an isolated browser
context, without changing the user's live demo state:

- Initial layout sweep: 30 routes/states × 4 languages (`de`, `en`,
  `id`, and the expanded `xx` test locale) × 4 widths (360, 768, 1024,
  1440 px): 480 rendered views, no document overflow or JavaScript errors.
- After the mobile-card refinement: 36 additional cases at 320, 390,
  and 600 px, including expanded checklist/history and open language
  menus. No horizontal overflow; menus remained within the viewport.
- Real click paths: choose account, sign in, create a style, switch
  language, open/close menus, switch account. All passed.
- Keyboard: Enter toggles the checklist, all six rows become visible,
  focus has a visible outline, and Escape closes the account menu.
- Print-media check: evidence pack renders as A4 PDF with application
  navigation hidden. JavaScript syntax checks passed for all 18 files.
- Visually reviewed the overview, welcome page, exporter tasks, form,
  and learning area at desktop and mobile sizes. Current reference
  screenshots: `docs/screenshots/redesign/`.

Calculated contrast: primary button 12.0:1; teal text on white 6.2:1;
secondary text on the page ground 5.3:1; input border on white 3.0:1.
No real-device or screen-reader validation was performed.

## Pass 6 – 15 Nov 2026, company entry and shared workspace

Following feedback, both account choices are now side by side on desktop,
with labelled company roles and German/Indonesian flags. The decorative
divider inside each choice was removed. The accounts share a green-grey
page ground and teal accent. The importer has a single primary action,
an icon and clearer text hierarchy; the exporter groups the next task,
progress and the incoming request together. The no-request state groups
the explanation with the account-switch link.

The task-list approach was informed by the [Scottish Government Design
System](https://designsystem.gov.scot/patterns/task-list) and the
[Alberta workspace pattern](https://design.alberta.ca/examples/workspace/).
The layout sweep was repeated for 480 views across four widths and four
languages; no page errors, redirects, or horizontal overflow were found.
Sign-in, creation of a style, disclosures, menus, language switching,
320–600 px layouts, and the print layout were checked again. Reference
screenshots in `docs/screenshots/redesign/` show the revised layout.

## Pass 7 – 15 Nov 2026, measured quality pass

Measured before the redesign of passes 5 and 6 was merged in; the
fixes were carried over onto it afterwards.

Until now the checks were done by reading and clicking. This pass
measured: Lighthouse 13.6 (simulated phone on slow 4G, and desktop),
axe-core 4.14 on every screen, and scripted keyboard tests, in Chrome
on a local web server and opened as a file. Checklists: the skills
named in `design-guidelines.md` section 3, point 5.

| Signal | Conditions | Before | After |
|---|---|---|---|
| Lighthouse accessibility | welcome / importer home / exporter home, phone | 100 / 95 / 95 | 100 / 100 / 100 |
| Lighthouse best practices | same three pages | 100 | 100 |
| Lighthouse SEO | same three pages | 91 | 100 |
| Lighthouse performance | phone, slow 4G, server without compression | 71 / 67 / 72 | 71 / 72 / 72 |
| Lighthouse performance | phone, slow 4G, server with gzip (like a web host) | not measured | 94 / 96 / 94 (260 KiB) |
| Lighthouse performance | importer home, desktop | 98 | 98 |
| Layout shift (CLS) | both home screens, phone and desktop, slow 4G | up to 0.068, depending on timing | 0 |
| Page weight | first load, everything | 1,009 KiB | 665 KiB |
| axe-core | 408 screens: both accounts and the owner, states A–F, 1366 px and 390 px | 2 rules broken on every screen | 0 |
| Horizontal scrolling | 320 px, en / de / id / pseudo-language, 816 screens | 8 screens | 0 |
| Console | opened by double-click (`file://`) | 1 error on every load | 0 |

| Finding | Fix |
|---|---|
| The header logo was a 387 KB picture, 2172 px wide, shown 156 px wide | `logo-horizontal.webp`, 20 KB, with fixed dimensions; the PNG stays as the master |
| On a phone the account button had no name for a screen reader (its text was removed, not hidden) | the names stay in the button, hidden from the eye only |
| The language button was announced as "Language" while showing "EN" | it says "Language: English EN" |
| Menus claimed to be menus but had no arrow keys; Escape left the focus nowhere | arrow keys, Home/End, Escape back to the button, Tab closes |
| Tab could leave an open dialog and reach the page behind it | Tab goes round inside the dialog |
| After an action, a tab, a filter or a language change the focus fell back to the top of the page | the same control has the focus again |
| The counter on "Approvals" used a label that screen readers ignore | hidden text in the link |
| An empty form showed its message without telling a screen reader, and left the focus on the button | message with `role="alert"`, empty field marked, focus moved to it |
| The fallback dialog for "Copy text" had a text field without a name | named by the dialog title |
| Originals in the forum, English fall-back texts, rule quotes: no language set | `lang` on each |
| Account cards on the welcome page were buttons that changed the page | links |
| The whole page faded in again after every action and every tab | only a new screen fades in |
| The page jumped down 56 px when the scripts had drawn the header | the empty header keeps its height |
| Text moved when Inter replaced the system font on a slow connection | stand-in font scaled to Inter's line length |
| Style number and tariff heading broke onto two lines in the styles table | kept on one line |
| At 320 px the status badge pushed a table card wider than the screen (Indonesian) | the column name gives way |
| Opening by double-click logged an error: the browser refuses a manifest from a file | the manifest is linked on a web host only |
| No page description; browser colour and app icons still in the blue of the first design | description in the reader's language; white theme colour; icons drawn from the WeaveBridge mark |
| A toast with "Undo" left after 6 s even while the pointer was on it | it waits under the pointer and under the focus |
| "2 document(s)", "2 Dokument(e)" | "Documents waiting …: 2" |
| Straight quotes in English and Indonesian texts | “ ” |
| A label above the headline on the welcome page and on a learn card | removed; the product name is in the footer, the chapter under the title |
| Field focus ring still in the old blue, welcome cards with their own corner radius, one unused style rule, a file header describing the first design | cleaned up |

Re-check: Lighthouse and axe-core as in the first table; 35 keyboard
and focus checks and 27 form and dialog checks pass; every screen at
320, 390, 640 and 1366 px in four languages without horizontal
scrolling, raw key or console message.

Known and left as it is:

- Without compression, performance on a phone stays at about 72:
  600 KiB of scripts and styles arrive before the first screen. A web
  host compresses them (94–96 measured with gzip). They are not
  minified and not split, because the brief asks for no build step and
  readable files.
- Cache lifetimes and security headers belong to the web host, not to
  these files.
- Learn cards and cases have no Indonesian version (brief).
- Middle dots as separators (see pass 3).
- Still not checked: a screen reader, real phones, the print preview.
