# UX SPECIFICATION — DuoFree (PRD + UX Skill)

Dokumen ini mendefinisikan landasan pengalaman pengguna, etika interaksi (*anti-dark-pattern*), arsitektur informasi, dan standar bahasa (*microcopy*) untuk segmen pengguna akun gratis.

---

## 1. Prinsip Psikologis & Anti-Dark-Pattern

1. **Zero Anxiety Gamification (`UX-01` & `UX-03`):**
   - Energi habis (`0/5`) tidak diperlakukan sebagai hukuman menunggu 4 jam atau jebakan *paywall*; opsi gratis **Latihan Pulihkan Energi (+2)** diposisikan sebagai **Primary Action** (hijau paling menonjol), sejajar dengan informasi opsional *Super Duolingo*.
   - **Mode Jeda Streak (`1–3 Hari`)** membekukan rekor ratusan hari tanpa reset serta mengganti warna api oranye yang mendesak menjadi ikon perisai biru tenang (`🛡 Terjaga`).
2. **Transparansi Penuh Tanpa Tekanan Biaya (`UX-04`):**
   - Nol pop-up saat membuka aplikasi dan nol interupsi di tengah soal.
   - Lencana `"✓ Akun Gratis Aktif — Tanpa Biaya"` tampil di Beranda & Ringkasan Sesi.
   - Kartu promo *Super Duolingo* hanya muncul maksimal **1× di akhir sesi**, dengan tombol **`✕ Tutup`** aktif sejak `0 ms` (tanpa hitung mundur penahan klik).
3. **Scaffolding Kognitif Sebelum & Saat Kesalahan (`UX-02`):**
   - Pengguna baru maupun terburu-buru dapat membaca pola kalimat di `grammar.php` sebelum latihan atau langsung saat ragu di tengah soal (`? Tata Bahasa`).
   - Penjelasan saat menjawab salah dibatasi **maksimal 2 kalimat inti** (*micro-explanation*) agar mudah dicerna di layar HP dan otomatis tersimpan ke tab **Ulasan**.

---

## 2. Arsitektur Informasi & Penamaan Navigasi

Hasil *Blind Usability Testing* (Worksheet 13) memvalidasi beberapa penyempurnaan arsitektur informasi yang langsung dikunci dalam spesifikasi ini:
- **Urutan Kurikulum Kronologis:** `Bagian 1 • Unit 1` ditempatkan di posisi teratas dalam keadaan ringkas (bisa dibuka lewat *"Lihat Pelajaran"* bila sudah 100% tuntas), sehingga `Bagian 2 • Unit 2 (Aktif)` langsung berada pada fokus layar utama tanpa membingungkan urutan belajar pengguna.
- **Kejelasan Nama Tab Navigasi:**
  - `Belajar` (`index.php`) — Peta unit & status harian.
  - `Ulasan` (`notes.php`) — Daftar kesalahan yang perlu ditinjau (menggantikan label *"Catatan"* yang sempat dikira catatan teori tata bahasa).
  - `Jeda` (`pause.php`) — Pengaturan perlindungan streak saat sakit, ujian, atau urusan keluarga.
  - `Profil` (`profile.php`) — Data pelajar, manajemen *cache* (`< 100 MB`), pengaturan efek suara, dan alat simulasi uji.
- **Sinkronisasi Hitungan Aktif:** Jumlah pada badge `Ulasan`, kartu samping `Ulasan Kesalahan`, dan judul halaman `notes.php` selalu menghitung catatan yang belum ditandai paham (`mastered = 0`).

---

## 3. Aturan Bahasa (*Microcopy Guidelines*)

1. **Bebas Istilah Developer:** Seluruh teks UI dilarang memuat istilah internal (`UX-01..05`, `US-01..05`, `PRD v1.1`, `WS 12`, `Empty State`, atau simbol markdown `*...*`).
2. **Kontekstual & Netral pada Mode Jeda:** Label tombol dan status tidak boleh terkunci pada `"Mode Jeda Sakit"` / `"Saya Sudah Sehat"`, melainkan memakai teks universal **`"Mode Jeda Streak"`**, **`"Aktifkan Mode Jeda"`**, dan **`"Akhiri Mode Jeda & Lanjut Belajar"`** agar tetap selaras bila pengguna memilih alasan *Ujian / tugas mendadak* atau *Urusan keluarga*.
3. **Ringkasan Akurat:** Layar `summary.php` menampilkan *"Pelajaran diselesaikan: [Nama Pelajaran]"*, bukan *"Unit diselesaikan"* ketika masih ada pelajaran tersisa di unit tersebut.
