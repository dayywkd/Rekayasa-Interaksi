# PRODUCT REQUIREMENTS DOCUMENT (PRD)
## Optimalisasi Pengalaman Pengguna (UX) Duolingo — Segmen Akun Gratis
*Redesain Mekanika Gamifikasi, Scaffolding Tata Bahasa, dan Kenyamanan Sesi Belajar*

---

## Informasi Dokumen & Kontrol Versi

| Atribut | Detail |
|---|---|
| **Judul Produk / Fitur** | Redesain Mekanika Gamifikasi, Scaffolding Tata Bahasa, dan Kenyamanan Sesi Belajar Duolingo (Segmen Akun Gratis) |
| **Versi Dokumen** | **v1.1** *(Terintegrasi dengan Spesifikasi Wireframe & Prototipe Worksheet 12)* |
| **Tanggal Pembaruan** | 23 November 2026 *(v1.0 awal: 14 November 2026)* |
| **Penyusun (UX Researcher)** | Uday Abdul Rozaq Wakid |
| **NIM** | 202310370311272 |
| **Mata Kuliah** | Rekayasa Interaksi (UX) |
| **Status Dokumen** | Final Akademik — Siap Uji Prototipe & Review Dosen |
| **Persona Acuan** | Rizky Ramadhan (21 Tahun, Mahasiswa / Pelajar Mandiri Pengguna Akun Gratis) |
| **Dokumen Pendukung (Evidence)** | Worksheet 5 (Observasi Ulasan Pengguna U1–U5), Worksheet 6 (Empathy Map & Persona), Worksheet 7 (User Journey Map & Moment of Truth), Worksheet 8 (UX Requirements), Worksheet 12 (Wireframe 6 Layar & Prototipe Interaktif) |

### Riwayat Perubahan Dokumen (*Revision History*)

| Versi | Tanggal | Ringkasan Perubahan |
|---|---|---|
| **v1.0** | 14 November 2026 | Penyusunan PRD awal (Worksheet 8): Problem Statement, Success Metrics, Pemetaan Insight → Need → Requirement, 5 User Stories & Acceptance Criteria, Prioritas MoSCoW, Alur Target, dan Batasan Ruang Lingkup. |
| **v1.1** | 23 November 2026 | Pengayaan struktur PRD lengkap terintegrasi Worksheet 12: penambahan Arsitektur 6 Layar, Spesifikasi Fungsional & UI per Layar, Matriks State (*Feedback, Error, Empty*), Kebutuhan Non-Fungsional (NFR), Analisis Risiko, serta Matriks Keterlacakan (*Traceability*) & Rencana Uji Prototipe. |

---

## 1. Ringkasan Eksekutif & Latar Belakang Masalah (*Executive Summary & Problem Statement*)

Duolingo merupakan aplikasi pembelajaran bahasa asing yang mengandalkan pendekatan gamifikasi untuk membangun kebiasaan belajar harian penggunanya. Namun, berdasarkan hasil observasi ulasan pengguna nyata (U1 hingga U5) pada Worksheet 5 serta pemetaan perjalanan pengguna pada Worksheet 7, pelajar mandiri pengguna akun gratis mengalami hambatan interaksi yang serius. Kendala utama bukan terletak pada kualitas materi kosakata, melainkan pada aturan gamifikasi yang terlalu kaku serta minimnya panduan pemahaman konsep sebelum soal evaluasi dimulai.

Secara spesifik, terdapat lima masalah utama yang diangkat dalam PRD ini:
1. **Pemutusan Sesi Sepihak Akibat Sistem Baterai/Energi (*Moment of Truth* — Temuan U1 & WS 7):** Kuota baterai pengguna gratis cepat habis saat melakukan kesalahan belajar yang wajar dan membutuhkan waktu pemulihan sangat lama, sehingga memutus fokus dan menghentikan sesi belajar di tengah jalan.
2. **Ketiadaan Pengantar Tata Bahasa & Pembahasan Salah (Temuan U3):** Latihan hanya menyajikan rentetan soal evaluasi tanpa ringkasan teori awal maupun penjelasan korektif saat keliru, sehingga aktivitas belajar terasa seperti menebak-nebak jawaban.
3. **Sistem *Streak* Kaku Tanpa Toleransi Kondisi Darurat (Temuan U4):** Rekor *streak* harian hingga ratusan hari langsung padam seketika saat pengguna berhalangan sakit, memicu beban psikologis dan demotivasi.
4. **Interupsi Pop-up Promosi Berulang (Temuan U2):** Modal penawaran *Super Duolingo* muncul berulang kali secara mendesak di tengah alur belajar, mengganggu fokus dan memunculkan kekhawatiran akan tagihan biaya tersembunyi.
5. **Kendala Teknis Audio *Listening* & Performa Berat (Temuan U3 & U5):** Audio pada soal mendengarkan sesekali gagal bersuara (*bug*) meski volume perangkat aktif, serta aplikasi terasa melambat (*ngelag*) pada pemakaian jangka panjang akibat penumpukan *cache*.

