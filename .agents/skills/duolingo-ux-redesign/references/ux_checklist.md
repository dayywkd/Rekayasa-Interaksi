# Referensi Wireframe Checklist & Skenario Uji Prototipe

## 1. Wireframe Checklist (7 Komponen Wajib Worksheet 12)

| Komponen | Bukti Penerapan pada Wireframe & Prototipe | Layar Terkait |
|---|---|---|
| **Navigation** | Bottom Navigation Bar 4 tab konsisten (`Belajar`, `Catatan`, `Jeda`, `Profil`), tombol kembali kontekstual, progress bar latihan, tombol `? Tata Bahasa`, dan navigasi balik tepat ke nomor soal terakhir. | Screen 1, 2, 3, 4, 6 |
| **Hierarchy** | Banner Unit 4 & jalur melengkung *stepping-stone* (`MULAI`) sebagai fokus beranda; urutan *top-down* Rumus → Perbandingan 2 Kolom → Contoh → CTA; penonjolan *bottom feedback drawer*; tombol `Latihan Pulihkan Energi (+2)` paling menonjol di Screen 4A. | Screen 1, 2, 3, 4, 5 |
| **CTA** | Label aksi konsisten: *Baca Catatan Tata Bahasa*, *MULAI*, *Saya Paham — Mulai Latihan*, *Periksa Jawaban*, *Latihan Pulihkan Energi (+2)*, *Lanjutkan Soal X/5*, *✕ Tutup*, dan *Aktifkan Mode Jeda*. | Screen 1–6 |
| **Content** | Lencana *Akun Gratis Aktif — Tanpa Biaya*, perbandingan 2 kolom kata kerja, 2 contoh kalimat + terjemahan, hitung mundur energi real-time, serta 3 kartu statistik XP, Akurasi, dan Streak. | Screen 1, 2, 4, 5, 6 |
| **Feedback** | Badge *Audio siap diputar* + animasi gelombang suara, *bottom drawer* hijau `Luar biasa!`, konfirmasi `+2 Energi Berhasil Terisi!`, maskot perayaan tuntas, dan perisai biru `Streak Terjaga`. | Screen 2, 3, 4B, 5, 6B |
| **Error state** | (1) Validasi kuning jika memeriksa sebelum memilih opsi; (2) *Bottom drawer* merah jawaban salah dgn kotak putih koreksi maks. 2 kalimat (Screen 3B); (3) Kartu kuning mitigasi audio gagal tanpa potong energi (Screen 3C). | Screen 3 |
| **Empty state** | (1) Tab *Catatan* sebelum ada kesalahan (`Belum Ada Kesalahan Tercatat` + maskot kaca pembesar + 2 CTA pemandu); (2) *Empty Energy State* `0/5` pada Screen 4A. | Screen 1B, 4A |

---

## 2. Matriks Skenario Pengujian Prototipe (`TC-01` – `TC-07`)

| ID Uji | Kebutuhan UX | Jalur Pengujian | Kriteria Lulus (*Expected Result*) |
|---|---|---|---|
| **TC-01** | UX-04 / US-04 | `S1 (Beranda)` → `Tab Catatan` | Nol pop-up saat dibuka; lencana Akun Gratis tampil; Tab Catatan menunjukkan *Empty State* lengkap dgn 2 CTA. |
| **TC-02** | UX-02 / US-02 | `S1` → `S2` → `S3` | Rumus, perbandingan 2 kolom, audio contoh, & tips tampil jelas; CTA masuk ke Soal 1/5. |
| **TC-03** | UX-02 / US-02 | `S3 (? Tata Bahasa)` → `S2` → `S3` | Kembali tepat ke nomor soal aktif tanpa mereset progres atau pilihan sebelumnya. |
| **TC-04** | UX-05 / US-05 | `S3 (Soal 2)` → `Audio bermasalah? Ganti soal` | Panel mitigasi muncul; klik *Ganti ke Soal Teks* menukar soal **tanpa mengurangi energi**. |
| **TC-05** | UX-01 & UX-02 | `S3 (Salah)` → `S4A (0/5)` → `S4B (3 soal)` → `S3` | Kotak koreksi 2 kalimat tampil & tersimpan di Bank Catatan; 3 soal kilat menambah `+2` energi & lanjut ke soal terakhir. |
| **TC-06** | UX-04 / US-04 | `S3 (Soal 5)` → `S5` → `✕ Tutup` → `S1` | 3 kartu metrik tampil; tombol `(✕)` langsung menutup kartu *Super Duolingo* pada `0 ms`. |
| **TC-07** | UX-03 / US-03 | `S1/S5` → `S6 (Mode Jeda 1–3 Hari)` → `S1` | Status berubah menjadi `Streak Terjaga` dan ikon header berubah dari `🔥` menjadi perisai `🛡` di Beranda. |
