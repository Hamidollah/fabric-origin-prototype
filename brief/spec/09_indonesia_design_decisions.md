# 09 – Design decisions for the Indonesian side

**Owner of this file: the Indonesian team members.** They decide the design, the wording and the Indonesian terms of the mobile view for producers, owners and fabric mills. The German side gives only functions, structure and logic (spec/04, spec/02). Claude Code reads this file before it builds or changes any mobile screen.

Until this file is filled in, Claude Code builds the mobile screens only as plain functional placeholders (no own design decisions).

Please fill in the sections below in English. Short notes are enough. The reasons are important: we use them in Task 8 ("design guidelines, customization of design") and they show that the Indonesian design was made by Indonesians for Indonesian users.

## 1. Languages

- Which languages does the mobile view offer? (Bahasa Indonesia is required by the assignment. English is our course language.)
- Which language is the default for Indonesian users?
- Are there terms that should stay in English (for example "statement on origin", "ex-works")? Why?
- May Claude Code draft Indonesian texts for you to review? ("Claude Code may draft ID texts: yes / no") If no, you write all Indonesian texts yourselves in `i18n/id.js` and `data/content.js`; until then the mobile screens are in English.
- Do you use our Indonesian proposals (P-02 and P-07 messages, demo forum posts, glossary column)? Use / change / replace:

## 2. Indonesian terms

Fill in or change the Indonesian column of the glossary in spec/06 §6 (the current ID terms are only proposals). Especially:

- statement on origin: "pernyataan asal barang" or "Deklarasi Asal Barang (DAB)" or something else?
- customs broker: "agen kepabeanan", "PPJK" or something else?
- learning circle, case library, learn card, self-check, "Self-check, not a legal decision".
- local fabric words that producers really use.

| English | Bahasa Indonesia (your decision) | Note |
|---|---|---|
| | | |

## 3. Look and feel

- Colours, fonts, icons, illustrations:
- Layout and navigation (for example bottom navigation, tabs, cards, lists):
- Amount of information per screen:
- Anything that looks "foreign" or wrong for Indonesian users in our proposals:

## 4. Communication style

- Form of address (Anda, Bapak/Ibu, first name …):
- How polite or direct should messages be? Examples of good and bad wording:
- How should reminders and returned documents be shown so that nobody loses face?

## 5. Our cultural hypotheses – keep, change or drop?

spec/06 §2 lists hypotheses from our culture model (Task 0 and Task 1). Please give your view for each Indonesian point:

| Hypothesis | Keep / change / drop | Reason |
|---|---|---|
| "Next step" first, "All tasks" one tap away (NFR07) | | |
| Optional owner approval with a private list for the owner (UC6) | | |
| Every request shows the person and company behind it | | |
| Neutral words, no ranking, reminders only to the responsible person (NFR06) | | |
| Mobile-first, one task per screen | | |
| Learning circles in Bahasa Indonesia with examples | | |

If a change affects a requirement of Task 3b (for example NFR07 or UC6), write it here and tell the team in WhatsApp, so that we can update the documentation.

## 6. Screens

Sketches or screenshots (Figma, paper photo, anything), or a short description per screen (P-01 … P-07, P-08a, P-08b, P-09, O-01, O-02, M-01 … M-03). Functions, content and logic of each screen are fixed in spec/04; the technical contract (routes, actions, selectors, CSS scoping) is in spec/10. Put image files in `spec/09_images/`.

## 7. Who builds

- Do you build the mobile screens yourselves (with Claude Code or by hand), or should the builder build them from this file?
- Names and dates:
