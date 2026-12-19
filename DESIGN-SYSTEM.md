# DESIGN SYSTEM — DuoFree (PRD + UX Skill)

Sistem desain visual **DuoFree** mengadaptasi estetika modern dan *tactile* khas Duolingo untuk aplikasi web PHP responsif (Desktop 3-Kolom + Mobile App Bar) dengan kontras jelas dan hierarki fokus belajar.

---

## 1. Token Warna (*Color Palette Tokens*)

| Token CSS | Nilai Hex | Fungsi & Makna Emosional |
|---|---|---|
| `--duo-green` / `--duo-green-lip` | `#58CC02` / `#58A700` | Aksi primer (*MULAI*, *Periksa*, Unit Aktif), progres selesai, pencapaian positif. |
| `--duo-green-soft` / `--duo-green-ink` | `#D7FFB8` / `#46A302` | Latar *feedback* jawaban benar, pil lencana akun gratis, status audio siap. |
| `--duo-blue` / `--duo-blue-lip` | `#1CB0F6` / `#1899D6` | *Scaffolding* tata bahasa, Mode Jeda *Streak Terjaga*, aksi informasi netral. |
| `--duo-blue-soft` / `--duo-blue-ink` | `#DDF4FF` / `#1485BD` | Navigasi tab aktif, kartu rumus tata bahasa, kartu status perisai. |
| `--duo-orange` / `--duo-orange-soft` | `#FF9600` / `#FFF4E5` | Indikator *streak* harian normal & peringatan energi menipis (`1/5`–`4/5`). |
| `--duo-red` / `--duo-red-lip` | `#FF4B4B` / `#EA2B2B` | *Moment of Truth* energi `0/5` dan *bottom drawer* koreksi jawaban salah. |
| `--duo-yellow` / `--duo-yellow-lip` | `#FFC800` / `#E5A900` | Node pelajaran tuntas, target XP harian, kartu tips anti-keliru. |
| `--duo-purple` / `--duo-purple-lip` | `#6E44FF` / `#532FD1` | Kartu opsional *Super Duolingo* di akhir sesi (hanya 1×). |
| `--ink` / `--ink-muted` / `--line` | `#3C3C3C` / `#777777` / `#E5E5E5` | Tipografi konten, teks sekunder, serta garis tepi kartu & tombol. |

---

## 2. Tipografi & Skala Hirarki

- **Font Stack:** `'Nunito', 'Segoe UI Rounded', 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif` (tebal & bersahabat untuk pembacaan cepat).
- **Judul Halaman (`.h-title`):** `18px–22px`, `font-weight: 900`, `line-height: 1.25`.
- **Label Kategori (`.lbl-xs`):** `11px`, `font-weight: 900`, huruf kapital berjarak `letter-spacing: 0.06em`.
- **Isi & Penjelasan (`.h-sub` / Koreksi):** `13px–14px`, `line-height: 1.45`–`1.5`, maksimal 2 kalimat pada koreksi salah.

---

## 3. Komponen Taktil & Pola Responsif

1. **Tombol 3D Taktil (`.duo-btn`):**
   - `border-radius: 16px`, `border: 2px solid transparent`, `border-bottom-width: 4px`.
   - Kondisi tekan (`:active:not(:disabled)`): turun `translateY(2px)` dengan `border-bottom-width: 2px`.
   - Kondisi `disabled`: `opacity: 0.52`, `cursor: not-allowed` (wajib dipakai pada tombol *Periksa Jawaban* sebelum opsi dipilih).
   - Pada layar `<= 460px`: `white-space: normal; overflow-wrap: anywhere` agar tombol panjang di Profil tidak pernah meluber keluar layar.
2. **Kerangka Responsif (`< 960px` vs `>= 960px`):**
   - **Desktop (`>= 960px`):** 3 kolom (`244px` sidebar kiri tetap · `max-width: 610px` konten jalur belajar tengah · `320px` panel status kanan).
   - **Mobile (`< 960px`):** `.mobile-topbar` (bendera, *streak*, energi) + banner `.mobile-energy-banner` (tampil saat energi `< 5`) + `.mobile-bottom-nav` 4 tab sejajar (`Belajar`, `Ulasan`, `Jeda`, `Profil`).
3. **Jalur Belajar (*Winding Stepping-Stone Path*):**
   - Lingkaran node `74×68px` (`border-radius: 50%`) disusun berzig-zag dengan balon **`MULAI`** beranimasi halus di atas node aktif, didampingi maskot burung hantu SVG (`OwlMascot`).
4. **Maskot Burung Hantu SVG 5 Ekspresi:**
   - `happy` (beranda & selesai), `glasses` (catatan tata bahasa), `sad` (energi `0/5`), `shield` (mode jeda streak terjaga), `search` (*empty state* ulasan kesalahan).
5. **Non-Blocking Toast (`.toast-banner`):**
   - Diposisikan di bagian bawah layar (`bottom: 84px` pada seluler, `bottom: 24px` pada desktop) dengan `pointer-events: none` sehingga tidak pernah menutupi pil header maupun *progress bar*.
