import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const WORKSPACE = 'c:\\Users\\ASUS\\Tugas RI';
const FLOW_PNG = path.join(WORKSPACE, 'wireframes', '00_screen_architecture_flow.png');
const OUT_DOCX = path.join(WORKSPACE, '202310370311272_UdayAbdulRozaqWakid_PRD_DuolingoUX.docx');

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xFFFFFFFF;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xFF] ^ (c >>> 8);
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
    lfh.writeUInt32LE(0x04034B50, 0);
    lfh.writeUInt16LE(20, 4);
    lfh.writeUInt16LE(0x0800, 6);
    lfh.writeUInt16LE(method, 8);
    lfh.writeUInt16LE(0x5200, 10);
    lfh.writeUInt16LE(0x5D77, 12);
    lfh.writeUInt32LE(crc, 14);
    lfh.writeUInt32LE(compressed.length, 18);
    lfh.writeUInt32LE(rawBuf.length, 22);
    lfh.writeUInt16LE(nameBuf.length, 26);
    lfh.writeUInt16LE(0, 28);
    localParts.push(lfh, nameBuf, compressed);

    const cdh = Buffer.alloc(46);
    cdh.writeUInt32LE(0x02014B50, 0);
    cdh.writeUInt16LE(20, 4);
    cdh.writeUInt16LE(20, 6);
    cdh.writeUInt16LE(0x0800, 8);
    cdh.writeUInt16LE(method, 10);
    cdh.writeUInt16LE(0x5200, 12);
    cdh.writeUInt16LE(0x5D77, 14);
    cdh.writeUInt32LE(crc, 16);
    cdh.writeUInt32LE(compressed.length, 20);
    cdh.writeUInt32LE(rawBuf.length, 24);
    cdh.writeUInt16LE(nameBuf.length, 28);
    cdh.writeUInt16LE(0, 30);
    cdh.writeUInt16LE(0, 32);
    cdh.writeUInt16LE(0, 34);
    cdh.writeUInt16LE(0, 36);
    cdh.writeUInt32LE(0, 38);
    cdh.writeUInt32LE(offset, 42);
    centralParts.push(cdh, nameBuf);
    offset += lfh.length + nameBuf.length + compressed.length;
  }
  const centralBuf = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054B50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);
  return Buffer.concat([...localParts, centralBuf, eocd]);
}

