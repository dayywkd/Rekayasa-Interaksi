import fs from 'node:fs';
import path from 'node:path';

const WORKSPACE = 'c:\\Users\\ASUS\\Tugas RI';
const OUT_DIR = path.join(WORKSPACE, 'wireframes');
const TMP_HTML_DIR = path.join(WORKSPACE, 'scripts', '_tmp_html');

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(TMP_HTML_DIR, { recursive: true });

const BASE_CSS = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    margin: 0; padding: 0;
    overflow: hidden;
    background: #F4F5F7;
    color: #111827;
    font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, Roboto, Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .canvas {
    width: 100%;
    height: 100%;
    padding: 24px 32px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    background: #F4F5F7;
  }
  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 12px;
    border-bottom: 2px solid #CBD5E1;
    height: 58px;
    flex-shrink: 0;
  }
  .page-title-group { display: flex; flex-direction: column; gap: 2px; }
  .page-kicker {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #475569;
  }
  .page-title {
    font-size: 20px;
    font-weight: 800;
    color: #0F172A;
    letter-spacing: -0.01em;
  }
  .page-meta {
    display: flex;
    gap: 8px;
    align-items: center;
  }
  .meta-pill {
    font-size: 11px;
    font-weight: 700;
    padding: 5px 10px;
    border-radius: 999px;
    background: #E2E8F0;
    color: #1E293B;
    border: 1px solid #94A3B8;
  }
  .meta-pill.dark {
    background: #1E293B;
    color: #F8FAFC;
    border-color: #1E293B;
  }
  .workspace-row {
    display: flex;
    gap: 24px;
    align-items: flex-start;
    flex: 1;
    min-height: 0;
  }
  .phone-col {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
  }
  .phone-caption {
    font-size: 12px;
    font-weight: 700;
    color: #1E293B;
    background: #E2E8F0;
    border: 1px solid #94A3B8;
    padding: 4px 12px;
    border-radius: 6px;
    text-align: center;
  }
  .phone {
    width: 368px;
    height: 754px;
    background: #FFFFFF;
    border: 2.5px solid #1F2937;
    border-radius: 28px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    box-shadow: 0 8px 20px rgba(15, 23, 42, 0.08);
    position: relative;
  }
  .phone.compact { width: 356px; height: 754px; }
  .status-bar {
    height: 26px;
    background: #F8FAFC;
    border-bottom: 1px solid #E2E8F0;
    padding: 0 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 10px;
    font-weight: 700;
    color: #475569;
    flex-shrink: 0;
  }
  .app-top {
    padding: 10px 14px;
    border-bottom: 1.5px solid #CBD5E1;
    background: #FFFFFF;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    flex-shrink: 0;
  }
  .phone-body {
    flex: 1;
    padding: 12px 14px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    overflow: hidden;
    background: #FFFFFF;
  }
  .bottom-nav {
    height: 54px;
    border-top: 1.5px solid #CBD5E1;
    background: #F8FAFC;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    align-items: center;
    flex-shrink: 0;
  }
  .nav-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    font-size: 10px;
    font-weight: 600;
    color: #64748B;
    height: 100%;
    border-right: 1px solid #E2E8F0;
  }
  .nav-item:last-child { border-right: none; }
  .nav-item.active {
    color: #0F172A;
    font-weight: 800;
    background: #E2E8F0;
    border-top: 2.5px solid #1E293B;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 4px 8px;
    border-radius: 6px;
    border: 1.5px solid #475569;
    background: #F8FAFC;
    font-size: 11px;
    font-weight: 700;
    color: #0F172A;
  }
  .chip.shield {
    background: #EFF6FF;
    border-color: #1D4ED8;
    color: #1E3A8A;
  }
  .chip.warn {
    background: #FEF3C7;
    border-color: #B45309;
    color: #78350F;
  }
  .chip.danger {
    background: #FEE2E2;
    border-color: #B91C1C;
    color: #7F1D1D;
  }
  .chip.ok {
    background: #ECFDF5;
    border-color: #047857;
    color: #064E3B;
  }
  .free-badge {
    font-size: 10px;
    font-weight: 700;
    color: #065F46;
    background: #ECFDF5;
    border: 1px dashed #059669;
    padding: 5px 10px;
    border-radius: 6px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .wf-card {
    border: 1.5px solid #334155;
    border-radius: 10px;
    padding: 10px 12px;
    background: #FFFFFF;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .wf-card.muted {
    background: #F8FAFC;
    border-color: #94A3B8;
  }
  .wf-card.dashed {
    border: 1.5px dashed #64748B;
    background: #F8FAFC;
  }
  .wf-card.feedback-ok {
    background: #ECFDF5;
    border: 2px solid #047857;
    color: #064E3B;
  }
  .wf-card.error-box {
    background: #FEF2F2;
    border: 2px solid #B91C1C;
    color: #7F1D1D;
  }
  .wf-card.warn-box {
    background: #FFFBEB;
    border: 2px solid #B45309;
    color: #78350F;
  }
  .wf-card.info-box {
    background: #EFF6FF;
    border: 2px solid #1D4ED8;
    color: #1E3A8A;
  }
  .wf-btn {
    border: 1.5px solid #1E293B;
    border-radius: 8px;
    padding: 9px 12px;
    font-size: 12px;
    font-weight: 700;
    text-align: center;
    background: #FFFFFF;
    color: #0F172A;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
  }
  .wf-btn.primary {
    background: #1E293B;
    color: #FFFFFF;
  }
  .wf-btn.secondary {
    background: #F1F5F9;
    color: #0F172A;
    border-color: #475569;
  }
  .wf-btn.ghost {
    background: transparent;
    border-style: dashed;
    border-color: #64748B;
    color: #334155;
  }
  .wf-btn.ok {
    background: #047857;
    border-color: #047857;
    color: #FFFFFF;
  }
  .wf-btn.danger {
    background: #B91C1C;
    border-color: #B91C1C;
    color: #FFFFFF;
  }
  .wf-btn.sm { padding: 6px 8px; font-size: 11px; }
  .h-title { font-size: 15px; font-weight: 800; color: #0F172A; }
  .h-sub { font-size: 11px; color: #475569; line-height: 1.35; }
  .lbl-xs { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #475569; }
  .divider { height: 1px; background: #E2E8F0; margin: 2px 0; }
  .callout-num {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 19px;
    height: 19px;
    border-radius: 50%;
    background: #0F172A;
    color: #FFFFFF;
    font-size: 10px;
    font-weight: 800;
    border: 1.5px solid #FFFFFF;
    box-shadow: 0 1px 3px rgba(0,0,0,0.3);
    flex-shrink: 0;
  }
  .callout-num.inline { margin-left: 4px; vertical-align: middle; }
  .anno-panel {
    flex: 1;
    background: #FFFFFF;
    border: 2px solid #334155;
    border-radius: 14px;
    padding: 16px 18px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    height: 754px;
    margin-top: 32px;
    overflow: hidden;
  }
  .anno-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 8px;
    border-bottom: 1.5px solid #CBD5E1;
  }
  .anno-title { font-size: 14px; font-weight: 800; color: #0F172A; }
  .anno-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex: 1;
  }
  .anno-item {
    display: flex;
    gap: 10px;
    align-items: flex-start;
    padding: 8px 10px;
    border-radius: 8px;
    background: #F8FAFC;
    border: 1px solid #CBD5E1;
  }
  .anno-content { display: flex; flex-direction: column; gap: 3px; flex: 1; }
  .anno-top { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
  .anno-name { font-size: 12px; font-weight: 800; color: #0F172A; }
  .tag {
    font-size: 9.5px;
    font-weight: 800;
    padding: 2px 6px;
    border-radius: 4px;
    text-transform: uppercase;
    letter-spacing: 0.03em;
    border: 1px solid #64748B;
    background: #E2E8F0;
    color: #1E293B;
  }
  .tag.nav { background: #E0F2FE; border-color: #0284C7; color: #075985; }
  .tag.hier { background: #F3E8FF; border-color: #7E22CE; color: #581C87; }
  .tag.cta { background: #1E293B; border-color: #1E293B; color: #FFFFFF; }
  .tag.cont { background: #F1F5F9; border-color: #475569; color: #1E293B; }
  .tag.fb { background: #ECFDF5; border-color: #059669; color: #065F46; }
  .tag.err { background: #FEE2E2; border-color: #DC2626; color: #991B1B; }
  .tag.emp { background: #FEF3C7; border-color: #D97706; color: #92400E; }
  .anno-desc { font-size: 11px; color: #334155; line-height: 1.38; }
  .ux-footer-box {
    margin-top: auto;
    padding: 9px 12px;
    border-radius: 8px;
    background: #EFF6FF;
    border: 1.5px solid #93C5FD;
    font-size: 11px;
    color: #1E3A8A;
    line-height: 1.4;
  }
  .progress-track {
    height: 8px;
    background: #E2E8F0;
    border-radius: 999px;
    border: 1px solid #94A3B8;
    overflow: hidden;
    flex: 1;
  }
  .progress-fill {
    height: 100%;
    background: #1E293B;
  }
  .opt-row {
    border: 1.5px solid #64748B;
    border-radius: 8px;
    padding: 8px 10px;
    font-size: 11.5px;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 8px;
    background: #FFFFFF;
  }
  .opt-row.selected-err {
    border-color: #B91C1C;
    background: #FEF2F2;
    color: #7F1D1D;
  }
  .opt-row.selected-ok {
    border-color: #047857;
    background: #ECFDF5;
    color: #064E3B;
  }
  .radio-dot {
    width: 14px; height: 14px;
    border-radius: 50%;
    border: 2px solid #475569;
    flex-shrink: 0;
  }
  .opt-row.selected-err .radio-dot { border-color: #B91C1C; background: #B91C1C; }
  .opt-row.selected-ok .radio-dot { border-color: #047857; background: #047857; }
`;

function wrapPage(width, height, bodyHtml) {
  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<style>
html, body { width: ${width}px; height: ${height}px; }
${BASE_CSS}
</style>
</head>
<body>
${bodyHtml}
</body>
</html>`;
}

function pageHeader(kicker, title, badges) {
  return `
  <div class="page-header">
    <div class="page-title-group">
      <div class="page-kicker">${kicker}</div>
      <div class="page-title">${title}</div>
    </div>
    <div class="page-meta">
      ${badges.map((b, i) => `<span class="meta-pill ${i === 0 ? 'dark' : ''}">${b}</span>`).join('')}
    </div>
  </div>`;
}

function annoItem(num, title, tags, desc) {
  const tagMap = {
    Navigation: 'nav',
    Hierarchy: 'hier',
    CTA: 'cta',
    Content: 'cont',
    Feedback: 'fb',
    'Error State': 'err',
    'Empty State': 'emp'
  };
  return `
  <div class="anno-item">
    <span class="callout-num">${num}</span>
    <div class="anno-content">
      <div class="anno-top">
        <span class="anno-name">${title}</span>
        ${tags.map(t => `<span class="tag ${tagMap[t] || ''}">${t}</span>`).join('')}
      </div>
      <div class="anno-desc">${desc}</div>
    </div>
  </div>`;
}

// =========================================================================
// 00. SCREEN ARCHITECTURE FLOW (1600 x 920)
// =========================================================================
function buildFlowHtml() {
  const extraCss = `
  <style>
  .flow-board {
    flex: 1;
    background: #FFFFFF;
    border: 2px solid #334155;
    border-radius: 16px;
    padding: 20px 24px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
  }
  .flow-band-label {
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: #475569;
    margin-bottom: 10px;
  }
  .main-chain {
    display: flex;
    align-items: stretch;
    justify-content: space-between;
    gap: 10px;
  }
  .node {
    flex: 1;
    border: 2px solid #1E293B;
    border-radius: 12px;
    background: #F8FAFC;
    padding: 12px 13px;
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  .node.mot { border-color: #B45309; background: #FFFBEB; }
  .node.support { border-color: #1D4ED8; background: #EFF6FF; }
  .node-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 6px;
  }
  .node-code {
    font-size: 10.5px;
    font-weight: 800;
    background: #1E293B;
    color: #FFFFFF;
    padding: 3px 8px;
    border-radius: 5px;
  }
  .node.mot .node-code { background: #B45309; }
  .node.support .node-code { background: #1D4ED8; }
  .node-role {
    font-size: 10px;
    font-weight: 700;
    color: #475569;
    text-transform: uppercase;
  }
  .node-title { font-size: 14px; font-weight: 800; color: #0F172A; line-height: 1.25; }
  .node-list {
    font-size: 11px;
    color: #334155;
    line-height: 1.4;
    padding-left: 14px;
  }
  .node-ux {
    margin-top: auto;
    padding-top: 6px;
    border-top: 1px dashed #94A3B8;
    font-size: 10.5px;
    font-weight: 700;
    color: #1E293B;
  }
  .arrow-col {
    width: 58px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    flex-shrink: 0;
  }
  .arrow-lbl {
    font-size: 9.5px;
    font-weight: 700;
    color: #1E293B;
    text-align: center;
    background: #E2E8F0;
    padding: 2px 5px;
    border-radius: 4px;
    border: 1px solid #94A3B8;
  }
  .arrow-glyph { font-size: 22px; font-weight: 900; color: #1E293B; line-height: 1; }
  .support-row {
    display: grid;
    grid-template-columns: 1.25fr 1fr;
    gap: 20px;
    align-items: stretch;
    margin-top: 8px;
  }
  .branch-box {
    border: 1.5px dashed #475569;
    border-radius: 12px;
    padding: 12px 16px;
    background: #F8FAFC;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .legend-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 10px;
    margin-top: 6px;
  }
  .legend-card {
    border: 1.5px solid #CBD5E1;
    border-radius: 8px;
    padding: 8px 10px;
    background: #FFFFFF;
  }
  .legend-card b { font-size: 11px; color: #0F172A; display: block; margin-bottom: 2px; }
  .legend-card span { font-size: 10.5px; color: #475569; line-height: 1.3; display: block; }
  </style>`;

  return wrapPage(1600, 920, extraCss + `
  <div class="canvas">
    ${pageHeader(
      'Worksheet 12 • A. Screen Architecture Flow (Acuan: PRD Worksheet 8)',
      'Arsitektur Alur 6 Layar — Sesi Belajar Mandiri Bebas Hambatan (Duolingo Akun Gratis)',
      ['6 Layar Terhubung', 'Persona: Rizky Ramadhan', 'Uday Abdul Rozaq Wakid (202310370311272)']
    )}
    <div class="flow-board">
      <div>
        <div class="flow-band-label">1. Alur Utama (Primary Learning Flow): Start Screen → Action → Task Screen → Recovery (Moment of Truth) → Result Screen</div>
        <div class="main-chain">
          <div class="node">
            <div class="node-top"><span class="node-code">SCREEN 1</span><span class="node-role">Start Screen</span></div>
            <div class="node-title">Beranda Jalur Belajar &amp; Bank Catatan</div>
            <ul class="node-list">
              <li>Header: Inggris, Streak 124, Energi 1/5 + timer</li>
              <li>Badge: Akun Gratis Aktif — Tanpa Biaya</li>
              <li>Unit 4: Banner Catatan + Jalur Stepping-Stone</li>
              <li>Nav: Belajar | Catatan (<b>Empty State</b>) | Jeda | Profil</li>
            </ul>
            <div class="node-ux">UX-04 • UX-03 • Empty State</div>
          </div>

          <div class="arrow-col">
            <span class="arrow-lbl">Tap Catatan</span>
            <span class="arrow-glyph">→</span>
            <span class="arrow-lbl">Tap MULAI<br/>(langsung S3)</span>
          </div>

          <div class="node">
            <div class="node-top"><span class="node-code">SCREEN 2</span><span class="node-role">Action / Scaffolding</span></div>
            <div class="node-title">Kartu Catatan Tata Bahasa (Grammar Notes)</div>
            <ul class="node-list">
              <li>Rumus inti Simple Present Tense + maskot</li>
              <li>Perbandingan 2 kolom (I/You vs He/She/It)</li>
              <li>2 contoh kalimat + tombol 🔊 Putar Audio</li>
              <li>CTA: Saya Paham — Mulai Latihan</li>
            </ul>
            <div class="node-ux">UX-02 • Pre-Lesson Scaffolding</div>
          </div>

          <div class="arrow-col">
            <span class="arrow-lbl">Saya Paham<br/>Mulai Latihan</span>
            <span class="arrow-glyph">→</span>
            <span class="arrow-lbl">⇄ Akses ?<br/>dari S3</span>
          </div>

          <div class="node">
            <div class="node-top"><span class="node-code">SCREEN 3</span><span class="node-role">Task Screen</span></div>
            <div class="node-title">Layar Latihan Soal Interaktif (1–5)</div>
            <ul class="node-list">
              <li>Progress bar + tombol ? Tata Bahasa + Energi</li>
              <li>Listening: 🔊 Putar / 🐢 Lambat + cek siap audio</li>
              <li><b>Bottom Drawer Salah:</b> Koreksi 2 kalimat</li>
              <li><b>Error Audio:</b> Ganti ke soal teks non-penalti</li>
            </ul>
            <div class="node-ux">UX-02 • UX-05 • Error States</div>
          </div>

          <div class="arrow-col">
            <span class="arrow-lbl">Energi 0/5<br/>(MOT)</span>
            <span class="arrow-glyph">→</span>
            <span class="arrow-lbl">← Lanjut<br/>Soal Sama</span>
          </div>

          <div class="node mot">
            <div class="node-top"><span class="node-code">SCREEN 4</span><span class="node-role">Recovery (MOT)</span></div>
            <div class="node-title">Pemulihan Energi Instan (Practice to Refill)</div>
            <ul class="node-list">
              <li><b>4A Empty Energy 0/5:</b> Hitung mundur transparan</li>
              <li>CTA sejajar: Latihan Pulihkan Energi vs Super</li>
              <li><b>4B Kuis Kilat (3 soal):</b> +2 Energi instan</li>
              <li>Tombol Lanjutkan Soal X/5 → balik ke S3</li>
            </ul>
            <div class="node-ux">UX-01 • US-01 • Moment of Truth</div>
          </div>

          <div class="arrow-col">
            <span class="arrow-lbl">Soal 5/5<br/>Selesai</span>
            <span class="arrow-glyph">→</span>
          </div>

          <div class="node">
            <div class="node-top"><span class="node-code">SCREEN 5</span><span class="node-role">Result Screen</span></div>
            <div class="node-title">Ringkasan Hasil Belajar &amp; Penutup</div>
            <ul class="node-list">
              <li>3 kartu metrik warna: +25 XP, Akurasi %, Streak</li>
              <li>Ringkasan pola kalimat + catatan kesalahan</li>
              <li>Kartu Super maks. 1× dgn tombol tutup (✕) jelas</li>
              <li>Akses cepat Atur Mode Jeda &amp; Kembali Beranda</li>
            </ul>
            <div class="node-ux">UX-04 • US-04 • Feedback State</div>
          </div>
        </div>
      </div>

      <div class="support-row">
        <div class="node support">
          <div class="node-top"><span class="node-code">SCREEN 6</span><span class="node-role">Support Flow • UX-03 (US-03)</span></div>
          <div class="node-title">Pengaturan Mode Jeda Darurat / Sakit (Streak Pause / Sick Mode)</div>
          <ul class="node-list">
            <li><b>Masuk dari:</b> Klik indikator Streak di Screen 1 atau tombol "Atur Mode Jeda Sakit" di Screen 5.</li>
            <li><b>Aksi:</b> Pengguna memilih durasi jeda (1 / 2 / 3 Hari) dan alasan opsional saat berhalangan sakit/darurat.</li>
            <li><b>Feedback State:</b> Status api berubah menjadi perisai tenang <i>"Streak Terjaga — Mode Jeda Aktif"</i> dan tersinkron ke header Screen 1.</li>
          </ul>
        </div>

        <div class="branch-box">
          <div class="flow-band-label" style="margin-bottom:2px;">2. Pemetaan Alur &amp; Ketentuan Template Worksheet 12</div>
          <div style="font-size:11.5px; color:#1E293B; line-height:1.5;">
            <b>• Primary Flow (Template C):</b> Start Screen (<b>S1</b>) → Action (<b>S2</b>) → Task Screen (<b>S3 → S4</b>) → Result Screen (<b>S5</b>).<br/>
            <b>• Loop Pemulihan:</b> Screen 3 (Baterai 0/5) → Screen 4A → Screen 4B (+2 Baterai) → Screen 3 (lanjut soal tepat sebelum jeda).<br/>
            <b>• Support Flow:</b> Screen 1 / Screen 5 → Screen 6 (Mode Jeda Sakit) → Screen 1 (Indikator Streak Terjaga).
          </div>
        </div>
      </div>

      <div>
        <div class="flow-band-label" style="margin-bottom:4px;">3. Keterkaitan Langsung dengan Kebutuhan UX Worksheet 8 (MoSCoW)</div>
        <div class="legend-grid">
          <div class="legend-card"><b>UX-01 (Must-Have)</b><span>Pemulihan baterai instan 3 soal (+2 energi) tanpa waktu tunggu.</span></div>
          <div class="legend-card"><b>UX-02 (Must-Have)</b><span>Kartu Grammar Notes pra-sesi &amp; koreksi salah maks. 2 kalimat.</span></div>
          <div class="legend-card"><b>UX-03 (Should-Have)</b><span>Mode Jeda Sakit maks. 3 hari melindungi rekor streak.</span></div>
          <div class="legend-card"><b>UX-04 (Should-Have)</b><span>Bebas pop-up intrusif; lencana Akun Gratis; tombol (✕) jelas.</span></div>
          <div class="legend-card"><b>UX-05 (Maintenance)</b><span>Cek siap audio, tombol ganti soal non-penalti, &amp; auto-clean cache.</span></div>
        </div>
      </div>
    </div>
  </div>`);
}

// =========================================================================
// 01. SCREEN 1: BERANDA JALUR BELAJAR DUOLINGO & EMPTY STATE (1500 x 920)
// =========================================================================
function buildScreen1Html() {
  return wrapPage(1500, 920, `
  <div class="canvas">
    ${pageHeader(
      'Wireframe 01 • Screen 1 (Start Screen — UX-02, UX-03, UX-04, UX-05)',
      'Screen 1: Beranda Jalur Belajar Duolingo & Tab Catatan (Empty State)',
      ['Navigation', 'Hierarchy', 'CTA', 'Content', 'Empty State']
    )}
    <div class="workspace-row">
      <!-- LEFT PHONE: NORMAL HOME (STEPPING-STONE PATH) -->
      <div class="phone-col">
        <div class="phone-caption">Screen 1A — Beranda Jalur Belajar (Stepping-Stone Path)</div>
        <div class="phone">
          <div class="status-bar"><span>09:41</span><span>Wi-Fi • 86%</span></div>
          <div class="app-top">
            <span class="chip">[Bendera] Inggris <span class="callout-num inline">1</span></span>
            <span class="chip warn">🔥 124 <span class="callout-num inline">2</span></span>
            <span class="chip">⚡ 1/5 • 03:45</span>
          </div>
          <div class="phone-body" style="gap:9px;">
            <div class="free-badge">
              <span>✓ Akun Gratis Aktif — Tanpa Biaya • Bebas Pop-up</span>
              <span class="callout-num">3</span>
            </div>

            <!-- UNIT BANNER -->
            <div class="wf-card" style="background:#F1F5F9; border:2px solid #1E293B; gap:7px;">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <div class="lbl-xs">Bagian 2, Unit 4 <span class="callout-num inline">4</span></div>
                  <div class="h-title">Simple Present Tense</div>
                </div>
                <span class="chip ok" style="font-size:10px; padding:2px 7px;">40% Progres</span>
              </div>
              <div class="wf-btn secondary" style="background:#FFFFFF;">📘 Baca Catatan Tata Bahasa (Unit 4) <span class="callout-num inline">5</span></div>
            </div>

            <!-- WINDING STEPPING-STONE PATH -->
            <div style="flex:1; display:flex; flex-direction:column; align-items:center; justify-content:space-around; padding:4px 0; position:relative;">
              <div style="display:flex; flex-direction:column; align-items:center; padding-right:54px;">
                <div style="width:46px; height:42px; border-radius:50%; border:2px solid #475569; background:#E2E8F0; display:flex; align-items:center; justify-content:center; font-weight:800;">✓</div>
                <span style="font-size:10px; font-weight:700; color:#475569; margin-top:2px;">Pelajaran 1: Kata Kerja Dasar</span>
              </div>

              <div style="display:flex; align-items:center; justify-content:center; width:100%; position:relative; padding-left:18px;">
                <div style="display:flex; flex-direction:column; align-items:center; gap:3px;">
                  <span style="border:1.5px solid #1E293B; border-radius:8px; padding:2px 9px; font-size:9.5px; font-weight:800; background:#FFFFFF;">MULAI</span>
                  <div style="width:54px; height:50px; border-radius:50%; border:2.5px solid #0F172A; background:#1E293B; color:#FFFFFF; display:flex; align-items:center; justify-content:center; font-size:18px; font-weight:800; box-shadow:0 4px 0 #475569;">▶</div>
                  <span style="font-size:10.5px; font-weight:800; color:#0F172A;">Pelajaran 2: He/She/It (5 Soal) <span class="callout-num inline">6</span></span>
                </div>
                <div style="position:absolute; right:10px; top:12px; width:64px; height:64px; border:1.5px dashed #64748B; border-radius:12px; background:#F8FAFC; display:flex; align-items:center; justify-content:center; text-align:center; font-size:9.5px; font-weight:700; color:#475569; padding:4px;">
                  [Maskot Burung Hantu]
                </div>
              </div>

              <div style="display:flex; flex-direction:column; align-items:center; padding-right:52px;">
                <div style="width:44px; height:40px; border-radius:50%; border:1.5px dashed #94A3B8; background:#F8FAFC; color:#64748B; display:flex; align-items:center; justify-content:center; font-size:14px;">🔒</div>
                <span style="font-size:10px; color:#64748B; margin-top:2px;">Pelajaran 3: Kalimat Tanya</span>
              </div>

              <div style="display:flex; flex-direction:column; align-items:center;">
                <div style="width:44px; height:40px; border-radius:50%; border:1.5px dashed #94A3B8; background:#F8FAFC; color:#64748B; display:flex; align-items:center; justify-content:center; font-size:14px;">🏆</div>
                <span style="font-size:10px; color:#64748B; margin-top:2px;">Trofi Unit 4</span>
              </div>
            </div>
          </div>
          <div class="bottom-nav">
            <div class="nav-item active"><span>🏠</span><span>Belajar</span></div>
            <div class="nav-item"><span>📘</span><span>Catatan</span></div>
            <div class="nav-item"><span>🛡</span><span>Jeda</span></div>
            <div class="nav-item"><span>👤</span><span>Profil <span class="callout-num inline">7</span></span></div>
          </div>
        </div>
      </div>

      <!-- RIGHT PHONE: EMPTY STATE -->
      <div class="phone-col">
        <div class="phone-caption">Screen 1B — Tab Catatan (Empty State)</div>
        <div class="phone">
          <div class="status-bar"><span>09:41</span><span>Wi-Fi • 86%</span></div>
          <div class="app-top">
            <span class="chip">[Bendera] Inggris</span>
            <span class="chip warn">🔥 124</span>
            <span class="chip">⚡ 1/5 • 03:45</span>
          </div>
          <div class="phone-body" style="justify-content:center; align-items:center; text-align:center;">
            <div class="wf-card dashed" style="width:100%; padding:22px 16px; align-items:center; gap:10px;">
              <div style="width:68px; height:68px; border-radius:14px; border:2px dashed #475569; display:flex; align-items:center; justify-content:center; font-size:10px; font-weight:700; color:#475569; background:#FFFFFF; padding:6px;">
                [Maskot + Kaca Pembesar]
              </div>
              <div class="h-title">Belum Ada Kesalahan Tercatat <span class="callout-num inline">8</span></div>
              <div class="h-sub" style="font-size:11.5px;">
                Bagus! Kamu belum memiliki riwayat kesalahan di Unit 4. Setiap jawaban keliru saat latihan akan otomatis tersimpan di sini beserta pembahasan tata bahasanya.
              </div>
              <div style="width:100%; display:flex; flex-direction:column; gap:8px; margin-top:4px;">
                <div class="wf-btn primary">▶ Mulai Pelajaran Sekarang</div>
                <div class="wf-btn secondary">📘 Baca Catatan Tata Bahasa</div>
              </div>
            </div>
            <div class="wf-card muted" style="width:100%; text-align:left; padding:10px 12px;">
              <div class="lbl-xs">Info Manajemen Memori (Tab Profil • UX-05)</div>
              <div class="h-sub">Cache audio &amp; aset lokal: <b>28 MB / 100 MB</b> (Auto-clean aktif + tombol bersihkan manual).</div>
            </div>
          </div>
          <div class="bottom-nav">
            <div class="nav-item"><span>🏠</span><span>Belajar</span></div>
            <div class="nav-item active"><span>📘</span><span>Catatan</span></div>
            <div class="nav-item"><span>🛡</span><span>Jeda</span></div>
            <div class="nav-item"><span>👤</span><span>Profil</span></div>
          </div>
        </div>
      </div>

      <!-- ANNOTATION PANEL -->
      <div class="anno-panel">
        <div class="anno-header">
          <span class="anno-title">Anotasi Komponen &amp; Wireframe Checklist (Screen 1)</span>
          <span class="tag">Start Screen</span>
        </div>
        <div class="anno-list">
          ${annoItem(1, 'Top Header & Pemilih Kursus', ['Navigation', 'Hierarchy'], 'Menampilkan bendera kursus, ikon streak api, dan sisa kuota energi ⚡ secara transparan.')}
          ${annoItem(2, 'Tombol Streak & Indikator Energi', ['Navigation', 'Content'], 'Tap ikon 🔥 membuka Screen 6 (Mode Jeda Sakit). Tap ⚡ menampilkan timer regenerasi (03:45).')}
          ${annoItem(3, 'Lencana Transparansi Akun Gratis', ['Content', 'Feedback'], 'Menjawab UX-04: menegaskan "Akun Gratis Aktif — Tanpa Biaya" dan nol pop-up saat membuka aplikasi.')}
          ${annoItem(4, 'Banner Unit Aktif (Unit 4)', ['Hierarchy', 'Content'], 'Banner utama di bagian atas menampilkan judul Unit 4: Simple Present Tense beserta persentase progres.')}
          ${annoItem(5, 'CTA Catatan Tata Bahasa dalam Banner', ['CTA', 'Navigation'], 'Mengarahkan langsung ke Screen 2 sebelum latihan agar pengguna memahami pola kalimat (UX-02).')}
          ${annoItem(6, 'Jalur Belajar Stepping-Stone & Node MULAI', ['CTA', 'Hierarchy'], 'Pola jalur melengkung khas Duolingo: node Pelajaran 2 aktif berbalon "MULAI" + maskot menuju Screen 3.')}
          ${annoItem(7, 'Bottom Navigation Bar 4 Tab', ['Navigation'], 'Navigasi stabil: Belajar, Catatan (badge jumlah salah), Jeda (UX-03), dan Profil (info cache UX-05).')}
          ${annoItem(8, 'Empty State pada Tab Bank Catatan', ['Empty State', 'CTA'], 'Menjelaskan kondisi kosong saat 0 kesalahan + ilustrasi maskot & 2 CTA pemandu untuk mulai belajar.')}
        </div>
        <div class="ux-footer-box">
          <b>Keterkaitan PRD Worksheet 8:</b> Memenuhi <b>UX-04</b> (beranda bersih tanpa pop-up promosi), <b>UX-02</b> (akses Grammar Notes di banner unit), <b>UX-03</b> (jalur cepat Mode Jeda), dan <b>UX-05</b> (manajemen cache lokal).
        </div>
      </div>
    </div>
  </div>`);
}

// =========================================================================
// 02. SCREEN 2: KARTU CATATAN TATA BAHASA (1280 x 920)
// =========================================================================
function buildScreen2Html() {
  return wrapPage(1280, 920, `
  <div class="canvas">
    ${pageHeader(
      'Wireframe 02 • Screen 2 (Action / Pre-Lesson Scaffolding — UX-02, UX-05)',
      'Screen 2: Kartu Catatan Tata Bahasa (Grammar Notes)',
      ['Navigation', 'Hierarchy', 'CTA', 'Content', 'Feedback']
    )}
    <div class="workspace-row" style="gap:34px;">
      <div class="phone-col" style="margin-left:16px;">
        <div class="phone-caption">Screen 2 — Catatan Tata Bahasa (Unit 4)</div>
        <div class="phone">
          <div class="status-bar"><span>09:42</span><span>Wi-Fi • 86%</span></div>
          <div class="app-top">
            <span class="wf-btn sm secondary" style="padding:4px 8px;">← Kembali <span class="callout-num inline">1</span></span>
            <span style="font-size:12.5px; font-weight:800;">Catatan Tata Bahasa</span>
            <span class="chip" style="font-size:10px;">Unit 4</span>
          </div>
          <div class="phone-body">
            <div class="wf-card info-box" style="flex-direction:row; align-items:center; gap:10px; padding:10px 11px;">
              <div style="width:52px; height:52px; border:1.5px dashed #1D4ED8; border-radius:10px; background:#FFFFFF; display:flex; align-items:center; justify-content:center; font-size:8.5px; font-weight:700; text-align:center; flex-shrink:0;">[Maskot + Buku]</div>
              <div style="display:flex; flex-direction:column; gap:2px;">
                <div class="lbl-xs" style="color:#1E3A8A;">Konsep Inti • Simple Present <span class="callout-num inline">2</span></div>
                <div style="font-size:13px; font-weight:800; color:#0F172A;">Subjek + Verb 1 (+ s/es)</div>
                <div style="font-size:10.5px; color:#1E3A8A;">Dipakai untuk fakta umum &amp; kebiasaan sehari-hari.</div>
              </div>
            </div>

            <div class="wf-card" style="padding:9px 11px;">
              <div class="lbl-xs">Aturan Perubahan Kata Kerja (2 Kolom) <span class="callout-num inline">3</span></div>
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:2px;">
                <div style="border:1.5px solid #047857; background:#ECFDF5; border-radius:8px; padding:8px;">
                  <div style="font-size:10px; font-weight:800; color:#065F46;">I / You / We / They</div>
                  <div style="font-size:11.5px; font-weight:800; margin-top:2px;">Verb 1 Dasar</div>
                  <div style="font-size:10.5px; color:#334155; margin-top:2px;"><i>They <b>read</b></i></div>
                </div>
                <div style="border:1.5px solid #1D4ED8; background:#EFF6FF; border-radius:8px; padding:8px;">
                  <div style="font-size:10px; font-weight:800; color:#1E3A8A;">He / She / It</div>
                  <div style="font-size:11.5px; font-weight:800; margin-top:2px;">Verb 1 + <b>s / es</b></div>
                  <div style="font-size:10.5px; color:#334155; margin-top:2px;"><i>She <b>reads</b></i></div>
                </div>
              </div>
            </div>

            <div class="wf-card" style="padding:9px 11px;">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="lbl-xs">Contoh Kalimat &amp; Audio <span class="callout-num inline">4</span></span>
                <span class="chip ok" style="font-size:9.5px; padding:2px 6px;">● Audio siap</span>
              </div>
              <div style="display:flex; justify-content:space-between; align-items:center; padding:6px 8px; background:#F8FAFC; border:1px solid #CBD5E1; border-radius:8px;">
                <div>
                  <div style="font-size:11.5px; font-weight:700;">"She reads a book every night."</div>
                  <div style="font-size:10px; color:#475569;">Dia membaca buku setiap malam.</div>
                </div>
                <span class="wf-btn sm secondary">🔊 Putar</span>
              </div>
              <div style="display:flex; justify-content:space-between; align-items:center; padding:6px 8px; background:#F8FAFC; border:1px solid #CBD5E1; border-radius:8px;">
                <div>
                  <div style="font-size:11.5px; font-weight:700;">"We study English together."</div>
                  <div style="font-size:10px; color:#475569;">Kami belajar bahasa Inggris bersama.</div>
                </div>
                <span class="wf-btn sm secondary">🔊 Putar</span>
              </div>
            </div>

            <div class="wf-card warn-box" style="padding:8px 11px;">
              <div class="lbl-xs" style="color:#78350F;">💡 Tips Anti-Keliru <span class="callout-num inline">5</span></div>
              <div style="font-size:11px; line-height:1.35;">Jangan lupa akhiran <b>-s/-es</b> pada subjek tunggal (<i>He goes</i>, bukan <i>He go</i>).</div>
            </div>

            <div style="margin-top:auto; padding-top:4px;">
              <div class="wf-btn primary" style="padding:11px;">✓ Saya Paham — Mulai Latihan <span class="callout-num inline">6</span></div>
            </div>
          </div>
        </div>
      </div>

      <!-- ANNOTATION PANEL -->
      <div class="anno-panel" style="margin-top:32px;">
        <div class="anno-header">
          <span class="anno-title">Anotasi Komponen &amp; Wireframe Checklist (Screen 2)</span>
          <span class="tag">Action / Scaffolding Screen</span>
        </div>
        <div class="anno-list">
          ${annoItem(1, 'Tombol Navigasi Kembali Kontekstual', ['Navigation'], 'Mengembalikan pengguna ke Screen 1 (Beranda) atau langsung kembali ke nomor soal aktif di Screen 3 bila dibuka lewat ikon "?".')}
          ${annoItem(2, 'Kartu Konsep Inti + Maskot Pendamping', ['Hierarchy', 'Content'], 'Hierarki paling atas menyajikan rumus kalimat ringkas (Subjek + Verb 1 + s/es) agar cepat dipindai sebelum latihan.')}
          ${annoItem(3, 'Kartu Perbandingan Subjek 2 Kolom', ['Content', 'Hierarchy'], 'Memisahkan secara kontras aturan I/You/We/They dan He/She/It dalam dua kartu berdampingan yang mudah dipindai.')}
          ${annoItem(4, 'Contoh Kalimat + Tombol Audio & Indikator Siap', ['Content', 'Feedback'], 'Setiap contoh dilengkapi tombol [🔊 Putar] dengan badge status "Audio siap" (UX-05) untuk melatih pelafalan sebelum soal.')}
          ${annoItem(5, 'Kotak Tips Anti-Keliru', ['Content', 'Feedback'], 'Menyorot jebakan paling sering (He go vs He goes) guna menurunkan kesalahan berulang saat sesi soal.')}
          ${annoItem(6, 'Sticky Primary CTA Kontekstual', ['CTA', 'Navigation'], 'Berlabel "Saya Paham — Mulai Latihan" (dari S1 → S3) atau "Kembali ke Soal X/5" (jika diakses dari dalam S3 tanpa mereset progres).')}
        </div>
        <div class="ux-footer-box">
          <b>Keterkaitan PRD Worksheet 8:</b> Menjawab langsung <b>UX-02 &amp; US-02</b> (pengguna tidak lagi menebak-nebak jawaban karena tersedia panduan ringkas tata bahasa pra-latihan) serta mendukung target penurunan kesalahan berulang 40%.
        </div>
      </div>
    </div>
  </div>`);
}

// =========================================================================
// 03. SCREEN 3: LATIHAN SOAL & BOTTOM FEEDBACK DRAWER (1680 x 920)
// =========================================================================
function buildScreen3Html() {
  return wrapPage(1680, 920, `
  <div class="canvas">
    ${pageHeader(
      'Wireframe 03 • Screen 3 (Task Screen — UX-02, UX-05)',
      'Screen 3: Layar Latihan Soal Interaktif, Bottom Feedback Drawer, & Mitigasi Error Audio',
      ['Navigation', 'Hierarchy', 'CTA', 'Content', 'Feedback', 'Error State']
    )}
    <div class="workspace-row" style="gap:18px;">
      <!-- FRAME 3A: ACTIVE LISTENING QUESTION -->
      <div class="phone-col">
        <div class="phone-caption">Screen 3A — Soal Listening Aktif (2/5)</div>
        <div class="phone compact">
          <div class="status-bar"><span>09:44</span><span>Wi-Fi • 86%</span></div>
          <div class="app-top" style="gap:6px;">
            <span style="font-weight:800; font-size:13px;">✕</span>
            <div class="progress-track"><div class="progress-fill" style="width:40%;"></div></div>
            <span class="chip" style="font-size:10px; padding:3px 6px;">? Tata Bahasa <span class="callout-num inline">1</span></span>
            <span class="chip" style="font-size:10px; padding:3px 6px;">⚡ 1/5</span>
          </div>
          <div class="phone-body">
            <div class="lbl-xs">Soal 2 dari 5 • Soal Mendengarkan (Listening)</div>
            <div class="h-title">Dengarkan audio dan pilih arti kalimatnya:</div>

            <div class="wf-card info-box" style="align-items:center; text-align:center; gap:7px;">
              <div style="display:flex; justify-content:space-between; width:100%; align-items:center;">
                <span class="chip ok" style="font-size:9.5px; padding:2px 6px;">● Audio siap diputar</span>
                <span style="font-size:10px; color:#1E3A8A; font-weight:700;">0:03</span>
              </div>
              <div style="display:flex; gap:8px; width:100%;">
                <div class="wf-btn primary" style="flex:1.4;">🔊 Putar Audio <span class="callout-num inline">2</span></div>
                <div class="wf-btn secondary" style="flex:0.9;">🐢 Lambat</div>
              </div>
              <div style="font-size:10px; color:#334155;"><i>[Gelombang suara aktif saat diputar]</i></div>
            </div>

            <div style="display:flex; flex-direction:column; gap:7px;">
              <div class="opt-row"><span style="font-weight:800; border:1px solid #94A3B8; padding:1px 6px; border-radius:4px;">1</span> Dia pergi ke kampus setiap pagi.</div>
              <div class="opt-row"><span style="font-weight:800; border:1px solid #94A3B8; padding:1px 6px; border-radius:4px;">2</span> Mereka belajar bersama di perpustakaan.</div>
              <div class="opt-row"><span style="font-weight:800; border:1px solid #94A3B8; padding:1px 6px; border-radius:4px;">3</span> Kami sarapan sebelum bekerja.</div>
            </div>

            <div class="wf-btn ghost sm" style="margin-top:2px;">⚠ Audio bermasalah? Ganti soal (tanpa potong energi) <span class="callout-num inline">3</span></div>
          </div>
          <div style="padding:12px 14px; border-top:1.5px solid #CBD5E1; background:#FFFFFF;">
            <div class="wf-btn primary" style="padding:11px;">Periksa Jawaban <span class="callout-num inline">4</span></div>
          </div>
        </div>
      </div>

      <!-- FRAME 3B: ANSWER ERROR STATE (BOTTOM DRAWER) -->
      <div class="phone-col">
        <div class="phone-caption">Screen 3B — Bottom Feedback Drawer: Salah + Koreksi</div>
        <div class="phone compact">
          <div class="status-bar"><span>09:45</span><span>Wi-Fi • 86%</span></div>
          <div class="app-top" style="gap:6px;">
            <span style="font-weight:800; font-size:13px;">✕</span>
            <div class="progress-track"><div class="progress-fill" style="width:60%;"></div></div>
            <span class="chip" style="font-size:10px; padding:3px 6px;">? Tata Bahasa</span>
            <span class="chip danger" style="font-size:10px; padding:3px 6px;">⚡ 0/5</span>
          </div>
          <div class="phone-body">
            <div class="lbl-xs">Soal 3 dari 5 • Pilih kata kerja yang tepat:</div>
            <div class="h-title">"She _____ coffee every morning."</div>

            <div style="display:flex; flex-direction:column; gap:7px; margin-top:4px;">
              <div class="opt-row selected-err"><span style="font-weight:800; border:1px solid #B91C1C; padding:1px 6px; border-radius:4px;">1</span> drink &nbsp;<b>(Pilihanmu ✕)</b></div>
              <div class="opt-row selected-ok"><span style="font-weight:800; border:1px solid #047857; padding:1px 6px; border-radius:4px;">2</span> drinks &nbsp;<b>(Benar ✓)</b></div>
              <div class="opt-row"><span style="font-weight:800; border:1px solid #94A3B8; padding:1px 6px; border-radius:4px;">3</span> drinking</div>
            </div>
          </div>
          <!-- BOTTOM FEEDBACK DRAWER -->
          <div style="padding:12px 14px; border-top:2px solid #B91C1C; background:#FEF2F2; display:flex; flex-direction:column; gap:8px;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-size:12.5px; font-weight:800; color:#7F1D1D;">✕ Kurang tepat (-1 Energi)</span>
              <span class="callout-num">5</span>
            </div>
            <div style="background:#FFFFFF; border:1.5px solid #FCA5A5; border-radius:8px; padding:8px 10px; font-size:11px; line-height:1.38; color:#7F1D1D;">
              <b>Penjelasan Tata Bahasa (2 Kalimat):</b><br/>
              Subjek tunggal orang ketiga (<b>She</b>) wajib diikuti akhiran <b>-s</b> pada kata kerja dasar menjadi <i>drinks</i>. Kata kerja tanpa <i>-s</i> hanya dipakai untuk subjek I, You, We, dan They.
            </div>
            <div style="font-size:10.5px; font-weight:700; color:#7F1D1D;">⚡ Kuota energi habis (0/5). Progres Soal 3/5 tersimpan aman!</div>
            <div class="wf-btn danger" style="padding:11px;">⚡ Pulihkan Energi Sekarang (0/5) → S4</div>
          </div>
        </div>
      </div>

      <!-- FRAME 3C: AUDIO ERROR STATE -->
      <div class="phone-col">
        <div class="phone-caption">Screen 3C — Error State: Audio Gagal Dimuat</div>
        <div class="phone compact">
          <div class="status-bar"><span>09:44</span><span>Wi-Fi • 86%</span></div>
          <div class="app-top" style="gap:6px;">
            <span style="font-weight:800; font-size:13px;">✕</span>
            <div class="progress-track"><div class="progress-fill" style="width:40%;"></div></div>
            <span class="chip" style="font-size:10px; padding:3px 6px;">? Tata Bahasa</span>
            <span class="chip" style="font-size:10px; padding:3px 6px;">⚡ 1/5</span>
          </div>
          <div class="phone-body">
            <div class="lbl-xs">Soal 2 dari 5 • Penanganan Gangguan Audio</div>

            <div class="wf-card warn-box" style="gap:7px;">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span style="font-size:12px; font-weight:800;">⚠ Audio Tidak Dapat Diputar</span>
                <span class="callout-num">6</span>
              </div>
              <div style="font-size:11px; line-height:1.38;">
                Berkas audio gagal dimuat atau speaker perangkat sedang bermasalah. <b>Kuota energi kamu tetap utuh (1/5).</b>
              </div>
              <div style="display:flex; flex-direction:column; gap:6px; margin-top:2px;">
                <div class="wf-btn secondary sm">↻ Coba Muat Ulang Audio</div>
                <div class="wf-btn primary sm">⇄ Ganti ke Soal Teks (Tanpa Potong Energi)</div>
              </div>
            </div>

            <div class="wf-card dashed" style="padding:10px 12px; gap:6px;">
              <div class="lbl-xs">Pratinjau Soal Pengganti (Mode Teks)</div>
              <div style="font-size:11.5px; font-weight:700;">"He ____ to campus at 7 AM every day."</div>
              <div class="opt-row" style="padding:6px 8px;">1. goes &nbsp;|&nbsp; 2. go &nbsp;|&nbsp; 3. going</div>
            </div>
          </div>
          <div style="padding:12px 14px; border-top:1.5px solid #CBD5E1; background:#FFFFFF;">
            <div class="wf-btn secondary" style="padding:10px;">Progres Soal 2/5 Tetap Aman</div>
          </div>
        </div>
      </div>

      <!-- ANNOTATION PANEL -->
      <div class="anno-panel">
        <div class="anno-header">
          <span class="anno-title">Anotasi Komponen (Screen 3)</span>
          <span class="tag">Task Screen</span>
        </div>
        <div class="anno-list">
          ${annoItem(1, 'Akses ? Tata Bahasa Dalam Sesi', ['Navigation', 'Content'], 'Membuka Screen 2 tanpa mereset progres soal sehingga pengguna dapat memeriksa rumus kapan saja (UX-02).')}
          ${annoItem(2, 'Pemutar Audio & Cek Kesiapan', ['Content', 'Feedback'], 'Menampilkan indikator "Audio siap diputar", tombol 🔊 Putar Audio & 🐢 Lambat (UX-05).')}
          ${annoItem(3, 'Tombol Fallback Audio Bermasalah', ['CTA', 'Error State'], 'Memungkinkan penggantian soal listening menjadi soal teks tanpa mengurangi kuota energi (US-05).')}
          ${annoItem(4, 'Bottom Drawer CTA Periksa Jawaban', ['CTA', 'Feedback'], 'Drawer bawah tetap khas Duolingo: memicu validasi, banner Feedback hijau bila benar, atau drawer merah saat salah.')}
          ${annoItem(5, 'Bottom Drawer Error: Koreksi 2 Kalimat', ['Error State', 'Feedback'], 'Menjelaskan alasan kesalahan maks. 2 kalimat dalam kotak putih & mencatat ke Bank Catatan. Saat energi 0/5, CTA menuju Screen 4.')}
          ${annoItem(6, 'Error State 2: Mitigasi Audio Gagal', ['Error State', 'CTA'], 'Menjamin pengguna tidak dirugikan akibat bug teknis: tersedia Muat Ulang atau Ganti ke Soal Teks tanpa penalti (UX-05).')}
        </div>
        <div class="ux-footer-box">
          <b>Keterkaitan PRD:</b> Menggabungkan <b>UX-02</b> (koreksi edukatif 2 kalimat) dan <b>UX-05</b> (keandalan audio &amp; perlindungan energi dari bug perangkat).
        </div>
      </div>
    </div>
  </div>`);
}

// =========================================================================
// 04. SCREEN 4: PEMULIHAN ENERGI INSTAN (1500 x 920)
// =========================================================================
function buildScreen4Html() {
  return wrapPage(1500, 920, `
  <div class="canvas">
    ${pageHeader(
      'Wireframe 04 • Screen 4 (Recovery Screen / Moment of Truth — UX-01)',
      'Screen 4: Pemulihan Energi Instan (Empty Energy 0/5 & Kuis Kilat 3 Soal)',
      ['Navigation', 'Hierarchy', 'CTA', 'Content', 'Feedback', 'Empty State']
    )}
    <div class="workspace-row">
      <!-- LEFT PHONE: 4A EMPTY ENERGY -->
      <div class="phone-col">
        <div class="phone-caption">Screen 4A — Kuota Energi Habis (Empty State 0/5)</div>
        <div class="phone">
          <div class="status-bar"><span>09:46</span><span>Wi-Fi • 86%</span></div>
          <div class="app-top">
            <span class="h-title" style="font-size:13.5px;">Energi Belajar Habis</span>
            <span class="chip danger">⚡ 0/5</span>
          </div>
          <div class="phone-body">
            <div class="wf-card error-box" style="align-items:center; text-align:center; padding:12px; gap:7px;">
              <div style="width:54px; height:54px; border:1.5px dashed #B91C1C; border-radius:12px; background:#FFFFFF; display:flex; align-items:center; justify-content:center; font-size:9px; font-weight:700;">[Maskot + 0/5]</div>
              <div class="h-title">Kuota Energi Kamu 0/5 <span class="callout-num inline">1</span></div>
              <div style="font-size:11px; line-height:1.38;">
                Tenang! <b>Progres Soal 3/5 tersimpan aman.</b> Pulihkan energi gratis sekarang tanpa menunggu berjam-jam.
              </div>
              <div style="background:#FFFFFF; border:1px solid #FCA5A5; border-radius:6px; padding:5px 9px; font-size:10.5px; width:100%;">
                ⏱ Regenerasi otomatis 1 energi dalam: <b>03:59:42</b> <span class="callout-num inline">2</span>
              </div>
            </div>

            <div class="wf-card" style="gap:8px; border-width:2px;">
              <div class="lbl-xs">Pilihan Lanjut Belajar (Adil &amp; Sejajar) <span class="callout-num inline">3</span></div>
              <div class="wf-btn primary" style="padding:11px;">⚡ Latihan Pulihkan Energi (+2)</div>
              <div style="font-size:10.5px; color:#475569; text-align:center;">
                Selesaikan 3 soal ulasan singkat untuk langsung lanjut ke Soal 3/5.
              </div>
              <div class="divider"></div>
              <div class="wf-btn secondary">★ Info Super Duolingo (Opsional) <span class="callout-num inline">4</span></div>
              <div class="wf-btn ghost">← Kembali ke Beranda (Screen 1)</div>
            </div>

            <div class="free-badge" style="margin-top:auto;">
              <span>✓ Tanpa tagihan tersembunyi • Tetap gratis</span>
            </div>
          </div>
        </div>
      </div>

      <!-- RIGHT PHONE: 4B QUICK REFILL QUIZ + FEEDBACK -->
      <div class="phone-col">
        <div class="phone-caption">Screen 4B — Kuis Kilat (3/3) &amp; Feedback +2 Energi</div>
        <div class="phone">
          <div class="status-bar"><span>09:47</span><span>Wi-Fi • 86%</span></div>
          <div class="app-top" style="gap:8px;">
            <span style="font-size:12px; font-weight:800;">⚡ Pemulihan Energi</span>
            <div class="progress-track"><div class="progress-fill" style="width:100%; background:#047857;"></div></div>
            <span class="chip ok">3/3 <span class="callout-num inline">5</span></span>
          </div>
          <div class="phone-body">
            <div class="wf-card muted" style="padding:8px 10px;">
              <div class="lbl-xs">Kuis Kilat Ulasan 3/3 (Selesai)</div>
              <div style="font-size:11.5px; font-weight:700;">"They ____ English every day." → <b>speak ✓</b></div>
            </div>

            <div class="wf-card feedback-ok" style="align-items:center; text-align:center; padding:16px 14px; gap:9px;">
              <div style="width:58px; height:58px; border:1.5px dashed #047857; border-radius:12px; background:#FFFFFF; display:flex; align-items:center; justify-content:center; font-size:9px; font-weight:700;">[Maskot Ceria]</div>
              <div class="h-title" style="color:#064E3B;">+2 Energi Berhasil Terisi! <span class="callout-num inline">6</span></div>
              <span class="chip ok">Status Baru: ⚡ 2/5 Energi</span>
              <div style="font-size:11px; line-height:1.4; color:#064E3B;">
                Momentum belajar tetap terjaga tanpa menunggu berjam-jam. Kamu siap melanjutkan sesi dari titik terakhir!
              </div>
            </div>

            <div class="wf-card dashed" style="padding:10px 12px;">
              <div class="lbl-xs">Konteks Sesi Tersimpan <span class="callout-num inline">7</span></div>
              <div style="font-size:11px; color:#334155;">Unit 4 • Pelajaran 2 • Melanjutkan tepat ke <b>Soal 3 dari 5</b>.</div>
            </div>

            <div style="margin-top:auto;">
              <div class="wf-btn ok" style="padding:12px;">▶ Lanjutkan Soal 3/5 <span class="callout-num inline">8</span></div>
            </div>
          </div>
        </div>
      </div>

      <!-- ANNOTATION PANEL -->
      <div class="anno-panel">
        <div class="anno-header">
          <span class="anno-title">Anotasi Komponen &amp; Wireframe Checklist (Screen 4)</span>
          <span class="tag">Recovery Screen (MOT)</span>
        </div>
        <div class="anno-list">
          ${annoItem(1, 'Empty Energy State (0/5)', ['Empty State', 'Hierarchy'], 'Menjelaskan kondisi energi habis secara empatik dengan maskot penyemangat sekaligus menjaga progres soal terakhir.')}
          ${annoItem(2, 'Indikator Hitung Mundur Transparan', ['Content', 'Feedback'], 'Menampilkan sisa waktu regenerasi otomatis (03:59:42) secara jujur agar pengguna mengerti aturan sistem.')}
          ${annoItem(3, 'Primary CTA: Latihan Pulihkan Energi', ['CTA', 'Navigation'], 'Ditempatkan paling menonjol & sejajar dengan opsi langganan sehingga pengguna gratis tidak dipaksa membayar (US-01).')}
          ${annoItem(4, 'Opsi Sekunder Non-Memaksa', ['CTA', 'Navigation'], 'Info Super Duolingo & Kembali ke Beranda tersedia sebagai opsi sekunder yang jelas tanpa dark pattern.')}
          ${annoItem(5, 'Progress Kuis Kilat 3 Soal', ['Navigation', 'Feedback'], 'Hanya 3 soal ulasan singkat (1/3 → 3/3) tanpa pemotongan energi sehingga momentum belajar tetap terjaga.')}
          ${annoItem(6, 'Feedback State: +2 Energi Terisi', ['Feedback', 'Content'], 'Konfirmasi visual langsung perubahan kuota 0/5 → 2/5 setelah soal ke-3 terjawab.')}
          ${annoItem(7, 'Indikator Pemulihan Konteks Soal', ['Content'], 'Memberi kepastian bahwa pengguna tidak perlu mengulang soal dari nomor 1.')}
          ${annoItem(8, 'CTA Kembali ke Soal Terakhir', ['CTA', 'Navigation'], 'Mengembalikan pengguna tepat ke Screen 3 pada Soal 3/5 hingga sesi selesai ke Screen 5.')}
        </div>
        <div class="ux-footer-box">
          <b>Keterkaitan PRD Worksheet 8:</b> Menyelesaikan titik kegagalan paling kritis (<i>Moment of Truth</i>) pada <b>UX-01 &amp; US-01</b> dan menargetkan ≥80% penyelesaian sesi pasca-kehabisan baterai.
        </div>
      </div>
    </div>
  </div>`);
}

// =========================================================================
// 05. SCREEN 5: RINGKASAN HASIL BELAJAR (1280 x 920)
// =========================================================================
function buildScreen5Html() {
  return wrapPage(1280, 920, `
  <div class="canvas">
    ${pageHeader(
      'Wireframe 05 • Screen 5 (Result Screen — UX-03, UX-04)',
      'Screen 5: Layar Ringkasan Hasil Belajar & Penawaran Non-Intrusif Akhir Sesi',
      ['Navigation', 'Hierarchy', 'CTA', 'Content', 'Feedback']
    )}
    <div class="workspace-row" style="gap:34px;">
      <div class="phone-col" style="margin-left:16px;">
        <div class="phone-caption">Screen 5 — Ringkasan Hasil Belajar</div>
        <div class="phone">
          <div class="status-bar"><span>09:50</span><span>Wi-Fi • 86%</span></div>
          <div class="app-top">
            <span class="h-title" style="font-size:13.5px;">Pelajaran Selesai!</span>
            <span class="chip ok">5/5 Tuntas ✓</span>
          </div>
          <div class="phone-body" style="gap:9px;">
            <div style="display:flex; flex-direction:column; align-items:center; text-align:center; gap:5px;">
              <div style="width:56px; height:56px; border:1.5px dashed #047857; border-radius:12px; background:#ECFDF5; display:flex; align-items:center; justify-content:center; font-size:9px; font-weight:700;">[Maskot Ceria]</div>
              <div class="h-title" style="color:#064E3B;">Pelajaran Unit 4 Tuntas! <span class="callout-num inline">1</span></div>
              <div style="font-size:10.5px; color:#475569;">Selamat! Kamu berhasil menyelesaikan seluruh latihan mandiri.</div>
            </div>

            <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px;">
              <div class="wf-card" style="padding:0; overflow:hidden; text-align:center;">
                <div style="background:#334155; color:#FFFFFF; font-size:9px; font-weight:800; padding:3px;">TOTAL XP</div>
                <div style="padding:7px 4px; font-size:14.5px; font-weight:800;">+25</div>
              </div>
              <div class="wf-card" style="padding:0; overflow:hidden; text-align:center;">
                <div style="background:#047857; color:#FFFFFF; font-size:9px; font-weight:800; padding:3px;">AKURASI</div>
                <div style="padding:7px 4px; font-size:14.5px; font-weight:800;">80%</div>
              </div>
              <div class="wf-card" style="padding:0; overflow:hidden; text-align:center;">
                <div style="background:#B45309; color:#FFFFFF; font-size:9px; font-weight:800; padding:3px;">STREAK <span class="callout-num inline">2</span></div>
                <div style="padding:7px 4px; font-size:13.5px; font-weight:800;">125 Hari</div>
              </div>
            </div>

            <div class="wf-card muted" style="padding:8px 11px;">
              <div class="lbl-xs">Ringkasan Pola Tata Bahasa <span class="callout-num inline">3</span></div>
              <div style="font-size:11px; line-height:1.38; color:#334155;">
                • <b>He/She/It + Verb-s/es</b> (<i>She drinks, He goes</i>)<br/>
                • 1 catatan kesalahan tersimpan di Bank Catatan.
              </div>
            </div>

            <!-- NON-INTRUSIVE PROMO CARD -->
            <div class="wf-card" style="border:1.5px dashed #475569; background:#F8FAFC; padding:9px 11px;">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="lbl-xs">Info Opsional (Maks. 1× Akhir Sesi) <span class="callout-num inline">4</span></span>
                <span style="border:1.5px solid #1E293B; border-radius:5px; padding:1px 7px; font-size:10.5px; font-weight:800; background:#FFFFFF;">✕ Tutup</span>
              </div>
              <div style="font-size:11.5px; font-weight:800; margin-top:2px;">Super Duolingo: Energi Tanpa Batas</div>
              <div style="font-size:10.5px; color:#475569;">Opsional sepenuhnya. Tidak ada biaya otomatis — akun gratis tetap aktif penuh.</div>
            </div>

            <div class="free-badge">
              <span>✓ Akun Gratis Aktif — Tanpa Biaya</span>
              <span class="callout-num">5</span>
            </div>

            <div style="margin-top:auto; display:flex; flex-direction:column; gap:7px;">
              <div class="wf-btn secondary">🛡 Atur Mode Jeda Sakit (Streak Pause) <span class="callout-num inline">6</span></div>
              <div class="wf-btn primary" style="padding:11px;">🏠 Kembali ke Beranda (Screen 1) <span class="callout-num inline">7</span></div>
            </div>
          </div>
        </div>
      </div>

      <!-- ANNOTATION PANEL -->
      <div class="anno-panel" style="margin-top:32px;">
        <div class="anno-header">
          <span class="anno-title">Anotasi Komponen &amp; Wireframe Checklist (Screen 5)</span>
          <span class="tag">Result Screen</span>
        </div>
        <div class="anno-list">
          ${annoItem(1, 'Maskot Perayaan & Banner Tuntas', ['Feedback', 'Hierarchy'], 'Memberikan kepuasan psikologis dan penutupan alur utama yang jelas setelah 5 soal selesai.')}
          ${annoItem(2, 'Tiga Kartu Statistik Ber-Header Kontras', ['Content', 'Hierarchy'], 'Merangkum Total XP (+25), Akurasi (80%), dan pembaruan Streak (125 Hari) dalam 3 kartu warna sejajar.')}
          ${annoItem(3, 'Ringkasan Pola Tata Bahasa', ['Content'], 'Memperkuat ingatan jangka pendek pengguna dan menginformasikan jumlah catatan yang tersimpan di Bank Catatan.')}
          ${annoItem(4, 'Kartu Promosi Non-Intrusif & Tombol (✕) Jelas', ['CTA', 'Content'], 'Sesuai UX-04 & US-04: hanya tampil maks. 1× di akhir sesi dengan tombol tutup (✕) terlihat sejak detik pertama.')}
          ${annoItem(5, 'Lencana Kepastian Akun Gratis', ['Feedback', 'Content'], 'Menghilangkan rasa cemas pengguna terkait tagihan tersembunyi ("Akun Gratis Aktif — Tanpa Biaya").')}
          ${annoItem(6, 'Akses Cepat Mode Jeda Sakit (Screen 6)', ['Navigation', 'CTA'], 'Memudahkan pengguna menjaga konsistensi bila berhalangan pada hari berikutnya (UX-03).')}
          ${annoItem(7, 'CTA Utama Kembali ke Beranda', ['CTA', 'Navigation'], 'Menutup alur utama dengan mengarahkan pengguna kembali ke Screen 1 dengan progres terbaru.')}
        </div>
        <div class="ux-footer-box">
          <b>Keterkaitan PRD Worksheet 8:</b> Memenuhi <b>UX-04 &amp; US-04</b> (0 interupsi di tengah belajar, maksimal 1× di akhir sesi dengan tombol tutup instan) dan <b>UX-03</b> (jalur cepat perlindungan streak).
        </div>
      </div>
    </div>
  </div>`);
}

// =========================================================================
// 06. SCREEN 6: MODE JEDA DARURAT / SAKIT (1500 x 920)
// =========================================================================
function buildScreen6Html() {
  return wrapPage(1500, 920, `
  <div class="canvas">
    ${pageHeader(
      'Wireframe 06 • Screen 6 (Support Screen — UX-03)',
      'Screen 6: Pengaturan Mode Jeda Darurat / Sakit (Streak Pause) & Status Terjaga',
      ['Navigation', 'Hierarchy', 'CTA', 'Content', 'Feedback']
    )}
    <div class="workspace-row">
      <!-- LEFT PHONE: FORM SICK MODE -->
      <div class="phone-col">
        <div class="phone-caption">Screen 6A — Pengaturan Mode Jeda Darurat / Sakit</div>
        <div class="phone">
          <div class="status-bar"><span>09:52</span><span>Wi-Fi • 86%</span></div>
          <div class="app-top">
            <span class="wf-btn sm secondary" style="padding:4px 8px;">← Kembali <span class="callout-num inline">1</span></span>
            <span style="font-size:12.5px; font-weight:800;">Perlindungan Streak</span>
            <span class="chip warn">🔥 125</span>
          </div>
          <div class="phone-body">
            <div class="wf-card info-box" style="flex-direction:row; align-items:center; gap:9px;">
              <div style="width:50px; height:50px; border:1.5px dashed #1D4ED8; border-radius:10px; background:#FFFFFF; display:flex; align-items:center; justify-content:center; font-size:8.5px; font-weight:700; text-align:center; flex-shrink:0;">[Maskot + Perisai]</div>
              <div style="display:flex; flex-direction:column; gap:3px;">
                <div style="font-size:13px; font-weight:800; color:#0F172A;">Mode Jeda Darurat / Sakit <span class="callout-num inline">2</span></div>
                <div style="font-size:10.5px; line-height:1.35; color:#1E3A8A;">
                  Lindungi rekor <b>125 Hari</b> kamu tanpa tekanan belajar paksa saat sakit atau darurat.
                </div>
              </div>
            </div>

            <div class="wf-card" style="gap:7px;">
              <div class="lbl-xs">Pilih Durasi Perlindungan (Maks. 3 Hari) <span class="callout-num inline">3</span></div>
              <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:6px;">
                <div class="wf-btn sm secondary">1 Hari</div>
                <div class="wf-btn sm primary">✓ 2 Hari</div>
                <div class="wf-btn sm secondary">3 Hari</div>
              </div>
              <div style="font-size:10px; color:#475569;">Rekor streak dibekukan hingga <b>25 Nov 2026</b> tanpa mereset angka hari.</div>
            </div>

            <div class="wf-card" style="gap:6px;">
              <div class="lbl-xs">Alasan Kondisi (Opsional) <span class="callout-num inline">4</span></div>
              <div class="opt-row selected-ok" style="padding:6px 9px;"><span style="font-weight:800;">1</span> Sedang sakit / pemulihan kesehatan</div>
              <div class="opt-row" style="padding:6px 9px;"><span style="font-weight:800;">2</span> Ujian / tugas mendadak</div>
              <div class="opt-row" style="padding:6px 9px;"><span style="font-weight:800;">3</span> Urusan keluarga / darurat lainnya</div>
            </div>

            <div style="margin-top:auto;">
              <div class="wf-btn primary" style="padding:12px;">🛡 Aktifkan Mode Jeda (2 Hari) <span class="callout-num inline">5</span></div>
            </div>
          </div>
          <div class="bottom-nav">
            <div class="nav-item"><span>🏠</span><span>Belajar</span></div>
            <div class="nav-item"><span>📘</span><span>Catatan</span></div>
            <div class="nav-item active"><span>🛡</span><span>Jeda</span></div>
            <div class="nav-item"><span>👤</span><span>Profil</span></div>
          </div>
        </div>
      </div>

      <!-- RIGHT PHONE: ACTIVE FEEDBACK STATE + HEADER CHANGE -->
      <div class="phone-col">
        <div class="phone-caption">Screen 6B — Feedback State: Streak Terjaga (Aktif)</div>
        <div class="phone">
          <div class="status-bar"><span>09:53</span><span>Wi-Fi • 86%</span></div>
          <div class="app-top">
            <span class="chip">[Bendera] Inggris</span>
            <span class="chip shield">🛡 125 • Terjaga <span class="callout-num inline">6</span></span>
            <span class="chip">⚡ 2/5</span>
          </div>
          <div class="phone-body">
            <div class="wf-card feedback-ok" style="align-items:center; text-align:center; padding:16px 14px; gap:9px; border-color:#1D4ED8; background:#EFF6FF; color:#1E3A8A;">
              <div style="width:58px; height:58px; border:1.5px dashed #1D4ED8; border-radius:12px; background:#FFFFFF; display:flex; align-items:center; justify-content:center; font-size:8.5px; font-weight:700; text-align:center;">[Maskot Syal + Perisai]</div>
              <div class="h-title" style="color:#1E3A8A;">Streak Terjaga — Mode Jeda Aktif <span class="callout-num inline">7</span></div>
              <div style="font-size:11.5px; line-height:1.45; color:#1E3A8A;">
                Istirahatlah dengan tenang. Rekor <b>125 Hari</b> aman terlindungi selama <b>2 hari</b> (hingga 25 Nov 2026).
              </div>
              <div class="chip shield" style="padding:5px 10px;">Status Ikon: 🔥 → 🛡 Terjaga (Menenangkan)</div>
            </div>

            <div class="wf-card muted" style="gap:6px;">
              <div class="lbl-xs">Ringkasan Perlindungan</div>
              <div style="display:flex; justify-content:space-between; font-size:11.5px;">
                <span>Rekor Saat Ini:</span><b>125 Hari (Aman)</b>
              </div>
              <div class="divider"></div>
              <div style="display:flex; justify-content:space-between; font-size:11.5px;">
                <span>Alasan:</span><b>Sedang sakit / pemulihan</b>
              </div>
              <div class="divider"></div>
              <div style="display:flex; justify-content:space-between; font-size:11.5px;">
                <span>Notifikasi Harian:</span><b>Dijeda otomatis</b>
              </div>
            </div>

            <div style="margin-top:auto; display:flex; flex-direction:column; gap:7px;">
              <div class="wf-btn primary">🏠 Kembali ke Beranda (Lihat Status) <span class="callout-num inline">8</span></div>
              <div class="wf-btn ghost sm">Saya Sudah Sehat — Akhiri Mode Jeda</div>
            </div>
          </div>
          <div class="bottom-nav">
            <div class="nav-item"><span>🏠</span><span>Belajar</span></div>
            <div class="nav-item"><span>📘</span><span>Catatan</span></div>
            <div class="nav-item active"><span>🛡</span><span>Jeda</span></div>
            <div class="nav-item"><span>👤</span><span>Profil</span></div>
          </div>
        </div>
      </div>

      <!-- ANNOTATION PANEL -->
      <div class="anno-panel">
        <div class="anno-header">
          <span class="anno-title">Anotasi Komponen &amp; Wireframe Checklist (Screen 6)</span>
          <span class="tag">Support Screen</span>
        </div>
        <div class="anno-list">
          ${annoItem(1, 'Navigasi Kembali & Konteks Streak', ['Navigation', 'Hierarchy'], 'Pengguna dapat mengakses layar ini dari ikon 🔥 di Screen 1, tab Jeda, maupun tombol cepat di Screen 5.')}
          ${annoItem(2, 'Pesan Empatik + Maskot Perisai', ['Content', 'Hierarchy'], 'Menggunakan bahasa yang menenangkan untuk mengurangi kecemasan kehilangan rekor ratusan hari saat sakit.')}
          ${annoItem(3, 'Pemilih Durasi Fleksibel (1–3 Hari)', ['CTA', 'Content'], 'Sesuai kriteria penerimaan US-03: membekukan hitungan hingga 3 hari tanpa mereset angka streak.')}
          ${annoItem(4, 'Pilihan Alasan Opsional', ['Content'], 'Membantu personalisasi jeda (sakit, ujian, darurat keluarga) tanpa membebani pengguna dengan formulir panjang.')}
          ${annoItem(5, 'Primary CTA Aktivasi Jeda', ['CTA'], 'Tombol tegas "Aktifkan Mode Jeda" yang langsung mengunci perlindungan streak tanpa biaya.')}
          ${annoItem(6, 'Perubahan Visual Indikator Header', ['Feedback', 'Navigation'], 'Ikon api (🔥) berubah menjadi perisai tenang biru (🛡 125 • Terjaga) di seluruh aplikasi (kriteria US-03).')}
          ${annoItem(7, 'Feedback State Konfirmasi Tenang', ['Feedback'], 'Memberi kepastian tanggal berakhirnya jeda dan menjeda notifikasi pengingat yang memicu stres.')}
          ${annoItem(8, 'CTA Kembali & Opsi Akhiri Jeda', ['CTA', 'Navigation'], 'Membawa pengguna kembali ke Screen 1 dengan status terjaga atau mengakhiri jeda lebih awal saat pulih.')}
        </div>
        <div class="ux-footer-box">
          <b>Keterkaitan PRD Worksheet 8:</b> Memenuhi <b>UX-03 &amp; US-03</b> secara penuh untuk mendorong target retensi pemulihan aktivitas pasca-sakit hingga 90%.
        </div>
      </div>
    </div>
  </div>`);
}

const JOBS = [
  { name: '00_screen_architecture_flow', w: 1600, h: 920, html: buildFlowHtml() },
  { name: '01_screen1_beranda_dan_empty_state', w: 1500, h: 920, html: buildScreen1Html() },
  { name: '02_screen2_catatan_tata_bahasa', w: 1280, h: 920, html: buildScreen2Html() },
  { name: '03_screen3_latihan_soal_dan_error_state', w: 1680, h: 920, html: buildScreen3Html() },
  { name: '04_screen4_pemulihan_energi_instan', w: 1500, h: 920, html: buildScreen4Html() },
  { name: '05_screen5_ringkasan_hasil_belajar', w: 1280, h: 920, html: buildScreen5Html() },
  { name: '06_screen6_mode_jeda_darurat_streak', w: 1500, h: 920, html: buildScreen6Html() }
];

const manifest = [];
for (const job of JOBS) {
  const htmlPath = path.join(TMP_HTML_DIR, `${job.name}.html`);
  const pngPath = path.join(OUT_DIR, `${job.name}.png`);
  fs.writeFileSync(htmlPath, job.html, 'utf8');
  manifest.push({ name: job.name, w: job.w, h: job.h, htmlPath, pngPath });
  console.log(`Generated HTML: ${job.name}.html (${job.w}x${job.h})`);
}

fs.writeFileSync(
  path.join(TMP_HTML_DIR, 'manifest.json'),
  JSON.stringify(manifest, null, 2),
  'utf8'
);
console.log(`Wrote manifest.json with ${manifest.length} wireframe jobs.`);
