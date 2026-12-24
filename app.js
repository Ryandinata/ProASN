(function () {
  "use strict";

  const STORAGE_KEY = "proasn_studio_state_v4";

  const ICONS = {
    cpu: `<svg class="ui-icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>`,
    compass: `<svg class="ui-icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    shield: `<svg class="ui-icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    target: `<svg class="ui-icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
    sliders: `<svg class="ui-icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>`,
    sun: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`,
    moon: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    checkCircle: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
    alertTriangle: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    xCircle: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`,
    infoCircle: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
    spark: `<svg class="ui-icon tip-box-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>`,
    bookmark: `<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
    bookmarkFilled: `<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
    check: `<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    arrowRight: `<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`
  };

  const MODULES = [
    {
      id: "potensi",
      num: "01",
      title: "Tes Potensi",
      icon: ICONS.cpu,
      catBadge: "CAT 270 · 56m",
      description: "Figural gambar, logika, numerik & 8 aspek potensi.",
      scored: true
    },
    {
      id: "mansoskul",
      num: "02",
      title: "Mansoskul (SJT)",
      icon: ICONS.compass,
      catBadge: "CAT 45 · 39m",
      description: "Studi kasus Level 2 (target Optimal ≥ 90%).",
      scored: true
    },
    {
      id: "literasi",
      num: "03",
      title: "Literasi Digital",
      icon: ICONS.shield,
      catBadge: "CAT 48 · 24m",
      description: "4 pilar Komdigi, SPBE, UU PDP & AI/Cloud.",
      scored: true
    },
    {
      id: "tripatha",
      num: "04",
      title: "Tripatha Karier",
      icon: ICONS.target,
      catBadge: "CAT 168 · 18m",
      description: "Pemetaan 3 kode minat Holland RIASEC.",
      scored: false
    },
    {
      id: "talentdna",
      num: "05",
      title: "Talent DNA",
      icon: ICONS.sliders,
      catBadge: "CAT 90 · 15m",
      description: "Simulasi slider 0%–100% & cek variasi.",
      scored: false
    }
  ];

  const LETTERS = ["A", "B", "C", "D"];

  // Build flat map of all questions
  const DATA = window.PROASN_DATA || {};
  const ALL_QUESTIONS = [];
  const QUESTION_MAP = {};

  MODULES.forEach((mod) => {
    const items = (DATA[mod.id] || []).map((q) => ({
      ...q,
      moduleId: mod.id,
      moduleTitle: mod.title
    }));
    DATA[mod.id] = items;
    items.forEach((q) => {
      ALL_QUESTIONS.push(q);
      QUESTION_MAP[q.id] = q;
    });
  });

  // Default state
  function getDefaultExamDate() {
    // Next Tuesday from 2026-12-23 is 2026-12-29; fallback dynamically if opened on another date
    const now = new Date();
    const day = now.getDay(); // 0=Sun, 2=Tue
    let diff = (2 - day + 7) % 7;
    if (diff === 0) diff = 7;
    const target = new Date(now.getFullYear(), now.getMonth(), now.getDate() + diff);
    const yyyy = target.getFullYear();
    const mm = String(target.getMonth() + 1).padStart(2, "0");
    const dd = String(target.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          answers: parsed.answers || {},
          bookmarks: parsed.bookmarks || {},
          lastModule: parsed.lastModule || "mansoskul",
          examDate: parsed.examDate || getDefaultExamDate(),
          theme: parsed.theme || "light",
          careerMode: parsed.careerMode || "strategic"
        };
      }
    } catch (e) {
      // ignore storage errors
    }
    return {
      answers: {},
      bookmarks: {},
      lastModule: "mansoskul",
      examDate: getDefaultExamDate(),
      theme: "light",
      careerMode: "strategic"
    };
  }

  const state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // ignore storage errors
    }
  }

  // Runtime practice session state
  let currentView = "dashboard";
  let activeModuleId = state.lastModule || "mansoskul";
  let activeFilter = "all";
  let activeDeck = [];
  let activeIndex = 0;
  let mixedDeckItems = [];
  let generatedPotensiDeck = [];
  let randomizedModuleDecks = {};
  let sessionAnswers = {};
  let optionOrderMap = {};
  let showAnalysisDetail = false;
  let activeGuideSection = "sec-pacing";
  let pendingSwipeAnim = null;

  const CAREER_MODES = {
    honest: {
      id: "honest",
      label: "Eksplorasi Jujur",
      shortCode: "Bebas / Jujur",
      targetCodes: [],
      desc: "Jawab 100% sesuai minat & kondisi nyata Anda tanpa panduan rekomendasi untuk melihat potret alami diri Anda."
    },
    strategic: {
      id: "strategic",
      label: "Strategis Pusat (E-I-C)",
      shortCode: "E - I - C",
      targetCodes: ["E", "I", "C"],
      priority: { E: 6, I: 5, C: 4, S: 3, A: 2, R: 1 },
      preferSecond: new Set(["TRI-01", "TRI-04", "TRI-06", "TRI-14", "TRI-19"]),
      preferThird: new Set(["TRI-02", "TRI-09", "TRI-12", "TRI-18", "TRI-21"]),
      fitSuccess: "Sangat Selaras — Profil Kepemimpinan & Strategis Pusat (E-I-C)",
      fitSuccessNote: "Kombinasi Enterprising, Investigative, dan Conventional sangat kuat untuk jalur suksesi kepemimpinan, koordinator strategis, perencana kebijakan, hingga mobilitas talenta ke instansi pusat/JPT.",
      dnaOverrides: {
        "DNA-01": { min: 85, max: 100, tier: "Sangat Tinggi (Top 10)", reason: "Pemimpin strategis selalu berorientasi pada dampak luas bagi organisasi dan masyarakat." },
        "DNA-02": { min: 80, max: 95, tier: "Tinggi (Top 10)", reason: "Cepat menangkap isu kebijakan dan tren nasional adalah modal penting karier di instansi pusat." },
        "DNA-03": { min: 70, max: 85, tier: "Cukup Tinggi", reason: "Dorongan berprestasi dan ingin unggul secara sehat sangat cocok untuk jalur kepemimpinan strategis." },
        "DNA-04": { min: 80, max: 95, tier: "Tinggi (Top 10)", reason: "Keputusan strategis pimpinan harus kuat secara data, bukti, dan analisis sebab-akibat." },
        "DNA-05": { min: 85, max: 100, tier: "Sangat Tinggi (Top 10)", reason: "Visi jangka panjang 3–5 tahun adalah ciri pembeda utama kandidat pemimpin strategis / JPT!" },
        "DNA-06": { min: 70, max: 85, tier: "Tinggi", reason: "Empati membantu pemimpin memahami tim lintas latar belakang tanpa kehilangan objektivitas." },
        "DNA-07": { min: 65, max: 80, tier: "Cukup Tinggi", reason: "Nyaman berkolaborasi lintas unit sekaligus tetap mampu berpikir mandiri saat mengambil keputusan." },
        "DNA-08": { min: 80, max: 95, tier: "Tinggi (Top 10)", reason: "Persuasi dan keberanian meyakinkan forum rapat sangat krusial untuk jalur kepemimpinan & pusat!" },
        "DNA-09": { min: 75, max: 90, tier: "Tinggi", reason: "Pemimpin unggul mencetak kader baru dan senang melihat timnya berkembang mandiri." },
        "DNA-10": { min: 55, max: 70, tier: "Menengah (Penjaga Variasi)", reason: "Di kisaran 55%–70% menunjukkan Anda menjaga suasana kondusif tapi tetap tegas mengambil keputusan tidak populer — sekaligus menjaga variasi slider!" },
        "DNA-11": { min: 60, max: 75, tier: "Menengah–Tinggi", reason: "Cukup terstruktur namun tetap fleksibel menghadapi dinamika kebijakan strategis." },
        "DNA-12": { min: 80, max: 95, tier: "Tinggi (Top 10)", reason: "Pemimpin efektif tidak hanya berdiskusi, tetapi menggerakkan eksekusi program sampai tuntas." },
        "DNA-13": { min: 50, max: 65, tier: "Menengah (Penjaga Variasi)", reason: "Pemimpin strategis fokus pada arah besar (detail teknis bisa didelegasikan ke tim). Angka menengah ini juga menjaga variasi slider BKN!" },
        "DNA-14": { min: 80, max: 95, tier: "Tinggi (Top 10)", reason: "Kelincahan beradaptasi terhadap perubahan kebijakan nasional sangat dihargai di instansi pusat." },
        "DNA-15": { min: 85, max: 100, tier: "Sangat Tinggi (Top 10)", reason: "Ketangguhan menghadapi tekanan tinggi dan hambatan besar adalah syarat mutlak pemimpin strategis." },
        "DNA-16": { min: 75, max: 90, tier: "Tinggi", reason: "Mampu menggagas terobosan kebijakan dan penyederhanaan proses kerja birokrasi." },
        "DNA-17": { min: 80, max: 95, tier: "Tinggi (Top 10)", reason: "Komunikasi yang jernih dan meyakinkan adalah senjata utama pemimpin di forum lintas kementerian/instansi." },
        "DNA-18": { min: 85, max: 100, tier: "Sangat Tinggi (Top 10)", reason: "Integritas dan tanggung jawab tinggi adalah pondasi mutlak seluruh jabatan strategis ASN." }
      }
    },
    service: {
      id: "service",
      label: "Pelayanan & Program (S-E-C)",
      shortCode: "S - E - C",
      targetCodes: ["S", "E", "C"],
      priority: { S: 6, E: 5, C: 4, I: 3, A: 2, R: 1 },
      preferSecond: new Set(["TRI-02", "TRI-03", "TRI-04", "TRI-12", "TRI-16", "TRI-20", "TRI-23"]),
      preferThird: new Set(["TRI-06", "TRI-09", "TRI-14", "TRI-18", "TRI-21", "TRI-24"]),
      fitSuccess: "Sangat Selaras — Profil Pelayanan Publik & Koordinator Program (S-E-C)",
      fitSuccessNote: "Persis contoh unggulan di Slide 7 BKN! Sangat cocok untuk Manajer Pelayanan Publik, Kepala Subbagian/TU, Koordinator Program/Kegiatan, Analis SDM/Kepegawaian, dan Humas.",
      dnaOverrides: {
        "DNA-01": { min: 85, max: 100, tier: "Sangat Tinggi (Top 10)", reason: "Orientasi memberi manfaat langsung kepada warga dan pegawai adalah inti jalur pelayanan." },
        "DNA-02": { min: 75, max: 90, tier: "Tinggi", reason: "Terus memperbarui pemahaman regulasi pelayanan publik dan manajemen program." },
        "DNA-03": { min: 45, max: 65, tier: "Menengah (Penjaga Variasi)", reason: "Jalur pelayanan lebih mengutamakan kolaborasi dibanding kompetisi individu — sekaligus menjaga variasi slider!" },
        "DNA-04": { min: 65, max: 80, tier: "Cukup Tinggi", reason: "Mampu membaca data kepuasan layanan dan evaluasi program secara objektif." },
        "DNA-05": { min: 65, max: 80, tier: "Cukup Tinggi", reason: "Punya arah perbaikan layanan ke depan tanpa meninggalkan eksekusi harian." },
        "DNA-06": { min: 85, max: 100, tier: "Sangat Tinggi (Top 10)", reason: "Empati tinggi adalah kekuatan utama dalam melayani masyarakat dan membina tim!" },
        "DNA-07": { min: 80, max: 95, tier: "Tinggi (Top 10)", reason: "Energi kolaborasi tim yang kuat sangat penting bagi koordinator program & pelayanan publik." },
        "DNA-08": { min: 75, max: 90, tier: "Tinggi", reason: "Mampu mengajak lintas unit mendukung standar pelayanan prima dan target program." },
        "DNA-09": { min: 85, max: 100, tier: "Sangat Tinggi (Top 10)", reason: "Sangat kuat untuk peran Kasubbag, Analis SDM, Widyaiswara/Trainer, dan pembina staf." },
        "DNA-10": { min: 80, max: 95, tier: "Tinggi (Top 10)", reason: "Menjaga keharmonisan dan meredakan gesekan antarpihak di layanan publik." },
        "DNA-11": { min: 80, max: 95, tier: "Tinggi (Top 10)", reason: "Ketertiban administrasi, SOP, dan jadwal kegiatan adalah kunci sukses Koordinator Program & TU." },
        "DNA-12": { min: 75, max: 90, tier: "Tinggi", reason: "Cepat menindaklanjuti keluhan dan mengeksekusi rencana layanan." },
        "DNA-13": { min: 60, max: 75, tier: "Menengah–Tinggi", reason: "Teliti pada kelengkapan berkas, namun tetap luwes menghadapi dinamika lapangan." },
        "DNA-14": { min: 80, max: 95, tier: "Tinggi (Top 10)", reason: "Luwes melayani karakter masyarakat dan perubahan kebutuhan program yang beragam." },
        "DNA-15": { min: 75, max: 90, tier: "Tinggi", reason: "Tetap sabar, tenang, dan tangguh menghadapi komplain atau tekanan layanan." },
        "DNA-16": { min: 55, max: 70, tier: "Menengah (Penjaga Variasi)", reason: "Fokus utama pada keandalan standar layanan — angka menengah membantu menjaga variasi alami slider." },
        "DNA-17": { min: 85, max: 100, tier: "Sangat Tinggi (Top 10)", reason: "Komunikasi hangat dan mudah dipahami adalah senjata nomor satu di pelayanan & koordinasi." },
        "DNA-18": { min: 85, max: 100, tier: "Sangat Tinggi (Top 10)", reason: "Amanah dan dapat diandalkan menuntaskan setiap komitmen layanan publik." }
      }
    },
    technical: {
      id: "technical",
      label: "Teknis / Prakom (I-R-C)",
      shortCode: "I - R - C",
      targetCodes: ["I", "R", "C"],
      priority: { I: 6, R: 5, C: 4, E: 3, A: 2, S: 1 },
      preferSecond: new Set(["TRI-01", "TRI-03", "TRI-05", "TRI-07", "TRI-17", "TRI-20", "TRI-23"]),
      preferThird: new Set(["TRI-02", "TRI-09", "TRI-12", "TRI-14", "TRI-18", "TRI-21"]),
      fitSuccess: "Sangat Selaras — Profil Spesialis Teknis / Pranata Komputer (I-R-C)",
      fitSuccessNote: "Kombinasi Investigative, Realistic, dan Conventional adalah pola paling solid untuk jalur JF Pranata Komputer: kuat di analisis sistem, praktik infrastruktur TI, dan tata kelola data SPBE.",
      dnaOverrides: null
    }
  };

  function getActiveCareerMode() {
    return CAREER_MODES[state.careerMode] || CAREER_MODES.strategic;
  }

  function getTripathaRecForMode(q) {
    const mode = getActiveCareerMode();
    if (mode.id === "honest") return null;

    const [c1, c2, c3] = mode.targetCodes;
    let bestIdx = -1;
    if (mode.preferThird && mode.preferThird.has(q.id)) {
      bestIdx = q.profiles.findIndex((p) => p.startsWith(c3 + " "));
    } else if (mode.preferSecond && mode.preferSecond.has(q.id)) {
      bestIdx = q.profiles.findIndex((p) => p.startsWith(c2 + " "));
    }
    if (bestIdx < 0) {
      let bestScore = -1;
      q.profiles.forEach((p, idx) => {
        const sc = (mode.priority && mode.priority[p.charAt(0)]) || 0;
        if (sc > bestScore) {
          bestScore = sc;
          bestIdx = idx;
        }
      });
    }
    const bestProf = q.profiles[bestIdx];
    const altSorted = q.profiles
      .map((p, idx) => ({ p, idx, sc: (mode.priority && mode.priority[p.charAt(0)]) || 0 }))
      .filter((x) => x.idx !== bestIdx)
      .sort((a, b) => b.sc - a.sc);
    const second = altSorted[0];

    const reason =
      `Rekomendasi mode ${mode.label}: pilih opsi ${bestProf}.\n` +
      `• ${RIASEC_MEANING[bestProf] || ""}\n` +
      `• Alternatif pendukung di soal ini: ${second.p} — tetap bagus jika ingin memperkuat sisi tersebut, asalkan konsisten di seluruh soal.`;

    return { index: bestIdx, profile: bestProf, reason };
  }

  function getDnaRecForMode(q) {
    const mode = getActiveCareerMode();
    if (mode.id === "honest") return null;
    if (mode.dnaOverrides && mode.dnaOverrides[q.id]) {
      const ov = mode.dnaOverrides[q.id];
      return { min: ov.min, max: ov.max, tier: ov.tier, reason: ov.reason };
    }
    if (typeof q.recMin === "number" && typeof q.recMax === "number") {
      return { min: q.recMin, max: q.recMax, tier: q.tier || "", reason: q.recReason || "" };
    }
    return null;
  }

  // Stopwatch
  let stopwatchSeconds = 0;
  let stopwatchTimer = null;

  // DOM helpers
  const $ = (id) => document.getElementById(id);

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    $("themeIcon").innerHTML = state.theme === "dark" ? ICONS.sun : ICONS.moon;
  }

  function getAnswer(q) {
    if (!q) return undefined;
    return q.isGenerated ? sessionAnswers[q.id] : state.answers[q.id];
  }

  function setAnswer(q, val) {
    if (!q) return;
    if (q.isGenerated) {
      sessionAnswers[q.id] = val;
    } else {
      state.answers[q.id] = val;
      saveState();
    }
  }

  function deleteAnswer(q) {
    if (!q) return;
    if (q.isGenerated) {
      delete sessionAnswers[q.id];
    } else {
      delete state.answers[q.id];
      saveState();
    }
  }

  function getOptionOrder(q) {
    if (!q || !Array.isArray(q.options)) return [];
    if (!optionOrderMap[q.id] || optionOrderMap[q.id].length !== q.options.length) {
      const base = q.options.map((_, i) => i);
      // Shuffle options for MCQ so answer letter positions stay fresh and never predictable
      optionOrderMap[q.id] = q.type === "slider" ? base : shuffleArray(base);
    }
    return optionOrderMap[q.id];
  }

  function reshuffleOptionOrders(deck) {
    (deck || []).forEach((q) => {
      if (q && q.id) delete optionOrderMap[q.id];
    });
  }

  function getQuestionStatus(q) {
    const ans = getAnswer(q);
    if (ans === undefined || ans === null) return "unanswered";
    if (q.type === "preference" || q.type === "slider") return "info";
    if (ans === q.answer) return "correct";
    if (Array.isArray(q.scores) && q.scores[ans] === 3) return "partial";
    return "wrong";
  }

  function isWrongOrSuboptimal(q) {
    const st = getQuestionStatus(q);
    return st === "wrong" || st === "partial";
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatReadableText(text) {
    const lines = String(text || "")
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length <= 1 && !lines[0]?.startsWith("•")) {
      return `<p class="feedback-text">${escapeHtml(text || "")}</p>`;
    }
    let html = "";
    let inList = false;
    lines.forEach((line) => {
      if (line.startsWith("• ") || line.startsWith("- ")) {
        if (!inList) {
          html += `<ul class="feedback-list">`;
          inList = true;
        }
        html += `<li>${escapeHtml(line.slice(2))}</li>`;
      } else {
        if (inList) {
          html += `</ul>`;
          inList = false;
        }
        html += `<p class="feedback-lead">${escapeHtml(line)}</p>`;
      }
    });
    if (inList) html += `</ul>`;
    return html;
  }

  const RIASEC_MEANING = {
    "R - Realistic": "Praktis & Teknis — suka kerja nyata dengan alat, perangkat keras, jaringan, atau aktivitas lapangan.",
    "I - Investigative": "Analitis & Penyelidik — suka meneliti, mengolah data, mencari akar masalah, dan memecahkan logika rumit.",
    "A - Artistic": "Kreatif & Inovatif — suka desain, estetika, ide orisinal, dan cara baru di luar pola lama.",
    "S - Social": "Sosial & Melayani — suka berinteraksi, mengajar/membimbing, bekerja dalam tim, dan membantu orang lain.",
    "E - Enterprising": "Kepemimpinan & Target — suka memimpin, memengaruhi orang, mengambil inisiatif, dan mengejar hasil strategis.",
    "C - Conventional": "Terstruktur & Teliti — suka keteraturan, SOP jelas, kerapian administrasi, audit, dan keakuratan data."
  };

  // Navigation
  function switchView(viewName) {
    closeFloatNav();
    closeOptionsPanel();
    currentView = viewName;
    document.querySelectorAll(".view").forEach((el) => el.classList.remove("active"));
    document.querySelectorAll(".nav-tab").forEach((el) => {
      el.classList.toggle("active", el.dataset.view === viewName);
    });
    $(`view-${viewName}`).classList.add("active");

    if (viewName === "dashboard") {
      renderDashboard();
    } else if (viewName === "practice") {
      renderPractice();
    } else if (viewName === "cheatsheet") {
      renderCheatSheet();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function scrollQuestionToTop() {
    const card = $("questionCard");
    if (card) card.scrollTop = 0;
    if (window.innerWidth < 1180) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  // Countdown
  function renderCountdown() {
    const input = $("examDateInput");
    input.value = state.examDate;

    const today = new Date();
    const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const parts = (state.examDate || "").split("-").map(Number);
    if (parts.length === 3 && !parts.some(isNaN)) {
      const examDate = new Date(parts[0], parts[1] - 1, parts[2]);
      const diffDays = Math.round((examDate - todayMidnight) / (1000 * 60 * 60 * 24));
      if (diffDays > 0) {
        $("countdownDays").textContent = `H-${diffDays}`;
      } else if (diffDays === 0) {
        $("countdownDays").textContent = "HARI H!";
      } else {
        $("countdownDays").textContent = `H+${Math.abs(diffDays)}`;
      }
    } else {
      $("countdownDays").textContent = "Atur Tanggal";
    }
  }

  // Dashboard Rendering
  function renderDashboard() {
    renderCountdown();

    const totalQuestions = ALL_QUESTIONS.length;
    let totalAnswered = 0;
    let scoredAnswered = 0;
    let scoredCorrect = 0;
    let wrongCount = 0;
    let bookmarkCount = 0;

    ALL_QUESTIONS.forEach((q) => {
      const st = getQuestionStatus(q);
      if (st !== "unanswered") totalAnswered++;
      if (q.type !== "preference" && q.type !== "slider" && st !== "unanswered") {
        scoredAnswered++;
        if (st === "correct") scoredCorrect++;
      }
      if (isWrongOrSuboptimal(q)) wrongCount++;
      if (state.bookmarks[q.id]) bookmarkCount++;
    });

    const pct = totalQuestions ? Math.round((totalAnswered / totalQuestions) * 100) : 0;
    $("overallProgressText").textContent = `${totalAnswered} / ${totalQuestions} soal (${pct}%)`;
    $("overallProgressBar").style.width = `${pct}%`;
    $("overallAccuracyText").textContent =
      scoredAnswered > 0 ? `${Math.round((scoredCorrect / scoredAnswered) * 100)}% (${scoredCorrect}/${scoredAnswered})` : "Belum ada data";

    $("wrongCountBadge").textContent = wrongCount;
    $("bookmarkCountBadge").textContent = bookmarkCount;

    const grid = $("moduleGrid");
    grid.innerHTML = MODULES.map((mod) => {
      const qs = DATA[mod.id] || [];
      let answered = 0;
      let correct = 0;
      qs.forEach((q) => {
        const st = getQuestionStatus(q);
        if (st !== "unanswered") answered++;
        if (st === "correct") correct++;
      });
      const modPct = qs.length ? Math.round((answered / qs.length) * 100) : 0;

      let statRight = "";
      if (mod.scored) {
        statRight = answered > 0 ? `Akurasi <strong>${Math.round((correct / answered) * 100)}%</strong>` : "Belum mulai";
      } else if (mod.id === "tripatha") {
        const top3 = getTripathaTop3Codes();
        statRight = top3 ? `Kode <strong>${escapeHtml(top3)}</strong>` : "RIASEC";
      } else {
        statRight = answered > 0 ? `<strong>${answered}/${qs.length}</strong> tersimpan` : "Slider";
      }

      const btnLabel = answered === 0 ? "Mulai" : answered < qs.length ? "Lanjutkan" : "Review";

      return `
        <div class="module-card" data-open-module="${mod.id}" role="button" tabindex="0">
          <div class="module-body-top">
            <div class="module-top">
              <span class="module-num">${escapeHtml(mod.num || "")}</span>
              <span class="cat-badge">${escapeHtml(mod.catBadge)}</span>
            </div>
            <h3>${escapeHtml(mod.title)}</h3>
            <p>${escapeHtml(mod.description)}</p>
          </div>
          <div class="module-body-bottom">
            <div class="module-stats-row">
              <span>${answered}/${qs.length}</span>
              <span>${statRight}</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width: ${modPct}%"></div>
            </div>
            <div class="module-footer">
              <span class="module-action-link">${btnLabel} ${ICONS.arrowRight}</span>
            </div>
          </div>
        </div>
      `;
    }).join("");

    grid.querySelectorAll("[data-open-module]").forEach((cardEl) => {
      cardEl.addEventListener("click", () => {
        openModule(cardEl.dataset.openModule, "all");
      });
      cardEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModule(cardEl.dataset.openModule, "all");
        }
      });
    });
  }

  function getTripathaProfileCounts() {
    const counts = {
      "R - Realistic": 0,
      "I - Investigative": 0,
      "A - Artistic": 0,
      "S - Social": 0,
      "E - Enterprising": 0,
      "C - Conventional": 0
    };
    const qs = DATA.tripatha || [];
    let answered = 0;
    qs.forEach((q) => {
      const ans = state.answers[q.id];
      if (ans !== undefined && q.profiles && q.profiles[ans]) {
        counts[q.profiles[ans]] = (counts[q.profiles[ans]] || 0) + 1;
        answered++;
      }
    });
    return { counts, answered, total: qs.length };
  }

  function getTripathaTop3Codes() {
    const { counts, answered } = getTripathaProfileCounts();
    if (answered === 0) return null;
    const sorted = Object.entries(counts)
      .filter(([, val]) => val > 0)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);
    return sorted.map(([name]) => name.charAt(0)).join(" - ");
  }

  const RIASEC_PROFILE_META = {
    R: {
      name: "Realistic",
      trait: "Cekatan menangani perangkat keras, jaringan, infrastruktur, dan praktik teknis nyata.",
      roles: ["Pranata Komputer Infrastruktur & Jaringan", "Pengelola Pusat Data / Server", "Teknisi Sistem Lapangan"]
    },
    I: {
      name: "Investigative",
      trait: "Tajam menganalisis data, meneliti akar masalah sistem, dan memecahkan persoalan logis kompleks.",
      roles: ["JF Pranata Komputer Analis Sistem", "Analis Data & Keamanan Informasi", "Perancang Arsitektur SPBE"]
    },
    A: {
      name: "Artistic",
      trait: "Kreatif merancang antarmuka layanan, visualisasi informasi, dan inovasi proses digital baru.",
      roles: ["Desainer Layanan Digital / UI-UX", "Pengembang Inovasi Aplikasi Publik", "Spesialis Komunikasi Visual SPBE"]
    },
    S: {
      name: "Social",
      trait: "Ramah melayani, komunikatif membimbing pengguna, dan kuat membangun kolaborasi lintas unit.",
      roles: ["Koordinator Layanan Helpdesk & Pengguna", "Fasilitator / Pembimbing Bimtek SPBE", "Pengelola Layanan Publik Terpadu"]
    },
    E: {
      name: "Enterprising",
      trait: "Berjiwa kepemimpinan, persuasif dalam forum koordinasi, dan berorientasi target strategis.",
      roles: ["Koordinator Proyek Transformasi Digital", "Calon Pejabat Pengawas / Struktural TI", "Pengelola Program & Kemitraan SPBE"]
    },
    C: {
      name: "Conventional",
      trait: "Terstruktur, teliti pada detail data, disiplin mengikuti standar, audit TIK, dan dokumentasi.",
      roles: ["Pengelola Tata Kelola & Audit TIK SPBE", "Administrator Basis Data & Arsip Digital", "Pengendali Standar Mutu & Satu Data"]
    }
  };

  function getTripathaAnalysis() {
    const { counts, answered, total } = getTripathaProfileCounts();
    if (answered === 0) return null;

    const sorted = Object.entries(counts)
      .map(([label, val]) => ({ label, code: label.charAt(0), val, pct: Math.round((val / answered) * 100) }))
      .sort((a, b) => b.val - a.val);

    const top3 = sorted.filter((x) => x.val > 0).slice(0, 3);
    const top3Codes = top3.map((x) => x.code);
    const top3Sum = top3.reduce((acc, x) => acc + x.val, 0);
    const focusPct = Math.round((top3Sum / answered) * 100);

    // Consistency check
    let consistencyLabel = "Sangat Tajam & Konsisten";
    let consistencyClass = "good";
    let consistencyNote = "Pilihan Anda terfokus kuat pada 3 tipe utama sehingga profil karier terbaca jernih di MyASN.";
    if (answered < 6) {
      consistencyLabel = "Analisis Awal (Lanjutkan menjawab)";
      consistencyClass = "neutral";
      consistencyNote = `Baru ${answered} dari ${total} soal terjawab. Selesaikan minimal 12–24 soal agar pola 3 kode Anda semakin akurat.`;
    } else if (focusPct < 65) {
      consistencyLabel = "Masih Terlalu Menyebar";
      consistencyClass = "warn";
      consistencyNote = "Pilihan Anda masih tersebar merata di hampir semua tipe. Usahakan lebih konsisten memilih 2–3 tipe utama agar hasil tidak terlihat abu-abu.";
    } else if (focusPct < 78) {
      consistencyLabel = "Cukup Jelas";
      consistencyClass = "neutral";
      consistencyNote = "Pola minat sudah mulai terbentuk; jaga konsistensi pada 3 kode teratas agar semakin tajam saat CAT.";
    }

    // Target mode congruence check
    const mode = getActiveCareerMode();
    let fitLabel = "";
    let fitNote = "";
    if (mode.id === "honest") {
      const primaryMeta = RIASEC_PROFILE_META[top3Codes[0]];
      fitLabel = `Potret Alami Anda: ${top3Codes.join(" - ")} (Dominan ${primaryMeta ? primaryMeta.name : ""})`;
      fitNote = `Ini adalah kecenderungan karier murni berdasarkan pilihan jujur Anda. Perhatikan 3 karakteristik dan contoh peran cocok di bawah untuk melihat jalur jabatan yang paling pas bagi Anda.`;
    } else {
      const matchCount = top3Codes.filter((c) => mode.targetCodes.includes(c)).length;
      if (matchCount === 3) {
        fitLabel = mode.fitSuccess;
        fitNote = mode.fitSuccessNote;
      } else if (matchCount === 2) {
        const extra = top3Codes.find((c) => !mode.targetCodes.includes(c));
        const extraName = extra && RIASEC_PROFILE_META[extra] ? RIASEC_PROFILE_META[extra].name : "";
        fitLabel = `Cukup Selaras (${matchCount}/3 cocok dengan ${mode.shortCode}) + Unsur ${extraName}`;
        fitNote = `Profil Anda sudah sangat dekat dengan target ${mode.label}, dengan tambahan warna ${extra} (${extraName}). Tetap sangat baik — atau ikuti rekomendasi di soal berikutnya bila ingin mengunci penuh ${mode.shortCode}.`;
      } else {
        fitLabel = `Belum Mengarah ke ${mode.shortCode} (Saat ini: ${top3Codes.join(" - ")})`;
        fitNote = `Pilihan Anda saat ini lebih condong ke tipe ${top3Codes.join("-")}. Tidak masalah jika itu memang minat asli Anda; namun jika ingin mengarahkan hasil ke ${mode.label}, prioritaskan opsi bertanda rekomendasi.`;
      }
    }

    const traits = top3Codes.map((c) => `${c} (${RIASEC_PROFILE_META[c].name}): ${RIASEC_PROFILE_META[c].trait}`);
    const roles = [];
    top3Codes.forEach((c) => {
      RIASEC_PROFILE_META[c].roles.slice(0, 2).forEach((r) => roles.push(r));
    });

    return {
      top3Codes,
      codeString: top3Codes.join(" - "),
      focusPct,
      consistencyLabel,
      consistencyClass,
      consistencyNote,
      fitLabel,
      fitNote,
      traits,
      roles: roles.slice(0, 5)
    };
  }

  function getTalentDnaSummary() {
    const qs = DATA.talentdna || [];
    const entries = [];
    const clusters = {
      "Drive (Berpikir & Motivasi)": { sum: 0, count: 0 },
      "Network (Berinteraksi & Empati)": { sum: 0, count: 0 },
      "Action (Eksekusi & Ketelitian)": { sum: 0, count: 0 }
    };
    let inRecCount = 0;

    qs.forEach((q) => {
      const v = state.answers[q.id];
      if (typeof v === "number") {
        const rec = getDnaRecForMode(q);
        const inRec = rec ? v >= rec.min && v <= rec.max : true;
        if (inRec) inRecCount++;
        entries.push({ id: q.id, name: q.talentName || q.subtopic, val: v, inRec, cluster: q.cluster });
        if (clusters[q.cluster]) {
          clusters[q.cluster].sum += v;
          clusters[q.cluster].count++;
        }
      }
    });

    const values = entries.map((e) => e.val);
    const uniqueVals = new Set(values);
    const minVal = values.length ? Math.min(...values) : 0;
    const maxVal = values.length ? Math.max(...values) : 0;
    const spread = maxVal - minVal;

    let variationStatus = "neutral";
    let variationText = "Geser slider & klik Simpan untuk melihat analisis";
    if (values.length >= 3) {
      if (uniqueVals.size <= 1) {
        variationStatus = "danger";
        variationText = "Semua nilai sama persis! Sistem BKN mewajibkan variasi slider agar bisa tersimpan.";
      } else if (uniqueVals.size <= 2 || spread < 15) {
        variationStatus = "warn";
        variationText = "Variasi slider masih terlalu sempit (selisih <15%). Bedakan kekuatan inti (80%–95%) dengan sifat menengah (50%–70%).";
      } else {
        variationStatus = "good";
        variationText = `Variasi slider sangat baik (${uniqueVals.size} variasi, rentang ${minVal}%–${maxVal}%) — aman tersimpan di sistem BKN.`;
      }
    }

    const sortedDesc = entries.slice().sort((a, b) => b.val - a.val);
    const topTraits = sortedDesc.slice(0, 5);
    const bottomTraits = entries.length >= 6 ? sortedDesc.slice(-3).reverse() : [];

    // Profile reading verdict
    const mode = getActiveCareerMode();
    let verdict = "";
    if (entries.length > 0) {
      const matchPct = Math.round((inRecCount / entries.length) * 100);
      if (variationStatus === "danger" || variationStatus === "warn") {
        verdict = "Hati-hati: variasi slider terlalu seragam membuat sistem BKN berisiko gagal menyimpan atau sulit membedakan 10 Talenta Teratas dan 5 Terbawah Anda. Bedakan kekuatan utama (80%–95%) dengan sifat menengah (45%–70%).";
      } else if (mode.id === "honest") {
        verdict = `Variasi slider Anda sudah sehat (${uniqueVals.size} variasi, ${minVal}%–${maxVal}%). Kekuatan alami paling menonjol saat ini berada di 5 Teratas di bawah — gunakan hasil ini untuk mengenali gaya kerja asli Anda.`;
      } else if (matchPct >= 75) {
        verdict = `Profil terbaca SANGAT KUAT untuk target ${mode.label} (${inRecCount}/${entries.length} item sesuai rentang rekomendasi) dengan variasi alami yang aman tersimpan di sistem BKN.`;
      } else {
        verdict = `Variasi slider sudah aman (${inRecCount}/${entries.length} item sesuai rentang ${mode.label}). Anda bisa menyesuaikan rentang hijau pada slider jika ingin lebih menonjolkan profil target ini, atau ganti Mode Target Karier di kanan atas.`;
      }
    }

    return {
      answered: entries.length,
      total: qs.length,
      clusters,
      variationStatus,
      variationText,
      topTraits,
      bottomTraits,
      inRecCount,
      verdict
    };
  }

  // Practice Deck Building
  function buildGeneratedPotensiDeck(count = 30) {
    sessionAnswers = {};
    if (window.PROASN_GENERATOR && typeof window.PROASN_GENERATOR.generatePotensiBatch === "function") {
      generatedPotensiDeck = window.PROASN_GENERATOR.generatePotensiBatch(count);
    } else {
      generatedPotensiDeck = shuffleArray(DATA.potensi || []).slice(0, count);
    }
    reshuffleOptionOrders(generatedPotensiDeck);
  }

  function pickFreshCuratedSlice(pool, count, tagPrefix) {
    const unseen = shuffleArray(pool.filter((q) => getQuestionStatus(q) === "unanswered"));
    const picked = unseen.slice(0, count);
    if (picked.length < count) {
      const usedIds = new Set(picked.map((q) => q.id));
      const seenRest = shuffleArray(pool.filter((q) => !usedIds.has(q.id))).slice(0, count - picked.length);
      seenRest.forEach((q, i) => {
        picked.push({
          ...q,
          id: `${tagPrefix}-${Date.now().toString(36).slice(-3)}-${i}`,
          isGenerated: true
        });
      });
    }
    return picked;
  }

  function buildMixedDeck() {
    sessionAnswers = {};
    const genPotensi =
      window.PROASN_GENERATOR && typeof window.PROASN_GENERATOR.generatePotensiBatch === "function"
        ? window.PROASN_GENERATOR.generatePotensiBatch(7)
        : pickFreshCuratedSlice(DATA.potensi || [], 7, "MIX-POT");
    const mskSlice = pickFreshCuratedSlice(DATA.mansoskul || [], 7, "MIX-MSK");
    const digSlice = pickFreshCuratedSlice(DATA.literasi || [], 6, "MIX-DIG");
    mixedDeckItems = shuffleArray([...genPotensi, ...mskSlice, ...digSlice]);
    reshuffleOptionOrders(mixedDeckItems);
  }

  function buildRandomizedStaticDeck(modId) {
    const base = (DATA[modId] || []).slice();
    // Always present unseen/unanswered questions first in fresh random order, then seen items in random order
    const unseen = shuffleArray(base.filter((q) => getQuestionStatus(q) === "unanswered"));
    const seen = shuffleArray(base.filter((q) => getQuestionStatus(q) !== "unanswered"));
    const ordered = [...unseen, ...seen];
    randomizedModuleDecks[modId] = ordered;
    reshuffleOptionOrders(ordered);
    return ordered;
  }

  function getBaseQuestionsForModule(modId) {
    if (modId === "potensi_gen") {
      if (generatedPotensiDeck.length === 0) buildGeneratedPotensiDeck(30);
      return generatedPotensiDeck.slice();
    }
    if (modId === "mixed") {
      if (mixedDeckItems.length === 0) buildMixedDeck();
      return mixedDeckItems.slice();
    }
    if (modId === "all_review") {
      return shuffleArray(ALL_QUESTIONS.slice());
    }
    if (["potensi", "mansoskul", "literasi"].includes(modId)) {
      if (!randomizedModuleDecks[modId]) {
        return buildRandomizedStaticDeck(modId).slice();
      }
      return randomizedModuleDecks[modId].slice();
    }
    return (DATA[modId] || []).slice();
  }

  function applyDeckFilter(preserveCurrentId) {
    const prevId = preserveCurrentId && activeDeck[activeIndex] ? activeDeck[activeIndex].id : null;
    const base = getBaseQuestionsForModule(activeModuleId);

    if (activeFilter === "unanswered") {
      activeDeck = base.filter((q) => getQuestionStatus(q) === "unanswered");
    } else if (activeFilter === "wrong") {
      activeDeck = base.filter((q) => isWrongOrSuboptimal(q));
    } else if (activeFilter === "bookmarked") {
      activeDeck = base.filter((q) => !!state.bookmarks[q.id]);
    } else {
      activeDeck = base;
    }

    if (prevId) {
      const foundIdx = activeDeck.findIndex((q) => q.id === prevId);
      activeIndex = foundIdx >= 0 ? foundIdx : 0;
    } else {
      // Because unanswered items are already placed first in randomized decks, start cleanly at index 0
      if (activeFilter === "all" && !["potensi", "mansoskul", "literasi"].includes(activeModuleId)) {
        const firstUn = activeDeck.findIndex((q) => getQuestionStatus(q) === "unanswered");
        activeIndex = firstUn >= 0 ? firstUn : 0;
      } else {
        activeIndex = 0;
      }
    }
  }

  function openModule(modId, filterName = "all") {
    activeModuleId = modId;
    activeFilter = filterName;

    if (modId !== "mixed" && modId !== "all_review" && modId !== "potensi_gen") {
      state.lastModule = modId;
      saveState();
    }
    if (modId === "mixed") {
      buildMixedDeck();
    } else if (modId === "potensi_gen") {
      buildGeneratedPotensiDeck(30);
    } else if (["potensi", "mansoskul", "literasi"].includes(modId)) {
      // Every time the user opens Potensi / Mansoskul / Literasi, deal a fresh random question & option order!
      buildRandomizedStaticDeck(modId);
    }

    const selectEl = $("moduleSelect");
    // Ensure temporary review option exists if opened from Dashboard's "Soal Salah" / "Ditandai"
    let reviewOpt = selectEl.querySelector('option[value="all_review"]');
    if (modId === "all_review") {
      if (!reviewOpt) {
        reviewOpt = document.createElement("option");
        reviewOpt.value = "all_review";
        selectEl.appendChild(reviewOpt);
      }
      reviewOpt.textContent =
        filterName === "wrong"
          ? "Review: Soal Salah"
          : filterName === "bookmarked"
          ? "Review: Ditandai"
          : "Semua Modul";
    } else if (reviewOpt) {
      reviewOpt.remove();
    }

    selectEl.value = modId;

    const shuffleLbl = $("btnShuffleLabel");
    if (shuffleLbl) {
      shuffleLbl.textContent =
        modId === "potensi_gen" || modId === "mixed" ? "Buat Soal Baru" : "Acak Soal & Opsi";
    }

    applyDeckFilter(false);
    switchView("practice");
  }

  // Render Practice View
  function renderPractice() {
    renderOptionsDot();
    renderTripathaSummary();
    renderQuestionCard();
    renderSidebar();
  }

  function renderOptionsDot() {
    const dot = $("optionsActiveDot");
    const isRunning = !!stopwatchTimer || stopwatchSeconds > 0;
    if (dot) dot.classList.toggle("hidden", !isRunning);
  }

  function buildCareerModeSelectHtml() {
    const mode = getActiveCareerMode();
    return `
      <select id="careerModeSelect" class="select-input select-career-mode" aria-label="Pilih Target Jalur Karier">
        ${Object.values(CAREER_MODES)
          .map(
            (m) =>
              `<option value="${m.id}" ${m.id === mode.id ? "selected" : ""}>Target: ${escapeHtml(m.label)}</option>`
          )
          .join("")}
      </select>
    `;
  }

  function bindCareerModeSelect() {
    const el = $("careerModeSelect");
    if (!el) return;
    el.addEventListener("change", (e) => {
      state.careerMode = e.target.value;
      saveState();
      renderPractice();
    });
  }

  function renderTripathaSummary() {
    const card = $("tripathaSummaryCard");
    const mode = getActiveCareerMode();

    if (activeModuleId === "tripatha") {
      card.classList.remove("hidden");
      const { counts, answered, total } = getTripathaProfileCounts();
      const analysis = getTripathaAnalysis();
      const top3Letters = analysis ? analysis.top3Codes : [];

      const analysisHtml = analysis
        ? `
        <div class="analysis-panel">
          <div class="analysis-grid">
            <div class="analysis-block">
              <div class="analysis-kicker">Kesesuaian Target (${escapeHtml(mode.shortCode)})</div>
              <div class="analysis-headline">${escapeHtml(analysis.fitLabel)}</div>
              <p class="analysis-desc">${escapeHtml(analysis.fitNote)}</p>
            </div>
            <div class="analysis-block">
              <div class="analysis-kicker">Ketajaman & Konsistensi (${analysis.focusPct}% di 3 kode teratas)</div>
              <div class="analysis-headline status-${analysis.consistencyClass}">${escapeHtml(analysis.consistencyLabel)}</div>
              <p class="analysis-desc">${escapeHtml(analysis.consistencyNote)}</p>
            </div>
          </div>
          <div class="analysis-grid" style="margin-top:10px;">
            <div class="analysis-block">
              <div class="analysis-kicker">Karakteristik Utama Kombinasi ${escapeHtml(analysis.codeString)}</div>
              <ul class="analysis-list">
                ${analysis.traits.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
              </ul>
            </div>
            <div class="analysis-block">
              <div class="analysis-kicker">Contoh Peran / Jabatan Paling Cocok</div>
              <div class="role-chip-wrap">
                ${analysis.roles.map((r) => `<span class="role-chip">${escapeHtml(r)}</span>`).join("")}
              </div>
            </div>
          </div>
        </div>
      `
        : "";

      const detailVisibleClass = showAnalysisDetail ? "" : "analysis-collapsed";

      card.innerHTML = `
        <div class="summary-top-row">
          <div class="summary-title-group">
            <strong>Profil RIASEC</strong>
            <span class="muted small tabular">(${answered}/${total})</span>
            ${
              analysis
                ? `<div class="riasec-code-strip">${top3Letters
                    .map((l) => `<span class="riasec-letter-chip">${escapeHtml(l)}</span>`)
                    .join("")}</div>
                   <span class="tag tag-neutral summary-fit-pill">${escapeHtml(analysis.consistencyLabel)}</span>`
                : `<span class="tag tag-neutral">${escapeHtml(mode.shortCode)}</span>`
            }
          </div>
          <div class="summary-top-actions">
            ${buildCareerModeSelectHtml()}
            <button type="button" class="btn-rec-toggle ${showAnalysisDetail ? "active" : ""}" id="btnToggleAnalysisDetail">
              ${showAnalysisDetail ? "Tutup" : "Analisis"}
            </button>
          </div>
        </div>
        <div class="summary-detail-body ${detailVisibleClass}">
          <div class="tripatha-bars">
            ${Object.entries(counts)
              .map(([name, val]) => {
                const pct = answered > 0 ? Math.round((val / answered) * 100) : 0;
                const isDom = answered > 0 && top3Letters.includes(name.charAt(0));
                return `
                  <div class="tripatha-bar-item ${isDom ? "dominant" : ""}">
                    <div class="tripatha-bar-label">${escapeHtml(name)}</div>
                    <div class="progress-track">
                      <div class="progress-fill" style="width:${pct}%"></div>
                    </div>
                    <div class="tripatha-bar-val">${val} pilihan (${pct}%)</div>
                  </div>
                `;
              })
              .join("")}
          </div>
          ${analysisHtml}
        </div>
      `;

      bindCareerModeSelect();
      $("btnToggleAnalysisDetail").addEventListener("click", () => {
        showAnalysisDetail = !showAnalysisDetail;
        renderTripathaSummary();
      });
      return;
    }

    if (activeModuleId === "talentdna") {
      card.classList.remove("hidden");
      const dna = getTalentDnaSummary();
      const statusTagStyle =
        dna.variationStatus === "danger"
          ? "background:var(--danger-bg);color:var(--danger);"
          : dna.variationStatus === "warn"
          ? "background:var(--warning-bg);color:var(--warning);"
          : dna.variationStatus === "good"
          ? "background:var(--success-bg);color:var(--success);"
          : "";

      const dnaAnalysisHtml =
        dna.answered > 0
          ? `
        <div class="analysis-panel">
          <div class="analysis-block" style="margin-bottom:10px;">
            <div class="analysis-kicker">Evaluasi Pembacaan Profil (${escapeHtml(mode.label)})</div>
            <p class="analysis-desc">${escapeHtml(dna.verdict)}</p>
          </div>
          <div class="analysis-grid">
            <div class="analysis-block">
              <div class="analysis-kicker">Kekuatan Teratas Anda (Simulasi 10 Teratas BKN)</div>
              <div class="role-chip-wrap">
                ${dna.topTraits
                  .map(
                    (t) =>
                      `<span class="role-chip role-chip-top">${escapeHtml(t.name)} · <strong>${t.val}%</strong></span>`
                  )
                  .join("")}
              </div>
            </div>
            <div class="analysis-block">
              <div class="analysis-kicker">Area Terbawah (Simulasi 5 Terbawah BKN)</div>
              ${
                dna.bottomTraits.length
                  ? `<div class="role-chip-wrap">
                      ${dna.bottomTraits
                        .map(
                          (t) =>
                            `<span class="role-chip">${escapeHtml(t.name)} · <strong>${t.val}%</strong></span>`
                        )
                        .join("")}
                    </div>`
                  : `<p class="analysis-desc">Simpan minimal 6 pernyataan untuk melihat pemisahan area teratas & terbawah.</p>`
              }
            </div>
          </div>
        </div>
      `
          : "";

      const detailVisibleClass = showAnalysisDetail ? "" : "analysis-collapsed";

      card.innerHTML = `
        <div class="summary-top-row">
          <div class="summary-title-group">
            <strong>Profil Talent DNA</strong>
            <span class="muted small tabular">(${dna.answered}/${dna.total})</span>
            <span class="tag ${dna.variationStatus === "neutral" ? "tag-neutral" : ""}" style="${statusTagStyle}">${escapeHtml(dna.variationText)}</span>
          </div>
          <div class="summary-top-actions">
            ${buildCareerModeSelectHtml()}
            <button type="button" class="btn-rec-toggle ${showAnalysisDetail ? "active" : ""}" id="btnToggleAnalysisDetail">
              ${showAnalysisDetail ? "Tutup" : "Analisis"}
            </button>
          </div>
        </div>
        <div class="summary-detail-body ${detailVisibleClass}">
          <div class="tripatha-bars">
            ${Object.entries(dna.clusters)
              .map(([name, obj]) => {
                const avg = obj.count > 0 ? Math.round(obj.sum / obj.count) : 0;
                return `
                  <div class="tripatha-bar-item">
                    <div class="tripatha-bar-label">${escapeHtml(name)}</div>
                    <div class="progress-track">
                      <div class="progress-fill" style="width:${avg}%"></div>
                    </div>
                    <div class="tripatha-bar-val">${obj.count > 0 ? `Rata-rata: ${avg}%` : "Belum diisi"}</div>
                  </div>
                `;
              })
              .join("")}
          </div>
          ${dnaAnalysisHtml}
        </div>
      `;

      bindCareerModeSelect();
      $("btnToggleAnalysisDetail").addEventListener("click", () => {
        showAnalysisDetail = !showAnalysisDetail;
        renderTripathaSummary();
      });
      return;
    }

    card.classList.add("hidden");
  }

  const MODULE_SEQUENCE = [
    { id: "potensi", shortLabel: "Bagian 01", fullTitle: "01. Tes Potensi" },
    { id: "mansoskul", shortLabel: "Bagian 02", fullTitle: "02. Mansoskul (SJT)" },
    { id: "literasi", shortLabel: "Bagian 03", fullTitle: "03. Literasi Digital" },
    { id: "tripatha", shortLabel: "Bagian 04", fullTitle: "04. Tripatha Karier" },
    { id: "talentdna", shortLabel: "Bagian 05", fullTitle: "05. Talent DNA" }
  ];

  function getNextModuleInfo(modId) {
    const idx = MODULE_SEQUENCE.findIndex((m) => m.id === modId);
    if (idx < 0) return null;
    if (idx < MODULE_SEQUENCE.length - 1) return MODULE_SEQUENCE[idx + 1];
    return { id: "__dashboard__", shortLabel: "Dashboard", fullTitle: "Dashboard" };
  }

  function getNextRecommendedModule() {
    const last = state.lastModule;
    if (last && DATA[last] && DATA[last].some((q) => getQuestionStatus(q) === "unanswered")) {
      return last;
    }
    for (const m of MODULE_SEQUENCE) {
      const qs = DATA[m.id] || [];
      if (qs.some((q) => getQuestionStatus(q) === "unanswered")) {
        return m.id;
      }
    }
    return "mixed";
  }

  function buildModuleCompleteBannerHtml() {
    if (activeDeck.length === 0) return "";
    const isLast = activeIndex === activeDeck.length - 1;
    const allAnswered = activeDeck.every((q) => getQuestionStatus(q) !== "unanswered");
    if (!isLast || !allAnswered) return "";

    let answered = 0;
    let optimal = 0;
    let wrongCount = 0;
    let sjtPoints = 0;
    let sjtMax = 0;
    activeDeck.forEach((q) => {
      const st = getQuestionStatus(q);
      if (st !== "unanswered") {
        answered++;
        if (st === "correct") optimal++;
        if (st === "wrong" || st === "partial") wrongCount++;
        if (Array.isArray(q.scores)) {
          sjtPoints += q.scores[getAnswer(q)] || 0;
          sjtMax += 4;
        }
      }
    });

    let summaryLine = `Semua ${answered} item pada bagian ini sudah selesai dijawab.`;
    if (activeModuleId === "tripatha") {
      const top3 = getTripathaTop3Codes();
      summaryLine = `Profil 3 kode RIASEC Anda saat ini: ${top3 || "-"}. Lanjut ke bagian terakhir (Talent DNA).`;
    } else if (activeModuleId === "talentdna") {
      const dna = getTalentDnaSummary();
      summaryLine = dna.variationText;
    } else if (sjtMax > 0) {
      const pct = Math.round((sjtPoints / sjtMax) * 100);
      const badge = pct >= 90 ? "Target Optimal (≥ 90%) tercapai" : "Lanjutkan review soal belum optimal untuk tembus ≥ 90%";
      summaryLine = `Skor SJT: ${sjtPoints}/${sjtMax} (${pct}%) · Optimal ${optimal}/${answered} soal — ${badge}.`;
    } else {
      const pct = answered ? Math.round((optimal / answered) * 100) : 0;
      summaryLine = `Akurasi: ${optimal}/${answered} tepat (${pct}%).`;
    }

    const nextMod = getNextModuleInfo(activeModuleId);
    let primaryBtnHtml = "";
    let secondaryBtnHtml = "";

    if (activeModuleId === "potensi_gen" || activeModuleId === "mixed") {
      primaryBtnHtml = `<button type="button" class="btn btn-primary btn-sm" id="btnCompletePrimary">Buat Paket Soal Baru ${ICONS.arrowRight}</button>`;
    } else if (nextMod && nextMod.id !== "__dashboard__") {
      primaryBtnHtml = `<button type="button" class="btn btn-primary btn-sm" id="btnCompletePrimary">Lanjut ke ${escapeHtml(nextMod.fullTitle)} ${ICONS.arrowRight}</button>`;
    } else {
      primaryBtnHtml = `<button type="button" class="btn btn-primary btn-sm" id="btnCompletePrimary">Kembali ke Dashboard ${ICONS.arrowRight}</button>`;
    }

    if (activeModuleId === "potensi") {
      secondaryBtnHtml = `<button type="button" class="btn btn-secondary btn-sm" id="btnCompleteSecondary">Latih Variasi Potensi Baru</button>`;
    } else if (wrongCount > 0 && activeModuleId !== "potensi_gen" && activeModuleId !== "mixed") {
      secondaryBtnHtml = `<button type="button" class="btn btn-secondary btn-sm" id="btnCompleteSecondary">Ulangi ${wrongCount} Soal Belum Tepat</button>`;
    }

    return `
      <div class="module-complete-box">
        <div class="module-complete-title">${ICONS.checkCircle}<span>Bagian Ini Selesai</span></div>
        <p class="module-complete-desc">${escapeHtml(summaryLine)}</p>
        <div class="module-complete-actions">
          ${primaryBtnHtml}
          ${secondaryBtnHtml}
        </div>
      </div>
    `;
  }

  function renderQuestionCard() {
    const card = $("questionCard");
    if (activeDeck.length === 0) {
      card.innerHTML = `
        <div class="empty-state">
          <h3>Belum ada soal di daftar ini</h3>
          <p class="muted" style="margin-bottom:16px;">
            Pilih salah satu modul di atas untuk mulai mengerjakan latihan.
          </p>
          <button class="btn btn-primary btn-sm" id="btnShowAllFilter">Buka Modul Latihan</button>
        </div>
      `;
      $("btnShowAllFilter").addEventListener("click", () => {
        openModule(state.lastModule || "mansoskul", "all");
      });
      $("btnPrev").disabled = true;
      $("btnNext").disabled = true;
      $("btnRetryQuestion").disabled = true;
      return;
    }

    const q = activeDeck[activeIndex];
    const userAns = getAnswer(q);
    const answered = userAns !== undefined && userAns !== null;
    const isBookmarked = !q.isGenerated && !!state.bookmarks[q.id];

    const figuralHtml = q.svg ? `<div class="figural-wrap">${q.svg}</div>` : "";

    let interactionHtml = "";
    let feedbackHtml = "";

    if (q.type === "slider") {
      const currentVal = answered ? userAns : 50;
      const mode = getActiveCareerMode();
      const dnaRec = getDnaRecForMode(q);
      const hasRec = !!dnaRec;
      const recMid = hasRec ? Math.round((dnaRec.min + dnaRec.max) / 10) * 5 : 75;
      const recZoneHtml = hasRec
        ? `
        <div class="slider-rec-banner">
          <div>
            <span class="rec-pill-label">Rekomendasi (${escapeHtml(mode.shortCode)}): <strong>${dnaRec.min}%–${dnaRec.max}%</strong></span>
            <span class="muted small"> · ${escapeHtml(dnaRec.tier || "")}</span>
          </div>
          <button type="button" class="btn-apply-rec" id="btnApplyDnaRec">Pasang ${recMid}%</button>
        </div>
      `
        : "";

      const recTrackBarHtml = hasRec
        ? `<div class="slider-rec-zone-wrap" title="Zona rekomendasi ${dnaRec.min}%–${dnaRec.max}%">
             <div class="slider-rec-zone" style="left:${dnaRec.min}%; width:${dnaRec.max - dnaRec.min}%;"></div>
           </div>`
        : "";

      interactionHtml = `
        <div class="slider-panel">
          ${recZoneHtml}
          <div class="slider-value-row">
            <span class="slider-value-pill" id="dnaSliderBadge">${currentVal}%</span>
          </div>
          <div class="slider-track-shell">
            ${recTrackBarHtml}
            <input type="range" id="dnaSliderInput" class="dna-range" min="0" max="100" step="5" value="${currentVal}" />
          </div>
          <div class="slider-labels">
            <span>0% · Sangat Tidak Setuju</span>
            <span>50% · Netral</span>
            <span>100% · Sangat Setuju</span>
          </div>
          <div class="slider-actions">
            <span class="muted small">${answered ? `Tersimpan di ${userAns}% (Anda tetap bisa mengubah & Simpan lagi)` : "Geser slider sesuai kondisi nyata Anda, lalu klik Simpan"}</span>
            <button class="btn btn-dna-save btn-sm" id="btnDnaSave">${ICONS.check}<span>Simpan</span></button>
          </div>
        </div>
      `;
      if (answered) {
        const inRec = hasRec && userAns >= dnaRec.min && userAns <= dnaRec.max;
        const boxCls = hasRec ? (inRec ? "correct" : "info") : "info";
        const boxIcon = hasRec && inRec ? ICONS.checkCircle : ICONS.infoCircle;
        const statusHeading = hasRec
          ? inRec
            ? `Tersimpan (${userAns}%) — Sesuai Rentang ${mode.shortCode} (${dnaRec.min}%–${dnaRec.max}%)`
            : `Tersimpan (${userAns}%) — Rentang Rekomendasi ${mode.shortCode}: ${dnaRec.min}%–${dnaRec.max}%`
          : `Tersimpan (${userAns}%) · Mode Eksplorasi Jujur (${q.talentName || q.subtopic})`;

        feedbackHtml = `
          <div class="feedback-box ${boxCls}">
            <div class="feedback-title">${boxIcon}<span>${escapeHtml(statusHeading)}</span></div>
            <div class="feedback-section-label">${hasRec ? `Kenapa Rentang Ini Dibaca Bagus (${escapeHtml(q.talentName || q.subtopic)})` : `Arti Talenta (${escapeHtml(q.talentName || q.subtopic)})`}</div>
            ${hasRec && dnaRec.reason ? `<p class="feedback-lead">${escapeHtml(dnaRec.reason)}</p>` : ""}
            ${formatReadableText(q.explanation)}
            <div class="tip-box">${ICONS.spark}<div><strong>Cara Cepat di Ujian:</strong> ${escapeHtml(q.tip)}</div></div>
          </div>
        `;
      }
    } else {
      const mode = getActiveCareerMode();
      const triRec = q.type === "preference" ? getTripathaRecForMode(q) : null;
      const optionOrder = getOptionOrder(q);
      const isVisualOptions = Array.isArray(q.optionSvgs) && q.optionSvgs.length === q.options.length;

      const optionsHtml = optionOrder
        .map((origIdx, displayIdx) => {
          const optText = q.options[origIdx];
          let cls = isVisualOptions ? "option-visual" : "";
          let scoreBadge = "";
          const isTriRec = !!triRec && origIdx === triRec.index;

          if (answered) {
            if (q.type === "preference") {
              if (origIdx === userAns && isTriRec) cls += " is-correct";
              else if (origIdx === userAns) cls += " is-selected-pref";
              else if (isTriRec) cls += " is-rec-hint";

              if (q.profiles && q.profiles[origIdx]) {
                const recSuffix = isTriRec ? " · Rekomendasi" : "";
                scoreBadge = `<span class="option-score-pill ${isTriRec ? "pill-rec" : ""}">${escapeHtml(q.profiles[origIdx] + recSuffix)}</span>`;
              }
            } else {
              if (origIdx === q.answer) {
                cls += " is-correct";
              } else if (origIdx === userAns) {
                cls += Array.isArray(q.scores) && q.scores[origIdx] === 3 ? " is-partial" : " is-wrong";
              }
              if (Array.isArray(q.scores)) {
                scoreBadge = `<span class="option-score-pill">Skor ${q.scores[origIdx]}/4</span>`;
              } else if (origIdx === q.answer) {
                scoreBadge = `<span class="option-score-pill">Kunci</span>`;
              }
            }
          } else if (isTriRec) {
            cls += " is-rec-hint";
            scoreBadge = `<span class="option-score-pill pill-rec">Rekomendasi ${escapeHtml(triRec.profile.charAt(0))}</span>`;
          }

          if (isVisualOptions) {
            return `
              <button class="option-btn ${cls.trim()}" data-opt-index="${origIdx}" aria-label="Opsi ${LETTERS[displayIdx]}: ${escapeHtml(optText)}" ${answered ? "disabled" : ""}>
                <span class="option-letter">${LETTERS[displayIdx]}</span>
                ${scoreBadge}
                <div class="option-visual-frame">${q.optionSvgs[origIdx]}</div>
              </button>
            `;
          }

          return `
            <button class="option-btn ${cls.trim()}" data-opt-index="${origIdx}" ${answered ? "disabled" : ""}>
              <span class="option-letter">${LETTERS[displayIdx]}</span>
              <span class="option-body">
                <span class="option-text">${escapeHtml(optText)}</span>
                ${scoreBadge}
              </span>
            </button>
          `;
        })
        .join("");

      interactionHtml = `<div class="options-list ${isVisualOptions ? "options-list-visual" : ""}">${optionsHtml}</div>`;

      if (answered) {
        if (q.type === "preference") {
          const prof = q.profiles ? q.profiles[userAns] : "";
          const meaning = RIASEC_MEANING[prof] || "";
          const matchedRec = !!triRec && userAns === triRec.index;
          const triDisplayIdx = triRec ? optionOrder.indexOf(triRec.index) : -1;
          const triDisplayLetter = triDisplayIdx >= 0 ? LETTERS[triDisplayIdx] : "";
          const fbCls = triRec ? (matchedRec ? "correct" : "info") : "info";
          const fbIcon = triRec && matchedRec ? ICONS.checkCircle : ICONS.infoCircle;
          const fbTitle = !triRec
            ? `Tercatat (Eksplorasi Jujur) · Tipe Anda: ${prof}`
            : matchedRec
            ? `Sesuai Target ${mode.shortCode} · ${prof}`
            : `Tercatat · Tipe Anda: ${prof} (Rekomendasi ${mode.shortCode}: ${triDisplayLetter} · ${triRec.profile})`;

          feedbackHtml = `
            <div class="feedback-box ${fbCls}">
              <div class="feedback-title">${fbIcon}<span>${escapeHtml(fbTitle)}</span></div>
              ${meaning ? `<p class="feedback-lead"><strong>Arti pilihan Anda (${escapeHtml(prof)}):</strong> ${escapeHtml(meaning)}</p>` : ""}
              ${triRec ? `<div class="feedback-section-label">Analisis & Rekomendasi (${escapeHtml(mode.shortCode)})</div>${formatReadableText(triRec.reason)}` : formatReadableText(q.explanation)}
              <div class="tip-box">${ICONS.spark}<div><strong>Tips Konsistensi Tripatha:</strong> ${escapeHtml(q.tip)}</div></div>
            </div>
          `;
        } else {
          const isCorrect = userAns === q.answer;
          const userScore = Array.isArray(q.scores) ? q.scores[userAns] : null;
          const answerDisplayIdx = optionOrder.indexOf(q.answer);
          const answerLetter = LETTERS[answerDisplayIdx >= 0 ? answerDisplayIdx : q.answer];
          let boxClass = isCorrect ? "correct" : userScore === 3 ? "partial" : "wrong";
          let titleIcon = isCorrect ? ICONS.checkCircle : userScore === 3 ? ICONS.alertTriangle : ICONS.xCircle;
          let titleText = "";

          if (isCorrect) {
            titleText = userScore ? "Jawaban Paling Optimal (Skor SJT 4/4)" : "Jawaban Tepat";
          } else if (userScore === 3) {
            titleText = `Nyaris Tepat (Skor SJT 3/4) — Opsi Terbaik: ${answerLetter} (Skor 4/4)`;
          } else {
            titleText = userScore
              ? `Belum Optimal (Skor SJT ${userScore}/4) — Opsi Terbaik: ${answerLetter} (Skor 4/4)`
              : `Kurang Tepat — Jawaban Benar: ${answerLetter}`;
          }

          feedbackHtml = `
            <div class="feedback-box ${boxClass}">
              <div class="feedback-title">${titleIcon}<span>${titleText}</span></div>
              <div class="feedback-section-label">Pembahasan Mudah</div>
              ${formatReadableText(q.explanation)}
              <div class="tip-box">${ICONS.spark}<div><strong>Trik Cepat Ingat:</strong> ${escapeHtml(q.tip)}</div></div>
            </div>
          `;
        }
      }
    }

    const bookmarkBtnHtml = q.isGenerated
      ? ""
      : `<button class="bookmark-btn ${isBookmarked ? "active" : ""}" id="btnBookmark">
          ${isBookmarked ? ICONS.bookmarkFilled : ICONS.bookmark}
          <span>${isBookmarked ? "Ditandai" : "Tandai"}</span>
        </button>`;

    const completeBannerHtml = buildModuleCompleteBannerHtml();

    card.innerHTML = `
      <div class="question-meta">
        <div class="meta-badges">
          <span class="question-index-label tabular">Soal ${activeIndex + 1} dari ${activeDeck.length}</span>
        </div>
        ${bookmarkBtnHtml}
      </div>
      <div class="question-text">${escapeHtml(q.question)}</div>
      ${figuralHtml}
      ${interactionHtml}
      ${feedbackHtml}
      ${completeBannerHtml}
    `;

    if (pendingSwipeAnim) {
      card.classList.remove("swipe-enter-left", "swipe-enter-right");
      void card.offsetWidth;
      card.classList.add(pendingSwipeAnim === "left" ? "swipe-enter-left" : "swipe-enter-right");
      pendingSwipeAnim = null;
    }

    if (q.type === "slider") {
      const sliderEl = $("dnaSliderInput");
      const badgeEl = $("dnaSliderBadge");
      sliderEl.addEventListener("input", () => {
        badgeEl.textContent = `${sliderEl.value}%`;
      });
      const applyBtn = $("btnApplyDnaRec");
      const dnaRec = getDnaRecForMode(q);
      if (applyBtn && dnaRec) {
        applyBtn.addEventListener("click", () => {
          const mid = Math.round((dnaRec.min + dnaRec.max) / 10) * 5;
          sliderEl.value = mid;
          badgeEl.textContent = `${mid}%`;
        });
      }
      $("btnDnaSave").addEventListener("click", () => {
        setAnswer(q, Number(sliderEl.value));
        renderPractice();
      });
    } else {
      card.querySelectorAll("[data-opt-index]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectAnswer(Number(btn.dataset.optIndex));
        });
      });
    }

    const bmBtn = $("btnBookmark");
    if (bmBtn) bmBtn.addEventListener("click", toggleBookmark);

    const completePrimaryBtn = $("btnCompletePrimary");
    if (completePrimaryBtn) {
      completePrimaryBtn.addEventListener("click", advancePastLastQuestion);
    }
    const completeSecondaryBtn = $("btnCompleteSecondary");
    if (completeSecondaryBtn) {
      completeSecondaryBtn.addEventListener("click", () => {
        if (activeModuleId === "potensi") {
          openModule("potensi_gen", "all");
        } else {
          openModule("all_review", "wrong");
        }
      });
    }

    const isDynamicMode = activeModuleId === "mixed" || activeModuleId === "potensi_gen";
    const nextMod = getNextModuleInfo(activeModuleId);
    const isLast = activeIndex >= activeDeck.length - 1;
    $("btnPrev").disabled = activeIndex <= 0;
    const nextBtn = $("btnNext");
    if (isDynamicMode && isLast) {
      nextBtn.disabled = false;
      nextBtn.innerHTML = `<span>Soal Baru</span>${ICONS.arrowRight}`;
    } else if (isLast && nextMod) {
      nextBtn.disabled = false;
      const lbl = nextMod.id === "__dashboard__" ? "Selesai" : `Ke ${nextMod.shortLabel}`;
      nextBtn.innerHTML = `<span>${escapeHtml(lbl)}</span>${ICONS.arrowRight}`;
    } else {
      nextBtn.disabled = isLast;
      nextBtn.innerHTML = `<span>Selanjutnya</span>${ICONS.arrowRight}`;
    }
    $("btnRetryQuestion").disabled = !answered;
  }

  function advancePastLastQuestion() {
    if (activeModuleId === "potensi_gen") {
      buildGeneratedPotensiDeck(30);
      applyDeckFilter(false);
      activeIndex = 0;
      renderPractice();
      scrollQuestionToTop();
      return;
    }
    if (activeModuleId === "mixed") {
      buildMixedDeck();
      applyDeckFilter(false);
      activeIndex = 0;
      renderPractice();
      scrollQuestionToTop();
      return;
    }
    const nextMod = getNextModuleInfo(activeModuleId);
    if (!nextMod) return;
    if (nextMod.id === "__dashboard__") {
      switchView("dashboard");
    } else {
      openModule(nextMod.id, "all");
    }
  }

  function renderSidebar() {
    const grid = $("numberGrid");
    const counterText = activeDeck.length ? `${activeIndex + 1}/${activeDeck.length}` : "0/0";
    $("sidebarCounter").textContent = activeDeck.length ? `Soal ${activeIndex + 1} dari ${activeDeck.length}` : "0 soal";
    const floatLbl = $("floatNavLabel");
    if (floatLbl) floatLbl.textContent = counterText;

    grid.innerHTML = activeDeck
      .map((q, idx) => {
        const st = getQuestionStatus(q);
        const cls = [
          "num-btn",
          st !== "unanswered" ? st : "",
          idx === activeIndex ? "current" : "",
          !q.isGenerated && state.bookmarks[q.id] ? "bookmarked" : ""
        ]
          .filter(Boolean)
          .join(" ");
        return `<button class="${cls}" data-q-idx="${idx}" title="Soal ${idx + 1}">${idx + 1}</button>`;
      })
      .join("");

    grid.querySelectorAll("[data-q-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeIndex = Number(btn.dataset.qIdx);
        closeFloatNav();
        renderPractice();
        scrollQuestionToTop();
      });
    });

    // Stats for current deck
    let answered = 0;
    let correct = 0;
    let sjtPoints = 0;
    let sjtMax = 0;
    activeDeck.forEach((q) => {
      const st = getQuestionStatus(q);
      if (st !== "unanswered") {
        answered++;
        if (st === "correct") correct++;
        if (Array.isArray(q.scores)) {
          sjtPoints += q.scores[getAnswer(q)] || 0;
          sjtMax += 4;
        }
      }
    });

    let statsHtml = `<div>Terjawab: <strong>${answered} / ${activeDeck.length}</strong></div>`;
    if (activeModuleId !== "tripatha" && activeModuleId !== "talentdna") {
      const acc = answered > 0 ? Math.round((correct / answered) * 100) : 0;
      statsHtml += `<div>Jawaban Optimal: <strong>${correct} (${acc}%)</strong></div>`;
      if (sjtMax > 0) {
        statsHtml += `<div>Total Poin SJT: <strong>${sjtPoints} / ${sjtMax}</strong></div>`;
      }
    }
    $("sidebarStats").innerHTML = statsHtml;
  }

  function selectAnswer(optIdx) {
    const q = activeDeck[activeIndex];
    if (!q || getAnswer(q) !== undefined) return;
    setAnswer(q, optIdx);
    renderPractice();
  }

  function toggleBookmark() {
    const q = activeDeck[activeIndex];
    if (!q || q.isGenerated) return;
    if (state.bookmarks[q.id]) {
      delete state.bookmarks[q.id];
    } else {
      state.bookmarks[q.id] = true;
    }
    saveState();
    renderPractice();
  }

  function retryCurrentQuestion() {
    const q = activeDeck[activeIndex];
    if (!q) return;
    deleteAnswer(q);
    renderPractice();
  }

  // Stopwatch
  function updateStopwatchDisplay() {
    const mins = String(Math.floor(stopwatchSeconds / 60)).padStart(2, "0");
    const secs = String(stopwatchSeconds % 60).padStart(2, "0");
    $("stopwatchDisplay").textContent = `${mins}:${secs}`;
  }

  function toggleStopwatch() {
    if (stopwatchTimer) {
      clearInterval(stopwatchTimer);
      stopwatchTimer = null;
      $("btnStopwatchToggle").textContent = "Lanjut";
      $("stopwatchBox").classList.remove("running");
    } else {
      stopwatchTimer = setInterval(() => {
        stopwatchSeconds++;
        updateStopwatchDisplay();
      }, 1000);
      $("btnStopwatchToggle").textContent = "Jeda";
      $("stopwatchBox").classList.add("running");
    }
    renderOptionsDot();
  }

  function resetStopwatch() {
    if (stopwatchTimer) {
      clearInterval(stopwatchTimer);
      stopwatchTimer = null;
    }
    stopwatchSeconds = 0;
    updateStopwatchDisplay();
    $("btnStopwatchToggle").textContent = "Mulai";
    $("stopwatchBox").classList.remove("running");
    renderOptionsDot();
  }

  // Cheat Sheet & Panduan Rendering
  function renderCheatSheet() {
    const cs = DATA.cheatsheet;
    if (!cs) return;
    const container = $("cheatsheetContent");

    container.innerHTML = `
      <div class="sheet-card" id="sec-pacing">
        <h3>${escapeHtml(cs.overview.title)}</h3>
        <p class="muted">${escapeHtml(cs.overview.summary)}</p>
        <div class="table-wrap">
          <table class="sheet-table">
            <thead>
              <tr>
                <th>Komponen Tes</th>
                <th>Rincian Subtes & Soal</th>
                <th>Durasi & Jatah</th>
                <th>Target Aman per Soal</th>
                <th>Target Kategori</th>
                <th>Strategi Kunci</th>
              </tr>
            </thead>
            <tbody>
              ${(cs.pacingTable || [])
                .map(
                  (r) => `
                <tr>
                  <td data-label="Komponen"><strong>${escapeHtml(r.tes)}</strong></td>
                  <td data-label="Subtes & Soal">${escapeHtml(r.subtes)}</td>
                  <td data-label="Durasi & Jatah" class="tabular"><strong>${escapeHtml(r.durasi)}</strong><br><span class="muted small">${escapeHtml(r.jatah)}</span></td>
                  <td data-label="Target Kecepatan" class="pill-good">${escapeHtml(r.targetPace)}</td>
                  <td data-label="Target Kategori"><strong>${escapeHtml(r.targetSkor)}</strong></td>
                  <td data-label="Strategi">${escapeHtml(r.strategi)}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="sheet-card" id="sec-catflow">
        <h3>Panduan Mekanisme CAT BKN & Checklist Hari H (Kanreg X Denpasar)</h3>
        <p class="muted">Ikuti urutan resmi dari registrasi di Jl. By Pass Ngurah Rai No. 646 hingga cek hasil di MyASN:</p>
        <div class="steps-grid">
          ${(cs.catFlowSteps || [])
            .map(
              (s) => `
            <div class="step-card">
              <span class="step-pill">${escapeHtml(s.step)}</span>
              <h4>${escapeHtml(s.title)}</h4>
              <p>${escapeHtml(s.desc)}</p>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="sheet-card" id="sec-weights">
        <h3>${escapeHtml(cs.talentWeights.title)}</h3>
        <p class="muted">${escapeHtml(cs.talentWeights.formula)}</p>
        <div class="weight-grid">
          ${(cs.talentWeights.sumbuX || [])
            .map(
              (w) => `
            <div class="weight-box">
              <div class="weight-pct">${escapeHtml(w.bobot)}</div>
              <div class="weight-name">${escapeHtml(w.name)}</div>
              <p class="muted small">${escapeHtml(w.note)}</p>
            </div>
          `
            )
            .join("")}
        </div>
        <div class="table-wrap" style="margin-top:16px;">
          <table class="sheet-table">
            <thead>
              <tr>
                <th>Standar Level</th>
                <th>Jenjang Jabatan (PermenPANRB 38/2017)</th>
                <th>Kategori Job Person Match (JPM)</th>
              </tr>
            </thead>
            <tbody>
              ${(cs.talentWeights.levels || [])
                .map(
                  (lv) => `
                <tr class="${lv.level.includes("Level 2") ? "row-highlight" : ""}">
                  <td data-label="Level"><strong>${escapeHtml(lv.level)}</strong></td>
                  <td data-label="Jenjang Jabatan">${escapeHtml(lv.jabatan)}</td>
                  <td data-label="Kategori JPM" class="tabular">${escapeHtml(lv.target)}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="sheet-card" id="sec-potensi">
        <h3>8 Aspek Potensi ProASN 2026 (PermenPAN No. 3/2020)</h3>
        <p class="muted">Tes Potensi (5 subtes · 270 soal · 56 menit) mengukur 8 aspek berikut dengan skala 1–5:</p>
        <div class="segment-grid">
          ${(cs.potensi8Aspek || [])
            .map(
              (item) => `
            <div class="segment-box">
              <h4>${escapeHtml(item.aspek)}</h4>
              <p>${escapeHtml(item.kunci)}</p>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="sheet-card" id="sec-sjt">
        <h3>Matriks Cepat SJT Level 2 (JF Ahli Pertama) — Target JPM Optimal ≥ 90%</h3>
        <p class="muted">Gunakan kata kunci ini untuk membedakan jawaban <strong>Skor 4</strong> dan jebakan <strong>Skor 2–3</strong> pada 45 soal Mansoskul (39 menit):</p>
        <div class="table-wrap">
          <table class="sheet-table">
            <thead>
              <tr>
                <th>Kompetensi</th>
                <th>Kata Kunci Level 2</th>
                <th>Pola Jawaban Skor 4 (Pilih)</th>
                <th>Jebakan Umum (Hindari)</th>
              </tr>
            </thead>
            <tbody>
              ${cs.mansoskulLevel2
                .map(
                  (row) => `
                <tr>
                  <td data-label="Kompetensi"><strong>${escapeHtml(row.comp)}</strong></td>
                  <td data-label="Kata Kunci Level 2">${escapeHtml(row.keyword)}</td>
                  <td data-label="Pola Skor 4 (Pilih)" class="pill-good">${escapeHtml(row.pick)}</td>
                  <td data-label="Jebakan (Hindari)" class="pill-bad">${escapeHtml(row.avoid)}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="sheet-card" id="sec-digital">
        <h3>4 Pilar Literasi Digital Basic (4×12 = 48 Soal) & Regulasi SPBE</h3>
        <div class="segment-grid">
          ${cs.digitalReminders
            .map(
              (block) => `
            <div class="segment-box">
              <h4>${escapeHtml(block.title)}</h4>
              <ul class="sheet-list">
                ${block.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
              </ul>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="sheet-card" id="sec-riasec">
        <h3>6 Tipe Holland RIASEC (Tripatha Karier — 168 Soal · 18 Menit)</h3>
        <p class="muted">Tidak ada benar/salah. Hasil akhir berupa kombinasi 3 huruf terkuat Anda (contoh: I-R-C atau S-E-C):</p>
        <div class="riasec-guide-grid">
          ${(cs.riasecGuide || [])
            .map(
              (r) => `
            <div class="riasec-guide-card">
              <div class="riasec-guide-head">
                <span class="riasec-letter-chip">${escapeHtml(r.code)}</span>
                <strong>${escapeHtml(r.name)}</strong>
              </div>
              <p>${escapeHtml(r.desc)}</p>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="sheet-card" id="sec-plan">
        <h3>Rencana Belajar Kilat H-6 Menuju Hari Selasa (352 Item + Variasi Otomatis)</h3>
        <p class="muted">Santai tapi terarah — fokus membiasakan ritme waktu tiap subtes dan menjaga stamina 3 jam.</p>
        <div class="plan-grid">
          ${cs.studyPlan
            .map(
              (p) => `
            <div class="plan-box">
              <div class="plan-day">${escapeHtml(p.day)}</div>
              <p>${escapeHtml(p.task)}</p>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;

    syncActiveGuideSection();
  }

  function syncActiveGuideSection() {
    document.querySelectorAll("#guideNav [data-guide-sec]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.guideSec === activeGuideSection);
    });
    document.querySelectorAll("#cheatsheetContent > .sheet-card").forEach((card) => {
      card.classList.toggle("is-active-guide", card.id === activeGuideSection);
    });
    const stack = $("cheatsheetContent");
    if (stack) stack.scrollTop = 0;
  }

  // Event Bindings
  document.querySelectorAll(".nav-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      if (tab.dataset.view === "practice" && activeDeck.length === 0) {
        openModule(activeModuleId || "mansoskul", "all");
      } else {
        switchView(tab.dataset.view);
      }
    });
  });

  $("brandHome").addEventListener("click", () => switchView("dashboard"));

  $("themeToggle").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
  });

  $("examDateInput").addEventListener("change", (e) => {
    state.examDate = e.target.value;
    saveState();
    renderCountdown();
  });

  $("btnContinue").addEventListener("click", () => openModule(getNextRecommendedModule(), "all"));
  $("btnQuickMix").addEventListener("click", () => openModule("mixed", "all"));
  $("btnReviewWrong").addEventListener("click", () => openModule("all_review", "wrong"));
  $("btnReviewBookmarks").addEventListener("click", () => openModule("all_review", "bookmarked"));
  $("btnStartFromSheet").addEventListener("click", () => openModule(getNextRecommendedModule(), "all"));

  $("btnResetAll").addEventListener("click", () => {
    if (confirm("Reset semua progres jawaban dan tanda soal di seluruh modul?")) {
      state.answers = {};
      state.bookmarks = {};
      saveState();
      renderDashboard();
    }
  });

  $("moduleSelect").addEventListener("change", (e) => {
    openModule(e.target.value, "all");
  });

  $("btnShuffle").addEventListener("click", () => {
    if (activeModuleId === "potensi_gen") {
      buildGeneratedPotensiDeck(30);
      applyDeckFilter(false);
      activeIndex = 0;
      closeOptionsPanel();
      renderPractice();
      scrollQuestionToTop();
      return;
    }
    if (activeModuleId === "mixed") {
      buildMixedDeck();
      applyDeckFilter(false);
      activeIndex = 0;
      closeOptionsPanel();
      renderPractice();
      scrollQuestionToTop();
      return;
    }
    if (activeDeck.length > 1) {
      if (["potensi", "mansoskul", "literasi"].includes(activeModuleId)) {
        buildRandomizedStaticDeck(activeModuleId);
        applyDeckFilter(false);
      } else {
        const unseen = shuffleArray(activeDeck.filter((q) => getQuestionStatus(q) === "unanswered"));
        const seen = shuffleArray(activeDeck.filter((q) => getQuestionStatus(q) !== "unanswered"));
        activeDeck = [...unseen, ...seen];
        reshuffleOptionOrders(activeDeck);
      }
      activeIndex = 0;
      closeOptionsPanel();
      renderPractice();
      scrollQuestionToTop();
    }
  });

  $("btnResetModule").addEventListener("click", () => {
    if (activeModuleId === "potensi_gen") {
      sessionAnswers = {};
      activeIndex = 0;
      closeOptionsPanel();
      renderPractice();
      scrollQuestionToTop();
      return;
    }
    const base = getBaseQuestionsForModule(activeModuleId);
    if (confirm("Hapus semua jawaban pada modul yang sedang dibuka?")) {
      base.forEach((q) => deleteAnswer(q));
      if (["potensi", "mansoskul", "literasi"].includes(activeModuleId)) {
        buildRandomizedStaticDeck(activeModuleId);
      } else {
        reshuffleOptionOrders(base);
      }
      applyDeckFilter(false);
      closeOptionsPanel();
      renderPractice();
      scrollQuestionToTop();
    }
  });

  $("btnPrev").addEventListener("click", () => {
    if (activeIndex > 0) {
      activeIndex--;
      renderPractice();
      scrollQuestionToTop();
    }
  });

  $("btnNext").addEventListener("click", () => {
    if (activeIndex < activeDeck.length - 1) {
      activeIndex++;
      renderPractice();
      scrollQuestionToTop();
    } else {
      advancePastLastQuestion();
    }
  });

  $("btnRetryQuestion").addEventListener("click", retryCurrentQuestion);
  $("btnStopwatchToggle").addEventListener("click", toggleStopwatch);
  $("btnStopwatchReset").addEventListener("click", resetStopwatch);

  function openFloatNav() {
    const nav = $("navSidebar");
    const bd = $("floatNavBackdrop");
    const btn = $("btnFloatNavToggle");
    if (nav) nav.classList.add("is-open");
    if (bd) bd.classList.add("is-open");
    if (btn) {
      btn.classList.add("active");
      btn.setAttribute("aria-expanded", "true");
    }
    closeOptionsPanel();
  }

  function closeFloatNav() {
    const nav = $("navSidebar");
    const bd = $("floatNavBackdrop");
    const btn = $("btnFloatNavToggle");
    if (nav) nav.classList.remove("is-open");
    if (bd) bd.classList.remove("is-open");
    if (btn) {
      btn.classList.remove("active");
      btn.setAttribute("aria-expanded", "false");
    }
  }

  function toggleOptionsPanel() {
    const panel = $("optionsPanel");
    const btn = $("btnOptionsToggle");
    if (!panel || !btn) return;
    const willOpen = !panel.classList.contains("is-open");
    if (willOpen) closeFloatNav();
    panel.classList.toggle("is-open", willOpen);
    btn.classList.toggle("active", willOpen);
    btn.setAttribute("aria-expanded", String(willOpen));
  }

  function closeOptionsPanel() {
    const panel = $("optionsPanel");
    const btn = $("btnOptionsToggle");
    if (panel) panel.classList.remove("is-open");
    if (btn) {
      btn.classList.remove("active");
      btn.setAttribute("aria-expanded", "false");
    }
  }

  const floatNavBtn = $("btnFloatNavToggle");
  if (floatNavBtn) {
    floatNavBtn.addEventListener("click", () => {
      const nav = $("navSidebar");
      if (nav && nav.classList.contains("is-open")) closeFloatNav();
      else openFloatNav();
    });
  }
  const closeNavBtn = $("btnCloseNav");
  if (closeNavBtn) closeNavBtn.addEventListener("click", closeFloatNav);
  const floatBackdrop = $("floatNavBackdrop");
  if (floatBackdrop) floatBackdrop.addEventListener("click", closeFloatNav);

  const optionsToggleBtn = $("btnOptionsToggle");
  if (optionsToggleBtn) optionsToggleBtn.addEventListener("click", toggleOptionsPanel);
  const closeOptionsBtn = $("btnCloseOptions");
  if (closeOptionsBtn) closeOptionsBtn.addEventListener("click", closeOptionsPanel);

  // Close popovers on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeFloatNav();
      closeOptionsPanel();
    }
  });

  document.querySelectorAll("#guideNav [data-guide-sec]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeGuideSection = btn.dataset.guideSec;
      syncActiveGuideSection();
      if (window.innerWidth < 1180) {
        const el = $(activeGuideSection);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // Keyboard shortcuts in Practice view
  document.addEventListener("keydown", (e) => {
    if (currentView !== "practice") return;
    if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT" || e.target.tagName === "TEXTAREA") return;

    const key = e.key.toLowerCase();
    if (key === "arrowleft" && activeIndex > 0) {
      activeIndex--;
      renderPractice();
      scrollQuestionToTop();
    } else if (key === "arrowright" && activeIndex < activeDeck.length - 1) {
      activeIndex++;
      renderPractice();
      scrollQuestionToTop();
    } else if (key === "t") {
      toggleBookmark();
    } else if (["a", "b", "c", "d", "1", "2", "3", "4"].includes(key)) {
      const idxMap = { a: 0, b: 1, c: 2, d: 3, "1": 0, "2": 1, "3": 2, "4": 3 };
      const displayIdx = idxMap[key];
      const q = activeDeck[activeIndex];
      if (q && q.type !== "slider" && q.options && displayIdx < q.options.length && getAnswer(q) === undefined) {
        const order = getOptionOrder(q);
        selectAnswer(order[displayIdx]);
      }
    }
  });

  // Mobile Touch Swipe Navigation (Swipe Left = Next / Next Section, Swipe Right = Previous)
  (function initPracticeTouchSwipe() {
    const practiceEl = $("view-practice");
    if (!practiceEl) return;
    let startX = 0;
    let startY = 0;
    let startTime = 0;
    let tracking = false;

    practiceEl.addEventListener(
      "touchstart",
      (e) => {
        if (currentView !== "practice" || e.touches.length !== 1) return;
        const navOpen = $("navSidebar") && $("navSidebar").classList.contains("is-open");
        const optsOpen = $("optionsPanel") && $("optionsPanel").classList.contains("is-open");
        if (navOpen || optsOpen) return;
        // Never hijack range slider drags (Talent DNA) or interactive form controls
        if (e.target.closest("input, select, textarea, .slider-panel, .nav-sidebar, .options-panel")) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        startTime = Date.now();
        tracking = true;
      },
      { passive: true }
    );

    practiceEl.addEventListener(
      "touchcancel",
      () => {
        tracking = false;
      },
      { passive: true }
    );

    practiceEl.addEventListener(
      "touchend",
      (e) => {
        if (!tracking || !e.changedTouches || e.changedTouches.length !== 1) return;
        tracking = false;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        const dt = Date.now() - startTime;
        const absX = Math.abs(dx);
        const absY = Math.abs(dy);

        // Require clear horizontal intent so normal vertical scrolling never misfires
        if (absX < 55 || absX < absY * 1.45) return;
        if (dt > 700 && absX < 90) return;

        if (dx < 0) {
          // Swipe Left -> Next question (or next module / new batch on last item)
          if (activeIndex < activeDeck.length - 1) {
            pendingSwipeAnim = "left";
            activeIndex++;
            renderPractice();
            scrollQuestionToTop();
          } else {
            pendingSwipeAnim = "left";
            advancePastLastQuestion();
          }
        } else {
          // Swipe Right -> Previous question
          if (activeIndex > 0) {
            pendingSwipeAnim = "right";
            activeIndex--;
            renderPractice();
            scrollQuestionToTop();
          }
        }
      },
      { passive: true }
    );
  })();

  // Initial boot
  applyTheme();
  renderDashboard();
})();
