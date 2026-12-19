# TUGAS WORKSHEET 13 — USABILITY TESTING
**Menguji Rancangan dan Aplikasi dengan Pengguna (*Blind Usability Walkthrough*)**
**Mata Kuliah:** Rekayasa Interaksi (UX) | **Studi Kasus:** Redesain Pengalaman Belajar Duolingo (Segmen Akun Gratis)

---

## 5. Worksheet Mahasiswa

### Informasi Mahasiswa
- **Nama:** Uday Abdul Rozaq Wakid (`NIM: 202310370311272`)
- **Tanggal Analisis:** 10 Desember 2026
- **Metode Pengujian:** *Blind Usability Testing* pada aplikasi web terpublikasi oleh 5 sesi evaluator (*Blind Walkthrough U1–U5*) tanpa petunjuk letak tombol, **dilengkapi dengan penyebaran kuesioner Google Form (`n = 5` responden mahasiswa: `NF`, `RT`, `Angga`, `MD`, `RA`)** yang membandingkan langsung versi *PRD Only* dan *PRD + UX Skill* secara live.
- **Berkas Bukti Pendukung & Tautan Pengumpulan Penilaian Akhir:**
  1. **Link Github Project PRD :** https://duofree.infinityfreeapp.com/prd-only/
  2. **Link Github Project PRD+UX Skill :** https://duofree.infinityfreeapp.com/prd-ux-skill/index.php
  3. **Link Bukti Kuesioner :** https://drive.google.com/drive/folders/1zzxOEH6_mp_nMBTk-SG0FnmoUXaQrXCq?usp=sharing
  - **Repositori GitHub Project PRD (`3.1`–`3.4`):** https://github.com/dayywkd/Rekayasa-Interaksi/tree/main/prd-only
  - **Repositori GitHub Project PRD+UX Skill (`4.1`–`4.10`):** https://github.com/dayywkd/Rekayasa-Interaksi/tree/main/prd-ux-skill
  - **Repositori Dokumen Pengujian UX (`5.1`–`5.4`):** https://github.com/dayywkd/Rekayasa-Interaksi/tree/main/pengujian-ux
  - **Google Form Kuesioner Responden (`n = 5`):** https://forms.gle/66JWqtDfxhgTfCK97
  - **Aplikasi Web / PWA Demo (GitHub Pages):** https://dayywkd.github.io/Rekayasa-Interaksi/
  - **Prototipe Interaktif 6 Layar (Worksheet 12):** https://dayywkd.github.io/Rekayasa-Interaksi/prototype/
  - **Dokumen PRD Acuan (`v1.1`):** [PRD.md](./PRD.md)
  - **Dokumen Siap Google Docs:** `202310370311272_UdayAbdulRozaqWakid_Worksheet13_UsabilityTesting.docx`

---

## Rencana Pengujian (*Test Plan*)

### 1. Tujuan Pengujian
1. Menguji tingkat kemudahan pengguna akun gratis memahami alur *scaffolding* tata bahasa (**UX-02**) dan mengerjakan latihan soal hingga tuntas tanpa gangguan iklan (**UX-04**).
2. Menguji apakah pengguna dapat menemukan dan menggunakan fitur **Pemulihan Energi Instan (*Practice to Refill*)** (**UX-01**) secara mandiri baik di tampilan Desktop maupun Seluler (`390x844`), termasuk saat energi habis (`0/5`) di tengah soal.
3. Menguji keterbacaan fitur **Mode Jeda Darurat / Sakit (*Streak Pause*)** (**UX-03**) dan mitigasi soal audio / pembersihan *cache* (**UX-05**).
4. Mengidentifikasi titik kebingungan (*pain points*), salah klik (*errors*), dan inkonsistensi UI untuk disusun peringkat keparahannya (*Severity & Priority*).

