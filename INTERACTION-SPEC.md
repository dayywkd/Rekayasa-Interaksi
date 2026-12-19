# INTERACTION SPECIFICATION — DuoFree (PRD + UX Skill)

Dokumen ini menjabarkan arsitektur navigasi 6 layar, transisi *state*, pengendalian *edge-case*, dan aturan interaksi mikro pada aplikasi PHP **DuoFree (`prd-ux-skill/`)**.

---

## 1. Peta Transisi Layar (*Screen Navigation Flow*)

```
[Screen 1: Beranda (index.php)]
  ├── Klik "Baca Catatan Tata Bahasa" ──▶ [Screen 2: Grammar Notes (grammar.php?origin=home)]
  │                                            └── CTA "Saya Paham" ──▶ [Screen 3: Lesson]
  ├── Klik Node Pelajaran (MULAI) ────────▶ [Screen 3: Lesson (lesson.php)] (bila energi > 0)
  │     │                                      └── bila energi == 0 ──▶ [Screen 4: Refill]
  │     ├── Klik "? Tata Bahasa" ─────────▶ [Screen 2 (origin=lesson)] ──▶ balik tepat ke Soal X
  │     ├── Klik "Ganti ke Soal Teks" ────▶ Tukar Soal 1-Klik tanpa potong energi
  │     ├── Jawab Salah -> Energi 0/5 ────▶ [Screen 4: Refill (refill.php)]
  │     │                                      ├── Tombol ✕ ──▶ Kembali ke Beranda (progres aman)
  │     │                                      └── Selesai 3 soal (+2) ──▶ Kembali tepat Soal X
  │     └── Selesai Soal Terakhir ────────▶ [Screen 5: Summary (summary.php)]
  │                                            ├── Klik ✕ Tutup Promo (0 ms delay)
  │                                            └── CTA ke Beranda / Atur Mode Jeda
  ├── Tab "Ulasan" (notes.php) ───────────▶ Tinjau & tandai paham catatan salah (sinkron badge)
  ├── Tab "Jeda" / Pil Streak (pause.php) ▶ [Screen 6: Mode Jeda Streak 1–3 Hari]
  └── Tab "Profil" (profile.php) ─────────▶ Bersihkan Cache (< 100 MB), Toggle Suara, & Reset Uji
```

---

## 2. Spesifikasi Interaksi Kritis

### 2.1. Konteks Soal Persisten (`active_q_index`)
- Disimpan di database MySQL/SQLite (`user_state.active_unit_id`, `active_lesson_id`, `active_q_index`, `replaced_question_ids`).
- Pengguna yang keluar sementara ke **Catatan Tata Bahasa (`? Tata Bahasa`)** atau dialihkan ke **Pemulihan Energi (`refill.php`)** akibat kehabisan energi di soal ke-2 akan kembali ke **Soal #2**, bukan ke Soal #1.

### 2.2. Mitigasi Audio Error 1-Klik (*Zero Friction Fallback*)
- Di halaman latihan (`lesson.php`), setiap soal bertipe `listening` menampilkan kartu biru dengan:
  1. Tombol **Putar Audio (`Normal`)** & **Lambat** menggunakan Web Speech API (`speechSynthesis`) + efek nada Web Audio API, lengkap dengan indikator visual *status pemutaran* (`● Sedang memutar suara...`) dan animasi *waveform* 5 batang.
  2. Tombol **1-klik langsung** `⇄ Audio bermasalah? Ganti langsung ke Soal Teks (Gratis)` yang langsung mengirim aksi `replace_audio` (`POST`), menyimpan ID soal pada `replaced_question_ids`, dan menampilkan `fallback_prompt` **tanpa mengurangi `battery`**.
  3. *(Peningkatan dari versi PRD-Only dan temuan Worksheet 13: menghilangkan keharusan menekan tombol dua kali lewat kotak konfirmasi terpisah).*

### 2.3. State Tombol & Validasi Input
- Tombol **`Periksa Jawaban`** pada `lesson.php` dan **`Periksa`** pada `refill.php` menggunakan status seragam **`disabled`** sebelum pengguna memilih salah satu opsi jawaban; segera aktif penuh setelah opsi radio dipilih (*JavaScript event listener* `change`).
- Saat jawaban diperiksa, pilihan terkunci, kartu opsi yang salah berwarna merah dan kunci jawaban benar berwarna hijau, dan *bottom feedback drawer* muncul di bagian bawah layar.

### 2.4. Pembatalan Aman & Non-Blocking Feedback
- **`refill.php`:** Menyediakan tombol batal (`✕`) di pojok kiri atas baik pada halaman *Empty Energy State* maupun saat mengerjakan 3 soal kuis kilat.
- **Toast Notifikasi:** Setiap aksi sukses (mis. ganti soal audio, tutup promo, aktifkan Mode Jeda, bersihkan cache, toggle suara) memicu *toast* non-blocking di area bawah layar agar tidak menghalangi tombol kontrol di header atas.