---

## 2. Tujuan Produk, Sasaran Pengguna, & Indikator Keberhasilan (*Objectives, Persona, & Success Metrics*)

### 2.1 Tujuan Produk (*Product Goals*)
Menciptakan ekosistem belajar bahasa mandiri yang lebih manusiawi, edukatif, transparan, dan andal bagi segmen pengguna akun gratis dengan cara:
- Menghapus hukuman waktu tunggu berjam-jam saat energi habis melalui pemulihan energi instan berbasis latihan.
- Menyediakan *scaffolding* tata bahasa ringkas pra-sesi serta koreksi edukatif instan saat terjadi kesalahan.
- Menghadirkan perlindungan konsistensi belajar yang empatik pada kondisi darurat/sakit.
- Membersihkan alur belajar aktif dari interupsi promosi mendesak dan melindungi penilaian pengguna dari kendala teknis audio.

### 2.2 Sasaran Pengguna (*Target Persona*)
- **Nama Persona:** Rizky Ramadhan (21 Tahun)
- **Peran:** Mahasiswa / Pelajar Mandiri — Pengguna Akun Gratis (*Free-Tier Daily Learner*)
- **Motivasi:** Ingin membangun kemampuan bahasa Inggris secara konsisten setiap hari tanpa biaya langganan bulanan.
- **Frustrasi Utama:** Terhenti di tengah latihan karena kuota baterai habis, bingung mengapa jawaban disalahkan, cemas rekor *streak* ratusan hari hilang saat sedang sakit, serta terganggu pop-up promosi dan bug audio.

### 2.3 Indikator Keberhasilan (*Success Metrics / KPIs*)

| Aspek Pengukuran (*UX Metric*) | Kondisi Awal (*Baseline* Masalah) | Target Keberhasilan (*Goal*) |
|---|---|---|
| **Tingkat Penyelesaian Sesi Belajar** (*Session Completion Rate*) | Sesi belajar terhenti mendadak saat kuota baterai habis dan pengguna menutup aplikasi. | Minimal **80%** pengguna yang kehabisan baterai tetap melanjutkan sesi melalui latihan pemulihan energi instan. |
| **Pemahaman Pola Tata Bahasa** (*Grammar Comprehension*) | Pengguna menjawab soal dengan cara menebak karena tidak ada penjelasan teori maupun pembahasan salah. | Penurunan kesalahan berulang pada struktur kalimat yang sama sebesar **40%** setelah membaca kartu ringkasan materi. |
| **Retensi Konsistensi Pengguna Setia** (*Streak Retention*) | Rekor *streak* ratusan hari padam seketika saat pengguna berhalangan sakit sehingga memicu demotivasi. | Tingkat pemulihan aktivitas belajar pasca-sakit meningkat hingga **90%** berkat fitur jeda konsistensi darurat. |
| **Kenyamanan & Keandalan Teknis Sesi** (*Session Reliability*) | Pengguna terganggu pop-up promosi berulang, aplikasi melambat, dan audio soal *listening* gagal berbunyi. | **Nol (0)** interupsi promosi di tengah sesi aktif serta penurunan laporan kegagalan audio hingga **di bawah 1%**. |

---

## 3. Pemetaan Kebutuhan: *Research Insight → User Need → Requirement*

