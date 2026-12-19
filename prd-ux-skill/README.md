# PRODUCT REQUIREMENTS DOCUMENT (PRD) — DuoFree (Project PRD + UX Skill)
## Optimalisasi Pengalaman Pengguna (UX) Duolingo — Segmen Akun Gratis
*Redesain Mekanika Gamifikasi, Scaffolding Tata Bahasa, & Desain High-Fidelity Bebas Hambatan*

---

## Informasi Proyek & Indeks Spesifikasi (`Point 4.1 – 4.10`)

| Atribut | Keterangan |
|---|---|
| **Judul Produk / Fitur** | Redesain Mekanika Gamifikasi, Scaffolding Tata Bahasa, dan Kenyamanan Sesi Belajar Duolingo (Segmen Akun Gratis) |
| **Versi Dokumen PRD** | **v1.1** + **UX Skill v2.2.1** *(Tervalidasi & Diperbaiki via Blind Usability Test Worksheet 13)* |
| **Penyusun** | Uday Abdul Rozaq Wakid (`NIM: 202310370311272`) |
| **Mata Kuliah** | Rekayasa Interaksi (UX) — Penilaian Akhir |
| **Persona Acuan** | Rizky Ramadhan (21 Tahun, Mahasiswa / Pelajar Mandiri Pengguna Akun Gratis) |
| **Link Website (`4.9`)** | **Online PHP Hosting (InfinityFree):** https://duofree.infinityfreeapp.com/prd-ux-skill/index.php · Demo Live: https://dayywkd.github.io/Rekayasa-Interaksi/ · Lokal PHP+SQL: `php -S 127.0.0.1:8082 -t prd-ux-skill` |

### Berkas Wajib (`Point 4.1 – 4.10`)
- **[README.md](./README.md) (`4.1`)** — PRD lengkap (`v1.1`) dalam bentuk `README.md`.
- **[CHANGELOG.md](./CHANGELOG.md) (`4.2`)** — Riwayat perubahan proyek.
- **[ACCEPTANCE-CRITERIA.md](./ACCEPTANCE-CRITERIA.md) (`4.3`)** — Kriteria penerimaan `US-01`–`US-05` & regresi P1–P3.
- **[AGENTS.md](./AGENTS.md) (`4.4`)** — Instruksi kerja & *UX Guardrails*.
- **[DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md) (`4.5`)** — Token desain Duolingo, komponen 3D, & grid responsif.
- **[INTERACTION-SPEC.md](./INTERACTION-SPEC.md) (`4.6`)** — Alur interaksi 6 layar, *state machine*, & mitigasi audio 1-klik.
- **[UX-SPEC.md](./UX-SPEC.md) (`4.7`)** — Spesifikasi psikologis UX, *anti-dark-pattern*, & *microcopy*.
- **Project (`4.8`):** `database.sql`, `config/database.php`, `includes/`, `assets/`, `index.php`, `grammar.php`, `lesson.php`, `refill.php`, `summary.php`, `notes.php`, `pause.php`, `profile.php`, & `tests/ux_acceptance_test.php`.
- **[PERBANDINGAN-PRD-VS-UX-SKILL.md](./PERBANDINGAN-PRD-VS-UX-SKILL.md) (`4.10`)** — Perbandingan mendalam *PRD Only* vs *PRD+UX Skill*.

---

## 1. Ringkasan Eksekutif & Latar Belakang Masalah (*Problem Statement*)

Berdasarkan observasi ulasan pengguna nyata (U1–U5, Worksheet 5) dan *User Journey Map* (Worksheet 7), pelajar mandiri pengguna akun gratis mengalami 5 hambatan utama:
1. **Pemutusan Sesi Sepihak Akibat Baterai/Energi (`UX-01`):** Energi cepat habis saat berbuat salah dan butuh waktu tunggu 4 jam.
2. **Ketiadaan Pengantar Tata Bahasa & Pembahasan Salah (`UX-02`):** Soal muncul tanpa ringkasan rumus awal maupun penjelasan korektif saat keliru.
3. **Sistem *Streak* Kaku (`UX-03`):** Rekor ratusan hari padam saat sakit/ujian/darurat.
4. **Interupsi Pop-up Promosi Berulang (`UX-04`):** Modal penawaran *Super Duolingo* mengganggu fokus belajar dan memicu cemas biaya tersembunyi.
5. **Bug Audio *Listening* & Penumpukan *Cache* (`UX-05`):** Audio gagal bersuara merugikan skor pengguna dan penumpukan *cache* memperlambat aplikasi.

---

## 2. Tujuan Produk, Persona, & KPIs

- **Persona:** Rizky Ramadhan (21 tahun, mahasiswa / pelajar mandiri pengguna akun gratis harian).

| Aspek UX | Baseline | Target |
|---|---|---|
| **Session Completion Rate** | Terhenti saat energi `0/5`. | ≥ **80%** melanjutkan sesi via kuis kilat. |
| **Grammar Comprehension** | Menebak tanpa teori. | Kesalahan berulang turun **40%**. |
| **Streak Retention** | *Streak* padam saat sakit. | Pemulihan aktivitas pasca-sakit naik **90%**. |
| **Session Reliability** | Pop-up & error audio. | **0 pop-up** di tengah sesi; gagal audio `< 1%`. |

---

## 3. Pemetaan Kebutuhan (`Insight → Need → Requirement`) & *User Stories* (`US-01` – `US-05`)

