# Changelog — Project PRD + UX Skill (`prd-ux-skill/`)

Catatan kronologis penyusunan spesifikasi UX Skill, implementasi aplikasi **PHP 8 + Database MySQL/PDO**, dan iterasi perbaikan pasca-*Usability Testing* (Worksheet 13).

---

## [2.1.0] - 2026-12-19
### Added
- Paket lengkap 6 dokumen spesifikasi **PRD + UX Skill**: [ACCEPTANCE-CRITERIA.md](./ACCEPTANCE-CRITERIA.md), [AGENTS.md](./AGENTS.md), [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md), [INTERACTION-SPEC.md](./INTERACTION-SPEC.md), [UX-SPEC.md](./UX-SPEC.md), dan [PERBANDINGAN-PRD-VS-UX-SKILL.md](./PERBANDINGAN-PRD-VS-UX-SKILL.md).
- Implementasi penuh aplikasi web **PHP 8 + Database MySQL/PDO (`database.sql`)** berbasis *Design System* Duolingo High-Fidelity (`index.php`, `grammar.php`, `lesson.php`, `refill.php`, `summary.php`, `notes.php`, `pause.php`, `profile.php`, `assets/css/duolingo.css`, `assets/js/ux.js`).
- Rangkaian pengujian otomatis berbasis PHP CLI (`tests/ux_acceptance_test.php`) yang memverifikasi seluruh skenario `US-01`–`US-05` dan perbaikan P1–P3 Worksheet 13.

### Fixed & Changed (Iterasi Pasca-Usability Testing Worksheet 13)
- Menghapus seluruh istilah developer (`UX-0x`, `US-0x`, `PRD & WS 12`) dari antarmuka pengguna pelajar.
- Menyederhanakan pergantian soal audio bermasalah menjadi **1 klik** langsung di kartu audio (`lesson.php`).
- Menambahkan banner isi ulang energi cepat pada viewport seluler (`< 960px`) saat energi `< 5`.
- Memindahkan toast notifikasi ke bagian bawah layar, menambah tombol batal (`✕`) di layar `refill.php`, menonaktifkan tombol `Periksa Jawaban` sebelum opsi dipilih, menyelaraskan label tab `Ulasan` + hitungan catatan aktif, serta menyesuaikan teks *Mode Jeda Streak* untuk alasan sakit, ujian, maupun urusan keluarga.

---

## [1.1.0] - 2026-11-23
### Added
- Integrasi `PRD v1.1` dengan rancangan 6 layar Worksheet 12 dan panduan awal `SKILL.md`.
