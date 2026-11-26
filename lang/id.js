/*
 * lang/id.js - Bahasa Indonesia interface strings.
 *
 * ORIGINALLY: owned by the Indonesian team members (team brief spec/09,
 * spec/10 §1), with an explicit rule that Claude Code never writes new
 * Indonesian text (spec/06 §4) - only the glossary column the brief
 * itself supplied (spec/06 §6) went in here.
 *
 * OVERRIDDEN 10 Nov 2026, on direct, explicit request after that rule
 * and its consequence (most of the app falling back to English in
 * Bahasa Indonesia, including the entire start screen) were explained
 * and the conflict was confirmed in full. Every key added below is a
 * full draft, written by Claude Code, formal address ("Anda"), and has
 * NOT been reviewed by a native speaker. Treat it exactly like the
 * German drafts in lang/de.js: usable for testing, not for a real
 * participant-facing study until the Indonesian team has checked it.
 *
 * Two open terminology questions carried over from the brief's own
 * glossary (still unresolved, flagged // REVIEW at both occurrences):
 *   - statement on origin: used here as "pernyataan asal barang" -
 *     "Deklarasi Asal Barang (DAB)" may be the established term instead.
 *   - customs broker: used here as "agen kepabeanan" - "PPJK" is the
 *     other candidate.
 *
 * The demo content in Bahasa Indonesia (forum threads, the mill
 * request, text inside documents D1-D3, the request translation)
 * lives in data/mock-data.js, inserted verbatim from the brief and
 * marked // REVIEW there - that part was not touched here.
 */

window.FOC = window.FOC || {};
FOC.lang = FOC.lang || {};

