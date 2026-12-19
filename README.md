# Rekayasa Interaksi (UX) — Redesain Pengalaman Belajar Duolingo (Akun Gratis)

Repositori bukti pendukung pengerjaan praktikum Mata Kuliah **Rekayasa Interaksi (UX)** yang mencakup *Product Requirements Document* (PRD), arsitektur layar, rancangan wireframe, tangkapan layar tampilan aplikasi, prototipe interaktif 6 layar, dan *Change Log* iterasi desain.

| Identitas | Keterangan |
|---|---|
| **Nama Mahasiswa** | Uday Abdul Rozaq Wakid |
| **NIM** | `202310370311272` |
| **Mata Kuliah** | Rekayasa Interaksi (UX) |
| **Persona Acuan** | Rizky Ramadhan (21 Tahun, Mahasiswa / Pelajar Mandiri Pengguna Akun Gratis) |
| **Studi Kasus** | Optimalisasi Gamifikasi, *Scaffolding* Tata Bahasa, & Kenyamanan Sesi Belajar Duolingo |

---

## Ringkasan Masalah & Solusi UX (`UX-01` – `UX-05`)

1. **UX-01 (*Must-Have*) — Pemulihan Energi Instan (*Practice to Refill*):** Mengatasi *Moment of Truth* saat kuota energi `0/5` melalui kuis kilat 3 soal (`+2` energi) dan langsung kembali ke nomor soal terakhir tanpa waktu tunggu berjam-jam.
2. **UX-02 (*Must-Have*) — *Scaffolding* Tata Bahasa:** Kartu *Grammar Notes* sebelum latihan (juga dapat dibuka di tengah soal lewat `? Tata Bahasa`) serta kotak koreksi otomatis maksimal 2 kalimat saat jawaban keliru.
3. **UX-03 (*Should-Have*) — Mode Jeda Darurat / Sakit (*Streak Pause*):** Perlindungan rekor *streak* harian hingga 3 hari pada kondisi darurat/sakit dengan perubahan visual indikator api menjadi perisai tenang (`🛡 Terjaga`).
4. **UX-04 (*Should-Have*) — Bebas Pop-up Promosi Berulang:** Nol pop-up di beranda maupun di tengah soal; lencana `Akun Gratis Aktif — Tanpa Biaya`; promosi *Super Duolingo* maksimal 1× di akhir sesi dengan tombol tutup `(✕)` langsung aktif.
5. **UX-05 (*Maintenance*) — Keandalan Audio & Manajemen Memori:** *Pre-check* kesiapan audio (`Audio siap diputar`), opsi `Audio bermasalah? Ganti soal` ke mode teks tanpa mengurangi energi, dan pembersihan *cache* lokal (`< 100 MB`).

---

## Arsitektur 6 Layar Terhubung

![Diagram Screen Architecture Flow](./wireframes/00_screen_architecture_flow.png)

- **Alur Utama:** `Screen 1 (Beranda & Bank Catatan)` → `Screen 2 (Catatan Tata Bahasa)` → `Screen 3 (Latihan Soal Interaktif)` → `Screen 4 (Pemulihan Energi Instan)` → `Screen 5 (Ringkasan Hasil Belajar)`
- **Alur Pendukung:** `Screen 1 / Screen 5` → `Screen 6 (Mode Jeda Darurat / Sakit)` → `Screen 1 (Status Streak Terjaga)`

---

## Daftar Berkas Utama (PRD + SKILL + Change Log)

