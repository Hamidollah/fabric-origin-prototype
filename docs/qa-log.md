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
