# Changelog — Project PRD Only (`prd-only/`)

Catatan perubahan implementasi **DuoFree (Versi PRD Only)** menggunakan PHP + Database berdasarkan [README.md](./README.md) (`PRD v1.1`).

---

## [1.1.1] - 2026-12-19
### Fixed & Updated
- Memperbaiki kompatibilitas MySQL shared hosting (InfinityFree): menghapus `CREATE DATABASE` / `USE` dari `database.sql` (mengatasi error `#1044`) serta memperbarui `config/database.php` agar mengeksekusi DDL per-statement, mengecek tabel `user_state`, dan menampilkan diagnostik koneksi yang jelas.
- Memperbarui tautan website live ke `https://duofree.infinityfreeapp.com/prd-only/` pada [README.md](./README.md).

---

## [1.1.0] - 2026-12-19
### Added
- Implementasi aplikasi web fungsional berbasis **PHP 8 + Database MySQL/PDO (`database.sql`)** yang menerjemahkan langsung seluruh kebutuhan `UX-01` s.d. `UX-05` dari PRD di `README.md` (`index.php`, `grammar.php`, `lesson.php`, `refill.php`, `summary.php`, `pause.php`, `profile.php`).
- Pengujian otomatis berbasis PHP CLI (`tests/smoke_test.php`) untuk memverifikasi integritas database, pengurangan/pemulihan energi, catatan kesalahan, dan mode jeda streak.

---

## [1.0.0] - 2026-11-14
### Added
- Dokumen **Product Requirements Document (`PRD`)** awal hasil Worksheet 8 (`UX-01`–`UX-05`, `US-01`–`US-05`, prioritas MoSCoW, & alur 6 layar dasar).