function esc(t) {
  return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

function run(text, opts = {}) {
  const rPr = [];
  if (opts.bold) rPr.push('<w:b/>');
  if (opts.italic) rPr.push('<w:i/>');
  if (opts.color) rPr.push(`<w:color w:val="${opts.color}"/>`);
  if (opts.size) rPr.push(`<w:sz w:val="${opts.size * 2}"/><w:szCs w:val="${opts.size * 2}"/>`);
  const rPrXml = rPr.length ? `<w:rPr>${rPr.join('')}</w:rPr>` : '';
  const inner = String(text).split('\n').map(s => `<w:t xml:space="preserve">${esc(s)}</w:t>`).join('<w:br/>');
  return `<w:r>${rPrXml}${inner}</w:r>`;
}

function p(runsXml, opts = {}) {
  const pPr = [];
  if (opts.style) pPr.push(`<w:pStyle w:val="${opts.style}"/>`);
  if (opts.align) pPr.push(`<w:jc w:val="${opts.align}"/>`);
  if (opts.keepNext) pPr.push('<w:keepNext/>');
  if (opts.pageBreakBefore) pPr.push('<w:pageBreakBefore/>');
  if (opts.shading) pPr.push(`<w:shd w:val="clear" w:color="auto" w:fill="${opts.shading}"/>`);
  if (opts.borderBox) {
    pPr.push(`<w:pBdr>
      <w:top w:val="single" w:sz="8" w:space="6" w:color="${opts.borderBox}"/>
      <w:left w:val="single" w:sz="8" w:space="8" w:color="${opts.borderBox}"/>
      <w:bottom w:val="single" w:sz="8" w:space="6" w:color="${opts.borderBox}"/>
      <w:right w:val="single" w:sz="8" w:space="8" w:color="${opts.borderBox}"/>
    </w:pBdr>`);
  }
  pPr.push(`<w:spacing w:before="${opts.spaceBefore ?? 40}" w:after="${opts.spaceAfter ?? 90}" w:line="${opts.line ?? 276}" w:lineRule="auto"/>`);
  if (opts.indentLeft) pPr.push(`<w:ind w:left="${opts.indentLeft}" w:hanging="${opts.hanging ?? 0}"/>`);
  return `<w:p><w:pPr>${pPr.join('')}</w:pPr>${runsXml}</w:p>`;
}

const h1 = (t, opts = {}) => p(run(t, { bold: true, size: 14, color: '0F172A' }), { style: 'Heading1', keepNext: true, spaceBefore: opts.spaceBefore ?? 220, spaceAfter: 90, pageBreakBefore: opts.pageBreakBefore });
const h2 = (t) => p(run(t, { bold: true, size: 11.5, color: '1E3A5F' }), { style: 'Heading2', keepNext: true, spaceBefore: 140, spaceAfter: 60 });
const bullet = (label, text) => p(
  (label ? run('•  ', { bold: true, color: '1E293B' }) + run(label + ': ', { bold: true, color: '0F172A' }) + run(text, { size: 10, color: '1E293B' }) : run('•  ' + text, { size: 10, color: '1E293B' })),
  { indentLeft: 340, hanging: 170, spaceBefore: 20, spaceAfter: 50 }
);

function makeTable(headers, rows, colWidths) {
  const total = colWidths.reduce((a, b) => a + b, 0);
  const grid = colWidths.map(w => `<w:gridCol w:w="${w}"/>`).join('');
  const hCells = headers.map((h, i) => `
    <w:tc>
      <w:tcPr><w:tcW w:w="${colWidths[i]}" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="1E293B"/><w:vAlign w:val="center"/></w:tcPr>
      ${p(run(h, { bold: true, size: 9, color: 'FFFFFF' }), { spaceBefore: 35, spaceAfter: 35, line: 235 })}
    </w:tc>`).join('');
  const bRows = rows.map((row, rIdx) => {
    const fill = rIdx % 2 === 1 ? 'F8FAFC' : 'FFFFFF';
    return `<w:tr>${row.map((cell, cIdx) => `
      <w:tc>
        <w:tcPr><w:tcW w:w="${colWidths[cIdx]}" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="${fill}"/><w:vAlign w:val="top"/></w:tcPr>
        ${p(run(String(cell), { size: 9, color: '1E293B', bold: cIdx === 0 }), { spaceBefore: 35, spaceAfter: 35, line: 235 })}
      </w:tc>`).join('')}</w:tr>`;
  }).join('');
  return `<w:tbl>
    <w:tblPr>
      <w:tblW w:w="${total}" w:type="dxa"/>
      <w:tblBorders>
        <w:top w:val="single" w:sz="6" w:space="0" w:color="94A3B8"/>
        <w:left w:val="single" w:sz="6" w:space="0" w:color="94A3B8"/>
        <w:bottom w:val="single" w:sz="6" w:space="0" w:color="94A3B8"/>
        <w:right w:val="single" w:sz="6" w:space="0" w:color="94A3B8"/>
        <w:insideH w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/>
        <w:insideV w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/>
      </w:tblBorders>
      <w:tblCellMar><w:top w:w="70" w:type="dxa"/><w:left w:w="100" w:type="dxa"/><w:bottom w:w="70" w:type="dxa"/><w:right w:w="100" w:type="dxa"/></w:tblCellMar>
    </w:tblPr>
    <w:tblGrid>${grid}</w:tblGrid>
    <w:tr><w:trPr><w:tblHeader/></w:trPr>${hCells}</w:tr>
    ${bRows}
  </w:tbl>`;
}

const pngBuf = fs.readFileSync(FLOW_PNG);
const pxW = pngBuf.readUInt32BE(16);
const pxH = pngBuf.readUInt32BE(20);
const cx = 5760720;
const cy = Math.round(cx * (pxH / pxW));

const flowDrawing = p(`
  <w:r><w:drawing>
    <wp:inline distT="0" distB="0" distL="0" distR="0">
      <wp:extent cx="${cx}" cy="${cy}"/>
      <wp:effectExtent l="0" t="0" r="0" b="0"/>
      <wp:docPr id="1" name="Diagram_Screen_Architecture_Flow"/>
      <wp:cNvGraphicFramePr><a:graphicFrameLocks xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" noChangeAspect="1"/></wp:cNvGraphicFramePr>
      <a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">
        <a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">
          <pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">
            <pic:nvPicPr><pic:cNvPr id="101" name="00_screen_architecture_flow.png"/><pic:cNvPicPr/></pic:nvPicPr>
            <pic:blipFill><a:blip r:embed="rId2"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>
            <pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr>
          </pic:pic>
        </a:graphicData>
      </a:graphic>
    </wp:inline>
  </w:drawing></w:r>`, { align: 'center', keepNext: true, spaceBefore: 80, spaceAfter: 40 }) +
  p(run('Gambar 1. Arsitektur 6 Layar & Alur Interaksi Target (Terintegrasi dengan Wireframe & Prototipe Worksheet 12).', { italic: true, size: 9, color: '475569' }), { align: 'center', spaceBefore: 0, spaceAfter: 120 });

const body = [];

body.push(p(
  run('PRODUCT REQUIREMENTS DOCUMENT (PRD)\n', { bold: true, size: 16, color: 'FFFFFF' }) +
  run('Optimalisasi Pengalaman Pengguna (UX) Duolingo — Segmen Akun Gratis\n', { bold: true, size: 11, color: 'E2E8F0' }) +
  run('Versi 1.1 (Terintegrasi Worksheet 8 & Worksheet 12) — Mata Kuliah Rekayasa Interaksi (UX)', { size: 9.5, color: 'CBD5E1' }),
  { shading: '0F172A', borderBox: '0F172A', spaceBefore: 0, spaceAfter: 140 }
));

body.push(h1('Informasi Dokumen & Kontrol Versi', { spaceBefore: 60 }));
body.push(makeTable(
  ['Atribut Dokumen', 'Keterangan'],
  [
    ['Judul Produk / Fitur', 'Redesain Mekanika Gamifikasi, Scaffolding Tata Bahasa, dan Kenyamanan Sesi Belajar Duolingo (Segmen Akun Gratis)'],
    ['Versi & Tanggal', 'v1.1 — 23 November 2026 (v1.0 awal Worksheet 8: 14 November 2026)'],
    ['Penyusun (UX Researcher)', 'Uday Abdul Rozaq Wakid (NIM: 202310370311272)'],
    ['Mata Kuliah & Status', 'Rekayasa Interaksi (UX) — Final Akademik / Siap Uji Prototipe & Review Dosen'],
    ['Persona Acuan', 'Rizky Ramadhan (21 Tahun, Mahasiswa / Pelajar Mandiri Pengguna Akun Gratis)'],
    ['Dokumen Pendukung', 'Worksheet 5 (Observasi U1–U5), Worksheet 6 (Empathy Map & Persona), Worksheet 7 (User Journey Map & MOT), Worksheet 8 (UX Requirements), Worksheet 12 (Wireframe 6 Layar & Prototipe Interaktif)']
  ],
  [2700, 7046]
));

body.push(h2('Riwayat Perubahan (Revision History)'));
body.push(makeTable(
  ['Versi', 'Tanggal', 'Ringkasan Perubahan'],
  [
    ['v1.0', '14 Nov 2026', 'PRD awal (Worksheet 8): Problem Statement, Success Metrics, Pemetaan Insight → Requirement, 5 User Stories & Acceptance Criteria, Prioritas MoSCoW, Alur Target, dan Out of Scope.'],
    ['v1.1', '23 Nov 2026', 'Pengayaan struktur PRD lengkap terintegrasi Worksheet 12: Arsitektur 6 Layar, Spesifikasi Fungsional & UI per Layar, Matriks State (Feedback/Error/Empty), NFR, Risiko & Mitigasi, serta Traceability & Rencana Uji Prototipe.']
  ],
  [1000, 1500, 7246]
));

body.push(h1('1. Ringkasan Eksekutif & Latar Belakang Masalah (Problem Statement)'));
body.push(p(run('Duolingo mengandalkan pendekatan gamifikasi untuk membangun kebiasaan belajar bahasa harian. Berdasarkan observasi ulasan pengguna nyata (U1–U5) pada Worksheet 5 serta pemetaan perjalanan pengguna pada Worksheet 7, pelajar mandiri pengguna akun gratis mengalami hambatan interaksi serius yang berasal dari kekakuan aturan gamifikasi dan minimnya panduan konsep dasar sebelum latihan soal dimulai.', { size: 10 })));
body.push(bullet('Hambatan Energi / Baterai (U1 & MOT WS 7)', 'Kuota baterai lambat pulih memutus sesi belajar secara mendadak ketika terjadi kesalahan wajar.'));
body.push(bullet('Ketiadaan Scaffolding Tata Bahasa (U3)', 'Latihan hanya berisi rentetan soal tanpa pengantar teori maupun pembahasan salah sehingga terasa seperti menebak-nebak.'));
body.push(bullet('Aturan Streak Kaku (U4)', 'Rekor streak ratusan hari padam seketika saat pengguna berhalangan sakit dan memicu tekanan psikologis.'));
body.push(bullet('Interupsi Promosi Berulang (U2)', 'Pop-up penawaran Super Duolingo muncul berulang secara mendesak di tengah sesi belajar.'));
body.push(bullet('Kendala Audio & Performa (U3 & U5)', 'Audio soal listening sesekali gagal berbunyi dan kinerja aplikasi melambat akibat penumpukan cache lokal.'));

body.push(h1('2. Tujuan Produk, Sasaran Pengguna, & Indikator Keberhasilan (Success Metrics)'));
body.push(p(run('Produk bertujuan menghadirkan pengalaman belajar mandiri bagi Persona Rizky Ramadhan (Mahasiswa 21 Tahun, akun gratis) yang adil tanpa hukuman waktu tunggu, edukatif lewat panduan tata bahasa ringkas, empatik saat sakit, bebas interupsi promosi di tengah sesi, dan andal secara teknis.', { size: 10 })));
body.push(makeTable(
  ['Aspek Pengukuran (UX Metric)', 'Kondisi Awal (Baseline Masalah)', 'Target Keberhasilan (Goal)'],
  [
    ['Session Completion Rate', 'Sesi belajar terhenti mendadak saat kuota baterai habis dan pengguna menutup aplikasi.', 'Minimal 80% pengguna yang kehabisan baterai tetap melanjutkan sesi melalui latihan pemulihan energi instan.'],
    ['Grammar Comprehension', 'Pengguna menjawab soal dengan menebak karena tidak ada penjelasan teori maupun pembahasan salah.', 'Penurunan kesalahan berulang pada struktur kalimat yang sama sebesar 40% setelah membaca kartu ringkasan materi.'],
    ['Streak Retention', 'Rekor streak ratusan hari padam seketika saat pengguna berhalangan sakit sehingga memicu demotivasi.', 'Tingkat pemulihan aktivitas belajar pasca-sakit meningkat hingga 90% berkat fitur jeda konsistensi darurat.'],
    ['Session Reliability', 'Pengguna terganggu pop-up promosi berulang, aplikasi melambat, dan audio soal listening gagal berbunyi.', 'Nol (0) interupsi promosi di tengah sesi aktif serta penurunan laporan kegagalan audio hingga di bawah 1%.']
  ],
  [2400, 3500, 3846]
));

body.push(h1('3. Pemetaan Kebutuhan: Research Insight → User Need → Requirement', { pageBreakBefore: true }));
body.push(makeTable(
  ['Kode', 'Research Insight', 'User Need', 'Functional Requirement', 'UX Requirement'],
  [
    ['UX-01', 'Baterai membatasi durasi belajar akun gratis & lambat pulih (U1, MOT WS 7).', 'Pemulihan energi adil & cepat tanpa menunggu berjam-jam.', 'Kuis kilat Practice to Refill + hitung mundur regenerasi transparan.', 'Pemulihan instan via latihan mandiri tanpa hukuman waktu tunggu agar momentum terjaga.'],
    ['UX-02', 'Soal tanpa pengantar teori tata bahasa & tanpa pembahasan salah (U3).', 'Penjelasan konsep sebelum soal & umpan balik edukatif saat salah.', 'Kartu Grammar Notes awal unit + kotak koreksi kontekstual otomatis saat salah.', 'Akses cepat panduan ringkas & umpan balik korektif mudah dipahami agar pengguna yakin.'],
    ['UX-03', 'Sistem streak kaku tanpa toleransi sakit sehingga rekor padam seketika (U4).', 'Perlindungan/penangguhan sementara rekor streak saat darurat/sakit.', 'Fitur Streak Pause / Sick Mode tanpa mereset angka rekor harian.', 'Perlindungan konsistensi fleksibel & empatik agar bebas dari cemas kehilangan progres.'],
    ['UX-04', 'Pop-up Super Duolingo muncul berulang secara mendesak di tengah belajar (U2).', 'Belajar tenang tanpa iklan memaksa & kejelasan gratis tanpa biaya.', 'Modal promosi maks. 1x setelah sesi selesai + tombol tutup jelas + lencana Akun Gratis.', 'Alur navigasi bersih dari interupsi promosi berulang & batas akses transparan.'],
    ['UX-05', 'Audio listening terkadang gagal bersuara & aplikasi melambat jangka panjang (U3, U5).', 'Audio selalu jelas & kinerja aplikasi tetap ringan sepanjang sesi.', 'Auto-clean cache > 100 MB, cek status audio, & tombol ganti soal audio tanpa penalti.', 'Keandalan audio & responsivitas antarmuka konsisten agar pengguna tidak dirugikan bug.']
  ],
  [850, 2100, 2100, 2350, 2346]
));

body.push(h1('4. User Stories & Kriteria Penerimaan (Acceptance Criteria)'));
body.push(makeTable(
  ['ID & Peran', 'User Story', 'Kriteria Penerimaan (Acceptance Criteria)'],
  [
    ['US-01\nAkun Gratis', 'As a free-tier daily learner on Duolingo, I want to recover my depleted learning energy immediately by completing a short review quiz, so that I can continue my study session without waiting for hours or being forced to subscribe.', '(1) Layar baterai habis menampilkan tombol "Latihan Pulihkan Energi" sejajar opsi langganan; (2) Menyelesaikan 3 soal ulasan langsung menambah minimal +2 baterai; (3) Kembali ke titik soal terakhir tanpa kehilangan progres.'],
    ['US-02\nPemahaman', 'As a self-paced language learner, I want to read a concise grammar summary card before starting a lesson and see clear explanations when I make a mistake, so that I can understand sentence structures systematically instead of guessing answers.', '(1) Tombol "Catatan Tata Bahasa" tersedia sebelum mulai pelajaran & dapat diakses di dalam sesi (? Tata Bahasa); (2) Setiap jawaban salah menampilkan alasan kesalahan maksimal 2 kalimat yang mudah dipahami.'],
    ['US-03\nStreak Panjang', 'As a dedicated long-term user with a multi-hundred-day streak, I want to activate an emergency or sick-day streak pause mode when I am unwell, so that my hard-earned learning consistency record is protected without causing psychological stress.', '(1) Tersedia "Mode Jeda Darurat / Sakit" di menu streak; (2) Membekukan hitungan hingga 3 hari tanpa reset rekor; (3) Ikon api berubah menjadi indikator visual perisai terjaga yang menenangkan.'],
    ['US-04\nNon-Langganan', 'As a non-subscribed student user, I want subscription upgrade prompts to appear non-intrusively only after a lesson ends with a clear close button, so that I can focus on learning without feeling pressured or anxious about accidental charges.', '(1) Nol pop-up promosi saat membuka aplikasi atau di tengah latihan; (2) Tombol tutup (✕) terlihat jelas sejak detik pertama; (3) Tercantum label jelas "Akun Gratis Aktif — Tanpa Biaya".'],
    ['US-05\nListening', 'As a learner practicing listening and speaking exercises, I want reliable audio playback with a clear replay indicator and smooth app performance, so that I can complete exercises accurately without losing points due to technical bugs or lag.', '(1) Sistem memeriksa kesiapan berkas audio sebelum menampilkan soal; (2) Tombol "Audio Bermasalah? Ganti Soal" mengganti tipe soal tanpa memotong baterai; (3) Auto-clean cache di atas 100 MB.']
  ],
  [1450, 3900, 4396]
));

body.push(h1('5. Prioritas Pengembangan (MoSCoW)', { pageBreakBefore: true }));
body.push(makeTable(
  ['Kode & Prioritas', 'Kebutuhan UX Utama', 'Keterkaitan User Journey', 'Dampak Terhadap Pengguna'],
  [
    ['UX-01 | Must-Have', 'Pemulihan kuota energi instan lewat kuis kilat 3 soal tanpa waktu tunggu.', 'Tahap 4: Evaluasi Kesalahan & Kuota Energi (Moment of Truth)', 'Menghilangkan hambatan terbesar yang memutus sesi belajar akun gratis secara paksa.'],
    ['UX-02 | Must-Have', 'Panduan ringkas tata bahasa pra-latihan & koreksi maksimal 2 kalimat saat salah.', 'Tahap 3: Eksplorasi Materi & Soal', 'Mengubah belajar dari menebak-nebak menjadi pemahaman struktur kalimat yang runtut.'],
    ['UX-03 | Should-Have', 'Perlindungan konsistensi belajar (Mode Jeda Darurat / Sakit hingga 3 hari).', 'Tahap 1: Inisiasi & Cek Konsistensi', 'Meredakan kecemasan psikologis pengguna setia tanpa mengganggu alur latihan harian.'],
    ['UX-04 | Should-Have', 'Navigasi bersih bebas interupsi pop-up promosi + transparansi akun gratis.', 'Tahap 2: Navigasi Bebas Hambatan', 'Memberikan rasa aman dan kenyamanan emosional sejak awal membuka aplikasi.'],
    ['UX-05 | Could-Have', 'Keandalan audio listening tanpa penalti & pembersihan cache otomatis.', 'Tahap 3 & Tahap 5: Eksplorasi Soal & Pasca Belajar', 'Mencegah kerugian penilaian akibat bug audio serta menjaga kelancaran performa jangka panjang.']
  ],
  [1850, 2700, 2350, 2846]
));

body.push(h1('6. Arsitektur Layar & Alur Interaksi Target (User Flow)'));
body.push(bullet('Alur Utama (Primary Flow)', 'Start Screen (Screen 1: Beranda Jalur Belajar) → Action (Screen 2: Kartu Catatan Tata Bahasa) → Task Screen (Screen 3: Layar Latihan Soal Interaktif) → Recovery (Screen 4: Pemulihan Energi Instan bila baterai 0/5, lalu kembali ke soal sama di Screen 3) → Result Screen (Screen 5: Ringkasan Hasil Belajar).'));
body.push(bullet('Alur Pendukung (Support Flow)', 'Screen 1 (Ikon Streak / Tab Jeda) atau Screen 5 (Atur Mode Jeda) → Screen 6 (Mode Jeda Darurat / Sakit) → Screen 1 (Indikator Header Streak Terjaga).'));
body.push(flowDrawing);

body.push(h1('7. Spesifikasi Fungsional & Antarmuka per Layar', { pageBreakBefore: true }));
body.push(makeTable(
  ['Layar', 'Komponen UI Utama', 'Aturan Bisnis & Navigasi', 'Kode UX'],
  [
    ['Screen 1\nBeranda & Bank Catatan', 'Top bar SVG (Inggris, Streak 🔥 124, Energi ⚡ 1/5 + timer), Lencana Akun Gratis, Banner Unit 4 (tombol Baca Catatan Tata Bahasa), Jalur melengkung stepping-stone + maskot, Bottom Nav (Belajar, Catatan, Jeda, Profil).', 'Nol pop-up saat dibuka; Tab Catatan menampilkan Empty State bermaskot bila belum ada salah dan otomatis terisi bila ada kesalahan di Screen 3; Tab Profil menyediakan bar & pembersih cache.', 'UX-02, UX-03,\nUX-04, UX-05'],
    ['Screen 2\nCatatan Tata Bahasa', 'Tombol Kembali kontekstual, Kartu Konsep + maskot berkacamata, Perbandingan 2 kolom warna (I/You/We/They vs He/She/It), 2 balon contoh + badge Audio siap + [🔊 Putar], Tips Anti-Keliru, Sticky CTA 3D.', 'Dari Beranda → CTA "Saya Paham — Mulai Latihan" ke Screen 3. Dari "? Tata Bahasa" di Screen 3 → CTA "Kembali ke Soal X/5" tanpa mereset progres.', 'UX-02, UX-05'],
    ['Screen 3\nLatihan Soal (1–5)', 'Progress bar hijau ber-highlight, tombol "? Tata Bahasa", Energi ⚡, Soal Teks & Listening (Putar Audio/Lambat + Audio bermasalah? Ganti soal), Kartu Opsi 3D, Bottom Feedback Drawer khas Duolingo.', 'Jawaban salah memotong 1 energi & memunculkan bottom drawer merah dgn kotak putih koreksi maks. 2 kalimat. Saat energi 0/5 → CTA ke Screen 4A dgn menyimpan nomor soal. Ganti soal audio tanpa potong energi.', 'UX-02, UX-05'],
    ['Screen 4\nPemulihan Energi (4A/4B)', '4A: Maskot penyemangat, Empty Energy 0/5, timer regenerasi live, CTA sejajar (Latihan Pulihkan Energi (+2) vs Info Super vs Beranda). 4B: Kuis kilat 3 soal (1/3–3/3), Feedback +2 Energi, CTA Lanjutkan Soal X/5.', 'Kesalahan di kuis pemulihan tidak mengurangi energi. Selesai soal 3/3 langsung mengisi +2 energi (2/5) dan mengembalikan tepat ke nomor soal terakhir di Screen 3.', 'UX-01'],
    ['Screen 5\nRingkasan Hasil', 'Maskot perayaan, 3 Kartu Statistik warna (Total XP +25, Akurasi %, Streak +1), Ringkasan Tata Bahasa, Kartu Super Duolingo gradien ungu + [✕ Tutup], Lencana Akun Gratis, tombol Atur Mode Jeda & Beranda.', 'Kartu promosi tampil maks. 1x hanya di akhir sesi dengan tombol tutup (✕) aktif sejak detik pertama tanpa jeda tunggu.', 'UX-03, UX-04'],
    ['Screen 6\nMode Jeda Sakit', 'Header + Streak, Kartu Maskot Perisai, Pemilih Durasi (1/2/3 Hari) + tanggal otomatis, Alasan Opsional, CTA Aktifkan Mode Jeda, Feedback State biru tenang Streak Terjaga + Akhiri Jeda.', 'Membekukan streak hingga 3 hari secara gratis tanpa reset; mengubah ikon api (🔥) menjadi perisai tenang (🛡 Terjaga) di seluruh header aplikasi.', 'UX-03']
  ],
  [1600, 3200, 3846, 1100]
));

body.push(h1('8. Matriks State Antarmuka, NFR, Batasan, & Risiko'));
body.push(makeTable(
  ['Aspek / State', 'Spesifikasi Wajib'],
  [
    ['Empty States', '(1) Tab Catatan Screen 1B sebelum ada kesalahan (ilustrasi maskot + "Belum Ada Kesalahan Tercatat" + 2 CTA pemandu); (2) Screen 4A saat kuota energi 0/5 dengan tombol pemulihan instan.'],
    ['Error States', '(1) Peringatan kuning pada bottom drawer saat menekan Periksa Jawaban tanpa memilih opsi; (2) Drawer merah Jawaban Salah dgn kotak putih koreksi maks. 2 kalimat (Screen 3B); (3) Kartu kuning Audio Gagal dgn opsi Muat Ulang atau Ganti ke Soal Teks tanpa potong energi (Screen 3C).'],
    ['Feedback States', 'Indikator Audio siap + gelombang suara, bottom drawer hijau Jawaban Benar, konfirmasi +2 Energi Terisi (2/5), 3 kartu statistik XP/Akurasi/Streak, dan status perisai biru Streak Terjaga.'],
    ['Non-Functional (NFR)', 'Auto-clean cache lokal > 100 MB; pre-check kesiapan audio (< 1% gagal); tombol tutup (✕) 0 ms delay; anti-dark-pattern (opsi gratis sejajar); tampilan mobile-first 390×804 px dgn ikon SVG, maskot ekspresif, tombol tekan 3D, & 4 tab nav konsisten.'],
    ['Out of Scope', 'Tidak mengubah skema harga/fitur eksklusif Super Duolingo, tidak mengubah struktur kurikulum silabus linguistik, dan tidak membahas arsitektur basis data sisi server.'],
    ['Mitigasi Risiko', 'Durasi Streak Pause dibatasi maks. 3 hari per aktivasi; Kuis Practice to Refill dibatasi 3 soal singkat (±45 detik); koreksi salah dibatasi maks. 2 kalimat agar tidak diabaikan pengguna mobile.']
  ],
  [2100, 7646]
));

body.push(h1('9. Matriks Keterlacakan (Traceability) & Rencana Pengujian Prototipe'));
body.push(makeTable(
  ['ID Uji', 'Kode UX / US', 'Layar & Jalur', 'Kriteria Lulus Pengujian (Pada prototype/index.html)'],
  [
    ['TC-01', 'UX-04 / US-04', 'S1 (Beranda → Tab Catatan)', 'Nol pop-up saat dibuka; lencana Akun Gratis tampil; Tab Catatan menunjukkan Empty State + 2 CTA.'],
    ['TC-02', 'UX-02 / US-02', 'S1 → S2 → S3', 'Catatan Tata Bahasa menampilkan rumus, tabel, audio contoh, & tips; CTA membuka Soal 1/5.'],
    ['TC-03', 'UX-02 / US-02', 'S3 → S2 (? Tata Bahasa) → S3', 'Membuka catatan di tengah soal lalu kembali ke nomor soal aktif tanpa kehilangan progres.'],
    ['TC-04', 'UX-05 / US-05', 'S3 (Soal 2 Listening)', 'Klik Audio Bermasalah → ganti ke soal teks; baterai tetap utuh tanpa pengurangan.'],
    ['TC-05', 'UX-01 & UX-02', 'S3 (Salah) → S4A → S4B → S3', 'Koreksi 2 kalimat tampil & masuk Bank Catatan; 3 soal kilat mengisi +2 baterai & lanjut ke soal terakhir.'],
    ['TC-06', 'UX-04 / US-04', 'S3 (Soal 5) → S5 → S1', 'Metrik XP, akurasi, & streak tampil; tombol (✕) langsung menutup kartu promosi Super Duolingo.'],
    ['TC-07', 'UX-03 / US-03', 'S1/S5 → S6 → S1', 'Aktivasi Mode Jeda 1–3 hari menampilkan status Streak Terjaga & mengubah ikon 🔥 menjadi 🛡 di Beranda.']
  ],
  [800, 1450, 2350, 5146]
));

const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-officedocument.relationships+xml"/>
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
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/image1.png"/>
</Relationships>`;

const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/><w:sz w:val="20"/><w:szCs w:val="20"/><w:color w:val="1E293B"/></w:rPr></w:rPrDefault></w:docDefaults>
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>
  <w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:pBdr><w:bottom w:val="single" w:sz="8" w:space="4" w:color="CBD5E1"/></w:pBdr></w:pPr><w:rPr><w:b/><w:sz w:val="28"/><w:color w:val="0F172A"/></w:rPr></w:style>
  <w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/></w:pPr><w:rPr><w:b/><w:sz w:val="23"/><w:color w:val="1E3A5F"/></w:rPr></w:style>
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

const zipBuf = createZip([
  { name: '[Content_Types].xml', data: contentTypesXml },
  { name: '_rels/.rels', data: rootRelsXml },
  { name: 'word/document.xml', data: documentXml },
  { name: 'word/_rels/document.xml.rels', data: docRelsXml },
  { name: 'word/styles.xml', data: stylesXml },
  { name: 'word/media/image1.png', data: pngBuf, store: true }
]);

fs.writeFileSync(OUT_DOCX, zipBuf);
console.log(`Built ${OUT_DOCX} (${zipBuf.length} bytes)`);
