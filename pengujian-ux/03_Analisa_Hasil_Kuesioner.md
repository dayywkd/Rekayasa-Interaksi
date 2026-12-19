# Analisa Hasil Kuesioner (`Point 5.3`)

**Peneliti:** Uday Abdul Rozaq Wakid (`NIM: 202310370311272`)
**Instrumen Google Form:** [`01_Kuesioner_Usability_DuoFree.md`](./01_Kuesioner_Usability_DuoFree.md) — https://forms.gle/66JWqtDfxhgTfCK97 (`6` indikator Likert `Q1–Q6` + perbandingan A/B + `2` pertanyaan terbuka)
**Bukti & Rekap Spreadsheet:** https://drive.google.com/drive/folders/1zzxOEH6_mp_nMBTk-SG0FnmoUXaQrXCq?usp=sharing
**Aplikasi Uji:** *PRD Only* (`https://duofree.infinityfreeapp.com/prd-only/`) vs *PRD + UX Skill* (`https://duofree.infinityfreeapp.com/prd-ux-skill/index.php`)

---

## 1. Tabulasi Jawaban Mentah Responden (`19 Desember 2026`, `n = 5`)

| Responden | Nama & Peran | Waktu Isi | Q1 | Q2 | Q3 | Q4 | Q5 | Q6 | Rata-Rata Pribadi | Pilihan Versi Terbaik | Kendala / Kebingungan | Saran Perbaikan |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **R1** | `NF` (`Mahasiswa`) | `12/19/2026 08:37:11` | 4 | 3 | 4 | 5 | 4 | 4 | **4,00** | Versi PRD + UX Skill | tidak ada | sudah bagus |
| **R2** | `RT` (`Mahasiswa`) | `12/19/2026 08:38:01` | 5 | 3 | 4 | 2 | 5 | 5 | **4,00** | Versi PRD + UX Skill | semua tombol sudah sesuai | sudah cukup menurut saya |
| **R3** | `Angga` (`Mahasiswa`) | `12/19/2026 08:39:08` | 5 | 4 | 5 | 5 | 5 | 4 | **4,67** | Versi PRD + UX Skill | sudah sesuai semua tidak ada yang membuat saya bingung | semua fitur sudah sesuai tidak perlu ada perbaikan |
| **R4** | `MD` (`Mahasiswa`) | `12/19/2026 08:39:43` | 5 | 4 | 5 | 5 | 4 | 4 | **4,50** | Versi PRD + UX Skill | tidak ada | - |
| **R5** | `RA` (`Mahasiswa`) | `12/19/2026 08:40:49` | 5 | 4 | 5 | 5 | 5 | 5 | **4,83** | Versi PRD + UX Skill | - | - |

---

## 2. Rekapitulasi Skor per Indikator (`Q1` – `Q6`)

| Kode Butir | Aspek yang Dinilai | Skor (`NF, RT, Angga, MD, RA`) | Total | Rata-Rata `(1–5)` | Persentase | Interpretasi Hasil |
|---|---|---|---|---|---|---|
| **Q1** | Alur & tombol utama mudah dipahami sejak awal | `4, 5, 5, 5, 5` | `24` | **4,80** | **96,0%** | Sangat Baik — Navigasi beranda & struktur visual mudah dicerna responden baru. |
| **Q2 (`UX-01`)** | Kemudahan menemukan **Pulihkan Energi (+2)** | `3, 3, 4, 4, 4` | `18` | **3,60** | **72,0%** | Cukup Baik *(skor terendah)* — `NF` dan `RT` memberi nilai `3`; selaras dengan temuan *blind test* U1–U4 bahwa akses isi ulang energi butuh penanda lebih menonjol. |
| **Q3 (`UX-02`)** | Kejelasan **Catatan Tata Bahasa** & koreksi singkat | `4, 4, 5, 5, 5` | `23` | **4,60** | **92,0%** | Sangat Baik — Penjelasan singkat saat menjawab membantu pemahaman konsep. |
| **Q4 (`UX-03`)** | Kebermanfaatan **Mode Jeda Streak (1–3 Hari)** | `5, 2, 5, 5, 5` | `22` | **4,40** | **88,0%** | Baik — `4/5` responden memberi nilai maksimal `5`, sedangkan `RT` memberi `2` (perlu label kontekstual lebih jelas agar tujuan Jeda Streak langsung terbaca). |
| **Q5 (`UX-04`)** | Kenyamanan bebas pop-up iklan & tutup promo jelas | `4, 5, 5, 4, 5` | `23` | **4,60** | **92,0%** | Sangat Baik — Ketiadaan interupsi iklan dinilai positif oleh seluruh responden. |
| **Q6 (`UX-05`)** | Bantuan **Ganti Soal Audio ke Teks** & Ulasan Kesalahan | `4, 5, 4, 4, 5` | `22` | **4,40** | **88,0%** | Baik — Fallback 1-klik ke soal teks dinilai fungsional dan adil. |
| **Keseluruhan** | **Total 30 Penilaian Likert (`5 × 6`)** | — | **`132`** | **`4,40 / 5,00`** | **`88,0%`** | **Sangat Layak (Kategori Puas Tinggi) dengan catatan perbaikan terfokus pada Q2 & penjelas Q4.** |

---

## 3. Hasil Uji Perbandingan A/B (*PRD Only* vs *PRD + UX Skill*)

- **Memilih Versi *PRD Only*:** `0` orang (`0%`)
- **Memilih Versi *PRD + UX Skill*:** **`5` orang (`100%`)** — (`NF`, `RT`, `Angga`, `MD`, `RA`)
- **Memilih Sama Saja:** `0` orang (`0%`)
- **Keterkaitan dengan *Blind Usability Testing* (`U1–U5`):**
  1. Seluruh responden manusia sepakat **100%** memilih **Versi PRD + UX Skill**, menguatkan hasil audit UI & *acceptance test* bahwa hierarki 3-kolom, tombol 3D taktil, kartu Tata Bahasa, serta fallback audio 1-klik pada `prd-ux-skill/` jauh mengungguli antarmuka *baseline* `prd-only/`.
  2. Skor terendah pada **Q2 (`3,60`)** dan anomali nilai `2` pada **Q4 dari responden `RT`** membuktikan kesesuaian data kuesioner dengan observasi kualitatif `U1–U5`: *discoverability* fitur pendukung (**Pulihkan Energi** & **Mode Jeda Streak**) tetap menjadi area paling krusial untuk diperjelas penanda visualnya di Beranda dan layar Seluler.
