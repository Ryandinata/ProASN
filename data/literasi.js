window.PROASN_DATA = window.PROASN_DATA || {};

window.PROASN_DATA.literasi = [
  {
    "id": "DIG-01",
    "subtopic": "Digital Safety — Anti-Phishing",
    "question": "Anda menerima email yang mengaku dari tim pengelola akun kepegawaian instansi dengan alamat pengirim 'admin-kepegawaian@bkn-update-id.xyz', meminta Anda segera mengklik tautan dan memasukkan NIP serta kata sandi SSO agar akun tidak diblokir dalam 2 jam. Tindakan yang paling tepat adalah...",
    "options": [
      "Segera mengganti kata sandi melalui tautan di email tersebut demi keamanan.",
      "Tidak mengklik tautan, memverifikasi domain resmi instansi, dan melaporkan email phishing tersebut ke tim CSIRT/keamanan informasi.",
      "Meneruskan email ke grup WhatsApp kantor agar rekan lain ikut mengecek akunnya.",
      "Membalas email untuk menanyakan apakah pengirim benar-benar petugas resmi."
    ],
    "answer": 1,
    "explanation": "Tiga tanda jelas bahwa email ini penipuan (phishing):\n• Alamat pengirimnya aneh (bukan domain resmi .go.id, tapi .xyz).\n• Menakut-nakuti akun akan diblokir dalam 2 jam supaya Anda panik.\n• Meminta NIP dan kata sandi lewat tautan mencurigakan.\n• Tindakan aman: jangan klik, jangan balas, cek ke kanal resmi kantor, dan lapor ke tim CSIRT/TI.",
    "tip": "Ingat 3 ciri phishing: domain aneh + bikin panik ('blokir 2 jam') + minta password/OTP."
  },
  {
    "id": "DIG-02",
    "subtopic": "Digital Safety — Autentikasi & MFA",
    "question": "Mengapa penerapan Multi-Factor Authentication (MFA / 2FA) sangat dianjurkan untuk akun SSO dan aplikasi kedinasan ASN?",
    "options": [
      "Agar pegawai tidak perlu mengingat kata sandi sama sekali.",
      "Mempercepat koneksi internet saat mengakses portal instansi.",
      "Menghapus kebutuhan pembaruan sistem operasi pada perangkat kerja.",
      "Menambah lapisan verifikasi sehingga akun tetap terlindungi meskipun kata sandi bocor."
    ],
    "answer": 3,
    "explanation": "MFA (verifikasi 2 langkah) bekerja seperti kunci ganda di pintu rumah:\n• Meskipun pencuri berhasil mencuri kata sandi Anda, ia tetap gagal masuk karena butuh faktor kedua (misalnya kode OTP di HP atau sidik jari Anda).\n• MFA bukan untuk mempercepat internet atau menghapus password.",
    "tip": "MFA = kunci pengaman lapis kedua agar akun tetap aman walau kata sandi bocor."
  },
  {
    "id": "DIG-03",
    "subtopic": "Digital Ethics — Etika Medsos ASN",
    "question": "Sebagai ASN, Anda melihat unggahan di media sosial yang mengkritik layanan digital instansi Anda dengan nada kasar dan beberapa data yang kurang akurat. Sikap yang paling mencerminkan Etika Digital ASN adalah...",
    "options": [
      "Mengunggah tangkapan layar data internal pengguna tersebut sebagai bukti bahwa ia keliru.",
      "Membuat akun anonim untuk memberi komentar tandingan yang membela instansi.",
      "Membalas komentar dengan akun pribadi menggunakan bahasa yang sama kerasnya untuk membela instansi.",
      "Melaporkan temuan tersebut ke tim humas/pengelola kanal resmi agar ditanggapi secara santun, faktual, dan terverifikasi."
    ],
    "answer": 3,
    "explanation": "Kenapa tidak boleh membalas sendiri di media sosial:\n• Debat emosional memakai akun pribadi atau akun palsu merusak citra ASN, sedangkan mengunggah data internal justru melanggar kerahasiaan data!\n• Jalur paling etis dan profesional adalah melaporkannya ke humas/pengelola akun resmi instansi agar dijawab santun dengan data terverifikasi.",
    "tip": "Kalau instansi dikritik di medsos: jangan debat pakai akun pribadi dan jangan pernah bocorkan data internal — serahkan ke kanal resmi/humas."
  },
  {
    "id": "DIG-04",
    "subtopic": "Digital Ethics — HAKI & Lisensi Software",
    "question": "Seorang rekan di bidang lain meminta Anda menginstalkan perangkat lunak desain grafis versi bajakan (crack) di komputer kantor karena anggaran lisensi tahun ini belum tersedia. Sebagai Pranata Komputer, tindakan yang paling tepat adalah...",
    "options": [
      "Menyuruh rekan tersebut mengunduh dan menginstal sendiri agar bukan tanggung jawab Anda.",
      "Menginstalkan versi bajakan sementara waktu asalkan komputer tidak terhubung ke internet.",
      "Meminjamkan akun pribadi Anda secara diam-diam tanpa melapor.",
      "Menolak secara santun sambil menjelaskan risiko hukum (HAKI) dan keamanan malware, lalu merekomendasikan alternatif perangkat lunak open-source/berlisensi gratis yang legal."
    ],
    "answer": 3,
    "explanation": "Dua bahaya besar memakai aplikasi bajakan (crack) di komputer kantor:\n• Melanggar hukum Hak Cipta (HAKI) dan etika ASN.\n• Sangat sering disusupi virus/ransomware yang bisa mengunci seluruh jaringan kantor.\n• Solusi profesional: tolak dengan sopan, jelaskan risikonya, lalu bantu rekomendasikan aplikasi gratis/open-source yang legal.",
    "tip": "Rumus jawab soal software bajakan: Tolak sopan + Jelaskan risiko HAKI & malware + Tawarkan alternatif legal/open-source."
  },
  {
    "id": "DIG-05",
    "subtopic": "Digital Culture — Misinformasi vs Disinformasi",
    "question": "Perbedaan mendasar antara 'misinformasi' dan 'disinformasi' di ruang digital adalah...",
    "options": [
      "Misinformasi adalah informasi keliru yang disebarkan tanpa niat menipu, sedangkan disinformasi sengaja dibuat dan disebarkan untuk menyesatkan.",
      "Misinformasi berdampak kecil, sedangkan disinformasi selalu berkaitan dengan politik.",
      "Misinformasi berasal dari media resmi, sedangkan disinformasi berasal dari media sosial.",
      "Misinformasi berbentuk teks, sedangkan disinformasi berbentuk video."
    ],
    "answer": 0,
    "explanation": "Bedanya sangat gampang diingat dari niatnya:\n• Misinformasi: informasinya SALAH, tapi orang yang menyebarkan TIDAK sengaja menipu (dia mengira itu benar).\n• Disinformasi: informasinya SALAH, dan memang SENGAJA dibuat/disebarkan untuk menipu.\n• (Tambahan: Malinformasi = informasinya BENAR/fakta, tapi dipakai untuk menyakiti orang, misalnya menyebar data pribadi/doxing).",
    "tip": "Hafal cepat: Mis = salah tak sengaja; Dis = salah SENGAJA menipu; Mal = fakta asli tapi buat menyakiti."
  },
  {
    "id": "DIG-06",
    "subtopic": "Digital Culture — Keberagaman di Ruang Digital",
    "question": "Di grup chat lintas unit kerja instansi, seseorang mengirimkan lelucon yang menyindir dialek suku tertentu. Sebagai bagian dari penerapan Budaya Digital (Digital Culture) berlandaskan Bhinneka Tunggal Ika, langkah terbaik adalah...",
    "options": [
      "Mengingatkan secara santun dan konstruktif (lewat pesan pribadi atau secara umum tanpa mempermalukan) bahwa grup dinas perlu menjaga suasana inklusif dan saling menghormati.",
      "Ikut tertawa agar suasana grup tetap cair dan tidak kaku.",
      "Keluar dari grup kerja secara diam-diam sebagai bentuk protes.",
      "Menyimpan tangkapan layar dan langsung memviralkannya ke media sosial publik."
    ],
    "answer": 0,
    "explanation": "Ruang obrolan kantor termasuk lingkungan kerja yang harus menghargai keberagaman (Bhinneka Tunggal Ika):\n• Ikut tertawa berarti mendukung candaan SARA, sedangkan memviralkan ke publik mempermalukan instansi.\n• Cara terbaik: ingatkan secara sopan (bisa lewat japri atau kalimat halus di grup) agar grup dinas tetap nyaman dan saling menghormati.",
    "tip": "Tegur pelanggaran SARA di grup kantor dengan cara halus, tegas, dan tidak mempermalukan di depan umum."
  },
  {
    "id": "DIG-07",
    "subtopic": "SPBE — Perpres 95 Tahun 2018",
    "question": "Tujuan utama penerapan Sistem Pemerintahan Berbasis Elektronik (SPBE) sesuai Perpres Nomor 95 Tahun 2018 adalah...",
    "options": [
      "Mewajibkan setiap instansi membuat sebanyak mungkin aplikasi mandiri yang terpisah.",
      "Memusatkan seluruh anggaran belanja daerah untuk pembelian perangkat keras.",
      "Mengganti seluruh pegawai ASN dengan sistem kecerdasan buatan sepenuhnya.",
      "Mewujudkan tata kelola pemerintahan yang bersih, efektif, transparan, dan akuntabel serta pelayanan publik yang berkualitas dan terpercaya."
    ],
    "answer": 3,
    "explanation": "Inti tujuan SPBE (Perpres No. 95 Tahun 2018):\n• Mewujudkan pemerintahan yang bersih, efektif, transparan, dan akuntabel serta pelayanan publik yang berkualitas dan terpercaya.\n• SPBE justru mencegah tiap dinas bikin aplikasi sendiri-sendiri yang terpisah — arahnya adalah layanan yang terpadu.",
    "tip": "Kata kunci tujuan SPBE: bersih, efektif, transparan, akuntabel, layanan publik berkualitas & terpadu."
  },
  {
    "id": "DIG-08",
    "subtopic": "SPBE — Aplikasi Umum vs Khusus",
    "question": "Dalam arsitektur SPBE, yang dimaksud dengan 'Aplikasi Umum' adalah...",
    "options": [
      "Aplikasi media sosial gratis yang sering dipakai pegawai sehari-hari.",
      "Aplikasi eksperimental yang dikembangkan sementara oleh unit kerja tertentu.",
      "Aplikasi SPBE yang sama, standar, dan digunakan secara bagi pakai oleh instansi pusat dan/atau pemerintah daerah.",
      "Aplikasi yang hanya boleh digunakan oleh masyarakat umum tanpa login."
    ],
    "answer": 2,
    "explanation": "Di SPBE, aplikasi dibagi menjadi 2 jenis:\n• Aplikasi Umum: aplikasi standar yang dipakai BERSAMA (bagi pakai) oleh banyak instansi pusat & daerah agar hemat anggaran — contohnya SRIKANDI (persuratan), SP4N-LAPOR!, dan e-Kinerja BKN.\n• Aplikasi Khusus: aplikasi unik yang hanya dipakai untuk tugas spesifik satu instansi saja.",
    "tip": "Aplikasi Umum = dipakai bersama lintas instansi (bagi pakai). Aplikasi Khusus = khusus tugas unik satu instansi."
  },
  {
    "id": "DIG-09",
    "subtopic": "Digital Safety — UU PDP (No. 27/2022)",
    "question": "Instansi Anda mengumpulkan data NIK, nomor telepon, dan alamat rumah warga untuk layanan perizinan daring. Seorang vendor meminta salinan mentah basis data warga tersebut untuk riset pemasaran mereka. Berdasarkan UU Perlindungan Data Pribadi (UU No. 27 Tahun 2022), sikap Anda adalah...",
    "options": [
      "Memberikannya setelah menghapus kolom nama, tetapi tetap menyertakan NIK dan nomor telepon.",
      "Memberikannya karena vendor tersebut adalah mitra lama instansi.",
      "Menjual sebagian data untuk menambah pendapatan negara bukan pajak.",
      "Menolak permintaan tersebut karena data pribadi hanya boleh diproses sesuai tujuan pengumpulan yang sah dan persetujuan subjek data."
    ],
    "answer": 3,
    "explanation": "Sesuai UU Perlindungan Data Pribadi (UU No. 27 Tahun 2022):\n• Data warga yang dikumpulkan untuk izin layanan TIDAK boleh diberikan ke vendor untuk riset pemasaran tanpa dasar hukum dan persetujuan warga.\n• Walaupun kolom nama dihapus, NIK dan nomor HP tetap bisa melacak identitas asli seseorang, sehingga tetap wajib dilindungi.",
    "tip": "Data pribadi warga (termasuk NIK & no HP) hanya boleh dipakai sesuai tujuan awalnya — dilarang keras dibagikan ke pihak ketiga!"
  },
  {
    "id": "DIG-10",
    "subtopic": "Digital Skills — Prinsip Least Privilege",
    "question": "Saat membagikan dokumen laporan evaluasi internal melalui layanan cloud storage kepada tim proyek lintas bidang, pengaturan hak akses yang paling sesuai prinsip keamanan 'least privilege' adalah...",
    "options": [
      "Mengirimkan file bersama kata sandi akun utama penyimpanan cloud ke grup chat.",
      "Memberikan akses hanya kepada akun email resmi anggota tim sesuai peran (viewer untuk peninjau, editor untuk penyusun).",
      "Membuka tautan untuk 'Siapa saja yang memiliki link dapat mengedit' agar praktis.",
      "Mengunggah dokumen ke situs berbagi file publik tanpa kata sandi."
    ],
    "answer": 1,
    "explanation": "Prinsip 'least privilege' (hak akses seminimal mungkin):\n• Berikan akses HANYA kepada akun resmi anggota tim, dan batasi sesuai tugasnya (peninjau cukup jadi Viewer, penyusun baru jadi Editor).\n• Jangan pernah memakai tautan terbuka 'Siapa saja yang punya link bisa mengedit' untuk dokumen internal kantor.",
    "tip": "Least privilege = kasih akses ke orang yang tepat saja, dengan izin seminimal mungkin yang cukup untuk bekerja."
  },
  {
    "id": "DIG-11",
    "subtopic": "Digital Skills — Pengolahan Data",
    "question": "Anda mengelola data 5.000 baris peserta pelatihan di spreadsheet dan ingin merangkum total peserta per unit kerja serta rata-rata nilai evaluasi secara cepat tanpa mengubah data mentah. Fitur yang paling tepat digunakan adalah...",
    "options": [
      "Find and Replace secara manual per unit kerja.",
      "Conditional Formatting.",
      "Pivot Table.",
      "Merge & Center pada setiap baris unit kerja."
    ],
    "answer": 2,
    "explanation": "Kenapa Pivot Table jawabannya:\n• Pivot Table dibuat khusus untuk merangkum ribuan baris data secara otomatis (misal total peserta per unit kerja dan rata-ratanya) tanpa mengacak-acak tabel data aslinya.\n• Merge & Center justru merusak data, sedangkan Find & Replace cuma untuk mengganti teks.",
    "tip": "Kalau soal menyebut 'merangkum ribuan baris data berdasarkan kategori secara cepat' → jawabannya pasti Pivot Table."
  },
  {
    "id": "DIG-12",
    "subtopic": "Digital Skills — Operator Pencarian",
    "question": "Anda ingin mencari dokumen peraturan resmi berformat PDF tentang manajemen talenta ASN khusus dari situs pemerintah Indonesia (.go.id) menggunakan mesin pencari. Sintaks pencarian yang paling efektif adalah...",
    "options": [
      "\"manajemen talenta ASN\" site:go.id filetype:pdf",
      "url:manajemen talenta ASN .pdf",
      "manajemen talenta ASN pdf pemerintah",
      "manajemen+talenta+ASN+hanya+pdf"
    ],
    "answer": 0,
    "explanation": "Pecah 3 kode pencarian Google yang dipakai:\n• Tanda kutip \"manajemen talenta ASN\" → mencari frasa yang persis berurutan.\n• site:go.id → hanya menampilkan hasil dari website resmi pemerintah Indonesia.\n• filetype:pdf → hanya menampilkan file berformat PDF.",
    "tip": "Hafal 3 operator cari paling sering keluar: \"frasa persis\", site:domain, dan filetype:pdf."
  },
  {
    "id": "DIG-13",
    "subtopic": "Emerging Tech — AI Generatif di Birokrasi",
    "question": "Seorang pegawai ingin menggunakan layanan AI generatif publik (chatbot AI gratis) untuk meringkas dokumen rahasia negara berisi data kependudukan dan nota dinas strategis. Risiko utama yang harus diwaspadai adalah...",
    "options": [
      "AI tidak mampu membaca bahasa Indonesia dengan baik.",
      "Kebocoran data sensitif/rahasia instansi karena input pengguna berpotensi disimpan atau digunakan melatih model pihak ketiga.",
      "Penggunaan AI selalu dilarang dalam segala bentuk pekerjaan ASN.",
      "Dokumen akan otomatis terhapus dari komputer lokal."
    ],
    "answer": 1,
    "explanation": "Bolehkah ASN pakai AI (seperti ChatGPT/Gemini gratis)? Boleh untuk membantu pekerjaan umum, TAPI ada batasan ketat:\n• Dilarang memasukkan dokumen rahasia negara, nota dinas strategis, atau data pribadi warga ke layanan AI publik.\n• Risikonya: teks yang kita kirim bisa tersimpan di server luar dan dipakai melatih model AI pihak ketiga sehingga terjadi kebocoran data.",
    "tip": "Aturan aman AI di kantor: jangan pernah unggah data rahasia atau data pribadi warga ke AI publik!"
  },
  {
    "id": "DIG-14",
    "subtopic": "Emerging Tech — Model Cloud Computing",
    "question": "Ketika instansi menggunakan aplikasi persuratan elektronik berbasis web (seperti SRIKANDI) atau email dinas tanpa mengelola server, OS, maupun kode aplikasinya, model layanan Cloud Computing tersebut disebut...",
    "options": [
      "SaaS (Software as a Service)",
      "On-Premise Data Center",
      "PaaS (Platform as a Service)",
      "IaaS (Infrastructure as a Service)"
    ],
    "answer": 0,
    "explanation": "Cara paling mudah membedakan 3 jenis Cloud:\n• IaaS (Infrastructure) = sewa mesin/server kosong (kita masih urus OS & aplikasi).\n• PaaS (Platform) = sewa dapur/platform buat tim developer menaruh kode aplikasi.\n• SaaS (Software) = aplikasi jadi yang langsung dipakai lewat browser (seperti SRIKANDI, Gmail/email dinas).",
    "tip": "Ingat perumpamaannya: IaaS = sewa gedung/server; PaaS = sewa dapur coding; SaaS = aplikasi siap pakai langsung klik."
  },
  {
    "id": "DIG-15",
    "subtopic": "SPBE & Data — Satu Data Indonesia",
    "question": "Empat prinsip utama kebijakan Satu Data Indonesia (Perpres No. 39 Tahun 2019) agar data pemerintah mudah dibagi-pakaikan lintas instansi adalah pemenuhan...",
    "options": [
      "Tampilan infografis yang berwarna seragam di semua media sosial.",
      "Penggunaan satu merek komputer yang sama di seluruh Indonesia.",
      "Penyimpanan seluruh data dalam format gambar (JPG/PNG) agar tidak bisa diubah.",
      "Standar Data, Metadata, Interoperabilitas Data, serta Kode Referensi dan/atau Data Induk."
    ],
    "answer": 3,
    "explanation": "Agar data dari kementerian dan daerah bisa nyambung dan tidak berbeda-beda formatnya, Satu Data Indonesia (Perpres 39/2019) mewajibkan 4 prinsip:\n• Standar Data (konsep & format seragam)\n• Metadata (keterangan penjelas data)\n• Interoperabilitas Data (bisa dibagi-pakaikan antar sistem)\n• Kode Referensi dan/atau Data Induk (misal kode wilayah standar).",
    "tip": "Singkatan cepat 4 Prinsip Satu Data Indonesia: S-M-I-K (Standar, Metadata, Interoperabilitas, Kode Referensi)."
  },
  {
    "id": "DIG-16",
    "subtopic": "Digital Safety — Strategi Backup 3-2-1",
    "question": "Untuk meminimalkan risiko kehilangan data akibat serangan ransomware atau bencana fisik, aturan pencadangan data '3-2-1 Backup' berarti...",
    "options": [
      "Backup dilakukan 3 kali sehari, oleh 2 petugas, di 1 flashdisk.",
      "Memiliki minimal 3 salinan data, pada 2 jenis media berbeda, dengan minimal 1 salinan disimpan di lokasi terpisah (offsite/offline).",
      "Menggunakan 3 antivirus, 2 firewall, dan 1 server cadangan.",
      "Menyimpan data selama 3 tahun, dengan 2 kata sandi, dan 1 admin."
    ],
    "answer": 1,
    "explanation": "Arti aturan emas Backup 3–2–1:\n• 3 = punya minimal 3 salinan data (1 data utama + 2 cadangan).\n• 2 = disimpan di 2 jenis media berbeda (misal server + hard disk eksternal/cloud).\n• 1 = minimal 1 salinan ditaruh di lokasi terpisah/offline supaya kalau kantor kena ransomware atau kebakaran, data masih selamat.",
    "tip": "Ingat angka 3–2–1: 3 salinan, 2 media beda, 1 di luar kantor/offline."
  },
  {
    "id": "DIG-17",
    "subtopic": "Digital Safety — Wi-Fi Publik & VPN",
    "question": "Saat dinas luar kota di bandara, Anda terpaksa mengakses sistem internal kantor melalui jaringan Wi-Fi publik. Langkah keamanan minimal yang wajib dilakukan adalah...",
    "options": [
      "Mematikan layar otomatis agar koneksi tidak putus.",
      "Menggunakan koneksi VPN resmi instansi atau tethering pribadi, serta memastikan situs menggunakan protokol HTTPS.",
      "Menonaktifkan firewall sementara supaya sinyal Wi-Fi lebih stabil.",
      "Membuka akses melalui mode Incognito karena Incognito mengenkripsi seluruh lalu lintas Wi-Fi."
    ],
    "answer": 1,
    "explanation": "Wi-Fi gratis di bandara/kafe sangat rawan disadap orang di jaringan yang sama:\n• Gunakan VPN resmi kantor (atau hotspot HP pribadi) dan pastikan alamat web memakai HTTPS agar data terenkripsi.\n• Hati-hati jebakan: mode Incognito di browser TIDAK mengenkripsi Wi-Fi — Incognito cuma tidak menyimpan riwayat browsing di laptop Anda!",
    "tip": "Mode Incognito BUKAN pelindung dari penyadapan Wi-Fi publik — yang melindungi adalah VPN atau tethering pribadi + HTTPS."
  },
  {
    "id": "DIG-18",
    "subtopic": "Digital Ethics — Tanda Tangan Elektronik (TTE)",
    "question": "Keunggulan utama Tanda Tangan Elektronik (TTE) tersertifikasi (misalnya BSrE BSSN) dibandingkan gambar tanda tangan hasil scan yang ditempel di PDF adalah...",
    "options": [
      "Menjamin autentikasi identitas penanda tangan, integritas dokumen (mendeteksi perubahan isi), dan nir-sangkal (non-repudiation) yang berkekuatan hukum.",
      "Tampilannya lebih rapi dan ukuran file selalu lebih kecil.",
      "Bisa dibuat oleh siapa saja tanpa verifikasi identitas.",
      "Membuat dokumen otomatis tidak dapat dicetak di kertas."
    ],
    "answer": 0,
    "explanation": "Bedanya TTE tersertifikasi (BSrE BSSN) dengan gambar tanda tangan hasil scan yang ditempel di PDF:\n• Tanda tangan scan gampang dicuri dan ditempel ke dokumen palsu.\n• TTE tersertifikasi memakai sertifikat elektronik yang menjamin 3 hal sah di mata hukum: identitas penanda tangan asli (autentikasi), isi dokumen belum diubah walau 1 huruf (integritas), dan penanda tangan tidak bisa mengelak (nir-sangkal).",
    "tip": "3 jaminan TTE tersertifikasi BSrE: Asli orangnya (autentikasi), Utuh isinya (integritas), Tidak bisa disangkal (nir-sangkal)."
  },
  {
    "id": "DIG-19",
    "subtopic": "Digital Culture — Jejak Digital",
    "question": "Yang dimaksud dengan 'jejak digital pasif' (passive digital footprint) adalah...",
    "options": [
      "Komentar dan foto yang sengaja diunggah pengguna ke media sosial.",
      "Dokumen PDF yang sengaja dipublikasikan di website instansi.",
      "Email kedinasan yang tersimpan di folder arsip.",
      "Data yang terekam secara otomatis tanpa disadari langsung oleh pengguna saat beraktivitas daring, seperti alamat IP, cookies, dan riwayat lokasi."
    ],
    "answer": 3,
    "explanation": "Bedakan 2 jenis jejak digital Anda:\n• Jejak Digital AKTIF: informasi yang memang SENGAJA Anda ketik atau unggah sendiri (foto medsos, komentar, email).\n• Jejak Digital PASIF: data yang terekam OTOMATIS oleh sistem tanpa Anda sadari (alamat IP, cookies situs, riwayat lokasi, log kunjungan).",
    "tip": "Aktif = kita sengaja unggah; Pasif = terekam otomatis di balik layar oleh sistem."
  },
  {
    "id": "DIG-20",
    "subtopic": "SPBE — Interoperabilitas & SPLP",
    "question": "Sebuah instansi ingin agar aplikasi perizinannya memvalidasi data kependudukan secara otomatis dan real-time dari instansi lain tanpa mengirim file Excel mingguan. Pendekatan terbaik sesuai arsitektur SPBE adalah...",
    "options": [
      "Menyalin seluruh database kependudukan nasional ke komputer lokal petugas.",
      "Meminta akses langsung (direct login) ke server basis data utama instansi lain sebagai superadmin.",
      "Mengintegrasikan kedua sistem melalui pertukaran data terstandar menggunakan API via Sistem Penghubung Layanan Pemerintah (SPLP).",
      "Mengirimkan file CSV terenkripsi melalui grup pesan instan setiap pagi."
    ],
    "answer": 2,
    "explanation": "Kenapa pertukaran data antarinstansi harus lewat API & SPLP:\n• Kirim file Excel manual rawan salah ketik dan datanya cepat basi, sedangkan memberi akses login superadmin database sangat berbahaya secara keamanan.\n• Melalui API di Sistem Penghubung Layanan Pemerintah (SPLP), kedua aplikasi saling bertukar data real-time secara aman, tercatat, dan sesuai standar SPBE.",
    "tip": "Integrasi antar aplikasi pemerintah yang benar selalu memakai API lewat SPLP (Sistem Penghubung Layanan Pemerintah)."
  },
  {
    "id": "DIG-21",
    "subtopic": "SPBE — 6 Domain Arsitektur SPBE",
    "question": "Berdasarkan Perpres No. 95 Tahun 2018 (dan Perpres No. 132 Tahun 2022 tentang Arsitektur SPBE Nasional), enam domain utama Arsitektur SPBE terdiri dari...",
    "options": [
      "Perangkat Keras, Perangkat Lunak, Jaringan LAN, Website, Media Sosial, dan Anggaran.",
      "Proses Bisnis, Data & Informasi, Infrastruktur SPBE, Aplikasi SPBE, Keamanan SPBE, dan Layanan SPBE.",
      "Perencanaan, Pengadaan, Pembangunan, Pengujian, Operasional, dan Penghapusan.",
      "Integritas, Kerja Sama, Komunikasi, Pelayanan Publik, Perubahan, dan Keputusan."
    ],
    "answer": 1,
    "explanation": "Arsitektur SPBE Nasional terdiri dari tepat 6 domain yang saling terhubung:\n• Proses Bisnis\n• Data dan Informasi\n• Infrastruktur SPBE\n• Aplikasi SPBE\n• Keamanan SPBE\n• Layanan SPBE",
    "tip": "Urutkan alurnya biar gampang hafal: Bisnis → Data → Infrastruktur → Aplikasi → Keamanan → Layanan."
  },
  {
    "id": "DIG-22",
    "subtopic": "SPBE — Pusat Data Nasional (PDN)",
    "question": "Salah satu kebijakan strategis dalam ekosistem SPBE terkait infrastruktur komputasi pemerintah adalah pemanfaatan Pusat Data Nasional (PDN). Manfaat utama konsolidasi ke PDN dibandingkan setiap dinas membangun ruang server sendiri adalah...",
    "options": [
      "Meningkatkan efisiensi anggaran belanja server, memperkuat standar keamanan fisik/siber, serta memudahkan integrasi dan interoperabilitas data nasional.",
      "Menghilangkan seluruh peran Pranata Komputer di instansi daerah.",
      "Membuat setiap instansi bebas memakai format data yang berbeda-beda.",
      "Menjamin aplikasi tidak perlu pernah diperbarui kodenya lagi."
    ],
    "answer": 0,
    "explanation": "Kenapa pemerintah mendorong konsolidasi ke Pusat Data Nasional (PDN):\n• Kalau setiap dinas membangun ruang server sendiri, biayanya boros dan standar keamanannya tidak merata (rentan diretas).\n• Dengan PDN, anggaran jauh lebih hemat, keamanan fisik/siber terstandar nasional, dan integrasi data antarinstansi jauh lebih mudah.",
    "tip": "Manfaat inti PDN: hemat anggaran server + standar keamanan terpusat + memudahkan integrasi data."
  },
  {
    "id": "DIG-23",
    "subtopic": "Emerging Tech — Big Data (Karakteristik V)",
    "question": "Dalam konsep Big Data yang dimanfaatkan untuk analitik kebijakan publik, tiga karakteristik dasar (3V) yang paling mendasar adalah...",
    "options": [
      "Validity (validitas), Value (harga), dan View (tampilan).",
      "Volume (ukuran sangat besar), Velocity (kecepatan aliran tinggi), dan Variety (keragaman format terstruktur & tidak terstruktur).",
      "Version (versi), Visual (tampilan), dan Vendor (penyedia).",
      "Virtual (maya), Voltage (tegangan), dan Voice (suara)."
    ],
    "answer": 1,
    "explanation": "Tiga ciri klasik (3V) Big Data:\n• Volume: jumlah datanya super besar (raksasa).\n• Velocity: kecepatan data masuk dan diproses sangat cepat (real-time).\n• Variety: bentuk datanya beragam (tabel angka, teks chat, foto, video, sinyal sensor).\n• (Dalam versi 5V ditambah Veracity/keakuratan dan Value/nilai manfaat).",
    "tip": "Hafalkan 3V Big Data: Volume (besar), Velocity (cepat), Variety (beragam)."
  },
  {
    "id": "DIG-24",
    "subtopic": "Emerging Tech — Machine Learning vs AI",
    "question": "Sebuah instansi ingin membangun sistem yang secara otomatis mempelajari ribuan data historis pengaduan masyarakat untuk memprediksi kategori keluhan dan memprioritaskan aduan darurat tanpa diprogram aturan 'if-else' satu per satu. Teknologi yang paling tepat menggambarkan kemampuan ini adalah...",
    "options": [
      "Static HTML Website.",
      "Virtual Private Network (VPN).",
      "Domain Name System (DNS).",
      "Machine Learning (bagian dari Artificial Intelligence)."
    ],
    "answer": 3,
    "explanation": "Kenapa ini disebut Machine Learning (bagian dari AI):\n• Pada program biasa, programmer harus menulis aturan 'jika begini maka begitu' satu per satu.\n• Pada Machine Learning, komputer 'belajar sendiri' dari ribuan data aduan masa lalu sehingga mampu memprediksi kategori dan prioritas aduan baru secara otomatis.",
    "tip": "Ciri khas soal Machine Learning: sistem belajar pola dari data historis untuk memprediksi atau mengelompokkan data baru."
  },
  {
    "id": "DIG-25",
    "subtopic": "Emerging Tech — Robotic Process Automation (RPA)",
    "question": "Sebuah unit kepegawaian setiap bulan memindahkan data rutin yang sama berulang kali dari ratusan formulir standar ke sistem pelaporan lain tanpa memerlukan pertimbangan kompleks. Teknologi otomatisasi perangkat lunak yang dirancang khusus untuk meniru langkah kerja berulang berbasis aturan tersebut disebut...",
    "options": [
      "Blockchain",
      "Robotic Process Automation (RPA)",
      "Augmented Reality (AR)",
      "Edge Computing"
    ],
    "answer": 1,
    "explanation": "Pahami konsep RPA (Robotic Process Automation) secara sederhana:\n• RPA adalah 'robot perangkat lunak' (bukan robot besi) yang meniru klik dan ketikan manusia untuk pekerjaan kantor yang berulang-ulang dan aturannya selalu sama (seperti salin-tempel ratusan formulir standar tiap bulan).\n• Hasilnya lebih cepat dan bebas salah ketik.",
    "tip": "Kata kunci RPA: pekerjaan administratif yang itu-itu saja (repetitif), jumlah banyak, aturannya jelas."
  },
  {
    "id": "DIG-26",
    "subtopic": "Emerging Tech — Internet of Things (IoT)",
    "question": "Pemerintah daerah memasang sensor tinggi muka air sungai dan curah hujan yang mengirimkan data secara otomatis setiap menit melalui jaringan internet ke pusat kendali penanggulangan bencana untuk peringatan dini banjir. Penerapan teknologi ini merupakan contoh nyata dari...",
    "options": [
      "Internet of Things (IoT)",
      "Peer-to-Peer File Sharing",
      "Cryptography Hashing",
      "Content Management System (CMS)"
    ],
    "answer": 0,
    "explanation": "Ciri khas Internet of Things (IoT):\n• Benda fisik/sensor di dunia nyata (seperti sensor tinggi air sungai, sensor suhu, lampu jalan) dihubungkan ke internet.\n• Sensor tersebut otomatis mengirim data setiap menit ke pusat kendali tanpa perlu petugas datang mengukur manual.",
    "tip": "Ada sensor fisik + koneksi internet + kirim data otomatis real-time = pasti Internet of Things (IoT)."
  },
  {
    "id": "DIG-27",
    "subtopic": "Emerging Tech — Blockchain di Pemerintahan",
    "question": "Karakteristik utama teknologi Blockchain yang membuatnya menarik dikaji untuk pencatatan dokumen publik seperti verifikasi ijazah atau rantai pasok logistik bantuan adalah...",
    "options": [
      "Meningkatkan ukuran resolusi gambar dokumen secara otomatis.",
      "Buku besar terdistribusi (distributed ledger) yang transparan, terenkripsi, dan sangat sulit dimanipulasi secara sepihak (immutable).",
      "Data disimpan terpusat di satu komputer tunggal agar mudah diubah sewaktu-waktu.",
      "Menghapus kebutuhan koneksi jaringan internet sepenuhnya."
    ],
    "answer": 1,
    "explanation": "Kenapa Blockchain cocok dikaji untuk verifikasi ijazah atau data publik penting:\n• Catatannya tidak disimpan di satu komputer saja, melainkan tersebar (terdistribusi) dan saling terkunci dengan enkripsi.\n• Akibatnya, tidak ada satu pihak pun yang bisa mengubah atau memalsukan data secara diam-diam (bersifat immutable / tidak dapat diubah sepihak).",
    "tip": "Kata kunci Blockchain: buku besar tersebar + transparan + tidak bisa dipalsukan/diubah sepihak (immutable)."
  },
  {
    "id": "DIG-28",
    "subtopic": "Digital Safety — Zero Trust Architecture",
    "question": "Prinsip inti dari pendekatan keamanan siber modern 'Zero Trust Architecture' yang mulai diadopsi instansi pemerintah adalah...",
    "options": [
      "Menghapus seluruh akun pengguna setiap akhir pekan.",
      "Mempercayai semua perangkat dan pengguna secara otomatis selama sudah berada di dalam jaringan LAN kantor.",
      "'Never trust, always verify' — setiap permintaan akses (baik dari dalam maupun luar jaringan) wajib diverifikasi identitas, perangkat, dan hak akses minimumnya secara berkelanjutan.",
      "Memutus seluruh koneksi internet kantor agar tidak ada serangan siber."
    ],
    "answer": 2,
    "explanation": "Prinsip keamanan siber 'Zero Trust' sangat mudah diingat:\n• Cara lama menganggap 'asal sudah masuk jaringan LAN/Wi-Fi kantor, berarti aman'. Padahal kalau 1 laptop kena virus, seluruh kantor bisa jebol!\n• Zero Trust menganut prinsip 'Never trust, always verify': setiap akses — dari luar maupun dari dalam kantor — tetap wajib dicek identitas, perangkat, dan batas hak aksesnya.",
    "tip": "Zero Trust = jangan langsung percaya walau di dalam jaringan kantor sendiri; selalu verifikasi setiap akses!"
  },
  {
    "id": "DIG-29",
    "subtopic": "Digital Safety — Peran CSIRT & BSSN",
    "question": "Saat terdeteksi indikasi peretasan (defacement atau pencurian data) pada situs web resmi instansi, fungsi utama tim CSIRT (Computer Security Incident Response Team) instansi bersama BSSN adalah...",
    "options": [
      "Melakukan identifikasi, isolasi/penahanan (containment), pemulihan sistem, investigasi forensik akar insiden, serta pelaporan dan pencegahan agar tidak terulang.",
      "Langsung memformat seluruh komputer di kantor tanpa menyimpan bukti log.",
      "Menyembunyikan insiden dari pimpinan agar citra instansi tidak rusak.",
      "Membayar tebusan kepada peretas secara diam-diam."
    ],
    "answer": 0,
    "explanation": "Langkah standar tim CSIRT & BSSN saat situs instansi diretas:\n• Jangan diam saja demi jaga citra, jangan bayar tebusan ke peretas, dan jangan langsung format PC karena bukti digitalnya bakal hilang!\n• Yang benar: identifikasi serangan, isolasi sistem agar tidak menyebar, simpan bukti log untuk investigasi, pulihkan dari backup bersih, lalu laporkan dan perbaiki celahnya.",
    "tip": "Saat kena serangan siber: Isolasi → Simpan log bukti → Pulihkan dari backup bersih → Lapor CSIRT/BSSN. Jangan pernah bayar tebusan!"
  },
  {
    "id": "DIG-30",
    "subtopic": "Digital Safety — Social Engineering",
    "question": "Seseorang menelepon meja resepsionis mengaku sebagai teknisi pusat yang sedang menangani gangguan mendadak dan meminta petugas membacakan kode OTP yang baru masuk ke ponsel admin aplikasi. Teknik serangan ini dikenal sebagai...",
    "options": [
      "DDoS (Distributed Denial of Service)",
      "SQL Injection",
      "Brute Force Attack",
      "Social Engineering (Rekayasa Sosial / Vishing)"
    ],
    "answer": 3,
    "explanation": "Kenapa disebut Social Engineering (Rekayasa Sosial):\n• Penyerang tidak membobol kode server, melainkan 'membobol psikologi manusia' dengan berpura-pura jadi teknisi pusat dalam situasi darurat agar korban panik lalu membacakan kode OTP.\n• Bila dilakukan lewat telepon, teknik ini juga disebut Vishing (voice phishing).",
    "tip": "Ingat: kode OTP adalah rahasia mutlak — petugas/admin resmi TIDAK PERNAH meminta kode OTP!"
  },
  {
    "id": "DIG-31",
    "subtopic": "Digital Safety — Pembaruan Perangkat (Patching)",
    "question": "Mengapa menunda pembaruan keamanan (security patch) pada sistem operasi dan aplikasi server instansi merupakan risiko keamanan digital yang serius?",
    "options": [
      "Karena dokumen Word tidak lagi bisa dibuka di komputer lain.",
      "Karena server akan otomatis mati permanen setelah 30 hari.",
      "Karena celah keamanan (vulnerability) yang sudah diketahui publik dapat langsung dieksploitasi penyerang jika belum ditambal.",
      "Karena warna ikon aplikasi akan berubah menjadi kusam."
    ],
    "answer": 2,
    "explanation": "Fungsi utama Security Patch (pembaruan keamanan):\n• Pembuat sistem operasi/aplikasi merilis update untuk menambal celah keamanan baru yang baru ditemukan.\n• Begitu celah diumumkan ke publik, peretas langsung berburu server yang belum di-update — jadi menunda patching sama saja membiarkan pintu rumah rusak tidak diperbaiki.",
    "tip": "Rutin memasang security patch menutup celah lama sebelum sempat dimanfaatkan ransomware/peretas."
  },
  {
    "id": "DIG-32",
    "subtopic": "Digital Culture — Verifikasi Deepfake & Hoaks Visual",
    "question": "Beredar video singkat yang tampak menampilkan seorang pejabat pimpinan instansi mengumumkan pembagian dana bantuan instan melalui tautan pendaftaran berbayar. Namun gerak bibirnya agak kaku dan tidak ada pengumuman di situs resmi. Langkah literasi digital yang tepat adalah...",
    "options": [
      "Langsung mendaftar karena wajah dan suaranya tampak mirip pejabat tersebut.",
      "Mengunduh videonya lalu membagikannya ke grup keluarga dengan tulisan 'katanya benar'.",
      "Mewaspadai potensi manipulasi AI (deepfake), memverifikasi lewat situs/media sosial resmi instansi dan kanal cek fakta, serta tidak menyebarkan maupun mengklik tautannya.",
      "Mengisi formulir dengan data NIK rekan kerja untuk mengetes keasliannya."
    ],
    "answer": 2,
    "explanation": "Di era AI sekarang, wajah dan suara pejabat bisa dipalsukan dengan sangat mirip (Deepfake):\n• Tanda bahaya di video ini: gerak bibir kaku, ada tautan pendaftaran berbayar, dan tidak ada pengumuman di situs resmi.\n• Selalu cek kebenaran di situs resmi (.go.id) atau kanal cek fakta — jangan klik tautannya dan jangan ikut menyebarkan.",
    "tip": "Video mirip pejabat belum tentu asli (waspadai Deepfake AI) — wajib cek ulang ke situs/medsos resmi instansi!"
  },
  {
    "id": "DIG-33",
    "subtopic": "Digital Culture — Ekosistem & Kedaulatan Digital",
    "question": "Salah satu wujud penerapan Budaya Digital (Digital Culture) yang mendorong kemandirian bangsa dalam birokrasi adalah...",
    "options": [
      "Menggunakan media sosial hanya untuk hiburan di jam kerja.",
      "Menolak seluruh teknologi yang berasal dari luar negeri meskipun belum ada penggantinya.",
      "Membatasi akses masyarakat terhadap informasi publik yang seharusnya terbuka.",
      "Mengutamakan penggunaan produk/aplikasi dalam negeri yang memenuhi standar keamanan serta mempromosikan konten positif kebangsaan dan pelayanan publik di ruang digital."
    ],
    "answer": 3,
    "explanation": "Budaya Digital (Digital Culture) berlandaskan nilai Pancasila & cinta tanah air:\n• Diwujudkan dengan mendukung produk/aplikasi dalam negeri yang aman dan berkualitas, menyebarkan konten positif kebangsaan, serta mendukung keterbukaan informasi publik.\n• Bukan berarti anti-teknologi asing secara ekstrem atau membatasi informasi publik yang memang hak warga.",
    "tip": "Budaya Digital ASN = cinta produk lokal berkualitas + konten positif Pancasila + ramah keterbukaan informasi."
  },
  {
    "id": "DIG-34",
    "subtopic": "Digital Ethics — Netiquette & Komunikasi Daring",
    "question": "Saat berkomunikasi dalam rapat daring (video conference) resmi dan email kedinasan lintas instansi, praktik 'netiquette' (etika berinternet) yang paling profesional adalah...",
    "options": [
      "Menulis seluruh isi email dengan HURUF KAPITAL agar dianggap penting dan cepat dibaca.",
      "Mengirimkan pesan di grup dinas hanya bertuliskan 'P' berulang kali sampai dijawab.",
      "Menggunakan subjek email yang jelas dan spesifik, menyapa dengan santun, menyalakan kamera/mematikan mikrofon (mute) saat tidak berbicara di rapat daring, serta tidak mengirim pesan kerja mendesak tengah malam kecuali kondisi darurat.",
      "Membalas seluruh email dengan tombol 'Reply All' meskipun hanya ditujukan untuk satu orang."
    ],
    "answer": 2,
    "explanation": "Aturan sopan santun di internet (Netiquette) untuk ASN:\n• Gunakan subjek email yang jelas dan bahasa santun.\n• Hindari menulis HURUF KAPITAL SEMUA (di dunia digital itu dianggap membentak/marah) dan hindari spam chat 'P' berkali-kali.\n• Saat rapat daring, matikan mikrofon (mute) ketika tidak berbicara agar suara latar tidak mengganggu.",
    "tip": "Netiquette wajib: subjek jelas, tidak pakai huruf kapital semua, mute mic saat tidak bicara, dan bijak memakai Reply All."
  },
  {
    "id": "DIG-35",
    "subtopic": "Digital Ethics — Keterbukaan Informasi vs Data Rahasia",
    "question": "Berdasarkan keseimbangan antara UU Keterbukaan Informasi Publik (UU KIP) dan UU Perlindungan Data Pribadi (UU PDP), dokumen manakah yang BOLEH dipublikasikan secara terbuka di portal PPID instansi?",
    "options": [
      "Laporan kinerja instansi, ringkasan anggaran program, standar pelayanan publik, dan statistik layanan agregat yang telah dianonimisasi.",
      "Konfigurasi kata sandi server dan peta celah kerentanan hasil uji penetrasi (pentest).",
      "Salinan berkas rekam medis pegawai dan laporan hasil pemeriksaan psikologis individu.",
      "Daftar nama peserta seleksi beserta NIK lengkap, nomor HP pribadi, dan alamat rumah."
    ],
    "answer": 0,
    "explanation": "Pahami batas antara keterbukaan (UU KIP) dan kerahasiaan (UU PDP):\n• WAJIB DIBUKA ke publik: laporan kinerja, ringkasan anggaran, standar layanan, dan angka statistik gabungan (tanpa nama/identitas warga).\n• WAJIB DIRAHASIAKAN: data pribadi warga (NIK, nomor HP, alamat, rekam medis) serta password/celah keamanan server.",
    "tip": "Buka data kinerja, anggaran & statistik gabungan; tutupi data pribadi individu (NIK/HP) & detail keamanan server."
  },
  {
    "id": "DIG-36",
    "subtopic": "Digital Skills — Manajemen Versi & Kolaborasi Dokumen",
    "question": "Tim Anda yang terdiri dari 5 orang harus menyusun satu dokumen pedoman teknis secara bersamaan dalam 3 hari. Agar tidak terjadi kekacauan file seperti 'Pedoman_Final_v2_RevisiBudi_FIX.docx', praktik Digital Skills terbaik adalah...",
    "options": [
      "Mengirim file Word bolak-balik lewat grup WhatsApp dan saling menimpa file.",
      "Menggunakan dokumen kolaboratif berbasis cloud instansi (atau sistem version control) yang mendukung penyuntingan bersamaan, riwayat versi (version history), dan fitur komentar/saran.",
      "Menunjuk satu orang mengetik sementara 4 orang lain mendikte lewat telepon.",
      "Mencetak dokumen lalu menggabungkan coretan tangan di akhir hari."
    ],
    "answer": 1,
    "explanation": "Kenapa kirim-kiriman file Word di grup WA bikin kacau:\n• Tiap orang mengedit salinan berbeda sehingga muncul banyak versi yang saling menimpa.\n• Solusi modernnya: pakai 1 dokumen kolaboratif di cloud instansi (satu sumber kebenaran / single source of truth) yang otomatis mencatat riwayat versi dan komentar tiap anggota.",
    "tip": "Kerja bareng 1 dokumen = pakai dokumen cloud kolaboratif dengan riwayat versi, bukan kirim bolak-balik di WA."
  },
  {
    "id": "DIG-37",
    "subtopic": "Digital Skills — Literasi Data & Visualisasi",
    "question": "Anda ingin menyajikan tren perkembangan jumlah permohonan layanan daring bulanan dari Januari hingga Desember selama 3 tahun terakhir kepada pimpinan agar pola kenaikan musiman langsung terlihat. Jenis grafik yang paling tepat adalah...",
    "options": [
      "Diagram Lingkaran (Pie Chart) dengan 36 irisan.",
      "Diagram Pencar (Scatter Plot) tanpa sumbu waktu.",
      "Diagram Garis (Line Chart) berdasarkan deret waktu.",
      "Tabel teks mentah berisi 1.000 baris tanpa ringkasan."
    ],
    "answer": 2,
    "explanation": "Cara cepat memilih jenis grafik data yang tepat:\n• Mau lihat TREN NAIK-TURUN dari waktu ke waktu (Januari–Desember selama 3 tahun) → paling pas Diagram Garis (Line Chart).\n• Diagram Lingkaran (Pie Chart) cuma cocok untuk membandingkan persentase beberapa kategori (maksimal 4–5 irisan), bukan 36 bulan!",
    "tip": "Hafalkan pasangan grafik: Tren waktu → Line Chart; Bandingkan kategori → Bar Chart; Proporsi sedikit bagian → Pie Chart."
  },
  {
    "id": "DIG-38",
    "subtopic": "SPBE — Manajemen Risiko & Audit TIK",
    "question": "Dalam tata kelola SPBE (PermenPANRB tentang Manajemen Risiko SPBE), tujuan utama pelaksanaan Audit TIK (Audit Infrastruktur, Aplikasi, dan Keamanan SPBE) secara berkala adalah...",
    "options": [
      "Memastikan kesesuaian penerapan standar teknis, keandalan sistem, efektivitas pengendalian risiko, serta memberikan rekomendasi perbaikan berkelanjutan.",
      "Mengganti seluruh aplikasi yang ada setiap satu tahun sekali.",
      "Mencari-cari kesalahan pribadi pegawai pengelola aplikasi untuk diberi sanksi.",
      "Menunda peluncuran seluruh inovasi layanan digital."
    ],
    "answer": 0,
    "explanation": "Tujuan Audit TIK dalam SPBE sering disalahpahami sebagai 'mencari kesalahan orang':\n• Padahal tujuan sebenarnya adalah mengecek apakah Infrastruktur, Aplikasi, dan Keamanan SPBE sudah sesuai standar teknis serta memberi rekomendasi perbaikan agar layanan makin andal.",
    "tip": "Ingat 3 objek Audit TIK SPBE: Infrastruktur, Aplikasi, dan Keamanan — tujuannya perbaikan berkelanjutan."
  },
  {
    "id": "DIG-39",
    "subtopic": "Digital Safety — Kriptografi Dasar (Enkripsi vs Hashing)",
    "question": "Saat merancang mekanisme penyimpanan kata sandi pengguna pada aplikasi layanan instansi, praktik keamanan yang benar adalah...",
    "options": [
      "Menyimpan kata sandi dalam bentuk teks biasa (plaintext) agar admin mudah membantu jika pengguna lupa.",
      "Menyimpan kata sandi menggunakan fungsi hash kriptografi satu arah yang kuat disertai salt (misalnya Argon2/bcrypt), bukan teks biasa.",
      "Menyimpan kata sandi di file Excel terpisah di komputer admin.",
      "Mengubah urutan huruf kata sandi dari belakang ke depan saja."
    ],
    "answer": 1,
    "explanation": "Bedakan Enkripsi vs Hashing saat menyimpan kata sandi di database:\n• Menyimpan password sebagai teks biasa (plaintext) sangat fatal — jika database bocor, semua akun langsung terbuka!\n• Password wajib disimpan dengan Hashing satu arah (seperti bcrypt/Argon2) ditambah 'salt' acak, sehingga bahkan admin pun tidak bisa membaca password asli pengguna.",
    "tip": "Password di database WAJIB di-hash satu arah + salt (tidak boleh plaintext dan tidak boleh mudah dikembalikan ke teks asli)."
  },
  {
    "id": "DIG-40",
    "subtopic": "Digital Culture — Digital Well-being & Produktivitas",
    "question": "Di era kerja hibrida dan grup koordinasi instan, banyak pegawai mengalami kelelahan digital (digital burnout) akibat notifikasi terus-menerus di luar jam kerja. Praktik budaya kerja digital yang sehat adalah...",
    "options": [
      "Menghapus semua grup koordinasi kantor dan kembali ke surat kertas saja.",
      "Mematikan semua ponsel kantor selamanya termasuk saat jam dinas.",
      "Menyepakati etika komunikasi kerja (misal memisahkan kanal informasi rutin dan jalur darurat, menjadwalkan pengiriman email di jam kerja, dan menghormati waktu istirahat rekan kecuali insiden kritis).",
      "Membalas seluruh pesan grup dalam waktu kurang dari 10 detik selama 24 jam penuh."
    ],
    "answer": 2,
    "explanation": "Budaya kerja digital yang sehat (Digital Well-being) mencegah pegawai stres karena notifikasi 24 jam:\n• Caranya bukan mematikan HP selamanya, melainkan menyepakati aturan bersama: pisahkan grup info rutin dan jalur insiden darurat, jadwalkan email di jam kerja, serta hormati waktu istirahat rekan kecuali kondisi kritis.",
    "tip": "Kerja digital yang sehat = tetap sigap saat insiden darurat, tapi tertib menjaga batas waktu kerja untuk urusan rutin."
  },
  {
    "id": "DIG-41",
    "subtopic": "Digital Skills — Shortcut & Efisiensi Perangkat",
    "question": "Saat bekerja di ruang rapat atau meninjau data rahasia kepegawaian lalu Anda harus meninggalkan meja sebentar untuk ke toilet, kombinasi tombol pintas (shortcut) Windows tercepat untuk langsung mengunci layar komputer adalah...",
    "options": [
      "Ctrl + Z",
      "Windows + L",
      "Alt + F4",
      "Ctrl + C"
    ],
    "answer": 1,
    "explanation": "Fungsi tombol pintas Windows yang wajib dikuasai setiap ASN:\n• Windows + L (Lock) → langsung mengunci layar komputer dalam 1 detik agar tidak dibuka orang lain.\n• Ctrl + C untuk menyalin, Alt + F4 menutup aplikasi, dan Ctrl + Z membatalkan ketikan terakhir.",
    "tip": "Biasakan menekan Windows + L setiap kali beranjak dari meja kerja — ini bagian penting dari Digital Skills sekaligus Digital Safety!"
  },
  {
    "id": "DIG-42",
    "subtopic": "Digital Skills — Format Berkas & Aksesibilitas Dokumen",
    "question": "Anda harus membagikan surat edaran resmi instansi kepada seluruh pegawai dan masyarakat agar tata letak, huruf, dan tabelnya tidak berubah berantakan saat dibuka di HP maupun komputer berbeda. Format file yang paling tepat digunakan adalah...",
    "options": [
      "PDF (Portable Document Format)",
      "BMP (Bitmap tidak terkompresi)",
      "TXT (Plain Text)",
      "DOCX mentah yang masih terbuka diedit"
    ],
    "answer": 0,
    "explanation": "Kenapa PDF standar resmi dokumen edaran:\n• PDF mengunci tata letak, font, dan margin sehingga tampil persis sama di HP, tablet, Windows, maupun Mac.\n• File DOCX mentah mudah berubah tampilannya dan rentan diubah isinya secara tidak sengaja.",
    "tip": "Dokumen resmi final untuk disebarkan → selalu ekspor ke PDF (dan gunakan TTE jika perlu tanda tangan resmi)."
  },
  {
    "id": "DIG-43",
    "subtopic": "Digital Safety — Manajemen Kata Sandi (Password Hygiene)",
    "question": "Dari empat kebiasaan pengelolaan kata sandi berikut, manakah praktik keamanan digital yang PALING AMAN untuk akun-akun kedinasan ASN?",
    "options": [
      "Menggunakan tanggal lahir atau NIP sendiri sebagai kata sandi akun SSO.",
      "Menempelkan catatan kata sandi di kertas sticky note di tepi monitor komputer kantor.",
      "Menggunakan kata sandi unik dan panjang (kombinasi huruf besar-kecil, angka, simbol atau frasa sandi) yang berbeda untuk tiap layanan penting, serta menyimpannya secara aman dengan password manager terpercaya.",
      "Memakai satu kata sandi yang sama di semua akun dinas dan media sosial pribadi agar tidak lupa."
    ],
    "answer": 2,
    "explanation": "Tiga bahaya terbesar pada kata sandi adalah: memakai password sama di banyak akun (kalau 1 bocor, semua ikut bobol), memakai data mudah ditebak (NIP/tanggal lahir), dan menempelkan password di meja.\n• Password panjang, unik tiap layanan, dan dikelola aman adalah standar Digital Safety terbaik.",
    "tip": "Password kuat = panjang (≥12 karakter/frasa sandi) + unik tiap akun + tidak pakai NIP/tanggal lahir + aktifkan MFA."
  },
  {
    "id": "DIG-44",
    "subtopic": "Digital Safety — Bahaya Media Penyimpanan Asing (USB)",
    "question": "Anda menemukan sebuah flashdisk tak bertuan tergeletak di area parkir kantor. Sebagai ASN yang sadar keamanan digital (Digital Safety), tindakan paling aman adalah...",
    "options": [
      "Membawanya pulang lalu memformatnya di laptop pribadi yang berisi data kerja.",
      "Mencolokkannya ke komputer resepsionis yang dipakai melayani warga.",
      "Langsung mencolokkannya ke PC kantor untuk melihat siapa pemiliknya dari daftar file di dalamnya.",
      "Tidak mencolokkannya ke komputer kantor yang terhubung jaringan, lalu menyerahkannya ke petugas keamanan/tim TI untuk diperiksa di perangkat terisolasi jika diperlukan."
    ],
    "answer": 3,
    "explanation": "Teknik serangan 'USB Drop Attack' memanfaatkan rasa penasaran pegawai agar mencolokkan flashdisk jebakan berisi malware/ransomware ke komputer kantor.\n• Jangan pernah mencolokkan flashdisk asing ke komputer jaringan kantor!",
    "tip": "Flashdisk tak dikenal = potensi jebakan malware (USB Drop Attack). Jangan pernah dicolokkan ke komputer kerja!"
  },
  {
    "id": "DIG-45",
    "subtopic": "Digital Culture — Literasi Media & Cek Fakta",
    "question": "Sebelum meneruskan sebuah tautan berita viral mengenai perubahan aturan tunjangan ASN yang dikirim di grup chat, langkah cek fakta (fact-checking) paling tepat sesuai Budaya Digital adalah...",
    "options": [
      "Melihat berapa banyak tanda 'diteruskan berkali-kali' — jika sudah banyak, berarti pasti benar.",
      "Cukup membaca judulnya yang terlihat meyakinkan lalu langsung dibagikan agar cepat.",
      "Memeriksa nama media/sumber aslinya, tanggal terbitnya, membaca isi lengkap (tidak hanya judul clickbait), dan membandingkannya dengan pengumuman resmi di situs instansi terkait (.go.id).",
      "Menambahkan tulisan 'tolong cek kebenarannya ya' sambil tetap meneruskannya ke 5 grup lain."
    ],
    "answer": 2,
    "explanation": "Berita yang sudah diteruskan berkali-kali atau punya judul heboh justru paling sering merupakan hoaks atau berita lama yang didaur ulang!\n• Budaya Digital yang benar: cek sumber, cek tanggal, baca utuh, dan cocokkan ke kanal resmi pemerintah sebelum membagikan.",
    "tip": "Jangan ikut menyebarkan berita belum pasti meski disertai kalimat 'kalau salah maaf / tolong cek' — verifikasi DULU baru bagikan!"
  },
  {
    "id": "DIG-46",
    "subtopic": "Digital Culture — Inklusivitas Bahasa & Konten Publik",
    "question": "Saat menyusun pengumuman layanan daring di situs resmi dan media sosial instansi, penerapan Budaya Digital yang inklusif bagi seluruh lapisan masyarakat ditunjukkan dengan...",
    "options": [
      "Menggunakan bahasa Indonesia yang jelas dan mudah dipahami, menambahkan teks alternatif (alt-text) pada gambar/infografis serta takarir (subtitle) pada video agar dapat diakses warga penyandang disabilitas.",
      "Menulis seluruh konten dalam bahasa asing agar terlihat modern.",
      "Mengunggah seluruh pengumuman hanya dalam bentuk foto buram surat edaran tanpa teks penjelas.",
      "Menggunakan singkatan internal birokrasi sebanyak mungkin tanpa keterangan."
    ],
    "answer": 0,
    "explanation": "Aksesibilitas digital (digital accessibility) memastikan warga tunanetra (memakai screen reader yang membaca alt-text) dan warga tuli (membaca subtitle video) bisa mengakses informasi pemerintah secara setara.",
    "tip": "Konten publik inklusif = bahasa sederhana + teks jelas (bukan foto buram) + alt-text gambar + subtitle video."
  },
  {
    "id": "DIG-47",
    "subtopic": "Digital Ethics — Menghormati Privasi & Izin Publikasi Foto",
    "question": "Saat mendokumentasikan kegiatan layanan publik untuk laporan media sosial instansi, tampak jelas di layar komputer loket terdapat foto KTP dan data pribadi seorang warga pemohon layanan. Tindakan sesuai Etika Digital ASN adalah...",
    "options": [
      "Menuliskan nama lengkap warga tersebut di kolom takarir tanpa izin.",
      "Langsung mengunggah foto apa adanya karena diambil di area layanan publik.",
      "Hanya mengecilkan ukuran fotonya tanpa menyensor layar KTP.",
      "Menyensor/memburamkan (blur) secara menyeluruh bagian layar komputer dan dokumen pribadi warga sebelum foto dipublikasikan, serta meminta izin saat memotret wajah warga secara dekat."
    ],
    "answer": 3,
    "explanation": "Banyak kebocoran data pribadi terjadi tanpa sengaja lewat foto dokumentasi kegiatan kantor yang menampilkan layar monitor, KTP, atau daftar NIP di belakangnya!\n• Wajib blur/sensor data pribadi dan hormati privasi warga sebelum diunggah ke publik.",
    "tip": "Cek latar belakang foto kantor sebelum unggah: pastikan tidak ada KTP, NIP, password, atau layar data warga yang terbaca!"
  },
  {
    "id": "DIG-48",
    "subtopic": "Digital Ethics — Penggunaan Aset & Sumber Kutipan (Plagiarisme)",
    "question": "Saat menyusun materi presentasi sosialisasi publik instansi, Anda menemukan infografis dan tulisan kajian bagus milik lembaga lain di internet. Cara pemanfaatan yang sesuai Etika Digital dan HAKI adalah...",
    "options": [
      "Mengakuinya sebagai hasil riset internal unit kerja Anda.",
      "Memotong logo pemilik aslinya lalu menggantinya dengan logo instansi Anda sendiri.",
      "Memeriksa lisensi penggunaannya (misal Creative Commons/bebas pakai), tidak menghapus tanda air/logo pembuatnya, dan mencantumkan sumber kutipan secara jujur pada slide presentasi.",
      "Menyalin seluruh paragraf tanpa menyebutkan sumber karena materinya tersedia gratis di Google."
    ],
    "answer": 2,
    "explanation": "Tersedia gratis di internet BUKAN berarti bebas diakui sebagai karya sendiri.\n• Etika Digital menuntut penghargaan terhadap karya orang lain: cek izin lisensi, jaga atribusi, dan cantumkan sumber secara jujur.",
    "tip": "Prinsip anti-plagiarisme digital: cek lisensi + jangan potong kredit/logo pembuat + cantumkan sumber dengan jujur."
  }
];
