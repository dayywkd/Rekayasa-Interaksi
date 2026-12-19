# PRODUCT REQUIREMENTS DOCUMENT (PRD) — DuoFree (Project PRD Only)
## Optimalisasi Pengalaman Pengguna (UX) Duolingo — Segmen Akun Gratis
*Redesain Mekanika Gamifikasi, Scaffolding Tata Bahasa, dan Kenyamanan Sesi Belajar*

---

## Informasi Dokumen & Tautan Proyek (`Point 3.1 – 3.4`)

| Atribut | Detail |
|---|---|
| **Judul Produk / Fitur** | Redesain Mekanika Gamifikasi, Scaffolding Tata Bahasa, dan Kenyamanan Sesi Belajar Duolingo (Segmen Akun Gratis) |
| **Versi Proyek** | **PRD Only Baseline** (`PHP 8 + Database MySQL/PDO`) |
| **Versi Dokumen PRD** | **v1.1** *(disusun dari Worksheet 5–8 & 12 tanpa dokumen UX Skill terpisah)* |
| **Penyusun** | Uday Abdul Rozaq Wakid (`NIM: 202310370311272`) |
| **Mata Kuliah** | Rekayasa Interaksi (UX) |
| **Persona Acuan** | Rizky Ramadhan (21 Tahun, Mahasiswa / Pelajar Mandiri Pengguna Akun Gratis) |
| **Changelog (`3.2`)** | [CHANGELOG.md](./CHANGELOG.md) |
| **Link Website (`3.4`)** | Lokal (Laragon / PHP): `http://127.0.0.1:8081/` (`php -S 127.0.0.1:8081 -t prd-only`) · Online PHP Hosting: `[TEMPELKAN_URL_HOSTING_PHP_PRD_ONLY]` *(lihat bagian Panduan Hosting di bawah)* |

---

## 1. Ringkasan Eksekutif & Latar Belakang Masalah (*Problem Statement*)

Duolingo merupakan aplikasi pembelajaran bahasa asing berbasis gamifikasi. Berdasarkan observasi ulasan pengguna nyata (U1–U5, Worksheet 5) serta *User Journey Map* (Worksheet 7), pelajar mandiri pengguna akun gratis mengalami hambatan interaksi serius bukan pada kualitas materi kosakata, melainkan pada aturan gamifikasi yang kaku dan minimnya panduan konsep sebelum soal evaluasi dimulai:

1. **Pemutusan Sesi Sepihak Akibat Sistem Baterai/Energi (*Moment of Truth* — Temuan U1 & WS 7):** Kuota baterai pengguna gratis cepat habis saat melakukan kesalahan wajar dan butuh waktu tunggu 4 jam per unit energi.
2. **Ketiadaan Pengantar Tata Bahasa & Pembahasan Salah (Temuan U3):** Soal evaluasi muncul beruntun tanpa ringkasan teori awal maupun pembahasan korektif saat keliru.
3. **Sistem *Streak* Kaku Tanpa Toleransi Darurat (Temuan U4):** Rekor ratusan hari langsung padam saat sakit atau darurat.
4. **Interupsi Pop-up Promosi Berulang (Temuan U2):** Penawaran *Super Duolingo* berulang di tengah alur belajar memicu rasa terganggu dan takut biaya tersembunyi.
5. **Kendala Teknis Audio *Listening* & Performa Berat (Temuan U3 & U5):** Audio soal mendengarkan sesekali gagal bersuara dan aplikasi melambat akibat penumpukan *cache*.

---

## 2. Tujuan Produk, Persona, & Indikator Keberhasilan (*KPIs*)

- **Tujuan Produk:** Menghapus hukuman tunggu berjam-jam saat energi habis lewat kuis kilat, menyediakan *scaffolding* tata bahasa pra-sesi + koreksi edukatif saat salah, melindungi konsistensi saat sakit/darurat, membersihkan sesi aktif dari pop-up iklan, serta melindungi skor pengguna dari kendala teknis audio.
- **Target Persona:** **Rizky Ramadhan** (21 tahun, mahasiswa/pelajar mandiri, pengguna akun gratis harian).

