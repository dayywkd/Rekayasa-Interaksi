---
name: duolingo-ux-redesign
description: >-
  Guides the design, prototyping, documentation, and verification of the Duolingo
  free-tier UX redesign project (Rekayasa Interaksi, Worksheet 8 & Worksheet 12)
  based on PRD v1.1 and Persona Rizky Ramadhan. Use this skill whenever modifying
  the 6-screen prototype, wireframes, PRD documentation, or Word (.docx)
  deliverables in this repository.
---

# Duolingo Free-Tier UX Redesign Skill

Prosedur standar untuk menjaga keselarasan antara kebutuhan pengguna (`UX-01` s.d. `UX-05`), sistem desain Duolingo high-fidelity, wireframe beranotasi, dan dokumen pengumpulan akademik pada repositori **Rekayasa-Interaksi**.

---

## 1. Source of Truth & Identitas Proyek

- **PRD Utama (`v1.1`):** [PRD.md](../../../PRD.md) (jangan ubah nomor versi PRD tanpa persetujuan eksplisit).
- **Laporan Worksheet 12:** [Worksheet12_WireframePrototype.md](../../../Worksheet12_WireframePrototype.md).
- **Change Log:** [CHANGELOG.md](../../../CHANGELOG.md).
- **Persona Acuan:** Rizky Ramadhan (21 Tahun, Mahasiswa / Pelajar Mandiri Pengguna Akun Gratis).
- **Penyusun:** Uday Abdul Rozaq Wakid (`202310370311272`).

---

## 2. UX Guardrails (Aturan Wajib `UX-01` – `UX-05`)

Setiap perubahan pada UI, wireframe, atau skenario prototipe **wajib mempertahankan** lima aturan berikut:

1. **`UX-01` (Must-Have — Practice to Refill):** Saat energi habis (`0/5`), tampilkan *Empty Energy State* dengan timer regenerasi transparan serta tombol utama **Latihan Pulihkan Energi (+2)** yang **sejajar dan setara** dengan opsi opsional *Super Duolingo*. Menyelesaikan **3 soal ulasan singkat** tanpa penalti harus menambah `+2` energi dan mengembalikan pengguna tepat ke nomor soal terakhir di Screen 3.
2. **`UX-02` (Must-Have — Grammar Scaffolding):** Tombol **Catatan Tata Bahasa** wajib tersedia di banner Unit 4 (Screen 1) maupun melalui pil **`? Tata Bahasa`** di dalam soal (Screen 3) tanpa mereset progres soal. Setiap jawaban salah wajib menampilkan pembahasan tata bahasa **maksimal 2 kalimat** dan mencatat soal ke Bank Catatan.
3. **`UX-03` (Should-Have — Streak Pause / Sick Mode):** Fitur **Mode Jeda Darurat / Sakit** menyediakan durasi `1 / 2 / 3 Hari` gratis tanpa mereset rekor streak. Saat aktif, ikon api (`🔥`) di seluruh header aplikasi harus berubah menjadi indikator perisai biru yang menenangkan (`🛡 Terjaga`).
4. **`UX-04` (Should-Have — Anti-Dark-Pattern & Nol Pop-up):** Tidak boleh ada pop-up promosi saat membuka aplikasi maupun di tengah soal. Tampilkan lencana `Akun Gratis Aktif — Tanpa Biaya`. Kartu promosi *Super Duolingo* hanya boleh tampil maksimal **1× di akhir sesi (Screen 5)** dengan tombol tutup **`✕ Tutup`** langsung aktif sejak `0 ms`.
5. **`UX-05` (Maintenance — Audio Mitigation & Memory):** Soal *listening* menampilkan status `● Audio siap diputar`, tombol putar normal & lambat, serta tombol non-penalti `⚠ Audio bermasalah? Ganti soal` untuk beralih ke soal teks **tanpa mengurangi energi**. Tab Profil memantau *cache* lokal (`< 100 MB` auto-clean) dengan tombol pembersihan manual.

---

## 3. Design System Tokens (Duolingo High-Fidelity UI)

- **Palet Warna:**
  - *Feather Green*: `#58CC02` (lip `#58A700`, soft `#D7FFB8`, ink `#46A302`)
  - *Macaw Blue*: `#1CB0F6` (lip `#1899D6`, soft `#DDF4FF`, ink `#1485BD`)
  - *Fox Orange*: `#FF9600` (soft `#FFF4E5`)
  - *Cardinal Red*: `#FF4B4B` (lip `#EA2B2B`, soft `#FFDFE0`)
  - *Bee Yellow*: `#FFC800` (lip `#E5A900`, soft `#FFF9DB`)
  - *Super Purple*: `#6E44FF` → `#8E54E9`
- **Komponen Taktil & Aset:** Tombol 3D (`border-bottom-width: 4px`, tekan `translateY(2px)`), kartu `border-radius: 16px`, *bottom feedback drawer* khas Duolingo pada Screen 3, ikon vektor SVG inline (bendera Inggris, api, perisai, petir), dan maskot burung hantu SVG 5 ekspresi (`happy`, `glasses`, `sad`, `shield`, `search`).
- **6 Layar Terhubung:** `S1` (Beranda & Bank Catatan) → `S2` (Catatan Tata Bahasa) → `S3` (Latihan Soal) → `S4` (Pemulihan Energi `0/5`) → `S5` (Ringkasan Hasil) dan alur pendukung `S1/S5` → `S6` (Mode Jeda Sakit) → `S1`.

---

## 4. Build & Verification Workflow

Jalankan langkah berikut secara berurutan setiap kali ada pembaruan desain atau dokumen:

1. **Edit Prototipe Interaktif:** Perbarui [prototype/index.html](../../../prototype/index.html) (mendukung parameter `?showcase=s1` s.d. `?showcase=s6`) dan uji sintaks JavaScript via `new Function(...)` di Node.
2. **Generate HTML Wireframe:** Jalankan `node scripts/generate_wireframes.mjs` untuk menghasilkan 7 berkas HTML wireframe beranotasi + `manifest.json`.
3. **Render PNG Wireframe & Foto Aplikasi:** Jalankan `node scripts/render_edge_pngs.mjs` (menggunakan headless Microsoft Edge) untuk memperbarui `wireframes/00..06.png` dan `prototype_screenshots/app_01..06.png`.
4. **Inspeksi Visual:** Pastikan seluruh gambar bebas dari teks terpotong, *overflow*, maupun elemen bertumpuk, lalu hapus direktori sementara (`scripts/_tmp_html`, `scripts/_edge_profile`).
5. **Bangun Dokumen Word (`.docx`):**
   - `node scripts/build_prd_docx.mjs` → `202310370311272_UdayAbdulRozaqWakid_PRD_DuolingoUX.docx`
   - `node scripts/build_docx.mjs` → `202310370311272_UdayAbdulRozaqWakid_Worksheet12_WireframePrototype.docx`
6. **Verifikasi Integritas ZIP/XML:** Gunakan `[System.IO.Compression.ZipFile]::OpenRead(...)` di PowerShell untuk memastikan:
   - Worksheet 12 `.docx`: `XML=5, PNG=13`
   - PRD `.docx`: `XML=5, PNG=1` (dan `hasV11=True`)
7. **Dokumentasi & Git:** Catat perubahan ke [CHANGELOG.md](../../../CHANGELOG.md), lalu commit bertahap dan push ke GitHub.

---

## 5. Referensi Detail

Untuk daftar lengkap 7 item *Wireframe Checklist* serta matriks 7 skenario pengujian *end-to-end* (`TC-01` s.d. `TC-07`), lihat [references/ux_checklist.md](./references/ux_checklist.md).
