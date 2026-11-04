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
    loading: 'Memuat…',
    selectOption: 'Pilih…'
  },

  placeholder: {
    comingSoon: 'Layar ini akan dibangun pada tahap prototipe berikutnya.'
  },

  dashboard: {
    colStyle: 'Style',
    colProducer: 'Produsen',
    colRuleResult: 'Hasil aturan',
    colDocStatus: 'Dokumen',
    colDeadline: 'Tenggat berikutnya',
    newStyle: 'Style baru',
    empty: 'Belum ada style. Buat style pertama Anda untuk memulai.',
    noDeadline: 'Belum diminta'
  },

  newStyle: {
    title: 'Style baru',
    sectionIdentity: 'Style',
    styleId: 'Nomor style',
    styleName: 'Nama style',
    styleNamePlaceholder: 'misalnya Kaos rajut dasar',
    sectionGarment: 'Pakaian',
    garmentType: 'Jenis pakaian',
    hsHeading: 'Pos HS',
    hsHint: 'Saran untuk jenis ini: {{code}}. Anda dapat mengubahnya.',
    sectionMaterials: 'Bahan',
    materials: 'Bahan',
    materialsPlaceholder: 'misalnya 100% katun single jersey, 180 g/m²',
    plannedOrderQty: 'Jumlah pesanan yang direncanakan',
    sectionProduction: 'Tahap produksi',
    stepFabric: 'Pembuatan kain (rajut atau tenun)',
    stepCutSew: 'Pembuatan pakaian (potong dan jahit)',
    country: 'Negara',
    region: 'Wilayah',
    regionPlaceholder: 'misalnya Jawa Barat',
    sectionProducer: 'Produsen',
    producerHint: 'Hanya satu produsen yang disiapkan dalam demo ini.',
    submit: 'Buat style',
    errorRequired: 'Mohon isi kolom ini.',
    errorQty: 'Masukkan jumlah minimal 1.',
    errorDuplicateId: 'Style dengan nomor ini sudah ada.',
    createdToast: 'Style {{id}} dibuat.'
  },

  garmentType: {
    knitTshirt: 'Kaos, rajut',
    knitPolo: 'Kaos polo, rajut',
    wovenShirt: 'Kemeja, tenun',
    wovenDress: 'Gaun, tenun'
  },

  country: {
    indonesia: 'Indonesia',
    eu: 'Uni Eropa',
    other: 'Negara lain'
  },

  productionStep: {
    knitting: 'perajutan',
    weaving: 'penenunan',
    cuttingSewing: 'pemotongan dan penjahitan'
  },

  styleFile: {
    overview: 'Ringkasan',
    productionSteps: 'Tahap produksi:',
    ruleSelfCheck: 'Pemeriksaan mandiri aturan',
    evidenceChecklist: 'Daftar periksa bukti',
    history: 'Riwayat',
    notFound: 'Style ini tidak ditemukan.',
    requestEvidence: 'Minta bukti',
    createEvidencePack: 'Buat paket bukti',
    learnMore: 'Pelajari lebih lanjut tentang aturan ini'
  },

  rule: {
    result: {
      meets: 'Memenuhi aturan',
      unclear: 'Belum jelas',
      fail: 'Tidak memenuhi aturan'
    },
    reason: {
      unclear: 'Belum jelas karena {{missing}}.',
      missingBoth: 'lokasi perajutan dan lokasi pemotongan serta penjahitan belum dikonfirmasi dengan bukti',
      missingFabric: 'lokasi perajutan belum dikonfirmasi dengan bukti',
      missingCutSew: 'lokasi pemotongan dan penjahitan belum dikonfirmasi dengan bukti',
      meets: 'Memenuhi aturan karena kain dibuat di {{fabricCountry}} dan pakaian dipotong serta dijahit di {{cutSewCountry}}.',
      fail: 'Tidak memenuhi aturan karena {{step}} dilakukan di {{country}}, di luar Indonesia dan Uni Eropa.'
    },
    selfCheckNote: 'Pemeriksaan mandiri, bukan keputusan hukum',
    seeAlternatives: 'Lihat alternatif'
  },

  docStatus: {
    complete: 'Lengkap',
    partial: '{{confirmed}} dari {{total}} lengkap',
    itemComplete: 'Dikonfirmasi',
    itemNeeded: 'Dokumen masih diperlukan'
  },

  evidence: {
    productionRecord: 'Catatan produksi',
    fabricInvoice: 'Faktur kain',
    millStatement: 'Pernyataan mill',
    responsible: 'Penanggung jawab',
    dueOn: 'tenggat {{date}}'
  },

  visibility: {
    labelAndBroker: 'Juga label dan agen kepabeanannya',
    producerExporterOnly: 'Hanya produsen dan eksportir (label hanya melihat status)'
  },

  requestEvidence: {
    title: 'Minta bukti',
    dueDate: 'Tanggal jatuh tempo',
    message: 'Pesan untuk produsen',
    messageTemplate: 'Kepada tim {{producer}}, untuk melengkapi pemeriksaan asal barang untuk style ini, kami mohon Anda menyediakan bukti yang tercantum di bawah ini. Terima kasih atas kerja samanya.',
    responsibleCompany: 'Perusahaan penanggung jawab',
    send: 'Kirim permintaan',
    sentToast: 'Bukti telah diminta.'
  },

  evidencePack: {
    title: 'Paket bukti',
    dutyClaimCheckbox: 'Saya memutuskan untuk menggunakan bukti ini untuk klaim bea masuk. Pemeriksaan mandiri ini bukan keputusan hukum.',
    feeInfo: 'Hanya informasi: biaya 1% dari nilai faktur, maksimum €1.500 (di sini {{fee}}).',
    printButton: 'Cetak atau simpan sebagai PDF',
    copyLinkButton: 'Salin tautan berbagi (demo)',
    coverPage: 'Halaman sampul',
    invoiceValue: 'Nilai faktur',
    index: 'Daftar isi',
    includedDocuments: 'Dokumen yang disertakan',
    noneIncluded: 'Tidak ada dokumen yang dibagikan ke label untuk pengiriman ini.',
    restrictedDocuments: 'Dokumen terbatas',
    heldByExporter: 'Disimpan oleh eksportir',
    noneRestricted: 'Tidak ada',
    noneEligible: 'Belum ada paket bukti yang siap. Style harus memenuhi aturan dengan dokumen lengkap terlebih dahulu.',
    notEligible: 'Paket bukti ini tersedia setelah pemeriksaan mandiri aturan memenuhi aturan dan semua dokumen lengkap.',
    linkCopiedToast: 'Tautan disalin (demo).',
    copyFallbackHint: 'Penyalinan diblokir pada pratinjau ini. Pilih dan salin tautan di bawah:'
  },

  history: {
    styleCreated: 'membuat style',
    evidenceRequested: 'meminta bukti'
  },

  company: {
    identityConfidential: 'identitas rahasia',
    vatChecked: 'NPWP/VAT diperiksa ({{vatId}})',
    team: 'Tim'
  },

  deadline: {
    jakarta: 'Jakarta',
    berlin: 'Berlin'
  }
};