| Kode | Prioritas | *User Story* & Kebutuhan Fungsional | Kriteria Penerimaan Inti |
|---|---|---|---|
| **UX-01 / US-01** | **Must-Have** | Pemulihan energi instan (*Practice to Refill*) saat `0/5` tanpa menunggu berjam-jam. | Tombol sejajar info langganan; kuis **3 soal** tanpa penalti menambah **+2 energi**; kembali tepat ke nomor soal terakhir; tersedia tombol batal (`✕`) & banner cepat di HP. |
| **UX-02 / US-02** | **Must-Have** | *Scaffolding* tata bahasa sebelum/saat latihan & koreksi salah edukatif. | `Catatan Tata Bahasa` tersedia pra-sesi & via `? Tata Bahasa` tanpa reset; koreksi salah **maks. 2 kalimat** tercatat di tab `Ulasan` dengan hitungan aktif sinkron. |
| **UX-03 / US-03** | **Should-Have** | *Mode Jeda Streak* 1–3 hari saat sakit, ujian, atau darurat. | Bekukan rekor tanpa reset; label netral dinamis sesuai alasan; ikon header `🔥` → `🛡 Terjaga`. |
| **UX-04 / US-04** | **Should-Have** | Navigasi bebas pop-up promosi & transparansi akun gratis. | **0 pop-up** di beranda/tengah soal; promo *Super Duolingo* maks **1×** di akhir sesi dgn `(✕)` aktif sejak `0 ms`; lencana `Akun Gratis Aktif — Tanpa Biaya`. |
| **UX-05 / US-05** | **Maintenance** | Audio andal, ganti soal teks non-penalti, & manajemen memori `< 100 MB`. | Indikator status pemutaran + **1-klik** ganti soal audio ke teks tanpa potong energi + *auto-clean cache* `> 100 MB`. |

---

## 4. Spesifikasi 6 Layar & *UI States* (Terintegrasi UX Skill)

1. **`index.php` (Beranda):** 3-kolom desktop (`sidebar + path + right rail`) & mobile (`topbar + banner energi < 5 + 4 tab: Belajar, Ulasan, Jeda, Profil`), urutan unit kronologis (`Unit 1` ringkas → `Unit 2` aktif → `Unit 3`).
2. **`grammar.php` (Catatan Tata Bahasa):** Rumus inti + maskot berkacamata + perbandingan 2 kolom + contoh kalimat ber-audio + CTA kontekstual kembali ke soal aktif.
3. **`lesson.php` (Latihan Soal):** Progress bar, `? Tata Bahasa`, kartu audio + **1-klik ganti soal teks**, tombol `Periksa Jawaban` otomatis *disabled* sebelum opsi dipilih, *bottom feedback drawer* maks. 2 kalimat, *toast* bawah non-blocking.
4. **`refill.php` (Pemulihan Energi):** *Empty Energy State* `0/5`, tombol keluar `✕` di seluruh fase, kuis 3 soal tanpa penalti, `+2` energi & resume tepat di nomor soal terakhir.
5. **`summary.php` (Ringkasan Sesi):** 3 kartu metrik (`XP`, `Akurasi`, `Streak`), ringkasan pelajaran yang selesai, promo *Super Duolingo* maks. 1× dgn `✕ Tutup`.
6. **`pause.php` (Mode Jeda Streak) & `notes.php` (Ulasan) & `profile.php` (Profil/Cache):** Jeda 1–3 hari dengan copy netral, hitungan catatan aktif tersinkronisasi, dan manajemen *cache* lokal `< 100 MB`.

---

## 5. Perbandingan PRD Only vs PRD + UX Skill (`Point 4.10`)

| Dimensi | PRD Only (`../prd-only/`) | PRD + UX Skill (`./`) |
|---|---|---|
| **Dokumen Kerja** | Hanya `README.md` (PRD) + `CHANGELOG.md`. | Lengkap 6 dokumen spesifikasi (`ACCEPTANCE-CRITERIA.md`, `AGENTS.md`, `DESIGN-SYSTEM.md`, `INTERACTION-SPEC.md`, `UX-SPEC.md`, `PERBANDINGAN...md`). |
| **Visual & Responsivitas** | HTML/CSS polos 1 kolom. | *Design System* Duolingo (tombol 3D, *stepping-stone*, SVG maskot 5 ekspresi, 3-kolom desktop + 4-tab mobile). |
| **Mitigasi Audio (`UX-05`)** | 2 langkah klik lewat reload konfirmasi. | **1 klik langsung** + indikator status suara & Web Audio chime. |
| **Energi Mobile (`UX-01`)** | Tidak ada banner pemulihan di HP. | Banner cepat *"Kuota Energi X/5 • Isi Ulang (+2)"* saat `< 5` di HP. |
| **Kontrol & Copywriting** | Kode internal bocor, tanpa `✕` di Refill, & `Mode Jeda Sakit` kaku. | **0 jargon developer**, tombol `✕` di Refill, tab `Ulasan` sinkron, & `Mode Jeda Streak` netral. |

Detail lengkap ada di **[PERBANDINGAN-PRD-VS-UX-SKILL.md](./PERBANDINGAN-PRD-VS-UX-SKILL.md)**.

---

## 6. Cara Menjalankan Website PHP & Uji Otomatis (`Point 4.9`)

```bash
php -S 127.0.0.1:8082 -t prd-ux-skill
php prd-ux-skill/tests/ux_acceptance_test.php
```
Aplikasi telah di-*deploy* secara live di **https://duofree.infinityfreeapp.com/prd-ux-skill/index.php** dengan mengimpor `database.sql` ke MySQL InfinityFree, menyesuaikan kredensial `config/database.php` di server hosting, dan mengunggah isi folder `prd-ux-skill/` ke `htdocs/prd-ux-skill/`.
