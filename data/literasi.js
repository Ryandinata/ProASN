window.PROASN_DATA = window.PROASN_DATA || {};
window.PROASN_DATA.literasi = [
  {
    "id": "DIG-01",
    "subtopic": "Digital Safety — Anti-Phishing",
    "question": "Anda menerima email yang mengaku dari tim pengelola akun kepegawaian instansi dengan alamat pengirim 'admin-kepegawaian@bkn-update-id.xyz', meminta Anda segera mengklik tautan dan memasukkan NIP serta kata sandi SSO agar akun tidak diblokir dalam 2 jam. Tindakan yang paling tepat adalah...",
    "options": [
      "Membuka tautan di peramban pribadi untuk mengganti kata sandi lama sebelum batas waktu dua jam berakhir.",
      "Tidak mengklik tautan, memverifikasi lewat kanal resmi instansi, lalu melaporkannya ke tim CSIRT.",
      "Meneruskan email tersebut ke grup kerja unit agar rekan lain memeriksa status akun SSO masing-masing.",
      "Membalas email pengirim guna meminta surat tugas resmi sebagai bukti keaslian petugas."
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
      "Menghilangkan kewajiban pegawai mengingat kata sandi karena akses cukup memakai kode SMS saja.",
      "Mengenkripsi seluruh lalu lintas jaringan internet kantor sehingga koneksi portal menjadi lebih stabil.",
      "Menggantikan fungsi pembaruan keamanan sistem operasi agar perangkat kerja bebas dari celah eksploitasi.",
      "Menambah lapisan verifikasi agar akun tetap terlindungi walaupun kata sandi berhasil bocor."
    ],
    "answer": 3,
    "explanation": "MFA (verifikasi 2 langkah) bekerja seperti kunci ganda di pintu rumah:\n• Meskipun pencuri berhasil mencuri kata sandi Anda, ia tetap gagal masuk karena butuh faktor kedua (misalnya kode OTP di HP atau sidik jari Anda).\n• MFA bukan untuk menghapus kata sandi, menstabilkan internet, maupun menggantikan pembaruan keamanan sistem operasi.",
    "tip": "MFA = kunci pengaman lapis kedua agar akun tetap aman walau kata sandi bocor."
  },
  {
    "id": "DIG-03",
    "subtopic": "Digital Ethics — Etika Medsos ASN",
    "question": "Sebagai ASN, Anda melihat unggahan di media sosial yang mengkritik layanan digital instansi Anda dengan nada kasar dan beberapa data yang kurang akurat. Sikap yang paling mencerminkan Etika Digital ASN adalah...",
    "options": [
      "Mengunggah tangkapan layar riwayat layanan pengguna tersebut sebagai bukti objektif bahwa keluhannya keliru.",
      "Menyampaikan sanggahan tegas lewat akun pribadi agar masyarakat segera mengetahui versi benar dari pegawai.",
      "Membuat akun anonim untuk menulis komentar tandingan yang meluruskan data sekaligus membela instansi.",
      "Melaporkan temuan ke pengelola kanal resmi atau humas agar ditanggapi secara santun dan terverifikasi."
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
      "Meminta rekan mengunduh dan memasang sendiri di luar jam kerja agar tidak membebani unit TI.",
      "Memasang versi bajakan sementara selama komputer tersebut diputus dari jaringan internet kantor.",
      "Meminjamkan akun lisensi pribadi Anda pada komputer rekan sementara menunggu anggaran tahun depan.",
      "Menolak santun sambil menjelaskan risiko HAKI dan malware, lalu menyarankan alternatif open-source legal."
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
      "Misinformasi adalah informasi keliru tanpa niat menipu, sedangkan disinformasi sengaja dibuat untuk menyesatkan.",
      "Misinformasi adalah kekeliruan teknis dari media resmi, sedangkan disinformasi selalu berasal dari akun media sosial anonim.",
      "Misinformasi hanya mencakup berita seputar layanan publik, sedangkan disinformasi khusus berkaitan dengan kampanye politik.",
      "Misinformasi berupa kutipan teks tanpa sumber jelas, sedangkan disinformasi selalu berupa rekayasa foto maupun video."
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
      "Mengingatkan santun tanpa mempermalukan bahwa grup dinas wajib menjaga suasana inklusif dan saling menghormati.",
      "Ikut tertawa ringan menanggapi candaan tersebut agar suasana koordinasi lintas unit tetap cair dan tidak kaku.",
      "Langsung keluar dari grup koordinasi dinas secara sepihak sebagai bentuk penolakan tegas terhadap konten sensitif.",
      "Menyimpan tangkapan layar percakapan lalu memublikasikannya di media sosial publik sebagai bentuk sanksi sosial."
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
      "Mendorong setiap perangkat daerah membangun aplikasi mandiri yang terpisah sesuai kreativitas unit kerja.",
      "Memusatkan seluruh anggaran belanja modal daerah untuk pengadaan server fisik serta perangkat keras baru.",
      "Mengalihkan seluruh fungsi pelayanan dan pengambilan keputusan pegawai ASN ke sistem kecerdasan buatan.",
      "Mewujudkan tata kelola pemerintahan yang bersih, efektif, transparan, akuntabel, serta layanan publik terpercaya."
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
      "Aplikasi komersial berlisensi massal seperti pengolah kata dan peramban web yang dipakai harian pegawai.",
      "Aplikasi layanan publik terbuka yang dapat diakses masyarakat umum secara langsung tanpa proses autentikasi.",
      "Aplikasi SPBE standar yang sama dan digunakan secara bagi pakai oleh instansi pusat serta daerah.",
      "Aplikasi percontohan lintas bidang yang dikembangkan sementara sebelum ditetapkan menjadi sistem khusus."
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
      "Memberikan salinan data setelah menghapus kolom nama lengkap, tetapi tetap menyertakan NIK dan nomor telepon warga.",
      "Menyerahkan sebagian data secara terbatas karena vendor merupakan mitra resmi proyek teknologi informasi instansi.",
      "Menyusun perjanjian kerja sama komersial agar penyediaan data riset pemasaran menjadi pendapatan bukan pajak.",
      "Menolak permintaan karena data pribadi hanya boleh diproses sesuai tujuan pengumpulan sah dan persetujuan subjek data."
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
      "Membagikan tautan dengan izin 'siapa saja yang punya tautan dapat menyunting' agar koordinasi tim berlangsung cepat.",
      "Membatasi akses hanya bagi akun resmi anggota tim sesuai peran, yakni peninjau sebagai viewer dan penyusun editor.",
      "Mengirimkan berkas bersama kredensial akun cloud utama unit kerja ke grup pesan instan agar seluruh tim sinkron.",
      "Mengunggah dokumen ke layanan berbagi berkas publik sementara dengan masa berlaku tautan selama tujuh hari kerja."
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
      "Fitur Find and Replace pada tabel data mentah",
      "Fitur Conditional Formatting berbasis rentang nilai",
      "Fitur Pivot Table pada lembar ringkasan terpisah",
      "Fitur Merge and Center pada setiap kelompok unit"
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
      "\"manajemen talenta ASN\" host:go.id format:pdf",
      "\"manajemen talenta ASN\" inurl:pemerintah ext:pdf",
      "intitle:\"manajemen talenta ASN\" source:go.id pdf"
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
      "Layanan AI generatif publik belum mampu mengenali struktur tata naskah dinas serta istilah baku bahasa Indonesia.",
      "Kebocoran informasi sensitif karena teks input berpotensi tersimpan dan digunakan melatih model pihak ketiga.",
      "Pelanggaran mutlak terhadap aturan disiplin ASN karena segala bentuk pemanfaatan AI dilarang dalam pekerjaan kantor.",
      "Kerusakan berkas asli di komputer lokal akibat pembacaan otomatis oleh server chatbot berbasis cloud."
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
      "Software as a Service (SaaS)",
      "On-Premise Data Center",
      "Platform as a Service (PaaS)",
      "Infrastructure as a Service (IaaS)"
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
      "Penyeragaman desain infografis, templat laporan visual, serta jadwal publikasi media sosial instansi.",
      "Standardisasi merek perangkat keras, sistem operasi tunggal, serta kapasitas jaringan di seluruh daerah.",
      "Penyimpanan seluruh tabel statistik dalam format gambar statis agar susunan angka tidak dapat diubah.",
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
      "Pencadangan rutin 3 kali sehari oleh 2 petugas verifikasi pada 1 perangkat penyimpanan eksternal utama.",
      "Memiliki minimal 3 salinan data pada 2 jenis media berbeda, dengan minimal 1 salinan disimpan di lokasi terpisah.",
      "Penerapan 3 lapis antivirus aktif, 2 perangkat firewall jaringan, serta 1 server cadangan di ruang yang sama.",
      "Retensi arsip kerja selama 3 tahun, dilindungi 2 lapis kata sandi berkala, dan dikelola 1 administrator pusat."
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
      "Mengaktifkan mode Incognito di peramban web karena mode tersebut otomatis mengenkripsi seluruh lalu lintas Wi-Fi.",
      "Memakai VPN resmi instansi atau tethering pribadi, serta memastikan alamat situs memakai HTTPS.",
      "Menonaktifkan firewall perangkat sementara waktu agar pertukaran sertifikat jaringan Wi-Fi publik tidak terputus.",
      "Mematikan penguncian layar otomatis dan penghemat daya agar sesi autentikasi sistem internal tetap terhubung stabil."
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
      "Menjamin autentikasi penanda tangan, integritas isi dokumen, serta sifat nir-sangkal berkekuatan hukum.",
      "Mengompresi ukuran berkas PDF secara drastis sekaligus memperjelas resolusi tampilan grafis tanda tangan.",
      "Memungkinkan sekretaris atau staf memproses pengesahan cepat tanpa verifikasi identitas pemilik sertifikat.",
      "Mengunci dokumen secara otomatis sehingga berkas elektronik tidak bisa dicetak di atas kertas."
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
      "Komentar, ulasan, serta unggahan foto yang secara sadar dipublikasikan pengguna di akun media sosial.",
      "Dokumen peraturan dan laporan publik dalam format PDF yang sengaja diunggah pada situs resmi instansi.",
      "Korespondensi email kedinasan beserta lampiran resmi yang tersimpan rapi dalam folder arsip surat keluar.",
      "Data yang terekam otomatis tanpa disadari pengguna saat daring, seperti alamat IP, cookies, dan riwayat lokasi."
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
      "Menyalin seluruh basis data kependudukan nasional ke server lokal unit agar proses pencarian berjalan tanpa internet.",
      "Mengajukan akun superadmin untuk akses login langsung ke server basis data utama instansi pengelola kependudukan.",
      "Mengintegrasikan sistem lewat pertukaran data berbasis API melalui Sistem Penghubung Layanan Pemerintah (SPLP).",
      "Mengirim berkas CSV terenkripsi setiap pagi melalui grup pesan instan antarpetugas pengelola."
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
      "Perangkat Keras, Perangkat Lunak, Jaringan Lokal, Portal Web, Media Sosial Resmi, dan Anggaran Belanja TIK.",
      "Proses Bisnis, Data dan Informasi, Infrastruktur SPBE, Aplikasi SPBE, Keamanan SPBE, serta Layanan SPBE.",
      "Perencanaan Strategis, Pengadaan Sistem, Pembangunan Aplikasi, Pengujian Mutu, Operasional, dan Penghapusan.",
      "Integritas, Kerja Sama, Komunikasi, Pelayanan Publik, Pengelolaan Perubahan, dan Keputusan."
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
      "Meningkatkan efisiensi belanja server, memperkuat standar keamanan siber, dan mempermudah integrasi data.",
      "Menghapus seluruh kebutuhan jabatan fungsional Pranata Komputer pada instansi pusat maupun pemerintah daerah.",
      "Memberi keleluasaan tiap perangkat daerah menerapkan format basis data terpisah tanpa standar interoperabilitas.",
      "Menjamin aplikasi daerah berjalan permanen tanpa perlu pembaruan kode maupun pemeliharaan rutin."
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
      "Validity (keabsahan sumber), Value (nilai biaya belanja), serta View (tampilan dasbor grafik).",
      "Volume (skala sangat besar), Velocity (kecepatan aliran tinggi), dan Variety (keragaman format data).",
      "Version (riwayat rilis), Visual (tampilan antarmuka), serta Vendor (penyedia sistem data).",
      "Virtual (penyimpanan awan), Voltage (daya pusat data), serta Voice (pengolahan rekaman suara)."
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
      "Rule-Based Expert System Statis",
      "Robotic Process Automation (RPA)",
      "Relational Database Management (RDBMS)",
      "Machine Learning (bagian dari AI)"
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
      "Business Intelligence Analytics",
      "Robotic Process Automation (RPA)",
      "Natural Language Processing (NLP)",
      "Distributed Ledger Blockchain"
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
      "Content Management System",
      "Robotic Process Automation",
      "Virtual Private Networking"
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
      "Mengoptimalkan kompresi serta resolusi gambar dokumen publik secara otomatis di perangkat pengguna.",
      "Buku besar terdistribusi yang transparan, terenkripsi, dan sangat sulit dimanipulasi secara sepihak.",
      "Penyimpanan arsip terpusat pada satu server kendali utama agar mudah disunting ulang sewaktu-waktu.",
      "Mekanisme verifikasi luring penuh yang menghapus kebutuhan koneksi jaringan internet di semua simpul."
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
      "Mereset serta menghapus seluruh akun pengguna aplikasi secara otomatis pada setiap akhir pekan.",
      "Mempercayai otomatis semua pengguna dan perangkat selama sudah terhubung ke jaringan LAN kantor.",
      "Selalu memverifikasi identitas, perangkat, dan hak akses minimum pada setiap permintaan akses tanpa terkecuali.",
      "Memutus total seluruh koneksi internet eksternal kantor agar potensi ancaman siber tidak bisa masuk."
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
      "Mengidentifikasi, mengisolasi, memulihkan sistem, melakukan forensik akar insiden, serta pelaporan pencegahan.",
      "Segera memformat ulang seluruh server dan komputer kerja kantor tanpa menyimpan salinan log aktivitas sistem.",
      "Menangani gangguan secara diam-diam tanpa melapor ke pimpinan maupun BSSN agar reputasi instansi tetap terjaga.",
      "Bernegosiasi dan membayar tebusan secara rahasia kepada penyerang agar situs dapat aktif kembali dalam satu jam."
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
      "Distributed Denial of Service (DDoS)",
      "SQL Injection pada Basis Data",
      "Brute Force Credential Attack",
      "Social Engineering (Vishing)"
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
      "Karena dokumen perkantoran yang dibuat pada versi lama otomatis tidak dapat dibuka di komputer rekan lain.",
      "Karena lisensi server instansi akan mengunci sistem operasi secara permanen setelah tiga puluh hari tertunda.",
      "Karena celah keamanan yang sudah diketahui publik mudah dieksploitasi penyerang jika belum ditambal.",
      "Karena sistem manajemen aset otomatis menurunkan kinerja prosesor dan mematikan layanan cadangan server."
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
      "Segera mendaftar melalui tautan yang tertera karena wajah dan intonasi suara pejabat tersebut tampak identik.",
      "Mengunduh video lalu meneruskannya ke grup keluarga disertai catatan agar penerima mengecek kebenarannya sendiri.",
      "Mewaspadai rekayasa deepfake, memverifikasi lewat kanal resmi dan cek fakta, serta tidak menyebarkan tautannya.",
      "Mengisi formulir pendaftaran memakai data NIK rekan kerja sementara untuk menguji keaslian situs bantuan tersebut."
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
      "Memanfaatkan media sosial kantor terutama untuk konten hiburan ringan agar interaksi warganet cepat meningkat.",
      "Menolak pemakaian seluruh perangkat lunak buatan luar negeri meskipun belum tersedia padanan lokal yang memadai.",
      "Membatasi publikasi data informasi publik di situs resmi instansi guna mengurangi potensi penyalahgunaan oleh asing.",
      "Mengutamakan aplikasi dalam negeri yang aman serta mempromosikan konten positif kebangsaan dan pelayanan publik."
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
      "Menulis seluruh isi email dengan huruf kapital penuh agar pesan terlihat mendesak dan segera diprioritaskan penerima.",
      "Mengirim pesan singkat satu huruf secara berulang di grup koordinasi sampai penerima memberikan balasan cepat.",
      "Menulis subjek email jelas, berbahasa santun, mematikan mikrofon saat menyimak rapat, dan menghormati jam istirahat.",
      "Selalu menggunakan tombol Reply All untuk setiap balasan email meskipun tanggapan hanya ditujukan bagi satu orang saja."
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
      "Laporan kinerja, ringkasan anggaran program, standar pelayanan, serta statistik agregat anonim.",
      "Dokumen konfigurasi kata sandi server dan peta celah kerentanan jaringan dari hasil uji penetrasi.",
      "Salinan berkas rekam medis pegawai serta ringkasan hasil pemeriksaan psikologis individu tiap unit.",
      "Daftar lengkap nama peserta seleksi beserta nomor induk kependudukan, nomor telepon, dan alamat rumah."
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
      "Mengirimkan dokumen pengolah kata bergantian lewat grup pesan instan sambil menimpa berkas versi sebelumnya.",
      "Memakai dokumen kolaboratif berbasis cloud instansi yang mendukung sunting bersamaan, riwayat versi, dan komentar.",
      "Menunjuk satu staf sebagai juru ketik tunggal sementara empat anggota lain mendiktekan isi lewat telepon.",
      "Mencetak bagian masing-masing di atas kertas lalu menggabungkan seluruh koreksi tulisan tangan di akhir hari."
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
      "Diagram Lingkaran (Pie Chart) untuk seluruh bulan",
      "Diagram Pencar (Scatter Plot) antarkategori acak",
      "Diagram Garis (Line Chart) berbasis deret waktu",
      "Tabel teks mentah rinci tanpa ringkasan tren"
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
      "Memastikan kesesuaian standar teknis, keandalan sistem, efektivitas pengendalian risiko, dan rekomendasi perbaikan.",
      "Menentukan jadwal penggantian total seluruh aplikasi pemerintahan yang ada secara serentak setiap satu tahun anggaran.",
      "Mengumpulkan bukti kesalahan pribadi pegawai pengelola aplikasi untuk dijatuhi sanksi administratif disiplin.",
      "Membekukan sementara peluncuran seluruh inovasi layanan digital daerah sampai seluruh hasil penilaian selesai."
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
      "Menyimpan kata sandi dalam bentuk teks biasa agar administrator mudah membantu saat pengguna lupa akun.",
      "Menyimpan kata sandi memakai fungsi hash kriptografi satu arah yang kuat disertai salt seperti Argon2 atau bcrypt.",
      "Menyimpan daftar kata sandi pada berkas spreadsheet terpisah yang dilindungi kata sandi lokal di komputer admin.",
      "Menyandikan kata sandi memakai pola pembalikan karakter agar administrator tetap bisa memulihkannya."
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
      "Menghapus seluruh grup koordinasi daring instansi dan mengembalikan seluruh komunikasi kerja ke surat kertas manual.",
      "Mewajibkan pegawai menonaktifkan ponsel kedinasan secara penuh sepanjang hari termasuk ketika jam pelayanan berlangsung.",
      "Menyepakati pemisahan kanal rutin dan darurat, menjadwalkan pesan di jam kerja, serta menghormati waktu istirahat.",
      "Menerapkan standar respons wajib membalas seluruh pesan grup koordinasi kurang dari sepuluh detik selama dua puluh empat jam."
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
      "Alt + F4",
      "Windows + L",
      "Windows + Tab",
      "Ctrl + Shift + Esc"
    ],
    "answer": 1,
    "explanation": "Fungsi tombol pintas Windows yang wajib dikuasai setiap ASN:\n• Windows + L (Lock) → langsung mengunci layar komputer dalam 1 detik agar tidak dibuka orang lain.\n• Alt + F4 menutup aplikasi aktif, Windows + Tab membuka tampilan daftar jendela (Task View), dan Ctrl + Shift + Esc membuka Task Manager.",
    "tip": "Biasakan menekan Windows + L setiap kali beranjak dari meja kerja — ini bagian penting dari Digital Skills sekaligus Digital Safety!"
  },
  {
    "id": "DIG-42",
    "subtopic": "Digital Skills — Format Berkas & Aksesibilitas Dokumen",
    "question": "Anda harus membagikan surat edaran resmi instansi kepada seluruh pegawai dan masyarakat agar tata letak, huruf, dan tabelnya tidak berubah berantakan saat dibuka di HP maupun komputer berbeda. Format file yang paling tepat digunakan adalah...",
    "options": [
      "PDF (Portable Document Format)",
      "RTF (Rich Text Format dasar)",
      "TXT (berkas teks polos tanpa gaya)",
      "DOCX (berkas pengolah kata terbuka)"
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
      "Memakai kombinasi NIP dan tanggal lahir sendiri agar mudah diingat tanpa perlu mencatatnya di perangkat lain.",
      "Menuliskan daftar kata sandi pada catatan tempel di sisi monitor agar tidak terlupa saat rotasi tugas harian.",
      "Memakai kata sandi panjang dan unik di tiap layanan penting, lalu mengelolanya dengan password manager terpercaya.",
      "Menggunakan satu kata sandi rumit yang identik di seluruh akun dinas maupun media sosial pribadi agar praktis diingat."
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
      "Membawanya pulang lalu memformat seluruh isinya di laptop pribadi yang juga digunakan menyimpan dokumen kantor.",
      "Mencolokkannya ke komputer loket resepsionis yang tidak terhubung ke server keuangan agar dampaknya terbatas.",
      "Langsung mencolokkannya ke komputer kerja berantivirus aktif guna mengecek nama pemilik dari daftar berkas.",
      "Tidak mencolokkannya ke komputer kantor, lalu menyerahkannya ke tim TI untuk diperiksa terisolasi."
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
      "Memeriksa label 'diteruskan berkali-kali' sebagai indikator awal bahwa informasi telah diverifikasi banyak rekan.",
      "Membaca ringkasan judul berita yang tampak meyakinkan lalu segera meneruskannya agar rekan kerja tidak tertinggal.",
      "Mengecek sumber asli, tanggal terbit, isi lengkap, serta membandingkannya dengan pengumuman resmi situs pemerintah.",
      "Tetap meneruskan tautan ke beberapa grup dinas disertai pesan agar penerima lain membantu memeriksa kebenarannya."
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
      "Memakai bahasa Indonesia jelas, menambahkan alt-text pada gambar, serta menyertakan takarir pada konten video.",
      "Menyusun seluruh narasi pengumuman resmi dalam bahasa asing agar tampak modern dan berstandar internasional.",
      "Mengunggah pengumuman cukup dalam bentuk foto pindaian surat edaran tanpa teks pendamping agar tampak autentik.",
      "Menggunakan istilah teknis dan singkatan internal birokrasi secara padat tanpa penjelasan tambahan di halaman web."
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
      "Menambahkan nama lengkap warga pemohon pada takarir unggahan sebagai wujud apresiasi partisipasi layanan publik.",
      "Tetap mengunggah foto apa adanya karena proses pengambilan gambar dilakukan secara terbuka di ruang pelayanan publik.",
      "Memperkecil resolusi ukuran foto sebelum diunggah tanpa menyensor layar komputer agar teks sulit terbaca sekilas.",
      "Menyensor menyeluruh layar komputer dan data pribadi warga sebelum unggah, serta meminta izin saat memotret dekat."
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
      "Menampilkan ulang seluruh infografis sambil mencantumkannya sebagai hasil riset internal unit kerja Anda sendiri.",
      "Memotong bagian logo pemilik asli pada tepi gambar lalu menggantinya dengan logo resmi instansi agar terlihat seragam.",
      "Memeriksa lisensi pakai, mempertahankan kredit pembuat, dan mencantumkan sumber kutipan secara jujur.",
      "Menyalin seluruh paragraf kajian tanpa atribusi sumber karena dokumen tersebut dapat diunduh bebas dari mesin pencari."
    ],
    "answer": 2,
    "explanation": "Tersedia gratis di internet BUKAN berarti bebas diakui sebagai karya sendiri.\n• Etika Digital menuntut penghargaan terhadap karya orang lain: cek izin lisensi, jaga atribusi, dan cantumkan sumber secara jujur.",
    "tip": "Prinsip anti-plagiarisme digital: cek lisensi + jangan potong kredit/logo pembuat + cantumkan sumber dengan jujur."
  },
  {
    "id": "DIG-49",
    "subtopic": "Digital Safety — QRishing (Phishing Berbasis QR Code)",
    "question": "Di ruang publik atau pesan berantai, terdapat stiker/gambar QR Code bertuliskan 'Pindai di sini untuk pencairan bantuan resmi / pembaruan data ASN' yang ternyata mengarah ke alamat situs bukan .go.id dan meminta nomor rekening beserta kode OTP. Modus ancaman digital ini dikenal sebagai...",
    "options": [
      "QRishing, sehingga pengguna wajib mengecek pratinjau URL resmi dan tidak memasukkan data sensitif atau kode OTP.",
      "Enkripsi ujung-ke-ujung otomatis yang menjamin keamanan tautan karena disandikan dalam matriks dua dimensi.",
      "Mekanisme pembaruan sertifikat elektronik resmi pemerintah untuk mempercepat verifikasi data rekening pegawai.",
      "Protokol kompresi tautan daring terverifikasi yang dirancang untuk meringkas alamat situs instansi pemerintah."
    ],
    "answer": 0,
    "explanation": "QRishing (QR Phishing) menyembunyikan alamat web palsu di balik gambar QR Code agar korban tidak langsung melihat URL mencurigakan.\n• Selalu cek pratinjau domain tujuan (.go.id resmi) dan jangan pernah menyerahkan password atau kode OTP!",
    "tip": "QR Code bukan jaminan aman! Selalu baca dulu alamat URL hasil scan sebelum menekan buka."
  },
  {
    "id": "DIG-50",
    "subtopic": "Digital Safety — Deepfake & Penipuan Suara/Video AI",
    "question": "Anda menerima panggilan video/pesan suara yang wajah dan suaranya sangat mirip pimpinan instansi meminta Anda segera mentransfer dana operasional atau mengirim file data pegawai rahasia ke nomor pribadi baru. Langkah verifikasi paling aman menghadapi risiko penipuan berbasis AI (Deepfake) adalah...",
    "options": [
      "Segera menindaklanjuti arahan tersebut karena ekspresi wajah serta intonasi suara penelepon identik dengan pimpinan.",
      "Memverifikasi perintah lewat jalur komunikasi resmi terpisah seperti kontak pimpinan atau sekretaris yang dikenal.",
      "Mengirimkan sebagian kecil berkas non-rahasia lebih dulu untuk menguji kebenaran identitas pengirim pesan tersebut.",
      "Meminta penelepon menyebutkan nama lengkap dan jabatannya melalui ruang obrolan yang sama sebagai bukti."
    ],
    "answer": 1,
    "explanation": "Teknologi Deepfake AI saat ini mampu meniru suara dan wajah seseorang secara meyakinkan hanya dari rekaman video publik.\n• Standar keamanan wajib: lakukan verifikasi lintas kanal (out-of-band verification) lewat kontak resmi yang sudah Anda kenal sebelumnya.",
    "tip": "Permintaan uang/data mendesak lewat telepon/video meski mirip atasan = wajib verifikasi balik lewat jalur resmi terpisah!"
  },
  {
    "id": "DIG-51",
    "subtopic": "Digital Safety — Strategi Backup 3-2-1",
    "question": "Untuk mencegah hilangnya dokumen kerja penting instansi akibat kerusakan harddisk, bencana, atau serangan ransomware, praktik pencadangan data (backup) terbaik yang direkomendasikan standar keamanan informasi adalah aturan '3-2-1', yaitu...",
    "options": [
      "Menghapus otomatis 3 berkas arsip lama setiap kali pengguna menambahkan 2 dokumen baru ke dalam 1 direktori server.",
      "Menyimpan 3 salinan identik dalam 1 folder lokal di komputer kerja agar pencarian dokumen cadangan berjalan cepat.",
      "Menyimpan 3 salinan data di minimal 2 media berbeda, dengan 1 salinan tersimpan terpisah atau offline.",
      "Menjadwalkan pencadangan 3 kali setahun pada 2 komputer rekan satu bidang serta 1 flashdisk pribadi penanggung jawab."
    ],
    "answer": 2,
    "explanation": "Aturan Backup 3-2-1 sangat efektif melawan ransomware dan kerusakan fisik:\n• 3 salinan (1 data utama + 2 cadangan).\n• 2 media berbeda (misal penyimpanan komputer + penyimpanan server/eksternal).\n• 1 lokasi terpisah/offline sehingga jika jaringan kena ransomware, salinan cadangan tetap selamat!",
    "tip": "Ingat rumus emas Backup 3-2-1: 3 Salinan — 2 Media berbeda — 1 Lokasi terpisah/offline!"
  },
  {
    "id": "DIG-52",
    "subtopic": "Digital Safety — Bahaya Wi-Fi Publik Tanpa Pengaman",
    "question": "Saat sedang dinas luar di kafe atau bandara, Anda perlu membuka aplikasi internal kantor yang berisi data kepegawaian. Risiko utama memakai jaringan Wi-Fi publik gratis tanpa pengaman (tanpa enkripsi/VPN resmi) adalah...",
    "options": [
      "Perubahan otomatis pengkodean karakter dokumen sehingga naskah dinas tidak terbaca pada aplikasi pengolah kata.",
      "Penurunan drastis kapasitas memori lokal perangkat akibat sinkronisasi paksa oleh titik akses jaringan publik.",
      "Pemblokiran permanen akun SSO pegawai oleh sistem keamanan pusat karena perubahan zona alamat IP dari jaringan luar.",
      "Penyadapan lalu lintas data (Man-in-the-Middle) maupun hotspot palsu (Evil Twin) untuk mencuri kredensial akun."
    ],
    "answer": 3,
    "explanation": "Wi-Fi publik terbuka sangat rawan serangan Man-in-the-Middle (penyadapan di tengah jalan) dan Evil Twin (hotspot palsu bernama mirip Wi-Fi bandara/kafe).\n• Gunakan tethering seluler pribadi + VPN resmi instansi saat mengakses sistem internal dari luar kantor.",
    "tip": "Akses sistem/data kantor saat dinas luar: hindari Wi-Fi gratis terbuka, gunakan hotspot seluler + VPN resmi instansi!"
  },
  {
    "id": "DIG-53",
    "subtopic": "Digital Safety — Tanda Tangan Elektronik (TTE) Tersertifikasi BSrE",
    "question": "Dalam tata naskah dinas elektronik pemerintahan (SPBE), keunggulan utama Tanda Tangan Elektronik (TTE) tersertifikasi (seperti BSrE BSSN) dibanding sekadar menempelkan gambar pindaian (scan) tanda tangan di dokumen Word/PDF adalah...",
    "options": [
      "Menjamin autentikasi penanda tangan, keutuhan isi dokumen, serta nirsangkal yang sah secara hukum sesuai UU ITE.",
      "Memungkinkan dokumen ditandatangani berulang oleh staf administrasi lain tanpa kehadiran pemilik sertifikat.",
      "Mengompresi ukuran berkas PDF secara otomatis sehingga lebih ringan saat diunggah ke portal dinas.",
      "Menghasilkan tampilan visual stempel serta tanda tangan berwarna tajam yang tidak pudar ketika dicetak ulang."
    ],
    "answer": 0,
    "explanation": "Scan gambar tanda tangan mudah dicuri dan ditempel di dokumen palsu, sedangkan TTE tersertifikasi berbasis kriptografi asimetris melindungi 3 pilar hukum:\n• Autentikasi (benar ditandatangani pemilik sertifikat).\n• Integritas (isi dokumen tidak diubah setelah ditandatangani).\n• Nirsangkal (penanda tangan tidak bisa menyangkal).",
    "tip": "TTE Tersertifikasi (BSrE) melindungi 3 hal: Keaslian penanda tangan + Keutuhan isi dokumen + Kekuatan hukum (Nirsangkal)!"
  },
  {
    "id": "DIG-54",
    "subtopic": "Digital Safety — Prinsip Zero Trust & Hak Akses Minimal",
    "question": "Penerapan prinsip keamanan modern 'Least Privilege' (Hak Akses Minimal) dan 'Zero Trust' dalam pengelolaan aplikasi pemerintahan berarti...",
    "options": [
      "Memberikan akses otomatis ke basis data bagi seluruh perangkat yang sudah tersambung pada jaringan Wi-Fi internal.",
      "Membatasi hak akses sesuai tugas dan tetap memverifikasi ketat tiap permintaan meski dari jaringan kantor.",
      "Membatasi penggunaan komputer kantor pada jam layanan tertentu saja agar seluruh transaksi jaringan mudah diawasi.",
      "Memberikan hak akses administrator penuh ke setiap penanggung jawab bidang supaya penanganan gangguan lebih cepat."
    ],
    "answer": 1,
    "explanation": "Zero Trust berarti 'never trust, always verify' (jangan percaya otomatis meski dari dalam jaringan kantor), dan Least Privilege memastikan setiap pegawai hanya mengakses data yang memang dibutuhkan tugasnya sehingga dampak kebocoran sangat terbatas.",
    "tip": "Least Privilege = akses secukupnya sesuai tupoksi; Zero Trust = selalu verifikasi setiap akses meski dari jaringan internal!"
  },
  {
    "id": "DIG-55",
    "subtopic": "Digital Safety — Keamanan Akun & Pengelola Kata Sandi (MFA)",
    "question": "Mengapa autentikasi multi-faktor (MFA/2FA) berbasis aplikasi autentikator (TOTP) atau kunci keamanan jauh lebih kuat dibanding sekadar kata sandi tunggal?",
    "options": [
      "Karena mekanisme autentikasi ganda otomatis menambal celah keamanan sistem operasi tanpa perlu pembaruan rutin.",
      "Karena pengguna cukup memindai kode sekali pakai sehingga tidak perlu lagi menyimpan nama akun maupun sandi.",
      "Karena meski kata sandi bocor lewat phishing, penyerang tetap tertahan tanpa faktor kedua dari perangkat pemilik.",
      "Karena kode autentikator mempercepat validasi server pusat sehingga kecepatan unduh aplikasi kantor meningkat."
    ],
    "answer": 2,
    "explanation": "MFA menambahkan lapisan kunci kedua ('sesuatu yang Anda miliki' seperti kode OTP di aplikasi autentikator, di samping 'sesuatu yang Anda ketahui' yaitu password).\n• Kebocoran kata sandi saja tidak cukup untuk membobol akun yang dilindungi MFA!",
    "tip": "Password saja rentan bocor; aktifkan MFA/2FA di semua akun penting (MyASN, email dinas, portal kerja)!"
  },
  {
    "id": "DIG-56",
    "subtopic": "Digital Safety — Pembaruan Perangkat Lunak (Patch Management)",
    "question": "Banyak pegawai menunda-nunda pembaruan (update/patch) sistem operasi dan browser di komputer kantor karena merasa repot harus restart. Dampak paling berbahaya dari menunda update keamanan adalah...",
    "options": [
      "Perangkat masukan seperti papan ketik dan tetikus otomatis kehilangan dukungan driver sehingga tidak dapat dipakai.",
      "Seluruh dokumen berformat PDF yang tersimpan di penyimpanan lokal terkunci dan tidak dapat dicetak ke printer kantor.",
      "Pengaturan tampilan antarmuka serta profil pengguna pada sistem operasi akan tereset otomatis ke bawaan pabrik.",
      "Celah keamanan yang sudah diketahui peretas tetap terbuka sehingga perangkat rentan terserang ransomware."
    ],
    "answer": 3,
    "explanation": "Sebagian besar serangan ransomware menargetkan celah keamanan (vulnerability) lama yang sebenarnya perbaikannya (security patch) sudah dirilis berbulan-bulan sebelumnya.\n• Rutin melakukan update resmi adalah pertahanan paling murah dan efektif!",
    "tip": "Update/Patch keamanan = menambal lubang pintu yang sudah diketahui maling siber. Jangan terus-menerus ditunda!"
  },
  {
    "id": "DIG-57",
    "subtopic": "Digital Skills — Etika & Keamanan Penggunaan AI Generatif di Birokrasi",
    "question": "Anda ingin memanfaatkan alat AI generatif publik (seperti chatbot AI daring) untuk membantu menyusun kerangka surat atau merapikan bahasa draf naskah kerja. Praktik yang paling aman dan bertanggung jawab bagi ASN adalah...",
    "options": [
      "Menggunakannya untuk kerangka tanpa input data rahasia, lalu memverifikasi ulang seluruh fakta serta regulasi.",
      "Menggunakan langsung seluruh teks keluaran AI termasuk nomor peraturan yang dikutip tanpa mengecek keabsahannya.",
      "Mengirimkan hasil olahan AI langsung ke naskah final tanpa koreksi ulang agar penyusunan surat lebih cepat.",
      "Mengunggah dokumen rahasia negara berisi NIK warga ke chatbot AI publik supaya ringkasan analisis lebih lengkap."
    ],
    "answer": 0,
    "explanation": "Ada 2 risiko besar AI generatif di kantor pemerintahan:\n• Kebocoran data: input yang dimasukkan ke layanan AI publik berisiko terekam/dipakai melatih model.\n• Halusinasi AI: AI bisa mengarang nomor UU/Perpres atau angka yang tidak ada.\n• Solusi: Jaga kerahasiaan data (anonimkan!) + wajib verifikasi fakta & regulasi oleh manusia!",
    "tip": "Pakai AI di kantor = JANGAN masukkan data rahasia/NIK warga + WAJIB cek ulang fakta dan nomor peraturan (cegah halusinasi AI)!"
  },
  {
    "id": "DIG-58",
    "subtopic": "Digital Skills — Manajemen Metadata Dokumen Publik",
    "question": "Sebelum mengunggah dokumen laporan resmi berformat PDF/Word ke situs web publik instansi, mengapa penting memeriksa properti dan metadata dokumen (riwayat komentar, track changes, nama pembuat internal)?",
    "options": [
      "Agar jenis huruf dan tata letak dokumen otomatis menyesuaikan resolusi layar di berbagai perangkat.",
      "Karena komentar internal, riwayat revisi tersembunyi, atau draf sensitif dapat terbaca publik bila tidak dihapus.",
      "Agar berkas laporan terlindungi dari pengunduhan massal ketika diakses melalui perangkat telepon pintar.",
      "Supaya indeks halaman dokumen tidak berlipat ganda ketika dikonversi otomatis oleh mesin pengelola situs."
    ],
    "answer": 1,
    "explanation": "Banyak kebocoran informasi memalukan terjadi karena file Word/Excel/PDF yang diunggah ke web publik masih menyimpan riwayat revisi (Track Changes), komentar diskusi internal, atau sheet tersembunyi (hidden sheet) berisi data mentah!\n• Selalu bersihkan komentar/hidden sheet dan ekspor bersih ke PDF sebelum publikasi.",
    "tip": "Sebelum publikasi dokumen ke web: hapus Track Changes, komentar internal, dan hidden sheet di Excel, lalu simpan bersih sebagai PDF!"
  },
  {
    "id": "DIG-59",
    "subtopic": "Digital Skills — Kolaborasi Cloud & Pengaturan Hak Berbagi",
    "question": "Anda menyimpan dokumen kerja tim yang memuat draf anggaran internal di penyimpanan cloud. Pengaturan izin berbagi (sharing permission) yang paling tepat adalah...",
    "options": [
      "Membagikan nama pengguna dan kata sandi akun cloud pribadi Anda ke anggota tim agar akses penyuntingan terpusat.",
      "Mengatur tautan menjadi 'siapa saja yang memiliki tautan dapat menyunting' supaya proses review lintas unit cepat.",
      "Membatasi akses pada akun resmi tim sesuai peran: viewer untuk peninjau dan editor khusus bagi penyusun.",
      "Menyimpan tautan terbuka dokumen pada grup forum umum kantor agar berkas mudah ditemukan kembali."
    ],
    "answer": 2,
    "explanation": "Pengaturan 'Anyone with the link' pada dokumen internal membuat tautan bisa diteruskan ke siapa saja dan bahkan terindeks mesin pencari.\n• Selalu gunakan akses terbatas per akun (Restricted) dengan pembagian peran Viewer vs Editor.",
    "tip": "Dokumen dinas di cloud: selalu pilih akses terbatas per akun tim (bukan 'Anyone with link') dan bedakan hak Viewer vs Editor!"
  },
  {
    "id": "DIG-60",
    "subtopic": "Digital Skills — Struktur File & Penamaan Versi Dokumen",
    "question": "Dalam kerja kolaboratif tim lintas bidang, kebiasaan penamaan file yang paling rapi dan memudahkan pelacakan dokumen terakhir adalah...",
    "options": [
      "Menyimpan setiap hasil pembaruan dengan nama identik 'Dokumen1.docx' di desktop sambil menimpa versi terdahulu.",
      "Memakai kode simbol acak dan keterangan panjang tanpa tanggal agar nama berkas tidak mudah ditebak pihak luar.",
      "Menambahkan akhiran bertahap seperti 'Fix_banget_revisi_terakhir_baru2.docx' setiap selesai diskusi penyuntingan.",
      "Memakai pola konsisten memuat tanggal ISO, topik, dan versi jelas, seperti '2026-12-23_Laporan-SPBE_v2.pdf'."
    ],
    "answer": 3,
    "explanation": "Format tanggal YYYY-MM-DD di depan nama file otomatis mengurutkan dokumen secara kronologis di semua sistem operasi, dan nomor versi jelas (v1, v2, FINAL) mencegah tim salah kirim draf lama!",
    "tip": "Pola nama file profesional: YYYY-MM-DD_NamaTopik_v1 — otomatis terurut rapi dan mencegah salah kirim draf lama!"
  },
  {
    "id": "DIG-61",
    "subtopic": "Digital Skills — Pengolahan Data Spreadsheet (Validasi & Integritas)",
    "question": "Saat mengumpulkan rekap data peserta dari 30 unit kerja menggunakan formulir/spreadsheet bersama, cara terbaik mencegah kesalahan input seperti penulisan tanggal beda format atau salah ketik nama kabupaten adalah...",
    "options": [
      "Menerapkan Data Validation berupa dropdown pilihan baku, aturan format tanggal, serta deteksi duplikasi sejak awal.",
      "Meminta tiap unit mengirim foto tabel tulisan tangan lewat chat agar petugas pusat mengetik ulang seragam.",
      "Menghapus otomatis seluruh baris data yang format penulisannya keliru tanpa perlu memberi konfirmasi ke unit pengirim.",
      "Membiarkan seluruh kolom bebas diisi teks terbuka lalu memperbaikinya satu per satu secara manual setelah terkumpul."
    ],
    "answer": 0,
    "explanation": "Data Validation (dropdown pilihan baku, pembatasan format angka/tanggal) menjaga kualitas data sejak hulu sesuai prinsip Satu Data Indonesia sehingga proses rekap dan analisis berjalan instan tanpa salah hitung.",
    "tip": "Cegah data berantakan dari hulu: gunakan dropdown (Data Validation) daripada isian teks bebas untuk kategori yang sudah pasti!"
  },
  {
    "id": "DIG-62",
    "subtopic": "Digital Skills — Format Data Terbuka (Satu Data Indonesia)",
    "question": "Sesuai prinsip Satu Data Indonesia (Perpres No. 39/2019), ketika instansi mempublikasikan dataset statistik terbuka untuk publik dan instansi lain, format file yang paling ideal karena mudah dibaca mesin (machine-readable) dan diolah ulang adalah...",
    "options": [
      "Berkas gambar hasil tangkapan layar (JPG/PNG) dari tabel cetak agar susunan kolomnya tetap terjaga rapi.",
      "Format terbuka terstruktur seperti CSV atau JSON yang dilengkapi metadata secara jelas.",
      "Dokumen PDF hasil pemindaian arsip cetak yang mengunci teks sehingga angka statistik tidak dapat diubah.",
      "Rekaman video presentasi layar saat menggulir tabel statistik disertai penjelasan suara petugas data."
    ],
    "answer": 1,
    "explanation": "Prinsip utama Satu Data Indonesia meliputi: Standar Data, Metadata, Interoperabilitas, dan Kode Referensi.\n• Format terbuka seperti CSV/JSON memungkinkan data langsung diolah aplikasi lain (interoperabel), berbeda dengan foto/PDF scan yang mati.",
    "tip": "Dataset terbuka Satu Data Indonesia harus machine-readable (CSV/JSON + metadata), bukan gambar/PDF hasil scan!"
  },
  {
    "id": "DIG-63",
    "subtopic": "SPBE — Aplikasi Umum vs Aplikasi Khusus (Perpres 95/2018)",
    "question": "Untuk menghentikan maraknya ribuan aplikasi pemerintahan yang tumpang tindih dan boros anggaran, kebijakan SPBE (Perpres 95/2018 & Perpres 132/2022) mendorong prinsip 'Aplikasi Umum Berbagi Pakai', yang artinya...",
    "options": [
      "Setiap pegawai diberi kebebasan memilih aplikasi perkantoran komersial sendiri sesuai kenyamanan kerja.",
      "Setiap perangkat daerah diwajibkan membangun aplikasi absensi dan persuratan sendiri dari awal tiap tahun.",
      "Instansi memprioritaskan aplikasi umum nasional seperti SRIKANDI dan SP4N-LAPOR daripada membangun sistem sejenis.",
      "Seluruh aplikasi elektronik pemerintah daerah dihentikan operasinya lalu dikembalikan ke pencatatan manual."
    ],
    "answer": 2,
    "explanation": "Prinsip efisiensi SPBE: untuk proses bisnis yang sama di seluruh instansi (persuratan, kepegawaian, perencanaan, pengaduan), gunakan Aplikasi Umum nasional berbagi pakai agar hemat APBN/APBD dan mudah terintegrasi!",
    "tip": "Kata kunci SPBE modern: Aplikasi Umum Berbagi Pakai (seperti SRIKANDI, MyASN, SP4N-LAPOR!) & cegah buat aplikasi baru yang tumpang tindih."
  },
  {
    "id": "DIG-64",
    "subtopic": "SPBE — Interoperabilitas & Penghubung Layanan Pemerintah",
    "question": "Warga sering mengeluh harus mengunggah ulang KTP, KK, dan berkas yang sama berkali-kali di berbagai aplikasi instansi berbeda. Solusi arsitektur SPBE untuk mengatasi hal ini adalah...",
    "options": [
      "Menggabungkan daftar akun dan kata sandi warga dalam satu berkas bersama agar bisa diakses semua dinas.",
      "Menutup sementara seluruh loket layanan daring terpisah lalu mewajibkan warga mengurus verifikasi secara tatap muka.",
      "Mewajibkan pemohon menyerahkan beberapa rangkap fotokopi KTP dan KK di awal tahun untuk arsip bersama lintas dinas.",
      "Menerapkan interoperabilitas dan pertukaran data aman antarinstansi lewat API atau SPLP berbasis persetujuan."
    ],
    "answer": 3,
    "explanation": "Prinsip 'Once-Only' dalam transformasi digital pemerintahan (INA Digital / SPBE) diwujudkan lewat interoperabilitas melalui Sistem Penghubung Layanan Pemerintah (SPLP): data cukup diverifikasi sekali di sumber resminya, bukan diminta berulang kali ke warga.",
    "tip": "Cegah warga upload berkas berulang = Interoperabilitas via API / Sistem Penghubung Layanan Pemerintah (SPLP)!"
  },
  {
    "id": "DIG-65",
    "subtopic": "SPBE — Pusat Data Nasional (PDN) & Keamanan Infrastruktur",
    "question": "Tujuan utama konsolidasi server instansi pemerintah ke Pusat Data Nasional (PDN) dan komputasi awan pemerintah dalam kerangka SPBE adalah...",
    "options": [
      "Meningkatkan efisiensi infrastruktur, standardisasi keamanan siber, keandalan layanan, serta integrasi data.",
      "Mengalihkan seluruh tanggung jawab keamanan kode aplikasi dan pencadangan data sepenuhnya dari pemilik layanan.",
      "Membatasi jam akses layanan daring masyarakat agar beban lalu lintas server pusat tetap rendah setiap harinya.",
      "Menambah ruang server fisik tersendiri di setiap kantor kelurahan agar pengawasan alat lebih dekat."
    ],
    "answer": 0,
    "explanation": "Konsolidasi ke Pusat Data Nasional (PDN) menghemat biaya pemeliharaan server terpisah-pisah sekaligus menaikkan standar keamanan dan integrasi — namun masing-masing instansi TETAP bertanggung jawab atas keamanan aplikasi dan backup datanya!",
    "tip": "PDN = konsolidasi server untuk efisiensi, keandalan, dan integrasi, namun instansi tetap wajib menjaga backup & keamanan aplikasinya!"
  },
  {
    "id": "DIG-66",
    "subtopic": "UU PDP — Hak Subjek Data Pribadi (UU No. 27/2022)",
    "question": "Berdasarkan UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP), apabila seorang warga menemukan kesalahan penulisan nama atau alamat pada data pribadinya yang dikelola sistem layanan publik, hak yang dimilikinya adalah...",
    "options": [
      "Tidak dapat mengajukan koreksi karena data telah terekam permanen dalam basis data kependudukan pemerintah.",
      "Berhak melengkapi, memperbarui, serta memperbaiki kesalahan dan ketidakakuratan data pribadinya sesuai prosedur.",
      "Wajib melunasi biaya administrasi denda perubahan terlebih dahulu sebelum koreksi data dapat diproses.",
      "Hanya boleh meminta perbaikan setelah mendapat persetujuan tertulis dari pengguna layanan lainnya."
    ],
    "answer": 1,
    "explanation": "UU PDP menjamin hak-hak Subjek Data Pribadi, antara lain hak mendapat kejelasan tujuan pemrosesan, hak melengkapi/memperbaiki kesalahan data (hak rektifikasi), hak menarik persetujuan, hingga hak menunda/membatasi pemrosesan sesuai ketentuan hukum.",
    "tip": "UU PDP melindungi warga: warga berhak tahu tujuan penggunaan datanya dan berhak memperbaiki data pribadi yang salah!"
  },
  {
    "id": "DIG-67",
    "subtopic": "UU PDP — Penanganan Insiden Kebocoran Data (72 Jam)",
    "question": "Menurut UU No. 27 Tahun 2022 (UU PDP), apabila terjadi kegagalan pelindungan data pribadi (kebocoran data) pada sebuah sistem, kewajiban pemberitahuan tertulis oleh Pengendali Data Pribadi paling lambat adalah...",
    "options": [
      "Cukup disampaikan secara lisan dalam forum rapat evaluasi internal tahunan bersama pejabat pengawas terkait.",
      "Maksimal 30 hari kerja setelah laporan audit keamanan informasi akhir tahun selesai diverifikasi tim inspektorat.",
      "Maksimal 3 × 24 jam (72 jam) sejak diketahui, disertai data terungkap, kronologi, serta langkah penanganannya.",
      "Tidak perlu diumumkan secara tertulis kepada subjek data maupun lembaga pengawas demi menjaga kepercayaan publik."
    ],
    "answer": 2,
    "explanation": "Pasal 46 UU PDP menetapkan batas waktu maksimal 3 × 24 jam (72 jam) bagi Pengendali Data untuk menyampaikan pemberitahuan tertulis kepada Subjek Data dan lembaga pelindungan data jika terjadi kebocoran data.\n• Menutupi kebocoran data justru melanggar hukum dan memperbesar kerugian korban!",
    "tip": "Angka wajib hafal UU PDP: Batas notifikasi insiden kebocoran data = maksimal 3 × 24 jam (72 jam)!"
  },
  {
    "id": "DIG-68",
    "subtopic": "UU PDP — Klasifikasi Data Pribadi Spesifik vs Umum",
    "question": "Dalam UU PDP (UU No. 27/2022), manakah contoh data yang termasuk kategori 'Data Pribadi yang Bersifat Spesifik' (sensitif) sehingga membutuhkan tingkat pelindungan ekstra ketat?",
    "options": [
      "Jadwal jam operasional loket pelayanan publik, daftar persyaratan layanan, serta nomor antrean daring di situs.",
      "Daftar peraturan daerah, keputusan kepala dinas, dan dokumen produk hukum yang telah diundangkan secara resmi.",
      "Nama lengkap unit kerja, alamat kantor resmi, nomor telepon layanan pengaduan, serta alamat portal instansi.",
      "Data kesehatan, biometrik, genetika, catatan kejahatan, data anak, dan data keuangan pribadi."
    ],
    "answer": 3,
    "explanation": "UU PDP membedakan Data Pribadi Umum (nama lengkap, jenis kelamin, kewarganegaraan, agama, status perkawinan) dan Data Pribadi Spesifik (kesehatan, biometrik, genetika, catatan kejahatan, data anak, keuangan pribadi) yang dampaknya sangat berat bila bocor!",
    "tip": "Data Pribadi Spesifik (paling sensitif di UU PDP) = kesehatan, biometrik, genetika, catatan kejahatan, data anak, keuangan pribadi."
  },
  {
    "id": "DIG-69",
    "subtopic": "Digital Culture — UU Keterbukaan Informasi Publik (UU KIP)",
    "question": "Sebagai ASN yang mengelola portal web resmi instansi, kita perlu memahami batas antara informasi terbuka (UU KIP No. 14/2008) dan informasi dikecualikan. Contoh informasi yang WAJIB diumumkan secara berkala kepada publik adalah...",
    "options": [
      "Profil instansi, ringkasan program, laporan keuangan serta kinerja, dan standar prosedur maupun biaya layanan.",
      "Daftar kata sandi akun administrator server beserta peta topologi sistem keamanan jaringan internal kantor.",
      "Dokumen rahasia negara yang menyangkut strategi pertahanan, keamanan siber strategis, serta ketahanan nasional.",
      "Daftar lengkap NIK, nomor rekening bank, dan alamat rumah pribadi seluruh penerima bantuan sosial tanpa sensor."
    ],
    "answer": 0,
    "explanation": "Transparansi (UU KIP) dan Privasi (UU PDP) berjalan beriringan:\n• Profil, anggaran ringkas, kinerja, dan standar layanan = WAJIB terbuka untuk publik.\n• Data pribadi rinci warga (NIK/rekening) & rahasia keamanan sistem = WAJIB dilindungi/dikecualikan!",
    "tip": "Transparan pada anggaran/program/SOP layanan (UU KIP), tapi lindungi rapat data pribadi warga & keamanan sistem (UU PDP)!"
  },
  {
    "id": "DIG-70",
    "subtopic": "Digital Culture — Ruang Diskusi Digital Sehat (Anti-Echo Chamber)",
    "question": "Algoritma media sosial cenderung menampilkan konten yang sejalan dengan pandangan kita saja sehingga membuat seseorang merasa pendapatnya paling benar dan mudah memusuhi kelompok berbeda (ruang gema / echo chamber). Cara ASN menyikapi fenomena ini dalam Budaya Digital adalah...",
    "options": [
      "Memilih mengikuti satu akun anonim saja yang ulasannya selalu selaras dengan pandangan dan keyakinan pribadi.",
      "Memahami cara kerja algoritma, membandingkan sumber kredibel dan resmi, serta menjaga sikap objektif dan toleran.",
      "Langsung membagikan setiap unggahan emosional di beranda agar publik segera bereaksi terhadap isu yang beredar.",
      "Membuat beberapa akun tandingan untuk mendebat pandangan politik warga di kolom komentar media sosial publik."
    ],
    "answer": 1,
    "explanation": "Memahami cara kerja algoritma media sosial (filter bubble & echo chamber) mencegah kita terpolarisasi oleh informasi sepihak.\n• Selalu cek lintas sumber kredibel dan jaga ruang digital yang inklusif serta berlandaskan nilai Pancasila.",
    "tip": "Kenali jebakan algoritma (echo chamber): jangan telan satu sumber emosional — bandingkan selalu dengan sumber resmi & kredibel!"
  },
  {
    "id": "DIG-71",
    "subtopic": "Digital Culture — Produk Lokal & Literasi Transaksi Digital Aman",
    "question": "Saat mengedukasi masyarakat atau UMKM binaan pemerintah untuk mengadopsi pembayaran nontunai (QRIS) dan pemasaran digital, pesan Budaya Digital sekaligus keamanan yang paling tepat disampaikan adalah...",
    "options": [
      "Menyeragamkan kata sandi sederhana seperti kombinasi angka berurutan di semua akun toko daring agar mudah diingat.",
      "Menyerahkan kode PIN dan OTP akun usaha kepada siapa pun yang menghubungi sambil mengaku petugas verifikasi bank.",
      "Memakai QRIS untuk efisiensi usaha sambil rutin mengecek notifikasi dana masuk langsung di aplikasi resmi.",
      "Menghindari pencatatan pembukuan digital sama sekali karena seluruh aplikasi kasir daring dianggap rawan diretas."
    ],
    "answer": 2,
    "explanation": "Modus penipuan bukti transfer/QRIS palsu (editan screenshot) sering merugikan UMKM dan layanan publik.\n• Edukasi digital yang utuh memadukan manfaat efisiensi QRIS dengan kebiasaan wajib cek mutasi/notifikasi langsung di aplikasi resmi!",
    "tip": "Transaksi digital aman: cek dana masuk langsung di mutasi/notifikasi aplikasi resmi, jangan hanya percaya screenshot pembeli!"
  },
  {
    "id": "DIG-72",
    "subtopic": "Digital Culture — Jejak Digital Permanen (Digital Footprint)",
    "question": "Mengapa ASN perlu sangat berhati-hati sebelum mengunggah komentar, foto, atau candaan yang tidak pantas di media sosial pribadi meskipun unggahan tersebut berencana dihapus beberapa menit kemudian?",
    "options": [
      "Karena platform media sosial menerapkan aturan jeda dua puluh empat jam sebelum unggahan dapat dihapus pemilik.",
      "Karena proses pengunggahan dan penghapusan berulang otomatis menyedot kuota data seluler dalam jumlah besar.",
      "Karena penghapusan cepat memicu kerusakan indeks penyimpanan lokal yang menurunkan kinerja perangkat ponsel.",
      "Karena tangkapan layar, arsip otomatis, dan penyebaran ulang membuat jejak digital nyaris permanen bagi reputasi."
    ],
    "answer": 3,
    "explanation": "Prinsip utama Digital Footprint: sekali sesuatu dipublikasikan ke internet, kendali penuh sudah lepas dari tangan kita karena orang lain dapat menyimpan tangkapan layarnya dalam hitungan detik.\n• Terapkan filter 'Saring sebelum Sharing' setiap saat!",
    "tip": "Jejak digital sulit dihapus total karena tangkapan layar bisa menyebar dalam hitungan detik — selalu pikirkan dampak sebelum unggah!"
  },
  {
    "id": "DIG-73",
    "subtopic": "Digital Ethics — Netiket Rapat Daring & Komunikasi Kerja",
    "question": "Dalam rapat koordinasi daring resmi antar-instansi melalui video conference, penerapan Etika Digital (netiket) yang paling tepat adalah...",
    "options": [
      "Menampilkan nama dan unit kerja, menyalakan kamera bila memungkinkan, mute saat menyimak, serta pakai raise hand.",
      "Merekam sesi rapat internal rahasia secara diam-diam lalu mengunggah cuplikannya ke media sosial sebagai konten.",
      "Menulis komentar bernada sindiran di kolom obrolan rapat ketika narasumber lain sedang menyampaikan pemaparan.",
      "Membiarkan mikrofon terus menyala di ruangan bising supaya pimpinan dan peserta lain mengetahui kehadiran aktif Anda."
    ],
    "answer": 0,
    "explanation": "Netiket rapat daring menunjukkan profesionalisme ASN: identitas jelas (Nama_Unit), mute saat menyimak agar suara rapi, raise hand sebelum bicara, dan tidak menyebarkan rekaman rapat internal tanpa izin.",
    "tip": "Netiket rapat daring = Nama asli + Unit, Mute saat tidak bicara, Raise Hand sebelum menyela, dan jaga kerahasiaan rekaman rapat."
  },
  {
    "id": "DIG-74",
    "subtopic": "Digital Ethics — Menghindari Doxing & Cyberbullying",
    "question": "Seorang warga menyampaikan keluhan keras tentang layanan kantor di media sosial. Salah satu rekan menyarankan membalasnya dengan menyebarkan alamat rumah dan foto pribadi warga tersebut di kolom komentar agar ia jera. Tindakan Anda sesuai Etika Digital dan hukum adalah...",
    "options": [
      "Menyetujui usulan tersebut sebagai tindakan tegas membela nama baik instansi dari kritik keras warga.",
      "Menolak keras karena doxing melanggar Etika Digital dan UU PDP, lalu menyelesaikan keluhan lewat kanal resmi.",
      "Menyebarkan sebagian alamat tempat tinggalnya saja tanpa foto wajah agar identitas pelapor tidak terlalu gamblang.",
      "Meneruskan data pribadi warga tersebut secara anonim kepada akun publik lain agar tidak terlacak berasal dari kantor."
    ],
    "answer": 1,
    "explanation": "Doxing (menyebarkan identitas/alamat/kontak pribadi seseorang tanpa izin untuk mempermalukan atau mengintimidasi) adalah pelanggaran hukum berat (UU PDP & UU ITE) sekaligus mencederai martabat ASN.\n• Tanggapi kritik warga secara elegan lewat kanal pengaduan resmi!",
    "tip": "Doxing adalah pelanggaran hukum dan etika berat — jangan pernah membocorkan data pribadi warga meskipun ia mengkritik keras!"
  },
  {
    "id": "DIG-75",
    "subtopic": "Digital Ethics — Penggunaan Perangkat Lunak Berlisensi & Open Source",
    "question": "Untuk menunjang pekerjaan desain dan olah data di kantor dengan anggaran terbatas, seorang rekan menawarkan mengunduh perangkat lunak bajakan (crack/keygen) dari situs tidak resmi. Sikap paling tepat sesuai Etika dan Keamanan Digital adalah...",
    "options": [
      "Membagikan berkas aktivator tersebut ke seluruh komputer ruangan agar versi aplikasi pegawai seragam semuanya.",
      "Memasang perangkat lunak bajakan setelah menonaktifkan antivirus kantor sementara hingga instalasi selesai.",
      "Menolak software bajakan karena melanggar HAKI dan rawan malware, lalu merekomendasikan alternatif Open Source legal.",
      "Menginstal perangkat lunak bajakan terbatas pada komputer pegawai magang agar risiko jaringan utama berkurang."
    ],
    "answer": 2,
    "explanation": "Software bajakan (crack) adalah salah satu pintu masuk nomor satu ransomware di instansi pemerintah — selain melanggar hukum Hak Cipta (HAKI)!\n• Alternatif cerdas & legal: gunakan perangkat lunak Open Source resmi (misal LibreOffice, Inkscape, QGIS, GIMP) atau ajukan lisensi resmi kantor.",
    "tip": "Tolak software bajakan/crack (melanggar HAKI + sarang malware) → pilih alternatif Open Source legal atau lisensi resmi!"
  },
  {
    "id": "DIG-76",
    "subtopic": "Digital Ethics — Batas Jam Komunikasi Kerja Digital (Respek Waktu)",
    "question": "Saat mengirim pesan koordinasi tugas non-darurat kepada rekan kerja melalui aplikasi pesan instan di luar jam kerja (misalnya pukul 22.00 malam), penerapan Etika Digital yang bijak adalah...",
    "options": [
      "Menulis teguran terbuka di grup dinas apabila pesan malam Anda tidak kunjung dibalas dalam waktu lima menit.",
      "Mengirimkan pesan pendek satu kata secara terpisah berulang kali tengah malam agar notifikasi cepat terbaca.",
      "Menghubungi lewat panggilan telepon berulang malam itu juga sampai diangkat agar urusan tugas langsung tuntas.",
      "Memakai fitur schedule send untuk jam kerja esok hari atau menunda pengiriman, kecuali dalam kondisi darurat."
    ],
    "answer": 3,
    "explanation": "Etika komunikasi digital mencakup menghormati waktu istirahat rekan kerja untuk pesan non-darurat (pakai fitur Schedule Send atau kirim besok pagi), dan jika memang harus berkirim pesan kerja, tulis langsung jelas & ringkas dalam 1 pesan utuh (bukan spamming 'P').",
    "tip": "Pesan kerja non-darurat di luar jam kantor: jadwalkan kirim besok pagi (Schedule Send) dan biasakan menulis lengkap dalam 1 pesan!"
  },
  {
    "id": "DIG-77",
    "subtopic": "Digital Safety — Ciri Rekayasa Sosial (Social Engineering)",
    "question": "Seorang penelepon mengaku dari 'Tim IT Pusat' berbicara dengan nada panik dan mendesak bahwa akun email dinas Anda akan diblokir dalam 5 menit jika Anda tidak segera membacakan kode 6 digit yang baru masuk ke SMS Anda. Ciri klasik serangan yang sedang terjadi adalah...",
    "options": [
      "Rekayasa sosial yang mengeksploitasi kepanikan dan urgensi palsu untuk mencuri kode OTP pengambilalihan akun.",
      "Pengujian kecepatan dan latensi autentikasi jaringan internal kantor oleh tim infrastruktur secara berkala.",
      "Prosedur baku pengaturan ulang kata sandi jarak jauh yang dilakukan otomatis atas persetujuan pimpinan unit.",
      "Tahap pemeliharaan darurat server surat elektronik instansi yang wajib segera diikuti seluruh pemilik akun aktif."
    ],
    "answer": 0,
    "explanation": "Tiga tanda khas Social Engineering: (1) mengaku pihak berwenang/IT/Bank, (2) menciptakan kepanikan waktu ('dalam 5 menit diblokir!'), dan (3) meminta kode OTP/password.\n• Tim IT resmi TIDAK PERNAH meminta password atau kode OTP Anda!",
    "tip": "Rumus deteksi penipuan Social Engineering: Mengaku resmi + Memaksa panik/buru-buru + Minta OTP/password = 100% PENIPUAN!"
  },
  {
    "id": "DIG-78",
    "subtopic": "Digital Safety — Pengamanan Perangkat Saat Ditinggalkan (Clean Desk)",
    "question": "Anda sedang membuka sistem pengelolaan data kepegawaian di komputer kantor lalu dipanggil rapat singkat selama 15 menit ke ruangan sebelah. Kebiasaan keamanan digital (Clean Desk & Clear Screen) yang wajib dilakukan adalah...",
    "options": [
      "Membiarkan sesi layar tetap terbuka aktif supaya pekerjaan dapat langsung dilanjutkan begitu rapat singkat usai.",
      "Mengunci layar perangkat (Win+L / Ctrl+Cmd+Q) dan merapikan dokumen cetak sensitif sebelum meninggalkan meja kerja.",
      "Menekan tombol daya layar monitor saja hingga gelap tanpa mengunci sesi login pada sistem operasi perangkat.",
      "Meminta tamu atau pengunjung yang menunggu di dekat area kerja untuk ikut mengawasi komputer Anda sementara."
    ],
    "answer": 1,
    "explanation": "Mematikan layar monitor saja TIDAK mengunci sesi login — siapa pun yang menekan tombol monitor langsung mendapatkan akses penuh ke akun Anda!\n• Biasakan refleks mengunci layar (`Win + L`) setiap kali beranjak dari meja.",
    "tip": "Refleks wajib ASN: selalu tekan Win+L (Lock Screen) dan rapikan berkas sensitif setiap kali meninggalkan meja!"
  },
  {
    "id": "DIG-79",
    "subtopic": "Digital Skills — Evaluasi Kredibilitas Sumber Data Daring",
    "question": "Saat menyusun bahan kajian kebijakan, Anda menemukan sebuah grafik statistik menarik di media sosial tanpa sumber jelas. Langkah literasi informasi paling profesional sebelum mencantumkan angka tersebut ke paparan pimpinan adalah...",
    "options": [
      "Mencantumkan keterangan ringkas 'Sumber: Internet' di bagian bawah grafik sebagai bentuk penelusuran daring.",
      "Langsung menyalin gambar grafik tersebut ke salindia karena tampilannya menarik serta mendapat banyak suka.",
      "Melacak sumber primer resmi seperti BPS atau Satu Data, mengecek tahunnya, lalu menulis sumbernya.",
      "Menyesuaikan beberapa angka statistik pada grafik tersebut agar selaras dengan narasi argumen kajian kebijakan."
    ],
    "answer": 2,
    "explanation": "Kajian dan paparan kebijakan pemerintah wajib berbasis bukti sahih (evidence-based policy).\n• Selalu lacak data ke sumber primer resmi (BPS, kementerian, portal Satu Data), cek tahun rilisnya, dan tulis sitasi lengkap (bukan sekadar 'Sumber: Internet').",
    "tip": "Untuk bahan kebijakan: selalu telusuri ke sumber data primer resmi (BPS / Satu Data / Kementerian), cek tahunnya, dan tulis sumber lengkap!"
  },
  {
    "id": "DIG-80",
    "subtopic": "Digital Ethics — Netralitas & Pemisahan Akun Dinas vs Pribadi",
    "question": "Sebagai admin resmi akun media sosial instansi pemerintahan sekaligus pemilik akun pribadi, prinsip tata kelola dan Etika Digital yang wajib dijaga adalah...",
    "options": [
      "Mendaftarkan akun resmi instansi memakai nomor ponsel serta email pribadi admin tanpa dokumentasi serah terima.",
      "Menghapus seluruh komentar kritik sopan dari masyarakat di akun instansi agar citra layanan selalu tampak sempurna.",
      "Menggunakan akun resmi instansi untuk mendukung konten politik praktis serta mempromosikan usaha sampingan pribadi.",
      "Memisahkan akun resmi instansi (email dinas, terdokumentasi, MFA) dari akun pribadi serta menjaga netralitas ASN."
    ],
    "answer": 3,
    "explanation": "Akun resmi instansi adalah aset publik: harus terikat pada email resmi instansi (agar mudah diserahterimakan saat rotasi admin), dilindungi MFA, bebas kepentingan pribadi/politik, dan menerima masukan warga secara konstruktif.",
    "tip": "Akun resmi instansi = milik lembaga (pakai email dinas + MFA + terdokumentasi), pisahkan tegas dari kepentingan pribadi/politik!"
  },
  {
    "id": "DIG-81",
    "subtopic": "Digital Skills — Integritas Rumus Spreadsheet Besar",
    "question": "Saat menyusun rekap realisasi anggaran 4.000 baris di spreadsheet, Anda mengalikan volume setiap kegiatan dengan sel tarif acuan di sel B2. Namun saat rumus ditarik ke bawah, sebagian besar baris memunculkan error #VALUE! dan #DIV/0!. Penyebab dan perbaikan paling tepat adalah...",
    "options": [
      "Format angka berubah saat penyalinan sehingga semua sel wajib diketik ulang menjadi teks sebelum dihitung.",
      "Kapasitas baris spreadsheet melebihi batas sehingga tabel harus dipecah manual menjadi puluhan berkas terpisah.",
      "Referensi sel acuan bergeser relatif sehingga perlu dikunci absolut ($B$2) dan dibungkus fungsi IFERROR.",
      "Mode kalkulasi otomatis spreadsheet perlu dimatikan dan rumus cukup disalin menggunakan opsi Paste Values saja."
    ],
    "answer": 2,
    "explanation": "Kesalahan klasik saat menyalin rumus ke ribuan baris adalah referensi relatif yang ikut bergeser:\n• Saat rumus =C5*B2 ditarik ke baris 6, acuan B2 bergeser ke B3, B4, dst. yang bisa berisi teks atau kosong sehingga muncul #VALUE! atau #DIV/0!.\n• Solusinya: kunci sel acuan memakai tanda dolar ($B$2 / tekan F4) atau gunakan Named Range, serta pakai IFERROR agar pengecualian tertangani rapi tanpa merusak penjumlahan total.",
    "tip": "Sel acuan tetap di spreadsheet wajib dikunci absolut ($B$2) supaya tidak bergeser saat rumus ditarik ke ribuan baris."
  },
  {
    "id": "DIG-82",
    "subtopic": "Digital Skills — Hak Akses & Riwayat Versi Cloud",
    "question": "Lima bidang menyusun draf SOP layanan terpadu secara kolaboratif di dokumen cloud instansi. Agar masukan tiap bidang tetap terekam rapi, naskah inti tidak tertimpa tanpa sengaja, dan versi final sebelum revisi dapat dipulihkan kapan saja, pengaturan terbaik adalah...",
    "options": [
      "Menetapkan peran Commenter atau Suggesting bagi peninjau serta menamai titik simpan di fitur Version History.",
      "Memberikan hak Editor terbuka bagi seluruh pegawai instansi agar setiap perubahan langsung tersimpan otomatis.",
      "Meminta setiap bidang mengunduh salinan lokal terpisah lalu mengirim ulang dokumen revisi lewat grup pesan.",
      "Mengubah berkas kerja menjadi gambar statis tiap sore supaya tidak ada anggota tim yang dapat mengubah kalimat."
    ],
    "answer": 0,
    "explanation": "Kolaborasi lintas bidang di cloud membutuhkan kontrol peran sekaligus jejak audit versi:\n• Peran Commenter atau mode Suggesting membuat setiap usulan perubahan tercatat beserta nama pengusul dan dapat disetujui atau ditolak koordinator.\n• Fitur Version History (riwayat versi) dengan penamaan milestone memudahkan pelacakan siapa mengubah apa serta pemulihan instan jika terjadi penghapusan tak sengaja.",
    "tip": "Kolaborasi cloud lintas bidang: pakai peran Commenter/Suggesting + beri nama versi di Version History agar aman dari timpaan tak sengaja."
  },
  {
    "id": "DIG-83",
    "subtopic": "Digital Skills — Pembersihan Komentar, Hidden Sheet & Metadata",
    "question": "Sebelum mengekspor buku kerja laporan evaluasi proyek ke format PDF untuk diunggah ke situs web publik instansi, ditemukan adanya sheet tersembunyi berisi catatan evaluasi internal, komentar peninjau, dan riwayat revisi. Langkah sanitasi dokumen yang paling tepat adalah...",
    "options": [
      "Mengecilkan ukuran huruf catatan internal serta mengubah warna teks menjadi putih agar menyatu dengan latar halaman.",
      "Mengganti nama berkas hasil ekspor menjadi kata Final tanpa memeriksa ulang isi tab maupun properti berkas sumber.",
      "Membiarkan sheet tersembunyi tetap berada dalam file sumber karena dianggap otomatis tidak pernah terbaca ulang.",
      "Menghapus hidden sheet, komentar review, track changes, serta metadata sensitif lewat Document Inspector sebelum ekspor."
    ],
    "answer": 3,
    "explanation": "Dokumen dinas sering bocor secara tidak sengaja lewat elemen tersembunyi yang lupa dibersihkan:\n• Menyamarkan teks dengan warna putih atau sekadar mengganti nama file tidak menghapus data—teks tetap bisa disalin dan dicari.\n• Sebelum publikasi, hapus seluruh hidden sheet, terima/hapus track changes, bersihkan komentar internal, dan jalankan Document Inspector untuk membersihkan metadata sensitif sebelum menyimpan ke PDF publik.",
    "tip": "Checklist wajib sebelum ekspor PDF publik: hapus hidden sheet + bersihkan komentar & track changes + hapus metadata via Document Inspector."
  },
  {
    "id": "DIG-84",
    "subtopic": "Digital Skills — Format & Kompresi Dokumen Dinas",
    "question": "Lampiran naskah dinas berisi tabel anggaran dan foto dokumentasi berukuran 38 MB, sedangkan batas unggah aplikasi SRIKANDI hanya 5 MB. Cara mengecilkan ukuran berkas agar tabel tetap tajam, teks dapat dicari, dan lampiran mudah dibaca adalah...",
    "options": [
      "Memotret layar monitor halaman dokumen memakai kamera ponsel lalu menggabungkan seluruh foto ke dalam satu berkas.",
      "Mengekspor dokumen langsung ke PDF vektor dan mengompresi gambar terukur di kisaran 150 dpi tanpa merasterisasi teks.",
      "Menyimpan ulang seluruh halaman tabel menjadi berkas gambar resolusi sangat rendah agar ukuran turun drastis di bawah 1 MB.",
      "Memecah satu surat keputusan resmi menjadi sepuluh file terpisah tanpa penomoran halaman dan mengirim lewat email pribadi."
    ],
    "answer": 1,
    "explanation": "Ukuran PDF membengkak hampir selalu disebabkan gambar beresolusi mentah, bukan teks:\n• Mengekspor langsung dari pengolah kata/spreadsheet mempertahankan teks sebagai vektor tajam (bisa diblok dan dicari/searchable), sementara gambar cukup di-downsample terukur ke sekitar 150 dpi agar tetap jelas sekaligus ringan.\n• Memotret layar atau menurunkan resolusi seluruh halaman menjadi gambar buram membuat angka tabel sulit diverifikasi dan tidak ramah pembaca layar.",
    "tip": "Kompres PDF dinas yang cerdas: pertahankan teks tetap vektor/searchable, kompres hanya elemen gambarnya ke sekitar 150 dpi."
  },
  {
    "id": "DIG-85",
    "subtopic": "Digital Skills — Penelusuran Regulasi Primer Resmi",
    "question": "Saat menyusun telaahan staf terkait tarif layanan daerah, Anda menemukan beberapa artikel blog yang mengutip pasal peraturan menteri berbeda-beda. Teknik penelusuran paling akurat untuk memastikan dasar hukum yang masih berlaku adalah...",
    "options": [
      "Mengambil kutipan pasal dari artikel blog yang muncul di urutan pertama mesin pencari karena paling sering dibaca.",
      "Menyalin ringkasan peraturan yang beredar di grup pesan kerja tanpa menelusuri dokumen asli dari instansi penerbit.",
      "Menggunakan rumus tahun terbaru saja pada judul pencarian tanpa memeriksa apakah aturan terkait sudah dicabut sebagian.",
      "Menelusuri portal JDIH memakai operator site:.go.id lalu memeriksa tanggal penetapan dan status keberlakuan aturan."
    ],
    "answer": 3,
    "explanation": "Telaahan staf ASN tidak boleh bersandar pada kutipan blog atau pesan berantai yang rentan kedaluwarsa:\n• Operator site:.go.id (atau site:jdih.*.go.id dan filetype:pdf) menyaring hasil hanya dari portal pemerintah/JDIH resmi.\n• Setelah menemukan naskah primer, wajib cek tanggal penetapan serta status keberlakuannya (masih berlaku, diubah, atau dicabut oleh peraturan lebih baru).",
    "tip": "Cari regulasi resmi pakai operator site:.go.id (JDIH), lalu wajib cek tanggal penetapan dan status masih berlaku atau sudah dicabut."
  },
  {
    "id": "DIG-86",
    "subtopic": "Digital Safety — Deteksi Typosquatting Portal MyASN",
    "question": "Sebuah pesan berantai menyebarkan tautan 'https://myasn-bkn.go-id.net/verifikasi-pangkat' berikon gembok HTTPS untuk pemutakhiran data pegawai. Cara paling tepat menganalisis keaslian tautan tersebut adalah...",
    "options": [
      "Tautan aman diakses karena sudah memiliki protokol HTTPS dan ikon gembok yang membuktikan kepemilikan instansi.",
      "Tautan adalah phishing typosquatting karena domain utamanya go-id.net bukan domain resmi instansi bkn.go.id.",
      "Tautan sah digunakan untuk login sementara asal kata sandi SSO segera diganti kembali setelah formulir terkirim.",
      "Tautan merupakan subdomain cadangan resmi BKN yang memakai tanda hubung agar beban trafik server tetap seimbang."
    ],
    "answer": 1,
    "explanation": "Banyak pengguna terkecoh ikon gembok HTTPS dan kemiripan nama domain:\n• Ikon gembok HTTPS hanya menandakan koneksi terenkripsi, BUKAN jaminan situs itu resmi—pelaku phishing mudah memasang sertifikat SSL gratis.\n• Perhatikan domain utama tepat di kiri akhiran .net: pada myasn-bkn.go-id.net, domain sebenarnya adalah go-id.net, bukan bkn.go.id. Ini teknik klasik typosquatting untuk mencuri kredensial ASN.",
    "tip": "Gembok HTTPS bukan jaminan situs resmi! Selalu baca domain utama di sebelah kiri akhiran (.go.id) sebelum login."
  },
  {
    "id": "DIG-87",
    "subtopic": "Digital Safety — Isolasi Cepat Insiden Ransomware",
    "question": "Tiba-tiba layar laptop dinas Anda menampilkan pesan tebusan kripto dan ratusan dokumen kerja di folder lokal berubah ekstensi secara massal. Langkah isolasi darurat pertama yang paling tepat dilakukan adalah...",
    "options": [
      "Mencoba mentransfer sebagian tebusan terlebih dahulu guna menguji apakah pelaku bersedia mengirim kunci dekripsi.",
      "Menyalin sisa berkas yang masih terbuka ke flashdisk pribadi dan drive jaringan kantor agar tidak ikut terkunci.",
      "Menjalankan pemindaian antivirus daring sambil tetap terhubung ke LAN kantor dan menunggu proses selesai sendiri.",
      "Segera memutus koneksi Wi-Fi, kabel LAN, dan Bluetooth lalu melapor ke tim CSIRT tanpa memformat perangkat sendiri."
    ],
    "answer": 3,
    "explanation": "Kecepatan isolasi menentukan apakah ransomware berhenti di satu laptop atau melumpuhkan seluruh jaringan kantor:\n• Putus segera semua jalur jaringan (cabut kabel LAN, matikan Wi-Fi/Bluetooth) agar malware tidak menyebar ke shared folder/NAS dan komputer lain.\n• Jangan mencolokkan flashdisk baru, jangan membayar tebusan (tidak menjamin data kembali), dan jangan langsung memformat perangkat agar tim CSIRT dapat melakukan forensik serta pemulihan dari backup bersih.",
    "tip": "Indikasi ransomware di laptop kantor: PUTUS jaringan (LAN/Wi-Fi) seketika -> JANGAN colok USB atau bayar tebusan -> lapor CSIRT."
  },
  {
    "id": "DIG-88",
    "subtopic": "Digital Safety — Keunggulan Passkey & TOTP vs OTP SMS",
    "question": "Untuk melindungi akun pejabat penandatangan anggaran dari pengambilalihan akun, tim keamanan merekomendasikan peralihan dari OTP SMS ke Passkey (FIDO2) atau aplikasi autentikator (TOTP). Keunggulan utama mekanisme tersebut adalah...",
    "options": [
      "Kebal terhadap pembajakan SIM (SIM swapping), serta Passkey terikat kriptografis pada domain resmi anti-phishing.",
      "Menghapus kebutuhan enkripsi basis data server instansi karena kode login tidak lagi disimpan di jaringan kantor.",
      "Memungkinkan beberapa staf berbagi satu akun pejabat secara bersamaan tanpa perlu pencatatan log akses harian.",
      "Mempercepat proses login dengan mematikan verifikasi perangkat setiap kali pegawai mengakses sistem dari jaringan luar."
    ],
    "answer": 0,
    "explanation": "OTP via SMS adalah bentuk autentikasi dua faktor yang paling lemah saat ini:\n• SMS rentan dibajak lewat SIM swapping (pengambilalihan nomor HP di gerai operator) maupun penyadapan jaringan seluler.\n• Aplikasi autentikator (TOTP) menghasilkan kode lokal di perangkat tanpa lewat jaringan SMS, sedangkan Passkey (FIDO2) lebih unggul lagi karena memakai kriptografi kunci publik yang terikat pada domain situs asli—tidak akan bekerja di situs phishing palsu.",
    "tip": "Passkey / TOTP jauh lebih aman daripada OTP SMS karena kebal SIM swapping, dan Passkey secara teknis menolak situs phishing."
  },
  {
    "id": "DIG-89",
    "subtopic": "Digital Safety — Risiko Shadow IT Situs Konversi Daring",
    "question": "Karena ingin cepat menggabungkan berkas daftar gaji dan NIK pegawai menjadi satu PDF, seorang staf mengunggah dokumen tersebut ke situs konversi PDF gratis tak dikenal tanpa persetujuan unit TI. Risiko utama praktik Shadow IT ini adalah...",
    "options": [
      "Ukuran file PDF hasil penggabungan biasanya menjadi lebih besar sehingga cepat menghabiskan kuota penyimpanan laptop.",
      "Tata letak kolom tabel sering sedikit bergeser sehingga staf harus merapikan margin sebelum mencetak dokumen.",
      "Data pribadi sensitif tersimpan di server pihak ketiga tak terkontrol sehingga rawan bocor dan melanggar UU PDP.",
      "Penggunaan layanan web gratis dapat memperlambat kecepatan browser kantor saat membuka aplikasi persuratan resmi."
    ],
    "answer": 2,
    "explanation": "Menggunakan layanan web atau aplikasi tak disetujui instansi untuk data kerja disebut Shadow IT:\n• Ketika dokumen berisi NIK, rekening, atau nota dinas diunggah ke situs konversi PDF publik tak dikenal, instansi kehilangan kendali atas salinan dokumen di server pihak ketiga.\n• Gunakan fitur Print to PDF bawaan sistem operasi atau aplikasi resmi yang disetujui unit TI agar data dinas tetap diproses secara lokal dan aman.",
    "tip": "Hindari Shadow IT: jangan pernah unggah dokumen dinas/data NIK ke situs konversi atau kompresi PDF gratis tak resmi!"
  },
  {
    "id": "DIG-90",
    "subtopic": "Digital Safety — VPN & Keamanan Wi-Fi Dinas Luar",
    "question": "Saat melaksanakan audit lapangan dan menginap di hotel, tim pemeriksa harus mengakses aplikasi intranet instansi melalui laptop dinas. Praktik koneksi jaringan paling aman selama bekerja jarak jauh tersebut adalah...",
    "options": [
      "Mengaktifkan koneksi otomatis ke jaringan Wi-Fi gratis hotel dan melewati peringatan sertifikat keamanan peramban.",
      "Memakai tethering seluler pribadi atau VPN resmi instansi, mematikan auto-connect Wi-Fi, dan menolak sertifikat tidak valid.",
      "Menggunakan aplikasi VPN gratis dari toko ekstensi peramban agar akses intranet terasa cepat tanpa perlu login SSO.",
      "Menyambung ke hotspot terbuka milik ruangan sebelah lalu menonaktifkan firewall lokal sementara agar unggahan lancar."
    ],
    "answer": 1,
    "explanation": "Perjalanan dinas adalah momen rawan serangan jaringan seperti Evil Twin (hotspot tiruan) dan Man-in-the-Middle:\n• Prioritaskan tethering seluler pribadi atau aktifkan VPN resmi instansi yang mengenkripsi seluruh jalur data ke server kantor.\n• Matikan fitur auto-connect Wi-Fi publik, hindari VPN gratis tak terverifikasi (berisiko mencatat trafik Anda), dan jangan pernah mengabaikan peringatan sertifikat SSL/TLS yang tidak valid.",
    "tip": "Dinas luar aman: pakai tethering pribadi atau VPN resmi instansi, matikan auto-connect Wi-Fi, dan jangan lewati peringatan sertifikat!"
  },
  {
    "id": "DIG-91",
    "subtopic": "Digital Safety — Respons Awal Akun Email/SSO Diretas",
    "question": "Pagi hari Anda menerima peringatan login akun email dinas dari luar negeri dan menemukan puluhan pesan terkirim yang tidak pernah Anda tulis di folder Sent. Tindakan tanggap darurat pertama yang paling tepat adalah...",
    "options": [
      "Mengganti sandi dari perangkat bersih, mencabut semua sesi aktif, mengecek aturan forwarding, lalu melapor CSIRT.",
      "Menghapus seluruh pesan di folder Sent agar kotak keluar kembali bersih sambil mengamati aktivitas selama sepekan.",
      "Mengirim balasan massal ke seluruh kontak untuk meminta maaf tanpa mengubah kredensial login maupun pengaturan akun.",
      "Menunggu jadwal pergantian kata sandi berkala dari admin TI bulan depan agar tidak mengganggu sinkronisasi ponsel."
    ],
    "answer": 0,
    "explanation": "Ketika akun email atau SSO terindikasi diambil alih, penyerang sering menanam akses bertahan (persistence):\n• Segera ganti kata sandi kuat dari perangkat yang dipastikan bersih, lakukan revoke/sign out all sessions, dan aktifkan atau reset MFA.\n• Periksa pengaturan auto-forwarding atau filter email tersembunyi (penyerang kerap menyadap email masuk diam-diam), lalu laporkan segera ke tim CSIRT/admin TI untuk audit log.",
    "tip": "Akun dinas diretas: ganti sandi dari perangkat bersih + cabut semua sesi aktif + cek rule auto-forwarding + lapor CSIRT."
  },
  {
    "id": "DIG-92",
    "subtopic": "Digital Safety — Enkripsi Disk Penuh (BitLocker/FileVault)",
    "question": "Laptop dinas yang menyimpan salinan laporan evaluasi dan data layanan masyarakat hilang dicuri saat perjalanan dinas. Mengapa aktivasi enkripsi disk penuh (BitLocker/FileVault) sejak awal sangat krusial melindungi data di perangkat tersebut?",
    "options": [
      "Mengunci otomatis sistem operasi dan menghapus partisi lokal jarak jauh seketika laptop dibuka tanpa akses internet.",
      "Melacak lokasi GPS pencuri secara langsung hingga akurat di dalam gedung meski perangkat tidak terhubung internet.",
      "Mencegah isi penyimpanan dibaca pihak lain meski SSD dilepas dan dipindah ke komputer lain tanpa kunci dekripsi.",
      "Memblokir pemasangan ulang sistem operasi baru sehingga perangkat keras laptop menjadi rusak permanen saat dicuri."
    ],
    "answer": 2,
    "explanation": "Kata sandi login Windows/macOS saja TIDAK cukup melindungi data jika laptop dicuri secara fisik:\n• Tanpa enkripsi disk, pencuri cukup melepas SSD/harddisk lalu memasangnya ke komputer lain untuk membaca seluruh file secara utuh.\n• Dengan Full Disk Encryption (BitLocker pada Windows / FileVault pada macOS), seluruh data di disk tersandi sehingga mustahil dibaca tanpa kata sandi atau recovery key yang sah.",
    "tip": "Full Disk Encryption (BitLocker/FileVault) melindungi data di laptop hilang bahkan jika SSD dilepas dan dipindah ke komputer lain."
  },
  {
    "id": "DIG-93",
    "subtopic": "Digital Safety — Penghapusan Aman (Secure Wipe) Aset TI",
    "question": "Komputer meja bagian keuangan yang pernah menyimpan arsip pajak dan daftar rekening pegawai akan dimutasi ke ruang layanan umum. Mengapa sekadar menghapus file ke Recycle Bin atau melakukan Quick Format tidak memadai sebelum serah terima?",
    "options": [
      "Proses Quick Format memerlukan lisensi perangkat lunak tambahan sehingga menambah beban biaya operasional rutin unit.",
      "Data lama masih tersisa pada sektor disk dan mudah dipulihkan sehingga wajib dilakukan secure wipe atau cryptographic erase.",
      "Penghapusan melalui Recycle Bin secara otomatis mengunggah cadangan seluruh berkas lama ke portal publik instansi.",
      "Sistem operasi baru tidak dapat dipasang pada komputer mutasi apabila partisi harddisk pernah melalui proses Quick Format."
    ],
    "answer": 1,
    "explanation": "Menghapus file biasa atau menjalankan Quick Format hanya menghapus penunjuk daftar isi (pointer) sistem berkas:\n• Isi biner dokumen sensitif masih menempel di sektor penyimpanan dan dapat dikembalikan dengan mudah menggunakan aplikasi data recovery gratis.\n• Sebelum aset TI dimutasi, dikembalikan, atau dihapuskan (BMN), lakukan secure wipe (penimpaan blok data) atau cryptographic erasure sesuai standar keamanan TI instansi.",
    "tip": "Sebelum mutasi/lelang PC dinas: Recycle Bin & Quick Format tidak aman—wajib lakukan secure wipe atau cryptographic erasure!"
  },
  {
    "id": "DIG-94",
    "subtopic": "Digital Safety — Evaluasi Izin Akses Aplikasi (App Permissions)",
    "question": "Anda memasang aplikasi pemindai dokumen gratis di ponsel kerja yang juga terhubung ke email dinas. Saat dibuka, aplikasi meminta izin permanen mengakses daftar Kontak, SMS, Mikrofon, serta Lokasi latar belakang. Sikap paling tepat adalah...",
    "options": [
      "Menyetujui seluruh permintaan izin terlebih dahulu supaya semua fitur pemindaian dapat berjalan optimal tanpa hambatan.",
      "Memberikan izin akses SMS dan Kontak saja karena keduanya dianggap tidak memengaruhi keamanan email dinas.",
      "Mematikan koneksi internet setiap kali membuka aplikasi sambil tetap membiarkan seluruh izin sensitif aktif selamanya.",
      "Menolak izin yang tak relevan dengan fungsi utama, meninjau kredibilitas pengembang, lalu mencari alternatif resmi."
    ],
    "answer": 3,
    "explanation": "Izin aplikasi (app permissions) yang berlebihan adalah celah umum pencurian data dan spyware di ponsel kerja:\n• Aplikasi pemindai dokumen secara wajar hanya memerlukan izin Kamera dan akses berkas terpilih—tidak ada alasan teknis meminta SMS (yang bisa berisi OTP!), Kontak, Mikrofon, atau Lokasi latar belakang.\n• Terapkan prinsip hak akses minimal: tolak izin tak relevan, hapus aplikasi mencurigakan, dan pilih aplikasi resmi tepercaya yang disetujui instansi.",
    "tip": "Evaluasi app permissions dengan prinsip minimal: tolak izin yang tak nyambung dengan fungsi utama aplikasi (apalagi SMS & Kontak)."
  },
  {
    "id": "DIG-95",
    "subtopic": "Digital Safety — Uji Pemulihan Berkala (Restore Test)",
    "question": "Unit TI instansi telah menjalankan pencadangan otomatis berpola 3-2-1 setiap malam selama setahun, tetapi tidak pernah melakukan simulasi pemulihan data. Mengapa uji pemulihan berkala (restore test) tetap wajib dijadwalkan?",
    "options": [
      "Memperbesar kapasitas kosong server penyimpanan utama secara otomatis dengan menghapus arsip lama yang sudah terkompresi.",
      "Menggantikan kewajiban pembaruan keamanan sistem operasi karena cadangan data otomatis menutup seluruh celah kerentanan.",
      "Memastikan berkas cadangan tidak korup, kunci dekripsi berfungsi, serta waktu pemulihan memenuhi target RTO dan RPO.",
      "Menghilangkan kebutuhan salinan cadangan di luar lokasi (offsite) karena satu kali uji lokal sudah menjamin keamanan penuh."
    ],
    "answer": 2,
    "explanation": "Backup yang tidak pernah diuji pemulihannya hanyalah asumsi, bukan jaminan keberlanjutan layanan:\n• Banyak instansi baru sadar arsip backup mereka korup, tidak lengkap, atau kunci enkripsinya hilang justru saat server lumpuh terkena serangan.\n• Restore test berkala memverifikasi keutuhan data cadangan sekaligus mengukur apakah kecepatan pemulihan benar-benar memenuhi target RTO (Recovery Time Objective) dan RPO (Recovery Point Objective).",
    "tip": "Backup 3-2-1 tanpa restore test belum teruji! Uji pemulihan berkala memastikan data tak korup dan memenuhi target RTO/RPO."
  },
  {
    "id": "DIG-96",
    "subtopic": "Digital Culture — Identifikasi Malinformasi Kebijakan",
    "question": "Seorang oknum sengaja menyebarkan potongan foto draf nota dinas internal asli yang belum disahkan beserta nomor ponsel pribadi pejabat terkait untuk memicu kemarahan publik terhadap kebijakan daerah. Dalam literasi informasi, fenomena ini tergolong...",
    "options": [
      "Misinformasi, karena dokumen draf tersebut bersifat rekayasa total yang disebarkan tanpa disengaja oleh warganet.",
      "Disinformasi, karena seluruh isi dokumen dibuat palsu dari nol dengan tujuan humor sekaligus hiburan semata.",
      "Satire kebijakan, karena penyebaran kontak pribadi pejabat bertujuan menghidupkan kritik kreatif di ruang publik.",
      "Malinformasi, karena menggunakan fakta atau dokumen asli yang dibocorkan secara sengaja untuk merugikan pihak tertentu."
    ],
    "answer": 3,
    "explanation": "Pahami perbedaan 3 jenis gangguan informasi (information disorder) menurut fakta dan niatnya:\n• Misinformasi: informasi SALAH, disebarkan TANPA niat menipu (keliru paham).\n• Disinformasi: informasi SALAH, dibuat/disebarkan SENGAJA untuk menipu.\n• Malinformasi: informasi berbasis FAKTA/dokumen asli (seperti bocoran draf privat atau data pribadi), tetapi disebarkan SENGAJA di luar konteks untuk merugikan atau menyakiti seseorang/lembaga.",
    "tip": "Fakta/dokumen asli tapi dibocorkan sengaja untuk merugikan = Malinformasi (beda dari Misinformasi & Disinformasi yang isinya salah)."
  },
  {
    "id": "DIG-97",
    "subtopic": "Digital Culture — Standar Aksesibilitas Konten Publik",
    "question": "Tim humas dinas akan merilis infografis dan video tutorial pendaftaran bantuan pendidikan di situs resmi. Agar konten tersebut inklusif dan dapat diakses penyandang disabilitas netra, tuli, maupun low-vision sesuai prinsip aksesibilitas digital, langkah wajibnya adalah...",
    "options": [
      "Menggunakan kombinasi warna pastel lembut pada teks kecil serta musik latar kencang agar tampilan visual terkesan modern.",
      "Menyediakan kontras teks memadai, alt-text bagi pembaca layar, serta takarir (subtitle) akurat pada video.",
      "Mengunggah seluruh informasi pendaftaran hanya dalam bentuk poster gambar tanpa teks pendukung agar tata letak rapi.",
      "Menyajikan panduan dalam istilah hukum teknis penuh singkatan supaya durasi video informasi menjadi sesingkat mungkin."
    ],
    "answer": 1,
    "explanation": "Pelayanan informasi publik wajib inklusif bagi seluruh warga, termasuk penyandang disabilitas (prinsip WCAG):\n• Kontras warna teks yang kuat memudahkan pembaca low-vision dan lansia.\n• Alt-text (teks alternatif) memungkinkan aplikasi pembaca layar (screen reader) membacakan isi gambar/infografis bagi penyandang disabilitas netra.\n• Takarir (closed captions/subtitle) yang akurat memastikan penyandang disabilitas tuli/sulit mendengar tetap memahami seluruh pesan video.",
    "tip": "Tiga pilar konten digital inklusif instansi: kontras teks kuat + alt-text gambar + subtitle/takarir akurat pada video."
  },
  {
    "id": "DIG-98",
    "subtopic": "Digital Culture — Keamanan QRIS Dinamis vs Statis",
    "question": "Saat membina loket retribusi daerah dan bazar UMKM, muncul kasus oknum menimpa stiker QRIS statis dengan kode QR rekening palsu. Edukasi pencegahan paling efektif yang perlu diterapkan pengelola loket dan masyarakat adalah...",
    "options": [
      "Mengecek nama merchant resmi sebelum memasukkan PIN, memeriksa fisik stiker rutin, dan memprioritaskan QRIS dinamis.",
      "Meminta warga memindai kode QR secepat mungkin tanpa membaca layar konfirmasi agar antrean pembayaran tidak menumpuk.",
      "Menempelkan stiker QRIS statis di area luar loket tanpa pengawasan serta mencocokkan pembayaran cukup dari tangkapan layar.",
      "Mengimbau masyarakat menghindari seluruh pembayaran nontunai QRIS dan kembali ke transaksi uang tunai di semua loket."
    ],
    "answer": 0,
    "explanation": "Manipulasi stiker (QR tampering) menyerang kelemahan stiker QRIS statis yang dibiarkan tanpa pengawasan:\n• Pembeli wajib selalu memverifikasi nama merchant/instansi penerima yang tampil di layar aplikasi sebelum menekan bayar/PIN.\n• Pengelola loket perlu memeriksa kondisi fisik stiker secara berkala, memverifikasi dana masuk langsung dari notifikasi resmi/mutasi (bukan sekadar screenshot pembeli), serta mengutamakan QRIS dinamis yang dihasilkan per transaksi di perangkat kasir.",
    "tip": "Cegah QRIS palsu: cek nama merchant di layar sebelum PIN + inspeksi fisik stiker rutin + utamakan QRIS dinamis per transaksi."
  },
  {
    "id": "DIG-99",
    "subtopic": "Digital Culture — Ruang Digital Inklusif Berbasis Pancasila",
    "question": "Kolom diskusi konsultasi publik daring rancangan peraturan daerah mulai dipenuhi komentar yang merendahkan adat wilayah tertentu dan memicu provokasi antarkelompok. Sikap moderator instansi yang mencerminkan nilai Pancasila di ruang digital adalah...",
    "options": [
      "Menutup seluruh akses komentar masyarakat secara permanen untuk semua topik kebijakan agar tidak ada kritik masuk.",
      "Membiarkan debat bernada ujaran kebencian terus berlangsung bebas supaya tingkat keterlibatan (engagement) akun meningkat.",
      "Memoderasi konten ujaran kebencian secara adil sesuai tata tertib, menjaga dialog setara, dan merangkul keberagaman.",
      "Membalas komentar provokatif dengan sindiran tajam terhadap kelompok pengkritik agar warganet lain merasa segan."
    ],
    "answer": 2,
    "explanation": "Budaya Digital berlandaskan Pancasila (khususnya sila ke-2 dan ke-3) menuntut ruang publik digital yang beradab dan inklusif:\n• Membungkam seluruh partisipasi warga melanggar semangat keterbukaan, sedangkan membiarkan ujaran kebencian merusak kohesi sosial.\n• Moderator instansi harus menegakkan pedoman komunitas secara adil dan objektif: menindak ujaran kebencian/SARA sekaligus tetap membuka ruang kritik kebijakan yang santun dan setara bagi semua daerah.",
    "tip": "Moderasi ruang digital publik berlandaskan Pancasila: tegas hapus ujaran kebencian/SARA secara adil, tetap buka kritik kebijakan yang santun."
  },
  {
    "id": "DIG-100",
    "subtopic": "Digital Culture — Algoritma Rekomendasi & Filter Bubble",
    "question": "Seorang analis kebijakan memantau respons warga terhadap program angkutan umum hanya dari linimasa media sosial pribadinya lalu menyimpulkan hampir semua warga puas. Kelemahan metodologis utama dari cara pemantauan ini adalah...",
    "options": [
      "Algoritma rekomendasi membentuk filter bubble sesuai minat akun pribadi sehingga perlu diimbangi kanal aduan dan survei.",
      "Media sosial pemerintah secara otomatis menyembunyikan seluruh komentar positif warga pada jam kerja demi efisiensi server.",
      "Penggunaan akun pribadi membuat semua unggahan kritik warga berubah menjadi pesan terenkripsi di peramban.",
      "Algoritma platform daring selalu menampilkan komposisi pro dan kontra secara seimbang sehingga tidak memerlukan data lapangan."
    ],
    "answer": 0,
    "explanation": "Linimasa media sosial bukanlah cerminan objektif opini publik:\n• Algoritma rekomendasi dirancang menampilkan konten yang mirip dengan riwayat interaksi kita sehingga menciptakan filter bubble (gelembung informasi) dan bias konfirmasi.\n• Dalam merumuskan atau mengevaluasi kebijakan, ASN harus memadukan pemantauan lintas sudut pandang dengan data primer yang representatif seperti kanal aduan resmi (SP4N-LAPOR!), survei kepuasan, dan temuan lapangan.",
    "tip": "Waspadai filter bubble algoritma! Jangan simpulkan opini publik hanya dari linimasa pribadi—gunakan kanal aduan resmi & data survei."
  },
  {
    "id": "DIG-101",
    "subtopic": "Digital Ethics — Privasi Tangkapan Layar Rapat & Chat Internal",
    "question": "Untuk menunjukkan progres kerja cepat di media sosial pribadinya, seorang pegawai mengunggah tangkapan layar grup WhatsApp internal dan layar rapat daring yang memperlihatkan nama pelapor, nomor telepon, serta catatan evaluasi rekan. Penilaian etis yang tepat adalah...",
    "options": [
      "Wajar dilakukan sebagai wujud transparansi kinerja ASN selama nama instansi tercantum jelas pada keterangan unggahan.",
      "Boleh dibagikan ke status kontak terbatas karena seluruh daftar kontak di ponsel pribadi pegawai merupakan kenalan dekat.",
      "Melanggar etika privasi dan kerahasiaan internal karena percakapan dinas serta identitas pelapor tidak boleh diumbar publik.",
      "Dapat dibenarkan apabila pegawai tersebut menyertakan pernyataan singkat bahwa isi tangkapan layar adalah pendapat pribadi."
    ],
    "answer": 2,
    "explanation": "Kebiasaan memamerkan tangkapan layar kerja di status atau media sosial sering menjadi sumber kebocoran data:\n• Percakapan rapat dan grup internal berisi informasi jabatan serta identitas pelapor/rekan kerja yang wajib dijaga kerahasiaannya.\n• Meskipun niatnya positif (menunjukkan progres kerja), mengunggah tangkapan layar internal tanpa izin dan tanpa penyensoran menyeluruh melanggar Etika Digital ASN serta prinsip pelindungan data pribadi.",
    "tip": "Jangan pernah unggah tangkapan layar chat internal atau layar rapat daring ke medsos—risiko bocorkan data pelapor & rahasia kerja!"
  },
  {
    "id": "DIG-102",
    "subtopic": "Digital Ethics — Memahami Lisensi Creative Commons",
    "question": "Tim publikasi menemukan foto arsitektur kota berlisensi Creative Commons 'CC BY-NC 4.0' di repositori terbuka dan berencana memakainya untuk suvenir berbayar serta buku panduan berjual-beli. Ketentuan hukum yang wajib dipatuhi dari lisensi tersebut adalah...",
    "options": [
      "Foto bebas dipakai untuk tujuan penjualan apa pun tanpa mencantumkan nama pencipta karena sudah berlabel terbuka.",
      "Foto hanya boleh digunakan oleh instansi pemerintah daerah dan otomatis tidak memerlukan kredit fotografer pada sampul.",
      "Foto bebas dijual secara komersial asal warnanya diubah sedikit sehingga dianggap sebagai karya desain orisinal baru.",
      "Wajib mencantumkan atribusi pencipta (BY) dan dilarang dipakai untuk tujuan komersial (NC) tanpa izin khusus pencipta."
    ],
    "answer": 3,
    "explanation": "Memahami empat kode dasar lisensi Creative Commons (CC) menghindarkan instansi dari pelanggaran HAKI:\n• BY (Attribution): wajib menyebutkan nama pencipta, sumber, dan lisensinya.\n• NC (Non-Commercial): dilarang dimanfaatkan untuk tujuan komersial/berbayar tanpa izin terpisah dari pemegang hak cipta.\n• (Tambahan: SA = turunan wajib memakai lisensi sama; ND = dilarang mengedit/membuat karya turunan).",
    "tip": "Kode Creative Commons wajib hafal: BY = wajib kredit pencipta, NC = dilarang komersial, SA = lisensi turunan sama, ND = dilarang ubah."
  },
  {
    "id": "DIG-103",
    "subtopic": "Digital Ethics — Pencegahan Doxing & Perundungan Siber Layanan",
    "question": "Seorang pemohon layanan keliru mengisi formulir daring lalu mengeluh di akun resmi instansi sehingga mulai dicemooh banyak warganet. Seorang petugas hendak membalas komentar dengan membeberkan riwayat permohonan dan NIK pemohon agar publik tahu kesalahan pemohon. Tindakan yang tepat adalah...",
    "options": [
      "Mengizinkan petugas memublikasikan ringkasan NIK dan catatan kesalahan pemohon demi menjaga nama baik loket layanan.",
      "Mencegah doxing, memoderasi komentar perundungan di kanal resmi, lalu membantu pemohon secara privat lewat nomor tiket.",
      "Membiarkan warganet terus menyudutkan pemohon di kolom komentar agar masyarakat belajar membaca petunjuk lebih teliti.",
      "Menyematkan tangkapan layar berkas salah isi milik pemohon di puncak komentar sebagai contoh edukasi bagi pendaftar lain."
    ],
    "answer": 1,
    "explanation": "Pengelola kanal resmi instansi memiliki kewajiban etis dan hukum melindungi martabat serta data setiap pemohon:\n• Membuka NIK, riwayat berkas, atau data pribadi pemohon di ruang publik termasuk tindakan doxing yang memicu perundungan siber (cyberbullying) dan melanggar UU PDP.\n• Sikap profesional: hentikan rencana pembukaan data, moderasi komentar merundung di kanal resmi, dan tanggapi keluhan secara santun serta privat melalui nomor tiket layanan.",
    "tip": "Warga salah isi atau komplain di kanal resmi: JANGAN doxing atau permalukan di publik—moderasi bully dan bantu privat lewat tiket!"
  },
  {
    "id": "DIG-104",
    "subtopic": "Digital Ethics — Penggunaan BCC vs CC pada Email Massal",
    "question": "Panitia sosialisasi layanan publik hendak mengirim undangan elektronik serentak kepada 400 warga peserta melalui satu pengiriman email. Praktik etika dan privasi digital yang benar saat mengisi kolom alamat penerima adalah...",
    "options": [
      "Menempatkan seluruh alamat peserta pada kolom BCC agar alamat email pribadi antarwarga tetap terlindungi dan aman.",
      "Memasukkan semua alamat peserta pada kolom CC supaya tiap warga dapat melihat daftar lengkap peserta undangan lainnya.",
      "Meletakkan seluruh alamat email di kolom To agar sistem pengiriman otomatis mengonfirmasi pesan telah dibaca tiap penerima.",
      "Melampirkan tabel Excel berisi daftar 400 email dan nomor telepon warga agar peserta dapat saling berkoordinasi sendiri."
    ],
    "answer": 0,
    "explanation": "Kesalahan menaruh ratusan alamat email warga di kolom To atau CC adalah kebocoran data pribadi yang sering terjadi:\n• Semua penerima bisa melihat dan memanen alamat email pribadi ratusan orang lain, serta rawan memicu kekacauan balasan massal (reply-all storm).\n• Solusinya: masukkan alamat email resmi panitia di kolom To, lalu letakkan seluruh alamat email peserta pada kolom BCC (Blind Carbon Copy) atau gunakan layanan distribusi mail merge resmi.",
    "tip": "Kirim email massal ke warga/peserta: selalu taruh daftar email di kolom BCC (bukan To atau CC) agar alamat email pribadi tidak bocor!"
  },
  {
    "id": "DIG-105",
    "subtopic": "Digital Ethics — Batas Akun Instansi vs Opini Pribadi ASN",
    "question": "Seorang ASN aktif mengomentari isu politik praktis dan kebijakan kontroversial lewat akun pribadinya sambil memasang logo instansi di foto profil, mencantumkan jabatan resmi di bio, dan sesekali membalas warganet memakai akun dinas. Prinsip etika yang dilanggar adalah...",
    "options": [
      "Kewajiban ASN menggunakan minimal tiga platform media sosial berbeda agar informasi program pemerintah cepat tersebar.",
      "Larangan mutlak bagi seluruh pegawai negeri memiliki akun media sosial pribadi maupun mengikuti berita nasional daring.",
      "Aturan jam unggah konten media sosial yang hanya memperbolehkan pegawai menulis tanggapan di luar hari kerja resmi.",
      "Batas tegas pemisahan akun resmi instansi dari opini pribadi serta kewajiban menjaga netralitas dan marwah ASN."
    ],
    "answer": 3,
    "explanation": "ASN berhak bermedia sosial secara pribadi, tetapi tetap terikat kode etik, netralitas, dan pemisahan peran kelembagaan:\n• Memakai akun dinas untuk opini pribadi atau menempelkan identitas/logo instansi saat berdebat politik mengaburkan sikap resmi pemerintah dan melanggar asas netralitas ASN.\n• Pisahkan tegas pengelolaan akun resmi instansi (hanya untuk informasi kelembagaan yang terverifikasi) dari akun pribadi, serta jaga sikap netral dan santun di ruang digital.",
    "tip": "Pisahkan tegas akun dinas vs opini pribadi ASN: jangan bawa logo/akun instansi untuk opini pribadi dan selalu jaga netralitas!"
  },
  {
    "id": "DIG-106",
    "subtopic": "SPBE — Tujuan Evaluasi Indeks SPBE",
    "question": "Setiap tahun instansi pusat dan daerah mengikuti Pemantauan dan Evaluasi SPBE yang menilai empat domain utama: Kebijakan Internal, Tata Kelola, Manajemen, dan Layanan SPBE. Tujuan strategis utama dari pengukuran Indeks SPBE tersebut adalah...",
    "options": [
      "Menghitung jumlah total aplikasi baru yang berhasil dibuat tiap unit kerja sebagai penentu utama besaran tunjangan.",
      "Mengukur tingkat kematangan SPBE secara objektif guna memetakan kesenjangan dan mendorong perbaikan layanan terpadu.",
      "Menentukan perangkat daerah mana yang berhak membeli server fisik mandiri secara terpisah di luar standar nasional.",
      "Menggantikan seluruh proses audit laporan keuangan tahunan instansi dengan hasil survei kepuasan publik di media sosial."
    ],
    "answer": 1,
    "explanation": "Indeks SPBE bukan sekadar lomba angka atau adu banyaknya jumlah aplikasi:\n• Evaluasi SPBE mengukur tingkat kematangan (maturity level) pada 4 domain—Kebijakan Internal, Tata Kelola, Manajemen, dan Layanan SPBE—secara terukur dan objektif.\n• Hasil evaluasi dan rekomendasinya digunakan untuk memetakan celah kelemahan serta mengarahkan perbaikan transformasi digital pemerintahan agar makin terpadu dan berdampak bagi masyarakat.",
    "tip": "Indeks SPBE (4 domain: Kebijakan, Tata Kelola, Manajemen, Layanan) bertujuan mengukur kematangan & memetakan perbaikan terpadu."
  },
  {
    "id": "DIG-107",
    "subtopic": "SPBE — Berbagi Pakai Aplikasi Umum Nasional",
    "question": "Sebuah dinas mengusulkan anggaran pembangunan aplikasi persuratan baru dan sistem pengaduan masyarakat mandiri karena ingin menyesuaikan tampilan lokal. Dalam proses kliring SPBE, usulan tersebut ditolak dengan dasar pertimbangan utama...",
    "options": [
      "Prinsip berbagi pakai Aplikasi Umum Nasional seperti SRIKANDI, SP4N-LAPOR!, dan e-Kinerja untuk mencegah duplikasi anggaran.",
      "Larangan total bagi pemerintah daerah mengembangkan layanan digital apa pun karena seluruh sistem terpusat di BKN.",
      "Kewajiban setiap perangkat daerah membeli aplikasi persuratan komersial dari vendor swasta agar tidak membebani APBN.",
      "Aturan bahwa aplikasi pemerintah hanya boleh dibangun apabila seluruh fitur tampilannya dirancang berbeda antarinstansi."
    ],
    "answer": 0,
    "explanation": "Salah satu pemborosan terbesar birokrasi digital di masa lalu adalah ribuan aplikasi sejenis yang tumpang tindih:\n• Kebijakan SPBE mewajibkan instansi memprioritaskan berbagi pakai Aplikasi Umum Nasional—seperti SRIKANDI (kearsipan/persuratan), SP4N-LAPOR! (pengaduan publik), dan e-Kinerja (pengelolaan kinerja ASN).\n• Dengan kliring belanja TIK, pembangunan aplikasi duplikatif dicegah sehingga anggaran lebih efisien dan data antarinstansi seragam.",
    "tip": "Cegah duplikasi aplikasi & anggaran: prioritaskan berbagi pakai Aplikasi Umum Nasional (SRIKANDI, SP4N-LAPOR!, e-Kinerja)."
  },
  {
    "id": "DIG-108",
    "subtopic": "SPBE — Fungsi SPLP & API untuk Prinsip Once-Only",
    "question": "Dua belas layanan digital di sebuah pemerintah provinsi saling membutuhkan verifikasi data kependudukan, pajak daerah, dan data penerima bantuan. Mengapa pertukaran data sebaiknya melalui SPLP berbasis API terstandar daripada koneksi langsung antaraplikasi satu per satu?",
    "options": [
      "Menghapus kewajiban enkripsi dan kendali hak akses karena seluruh data otomatis bersifat terbuka bagi semua dinas.",
      "Memungkinkan setiap dinas menyalin penuh basis data kependudukan ke komputer lokal agar bisa dibuka tanpa internet.",
      "Menyediakan hub interoperabilitas terkelola, standar keamanan seragam, dan prinsip sekali isi (once-only) bagi warga.",
      "Mengubah seluruh layanan publik berbasis daring kembali menjadi verifikasi berkas fotokopi fisik di satu loket utama dinas."
    ],
    "answer": 2,
    "explanation": "Koneksi manual satu per satu (point-to-point) antar puluhan aplikasi sangat rapuh, sulit diaudit, dan rawan celah keamanan:\n• SPLP (Sistem Penghubung Layanan Pemerintah) berperan sebagai gerbang penghubung (interoperability hub) berbasis API yang terstandar dan terpantau.\n• Melalui SPLP, instansi cukup terintegrasi satu kali ke hub secara aman sehingga warga tidak perlu berulang kali mengunggah dokumen yang sama (once-only principle).",
    "tip": "SPLP + API terstandar = hub integrasi aman anti-ruwet (hindari koneksi point-to-point) demi layanan sekali isi (once-only)."
  },
  {
    "id": "DIG-109",
    "subtopic": "SPBE — Manajemen Risiko SPBE & Audit TIK Berkala",
    "question": "Sebelum meluncurkan portal perizinan terintegrasi berskala besar, tim SPBE menyusun register Manajemen Risiko SPBE dan menjadwalkan Audit TIK berkala atas infrastruktur, aplikasi, serta keamanan. Manfaat utama kedua instrumen tata kelola ini adalah...",
    "options": [
      "Menunda jadwal peluncuran layanan publik selama bertahun-tahun hingga seluruh perangkat keras diganti generasi terbaru.",
      "Mengalihkan seluruh tanggung jawab hukum atas gangguan layanan dari instansi pemilik aplikasi kepada auditor eksternal.",
      "Menghapus kebutuhan pemantauan keamanan harian karena hasil audit tahunan menjamin sistem kebal dari serangan baru.",
      "Mendeteksi potensi gangguan dan celah pengendalian sejak dini, memastikan kepatuhan standar, dan menyiapkan mitigasi."
    ],
    "answer": 3,
    "explanation": "Tata kelola SPBE modern bersifat preventif, bukan sekadar reaktif setelah sistem diretas atau lumpuh:\n• Manajemen Risiko SPBE membantu mengidentifikasi, menganalisis, dan memitigasi risiko strategis maupun operasional sebelum menimbulkan dampak luas.\n• Audit TIK berkala (meliputi Audit Infrastruktur, Audit Aplikasi, dan Audit Keamanan SPBE) menguji kepatuhan standar teknis serta efektivitas kendali keamanan secara objektif untuk perbaikan berkelanjutan.",
    "tip": "Manajemen Risiko SPBE + Audit TIK (Infrastruktur, Aplikasi, Keamanan) = deteksi dini kelemahan, jamin kepatuhan standar & mitigasi."
  },
  {
    "id": "DIG-110",
    "subtopic": "SPBE — Dokumentasi Arsitektur & BCP/DRP Layanan Digital",
    "question": "Sebuah layanan perizinan daring daerah terhenti selama empat hari akibat ruang server terendam banjir, sementara staf pembuat aplikasi lama sudah mutasi tanpa meninggalkan catatan sistem. Langkah tata kelola SPBE yang seharusnya disiapkan untuk mencegah krisis ini adalah...",
    "options": [
      "Menyerahkan pengelolaan kode sumber sepenuhnya pada satu pegawai senior agar rahasia sistem tidak menyebar ke tim lain.",
      "Menyusun dokumentasi arsitektur sistem mutakhir serta Business Continuity Plan (BCP) dan Disaster Recovery Plan (DRP) teruji.",
      "Menyimpan seluruh salinan cadangan data pada harddisk eksternal di ruang server yang sama agar cepat diambil saat banjir.",
      "Menghentikan layanan daring sementara tanpa batas waktu lalu mengalihkan seluruh permohonan ke formulir kertas manual."
    ],
    "answer": 1,
    "explanation": "Ketergantungan pada satu individu (single point of failure) dan ketiadaan rencana darurat melumpuhkan layanan publik saat bencana:\n• Dokumentasi arsitektur & teknis yang mutakhir memastikan pengelolaan aplikasi tetap berlanjut meski terjadi rotasi atau mutasi pegawai.\n• BCP (Business Continuity Plan) dan DRP (Disaster Recovery Plan)—termasuk cadangan di lokasi terpisah serta simulasi pemulihan—menjamin layanan digital dapat segera pulih saat bencana fisik atau insiden siber.",
    "tip": "Cegah layanan lumpuh saat bencana/mutasi staf: siapkan dokumentasi arsitektur mutakhir + BCP & DRP yang rutin diuji!"
  },
  {
    "id": "DIG-111",
    "subtopic": "Satu Data Indonesia — Diagnostik Empat Prinsip SDI",
    "question": "Dua dinas gagal menggabungkan data pelaku UMKM karena definisi skala usaha berbeda, tidak ada catatan metode pendataan, format berkas tidak bisa diproses mesin, dan penamaan kecamatan tak seragam. Keempat kendala tersebut mencerminkan belum terpenuhinya prinsip SDI yaitu...",
    "options": [
      "Standar Data, Metadata, Interoperabilitas Data, serta Kode Referensi dan/atau Data Induk sesuai Perpres 39/2019.",
      "Kerahasiaan Data, Sentralisasi Server, Monopoli Aplikasi Khusus, serta Pembatasan Publikasi Statistik Tahunan.",
      "Kecepatan Unggah, Estetika Infografis, Eksklusivitas Format Cetak, serta Penamaan Wilayah Bebas Tiap Bidang.",
      "Privatisasi Aset Data, Penghapusan Riwayat Data Lama, Kompresi Gambar Tinggi, serta Pengembangan Aplikasi Mandiri."
    ],
    "answer": 0,
    "explanation": "Keempat masalah dalam kasus tersebut berpasangan tepat dengan 4 Prinsip Utama Satu Data Indonesia (Perpres No. 39/2019):\n• Definisi skala usaha beda -> butuh Standar Data (konsep, definisi, klasifikasi, ukuran, satuan).\n• Tanpa catatan metode/tahun -> butuh Metadata yang baku.\n• Format tak terbaca mesin -> butuh Interoperabilitas Data.\n• Penamaan kecamatan tak seragam -> butuh Kode Referensi dan/atau Data Induk.",
    "tip": "4 Prinsip SDI (Perpres 39/2019): Standar Data (definisi sama) + Metadata (info data) + Interoperabilitas + Kode Referensi."
  },
  {
    "id": "DIG-112",
    "subtopic": "Satu Data Indonesia — Peran Produsen, Walidata & Pembina Data",
    "question": "Dalam tata kelola Satu Data Daerah, Dinas Pertanian menghimpun data luas panen, Dinas Kominfo memeriksa kesesuaian standar serta menyebarluaskannya di portal data, sedangkan BPS menetapkan standar dan metadata statistik. Pemetaan peran yang tepat secara berurutan adalah...",
    "options": [
      "Walidata (Dinas Pertanian), Pembina Data (Dinas Kominfo), dan Produsen Data (BPS) sesuai pembagian kewenangan.",
      "Pembina Data (Dinas Pertanian), Produsen Data (Dinas Kominfo), dan Walidata (BPS) untuk seluruh data sektoral.",
      "Produsen Data (BPS), Walidata (Dinas Pertanian), dan Pembina Data (Dinas Kominfo) dalam forum data daerah.",
      "Produsen Data (Dinas Pertanian), Walidata (Dinas Kominfo), dan Pembina Data (BPS) sesuai Perpres SDI."
    ],
    "answer": 3,
    "explanation": "Perpres No. 39 Tahun 2019 membagi tugas ekosistem Satu Data Indonesia secara tegas agar kualitas data terjaga:\n• Produsen Data (misal Dinas Pertanian): unit/OPD yang menghasilkan data sesuai kewenangannya.\n• Walidata (biasanya Dinas Kominfo/unit pengelola data): mengumpulkan, memeriksa kesesuaian prinsip SDI, mengelola, dan menyebarluaskan data.\n• Pembina Data (misal BPS untuk data statistik, BIG untuk data geospasial, Kemenkeu untuk keuangan negara): menetapkan standar data, metadata, dan membina penyelenggaraan data.",
    "tip": "Hafal cepat 3 peran SDI: Produsen = penghasil data (OPD), Walidata = pemeriksa & penyebar data (Kominfo), Pembina = penetap standar (BPS/BIG)."
  },
  {
    "id": "DIG-113",
    "subtopic": "Satu Data Indonesia — Format Machine-Readable vs PDF Scan",
    "question": "Sistem dasbor pemantau harga pangan daerah gagal menarik data bulanan otomatis dari sebuah dinas karena dataset diunggah dalam bentuk PDF hasil pemindaian tabel cetak. Mengapa format terbuka machine-readable seperti CSV atau JSON jauh lebih interoperabel?",
    "options": [
      "Berkas CSV dan JSON otomatis mengunci angka tabel secara permanen sehingga tidak dapat diolah ulang oleh instansi lain.",
      "Format CSV dan JSON menampilkan warna grafik serta kop surat resmi jauh lebih menarik dibanding dokumen PDF cetak.",
      "Struktur datanya dapat dibaca, diproses, dan diintegrasikan otomatis lewat perangkat lunak atau API tanpa ketik ulang.",
      "Penggunaan format CSV dan JSON membebaskan instansi dari kewajiban menyertakan metadata serta penjelasan satuan data."
    ],
    "answer": 2,
    "explanation": "PDF hasil scan sejatinya hanyalah kumpulan gambar piksel sehingga komputer tidak mengenali baris dan kolom angkanya:\n• Format terbuka machine-readable seperti CSV atau JSON menyimpan data secara terstruktur sehingga dapat langsung dibaca, digabungkan, dan dianalisis otomatis melalui skrip maupun API.\n• Hasilnya: proses integrasi lintas instansi jauh lebih cepat, akurat, dan bebas kesalahan manusia akibat pengetikan ulang manual.",
    "tip": "Prinsip interoperabilitas SDI: unggah dataset dalam format terstruktur machine-readable (CSV/JSON), bukan PDF hasil scan!"
  },
  {
    "id": "DIG-114",
    "subtopic": "Satu Data Indonesia — Kode Referensi Baku Antardinas",
    "question": "Saat menggabungkan data stunting dari Dinas Kesehatan dan data bantuan pangan dari Dinas Sosial, ditemukan penulisan beragam seperti 'Kec. Sukamaju', 'Suka Maju', dan 'Sk. Maju' sehingga pencocokan otomatis gagal. Solusi sesuai prinsip SDI adalah...",
    "options": [
      "Meminta staf kedua dinas menyamakan ejaan nama kecamatan secara manual di spreadsheet setiap akhir bulan pelaporan.",
      "Menerapkan Kode Referensi baku nasional seperti kode wilayah Kemendagri/BPS sebagai kunci relasi tunggal antarsistem.",
      "Menghapus kolom nama kecamatan pada kedua tabel lalu menyajikan total angka tingkat kabupaten tanpa rincian wilayah.",
      "Membuat daftar singkatan wilayah versi internal baru di tiap aplikasi agar panjang karakter tabel menjadi lebih singkat."
    ],
    "answer": 1,
    "explanation": "Menggabungkan data lintas dinas hanya bermodal teks nama wilayah sangat rawan gagal karena variasi singkatan, spasi, dan salah ketik:\n• Sesuai prinsip Kode Referensi dalam Satu Data Indonesia, seluruh sistem pemerintah wajib menggunakan kode referensi baku nasional (misalnya kode wilayah administrasi Kemendagri/BPS atau kode jabatan baku BKN).\n• Dengan kode kunci tunggal yang seragam, penggabungan data antaraplikasi berjalan akurat dan konsisten dari waktu ke waktu.",
    "tip": "Integrasi data antardinas wajib memakai Kode Referensi baku (kode wilayah/jabatan), bukan mencocokkan teks nama manual yang rawan beda ejaan."
  },
  {
    "id": "DIG-115",
    "subtopic": "Satu Data Indonesia — Verifikasi Kualitas & Pemutakhiran Data",
    "question": "Sebelum dataset capaian sanitasi daerah ditayangkan ke Portal Satu Data, Walidata menemukan beberapa baris duplikat, sel kosong tanpa penjelasan, dan tidak ada jadwal pembaruan rutin. Prosedur tata kelola data yang benar adalah...",
    "options": [
      "Langsung menayangkan dataset apa adanya ke portal publik agar target jumlah unggahan bulanan instansi cepat terpenuhi.",
      "Mengisi otomatis seluruh sel kosong dengan angka nol oleh Walidata tanpa berkoordinasi dengan dinas penghasil data.",
      "Mengembalikan temuan ke Produsen Data untuk pembersihan dan verifikasi metadata, lalu menetapkan siklus pemutakhiran.",
      "Menunda publikasi data publik tanpa batas waktu hingga seluruh perangkat daerah mengganti aplikasi pendataan baru."
    ],
    "answer": 2,
    "explanation": "Walidata berperan sebagai penjaga mutu (quality gatekeeper), bukan pembuat data sembarangan:\n• Walidata memeriksa kesesuaian standar data, kelengkapan metadata, serta anomali (duplikasi/nilai kosong), lalu berkoordinasi dengan Produsen Data untuk memperbaiki dan memvalidasinya—bukan menebak atau mengisi angka sendiri.\n• Selain itu, setiap dataset perlu memiliki jadwal pemutakhiran berkala (bulanan/triwulanan/tahunan) agar data di Portal Satu Data tetap aktual dan dapat dipercaya.",
    "tip": "Sebelum tayang di Portal Satu Data: Walidata periksa kualitas & metadata -> Produsen Data perbaiki valid -> tetapkan jadwal pemutakhiran rutin."
  },
  {
    "id": "DIG-116",
    "subtopic": "UU PDP — Dasar Hukum Sah Pemrosesan Data Pribadi",
    "question": "Sebuah dinas memproses data kependudukan warga untuk penyaluran subsidi pendidikan berdasarkan mandat peraturan daerah dan kewenangan pelayanan publik. Menurut Pasal 20 UU PDP (UU No. 27/2022), dasar hukum pemrosesan data tersebut adalah...",
    "options": [
      "Tidak sah sama sekali karena UU PDP mewajibkan persetujuan tertulis individual untuk seluruh layanan pemerintahan.",
      "Hanya sah apabila warga membayar biaya administrasi verifikasi dan menandatangani perjanjian komersial dengan dinas.",
      "Dianggap pengecualian permanen sehingga instansi tidak perlu lagi menjaga keamanan maupun akurasi data penerima.",
      "Sah atas dasar pemenuhan kewajiban hukum atau pelaksanaan tugas pelayanan publik dan kewenangan pengendali."
    ],
    "answer": 3,
    "explanation": "Kesalahpahaman umum tentang UU PDP adalah mengira persetujuan (consent) merupakan satu-satunya dasar sah pemrosesan data:\n• Pasal 20 UU PDP No. 27/2022 menetapkan beberapa dasar sah pemrosesan data pribadi, antara lain: persetujuan eksplisit, pemenuhan perjanjian, pemenuhan kewajiban hukum, kepentingan vital subjek data, serta pelaksanaan tugas kepentingan umum/pelayanan publik/kewenangan Pengendali Data Pribadi sesuai peraturan.\n• Meski dasar hukumnya sah tanpa consent tambahan, instansi tetap wajib menjaga keamanan, proporsionalitas, dan kerahasiaan data tersebut.",
    "tip": "Pasal 20 UU PDP: dasar sah pemrosesan bukan cuma persetujuan—mencakup kewajiban hukum & tugas pelayanan publik sesuai regulasi."
  },
  {
    "id": "DIG-117",
    "subtopic": "UU PDP — Pembedaan Data Pribadi Umum vs Spesifik",
    "question": "Formulir digital layanan bantuan disabilitas mencatat: (1) nama lengkap, (2) jenis kelamin, (3) riwayat rekam medis, (4) pemindaian biometrik sidik jari, dan (5) catatan rekening keuangan pribadi. Manakah kelompok yang wajib diberi pelindungan ekstra ketat sebagai Data Pribadi Spesifik menurut UU PDP?",
    "options": [
      "Nama lengkap dan jenis kelamin karena kedua atribut tersebut paling sering dicantumkan pada halaman depan dokumen.",
      "Seluruh kolom formulir berstatus Data Pribadi Umum selama formulir diisi secara sukarela melalui portal pemerintah.",
      "Riwayat rekam medis, data biometrik sidik jari, serta catatan keuangan pribadi karena berdampak risiko tinggi jika bocor.",
      "Hanya nama lengkap dan nomor rekening saja, sedangkan rekam medis serta sidik jari termasuk data administratif biasa."
    ],
    "answer": 2,
    "explanation": "UU PDP No. 27/2022 (Pasal 4) memisahkan data pribadi ke dalam dua kategori dengan tingkat risiko berbeda:\n• Data Pribadi Umum: nama lengkap, jenis kelamin, kewarganegaraan, agama, status perkawinan, dan data gabungan untuk mengidentifikasi seseorang.\n• Data Pribadi Spesifik: data/informasi kesehatan (rekam medis), data biometrik, genetika, catatan kejahatan, data anak, data keuangan pribadi, dan data lain sesuai ketentuan—karena kebocorannya berdampak kerugian besar sehingga menuntut kontrol akses lebih ketat serta Penilaian Dampak Pelindungan Data Pribadi (DPIA).",
    "tip": "Data Pribadi Spesifik UU PDP (risiko tinggi): kesehatan/medis, biometrik, genetika, kejahatan, anak, dan keuangan pribadi."
  },
  {
    "id": "DIG-118",
    "subtopic": "UU PDP — Kewajiban Notifikasi 3x24 Jam Kebocoran Data",
    "question": "Pada Sabtu pagi diketahui basis data pendaftar pelatihan kerja di server instansi diakses pihak tak berwenang. Seorang pejabat menyarankan menunda pemberitahuan selama dua pekan hingga audit forensik selesai total. Berdasarkan Pasal 46 UU PDP, ketentuan yang wajib dipatuhi adalah...",
    "options": [
      "Wajib mengirim pemberitahuan tertulis maksimal 3x24 jam ke Subjek Data dan Lembaga PDP beserta detail insiden.",
      "Boleh menunda pemberitahuan hingga audit forensik rampung penuh agar laporan akhir tidak mengalami perubahan angka data.",
      "Cukup melaporkan insiden secara internal kepada atasan langsung tanpa perlu memberi tahu warga terdampak kebocoran.",
      "Hanya wajib mengumumkan kebocoran apabila data warga yang terdampak melebihi seratus ribu akun aktif."
    ],
    "answer": 0,
    "explanation": "Penundaan pemberitahuan kebocoran data melanggar hukum dan memperbesar kerugian warga (misalnya terkena penipuan lanjutan):\n• Pasal 46 UU PDP No. 27/2022 mewajibkan Pengendali Data Pribadi menyampaikan pemberitahuan tertulis paling lambat 3×24 jam sejak diketahui terjadi kegagalan pelindungan data.\n• Pemberitahuan ditujukan kepada Subjek Data Pribadi dan Lembaga PDP, minimal memuat: data pribadi yang terungkap, kapan dan bagaimana terungkap, serta upaya penanganan dan pemulihan.",
    "tip": "Pasal 46 UU PDP: kebocoran data wajib dinotifikasi tertulis maksimal 3x24 jam ke Subjek Data & Lembaga PDP (isi: data, kronologi, penanganan)."
  },
  {
    "id": "DIG-119",
    "subtopic": "UU PDP — Hak Akses, Rektifikasi & Penarikan Persetujuan",
    "question": "Seorang warga yang sebelumnya mendaftar sukarela pada buletin digital pelatihan daerah mengajukan permintaan menarik persetujuan dan menghapus nomor kontak serta emailnya dari daftar distribusi. Kewajiban Pengendali Data Pribadi menurut UU PDP adalah...",
    "options": [
      "Menolak permintaan karena persetujuan yang pernah diberikan warga melalui formulir daring bersifat permanen selamanya.",
      "Menghormati hak subjek data dengan menghentikan pemrosesan dan menindaklanjuti penghapusan sesuai batas waktu UU PDP.",
      "Mengenakan tarif administrasi khusus bagi warga setiap kali mengajukan perbaikan data maupun penarikan persetujuan.",
      "Tetap menyimpan dan memakai kontak warga untuk pengiriman promosi lain selama tidak dibagikan kepada pihak ketiga."
    ],
    "answer": 1,
    "explanation": "UU PDP No. 27/2022 menjamin kendali warga atas data pribadinya melalui rangkaian Hak Subjek Data Pribadi:\n• Hak mendapatkan akses/salinan data, hak memperbaiki kesalahan/ketidakakuratan (rektifikasi), hak mengakhiri pemrosesan dan menghapus data, serta hak menarik kembali persetujuan.\n• Kecuali terdapat dasar hukum pengecualian (misalnya kewajiban retensi arsip hukum), Pengendali Data Pribadi wajib menghentikan pemrosesan paling lambat 3×24 jam setelah menerima permintaan penarikan persetujuan.",
    "tip": "Hak Subjek Data UU PDP: akses, perbaiki (rektifikasi), hapus, dan tarik persetujuan—pengendali wajib tindak lanjuti maksimal 3x24 jam."
  },
  {
    "id": "DIG-120",
    "subtopic": "UU KIP & UU PDP — Anonimisasi & Agregasi Statistik PPID",
    "question": "PPID menerima permohonan data publik sebaran penerima bantuan penyakit langka per kecamatan. Petugas telah menghapus kolom Nama dan NIK, tetapi masih menyertakan tanggal lahir tepat, RT/RW, dan jenis diagnosis yang hanya dialami satu warga. Langkah paling tepat sebelum publikasi adalah...",
    "options": [
      "Langsung memublikasikan tabel tersebut karena penghapusan kolom Nama dan NIK sudah menjamin privasi secara penuh.",
      "Menolak total permohonan data statistik tersebut dengan alasan seluruh angka bantuan sosial termasuk rahasia negara.",
      "Mengganti kolom Nama menjadi inisial huruf depan saja sambil tetap menampilkan tanggal lahir lengkap dan alamat RT/RW.",
      "Menerapkan agregasi dan anonimisasi seperti pengelompokan kecamatan atau rentang usia agar individu tak teridentifikasi."
    ],
    "answer": 3,
    "explanation": "Menghapus Nama dan NIK saja sering belum cukup karena kombinasi atribut unik (quasi-identifiers) tetap dapat mengungkap identitas asli warga:\n• Tanggal lahir tepat + RT/RW + diagnosis penyakit langka dengan jumlah hanya 1 orang mudah sekali dilacak kembali ke individu (re-identification).\n• Untuk menyeimbangkan keterbukaan informasi (UU KIP) dan privasi (UU PDP), publikasikan data statistik agregat yang benar-benar teranonimisasi (misalnya rekap per kecamatan/kelompok usia dan penyamaran sel berjumlah sangat kecil).",
    "tip": "Publikasi statistik ke PPID: hapus Nama/NIK saja belum cukup! Lakukan anonimisasi & agregasi agar warga tak bisa direidentifikasi."
  },
  {
    "id": "DIG-121",
    "subtopic": "AI Generatif — Sanitasi Prompt & Data Sensitif",
    "question": "Anda ingin memakai chatbot AI generatif publik untuk membantu merapikan struktur kalimat naskah laporan evaluasi kinerja pegawai. Cara paling aman menyusun prompt agar terhindar dari kebocoran data dinas adalah...",
    "options": [
      "Mengunggah langsung berkas PDF penilaian asli berisi NIP dan skor pegawai lalu meminta AI menghapus riwayatnya nanti.",
      "Menyusun prompt memakai kerangka umum atau data sintetis tanpa memasukkan identitas pribadi maupun rahasia dinas.",
      "Menempelkan data asli pegawai dengan mengganti nama depan saja sambil tetap menyertakan NIK serta rincian pelanggaran.",
      "Menggunakan mode penyamaran (incognito) di peramban agar teks rahasia yang dikirim tidak terekam server."
    ],
    "answer": 1,
    "explanation": "Mode incognito browser hanya mencegah riwayat tersimpan di laptop lokal—teks prompt tetap terkirim ke server penyedia AI:\n• Sebelum memakai AI generatif publik untuk menyusun draf, lakukan sanitasi prompt: gunakan kerangka umum atau data sintetis/placeholder (misal 'Pegawai X', 'Unit Kerja X') tanpa menyertakan nama asli, NIP, NIK, angka rahasia, atau naskah berklasifikasi.\n• Manfaatkan juga pengaturan privasi (mematikan chat history/model training) atau kanal AI korporat yang disetujui instansi.",
    "tip": "Aturan emas pakai AI generatif publik: JANGAN input data pribadi/rahasia dinas—pakai kerangka umum atau placeholder sintetis!"
  },
  {
    "id": "DIG-122",
    "subtopic": "AI Generatif — Halusinasi AI & Human-in-the-Loop",
    "question": "Saat membantu menyusun draf kajian kebijakan, aplikasi AI generatif menampilkan nomor Peraturan Menteri serta angka persentase pertumbuhan ekonomi yang tersusun sangat meyakinkan, tetapi ternyata tidak pernah ada. Fenomena ini serta prinsip pengendaliannya disebut...",
    "options": [
      "Halusinasi AI, sehingga ASN wajib menerapkan verifikasi human-in-the-loop ke sumber primer resmi sebelum disahkan.",
      "Enkripsi otomatis AI, sehingga nomor regulasi fiktif tersebut perlu dikonversi ulang melalui tabel indeks sistem.",
      "Pembaruan hukum real-time AI, sehingga sitasi yang dihasilkan sistem dapat langsung dicantumkan ke naskah dinas.",
      "Kompresi ringkasan AI, sehingga cukup dicek kecocokan ejaan bahasanya tanpa perlu menelusuri dokumen peraturan aslinya."
    ],
    "answer": 0,
    "explanation": "AI generatif bekerja memprediksi rangkaian kata yang tampak paling mungkin, bukan memverifikasi kebenaran faktual hukum:\n• Fenomena ketika AI mengarang nomor peraturan, pasal, putusan, atau angka statistik secara meyakinkan disebut halusinasi AI (AI hallucination).\n• ASN tetap memegang tanggung jawab akuntabilitas penuh melalui prinsip human-in-the-loop: verifikasi ulang setiap nomor regulasi ke JDIH resmi dan angka statistik ke BPS/Satu Data sebelum naskah digunakan.",
    "tip": "AI bisa berhalusinasi mengarang nomor peraturan & angka! Wajib terapkan human-in-the-loop: cek ulang semua sitasi ke sumber primer."
  },
  {
    "id": "DIG-123",
    "subtopic": "TTE BSrE — Pembuktian Hukum & Deteksi Manipulasi",
    "question": "Dalam pemeriksaan keabsahan SK elektronik, seorang auditor mencoba mengubah satu angka nominal pada berkas PDF yang dibubuhi TTE tersertifikasi BSrE BSSN, lalu tanda tangan langsung berstatus tidak valid. Kemampuan tersebut menunjukkan tiga jaminan hukum TTE tersertifikasi yaitu...",
    "options": [
      "Kerahasiaan isi mutlak, penghapusan otomatis file lama, serta tampilan visual tanda tangan identik dengan tinta basah.",
      "Kompresi ukuran berkas otomatis, penyimpanan awan gratis permanen, serta kebebasan pengeditan isi oleh penerima surat.",
      "Otomatisasi penomoran surat keluar, pencetakan massal bebas kesalahan, serta perlindungan berkas dari virus lokal.",
      "Autentikasi identitas penanda tangan, integritas keutuhan isi dokumen, serta sifat nirsangkal berkekuatan pembuktian sah."
    ],
    "answer": 3,
    "explanation": "Berbeda jauh dari gambar tanda tangan hasil scan yang mudah ditempel dan diubah isinya, TTE tersertifikasi BSrE BSSN berbasis kriptografi asimetris dan sertifikat elektronik:\n• Autentikasi: memverifikasi secara sah siapa penanda tangan sebenarnya.\n• Integritas: perubahan 1 karakter atau 1 angka saja setelah ditandatangani langsung merusak nilai hash sehingga status validasi menjadi tidak sah.\n• Nirsangkal (non-repudiation): penanda tangan tidak dapat menyangkal telah menandatangani dokumen tersebut.",
    "tip": "3 jaminan hukum TTE tersertifikasi BSrE BSSN: Autentikasi (identitas sah) + Integritas (isi utuh/anti-ubah) + Nirsangkal."
  },
  {
    "id": "DIG-124",
    "subtopic": "Cloud & PDN — Model Tanggung Jawab Bersama (Shared Responsibility)",
    "question": "Setelah aplikasi perizinan daerah dimigrasikan ke Pusat Data Nasional (PDN) berbasis cloud, tim instansi menghentikan pembaruan celah aplikasi dan membiarkan sandi admin bawaan karena mengira seluruh keamanan ditanggung pengelola PDN. Kekeliruan ini diluruskan oleh prinsip...",
    "options": [
      "Total Offloading Cloud, di mana pengelola pusat data memikul seluruh keamanan kode aplikasi hingga perilaku pengguna.",
      "Single Tenant Isolation, di mana aplikasi pemerintah yang sudah di cloud kebal dari peretasan kata sandi maupun SQL injection.",
      "Shared Responsibility Model: pengelola PDN menjaga infrastruktur dasar, sedangkan instansi mengamankan aplikasi dan data.",
      "Zero Maintenance Policy, yakni migrasi ke cloud menghapus kebutuhan pengujian keamanan aplikasi dan audit hak akses berkala."
    ],
    "answer": 2,
    "explanation": "Migrasi ke PDN atau layanan cloud pemerintah tidak otomatis membuat aplikasi Anda aman dengan sendirinya:\n• Dalam Shared Responsibility Model (Model Tanggung Jawab Bersama), pengelola PDN/cloud bertanggung jawab atas keamanan of the cloud (gedung fisik, listrik, jaringan dasar, server fisik, virtualisasi).\n• Sementara instansi pemilik aplikasi tetap bertanggung jawab penuh atas keamanan in the cloud: pembaruan/patching kode aplikasi, konfigurasi firewall aplikasi, manajemen akun/MFA, dan pelindungan data pengguna.",
    "tip": "Shared Responsibility PDN/Cloud: pengelola PDN jaga infrastruktur fisik/dasar, instansi tetap wajib jaga kode aplikasi, akses & datanya!"
  },
  {
    "id": "DIG-125",
    "subtopic": "AI Generatif — Verifikasi Lintas Kanal Serangan Voice Cloning",
    "question": "Bendahara unit menerima telepon dari nomor tak dikenal bersuara persis seperti Kepala Dinas yang sedang tugas luar negeri, mendesak pengiriman dana talangan proyek mendadak di luar prosedur SP2D. Langkah verifikasi paling aman menghadapi risiko serangan voice cloning ini adalah...",
    "options": [
      "Menolak eksekusi sepihak, memverifikasi lintas kanal ke nomor resmi pimpinan atau sekretaris, serta patuh prosedur.",
      "Mentransfer sebagian kecil dana dahulu sambil meminta penelepon menyebutkan nama ruangan kantor sebagai bukti keaslian.",
      "Meminta penelepon mengirim pesan teks dari nomor baru yang sama untuk mengonfirmasi ulang rincian nomor rekening tujuan.",
      "Memproses permintaan segera demi kelancaran dinas lalu melengkapi dokumen pertanggungjawaban akhir bulan."
    ],
    "answer": 0,
    "explanation": "Teknologi AI voice cloning dan deepfake video kini mampu meniru suara maupun wajah pejabat hanya dari rekaman rapat atau video publik beberapa detik:\n• Jangan pernah memverifikasi keaslian hanya melalui kanal atau nomor baru yang digunakan pelaku.\n• Lakukan verifikasi lintas kanal (out-of-band verification): tutup panggilan, hubungi langsung nomor dinas resmi pimpinan yang sudah tersimpan atau konfirmasi lewat sekretaris/ajudan, serta tegakkan prinsip tidak pernah mencairkan dana di luar prosedur administrasi resmi (SP2D).",
    "tip": "Curiga voice cloning/deepfake pimpinan minta dana/data darurat: hentikan -> verifikasi lintas kanal (nomor resmi/sekretaris) -> patuhi SOP!"
  }
];