| Kode | *Research Insight* (Temuan Riset) | *User Need* (Kebutuhan Pengguna) | *Functional Requirement* (Kebutuhan Fungsional) | *UX Requirement* (Kebutuhan UX) |
|---|---|---|---|---|
| **UX-01** | Sistem baterai membatasi durasi belajar pengguna gratis secara sepihak dan butuh waktu pemulihan sangat lama saat habis, memutus fokus belajar di tengah sesi (Temuan U1 & MOT WS 7). | Membutuhkan mekanisme pemulihan energi belajar yang adil dan cepat agar dapat melanjutkan latihan setelah melakukan kesalahan tanpa menunggu berjam-jam. | Sistem menyediakan fitur kuis kilat pemulihan energi (*Practice to Refill*) secara langsung serta menampilkan hitung mundur regenerasi energi secara transparan. | Proses pemulihan kuota energi yang instan melalui latihan mandiri tanpa hukuman waktu tunggu agar momentum dan motivasi belajar tetap terjaga hingga sesi selesai. |
| **UX-02** | Alur latihan hanya berisi rentetan soal tanpa pengantar teori tata bahasa maupun pembahasan saat jawaban salah, sehingga terasa seperti menebak-nebak (Temuan U3). | Membutuhkan penjelasan konsep dasar tata bahasa sebelum mengerjakan soal dan umpan balik edukatif saat keliru agar memahami pola kalimat secara runtut. | Sistem menyediakan kartu ringkasan tata bahasa (*Grammar Notes*) di awal setiap unit pelajaran serta kotak penjelasan kontekstual otomatis saat jawaban pengguna salah. | Akses cepat ke panduan ringkas tata bahasa sebelum latihan dimulai dan umpan balik korektif yang mudah dipahami agar pengguna yakin terhadap alasan jawaban benar/salah. |
| **UX-03** | Sistem *streak* harian sangat kaku dan tidak mentolerir kondisi darurat seperti sakit, menyebabkan rekor ratusan hari padam seketika dan memicu kecemasan (Temuan U4). | Membutuhkan perlindungan atau penangguhan sementara terhadap rekor *streak* saat sakit agar dedikasi belajar jangka panjang tetap dihargai secara manusiawi. | Sistem menyediakan fitur mode izin sakit atau jeda konsistensi (*Streak Pause / Sick Mode*) yang dapat diaktifkan pada kondisi darurat tanpa mereset angka rekor harian. | Mekanisme perlindungan konsistensi belajar yang fleksibel dan empatik saat berhalangan sakit agar terbebas dari rasa cemas dan tekanan psikologis kehilangan progres. |
| **UX-04** | Pop-up penawaran *Super Duolingo* muncul berulang kali secara mendesak di tengah alur belajar, menimbulkan rasa terganggu dan takut ditagih biaya (Temuan U2). | Membutuhkan pengalaman belajar yang tenang tanpa interupsi iklan yang memaksa serta kejelasan bahwa versi gratis aman digunakan tanpa tagihan tersembunyi. | Sistem membatasi kemunculan modal promosi maksimal satu kali setelah sesi latihan selesai dengan tombol tutup yang jelas serta penanda status akun gratis. | Alur navigasi belajar yang bersih dari interupsi promosi berulang dan informasi batas akses yang transparan agar pengguna merasa aman memakai layanan gratis. |
| **UX-05** | Pemutaran audio pada soal *listening* terkadang gagal bersuara (*bug*) dan performa aplikasi terasa semakin berat (*ngelag*) pada pemakaian jangka panjang (Temuan U3 & U5). | Membutuhkan sistem audio latihan yang selalu terdengar jelas serta kinerja aplikasi yang ringan dan responsif sepanjang sesi belajar berlangsung. | Sistem menerapkan pembersihan *cache* aset lokal secara otomatis, indikator status pemuatan audio, serta opsi lewati/ganti soal audio sementara saat terjadi gangguan perangkat. | Keandalan pemutaran audio dan responsivitas antarmuka yang konsisten selama mengerjakan soal agar pengguna tidak dirugikan secara penilaian akibat kendala teknis. |

---

## 4. *User Stories* & Kriteria Penerimaan (*Acceptance Criteria*)

