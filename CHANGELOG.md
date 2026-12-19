# Changelog — Rekayasa Interaksi (UX) Duolingo Akun Gratis

Catatan kronologis perubahan dokumen PRD, rancangan wireframe, dan prototipe interaktif untuk tugas praktikum Mata Kuliah Rekayasa Interaksi (UX) oleh **Uday Abdul Rozaq Wakid** (NIM: `202310370311272`).

---

## [2.2.2] - 2026-12-19
### Changed & Added
- Memperbarui [Worksheet13_UsabilityTesting.md](./Worksheet13_UsabilityTesting.md), `scripts/build_ws13_docx.mjs`, dan `202310370311272_UdayAbdulRozaqWakid_Worksheet13_UsabilityTesting.docx` dengan mempertahankan 3 tautan utama pengumpulan (live PHP *PRD Only*, live PHP *PRD + UX Skill*, dan folder Google Drive Bukti Kuesioner) beserta tautan repositori GitHub.
- Memasukkan rekapitulasi dan analisa hasil kuesioner Google Form nyata (`n = 5` mahasiswa: `NF`, `RT`, `Angga`, `MD`, `RA`) ke Worksheet 13 serta menyinkronkan seluruh berkas di [`pengujian-ux/`](./pengujian-ux) (`01_Kuesioner_Usability_DuoFree.md/.docx`, `02_Bukti_Penyebaran_Kuesioner/`, `03_Analisa_Hasil_Kuesioner.md/.docx`, dan `04_Analisa_UX_Tugas_Akhir.md`): skor kepuasan rata-rata **`4,40 / 5,00` (`88,0%`)** dan **`5 / 5` (`100%`)** responden memilih **Versi PRD + UX Skill**.
- Memperbarui `README.md`, `prd-only/README.md`, dan `prd-ux-skill/README.md` dengan tautan web live PHP serta Google Drive & Google Form, serta menyertakan perbaikan kompatibilitas MySQL shared hosting (`database.sql` & `config/database.php` di `prd-only/` dan `prd-ux-skill/`).

---

## [2.2.1] - 2026-12-19
### Changed
- Memindahkan **PRD v1.1 lengkap** langsung ke root [README.md](./README.md) serta melengkapi PRD penuh di `prd-only/README.md` dan `prd-ux-skill/README.md`.
- Menyalin seluruh dokumen spesifikasi wajib (`ACCEPTANCE-CRITERIA.md`, `AGENTS.md`, `DESIGN-SYSTEM.md`, `INTERACTION-SPEC.md`, `UX-SPEC.md`, dan `PERBANDINGAN-PRD-VS-UX-SKILL.md`) langsung ke **root repositori** agar langsung terlihat saat membuka URL utama GitHub.

---

## [2.2.0] - 2026-12-19
### Added
- Paket lengkap pengumpulan **Penilaian Akhir (Worksheet 13)**:
  - **[`prd-only/`](./prd-only):** Proyek mandiri **PRD Only** (PRD pada `README.md`, `CHANGELOG.md`, aplikasi PHP 8 + Database `database.sql` MySQL/SQLite, & `tests/smoke_test.php`).
  - **[`prd-ux-skill/`](./prd-ux-skill):** Proyek mandiri **PRD + UX Skill** (`README.md` PRD, `CHANGELOG.md`, `ACCEPTANCE-CRITERIA.md`, `AGENTS.md`, `DESIGN-SYSTEM.md`, `INTERACTION-SPEC.md`, `UX-SPEC.md`, `PERBANDINGAN-PRD-VS-UX-SKILL.md`, aplikasi PHP 8 + `database.sql` High-Fidelity Duolingo UX, & `tests/ux_acceptance_test.php`).
  - **[`pengujian-ux/`](./pengujian-ux):** Paket **Link Pengujian UX** (Kuesioner `01_Kuesioner_Usability_DuoFree.md/.docx`, folder bukti penyebaran `02_Bukti_Penyebaran_Kuesioner/`, template analisa kuesioner SUS `03_Analisa_Hasil_Kuesioner.md/.docx`, & analisa UX komprehensif `04_Analisa_UX_Tugas_Akhir.md`).
