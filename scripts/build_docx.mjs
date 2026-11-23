import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const WORKSPACE = 'c:\\Users\\ASUS\\Tugas RI';
const WIREFRAME_DIR = path.join(WORKSPACE, 'wireframes');
const OUT_DOCX = path.join(WORKSPACE, '202310370311272_UdayAbdulRozaqWakid_Worksheet12_WireframePrototype.docx');

// =========================================================================
// MINIMAL ZERO-DEPENDENCY ZIP WRITER WITH ACCURATE UNSIGNED CRC-32
// =========================================================================
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xFFFFFFFF;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xFF] ^ (c >>> 8);
  }
  return (c ^ 0xFFFFFFFF) >>> 0;
}

function createZip(entries) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBuf = Buffer.from(entry.name.replace(/\\/g, '/'), 'utf8');
    const rawBuf = Buffer.isBuffer(entry.data) ? entry.data : Buffer.from(entry.data, 'utf8');
    const crc = crc32(rawBuf);
    const compressed = entry.store ? rawBuf : zlib.deflateRawSync(rawBuf);
    const method = entry.store ? 0 : 8;

    const lfh = Buffer.alloc(30);
    lfh.writeUInt32LE(0x04034B50, 0); // Local file header signature
    lfh.writeUInt16LE(20, 4);         // Version needed to extract (2.0)
    lfh.writeUInt16LE(0x0800, 6);     // UTF-8 filename flag
    lfh.writeUInt16LE(method, 8);     // Compression method
    lfh.writeUInt16LE(0x5200, 10);    // Mod time
    lfh.writeUInt16LE(0x5D75, 12);    // Mod date
    lfh.writeUInt32LE(crc, 14);       // CRC-32
    lfh.writeUInt32LE(compressed.length, 18); // Compressed size
    lfh.writeUInt32LE(rawBuf.length, 22);     // Uncompressed size
    lfh.writeUInt16LE(nameBuf.length, 26);    // File name length
    lfh.writeUInt16LE(0, 28);                 // Extra field length

    localParts.push(lfh, nameBuf, compressed);

    const cdh = Buffer.alloc(46);
    cdh.writeUInt32LE(0x02014B50, 0); // Central directory file header signature
    cdh.writeUInt16LE(20, 4);         // Version made by
    cdh.writeUInt16LE(20, 6);         // Version needed
    cdh.writeUInt16LE(0x0800, 8);     // UTF-8 flag
    cdh.writeUInt16LE(method, 10);    // Compression method
    cdh.writeUInt16LE(0x5200, 12);    // Mod time
    cdh.writeUInt16LE(0x5D75, 14);    // Mod date
    cdh.writeUInt32LE(crc, 16);       // CRC-32
    cdh.writeUInt32LE(compressed.length, 20); // Compressed size
    cdh.writeUInt32LE(rawBuf.length, 24);     // Uncompressed size
    cdh.writeUInt16LE(nameBuf.length, 28);    // File name length
    cdh.writeUInt16LE(0, 30);         // Extra field length
    cdh.writeUInt16LE(0, 32);         // Comment length
    cdh.writeUInt16LE(0, 34);         // Disk number start
    cdh.writeUInt16LE(0, 36);         // Internal attributes
    cdh.writeUInt32LE(0, 38);         // External attributes
    cdh.writeUInt32LE(offset, 42);    // Relative offset of local header

    centralParts.push(cdh, nameBuf);
    offset += lfh.length + nameBuf.length + compressed.length;
  }

  const centralBuf = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054B50, 0); // End of central dir signature
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, centralBuf, eocd]);
}