| ID & Peran | *User Story* (`As a..., I want to..., so that...`) | Kriteria Penerimaan (*Acceptance Criteria*) |
|---|---|---|
| **US-01** \| Pelajar Mandiri Akun Gratis | *As a free-tier daily learner on Duolingo, I want to recover my depleted learning energy immediately by completing a short review quiz, so that I can continue my study session without waiting for hours or being forced to subscribe.* | (1) Modal/layar baterai habis menampilkan tombol **"Latihan Pulihkan Energi"** sejajar dengan opsi langganan; (2) Menyelesaikan **3 soal ulasan singkat** langsung menambah minimal **+2 unit baterai**; (3) Pengguna kembali ke **titik soal terakhir** tanpa kehilangan progres. |
| **US-02** \| Pelajar Pemahaman Konsep | *As a self-paced language learner, I want to read a concise grammar summary card before starting a lesson and see clear explanations when I make a mistake, so that I can understand sentence structures systematically instead of guessing answers.* | (1) Tombol **"Catatan Tata Bahasa"** tersedia sebelum tombol mulai pelajaran dan dapat diakses kapan saja di dalam sesi (`? Tata Bahasa`); (2) Setiap jawaban salah menampilkan ringkasan alasan kesalahan **maksimal 2 kalimat** yang mudah dipahami. |
| **US-03** \| Pengguna Setia *Streak* Panjang | *As a dedicated long-term user with a multi-hundred-day streak, I want to activate an emergency or sick-day streak pause mode when I am unwell, so that my hard-earned learning consistency record is protected without causing psychological stress.* | (1) Tersedia opsi **"Mode Jeda Darurat / Sakit"** pada menu pengaturan *streak*; (2) Mengaktifkan mode jeda membekukan hitungan hari **hingga 3 hari** tanpa mereset rekor *streak*; (3) Indikator visual pada ikon api berubah menjadi **status terjaga yang menenangkan** (`🛡 Terjaga`). |
| **US-04** \| Mahasiswa Non-Langganan | *As a non-subscribed student user, I want subscription upgrade prompts to appear non-intrusively only after a lesson ends with a clear close button, so that I can focus on learning without feeling pressured or anxious about accidental charges.* | (1) Tidak ada pop-up promosi saat membuka aplikasi atau di tengah latihan; (2) Tombol tutup **`(✕)`** terlihat jelas sejak detik pertama modal/kartu tampil; (3) Tercantum label jelas **"Akun Gratis Aktif — Tanpa Biaya"**. |
| **US-05** \| Pelajar Latihan *Listening* | *As a learner practicing listening and speaking exercises, I want reliable audio playback with a clear replay indicator and smooth app performance, so that I can complete exercises accurately without losing points due to technical bugs or lag.* | (1) Sistem memeriksa kesiapan berkas audio sebelum menampilkan soal *listening* (`Audio siap diputar`); (2) Tersedia tombol **"Audio Bermasalah? Ganti Soal"** untuk mengganti tipe soal **tanpa mengurangi kuota baterai**; (3) Aplikasi otomatis menghapus *cache* sesi lama **di atas 100 MB**. |

---

## 5. Prioritas Pengembangan (*MoSCoW Prioritization*)

| Kode & Prioritas | Kebutuhan UX Utama | Keterkaitan *User Journey* | Dampak Terhadap Pengguna |
|---|---|---|---|
| **UX-01** \| **Must-Have** *(Prioritas Tinggi)* | Pemulihan kuota energi belajar secara instan melalui latihan mandiri tanpa waktu tunggu lama. | Tahap 4: Evaluasi Kesalahan & Kuota Energi (*Moment of Truth*) | Menghilangkan hambatan terbesar yang menghentikan sesi belajar pengguna gratis secara paksa. |
| **UX-02** \| **Must-Have** *(Prioritas Tinggi)* | Akses panduan ringkas tata bahasa sebelum latihan dan umpan balik korektif saat jawaban salah. | Tahap 3: Eksplorasi Materi & Soal | Mengubah pengalaman belajar dari sekadar tebak-tebakan menjadi pemahaman struktur bahasa yang bermakna. |
| **UX-03** \| **Should-Have** *(Prioritas Menengah)* | Mekanisme perlindungan konsistensi belajar (*Streak Pause / Mode Sakit*) pada kondisi darurat. | Tahap 1: Inisiasi & Cek Konsistensi | Meredakan tekanan psikologis dan rasa cemas pengguna setia tanpa mengubah alur inti latihan harian. |
| **UX-04** \| **Should-Have** *(Prioritas Menengah)* | Alur navigasi bebas interupsi pop-up promosi berulang dengan transparansi status akun gratis. | Tahap 2: Navigasi Bebas Hambatan | Memberikan rasa aman dan kenyamanan emosional sejak awal pengguna membuka aplikasi. |
| **UX-05** \| **Could-Have / Maintenance** *(Prioritas Pemeliharaan)* | Keandalan pemutaran audio latihan dan manajemen memori agar aplikasi tetap ringan. | Tahap 3 & Tahap 5: Eksplorasi Soal & Pasca Belajar | Mencegah kegagalan penilaian akibat *bug* audio serta menjaga kelancaran performa jangka panjang. |

