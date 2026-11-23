# TUGAS WORKSHEET 12 — WIREFRAME AND PROTOTYPE
**Merancang Tampilan Antarmuka dan Prototipe Interaktif**
**Mata Kuliah:** Rekayasa Interaksi (UX) | **Studi Kasus:** Redesain Pengalaman Belajar Duolingo (Segmen Akun Gratis)

---

## 5. Worksheet Mahasiswa

### Informasi Mahasiswa
- **Nama:** Uday Abdul Rozaq Wakid
- **NIM:** 202310370311272
- **Tanggal Analisis:** 21 November 2026
- **Persona & Kasus Acuan:** Rizky Ramadhan (21 Tahun, Mahasiswa / Pelajar Mandiri Pengguna Akun Gratis) — Mengacu pada PRD Worksheet 8
- **Berkas Bukti Pendukung:**
  - Repositori GitHub Bukti Pendukung & *Change Log*: https://github.com/dayywkd/Rekayasa-Interaksi
  - Dokumen PRD Worksheet 8 (`v1.1`): [PRD.md](./PRD.md) & [202310370311272_UdayAbdulRozaqWakid_PRD_DuolingoUX.docx](./202310370311272_UdayAbdulRozaqWakid_PRD_DuolingoUX.docx)
  - 7 Gambar Wireframe & Diagram Alur Layar (`wireframes/*.png`)
  - 6 Foto Tampilan Aplikasi High-Fidelity (`prototype_screenshots/*.png`)
  - Prototipe Web Interaktif 6 Layar (`prototype/index.html`)
  - Dokumen Siap Google Docs: [202310370311272_UdayAbdulRozaqWakid_Worksheet12_WireframePrototype.docx](./202310370311272_UdayAbdulRozaqWakid_Worksheet12_WireframePrototype.docx)

---

## Ringkasan Fitur Utama & Pemetaan Kebutuhan Pengguna (Worksheet 8)

Aktivitas utama yang dirancang pada Worksheet 12 adalah **Alur Sesi Belajar Mandiri Bebas Hambatan untuk Pengguna Akun Gratis**, yang menyatukan persiapan tata bahasa (*scaffolding*), pengerjaan soal interaktif dengan umpan balik korektif & mitigasi gangguan audio, penyelesaian titik kegagalan kritis (*Moment of Truth*) melalui pemulihan energi instan (*Practice to Refill*), penutupan sesi bebas interupsi iklan, dan perlindungan konsistensi belajar saat sakit.

| Kode & Prioritas (WS 8) | Kebutuhan UX & User Story | Layar Terkait | Implementasi pada Wireframe & Prototipe |
|---|---|---|---|
| **UX-01 / US-01** *(Must-Have)* | Pemulihan kuota energi instan lewat latihan singkat tanpa menunggu berjam-jam. | Screen 3 → Screen 4 (4A & 4B) | Empty Energy State (`0/5`), timer transparan, tombol sejajar **Latihan Pulihkan Energi (+2)** berisi 3 soal kilat lalu kembali ke soal terakhir. |
| **UX-02 / US-02** *(Must-Have)* | Ringkasan tata bahasa pra-latihan & pembahasan edukatif saat salah. | Screen 1 → Screen 2 → Screen 3 | Tombol **Baca Catatan Tata Bahasa** di banner Unit 4 dan **? Tata Bahasa** di dalam soal; *bottom feedback drawer* berisi kotak koreksi salah maks. 2 kalimat. |
| **UX-03 / US-03** *(Should-Have)* | Perlindungan rekor *streak* saat kondisi darurat/sakit tanpa rasa cemas. | Screen 1 / Screen 5 → Screen 6 | Menu **Mode Jeda Darurat / Sakit** berdurasi 1–3 hari dengan alasan opsional; ikon api (`🔥`) berubah tenang menjadi perisai biru (`🛡 Terjaga`). |
| **UX-04 / US-04** *(Should-Have)* | Navigasi bersih dari pop-up promosi berulang & transparansi akun gratis. | Screen 1 & Screen 5 | Nol pop-up saat membuka aplikasi atau di tengah soal; lencana **Akun Gratis Aktif — Tanpa Biaya**; promosi Super maksimal 1× akhir sesi dengan tombol `(✕)` jelas. |
| **UX-05 / US-05** *(Maintenance)* | Keandalan audio *listening* tanpa penalti & manajemen cache aplikasi. | Screen 1 (Profil), Screen 2, Screen 3 | Indikator **Audio siap diputar**, tombol putar normal & lambat, opsi **Audio bermasalah? Ganti soal** tanpa potong energi, serta tombol **Bersihkan Cache Lokal**. |

---

## A. Screen Architecture Flow

- **Screen 1:** **Beranda Jalur Belajar & Tab Catatan *(Start Screen)*** — Menampilkan top bar SVG (Inggris, Streak `124`, Energi `1/5` + timer), lencana *Akun Gratis Aktif — Tanpa Biaya*, Banner Unit 4 dengan tombol *Baca Catatan Tata Bahasa* (→ Screen 2), jalur belajar melengkung *stepping-stone* dengan node `MULAI` (→ Screen 3), serta Bottom Nav 4 tab (`Belajar`, `Catatan` [*Empty State*], `Jeda`, `Profil`).
- **Screen 2:** **Kartu Catatan Tata Bahasa / Grammar Notes *(Action / Scaffolding Screen)*** — Menampilkan rumus *Simple Present Tense* + maskot berkacamata, perbandingan subjek 2 kolom warna (`I/You/We/They` vs `He/She/It`), 2 contoh kalimat dengan tombol audio siap putar, tips anti-keliru, dan tombol CTA kontekstual ke Screen 3 atau kembali ke soal aktif.
- **Screen 3:** **Layar Latihan Soal Interaktif *(Task Screen)*** — Menyajikan 5 soal interaktif dengan progress bar hijau, tombol `? Tata Bahasa` (ke Screen 2 tanpa reset progres), pemutar audio *Listening* + tautan *Audio bermasalah? Ganti soal* (*Error State Audio*), serta *bottom feedback drawer* khas Duolingo berisi kotak koreksi maksimal 2 kalimat saat jawaban salah (*Error State Jawaban*).
- **Screen 4:** **Layar Pemulihan Energi Instan / Practice to Refill *(Recovery Screen — Moment of Truth)*** — Muncul saat energi habis (`0/5`): menampilkan maskot penyemangat, *Empty Energy State*, hitung mundur regenerasi transparan, tombol sejajar *Latihan Pulihkan Energi (+2)*, kuis kilat 3 soal tanpa penalti, *Feedback State* `+2 Energi Berhasil Terisi!`, dan tombol kembali tepat ke nomor soal terakhir di Screen 3.
- **Screen 5:** **Layar Ringkasan Hasil Belajar *(Result Screen)*** — Menampilkan maskot perayaan tuntas, 3 kartu statistik warna (`Total XP +25`, `Akurasi %`, `Streak terbaru`), ringkasan pola tata bahasa, kartu promosi *Super Duolingo* bergradien ungu maksimal 1× akhir sesi dengan tombol `(✕ Tutup)` jelas sejak detik pertama, lencana Akun Gratis, akses cepat ke Screen 6, dan tombol Kembali ke Beranda (Screen 1).
- **Screen 6 (Layar Pendukung):** **Pengaturan Mode Jeda Darurat / Sakit *(Support Screen — Streak Pause)*** — Diakses dari ikon Streak pada Screen 1 maupun tombol cepat pada Screen 5; menyediakan pemilih durasi 1–3 hari, alasan opsional, serta *Feedback State* tenang `"Streak Terjaga — Mode Jeda Aktif"`.

![Diagram Screen Architecture Flow](./wireframes/00_screen_architecture_flow.png)

---

## B. Wireframe Checklist

- [x] **Navigation** — Bottom Navigation Bar konsisten 4 tab di Screen 1 & 6 (`Belajar`, `Catatan`, `Jeda`, `Profil`); tombol kembali kontekstual di Screen 2 & 6; progress bar dan tombol `? Tata Bahasa` di Screen 3; alur balik tepat ke soal terakhir dari Screen 4 ke Screen 3.
- [x] **Hierarchy** — Penempatan Banner Unit 4 & jalur belajar *stepping-stone* (node `MULAI`) sebagai fokus Screen 1; urutan *top-down* Rumus → Perbandingan 2 Kolom → Contoh → CTA di Screen 2; penonjolan *bottom feedback drawer* saat salah di Screen 3; posisi paling menonjol untuk tombol *Latihan Pulihkan Energi* di Screen 4.
- [x] **CTA** — Label tombol aksi konsisten: *Baca Catatan Tata Bahasa*, *MULAI*, *Saya Paham — Mulai Latihan*, *Periksa Jawaban*, *Latihan Pulihkan Energi (+2)*, *Lanjutkan Soal X/5*, *✕ Tutup*, dan *Aktifkan Mode Jeda*.
- [x] **Content** — Lencana *Akun Gratis Aktif — Tanpa Biaya*, kartu perbandingan aturan kata kerja 2 kolom, 2 contoh kalimat + terjemahan, hitung mundur energi (`03:45:12`), serta 3 kartu statistik XP, akurasi, dan streak.
- [x] **Feedback** — Indikator *Audio siap diputar* & gelombang suara (Screen 2 & 3), *bottom drawer* hijau *Luar biasa! Jawaban Benar* (Screen 3), konfirmasi *+2 Energi Berhasil Terisi* (Screen 4B), maskot & banner pencapaian tuntas (Screen 5), dan status perisai tenang *Streak Terjaga* (Screen 6B).
- [x] **Error state** — (1) *Bottom drawer* merah *Error State Jawaban Salah* dengan kotak koreksi maksimal 2 kalimat (Screen 3B); (2) *Error State Audio Gagal Dimuat* dengan opsi *Ganti ke Soal Teks (Tanpa Potong Energi)* (Screen 3C); (3) validasi kuning saat menekan *Periksa Jawaban* sebelum memilih opsi.
- [x] **Empty state** — (1) *Empty State Bank Catatan* pada Screen 1B (*"Belum Ada Kesalahan Tercatat"* + maskot kaca pembesar + 2 CTA pemandu); (2) *Empty Energy State* saat energi `0/5` pada Screen 4A disertai solusi pemulihan instan.

---

## Rancangan Wireframe, Foto Tampilan Aplikasi, & Penjelasan Setiap Layar

### 1. Screen 1 — Beranda Jalur Belajar & Tab Catatan (Start Screen)
![Screen 1 Wireframe](./wireframes/01_screen1_beranda_dan_empty_state.png)
![Screen 1 App UI](./prototype_screenshots/app_01_screen1.png)
- **Tujuan:** Titik masuk utama bergaya Duolingo yang tenang tanpa iklan pop-up serta pusat navigasi ke materi tata bahasa, latihan jalur belajar, bank catatan, dan jeda streak.
- **Komponen:** Top bar SVG (bendera Inggris, ikon Streak `124`, indikator Energi `1/5` + timer), lencana *Akun Gratis Aktif — Tanpa Biaya*, Banner Unit 4 (`Baca Catatan Tata Bahasa`), jalur belajar melengkung *stepping-stone* (`Pelajaran 1 ✓ → Pelajaran 2 MULAI + maskot → Pelajaran 3 🔒 → Trofi 🏆`), Bottom Navigation (`Belajar`, `Catatan`, `Jeda`, `Profil`), serta *Empty State* Bank Catatan pada Screen 1B.
- **Hubungan UX:** Memenuhi **UX-04** (nol pop-up), **UX-02** (akses tata bahasa di banner unit), **UX-03** (akses cepat jeda streak), dan **UX-05** (info pemantauan cache di tab Profil).

### 2. Screen 2 — Kartu Catatan Tata Bahasa / Grammar Notes (Action Screen)
![Screen 2 Wireframe](./wireframes/02_screen2_catatan_tata_bahasa.png)
![Screen 2 App UI](./prototype_screenshots/app_02_screen2.png)
- **Tujuan:** Memberi pemahaman pola kalimat secara visual sebelum evaluasi soal agar pengguna tidak sekadar menebak jawaban.
- **Komponen:** Tombol kembali kontekstual, kartu rumus inti + maskot berkacamata, perbandingan aturan subjek 2 kolom warna (`I/You/We/They` vs `He/She/It`), 2 contoh kalimat dengan badge *Audio siap* + tombol `🔊 Putar`, kotak tips anti-keliru, dan sticky CTA 3D (`Saya Paham — Mulai Latihan` atau `Kembali ke Soal X/5`).
- **Hubungan UX:** Memenuhi **UX-02 & US-02** (*Grammar Notes* sebelum latihan & dapat dibuka kapan saja di tengah sesi).

### 3. Screen 3 — Layar Latihan Soal Interaktif & Error States (Task Screen)
![Screen 3 Wireframe](./wireframes/03_screen3_latihan_soal_dan_error_state.png)
![Screen 3 App UI](./prototype_screenshots/app_03_screen3.png)
- **Tujuan:** Menjalankan latihan 5 soal bergaya Duolingo dengan umpan balik korektif edukatif serta perlindungan teknis audio.
- **Komponen:** Progress bar hijau `1/5–5/5`, pil biru `? Tata Bahasa` (buka Screen 2 tanpa mereset soal), pemutar audio *Listening* (`Putar Audio` / `Lambat` / `Audio siap diputar`), tautan `⚠ Audio bermasalah? Ganti soal`, *bottom drawer* merah koreksi salah 2 kalimat (3B), dan panel mitigasi audio gagal tanpa pemotongan energi (3C).
- **Hubungan UX:** Memenuhi **UX-02** (pembahasan kesalahan 2 kalimat) dan **UX-05** (ganti soal teks tanpa penalti energi saat audio bermasalah).