FOC.lang.id = {
  // REVIEW: interface labels for the revised layout.
  design: {
    examples: 'Lihat contoh model',
    costDetails: 'Lihat perhitungan',
    workspace: 'Ruang kerja',
    checksComplete: '{complete} dari {total} selesai',
    customsHelp: 'Apa yang diperlukan untuk bea cukai?'
  },
  app: {
    name: 'Fabric Origin Check & Learning Circles',
    tagline: 'Periksa satu pakaian terhadap aturan asal barang CEPA bersama-sama, kumpulkan bukti, dan pelajari aturannya.',
    protoBar: 'Prototipe · data fiktif',
    controls: 'Kontrol'
  },

  lang: {
    en: 'English',
    de: 'Deutsch',
    id: 'Bahasa Indonesia',
    xx: 'Lokal semu (perluasan teks)'
  },

  common: {
    // REVIEW
    skipToMain: 'Langsung ke konten utama',
    // REVIEW
    primaryNav: 'Navigasi utama',
    pageTitle: 'Origin Check – Fabric Origin Check & Learning Circles (prototipe)',
    // REVIEW - from the brief's glossary
    selfCheckNote: 'Pemeriksaan mandiri, bukan keputusan hukum.',
    // REVIEW
    confirm: 'Konfirmasi',
    cancel: 'Batal',
    save: 'Simpan',
    saveAndCheck: 'Simpan dan jalankan pemeriksaan mandiri',
    close: 'Tutup',
    back: 'Kembali',
    next: 'Lanjutkan',
    submit: 'Kirim',
    send: 'Kirim',
    open: 'Buka',
    view: 'Lihat',
    edit: 'Ubah',
    print: 'Cetak atau simpan sebagai PDF',
    copy: 'Salin teks',
    copied: 'Disalin.',
    copyFallback: 'Silakan pilih teks dan salin sendiri.',
    undo: 'Urungkan',
    yes: 'Ya',
    no: 'Tidak',
    on: 'aktif',
    off: 'nonaktif',
    none: '–',
    optional: 'opsional',
    required: 'wajib',
    readOnly: 'Hanya lihat',
    thanks: 'Terima kasih.',
    notInPrototype: 'Bukan bagian dari prototipe.',
    importerResponsible: 'Pemeriksaan mandiri, bukan keputusan hukum. Importir bertanggung jawab atas klaim bea masuk.',
    demoData: 'Data demo: semua perusahaan, orang, dan dokumen bersifat fiktif.',
    showMore: 'Tampilkan lebih banyak',
    showLess: 'Tampilkan lebih sedikit',
    search: 'Cari',
    searchPlaceholder: 'Cari…',
    noResults: 'Belum ada yang cocok dengan pencarian Anda.',
    heldLock: 'Disimpan oleh produsen',
    language: 'Bahasa'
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
    notRequested: 'Belum diminta',
    complete: 'Lengkap ({complete} dari {total})',
    partial: 'Masih diperlukan ({complete} dari {total} lengkap)'
  },

  visibility: {
    producer: 'Hanya PT Contoh Garmen Bandung',
    producerAndLabel: 'PT Contoh Garmen Bandung dan Musterlabel GmbH',
    millAndProducer: 'PT Contoh Rajut Majalaya dan PT Contoh Garmen Bandung',
    question: 'Siapa yang dapat melihat dokumen ini?',
    producerOption: 'Hanya PT Contoh Garmen Bandung (perusahaan kami)',
    producerAndLabelOption: 'PT Contoh Garmen Bandung dan Musterlabel GmbH',
    fixedNote: 'Untuk dokumen ini, visibilitas sudah ditetapkan: {value}',
    labelWillSee: 'Musterlabel akan melihat: {value}',
    labelSeesStatusOnly: '{document} – {state} – disimpan oleh Anda',
    labelSeesDocument: 'dokumen dengan semua kolom yang telah dikonfirmasi',
    customsNote:
      'Jika bea cukai memerlukan dokumen ini nanti, Anda dapat membagikannya sendiri, atau permintaan akan ' +
      'disampaikan kepada Anda melalui otoritas Indonesia (CEPA Pasal 3.25).',
    millNote:
      'Terlihat oleh: PT Contoh Garmen Bandung (pelanggan Anda). Berbagi lebih lanjut memerlukan persetujuan ' +
      'Anda (bukan bagian dari prototipe).'
  },

  rule: {
    selfCheck: 'Pemeriksaan mandiri',
    documents: 'Dokumen',
    name: {
      ch61: 'Bab 61, perajutan dan penjahitan',
      ch62: 'Bab 62, penenunan dan penjahitan, atau penjahitan yang didahului pencetakan'
    },
    ruleLine: 'Aturan: CEPA Lampiran 3-B, Bab 61 – perajutan dan penjahitan (termasuk pemotongan)',
    versionLine: 'Teks aturan: naskah hasil perundingan 2025 (demo) · set aturan {ruleSet}',
    productType: 'Jenis produk',
    ruleText: 'Aturan',
    plainLanguage: 'Dalam bahasa sederhana',
    plainText:
      'Kain harus dirajut di Indonesia, dan pakaian harus dipotong dan dijahit di Indonesia. Benang boleh ' +
      'diimpor. Bahan yang berasal dari UE juga diperhitungkan (CEPA Pasal 3.3), tetapi kasus ini tidak ' +
      'diperiksa dalam prototipe.',
    othersRule: 'Aturan lain dalam bab ini',
    othersNotApplicable: 'Tidak berlaku: pakaian ini dipotong dan dijahit.',
    part: {
      knitting: 'perajutan',
      makingUp: 'penjahitan',
      both: 'perajutan dan penjahitan'
    },
    knitting: {
      indonesiaWithMill: 'Indonesia ({mill})',
      indonesiaMillHeld: 'Indonesia (nama pabrik kain disimpan oleh produsen)'
    },
    makingUp: {
      indonesiaOwnFactory: 'Indonesia ({producer})'
    },
    reason: {
      R1:
        'Kain yang direncanakan dirajut di {country} dan tidak diproses lebih lanjut di Indonesia. Untuk ' +
        'pakaian potong-jahit ini, perajutan dan penjahitan harus berlangsung di Indonesia.',
      R2: 'Kain belum ditentukan. Hasilnya bergantung pada tempat kain dirajut.',
      R3: 'Data produksi dari {producer} masih diperlukan: di mana kain dirajut, dan di mana pakaian dipotong serta dijahit?',
      R4:
        'Perajutan: {knittingText}. Penjahitan termasuk pemotongan: {makingUpText}. Ini memenuhi ketentuan, ' +
        'berdasarkan data yang diberikan oleh {producer} pada {date}.',
      R5: 'Berdasarkan data yang diberikan oleh {producer} pada {date}, {failedPart} tidak berlangsung di Indonesia.',
      R6:
        'Dokumen belum cocok satu sama lain atau dengan data produksi ({checkList}). Silakan periksa kolom ' +
        'dan gunakan “Tarik kembali dan periksa ulang” pada dokumen terkait.',
      R6Label: 'Dokumen belum cocok satu sama lain atau dengan data produksi. Produsen sedang memeriksa.',
      R6Mill: 'Silakan periksa kembali laporan produksi rajut.'
    },
    check: {
      sameLot: 'lot kain yang sama',
      sameFabricQuantity: 'jumlah kain yang sama',
      knittingLocation: 'lokasi perajutan',
      makingUpLocation: 'lokasi pemotongan dan penjahitan',
      sameStyleAndQuantity: 'style dan jumlah yang sama'
    }
  },

  legal: {
    ruleSource: 'Naskah hasil perundingan 2025 (demo). Akan digantikan oleh teks yang diterbitkan dalam Lembaran Resmi.',
    // REVIEW - "pernyataan asal barang" vs. "Deklarasi Asal Barang (DAB)"
    statementTitle: 'Pernyataan asal barang (CEPA Lampiran 3-C)',
    statementDraftLabel: 'Draf – eksportir melengkapi, menandatangani, dan bertanggung jawab',
    statementFootnote:
      'Nomor referensi eksportir: kolom ini boleh dikosongkan jika belum ada nomor yang ditetapkan berdasarkan ' +
      'ketentuan Indonesia (Lampiran 3-C, catatan kaki 4). Jika nomor sudah ditetapkan, tanda tangan tidak ' +
      'diperlukan (catatan kaki 7). Ketentuan Indonesia untuk CEPA belum diterbitkan.',
    dutyLine: 'Bea masuk tanpa preferensi CEPA: {without}%. Dengan preferensi CEPA: {with}%. Mohon konfirmasi kode ini dengan agen kepabeanan Anda.',
    retentionImporter:
      'Simpan pernyataan asal barang setidaknya hingga {date} ({years} tahun sejak klaim, CEPA Pasal 3.22; ' +
      'hukum nasional dapat mensyaratkan jangka waktu lebih lama).',
    retentionExporter:
      'Simpan catatan Anda setidaknya hingga {date} ({years} tahun sejak pernyataan, CEPA Pasal 3.22; hukum nasional dapat ' +
      'mensyaratkan jangka waktu lebih lama).',
    retentionStorageNote:
      'Pada aplikasi sesungguhnya, catatan disimpan selama masa penyimpanan. Pada prototipe ini, catatan ' +
      'hanya disimpan di peramban Anda.'
  },

  item: {
    E0: { title: 'Data produksi yang direncanakan', short: 'Masukkan data' },
    E1: { title: 'Faktur pembelian kain', short: 'Unggah' },
    E2: { title: 'Laporan produksi rajut lot kain', short: 'Minta ke pabrik kain Anda' },
    E3: { title: 'Konfirmasi pesanan produksi', short: 'Unggah' },
    E4: { title: 'Konfirmasi produksi aktual', short: 'Konfirmasi' },
    E5: { title: 'Faktur komersial dengan pernyataan asal barang', short: 'Unggah' },
    providedBy: 'Disediakan oleh',
    responsible: 'Perusahaan penanggung jawab',
    millViaProducer: 'produsen Anda meminta ke millnya',
    requiredForRule: 'Diperlukan untuk aturan ini'
  },

  doc: {
    // REVIEW
    aiBadge: 'Dibaca AI · belum dikonfirmasi',
    D1: { title: 'Faktur kain' },
    D2: { title: 'Laporan produksi rajut' },
    D3: { title: 'Konfirmasi pesanan produksi' },
    D4: { title: 'Faktur komersial dengan pernyataan asal barang' },
    demoOnly: 'Prototipe: hanya dokumen demo.',
    chooseDemo: 'Pilih dokumen demo',
    takePhoto: 'Ambil foto',
    chooseFile: 'Pilih berkas',
    neverLeavesDevice: 'Berkas tidak pernah meninggalkan perangkat Anda. Tidak ada yang diunggah ke server.',
    reading: 'Membaca dokumen … (AI)',
    tapToEnlarge: 'Ketuk dokumen untuk memperbesarnya.',
    confirmedByYou: 'Dikonfirmasi oleh Anda',
    correctedByYou: 'Dikoreksi oleh Anda',
    correctedBy: 'Dikoreksi oleh {name}',
    confirmBanner: 'Mohon bandingkan setiap kolom dengan dokumen. Hanya kolom yang dikonfirmasi yang dihitung.',
    confirmCount: '{done} dari {total} dikonfirmasi',
    withdraw: 'Tarik kembali dan periksa ulang',
    withdrawHint: 'Anda dapat menarik kembali dokumen, memeriksa kolom sekali lagi, dan mengirimkannya kembali.'
  },

  field: {
    supplier: 'Pemasok',
    mill: 'Pabrik kain',
    invoiceNumber: 'Nomor faktur',
    invoiceDate: 'Tanggal faktur',
    orderNumber: 'Nomor pesanan',
    buyerPo: 'Pembeli dan PO pembeli',
    fabric: 'Kain',
    fabricLot: 'Lot kain',
    lotNumber: 'Nomor lot',
    fabricQuantityKg: 'Jumlah',
    quantityPcs: 'Jumlah',
    totalValue: 'Nilai total',
    knittingPeriod: 'Periode perajutan',
    knittingLocation: 'Lokasi perajutan',
    knittingCountry: 'Negara perajutan',
    makingUpCountry: 'Negara pemotongan dan penjahitan',
    plannedPeriod: 'Periode produksi yang direncanakan',
    style: 'Style',
    statementFound: 'Pernyataan asal barang ditemukan'
  },

  role: {
    label: 'Manajer sourcing, label Jerman',
    producer: 'Staf ekspor dan merchandising, produsen Indonesia',
    owner: 'Pemilik, produsen Indonesia',
    mill: 'Admin, pabrik kain Indonesia',
    none: 'Belum ada persona dipilih'
  },

  person: {
    role: {
      sourcing: 'Manajer sourcing',
      compliance: 'Kepatuhan',
      exportStaff: 'Ekspor dan merchandising',
      owner: 'Pemilik',
      productionManager: 'Manajer produksi',
      millAdmin: 'Admin',
      knittingSupervisor: 'Supervisor perajutan',
      // REVIEW - "agen kepabeanan" vs. "PPJK"
      customsBroker: 'Agen kepabeanan',
      communityManager: 'Manajer komunitas',
      ftaAdvisor: 'Penasihat FTA'
    },
    twoStepActive: 'Masuk dua langkah aktif',
    anonymousMember: 'Anggota anonim (perusahaan terverifikasi)'
  },

  honorific: {
    ibu: 'Ibu',
    bapak: 'Bapak',
    tip: 'Banyak orang Indonesia menggunakan satu nama atau disapa dengan nama depan disertai “Ibu” atau “Bapak”.'
  },

  company: {
    type: {
      label: 'Label fesyen (importir)',
      producer: 'Produsen dan eksportir garmen',
      mill: 'Pabrik kain',
      broker: 'Agen kepabeanan'
    },
    typeLabel: 'Jenis',
    location: 'Lokasi',
    identifiers: 'Identitas',
    verification: 'Verifikasi',
    verifiedOn: 'Diverifikasi {date}',
    team: 'Tim',
    ownerApprovalTitle: 'Persetujuan pemilik sebelum dibagikan',
    ownerApprovalExplain:
      'Di banyak perusahaan, pemilik yang menentukan apa yang dibagikan kepada pelanggan. Anda dapat ' +
      'mengaktifkan atau menonaktifkan ini.',
    ownerApprovalOwnerOnly: 'Hanya dapat diubah oleh pemilik.',
    ownerApprovalFixedOff: 'Persetujuan pemilik: nonaktif (tetap dalam prototipe).',
    ownerApprovalEffect:
      'Perubahan berlaku untuk dokumen yang dikirim setelah perubahan. Dokumen yang sudah menunggu tetap ' +
      'menunggu hingga pemilik memutuskan.',
    inviteColleague: 'Undang rekan kerja (tidak ada dalam prototipe)'
  },

  verify: {
    method: {
      musterlabel:
        'ID PPN diperiksa otomatis (VIES UE); EORI dan daftar perusahaan diperiksa manual; kewenangan admin ' +
        'diperiksa oleh Sari Putri (community manager).',
      contohgarmen: 'Dokumen NIB dibandingkan dengan pencarian OSS oleh Sari Putri; kewenangan admin diperiksa (panggilan video).',
      contohrajut: 'Dokumen NIB dibandingkan dengan pencarian OSS oleh Sari Putri; kewenangan admin diperiksa.',
      contohbusana: 'Dokumen NIB dibandingkan dengan pencarian OSS oleh Sari Putri.'
    }
  },

  history: {
    title: 'Riwayat',
    provided: 'menyediakan',
    changed: 'mengubah',
    approved: 'menyetujui',
    returned: 'mengembalikan',
    waitingApproval: 'Menunggu persetujuan pemilik.',
    complete: 'Lengkap.',
    H1: '{user} membuat berkas model. Biaya kasus {fee} dicatat.',
    H2: 'Pemeriksaan mandiri: {result}.',
    H3: '{user} mengubah rencana kain menjadi “{plan}”. Pemeriksaan mandiri: {result}.',
    H4: 'Permintaan dikirim ke {company}, jatuh tempo {deadline}. Rencana kain dikunci.',
    H5: '{user} {action} data produksi. Pemeriksaan mandiri: {result}.',
    H6: '{user} mengirimkan {document} ({fields} kolom dikonfirmasi, {corrected} dikoreksi). Terlihat oleh: {visibility}. {followUp}',
    H7: '{user} meminta laporan produksi rajut kepada {mill}.',
    H8: '{user} mengirimkan {document} ({fields} kolom dikonfirmasi, {corrected} dikoreksi). Terlihat oleh: {visibility}. {followUp}',
    H9: '{user} mengirimkan {document}. Terlihat oleh: {visibility}.',
    H10: '{user} {decision} {document}.',
    H11: '{user} mengonfirmasi ulang {document} dan mengirimkannya.',
    H12: '{company} mendaftarkan pengiriman {shipmentId} ({quantity} pcs, faktur {invoice}).',
    H13: '{user} mengonfirmasi produksi aktual (selesai sesuai rencana).',
    H14: '{user} mengirimkan {document}. {followUp}',
    H15: '{user} membuat paket bukti untuk {shipmentId} dan mengonfirmasi penggunaannya untuk klaim bea masuk. Biaya {fee}.',
    H16: '{user} mencatat tanggal klaim {date}.',
    HX_withdraw: '{user} menarik kembali {document} untuk memeriksanya lagi.',
    HX_approvalSetting: '{user} mengubah persetujuan pemilik menjadi {state}.',
    HX_export: '{user} mengekspor catatan sendiri.',
    HX_customsSent: '{user} mengirim data deklarasi impor untuk {shipmentId} kepada {name} ({company}).',
    // REVIEW - importer's view: the mill is never named
    H7Label: '{user} meminta laporan produksi rajut kepada pabrik kain.',
    H9Label: 'Pabrik kain mengirimkan laporan produksi rajut. Terlihat oleh: {visibility}.',
    theFabricMill: 'pabrik kain',
    labelApprovedByProducer: 'Dokumen disetujui oleh produsen.',
    empty: 'Belum ada aktivitas pada berkas model ini.'
  },

  mt: {
    label: 'Terjemahan mesin',
    fromLang: 'Bahasa asli: {lang}',
    showOriginal: 'Tampilkan teks asli',
    hideOriginal: 'Sembunyikan teks asli',
    original: 'Asli',
    simulatedOnly: 'Terjemahan mesin hanya disimulasikan untuk teks demo.'
  },

  learn: {
    title: 'Kartu belajar',
    intro: 'Kartu singkat tentang aturan, ditulis untuk orang yang bukan ahli kepabeanan.',
    read: 'Baca',
    example: 'Contoh',
    source: 'Sumber',
    related: 'Kartu terkait',
    contentNote: 'Konten pemeriksaan mandiri, bukan nasihat hukum.',
    // REVIEW
    notTranslated: 'Teks ini belum tersedia dalam Bahasa Indonesia. Ditampilkan dalam bahasa Inggris.',
    tag: { ch61: 'Bab 61', ch62: 'Bab 62', procedures: 'Prosedur' }
  },

  glossary: {
    colEn: 'English',
    colDe: 'Deutsch',
    colId: 'Bahasa Indonesia',
    title: 'Glosarium',
    intro: 'Istilah yang digunakan aplikasi ini, dalam ketiga bahasa. Gunakan kata-kata ini, bukan sinonimnya.',
    localTerms: 'Istilah kain dan perdagangan lokal',
    needsReview: 'Istilah bahasa Indonesia perlu dikonfirmasi oleh tim Indonesia'
  },

  cases: {
    title: 'Pustaka kasus',
    intro: 'Kasus demo yang dianonimkan, ditinjau sebelum diterbitkan.',
    filterAll: 'Semua',
    filterCh61: 'Bab 61',
    filterCh62: 'Bab 62',
    filterCurrent: 'Berlaku',
    filterOutdated: 'Kedaluwarsa',
    statusCurrent: 'Berlaku',
    statusOutdated: 'Kedaluwarsa',
    situation: 'Situasi',
    whatHappened: 'Apa yang terjadi',
    lesson: 'Pelajaran',
    ruleSet: 'Set aturan: {ruleSet}',
    review: 'Tinjauan demo: {name} ({role}, fiktif) · set aturan {ruleSet}',
    outdatedBanner: 'Kedaluwarsa: kasus ini berdasarkan set aturan demo {ruleSet}. Jangan gunakan untuk keputusan baru.',
    tag: {
      ch61: 'Bab 61',
      ch62: 'Bab 62',
      knitting: 'perajutan',
      printing: 'pencetakan',
      westJava: 'Jawa Barat',
      valueLimit: 'batas nilai',
      outdated: 'kedaluwarsa'
    }
  },

  circles: {
    title: 'Kelompok belajar',
    intro: 'Ajukan pertanyaan dan baca apa yang telah dipelajari orang lain. Dimoderasi oleh penasihat.',
    members: '{count} anggota',
    lastActivity: 'Aktivitas terakhir {date}',
    languages: 'Bahasa: {list}',
    newQuestion: 'Pertanyaan baru',
    goodAnswer: 'Jawaban baik · disarankan untuk pustaka kasus',
    moderatorBadge: 'Moderator',
    postPlaceholder: 'Tulis pertanyaan atau jawaban Anda…',
    anonymousToggle: 'Posting secara anonim kepada pengguna lain',
    anonymousNote: 'Perusahaan Anda tetap terverifikasi di latar belakang. Moderator dapat melihat identitas Anda.',
    post: 'Posting',
    savedLocally: 'Hanya disimpan di perangkat ini.',
    emptyThread: 'Belum ada postingan di utas ini.'
  },

  thread: {
    thread1: { title: 'Dirajut di Majalaya dari benang impor – apakah masih memenuhi ketentuan?' },
    thread2: { title: 'Agen kepabeanan kami meminta pernyataan asal barang' },
    thread3: { title: 'Apakah logo cetak saja cukup untuk aturan pencetakan?' },
    // REVIEW
    thread4: { title: 'Berapa lama kami menyimpan pernyataan asal barang?' },
    thread5: { title: 'Yang membantu kami: minta data nilai sebelum pesanan' }
  },

  style: {
    garmentType: { knitTeeCutSewn: 'Kaos, rajut, dipotong dan dijahit' },
    garmentTypeLabel: 'Jenis pakaian',
    shipmentMonth: { nov2028: 'Pengiriman November 2028' },
    name: 'Nama',
    id: 'Style',
    hs: 'Subpos HS',
    cn: 'Kode CN',
    material: 'Bahan',
    producer: 'Produsen (eksportir)',
    order: 'Pesanan',
    fabricPlan: 'Rencana kain',
    createdBy: 'Dibuat {date} oleh {name}',
    lastUpdate: 'Pembaruan terakhir',
    fixedInPrototype: 'Dalam prototipe ini, data tersebut tetap.',
    caseFeeRecorded: 'Biaya kasus {fee} dicatat.',
    planLocked: 'Rencana kain dikunci karena permintaan telah dikirim.'
  },

  fabricPlan: {
    imported: 'Kain rajut impor, tidak diproses lebih lanjut di Indonesia',
    importedWithCountry: 'Kain rajut impor dari {country}, tidak diproses lebih lanjut di Indonesia',
    indonesia: 'Kain dirajut di Indonesia (produsen memilih pabrik kain)',
    undecided: 'Belum ditentukan',
    countryLabel: 'Negara tempat kain dirajut',
    helper: 'Tempat kain dirajut menentukan hasil untuk pakaian rajut.',
    change: 'Ubah rencana kain'
  },

  shipment: {
    terms: { fobTanjungPriok: 'FOB Tanjung Priok, Jakarta' },
    id: 'Pengiriman',
    invoice: 'Faktur komersial',
    value: 'Nilai faktur',
    // REVIEW - "agen kepabeanan" vs. "PPJK"
    broker: 'Agen kepabeanan',
    quantity: 'Jumlah',
    registered: 'Didaftarkan {when}',
    claimDate: 'Tanggal klaim',
    claimDateNotRecorded: 'belum dicatat',
    recordClaimDate: 'Catat tanggal klaim',
    claimDateHint: 'Tanggal deklarasi impor dengan klaim preferensi (dari agen kepabeanan Anda).',
    // REVIEW - "pernyataan asal barang" vs. "Deklarasi Asal Barang (DAB)"
    statementOnInvoice: 'Pernyataan asal barang: pada faktur komersial {invoice} (dibuat oleh eksportir)'
  },

  readonly: {
    note: 'Style demo, hanya lihat.',
    'ST-2028-009': {
      reason:
        'Perajutan di Indonesia dan penjahitan di Indonesia dikonfirmasi. Pengiriman SH-2028-024 digunakan ' +
        'untuk klaim bea masuk (dikonfirmasi 18.08.2028).'
    },
    'ST-2028-011': {
      reason:
        'Pakaian tenun (Bab 62). Aturan alternatif “penjahitan yang didahului pencetakan (sebagai operasi ' +
        'tersendiri)” memerlukan setidaknya dua operasi persiapan atau penyelesaian, dan nilai semua bahan ' +
        'non-asal paling banyak 50% dari harga ex-works. Data nilai masih diperlukan.'
    },
    'ST-2028-012': {
      reason: 'Kain dirajut di Tiongkok dan tidak diproses lebih lanjut di Indonesia. Keputusan Musterlabel: tidak ada klaim bea masuk untuk style ini.'
    }
  },

  label: {
    dashboard: {
      title: 'Style',
      newStyle: 'Berkas model baru',
      alreadyCreated: '(sudah dibuat)',
      counterStyles: 'Style',
      counterMeets: 'Memenuhi ketentuan',
      counterUnclear: 'Belum jelas',
      counterNotMeet: 'Tidak memenuhi ketentuan',
      counterOpenItems: 'Item bukti terbuka',
      filterAll: 'Semua',
      filterDocsNeeded: 'Dokumen masih diperlukan',
      colStyle: 'Style',
      colHs: 'HS',
      colProducer: 'Produsen',
      colRule: 'Pemeriksaan mandiri aturan',
      colDocs: 'Dokumen',
      colDeadline: 'Tenggat berikutnya',
      colUpdate: 'Pembaruan terakhir',
      empty: 'Belum ada berkas model. Buat yang pertama untuk menjalankan pemeriksaan mandiri.',
      narrowHint: 'Tampilan ini dibuat untuk layar desktop.'
    },
    newStyle: {
      title: 'Berkas model baru',
      summary: 'Data style',
      feeBox: 'Kasus style baru dikenakan biaya {fee}. Dibebankan sekali, apa pun hasilnya.',
      create: 'Buat berkas model dan jalankan pemeriksaan mandiri'
    },
    styleFile: {
      tabOverview: 'Ringkasan',
      tabRule: 'Aturan',
      tabChecklist: 'Daftar periksa bukti',
      tabHistory: 'Riwayat',
      openChecklist: 'Buka daftar periksa bukti',
      howToMeet: 'Bagaimana style ini dapat memenuhi ketentuan?',
      howToMeetBody: 'Kain menentukan hasilnya. Ubah rencana kain sebelum memesan, atau kirim tanpa preferensi CEPA.',
      requestEvidence: 'Minta data produksi dan bukti',
      requestSent: 'Permintaan dikirim ke {name} ({company}) pada {date} · jatuh tempo {deadline}',
      sendReminder: 'Kirim pengingat',
      reminderBody:
        'Pada aplikasi sesungguhnya, pengingat dikirim ke {name} hanya pada jam kerjanya ({from}–{to} ' +
        '{zone}), tidak pada hari libur nasional.',
      doesNotMeetAfterData:
        'Data dari produsen tidak memenuhi ketentuan. Pilihan: tanyakan kepada produsen apakah data sudah ' +
        'benar, atau putuskan untuk tidak mengklaim preferensi CEPA untuk style ini.',
      unclearR6: 'Dokumen belum cocok. Produsen sedang memeriksa.',
      readyForShipment: 'Siap untuk pengiriman.',
      openShipment: 'Buka pengiriman {id}',
      exportRecords: 'Ekspor catatan saya',
      exportRecordsNote: 'Gratis. Juga dapat dilakukan saat hasilnya negatif atau belum jelas.',
      e0Text: 'Perajutan: {knitting}. Pemotongan dan penjahitan: {makingUp}.',
      e0Needed: 'Data produksi dari produsen masih diperlukan.'
    },
    request: {
      title: 'Minta data produksi dan bukti',
      recipient: 'Penerima',
      items: 'Item yang diperlukan',
      deadline: 'Tenggat waktu',
      deadlineZoneNote: 'Waktu selalu dibaca sebagai waktu Jakarta (WIB), apa pun zona waktu Anda.',
      deadlineResult: '= {timePair}',
      message: 'Pesan',
      translationHint: 'Dewi membaca aplikasi dalam Bahasa Indonesia. Dia melihat terjemahan mesin dan teks asli Anda.',
      send: 'Kirim permintaan'
    },
    shipments: {
      emptyTitle: 'Belum ada pengiriman',
      title: 'Pengiriman',
      previous: 'Digunakan untuk klaim bea masuk dikonfirmasi {date}',
      noPackView: 'Hanya ringkasan dalam prototipe.',
      statusRuleNotMet: 'Pemeriksaan mandiri: {result} – paket bukti tidak memungkinkan',
      statusWaitingExporter: 'Menunggu eksportir',
      statusReady: 'Siap untuk paket bukti',
      statusPackCreated: 'Paket bukti dibuat',
      checkReadiness: 'Periksa kesiapan',
      createPack: 'Buat paket bukti',
      viewPack: 'Lihat paket',
      empty: 'Belum ada pengiriman. Pengiriman akan muncul setelah produksi selesai.'
    },
    company: { title: 'Perusahaan' }
  },

  pack: {
    checkTitle: 'Periksa',
    checkRule: 'Pemeriksaan mandiri aturan: memenuhi ketentuan.',
    checkItems: 'Bukti {items} lengkap.',
    checkActualProduction: 'Produksi aktual dikonfirmasi oleh eksportir.',
    checkInvoice: 'Faktur komersial dengan pernyataan asal barang diterima.',
    checkRuleVersion: 'Versi aturan tidak berubah sejak pemeriksaan mandiri (dalam prototipe: disimulasikan, set aturan tidak berubah).',
    blockersTitle: 'Masih terbuka',
    blocker: {
      noShipment: 'Pengiriman belum didaftarkan.',
      ruleNotMet: 'Pemeriksaan mandiri aturan belum menunjukkan “memenuhi ketentuan”.',
      noActualProduction: 'Produksi aktual: belum dikonfirmasi oleh eksportir.',
      noCommercialInvoice: 'Faktur komersial dengan pernyataan asal barang: belum diterima.',
      item: {
        E1: {
          needed: 'Faktur pembelian kain: masih diperlukan.',
          labelInProgress: 'Faktur pembelian kain: sedang diproses di produsen.',
          labelAwaitingApproval: 'Faktur pembelian kain: menunggu persetujuan di produsen.',
          completeHeld: 'Faktur pembelian kain: lengkap.'
        },
        E2: {
          needed: 'Laporan produksi rajut: masih diperlukan.',
          labelInProgress: 'Laporan produksi rajut: sedang diproses di produsen.',
          labelAwaitingApproval: 'Laporan produksi rajut: menunggu persetujuan di produsen.',
          completeHeld: 'Laporan produksi rajut: lengkap.'
        },
        E3: {
          needed: 'Konfirmasi pesanan produksi: masih diperlukan.',
          labelInProgress: 'Konfirmasi pesanan produksi: sedang diproses di produsen.',
          labelAwaitingApproval: 'Konfirmasi pesanan produksi: menunggu persetujuan di produsen.',
          completeHeld: 'Konfirmasi pesanan produksi: lengkap.'
        }
      }
    },
    confirmTitle: 'Konfirmasi',
    feeBox:
      'Biaya untuk pengiriman ini: {rate}% dari {value} = {fee} (paling banyak {cap} per pengiriman). ' +
      'Dibebankan sekali. Mengekspor paket yang sama lagi tidak dikenakan biaya.',
    claimCheckbox:
      'Kami akan menggunakan bukti ini untuk klaim bea masuk. Pemeriksaan mandiri bukan keputusan hukum; ' +
      'sebagai importir, kami bertanggung jawab atas klaim ini.',
    create: 'Buat paket bukti',
    title: 'Paket bukti – asal barang CEPA, UE–Indonesia',
    coverLanguage: 'Bahasa halaman sampul',
    share: 'Bagikan dengan agen kepabeanan',
    shareDialogTitle: 'Bagikan dengan agen kepabeanan',
    shareDialogBody: 'Tautan aman untuk {name} ({company}), berlaku 30 hari.',
    shareDialogNote: 'Dalam prototipe, tautan ini tidak berfungsi.',
    importer: 'Importir',
    exporter: 'Eksportir',
    createdBy: 'Dibuat {date} oleh {name}',
    preparedFor: 'Pemeriksaan mandiri, bukan keputusan hukum. Disiapkan untuk importir dan agen kepabeanannya.',
    statementIncluded: 'Pernyataan asal barang: pada faktur komersial (disertakan, halaman 3)',
    sectionProductRule: 'Produk dan aturan',
    sectionInvoice: 'Faktur komersial dengan pernyataan asal barang',
    sectionIndex: 'Indeks bukti',
    sectionHistory: 'Riwayat',
    sectionRecords: 'Penyimpanan catatan',
    included: 'Disertakan',
    heldByExporter: 'Disimpan oleh eksportir. Eksportir dapat membagikannya kepada penerima yang berwenang, misalnya bea cukai atas permintaan.',
    recordsNote:
      'Importir menyimpan pernyataan asal barang setidaknya tiga tahun sejak klaim (CEPA Pasal 3.22; hukum ' +
      'nasional dapat mensyaratkan jangka waktu lebih lama). Kami menyarankan menyimpan paket ini untuk ' +
      'jangka waktu yang sama.',
    e0Line: 'Data produksi yang direncanakan: perajutan {knitting}, pemotongan dan penjahitan {makingUp}.',
    e4Line: 'Produksi aktual dikonfirmasi pada {date}.'
  },

  mobile: {
    tasks: {
      title: 'Tugas',
      viewNext: 'Langkah berikutnya',
      viewAll: 'Semua tugas',
      nextStep: 'Langkah berikutnya Anda',
      emptyNext: 'Anda tidak memiliki tugas terbuka. Terima kasih!',
      emptyApprovals: 'Tidak ada dokumen yang menunggu persetujuan Anda. Terima kasih!',
      start: 'Mulai',
      requestCard: 'Permintaan dari {name} ({company})',
      requestCardBody: '{style} · data produksi dan 3 dokumen',
      returnedCard: 'Dikembalikan dengan komentar dari {name}',
      shipmentCard: 'Pengiriman {id}: produksi aktual dan pernyataan asal barang',
      millCard: 'Permintaan dari {name} ({company})',
      millCardBody: 'Laporan produksi rajut untuk lot kain {lot}',
      groupStyle: 'Style {style}',
      openItem: 'Buka'
    },
    request: {
      title: 'Permintaan',
      requester: 'Diminta oleh',
      steps: 'Langkah Anda',
      progress: '{done} dari {total} langkah Anda selesai',
      whatAndWhy:
        'Musterlabel perlu mengetahui di mana kain dirajut dan di mana pakaian dipotong serta dijahit, ' +
        'beserta dokumen yang membuktikannya.',
      learnMore: 'Baca kartu belajar'
    },
    production: {
      title: 'Data produksi',
      knittingQuestion: 'Di mana kain dirajut?',
      knittingIndonesia: 'Indonesia',
      knittingOther: 'Negara lain',
      knittingEu: 'Di UE – tidak diperiksa dalam prototipe',
      millQuestion: 'Pabrik kain yang mana?',
      millOption: '{name} (terverifikasi)',
      addMill: 'Tambah pabrik kain baru (tidak ada dalam prototipe)',
      makingUpQuestion: 'Di mana pakaian dipotong dan dijahit?',
      makingUpOwn: 'Di pabrik kami di Bandung (Indonesia)',
      makingUpOutside: 'Di luar Indonesia',
      makingUpOther: 'Di perusahaan lain di Indonesia – tidak ada dalam prototipe',
      millPrivacy: 'Musterlabel melihat negaranya, bukan nama pabrik kain Anda.',
      resultTitle: 'Hasil pemeriksaan mandiri',
      nextStep: 'Langkah berikutnya'
    },
    millRequest: {
      title: 'Minta ke pabrik kain Anda',
      mill: 'Pabrik kain',
      contact: 'Kontak',
      item: 'Laporan produksi rajut untuk lot kain {lot} (single jersey, {quantity} kg)',
      deadline: 'Tenggat waktu',
      message: 'Pesan',
      privacy: 'Dokumen pabrik kain hanya terlihat oleh perusahaan Anda dan pabrik kain.',
      send: 'Kirim permintaan'
    },
    submitted: {
      title: 'Terkirim',
      sentForApproval: 'Dikirim ke {name} untuk persetujuan. Terima kasih!',
      complete: 'Terima kasih. Dokumen sudah lengkap.',
      waitingApproval: 'Menunggu persetujuan pemilik',
      shared: 'Dibagikan',
      returnedTitle: 'Dikembalikan dengan komentar',
      uploadNewVersion: 'Periksa kembali kolomnya',
      backToTasks: 'Kembali ke tugas'
    },
    shipment: {
      title: 'Pengiriman {id}',
      gateClosed:
        'Data untuk pernyataan asal barang belum tersedia, karena pemeriksaan mandiri belum menunjukkan ' +
        '“memenuhi ketentuan” dengan dokumen lengkap.',
      e4Title: 'Konfirmasi produksi aktual',
      e4Text:
        'Pemotongan dan penjahitan {quantity} pcs (style {style}, lot kain {lot}) telah diselesaikan di ' +
        'pabrik kami di Bandung, Indonesia, dari {from} hingga {to}.',
      e4Yes: 'Ya, selesai sesuai rencana',
      e4No: 'Tidak, ada yang berubah',
      e4NoNote: 'Silakan hubungi Musterlabel. Bukan bagian dari prototipe.',
      preparedTitle: 'Data yang disiapkan untuk pernyataan',
      preparedOrigin: 'Asal: Indonesia',
      preparedEvidence: 'Bukti',
      e5Title: 'Unggah faktur komersial dengan pernyataan Anda',
      responsibility:
        'Anda membuat dan menandatangani pernyataan asal barang pada faktur Anda dan bertanggung jawab ' +
        'atasnya. Aplikasi hanya menyiapkan datanya.'
    },
    styles: {
      title: 'Style',
      empty: 'Belum ada style.'
    },
    approvals: {
      title: 'Persetujuan',
      needed: 'Persetujuan Anda diperlukan',
      count: '{count} menunggu',
      privateList: 'Hanya Anda yang melihat daftar ini.',
      submittedBy: 'Dikirim oleh {name}, {when}',
      usedFor: 'Digunakan untuk: {style} untuk {company}',
      whoWillSee: 'Siapa yang akan melihatnya',
      approve: 'Setujui',
      return: 'Kembalikan dengan komentar',
      commentLabel: 'Komentar',
      commentPlaceholder: 'Contoh: mohon periksa tanggal faktur.',
      commentNeeded: 'Mohon tulis komentar singkat agar rekan Anda tahu apa yang perlu diperiksa.',
      doneTitle: 'Terima kasih, {name}. Dokumen telah disetujui.',
      suggestion: {
        checkDate: 'Mohon periksa tanggal faktur.',
        checkLot: 'Mohon periksa lot kain.'
      }
    },
    companyTasks: {
      title: 'Tugas perusahaan',
      note: 'Daftar tugas perusahaan Anda, hanya lihat.'
    },
    mill: {
      doneTitle: 'Terima kasih, {name}.',
      doneBody: '{company} telah menerima laporan produksi rajut.'
    },
    profile: { title: 'Profil' }
  },

  // ---- two-account interface: sign-in, shell, process, next steps ----

  brand: {
    short: 'Origin Check',
    demo: 'Demo'
  },

  auth: {
    heroTitle: 'Periksa asal barang sebelum Anda memesan.',
    heroText: 'Satu pakaian, dua perusahaan, satu berkas bersama: periksa ketentuan asal barang CEPA sejak awal, kumpulkan bukti bersama, dan siapkan klaim tarif preferensi.',
    chooseAccount: 'Masuk dengan akun demo',
    importerRole: 'Perusahaan Jerman · importir',
    exporterRole: 'Perusahaan Indonesia · eksportir',
    importerDoes: 'Periksa model, minta bukti, buat paket bukti.',
    exporterDoes: 'Jawab permintaan, unggah dokumen, buat pernyataan asal barang.',
    title: 'Masuk',
    email: 'E-mail',
    password: 'Kata sandi',
    submit: 'Masuk',
    signInAs: 'Masuk sebagai {name}',
    prefilled: 'Akun demo: data masuk sudah terisi.',
    twoStepNote: 'Pada produk sebenarnya, verifikasi dua langkah ditambahkan di sini.',
    otherAccount: 'Akun lain',
    resetDemo: 'Atur ulang demo',
    resetTitle: 'Atur ulang demo?',
    resetBody: 'Semua kemajuan dihapus untuk kedua akun dan demo dimulai dari awal.',
    resetDone: 'Demo dimulai dari awal.',
    footer: 'Studi kasus Global Information and Knowledge Management · Hochschule Ruhr West dan Telkom University · 2026',
    memoryNotice: 'Browser Anda tidak menyimpan demo, sehingga kemajuan hanya tersimpan selama kunjungan ini.',
    progress: 'Demo sedang berjalan: langkah {n} dari {total}, {stage}. Berikutnya: {company}.',
    progressDone: 'Demo sedang berjalan: proses sudah selesai. Atur ulang demo untuk memulai lagi.'
  },

  shell: {
    circlesShort: 'Kelompok',
    menu: {
      company: 'Profil perusahaan',
      switch: 'Ganti akun'
    },
    feedback: 'Beri masukan'
  },

  flow: {
    title: 'Proses',
    stage: {
      fabric: 'Periksa kain',
      evidence: 'Kumpulkan bukti',
      shipment: 'Pengiriman',
      pack: 'Paket bukti',
      claim: 'Klaim tarif'
    },
    stepOf: 'Langkah {n} dari {total}',
    yourTurn: 'Giliran Anda',
    withCompany: 'Di {company}',
    finished: 'Proses selesai'
  },

  next: {
    heading: 'Langkah berikutnya',
    waiting: 'Menunggu',
    openStyle: 'Buka berkas model',
    demoSwitch: 'Dalam demo ini Anda memerankan kedua perusahaan. Untuk melanjutkan, masuk sebagai {company}.',
    switchCta: 'Ganti akun',
    create: {
      title: 'Periksa model baru',
      text: 'Buat berkas model untuk {style} dan lihat langsung apakah kain yang direncanakan memenuhi ketentuan CEPA.',
      cta: 'Buat berkas model'
    },
    notMet: {
      title: 'Rencana kain tidak memenuhi ketentuan',
      text: 'Ubah rencana kain sebelum memesan, atau kirim tanpa preferensi CEPA.',
      cta: 'Buka berkas model'
    },
    undecided: {
      title: 'Tentukan rencana kain',
      text: 'Hasilnya bergantung pada tempat kain dirajut. Pilih rencana kain untuk melanjutkan.',
      cta: 'Buka berkas model'
    },
    request: {
      title: 'Minta bukti',
      text: 'Hasilnya belum jelas sampai {producer} memberikan data produksi dan dokumen.',
      cta: 'Buka berkas model'
    },
    waitEvidence: {
      title: 'Menunggu {producer}',
      text: 'Produsen sedang mengumpulkan data produksi dan dokumen. {complete} dari {total} dokumen sudah lengkap.'
    },
    notMetData: {
      title: 'Data produsen tidak memenuhi ketentuan',
      text: 'Tanyakan kepada produsen apakah datanya benar, atau putuskan untuk tidak mengklaim preferensi CEPA.',
      cta: 'Buka berkas model'
    },
    waitShipment: {
      title: 'Bukti sudah lengkap',
      text: 'Ketentuan terpenuhi dan semua dokumen lengkap. {producer} mendaftarkan pengiriman setelah produksi selesai.'
    },
    waitExporter: {
      title: 'Menunggu eksportir',
      text: 'Pengiriman sudah terdaftar. {producer} masih perlu mengonfirmasi produksi dan mengunggah faktur komersial.',
      cta: 'Periksa kesiapan'
    },
    pack: {
      title: 'Buat paket bukti',
      text: 'Semuanya sudah lengkap. Periksa pengiriman dan buat paket untuk agen kepabeanan Anda.',
      cta: 'Buat paket bukti'
    },
    claim: {
      title: 'Catat tanggal klaim',
      text: 'Paket bukti sudah ada. Catat tanggal pemberitahuan impor setelah agen kepabeanan Anda mengajukannya.',
      cta: 'Buka pengiriman'
    },
    done: {
      title: 'Semua sudah selesai',
      text: 'Tanggal klaim sudah dicatat. Simpan pernyataan asal barang setidaknya sampai {date}.'
    }
  },

  imp: {
    allStyles: 'Semua model',
    docsAfterRequest: 'Dokumen muncul di sini setelah Anda meminta bukti.'
  },

  exp: {
    // REVIEW
    meta: {
      data: 'Data yang Anda isi sendiri. Importir melihat negaranya, bukan nama pabrik kain Anda.',
      doc: 'Terlihat oleh: {visibility}. Persetujuan pemilik: {approval}.',
      approvalYes: 'ya',
      approvalNo: 'tidak'
    },
    approvalCount: '{count} menunggu persetujuan',
    empty: {
      title: 'Belum ada permintaan',
      text: 'Saat {importer} meminta bukti untuk sebuah model, tugas Anda muncul di sini.'
    },
    requestFrom: 'Permintaan dari',
    showMessage: 'Pesan dari {name}',
    allSteps: 'Semua langkah',
    progress: '{done} dari {total} selesai',
    detailsLink: 'Pemeriksaan mandiri, dokumen, dan riwayat',
    backToTasks: 'Kembali ke tugas',
    step: {
      shipment: 'Daftarkan pengiriman'
    },
    group: {
      evidence: 'Bukti untuk pemeriksaan awal',
      shipment: 'Pengiriman dan pernyataan asal barang'
    },
    state: {
      open: 'Belum dikerjakan',
      done: 'Selesai',
      locked: 'Nanti',
      returned: 'Dikembalikan',
      waitingApproval: 'Menunggu persetujuan',
      waitingMill: 'Sudah diminta'
    },
    lock: {
      shipment: 'Tersedia setelah semua dokumen lengkap dan pemeriksaan mandiri menunjukkan “memenuhi ketentuan”.',
      gate: 'Tersedia setelah pemeriksaan mandiri menunjukkan “memenuhi ketentuan” dengan dokumen lengkap.',
      needShipment: 'Tersedia setelah pengiriman didaftarkan.',
      needE4: 'Tersedia setelah produksi aktual dikonfirmasi.'
    },
    next: {
      returned: {
        title: 'Dikembalikan: {document}',
        text: 'Pemilik mengembalikan dokumen dengan komentar. Mohon periksa kembali kolomnya.'
      },
      approval: {
        title: 'Perlu persetujuan pemilik',
        text: '{count} dokumen menunggu persetujuan pemilik sebelum dihitung.',
        cta: 'Buka persetujuan'
      },
      notMet: {
        title: 'Data produksi tidak memenuhi ketentuan',
        text: 'Mohon periksa datanya. Jika sudah benar, {importer} memutuskan langkah selanjutnya.',
        cta: 'Periksa data produksi'
      },
      E0: {
        text: 'Beri tahu {importer} di mana kain dirajut dan di mana pakaian dipotong serta dijahit.',
        cta: 'Isi data produksi'
      },
      E1: {
        text: 'Unggah faktur dari pabrik kain Anda. Anda yang menentukan siapa yang dapat melihatnya.',
        cta: 'Unggah faktur kain'
      },
      E2: {
        text: 'Minta laporan produksi rajut untuk lot kain kepada {mill}.',
        cta: 'Minta ke pabrik kain'
      },
      E3: {
        text: 'Unggah konfirmasi pesanan produksi Anda untuk model ini.',
        cta: 'Unggah konfirmasi'
      },
      shipment: {
        text: 'Semua bukti lengkap dan ketentuan terpenuhi. Daftarkan pengiriman setelah produksi selesai.',
        cta: 'Daftarkan pengiriman'
      },
      E4: {
        text: 'Konfirmasikan bahwa pemotongan dan penjahitan selesai sesuai rencana.',
        cta: 'Konfirmasi produksi'
      },
      E5: {
        text: 'Buat pernyataan asal barang pada faktur komersial Anda dan unggah.',
        cta: 'Unggah faktur komersial'
      },
      inconsistent: {
        title: 'Dokumen belum cocok satu sama lain',
        cta: 'Buka dokumen'
      },
      waitingMill: {
        title: 'Menunggu pabrik kain Anda',
        text: '{mill} sudah menerima permintaan Anda. Dalam demo ini pabrik kain menjawab otomatis setelah beberapa saat.'
      },
      done: {
        title: 'Semua sudah selesai. Terima kasih!',
        text: '{importer} sekarang dapat membuat paket bukti.'
      }
    },
    upload: {
      choose: 'Dokumen',
      confirm: 'Periksa kolom',
      visibility: 'Visibilitas',
      addTitle: 'Tambahkan dokumen',
      goesToApproval: 'Setelah Anda mengirim, {name} menyetujui dokumen sebelum dihitung.'
    },
    mill: {
      simNote: 'Demo: pabrik kain tidak memiliki akun di sini. Jawabannya tiba otomatis setelah beberapa saat.'
    },
    approvals: {
      emptyTitle: 'Tidak ada yang perlu disetujui',
      emptyText: 'Dokumen muncul di sini setelah dikirim.',
      offText: 'Persetujuan pemilik dinonaktifkan. Dokumen yang dikirim langsung dihitung.',
      demoNote: 'Pada aplikasi sebenarnya, pemilik, {name}, menyetujui dari akunnya sendiri. Dalam demo ini Anda memutuskan untuknya.',
      settingLink: 'Aktifkan atau nonaktifkan persetujuan pemilik'
    },
    shipment: {
      registerText: 'Produksi {quantity} pcs sudah selesai. Daftarkan pengiriman {id} dengan faktur komersial {invoice}.',
      registerNote: 'Demo: cerita berlanjut pada {date}, setelah produksi.'
    }
  },

  toast: {
    shipmentRegistered: 'Pengiriman {id} terdaftar.',
    millReplied: '{mill} mengunggah laporan produksi rajut.',
    requestSent: 'Permintaan dikirim ke {name}.',
    millRequestSent: 'Permintaan dikirim ke {name}.',
    styleCreated: 'Berkas model dibuat.',
    planChanged: 'Rencana kain diubah. Pemeriksaan mandiri telah dijalankan ulang.',
    productionSaved: 'Terima kasih. Data produksi telah disimpan.',
    documentSubmitted: 'Terima kasih. Dokumen telah dikirim.',
    approved: 'Dokumen disetujui.',
    returned: 'Dokumen dikembalikan dengan komentar Anda.',
    withdrawn: 'Dokumen ditarik kembali. Mohon periksa kembali kolomnya.',
    actualProductionConfirmed: 'Terima kasih. Produksi aktual telah dikonfirmasi.',
    packCreated: 'Paket bukti dibuat.',
    claimDateRecorded: 'Tanggal klaim dicatat.',
    approvalSetting: 'Persetujuan pemilik diubah menjadi {state}.',
    posted: 'Postingan Anda hanya disimpan di perangkat ini.',
    exported: 'Catatan Anda siap dicetak.',
    timeJump: 'Demo: waktu melompat ke 03.11.2028 – produksi selesai, pengiriman terdaftar.',
    languageSwitched: 'Bahasa diubah ke {lang}.'
  },

  nav: {
    styles: 'Style',
    shipments: 'Pengiriman',
    learn: 'Belajar',
    glossary: 'Glosarium',
    cases: 'Pustaka kasus',
    circles: 'Kelompok belajar',
    company: 'Perusahaan',
    tasks: 'Tugas',
    approvals: 'Persetujuan',
    profile: 'Profil'
  },

  header: {
    viewingAs: 'Melihat sebagai {role}',
    switchPersona: 'Ganti persona',
    feedback: 'Beri masukan',
    verified: 'Terverifikasi'
  },

  time: {
    berlin: 'Berlin',
    jakarta: 'Jakarta',
    wib: 'WIB',
    due: 'Jatuh tempo {when}',
    on: 'pada {date}',
    at: 'pukul {when}'
  },

  country: {
    ID: 'Indonesia',
    DE: 'Jerman',
    EU: 'Uni Eropa',
    CN: 'Tiongkok',
    VN: 'Vietnam',
    TR: 'Turki',
    IN: 'India',
    OTHER: 'negara lain'
  },

  unit: {
    kg: 'kg',
    pcs: 'pcs',
    gsm: 'g/m²'
  },

  error: {
    ownerOnly: 'Hanya pemilik yang dapat melakukan ini.',
    shipmentExists: 'Pengiriman sudah terdaftar.',
    shipmentNotReady: 'Pengiriman dapat didaftarkan setelah semua dokumen lengkap dan ketentuan terpenuhi.',
    styleExists: 'Berkas model sudah ada.',
    noStyle: 'Belum ada berkas model.',
    planLocked: 'Rencana kain dikunci karena permintaan telah dikirim.',
    planNotIndonesia: 'Permintaan hanya dapat dikirim jika kain akan dirajut di Indonesia.',
    requestAlreadySent: 'Permintaan sudah dikirim.',
    noRequest: 'Belum ada permintaan.',
    productionLocked: 'Data produksi dikunci karena produksi aktual telah dikonfirmasi.',
    unknownItem: 'Item bukti ini tidak ada.',
    notYourUpload: 'Dokumen ini diunggah oleh perusahaan lain.',
    itemNotOpen: 'Dokumen ini belum dapat diunggah saat ini.',
    noDraft: 'Tidak ada unggahan yang sedang berlangsung.',
    fieldsNotConfirmed: 'Mohon konfirmasi setiap kolom sebelum mengirim.',
    visibilityFixed: 'Untuk dokumen ini, visibilitas sudah ditetapkan.',
    nothingToApprove: 'Dokumen ini tidak sedang menunggu persetujuan.',
    commentNeeded: 'Mohon tulis komentar singkat.',
    ownerOnly: 'Hanya pemilik yang dapat mengubah pengaturan ini.',
    settingFixed: 'Pengaturan ini tetap dalam prototipe.',
    noShipment: 'Belum ada pengiriman.',
    exporterGateClosed: 'Data pernyataan belum tersedia selama pemeriksaan mandiri belum menunjukkan “memenuhi ketentuan” dengan dokumen lengkap.',
    actualProductionNeeded: 'Mohon konfirmasi produksi aktual terlebih dahulu.',
    claimUseNotConfirmed: 'Mohon konfirmasi bahwa Anda akan menggunakan bukti ini untuk klaim bea masuk.',
    exportCheckBlocked: 'Beberapa item masih terbuka. Mohon periksa daftarnya.',
    noPack: 'Paket bukti belum ada.',
    cannotWithdraw: 'Dokumen ini belum dapat ditarik kembali saat ini.',
    emptyPost: 'Mohon tulis sesuatu sebelum memposting.',
    notInPrototype: 'Bukan bagian dari prototipe.',
    requiredField: 'Mohon isi kolom ini.'
  },

  // REVIEW - draft, to be checked by the Indonesian members
  owner: {
    navDetails: 'Dokumen',
    whoSignsIn: 'Siapa yang masuk?',
    does: {
      dewi: 'Mengisi data produksi, mengunggah dokumen, menyiapkan pengiriman.',
      budi: 'Menyetujui atau mengembalikan dokumen sebelum dibagikan kepada pelanggan.'
    },
    waitTitle: 'Menunggu {name}',
    waitText: '{count} dokumen menunggu persetujuan pemilik. Dokumen baru dihitung setelah disetujui.',
    demoSwitch: 'Dalam demo ini Anda juga dapat memerankan {name}.',
    switchCta: 'Masuk sebagai {name}',
    privateList: 'Hanya Anda yang melihat daftar ini. Keputusan Anda dikirim kepada rekan Anda, bukan kepada pelanggan.',
    switchOwnerOnly: 'Hanya dapat diubah oleh pemilik.'
  },

  // REVIEW - draft, to be checked by the Indonesian members
  overview: {
    nav: 'Ringkasan',
    hello: 'Halo, {name}',
    today: 'Tanggal demo: {date}',
    orderEyebrow: 'Pesanan yang sedang diperiksa',
    readyTitle: 'Siap untuk bea cukai?',
    readyIntro: 'Yang dibutuhkan agen kepabeanan Anda ({name}, {company}) untuk klaim tarif preferensi.',
    ready: {
      rule: 'Pemeriksaan mandiri menunjukkan “memenuhi ketentuan”',
      evidence: 'Bukti dari produsen dan pabrik kain ({complete} dari {total} lengkap)',
      production: 'Produksi aktual dikonfirmasi oleh eksportir',
      invoice: 'Faktur komersial dengan pernyataan asal barang',
      pack: 'Paket bukti dibuat untuk agen kepabeanan',
      claim: 'Tanggal klaim dicatat'
    },
    done: 'Selesai',
    open: 'Terbuka',
    dutyTitle: 'Yang dipertaruhkan',
    saving: 'kemungkinan penghematan setelah biaya (perkiraan)',
    orderValue: 'Nilai faktur pesanan',
    dutyWithout: 'Bea masuk tanpa preferensi CEPA ({rate} %)',
    dutyWith: 'Bea masuk dengan preferensi CEPA ({rate} %)',
    fees: 'Biaya aplikasi ini',
    feesDetail: 'Biaya: {caseFee} untuk kasus model dan {shipFee} bila Anda menggunakan bukti untuk klaim tarif preferensi.',
    dutyNote:
      'Perkiraan berdasarkan nilai faktur. Nilai pabean dapat berbeda, dan preferensi hanya berlaku jika bea cukai ' +
      'menerima klaim. Bukan pernyataan hukum.',
    activity: 'Yang terakhir terjadi',
    allActivity: 'Tampilkan seluruh riwayat'
  },

  // REVIEW - everything below is a draft, to be checked by the Indonesian members
  help: {
    open: 'Bantuan: {title}'
  },

  // REVIEW
  course: {
    title: 'Kursus',
    listIntro: 'Kursus singkat: baca dua kartu, lalu uji diri Anda dengan tiga pertanyaan.',
    meta: '{cards} kartu · {questions} pertanyaan',
    notStarted: 'Belum dimulai',
    started: 'Sudah dimulai',
    score: '{correct} dari {total} benar',
    read: '1. Baca',
    check: '2. Uji diri Anda',
    right: 'Benar',
    notQuite: 'Belum tepat',
    again: 'Coba lagi',
    course1: {
      title: 'Asal barang CEPA untuk pakaian rajut',
      intro: 'Ketentuan mana yang berlaku untuk kaos potong-jahit, dan apa yang dapat Anda lakukan jika kainnya impor.',
      q1: {
        text: 'Sebuah kaos dijahit di Bandung dari jersey yang dirajut di Tiongkok dan tidak diproses lebih lanjut di Indonesia. Apakah memenuhi ketentuan?',
        o1: 'Ya, karena dijahit di Indonesia.',
        o2: 'Tidak, kainnya juga harus dirajut di Indonesia.',
        explain: 'Untuk pakaian rajut potong-jahit, ketentuannya adalah perajutan dan penjahitan (termasuk pemotongan). Menjahit saja tidak cukup.'
      },
      q2: {
        text: 'Jersey dirajut di Majalaya, tetapi benangnya impor. Apakah ketentuan dapat dipenuhi?',
        o1: 'Ya, benang boleh berasal dari negara lain.',
        o2: 'Tidak, benang juga harus dibuat di Indonesia.',
        explain: 'Ketentuannya meminta perajutan dan penjahitan di Indonesia. Benang boleh impor.'
      },
      q3: {
        text: 'Pemeriksaan mandiri menunjukkan “tidak memenuhi ketentuan” karena kain dirajut di luar negeri. Apa yang dapat dilakukan label?',
        o1: 'Menggunakan kain yang dirajut di Indonesia atau berasal dari UE, atau mengirim tanpa preferensi CEPA.',
        o2: 'Mencetak logo pada kaos jadi.',
        o3: 'Tidak ada. Aplikasi yang memutuskan, dan keputusannya final.',
        explain: 'Kain masih dapat diganti sebelum pesanan. Aplikasi hanya menampilkan pemeriksaan mandiri, bukan keputusan.'
      }
    },
    course2: {
      title: 'Pengiriman pertama Anda dengan preferensi',
      intro: 'Siapa yang membuat pernyataan asal barang, siapa yang mengajukan klaim tarif, dan berapa lama catatan disimpan.',
      q1: {
        text: 'Siapa yang membuat pernyataan asal barang?',
        o1: 'Importir di Jerman.',
        o2: 'Eksportir di Indonesia, pada faktur atau dokumen lain yang menjelaskan produk.',
        o3: 'Aplikasi.',
        explain: 'Eksportir membuat pernyataan dan bertanggung jawab atas kebenarannya. Importir mengajukan klaim tarif preferensi.'
      },
      q2: {
        text: 'Berapa lama importir menyimpan pernyataan asal barang?',
        o1: 'Sampai barang dikeluarkan.',
        o2: 'Setidaknya tiga tahun sejak klaim.',
        o3: 'Setidaknya empat tahun sejak pernyataan.',
        explain: 'Importir: setidaknya tiga tahun sejak klaim. Eksportir: setidaknya empat tahun sejak pernyataan. Hukum nasional dapat mensyaratkan lebih lama.'
      },
      q3: {
        text: 'Semua dokumen “lengkap”. Apakah itu berarti bea cukai akan menerima klaim?',
        o1: 'Ya, dokumen lengkap menjamin tarif yang lebih rendah.',
        o2: 'Tidak. Ini pemeriksaan mandiri. Bea cukai dapat memeriksa klaim sebelum atau sesudah barang dikeluarkan.',
        explain: 'Importir bertanggung jawab atas klaim, dan bea cukai dapat memeriksanya. “Lengkap” bukan keputusan hukum.'
      }
    }
  },

  // REVIEW
  forum: {
    allCircles: 'Semua kelompok',
    ask: 'Bertanya atau berbagi',
    kind: { question: 'Pertanyaan', experience: 'Pengalaman' },
    kindQuestion: 'Apa yang ingin Anda tulis?',
    kindLong: {
      question: 'Pertanyaan: saya punya masalah, adakah yang bisa membantu?',
      experience: 'Pengalaman: ini yang membantu kami'
    },
    circle: 'Kelompok belajar',
    titleLabel: 'Judul',
    textLabel: 'Teks Anda',
    needBoth: 'Mohon isi judul dan teks.',
    solved: 'Terjawab',
    replies: 'Balasan: {count}',
    reply: 'Balas',
    helpful: 'Membantu ({count})',
  },

  // ----------------------------------- siapa yang terlibat (semua pihak)
  // Draf oleh Claude Code, belum ditinjau penutur asli (lihat kepala berkas).

  parties: {
    nav: 'Siapa yang terlibat',
    title: 'Siapa yang terlibat',
    sub: 'Satu pesanan, enam pihak. Setiap pihak melihat apa yang dibutuhkan langkahnya, tidak lebih.',
    chainTitle: 'Perjalanan bukti',
    chainIntro: 'Dari mesin rajut sampai deklarasi impor, sesuai urutan kejadiannya.',
    chain: {
      mill: { title: 'Pabrik kain', text: 'Merajut kain dan mengirim laporan produksi rajut.' },
      exporter: { title: 'Eksportir', text: 'Mengumpulkan dokumen. Pemilik menyetujui apa yang keluar dari perusahaan.' },
      app: { title: 'WeaveBridge', text: 'Memeriksa aturan serta menyimpan berkas bersama dan riwayatnya.' },
      importer: { title: 'Importir', text: 'Membuat paket bukti dan data untuk deklarasi.' },
      broker: { title: 'Agen kepabeanan', text: 'Mengajukan deklarasi impor dengan klaim tarif preferensi.' },
      customs: { title: 'Bea cukai Jerman', text: 'Menerima deklarasi di ATLAS dan memutuskan soal preferensi.' }
    },
    listTitle: 'Siapa melihat apa',
    you: 'Anda',
    does: 'Peran',
    delivers: 'Menyerahkan',
    sees: 'Melihat',
    hidden: 'Tidak melihat',
    status: {
      account: 'Akun sendiri dalam demo',
      secondUser: 'Masuk sendiri di akun eksportir',
      simulated: 'Disimulasikan dalam demo',
      receives: 'Menerima tautan dan berkas data',
      noAccess: 'Tidak punya akses ke WeaveBridge',
      moderates: 'Memoderasi kelompok belajar'
    },
    label: {
      does: 'Memeriksa apakah sebuah model bisa memakai preferensi CEPA dan mengklaim bea masuk yang lebih rendah.',
      delivers: 'Model, rencana kain, permintaan bukti, dan paket bukti.',
      sees: 'Hasil aturan, status setiap dokumen, dan dokumen yang dibagikan eksportir.',
      hidden: 'Nama pabrik kain dan dokumen yang disimpan eksportir untuk dirinya sendiri.'
    },
    exporter: {
      does: 'Mengisi data produksi, mengunggah dokumen, dan membuat pernyataan asal barang.',
      delivers: 'Data produksi, faktur pembelian kain, konfirmasi pesanan produksi, dan faktur komersial dengan pernyataan asal barang.',
      sees: 'Seluruh pesanan, termasuk nama pabrik kain.',
      hidden: 'Model dan pemasok lain milik importir.'
    },
    owner: {
      does: 'Menyetujui dokumen sebelum keluar dari perusahaan. Hanya pemilik yang bisa mematikan langkah ini.',
      delivers: 'Persetujuan, atau pengembalian dengan komentar.',
      sees: 'Semua yang dilihat eksportir, ditambah daftar persetujuan.',
      hidden: 'Tidak ada dalam pesanan ini.'
    },
    mill: {
      does: 'Merajut kain dan menjawab permintaan eksportir untuk laporan produksi rajut.',
      delivers: 'Laporan produksi rajut dan faktur pembelian kain.',
      sees: 'Hanya permintaan dari eksportir.',
      hidden: 'Importir dan bagian lain dari pesanan.'
    },
    millName: 'Pabrik kain',
    millPerson: 'Nama dan lokasi tetap di {exporter}',
    broker: {
      does: 'Mengajukan deklarasi impor di ATLAS atas nama importir dan mengklaim preferensi CEPA.',
      delivers: 'Deklarasi impor dan tanggalnya, yaitu tanggal klaim.',
      sees: 'Paket bukti dan data untuk deklarasi, setelah importir mengirimnya.',
      hidden: 'Dokumen yang disimpan eksportir untuk dirinya sendiri dan riwayat berkas model.'
    },
    customs: {
      name: 'Bea cukai Jerman (Zoll)',
      person: 'Kantor pabean impor',
      does: 'Memutuskan apakah preferensi berlaku. Dapat meminta pernyataan asal barang dan memulai pemeriksaan dengan Indonesia.',
      delivers: 'Keputusan atas deklarasi.',
      sees: 'Apa yang dideklarasikan agen kepabeanan di ATLAS. Atas permintaan: pernyataan asal barang dan buktinya.',
      hidden: 'WeaveBridge sendiri. Bea cukai bukan pengguna aplikasi ini.'
    },
    team: {
      name: 'WeaveBridge',
      person: 'Manajer komunitas dan penasihat FTA',
      does: 'Memverifikasi setiap perusahaan sebelum bergabung dan memoderasi kelompok belajar.',
      delivers: 'Pemeriksaan perusahaan, kartu belajar, dan jawaban di kelompok belajar.',
      sees: 'Kelompok belajar.',
      hidden: 'Berkas model dan dokumennya.'
    },
    confidentialTitle: 'Nama pabrik kain tetap di eksportir',
    confidentialText:
      'Banyak produsen Indonesia melindungi pemasok kainnya. Musterlabel melihat bahwa laporan produksi rajut ada ' +
      'dan memenuhi aturan, tetapi tidak tahu siapa yang membuat kainnya. Eksportir dapat menunjukkan dokumen itu ' +
      'kepada bea cukai atas permintaan.'
  },

  // ------------------------------------------------ data untuk deklarasi impor

  customs: {
    open: 'Data untuk deklarasi impor',
    title: 'Data untuk deklarasi impor',
    intro:
      'WeaveBridge menyerahkan data ini kepada agen kepabeanan Anda, sehingga tidak ada yang mengetik ulang. Agen ' +
      'memeriksanya dan mengajukan deklarasi impor di ATLAS. WeaveBridge tidak mengajukan apa pun ke bea cukai.',
    statusNotSent: 'Belum dikirim ke agen kepabeanan.',
    statusSent: 'Dikirim kepada {name} ({company}) pada {date}.',
    simulatedNote: 'Disimulasikan: dalam prototipe tidak ada yang keluar dari peramban ini.',
    fromAppTitle: 'Dari WeaveBridge, diperiksa dalam pesanan ini',
    brokerTitle: 'Dilengkapi oleh agen kepabeanan',
    row: {
      importer: 'Importir',
      exporter: 'Eksportir',
      goods: 'Barang',
      commodity: 'Kode komoditas (CN)',
      quantity: 'Jumlah',
      origin: 'Negara asal',
      preference: 'Preferensi yang diminta',
      proof: 'Bukti asal barang',
      invoiceValue: 'Nilai faktur',
      selfCheck: 'Pemeriksaan mandiri aturan',
      evidence: 'Paket bukti',
      customsValue: 'Nilai pabean',
      netMass: 'Berat bersih dan kemasan',
      documentCode: 'Kode untuk bukti asal barang',
      exporterRef: 'Nomor referensi eksportir',
      transport: 'Pengangkutan dan kedatangan'
    },
    value: {
      preference: 'CEPA UE–Indonesia, preferensi tarif (kode 300, dikonfirmasi oleh agen)',
      proof: 'Pernyataan asal barang pada faktur komersial {invoice} tanggal {date}',
      evidence: '{id}, dibuat {date}',
      customsValue: 'Nilai faktur ditambah ongkos angkut dan asuransi sampai perbatasan UE. Syaratnya FOB, jadi biaya ini ditambahkan.',
      netMass: 'Dari daftar kemasan (packing list).',
      documentCode: 'Ditetapkan bea cukai Jerman setelah CEPA berlaku. Agen memasukkan kode yang berlaku.',
      exporterRef: 'Seperti tertulis pada pernyataan asal barang. Nomor mana yang dipakai eksportir Indonesia di bawah CEPA masih terbuka.',
      transport: 'Dari forwarder: bill of lading, kapal, dan pelabuhan kedatangan.'
    },
    duty: 'Bea masuk atas nilai faktur: {without} tanpa preferensi, {with} dengan preferensi (perkiraan).',
    handOver: 'Penyerahan',
    send: 'Kirim ke agen kepabeanan',
    sendHint: 'Disimulasikan dalam prototipe. Data tetap di peramban ini.',
    download: 'Unduh berkas data',
    downloadHint: 'Berkas JSON yang dapat dibaca perangkat lunak kepabeanan agen. Formatnya draf kami sendiri.',
    sent: 'Dikirim ke agen kepabeanan',
    pathTitle: 'Bagaimana data sampai ke bea cukai',
    path: {
      app: { title: 'WeaveBridge', text: 'Paket bukti dan data, diperiksa dalam pesanan ini.' },
      broker: { title: 'Agen kepabeanan', text: 'Saat ini berkas atau tautan aman. Direncanakan: antarmuka langsung ke perangkat lunak kepabeanan agen.' },
      atlas: { title: 'ATLAS, bea cukai Jerman', text: 'Deklarasi impor dengan klaim tarif preferensi.' },
      back: { title: 'Kembali ke WeaveBridge', text: 'Agen melaporkan tanggal klaim, dan Anda mencatatnya di sini.' }
    },
    hub:
      'Nanti: dengan reformasi kepabeanan UE, data kepabeanan akan dikirim ke satu EU Customs Data Hub. Penggunaan ' +
      'sukarela direncanakan mulai 2031. WeaveBridge akan mengirim data yang sama ke sana.',
    asOf: 'Per November 2026. Kode dan tanggal harus diperiksa ulang setelah CEPA berlaku.',
    toastSent: 'Terkirim kepada {name}. Terima kasih.',
    toastDownloaded: 'Berkas data diunduh.'
  },

  demo: {
    title: 'Demo',
    chapters: 'Bab cerita demo',
    people: 'Orang',
    parties: 'Siapa yang terlibat',
    close: 'Sembunyikan bilah demo',
    chapter: {
      A: 'Mulai',
      B: 'Permintaan dikirim',
      C: 'Pemilik menyetujui',
      D: 'Pengiriman',
      E: 'Paket bukti',
      F: 'Klaim tarif'
    }
  },
};
