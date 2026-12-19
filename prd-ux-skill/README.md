# PRODUCT REQUIREMENTS DOCUMENT (PRD) — DuoFree (PRD + UX Skill)
## Optimalisasi Pengalaman Pengguna (UX) Duolingo — Segmen Akun Gratis
*Mekanika Gamifikasi Manusiawi, Scaffolding Tata Bahasa, & Desain High-Fidelity Bebas Hambatan*

---

## Informasi Proyek & Indeks Dokumen (`Point 4.1 – 4.10`)

| Atribut | Keterangan |
|---|---|
| **Penyusun** | Uday Abdul Rozaq Wakid (`NIM: 202310370311272`) |
| **Mata Kuliah** | Rekayasa Interaksi (UX) — Penilaian Akhir |
| **Versi PRD & Iterasi** | **PRD v1.1** + **UX Skill v2.1.0** *(Terverifikasi & Diperbaiki via Blind Usability Test WS 13)* |
| **Stack Proyek (`4.8`)** | **PHP 8 + Database MySQL/PDO (`database.sql`)** + CSS Design System Duolingo + Audio/JS Helper |
| **Link Website Live (`4.9`)** | `[TEMPELKAN_URL_HOSTING_PHP_PRD_UX_SKILL]` *(Lokal via Laragon: `http://localhost/Rekayasa-Interaksi/prd-ux-skill/` atau `php -S 127.0.0.1:8082 -t prd-ux-skill`; Demo UI Statis: `https://dayywkd.github.io/Rekayasa-Interaksi/`)* |

### Daftar Dokumen Spesifikasi Proyek PRD + UX Skill
- **[README.md](./README.md) (`4.1`)** — Product Requirements Document (`PRD v1.1`), Arsitektur, & Tautan Live.
- **[CHANGELOG.md](./CHANGELOG.md) (`4.2`)** — Riwayat perubahan dari baseline PRD hingga iterasi perbaikan Worksheet 13.
- **[ACCEPTANCE-CRITERIA.md](./ACCEPTANCE-CRITERIA.md) (`4.3`)** — Kriteria penerimaan terukur (`US-01`–`US-05`, `TC-01`–`TC-07`, & P1–P3 Usability Fix).
- **[AGENTS.md](./AGENTS.md) (`4.4`)** — Panduan arsitektur, *UX Guardrails*, & aturan pengerjaan agen AI / developer.
- **[DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md) (`4.5`)** — Token warna Duolingo, tipografi, komponen tombol 3D, *layout* 3-kolom desktop + mobile, dan SVG maskot.
- **[INTERACTION-SPEC.md](./INTERACTION-SPEC.md) (`4.6`)** — Alur interaksi 6 layar, *state machine*, mitigasi audio **1-klik**, & logika transisi soal tanpa hilang progres.
- **[UX-SPEC.md](./UX-SPEC.md) (`4.7`)** — Spesifikasi kebutuhan psikologis UX (`UX-01`–`UX-05`), *anti-dark-pattern*, dan *copywriting* ramah pelajar.
- **[PERBANDINGAN-PRD-VS-UX-SKILL.md](./PERBANDINGAN-PRD-VS-UX-SKILL.md) (`4.10`)** — Tabel & analisa komparasi nyata antara **Project PRD Only (`prd-only/`)** dan **Project PRD + UX Skill (`prd-ux-skill/`)**.

---

## 1. Ringkasan Eksekutif & Latar Belakang Masalah (*Executive Summary*)

Berdasarkan observasi ulasan pengguna akun gratis Duolingo (Worksheet 5, **U1–U5**) dan pemetaan *User Journey Map* (Worksheet 7), pengguna akun gratis menghadapi lima kendala utama:
1. **Pemutusan Sesi Sepihak Akibat Energi Habis (*Moment of Truth* — UX-01):** Waktu tunggu 4 jam per unit energi membuat pengguna berhenti belajar di tengah sesi.
2. **Ketiadaan Pengantar Tata Bahasa & Pembahasan Salah (UX-02):** Pengguna menebak jawaban tanpa ringkasan rumus awal dan tanpa pembahasan singkat saat keliru.
3. **Sistem *Streak* Kaku Tanpa Mode Darurat (UX-03):** Rekor *streak* ratusan hari padam saat sakit atau menghadapi ujian mendadak.
4. **Interupsi Pop-up Promosi Berulang (UX-04):** Penawaran *Super Duolingo* berulang memicu kecemasan tagihan dan merusak fokus.
5. **Bug Audio *Listening* & Penumpukan *Cache* (UX-05):** Audio gagal berbunyi mengorbankan poin/energi pengguna, dan penumpukan *cache* memperlambat perangkat.

---

## 2. Tujuan Produk, Persona, & Indikator Keberhasilan (*KPIs*)

- **Target Persona:** **Rizky Ramadhan** (21 tahun, mahasiswa / pelajar mandiri pengguna akun gratis yang belajar konsisten setiap hari).

| Aspek UX (*Success Metric*) | Kondisi Awal (*Baseline*) | Target Keberhasilan (*Goal*) |
|---|---|---|
| **Session Completion Rate** | Sesi terhenti paksa saat energi `0/5`. | Minimal **80%** pengguna melanjutkan sesi melalui *Practice to Refill*. |
| **Grammar Comprehension** | Pengguna menebak tanpa rumus & pembahasan. | Kesalahan berulang turun **40%** setelah membuka kartu *Grammar Notes*. |
| **Streak Retention** | Rekor *streak* ratusan hari hangus saat sakit. | Pemulihan aktivitas pasca-sakit naik hingga **90%**. |
| **Session Reliability & Freedom** | Interupsi pop-up & error audio memotong energi. | **0 pop-up** di beranda/tengah soal; gagal audio `< 1%` (1-klik ganti teks tanpa penalti). |

