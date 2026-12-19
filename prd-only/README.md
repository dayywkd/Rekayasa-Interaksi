# PRODUCT REQUIREMENTS DOCUMENT (PRD) — DuoFree (Versi PRD Only)
## Optimalisasi Pengalaman Pengguna (UX) Duolingo — Segmen Akun Gratis
*Redesain Mekanika Gamifikasi, Scaffolding Tata Bahasa, dan Kenyamanan Sesi Belajar*

---

## Informasi Proyek & Tautan Pengumpulan (`Point 3.1 – 3.4`)

| Atribut | Keterangan |
|---|---|
| **Nama Mahasiswa** | Uday Abdul Rozaq Wakid (`NIM: 202310370311272`) |
| **Mata Kuliah** | Rekayasa Interaksi (UX) |
| **Versi Proyek** | **PRD Only Baseline** (`PHP 8.x + Database MySQL/PDO`) |
| **Versi PRD** | `v1.1` *(disusun dari Worksheet 5–8 & 12 tanpa dokumen UX Skill terpisah)* |
| **Persona Acuan** | Rizky Ramadhan (21 Tahun, Mahasiswa / Pelajar Mandiri Akun Gratis) |
| **Perubahan Proyek** | Lihat [CHANGELOG.md](./CHANGELOG.md) |
| **Link Website Live (PHP Hosting)** | `[TEMPELKAN_URL_HOSTING_PHP_PRD_ONLY]` *(Lokal via Laragon: `http://localhost/Rekayasa-Interaksi/prd-only/` atau `php -S 127.0.0.1:8081 -t prd-only`)* |

---

## 1. Ringkasan Eksekutif & Latar Belakang Masalah (*Problem Statement*)

Berdasarkan observasi ulasan pengguna nyata (**U1–U5**, Worksheet 5) dan *User Journey Map* (Worksheet 7), pelajar mandiri pengguna akun gratis mengalami hambatan interaksi serius pada aplikasi pembelajaran bahasa:
1. **Pemutusan Sesi Sepihak Akibat Baterai/Energi (*Moment of Truth* — Temuan U1):** Kuota baterai cepat habis saat berbuat salah dan membutuhkan waktu regenerasi lama (4 jam per baterai).
2. **Ketiadaan Pengantar Tata Bahasa & Pembahasan Salah (Temuan U3):** Soal evaluasi muncul langsung tanpa catatan rumus awal maupun penjelasan korektif saat salah.
3. **Sistem *Streak* Kaku Tanpa Toleransi Darurat (Temuan U4):** Rekor *streak* ratusan hari langsung hangus ketika pengguna sakit atau berhalangan darurat.
4. **Interupsi Pop-up Promosi Berulang (Temuan U2):** Penawaran berlangganan *Super Duolingo* berulang di tengah sesi memicu rasa cemas dan terganggu.
5. **Kendala Teknis Audio *Listening* & Penumpukan *Cache* (Temuan U3 & U5):** Audio soal mendengarkan sesekali gagal bersuara serta penumpukan *cache* memperlambat aplikasi.

---

## 2. Tujuan Produk, Persona, & Indikator Keberhasilan (*KPIs*)

- **Tujuan Produk:** Menyediakan alur belajar mandiri yang adil tanpa pemutusan paksa, membekali pengguna dengan catatan tata bahasa sebelum/saat latihan, melindungi *streak* saat darurat, menghilangkan pop-up iklan di tengah sesi, dan menjaga keandalan audio/memori.
- **Target Persona:** Rizky Ramadhan (21 tahun, mahasiswa/pelajar mandiri, pengguna akun gratis harian yang ingin belajar konsisten tanpa biaya langganan).

| Aspek Pengukuran (*UX Metric*) | Kondisi Awal (*Baseline*) | Target Keberhasilan (*Goal*) |
|---|---|---|
| **Session Completion Rate** | Sesi berhenti saat baterai `0/5`. | Minimal **80%** pengguna melanjutkan sesi lewat pemulihan energi instan. |
| **Grammar Comprehension** | Pengguna menebak jawaban tanpa rumus. | Kesalahan berulang turun **40%** setelah membaca kartu tata bahasa. |
| **Streak Retention** | *Streak* padam seketika saat sakit. | Pemulihan aktivitas pasca-sakit naik hingga **90%**. |
| **Session Reliability** | Pop-up promosi & error audio mengganggu sesi. | **0** interupsi pop-up di tengah sesi & kegagalan audio `< 1%`. |

---

## 3. Pemetaan Kebutuhan (`UX-01` s.d. `UX-05`) & *User Stories* (`US-01` s.d. `US-05`)