- Pembaruan [Worksheet13_UsabilityTesting.md](./Worksheet13_UsabilityTesting.md), `202310370311272_UdayAbdulRozaqWakid_Worksheet13_UsabilityTesting.docx`, dan [README.md](./README.md) agar memuat ketiga link wajib Penilaian Akhir.

---

## [2.1.0] - 2026-12-14
### Added
- Laporan lengkap **Worksheet 13 — Usability Testing** ([Worksheet13_UsabilityTesting.md](./Worksheet13_UsabilityTesting.md) & [202310370311272_UdayAbdulRozaqWakid_Worksheet13_UsabilityTesting.docx](./202310370311272_UdayAbdulRozaqWakid_Worksheet13_UsabilityTesting.docx)), skrip pembangun DOCX (`scripts/build_ws13_docx.mjs`), serta bukti uji (`usability_test_screenshots/`) dari 5 sesi *Blind Usability Walkthrough* (`U1–U5`).
- Pengujian regresi tambahan di `app/src/__tests__/prdAcceptance.test.ts` (total 6 tes Vitest).

### Fixed & Changed (Tindak Lanjut Temuan P1–P3 Worksheet 13)
- **P1 — Bahasa Produk Bebas Jargon:** Menghapus seluruh kode internal (`UX-01`–`UX-05`, `US-01`–`US-05`, `PRD v1.1`, `WS 12`) dan tanda markdown mentah (`*Moment of Truth*`) dari layar pelajar.
- **P1 — Mitigasi Audio 1-Klik & Status Suara:** Menambahkan status pemutaran audio dan tombol langsung **1-klik** *Audio bermasalah? Ganti langsung ke Soal Teks (Gratis)* di dalam kartu audio `LessonScreen.tsx`, serta reset sinkron antar-soal agar tidak terjadi kilas jawaban benar.
- **P1 — Discoverability Energi di Seluler:** Menambahkan banner pemulihan energi khusus layar HP (`< 960px`) di `HomeScreen.tsx` saat energi `< 5` dan penjelasan isi ulang gratis pada modal `5/5`.
- **P2 — Tata Letak & Konsistensi Interaksi:** Memindahkan `.toast-banner` ke bagian bawah layar (`pointer-events: none`) agar tidak menutupi pil header/progress bar, menambah tombol keluar (`✕`) di `RefillScreen.tsx`, menyeragamkan status `disabled` pada tombol `Periksa Jawaban`, mengganti tab `Catatan` → `Ulasan` dengan hitungan catatan aktif yang konsisten, menambah toast konfirmasi toggle suara, serta membuat copy **Mode Jeda Streak** netral untuk alasan sakit/ujian/keluarga.
- **P3 — Kurikulum & Mobile Wrapping:** Menampilkan urutan kronologis Bagian 1 → Bagian 2 (Aktif) → Bagian 3 dengan unit tuntas dapat diringkas, mengacak token *Word Bank*, mengubah copy ringkasan menjadi *Pelajaran diselesaikan*, serta mengizinkan *word-wrap* tombol di layar `<= 460px`.

---

## [2.0.0] - 2026-11-29
### Added
- Aplikasi Web / PWA penuh pada folder `app/` menggunakan **React + TypeScript + Vite** (`app/src/`, `app/public/`, serta hasil build siap GitHub Pages di `app/dist/`) yang mengimplementasikan seluruh fitur PRD `v1.1` (`UX-01` – `UX-05` & `US-01` – `US-05`) dengan tetap mempertahankan versi `PRD.md` pada `v1.1`.
- Persistensi status belajar di browser (`localStorage`), aset PWA (`manifest.webmanifest`, `icon.svg`, `sw.js`), modul suara Web Speech API + *fallback* Web Audio (`app/src/utils/audio.ts`), serta kurikula 3 unit belajar & Bank Catatan Kesalahan interaktif (`NotesBankScreen.tsx`).
- Rangkaian 5 unit test penerimaan PRD menggunakan Vitest (`app/src/__tests__/prdAcceptance.test.ts`).