---

## 3. Kebutuhan Inti UX & *User Stories* (`UX-01` – `UX-05` / `US-01` – `US-05`)

| Kode | Prioritas MoSCoW | Ringkasan Kebutuhan & Aturan Desain |
|---|---|---|
| **UX-01 / US-01** | **Must-Have** | *Practice to Refill*: opsi gratis sejajar info langganan; kuis **3 soal** kilat tanpa penalti (`+2` energi); kembali tepat ke nomor soal terakhir; tombol batal (`✕`) selalu tersedia & banner isi ulang tampil jelas di HP. |
| **UX-02 / US-02** | **Must-Have** | *Scaffolding* tata bahasa sebelum latihan & lewat `? Tata Bahasa` tanpa reset soal; koreksi salah maks. **2 kalimat** tersimpan otomatis ke daftar *Ulasan* dengan hitungan sinkron. |
| **UX-03 / US-03** | **Should-Have** | *Mode Jeda Streak* 1–3 hari dengan pilihan alasan (sakit, ujian, urusan keluarga) & label dinamis netral; ikon api berubah menjadi perisai tenang (`🛡 Terjaga`). |
| **UX-04 / US-04** | **Should-Have** | Kebijakan **0 pop-up** di beranda & tengah soal; penanda transparan `Akun Gratis Aktif — Tanpa Biaya`; penawaran *Super Duolingo* maks **1×** akhir sesi dengan tombol `(✕)` aktif dari detik ke-0. |
| **UX-05 / US-05** | **Maintenance** | *Pre-check* status audio + pemutar normal/lambat; tombol **1-klik** `Audio bermasalah? Ganti langsung ke Soal Teks (Gratis)` tanpa potong energi; *auto-clean cache* `> 100 MB`. |

---

## 4. Perbandingan PRD Only vs PRD + UX Skill (`Point 4.10 — Ringkasan`)

| Dimensi Evaluasi | Project PRD Only (`../prd-only/`) | Project PRD + UX Skill (`./`) |
|---|---|---|
| **Dokumen Spesifikasi** | Hanya `README.md` (PRD) + `CHANGELOG.md`. | Lengkap 6 dokumen kerja (`ACCEPTANCE-CRITERIA.md`, `AGENTS.md`, `DESIGN-SYSTEM.md`, `INTERACTION-SPEC.md`, `UX-SPEC.md`, `PERBANDINGAN...md`). |
| **Sistem Visual & Hierarki** | HTML/CSS polos (tabel/kartu abu-abu standar), tanpa taktil tombol 3D atau jalur *stepping-stone*. | *Design System* penuh gaya Duolingo (tombol 3D *push-lip*, jalur unit, SVG maskot 5 ekspresi, responsif 3 kolom desktop & 4 tab mobile). |
| **Mitigasi Audio Error (`UX-05`)** | Butuh **2 langkah klik** (*klik link error* → *buka kotak konfirmasi* → *klik konfirmasi*). | Langsung **1 klik** dari dalam kartu audio, mempertahankan progres & bebas potongan energi. |
| **Discoverability Energi di Mobile** | Tidak ada banner pemulihan khusus di layar HP. | Banner cepat *"Kuota Energi X/5 • Isi Ulang (+2)"* tampil otomatis saat `< 5` di HP. |
| **Kejelasan Istilah & Copywriting** | Terdapat kode internal PRD (`UX-01`, `PRD & WS 12`, `Mode Jeda Sakit` kaku). | Bersih dari jargon developer (`Bebas Pop-up Iklan`, `Ulasan`, `Mode Jeda Streak` dinamis sesuai alasan). |
| **Umpan Balik Non-Blocking & Kontrol** | Reload penuh & tanpa tombol keluar di kuis refill. | Notifikasi *toast* di bawah layar (tidak menutupi header), tombol `✕` di kuis refill, serta tombol `Periksa` konsisten `disabled` sebelum dipilih. |

Untuk analisis komparasi mendalam (termasuk sisi arsitektur database, efisiensi klik, & dampak skor kegunaan), baca [PERBANDINGAN-PRD-VS-UX-SKILL.md](./PERBANDINGAN-PRD-VS-UX-SKILL.md).

---

## 5. Cara Menjalankan Website PHP (`Point 4.9`)

1. **Jalankan via Laragon / XAMPP / PHP CLI:**
   - Impor [`database.sql`](./database.sql) ke phpMyAdmin (`duofree_prd_ux_skill`) **atau** langsung jalankan server PHP (aplikasi otomatis menginisialisasi SQLite lokal `database/prd_ux_skill.sqlite` jika MySQL belum menyala):
     ```bash
     php -S 127.0.0.1:8082 -t prd-ux-skill
     ```
   - Buka `http://127.0.0.1:8082/` di browser.
2. **Publikasi Online (`Link Website Live`):**
   - Upload isi folder `prd-ux-skill/` ke hosting PHP + MySQL (mis. **InfinityFree** / **AwardSpace**) dan impor `database.sql`, atau ekspos Laragon lokal langsung via **Cloudflare Tunnel (`cloudflared tunnel --url http://127.0.0.1:8082`)** lalu tempelkan URL HTTPS aktifnya ke bagian atas README dan Worksheet 13.