**Justifikasi Prioritas:**
`UX-01` dan `UX-02` ditetapkan sebagai **Must-Have** karena menyentuh inti aktivitas belajar dan titik *Moment of Truth* pada *User Journey Map*; tanpa keduanya, sesi belajar terhenti total atau kehilangan nilai edukasinya. `UX-03` dan `UX-04` berstatus **Should-Have** karena menjaga kesehatan psikologis, kenyamanan emosional, dan retensi jangka panjang. `UX-05` masuk kategori **Could-Have / Maintenance** karena berfokus pada keandalan teknis perangkat dan stabilitas memori berkelanjutan.

---

## 6. Arsitektur Layar & Alur Interaksi (*Screen Architecture & User Flow*)

- **Alur Utama (*Primary Flow*):**
  `Start Screen (Screen 1: Beranda Jalur Belajar)` → `Action (Screen 2: Kartu Catatan Tata Bahasa)` → `Task Screen (Screen 3: Layar Latihan Soal Interaktif)` → *(bila baterai 0/5)* `Recovery Screen (Screen 4: Pemulihan Energi Instan — 4A & 4B)` → *(kembali ke nomor soal terakhir di Screen 3 hingga soal 5/5)* → `Result Screen (Screen 5: Ringkasan Hasil Belajar)`
- **Alur Pendukung (*Support Flow*):**
  `Screen 1 (Ikon Streak / Tab Jeda)` atau `Screen 5 (Atur Mode Jeda Sakit)` → `Screen 6 (Mode Jeda Darurat / Sakit)` → `Screen 1 (Status Streak Terjaga 🛡)`

![Diagram Screen Architecture Flow](./wireframes/00_screen_architecture_flow.png)

---

## 7. Spesifikasi Fungsional & Antarmuka per Layar (*Feature & Screen Specifications*)

