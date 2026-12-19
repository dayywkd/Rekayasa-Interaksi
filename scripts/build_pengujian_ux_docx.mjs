import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const OUT_DIR = 'c:\\Users\\ASUS\\Tugas RI\\pengujian-ux';

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[i] = c >>> 0;
  }
  return t;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function createZip(entries) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;
  for (const e of entries) {
    const nameBuf = Buffer.from(e.name.replace(/\\/g, '/'), 'utf8');
    const rawBuf = Buffer.isBuffer(e.data) ? e.data : Buffer.from(e.data, 'utf8');
    const crc = crc32(rawBuf);
    const comp = zlib.deflateRawSync(rawBuf);
    const lfh = Buffer.alloc(30);
    lfh.writeUInt32LE(0x04034b50, 0);
    lfh.writeUInt16LE(20, 4);
    lfh.writeUInt16LE(0x0800, 6);
    lfh.writeUInt16LE(8, 8);
    lfh.writeUInt16LE(0x5200, 10);
    lfh.writeUInt16LE(0x5d75, 12);
    lfh.writeUInt32LE(crc, 14);
    lfh.writeUInt32LE(comp.length, 18);
    lfh.writeUInt32LE(rawBuf.length, 22);
    lfh.writeUInt16LE(nameBuf.length, 26);
    lfh.writeUInt16LE(0, 28);
    localParts.push(lfh, nameBuf, comp);

    const cdh = Buffer.alloc(46);
    cdh.writeUInt32LE(0x02014b50, 0);
    cdh.writeUInt16LE(20, 4);
    cdh.writeUInt16LE(20, 6);
    cdh.writeUInt16LE(0x0800, 8);
    cdh.writeUInt16LE(8, 10);
    cdh.writeUInt16LE(0x5200, 12);
    cdh.writeUInt16LE(0x5d75, 14);
    cdh.writeUInt32LE(crc, 16);
    cdh.writeUInt32LE(comp.length, 20);
    cdh.writeUInt32LE(rawBuf.length, 24);
    cdh.writeUInt16LE(nameBuf.length, 28);
    cdh.writeUInt32LE(offset, 42);
    centralParts.push(cdh, nameBuf);
    offset += lfh.length + nameBuf.length + comp.length;
  }
  const centralBuf = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  return Buffer.concat([...localParts, centralBuf, eocd]);
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function run(text, opts = {}) {
  const rPr = [];
  if (opts.bold) rPr.push('<w:b/>');
  if (opts.italic) rPr.push('<w:i/>');
  if (opts.color) rPr.push(`<w:color w:val="${opts.color}"/>`);
  if (opts.size) rPr.push(`<w:sz w:val="${opts.size * 2}"/><w:szCs w:val="${opts.size * 2}"/>`);
  const inner = String(text).split('\n').map((seg) => `<w:t xml:space="preserve">${esc(seg)}</w:t>`).join('<w:br/>');
  return `<w:r>${rPr.length ? `<w:rPr>${rPr.join('')}</w:rPr>` : ''}${inner}</w:r>`;
}

function p(runsXml, opts = {}) {
  const pPr = [];
  if (opts.keepNext) pPr.push('<w:keepNext/>');
  if (opts.align) pPr.push(`<w:jc w:val="${opts.align}"/>`);
  if (opts.indentLeft) pPr.push(`<w:ind w:left="${opts.indentLeft}" w:hanging="${opts.hanging ?? 0}"/>`);
  pPr.push(`<w:spacing w:before="${opts.spaceBefore ?? 40}" w:after="${opts.spaceAfter ?? 80}" w:line="264" w:lineRule="auto"/>`);
  return `<w:p><w:pPr>${pPr.join('')}</w:pPr>${runsXml}</w:p>`;
}

function h1(text) { return p(run(text, { bold: true, size: 14, color: '0F172A' }), { keepNext: true, spaceBefore: 180, spaceAfter: 70 }); }
function h2(text) { return p(run(text, { bold: true, size: 11.5, color: '1E293B' }), { keepNext: true, spaceBefore: 140, spaceAfter: 60 }); }

