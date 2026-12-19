<?php
require_once __DIR__ . '/includes/prd_store.php';
$pdo = getPrdDb();
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_POST['activate'])) {
        prdActivatePause($pdo, (int) ($_POST['days'] ?? 2), (string) ($_POST['reason'] ?? 'Sedang sakit'));
    } elseif (isset($_POST['deactivate'])) {
        prdDeactivatePause($pdo);
    }
}
$state = prdGetState($pdo);
?>
<!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Mode Jeda Streak — DuoFree PRD Only</title>
  <link rel="stylesheet" href="assets/style.css">
</head>
<body>
  <header class="topbar">
    <div><strong>Mode Jeda Darurat / Sakit (UX-03)</strong></div>
    <nav><a href="index.php">Beranda</a></nav>
  </header>
  <main class="container">
    <div class="card">
      <?php if ((int) $state['streak_paused']): ?>
        <div class="alert-ok">
          <strong>Streak Terjaga (<?= (int) $state['streak_days'] ?> Hari) — Mode Jeda Aktif</strong>
          <p>Dilindungi selama <?= (int) $state['pause_days'] ?> hari (hingga <?= prdEsc((string) $state['pause_until']) ?>). Alasan: <?= prdEsc((string) $state['pause_reason']) ?></p>
        </div>
        <form method="post">
          <button class="btn" type="submit" name="deactivate" value="1">Akhiri Mode Jeda</button>
        </form>
      <?php else: ?>
        <h2>Lindungi Streak <?= (int) $state['streak_days'] ?> Hari</h2>
        <form method="post">
          <p>Durasi Jeda (Maks. 3 Hari):</p>
          <select name="days" style="padding:8px;width:100%;margin-bottom:10px;">
            <option value="1">1 Hari</option>
            <option value="2" selected>2 Hari</option>
            <option value="3">3 Hari</option>
          </select>
          <p>Alasan (Opsional):</p>
          <select name="reason" style="padding:8px;width:100%;margin-bottom:12px;">
            <option value="Sedang sakit / pemulihan kesehatan">Sedang sakit / pemulihan kesehatan</option>
            <option value="Ujian / tugas mendadak">Ujian / tugas mendadak</option>
            <option value="Urusan keluarga / darurat lainnya">Urusan keluarga / darurat lainnya</option>
          </select>
          <button class="btn btn-primary" type="submit" name="activate" value="1">Aktifkan Mode Jeda Sakit</button>
        </form>
      <?php endif; ?>
    </div>
  </main>
</body>
</html>