### 2. Profil Singkat Penguji (*Target Persona: Rizky Ramadhan*)
| Kode | Perangkat & Viewport | Persona & Fokus Pengujian |
|---|---|---|
| **U1** | Seluler (`390x844`) | Mahasiswa pengguna akun gratis yang teliti dan terbiasa membaca teori tata bahasa sebelum kuis. |
| **U2** | Desktop (`1280x800`) | Mahasiswa yang tidak sabaran, langsung masuk kuis tanpa membaca instruksi awal dan sempat menjawab salah. |
| **U3** | Seluler (`390x844`) | Pelajar di transportasi umum yang bising (audio bermasalah) dan mengalami energi habis `0/5` di tengah sesi latihan. |
| **U4** | Desktop (`1280x800`) | Mahasiswa minggu ujian akhir yang mencari perlindungan *streak* 3 hari, pengaturan memori/suara, dan kejelasan UI. |
| **U5** | Seluler (`390x844`) | Pengguna baru yang skeptis terhadap iklan tersembunyi, menguji validasi jawaban kosong, susun kata (*word bank*), dan tata letak HP. |

---

## A. Test Scenario & Task

Seluruh penguji hanya diberikan skenario dan instruksi netral tanpa menyebutkan nama tombol, tab, atau urutan layar:

### Task 1 — Mempelajari Tata Bahasa, Menyelesaikan Latihan, & Mengecek Gangguan Audio/Iklan (`UX-02`, `UX-04`, `UX-05`)
- **Test Scenario:**
  > *"Kamu adalah mahasiswa pengguna akun gratis yang ingin mempelajari materi Bahasa Inggris **Simple Present Tense**, memahami aturan perubahan kata kerjanya, mengerjakan sesi latihan berisi 5 soal (termasuk menghadapi kondisi audio tidak terdengar jika diperlukan), serta menyelesaikan sesi hingga melihat ringkasan hasil belajar."*
- **Task:**
  > *"Silakan lakukan pencarian ringkasan aturan tata bahasa materi Simple Present Tense, selesaikan 1 sesi latihan utama sampai layar ringkasan hasil muncul, dan tutup penawaran apa pun yang tampil tanpa berlangganan."*

### Task 2 — Memulihkan Kuota Energi Secara Gratis & Meninjau Catatan/Memori (`UX-01`, `UX-05`)
- **Test Scenario:**
  > *"Kuota energi belajarmu sedang tidak penuh atau habis (`0/5` / `2/5`) sehingga terancam tidak bisa melanjutkan latihan, padahal kamu tidak ingin membeli paket berbayar atau menunggu berjam-jam."*
- **Task:**
  > *"Silakan lakukan pencarian fitur pemulihan energi gratis yang tersedia di aplikasi hingga kuota energimu bertambah kembali (atau cek bagian catatan kesalahan & pengaturan memori penyimpanan lokal jika diperlukan)."*

### Task 3 — Melindungi Rekor Streak Saat Berhalangan (`UX-03`)
- **Test Scenario:**
  > *"Kamu sedang sakit, menghadapi ujian mendadak, atau urusan keluarga selama 1–3 hari ke depan sehingga tidak sempat belajar, tetapi kamu tidak ingin rekor streak 124 harimu hangus."*
- **Task:**
  > *"Silakan lakukan pengaturan perlindungan streak di aplikasi sesuai alasanmu, lalu pastikan indikator pada halaman beranda menunjukkan status aman dan terlindungi."*

---

## B. Observation Table

### B.1. Ringkasan Tabel Observasi Gabungan (Sesuai Format Template `U1–U5`)