### 4. Screen 4 — Layar Pemulihan Energi Instan / Practice to Refill (Recovery Screen)
![Screen 4 Wireframe](./wireframes/04_screen4_pemulihan_energi_instan.png)
![Screen 4 App UI](./prototype_screenshots/app_04_screen4.png)
- **Tujuan:** Menangani *Moment of Truth* ketika kuota energi `0/5` agar pengguna gratis dapat melanjutkan sesi tanpa menunggu berjam-jam.
- **Komponen:** **4A** *Empty Energy State* `0/5` + maskot penyemangat, timer regenerasi transparan (`03:45:12`), kepastian progres tersimpan, opsi sejajar (`Latihan Pulihkan Energi (+2)`, `Info Super Duolingo`, `Kembali ke Beranda`). **4B** Kuis kilat 3 soal (`1/3–3/3`), *Feedback State* `+2 Energi Berhasil Terisi!`, dan CTA `Lanjutkan Soal 3/5`.
- **Hubungan UX:** Memenuhi prioritas utama **UX-01 & US-01**.

### 5. Screen 5 — Layar Ringkasan Hasil Belajar (Result Screen)
![Screen 5 Wireframe](./wireframes/05_screen5_ringkasan_hasil_belajar.png)
![Screen 5 App UI](./prototype_screenshots/app_05_screen5.png)
- **Tujuan:** Menutup sesi dengan kepuasan pencapaian, ringkasan materi, serta penawaran langganan yang sopan dan mudah ditutup.
- **Komponen:** Maskot perayaan + `Pelajaran Unit 4 Tuntas!`, 3 kartu statistik berwarna (`Total XP +25`, `Akurasi`, `Streak`), ringkasan pola tata bahasa, kartu promosi *Super Duolingo* bergradien ungu maksimal 1× di akhir sesi dengan tombol `[✕ Tutup]` jelas sejak detik pertama, lencana *Akun Gratis Aktif — Tanpa Biaya*, akses `Atur Mode Jeda Sakit`, dan CTA `Kembali ke Beranda`.
- **Hubungan UX:** Memenuhi **UX-04 & US-04** serta terhubung ke **UX-03**.

### 6. Screen 6 — Pengaturan Mode Jeda Darurat / Sakit (Support Screen)
![Screen 6 Wireframe](./wireframes/06_screen6_mode_jeda_darurat_streak.png)
![Screen 6 App UI](./prototype_screenshots/app_06_screen6.png)
- **Tujuan:** Melindungi rekor konsistensi belajar jangka panjang saat sakit atau darurat secara manusiawi tanpa stres psikologis.
- **Komponen:** Kartu empatik bermaskot perisai, pemilih durasi `1 / 2 / 3 Hari`, pilihan alasan opsional bernomor 1–3, Primary CTA `Aktifkan Mode Jeda`, serta *Feedback State* biru tenang `Streak Terjaga — Mode Jeda Aktif` (6B) yang mengubah indikator api (`🔥`) menjadi perisai (`🛡 Terjaga`).
- **Hubungan UX:** Memenuhi **UX-03 & US-03**.

---

## C. Prototype Interactivity Link

- **Flow Utama:** `Start Screen (Screen 1: Beranda Jalur Belajar)` -> `Action (Screen 2: Kartu Catatan Tata Bahasa)` -> `Task Screen (Screen 3: Layar Latihan Soal Interaktif -> Screen 4: Pemulihan Energi Instan)` -> `Result Screen (Screen 5: Ringkasan Hasil Belajar)`
- **Support Flow:** `Screen 1 (Ikon Streak / Tab Jeda) / Screen 5 (Atur Mode Jeda)` -> `Action (Pilih Durasi 1–3 Hari & Alasan)` -> `Screen 6 (Mode Jeda Darurat / Sakit Aktif)` -> `Screen 1 (Indikator Streak Terjaga)`
- **Repositori GitHub & Change Log:** https://github.com/dayywkd/Rekayasa-Interaksi
- **Link Prototipe Publik (GitHub Pages):** https://dayywkd.github.io/Rekayasa-Interaksi/prototype/ *(aktifkan di Settings → Pages → Branch: `main` / `(root)`)*
- **File Prototipe Interaktif:** [prototype/index.html](./prototype/index.html)
