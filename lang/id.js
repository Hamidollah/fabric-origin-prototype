/*
 * lang/id.js - Bahasa Indonesia interface strings.
 *
 * OWNED BY THE INDONESIAN TEAM MEMBERS (team brief spec/09, spec/10 §1).
 *
 * Why this file is short
 * ----------------------
 * The brief has one rule about who writes which language (spec/06 §4):
 * Claude Code never writes new Indonesian text. So this file contains
 * ONLY the Indonesian wording the brief itself supplies - the glossary
 * column of spec/06 §6. Every other key is deliberately absent and
 * falls back to English, which is what the brief asks for: "Mobile
 * interface strings stay English until the Indonesian team supplies
 * Indonesian texts."
 *
 * Terms marked with // REVIEW carry an asterisk in the brief's glossary
 * and must be confirmed by the Indonesian members before any test. Two
 * open questions from the brief:
 *   - statement on origin: "pernyataan asal barang" or is "Deklarasi
 *     Asal Barang (DAB)" the established term?
 *   - customs broker: "agen kepabeanan", "PPJK" or something else?
 *
 * How to extend this file
 * -----------------------
 * Add keys using the same paths as lang/en.js; anything you add here
 * takes effect at once and disappears from the control panel's
 * translation check. A longer set of unreviewed Indonesian drafts from
 * an earlier build is kept in lang/id.draft-unreviewed.js. That file is
 * NOT loaded by index.html: it is only a starting point if spec/09 §1
 * decides "Claude Code may draft ID texts: yes".
 *
 * The demo content in Bahasa Indonesia (the forum threads, the mill
 * request, the text inside documents D1-D3, the request translation)
 * lives in data/mock-data.js, inserted verbatim from the brief and
 * marked // REVIEW there.
 */

window.FOC = window.FOC || {};
FOC.lang = FOC.lang || {};

FOC.lang.id = {
  lang: {
    en: 'English',
    de: 'Deutsch',
    id: 'Bahasa Indonesia'
  },

  common: {
    // REVIEW - from the brief's glossary
    selfCheckNote: 'Pemeriksaan mandiri, bukan keputusan hukum.',
    // REVIEW
    confirm: 'Konfirmasi'
  },

  result: {
    MEETS: 'Memenuhi ketentuan',
    DOES_NOT_MEET: 'Tidak memenuhi ketentuan',
    UNCLEAR: 'Belum jelas'
  },

  itemState: {
    needed: 'Masih diperlukan',
    // REVIEW
    requested: 'Sudah diminta ke pabrik kain',
    awaitingApproval: 'Menunggu persetujuan pemilik',
    returned: 'Dikembalikan dengan komentar',
    complete: 'Lengkap',
    // REVIEW
    completeHeld: 'Lengkap · disimpan oleh produsen',
    // REVIEW
    labelInProgress: 'Sedang diproses di produsen',
    // REVIEW
    labelAwaitingApproval: 'Menunggu persetujuan di produsen'
  },

  docStatus: {
    // The brief gives the terms, not these sentences; the counts are
    // shown with the English pattern until the Indonesian team supplies
    // its own wording.
    notRequested: 'Belum diminta'
  },

  doc: {
    // REVIEW
    aiBadge: 'Dibaca AI · belum dikonfirmasi',
    D2: { title: 'Laporan produksi rajut' }
  },

  rule: {
    selfCheck: 'Pemeriksaan mandiri'
  },

  mt: {
    label: 'Terjemahan mesin'
  },

  glossary: {
    colEn: 'English',
    colDe: 'Deutsch',
    colId: 'Bahasa Indonesia'
  }
};