| User | Completed? (Y/N) | Time | Error | Problem |
|---|---|---|---|---|
| **U1** *(Mobile 390×844)* | **Y** *(3/3 Task)* | ~336 dtk total sesi *(T1: 13 langkah, T2: 14 langkah, T3: 3 langkah)* | **6** *(2 di T1, 4 detour di T2)* | Opsi isi ulang energi di HP tersembunyi saat baterai `5/5`; *Putar Audio* tanpa indikator & fallback butuh 2 klik; overflow horizontal pada tombol simulasi `Profil`; kode internal (`UX/US/PRD`) bocor ke UI; *toast* menimpa header. |
| **U2** *(Desktop 1280×800)* | **Y** *(3/3 Task)* | **~173 dtk** *(T1: 116 dtk, T2: 44 dtk, T3: 13 dtk)* | **3** hambatan *(+1 salah jawab disengaja)* | Tombol `Periksa Jawaban` berwarna hijau aktif sebelum pilih opsi; kuis `Pemulihan Energi` tidak memiliki tombol `✕/Kembali`; *audio fallback* butuh 2 klik; ringkasan menyebut `Unit diselesaikan` padahal baru `67%`; sidebar `BELAJAR` tetap aktif saat buka `Catatan`; metrik memori melonjak ke `47 MB` untuk 1 catatan. |
| **U3** *(Mobile 390×844)* | **Y** *(3/3 Task)* | **~184 dtk** *(T1: 138 dtk, T2: 26 dtk, T3: 20 dtk)* | **1** gagal klik UI *(+2 salah skenario `0/5`)* | Setelah tandai paham di `Bank Catatan`, badge turun ke `1` tetapi judul tetap `2 Catatan Pembahasan Tersimpan`; kuis `Pemulihan Energi` tidak punya tombol batal; urutan kata *Word Bank* Q4 kurang acak; fallback audio butuh 2 klik; *toast* menutupi banner/kartu; tercatat body layout `1265px` saat resize pasca-muat. |
| **U4** *(Desktop 1280×800)* | **Y** *(3/3 Task)* | **~225 dtk** *(T1: 29 dtk, T2: 36 dtk, T3: 160 dtk)* | **2** *(+1 uji validasi kosong)* | Meski pilih alasan `"Ujian"`, tombol tetap berbunyi `Mode Jeda Sakit` dan `Saya Sudah Sehat`; kartu `BANK CATATAN & MEMORI 28 MB` tidak menyediakan tombol hapus cache (berada di `Profil`); urutan `Bagian 2` tampil di atas `Bagian 1`; tombol `Efek Suara` tanpa *toast* konfirmasi; inkonsistensi tombol `Periksa` vs `Periksa Jawaban`. |
| **U5** *(Mobile 390×844)* | **Y** *(3/3 Task)* | **~209 dtk** *(T1: 112 dtk, T2: 58 dtk, T3: 39 dtk)* | **0** salah jawab *(5 friksi UX tercatat)* | Akses isi ulang energi tersembunyi di pil kecil `⚡ 2/5` pojok kanan atas HP; *Word Bank* Q4 tidak bisa geser/sisip urutan kata di tengah; validasi kuning Q1 muncul di bawah sehingga kurang terlihat; *toast* menutupi header & tombol `? Tata Bahasa`; label `Mode Jeda Sakit` kaku saat pilih `Urusan keluarga`; tab `Catatan` disangka catatan materi. |

### B.2. Rincian Hasil per Tugas (*Task Breakdown*)
- **Task 1 (Tata Bahasa + Latihan 5 Soal + Audio/Promo):** **5/5 Selesai (`Y`)**. Rata-rata durasi `U2–U5` terukur **~131,5 detik**. Seluruh penguji mengonfirmasi **0 pop-up iklan** di Beranda maupun di tengah kuis, tombol `? Tata Bahasa` mempertahankan progres soal, dan promo akhir sesi dapat ditutup instan lewat `(✕)`. Kendala utama terjadi pada **Soal 2 (Audio)** yang butuh **2 kali klik** untuk berpindah ke soal teks dan ketiadaan indikator suara saat menekan `Putar Audio`.
- **Task 2 (Pemulihan Energi Gratis + Cek Catatan/Memori):** **5/5 Selesai (`Y`)**. Pada skenario **U3 (`0/5` di tengah Soal 2)**, sistem berhasil membawa pengguna ke layar pemulihan 3 soal tanpa penalti dan mengembalikan tepat ke **Soal 2 mode teks**. Kendala terbesar ditemukan pada versi Mobile (`390x844`): karena panel status kanan disembunyikan, **U1** melakukan 4 detour dan **U5** harus mengetuk badge kecil `2/5` di pojok kanan atas untuk menemukan fitur isi ulang.
- **Task 3 (Mode Jeda Streak 1–3 Hari):** **5/5 Selesai (`Y`)**. Rata-rata durasi `U2–U5` sangat cepat (**~25,3 detik**). Perubahan indikator api oranye menjadi perisai biru `Terjaga` dipahami sebagai tanda aman. Kendala utama adalah label statis `Mode Jeda Sakit` / `Saya Sudah Sehat` tidak menyesuaikan alasan ujian atau urusan keluarga (**U4, U5**).

