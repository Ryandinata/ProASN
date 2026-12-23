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
  }
];
