<?php
require_once __DIR__ . '/includes/prd_store.php';
$pdo = getPrdDb();
$notice = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_POST['clean_cache'])) {
        prdCleanCache($pdo);
        $notice = 'Cache lokal berhasil dibersihkan menjadi 4 MB.';
    } elseif (isset($_POST['deplete_energy'])) {
        $pdo->exec('UPDATE user_state SET battery = 0 WHERE id = 1');
        header('Location: refill.php');
        exit;
    } elseif (isset($_POST['reset_all'])) {
        prdResetAll($pdo);
        $notice = 'Seluruh data dikembalikan ke kondisi awal.';
    }
}
$state = prdGetState($pdo);
?>
<!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Profil &amp; Manajemen Cache — DuoFree PRD Only</title>
  <link rel="stylesheet" href="assets/style.css">
</head>
<body>
  <header class="topbar">
    <div><strong>Profil &amp; Cache Lokal (UX-05)</strong></div>
    <nav><a href="index.php">Beranda</a></nav>
  </header>
  <main class="container">
    <?php if ($notice): ?><div class="alert-ok"><?= prdEsc($notice) ?></div><?php endif; ?>
    <div class="card">
      <h2><?= prdEsc($state['name']) ?></h2>
      <p>XP Total: <strong><?= (int) $state['xp'] ?></strong> | Streak: <strong><?= (int) $state['streak_days'] ?> Hari</strong></p>
      <p>Pemakaian Cache: <strong><?= (int) $state['cache_mb'] ?> MB / 100 MB</strong></p>
      <form method="post" style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn btn-primary" type="submit" name="clean_cache" value="1">Bersihkan Cache Lokal</button>
        <button class="btn btn-danger" type="submit" name="deplete_energy" value="1">Simulasi Energi Habis (0/5)</button>
        <button class="btn" type="submit" name="reset_all" value="1">Reset Kondisi Awal</button>
      </form>
    </div>
  </main>
</body>
</html>
