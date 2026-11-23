---
name: duolingo-ux-redesign
description: >-
  Dokumentasi Skill dan panduan alur kerja terstruktur (PRD + SKILL) untuk
  proyek Redesain UX Duolingo Segmen Akun Gratis (Rekayasa Interaksi — Worksheet 8 & 12).
---

# SKILL — Panduan Desain, Prototipe, & Verifikasi UX Duolingo (PRD + SKILL)

Berkas `SKILL.md` ini mendampingi [PRD.md](./PRD.md) (`v1.1`) sebagai panduan operasional agar setiap pengembangan antarmuka, wireframe, prototipe interaktif, maupun revisi dokumen tetap mematuhi kebutuhan pengguna dari **Worksheet 8** dan standar kualitas **Worksheet 12**.

> **Lokasi Skill Workspace Antigravity Resmi:** [`.agents/skills/duolingo-ux-redesign/SKILL.md`](./.agents/skills/duolingo-ux-redesign/SKILL.md) (beserta referensi [ux_checklist.md](./.agents/skills/duolingo-ux-redesign/references/ux_checklist.md)).

---

## 1. Hubungan PRD + SKILL

- **[PRD.md](./PRD.md) (*What & Why*):** Mendefinisikan latar belakang masalah (observasi U1–U5), Persona *Rizky Ramadhan*, indikator keberhasilan (*KPIs*), kebutuhan `UX-01` s.d. `UX-05`, *User Stories* `US-01` s.d. `US-05`, prioritas *MoSCoW*, serta spesifikasi 6 layar.
- **`SKILL.md` (*How to Build & Verify*):** Mengunci aturan teknis desain (*UX guardrails*), palet token UI Duolingo, alur build script otomatis, dan perintah verifikasi agar hasil implementasi selalu konsisten dengan PRD.

---

## 2. Aturan Wajib Implementasi (*UX Guardrails*)

1. **Pemulihan Energi Instan (`UX-01` / `US-01`):** Saat kuota energi `0/5` (*Moment of Truth*), sediakan tombol utama **Latihan Pulihkan Energi (+2)** sejajar dengan opsi *Super Duolingo* (tanpa *dark pattern*). Kuis kilat berisi **3 soal** tanpa penalti lalu mengembalikan pengguna ke nomor soal terakhir di Screen 3.
2. **Scaffolding & Koreksi Tata Bahasa (`UX-02` / `US-02`):** Tombol **Catatan Tata Bahasa** tersedia di banner Unit 4 (Screen 1) maupun via `? Tata Bahasa` di tengah sesi (Screen 3) tanpa mereset progres. Koreksi salah wajib dibatasi **maksimal 2 kalimat** dan tersimpan otomatis ke tab *Catatan*.
3. **Mode Jeda Darurat / Sakit (`UX-03` / `US-03`):** Pilihan durasi jeda fleksibel `1 / 2 / 3 Hari` gratis tanpa reset rekor. Saat aktif, ikon api (`🔥`) di header berubah menjadi perisai biru tenang (`🛡 Terjaga`).
4. **Pengalaman Bebas Interupsi (`UX-04` / `US-04`):** Nol pop-up promosi di Beranda dan saat mengerjakan soal. Tampilkan lencana `Akun Gratis Aktif — Tanpa Biaya`, dan batasi kartu promosi *Super Duolingo* maksimal **1× di akhir sesi (Screen 5)** dengan tombol tutup **`✕ Tutup`** aktif sejak `0 ms`.
5. **Mitigasi Audio & Performa Ringan (`UX-05` / `US-05`):** Tampilkan indikator `Audio siap diputar`, tombol putar normal & lambat, opsi `Audio bermasalah? Ganti soal` tanpa potong energi, serta pemantau/pembersih *cache* lokal (`< 100 MB`).

---

## 3. Token Visual High-Fidelity Duolingo (`prototype/index.html`)

- **Warna Utama:** *Feather Green* (`#58CC02` / `#58A700`), *Macaw Blue* (`#1CB0F6` / `#1899D6`), *Fox Orange* (`#FF9600`), *Cardinal Red* (`#FF4B4B` / `#EA2B2B`), *Bee Yellow* (`#FFC800`), dan *Super Purple* (`#6E44FF`).
- **Komponen Khas:** Tombol tekan 3D (*bottom lip*), jalur belajar melengkung *stepping-stone*, maskot burung hantu SVG 5 ekspresi (`happy`, `glasses`, `sad`, `shield`, `search`), ikon vektor SVG (bendera, api, perisai, petir), dan *bottom feedback drawer* pada Screen 3.

---

## 4. Alur Build & Validasi Berkas

| Tahap | Perintah / Skrip | Keluaran & Kriteria Validasi |
|---|---|---|
| 1. Uji JS Prototipe | `new Function(...)` pada `<script>` di `prototype/index.html` | 0 syntax error; mode `?showcase=s1..s6` berjalan lancar. |
| 2. Siapkan Wireframe | `node scripts/generate_wireframes.mjs` | Menghasilkan 7 HTML wireframe + `manifest.json`. |
| 3. Render Gambar | `node scripts/render_edge_pngs.mjs` | Memperbarui 7 file `wireframes/*.png` & 6 file `prototype_screenshots/*.png`. |
| 4. Bangun DOCX PRD | `node scripts/build_prd_docx.mjs` | `202310370311272_UdayAbdulRozaqWakid_PRD_DuolingoUX.docx` (`XML=5, PNG=1`, tetap `v1.1`). |
| 5. Bangun DOCX WS 12 | `node scripts/build_docx.mjs` | `202310370311272_UdayAbdulRozaqWakid_Worksheet12_WireframePrototype.docx` (`XML=5, PNG=13`). |
| 6. Catat & Push | Perbarui [CHANGELOG.md](./CHANGELOG.md) lalu `git push origin main` | Riwayat *commit* bersih di `https://github.com/dayywkd/Rekayasa-Interaksi`. |
