# ACCEPTANCE CRITERIA — DuoFree (PRD + UX Skill)

Dokumen ini mengunci kriteria lulus (*Definition of Done*) yang dapat diuji secara fungsional, visual, maupun perilaku UX untuk seluruh kebutuhan **`US-01` s.d. `US-05`** serta hasil perbaikan **Worksheet 13 (`P1–P3`)**.

---

## 1. Kriteria Penerimaan per User Story (`US-01` – `US-05`)

| ID Story | Kriteria Penerimaan Terukur (*Given / When / Then*) | Metode Verifikasi |
|---|---|---|
| **US-01** *(Pemulihan Energi Instan)* | **Given** energi pengguna `0/5` (atau `< 5`), **When** pengguna membuka `refill.php`, **Then** tampil opsi utama **"⚡ Latihan Pulihkan Energi (+2)"** sejajar opsi opsional Super Duolingo dan tersedia tombol keluar `✕`. Menyelesaikan **3 soal ulasan singkat** tanpa penalti energi wajib menambah **`+2` energi** (`battery = min(5, battery + 2)`) dan tombol **"▶ Lanjutkan Soal X"** mengembalikan pengguna **tepat ke `active_q_index` terakhir** di `lesson.php`. | `prd-ux-skill/tests/ux_acceptance_test.php` (`testUs01RefillAndResume`) |
| **US-02** *(Scaffolding & Koreksi Tata Bahasa)* | **Given** pengguna berada di Beranda (`index.php`) atau tengah kuis (`lesson.php`), **When** pengguna menekan *"Baca Catatan Tata Bahasa"* atau `? Tata Bahasa`, **Then** materi rumus, tabel perbandingan subjek, dan tips terbuka tanpa mereset nomor soal aktif. **When** jawaban salah, **Then** penjelasan koreksi tampil maksimal **2 kalimat** dan tersimpan ke tabel `mistakes` (ditandai `mastered = 0`), sehingga hitungan badge `Ulasan` langsung bertambah sesuai catatan belum dipahami. | `prd-ux-skill/tests/ux_acceptance_test.php` (`testUs02GrammarAndMistakes`) |
| **US-03** *(Mode Jeda Streak)* | **Given** pengguna berhalangan (sakit, ujian, atau urusan darurat), **When** memilih durasi `1`, `2`, atau `3` hari di `pause.php` dan menekan **"🛡 Aktifkan Mode Jeda"**, **Then** `streak_paused = 1`, angka `streak_days` (`124`) tidak direset, `pause_until` bertambah sesuai durasi, label tombol menggunakan istilah netral dinamis, dan badge header berubah tenang menjadi `🛡 124 • Terjaga`. | `prd-ux-skill/tests/ux_acceptance_test.php` (`testUs03StreakPause`) |
| **US-04** *(Bebas Pop-up & Anti-Dark-Pattern)* | **Given** pengguna membuka Beranda atau sedang mengerjakan soal, **Then** terdapat **0 modal promosi** yang menghalangi alur. Penanda `"✓ Akun Gratis Aktif — Tanpa Biaya"` tampil jelas. Di layar `summary.php`, kartu promosi opsional maksimal muncul **1× per sesi** dengan tombol **`✕ Tutup`** aktif sejak `0 ms`. | Inspeksi UI `index.php`, `lesson.php`, `summary.php` + DB flag `promo_dismissed` |
| **US-05** *(Keandalan Audio & Manajemen Cache)* | **Given** soal bertipe `listening` di `lesson.php`, **When** pengguna menekan tombol **1-klik** `"Audio bermasalah? Ganti langsung ke Soal Teks (Gratis)"`, **Then** soal langsung bertukar ke `fallback_prompt` dan **kuota energi tetap utuh (0 penalti)**. Apabila `cache_mb > 100`, sistem otomatis membersihkan cache menjadi `8 MB` dan mencatat `last_cache_cleanup_at`. | `prd-ux-skill/tests/ux_acceptance_test.php` (`testUs05AudioFallbackAndAutoClean`) |

---

## 2. Kriteria Lulus Tambahan Pasca-Usability Testing (Temuan P1–P3 Worksheet 13)

1. **Zero Jargon Leak (`P1`):** Tidak ada teks `UX-01..UX-05`, `US-01..US-05`, `PRD v1.1`, `WS 12`, atau tanda `*...*` markdown pada label yang dibaca pelajar biasa di seluruh halaman PHP.
2. **Audio Mitigation 1-Klik (`P1`):** Mengganti soal *listening* menjadi soal teks hanya membutuhkan **1 kali klik** langsung (bukan alur 2 langkah klik).
3. **Mobile Energy Discoverability (`P1`):** Pada viewport seluler (`< 960px`), saat `battery < max_battery`, kartu/banner *"Kuota Energi X/5 • Isi Ulang (+2)"* tampil di Beranda di atas daftar unit.
4. **Non-Blocking Feedback & Konsistensi Kontrol (`P2`):**
   - Toast notifikasi berada di bawah layar (`pointer-events: none`) dan tidak menutupi header/progress bar.
   - Layar `refill.php` memiliki tombol keluar/batal (`✕`) di pojok kiri atas.
   - Tombol `Periksa Jawaban` di `lesson.php` berstatus `disabled` sebelum opsi dipilih.
   - Tab `Ulasan` (`notes.php`) menampilkan jumlah catatan aktif (`mastered = 0`) yang sinkron dengan badge navigasi.
5. **Chronological Curriculum & Mobile Wrapping (`P3`):** Bagian 1 tampil lebih dulu dalam keadaan ringkas (bisa dibuka) sehingga Bagian 2 (Aktif) langsung terlihat; tombol di `profile.php` membungkus teks rapi di lebar `390px`.
