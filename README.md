# PRODUCT REQUIREMENTS DOCUMENT (PRD)
## Optimalisasi Pengalaman Pengguna (UX) Duolingo — Segmen Akun Gratis
*Redesain Mekanika Gamifikasi, Scaffolding Tata Bahasa, dan Kenyamanan Sesi Belajar*

---

## Informasi Dokumen, Tautan Wajib Penilaian Akhir, & Kontrol Versi

| Atribut | Detail |
|---|---|
| **Judul Produk / Fitur** | Redesain Mekanika Gamifikasi, Scaffolding Tata Bahasa, dan Kenyamanan Sesi Belajar Duolingo (Segmen Akun Gratis) |
| **Versi Dokumen PRD** | **v1.1** *(Terintegrasi Worksheet 8, 12, & 13)* |
| **Tanggal Pembaruan** | 23 November 2026 *(v1.0 awal: 14 November 2026; sinkronisasi repositori: 19 Desember 2026)* |
| **Penyusun (UX Researcher)** | Uday Abdul Rozaq Wakid (`NIM: 202310370311272`) |
| **Mata Kuliah** | Rekayasa Interaksi (UX) — Penilaian Akhir |
| **Persona Acuan** | Rizky Ramadhan (21 Tahun, Mahasiswa / Pelajar Mandiri Pengguna Akun Gratis) |
| **Link Website Live (`4.9`)** | **PHP+MySQL (`PRD+UX Skill`):** https://duofree.infinityfreeapp.com/prd-ux-skill/index.php · **PHP+MySQL (`PRD Only`):** https://duofree.infinityfreeapp.com/prd-only/ · **Demo PWA Statis:** https://dayywkd.github.io/Rekayasa-Interaksi/ |
| **Link Github Project PRD (`3.1–3.4`)** | https://github.com/dayywkd/Rekayasa-Interaksi/tree/main/prd-only *(Live Web: https://duofree.infinityfreeapp.com/prd-only/)* |
| **Link Github Project PRD+UX Skill (`4.1–4.10`)** | https://github.com/dayywkd/Rekayasa-Interaksi *(folder mandiri [prd-ux-skill/](./prd-ux-skill); Live Web: https://duofree.infinityfreeapp.com/prd-ux-skill/index.php)* |
| **Link Pengujian UX (`5.1–5.4`)** | **Bukti Kuesioner (Drive):** https://drive.google.com/drive/folders/1zzxOEH6_mp_nMBTk-SG0FnmoUXaQrXCq?usp=sharing · **Form (`n = 5`):** https://forms.gle/66JWqtDfxhgTfCK97 · **Repositori:** https://github.com/dayywkd/Rekayasa-Interaksi/tree/main/pengujian-ux |

### Indeks Berkas Wajib di Root Repositori (`Point 4.1 – 4.10`)
- **[README.md](./README.md) (`4.1`)** — PRD lengkap dalam bentuk `README.md` (halaman ini).
- **[CHANGELOG.md](./CHANGELOG.md) (`4.2`)** — Riwayat perubahan kronologis (`v1.0.0` → `v2.2.1`).
- **[ACCEPTANCE-CRITERIA.md](./ACCEPTANCE-CRITERIA.md) (`4.3`)** — Kriteria penerimaan terukur (`US-01`–`US-05` & P1–P3 Worksheet 13).
- **[AGENTS.md](./AGENTS.md) (`4.4`)** — Aturan kerja & *UX Guardrails* untuk developer / AI agent.
- **[DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md) (`4.5`)** — Token warna Duolingo, tipografi, tombol 3D, grid responsif, & SVG maskot.
- **[INTERACTION-SPEC.md](./INTERACTION-SPEC.md) (`4.6`)** — Alur interaksi 6 layar, *state machine*, resume soal terakhir, & audio 1-klik.
- **[UX-SPEC.md](./UX-SPEC.md) (`4.7`)** — Prinsip psikologis UX, *anti-dark-pattern*, arsitektur informasi, & *microcopy*.
- **Project (`4.8`):** [prd-ux-skill/](./prd-ux-skill) (PHP 8 + `database.sql` High-Fidelity), [app/](./app) (React + Vite PWA), [prototype/](./prototype) (Prototipe 6 Layar), serta pembanding [prd-only/](./prd-only) (PHP 8 + `database.sql` *PRD Only*).
- **[PERBANDINGAN-PRD-VS-UX-SKILL.md](./PERBANDINGAN-PRD-VS-UX-SKILL.md) (`4.10`)** — Perbandingan lengkap *PRD Only* vs *PRD+UX Skill* (ringkasannya juga ada di Bagian 12 di bawah).
- **Dokumen Pendukung:** [PRD.md](./PRD.md), [SKILL.md](./SKILL.md), [Worksheet12_WireframePrototype.md](./Worksheet12_WireframePrototype.md), [Worksheet13_UsabilityTesting.md](./Worksheet13_UsabilityTesting.md), & [pengujian-ux/](./pengujian-ux).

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
`UX-01` dan `UX-02` ditetapkan sebagai **Must-Have** karena menyentuh inti aktivitas belajar dan titik *Moment of Truth* pada *User Journey Map*. `UX-03` dan `UX-04` berstatus **Should-Have** karena menjaga kesehatan psikologis dan kenyamanan emosional. `UX-05` masuk kategori **Could-Have / Maintenance** karena berfokus pada keandalan teknis perangkat dan stabilitas memori berkelanjutan.