// =========================================================================
// OOXML HELPERS
// =========================================================================
function esc(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function run(text, opts = {}) {
  const rPr = [];
  if (opts.bold) rPr.push('<w:b/>');
  if (opts.italic) rPr.push('<w:i/>');
  if (opts.color) rPr.push(`<w:color w:val="${opts.color}"/>`);
  if (opts.size) rPr.push(`<w:sz w:val="${opts.size * 2}"/><w:szCs w:val="${opts.size * 2}"/>`);
  if (opts.font) rPr.push(`<w:rFonts w:ascii="${opts.font}" w:hAnsi="${opts.font}" w:cs="${opts.font}"/>`);
  const rPrXml = rPr.length ? `<w:rPr>${rPr.join('')}</w:rPr>` : '';
  const parts = String(text).split('\n');
  const inner = parts.map(seg => `<w:t xml:space="preserve">${esc(seg)}</w:t>`).join('<w:br/>');
  return `<w:r>${rPrXml}${inner}</w:r>`;
}

function p(runsXml, opts = {}) {
  const pPr = [];
  if (opts.style) pPr.push(`<w:pStyle w:val="${opts.style}"/>`);
  if (opts.align) pPr.push(`<w:jc w:val="${opts.align}"/>`);
  if (opts.keepNext) pPr.push('<w:keepNext/>');
  if (opts.pageBreakBefore) pPr.push('<w:pageBreakBefore/>');
  if (opts.shading) pPr.push(`<w:shd w:val="clear" w:color="auto" w:fill="${opts.shading}"/>`);
  if (opts.borderLeft) {
    pPr.push(`<w:pBdr><w:left w:val="single" w:sz="24" w:space="8" w:color="${opts.borderLeft}"/></w:pBdr>`);
  }
  if (opts.borderBox) {
    pPr.push(`<w:pBdr>
      <w:top w:val="single" w:sz="8" w:space="6" w:color="${opts.borderBox}"/>
      <w:left w:val="single" w:sz="8" w:space="8" w:color="${opts.borderBox}"/>
      <w:bottom w:val="single" w:sz="8" w:space="6" w:color="${opts.borderBox}"/>
      <w:right w:val="single" w:sz="8" w:space="8" w:color="${opts.borderBox}"/>
    </w:pBdr>`);
  }
  const before = opts.spaceBefore ?? 40;
  const after = opts.spaceAfter ?? 100;
  const line = opts.line ?? 276;
  pPr.push(`<w:spacing w:before="${before}" w:after="${after}" w:line="${line}" w:lineRule="auto"/>`);
  if (opts.indentLeft) pPr.push(`<w:ind w:left="${opts.indentLeft}" w:hanging="${opts.hanging ?? 0}"/>`);
  return `<w:p><w:pPr>${pPr.join('')}</w:pPr>${runsXml}</w:p>`;
}

function h1(text, opts = {}) {
  return p(run(text, { bold: true, size: 15, color: '0F172A' }), {
    style: 'Heading1',
    keepNext: true,
    spaceBefore: opts.spaceBefore ?? 240,
    spaceAfter: 100,
    pageBreakBefore: opts.pageBreakBefore
  });
}

function h2(text, opts = {}) {
  return p(run(text, { bold: true, size: 12.5, color: '1E293B' }), {
    style: 'Heading2',
    keepNext: true,
    spaceBefore: opts.spaceBefore ?? 180,
    spaceAfter: 80,
    pageBreakBefore: opts.pageBreakBefore
  });
}

function h3(text) {
  return p(run(text, { bold: true, size: 11, color: '1D4ED8' }), {
    style: 'Heading3',
    keepNext: true,
    spaceBefore: 120,
    spaceAfter: 40
  });
}

function bullet(label, text) {
  const runs = label
    ? run('•  ', { bold: true, color: '1E293B' }) + run(label + ': ', { bold: true, color: '0F172A' }) + run(text, { color: '1E293B' })
    : run('•  ' + text, { color: '1E293B' });
  return p(runs, { indentLeft: 360, hanging: 180, spaceBefore: 20, spaceAfter: 60 });
}

function calloutBox(title, bodyLines, fill = 'EFF6FF', border = '1D4ED8') {
  let content = run(title + '\n', { bold: true, size: 10.5, color: '0F172A' });
  bodyLines.forEach((line, i) => {
    content += run(line + (i < bodyLines.length - 1 ? '\n' : ''), { size: 10, color: '1E293B' });
  });
  return p(content, {
    shading: fill,
    borderBox: border,
    spaceBefore: 80,
    spaceAfter: 120
  });
}

function makeTable(headers, rows, colWidthsTwips) {
  const totalWidth = colWidthsTwips.reduce((a, b) => a + b, 0);
  const grid = colWidthsTwips.map(w => `<w:gridCol w:w="${w}"/>`).join('');

  const headerCells = headers.map((h, i) => `
    <w:tc>
      <w:tcPr>
        <w:tcW w:w="${colWidthsTwips[i]}" w:type="dxa"/>
        <w:shd w:val="clear" w:color="auto" w:fill="1E293B"/>
        <w:vAlign w:val="center"/>
      </w:tcPr>
      ${p(run(h, { bold: true, size: 9.5, color: 'FFFFFF' }), { spaceBefore: 40, spaceAfter: 40, line: 240 })}
    </w:tc>
  `).join('');

  const bodyRows = rows.map((row, rIdx) => {
    const fill = rIdx % 2 === 1 ? 'F8FAFC' : 'FFFFFF';
    const cells = row.map((cell, cIdx) => {
      const cellXml = typeof cell === 'object' && cell.runs
        ? cell.runs
        : run(String(cell), { size: 9.5, color: '1E293B', bold: cIdx === 0 && cell.boldFirst !== false });
      return `
        <w:tc>
          <w:tcPr>
            <w:tcW w:w="${colWidthsTwips[cIdx]}" w:type="dxa"/>
            <w:shd w:val="clear" w:color="auto" w:fill="${fill}"/>
            <w:vAlign w:val="top"/>
          </w:tcPr>
          ${p(cellXml, { spaceBefore: 40, spaceAfter: 40, line: 240 })}
        </w:tc>
      `;
    }).join('');
    return `<w:tr>${cells}</w:tr>`;
  }).join('');

  return `
  <w:tbl>
    <w:tblPr>
      <w:tblW w:w="${totalWidth}" w:type="dxa"/>
      <w:tblBorders>
        <w:top w:val="single" w:sz="6" w:space="0" w:color="94A3B8"/>
        <w:left w:val="single" w:sz="6" w:space="0" w:color="94A3B8"/>
        <w:bottom w:val="single" w:sz="6" w:space="0" w:color="94A3B8"/>
        <w:right w:val="single" w:sz="6" w:space="0" w:color="94A3B8"/>
        <w:insideH w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/>
        <w:insideV w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/>
      </w:tblBorders>
      <w:tblCellMar>
        <w:top w:w="80" w:type="dxa"/>
        <w:left w:w="110" w:type="dxa"/>
        <w:bottom w:w="80" w:type="dxa"/>
        <w:right w:w="110" w:type="dxa"/>
      </w:tblCellMar>
    </w:tblPr>
    <w:tblGrid>${grid}</w:tblGrid>
    <w:tr><w:trPr><w:tblHeader/></w:trPr>${headerCells}</w:tr>
    ${bodyRows}
  </w:tbl>`;
}

// =========================================================================
// LOAD IMAGES & COMPUTE EXACT EMU DIMENSIONS FROM PNG IHDR
// =========================================================================
const IMAGE_SPECS = [
  { file: '00_screen_architecture_flow.png', dir: WIREFRAME_DIR, rId: 'rId2', docPrId: 1, cNvPrId: 101, name: 'Diagram_Screen_Architecture_Flow' },
  { file: '01_screen1_beranda_dan_empty_state.png', dir: WIREFRAME_DIR, rId: 'rId3', docPrId: 2, cNvPrId: 102, name: 'Wireframe_Screen1_Beranda_EmptyState' },
  { file: '02_screen2_catatan_tata_bahasa.png', dir: WIREFRAME_DIR, rId: 'rId4', docPrId: 3, cNvPrId: 103, name: 'Wireframe_Screen2_Catatan_Tata_Bahasa' },
  { file: '03_screen3_latihan_soal_dan_error_state.png', dir: WIREFRAME_DIR, rId: 'rId5', docPrId: 4, cNvPrId: 104, name: 'Wireframe_Screen3_Latihan_ErrorState' },
  { file: '04_screen4_pemulihan_energi_instan.png', dir: WIREFRAME_DIR, rId: 'rId6', docPrId: 5, cNvPrId: 105, name: 'Wireframe_Screen4_Pemulihan_Energi' },
  { file: '05_screen5_ringkasan_hasil_belajar.png', dir: WIREFRAME_DIR, rId: 'rId7', docPrId: 6, cNvPrId: 106, name: 'Wireframe_Screen5_Ringkasan_Hasil' },
  { file: '06_screen6_mode_jeda_darurat_streak.png', dir: WIREFRAME_DIR, rId: 'rId8', docPrId: 7, cNvPrId: 107, name: 'Wireframe_Screen6_Mode_Jeda_Streak' },
  { file: 'app_01_screen1.png', dir: path.join(WORKSPACE, 'prototype_screenshots'), rId: 'rId9', docPrId: 8, cNvPrId: 108, name: 'App_Screen1_Beranda_Duolingo' },
  { file: 'app_02_screen2.png', dir: path.join(WORKSPACE, 'prototype_screenshots'), rId: 'rId10', docPrId: 9, cNvPrId: 109, name: 'App_Screen2_Catatan_Tata_Bahasa' },
  { file: 'app_03_screen3.png', dir: path.join(WORKSPACE, 'prototype_screenshots'), rId: 'rId11', docPrId: 10, cNvPrId: 110, name: 'App_Screen3_Latihan_ErrorState' },
  { file: 'app_04_screen4.png', dir: path.join(WORKSPACE, 'prototype_screenshots'), rId: 'rId12', docPrId: 11, cNvPrId: 111, name: 'App_Screen4_Pemulihan_Energi' },
  { file: 'app_05_screen5.png', dir: path.join(WORKSPACE, 'prototype_screenshots'), rId: 'rId13', docPrId: 12, cNvPrId: 112, name: 'App_Screen5_Ringkasan_Hasil' },
  { file: 'app_06_screen6.png', dir: path.join(WORKSPACE, 'prototype_screenshots'), rId: 'rId14', docPrId: 13, cNvPrId: 113, name: 'App_Screen6_Mode_Jeda_Streak' }
];

const MAX_WIDTH_EMU = 5760720;  // 6.3 inches
const MAX_HEIGHT_EMU = 4206240; // 4.6 inches
const mediaEntries = [];
const imageMap = {};

IMAGE_SPECS.forEach((spec, idx) => {
  const fullPath = path.join(spec.dir, spec.file);
  const buf = fs.readFileSync(fullPath);
  const pxW = buf.readUInt32BE(16);
  const pxH = buf.readUInt32BE(20);
  let cx = MAX_WIDTH_EMU;
  let cy = Math.round(cx * (pxH / pxW));
  if (cy > MAX_HEIGHT_EMU) {
    cy = MAX_HEIGHT_EMU;
    cx = Math.round(cy * (pxW / pxH));
  }
  const mediaName = `image${idx + 1}.png`;
  mediaEntries.push({
    name: `word/media/${mediaName}`,
    data: buf,
    store: true
  });
  imageMap[spec.file] = { ...spec, mediaName, cx, cy, pxW, pxH };
});

function imageParagraph(fileName, caption) {
  const img = imageMap[fileName];
  const drawingXml = `
  <w:r>
    <w:drawing>
      <wp:inline distT="0" distB="0" distL="0" distR="0">
        <wp:extent cx="${img.cx}" cy="${img.cy}"/>
        <wp:effectExtent l="0" t="0" r="0" b="0"/>
        <wp:docPr id="${img.docPrId}" name="${esc(img.name)}"/>
        <wp:cNvGraphicFramePr>
          <a:graphicFrameLocks xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" noChangeAspect="1"/>
        </wp:cNvGraphicFramePr>
        <a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">
          <a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">
            <pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">
              <pic:nvPicPr>
                <pic:cNvPr id="${img.cNvPrId}" name="${esc(img.file)}"/>
                <pic:cNvPicPr/>
              </pic:nvPicPr>
              <pic:blipFill>
                <a:blip r:embed="${img.rId}"/>
                <a:stretch><a:fillRect/></a:stretch>
              </pic:blipFill>
              <pic:spPr>
                <a:xfrm><a:off x="0" y="0"/><a:ext cx="${img.cx}" cy="${img.cy}"/></a:xfrm>
                <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
              </pic:spPr>
            </pic:pic>
          </a:graphicData>
        </a:graphic>
      </wp:inline>
    </w:drawing>
  </w:r>`;

  return (
    p(drawingXml, { align: 'center', keepNext: true, spaceBefore: 100, spaceAfter: 40 }) +
    p(run(caption, { italic: true, size: 9.5, color: '475569' }), { align: 'center', spaceBefore: 0, spaceAfter: 140 })
  );
}

// =========================================================================
// BUILD DOCUMENT BODY
// =========================================================================
const body = [];

// TITLE BANNER
body.push(
  p(
    run('TUGAS WORKSHEET 12 — WIREFRAME AND PROTOTYPE\n', { bold: true, size: 16, color: 'FFFFFF' }) +
    run('Merancang Tampilan Antarmuka dan Prototipe Interaktif (Studi Kasus: Redesain UX Duolingo Akun Gratis)', { size: 10.5, color: 'E2E8F0' }),
    { shading: '0F172A', borderBox: '0F172A', align: 'left', spaceBefore: 0, spaceAfter: 140 }
  )
);

// 5. WORKSHEET MAHASISWA — INFORMASI MAHASISWA (Sesuai Template Foto)
body.push(h1('5. Worksheet Mahasiswa', { spaceBefore: 80 }));
body.push(h2('Informasi Mahasiswa', { spaceBefore: 40 }));
body.push(bullet('Nama', 'Uday Abdul Rozaq Wakid'));
body.push(bullet('NIM', '202310370311272'));
body.push(bullet('Mata Kuliah', 'Rekayasa Interaksi (UX) — Praktikum Individu (Bobot 12%)'));
body.push(bullet('Tanggal Analisis', '21 November 2026'));
body.push(bullet('Persona & Kasus Acuan', 'Rizky Ramadhan (21 Tahun, Mahasiswa / Pelajar Mandiri Pengguna Akun Gratis Duolingo) — Mengacu pada PRD Worksheet 8'));
body.push(bullet('Berkas Bukti Pendukung', 'Repositori GitHub Bukti Pendukung & Change Log: https://github.com/dayywkd/Rekayasa-Interaksi | Dokumen PRD Worksheet 8 (v1.1), 7 Berkas Gambar Wireframe & Diagram Alur (wireframes/*.png), 6 Foto Tampilan Aplikasi High-Fidelity (prototype_screenshots/*.png), dan Prototipe Web Interaktif 6 Layar (prototype/index.html)'));

// PEMILIHAN AKTIVITAS UTAMA & PEMETAAN KEBUTUHAN PENGGUNA (WS 8)
body.push(h1('Ringkasan Fitur Utama & Pemetaan Kebutuhan Pengguna (Worksheet 8 → Rancangan Antarmuka)'));
body.push(p(
  run('Berdasarkan hasil analisis Research Insight, User Need, dan prioritas MoSCoW pada Worksheet 8, aktivitas utama yang dipilih untuk dirancang ke dalam wireframe dan prototipe adalah ', { size: 10.5 }) +
  run('“Alur Sesi Belajar Mandiri Bebas Hambatan untuk Pengguna Akun Gratis”', { bold: true, size: 10.5, color: '0F172A' }) +
  run('. Alur ini mencakup persiapan konsep tata bahasa sebelum latihan (scaffolding), pengerjaan soal interaktif dengan umpan balik korektif & mitigasi gangguan audio, penyelesaian titik kritis kegagalan pengalaman (Moment of Truth) melalui pemulihan energi instan tanpa waktu tunggu, penutupan sesi yang bersih dari interupsi promosi, serta perlindungan konsistensi belajar saat pengguna sakit.', { size: 10.5 })
));

body.push(makeTable(
  ['Kode & Prioritas (WS 8)', 'Kebutuhan UX & User Story', 'Layar Terkait', 'Implementasi Komponen pada Wireframe & Prototipe'],
  [
    [
      'UX-01 / US-01\n(Must-Have)',
      'Pemulihan kuota energi secara instan melalui kuis kilat (Practice to Refill) tanpa menunggu berjam-jam.',
      'Screen 3 → Screen 4 (4A & 4B)',
      'Empty Energy State (0/5) menampilkan timer regenerasi transparan + tombol sejajar "Latihan Pulihkan Energi (+2 Baterai)" berisi 3 soal ulasan singkat lalu kembali ke nomor soal terakhir.'
    ],
    [
      'UX-02 / US-02\n(Must-Have)',
      'Panduan ringkas tata bahasa sebelum latihan & pembahasan edukatif saat jawaban salah.',
      'Screen 1 → Screen 2 → Screen 3',
      'Tombol "Baca Catatan Tata Bahasa" di Beranda dan ikon "? Tata Bahasa" di dalam soal; kotak koreksi salah otomatis maksimal 2 kalimat yang langsung disimpan ke Bank Catatan.'
    ],
    [
      'UX-03 / US-03\n(Should-Have)',
      'Perlindungan rekor streak harian pada kondisi darurat/sakit tanpa memicu kecemasan.',
      'Screen 1 / Screen 5 → Screen 6',
      'Menu "Mode Jeda Darurat / Sakit" berdurasi fleksibel 1–3 hari dengan alasan opsional; indikator ikon api (🔥) berubah tenang menjadi perisai (🛡 Terjaga).'
    ],
    [
      'UX-04 / US-04\n(Should-Have)',
      'Alur navigasi bebas pop-up promosi berulang serta transparansi status akun gratis.',
      'Screen 1 & Screen 5',
      'Nol pop-up saat aplikasi dibuka maupun di tengah latihan; lencana "Akun Gratis Aktif — Tanpa Biaya"; kartu promosi Super Duolingo maksimal 1× di akhir sesi dengan tombol tutup (✕) jelas.'
    ],
    [
      'UX-05 / US-05\n(Maintenance)',
      'Keandalan pemutaran audio listening tanpa penalti baterai & manajemen memori ringan.',
      'Screen 1 (Profil), Screen 2, & Screen 3',
      'Indikator "Audio siap diputar", tombol putar normal & lambat, tombol fallback "Audio Bermasalah? Ganti Soal" tanpa potong baterai, serta tombol "Bersihkan Cache Lokal" (< 100 MB).'
    ]
  ],
  [1650, 2500, 1750, 3846]
));

// A. SCREEN ARCHITECTURE FLOW (Sesuai Template Foto)
body.push(h1('A. Screen Architecture Flow'));
body.push(p(run('Berikut susunan 6 layar yang saling terhubung sesuai User Flow target pada Bagian 6 Worksheet 8:', { size: 10.5 })));

body.push(bullet('Screen 1', 'Beranda Jalur Belajar & Bank Catatan (Start Screen) — Menampilkan top bar SVG (Inggris, Streak, Energi + timer), lencana Akun Gratis Aktif tanpa pop-up, Banner Unit 4 dengan tombol Catatan Tata Bahasa (ke Screen 2), jalur belajar melengkung stepping-stone dengan node MULAI (ke Screen 3), serta Bottom Nav 4 tab (Belajar, Catatan [Empty State], Jeda, Profil).'));
body.push(bullet('Screen 2', 'Kartu Catatan Tata Bahasa / Grammar Notes (Action / Scaffolding Screen) — Menyajikan rumus Simple Present Tense + maskot pendamping, perbandingan aturan subjek 2 kolom (I/You/We/They vs He/She/It), 2 balon contoh kalimat dengan tombol audio siap putar, tips anti-keliru, serta CTA kontekstual ke Screen 3 atau kembali ke soal aktif.'));
body.push(bullet('Screen 3', 'Layar Latihan Soal Interaktif (Task Screen) — Menampilkan progress bar hijau, tombol "? Tata Bahasa" tanpa reset progres, pemutar audio soal Listening + tombol fallback "Audio bermasalah? Ganti soal" (Error State Audio), serta bottom feedback drawer khas Duolingo berisi kotak koreksi tata bahasa maksimal 2 kalimat saat jawaban salah (Error State Jawaban).'));
body.push(bullet('Screen 4', 'Layar Pemulihan Energi Instan / Practice to Refill (Recovery Screen — Moment of Truth) — Muncul saat kuota energi habis (0/5): menampilkan maskot penyemangat, Empty Energy State + timer regenerasi transparan, opsi sejajar "Latihan Pulihkan Energi (+2)", kuis kilat 3 soal tanpa penalti, Feedback State "+2 Energi Berhasil Terisi", dan tombol kembali tepat ke nomor soal terakhir di Screen 3.'));
body.push(bullet('Screen 5', 'Layar Ringkasan Hasil Belajar (Result Screen) — Menampilkan maskot perayaan tuntas, 3 kartu statistik berwarna (+25 XP, Akurasi %, Streak terbaru), ringkasan pola tata bahasa, kartu promosi Super Duolingo non-intrusif maksimal 1× akhir sesi dengan tombol tutup (✕) jelas, lencana Akun Gratis, akses cepat ke Screen 6, dan tombol Kembali ke Beranda (Screen 1).'));
body.push(bullet('Screen 6 (Layar Pendukung)', 'Pengaturan Mode Jeda Darurat / Sakit (Support Screen — Streak Pause) — Diakses dari ikon Streak pada Screen 1 maupun tombol cepat pada Screen 5; menyediakan pemilih durasi 1–3 hari, alasan opsional, dan Feedback State tenang "Streak Terjaga — Mode Jeda Aktif" yang memperbarui ikon api menjadi perisai biru di seluruh aplikasi.'));

body.push(imageParagraph(
  '00_screen_architecture_flow.png',
  'Gambar 1. Diagram Screen Architecture Flow (6 Layar Saling Terhubung) dan Pemetaan Kebutuhan UX Worksheet 8.'
));

// B. WIREFRAME CHECKLIST (Sesuai Template Foto)
body.push(h1('B. Wireframe Checklist'));
body.push(p(run('Seluruh komponen wajib pada Wireframe Checklist telah diterapkan dan diverifikasi pada keenam layar rancangan:', { size: 10.5 })));

body.push(makeTable(
  ['Status', 'Komponen Checklist', 'Bukti Penerapan Spesifik pada Wireframe'],
  [
    ['☑', 'Navigation', 'Bottom Navigation Bar konsisten 4 tab di Screen 1 & 6 (Belajar, Catatan, Jeda, Profil); tombol kembali kontekstual di Screen 2 & 6; progress bar dan tombol "? Tata Bahasa" di Screen 3; alur balik tepat ke soal terakhir dari Screen 4 ke Screen 3.'],
    ['☑', 'Hierarchy', 'Penempatan Banner Unit 4 & jalur belajar stepping-stone (node MULAI) sebagai fokus Screen 1; urutan top-down Rumus → Perbandingan 2 Kolom → Contoh → CTA di Screen 2; penonjolan bottom feedback drawer saat salah di Screen 3; posisi paling menonjol untuk tombol "Latihan Pulihkan Energi" di Screen 4.'],
    ['☑', 'CTA (Call to Action)', 'Label aksi konsisten dan jelas: "Baca Catatan Tata Bahasa", "MULAI", "Saya Paham — Mulai Latihan", "Periksa Jawaban", "Latihan Pulihkan Energi (+2)", "Lanjutkan Soal X/5", "✕ Tutup", dan "Aktifkan Mode Jeda".'],
    ['☑', 'Content', 'Isi ringkas dan faktual sesuai kebutuhan pengguna: lencana "Akun Gratis Aktif — Tanpa Biaya", perbandingan aturan kata kerja 2 kolom, 2 contoh kalimat terjemahan, hitung mundur energi (03:45:12), serta 3 kartu statistik XP, akurasi, dan streak di Screen 5.'],
    ['☑', 'Feedback', 'Indikator "Audio siap diputar" dan animasi gelombang suara (Screen 2 & 3); bottom drawer hijau "Luar biasa! Jawaban Benar" (Screen 3); konfirmasi "+2 Energi Berhasil Terisi" (Screen 4B); banner & maskot perayaan tuntas (Screen 5); status perisai tenang "Streak Terjaga" (Screen 6B).'],
    ['☑', 'Error state', 'Tiga kondisi error ditangani lengkap: (1) Bottom drawer merah Error State Jawaban Salah dengan kotak koreksi maksimal 2 kalimat (Screen 3B); (2) Error State Audio Gagal Dimuat dengan opsi "Ganti ke Soal Teks (Tanpa Potong Energi)" (Screen 3C); (3) Validasi kuning saat menekan Periksa Jawaban sebelum memilih opsi.'],
    ['☑', 'Empty state', 'Dua Empty State eksplisit: (1) Tab Catatan sebelum ada kesalahan di Screen 1B (maskot kaca pembesar + "Belum Ada Kesalahan Tercatat" + 2 CTA pemandu); (2) Empty Energy State saat kuota energi habis 0/5 di Screen 4A disertai solusi pemulihan instan.']
  ],
  [850, 2100, 6796]
));

// DETAIL SETIAP LAYAR (SCREEN 1 - SCREEN 6): WIREFRAME + FOTO TAMPILAN APLIKASI
body.push(h1('Rancangan Wireframe, Foto Tampilan Aplikasi, dan Penjelasan Setiap Layar', { pageBreakBefore: true }));

// SCREEN 1
body.push(h2('1. Screen 1 — Beranda Jalur Belajar & Tab Catatan (Start Screen)'));
body.push(imageParagraph(
  '01_screen1_beranda_dan_empty_state.png',
  'Gambar 2A. Wireframe Screen 1A (Beranda Jalur Belajar Stepping-Stone) dan Screen 1B (Tab Catatan Empty State).'
));
body.push(imageParagraph(
  'app_01_screen1.png',
  'Gambar 2B. Foto Tampilan Aplikasi Duolingo — Screen 1A (Beranda Jalur Belajar) dan Screen 1B (Empty State Bank Catatan).'
));
body.push(bullet('Tujuan Layar', 'Menjadi titik masuk utama bergaya Duolingo yang tenang dan transparan bagi pengguna akun gratis tanpa interupsi iklan pop-up, sekaligus menyediakan akses cepat ke Catatan Tata Bahasa, latihan jalur belajar, bank catatan kesalahan, dan perlindungan streak.'));
body.push(bullet('Struktur Informasi & Komponen', 'Top bar berisi bendera Inggris SVG, tombol Streak (🔥 124), dan indikator Energi + timer (⚡ 1/5 • 03:45:12). Di bawahnya terdapat lencana hijau "Akun Gratis Aktif — Tanpa Biaya • Bebas Pop-up", Banner hijau Unit 4 (Simple Present Tense) dengan tombol "Baca Catatan Tata Bahasa", jalur belajar melengkung stepping-stone (Pelajaran 1 ✓ → Pelajaran 2 berbalon MULAI + maskot burung hantu → Pelajaran 3 🔒 → Trofi 🏆), serta Bottom Navigation 4 tab (Belajar, Catatan, Jeda, Profil).'));
body.push(bullet('State & Interaksi', 'Menampilkan Empty State bermaskot pada tab Catatan (Screen 1B) saat belum ada kesalahan dengan 2 CTA pemandu; ketika terjadi salah jawab di Screen 3, badge jumlah kesalahan muncul dan catatan otomatis tersimpan. Tab Profil memantau ukuran cache lokal (< 100 MB) beserta tombol bersihkan cache.'));
body.push(bullet('Hubungan dengan Kebutuhan UX', 'Menjawab UX-04 (nol pop-up intrusif dan kejelasan gratis), UX-02 (akses Grammar Notes langsung dari banner unit), UX-03 (akses cepat Mode Jeda dari ikon api dan tab Jeda), serta UX-05 (pemantauan cache lokal).'));

// SCREEN 2
body.push(h2('2. Screen 2 — Kartu Catatan Tata Bahasa / Grammar Notes (Action Screen)', { pageBreakBefore: true }));
body.push(imageParagraph(
  '02_screen2_catatan_tata_bahasa.png',
  'Gambar 3A. Wireframe Screen 2 — Kartu Catatan Tata Bahasa (Pre-Lesson Scaffolding) dengan Contoh Kalimat Ber-Audio.'
));
body.push(imageParagraph(
  'app_02_screen2.png',
  'Gambar 3B. Foto Tampilan Aplikasi Duolingo — Screen 2A (Pra-Sesi dari Beranda) dan Screen 2B (Akses "? Tata Bahasa" di Tengah Soal 3/5).'
));
body.push(bullet('Tujuan Layar', 'Membekali pelajar mandiri dengan pemahaman struktur pola kalimat secara ringkas dan visual sebelum mengerjakan soal evaluasi agar proses belajar tidak terasa seperti menebak-nebak.'));
body.push(bullet('Struktur Informasi & Komponen', 'Header memiliki tombol kembali kontekstual, judul Catatan Tata Bahasa, dan badge Unit 4. Area isi tersusun hierarkis: (1) Kartu Konsep Inti berwarna biru Macaw + maskot berkacamata ("Subjek + Verb 1 + s/es"), (2) Kartu Perbandingan 2 Kolom warna kontras (I/You/We/They vs He/She/It), (3) Contoh Kalimat dengan badge "Audio siap" & tombol [🔊 Putar], (4) Kotak kuning Tips Anti-Keliru, dan (5) Sticky Primary CTA 3D di bawah.'));
body.push(bullet('State & Interaksi', 'Jika dibuka dari Beranda (Screen 2A), CTA hijau berlabel "✓ Saya Paham — Mulai Latihan" menuju Screen 3. Jika dibuka melalui pil biru "? Tata Bahasa" di tengah latihan (Screen 2B), CTA biru mengembalikan pengguna tepat ke nomor soal aktif tanpa mereset progres.'));
body.push(bullet('Hubungan dengan Kebutuhan UX', 'Memenuhi UX-02 & US-02 (scaffolding tata bahasa pra-latihan dan akses kapan saja di dalam sesi) guna menekan kesalahan berulang pada struktur kalimat yang sama.'));

// SCREEN 3
body.push(h2('3. Screen 3 — Layar Latihan Soal Interaktif & Error States (Task Screen)', { pageBreakBefore: true }));
body.push(imageParagraph(
  '03_screen3_latihan_soal_dan_error_state.png',
  'Gambar 4A. Wireframe Screen 3 — (3A) Soal Listening Aktif, (3B) Bottom Feedback Drawer Salah + Koreksi 2 Kalimat, dan (3C) Error State Audio Bermasalah.'
));
body.push(imageParagraph(
  'app_03_screen3.png',
  'Gambar 4B. Foto Tampilan Aplikasi Duolingo — Screen 3A (Listening), Screen 3B (Bottom Drawer Salah + Koreksi 2 Kalimat), dan Screen 3C (Mitigasi Audio).'
));
body.push(bullet('Tujuan Layar', 'Menyediakan ruang pengerjaan 5 soal interaktif bergaya Duolingo yang mendidik, memberi pembahasan kontekstual saat pengguna keliru, dan melindungi pengguna dari kendala teknis audio.'));
body.push(bullet('Struktur Informasi & Komponen', 'Top bar terdiri dari tombol tutup (✕), progress bar hijau tebal ber-highlight (1/5–5/5), pil biru "? Tata Bahasa" (ke Screen 2), dan pil sisa energi ⚡. Area konten memuat soal teks maupun Listening (badge "Audio siap diputar", tombol 🔊 Putar Audio & 🐢 Lambat, gelombang suara, serta tautan non-penalti "⚠ Audio bermasalah? Ganti soal"), kartu opsi 3D bernomor 1–3, dan Bottom Feedback Drawer khas Duolingo.'));
body.push(bullet('State & Interaksi', 'Menangani empat state: (1) Validasi kuning jika belum memilih opsi; (2) Bottom drawer hijau saat jawaban benar; (3) Bottom drawer merah Error State Jawaban Salah (3B) berisi kotak putih Penjelasan Tata Bahasa maksimal 2 kalimat, pencatatan otomatis ke Bank Catatan, pengurangan 1 energi, serta tombol merah "⚡ Pulihkan Energi Sekarang (0/5)" ke Screen 4; dan (4) Error State Audio Gagal (3C) dengan tombol "Coba Muat Ulang Audio" atau "Ganti ke Soal Teks (Tanpa Potong Energi)".'));
body.push(bullet('Hubungan dengan Kebutuhan UX', 'Memenuhi UX-02 (umpan balik korektif jelas maks. 2 kalimat) dan UX-05 / US-05 (pengecekan kesiapan audio serta mitigasi penggantian soal tanpa penalti energi).'));

// SCREEN 4
body.push(h2('4. Screen 4 — Layar Pemulihan Energi Instan / Practice to Refill (Recovery Screen)', { pageBreakBefore: true }));
body.push(imageParagraph(
  '04_screen4_pemulihan_energi_instan.png',
  'Gambar 5A. Wireframe Screen 4 — (4A) Empty Energy State 0/5 dengan Opsi Sejajar dan (4B) Kuis Kilat 3 Soal + Feedback Pemulihan +2 Energi.'
));
body.push(imageParagraph(
  'app_04_screen4.png',
  'Gambar 5B. Foto Tampilan Aplikasi Duolingo — Screen 4A (Energi Habis 0/5) dan Screen 4B (Pemulihan Selesai +2 Energi Siap Lanjut Soal 3/5).'
));
body.push(bullet('Tujuan Layar', 'Mengatasi Moment of Truth terburuk pengguna gratis ketika kuota energi habis di tengah sesi agar mereka dapat mengisi ulang energi secara instan dan melanjutkan soal tanpa hukuman waktu tunggu berjam-jam.'));
body.push(bullet('Struktur Informasi & Komponen', 'Screen 4A menampilkan Empty Energy State (0/5) dengan maskot penyemangat, kepastian bahwa progres soal terakhir tersimpan aman, timer hitung mundur regenerasi live (03:45:12), serta daftar tombol pilihan sejajar tanpa dark pattern: Primary 3D hijau "⚡ Latihan Pulihkan Energi (+2)", sekunder netral "★ Info Super Duolingo (Opsional)", dan "← Kembali ke Beranda". Screen 4B menampilkan progress kuis kilat 3 soal (1/3–3/3) dan kartu hijau "+2 Energi Berhasil Terisi!".'));
body.push(bullet('State & Interaksi', 'Kesalahan pada kuis kilat tidak mengurangi energi. Menyelesaikan 3 soal ulasan singkat langsung menambah kuota 0/5 → 2/5 dan tombol hijau "▶ Lanjutkan Soal 3/5" mengembalikan pengguna tepat ke nomor soal di Screen 3 sebelum sesi terhenti.'));
body.push(bullet('Hubungan dengan Kebutuhan UX', 'Menjawab langsung prioritas tertinggi UX-01 & US-01 dengan menghilangkan pemutusan sesi sepihak dan mendorong penyelesaian sesi belajar hingga tuntas.'));

// SCREEN 5
body.push(h2('5. Screen 5 — Layar Ringkasan Hasil Belajar (Result Screen)', { pageBreakBefore: true }));
body.push(imageParagraph(
  '05_screen5_ringkasan_hasil_belajar.png',
  'Gambar 6A. Wireframe Screen 5 — Ringkasan Hasil Belajar dengan Kartu Penawaran Super Duolingo Non-Intrusif Ber-Tombol Tutup (✕).'
));
body.push(imageParagraph(
  'app_05_screen5.png',
  'Gambar 6B. Foto Tampilan Aplikasi Duolingo — Screen 5A (Ringkasan + Kartu Super Ber-Tombol ✕) dan Screen 5B (Setelah Kartu Promosi Ditutup).'
));
body.push(bullet('Tujuan Layar', 'Memberikan penutupan sesi belajar yang memuaskan secara psikologis, merangkum pencapaian belajar serta tata bahasa yang baru dipelajari, dan membatasi penawaran langganan secara etis.'));
body.push(bullet('Struktur Informasi & Komponen', 'Memuat maskot perayaan + judul hijau "Pelajaran Unit 4 Tuntas!", 3 kartu statistik berwarna khas Duolingo (Total XP +25, Akurasi %, Streak terbaru), ringkasan pola tata bahasa, kartu opsional Super Duolingo bergradien ungu (maksimal 1× di akhir sesi) dengan tombol [✕ Tutup] jelas sejak detik pertama, lencana "Akun Gratis Aktif — Tanpa Biaya", tombol biru "🛡 Atur Mode Jeda Sakit", dan tombol hijau "🏠 Kembali ke Beranda".'));
body.push(bullet('State & Interaksi', 'Menekan tombol (✕) langsung menutup kartu penawaran dengan konfirmasi tenang (Screen 5B) tanpa jeda tunggu. Pengguna juga bisa langsung membuka Screen 6 atau kembali ke Beranda (Screen 1) dengan progres dan streak terbaru.'));
body.push(bullet('Hubungan dengan Kebutuhan UX', 'Memenuhi UX-04 & US-04 (penawaran tidak mendesak, hanya muncul di akhir sesi, tombol tutup jelas, dan kepastian tanpa biaya) serta menghubungkan alur ke UX-03.'));

// SCREEN 6
body.push(h2('6. Screen 6 — Pengaturan Mode Jeda Darurat / Sakit (Support Screen)', { pageBreakBefore: true }));
body.push(imageParagraph(
  '06_screen6_mode_jeda_darurat_streak.png',
  'Gambar 7A. Wireframe Screen 6 — (6A) Pengaturan Mode Jeda Sakit 1–3 Hari dan (6B) Feedback State Tenang "Streak Terjaga".'
));
body.push(imageParagraph(
  'app_06_screen6.png',
  'Gambar 7B. Foto Tampilan Aplikasi Duolingo — Screen 6A (Form Mode Jeda Sakit) dan Screen 6B (Status Streak Terjaga dengan Perisai Biru).'
));
body.push(bullet('Tujuan Layar', 'Memberikan perlindungan konsistensi belajar jangka panjang yang manusiawi dan empatik saat pengguna sakit atau mengalami kondisi darurat agar rekor ratusan hari tidak padam seketika.'));
body.push(bullet('Struktur Informasi & Komponen', 'Screen 6A memuat tombol kembali, indikator rekor streak saat ini, kartu biru pesan empatik bermaskot perisai, pemilih durasi fleksibel (1 / 2 / 3 Hari) dengan tanggal batas jeda otomatis, pilihan alasan opsional bernomor 1–3, dan Primary CTA biru "🛡 Aktifkan Mode Jeda". Screen 6B menampilkan maskot berbalut syal biru, status "Streak Terjaga — Mode Jeda Aktif", dan ringkasan jeda notifikasi.'));
body.push(bullet('State & Interaksi', 'Setelah diaktifkan, ikon api (🔥) pada header di seluruh aplikasi berubah menjadi indikator perisai biru yang menenangkan ("🛡 125 • Terjaga"). Pengguna dapat mengakhiri mode jeda kapan saja ketika sudah pulih.'));
body.push(bullet('Hubungan dengan Kebutuhan UX', 'Memenuhi penuh UX-03 & US-03 dengan membekukan hitungan hingga 3 hari tanpa mereset rekor streak dan menghilangkan tekanan psikologis pengguna setia.'));

// C. PROTOTYPE INTERACTIVITY LINK (Sesuai Template Foto)
body.push(h1('C. Prototype Interactivity Link', { pageBreakBefore: true }));
body.push(calloutBox(
  'Pemetaan Alur Interaksi Utama & Alur Pendukung (Template Bagian C)',
  [
    '• Flow Utama: Start Screen (Screen 1: Beranda Jalur Belajar) -> Action (Screen 2: Kartu Catatan Tata Bahasa) -> Task Screen (Screen 3: Layar Latihan Soal Interaktif & Screen 4: Pemulihan Energi Instan) -> Result Screen (Screen 5: Ringkasan Hasil Belajar)',
    '• Support Flow: Screen 1 (Ikon Streak / Tab Jeda) / Screen 5 (Atur Mode Jeda) -> Action (Pilih Durasi 1–3 Hari & Alasan) -> Screen 6 (Mode Jeda Darurat / Sakit Aktif) -> Screen 1 (Status Streak Terjaga)'
  ],
  'EFF6FF',
  '1D4ED8'
));

body.push(h2('Daftar Skenario Pengujian Interaksi Prototipe (6 Layar Terhubung)'));
body.push(makeTable(
  ['No', 'Skenario Uji Alur', 'Jalur Layar & Aksi', 'Hasil Interaksi yang Terverifikasi pada Prototipe'],
  [
    ['1', 'Inisiasi Bebas Pop-up & Empty State', 'Screen 1 (Beranda) → Tab Catatan', 'Aplikasi terbuka langsung tanpa iklan pop-up; lencana Akun Gratis tampil; Tab Catatan menunjukkan Empty State lengkap dengan CTA mulai belajar.'],
    ['2', 'Scaffolding Tata Bahasa Pra-Sesi', 'Screen 1 → Screen 2 → Screen 3', 'Tombol "Baca Catatan Tata Bahasa" membuka rumus, tabel subjek, dan tombol audio; tombol "Saya Paham — Mulai Latihan" masuk ke Soal 1/5.'],
    ['3', 'Bantuan Tata Bahasa Dalam Sesi', 'Screen 3 (? Tata Bahasa) → Screen 2 → Screen 3', 'Membuka catatan di tengah soal lalu menekan "Kembali ke Soal X/5" mengembalikan pengguna ke nomor soal aktif tanpa mereset progres.'],
    ['4', 'Mitigasi Error Audio Listening', 'Screen 3 (Soal 2) → Audio Bermasalah → Ganti Soal', 'Menampilkan peringatan bahwa baterai tetap utuh (1/5); menekan "Ganti ke Soal Teks" menukar soal tanpa pemotongan baterai.'],
    ['5', 'Error Salah & Moment of Truth (0/5)', 'Screen 3 (Salah) → Screen 4A → Screen 4B → Screen 3', 'Menampilkan koreksi 2 kalimat, mencatat ke Bank Catatan, baterai turun 1/5 → 0/5; menyelesaikan 3 soal kuis kilat mengisi +2 baterai & lanjut ke soal terakhir.'],
    ['6', 'Penutupan Sesi & Promosi Non-Intrusif', 'Screen 3 (Soal 5) → Screen 5 → Tutup (✕) → Screen 1', 'Menampilkan +25 XP, akurasi, streak +1, serta kartu Super Duolingo dengan tombol (✕) aktif sejak detik pertama untuk menutup penawaran.'],
    ['7', 'Mode Jeda Darurat / Sakit (Streak Pause)', 'Screen 1/5 → Screen 6 → Aktifkan → Screen 1', 'Memilih durasi 1–3 hari mengaktifkan status "Streak Terjaga" dan mengubah ikon 🔥 menjadi perisai 🛡 di header Beranda.']
  ],
  [550, 2150, 2650, 4396]
));

body.push(h2('Tautan Prototipe & Repositori Bukti Pendukung'));
body.push(calloutBox(
  'Link Prototipe Interaktif (Web Prototype — 6 Layar Terhubung) & GitHub',
  [
    '• Repositori Bukti Pendukung & Change Log (GitHub): https://github.com/dayywkd/Rekayasa-Interaksi',
    '• Link Prototipe Publik (GitHub Pages): https://dayywkd.github.io/Rekayasa-Interaksi/prototype/ (aktifkan di Settings → Pages → Branch: main / root)',
    '• Alternatif Link Instan (Netlify Drop): [TEMPELKAN URL HTTPS jika memakai https://app.netlify.com/drop]',
    '• Berkas Prototipe Mandiri Lokal: prototype/index.html (HTML/CSS/JS tunggal, 6 layar saling terhubung).',
    '',
    'Langkah Singkat Sebelum Dikumpulkan di Google Classroom:',
    '1. Buka https://github.com/dayywkd/Rekayasa-Interaksi/settings/pages → pilih Source: Deploy from a branch → Branch: main (/root) → Save.',
    '2. Tunggu ~1 menit hingga https://dayywkd.github.io/Rekayasa-Interaksi/prototype/ aktif (atau seret folder "prototype" ke https://app.netlify.com/drop).',
    '3. Di Google Drive, unggah file .docx ini → klik kanan → Buka dengan Google Docs, uji seluruh link, lalu lampirkan di Google Classroom.'
  ],
  'ECFDF5',
  '047857'
));

// =========================================================================
// ASSEMBLE OOXML PARTS
// =========================================================================
const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="png" ContentType="image/png"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`;

const rootRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

const docRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
  ${IMAGE_SPECS.map((s, idx) => `<Relationship Id="${s.rId}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/image${idx + 1}.png"/>`).join('\n  ')}
</Relationships>`;

const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault>
      <w:rPr>
        <w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/>
        <w:sz w:val="21"/>
        <w:szCs w:val="21"/>
        <w:color w:val="1E293B"/>
      </w:rPr>
    </w:rPrDefault>
  </w:docDefaults>
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal">
    <w:name w:val="Normal"/>
    <w:qFormat/>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Heading1">
    <w:name w:val="heading 1"/>
    <w:basedOn w:val="Normal"/>
    <w:qFormat/>
    <w:pPr>
      <w:keepNext/>
      <w:pBdr><w:bottom w:val="single" w:sz="8" w:space="4" w:color="CBD5E1"/></w:pBdr>
    </w:pPr>
    <w:rPr><w:b/><w:sz w:val="30"/><w:color w:val="0F172A"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Heading2">
    <w:name w:val="heading 2"/>
    <w:basedOn w:val="Normal"/>
    <w:qFormat/>
    <w:pPr><w:keepNext/></w:pPr>
    <w:rPr><w:b/><w:sz w:val="25"/><w:color w:val="1E293B"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Heading3">
    <w:name w:val="heading 3"/>
    <w:basedOn w:val="Normal"/>
    <w:qFormat/>
    <w:pPr><w:keepNext/></w:pPr>
    <w:rPr><w:b/><w:sz w:val="22"/><w:color w:val="1D4ED8"/></w:rPr>
  </w:style>
</w:styles>`;

const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document
  xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"
  xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
  xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"
  xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
  xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">
  <w:body>
    ${body.join('\n    ')}
    <w:sectPr>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="1080" w:right="1080" w:bottom="1080" w:left="1080" w:header="720" w:footer="720" w:gutter="0"/>
    </w:sectPr>
  </w:body>
</w:document>`;

const zipEntries = [
  { name: '[Content_Types].xml', data: contentTypesXml },
  { name: '_rels/.rels', data: rootRelsXml },
  { name: 'word/document.xml', data: documentXml },
  { name: 'word/_rels/document.xml.rels', data: docRelsXml },
  { name: 'word/styles.xml', data: stylesXml },
  ...mediaEntries
];

const zipBuf = createZip(zipEntries);
fs.writeFileSync(OUT_DOCX, zipBuf);
console.log(`Built ${OUT_DOCX} (${zipBuf.length} bytes, ${mediaEntries.length} embedded PNGs)`);
