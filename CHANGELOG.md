# Changelog — Rekayasa Interaksi (UX) Duolingo Akun Gratis

Catatan kronologis perubahan dokumen PRD, rancangan wireframe, dan prototipe interaktif untuk tugas praktikum Mata Kuliah Rekayasa Interaksi (UX) oleh **Uday Abdul Rozaq Wakid** (NIM: `202310370311272`).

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