---

## 6. Arsitektur Layar & Alur Interaksi (*Screen Architecture & User Flow*)

- **Alur Utama (*Primary Flow*):**
  `Start Screen (Screen 1: Beranda Jalur Belajar)` → `Action (Screen 2: Kartu Catatan Tata Bahasa)` → `Task Screen (Screen 3: Layar Latihan Soal Interaktif)` → *(bila baterai 0/5)* `Recovery Screen (Screen 4: Pemulihan Energi Instan — 4A & 4B)` → *(kembali ke nomor soal terakhir di Screen 3 hingga soal 5/5)* → `Result Screen (Screen 5: Ringkasan Hasil Belajar)`
- **Alur Pendukung (*Support Flow*):**
  `Screen 1 (Ikon Streak / Tab Jeda)` atau `Screen 5 (Atur Mode Jeda)` → `Screen 6 (Mode Jeda Streak)` → `Screen 1 (Status Streak Terjaga 🛡)`

![Diagram Screen Architecture Flow](./wireframes/00_screen_architecture_flow.png)

---

## 7. Spesifikasi Fungsional & Antarmuka per Layar (*Feature & Screen Specifications*)

| Layar | Tujuan & Peran | Komponen UI Utama | Aturan Bisnis (*Business Logic*) & Navigasi | Kode UX |
|---|---|---|---|---|
| **Screen 1** — Beranda Jalur Belajar & Ulasan | Titik awal tenang tanpa pop-up & pusat navigasi. | Top bar SVG (Inggris, Streak `🔥 124`, Energi `⚡` + timer), lencana `Akun Gratis Aktif — Tanpa Biaya`, banner isi ulang seluler (`< 5`), daftar Unit kronologis (*Simple Present Tense* aktif), jalur belajar *stepping-stone*, navigasi 4 tab (`Belajar`, `Ulasan`, `Jeda`, `Profil`). | Nol pop-up saat dibuka; tab `Ulasan` menampilkan *Empty State* sebelum ada kesalahan dan terisi otomatis setelah salah; tab `Profil` mengelola *cache* `< 100 MB`. | UX-02, UX-03, UX-04, UX-05 |
| **Screen 2** — Kartu Catatan Tata Bahasa (*Grammar Notes*) | *Scaffolding* pola kalimat sebelum/saat latihan. | Header (`← Kembali`), kartu konsep + maskot berkacamata, perbandingan 2 kolom warna (`I/You/We/They` vs `He/She/It`), 2 contoh kalimat + tombol `[🔊 Putar]`, tips anti-keliru, Sticky CTA 3D. | Navigasi kontekstual: dari Beranda → `Saya Paham — Mulai Latihan`; dari `? Tata Bahasa` saat soal → `Kembali ke Soal X` tanpa mereset progres. | UX-02, UX-05 |
| **Screen 3** — Layar Latihan Soal Interaktif | Pelaksanaan 5 soal evaluasi dengan koreksi & mitigasi audio. | Top bar (`✕`, progress bar, `? Tata Bahasa`, Energi `⚡`), soal teks & *Listening* (`Putar Audio`, `Lambat`, **1-klik** ganti ke soal teks gratis), kartu opsi 3D, *Bottom Feedback Drawer*. | Jawaban salah memotong 1 energi & memunculkan pembahasan maks. 2 kalimat. Saat `0/5`, lanjut ke Screen 4 dengan menyimpan nomor soal. Ganti soal audio **tidak memotong energi**. | UX-02, UX-05 |
| **Screen 4** — Pemulihan Energi Instan (*Practice to Refill*) | Menangani *Moment of Truth* saat energi `0/5`. | **4A:** Maskot penyemangat, `0/5`, tombol `✕` batal, timer transparan, CTA sejajar (`⚡ Latihan Pulihkan Energi (+2)`). **4B:** Progress `1/3–3/3`, 3 soal kilat tanpa penalti, konfirmasi `+2 Energi Terisi`, CTA `Lanjutkan Soal X`. | Kesalahan di kuis pemulihan tidak mengurangi energi. Selesai soal ke-3 menambah `+2` energi & kembali tepat ke nomor soal terakhir di Screen 3. | UX-01 |
| **Screen 5** — Ringkasan Hasil Belajar | Penutupan sesi yang memuaskan & promosi etis. | Maskot perayaan, 3 kartu statistik (`XP`, `Akurasi %`, `Streak`), ringkasan pelajaran yang diselesaikan, kartu opsional *Super Duolingo* maks. **1×** dgn `[✕ Tutup]`, tombol `Atur Mode Jeda Streak` & `Kembali ke Beranda`. | Promosi tampil maksimal **1× hanya di akhir sesi** dengan tombol `(✕)` aktif sejak `0 ms`. | UX-03, UX-04 |
| **Screen 6** — Mode Jeda Streak (*Streak Pause*) | Perlindungan konsistensi saat sakit/ujian/darurat. | Kartu biru bermaskot perisai, pemilih durasi (`1 / 2 / 3 Hari`), pilihan alasan (sakit, ujian, urusan keluarga), CTA dinamis netral `Aktifkan Mode Jeda`, *Feedback State* `Streak Terjaga`. | Membekukan hitungan streak hingga 3 hari secara gratis tanpa reset; mengubah ikon `🔥` menjadi perisai `🛡 Terjaga` di header. | UX-03 |