---

## C. Think Aloud Notes

Ringkasan ungkapan langsung (*Think-Aloud*) dari para evaluator saat menghadapi hambatan selama pengujian:

1. **"Saya bingung karena..."**
   - *"di halaman utama, profil, dan catatan tata bahasa muncul kode teknis seperti `UX-01`, `UX-04`, `US-03`, dan `PRD & WS 12`, padahal saya hanya ingin belajar bahasa Inggris."* (**U1, U2, U3, U4, U5**)
   - *"waktu pilih alasan `'Ujian / tugas mendadak'` atau `'Urusan keluarga'`, tombolnya tetap bertuliskan `'Aktifkan Mode Jeda Sakit'` dan `'Saya Sudah Sehat'`."* (**U4, U5**)
   - *"di Beranda ada kotak `'Bank Catatan & Memori 28 MB / 100 MB'`, jadi saya kira tombol `'Buka Bank Catatan'` tempat membersihkan cache—ternyata pengaturan cache ada di Profil."* (**U4**)
   - *"setelah saya klik `'Tandai Sudah Paham'` pada satu catatan, angka di menu Catatan berubah jadi 1, tetapi judul besar di atas masih menulis `'2 Catatan Pembahasan Tersimpan'`."* (**U3**)
2. **"Saya tidak tahu harus..."**
   - *"mencari fitur isi ulang energi gratis di mana pada tampilan HP (`390x844`), karena tidak ada tombol `+` atau `'Isi Ulang'` di beranda—baru ketemu setelah coba mengetuk pil kecil `2/5` di pojok kanan atas."* (**U1, U5**)
   - *"berbuat apa saat menekan `'Putar Audio'` di Soal 2 karena tidak ada indikator gerak atau tulisan suara sedang diputar."* (**U1, U2, U4**)
   - *"keluar lewat tombol apa dari Kuis Kilat Pemulihan Energi 1/3 jika berubah pikiran di tengah jalan, karena tidak ada tombol `✕` atau Batal di header."* (**U1, U2, U3, U4, U5**)
3. **"Saya kira tombol..."**
   - *"`'⚠ Audio bermasalah? Ganti ke soal teks'` akan langsung mengganti soal ke bentuk teks, ternyata hanya memunculkan kotak peringatan dan memaksa klik kedua kali."* (**U1, U2, U3, U4, U5**)
   - *"`'Periksa Jawaban'` belum bisa diklik sebelum memilih jawaban seperti di kuis pemulihan energi; ternyata tombolnya tetap berwarna hijau aktif dan peringatannya baru muncul di bawah."* (**U2, U4, U5**)
   - *"tab `'Catatan'` di navigasi bawah berisi rangkuman materi tata bahasa, ternyata isinya daftar kesalahan kuis."* (**U5**)
   - *"kata di kotak jawaban susun kalimat Q4 bisa digeser-geser untuk membetulkan urutan tengah, ternyata harus hapus kata belakangnya satu per satu."* (**U5**)

---

## D. Usability Problems Prioritization