### Changed
- Pembaruan `.gitignore` untuk mengabaikan `app/node_modules/` serta menjaga `app/dist/` ikut tersimpan untuk GitHub Pages.
- Pembaruan `README.md` dengan panduan instalasi, pengujian (`npm test`), build (`npm run build`), serta tautan aplikasi web `app/dist/`.

---

## [1.3.0] - 2026-11-23
### Added
- Berkas **SKILL** (`SKILL.md` di root repositori serta paket resmi Antigravity Workspace Skill di `.agents/skills/duolingo-ux-redesign/SKILL.md` dan `references/ux_checklist.md`) yang mendampingi `PRD.md` (`v1.1` tetap).

### Changed
- Pembaruan `README.md` untuk menonjolkan dokumentasi paket **PRD + SKILL + Change Log**.

---

## [1.2.0] - 2026-11-23
### Added
- Foto tampilan aplikasi high-fidelity bergaya Duolingo untuk seluruh 6 layar pada folder `prototype_screenshots/` (`app_01_screen1.png` s.d. `app_06_screen6.png`) dilengkapi mode `?showcase=s1..s6`.
- Penambahan 6 foto tampilan aplikasi berurutan ke dalam dokumen Worksheet 12 (`202310370311272_UdayAbdulRozaqWakid_Worksheet12_WireframePrototype.docx` dan `Worksheet12_WireframePrototype.md`) pada bagian Screen 1–6 (total 13 gambar PNG tertanam).
- Berkas `README.md`, `CHANGELOG.md`, dan `.gitignore` sebagai dokumentasi repositori bukti pendukung GitHub.

### Changed
- Pembaruan antarmuka `prototype/index.html` menjadi high-fidelity UI bergaya Duolingo asli (palet warna resmi, tombol 3D taktil, jalur belajar melengkung *stepping-stone*, ikon vektor SVG, maskot burung hantu SVG 5 ekspresi, serta *bottom feedback drawer* khas Duolingo).
- Sinkronisasi seluruh 7 gambar wireframe (`wireframes/00..06.png`) dan deskripsi komponen UI pada `PRD.md` serta `202310370311272_UdayAbdulRozaqWakid_PRD_DuolingoUX.docx` dengan tetap mempertahankan versi PRD **`v1.1`**.

---

## [1.1.0] - 2026-11-21
### Added
- Diagram *Screen Architecture Flow* 6 layar terhubung (`wireframes/00_screen_architecture_flow.png`).
- Enam rancangan wireframe teranotasi (`wireframes/01..06.png`) mencakup seluruh 7 item *Wireframe Checklist* (`Navigation`, `Hierarchy`, `CTA`, `Content`, `Feedback`, `Error state`, `Empty state`).
- Prototipe web interaktif 6 layar mandiri (`prototype/index.html`) lengkap dengan *Panel Presenter* dan skenario simulasi cepat.
- Dokumen Worksheet 12 versi awal dalam format `.docx` dan `.md`.

---

## [1.0.0] - 2026-11-14
### Added
- Penyusunan *Product Requirements Document* (PRD) awal (`v1.0` — Worksheet 8) berdasarkan observasi ulasan pengguna U1–U5 (Worksheet 5), Empathy Map & Persona Rizky Ramadhan (Worksheet 6), serta *User Journey Map* & *Moment of Truth* (Worksheet 7).
- Pemetaan 5 kebutuhan utama (`UX-01` s.d. `UX-05`), 5 *User Stories* (`US-01` s.d. `US-05`), *Success Metrics*, dan prioritas *MoSCoW*.