| Aspek Pengukuran (*UX Metric*) | Kondisi Awal (*Baseline*) | Target Keberhasilan (*Goal*) |
|---|---|---|
| **Session Completion Rate** | Sesi terhenti saat baterai habis. | Minimal **80%** pengguna melanjutkan sesi lewat pemulihan energi instan. |
| **Grammar Comprehension** | Menebak jawaban tanpa rumus/pembahasan. | Kesalahan berulang turun **40%** setelah membaca kartu tata bahasa. |
| **Streak Retention** | Rekor *streak* padam saat sakit. | Pemulihan aktivitas pasca-sakit naik hingga **90%**. |
| **Session Reliability** | Pop-up promosi & bug audio mengganggu sesi. | **0** interupsi promosi di tengah sesi; laporan gagal audio `< 1%`. |

---

## 3. Pemetaan Kebutuhan: *Insight → User Need → Requirement*

| Kode | *Research Insight* | *User Need* | *Functional Requirement* | *UX Requirement* |
|---|---|---|---|---|
| **UX-01** | Baterai membatasi sesi & butuh waktu tunggu lama saat habis (U1). | Pemulihan energi adil & cepat tanpa menunggu berjam-jam. | Kuis kilat *Practice to Refill* + info regenerasi transparan. | Pemulihan kuota energi instan agar momentum belajar terjaga. |
| **UX-02** | Latihan tanpa teori awal maupun pembahasan salah (U3). | Penjelasan konsep pra-latihan & koreksi saat keliru. | Kartu *Grammar Notes* & pembahasan otomatis saat salah. | Akses cepat panduan ringkas & umpan balik korektif jelas. |
| **UX-03** | *Streak* kaku tanpa toleransi kondisi sakit (U4). | Perlindungan sementara *streak* saat darurat/sakit. | Fitur *Mode Jeda Darurat / Sakit* tanpa reset rekor. | Perlindungan konsistensi fleksibel & empatik. |
| **UX-04** | Pop-up *Super Duolingo* berulang di tengah sesi (U2). | Pengalaman belajar tenang & transparansi akun gratis. | Promo maks. 1× di akhir sesi + tombol tutup + lencana gratis. | Navigasi bebas interupsi iklan berulang. |
| **UX-05** | Bug audio *listening* & *cache* berat (U3, U5). | Audio andal & kinerja aplikasi ringan. | Indikator audio, opsi ganti soal non-penalti, *auto-clean cache*. | Keandalan audio & performa konsisten. |

---

## 4. *User Stories* & Kriteria Penerimaan (*Acceptance Criteria*)

| ID | *User Story* | Kriteria Penerimaan |
|---|---|---|
| **US-01** | Sebagai pengguna akun gratis, saya ingin memulihkan energi lewat kuis singkat agar bisa langsung lanjut belajar. | (1) Tombol **Latihan Pulihkan Energi** sejajar info langganan; (2) **3 soal** menambah **+2 baterai**; (3) Kembali ke titik soal terakhir tanpa reset. |
| **US-02** | Sebagai pelajar mandiri, saya ingin membaca ringkasan tata bahasa dan pembahasan salah agar paham aturan kalimat. | (1) **Catatan Tata Bahasa** tersedia sebelum & saat latihan (`? Tata Bahasa`); (2) Pembahasan salah **maks. 2 kalimat**. |
| **US-03** | Sebagai pengguna setia *streak* panjang, saya ingin mengaktifkan jeda saat sakit agar rekor tidak hangus. | (1) Opsi **Mode Jeda Darurat / Sakit**; (2) Bekukan **hingga 3 hari** tanpa reset; (3) Indikator status terjaga. |
| **US-04** | Sebagai mahasiswa non-langganan, saya ingin penawaran upgrade hanya di akhir sesi dengan tombol tutup jelas. | (1) **0 pop-up** saat buka aplikasi / tengah soal; (2) Tombol **`(✕)`** jelas; (3) Label **"Akun Gratis Aktif — Tanpa Biaya"**. |
| **US-05** | Sebagai pelajar latihan *listening*, saya ingin audio andal & opsi ganti soal tanpa penalti. | (1) Indikator `Audio siap diputar`; (2) Tombol ganti soal **tanpa mengurangi baterai**; (3) Pembersihan *cache* `> 100 MB`. |

