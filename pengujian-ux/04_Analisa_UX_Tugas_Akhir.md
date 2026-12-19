# Analisa UX untuk Tugas Akhir — DuoFree (`Point 5.4`)

**Penyusun:** Uday Abdul Rozaq Wakid (`NIM: 202310370311272`)
**Mata Kuliah:** Rekayasa Interaksi (UX)

---

## 1. Sintesis Masalah Awal ke Solusi Desain (*Problem-to-Solution Fit*)

Berdasarkan observasi keluhan pengguna akun gratis Duolingo (Worksheet 5–8), friksi utama bukan terletak pada kurangnya bank kosakata, melainkan pada **beban kognitif dan kecemasan akibat mekanika gamifikasi**:
1. **Kehilangan Momentum Belajar (`UX-01`):** Habisnya energi di tengah sesi memaksa jeda 4 jam atau *paywall*. Solusi *Practice to Refill* (3 soal ulasan untuk `+2` energi dengan penyimpanan titik soal terakhir) mengubah *dead-end* menjadi aktivitas belajar aktif yang tetap mendidik.
2. **Belajar Tanpa Konteks (`UX-02`):** Kartu *Grammar Notes* pra-latihan + tombol cepat `? Tata Bahasa` di tengah kuis dan pembahasan salah ringkas maksimal **2 kalimat** mengubah pola *trial-and-error* menjadi pembelajaran terstruktur.
3. **Kecemasan Kehilangan Rekor (*Loss Aversion* — `UX-03`):** Fitur *Mode Jeda Streak* (1–3 hari) menjaga konsistensi ratusan hari saat sakit/ujian dengan transisi visual tenang (`🔥` → `🛡 Terjaga`).
4. **Gangguan Fokus & Ketidakpercayaan (`UX-04`):** Penghapusan pop-up di beranda/tengah soal dan pembatasan promo opsional 1× akhir sesi dengan tombol `(✕)` aktif 0 ms memulihkan rasa aman pelajar non-berlangganan.
5. **Ketidakadilan Penilaian Teknis (`UX-05`):** Pergantian soal audio bermasalah tanpa penalti dan batas cache otomatis `< 100 MB` melindungi skor pengguna dari keterbatasan perangkat atau lingkungan bising.

---

## 2. Analisa Temuan *Blind Usability Testing* (`U1–U5`, Worksheet 13)

Pengujian buta (*blind walkthrough* tanpa petunjuk letak tombol) terhadap aplikasi live menghasilkan tingkat ketuntasan **100% (`5/5` selesai untuk seluruh Task 1–3)**, namun mengungkap **9 masalah UX nyata** yang terbagi atas:
- **3 Masalah Prioritas Tinggi (`P1` / Major):**
  1. Kebocoran istilah developer (`UX-01..UX-05`, `PRD & WS 12`, markdown mentah) yang membingungkan pelajar awam (**5/5**).
  2. Mitigasi audio gagal menuntut **2 langkah klik** (*klik link peringatan* → *klik tombol konfirmasi*) dan tombol *Putar Audio* kurang memberi indikator aktif (**5/5**).
  3. Tombol pemulihan energi di tampilan HP (`390x844`) tersembunyi karena panel status kanan dihilangkan pada viewport sempit (**3/5**).
- **5 Masalah Prioritas Sedang (`P2` / Minor):**
  - *Toast* di bagian atas layar menutup pil header dan *progress bar* (**5/5**), tidak adanya tombol batal (`✕`) pada Kuis Pemulihan Energi (**5/5**), perilaku tombol `Periksa` yang tidak seragam antar-layar (**3/5**), kebingungan tab `Catatan` & hitungan item belum tersinkron (**4/5**), serta copy `Mode Jeda Sakit` yang kaku saat memilih alasan Ujian/Keluarga (**2/5**).
- **1 Kelompok Masalah Minor/Kosmetik (`P3`):** Overflow tombol simulasi di Profil `390px`, urutan Bagian 2 sebelum Bagian 1, token *Word Bank* Q4 kurang teracak, dan teks `"Unit diselesaikan"` saat unit baru `67%`.

---

## 3. Validasi Kuantitatif Kuesioner Responden (Google Form, `n = 5`)

Selain *blind walkthrough* oleh 5 evaluator (`U1–U5`), dilakukan pula evaluasi komparatif langsung via Google Form (`https://forms.gle/66JWqtDfxhgTfCK97`) terhadap aplikasi live **PRD Only** (`https://duofree.infinityfreeapp.com/prd-only/`) dan **PRD + UX Skill** (`https://duofree.infinityfreeapp.com/prd-ux-skill/index.php`) dengan **5 responden mahasiswa (`NF`, `RT`, `Angga`, `MD`, `RA`)** pada **19 Desember 2026**:
- **Preferensi A/B:** **`5 / 5` responden (`100%`)** memilih **Versi PRD + UX Skill** lebih mudah, jelas, dan nyaman dipakai.
- **Skor Rata-Rata Keseluruhan:** **`4,40 / 5,00` (`88,0%`)** dari 30 penilaian skala Likert (`Q1–Q6`):
  - **Tertinggi:** `Q1` kemudahan pemahaman awal (**`4,80`** / `96%`), disusul `Q3` Catatan Tata Bahasa & koreksi (**`4,60`** / `92%`) dan `Q5` bebas pop-up iklan (**`4,60`** / `92%`).
  - **Menengah:** `Q4` Mode Jeda Streak (**`4,40`** — 4 responden memberi nilai `5`, sedangkan `RT` memberi `2`) dan `Q6` fallback audio + Ulasan Kesalahan (**`4,40`**).
  - **Terendah:** `Q2` kemudahan menemukan **Pulihkan Energi (`UX-01`)** memperoleh **`3,60 / 5,00`** (`72%`), mengonfirmasi secara kuantitatif temuan *blind test* `U1–U4` terkait perlunya petunjuk visual pengisian energi yang lebih menonjol.

---

## 4. Dampak Iterasi Perbaikan (`v2.1.0`) & Nilai Tambah *PRD + UX Skill*

Seluruh temuan **P1–P3** tersebut langsung diperbaiki dan diimplementasikan baik pada aplikasi **React/Vite** (`app/`) maupun versi **PHP + Database** di repositori **`prd-ux-skill/`**:
- **Penurunan Hambatan Interaksi:** Pergantian soal audio kini **1 klik langsung** (pangkas 50% interaksi dibanding versi `prd-only/`), tombol `Periksa Jawaban` terkunci (`disabled`) sebelum memilih opsi untuk mencegah klik kosong, dan banner isi ulang energi tampil langsung di Beranda versi seluler.
- **Perbaikan Kejelasan Informasi:** Penamaan navigasi `Catatan` diubah menjadi `Ulasan` agar jelas berbeda dengan `Catatan Tata Bahasa`, seluruh kode internal dihapus dari UI pelajar, dan label *Mode Jeda Streak* menyesuaikan konteks alasan pengguna.
- **Kesimpulan Analisa UX:** Menggabungkan **PRD** dengan **UX Skill terstruktur** (`DESIGN-SYSTEM.md`, `INTERACTION-SPEC.md`, `UX-SPEC.md`, `ACCEPTANCE-CRITERIA.md`) dan memvalidasinya lewat *Usability Testing* terbukti secara nyata meningkatkan *discoverability* fitur di HP, menjaga konsistensi lintas-halaman, dan mengurangi potensi frustrasi pengguna akun gratis dibandingkan pengembangan berbasis PRD saja.