| Problem | Frequency | Severity | Priority | Rekomendasi Perbaikan |
|---|---|---|---|---|
| **1. Kebocoran istilah teknis/developer (`UX-01`–`UX-05`, `US-01`–`US-05`, `PRD v1.1`, `PRD & WS 12`) & markdown mentah (`*Moment of Truth*`) di antarmuka pengguna.** | **5 / 5** *(U1, U2, U3, U4, U5)* | **Major (3/4)** | **P1 — Tinggi** | Hapus seluruh kode spesifikasi PRD/UX dan format bintang markdown dari label antarmuka; ganti dengan bahasa produk alami (mis. *"Latihan Inti (5 Soal)"*, *"Akun Gratis Permanen"*). |
| **2. Alur mitigasi soal audio gagal butuh 2 langkah klik (`⚠ Audio bermasalah?` → `⇄ Ganti ke Soal Teks`) serta ketiadaan status/fallback teks saat `Putar Audio`.** | **5 / 5** *(U1, U2, U3, U4, U5)* | **Major (3/4)** | **P1 — Tinggi** | Tambahkan animasi indikator pemutaran & opsi transkrip/error otomatis, lalu jadikan tombol *"Ganti ke Soal Teks (Tanpa Potong Energi)"* langsung menukar soal dalam **1 klik**. |
| **3. *Discoverability* pemulihan energi rendah pada tampilan Seluler (`390x844`) & saat kuota `5/5` (panel status kanan disembunyikan di HP).** | **3 / 5** *(U1, U4, U5)* | **Major (3/4)** | **P1 — Tinggi** | Tampilkan kartu/banner ringkas *"Energi 2/5 • Isi Ulang Gratis (+2)"* langsung di atas Beranda versi seluler ketika energi `< 5`, dan beri keterangan cara kerja isi ulang saat diklik pada kondisi `5/5`. |
| **4. Posisi *toast* notifikasi di bagian atas (`top: 16px`) menutupi pil header (`Streak`/`Energi`), tombol `? Tata Bahasa`, dan *progress bar*.** | **5 / 5** *(U1, U2, U3, U4, U5)* | **Minor (2/4)** | **P2 — Sedang** | Pindahkan posisi *toast* ke bawah header (atau di atas navigasi bawah) dengan `pointer-events: none` agar tidak pernah menutupi elemen kontrol aktif. |
| **5. Tidak ada tombol Batal/Keluar (`✕`) pada layar Kuis Kilat Pemulihan Energi (`1/3–3/3`).** | **5 / 5** *(U1, U2, U3, U4, U5)* | **Minor (2/4)** | **P2 — Sedang** | Tambahkan tombol `✕` / `Kembali` di pojok kiri atas header layar `RefillScreen` agar pengguna dapat membatalkan kuis kilat kapan saja. |
| **6. Inkonsistensi status tombol `"Periksa"` (aktif hijau di Kuis Utama vs *disabled* di Kuis Pemulihan Energi) & penonjolan validasi kosong.** | **3 / 5** *(U2, U4, U5)* | **Minor (2/4)** | **P2 — Sedang** | Seragamkan perilaku tombol: buat tombol `Periksa Jawaban` *disabled* sebelum ada pilihan/kata tersusun, atau tampilkan pesan validasi tepat di atas area pilihan jawaban. |
| **7. Label tombol & status Mode Jeda tetap tertulis `"Mode Jeda Sakit"` dan `"Saya Sudah Sehat"` walau alasan yang dipilih `"Ujian"` atau `"Urusan keluarga"`.** | **2 / 5** *(U4, U5)* | **Minor (2/4)** | **P2 — Sedang** | Ubah teks tombol menjadi dinamis/netral seperti `"🛡 Aktifkan Mode Jeda (${pauseDays} Hari)"` dan `"Akhiri Mode Jeda — Mulai Belajar Lagi"`. |
| **8. Kebingungan navigasi `Catatan` & `Memori`: kartu Beranda `BANK CATATAN & MEMORI 28 MB` tidak menuju hapus cache (`U4`), inkonsistensi angka `2 Catatan` vs badge `1` (`U3`), dan label tab `"Catatan"` disangka catatan materi (`U5`).** | **4 / 5** *(U1, U3, U4, U5)* | **Minor (2/4)** | **P2 — Sedang** | Ubah label tab menjadi `"Salah"` / `"Ulasan"` dan kartu Beranda menjadi `"Catatan Kesalahan"`; hitung judul kartu berdasarkan catatan aktif (`!mastered`); pindahkan info `28 MB / 100 MB` khusus ke menu `Profil`. |
| **9. Masalah tata letak minor & detail soal: overflow horizontal accordion simulasi di `Profil` (`U1`), urutan `Bagian 2` di atas `Bagian 1` (`U4, U5`), urutan kata Q4 kurang teracak (`U3, U5`), serta teks `"Unit diselesaikan"` saat baru `67%` (`U2`).** | **4 / 5** *(U1, U2, U3, U4, U5)* | **Cosmetic–Minor (1–2/4)** | **P3 — Rendah** | Beri `white-space: normal` pada tombol simulasi di `Profil`; perbaiki copy menjadi `"Pelajaran diselesaikan"`; acak token *Word Bank* Q4 dengan Fisher-Yates; urutkan Unit 1–3 kronologis dengan opsi *"Lompat ke Unit Aktif"*. |

