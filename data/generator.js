window.PROASN_GENERATOR = (function () {
  "use strict";

  let seqCounter = 0;

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function nextId(prefix) {
    seqCounter += 1;
    return `${prefix}-${Date.now().toString(36).slice(-3).toUpperCase()}${seqCounter}`;
  }

  function buildNumericOptions(correct, candidates) {
    const set = new Set([correct]);
    const pool = shuffle(candidates.filter((v) => Number.isFinite(v) && v > 0 && v !== correct));
    for (const v of pool) {
      if (set.size >= 4) break;
      set.add(v);
    }
    let offset = 1;
    while (set.size < 4) {
      const cand = correct + (offset % 2 === 0 ? offset : -offset);
      if (cand > 0) set.add(cand);
      offset++;
    }
    const vals = shuffle(Array.from(set));
    return {
      options: vals.map((v) => String(v)),
      answer: vals.indexOf(correct)
    };
  }

  function buildTextOptions(correct, distractors) {
    const unique = [correct];
    for (const d of shuffle(distractors)) {
      if (unique.length >= 4) break;
      if (d && !unique.includes(d)) unique.push(d);
    }
    const opts = shuffle(unique);
    return {
      options: opts,
      answer: opts.indexOf(correct)
    };
  }

  // 1. DERET ANGKA (4 pola acak: bertingkat, selang-seling, kali-tambah, kuadrat geser)
  function genDeretAngka() {
    const variant = randInt(0, 3);
    let seq = [];
    let ans = 0;
    let explanation = "";
    let tip = "";

    if (variant === 0) {
      // Deret bertingkat: selisih bertambah konstan
      const a0 = randInt(2, 18);
      const d0 = randInt(2, 6);
      const step = randInt(2, 5);
      seq = [a0];
      let cur = a0;
      const diffs = [];
      for (let i = 0; i < 5; i++) {
        const d = d0 + i * step;
        diffs.push(d);
        cur += d;
        seq.push(cur);
      }
      ans = seq.pop();
      const lastDiff = diffs[diffs.length - 1];
      explanation =
        `Cara mudah melihat polanya:\n` +
        `• Hitung selisih antar-angka berurutan: +${diffs.slice(0, 4).join(", +")}.\n` +
        `• Selisih selalu bertambah +${step} di setiap langkah, sehingga selisih berikutnya adalah +${lastDiff}.\n` +
        `• Angka terakhir ${seq[seq.length - 1]} + ${lastDiff} = ${ans}.`;
      tip = "Jika selisih pertama belum sama, langsung cek selisih tingkat kedua — pola deret bertingkat sangat sering keluar di Tes Potensi.";
      const built = buildNumericOptions(ans, [ans - step, ans + step, ans - 2, ans + 2, seq[seq.length - 1] + diffs[3]]);
      return {
        id: nextId("GEN-DER"),
        subtopic: "Numerik — Deret Angka (Variasi)",
        question: `Tentukan angka berikutnya pada deret berikut: ${seq.join(", ")}, ...`,
        options: built.options,
        answer: built.answer,
        explanation,
        tip
      };
    }

    if (variant === 1) {
      // Deret selang-seling (2 seri loncat 1)
      const a0 = randInt(4, 20);
      const b0 = randInt(30, 65);
      const da = randInt(3, 9);
      const db = pick([-6, -5, -4, -3, 4, 5, 7]);
      seq = [a0, b0, a0 + da, b0 + db, a0 + 2 * da, b0 + 2 * db];
      ans = a0 + 3 * da;
      explanation =
        `Cara mudah (pola loncat 1 angka):\n` +
        `• Posisi ganjil (1, 3, 5, 7): ${seq[0]} → ${seq[2]} → ${seq[4]} (selalu +${da}).\n` +
        `• Posisi genap (2, 4, 6): ${seq[1]} → ${seq[3]} → ${seq[5]} (selalu ${db >= 0 ? "+" + db : db}).\n` +
        `• Yang ditanya posisi ke-7 (ganjil), maka ${seq[4]} + ${da} = ${ans}.`;
      tip = "Jika angka naik-turun atau terasa lompat jauh, segera pisahkan posisi ganjil dan posisi genap!";
      const built = buildNumericOptions(ans, [seq[5] + db, ans + da, ans - da, ans + 2, ans - 3]);
      return {
        id: nextId("GEN-DER"),
        subtopic: "Numerik — Deret Selang-Seling (Variasi)",
        question: `Lanjutkan pola deret angka berikut: ${seq.join(", ")}, ...`,
        options: built.options,
        answer: built.answer,
        explanation,
        tip
      };
    }

    if (variant === 2) {
      // Pola kali 2 + c (atau - c)
      const a0 = randInt(2, 6);
      const c = pick([-2, -1, 1, 2, 3]);
      seq = [a0];
      let cur = a0;
      for (let i = 0; i < 4; i++) {
        cur = cur * 2 + c;
        if (cur <= 1) cur = 3;
        seq.push(cur);
      }
      ans = cur * 2 + c;
      const cTxt = c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`;
      explanation =
        `Cara mudah melihat pola perkalian:\n` +
        `• Setiap suku diperoleh dari (angka sebelumnya × 2) ${cTxt}.\n` +
        `• Cek: ${seq[0]}×2${cTxt.replace(" ", "")}=${seq[1]}, ${seq[1]}×2${cTxt.replace(" ", "")}=${seq[2]}, ${seq[2]}×2${cTxt.replace(" ", "")}=${seq[3]}, ${seq[3]}×2${cTxt.replace(" ", "")}=${seq[4]}.\n` +
        `• Maka berikutnya: (${seq[4]} × 2) ${cTxt} = ${ans}.`;
      tip = "Jika angka cepat membesar mendekati 2 kali lipat, uji rumus (×2 ± konstanta).";
      const built = buildNumericOptions(ans, [ans - c, ans + 2, ans - 2, seq[4] * 2, ans + 4]);
      return {
        id: nextId("GEN-DER"),
        subtopic: "Numerik — Deret Perkalian (Variasi)",
        question: `Angka yang tepat untuk melengkapi deret berikut adalah: ${seq.join(", ")}, ...`,
        options: built.options,
        answer: built.answer,
        explanation,
        tip
      };
    }

    // Variant 3: Deret kuadrat bergeser (n^2 + k)
    const startN = randInt(2, 5);
    const shift = pick([-2, -1, 1, 2, 3, 5]);
    seq = [];
    for (let i = 0; i < 5; i++) {
      const n = startN + i;
      seq.push(n * n + shift);
    }
    const nextN = startN + 5;
    ans = nextN * nextN + shift;
    const shiftTxt = shift >= 0 ? `+ ${shift}` : `- ${Math.abs(shift)}`;
    explanation =
      `Cara mudah mengenali pola kuadrat:\n` +
      `• Bandingkan dengan bilangan kuadrat (${startN}²=${startN * startN}, ${startN + 1}²=${(startN + 1) ** 2}, dst.) lalu ${shiftTxt}.\n` +
      `• Pola: ${startN}² ${shiftTxt} = ${seq[0]}, ..., ${startN + 4}² ${shiftTxt} = ${seq[4]}.\n` +
      `• Suku selanjutnya: ${nextN}² ${shiftTxt} = ${nextN * nextN} ${shiftTxt} = ${ans}.`;
    tip = "Hafalkan cepat bilangan kuadrat 1² sampai 15² (1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225).";
    const built = buildNumericOptions(ans, [nextN * nextN, ans + 2, ans - 2, ans + nextN, ans - shift]);
    return {
      id: nextId("GEN-DER"),
      subtopic: "Numerik — Deret Kuadrat (Variasi)",
      question: `Tentukan bilangan selanjutnya dari pola berikut: ${seq.join(", ")}, ...`,
      options: built.options,
      answer: built.answer,
      explanation,
      tip
    };
  }

  // 2. ARITMETIKA & HITUNGAN CEPAT ASN (4 pola)
  function genAritmetika() {
    const variant = randInt(0, 3);

    if (variant === 0) {
      // Realisasi anggaran %
      const units = ["Unit Layanan Digital", "Bidang Perencanaan", "Tim Infrastruktur SPBE", "Sekretariat Dinas", "Bagian Umum"];
      const unit = pick(units);
      const total = pick([120, 160, 200, 240, 300, 400, 500, 600, 800]);
      const pct = pick([25, 35, 40, 45, 55, 60, 65, 75, 80, 85]);
      const askRemaining = Math.random() < 0.5;
      const realized = (total * pct) / 100;
      const remain = total - realized;
      const ans = askRemaining ? remain : realized;

      const built = buildNumericOptions(ans, [
        askRemaining ? realized : remain,
        ans + 10,
        ans - 10,
        ans + 20,
        Math.max(10, ans - 15)
      ]);
      const fmtOpts = built.options.map((v) => `Rp${v} juta`);
      return {
        id: nextId("GEN-ARI"),
        subtopic: "Numerik — Persentase Anggaran (Variasi)",
        question: `${unit} memiliki pagu anggaran sebesar Rp${total} juta. Hingga triwulan III, realisasi penyerapan mencapai ${pct}%. Berapakah ${askRemaining ? "sisa anggaran yang belum terserap" : "nominal anggaran yang sudah terealisasi"}?`,
        options: fmtOpts,
        answer: built.answer,
        explanation:
          `Langkah hitung cepat:\n` +
          `• Realisasi = ${pct}% × Rp${total} juta = Rp${realized} juta.\n` +
          (askRemaining
            ? `• Sisa anggaran = Rp${total} juta − Rp${realized} juta = Rp${remain} juta (atau langsung ${100 - pct}% × ${total} = ${remain}).`
            : `• Jadi nominal yang sudah terealisasi adalah Rp${realized} juta.`),
        tip: "Untuk hitung persentase cepat, pecah jadi kelipatan 10% dan 5% (misal 35% = 3×10% + setengah dari 10%)."
      };
    }

    if (variant === 1) {
      // Perbandingan berbalik nilai (pegawai x hari)
      const pairs = [
        [6, 12, 9],
        [8, 15, 12],
        [4, 18, 6],
        [5, 16, 8],
        [6, 20, 15],
        [9, 12, 6],
        [10, 12, 15],
        [8, 9, 12],
        [12, 10, 8],
        [6, 14, 7],
        [5, 18, 9],
        [4, 21, 7]
      ];
      const [w1, d1, w2] = pick(pairs);
      const ans = (w1 * d1) / w2;
      const tasks = [
        "digitalisasi arsip kepegawaian",
        "verifikasi berkas layanan publik",
        "migrasi data ke server baru",
        "audit kelengkapan dokumen SPBE",
        "input rekapitulasi laporan tahunan"
      ];
      const task = pick(tasks);
      const built = buildNumericOptions(ans, [
        Math.round((d1 * w2) / w1),
        ans + 2,
        Math.max(1, ans - 2),
        ans + 3,
        ans + 4
      ]);
      return {
        id: nextId("GEN-ARI"),
        subtopic: "Numerik — Perbandingan Berbalik Nilai (Variasi)",
        question: `Pekerjaan ${task} dapat diselesaikan oleh ${w1} pegawai dalam waktu ${d1} hari. Jika pekerjaan yang sama dikerjakan oleh ${w2} pegawai dengan kecepatan kerja setara, berapa hari waktu yang dibutuhkan?`,
        options: built.options.map((v) => `${v} hari`),
        answer: built.answer,
        explanation:
          `Ini adalah perbandingan berbalik nilai (makin banyak pegawai, hari makin sedikit):\n` +
          `• Total beban kerja = ${w1} pegawai × ${d1} hari = ${w1 * d1} orang-hari.\n` +
          `• Jika dikerjakan ${w2} pegawai → ${w1 * d1} ÷ ${w2} = ${ans} hari.`,
        tip: "Rumus kilat perbandingan berbalik nilai: kalikan pasangan awal (Orang₁ × Hari₁), lalu bagi dengan jumlah orang baru!"
      };
    }

    if (variant === 2) {
      // Kecepatan, jarak & waktu
      const speed = pick([40, 50, 60, 70, 80]);
      const hours = pick([1.5, 2, 2.5, 3, 3.5, 4]);
      const dist = speed * hours;
      const askSpeed = Math.random() < 0.45;

      if (askSpeed) {
        const built = buildNumericOptions(speed, [speed - 10, speed + 10, speed + 15, Math.max(20, speed - 15)]);
        return {
          id: nextId("GEN-ARI"),
          subtopic: "Numerik — Kecepatan & Waktu (Variasi)",
          question: `Kendaraan dinas menempuh perjalanan kunjungan lapangan sejauh ${dist} km dalam waktu ${String(hours).replace(".", ",")} jam tanpa berhenti. Berapakah kecepatan rata-rata kendaraan tersebut?`,
          options: built.options.map((v) => `${v} km/jam`),
          answer: built.answer,
          explanation:
            `Gunakan rumus dasar Jarak = Kecepatan × Waktu:\n` +
            `• Kecepatan = Jarak ÷ Waktu = ${dist} ÷ ${String(hours).replace(".", ",")} = ${speed} km/jam.`,
          tip: "Ingat segitiga J-K-W: Kecepatan = Jarak ÷ Waktu, Waktu = Jarak ÷ Kecepatan."
        };
      }

      const startHour = pick([7, 8, 9]);
      const totalMins = Math.round(hours * 60);
      const endH = startHour + Math.floor(totalMins / 60);
      const endM = totalMins % 60;
      const fmt = (h, m) => `${String(h).padStart(2, "0")}.${String(m).padStart(2, "0")}`;
      const correctStr = fmt(endH, endM);
      const distractors = [
        fmt(endH, (endM + 30) % 60),
        fmt(endH + 1, endM),
        fmt(endH - 1, endM),
        fmt(endH + (endM === 30 ? 1 : 0), endM === 30 ? 0 : 30)
      ];
      const built = buildTextOptions(correctStr, distractors);
      return {
        id: nextId("GEN-ARI"),
        subtopic: "Numerik — Estimasi Waktu Tempuh (Variasi)",
        question: `Tim monitoring berangkat dari kantor pukul ${fmt(startHour, 0)} menuju lokasi berjarak ${dist} km dengan kecepatan rata-rata ${speed} km/jam. Pukul berapakah tim tiba di lokasi?`,
        options: built.options,
        answer: built.answer,
        explanation:
          `Langkah hitung:\n` +
          `• Waktu tempuh = Jarak ÷ Kecepatan = ${dist} ÷ ${speed} = ${String(hours).replace(".", ",")} jam (${Math.floor(totalMins / 60)} jam${endM ? " " + endM + " menit" : ""}).\n` +
          `• Tiba = ${fmt(startHour, 0)} + ${String(hours).replace(".", ",")} jam = pukul ${correctStr}.`,
        tip: "Ubah desimal jam ke menit dengan mudah: 0,5 jam = 30 menit, 0,25 jam = 15 menit, 0,75 jam = 45 menit."
      };
    }

    // Variant 3: Rata-rata nilai
    const n = pick([4, 5, 6, 8, 9]);
    const avg1 = pick([72, 75, 78, 80, 82, 84]);
    const delta = pick([1, 2, 3]);
    const newAvg = avg1 + delta;
    const needed = newAvg * (n + 1) - avg1 * n;
    const built = buildNumericOptions(needed, [needed - delta, needed + delta, needed - 5, needed + 4, avg1 + delta * 2]);
    return {
      id: nextId("GEN-ARI"),
      subtopic: "Numerik — Rata-Rata Nilai (Variasi)",
      question: `Nilai rata-rata ujian simulasi dari ${n} peserta adalah ${avg1}. Jika bergabung 1 peserta lagi sehingga rata-rata seluruhnya naik menjadi ${newAvg}, berapakah nilai peserta yang baru bergabung tersebut?`,
      options: built.options,
      answer: built.answer,
      explanation:
        `Cara cepat tanpa pusing:\n` +
        `• Total nilai awal (${n} orang) = ${n} × ${avg1} = ${n * avg1}.\n` +
        `• Total nilai baru (${n + 1} orang) = ${n + 1} × ${newAvg} = ${(n + 1) * newAvg}.\n` +
        `• Nilai peserta baru = ${(n + 1) * newAvg} − ${n * avg1} = ${needed}.\n` +
        `• Trik kilat: ${newAvg} + (${n} × kenaikan ${delta}) = ${newAvg} + ${n * delta} = ${needed}.`,
      tip: "Trik super cepat rata-rata: Nilai baru = Rata-rata target + (Jumlah orang lama × selisih kenaikan)."
    };
  }

  // 3. SILOGISME & PENALARAN LOGIKA (3 pola)
  function genLogika() {
    const variant = randInt(0, 2);

    if (variant === 0) {
      // Silogisme Semua A adalah B; Sebagian C adalah A -> Sebagian C adalah B
      const sets = [
        ["peserta lulus pelatihan SPBE", "memahami arsitektur layanan digital", "pegawai bidang perencanaan"],
        ["petugas loket layanan terpadu", "telah tersertifikasi standar pelayanan prima", "pegawai kontrak baru"],
        ["anggota tim audit internal", "memiliki akses sistem pelaporan keuangan", "analis kebijakan"],
        ["pengelola pusat data", "wajib mengikuti prosedur keamanan informasi", "pranata komputer ahli pertama"],
        ["koordinator proyek daerah", "mengikuti rapat evaluasi bulanan", "pegawai berprestasi tahun ini"],
        ["dokumen berklasifikasi rahasia", "disimpan menggunakan enkripsi resmi", "arsip kepegawaian tahun 2025"],
        ["inovator pelayanan publik", "mendapat dukungan pendampingan pimpinan", "peserta forum diskusi digital"],
        ["administrator jaringan kantor", "menguasai konfigurasi firewall", "staf subbagian umum"]
      ];
      const [A, B, C] = pick(sets);
      const correct = `Sebagian ${C} ${B}.`;
      const built = buildTextOptions(correct, [
        `Semua ${C} ${B}.`,
        `Semua yang ${B} pasti merupakan ${C}.`,
        `Tidak ada ${C} yang ${B}.`,
        `Sebagian ${C} bukan merupakan ${A} sehingga tidak mungkin ${B}.`
      ]);
      return {
        id: nextId("GEN-LOG"),
        subtopic: "Logika — Silogisme Kategorik (Variasi)",
        question: `Premis 1: Semua ${A} ${B}.\nPremis 2: Sebagian ${C} adalah ${A}.\nKesimpulan yang paling sah secara logika adalah...`,
        options: built.options,
        answer: built.answer,
        explanation:
          `Aturan emas silogisme:\n` +
          `• Premis 1 (Semua) + Premis 2 (Sebagian) → kesimpulan PASTI memakai kata "Sebagian" (tidak boleh "Semua").\n` +
          `• Bagian dari ${C} yang merupakan ${A} otomatis ikut memiliki sifat ${A}, yaitu ${B}.\n` +
          `• Maka kesimpulan sah: "Sebagian ${C} ${B}."`,
        tip: "Rumus kilat silogisme: Semua + Sebagian = PASTI 'Sebagian'. Langsung coret semua opsi yang dimulai kata 'Semua'!"
      };
    }

    if (variant === 1) {
      // Modus Tollens / Kontraposisi: Jika P maka Q. Faktanya tidak Q -> Maka tidak P
      const pairs = [
        ["server utama aktif normal", "portal layanan warga dapat dibuka", "server utama tidak sedang aktif normal", "portal layanan warga saat ini tidak dapat dibuka"],
        ["berkas pemohon sudah lengkap", "surat rekomendasi diterbitkan pada hari yang sama", "berkas pemohon belum lengkap", "surat rekomendasi tidak diterbitkan pada hari yang sama"],
        ["peserta mengklik tombol selesai tes", "sistem langsung menutup akses soal", "peserta belum mengklik tombol selesai tes", "sistem belum menutup akses soal"],
        ["jaringan cadangan diaktifkan", "rapat daring tetap berjalan lancar", "jaringan cadangan tidak diaktifkan", "rapat daring tidak berjalan lancar"],
        ["laporan diverifikasi atasan", "anggaran kegiatan dapat segera dicairkan", "laporan belum diverifikasi atasan", "anggaran kegiatan belum dapat dicairkan"],
        ["pegawai mengaktifkan autentikasi dua faktor", "login memerlukan kode OTP", "pegawai belum mengaktifkan autentikasi dua faktor", "login tidak memerlukan kode OTP"]
      ];
      const [P, Q, notP, notQ] = pick(pairs);
      const correct = `Maka ${notP}.`;
      const built = buildTextOptions(correct, [
        `Maka ${P}.`,
        `Maka ${P}, tetapi terjadi kendala lain.`,
        `Jika ${notP}, maka ${Q}.`,
        `Maka ${Q} tetap akan terjadi.`
      ]);
      return {
        id: nextId("GEN-LOG"),
        subtopic: "Logika — Modus Tollens (Variasi)",
        question: `Premis 1: Jika ${P}, maka ${Q}.\nPremis 2: Faktanya, ${notQ}.\nKesimpulan yang tepat adalah...`,
        options: built.options,
        answer: built.answer,
        explanation:
          `Ini adalah hukum logika Modus Tollens (Jika P → Q, ternyata bukan Q, maka pasti bukan P):\n` +
          `• Syaratnya jelas: setiap kali ${P}, pasti ${Q}.\n` +
          `• Karena kenyataannya ${notQ}, maka syarat awalnya tidak terpenuhi → ${notP}.`,
        tip: "Ingat pola Modus Tollens: Jika P → Q, lalu TIDAK Q, maka kesimpulan sahnya PASTI TIDAK P!"
      };
    }

    // Variant 2: Urutan perbandingan 4 orang
    const namePools = [
      ["Andi", "Budi", "Citra", "Dedi"],
      ["Rina", "Sari", "Tono", "Umar"],
      ["Gede", "Made", "Komang", "Putu"],
      ["Fajar", "Gita", "Hadi", "Intan"],
      ["Bima", "Dina", "Eko", "Lina"]
    ];
    const order = shuffle(pick(namePools)); // order[0] = tertinggi, order[3] = terendah
    const metrics = [
      { adj: "lebih tinggi skornya", top: "skor tertinggi", second: "skor tertinggi kedua", third: "skor terendah kedua", bottom: "skor terendah" },
      { adj: "lebih cepat menyelesaikan tugas", top: "paling cepat selesai", second: "tercepat kedua", third: "terlambat kedua", bottom: "paling lama selesai" },
      { adj: "lebih dahulu hadir di ruangan", top: "paling awal hadir", second: "hadir urutan kedua", third: "hadir urutan ketiga", bottom: "paling terakhir hadir" }
    ];
    const m = pick(metrics);
    const askIdx = pick([0, 1, 2, 3]);
    const askText = [m.top, m.second, m.third, m.bottom][askIdx];

    // Berikan 3 petunjuk acak urutannya yang membentuk rantai unik order[0] > order[1] > order[2] > order[3]
    const clues = shuffle([
      `${order[0]} ${m.adj} daripada ${order[1]}`,
      `${order[1]} ${m.adj} daripada ${order[2]}`,
      `${order[2]} ${m.adj} daripada ${order[3]}`
    ]);

    const correct = order[askIdx];
    const built = buildTextOptions(correct, order.filter((n) => n !== correct));
    return {
      id: nextId("GEN-LOG"),
      subtopic: "Logika — Urutan Perbandingan (Variasi)",
      question: `Diketahui perbandingan 4 peserta:\n1) ${clues[0]}.\n2) ${clues[1]}.\n3) ${clues[2]}.\nSiapakah yang memiliki posisi ${askText}?`,
      options: built.options,
      answer: built.answer,
      explanation:
        `Cara tercepat: susun berurutan dari tertinggi ke terendah:\n` +
        `• Urutan lengkap: 1. ${order[0]} > 2. ${order[1]} > 3. ${order[2]} > 4. ${order[3]}.\n` +
        `• Yang ditanyakan adalah ${askText} (urutan ke-${askIdx + 1}), yaitu ${correct}.`,
      tip: "Jangan dibayangkan di kepala — langsung tulis inisial huruf 1 baris dari kiri ke kanan (misal A > B > C > D)!"
    };
  }

  // 4. KETELITIAN CEPAT & ANALOGI VERBAL (Subtes III ProASN — 150 soal cepat!)
  function genKetelitianDanVerbal() {
    const variant = randInt(0, 2);

    if (variant === 0) {
      // Rapid Code Matching (Subtes III ketelitian cepat!)
      const prefixes = ["ASN", "BKN", "PRO", "SPB", "CAT", "REG"];
      const pre = pick(prefixes);
      const digits = Array.from({ length: 6 }, () => randInt(1, 9)).join("");
      const suf = pick(["X7", "K4", "M9", "B8", "Q6", "R5", "Z2"]);
      const target = `${pre}-${digits}-${suf}`;

      function mutate(str) {
        const arr = str.split("");
        const mode = randInt(0, 2);
        if (mode === 0) {
          // Swap two adjacent digits in middle block (indices 4..9)
          const pos = randInt(4, 8);
          if (arr[pos] !== arr[pos + 1]) {
            [arr[pos], arr[pos + 1]] = [arr[pos + 1], arr[pos]];
            return arr.join("");
          }
        }
        if (mode === 1) {
          // Replace one digit with a lookalike or +1/-1
          const pos = randInt(4, 9);
          const swapMap = { "6": "9", "9": "6", "3": "8", "8": "3", "1": "7", "7": "1", "2": "5", "5": "2", "4": "9" };
          arr[pos] = swapMap[arr[pos]] || String((Number(arr[pos]) % 9) + 1);
          return arr.join("");
        }
        // Mutate suffix digit
        const last = arr.length - 1;
        arr[last] = String((Number(arr[last]) % 9) + 1);
        return arr.join("");
      }

      const distractors = [];
      let guard = 0;
      while (distractors.length < 3 && guard < 30) {
        guard++;
        const m = mutate(target);
        if (m !== target && !distractors.includes(m)) distractors.push(m);
      }
      const built = buildTextOptions(target, distractors);
      return {
        id: nextId("GEN-TEL"),
        subtopic: "Ketelitian Cepat — Pencocokan Kode (Variasi)",
        question: `Manakah kode registrasi yang 100% IDENTIK dengan kode berikut?\n\n${target}`,
        options: built.options,
        answer: built.answer,
        explanation:
          `Cara cek cepat tanpa terkecoh (pola Subtes III ProASN):\n` +
          `• Pecah kode jadi 3 blok: [${pre}] — [${digits.slice(0, 3)} ${digits.slice(3)}] — [${suf}].\n` +
          `• Cocokkan bagian akhir (${suf}) dulu untuk langsung membuang pengecoh, lalu cocokkan 6 angka tengah (${digits}) satu per satu.\n` +
          `• Kode yang 100% sama persis adalah ${target}.`,
        tip: "Di Subtes III (150 soal cepat!), cek akhiran kode dulu baru bagian tengah — jauh lebih cepat dan jarang salah!"
      };
    }

    if (variant === 1) {
      // Deret Huruf Cepat (dijamin selalu dalam rentang A–Z)
      const step = pick([2, 3, 4]);
      const maxStart = Math.max(0, 25 - 5 * step);
      const start = randInt(0, maxStart);
      const letters = [];
      for (let i = 0; i < 5; i++) {
        letters.push(String.fromCharCode(65 + start + i * step));
      }
      const ansCode = start + 5 * step;
      const ans = String.fromCharCode(65 + ansCode);
      const distractors = [-3, -2, -1, 1, 2, 3]
        .map((d) => ansCode + d)
        .filter((c) => c >= 0 && c <= 25 && c !== ansCode)
        .map((c) => String.fromCharCode(65 + c));
      const built = buildTextOptions(ans, distractors);
      return {
        id: nextId("GEN-HRF"),
        subtopic: "Verbal — Deret Huruf (Variasi)",
        question: `Huruf yang tepat untuk melanjutkan deret berikut adalah: ${letters.join(", ")}, ...`,
        options: built.options,
        answer: built.answer,
        explanation:
          `Konversi cepat huruf ke urutan abjad (A=1, B=2, ..., Z=26):\n` +
          `• ${letters.map((l, i) => `${l}(${start + i * step + 1})`).join(" → ")} (selalu loncat +${step} huruf).\n` +
          `• Berikutnya: posisi ${start + 4 * step + 1} + ${step} = posisi ${ansCode + 1}, yaitu huruf ${ans}.`,
        tip: "Hafalkan patokan huruf kelipatan 5: E=5, J=10, O=15, T=20, Y=25 (EJOTY) untuk menghitung deret huruf dalam 3 detik!"
      };
    }

    // Variant 2: Analogi Verbal
    const analogies = [
      { a: "ARSITEK", b: "DENAH", c: "PROGRAMMER", d: "ALGORITMA", wrong: ["PERANGKAT", "KOMPUTER", "MEJA KERJA"], rel: "profesi : rancangan kerja utamanya" },
      { a: "KOMPAS", b: "ARAH", c: "TERMOMETER", d: "SUHU", wrong: ["CUACA", "KACA", "DOKTER"], rel: "alat ukur : besaran yang diukur" },
      { a: "UNDANG-UNDANG", b: "HAKIM", c: "SOP", d: "PELAKSANA", wrong: ["ANGGARAN", "DOKUMENTASI", "FASILITAS"], rel: "pedoman kerja : pihak yang menerapkannya" },
      { a: "VAKSIN", b: "PENYAKIT", c: "FIREWALL", d: "SERANGAN SIBER", wrong: ["PERANGKAT KERAS", "KOMPUTER KANTOR", "JARINGAN LOKAL"], rel: "pelindung pencegahan : ancaman yang ditangkal" },
      { a: "PETA", b: "WILAYAH", c: "DASBOR", d: "DATA KINERJA", wrong: ["LAYAR MONITOR", "RUANG SERVER", "PERANGKAT TI"], rel: "media visual ringkas : objek yang dipetakan" },
      { a: "BENIH", b: "POHON", c: "IDE", d: "INOVASI", wrong: ["KERTAS", "NOTULA", "AGENDA"], rel: "cikal bakal awal : wujud akhir yang tumbuh" },
      { a: "AUDITOR", b: "LAPORAN KEUANGAN", c: "EDITOR", d: "NASKAH", wrong: ["BUKU CETAK", "PENERBIT", "PERPUSTAKAAN"], rel: "profesi pemeriksa : objek yang diperiksa" },
      { a: "PILOT", b: "KOKPIT", c: "NAKHODA", d: "ANJUNGAN", wrong: ["PELABUHAN", "DERMAGA", "JANGKAR"], rel: "pengendali : ruang kendali utamanya" },
      { a: "ENKRIPSI", b: "KERAHASIAAN", c: "BACKUP", d: "KETERSEDIAAN", wrong: ["KECEPATAN", "PENAMPILAN", "PENGHEMATAN"], rel: "mekanisme TI : tujuan keamanan yang dijaga" },
      { a: "MATAHARI", b: "PANEL SURYA", c: "ANGIN", d: "TURBIN", wrong: ["HUJAN", "BADAI", "EMBUN"], rel: "sumber energi alami : alat penangkap energinya" },
      { a: "KAMUS", b: "KATA", c: "DIREKTORI", d: "KONTAK", wrong: ["TELEPON", "JARINGAN", "SINYAL"], rel: "daftar referensi terstruktur : isi utamanya" },
      { a: "JEMBATAN", b: "SUNGAI", c: "API (INTERFACE)", d: "DUA APLIKASI", wrong: ["PAPAN KETIK", "LAYAR MONITOR", "SUMBER LISTRIK"], rel: "penghubung : dua sisi yang disambungkan" }
    ];
    const item = pick(analogies);
    const built = buildTextOptions(item.d, item.wrong);
    return {
      id: nextId("GEN-ANL"),
      subtopic: "Verbal — Analogi Kata (Variasi)",
      question: `${item.a} : ${item.b}  =  ${item.c} : ...`,
      options: built.options,
      answer: built.answer,
      explanation:
        `Cari pola hubungan kata kiri lalu terapkan persis ke kanan:\n` +
        `• Hubungannya adalah (${item.rel}).\n` +
        `• ${item.a} berhubungan dengan ${item.b}, sama seperti ${item.c} berhubungan dengan ${item.d}.`,
      tip: "Ubah pasangan kiri menjadi satu kalimat singkat yang jelas, lalu masukkan kata kanan ke kalimat yang persis sama!"
    };
  }

  function wrapOptionBox(inner) {
    return `<svg viewBox="0 0 96 96" class="option-figural-svg" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="4" width="88" height="88" rx="8" fill="none" stroke="currentColor" stroke-width="1.8"/>${inner}</svg>`;
  }

  function buildVisualOptions(correctItem, distractorItems) {
    const unique = [correctItem];
    for (const item of shuffle(distractorItems)) {
      if (unique.length >= 4) break;
      if (item && !unique.some((u) => u.key === item.key)) {
        unique.push(item);
      }
    }
    const mixed = shuffle(unique);
    return {
      options: mixed.map((u) => u.label),
      optionSvgs: mixed.map((u) => u.svg),
      answer: mixed.findIndex((u) => u.key === correctItem.key)
    };
  }

  // 5. FIGURAL SVG DINAMIS (Subtes I & II ProASN — Semua Opsi Berupa Gambar SVG!)
  function genFiguralSvg() {
    const variant = randInt(0, 3);

    if (variant === 0) {
      // Seri 4 kotak: panah berputar 90° CW atau CCW + titik sudut bergeser berlawanan arah
      const dirs = [
        { name: "Atas", angle: 0 },
        { name: "Kanan", angle: 90 },
        { name: "Bawah", angle: 180 },
        { name: "Kiri", angle: 270 }
      ];
      const corners = [
        { name: "Kiri Atas", cx: 21, cy: 21 },
        { name: "Kanan Atas", cx: 75, cy: 21 },
        { name: "Kanan Bawah", cx: 75, cy: 75 },
        { name: "Kiri Bawah", cx: 21, cy: 75 }
      ];
      const arrowStart = randInt(0, 3);
      const arrowStep = pick([1, 3]); // 1 = +90° CW, 3 = -90° CCW
      const dotStart = randInt(0, 3);
      const dotStep = arrowStep === 1 ? 3 : 1;

      function renderArrowDotInner(aIdx, dIdx) {
        const ang = dirs[aIdx].angle;
        const c = corners[dIdx];
        return (
          `<g transform="translate(48,48) rotate(${ang})">` +
          `<line x1="0" y1="20" x2="0" y2="-18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>` +
          `<polygon points="0,-27 -8,-13 8,-13" fill="currentColor"/>` +
          `</g>` +
          `<circle cx="${c.cx}" cy="${c.cy}" r="6" fill="var(--primary)"/>`
        );
      }

      let boxesSvg = "";
      for (let i = 0; i < 4; i++) {
        const x = 10 + i * 102;
        const aIdx = (arrowStart + i * arrowStep) % 4;
        const dIdx = (dotStart + i * dotStep) % 4;
        boxesSvg += `
          <g transform="translate(${x}, 7)">
            <rect x="4" y="4" width="88" height="88" rx="8" fill="none" stroke="currentColor" stroke-width="1.8"/>
            ${renderArrowDotInner(aIdx, dIdx)}
          </g>
        `;
      }
      boxesSvg += `
        <g transform="translate(418, 7)">
          <rect x="4" y="4" width="88" height="88" rx="8" fill="none" stroke="var(--primary)" stroke-width="1.8" stroke-dasharray="5 4"/>
          <text x="48" y="57" text-anchor="middle" font-size="28" font-weight="700" fill="var(--primary)">?</text>
        </g>
      `;

      const svg = `<svg class="figural-svg" viewBox="0 0 524 110" xmlns="http://www.w3.org/2000/svg">${boxesSvg}</svg>`;

      const ansA = (arrowStart + 4 * arrowStep) % 4;
      const ansD = (dotStart + 4 * dotStep) % 4;
      const mkItem = (aIdx, dIdx) => ({
        key: `${aIdx}-${dIdx}`,
        label: `Panah ke ${dirs[aIdx].name}, titik di ${corners[dIdx].name}`,
        svg: wrapOptionBox(renderArrowDotInner(aIdx, dIdx))
      });

      const built = buildVisualOptions(mkItem(ansA, ansD), [
        mkItem((ansA + 1) % 4, ansD),
        mkItem(ansA, (ansD + 1) % 4),
        mkItem((ansA + 2) % 4, (ansD + 2) % 4),
        mkItem((ansA + 3) % 4, (ansD + 3) % 4)
      ]);
      const aDirTxt = arrowStep === 1 ? "90° searah jarum jam" : "90° berlawanan jarum jam";
      const dDirTxt = dotStep === 1 ? "searah jarum jam" : "berlawanan jarum jam";

      return {
        id: nextId("GEN-FIG"),
        subtopic: "Figural — Rotasi & Posisi (Variasi)",
        question: "Perhatikan pola perubahan gambar dari kiri ke kanan. Gambar manakah yang tepat mengisi kotak ke-5 (?)?",
        svg,
        options: built.options,
        optionSvgs: built.optionSvgs,
        answer: built.answer,
        explanation:
          `Pecah jadi 2 elemen agar mudah dilihat:\n` +
          `• Panah di tengah selalu berputar ${aDirTxt} setiap langkah (setelah 4 langkah kembali ke posisi kotak 1) → mengarah ke ${dirs[ansA].name}.\n` +
          `• Titik biru di sudut bergeser 1 sudut ${dDirTxt} setiap langkah (setelah 4 langkah kembali ke sudut kotak 1) → di sudut ${corners[ansD].name}.`,
        tip: "Di soal figural Subtes I & II, lacak SATU elemen dulu (panah saja), langsung eliminasi 2 gambar salah, baru cek titiknya!"
      };
    }

    if (variant === 1) {
      // Seri 4 kotak: jumlah objek bertambah (maks 9 agar rapi 3x3) + isi bergantian (Penuh / Kosong)
      const [startCnt, inc] = pick([
        [1, 1],
        [2, 1],
        [1, 2]
      ]);
      const startFilled = Math.random() < 0.5;
      const shapeType = pick(["Lingkaran", "Persegi"]);

      function drawDotsInner(cnt, filled) {
        let out = "";
        const cols = cnt <= 4 ? 2 : 3;
        const rows = Math.ceil(cnt / cols);
        const gap = cols === 3 ? 21 : 24;
        const rad = cols === 3 ? 6.5 : 7.5;
        for (let k = 0; k < cnt; k++) {
          const r = Math.floor(k / cols);
          const col = k % cols;
          const cx = 48 + (col - (cols - 1) / 2) * gap;
          const cy = 48 + (r - (rows - 1) / 2) * gap;
          const fillAttr = filled ? 'fill="var(--primary)"' : 'fill="none"';
          if (shapeType === "Lingkaran") {
            out += `<circle cx="${cx}" cy="${cy}" r="${rad}" ${fillAttr} stroke="currentColor" stroke-width="2"/>`;
          } else {
            out += `<rect x="${cx - rad}" y="${cy - rad}" width="${rad * 2}" height="${rad * 2}" rx="1.5" ${fillAttr} stroke="currentColor" stroke-width="2"/>`;
          }
        }
        return out;
      }

      let boxesSvg = "";
      for (let i = 0; i < 4; i++) {
        const x = 10 + i * 102;
        const cnt = startCnt + i * inc;
        const filled = i % 2 === 0 ? startFilled : !startFilled;
        boxesSvg += `
          <g transform="translate(${x}, 7)">
            <rect x="4" y="4" width="88" height="88" rx="8" fill="none" stroke="currentColor" stroke-width="1.8"/>
            ${drawDotsInner(cnt, filled)}
          </g>
        `;
      }
      boxesSvg += `
        <g transform="translate(418, 7)">
          <rect x="4" y="4" width="88" height="88" rx="8" fill="none" stroke="var(--primary)" stroke-width="1.8" stroke-dasharray="5 4"/>
          <text x="48" y="57" text-anchor="middle" font-size="28" font-weight="700" fill="var(--primary)">?</text>
        </g>
      `;

      const svg = `<svg class="figural-svg" viewBox="0 0 524 110" xmlns="http://www.w3.org/2000/svg">${boxesSvg}</svg>`;
      const ansCnt = startCnt + 4 * inc;
      const ansFilled = startFilled;
      const fillTxt = (f) => (f ? "berisi warna" : "kosong (garis tepi)");
      const mkItem = (cnt, filled) => ({
        key: `${cnt}-${filled}`,
        label: `${cnt} ${shapeType.toLowerCase()} ${fillTxt(filled)}`,
        svg: wrapOptionBox(drawDotsInner(cnt, filled))
      });

      const altUp = Math.min(9, ansCnt + (ansCnt === 9 ? -2 : 1));
      const built = buildVisualOptions(mkItem(ansCnt, ansFilled), [
        mkItem(ansCnt, !ansFilled),
        mkItem(Math.max(1, ansCnt - inc), ansFilled),
        mkItem(altUp, !ansFilled),
        mkItem(Math.max(1, ansCnt - 1), ansFilled)
      ]);

      return {
        id: nextId("GEN-FIG"),
        subtopic: "Figural — Seri Jumlah & Isi Bentuk (Variasi)",
        question: "Amati perubahan jumlah dan warna isi bentuk dari kotak 1 hingga 4. Gambar manakah yang mengisi kotak ke-5 (?)?",
        svg,
        options: built.options,
        optionSvgs: built.optionSvgs,
        answer: built.answer,
        explanation:
          `Ada 2 pola sederhana yang berjalan bersamaan:\n` +
          `• Jumlah ${shapeType.toLowerCase()}: ${startCnt} → ${startCnt + inc} → ${startCnt + 2 * inc} → ${startCnt + 3 * inc} (selalu bertambah +${inc}), maka kotak ke-5 berjumlah ${ansCnt}.\n` +
          `• Warna isi bergantian selang-seling (${fillTxt(startFilled)} ↔ ${fillTxt(!startFilled)}): kotak ke-1, 3, dan 5 pasti sama yaitu ${fillTxt(ansFilled)}.`,
        tip: "Cek cepat pola selang-seling (kotak 1 = 3 = 5) dan hitung jumlah objeknya — 5 detik langsung ketemu!"
      };
    }

    if (variant === 2) {
      // Variant 2: Matriks 3x3 Latin Square (3 bentuk x 3 gaya isi)
      const shapes = shuffle([
        { id: "circle", name: "Lingkaran" },
        { id: "square", name: "Persegi" },
        { id: "triangle", name: "Segitiga" }
      ]);
      const styles = shuffle([
        { id: "solid", name: "berisi penuh" },
        { id: "outline", name: "kosong (garis tepi)" },
        { id: "dot", name: "kosong bertitik tengah" }
      ]);

      function renderCellShape(shapeId, styleId, cx, cy) {
        const fill = styleId === "solid" ? 'fill="var(--primary)"' : 'fill="none"';
        let base = "";
        if (shapeId === "circle") {
          base = `<circle cx="${cx}" cy="${cy}" r="19" ${fill} stroke="currentColor" stroke-width="2.2"/>`;
        } else if (shapeId === "square") {
          base = `<rect x="${cx - 18}" y="${cy - 18}" width="36" height="36" rx="2" ${fill} stroke="currentColor" stroke-width="2.2"/>`;
        } else {
          base = `<polygon points="${cx},${cy - 20} ${cx + 20},${cy + 16} ${cx - 20},${cy + 16}" ${fill} stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>`;
        }
        const centerDot =
          styleId === "dot"
            ? `<circle cx="${cx}" cy="${shapeId === "triangle" ? cy + 4 : cy}" r="4.5" fill="var(--primary)"/>`
            : "";
        return base + centerDot;
      }

      let cellsSvg = "";
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const x = 10 + c * 82;
          const y = 10 + r * 82;
          if (r === 2 && c === 2) {
            cellsSvg += `
              <rect x="${x}" y="${y}" width="74" height="74" rx="6" fill="none" stroke="var(--primary)" stroke-width="1.8" stroke-dasharray="5 4"/>
              <text x="${x + 37}" y="${y + 46}" text-anchor="middle" font-size="26" font-weight="700" fill="var(--primary)">?</text>
            `;
          } else {
            const sh = shapes[(r + c) % 3];
            const st = styles[c];
            cellsSvg += `
              <rect x="${x}" y="${y}" width="74" height="74" rx="6" fill="none" stroke="currentColor" stroke-width="1.5"/>
              ${renderCellShape(sh.id, st.id, x + 37, y + 37)}
            `;
          }
        }
      }

      const svg = `<svg class="figural-svg figural-square" viewBox="0 0 258 258" xmlns="http://www.w3.org/2000/svg">${cellsSvg}</svg>`;
      const ansShape = shapes[(2 + 2) % 3];
      const ansStyle = styles[2];
      const otherShape1 = shapes[0].id === ansShape.id ? shapes[2] : shapes[0];
      const otherShape2 = shapes[1].id === ansShape.id ? shapes[0] : shapes[1];

      const mkItem = (sh, st) => ({
        key: `${sh.id}-${st.id}`,
        label: `${sh.name} ${st.name}`,
        svg: wrapOptionBox(renderCellShape(sh.id, st.id, 48, 48))
      });

      const built = buildVisualOptions(mkItem(ansShape, ansStyle), [
        mkItem(otherShape1, ansStyle),
        mkItem(ansShape, styles[0]),
        mkItem(otherShape2, styles[1]),
        mkItem(ansShape, styles[1])
      ]);

      return {
        id: nextId("GEN-FIG"),
        subtopic: "Figural — Matriks 3×3 (Variasi)",
        question: "Amati pola baris dan kolom pada matriks 3×3 berikut. Gambar manakah yang tepat mengisi pojok kanan bawah (?)?",
        svg,
        options: built.options,
        optionSvgs: built.optionSvgs,
        answer: built.answer,
        explanation:
          `Cara membaca matriks 3×3 ala Subtes II ProASN:\n` +
          `• Aturan Bentuk (per baris): setiap baris wajib memuat ketiga bentuk (Lingkaran, Persegi, Segitiga) tepat 1 kali → yang belum muncul di baris ke-3 adalah ${ansShape.name}.\n` +
          `• Aturan Isi (per kolom): seluruh kotak di kolom ke-3 memakai gaya ${ansStyle.name}.\n` +
          `• Gabungan keduanya: ${ansShape.name} ${ansStyle.name}.`,
        tip: "Pada matriks 3×3, cek dulu bentuk apa yang belum ada di baris bawah, lalu cek gaya warna/isi pada kolom kanan!"
      };
    }

    // Variant 3: Pencerminan Vertikal / Horizontal Acak dengan Opsi Gambar SVG
    const isVertMirror = Math.random() < 0.5;
    const glyphs = [
      {
        name: "bentuk L bertitik",
        inner: `<path d="M30,22 L30,72 L66,72" fill="none" stroke="currentColor" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="62" cy="30" r="6.5" fill="var(--primary)"/>`
      },
      {
        name: "bendera segitiga bertitik",
        inner: `<line x1="32" y1="20" x2="32" y2="76" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><polygon points="32,22 68,36 32,50" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><circle cx="64" cy="68" r="6.5" fill="var(--primary)"/>`
      },
      {
        name: "tangga siku bertitik",
        inner: `<path d="M24,72 L24,48 L48,48 L48,26 L72,26" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="66" cy="66" r="6.5" fill="var(--primary)"/>`
      },
      {
        name: "huruf F bertitik",
        inner: `<path d="M32,22 L32,74 M32,22 L66,22 M32,46 L56,46" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><circle cx="66" cy="68" r="6.5" fill="var(--primary)"/>`
      }
    ];
    const g = pick(glyphs);

    function transformed(mode) {
      if (mode === "orig") return g.inner;
      if (mode === "flipX") return `<g transform="translate(96,0) scale(-1,1)">${g.inner}</g>`;
      if (mode === "flipY") return `<g transform="translate(0,96) scale(1,-1)">${g.inner}</g>`;
      return `<g transform="rotate(180 48 48)">${g.inner}</g>`;
    }

    let stimSvg = "";
    if (isVertMirror) {
      stimSvg = `<svg class="figural-svg" viewBox="0 0 264 110" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(12,7)"><rect x="4" y="4" width="88" height="88" rx="8" fill="none" stroke="currentColor" stroke-width="1.8"/>${g.inner}</g>
        <line x1="132" y1="6" x2="132" y2="104" stroke="var(--primary)" stroke-width="2.4" stroke-dasharray="6 4"/>
        <g transform="translate(156,7)"><rect x="4" y="4" width="88" height="88" rx="8" fill="none" stroke="var(--primary)" stroke-width="1.8" stroke-dasharray="5 4"/><text x="48" y="57" text-anchor="middle" font-size="28" font-weight="700" fill="var(--primary)">?</text></g>
      </svg>`;
    } else {
      stimSvg = `<svg class="figural-svg figural-square" viewBox="0 0 130 236" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(17,8)"><rect x="4" y="4" width="88" height="88" rx="8" fill="none" stroke="currentColor" stroke-width="1.8"/>${g.inner}</g>
        <line x1="12" y1="118" x2="118" y2="118" stroke="var(--primary)" stroke-width="2.4" stroke-dasharray="6 4"/>
        <g transform="translate(17,132)"><rect x="4" y="4" width="88" height="88" rx="8" fill="none" stroke="var(--primary)" stroke-width="1.8" stroke-dasharray="5 4"/><text x="48" y="57" text-anchor="middle" font-size="28" font-weight="700" fill="var(--primary)">?</text></g>
      </svg>`;
    }

    const ansMode = isVertMirror ? "flipX" : "flipY";
    const mkMirror = (mode, label) => ({
      key: mode,
      label,
      svg: wrapOptionBox(transformed(mode))
    });

    const allModes = [
      mkMirror("flipX", "Pencerminan kiri-kanan"),
      mkMirror("flipY", "Pencerminan atas-bawah"),
      mkMirror("rot180", "Putaran 180 derajat"),
      mkMirror("orig", "Posisi awal tanpa pencerminan")
    ];
    const correctItem = allModes.find((m) => m.key === ansMode);
    const distractors = allModes.filter((m) => m.key !== ansMode);
    const built = buildVisualOptions(correctItem, distractors);

    return {
      id: nextId("GEN-FIG"),
      subtopic: `Figural — Pencerminan ${isVertMirror ? "Vertikal" : "Horizontal"} (Variasi)`,
      question: isVertMirror
        ? "Jika gambar di sebelah kiri dicerminkan terhadap garis cermin tegak (putus-putus), gambar manakah yang merupakan hasil pencerminannya?"
        : "Jika gambar di bagian atas dicerminkan terhadap garis cermin mendatar (putus-putus), gambar manakah yang merupakan hasil pencerminannya?",
      svg: stimSvg,
      options: built.options,
      optionSvgs: built.optionSvgs,
      answer: built.answer,
      explanation: isVertMirror
        ? `Aturan cermin tegak (vertikal):\n• Sisi KIRI dan KANAN saling bertukar posisi, sedangkan ATAS dan BAWAH tetap sama.\n• Bagian yang paling dekat dengan garis cermin akan tetap paling dekat dengan garis cermin pada bayangannya.`
        : `Aturan cermin mendatar (horizontal):\n• Sisi ATAS dan BAWAH saling bertukar posisi, sedangkan KIRI dan KANAN tetap sama.\n• Bagian yang paling dekat dengan garis cermin di bawah akan berada paling dekat di sisi atas bayangannya.`,
      tip: isVertMirror
        ? "Trik cermin tegak: fokus pada titik biru — posisi atas/bawahnya TIDAK berubah, hanya pindah sisi kiri ↔ kanan!"
        : "Trik cermin mendatar: fokus pada titik biru — posisi kiri/kanannya TIDAK berubah, hanya pindah atas ↔ bawah!"
    };
  }

  function generatePotensiBatch(count = 30) {
    const generators = [
      genDeretAngka,
      genAritmetika,
      genLogika,
      genKetelitianDanVerbal,
      genFiguralSvg
    ];
    const result = [];
    for (let i = 0; i < count; i++) {
      // Distribusi seimbang: tiap 5 soal mencakup semua tipe (Numerik, Aritmetika, Logika, Ketelitian/Verbal, Figural SVG)
      const fn = generators[i % generators.length];
      const item = fn();
      item.moduleId = "potensi_gen";
      item.moduleTitle = "Potensi Variasi Baru";
      item.isGenerated = true;
      result.push(item);
    }
    return shuffle(result);
  }

  return {
    generatePotensiBatch,
    genDeretAngka,
    genAritmetika,
    genLogika,
    genKetelitianDanVerbal,
    genFiguralSvg
  };
})();
