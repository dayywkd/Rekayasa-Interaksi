<?php
require_once __DIR__ . '/includes/ux_engine.php';
require_once __DIR__ . '/includes/svg_assets.php';

$pdo = getUxDb();
$toast = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['dismiss_promo'])) {
    $pdo->exec('UPDATE user_state SET promo_dismissed = 1 WHERE id = 1');
    $toast = 'Penawaran ditutup. Akun gratis tetap aktif.';
}
$state = uxGetState($pdo);
$lessonId = (int) ($state['active_lesson_id'] ?: 4);
$unitId = (int) ($state['active_unit_id'] ?: 2);
$lStmt = $pdo->prepare('SELECT * FROM lessons WHERE id = ?');
$lStmt->execute([$lessonId]);
$lesson = $lStmt->fetch();
$uStmt = $pdo->prepare('SELECT * FROM units WHERE id = ?');
$uStmt->execute([$unitId]);
$unit = $uStmt->fetch();

$attempts = max(1, (int) $state['active_attempts_count']);
$acc = min(100, max(50, (int) round(((int) $state['active_correct_count'] / $attempts) * 100)));
?>
<!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Ringkasan Sesi — DuoFree</title>
  <link rel="stylesheet" href="assets/css/duolingo.css">
</head>
<body>
  <div class="session-page">
    <header class="session-topbar" style="border-bottom:2px solid var(--line);">
      <span class="h-title" style="flex:1;">Pelajaran Selesai!</span>
      <span class="stat-pill static energy-ok">Tuntas ✓</span>
    </header>
    <main class="session-body">
      <div style="display:flex;flex-direction:column;align-items:center;text-align:center;gap:8px;">
        <?= svgOwlMascot('happy', 88) ?>
        <div class="h-title" style="color:var(--duo-green-ink);font-size:22px;"><?= uxEsc($lesson['title'] ?? 'Pelajaran') ?> Tuntas!</div>
        <div class="h-sub">Selamat! Kamu telah menyelesaikan pelajaran ini dengan alur belajar terstruktur.</div>
      </div>

      <div class="stat-grid">
        <div class="stat-box" style="border-color:var(--duo-yellow);">
          <div class="stat-box-head" style="background:var(--duo-yellow);color:#78350F;">XP Sesi</div>
          <div class="stat-box-val" style="color:#B45309;">+<?= (int) ($lesson['xp_reward'] ?? 25) ?></div>
        </div>
        <div class="stat-box" style="border-color:var(--duo-green);">
          <div class="stat-box-head" style="background:var(--duo-green);">Akurasi</div>
          <div class="stat-box-val" style="color:var(--duo-green-ink);"><?= $acc ?>%</div>
        </div>
        <div class="stat-box" style="border-color:<?= $state['streak_paused'] ? 'var(--duo-blue)' : 'var(--duo-orange)' ?>;">
          <div class="stat-box-head" style="background:<?= $state['streak_paused'] ? 'var(--duo-blue)' : 'var(--duo-orange)' ?>;">Streak</div>
          <div class="stat-box-val" style="color:<?= $state['streak_paused'] ? 'var(--duo-blue-ink)' : '#EA7C00' ?>;"><?= (int) $state['streak_days'] ?> Hari</div>
        </div>
      </div>

      <div class="duo-card">
        <div class="lbl-xs" style="color:var(--ink-muted);">Ringkasan Progres Sesi</div>
        <div style="font-size:13.5px;font-weight:700;line-height:1.5;">
          • Pelajaran diselesaikan: <b><?= uxEsc($lesson['title'] ?? 'Pelajaran') ?></b> (<?= uxEsc($unit['title'] ?? 'Unit') ?>)<br>
          • Catatan kesalahan baru sesi ini: <b><?= (int) $state['active_mistakes_session'] ?></b> (tersimpan di daftar Ulasan).
        </div>
      </div>

      <?php if (!(int) $state['promo_dismissed']): ?>
        <div class="duo-card super" style="gap:8px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span style="font-size:10.5px;font-weight:900;text-transform:uppercase;background:rgba(255,255,255,0.22);padding:3px 10px;border-radius:999px;">Info Opsional (Maks. 1× Akhir Sesi)</span>
            <form method="post" style="margin:0;">
              <input type="hidden" name="dismiss_promo" value="1">
              <button type="submit" style="background:#FFF;color:#4C1D95;border:none;border-radius:9px;padding:4px 11px;font-size:12px;font-weight:900;cursor:pointer;">✕ Tutup</button>
            </form>
          </div>
          <div style="font-size:15.5px;font-weight:900;">Super Duolingo: Energi Tanpa Batas</div>
          <div style="font-size:12.5px;opacity:0.94;font-weight:600;">Opsional sepenuhnya. Tidak ada penagihan otomatis — akun gratis tetap aktif penuh setiap hari.</div>
        </div>
      <?php else: ?>
        <div class="duo-card" style="background:#F8FAFC;padding:10px 14px;">
          <span style="font-size:12.5px;color:var(--ink-muted);font-weight:700;">✓ Penawaran opsional telah ditutup. Pengalaman belajar tetap tenang.</span>
        </div>
      <?php endif; ?>

      <div class="free-pill"><span>✓ Akun Gratis Aktif — Tanpa Biaya</span></div>
    </main>

    <footer class="session-footer">
      <div class="session-footer-inner">
        <a class="duo-btn blue" href="pause.php">🛡 Atur Mode Jeda Streak</a>
        <a class="duo-btn green" href="index.php">🏠 Kembali ke Beranda</a>
      </div>
    </footer>
  </div>
  <?php if ($toast !== ''): ?>
    <div class="toast-banner" role="status"><?= uxEsc($toast) ?></div>
  <?php endif; ?>
  <script src="assets/js/ux.js"></script>
</body>
</html>