---

## 8. Matriks State Antarmuka & Penanganan Kasus Tepi (*UI States & Edge Cases*)

| Kategori State | Lokasi Layar | Kondisi Pemicu | Tampilan & Respons Sistem |
|---|---|---|---|
| **Empty State 1** | Screen 1B (Tab Ulasan) | Belum ada kesalahan pada unit aktif. | Maskot kaca pembesar, pesan *"Belum Ada Kesalahan Tercatat"*, dan 2 CTA pemandu. |
| **Empty State 2** | Screen 4A (Energi Habis) | Kuota energi mencapai `0/5`. | Maskot penyemangat, status `0/5`, progres soal tersimpan aman, timer regenerasi, tombol `Latihan Pulihkan Energi (+2)`, & tombol batal `✕`. |
| **Error State 1** | Screen 3 (Input Kosong) | Belum memilih opsi jawaban. | Tombol `Periksa Jawaban` otomatis *disabled* hingga opsi/kata dipilih agar konsisten antar-layar. |
| **Error State 2** | Screen 3B (Jawaban Salah) | Memilih jawaban keliru. | Menandai kartu salah (merah) & benar (hijau), *bottom drawer* merah pembahasan **maks. 2 kalimat**, catat ke `Ulasan`, kurangi 1 energi. |
| **Error State 3** | Screen 3C (Audio Gagal) | Audio tidak terdengar / pengguna klik ganti. | **1 klik** langsung menukar soal ke format teks (`fallback_question`) **tanpa memotong energi** disertai *toast* non-blocking di bawah layar. |
| **Feedback State** | Screen 3, 4B, 5, 6B | Benar, `+2` energi, selesai, jeda aktif. | *Bottom drawer* hijau, status baru energi, 3 kartu statistik, atau lencana perisai biru `🛡 Terjaga`. |

---

## 9. Kebutuhan Non-Fungsional (*Non-Functional Requirements / NFR*)

1. **Performa & Manajemen Memori:** Pembersihan otomatis *cache* aset lokal ketika melewati **100 MB** + tombol pembersihan manual di tab Profil tanpa menghapus progres/streak.
2. **Keandalan Audio:** *Pre-check* kesiapan audio (`Audio siap diputar`) serta pergantian soal teks 1-klik non-penalti agar kegagalan audio `< 1%`.
3. **Etika Desain (*Anti-Dark-Pattern*):** Nol pop-up di beranda/tengah soal, tombol `(✕)` langsung aktif sejak `0 ms`, opsi gratis sejajar dan berkontras jelas.
4. **Konsistensi Responsif:** Tata letak desktop 3-kolom (`>= 960px`) & mobile 4-tab (`< 960px`, *wrapping* aman `<= 460px`), *toast* bawah non-blocking (`pointer-events: none`), serta bebas istilah internal developer di UI pelajar.

---

## 10. Batasan Ruang Lingkup (*Scope*), Asumsi, & Risiko