---

## Dokumentasi Pengujian (*Evidence Screenshots*)

Berikut dua bukti tangkapan layar verifikasi pengujian langsung pada aplikasi live `https://dayywkd.github.io/Rekayasa-Interaksi/` (memperlihatkan kesesuaian tata letak Desktop/Mobile sekaligus bukti nyata *bug toast* menutupi status header):

1. **Bukti Uji Seluler (`390x844` — Evaluator U5):** ![Mobile Evidence](./usability_test_screenshots/ws13_mobile_390x844_evidence.png)
2. **Bukti Uji Desktop (`1280x800` — Evaluator U4):** ![Desktop Evidence](./usability_test_screenshots/ws13_desktop_1280x800_evidence.png)

---

## H. Kelengkapan Penilaian Akhir & Perbandingan PRD Only vs PRD+UX Skill

| Komponen Penilaian Akhir | Berkas, Repositori & Tautan Live | Status Kelengkapan |
|---|---|---|
| **1. Project PRD Only (`3.1–3.4`)** | Live Web PHP: https://duofree.infinityfreeapp.com/prd-only/ \| GitHub [`prd-only/`](./prd-only) (`README.md` PRD, `CHANGELOG.md`, aplikasi PHP 8 + `database.sql` MySQL/SQLite, & `smoke_test.php`) | Lengkap & live (lulus smoke test) |
| **2. Project PRD+UX Skill (`4.1–4.10`)** | Live Web PHP: https://duofree.infinityfreeapp.com/prd-ux-skill/index.php \| GitHub [`prd-ux-skill/`](./prd-ux-skill) (`README.md` PRD, `CHANGELOG.md`, `ACCEPTANCE-CRITERIA.md`, `AGENTS.md`, `DESIGN-SYSTEM.md`, `INTERACTION-SPEC.md`, `UX-SPEC.md`, aplikasi PHP + `database.sql`, `PERBANDINGAN-PRD-VS-UX-SKILL.md`) | Lengkap & live (lulus acceptance test) |
| **3. Pengujian UX & Bukti Kuesioner (`5.1–5.4`)** | Bukti Drive: https://drive.google.com/drive/folders/1zzxOEH6_mp_nMBTk-SG0FnmoUXaQrXCq?usp=sharing \| Form: https://forms.gle/66JWqtDfxhgTfCK97 \| GitHub [`pengujian-ux/`](./pengujian-ux) | Lengkap (5 responden Google Form + 5 *blind tester* U1–U5) |

---

## I. Hasil Pengisian & Analisa Kuesioner Responden (Google Form, `n = 5`)

