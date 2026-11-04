/*
 * lang/id.js
 *
 * DRAFT, needs review by a native speaker.
 *
 * Bahasa Indonesia strings, formal address ("Anda"), per spec section 7.
 * Missing keys here automatically fall back to English (see js/i18n.js)
 * and are listed by the start screen's "Translation check".
 */

window.FOC = window.FOC || {};
window.FOC.lang = window.FOC.lang || {};

FOC.lang.id = {
  app: {
    name: 'Fabric Origin Check & Learning Circles',
    shortName: 'Origin Check',
    tagline: 'Periksa apakah pakaian memenuhi aturan asal barang CEPA, dan pelajari aturannya bersama.',
    demoBanner: 'Prototipe dengan data demo',
    demoDataNote: 'Data demo: semua perusahaan dan orang bersifat fiktif'
  },

  lang: {
    en: 'English',
    de: 'Deutsch',
    id: 'Bahasa Indonesia'
  },

  header: {
    viewingAs: 'Anda melihat sebagai {{role}}',
    switchRole: 'Ganti peran',
    feedback: 'Beri masukan'
  },

  role: {
    none: 'belum ada peran dipilih',
    label: 'Staf sourcing (label Jerman)',
    producer: 'Merchandiser (produsen Indonesia)',
    owner: 'Pemilik (produsen Indonesia)',
    mill: 'Staf pabrik tenun/rajut (mill)'
  },

  start: {
    roleCardLabelTitle: 'Label Jerman',
    roleCardLabelDesc: 'Staf sourcing. Dioptimalkan untuk laptop.',
    roleCardProducerTitle: 'Produsen Indonesia',
    roleCardProducerDesc: 'Merchandiser. Dioptimalkan untuk ponsel.',
    roleCardOwnerTitle: 'Pemilik produsen',
    roleCardOwnerDesc: 'Menyetujui dan membagikan bukti. Dioptimalkan untuk ponsel.',
    roleCardMillTitle: 'Pabrik kain (mill)',
    roleCardMillDesc: 'Staf mill. Dioptimalkan untuk ponsel.',
    moderatorToggle: 'Untuk moderator pengujian',
    moderatorIntro: 'Pintasan ini mengatur kondisi yang telah disiapkan dan langsung membuka layar yang sesuai.',
    task1: 'Mulai tugas 1',
    task1Desc: 'Label: buat style KT-01 dan minta bukti',
    task2: 'Mulai tugas 2',
    task2Desc: 'Merchandiser: unggah dan konfirmasi bukti',
    task3: 'Mulai tugas 3',
    task3Desc: 'Pemilik: setujui atau kembalikan dokumen',
    task4: 'Mulai tugas 4',
    task4Desc: 'Label: buat paket bukti (evidence pack)',
    resetDemo: 'Atur ulang demo',
    resetConfirmTitle: 'Atur ulang demo?',
    resetConfirmMessage: 'Semua perubahan Anda akan dihapus dan data demo asli di perangkat ini akan dipulihkan.',
    translationCheck: 'Periksa terjemahan',
    translationCheckHeading: 'Periksa terjemahan',
    translationCheckAllGood: '0 kunci yang hilang. Semua teks tersedia dalam bahasa ini.',
    translationCheckMissing: '{{count}} kunci hilang di {{lang}}, ditampilkan dalam bahasa Inggris:',
    memoryFallbackNotice: 'Browser Anda memblokir penyimpanan lokal. Perubahan tidak akan tersimpan setelah tab ini ditutup.'
  },

  nav: {
    dashboard: 'Dasbor',
    evidencePacks: 'Paket bukti',
    learn: 'Belajar',
    circles: 'Circles',
    company: 'Perusahaan',
    tasks: 'Tugas',
    approvals: 'Persetujuan',
    styles: 'Style',
    profile: 'Profil'
  },

  common: {
    cancel: 'Batal',
    confirm: 'Konfirmasi',
    undo: 'Urungkan',
    close: 'Tutup',
    back: 'Kembali',
    save: 'Simpan',
    loading: 'Memuat…'
  },

  placeholder: {
    comingSoon: 'Layar ini akan dibangun pada tahap prototipe berikutnya.'
  }
};