- **In-Scope:** Redesain antarmuka mobile & desktop, mekanika *Practice to Refill*, *Grammar Notes* + koreksi 2 kalimat, *Mode Jeda Streak*, promosi non-intrusif, mitigasi audio 1-klik, & manajemen *cache* lokal.
- **Out-of-Scope:** Skema harga/pembayaran *Super Duolingo*, perubahan silabus linguistik resmi.
- **Risiko & Mitigasi:** Penyalahgunaan jeda dibatasi maks. **3 hari**; kuis refill dibatasi **3 soal singkat** tanpa penalti; koreksi salah dibatasi **maks. 2 kalimat**.

---

## 11. Matriks Keterlacakan (*Traceability*) & Pengujian

| ID Uji | Kebutuhan | Jalur Layar | Kriteria Lulus |
|---|---|---|---|
| **TC-01** | UX-04 / US-04 | `S1` → `Tab Ulasan` | Nol pop-up, lencana Akun Gratis tampil, *Empty State* Ulasan aktif. |
| **TC-02** | UX-02 / US-02 | `S1` → `S2` → `S3` | Rumus, perbandingan subjek, audio contoh, & CTA masuk ke Soal 1. |
| **TC-03** | UX-02 / US-02 | `S3 (? Tata Bahasa)` → `S2` → `S3` | Kembali tepat ke nomor soal aktif tanpa mereset progres. |
| **TC-04** | UX-05 / US-05 | `S3 (Soal 2)` → `1-klik Ganti Soal Teks` | Soal berganti ke teks dalam 1 klik, energi tetap utuh. |
| **TC-05** | UX-01 & UX-02 | `S3 (0/5)` → `S4` → `S3` | Koreksi 2 kalimat tersimpan, 3 soal refill menambah `+2`, resume exact soal. |
| **TC-06** | UX-04 / US-04 | `S3 (Akhir)` → `S5` → `✕ Tutup` | Metrik tampil & promo tertutup instan saat `✕` diklik. |
| **TC-07** | UX-03 / US-03 | `S1/S5` → `S6` → `S1` | Status `Streak Terjaga` & ikon header berubah menjadi perisai `🛡`. |

---

## 12. Perbandingan PRD Only vs PRD + UX Skill (`Point 4.10`)

| Dimensi Evaluasi | Project PRD Only ([`prd-only/`](./prd-only)) | Project PRD + UX Skill ([`prd-ux-skill/`](./prd-ux-skill) & [`app/`](./app)) |
|---|---|---|
| **Dokumen Spesifikasi** | Hanya `README.md` (PRD) + `CHANGELOG.md`. | Lengkap `README.md`, `CHANGELOG.md`, `ACCEPTANCE-CRITERIA.md`, `AGENTS.md`, `DESIGN-SYSTEM.md`, `INTERACTION-SPEC.md`, `UX-SPEC.md`. |
| **Visual & Responsivitas** | CSS abu-abu polos 1 kolom. | *Design System* Duolingo (tombol 3D, *stepping-stone*, SVG maskot 5 ekspresi, 3-kolom desktop + 4-tab mobile). |
| **Mitigasi Audio (`UX-05`)** | 2 langkah klik lewat konfirmasi reload halaman. | **1 klik langsung** + indikator status suara & Web Audio chime. |
| **Energi Mobile (`UX-01`)** | Tidak ada banner isi ulang khusus layar HP. | Banner cepat *"Kuota Energi X/5 • Isi Ulang (+2)"* otomatis saat `< 5` di HP. |
| **Kontrol & Copywriting** | Ada kode internal (`UX-02`, `PRD & WS 12`), tanpa tombol `✕` di Refill, & `Mode Jeda Sakit` kaku. | Bersih dari jargon developer, tombol `✕` di semua fase Refill, tab `Ulasan` sinkron, & `Mode Jeda Streak` netral dinamis. |

Selengkapnya baca **[PERBANDINGAN-PRD-VS-UX-SKILL.md](./PERBANDINGAN-PRD-VS-UX-SKILL.md)**.

---

## 13. Cara Menjalankan Proyek & Demo Live

- **Live Web App (React + Vite PWA — GitHub Pages):** https://dayywkd.github.io/Rekayasa-Interaksi/
- **Live Prototipe 6 Layar:** https://dayywkd.github.io/Rekayasa-Interaksi/prototype/
- **Versi PHP 8 + MySQL/SQLite (`prd-only/` & `prd-ux-skill/`):**
  ```bash
  php -S 127.0.0.1:8081 -t prd-only
  php -S 127.0.0.1:8082 -t prd-ux-skill
  ```
- **Uji Otomatis:**
  ```bash
  php prd-only/tests/smoke_test.php
  php prd-ux-skill/tests/ux_acceptance_test.php
  npm --prefix app test
  ```