| Layar | Tujuan & Peran | Komponen UI Utama | Aturan Bisnis (*Business Logic*) & Navigasi | Kode UX |
|---|---|---|---|---|
| **Screen 1** — Beranda Jalur Belajar & Bank Catatan | Titik awal tenang tanpa pop-up & pusat navigasi. | Top bar SVG (bendera Inggris, Streak `🔥 124`, Energi `⚡ 1/5` + timer), lencana `Akun Gratis Aktif — Tanpa Biaya`, Banner Unit 4 (*Simple Present Tense* + tombol `Baca Catatan Tata Bahasa`), Jalur Belajar melengkung *stepping-stone* (`Pelajaran 1 ✓ → Pelajaran 2 MULAI + maskot → Pelajaran 3 🔒 → Trofi 🏆`), Bottom Nav 4 tab (`Belajar`, `Catatan`, `Jeda`, `Profil`). | Nol pop-up saat dibuka; tab `Catatan` menampilkan *Empty State* bermaskot sebelum ada kesalahan dan terisi otomatis setelah kesalahan terjadi; tab `Profil` menampilkan bar *cache* `< 100 MB` + tombol bersihkan manual. | UX-02, UX-03, UX-04, UX-05 |
| **Screen 2** — Kartu Catatan Tata Bahasa (*Grammar Notes*) | *Scaffolding* pola kalimat sebelum/saat latihan. | Header (`← Kembali`, `Unit 4`), Kartu Konsep + maskot berkacamata (`Subjek + Verb 1 + s/es`), Perbandingan 2 kolom warna (`I/You/We/They` vs `He/She/It`), 2 balon contoh kalimat + badge `Audio siap` + tombol `[🔊 Putar]`, Tips Anti-Keliru, Sticky CTA 3D. | Navigasi kontekstual: dari Screen 1 → CTA `Saya Paham — Mulai Latihan` menuju Screen 3; dari tombol `? Tata Bahasa` di Screen 3 → CTA `Kembali ke Soal X/5` tanpa mereset progres. | UX-02, UX-05 |
| **Screen 3** — Layar Latihan Soal Interaktif | Pelaksanaan 5 soal evaluasi dengan koreksi & mitigasi audio. | Top bar (`✕`, Progress bar hijau ber-highlight `1/5–5/5`, `? Tata Bahasa`, Energi `⚡`), Soal Teks & *Listening* (`Putar Audio`, `Lambat`, badge `Audio siap diputar`, tombol `⚠ Audio bermasalah? Ganti soal`), Kartu Opsi 3D bernomor (`1/2/3`), *Bottom Feedback Drawer* khas Duolingo. | Jawaban salah memotong 1 energi & memunculkan *bottom drawer* merah dengan kotak putih pembahasan maks. 2 kalimat. Saat energi `0/5`, tombol `Pulihkan Energi Sekarang` mengarah ke Screen 4A dengan menyimpan nomor soal. Mengganti soal audio **tidak memotong energi**. | UX-02, UX-05 |
| **Screen 4** — Pemulihan Energi Instan (*Practice to Refill*) | Menangani *Moment of Truth* saat energi `0/5`. | **4A:** Maskot penyemangat, status `0/5`, timer regenerasi transparan (`03:59:xx`), CTA sejajar (`⚡ Latihan Pulihkan Energi (+2)`, `Info Super Duolingo`, `Kembali ke Beranda`). **4B:** Progress `1/3–3/3`, 3 soal kilat tanpa penalti, Feedback maskot ceria `+2 Energi Terisi`, CTA `Lanjutkan Soal X/5`. | Kesalahan di kuis pemulihan tidak mengurangi energi. Selesai soal ke-3 langsung mengisi energi menjadi `2/5` dan mengembalikan pengguna tepat ke nomor soal terakhir di Screen 3. | UX-01 |
| **Screen 5** — Ringkasan Hasil Belajar | Penutupan sesi yang memuaskan & promosi etis. | Maskot perayaan + `Pelajaran Unit 4 Tuntas!`, 3 kartu statistik berwarna (`Total XP +25`, `Akurasi %`, `Streak +1`), ringkasan pola tata bahasa, kartu opsional *Super Duolingo* bergradien ungu dgn `[✕ Tutup]`, lencana Akun Gratis, tombol `Atur Mode Jeda Sakit` & `Kembali ke Beranda`. | Promosi *Super Duolingo* tampil maksimal **1× hanya di akhir sesi** dengan tombol `(✕)` aktif sejak detik pertama tanpa jeda tunggu. | UX-03, UX-04 |
| **Screen 6** — Mode Jeda Darurat / Sakit (*Streak Pause*) | Perlindungan konsistensi saat sakit/darurat. | Header + status Streak, kartu maskot ber-perisai & syal tenang, pemilih durasi (`1 / 2 / 3 Hari`) + tanggal batas jeda otomatis, alasan opsional, Primary CTA `Aktifkan Mode Jeda`, Feedback State biru tenang `Streak Terjaga` + tombol `Akhiri Mode Jeda`. | Membekukan hitungan streak hingga 3 hari secara gratis tanpa reset; mengubah ikon api (`🔥`) menjadi perisai tenang (`🛡 Terjaga`) di seluruh header aplikasi serta menjeda notifikasi harian. | UX-03 |

---

## 8. Matriks State Antarmuka & Penanganan Kasus Tepi (*UI States & Edge Cases*)

| Kategori State | Lokasi Layar | Kondisi Pemicu | Tampilan & Respons Sistem |
|---|---|---|---|
| **Empty State 1** | Screen 1B (Tab Catatan) | Pengguna belum pernah menjawab salah pada unit aktif. | Menampilkan ilustrasi maskot dengan kaca pembesar, pesan *"Belum Ada Kesalahan Tercatat"*, dan 2 CTA pemandu (*Mulai Pelajaran Sekarang* & *Baca Catatan Tata Bahasa*). |
| **Empty State 2** | Screen 4A (Energi Habis) | Kuota energi mencapai `0/5` di tengah sesi latihan. | Menampilkan maskot penyemangat, status `0/5`, kepastian progres soal tersimpan aman, timer regenerasi live, dan tombol utama *Latihan Pulihkan Energi (+2)*. |
| **Error State 1** | Screen 3 (Validasi Input) | Pengguna menekan `Periksa Jawaban` sebelum memilih opsi. | Menampilkan peringatan kuning pada *bottom drawer* *"Pilih salah satu opsi jawaban terlebih dahulu!"* tanpa mengurangi energi. |
| **Error State 2** | Screen 3B (Jawaban Salah) | Pengguna memilih jawaban keliru pada soal latihan. | Menandai kartu opsi salah (merah) & benar (hijau), memunculkan *bottom drawer* merah berisi kotak putih pembahasan tata bahasa **maks. 2 kalimat**, mencatat ke Bank Catatan, dan mengurangi 1 energi. |
| **Error State 3** | Screen 3C (Audio Gagal) | Berkas audio gagal dimuat atau pengguna menekan `Audio bermasalah? Ganti soal`. | Menampilkan kartu kuning mitigasi *"Kuota energi kamu tetap utuh"* dengan opsi **Coba Muat Ulang Audio** atau **Ganti ke Soal Teks (Tanpa Potong Energi)**. |
| **Feedback State** | Screen 3, 4B, 5, 6B | Jawaban benar, pemulihan `+2` energi, sesi tuntas, atau Mode Jeda Sakit aktif. | Memberi umpan balik visual yang jelas dan proporsional (*bottom drawer* hijau, konfirmasi status baru `2/5`, 3 kartu statistik XP/Akurasi/Streak, atau lencana perisai biru `🛡 Terjaga`). |

