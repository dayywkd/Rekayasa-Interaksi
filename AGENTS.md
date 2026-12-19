# AGENTS.md — Panduan Agent & Developer (`prd-ux-skill/`)

Dokumen ini menjadi instruksi operasional wajib bagi developer maupun AI coding agent ketika memodifikasi, membangun, atau memverifikasi aplikasi **DuoFree (PRD + UX Skill)** berbasis PHP + MySQL/SQLite.

---

## 1. Hierarki Source of Truth

1. **[README.md](./README.md) (PRD v1.1):** Menetapkan *What & Why* (latar belakang masalah, persona *Rizky Ramadhan*, KPI, dan ruang lingkup).
2. **[UX-SPEC.md](./UX-SPEC.md):** Mengunci perilaku psikologis pengguna, batasan anti-dark-pattern, dan nada bahasa (*microcopy*).
3. **[INTERACTION-SPEC.md](./INTERACTION-SPEC.md):** Mengunci transisi 6 layar, mekanik *resume* soal terakhir, dan alur mitigasi error 1-klik.
4. **[DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md):** Mengunci warna token Duolingo, tipografi, dimensi tombol 3D, layout grid 3 kolom / mobile bar, dan SVG maskot.
5. **[ACCEPTANCE-CRITERIA.md](./ACCEPTANCE-CRITERIA.md):** Mengunci seluruh skenario uji yang wajib lulus sebelum perubahan dianggap selesai.

---

## 2. Guardrails Wajib Saat Menulis Kode

- **Dilarang Membocorkan Kode Internal ke UI:** Jangan menampilkan teks `UX-01`, `US-01`, `PRD`, atau sintaks markdown mentah (`*...*`) di elemen antarmuka yang dilihat pengguna akhir.
- **Dilarang Mengurangi Energi di Kuis Pemulihan & Fallback Audio:** Fungsi pemulihan energi (`refill.php`) dan penggantian soal audio (`lesson.php?action=replace_audio`) **tidak boleh** memotong `battery`.
- **Pertahankan Konteks Soal Aktif (`active_q_index`):** Pindah ke `grammar.php` (`origin=lesson`) atau `refill.php` (`battery == 0`) **tidak boleh** mereset nomor soal yang sedang dikerjakan.
- **Keamanan & Database PHP:** Gunakan `PDO` dengan *prepared statements* (`?` atau named params) untuk seluruh query ke tabel `user_state`, `units`, `lessons`, `questions`, `mistakes`, dan `streak_pauses`; sanitasi semua output HTML dengan `uxEsc()` (`htmlspecialchars(..., ENT_QUOTES, 'UTF-8')`).
- **Konsistensi Bahasa Indonesia:** Seluruh teks UI, pesan umpan balik, validasi, dan status indikator ditulis dalam Bahasa Indonesia yang alami dan suportif.

---

## 3. Verification Gates Sebelum Commit

1. Periksa sintaks seluruh file PHP:
   ```bash
   php -l prd-ux-skill/index.php
   ```
   (jalurkan pengecekan rekursif ke seluruh `*.php` di `prd-ux-skill/`).
2. Jalankan seluruh uji penerimaan otomatis (`US-01`–`US-05` + regresi Worksheet 13):
   ```bash
   php prd-ux-skill/tests/ux_acceptance_test.php
   ```
3. Pastikan file [`PERBANDINGAN-PRD-VS-UX-SKILL.md`](./PERBANDINGAN-PRD-VS-UX-SKILL.md) dan [`CHANGELOG.md`](./CHANGELOG.md) diperbarui bila ada perubahan desain/fitur.
