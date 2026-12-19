<?php
require_once __DIR__ . '/includes/prd_store.php';
$pdo = getPrdDb();
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['dismiss_promo'])) {
    $pdo->exec('UPDATE user_state SET promo_dismissed = 1 WHERE id = 1');
}
$state = prdGetState($pdo);
$attempts = max(1, (int) $state['active_attempts_count']);
$acc = min(100, max(50, (int) round(((int) $state['active_correct_count'] / $attempts) * 100)));
?>
<!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Ringkasan Sesi — DuoFree PRD Only</title>
  <link rel="stylesheet" href="assets/style.css">
</head>
<body>
  <header class="topbar">
    <div><strong>Ringkasan Hasil Belajar</strong></div>
    <nav><a href="index.php">Beranda</a></nav>
  </header>
  <main class="container">
    <div class="card">
      <h2>Pelajaran Selesai!</h2>
      <p>Akurasi: <strong><?= $acc ?>%</strong> | Streak Terbaru: <strong><?= (int) $state['streak_days'] ?> Hari</strong> | Total XP: <strong><?= (int) $state['xp'] ?></strong></p>
      <span class="badge badge-green">Akun Gratis Aktif — Tanpa Biaya</span>
    </div>

    <?php if (!(int) $state['promo_dismissed']): ?>
      <div class="card" style="border-color:#6d28d9;background:#f5f3ff;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong>Super Duolingo (Opsional — Maks 1× Akhir Sesi)</strong>
          <form method="post" style="margin:0;">
            <input type="hidden" name="dismiss_promo" value="1">
            <button class="btn" type="submit">✕ Tutup</button>
          </form>
        </div>
        <p>Nikmati energi tanpa batas. Akun gratis tetap aktif penuh jika penawaran ini ditutup.</p>
      </div>
    <?php endif; ?>

    <div class="card">
      <a class="btn" href="pause.php">Atur Mode Jeda Sakit</a>
      <a class="btn btn-primary" href="index.php">Kembali ke Beranda</a>
    </div>
  </main>
</body>
</html>
