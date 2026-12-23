window.PROASN_DATA = window.PROASN_DATA || {};
window.PROASN_DATA.potensi = [
  {
    "id": "POT-01",
    "subtopic": "Intelektual — Silogisme",
    "question": "Semua Pranata Komputer yang bertugas di pusat data wajib memiliki sertifikat keamanan informasi. Sebagian pegawai di Bidang Infrastruktur TI adalah Pranata Komputer yang bertugas di pusat data. Kesimpulan yang paling tepat adalah...",
    "options": [
      "Sebagian pegawai Bidang Infrastruktur TI wajib memiliki sertifikat keamanan informasi.",
      "Semua pemilik sertifikat keamanan informasi dipastikan pegawai di Bidang Infrastruktur TI.",
      "Sebagian Pranata Komputer pusat data tidak wajib memiliki sertifikat keamanan informasi.",
      "Seluruh pegawai di Bidang Infrastruktur TI diwajibkan memiliki sertifikat keamanan informasi."
    ],
    "answer": 0,
    "explanation": "Cara membacanya pelan-pelan:\n• Aturan 1: SEMUA Pranata Komputer pusat data wajib punya sertifikat.\n• Aturan 2: Hanya SEBAGIAN pegawai Bidang Infrastruktur TI yang merupakan Pranata Komputer pusat data.\n• Jadi, yang pasti wajib punya sertifikat hanyalah SEBAGIAN pegawai Bidang Infrastruktur TI (bukan semuanya).",
    "tip": "Kalau satu kalimat pakai kata 'semua' dan kalimat lainnya pakai kata 'sebagian', kesimpulannya hampir pasti pakai kata 'sebagian'."
  },
  {
    "id": "POT-02",
    "subtopic": "Intelektual — Implikasi & Modus Tollens",
    "question": "Jika server utama mengalami gangguan, maka layanan portal publik tidak dapat diakses. Jika layanan portal publik tidak dapat diakses, maka tim helpdesk akan menerima banyak tiket laporan. Hari ini tim helpdesk tidak menerima banyak tiket laporan. Kesimpulan yang sah adalah...",
    "options": [
      "Server utama tidak mengalami gangguan.",
      "Tim helpdesk sedang tidak aktif memantau sistem.",
      "Server utama mengalami gangguan, tetapi layanan portal tetap berjalan.",
      "Layanan portal publik tidak dapat diakses karena pemeliharaan rutin."
    ],
    "answer": 0,
    "explanation": "Ikuti alur sebab-akibatnya:\n• Server gangguan → portal mati → helpdesk kebanjiran tiket.\n• Fakta hari ini: helpdesk TIDAK kebanjiran tiket.\n• Karena akibat akhirnya tidak terjadi, berarti penyebab awalnya juga TIDAK terjadi — server utama tidak mengalami gangguan.",
    "tip": "Rumus gampang: kalau A pasti bikin B terjadi, tapi B tidak terjadi, berarti A juga tidak terjadi."
  },
  {
    "id": "POT-03",
    "subtopic": "Intelektual — Ekuivalensi Logika",
    "question": "Pernyataan 'Jika anggaran disetujui, maka pembaruan sistem dilaksanakan pada triwulan kedua' ekuivalen (setara secara logika) dengan pernyataan...",
    "options": [
      "Jika pembaruan sistem dilaksanakan pada triwulan kedua, maka anggaran pasti disetujui.",
      "Anggaran sudah disetujui sehingga pembaruan sistem langsung dilaksanakan pada triwulan kedua.",
      "Jika pembaruan sistem tidak dilaksanakan pada triwulan kedua, anggaran tidak disetujui.",
      "Jika anggaran tidak disetujui, maka pembaruan sistem tidak dilaksanakan pada triwulan kedua."
    ],
    "answer": 2,
    "explanation": "Cari kalimat yang maknanya 100% sama (dibalik sekaligus dinegasikan):\n• Kalimat asli: 'Jika anggaran disetujui → pembaruan jalan di triwulan II'.\n• Artinya, kalau pembaruan TIDAK jalan di triwulan II, pasti anggarannya TIDAK disetujui.\n• Hati-hati: 'Jika anggaran tidak disetujui → pembaruan tidak jalan' belum tentu sama secara logika karena bisa saja pembaruan jalan dari sumber lain.",
    "tip": "Untuk mencari kalimat setara dari 'Jika A maka B', balik posisinya dan tambahkan kata 'tidak': 'Jika TIDAK B, maka TIDAK A'."
  },
  {
    "id": "POT-04",
    "subtopic": "Intelektual — Penalaran Analitis (Urutan)",
    "question": "Lima aplikasi dinas (A, B, C, D, E) akan diaudit keamanannya secara berurutan dari Senin sampai Jumat. Aplikasi C harus diaudit tepat sebelum E. Aplikasi A diaudit lebih awal daripada C. Aplikasi D diaudit pada hari pertama (Senin), dan B diaudit pada hari terakhir (Jumat). Aplikasi manakah yang diaudit pada hari ketiga (Rabu)?",
    "options": [
      "Aplikasi B",
      "Aplikasi C",
      "Aplikasi A",
      "Aplikasi E"
    ],
    "answer": 1,
    "explanation": "Susun 5 kotak hari (Senin s.d. Jumat) lalu isi yang sudah pasti dulu:\n• Senin (1) = D, Jumat (5) = B.\n• Sisa 3 hari di tengah: Selasa (2), Rabu (3), Kamis (4) untuk A, C, dan E.\n• Karena C tepat sebelum E (harus nempel: C–E) dan A lebih awal dari C, urutan satu-satunya adalah: D – A – C – E – B.\n• Jadi hari ketiga (Rabu) adalah Aplikasi C.",
    "tip": "Selalu isi posisi yang sudah pasti dulu di kertas buram, lalu masukkan pasangan yang harus bersebelahan (C–E)."
  },
  {
    "id": "POT-05",
    "subtopic": "Intelektual — Penalaran Analitis (Pengelompokan)",
    "question": "Seorang koordinator membentuk tim piket beranggotakan 3 orang dari 5 pegawai: Rina, Budi, Citra, Doni, dan Eko. Syaratnya: (1) Jika Rina dipilih, Budi harus dipilih. (2) Doni dan Eko tidak boleh berada dalam tim yang sama. (3) Citra harus selalu dipilih. Manakah komposisi tim yang TIDAK memenuhi syarat?",
    "options": [
      "Citra, Budi, Eko",
      "Citra, Rina, Doni",
      "Citra, Rina, Budi",
      "Citra, Budi, Doni"
    ],
    "answer": 1,
    "explanation": "Cek cepat satu per satu opsi terhadap 3 syarat:\n• Syarat 1: Kalau ada Rina, WAJIB ada Budi.\n• Di pilihan 'Citra, Rina, Doni', ada Rina tetapi tidak ada Budi — langsung melanggar syarat 1!\n• Pilihan lainnya aman memenuhi ketiga syarat.",
    "tip": "Kalau soal menanyakan 'yang TIDAK memenuhi syarat', cukup uji syarat yang paling singkat dulu ke tiap pilihan jawaban."
  },
  {
    "id": "POT-06",
    "subtopic": "Intelektual — Verbal (Analogi)",
    "question": "ENKRIPSI : KEAMANAN DATA = ... : ...",
    "options": [
      "ARSIP BERKAS : LEMARI BESI",
      "KODE PROGRAM : PEMROGRAM WEB",
      "LAPORAN KINERJA : RUANG RAPAT",
      "IMUNISASI : KEKEBALAN TUBUH"
    ],
    "answer": 3,
    "explanation": "Buat kalimat penghubung yang sederhana:\n• 'ENKRIPSI dilakukan agar KEAMANAN DATA meningkat.'\n• Terapkan kalimat yang sama: 'IMUNISASI dilakukan agar KEKEBALAN TUBUH meningkat.'\n• Pasangan lain (seperti Arsip–Lemari adalah tempat penyimpanan, bukan proses perlindungan).",
    "tip": "Ubah dua kata soal menjadi satu kalimat aktif sederhana, lalu coba masukkan pilihan jawaban ke kalimat yang persis sama."
  },
  {
    "id": "POT-07",
    "subtopic": "Intelektual — Verbal (Analogi)",
    "question": "REGULASI : KEPATUHAN = KURIKULUM : ...",
    "options": [
      "PEMBELAJARAN",
      "GURU",
      "SEKOLAH",
      "UJIAN"
    ],
    "answer": 0,
    "explanation": "Cari hubungan fungsinya:\n• 'REGULASI adalah pedoman untuk menjalankan KEPATUHAN.'\n• 'KURIKULUM adalah pedoman untuk menjalankan PEMBELAJARAN.'\n• Sekolah itu tempatnya, Guru itu orangnya, sedangkan Pembelajaran adalah proses yang sejajar dengan Kepatuhan.",
    "tip": "Samakan jenis katanya: kalau kata kedua adalah proses/kegiatan (Kepatuhan), jawabannya juga harus proses/kegiatan (Pembelajaran)."
  },
  {
    "id": "POT-08",
    "subtopic": "Intelektual — Pemahaman Bacaan",
    "question": "Bacalah teks berikut: 'Integrasi data antarinstansi sering terhambat bukan karena ketiadaan infrastruktur teknologi, melainkan karena ego sektoral dan perbedaan standar format data. Tanpa tata kelola data yang disepakati bersama, investasi perangkat keras bernilai besar tidak akan menghasilkan layanan publik yang terpadu.' Gagasan utama paragraf tersebut adalah...",
    "options": [
      "Integrasi data ditentukan oleh tata kelola dan standar bersama, bukan sekadar teknologi.",
      "Investasi perangkat keras harus dihentikan sementara hingga seluruh aplikasi selesai dibuat.",
      "Layanan publik terpadu hanya bisa dicapai dengan mengganti seluruh perangkat lunak instansi.",
      "Infrastruktur teknologi di berbagai instansi masih terlalu lemah untuk integrasi."
    ],
    "answer": 0,
    "explanation": "Inti pesan paragraf tersebut sangat jelas:\n• Kalimat 1: Masalah integrasi bukan kurang alat/server, tapi ego sektoral & beda format data.\n• Kalimat 2: Beli perangkat mahal pun percuma kalau tidak ada tata kelola data bersama.\n• Maka gagasan utamanya: keberhasilan integrasi ditentukan oleh tata kelola & standar bersama, bukan sekadar teknologi.",
    "tip": "Curigai pilihan yang terlalu ekstrem seperti 'harus dihentikan' atau 'hanya bisa' — biasanya itu pengecoh."
  },
  {
    "id": "POT-09",
    "subtopic": "Intelektual — Verbal (Kosakata Konteks)",
    "question": "Dalam dokumen perencanaan strategis instansi tertulis: 'Diperlukan langkah mitigasi yang komprehensif untuk mencegah redundansi aplikasi.' Makna kata 'redundansi' dalam kalimat tersebut paling dekat dengan...",
    "options": [
      "Kekurangan fitur utama pada sistem layanan",
      "Keterlambatan jadwal pengembangan sistem baru",
      "Kerentanan sistem terhadap serangan siber",
      "Pengulangan atau tumpang tindih berlebihan"
    ],
    "answer": 3,
    "explanation": "Pahami kata 'redundansi' dari konteks birokrasi/TI:\n• Redundansi artinya berulang-ulang atau tumpang tindih secara berlebihan.\n• Contoh nyatanya: banyak dinas membuat aplikasi baru sendiri-sendiri padahal fungsinya sama persis.",
    "tip": "Kalau lupa arti kata serapan, baca kalimat lengkapnya: 'mencegah ... aplikasi' membantu menebak maknanya."
  },
  {
    "id": "POT-10",
    "subtopic": "Intelektual — Deret Angka",
    "question": "Tentukan angka selanjutnya dari deret berikut: 4, 7, 13, 25, 49, ...",
    "options": [
      "99",
      "85",
      "97",
      "94"
    ],
    "answer": 2,
    "explanation": "Hitung jarak (selisih) antar angka yang berdekatan:\n• 4 ke 7 (+3)\n• 7 ke 13 (+6)\n• 13 ke 25 (+12)\n• 25 ke 49 (+24)\n• Selisihnya selalu dikali 2! Jadi selisih berikutnya +48 → 49 + 48 = 97.",
    "tip": "Langkah pertama soal deret: tulis selisih antar angka di atasnya. Biasanya polanya langsung kelihatan!"
  },
  {
    "id": "POT-11",
    "subtopic": "Intelektual — Deret Angka Bertingkat",
    "question": "Tentukan dua angka berikutnya dari deret: 3, 10, 6, 15, 12, 20, 24, ...",
    "options": [
      "25 dan 48",
      "25 dan 36",
      "28 dan 36",
      "30 dan 48"
    ],
    "answer": 0,
    "explanation": "Karena angkanya naik-turun, pisahkan jadi 2 barisan selang-seling:\n• Barisan posisi ganjil: 3 → 6 → 12 → 24 (selalu dikali 2) → angka selanjutnya 48.\n• Barisan posisi genap: 10 → 15 → 20 (selalu ditambah 5) → angka selanjutnya 25.\n• Karena setelah 24 adalah posisi genap dulu baru ganjil, dua angka berikutnya: 25 dan 48.",
    "tip": "Kalau deret angkanya naik-turun bergantian, langsung curigai pola lompat 1 angka (2 barisan digabung)."
  },
  {
    "id": "POT-12",
    "subtopic": "Intelektual — Numerik (Persentase)",
    "question": "Realisasi serapan anggaran pemeliharaan jaringan pada triwulan III mencapai Rp180.000.000, yang merupakan 75% dari total pagu tahunan. Berapakah sisa anggaran yang belum terserap?",
    "options": [
      "Rp240.000.000",
      "Rp75.000.000",
      "Rp45.000.000",
      "Rp60.000.000"
    ],
    "answer": 3,
    "explanation": "Hitung pelan tanpa perlu rumus ribet:\n• 75% (3 bagian dari 4) = Rp180 juta.\n• Berarti 1 bagiannya (25%, yaitu SISA anggaran) = Rp180 juta ÷ 3 = Rp60 juta.\n• Total pagu setahun memang Rp240 juta, tapi soal menanyakan SISANYA, bukan totalnya.",
    "tip": "Garis bawahi kata terakhir di soal! Banyak peserta terjebak menjawab total (Rp240 juta) padahal yang ditanya sisa (Rp60 juta)."
  },
  {
    "id": "POT-13",
    "subtopic": "Intelektual — Perbandingan Berbalik Nilai",
    "question": "Sebanyak 4 Pranata Komputer dapat menyelesaikan migrasi database dalam waktu 12 hari. Jika pimpinan meminta pekerjaan selesai dalam 8 hari dengan beban kerja yang sama, berapa orang tambahan yang dibutuhkan?",
    "options": [
      "6 orang",
      "8 orang",
      "3 orang",
      "2 orang"
    ],
    "answer": 3,
    "explanation": "Makin cepat waktunya, makin banyak orang yang dibutuhkan:\n• Total beban kerja = 4 orang × 12 hari = 48 orang-hari.\n• Supaya selesai dalam 8 hari, butuh = 48 ÷ 8 = 6 orang.\n• Karena sudah ada 4 orang, TAMBAHAN yang dibutuhkan = 6 − 4 = 2 orang.",
    "tip": "Waspadai kata 'tambahan'! Jangan langsung klik 6 orang sebelum dikurangi jumlah pegawai yang sudah ada."
  },
  {
    "id": "POT-14",
    "subtopic": "Intelektual — Rata-rata Gabungan",
    "question": "Rata-rata waktu penyelesaian tiket gangguan TI dari 5 teknisi adalah 24 menit. Setelah 1 teknisi senior bergabung, rata-rata waktu penyelesaian menjadi 22 menit. Berapa menit rata-rata waktu penyelesaian teknisi senior tersebut?",
    "options": [
      "16 menit",
      "14 menit",
      "12 menit",
      "10 menit"
    ],
    "answer": 2,
    "explanation": "Bandingkan total menit sebelum dan sesudah teknisi senior masuk:\n• Total waktu 5 teknisi = 5 × 24 menit = 120 menit.\n• Total waktu 6 teknisi = 6 × 22 menit = 132 menit.\n• Selisihnya itulah waktu si teknisi senior: 132 − 120 = 12 menit.",
    "tip": "Cara kilat: 5 orang lama rata-ratanya turun 2 menit (total turun 10 menit), berarti orang baru lebih cepat 10 menit dari rata-rata baru: 22 − 10 = 12 menit."
  },
  {
    "id": "POT-15",
    "subtopic": "Intelektual — Numerik (Kecepatan & Satuan)",
    "question": "Sebuah file cadangan (backup) berukuran 1,8 GB akan diunggah melalui jaringan dengan kecepatan stabil 15 MB per detik. Dengan asumsi 1 GB = 1.000 MB, berapa menit waktu yang dibutuhkan?",
    "options": [
      "1,5 menit",
      "2,5 menit",
      "2 menit",
      "3 menit"
    ],
    "answer": 2,
    "explanation": "Samakan dulu satuannya biar tidak bingung nol:\n• Ukuran file = 1,8 GB × 1.000 = 1.800 MB.\n• Waktu unggah = 1.800 MB ÷ 15 MB/detik = 120 detik.\n• Ubah ke menit: 120 detik ÷ 60 = 2 menit.",
    "tip": "Selalu ubah GB ke MB dan detik ke menit di langkah paling awal agar hitungan bersih."
  },
  {
    "id": "POT-16",
    "subtopic": "Problem Solving — Analisis Akar Masalah",
    "question": "Dalam 3 bulan terakhir, jumlah keluhan layanan daring instansi naik 40%, sementara jumlah pengguna baru hanya naik 5%. Data log menunjukkan 80% keluhan berasal dari kegagalan unggah dokumen di atas 2 MB pada jam sibuk (09.00–11.00). Langkah analisis lanjutan yang paling tepat adalah...",
    "options": [
      "Menambah jam operasional loket layanan tatap muka untuk menampung pemohon yang gagal unggah.",
      "Membatasi kuota pendaftar layanan baru setiap hari agar beban akses situs tidak meningkat.",
      "Mengganti seluruh tampilan antarmuka situs web instansi agar lebih modern dan mudah dipahami.",
      "Memeriksa batas ukuran unggah, timeout server, dan beban trafik pada pukul 09.00–11.00."
    ],
    "answer": 3,
    "explanation": "Cocokkan tindakan dengan petunjuk data di soal:\n• Data menunjukkan 80% keluhan khusus terjadi saat unggah file >2 MB di jam sibuk (09.00–11.00).\n• Jadi langkah paling masuk akal adalah mengecek batas ukuran unggah, timeout server, dan beban trafik di jam tersebut.\n• Mengganti desain web atau membatasi pendaftar tidak menyentuh akar penyebabnya.",
    "tip": "Di soal analisis kasus, jawaban benar selalu langsung menembak angka/bukti yang disebut dalam soal."
  },
  {
    "id": "POT-17",
    "subtopic": "Intelektual — Negasi (Hukum De Morgan)",
    "question": "Ingkaran (negasi) yang tepat dari pernyataan 'Semua ASN mengikuti sosialisasi SPBE dan mengisi kuesioner evaluasi' adalah...",
    "options": [
      "Tidak ada ASN yang mengikuti sosialisasi SPBE atau mengisi kuesioner evaluasi.",
      "Semua ASN tidak mengikuti sosialisasi SPBE dan tidak mengisi kuesioner evaluasi.",
      "Ada ASN yang tidak mengikuti sosialisasi SPBE atau tidak mengisi kuesioner evaluasi.",
      "Sebagian ASN mengikuti sosialisasi SPBE tetapi tidak mengisi kuesioner evaluasi."
    ],
    "answer": 2,
    "explanation": "Untuk mencari lawan (ingkaran) dari kalimat 'Semua A dan B':\n• Lawan dari 'Semua ASN...' adalah 'Ada ASN yang tidak...'.\n• Lawan dari kata 'DAN' adalah 'ATAU' (cukup salah satu saja tidak dikerjakan, kalimat awal sudah gugur).\n• Jadi lawannya: 'Ada ASN yang tidak mengikuti sosialisasi SPBE ATAU tidak mengisi kuesioner.'",
    "tip": "Ingat 2 perubahan wajib saat mencari ingkaran: 'Semua' → 'Ada yang tidak', dan 'DAN' → 'ATAU'."
  },
  {
    "id": "POT-18",
    "subtopic": "Intelektual — Numerik (Peluang)",
    "question": "Dalam sebuah kotak terdapat 6 kabel LAN berwarna biru dan 4 kabel LAN berwarna kuning. Jika seorang teknisi mengambil 1 kabel secara acak, berapakah persentase peluang terambilnya kabel berwarna kuning?",
    "options": [
      "40%",
      "60%",
      "66,7%",
      "25%"
    ],
    "answer": 0,
    "explanation": "Hitung perbandingan bagian kuning terhadap semua kabel:\n• Total kabel di kotak = 6 biru + 4 kuning = 10 kabel.\n• Peluang terambil kuning = 4 dari 10 = 4/10 = 40%.",
    "tip": "Peluang dalam persen = (jumlah yang dicari ÷ jumlah total semua benda) × 100%."
  },
  {
    "id": "POT-19",
    "subtopic": "Intelektual — Analitis Perbandingan",
    "question": "Kecepatan proses server A lebih tinggi daripada server B, tetapi lebih rendah daripada server C. Server D lebih cepat daripada server B, namun tidak lebih cepat daripada server A. Urutan server dari yang PALING CEPAT ke paling lambat adalah...",
    "options": [
      "C - A - B - D",
      "C - D - A - B",
      "C - A - D - B",
      "A - C - D - B"
    ],
    "answer": 2,
    "explanation": "Susun urutannya dari yang paling cepat ke paling lambat:\n• Kalimat 1: C lebih cepat dari A, dan A lebih cepat dari B (C → A → B).\n• Kalimat 2: D lebih cepat dari B, tapi kalah cepat dari A (berarti D diselipkan di antara A dan B).\n• Urutan lengkapnya: C – A – D – B.",
    "tip": "Tulis hurufnya berjejer dari kiri (tercepat) ke kanan (terlambat) di kertas buram, lalu selipkan huruf baru satu per satu."
  },
  {
    "id": "POT-20",
    "subtopic": "Intelektual — Logika Bersyarat (DAN vs ATAU)",
    "question": "Suatu unit kerja menetapkan bahwa rapat koordinasi hanya dilaksanakan jika minimal dua dari tiga kepala seksi hadir dan notulen rapat sebelumnya telah selesai. Hari ini, ketiga kepala seksi hadir, tetapi notulen rapat sebelumnya belum selesai. Kesimpulan yang benar adalah...",
    "options": [
      "Rapat koordinasi tetap dilaksanakan karena seluruh kepala seksi hadir.",
      "Tidak dapat ditarik kesimpulan.",
      "Rapat koordinasi dilaksanakan dengan syarat notulen dikerjakan sambil rapat.",
      "Rapat koordinasi tidak dilaksanakan."
    ],
    "answer": 3,
    "explanation": "Perhatikan kata penghubung syaratnya:\n• Rapat hanya jalan jika (1) minimal 2 kepala seksi hadir DAN (2) notulen sebelumnya selesai.\n• Karena pakai kata 'DAN', DUA-DUANYA wajib terpenuhi.\n• Hari ini notulen belum selesai, jadi syarat tidak lengkap → rapat tidak dilaksanakan.",
    "tip": "Patuhi aturan tertulis di soal secara ketat: syarat 'DAN' berarti wajib lengkap 100%, tidak bisa ditawar."
  },
  {
    "id": "POT-21",
    "subtopic": "Intelektual — Deret Huruf",
    "question": "Tentukan dua huruf selanjutnya dari pola berikut: B, D, G, K, P, ...",
    "options": [
      "V dan C",
      "V dan B",
      "W dan D",
      "U dan B"
    ],
    "answer": 0,
    "explanation": "Ubah huruf menjadi urutan angka (A=1, B=2, ..., Z=26):\n• B(2), D(4), G(7), K(11), P(16).\n• Jaraknya selalu bertambah 1: +2, +3, +4, +5.\n• Berikutnya +6 → 16 + 6 = 22 (huruf V).\n• Lalu +7 → 22 + 7 = 29; karena huruf cuma sampai 26, kembali ke awal: 29 − 26 = 3 (huruf C). Jadi V dan C.",
    "tip": "Hafalkan patokan huruf kelipatan 5: E=5, J=10, O=15, T=20, Y=25 (EJOTY) supaya tidak perlu menghitung A–Z dari awal!"
  },
  {
    "id": "POT-22",
    "subtopic": "Intelektual — Interpretasi Tabel & Rasio",
    "question": "Unit A menyelesaikan 90 dari 120 permohonan tepat waktu. Unit B menyelesaikan 120 dari 150 permohonan tepat waktu. Unit C menyelesaikan 64 dari 80 permohonan tepat waktu. Unit D menyelesaikan 150 dari 200 permohonan tepat waktu. Pernyataan yang BENAR adalah...",
    "options": [
      "Persentase ketepatan waktu Unit A lebih tinggi daripada Unit D.",
      "Unit B dan Unit C mencatat persentase ketepatan waktu sama tinggi (80%).",
      "Unit C memiliki persentase ketepatan waktu terendah dari keempat unit.",
      "Unit D meraih persentase ketepatan waktu tertinggi dari keempat unit."
    ],
    "answer": 1,
    "explanation": "Hitung persentase tiap unit dengan cara disederhanakan dulu:\n• Unit A: 90/120 = 3/4 = 75%\n• Unit B: 120/150 = 4/5 = 80%\n• Unit C: 64/80 = 8/10 = 80%\n• Unit D: 150/200 = 3/4 = 75%\n• Terlihat jelas: Unit B dan Unit C sama-sama 80% (paling tinggi).",
    "tip": "Coret angka nol di belakang dan bagi dengan angka sederhana supaya persentase langsung ketemu tanpa kalkulator."
  },
  {
    "id": "POT-23",
    "subtopic": "Intelektual — Silogisme Kategoris",
    "question": "Tidak ada dokumen rahasia yang boleh disimpan di komputer umum. Semua laporan audit keamanan sistem adalah dokumen rahasia. Kesimpulan yang paling tepat adalah...",
    "options": [
      "Sebagian komputer umum menyimpan dokumen rahasia.",
      "Semua dokumen yang tidak disimpan di komputer umum adalah laporan audit keamanan sistem.",
      "Tidak ada laporan audit keamanan sistem yang boleh disimpan di komputer umum.",
      "Sebagian laporan audit keamanan sistem boleh disimpan di komputer umum dengan izin."
    ],
    "answer": 2,
    "explanation": "Pahami dua kalimat ini seperti lingkaran:\n• Semua laporan audit termasuk dokumen rahasia.\n• Dokumen rahasia sama sekali TIDAK boleh disimpan di komputer umum.\n• Artinya, TIDAK ADA satu pun laporan audit yang boleh disimpan di komputer umum.",
    "tip": "Kalau A ada di dalam B, dan B dilarang masuk C, maka A otomatis juga 100% dilarang masuk C."
  },
  {
    "id": "POT-24",
    "subtopic": "Intelektual — Numerik (Perubahan Persentase)",
    "question": "Jumlah pengguna aktif portal layanan naik 20% pada bulan Februari dibanding Januari, lalu turun 20% pada bulan Maret dibanding Februari. Dibandingkan bulan Januari, jumlah pengguna aktif bulan Maret adalah...",
    "options": [
      "Turun 4% dari bulan Januari.",
      "Turun 10% dari bulan Januari.",
      "Naik 4% dari bulan Januari.",
      "Sama persis dengan bulan Januari."
    ],
    "answer": 0,
    "explanation": "Pakai angka permisalan 100 biar super gampang:\n• Januari = 100 orang.\n• Februari naik 20% → 100 + 20 = 120 orang.\n• Maret turun 20% dari 120 (20% × 120 = 24) → 120 − 24 = 96 orang.\n• Dibanding Januari (100), angka 96 berarti TURUN 4%.",
    "tip": "Trik cepat: naik x% lalu turun x% TIDAK kembali ke awal, tapi selalu TURUN sebesar (x/10)² %. Kalau 20%, turun 2² = 4%!"
  },
  {
    "id": "POT-25",
    "subtopic": "Intelektual — Analitis (Posisi Meja Bundar)",
    "question": "Enam pegawai (A, B, C, D, E, F) duduk mengelilingi meja rapat melingkar. A duduk tepat berhadapan dengan D. B duduk di sebelah kanan A. C duduk tepat di antara B dan D. Jika E duduk di sebelah kiri A, siapa yang duduk tepat berhadapan dengan B?",
    "options": [
      "E",
      "F",
      "C",
      "D"
    ],
    "answer": 1,
    "explanation": "Bayangkan meja bundar seperti jam dengan 6 kursi (1 sampai 6):\n• Taruh A di kursi 1 → D tepat di seberangnya di kursi 4.\n• B di kanan A (kursi 2) → C di antara B dan D (kursi 3).\n• E di kiri A (kursi 6) → sisa 1 kursi kosong di kursi 5 untuk F.\n• Pasangan berhadapan di 6 kursi adalah (1–4: A–D), (2–5: B–F), (3–6: C–E). Jadi yang berhadapan dengan B adalah F.",
    "tip": "Untuk meja bundar 6 orang, gambar angka 1–6 melingkar: orang yang berhadapan selalu berselisih 3 (1↔4, 2↔5, 3↔6)."
  },
  {
    "id": "POT-26",
    "subtopic": "Intelektual — Numerik (Kerja Bersama)",
    "question": "Server cadangan A dapat memproses sinkronisasi data penuh dalam 6 jam, sedangkan server B dalam 3 jam. Jika kedua server bekerja bersama secara paralel untuk satu paket sinkronisasi yang sama, berapa lama waktu yang dibutuhkan?",
    "options": [
      "4,5 jam",
      "1,5 jam",
      "9 jam",
      "2 jam"
    ],
    "answer": 3,
    "explanation": "Gunakan rumus super cepat untuk 2 mesin/orang bekerja bersama:\n• Rumus: (Waktu A × Waktu B) ÷ (Waktu A + Waktu B)\n• Hitung: (6 × 3) ÷ (6 + 3) = 18 ÷ 9 = 2 jam.\n• Cek logika: kalau dikerjakan berdua pasti lebih cepat dari server tercepat (< 3 jam), dan 2 jam masuk akal!",
    "tip": "Hafalkan rumus kerja berdua: (A × B) / (A + B). Hemat banyak waktu saat ujian!"
  },
  {
    "id": "POT-27",
    "subtopic": "Intelektual — Penalaran Kritis (Evaluasi Argumen)",
    "question": "Sebuah laporan menyimpulkan: 'Sejak kantor menerapkan absensi berbasis wajah, angka keterlambatan turun 30%. Oleh karena itu, kinerja pelayanan publik instansi meningkat 30%.' Kelemahan logika utama dalam kesimpulan tersebut adalah...",
    "options": [
      "Menyamakan penurunan keterlambatan kehadiran langsung dengan peningkatan kinerja layanan publik.",
      "Penerapan absensi pengenalan wajah memerlukan biaya pengadaan serta pemeliharaan perangkat yang besar.",
      "Sebagian pegawai masih belum terbiasa menggunakan sistem pencatatan kehadiran berbasis biometrik.",
      "Penurunan angka keterlambatan sebesar 30% dianggap belum cukup signifikan untuk mengukur keberhasilan."
    ],
    "answer": 0,
    "explanation": "Cari letak lompatan logikanya:\n• Fakta di soal: absensi wajah menurunkan keterlambatan 30% (ini soal disiplin jam datang).\n• Kesimpulan laporan: kinerja pelayanan publik ikut naik 30%.\n• Ini keliru karena datang tepat waktu belum otomatis berarti kualitas pelayanan naik dengan persentase yang sama tanpa ada bukti pengukurannya.",
    "tip": "Di soal berpikir kritis, waspadai kalimat yang menyamakan 'datang tepat waktu / input' langsung dengan 'hasil kerja naik / outcome'."
  },
  {
    "id": "POT-28",
    "subtopic": "Intelektual — Analogi Hubungan",
    "question": "BOTTLENECK : KELANCARAN PROSES = ... : ...",
    "options": [
      "FILTER : KEJERNIHAN AIR",
      "KOROSI : KEKUATAN LOGAM",
      "KOMPAS : ARAH MATA ANGIN",
      "KATALIS : KECEPATAN REAKSI"
    ],
    "answer": 1,
    "explanation": "Perhatikan sifat hubungannya (merusak/menghambat vs membantu):\n• BOTTLENECK (penyumbatan) MERUSAK/MENGHAMBAT kelancaran proses.\n• Hubungan yang sama-sama bersifat merusak adalah KOROSI (karat) MERUSAK kekuatan logam.\n• Pilihan lain (katalis, kompas, filter) semuanya bersifat membantu, bukan menghambat.",
    "tip": "Kalau bingung di soal analogi, cek dulu: apakah kata kiri membantu atau merusak kata kanan?"
  },
  {
    "id": "POT-29",
    "subtopic": "Intelektual — Numerik (Pola Aritmetika)",
    "question": "Seorang analis mengarsipkan 12 dokumen pada hari pertama, 16 dokumen pada hari kedua, 20 dokumen pada hari ketiga, dan seterusnya bertambah tetap 4 dokumen setiap hari. Berapa total dokumen yang diarsipkan selama 5 hari pertama?",
    "options": [
      "110 dokumen",
      "90 dokumen",
      "100 dokumen",
      "80 dokumen"
    ],
    "answer": 2,
    "explanation": "Tulis jumlah dokumen selama 5 hari (bertambah 4 tiap hari):\n• Hari 1 = 12, Hari 2 = 16, Hari 3 = 20, Hari 4 = 24, Hari 5 = 28.\n• Cara cepat menjumlahkan 5 angka berjarak sama: ambil angka tengahnya (20) lalu kalikan 5 → 20 × 5 = 100 dokumen.",
    "tip": "Untuk menjumlahkan barisan berjarak tetap yang jumlah harinya ganjil, cukup kalikan (angka tengah × jumlah hari)."
  },
  {
    "id": "POT-30",
    "subtopic": "Intelektual — Logika Silogisme Lanjutan",
    "question": "Semua peserta ProASN yang lulus verifikasi berkas mendapatkan kartu ujian. Tidak semua penerima kartu ujian hadir tepat waktu pada sesi pertama. Kesimpulan yang paling tepat adalah...",
    "options": [
      "Semua penerima kartu ujian ProASN pasti sudah lulus verifikasi berkas dan hadir tepat waktu.",
      "Semua peserta yang hadir tepat waktu pada sesi pertama belum lulus tahap verifikasi berkas.",
      "Sebagian peserta yang lulus verifikasi berkas tidak hadir tepat waktu pada sesi pertama.",
      "Tidak ada peserta ProASN lulus verifikasi berkas yang hadir tepat waktu pada sesi pertama."
    ],
    "answer": 2,
    "explanation": "Terjemahkan frasa 'Tidak semua' ke bahasa sehari-hari:\n• 'Tidak semua penerima kartu ujian hadir tepat waktu' artinya 'SEBAGIAN penerima kartu ujian TIDAK hadir tepat waktu'.\n• Karena peserta yang lulus verifikasi adalah penerima kartu ujian, maka kesimpulan paling tepat: sebagian peserta yang lulus verifikasi berkas tidak hadir tepat waktu pada sesi pertama.",
    "tip": "Ingat padanan baku ini: 'Tidak semua X itu Y' artinya sama dengan 'Sebagian X bukan Y'."
  },
  {
    "id": "POT-31",
    "subtopic": "Berpikir Kritis & Strategis (Aspek Potensi BKN)",
    "question": "Instansi Anda mengusulkan pembangunan 4 aplikasi terpisah untuk 4 bidang berbeda demi mengejar serapan anggaran akhir tahun, padahal 70% data dan alurnya saling tumpang tindih. Sebagai staf yang diminta memberi telaah awal, sikap berpikir kritis & strategis yang paling tepat adalah...",
    "options": [
      "Menyetujui usulan empat aplikasi tersebut karena capaian serapan anggaran akhir tahun menjadi indikator utama kinerja unit.",
      "Menelaah risiko data ganda dan biaya pemeliharaan, lalu mengusulkan satu platform bermodul sesuai arah SPBE.",
      "Menolak seluruh rencana pengadaan aplikasi secara tegas tanpa menyiapkan rancangan alternatif karena berisiko mubazir.",
      "Membangun empat aplikasi terpisah terlebih dahulu agar target tahunan tercapai, lalu mengintegrasikannya di tahun berikutnya."
    ],
    "answer": 1,
    "scores": [
      1,
      4,
      2,
      2
    ],
    "explanation": "Kenapa pilihan ini mencerminkan Berpikir Kritis & Strategis (Skor 4):\n• Anda tidak terjebak sekadar 'menghabiskan anggaran akhir tahun'.\n• Anda melihat dampak jangka panjang: 4 aplikasi terpisah bakal bikin data ganda dan biaya pemeliharaan bengkak.\n• Anda memberi solusi terpadu (1 platform dengan modul per bidang) yang selaras dengan kebijakan SPBE.",
    "tip": "Berpikir Kritis & Strategis = pikirkan dampak jangka panjang + pakai data + beri solusi yang menyatukan, bukan sekadar asal jalan."
  },
  {
    "id": "POT-32",
    "subtopic": "Berpikir Kritis & Strategis (Aspek Potensi BKN)",
    "question": "Anda menemukan sebuah laporan survei kepuasan layanan digital menunjukkan skor 92% puas, namun Anda melihat jumlah responden hanya 15 orang yang semuanya pegawai internal, bukan masyarakat pengguna. Langkah berpikir kritis yang tepat adalah...",
    "options": [
      "Menyesuaikan skor laporan secara manual menjadi 70% agar angkanya tampak lebih realistis saat disajikan.",
      "Mengkaji ulang validitas sampel secara objektif dan mengusulkan survei lanjutan ke masyarakat pengguna layanan.",
      "Menarik draf laporan survei dari agenda rapat tanpa mencatat temuan metodologi untuk dibahas pimpinan.",
      "Langsung memublikasikan skor 92% tersebut sebagai bukti keberhasilan kinerja unit layanan digital tahun ini."
    ],
    "answer": 1,
    "scores": [
      1,
      4,
      2,
      1
    ],
    "explanation": "Kenapa survei skor 92% tidak boleh langsung dipublikasikan:\n• Respondennya cuma 15 orang dan semuanya pegawai internal — bukan masyarakat pengguna layanan!\n• Sikap kritis yang benar adalah menunjukkan kelemahan sampel tersebut secara objektif dan mengusulkan survei ulang yang melibatkan masyarakat secara representatif.",
    "tip": "Jangan langsung percaya angka bagus; selalu cek dari mana datanya berasal dan apakah sampelnya mewakili pengguna asli."
  },
  {
    "id": "POT-33",
    "subtopic": "Problem Solving (Aspek Potensi BKN)",
    "question": "Gangguan koneksi jaringan di lantai 3 terjadi berulang kali setiap Senin pagi selama satu bulan terakhir, dan selama ini teknisi hanya melakukan restart router sehingga masalah terulang terus. Pendekatan Problem Solving terbaik adalah...",
    "options": [
      "Mengimbau pegawai lantai 3 membatasi pemakaian internet setiap Senin pagi agar beban jaringan kantor tidak penuh.",
      "Membuat jadwal restart router otomatis setiap Senin pukul 07.30 sehingga gangguan bisa diredam tanpa tindakan manual.",
      "Menganalisis log trafik, kabel, IP, dan beban Senin pagi untuk mengatasi akar masalah lalu mencatat solusinya.",
      "Mengajukan penggantian seluruh perangkat router dan switch di lantai 3 tanpa perlu melakukan diagnosis lebih dulu."
    ],
    "answer": 2,
    "scores": [
      1,
      2,
      4,
      2
    ],
    "explanation": "Bandingkan solusi sementara vs solusi permanen:\n• Membuat jadwal restart otomatis setiap Senin hanya 'menambal gejala' tanpa tahu kenapa jaringan selalu bermasalah.\n• Pemecahan masalah terbaik (Skor 4) adalah memeriksa log trafik, kabel, IP, dan beban Senin pagi untuk menemukan akar penyebabnya, memperbaikinya permanen, lalu mencatatnya agar mudah ditangani ke depan.",
    "tip": "Di soal Problem Solving, selalu pilih tindakan yang mencari AKAR MASALAH dengan data, bukan sekadar tambal sulam."
  },
  {
    "id": "POT-34",
    "subtopic": "Problem Solving (Aspek Potensi BKN)",
    "question": "Dua hari menjelang peluncuran layanan daring, salah satu API pihak ketiga yang dipakai untuk verifikasi data mendadak tidak stabil. Langkah pemecahan masalah paling taktis adalah...",
    "options": [
      "Menunda peluncuran tanpa kepastian jadwal baru sampai pihak ketiga menjamin API kembali stabil sepenuhnya.",
      "Tetap meluncurkan layanan sesuai jadwal tanpa pemberitahuan resmi sambil berharap kendala API pulih dengan sendirinya.",
      "Melaporkan kegagalan sepenuhnya sebagai kesalahan pihak ketiga dalam rapat pimpinan agar tim Anda terbebas dari sorotan.",
      "Berkoordinasi dengan pihak ketiga, menyiapkan antrean verifikasi cadangan, lalu melapor opsi mitigasi ke pimpinan."
    ],
    "answer": 3,
    "scores": [
      2,
      1,
      1,
      4
    ],
    "explanation": "Cara menghadapi krisis teknis 2 hari sebelum peluncuran:\n• Jangan menunda tanpa batas dan jangan nekat rilis diam-diam tanpa persiapan.\n• Langkah terbaik: hubungi pihak ketiga untuk kepastian perbaikan, siapkan rencana cadangan (misalnya antrean verifikasi sementara), lalu laporkan pilihan risikonya secara jujur ke pimpinan.",
    "tip": "Rumus menghadapi krisis dekat deadline: Koordinasi + Siapkan Plan B + Lapor opsi ke pimpinan secara transparan."
  },
  {
    "id": "POT-35",
    "subtopic": "Kecerdasan Emosi (Aspek Potensi BKN)",
    "question": "Dalam rapat evaluasi yang dihadiri banyak bidang, hasil kerja modul Anda dikritik cukup tajam dengan nada tinggi oleh seorang pejabat dari bidang lain karena ada salah paham mengenai ruang lingkup fitur. Respons yang menunjukkan Kecerdasan Emosi tertinggi adalah...",
    "options": [
      "Langsung membantah dengan nada serupa sambil menunjukkan nota kesepakatan awal agar forum mengetahui kekeliruannya.",
      "Memilih diam sepanjang jalannya rapat evaluasi, lalu segera mengajukan permohonan pindah tim seusai pertemuan.",
      "Tetap tenang menyimak keberatannya, lalu mengklarifikasi ruang lingkup fitur dengan data dan menawarkan solusi bersama.",
      "Menyindir balik di hadapan forum bahwa bidang tersebut jarang membaca dokumen teknis yang sudah dibagikan sebelumnya."
    ],
    "answer": 2,
    "scores": [
      1,
      2,
      4,
      1
    ],
    "explanation": "Kenapa sikap ini menunjukkan Kecerdasan Emosi tertinggi:\n• Saat dikritik keras di depan umum, reaksi wajar memang ingin membela diri dengan nada tinggi — tapi itu justru bikin rapat memanas.\n• Dengan tetap tenang, mendengarkan dulu kekhawatiran pejabat tersebut, lalu meluruskan dengan data dan mengajak cari solusi bersama, masalah selesai tanpa merusak hubungan kerja.",
    "tip": "Urutan wajib saat diprovokasi/dikritik keras: Tenang dulu → Dengarkan → Klarifikasi pakai data → Ajak cari solusi."
  },
  {
    "id": "POT-36",
    "subtopic": "Kecerdasan Emosi (Aspek Potensi BKN)",
    "question": "Anda sedang mengalami kelelahan berat karena lembur dua hari berturut-turut menyelesaikan migrasi data, dan tiba-tiba seorang rekan datang meminta bantuan teknis sederhana berulang kali. Sikap Anda yang paling matang secara emosional adalah...",
    "options": [
      "Menarik napas sejenak agar tetap ramah, lalu membantu ringkas sambil memberi catatan langkah agar ia lebih mandiri.",
      "Tetap membantu menyelesaikan kendalanya secara cepat sambil menggerutu pelan agar ia menyadari kesibukan Anda.",
      "Menolak permintaannya dengan nada ketus karena Anda sangat lelah dan ia seharusnya mampu mempelajari panduan sendiri.",
      "Mengabaikan panggilannya di ruang kerja sambil berpura-pura sedang menerima telepon penting agar ia segera pergi."
    ],
    "answer": 0,
    "scores": [
      4,
      2,
      1,
      1
    ],
    "explanation": "Kecerdasan emosi berarti sadar saat diri sendiri sedang lelah dan tidak melampiaskannya ke orang lain:\n• Anda mengambil napas sebentar supaya nada bicara tetap ramah.\n• Anda membantu secara ringkas sekaligus memberi catatan langkah supaya lain kali rekan Anda bisa mandiri (jadi beban Anda juga berkurang di masa depan).",
    "tip": "Sadar sedang lelah + tahan emosi + bantu singkat sekaligus mengajari biar mandiri = jawaban skor tertinggi."
  },
  {
    "id": "POT-37",
    "subtopic": "Kesadaran Diri / Self-Awareness (Aspek Potensi BKN)",
    "question": "Atasan memberikan umpan balik bahwa analisis teknis Anda sangat kuat, tetapi presentasi lisan Anda sering terlalu cepat sehingga audiens non-TI sulit mengikuti. Sikap yang paling mencerminkan Kesadaran Diri (Self-Awareness) adalah...",
    "options": [
      "Menerima masukan secara terbuka, berlatih mengatur tempo bicara, dan meminta umpan balik rekan setelah sesi.",
      "Mengangguk setuju di hadapan atasan saat evaluasi, namun tetap mempertahankan gaya presentasi cepat seperti biasanya.",
      "Menghindari penugasan presentasi di masa mendatang dan meminta hanya ditempatkan pada peran teknis di balik layar.",
      "Menganggap kendala utama berasal dari audiens rapat yang kurang familier dengan istilah teknis layanan."
    ],
    "answer": 0,
    "scores": [
      4,
      1,
      2,
      1
    ],
    "explanation": "Tanda Kesadaran Diri (Self-Awareness) yang matang:\n• Anda tidak menyalahkan audiens dan tidak langsung menghindar dari tugas presentasi.\n• Anda menerima masukan atasan dengan lapang dada, mengakui tempo bicara perlu diperbaiki, lalu berlatih dan minta masukan rekan agar makin baik.",
    "tip": "Kalau menerima kritik kerja, jangan defensif dan jangan kabur — akui dengan jujur lalu tunjukkan langkah perbaikan konkret."
  },
  {
    "id": "POT-38",
    "subtopic": "Kesadaran Diri / Self-Awareness (Aspek Potensi BKN)",
    "question": "Anda menyadari bahwa diri Anda cenderung terlalu perfeksionis pada detail kode sehingga kadang hampir melewati tenggat waktu penyerahan dokumen laporan. Langkah pengelolaan diri terbaik adalah...",
    "options": [
      "Menurunkan standar kualitas pekerjaan secara drastis agar setiap dokumen laporan selalu selesai paling cepat.",
      "Menerapkan pembagian waktu (time-boxing) antara target utama dan penyempurnaan detail agar mutu dan tenggat terjaga.",
      "Mempertahankan kebiasaan kerja tersebut karena sikap perfeksionis menunjukkan dedikasi terhadap kualitas tinggi.",
      "Menunda pelaporan progres kepada ketua tim hingga seluruh bagian kode dan dokumen selesai secara sempurna."
    ],
    "answer": 1,
    "scores": [
      1,
      4,
      2,
      1
    ],
    "explanation": "Perfeksionis itu bagus untuk mutu, tapi berbahaya kalau membuat pekerjaan telat:\n• Solusi terbaik adalah membagi waktu secara terukur (time-boxing): pastikan fungsi utama selesai aman dulu sebelum batas waktu, baru sisa waktunya dipakai menyempurnakan detail.",
    "tip": "Sadar kelemahan pribadi saja belum cukup — tunjukkan cara praktis menyeimbangkan kualitas dan ketepatan waktu."
  },
  {
    "id": "POT-39",
    "subtopic": "Kemampuan Interpersonal (Aspek Potensi BKN)",
    "question": "Anda baru dipindahkan ke unit kerja baru yang pola komunikasinya masih kaku antar-subbagian. Untuk membangun hubungan kerja yang positif sejak bulan pertama, langkah interpersonal terbaik adalah...",
    "options": [
      "Langsung mengkritik pola komunikasi unit baru karena dianggap lebih lambat dibandingkan budaya kerja di unit lama.",
      "Proaktif memperkenalkan diri lintas subbagian, menyimak tantangan kerja mereka, dan menawarkan kolaborasi.",
      "Menunggu rekan subbagian lain menyapa lebih dahulu agar Anda dinilai menghormati senioritas di lingkungan baru.",
      "Membatasi pergaulan sehari-hari hanya bersama rekan satu angkatan atau sesama pegawai bidang TI."
    ],
    "answer": 1,
    "scores": [
      1,
      4,
      2,
      1
    ],
    "explanation": "Cara cepat beradaptasi di unit baru yang suasananya masih kaku:\n• Jangan pasif menunggu disapa dan jangan hanya berkumpul dengan sesama orang TI.\n• Mulailah ramah menyapa lintas subbagian, dengarkan tantangan kerja mereka, dan tawarkan bantuan sesuai keahlian Anda agar kepercayaan cepat terbangun.",
    "tip": "Kemampuan Interpersonal tinggi = inisiatif menyapa duluan + mau mendengar + bergaul lintas bidang tanpa menghakimi."
  },
  {
    "id": "POT-40",
    "subtopic": "Kemampuan Interpersonal (Aspek Potensi BKN)",
    "question": "Seorang rekan kerja yang biasanya ceria tampak murung selama beberapa hari dan pekerjaannya mulai melambat sehingga berisiko memengaruhi target tim. Tindakan interpersonal yang paling tepat adalah...",
    "options": [
      "Segera melaporkan penurunan tempo kerjanya kepada bagian kepegawaian agar segera ditindaklanjuti secara formal.",
      "Menanyakan langsung akar persoalan pribadinya di hadapan seluruh anggota tim saat rapat koordinasi harian berlangsung.",
      "Memilih tidak ikut campur karena suasana hati dan urusan pribadi rekan bukan merupakan tanggung jawab tim.",
      "Menyapanya secara pribadi dengan empati tanpa memaksa, lalu menawarkan bantuan koordinasi kerja bila diperlukan."
    ],
    "answer": 3,
    "scores": [
      2,
      1,
      1,
      4
    ],
    "explanation": "Saat melihat rekan kerja murung dan kinerjanya mulai turun:\n• Menanyakan masalah pribadinya di depan rapat akan membuatnya malu, sedangkan cuek saja berisiko ke target tim.\n• Pendekatan terbaik: ajak bicara empat mata secara hangat tanpa memaksa, sekaligus tawarkan bantuan ringan agar pekerjaannya tetap terjaga.",
    "tip": "Tunjukkan empati lewat obrolan pribadi (jaga privasi), tidak memaksa, dan tawarkan dukungan kerja nyata."
  },
  {
    "id": "POT-41",
    "subtopic": "Belajar Cepat / Learning Agility (Aspek Potensi BKN)",
    "question": "Instansi Anda tiba-tiba mendapat mandat mengadopsi standar keamanan informasi dan perangkat kerja baru dalam waktu 3 minggu, padahal belum ada pelatihan formal. Sikap yang mencerminkan Kemampuan Belajar Cepat (Learning Agility) adalah...",
    "options": [
      "Mengajukan permohonan pemindahan ke penugasan rutin lain yang alur kerjanya sudah Anda kuasai dengan baik.",
      "Mempelajari pedoman resmi dan praktik baik instansi lain, melakukan uji coba kecil, lalu mencatat poinnya bagi tim.",
      "Menunggu penyelenggaraan bimbingan teknis resmi dari instansi pembina sebelum mulai menerapkan perangkat baru.",
      "Tetap memakai prosedur lama sambil berharap tim auditor tidak memeriksa detail kepatuhan standar baru tersebut."
    ],
    "answer": 1,
    "scores": [
      1,
      4,
      1,
      1
    ],
    "explanation": "Belajar Cepat (Learning Agility) diuji saat ada aturan/alat baru yang waktunya mepet:\n• Jangan menunggu diklat formal baru bergerak.\n• Segera pelajari pedomannya mandiri, tiru praktik baik instansi lain, uji coba skala kecil dulu, dan catat poin pentingnya untuk tim.",
    "tip": "Kata kunci Belajar Cepat: proaktif belajar sendiri + berani uji coba kecil + cepat terapkan ke pekerjaan."
  },
  {
    "id": "POT-42",
    "subtopic": "Belajar Cepat / Learning Agility (Aspek Potensi BKN)",
    "question": "Prototipe fitur otomatisasi yang Anda rancang gagal saat diuji coba oleh pengguna karena alurnya masih membingungkan. Respons terbaik yang menunjukkan pola pikir bertumbuh (growth mindset) adalah...",
    "options": [
      "Menjadikan kegagalan sebagai umpan balik, memetakan kendala pengguna, lalu segera merevisi dan mengujinya ulang.",
      "Menyimpan hasil uji coba tersebut secara internal agar pimpinan tidak mengetahui kekurangan prototipe yang dibuat.",
      "Menghentikan pengembangan inisiatif otomatisasi karena merasa gagal dan khawatir mengecewakan tim pada uji berikutnya.",
      "Menyimpulkan bahwa para pengguna di instansi memang belum siap beradaptasi dengan inovasi sistem yang baru."
    ],
    "answer": 0,
    "scores": [
      4,
      1,
      1,
      1
    ],
    "explanation": "Saat prototipe gagal di uji coba awal, itu bukan akhir segalanya:\n• Justru di situlah data paling berharga: cari tahu bagian mana yang bikin pengguna bingung, perbaiki cepat, lalu uji lagi.\n• Menyerah atau menyalahkan pengguna menunjukkan pola pikir tertutup.",
    "tip": "Pola pikir bertumbuh (growth mindset): kegagalan awal = bahan belajar cepat untuk memperbaiki versi berikutnya."
  },
  {
    "id": "POT-43",
    "subtopic": "Motivasi & Komitmen (Aspek Potensi BKN)",
    "question": "Anda ditempatkan pada proyek pembenahan data arsip yang sifatnya repetitif, kurang populer, dan tidak banyak disorot pimpinan, tetapi sangat krusial bagi akurasi layanan masyarakat tahun depan. Sikap Anda adalah...",
    "options": [
      "Menyerahkan seluruh pembenahan data arsip kepada peserta magang tanpa pengawasan kualitas yang memadai.",
      "Menjalankannya penuh dedikasi dan mencari alur kerja efisien karena sadar dampaknya besar bagi layanan publik.",
      "Menunda penyelesaian arsip secara berkala agar bisa lebih fokus mengerjakan tugas lain yang sering dipuji pimpinan.",
      "Menyelesaikan pekerjaan sekadar memenuhi syarat minimal administratif mengingat kegiatan ini jarang dipantau atasan."
    ],
    "answer": 1,
    "scores": [
      1,
      4,
      1,
      1
    ],
    "explanation": "Motivasi dan komitmen sejati terlihat saat mengerjakan tugas yang 'tidak keren' dan jarang dipuji:\n• Karena sadar data arsip itu penting bagi layanan warga tahun depan, Anda tetap mengerjakannya rapi, serius, dan efisien tanpa harus diawasi pimpinan.",
    "tip": "ASN berkomitmen tetap memberi kualitas terbaik meskipun tugasnya rutin, tidak populer, dan tidak disorot atasan."
  },
  {
    "id": "POT-44",
    "subtopic": "Motivasi & Komitmen (Aspek Potensi BKN)",
    "question": "Meskipun target kinerja pribadi (SKP) Anda tahun ini sudah tercapai 100% di bulan November, tim Anda masih berjuang menuntaskan target integrasi layanan instansi sebelum akhir Desember. Sikap Anda yang paling tepat adalah...",
    "options": [
      "Menjaga semangat kerja dan aktif membantu tim menuntaskan target integrasi layanan instansi hingga akhir tahun.",
      "Mengurangi ritme kerja harian karena seluruh target kinerja pribadi Anda tahun ini sudah dinyatakan aman.",
      "Bersedia membantu target tim hanya jika pimpinan menjanjikan tambahan insentif atau penghargaan khusus.",
      "Segera mengajukan cuti tahunan panjang mulai akhir November tanpa berkoordinasi soal sisa beban target tim."
    ],
    "answer": 0,
    "scores": [
      4,
      1,
      1,
      1
    ],
    "explanation": "Walaupun target pribadi (SKP) sudah 100%, keberhasilan instansi adalah tanggung jawab bersama:\n• Menjaga semangat dan ikut membantu rekan menuntaskan target tim sampai akhir tahun menunjukkan rasa memiliki terhadap organisasi.",
    "tip": "Jangan berhenti berkontribusi hanya karena target pribadi sudah aman — bantu tim sampai target bersama tuntas."
  },
  {
    "id": "POT-45",
    "subtopic": "Figural — Rotasi Pola Gambar (Subtes I–II)",
    "question": "Perhatikan pola rotasi panah dan titik hitam pada tiga kotak pertama di bawah ini. Gambar manakah yang paling tepat mengisi kotak tanda tanya (?)?",
    "svg": "<svg viewBox=\"0 0 420 105\" class=\"figural-svg\" role=\"img\" aria-label=\"Deret rotasi 90 derajat searah jarum jam\">\n      <rect x=\"8\" y=\"8\" width=\"88\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/>\n      <line x1=\"52\" y1=\"74\" x2=\"52\" y2=\"30\" stroke=\"currentColor\" stroke-width=\"3.5\"/>\n      <polygon points=\"52,20 43,35 61,35\" fill=\"currentColor\"/>\n      <circle cx=\"24\" cy=\"24\" r=\"6\" fill=\"var(--primary)\"/>\n\n      <rect x=\"112\" y=\"8\" width=\"88\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/>\n      <line x1=\"134\" y1=\"52\" x2=\"178\" y2=\"52\" stroke=\"currentColor\" stroke-width=\"3.5\"/>\n      <polygon points=\"188,52 173,43 173,61\" fill=\"currentColor\"/>\n      <circle cx=\"184\" cy=\"24\" r=\"6\" fill=\"var(--primary)\"/>\n\n      <rect x=\"216\" y=\"8\" width=\"88\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/>\n      <line x1=\"260\" y1=\"30\" x2=\"260\" y2=\"74\" stroke=\"currentColor\" stroke-width=\"3.5\"/>\n      <polygon points=\"260,84 251,69 269,69\" fill=\"currentColor\"/>\n      <circle cx=\"288\" cy=\"80\" r=\"6\" fill=\"var(--primary)\"/>\n\n      <rect x=\"320\" y=\"8\" width=\"88\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"var(--primary)\" stroke-width=\"2\" stroke-dasharray=\"6,4\"/>\n      <text x=\"364\" y=\"62\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"800\" fill=\"var(--primary)\">?</text>\n    </svg>",
    "options": [
      "Panah menghadap KANAN, titik biru di pojok KIRI ATAS.",
      "Panah menghadap KIRI, titik biru di pojok KANAN ATAS.",
      "Panah menghadap KIRI, titik biru di pojok KIRI BAWAH.",
      "Panah menghadap ATAS, titik biru di pojok KIRI BAWAH."
    ],
    "answer": 2,
    "explanation": "Amati satu per satu bagian gambarnya (keduanya berputar 90° searah jarum jam):\n• Arah panah: Atas → Kanan → Bawah → berarti kotak ke-4 menghadap KIRI.\n• Posisi titik biru: Kiri Atas → Kanan Atas → Kanan Bawah → berarti kotak ke-4 di pojok KIRI BAWAH.",
    "tip": "Di soal gambar Subtes I–II, jangan lihat seluruh gambar sekaligus. Cek panahnya dulu untuk coret opsi salah, baru cek posisi titiknya!",
    "optionSvgs": [
      "<svg viewBox=\"0 0 96 96\" class=\"option-figural-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"4\" y=\"4\" width=\"88\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><g transform=\"translate(48,48) rotate(90)\"><line x1=\"0\" y1=\"22\" x2=\"0\" y2=\"-18\" stroke=\"currentColor\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><polygon points=\"0,-28 -9,-13 9,-13\" fill=\"currentColor\"/></g><circle cx=\"20\" cy=\"20\" r=\"6\" fill=\"var(--primary)\"/></svg>",
      "<svg viewBox=\"0 0 96 96\" class=\"option-figural-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"4\" y=\"4\" width=\"88\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><g transform=\"translate(48,48) rotate(270)\"><line x1=\"0\" y1=\"22\" x2=\"0\" y2=\"-18\" stroke=\"currentColor\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><polygon points=\"0,-28 -9,-13 9,-13\" fill=\"currentColor\"/></g><circle cx=\"76\" cy=\"20\" r=\"6\" fill=\"var(--primary)\"/></svg>",
      "<svg viewBox=\"0 0 96 96\" class=\"option-figural-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"4\" y=\"4\" width=\"88\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><g transform=\"translate(48,48) rotate(270)\"><line x1=\"0\" y1=\"22\" x2=\"0\" y2=\"-18\" stroke=\"currentColor\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><polygon points=\"0,-28 -9,-13 9,-13\" fill=\"currentColor\"/></g><circle cx=\"20\" cy=\"76\" r=\"6\" fill=\"var(--primary)\"/></svg>",
      "<svg viewBox=\"0 0 96 96\" class=\"option-figural-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"4\" y=\"4\" width=\"88\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><g transform=\"translate(48,48) rotate(0)\"><line x1=\"0\" y1=\"22\" x2=\"0\" y2=\"-18\" stroke=\"currentColor\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><polygon points=\"0,-28 -9,-13 9,-13\" fill=\"currentColor\"/></g><circle cx=\"20\" cy=\"76\" r=\"6\" fill=\"var(--primary)\"/></svg>"
    ]
  },
  {
    "id": "POT-46",
    "subtopic": "Figural — Deret Jumlah Elemen (Subtes I–II)",
    "question": "Amati perubahan jumlah sisi bangun datar dan jumlah titik di dalamnya pada tiga kotak pertama. Pola manakah yang tepat untuk kotak ke-4?",
    "svg": "<svg viewBox=\"0 0 420 105\" class=\"figural-svg\" role=\"img\" aria-label=\"Deret bangun poligon dan titik\">\n      <rect x=\"8\" y=\"8\" width=\"88\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/>\n      <polygon points=\"52,20 22,78 82,78\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/>\n      <circle cx=\"52\" cy=\"58\" r=\"4.5\" fill=\"var(--primary)\"/>\n\n      <rect x=\"112\" y=\"8\" width=\"88\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/>\n      <rect x=\"130\" y=\"26\" width=\"52\" height=\"52\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/>\n      <circle cx=\"146\" cy=\"52\" r=\"4.5\" fill=\"var(--primary)\"/>\n      <circle cx=\"166\" cy=\"52\" r=\"4.5\" fill=\"var(--primary)\"/>\n\n      <rect x=\"216\" y=\"8\" width=\"88\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/>\n      <polygon points=\"260,20 286,40 276,74 244,74 234,40\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/>\n      <circle cx=\"260\" cy=\"40\" r=\"4.5\" fill=\"var(--primary)\"/>\n      <circle cx=\"249\" cy=\"60\" r=\"4.5\" fill=\"var(--primary)\"/>\n      <circle cx=\"271\" cy=\"60\" r=\"4.5\" fill=\"var(--primary)\"/>\n\n      <rect x=\"320\" y=\"8\" width=\"88\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"var(--primary)\" stroke-width=\"2\" stroke-dasharray=\"6,4\"/>\n      <text x=\"364\" y=\"62\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"800\" fill=\"var(--primary)\">?</text>\n    </svg>",
    "options": [
      "Segi enam (6 sisi) dengan 3 titik di dalamnya.",
      "Lingkaran dengan 5 titik di dalamnya.",
      "Segi enam (6 sisi) dengan 4 titik di dalamnya.",
      "Segi lima (5 sisi) dengan 4 titik di dalamnya."
    ],
    "answer": 2,
    "explanation": "Hitung dua hal secara terpisah dari kiri ke kanan:\n• Jumlah sisi bangunnya selalu bertambah 1: Segitiga (3) → Persegi (4) → Segi lima (5) → berarti berikutnya Segi enam (6).\n• Jumlah titik biru juga selalu bertambah 1: 1 → 2 → 3 → berarti berikutnya 4 titik.",
    "tip": "Kalau soal gambar berisi bangun dan titik, hitung jumlah sisi luarnya dulu, lalu hitung jumlah titik di dalamnya.",
    "optionSvgs": [
      "<svg viewBox=\"0 0 96 96\" class=\"option-figural-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"4\" y=\"4\" width=\"88\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><polygon points=\"48,16 74,31 74,65 48,80 22,65 22,31\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\"/><circle cx=\"48\" cy=\"36\" r=\"4.5\" fill=\"var(--primary)\"/><circle cx=\"37\" cy=\"56\" r=\"4.5\" fill=\"var(--primary)\"/><circle cx=\"59\" cy=\"56\" r=\"4.5\" fill=\"var(--primary)\"/></svg>",
      "<svg viewBox=\"0 0 96 96\" class=\"option-figural-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"4\" y=\"4\" width=\"88\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><circle cx=\"48\" cy=\"48\" r=\"30\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\"/><circle cx=\"48\" cy=\"31\" r=\"4.5\" fill=\"var(--primary)\"/><circle cx=\"33\" cy=\"44\" r=\"4.5\" fill=\"var(--primary)\"/><circle cx=\"63\" cy=\"44\" r=\"4.5\" fill=\"var(--primary)\"/><circle cx=\"38\" cy=\"62\" r=\"4.5\" fill=\"var(--primary)\"/><circle cx=\"58\" cy=\"62\" r=\"4.5\" fill=\"var(--primary)\"/></svg>",
      "<svg viewBox=\"0 0 96 96\" class=\"option-figural-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"4\" y=\"4\" width=\"88\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><polygon points=\"48,16 74,31 74,65 48,80 22,65 22,31\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\"/><circle cx=\"38\" cy=\"38\" r=\"4.5\" fill=\"var(--primary)\"/><circle cx=\"58\" cy=\"38\" r=\"4.5\" fill=\"var(--primary)\"/><circle cx=\"38\" cy=\"58\" r=\"4.5\" fill=\"var(--primary)\"/><circle cx=\"58\" cy=\"58\" r=\"4.5\" fill=\"var(--primary)\"/></svg>",
      "<svg viewBox=\"0 0 96 96\" class=\"option-figural-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"4\" y=\"4\" width=\"88\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><polygon points=\"48,16 76,37 66,72 30,72 20,37\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\"/><circle cx=\"39\" cy=\"39\" r=\"4.5\" fill=\"var(--primary)\"/><circle cx=\"57\" cy=\"39\" r=\"4.5\" fill=\"var(--primary)\"/><circle cx=\"39\" cy=\"57\" r=\"4.5\" fill=\"var(--primary)\"/><circle cx=\"57\" cy=\"57\" r=\"4.5\" fill=\"var(--primary)\"/></svg>"
    ]
  },
  {
    "id": "POT-47",
    "subtopic": "Figural — Matriks Pola 3×3 (Subtes I–II)",
    "question": "Perhatikan matriks gambar 3×3 berikut. Setiap baris memuat tiga bentuk berbeda (lingkaran, persegi, segitiga) dan tiga warna isian berbeda (kosong, garis, penuh). Gambar apakah yang tepat mengisi pojok kanan bawah (?)?",
    "svg": "<svg viewBox=\"0 0 280 280\" class=\"figural-svg figural-square\" role=\"img\" aria-label=\"Matriks 3x3 pola bentuk dan isian\">\n      <!-- Grid -->\n      <rect x=\"10\" y=\"10\" width=\"260\" height=\"260\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/>\n      <line x1=\"97\" y1=\"10\" x2=\"97\" y2=\"270\" stroke=\"currentColor\" stroke-width=\"1.5\"/>\n      <line x1=\"183\" y1=\"10\" x2=\"183\" y2=\"270\" stroke=\"currentColor\" stroke-width=\"1.5\"/>\n      <line x1=\"10\" y1=\"97\" x2=\"270\" y2=\"97\" stroke=\"currentColor\" stroke-width=\"1.5\"/>\n      <line x1=\"10\" y1=\"183\" x2=\"270\" y2=\"183\" stroke=\"currentColor\" stroke-width=\"1.5\"/>\n\n      <!-- Row 1: Circle empty, Square solid, Triangle striped -->\n      <circle cx=\"53\" cy=\"53\" r=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/>\n      <rect x=\"120\" y=\"33\" width=\"40\" height=\"40\" fill=\"var(--primary)\" stroke=\"currentColor\" stroke-width=\"2\"/>\n      <polygon points=\"227,31 205,73 249,73\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/>\n      <line x1=\"216\" y1=\"53\" x2=\"238\" y2=\"53\" stroke=\"var(--primary)\" stroke-width=\"2.5\"/>\n      <line x1=\"211\" y1=\"63\" x2=\"243\" y2=\"63\" stroke=\"var(--primary)\" stroke-width=\"2.5\"/>\n\n      <!-- Row 2: Square striped, Triangle empty, Circle solid -->\n      <rect x=\"33\" y=\"120\" width=\"40\" height=\"40\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/>\n      <line x1=\"33\" y1=\"133\" x2=\"73\" y2=\"133\" stroke=\"var(--primary)\" stroke-width=\"2.5\"/>\n      <line x1=\"33\" y1=\"147\" x2=\"73\" y2=\"147\" stroke=\"var(--primary)\" stroke-width=\"2.5\"/>\n      <polygon points=\"140,118 118,160 162,160\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/>\n      <circle cx=\"227\" cy=\"140\" r=\"22\" fill=\"var(--primary)\" stroke=\"currentColor\" stroke-width=\"2\"/>\n\n      <!-- Row 3: Triangle solid, Circle striped, ? -->\n      <polygon points=\"53,205 31,247 75,247\" fill=\"var(--primary)\" stroke=\"currentColor\" stroke-width=\"2\"/>\n      <circle cx=\"140\" cy=\"227\" r=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/>\n      <line x1=\"120\" y1=\"221\" x2=\"160\" y2=\"221\" stroke=\"var(--primary)\" stroke-width=\"2.5\"/>\n      <line x1=\"120\" y1=\"233\" x2=\"160\" y2=\"233\" stroke=\"var(--primary)\" stroke-width=\"2.5\"/>\n\n      <text x=\"227\" y=\"238\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"800\" fill=\"var(--primary)\">?</text>\n    </svg>",
    "options": [
      "Persegi berisi penuh (solid).",
      "Lingkaran kosong (tanpa isian).",
      "Persegi kosong (tanpa isian).",
      "Persegi bergaris horizontal."
    ],
    "answer": 2,
    "explanation": "Lihat aturan tiap baris (selalu berisi 3 bentuk & 3 pola isian berbeda):\n• Di baris paling bawah sudah ada Segitiga (penuh) dan Lingkaran (bergaris).\n• Yang belum ada: bentuk PERSEGI dan pola isian KOSONG.\n• Cek ke kolom paling kanan untuk memastikan: ada Segitiga (bergaris) dan Lingkaran (penuh) → kurang Persegi kosong. Cocok 100%!",
    "tip": "Pada kotak 3×3, tebak dari baris bawah lalu cek ulang lewat kolom kanan. Kalau cocok dua-duanya, pasti benar!",
    "optionSvgs": [
      "<svg viewBox=\"0 0 96 96\" class=\"option-figural-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"4\" y=\"4\" width=\"88\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"26\" y=\"26\" width=\"44\" height=\"44\" fill=\"var(--primary)\" stroke=\"currentColor\" stroke-width=\"2.4\"/></svg>",
      "<svg viewBox=\"0 0 96 96\" class=\"option-figural-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"4\" y=\"4\" width=\"88\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><circle cx=\"48\" cy=\"48\" r=\"23\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\"/></svg>",
      "<svg viewBox=\"0 0 96 96\" class=\"option-figural-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"4\" y=\"4\" width=\"88\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"26\" y=\"26\" width=\"44\" height=\"44\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\"/></svg>",
      "<svg viewBox=\"0 0 96 96\" class=\"option-figural-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"4\" y=\"4\" width=\"88\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"26\" y=\"26\" width=\"44\" height=\"44\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\"/><line x1=\"26\" y1=\"40\" x2=\"70\" y2=\"40\" stroke=\"var(--primary)\" stroke-width=\"2.5\"/><line x1=\"26\" y1=\"56\" x2=\"70\" y2=\"56\" stroke=\"var(--primary)\" stroke-width=\"2.5\"/></svg>"
    ]
  },
  {
    "id": "POT-48",
    "subtopic": "Figural — Pencerminan Horizontal (Subtes I–II)",
    "question": "Jika gambar di kotak kiri dicerminkan terhadap garis cermin vertikal (putus-putus), gambar manakah yang merupakan hasil pencerminan yang paling tepat?",
    "svg": "<svg viewBox=\"0 0 320 115\" class=\"figural-svg\" role=\"img\" aria-label=\"Pencerminan vertikal bentuk huruf F dengan titik\">\n      <rect x=\"18\" y=\"12\" width=\"110\" height=\"90\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/>\n      <path d=\"M55,30 L55,85 M55,30 L92,30 M55,55 L82,55\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n      <circle cx=\"96\" cy=\"78\" r=\"7\" fill=\"var(--primary)\"/>\n      <line x1=\"160\" y1=\"6\" x2=\"160\" y2=\"108\" stroke=\"var(--primary)\" stroke-width=\"2.5\" stroke-dasharray=\"6,4\"/>\n      <rect x=\"192\" y=\"12\" width=\"110\" height=\"90\" rx=\"8\" fill=\"none\" stroke=\"var(--primary)\" stroke-width=\"2\" stroke-dasharray=\"6,4\"/>\n      <text x=\"247\" y=\"66\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"800\" fill=\"var(--primary)\">?</text>\n    </svg>",
    "options": [
      "Huruf F menghadap kiri (terbalik kiri-kanan), titik biru di pojok kiri bawah.",
      "Huruf F terbalik atas-bawah menghadap kanan, titik biru di pojok kanan atas.",
      "Huruf F tetap menghadap kanan tanpa berubah, titik biru di pojok kiri atas.",
      "Huruf F menghadap kiri (terbalik kiri-kanan), titik biru di pojok kanan bawah."
    ],
    "answer": 0,
    "explanation": "Bayangkan Anda bercermin di depan kaca:\n• Cermin tegak hanya membalik KIRI ↔ KANAN, sedangkan ATAS dan BAWAH tetap sama.\n• Titik biru berada di dekat garis cermin (bawah), jadi bayangannya juga tetap di dekat garis cermin (pojok kiri bawah).\n• Dua cabang huruf F yang mengarah ke cermin juga tetap mengarah ke cermin (ke kiri).",
    "tip": "Trik cermin tegak: bagian yang DEKAT cermin selalu tetap DEKAT cermin, dan bagian atas-bawah tidak pernah terbalik!",
    "optionSvgs": [
      "<svg viewBox=\"0 0 96 96\" class=\"option-figural-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"4\" y=\"4\" width=\"88\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><path d=\"M64,22 L64,74 M64,22 L32,22 M64,46 L40,46\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"28\" cy=\"70\" r=\"6.5\" fill=\"var(--primary)\"/></svg>",
      "<svg viewBox=\"0 0 96 96\" class=\"option-figural-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"4\" y=\"4\" width=\"88\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><path d=\"M32,74 L32,22 M32,74 L64,74 M32,50 L56,50\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"68\" cy=\"26\" r=\"6.5\" fill=\"var(--primary)\"/></svg>",
      "<svg viewBox=\"0 0 96 96\" class=\"option-figural-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"4\" y=\"4\" width=\"88\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><path d=\"M32,22 L32,74 M32,22 L64,22 M32,46 L56,46\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"28\" cy=\"26\" r=\"6.5\" fill=\"var(--primary)\"/></svg>",
      "<svg viewBox=\"0 0 96 96\" class=\"option-figural-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"4\" y=\"4\" width=\"88\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><path d=\"M64,22 L64,74 M64,22 L32,22 M64,46 L40,46\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"70\" cy=\"70\" r=\"6.5\" fill=\"var(--primary)\"/></svg>"
    ]
  },
  {
    "id": "POT-49",
    "subtopic": "Figural — Analogi Gambar (Subtes I–II)",
    "question": "Amati pola perubahan pasangan gambar di sebelah kiri, lalu terapkan aturan yang sama pada gambar kanan untuk menentukan gambar pengganti tanda tanya (?):",
    "svg": "<svg viewBox=\"0 0 420 105\" class=\"figural-svg\" role=\"img\" aria-label=\"Analogi gambar pertukaran bentuk luar dan dalam\">\n      <rect x=\"10\" y=\"12\" width=\"82\" height=\"82\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/>\n      <rect x=\"26\" y=\"28\" width=\"50\" height=\"50\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/>\n      <circle cx=\"51\" cy=\"53\" r=\"11\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/>\n\n      <text x=\"106\" y=\"58\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"currentColor\">→</text>\n\n      <rect x=\"120\" y=\"12\" width=\"82\" height=\"82\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/>\n      <circle cx=\"161\" cy=\"53\" r=\"27\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/>\n      <rect x=\"150\" y=\"42\" width=\"22\" height=\"22\" fill=\"var(--primary)\" stroke=\"currentColor\" stroke-width=\"1.5\"/>\n\n      <text x=\"218\" y=\"58\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"var(--primary)\">::</text>\n\n      <rect x=\"234\" y=\"12\" width=\"82\" height=\"82\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/>\n      <polygon points=\"275,22 246,80 304,80\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/>\n      <rect x=\"266\" y=\"55\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/>\n\n      <text x=\"330\" y=\"58\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"currentColor\">→</text>\n\n      <rect x=\"344\" y=\"12\" width=\"68\" height=\"82\" rx=\"8\" fill=\"none\" stroke=\"var(--primary)\" stroke-width=\"2\" stroke-dasharray=\"6,4\"/>\n      <text x=\"378\" y=\"62\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" fill=\"var(--primary)\">?</text>\n    </svg>",
    "options": [
      "Segitiga besar kosong berisi persegi kecil berwarna biru.",
      "Persegi besar kosong berisi segitiga kecil berwarna biru.",
      "Persegi besar berwarna biru berisi segitiga kecil kosong.",
      "Lingkaran besar kosong berisi segitiga kecil berwarna biru."
    ],
    "answer": 1,
    "explanation": "Baca pola perubahan di pasangan kiri terlebih dahulu:\n• Awalnya: Persegi besar (luar) berisi Lingkaran kecil (dalam).\n• Berubah jadi: Lingkaran besar (luar) berisi Persegi kecil biru (dalam).\n• Artinya ada 2 aturan: bentuk luar-dalam DITUKAR, lalu bentuk yang masuk ke dalam diberi warna BIRU.\n• Terapkan ke Segitiga luar + Persegi dalam → hasilnya Persegi besar kosong berisi Segitiga kecil biru.",
    "tip": "Tentukan 2 aturan perubahan dari contoh pertama (tukar posisi + ubah warna), lalu terapkan persis ke gambar kedua.",
    "optionSvgs": [
      "<svg viewBox=\"0 0 96 96\" class=\"option-figural-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"4\" y=\"4\" width=\"88\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><polygon points=\"48,16 18,78 78,78\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><rect x=\"38\" y=\"49\" width=\"20\" height=\"20\" fill=\"var(--primary)\" stroke=\"currentColor\" stroke-width=\"1.5\"/></svg>",
      "<svg viewBox=\"0 0 96 96\" class=\"option-figural-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"4\" y=\"4\" width=\"88\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"19\" y=\"19\" width=\"58\" height=\"58\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"48,32 33,62 63,62\" fill=\"var(--primary)\" stroke=\"currentColor\" stroke-width=\"1.5\"/></svg>",
      "<svg viewBox=\"0 0 96 96\" class=\"option-figural-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"4\" y=\"4\" width=\"88\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"19\" y=\"19\" width=\"58\" height=\"58\" fill=\"var(--primary)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"48,32 33,62 63,62\" fill=\"var(--surface)\" stroke=\"currentColor\" stroke-width=\"2\"/></svg>",
      "<svg viewBox=\"0 0 96 96\" class=\"option-figural-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"4\" y=\"4\" width=\"88\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><circle cx=\"48\" cy=\"48\" r=\"30\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"48,32 33,62 63,62\" fill=\"var(--primary)\" stroke=\"currentColor\" stroke-width=\"1.5\"/></svg>"
    ]
  },
  {
    "id": "POT-50",
    "subtopic": "Figural — Pergerakan Dua Titik Berlawanan (Subtes I–II)",
    "question": "Amati pergerakan titik BIRU dan titik HITAM dari langkah 1 hingga 3 pada lingkaran bersekat 4 berikut. Gambar manakah yang tepat untuk langkah ke-4 (?)?",
    "svg": "<svg viewBox=\"0 0 420 105\" class=\"figural-svg\" role=\"img\" aria-label=\"Pergerakan dua titik berlawanan pada lingkaran\">\n      <!-- Step 1: Blue TL, Black TL -->\n      <circle cx=\"52\" cy=\"52\" r=\"38\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/>\n      <line x1=\"52\" y1=\"14\" x2=\"52\" y2=\"90\" stroke=\"currentColor\" stroke-width=\"1.5\"/>\n      <line x1=\"14\" y1=\"52\" x2=\"90\" y2=\"52\" stroke=\"currentColor\" stroke-width=\"1.5\"/>\n      <circle cx=\"37\" cy=\"37\" r=\"6\" fill=\"var(--primary)\"/>\n      <circle cx=\"67\" cy=\"37\" r=\"6\" fill=\"currentColor\"/>\n\n      <!-- Step 2: Blue TR, Black TL -->\n      <circle cx=\"156\" cy=\"52\" r=\"38\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/>\n      <line x1=\"156\" y1=\"14\" x2=\"156\" y2=\"90\" stroke=\"currentColor\" stroke-width=\"1.5\"/>\n      <line x1=\"118\" y1=\"52\" x2=\"194\" y2=\"52\" stroke=\"currentColor\" stroke-width=\"1.5\"/>\n      <circle cx=\"171\" cy=\"37\" r=\"6\" fill=\"var(--primary)\"/>\n      <circle cx=\"141\" cy=\"37\" r=\"6\" fill=\"currentColor\"/>\n\n      <!-- Step 3: Blue BR, Black BL -->\n      <circle cx=\"260\" cy=\"52\" r=\"38\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/>\n      <line x1=\"260\" y1=\"14\" x2=\"260\" y2=\"90\" stroke=\"currentColor\" stroke-width=\"1.5\"/>\n      <line x1=\"222\" y1=\"52\" x2=\"298\" y2=\"52\" stroke=\"currentColor\" stroke-width=\"1.5\"/>\n      <circle cx=\"275\" cy=\"67\" r=\"6\" fill=\"var(--primary)\"/>\n      <circle cx=\"245\" cy=\"67\" r=\"6\" fill=\"currentColor\"/>\n\n      <rect x=\"326\" y=\"14\" width=\"76\" height=\"76\" rx=\"38\" fill=\"none\" stroke=\"var(--primary)\" stroke-width=\"2\" stroke-dasharray=\"6,4\"/>\n      <text x=\"364\" y=\"62\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" fill=\"var(--primary)\">?</text>\n    </svg>",
    "options": [
      "Titik BIRU di Kiri Atas, titik HITAM di Kanan Atas.",
      "Titik BIRU di Kanan Atas, titik HITAM di Kiri Bawah.",
      "Titik BIRU di Kanan Bawah, titik HITAM di Kanan Bawah.",
      "Titik BIRU di Kiri Bawah, titik HITAM di Kanan Bawah."
    ],
    "answer": 3,
    "explanation": "Lacak masing-masing warna secara terpisah dari gambar ke-3:\n• Titik BIRU bergerak searah jarum jam 1 langkah: dari Kanan Bawah → pindah ke Kiri Bawah.\n• Titik HITAM bergerak berlawanan jarum jam 1 langkah: dari Kiri Bawah → pindah ke Kanan Bawah.",
    "tip": "Kalau ada 2 benda bergerak berlawanan arah, lacak satu warna dulu sampai ketemu posisinya, baru lacak warna satunya supaya tidak pusing.",
    "optionSvgs": [
      "<svg viewBox=\"0 0 96 96\" class=\"option-figural-svg\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"48\" cy=\"48\" r=\"40\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"48\" y1=\"8\" x2=\"48\" y2=\"88\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"8\" y1=\"48\" x2=\"88\" y2=\"48\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"32\" cy=\"32\" r=\"6.5\" fill=\"var(--primary)\"/><circle cx=\"64\" cy=\"32\" r=\"6.5\" fill=\"currentColor\"/></svg>",
      "<svg viewBox=\"0 0 96 96\" class=\"option-figural-svg\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"48\" cy=\"48\" r=\"40\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"48\" y1=\"8\" x2=\"48\" y2=\"88\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"8\" y1=\"48\" x2=\"88\" y2=\"48\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"64\" cy=\"32\" r=\"6.5\" fill=\"var(--primary)\"/><circle cx=\"32\" cy=\"64\" r=\"6.5\" fill=\"currentColor\"/></svg>",
      "<svg viewBox=\"0 0 96 96\" class=\"option-figural-svg\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"48\" cy=\"48\" r=\"40\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"48\" y1=\"8\" x2=\"48\" y2=\"88\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"8\" y1=\"48\" x2=\"88\" y2=\"48\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"58\" cy=\"64\" r=\"6.5\" fill=\"var(--primary)\"/><circle cx=\"71\" cy=\"64\" r=\"6.5\" fill=\"currentColor\"/></svg>",
      "<svg viewBox=\"0 0 96 96\" class=\"option-figural-svg\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"48\" cy=\"48\" r=\"40\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"48\" y1=\"8\" x2=\"48\" y2=\"88\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"8\" y1=\"48\" x2=\"88\" y2=\"48\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"32\" cy=\"64\" r=\"6.5\" fill=\"var(--primary)\"/><circle cx=\"64\" cy=\"64\" r=\"6.5\" fill=\"currentColor\"/></svg>"
    ]
  },
  {
    "id": "POT-51",
    "subtopic": "Perhatian terhadap Detail — Verifikasi Kode NIP/Arsip",
    "question": "Manakah dari empat kode dokumen berikut yang IDENTIK (sama persis hingga tanda baca dan huruf besar-kecil) dengan kode acuan: BKN-2026/PRK.01-8847B?",
    "options": [
      "BKN-2026/PRK.01-88478",
      "BKN-2026/PRK.01-8847B",
      "BKN-2026/PKR.01-8847B",
      "BKN-2026/PRK,01-8847B"
    ],
    "answer": 1,
    "explanation": "Bandingkan tiap bagian kode dengan acuan BKN-2026/PRK.01-8847B:\n• Satu pengecoh mengganti huruf 'B' di belakang jadi angka '8'.\n• Satu pengecoh menukar huruf 'PRK' jadi 'PKR'.\n• Satu pengecoh mengganti tanda titik '.' jadi koma ','.\n• Hanya BKN-2026/PRK.01-8847B yang sama persis.",
    "tip": "Saat soal ketelitian kode, langsung scan 4 jebakan klasik: huruf B vs angka 8, huruf O vs 0, huruf tertukar, dan titik vs koma."
  },
  {
    "id": "POT-52",
    "subtopic": "Perhatian terhadap Detail — Deteksi Anomali Data",
    "question": "Anda memeriksa 4 baris data registrasi peserta sebelum dikirim ke sistem CAT BKN. Format wajib: NIP = 18 digit angka, Golongan = III/a s.d. IV/e, Status = AKTIF. Baris manakah yang MENGANDUNG KESALAHAN?",
    "options": [
      "19881104201502109  | III/c | AKTIF",
      "199602192022031007 | III/a | AKTIF",
      "199108232019032011 | III/b | AKTIF",
      "199405122020121004 | III/a | AKTIF"
    ],
    "answer": 0,
    "explanation": "Cek jumlah angka NIP satu per satu (NIP PNS wajib tepat 18 digit: 8 tanggal lahir + 6 tahun-bulan CPNS + 1 jenis kelamin + 3 nomor urut):\n• Data '19881104201502109' hanya punya 17 digit (bagian belakang kurang 1 angka).\n• Tiga baris lainnya lengkap 18 digit, golongannya valid, dan statusnya AKTIF.",
    "tip": "Hitung panjang NIP dengan cepat per potongan 8 – 6 – 1 – 3 digit agar kekurangan 1 angka langsung tertangkap mata!"
  },
  {
    "id": "POT-53",
    "subtopic": "Berpikir Kreatif (Aspek Potensi 2026)",
    "question": "Unit layanan Anda sering menerima pertanyaan berulang yang sama persis dari masyarakat di loket dan WhatsApp (sekitar 150 pesan/hari) mengenai syarat berkas, padahal tim tidak memiliki anggaran membeli chatbot AI berbayar. Solusi kreatif paling efektif dan realistis adalah...",
    "options": [
      "Menonaktifkan kanal WhatsApp layanan resmi agar seluruh masyarakat datang berkonsultasi langsung ke loket kantor.",
      "Mengatur jadwal lembur bergilir setiap malam bagi seluruh pegawai untuk membalas pesan warga secara manual satu per satu.",
      "Menunda perbaikan kanal informasi hingga dua tahun ke depan sambil menunggu usulan anggaran chatbot AI komersial disetujui.",
      "Membuat halaman FAQ di portal, fitur balasan cepat (quick replies) gratis, serta infografis syarat berkas satu halaman."
    ],
    "answer": 3,
    "scores": [
      1,
      2,
      1,
      4
    ],
    "explanation": "Kreativitas di lingkungan kerja berarti pintar mencari solusi efektif meski anggaran terbatas:\n• Mematikan WhatsApp merugikan warga, sedangkan lembur tiap malam tidak sehat dan tidak efisien.\n• Membuat halaman FAQ, balasan cepat (quick replies) gratis, dan infografis 1 halaman langsung memangkas beban pesan berulang tanpa biaya mahal.",
    "tip": "Jawaban Berpikir Kreatif skor tertinggi selalu: praktis, murah/realistis, cepat dijalankan, dan langsung memecahkan masalah."
  },
  {
    "id": "POT-54",
    "subtopic": "Adaptabilitas (Aspek Potensi 2026)",
    "question": "Satu hari sebelum jadwal implementasi sistem di 3 kabupaten, pimpinan mengarahkan perubahan metode pelatihan dari tatap muka menjadi hibrida (sebagian daring via Zoom) karena cuaca ekstrem. Sikap yang mencerminkan Adaptabilitas tertinggi adalah...",
    "options": [
      "Tetap menjalankan skenario tatap muka tanpa menyiapkan tautan daring sambil berharap cuaca membaik dan peserta hadir.",
      "Menyampaikan keberatan secara resmi bahwa Anda hanya bersedia menjadi narasumber untuk pelatihan tatap muka saja.",
      "Mengusulkan penundaan seluruh jadwal implementasi selama satu bulan karena bahan tayang belum dirancang untuk sesi daring.",
      "Menyesuaikan alur materi jadi hibrida dengan layar berbagi dan tanya jawab, lalu mengecek kesiapan panitia daerah."
    ],
    "answer": 3,
    "scores": [
      1,
      1,
      2,
      4
    ],
    "explanation": "Adaptabilitas diuji ketika rencana berubah mendadak di H-1:\n• Menunda sebulan atau nekat memakai skenario lama akan menghambat target kabupaten.\n• Segera ubah alur jadi hibrida (daring–luring), siapkan panduan layar berbagi dan sesi tanya jawab, serta koordinasikan kesiapan teknis dengan panitia daerah.",
    "tip": "Kunci Adaptabilitas: jangan panik atau mengeluh saat rencana berubah — langsung sesuaikan metode agar acara tetap sukses."
  },
  {
    "id": "POT-55",
    "subtopic": "Figural — Cari Gambar Berbeda / Odd-One-Out (Subtes I–II)",
    "question": "Amati empat gambar di bawah ini. Tiga gambar mengikuti pola jumlah garis dan jumlah titik yang SAMA, sedangkan SATU gambar berbeda sendiri. Pilih gambar yang BERBEDA!",
    "options": [
      "2 garis dan 2 titik",
      "3 garis dan 3 titik",
      "1 garis dan 1 titik",
      "4 garis dan 3 titik"
    ],
    "answer": 3,
    "explanation": "Bandingkan jumlah garis mendatar dengan jumlah titik biru di tiap gambar:\n• Tiga gambar memiliki jumlah garis dan titik yang selalu SAMA (1 garis–1 titik, 2 garis–2 titik, dan 3 garis–3 titik).\n• Hanya satu gambar yang memiliki 4 garis tetapi hanya 3 titik — itulah gambar yang berbeda!",
    "tip": "Pada soal 'cari gambar berbeda', langsung cek kecocokan jumlah antar dua unsur gambar (garis vs titik, sisi vs isi).",
    "optionSvgs": [
      "<svg viewBox=\"0 0 96 96\" class=\"option-figural-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"4\" y=\"4\" width=\"88\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><line x1=\"20\" y1=\"28\" x2=\"76\" y2=\"28\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"20\" y1=\"46\" x2=\"76\" y2=\"46\" stroke=\"currentColor\" stroke-width=\"2.5\"/><circle cx=\"36\" cy=\"74\" r=\"4.5\" fill=\"var(--primary)\"/><circle cx=\"60\" cy=\"74\" r=\"4.5\" fill=\"var(--primary)\"/></svg>",
      "<svg viewBox=\"0 0 96 96\" class=\"option-figural-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"4\" y=\"4\" width=\"88\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><line x1=\"20\" y1=\"22\" x2=\"76\" y2=\"22\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"20\" y1=\"38\" x2=\"76\" y2=\"38\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"20\" y1=\"54\" x2=\"76\" y2=\"54\" stroke=\"currentColor\" stroke-width=\"2.5\"/><circle cx=\"28\" cy=\"74\" r=\"4.5\" fill=\"var(--primary)\"/><circle cx=\"48\" cy=\"74\" r=\"4.5\" fill=\"var(--primary)\"/><circle cx=\"68\" cy=\"74\" r=\"4.5\" fill=\"var(--primary)\"/></svg>",
      "<svg viewBox=\"0 0 96 96\" class=\"option-figural-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"4\" y=\"4\" width=\"88\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><line x1=\"20\" y1=\"38\" x2=\"76\" y2=\"38\" stroke=\"currentColor\" stroke-width=\"2.5\"/><circle cx=\"48\" cy=\"74\" r=\"4.5\" fill=\"var(--primary)\"/></svg>",
      "<svg viewBox=\"0 0 96 96\" class=\"option-figural-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"4\" y=\"4\" width=\"88\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><line x1=\"20\" y1=\"18\" x2=\"76\" y2=\"18\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"20\" y1=\"30\" x2=\"76\" y2=\"30\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"20\" y1=\"42\" x2=\"76\" y2=\"42\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"20\" y1=\"54\" x2=\"76\" y2=\"54\" stroke=\"currentColor\" stroke-width=\"2.5\"/><circle cx=\"28\" cy=\"74\" r=\"4.5\" fill=\"var(--primary)\"/><circle cx=\"48\" cy=\"74\" r=\"4.5\" fill=\"var(--primary)\"/><circle cx=\"68\" cy=\"74\" r=\"4.5\" fill=\"var(--primary)\"/></svg>"
    ]
  },
  {
    "id": "POT-56",
    "subtopic": "Figural — Gabungan Bentuk / Overlay (Subtes I–II)",
    "question": "Jika Gambar 1 dan Gambar 2 ditumpuk (digabung) dengan aturan: garis yang SAMA-SAMA ADA di kedua gambar akan HILANG, sedangkan garis yang hanya ada di salah satu gambar tetap MUNCUL, hasil akhirnya adalah...",
    "svg": "<svg viewBox=\"0 0 420 110\" class=\"figural-svg\" role=\"img\" aria-label=\"Overlay dua gambar dengan aturan XOR\">\n      <!-- Image 1: Outer square + vertical line + horizontal line -->\n      <rect x=\"14\" y=\"14\" width=\"82\" height=\"82\" rx=\"6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/>\n      <line x1=\"55\" y1=\"14\" x2=\"55\" y2=\"96\" stroke=\"currentColor\" stroke-width=\"2.5\"/>\n      <line x1=\"14\" y1=\"55\" x2=\"96\" y2=\"55\" stroke=\"currentColor\" stroke-width=\"2.5\"/>\n\n      <text x=\"116\" y=\"62\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"currentColor\">+</text>\n\n      <!-- Image 2: Outer square + diagonal X -->\n      <rect x=\"136\" y=\"14\" width=\"82\" height=\"82\" rx=\"6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/>\n      <line x1=\"136\" y1=\"14\" x2=\"218\" y2=\"96\" stroke=\"var(--primary)\" stroke-width=\"2.5\"/>\n      <line x1=\"218\" y1=\"14\" x2=\"136\" y2=\"96\" stroke=\"var(--primary)\" stroke-width=\"2.5\"/>\n\n      <text x=\"242\" y=\"62\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"currentColor\">=</text>\n\n      <rect x=\"268\" y=\"14\" width=\"82\" height=\"82\" rx=\"6\" fill=\"none\" stroke=\"var(--primary)\" stroke-width=\"2\" stroke-dasharray=\"6,4\"/>\n      <text x=\"309\" y=\"64\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" fill=\"var(--primary)\">?</text>\n    </svg>",
    "options": [
      "Kotak bingkai luar berisi gabungan tanda tambah (+) dan silang (X).",
      "Kotak bingkai luar saja tanpa tanda garis apa pun di dalamnya.",
      "Tanda silang (X) di dalam kotak bingkai luar tanpa tanda tambah (+).",
      "Gabungan tanda tambah (+) dan silang (X) tanpa kotak bingkai luar."
    ],
    "answer": 3,
    "explanation": "Terapkan aturan 'yang kembar hilang, yang beda tetap muncul':\n• Kotak bingkai luar ADA di Gambar 1 DAN Gambar 2 → jadi HILANG.\n• Tanda tambah (+) hanya ada di Gambar 1 → tetap MUNCUL.\n• Tanda silang (X) hanya ada di Gambar 2 → tetap MUNCUL.\n• Hasil akhirnya: gabungan tanda + dan X (bentuk bintang 8 arah) tanpa kotak bingkai luar.",
    "tip": "Aturan gabungan hapus-kembar (XOR) sering muncul di matriks figural: cukup coret bagian yang kembar di kedua gambar!",
    "optionSvgs": [
      "<svg viewBox=\"0 0 96 96\" class=\"option-figural-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"12\" y=\"12\" width=\"72\" height=\"72\" rx=\"4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\"/><line x1=\"48\" y1=\"12\" x2=\"48\" y2=\"84\" stroke=\"currentColor\" stroke-width=\"2.4\"/><line x1=\"12\" y1=\"48\" x2=\"84\" y2=\"48\" stroke=\"currentColor\" stroke-width=\"2.4\"/><line x1=\"12\" y1=\"12\" x2=\"84\" y2=\"84\" stroke=\"var(--primary)\" stroke-width=\"2.4\"/><line x1=\"84\" y1=\"12\" x2=\"12\" y2=\"84\" stroke=\"var(--primary)\" stroke-width=\"2.4\"/></svg>",
      "<svg viewBox=\"0 0 96 96\" class=\"option-figural-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"12\" y=\"12\" width=\"72\" height=\"72\" rx=\"4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\"/></svg>",
      "<svg viewBox=\"0 0 96 96\" class=\"option-figural-svg\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"12\" y=\"12\" width=\"72\" height=\"72\" rx=\"4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\"/><line x1=\"12\" y1=\"12\" x2=\"84\" y2=\"84\" stroke=\"var(--primary)\" stroke-width=\"2.4\"/><line x1=\"84\" y1=\"12\" x2=\"12\" y2=\"84\" stroke=\"var(--primary)\" stroke-width=\"2.4\"/></svg>",
      "<svg viewBox=\"0 0 96 96\" class=\"option-figural-svg\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"48\" y1=\"12\" x2=\"48\" y2=\"84\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"12\" y1=\"48\" x2=\"84\" y2=\"48\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"12\" y1=\"12\" x2=\"84\" y2=\"84\" stroke=\"var(--primary)\" stroke-width=\"2.5\"/><line x1=\"84\" y1=\"12\" x2=\"12\" y2=\"84\" stroke=\"var(--primary)\" stroke-width=\"2.5\"/></svg>"
    ]
  },
  {
    "id": "POT-57",
    "subtopic": "Potensi Cepat (Gaya Subtes III) — Dorongan Berprestasi",
    "question": "Ketika standar minimal penyelesaian tugas harian sudah tercapai lebih awal dari jadwal, kecenderungan sikap kerja terbaik yang mencerminkan Dorongan Berprestasi adalah...",
    "options": [
      "Berhenti bekerja lebih awal karena target minimal harian hari itu sudah tuntas sesuai jadwal.",
      "Memanfaatkan sisa waktu untuk mengecek ulang mutu hasil dan memperbaiki cara kerja tugas berikutnya.",
      "Melambatkan tempo kerja pada hari berikutnya supaya waktu habis tepat menjelang jam pulang kantor.",
      "Menunda penyerahan hasil pekerjaan hingga mendekati batas waktu agar tidak langsung diberi tugas tambahan."
    ],
    "answer": 1,
    "scores": [
      2,
      4,
      1,
      1
    ],
    "explanation": "Kenapa ini menggambarkan Dorongan Berprestasi tinggi (Aspek ke-8 Potensi 2026):\n• Anda tidak puas sekadar 'asal lewat batas minimal'.\n• Sisa waktu dipakai meningkatkan mutu hasil dan menyempurnakan cara kerja untuk tugas berikutnya.",
    "tip": "Pada Subtes III Potensi (150 soal cepat): biasakan langsung mencari pilihan yang proaktif, ingin berkembang, dan berstandar mutu tinggi!"
  },
  {
    "id": "POT-58",
    "subtopic": "Potensi Cepat (Gaya Subtes III) — Orientasi pada Hasil",
    "question": "Saat menemukan hambatan kecil yang membuat alur persetujuan dokumen melambat 2 hari dari biasanya, respons spontan yang paling mencerminkan Orientasi pada Hasil adalah...",
    "options": [
      "Menunggu dokumen bergerak sesuai urutan antrean sistem karena kendala itu bukan berasal dari unit Anda.",
      "Segera melacak titik tertahannya berkas, menghubungi petugas terkait secara sopan, dan menjaga target waktu.",
      "Langsung melaporkan unit terkait sebagai penyebab keterlambatan pada catatan harian tanpa konfirmasi.",
      "Menganggap keterlambatan dua hari sebagai hal lumrah yang biasa terjadi dalam proses administrasi kantor."
    ],
    "answer": 1,
    "scores": [
      2,
      4,
      1,
      1
    ],
    "explanation": "Orientasi pada Hasil (Aspek ke-6 Potensi 2026) terlihat dari tindakan aktif memantau dan mengawal target agar tidak meleset:\n• Anda proaktif melacak titik hambatan dan berkomunikasi sopan agar target kembali tepat waktu.",
    "tip": "Di soal potensi kerja cepat, hindari sikap pasif ('menunggu saja', 'hal wajar') maupun menyalahkan tanpa cek fakta."
  },
  {
    "id": "POT-59",
    "subtopic": "Potensi Cepat (Gaya Subtes III) — Perhatian terhadap Detail",
    "question": "Sebelum mengirimkan tabel rekap data ke pimpinan, rekan Anda berkata bahwa angkanya sudah ia cek cepat dan kemungkinan besar benar. Kebiasaan kerja terbaik Anda adalah...",
    "options": [
      "Mengirimkan berkasnya terlebih dahulu kepada pimpinan lalu merevisinya belakangan apabila ditemukan kekeliruan.",
      "Meminta rekan atau staf lain yang mengirimkan tabel tersebut agar bukan nama Anda yang tercatat sebagai pengirim.",
      "Melakukan cek silang singkat pada total, rumus, dan angka kunci sebelum dikirim agar bebas salah hitung.",
      "Langsung mengirimkan berkas tanpa membukanya ulang karena percaya penuh pada pengecekan rekan tim."
    ],
    "answer": 2,
    "scores": [
      1,
      1,
      4,
      2
    ],
    "explanation": "Perhatian terhadap Detail (Aspek ke-4 Potensi 2026) adalah kebiasaan memastikan akurasi sebelum output keluar:\n• Cek silang singkat pada total dan rumus hanya butuh beberapa menit, tapi menyelamatkan kredibilitas laporan Anda dan tim.",
    "tip": "Prinsip Perhatian terhadap Detail: 'percaya rekan itu baik, cek ulang cepat sebelum kirim itu wajib'."
  },
  {
    "id": "POT-60",
    "subtopic": "Potensi Cepat (Gaya Subtes III) — Adaptabilitas & Belajar",
    "question": "Ketika instansi mewajibkan format pelaporan elektronik baru yang jauh berbeda dari format 5 tahun terakhir, reaksi pertama Anda yang paling positif adalah...",
    "options": [
      "Mengajukan permohonan dispensasi agar unit Anda tetap diizinkan memakai format lama selama satu semester.",
      "Mempertanyakan urgensi perubahan karena format lama selama lima tahun terakhir sudah terasa nyaman.",
      "Menunggu rekan kerja lain menyelesaikan pengisian lebih dahulu sebelum ikut mencoba pada hari terakhir.",
      "Segera mempelajari panduan format baru, mencoba pengisian awal, lalu mencatat poin penting agar cepat terbiasa."
    ],
    "answer": 3,
    "scores": [
      1,
      2,
      2,
      4
    ],
    "explanation": "Adaptabilitas tinggi (Aspek ke-7 Potensi 2026) ditunjukkan dengan langsung mengambil langkah belajar begitu perubahan diumumkan, bukan menunda atau mencari pengecualian.",
    "tip": "Di 150 soal cepat Subtes III, pilih selalu sikap yang cepat beradaptasi, terbuka pada hal baru, dan proaktif mencoba."
  }
];