function makeTable(headers, rows, widths) {
  const total = widths.reduce((a, b) => a + b, 0);
  const grid = widths.map((w) => `<w:gridCol w:w="${w}"/>`).join('');
  const hCells = headers.map((h, i) => `<w:tc><w:tcPr><w:tcW w:w="${widths[i]}" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="F1F5F9"/></w:tcPr>${p(run(h, { bold: true, size: 9, color: '0F172A' }), { spaceBefore: 35, spaceAfter: 35, align: i >= 2 && headers.length >= 6 ? 'center' : 'left' })}</w:tc>`).join('');
  const bRows = rows.map((row) => `<w:tr>${row.map((cell, i) => `<w:tc><w:tcPr><w:tcW w:w="${widths[i]}" w:type="dxa"/></w:tcPr>${p(run(cell, { size: 9, bold: i === 0 }), { spaceBefore: 35, spaceAfter: 35, align: i >= 2 && headers.length >= 6 ? 'center' : 'left' })}</w:tc>`).join('')}</w:tr>`).join('');
  return `<w:tbl><w:tblPr><w:tblW w:w="${total}" w:type="dxa"/><w:tblBorders><w:top w:val="single" w:sz="6" w:color="334155"/><w:left w:val="single" w:sz="6" w:color="334155"/><w:bottom w:val="single" w:sz="6" w:color="334155"/><w:right w:val="single" w:sz="6" w:color="334155"/><w:insideH w:val="single" w:sz="4" w:color="64748B"/><w:insideV w:val="single" w:sz="4" w:color="64748B"/></w:tblBorders></w:tblPr><w:tblGrid>${grid}</w:tblGrid><w:tr><w:trPr><w:tblHeader/></w:trPr>${hCells}</w:tr>${bRows}</w:tbl>`;
}

