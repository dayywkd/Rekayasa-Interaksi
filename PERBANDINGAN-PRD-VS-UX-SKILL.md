# Perbandingan Implementasi: PRD Only vs PRD + UX Skill (`Point 4.10`)

Dokumen ini membandingkan secara objektif dua implementasi aplikasi PHP + Database (`DuoFree`) yang dibangun dari sumber PRD yang sama ([PRD v1.1](./README.md)):
1. **Project A ([`prd-only/`](./prd-only)):** Dibangun **hanya menggunakan PRD** tanpa *UX Skill*, *Design System*, *Interaction Spec*, maupun *Acceptance Criteria* detail.
2. **Project B ([`prd-ux-skill/`](./prd-ux-skill)):** Dibangun menggunakan **PRD + UX Skill lengkap** (`AGENTS.md`, `DESIGN-SYSTEM.md`, `INTERACTION-SPEC.md`, `UX-SPEC.md`, `ACCEPTANCE-CRITERIA.md`) serta iterasi pasca-*Usability Testing* Worksheet 13.

---

## 1. Tabel Perbandingan Komprehensif (`PRD Only` vs `PRD + UX Skill`)

| Aspek Penilaian | Project PRD Only (`prd-only/`) | Project PRD + UX Skill (`prd-ux-skill/`) | Dampak bagi Pengguna (Persona Rizky) |
|---|---|---|---|
| **Kelengkapan Spesifikasi** | Hanya `README.md` (PRD) + `CHANGELOG.md`. | Lengkap `README.md`, `CHANGELOG.md`, `ACCEPTANCE-CRITERIA.md`, `AGENTS.md`, `DESIGN-SYSTEM.md`, `INTERACTION-SPEC.md`, `UX-SPEC.md`. | Implementasi konsisten, teruji otomatis, & tidak bergantung pada tafsir bebas developer. |
| **Sistem Visual & Estetika** | Tampilan CSS abu-abu polos (`#f3f4f6`), tombol persegi biasa, tanpa hierarki visual Duolingo. | *Design System* penuh Duolingo: tombol 3D taktil (*push-lip*), jalur belajar *stepping-stone*, maskot burung hantu SVG 5 ekspresi, & *bottom feedback drawer*. | Meningkatkan keakraban pengguna Duolingo, fokus visual ke CTA utama, dan kenyamanan belajar. |
| **Tata Letak Responsif** | 1 kolom statis dengan navbar atas biasa; tombol panjang berisiko kurang rapi di HP. | Grid 3-kolom desktop (`sidebar + path + right rail`) yang otomatis beradaptasi menjadi topbar + bottom nav 4 tab pada HP (`< 960px`, *wrapping* aman `<= 460px`). | Nyaman dipakai belajar dari laptop maupun dari HP saat perjalanan. |
| **Discoverability Pemulihan Energi di Mobile (`UX-01`)** | Tombol pemulihan berada dalam kartu daftar statis di bawah XP; saat energi `0/5` tidak ada arahan visual menenangkan. | Panel kanan desktop + **banner isi ulang cepat khusus HP** di Beranda saat energi `< 5`, serta modal detail ketika pil energi diklik. | Mencegah pengguna HP tersesat mencari cara isi ulang energi gratis. |
| **Efisiensi Mitigasi Audio (`UX-05`)** | Membutuhkan **2 klik** melalui reload halaman `?audio_error=1` lalu submit form konfirmasi kedua; tidak ada indikator visual suara. | **1 klik langsung** dari dalam kartu audio (`lesson.php`), dilengkapi indikator status pemutaran, tombol kecepatan lambat, animasi *waveform*, dan *tone* Web Audio. | Mengurangi friksi teknis dan menghemat waktu saat kondisi lingkungan bising. |
| **Pembatalan Aman (`Safety & Control`)** | Halaman `refill.php` fase kuis tidak menyediakan tombol batal/keluar jika pengguna berubah pikiran. | Tombol batal (`✕`) tersedia di header kiri atas pada seluruh fase `refill.php` maupun `lesson.php` dengan progres tetap tersimpan aman. | Memberikan rasa kontrol penuh kepada pengguna tanpa merasa terjebak. |
| **Kejelasan Istilah & Copywriting** | Terdapat istilah internal/kaku seperti `"Daftar Catatan Kesalahan (UX-02)"`, `"Latihan utama PRD & WS 12"`, dan `"Aktifkan Mode Jeda Sakit"`. | **0 kebocoran kode developer**; tab `"Ulasan"` lebih jelas dibanding `"Catatan"`, hitungan sinkron dengan item aktif, dan `"Mode Jeda Streak"` selaras untuk alasan sakit/ujian/keluarga. | Antarmuka terasa seperti produk ritel profesional siap pakai. |
| **Umpan Balik Interaksi & Validasi** | Validasi radio baru tampil setelah submit *reload* (`alert-warn`); promo & status berpindah lewat reload tanpa *toast*. | Tombol `Periksa Jawaban` otomatis *disabled* hingga opsi dipilih; *toast* non-blocking tampil di area bawah layar tanpa menutup header. | Mengurangi error salah tekan kosong dan mencegah elemen kontrol terhalang notifikasi. |
| **Cakupan Pengujian Otomatis** | Uji dasar (`tests/smoke_test.php`: 5 asersi CRUD inti). | Uji penerimaan menyeluruh (`tests/ux_acceptance_test.php`: memverifikasi `US-01`–`US-05`, zero jargon leak, token acak, & *UX Guardrails*). | Memastikan kualitas UX tidak rusak saat terjadi pengembangan lanjutan. |

---

## 2. Kesimpulan Perbandingan

Pendekatan **PRD Only** mampu menghasilkan aplikasi yang **berjalan secara fungsional** (seluruh tabel MySQL, kuis, energi, dan mode jeda tersedia), namun meninggalkan banyak **lubang kegunaan (*usability gaps*)** seperti alur ganti audio 2 langkah, ketiadaan tombol batal di kuis pemulihan, *microcopy* yang kaku/bocor jargon PRD, dan minimnya penuntun visual di layar seluler.

Penambahan paket **PRD + UX Skill** menjembatani jurang antara *"sekadar berfungsi"* dan *"siap dipakai dengan nyaman oleh pengguna nyata"*: memangkas jumlah klik pada mitigasi error, menghilangkan kebingungan navigasi seluler, memastikan *anti-dark-pattern* diterapkan secara konsisten di kode maupun UI, serta mempermudah verifikasi kualitas lewat *Acceptance Criteria* yang terukur.

---

## 3. Validasi Kuantitatif Responden (`Google Form`, `n = 5`)

Hasil perbandingan langsung (*A/B testing*) antara **https://duofree.infinityfreeapp.com/prd-only/** dan **https://duofree.infinityfreeapp.com/prd-ux-skill/index.php** melalui Google Form (`https://forms.gle/66JWqtDfxhgTfCK97`, `19 Desember 2026`) kepada `5` responden mahasiswa (`NF`, `RT`, `Angga`, `MD`, `RA`) menunjukkan:
- **Preferensi Pengguna (`100%`):** Seluruh `5 / 5` responden memilih **Versi PRD + UX Skill** lebih nyaman, jelas, dan mudah dipahami daripada *PRD Only*.
- **Skor Kepuasan Keseluruhan:** **`4,40 / 5,00` (`88,0%`)** dari 30 penilaian skala Likert (`Q1–Q6`), dengan skor tertinggi pada kemudahan alur awal (`Q1 = 4,80`), kejelasan Tata Bahasa (`Q3 = 4,60`), dan kenyamanan bebas iklan (`Q5 = 4,60`).
