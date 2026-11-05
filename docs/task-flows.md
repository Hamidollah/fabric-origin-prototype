# Task flows

The four flows from spec section 5, step by step, with the screen each
step happens on. These are also the flows used for the usability test
(the moderator panel's "Start task 1" - "4" buttons jump straight to
each flow's starting state).

## Task 1 - Label: create KT-01, see Unclear, request evidence

1. **S1 Start** - choose the "German label" role.
2. **L1 Dashboard** - click "New style".
3. **L2 New style** - fill in the style number, name, garment type (HS
   heading auto-suggested), materials, and the two production steps
   with country and region. Inline validation catches anything
   missing before it submits.
4. On submit, land on **L3 Style file**: the rule self-check already
   shows **Unclear**, with the one-sentence reason ("the knitting
   location and the cutting and sewing location are not yet confirmed
   by evidence"), the rule version, and the legal note.
5. Click "Request evidence" to open **L4 Request evidence**: review
   the prefilled message, pick a due date, send it.
6. A confirmation toast appears with **Undo** (about 6 seconds). The
   style file now shows each evidence item as "Document still needed"
   with its due date, and a "Give feedback" link.

```mermaid
flowchart TD
    A[S1 Start: pick German label] --> B[L1 Dashboard]
    B -->|New style| C[L2 New style form]
    C -->|Submit, validated| D[L3 Style file: Unclear]
    D -->|Request evidence| E[L4 Request evidence dialog]
    E -->|Send request| F[Toast: Evidence requested + Undo]
    F --> G[L3 Style file: due dates set, Give feedback]
```

## Task 2 - Merchandiser (and mill, same pattern): upload and confirm evidence

1. **S1 Start** - choose "Indonesian producer" (merchandiser) or
   "Fabric mill" (staff).
2. **P1 My tasks** - the next outstanding item shows as one big card
   with a one-sentence reason why it's needed.
3. **P2 Request** - read the reason, the learn-card link, the due date
   in both Jakarta and Berlin time, and the label's message (shown as
   a simulated machine translation, original collapsed below). Tap
   "Start".
4. **P3 Upload** - take a photo, choose a file, or use the sample
   document. A progress bar simulates the upload; if the device goes
   offline mid-upload it pauses with a message and resumes
   automatically.
5. **P4 Check fields** - every AI-read field is labelled "AI -
   unconfirmed"; the mill statement's weight field is additionally
   highlighted "Please check" (the spec's fixed example: AI reads
   "108 g/m2", the real value is 180 g/m2). Fields are editable. The
   confirm button stays disabled until "I compared all fields with the
   original document" is checked.
6. **P5 Who may see this document** - choose "Producer and exporter
   only" or "Also the label and its customs broker" (each item's
   spec-mandated default is pre-selected). Submit.
7. Land on the status screen: **"Waiting for owner approval"** (if that
   company's "owner approves before sharing" switch is on - the
   producer's default) or **"Shared"** (if it's off - the mill's
   default, so the mill's own upload skips straight to confirmed).
   "Give feedback" is shown here.

```mermaid
flowchart TD
    A[S1 Start: pick producer or mill] --> B[P1 My tasks: next-step card]
    B -->|View details| C[P2 Request: why, dual time zone, MT message]
    C -->|Start| D[P3 Upload: photo / file / sample]
    D -->|Simulated progress| E[P4 Check fields: AI badges, Please check on low confidence]
    E -->|Confirm checkbox + submit| F[P5 Who may see this document]
    F -->|Submit| G{Owner approval required?}
    G -->|Yes - producer default| H[P6: Waiting for owner approval]
    G -->|No - mill default| I[P6: Shared]
```

## Task 3 - Owner: approve or return

1. **S1 Start** - choose "Producer owner". The bottom nav's first item
   is **Approvals** instead of Tasks.
2. **O1 Approvals** - a list of everything waiting on the owner (only
   items the producer's own merchandiser uploaded - the mill's uploads
   bypass approval per its own profile switch).
3. Tap an item to open its detail: a short summary of the submitted
   fields, who submitted it, and the visibility choice.
4. Either:
   - **Approve and share** - confirms the item immediately, with
     **Undo** available for about 6 seconds; or
   - **Return with comment** - pick one of three polite suggestion
     chips or write a custom comment, then send.
5. Back on the approvals list (now with one less pending item, and a
   "Give feedback" link). If returned, the merchandiser's next visit to
   that item shows the owner's exact comment and an "Upload new
   version" button that re-enters the Task 2 flow from step 4.

```mermaid
flowchart TD
    A[S1 Start: pick owner] --> B[O1 Approvals list]
    B -->|Tap item| C[O1 Approval detail: summary]
    C -->|Approve and share| D[Toast: Approved + Undo]
    C -->|Return with comment| E[Dialog: suggestion chips + comment]
    E -->|Send| F[Toast: Returned to the merchandiser]
    D --> B
    F --> B
    F -.->|merchandiser's next visit| G[P2/P6: shows owner's comment, Upload new version]
```

## Task 4 - Label: evidence pack and duty claim

1. **S1 Start** - choose "German label" (or stay there from task 1).
2. **L1 Dashboard** - once the owner has approved every item (task 3),
   KT-01's rule result updates to **Meets the rule** and its document
   status to **Complete** - two independent badges, exactly as spec
   section 4 requires.
3. **L3 Style file** - the evidence checklist button changes from
   "Request evidence" to "Create evidence pack".
4. **L5 Evidence pack** - review the shipment data (invoice value) and
   check "I decide to use this evidence for a duty claim. The
   self-check is not a legal decision." - this gates the next two
   actions. The fee information (1% of invoice value, capped at
   EUR1,500) is shown for information only.
5. Preview the pack: cover page, index, included documents, and
   restricted documents listed as "Held by the exporter" (so the label
   can see that evidence exists without being able to open it, which
   is what producer/exporter-only visibility actually means in
   practice).
6. "Print or save as PDF" opens the browser's print dialog with a
   print stylesheet that hides all app chrome; "Copy share link
   (demo)" copies a placeholder link (or shows it in a dialog to copy
   by hand, since the Clipboard API needs a secure context that
   `file://` doesn't provide). "Give feedback" is shown next to both.

```mermaid
flowchart TD
    A[S1 Start: label role] --> B[L1 Dashboard: Meets the rule, Complete]
    B --> C[L3 Style file]
    C -->|Create evidence pack| D[L5 Evidence pack preview]
    D -->|Check duty-claim box| E{Print or Copy link}
    E -->|Print or save as PDF| F[Browser print dialog, print stylesheet]
    E -->|Copy share link| G[Clipboard, or dialog fallback on file://]
```