Selain *blind test* oleh 5 evaluator (`U1–U5` pada Bagian B), dilakukan penyebaran kuesioner komparatif melalui Google Form (https://forms.gle/66JWqtDfxhgTfCK97) kepada **5 responden mahasiswa (`NF`, `RT`, `Angga`, `MD`, `RA`)** pada **19 Desember 2026** setelah mencoba langsung versi **PRD Only** (`https://duofree.infinityfreeapp.com/prd-only/`) dan versi **PRD + UX Skill** (`https://duofree.infinityfreeapp.com/prd-ux-skill/index.php`).

### 1. Rekapitulasi Jawaban Mentah Responden

| ID | Nama / Peran & Waktu | Q1 | Q2 | Q3 | Q4 | Q5 | Q6 | Rata2 | Pilihan Terbaik | Kendala / Kebingungan | Saran Perbaikan |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **R1** | `NF` (Mahasiswa) — `12/19/2026 08:37:11` | 4 | 3 | 4 | 5 | 4 | 4 | **4,00** | Versi PRD + UX Skill | tidak ada | sudah bagus |
| **R2** | `RT` (Mahasiswa) — `12/19/2026 08:38:01` | 5 | 3 | 4 | 2 | 5 | 5 | **4,00** | Versi PRD + UX Skill | semua tombol sudah sesuai | sudah cukup menurut saya |
| **R3** | `Angga` (Mahasiswa) — `12/19/2026 08:39:08` | 5 | 4 | 5 | 5 | 5 | 4 | **4,67** | Versi PRD + UX Skill | sudah sesuai semua tidak ada yang membuat saya bingung | semua fitur sudah sesuai tidak perlu ada perbaikan |
| **R4** | `MD` (Mahasiswa) — `12/19/2026 08:39:43` | 5 | 4 | 5 | 5 | 4 | 4 | **4,50** | Versi PRD + UX Skill | tidak ada | - |
| **R5** | `RA` (Mahasiswa) — `12/19/2026 08:40:49` | 5 | 4 | 5 | 5 | 5 | 5 | **4,83** | Versi PRD + UX Skill | - | - |

### 2. Rekapitulasi Skor Rata-Rata per Indikator Kuesioner (`Q1–Q6`)

| Kode & Indikator | Skor Responden (`NF, RT, Angga, MD, RA`) | Rata-Rata | Persentase & Interpretasi |
|---|---|---|---|
| **Q1.** Alur & tombol utama mudah dipahami sejak awal | `4, 5, 5, 5, 5` | **4,80 / 5,00** | **96,0%** — Sangat Tinggi |
| **Q2.** Kemudahan menemukan **Pulihkan Energi** (`UX-01`) | `3, 3, 4, 4, 4` | **3,60 / 5,00** | **72,0%** — Cukup Baik *(terendah; selaras temuan U1–U4)* |
| **Q3.** Kejelasan **Catatan Tata Bahasa** & koreksi (`UX-02`) | `4, 4, 5, 5, 5` | **4,60 / 5,00** | **92,0%** — Sangat Baik |
| **Q4.** Kebermanfaatan **Mode Jeda Streak** (`UX-03`) | `5, 2, 5, 5, 5` | **4,40 / 5,00** | **88,0%** — Baik *(4 responden nilai 5; `RT` nilai 2)* |
| **Q5.** Kenyamanan bebas pop-up & tutup promo (`UX-04`) | `4, 5, 5, 4, 5` | **4,60 / 5,00** | **92,0%** — Sangat Baik |
| **Q6.** Bantuan **Ganti Audio & Ulasan Kesalahan** (`UX-05`) | `4, 5, 4, 4, 5` | **4,40 / 5,00** | **88,0%** — Baik |
| **Rata-Rata Keseluruhan & Preferensi A/B** | **30 penilaian Likert \| 5/5 pilih PRD+UX Skill** | **4,40 / 5,00** | **88,0% kepuasan \| 100% memilih Versi PRD + UX Skill** |

### 3. Kesimpulan & Validasi Silang (`Google Form` vs *Blind Test* `U1–U5`)
- **Keunggulan Versi `PRD + UX Skill` (100%):** Seluruh `5/5` responden menyatakan **Versi PRD + UX Skill** lebih nyaman, jelas, dan mudah dipakai daripada versi *PRD Only*.
- **Konfirmasi Temuan `UX-01` (`Q2 = 3,60`):** Skor terendah responden (`NF = 3`, `RT = 3`) tepat jatuh pada indikator *discoverability* **Pulihkan Energi**, memvalidasi secara statistik temuan *blind test* `U1–U4` bahwa akses pengisian energi dari header membutuhkan penanda visual lebih menonjol di layar kecil.
- **Tindak Lanjut `Mode Jeda Streak` (`Q4 = 4,40`):** Satu responden (`RT`) memberi nilai `2` meski 4 lainnya memberi `5`, menandakan perlunya teks/penjelasan kontekstual fitur Jeda Streak agar mudah dimengerti sejak beranda.