---

## 5. Prioritas Pengembangan (*MoSCoW*)

- **Must-Have:** `UX-01` (Pemulihan Energi Instan) & `UX-02` (Scaffolding Tata Bahasa).
- **Should-Have:** `UX-03` (Mode Jeda Streak) & `UX-04` (Bebas Pop-up Promosi).
- **Could-Have / Maintenance:** `UX-05` (Keandalan Audio & Manajemen Cache).

---

## 6. Arsitektur 6 Layar & Alur Utama

- **Alur Utama:** `index.php (Beranda)` → `grammar.php (Catatan Tata Bahasa)` → `lesson.php (Latihan 5 Soal)` → *(bila baterai 0/5)* `refill.php (Pemulihan Energi 3 Soal)` → *(kembali ke soal terakhir)* → `summary.php (Ringkasan Hasil)`
- **Alur Pendukung:** `index.php / summary.php` → `pause.php (Mode Jeda 1–3 Hari)` → `index.php (Status Terjaga)` & `profile.php (Cache & Reset)`

---

## 7. Matriks State & Kebutuhan Non-Fungsional

- **Empty States:** Daftar kesalahan kosong (`index.php`), energi `0/5` (`refill.php`).
- **Error States:** Validasi pilihan kosong, jawaban salah (penjelasan maks. 2 kalimat + potong 1 baterai + catat ke tabel `mistakes`), dan panel error audio (`?audio_error=1` → ganti soal teks tanpa potong baterai).
- **Feedback States:** Jawaban benar, `+2` energi terisi, ringkasan sesi, & status jeda aktif.
- **NFR:** Sanitasi `htmlspecialchars`, *prepared statements* PDO, *auto-clean cache* `> 100 MB`, kompatibel PHP 7.4/8.x + MySQL/SQLite.

---

## 8. Berkas Proyek PHP & Database (`Point 3.3`)

- [`database.sql`](./database.sql) — Skema MySQL (`user_state`, `units`, `lessons`, `questions`, `mistakes`, `streak_pauses`) + data awal.
- [`config/database.php`](./config/database.php) — Koneksi PDO MySQL (Laragon/XAMPP/Hosting) + fallback otomatis SQLite.
- [`includes/prd_store.php`](./includes/prd_store.php) — Logika bisnis PRD (`UX-01`–`UX-05`).
- Halaman aplikasi: [`index.php`](./index.php), [`grammar.php`](./grammar.php), [`lesson.php`](./lesson.php), [`refill.php`](./refill.php), [`summary.php`](./summary.php), [`pause.php`](./pause.php), [`profile.php`](./profile.php), [`assets/style.css`](./assets/style.css).
- Uji otomatis: [`tests/smoke_test.php`](./tests/smoke_test.php).

---

## 9. Cara Menjalankan & Publikasi Website PHP (`Point 3.4`)

1. **Lokal (Laragon / PHP CLI):** Impor `database.sql` ke phpMyAdmin (buat database `duofree_prd_only`), lalu jalankan `php -S 127.0.0.1:8081 -t prd-only` dan buka `http://127.0.0.1:8081/`.
2. **Hosting Online (InfinityFree / Cloudflare Tunnel):** Upload isi folder `prd-only/` ke `htdocs/`, impor `database.sql`, sesuaikan kredensial `config/database.php`, lalu perbarui tautan `[TEMPELKAN_URL_HOSTING_PHP_PRD_ONLY]` di bagian atas dokumen ini.