---

## 9. Kebutuhan Non-Fungsional (*Non-Functional Requirements / NFR*)

1. **Performa & Manajemen Memori:** Aplikasi secara otomatis membersihkan *cache* audio dan aset sesi lama apabila ukuran penyimpanan lokal melebihi **100 MB**, serta menyediakan tombol pembersihan manual di tab Profil tanpa menghapus progres belajar maupun *streak*.
2. **Keandalan Audio (*Audio Reliability*):** Sistem wajib melakukan *pre-check* kesiapan berkas audio sebelum menampilkan soal *listening* (`Audio siap diputar`) dan menyediakan mekanisme pemulihan non-penalti agar tingkat laporan kegagalan audio ditekan hingga `< 1%`.
3. **Kegunaan & Etika Desain (*Usability & Anti-Dark-Pattern*):**
   - Tidak ada pop-up berulang yang memblokir layar beranda atau memutus fokus di tengah soal.
   - Tombol tutup `(✕)` pada kartu promosi akhir sesi selalu terlihat jelas dan dapat diklik sejak detik pertama (`0 ms` delay).
   - Opsi gratis (*Latihan Pulihkan Energi*) ditampilkan sejajar dan memiliki kontras visual yang jelas dibanding opsi berbayar (*Super Duolingo*).
4. **Konsistensi Antarmuka:** Istilah, ikon SVG (`🔥` / `🛡`, `⚡`), maskot burung hantu ekspresif, tombol tekan 3D, navigasi bawah 4 tab (`Belajar`, `Catatan`, `Jeda`, `Profil`), dan posisi CTA utama dijaga konsisten pada seluruh 6 layar pada viewport mobile (`390×804` px) serta responsif pada layar desktop.

---

## 10. Batasan Ruang Lingkup (*Scope*), Asumsi, & Risiko

### 10.1 Dalam Ruang Lingkup (*In-Scope*)
- Perancangan ulang antarmuka mobile, umpan balik interaksi, arsitektur layar (Screen 1–6), dan prototipe interaktif bagi pengguna akun gratis Duolingo.
- Mekanika pemulihan energi instan (*Practice to Refill*), *scaffolding* tata bahasa (*Grammar Notes* + koreksi 2 kalimat), perlindungan *streak* darurat (*Sick Mode*), pengendalian promosi non-intrusif, serta mitigasi gangguan audio dan *cache* lokal.

### 10.2 Di Luar Ruang Lingkup (*Out-of-Scope*)
- Perombakan skema harga, metode pembayaran, maupun daftar fitur eksklusif paket berbayar *Super Duolingo*.
- Perubahan struktur kurikulum silabus bahasa atau konten pembelajaran yang ditetapkan tim linguistik.
- Perancangan arsitektur basis data sisi server (*backend database*) di luar kebutuhan optimasi manajemen *cache* lokal perangkat.

### 10.3 Risiko & Mitigasi