- **[PRD.md](./PRD.md)** & **[202310370311272_UdayAbdulRozaqWakid_PRD_DuolingoUX.docx](./202310370311272_UdayAbdulRozaqWakid_PRD_DuolingoUX.docx)** — Dokumen PRD lengkap (`v1.1`) sesuai acuan Worksheet 8 & integrasi Worksheet 12.
- **[SKILL.md](./SKILL.md)** & **[.agents/skills/duolingo-ux-redesign/SKILL.md](./.agents/skills/duolingo-ux-redesign/SKILL.md)** — Paket *Antigravity Agent Skill* & panduan operasional (*UX Guardrails*, token desain Duolingo, alur build/verifikasi, serta [referensi checklist](./.agents/skills/duolingo-ux-redesign/references/ux_checklist.md)).
- **[Worksheet12_WireframePrototype.md](./Worksheet12_WireframePrototype.md)** & **[202310370311272_UdayAbdulRozaqWakid_Worksheet12_WireframePrototype.docx](./202310370311272_UdayAbdulRozaqWakid_Worksheet12_WireframePrototype.docx)** — Laporan lengkap Worksheet 12 siap unggah ke Google Docs (memuat diagram alur, 7 wireframe, dan 6 foto tampilan aplikasi Screen 1–6).
- **[Worksheet13_UsabilityTesting.md](./Worksheet13_UsabilityTesting.md)** & **[202310370311272_UdayAbdulRozaqWakid_Worksheet13_UsabilityTesting.docx](./202310370311272_UdayAbdulRozaqWakid_Worksheet13_UsabilityTesting.docx)** — Laporan lengkap Worksheet 13 (*Usability Testing*) berisi skenario tugas, tabel observasi `U1–U5`, *think-aloud notes*, prioritas masalah (`P1–P3`), rekomendasi, & foto bukti uji (`usability_test_screenshots/`).
- **[prd-only/](./prd-only)** — **Link Github Project PRD (`3.1`–`3.4`):** PRD di `README.md`, `CHANGELOG.md`, proyek PHP 8 + `database.sql` (MySQL/SQLite), & panduan website live.
- **[prd-ux-skill/](./prd-ux-skill)** — **Link Github Project PRD+UX Skill (`4.1`–`4.10`):** PRD di `README.md`, `CHANGELOG.md`, `ACCEPTANCE-CRITERIA.md`, `AGENTS.md`, `DESIGN-SYSTEM.md`, `INTERACTION-SPEC.md`, `UX-SPEC.md`, proyek PHP 8 + `database.sql` High-Fidelity, & perbandingan `PERBANDINGAN-PRD-VS-UX-SKILL.md`.
- **[pengujian-ux/](./pengujian-ux)** — **Link Pengujian UX (`5.1`–`5.4`):** Instrumen kuesioner (SUS + UX-01..05), folder bukti penyebaran, template analisa hasil kuesioner, & analisa UX tugas akhir.
- **[CHANGELOG.md](./CHANGELOG.md)** — Catatan kronologis perkembangan dan revisi desain (`v1.0.0` → `v2.2.0`).
- **[app/](./app)** — **Aplikasi Web / PWA Penuh (`DuoFree`)** berbasis React + TypeScript + Vite yang mengimplementasikan seluruh spesifikasi `PRD.md` (`v1.1`) dengan persistensi `localStorage` dan siap dijalankan secara lokal maupun online.
- **[prototype/index.html](./prototype/index.html)** — Prototipe web interaktif 6 layar bergaya UI Duolingo lengkap dengan *Panel Presenter* dan tombol simulasi cepat.
- **[wireframes/](./wireframes)** — 7 gambar wireframe low/mid-fidelity beranotasi (`00` s.d. `06`).
- **[prototype_screenshots/](./prototype_screenshots)** — 6 foto tangkapan layar antarmuka aplikasi high-fidelity (`app_01_screen1.png` s.d. `app_06_screen6.png`).

---

## Aplikasi Web / PWA (`app/`)

Aplikasi web responsif (tata letak 3 kolom desktop ala Duolingo Web dan tata letak aplikasi seluler + dukungan PWA `manifest.webmanifest` & `sw.js`) yang dibangun langsung dari spesifikasi **PRD `v1.1`** (`UX-01` – `UX-05` & `US-01` – `US-05`):

- **Alur Belajar & Kurikulum Multi-Unit:** 3 Unit Bahasa Inggris interaktif (Sapaan & Subjek Dasar, *Simple Present Tense*, Aktivitas Harian & Frekuensi) dengan pelacakan progres terpisah per pelajaran.
- **UX-01 Pemulihan Energi Instan:** Kuota 5 energi dengan *countdown timer* regenerasi dan kuis kilat *Practice to Refill* (3 soal untuk `+2` energi, kembali ke nomor soal terakhir tanpa reset progres).
- **UX-02 *Scaffolding* Tata Bahasa:** Halaman *Grammar Notes* terstruktur (dapat diakses dari kartu unit maupun tombol `? Tata Bahasa` saat latihan) serta koreksi otomatis ringkas maksimal 2 kalimat.
- **UX-03 Mode Jeda Darurat / Sakit:** Perlindungan *streak* 1–3 hari yang mengubah indikator api menjadi perisai tenang (`Terjaga`).
- **UX-04 Kebijakan Nol Pop-up Iklan:** Lencana `Akun Gratis Aktif — Tanpa Biaya`, bebas interupsi di beranda & tengah soal, serta promosi *Super Duolingo* maksimal 1× di layar ringkasan hasil dengan tombol `(✕)` langsung aktif.
- **UX-05 Keandalan Audio & Manajemen Memori:** Audio Web Speech API + *fallback* Web Audio API, tombol `Audio bermasalah? Ganti soal` (tanpa potongan energi), pemeliharaan *Bank Catatan Kesalahan* dengan latihan ulang kesalahan, serta pembersihan *cache* lokal (`< 100 MB`).

### Cara Menjalankan Aplikasi (`app/`)

1. **Mode Pengembangan Lokal (Vite):**
   ```bash
   cd app
   npm install
   npm run dev
   ```
2. **Menjalankan Uji Penerimaan PRD & Build Produksi:**
   ```bash
   npm test
   npm run build
   ```
3. **Secara Online (GitHub Pages):** Buka `https://dayywkd.github.io/Rekayasa-Interaksi/` (otomatis mengarahkan ke `./app/dist/`) atau langsung ke `https://dayywkd.github.io/Rekayasa-Interaksi/app/dist/`.

---

## Cara Menjalankan Prototipe Statis

1. **Secara Lokal:** Buka berkas `prototype/index.html` langsung di browser (mandiri tanpa instalasi atau koneksi internet).
2. **Secara Online (GitHub Pages):** Aktifkan **Settings → Pages → Branch: `main` / `(root)`** pada repositori ini, lalu buka `https://dayywkd.github.io/Rekayasa-Interaksi/prototype/`.