function writeSimpleDocx(outPath, bodyArr) {
  const docXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${bodyArr.join('')}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1000" w:right="1000" w:bottom="1000" w:left="1000"/></w:sectPr></w:body></w:document>`;
  const buf = createZip([
    { name: '[Content_Types].xml', data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>' },
    { name: '_rels/.rels', data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>' },
    { name: 'word/document.xml', data: docXml }
  ]);
  fs.writeFileSync(outPath, buf);
  console.log(`Built ${outPath} (${buf.length} bytes)`);
}

// 1. KUESIONER DOCX (5.1)
const kuesionerBody = [
  h1('KUESIONER PENGUJIAN USABILITY & UX — APLIKASI DUOFREE'),
  p(run('Mata Kuliah: Rekayasa Interaksi (UX) | Peneliti: Uday Abdul Rozaq Wakid (NIM: 202310370311272)', { size: 9.5, color: '475569' })),
  p(run('Tautan Google Form Ringkas Aktif (n = 5): https://forms.gle/66JWqtDfxhgTfCK97 | Aplikasi Uji: https://duofree.infinityfreeapp.com/prd-only/ & https://duofree.infinityfreeapp.com/prd-ux-skill/index.php', { bold: true, size: 9, color: '0F172A' })),
  p(run('Petunjuk: Responden diminta mencoba kedua versi Aplikasi DuoFree terlebih dahulu selama 3–5 menit, lalu memberi skor 1 s.d. 5 (1 = Sangat Tidak Setuju/Sulit, 5 = Sangat Setuju/Mudah). Di bawah ini tersaji instrumen akademik lengkap (10 butir SUS + 5 butir UX + Perbandingan A/B) yang dipadatkan menjadi 6 indikator utama Q1–Q6 + A/B + 2 isian terbuka di Google Form.', { italic: true, size: 9.5 })),
  h2('Bagian A — Identitas Responden'),
  p(run('• Nama / Inisial: _____________________________________   • Usia / Pekerjaan: ________________________', { size: 10 })),
  p(run('• Pernah memakai Duolingo Akun Gratis? [  ] Ya   [  ] Tidak   • Tanggal Pengisian: ____ / ____ / 2026', { size: 10 })),
  h2('Bagian B — Kuesioner Standar System Usability Scale (SUS)'),
  makeTable(
    ['No', 'Pernyataan', '1', '2', '3', '4', '5'],
    [
      ['S1', 'Saya berpikir akan sering menggunakan aplikasi pembelajaran ini lagi.', '[ ]', '[ ]', '[ ]', '[ ]', '[ ]'],
      ['S2', 'Saya merasa aplikasi ini terlalu rumit padahal seharusnya bisa lebih sederhana.', '[ ]', '[ ]', '[ ]', '[ ]', '[ ]'],
      ['S3', 'Saya merasa aplikasi ini mudah digunakan sejak pertama kali dibuka.', '[ ]', '[ ]', '[ ]', '[ ]', '[ ]'],
      ['S4', 'Saya merasa memerlukan bantuan orang lain untuk dapat menggunakan aplikasi ini.', '[ ]', '[ ]', '[ ]', '[ ]', '[ ]'],
      ['S5', 'Saya merasa fitur-fitur di aplikasi ini (Tata Bahasa, Isi Ulang, Jeda, Ulasan) terintegrasi dengan baik.', '[ ]', '[ ]', '[ ]', '[ ]', '[ ]'],
      ['S6', 'Saya merasa terlalu banyak inkonsistensi istilah, tombol, atau tata letak pada aplikasi ini.', '[ ]', '[ ]', '[ ]', '[ ]', '[ ]'],
      ['S7', 'Saya membayangkan sebagian besar mahasiswa lain akan cepat belajar menggunakan aplikasi ini.', '[ ]', '[ ]', '[ ]', '[ ]', '[ ]'],
      ['S8', 'Saya merasa aplikasi ini sangat membingungkan atau merepotkan saat dipakai.', '[ ]', '[ ]', '[ ]', '[ ]', '[ ]'],
      ['S9', 'Saya merasa sangat percaya diri saat mengerjakan latihan dan mengelola energi di aplikasi ini.', '[ ]', '[ ]', '[ ]', '[ ]', '[ ]'],
      ['S10', 'Saya harus mempelajari banyak istilah asing terlebih dahulu sebelum dapat memakai aplikasi ini.', '[ ]', '[ ]', '[ ]', '[ ]', '[ ]']
    ],
    [550, 6296, 620, 620, 620, 620, 580]
  ),
  h2('Bagian C — Penilaian Kebutuhan UX Spesifik (UX-01 s.d. UX-05)'),
  makeTable(
    ['Kode', 'Aspek Fitur UX', '1', '2', '3', '4', '5'],
    [
      ['UX-01', 'Fitur Latihan Pulihkan Energi (+2) mudah ditemukan dan membantu lanjut belajar tanpa menunggu.', '[ ]', '[ ]', '[ ]', '[ ]', '[ ]'],
      ['UX-02', 'Catatan Tata Bahasa dan pembahasan singkat 2 kalimat membantu memahami pola kalimat.', '[ ]', '[ ]', '[ ]', '[ ]', '[ ]'],
      ['UX-03', 'Mode Jeda Streak (1–3 Hari) membuat saya tenang saat sakit, ujian, atau ada urusan darurat.', '[ ]', '[ ]', '[ ]', '[ ]', '[ ]'],
      ['UX-04', 'Saya nyaman belajar karena bebas pop-up iklan di tengah sesi & penawaran mudah ditutup.', '[ ]', '[ ]', '[ ]', '[ ]', '[ ]'],
      ['UX-05', 'Opsi ganti soal audio ke teks (gratis) & manajemen cache lokal mudah ditemukan.', '[ ]', '[ ]', '[ ]', '[ ]', '[ ]']
    ],
    [700, 6146, 620, 620, 620, 620, 580]
  ),
  h2('Bagian D — Perbandingan & Masukan Terbuka'),
  p(run('1. Mana yang terasa lebih nyaman & mudah dipahami?   [  ] Versi PRD Only   [  ] Versi PRD + UX Skill   [  ] Sama saja', { size: 10 })),
  p(run('2. Bagian mana yang masih membingungkan / perlu diperbaiki? _______________________________________________________', { size: 10 })),
  p(run('3. Fitur apa yang paling membantu bagi pengguna akun gratis? _______________________________________________________', { size: 10 }))
];
writeSimpleDocx(path.join(OUT_DIR, '01_Kuesioner_Usability_DuoFree.docx'), kuesionerBody);

// 2. ANALISA HASIL KUESIONER DOCX (5.3 — DATA ASLI GOOGLE FORM)
const analisaBody = [
  h1('ANALISA HASIL KUESIONER USABILITY & UX — DUOFREE'),
  p(run('Peneliti: Uday Abdul Rozaq Wakid (NIM: 202310370311272) | Mata Kuliah: Rekayasa Interaksi (UX)', { size: 9.5, color: '475569' })),
  p(run('Google Form: https://forms.gle/66JWqtDfxhgTfCK97 | Folder Bukti Drive: https://drive.google.com/drive/folders/1zzxOEH6_mp_nMBTk-SG0FnmoUXaQrXCq?usp=sharing', { bold: true, size: 9, color: '1E293B' })),
  p(run('Objek Uji: PRD Only (duofree.infinityfreeapp.com/prd-only/) vs PRD + UX Skill (duofree.infinityfreeapp.com/prd-ux-skill/index.php)', { size: 9, color: '334155' })),
  h2('1. Rekapitulasi Jawaban Mentah Responden (19 Desember 2026, n = 5)'),
  makeTable(
    ['Resp.', 'Waktu Isi', 'Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6', 'Rata2', 'Pilihan Terbaik'],
    [
      ['R1: NF\n(Mahasiswa)', '12/19 08:37:11', '4', '3', '4', '5', '4', '4', '4,00', 'Versi PRD + UX Skill'],
      ['R2: RT\n(Mahasiswa)', '12/19 08:38:01', '5', '3', '4', '2', '5', '5', '4,00', 'Versi PRD + UX Skill'],
      ['R3: Angga\n(Mahasiswa)', '12/19 08:39:08', '5', '4', '5', '5', '5', '4', '4,67', 'Versi PRD + UX Skill'],
      ['R4: MD\n(Mahasiswa)', '12/19 08:39:43', '5', '4', '5', '5', '4', '4', '4,50', 'Versi PRD + UX Skill'],
      ['R5: RA\n(Mahasiswa)', '12/19 08:40:49', '5', '4', '5', '5', '5', '5', '4,83', 'Versi PRD + UX Skill'],
      ['Rata-Rata', 'n = 5 Resp.', '4,80', '3,60', '4,60', '4,40', '4,60', '4,40', '4,40', '5 / 5 (100%) PRD+UX Skill']
    ],
    [1100, 1450, 560, 560, 560, 560, 560, 560, 840, 3156]
  ),
  h2('2. Masukan Terbuka Responden (Kendala & Saran Perbaikan)'),
  makeTable(
    ['Responden', 'Kendala / Kebingungan', 'Saran Perbaikan'],
    [
      ['R1 — NF (Mahasiswa)', 'tidak ada', 'sudah bagus'],
      ['R2 — RT (Mahasiswa)', 'semua tombol sudah sesuai', 'sudah cukup menurut saya'],
      ['R3 — Angga (Mahasiswa)', 'sudah sesuai semua tidak ada yang membuat saya bingung', 'semua fitur sudah sesuai tidak perlu ada perbaikan'],
      ['R4 — MD (Mahasiswa)', 'tidak ada', '-'],
      ['R5 — RA (Mahasiswa)', '-', '-']
    ],
    [1900, 4000, 4006]
  ),
  h2('3. Rekapitulasi Skor per Indikator Kuesioner (Q1–Q6) & Interpretasi'),
  makeTable(
    ['Kode & Indikator Penilaian', 'NF', 'RT', 'Angga', 'MD', 'RA', 'Rata-Rata & (%)'],
    [
      ['Q1. Alur & tombol utama mudah dipahami sejak awal', '4', '5', '5', '5', '5', '4,80 (96,0%)'],
      ['Q2. Kemudahan menemukan Pulihkan Energi (UX-01)', '3', '3', '4', '4', '4', '3,60 (72,0%)'],
      ['Q3. Kejelasan Catatan Tata Bahasa & koreksi (UX-02)', '4', '4', '5', '5', '5', '4,60 (92,0%)'],
      ['Q4. Kebermanfaatan Mode Jeda Streak (UX-03)', '5', '2', '5', '5', '5', '4,40 (88,0%)'],
      ['Q5. Kenyamanan bebas pop-up & tutup promo (UX-04)', '4', '5', '5', '4', '5', '4,60 (92,0%)'],
      ['Q6. Bantuan Ganti Audio & Ulasan Kesalahan (UX-05)', '4', '5', '4', '4', '5', '4,40 (88,0%)'],
      ['Total Rata-Rata (30 Penilaian Likert) & A/B Test', '4,00', '4,00', '4,67', '4,50', '4,83', '4,40 / 5,00 (88,0%)']
    ],
    [4306, 750, 750, 850, 750, 750, 1750]
  ),
  h2('4. Kesimpulan & Keterkaitan dengan Uji Blind Walkthrough (U1–U5)'),
  p(run('• Dominasi Versi PRD + UX Skill (100%): Seluruh 5 responden Google Form memilih Versi PRD + UX Skill dibanding PRD Only, dengan skor kepuasan keseluruhan 4,40 / 5,00 (88,0%).', { size: 10 })),
  p(run('• Validasi Silang Temuan UX-01 (Q2 = 3,60): Skor terendah kuesioner berada pada Q2 (NF=3, RT=3), memvalidasi temuan Blind Evaluation (U1–U4) bahwa akses Pulihkan Energi membutuhkan penanda visual lebih jelas di beranda/seluler.', { size: 10 })),
  p(run('• Masukan Lanjutan UX-03 (Q4 = 4,40): Responden RT memberi nilai 2 pada kejelasan Mode Jeda Streak meski 4 responden lain memberi nilai 5, sehingga penjelas kontekstual fitur jeda masih relevan ditingkatkan di beranda.', { size: 10 }))
];
writeSimpleDocx(path.join(OUT_DIR, '03_Analisa_Hasil_Kuesioner.docx'), analisaBody);