| Kode | Prioritas MoSCoW | Kebutuhan Fungsional & *User Story* | Kriteria Penerimaan Inti |
|---|---|---|---|
| **UX-01 / US-01** | **Must-Have** | Pemulihan kuota energi instan (*Practice to Refill*) saat `0/5` tanpa menunggu berjam-jam. | Menyediakan tombol *Latihan Pulihkan Energi (+2)* sejajar dengan info langganan; kuis **3 soal** tanpa penalti menambah **+2 energi** dan kembali ke nomor soal terakhir. |
| **UX-02 / US-02** | **Must-Have** | *Scaffolding* catatan tata bahasa (*Grammar Notes*) pra-latihan & pembahasan salah edukatif. | Catatan tata bahasa dapat diakses sebelum latihan & di tengah soal; jawaban salah menampilkan penjelasan maksimal **2 kalimat** dan dicatat ke daftar kesalahan. |
| **UX-03 / US-03** | **Should-Have** | Mode Jeda Darurat / Sakit (*Streak Pause*) untuk membekukan *streak* sementara. | Pengguna dapat mengaktifkan jeda **1–3 hari** gratis tanpa mereset angka *streak* serta menampilkan status terjaga. |
| **UX-04 / US-04** | **Should-Have** | Navigasi bersih dari pop-up promosi berulang dengan transparansi status akun gratis. | **0 pop-up** di beranda atau tengah soal; promosi maksimal **1× di akhir sesi** dengan tombol tutup yang jelas serta penanda akun gratis. |
| **UX-05 / US-05** | **Maintenance** | Mitigasi soal audio *listening* bermasalah tanpa penalti & pemantauan *cache* `< 100 MB`. | Tersedia opsi ganti soal audio ke teks tanpa mengurangi energi serta pengelolaan/pembersihan *cache* di profil. |

---

## 4. Arsitektur Halaman & Struktur Proyek PHP (`Point 3.3`)

Proyek **`prd-only/`** dibangun menggunakan **PHP 8 + Database MySQL/PDO** (mendukung impor `database.sql` di phpMyAdmin/Laragon serta fallback otomatis SQLite bila server MySQL belum aktif) hanya berbekal dokumen PRD ini tanpa dokumen *UX Skill* maupun sistem desain terpisah:

- [`database.sql`](./database.sql) — Skema tabel MySQL (`users_state`, `units`, `lessons`, `questions`, `mistakes`, `streak_pauses`) beserta *seed data* kurikulum & status awal (`XP: 240`, `Streak: 124`, `Energi: 2/5`).
- [`config/database.php`](./config/database.php) — Koneksi PDO ke MySQL (`duofree_prd_only`) dengan inisialisasi otomatis.
- [`includes/prd_store.php`](./includes/prd_store.php) — Fungsi logika bisnis berbasis PRD (`UX-01`–`UX-05`).
- [`index.php`](./index.php) — Halaman beranda jalur unit & status energi/streak/akun gratis.
- [`grammar.php`](./grammar.php) — Halaman catatan tata bahasa & perbandingan pola kata kerja.
- [`lesson.php`](./lesson.php) — Halaman pengerjaan latihan soal, umpan balik benar/salah, dan mitigasi audio.
- [`refill.php`](./refill.php) — Halaman pemulihan energi 3 soal kilat & lanjut ke nomor soal terakhir.
- [`summary.php`](./summary.php) — Halaman ringkasan hasil akhir sesi & promo non-intrusif.
- [`pause.php`](./pause.php) — Halaman pengaturan jeda streak 1–3 hari.
- [`profile.php`](./profile.php) — Halaman manajemen *cache*, daftar kesalahan, & alat simulasi reset.

---

## 5. Cara Menjalankan Website PHP (`Point 3.4`)

1. **Di Komputer Lokal (Laragon / XAMPP):**
   - Impor [`database.sql`](./database.sql) ke phpMyAdmin (buat database `duofree_prd_only`), atau langsung jalankan server PHP tanpa konfigurasi DB tambahan (aplikasi akan otomatis membuat SQLite lokal di `database/prd_only.sqlite` jika MySQL belum menyala):
     ```bash
     php -S 127.0.0.1:8081 -t prd-only
     ```
   - Buka browser ke `http://127.0.0.1:8081/`.
2. **Hosting Live Online (InfinityFree / Tunneling):**
   - Unggah isi folder `prd-only/` ke `htdocs/` hosting PHP gratis, impor `database.sql` lewat phpMyAdmin, dan sesuaikan kredensial di `config/database.php` (atau pakai **Cloudflare Tunnel / Ngrok** dari Laragon untuk URL HTTPS instan).