| Risiko | Dampak | Strategi Mitigasi |
|---|---|---|
| Penyalahgunaan *Mode Jeda Darurat / Sakit* secara terus-menerus. | Mengurangi efektivitas pembentukan kebiasaan belajar harian. | Durasi jeda dibatasi maksimal **3 hari** per aktivasi dengan tanggal berakhir otomatis yang transparan. |
| Kuis *Practice to Refill* dianggap terlalu panjang sehingga pengguna tetap keluar aplikasi. | Target *Session Completion Rate* ≥ 80% tidak tercapai. | Dibatasi ketat hanya **3 soal ulasan singkat** (±45 detik) tanpa pengurangan baterai saat salah, langsung memberi **+2 baterai**. |
| Penjelasan korektif saat salah terlalu panjang dan diabaikan pengguna mobile. | Target penurunan kesalahan berulang 40% tidak optimal. | Dibatasi ketat **maksimal 2 kalimat** yang langsung menyorot pola aturan inti (*rule-focused microcopy*). |

---

## 11. Matriks Keterlacakan (*Traceability*) & Rencana Pengujian Prototipe

Verifikasi fungsionalitas PRD dilakukan langsung pada prototipe interaktif [prototype/index.html](./prototype/index.html) melalui 7 skenario pengujian *end-to-end* berikut:

| ID Uji | Kebutuhan & Story | Layar & Wireframe Terkait | Skenario Pengujian | Kriteria Lulus (*Expected Result*) |
|---|---|---|---|---|
| **TC-01** | UX-04 / US-04 | Screen 1 ([01_screen1...png](./wireframes/01_screen1_beranda_dan_empty_state.png)) | Buka aplikasi → cek beranda → klik tab `Catatan`. | Nol pop-up saat dibuka; lencana `Akun Gratis Aktif — Tanpa Biaya` tampil; tab `Catatan` menampilkan *Empty State* lengkap dengan 2 CTA. |
| **TC-02** | UX-02 / US-02 | Screen 1 → Screen 2 ([02_screen2...png](./wireframes/02_screen2_catatan_tata_bahasa.png)) | Klik `Baca Catatan Tata Bahasa` → coba tombol `▶ Putar` → klik `Saya Paham — Mulai Latihan`. | Rumus, tabel subjek, audio contoh, & tips tampil jelas; CTA membawa pengguna ke Soal 1/5 (Screen 3). |
| **TC-03** | UX-02 / US-02 | Screen 3 → Screen 2 → Screen 3 | Di tengah soal klik `? Tata Bahasa` → klik `Kembali ke Soal X/5`. | Pengguna kembali tepat ke nomor soal aktif tanpa mereset jawaban/progres. |
| **TC-04** | UX-05 / US-05 | Screen 3 ([03_screen3...png](./wireframes/03_screen3_latihan_soal_dan_error_state.png)) | Pada Soal 2 (*Listening*) klik `⚠ Audio Bermasalah? Ganti Soal` → klik `Ganti ke Soal Teks`. | Panel error audio muncul; soal berganti ke format teks dan **kuota baterai tetap utuh**. |
| **TC-05** | UX-01 & UX-02 / US-01 | Screen 3 → Screen 4 ([04_screen4...png](./wireframes/04_screen4_pemulihan_energi_instan.png)) → Screen 3 | Jawab salah saat baterai `1/5` → masuk Screen 4A (`0/5`) → selesaikan 3 soal kuis kilat (4B) → klik `Lanjutkan Soal Terakhir`. | Kotak koreksi 2 kalimat tampil & tercatat di Bank Catatan; kuis 3 soal menambah `+2` baterai (`2/5`); kembali tepat ke soal terakhir. |
| **TC-06** | UX-04 / US-04 | Screen 3 (Soal 5) → Screen 5 ([05_screen5...png](./wireframes/05_screen5_ringkasan_hasil_belajar.png)) | Tuntaskan soal 5/5 → klik tombol `✕ Tutup` pada kartu promosi → klik `Kembali ke Beranda`. | Metrik `+25 XP`, akurasi, & *streak* +1 tampil; kartu promosi langsung tertutup saat `✕` diklik. |
| **TC-07** | UX-03 / US-03 | Screen 1/5 → Screen 6 ([06_screen6...png](./wireframes/06_screen6_mode_jeda_darurat_streak.png)) → Screen 1 | Buka `Jeda Streak` → pilih durasi `2 Hari` & alasan → klik `Aktifkan Mode Jeda Sakit` → kembali ke Beranda. | Status berubah menjadi `Streak Terjaga — Mode Jeda Aktif`; ikon header berubah dari `🔥` menjadi `🛡 Terjaga`. |
