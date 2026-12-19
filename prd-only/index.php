<?php
require_once __DIR__ . '/includes/prd_store.php';
$pdo = getPrdDb();
$state = prdGetState($pdo);
$units = $pdo->query('SELECT * FROM units ORDER BY id DESC')->fetchAll();
$lessons = $pdo->query('SELECT * FROM lessons ORDER BY unit_id ASC, order_no ASC')->fetchAll();
$mistakes = $pdo->query('SELECT * FROM mistakes ORDER BY id DESC')->fetchAll();
?>
<!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>DuoFree — Versi PRD Only (PHP)</title>
  <link rel="stylesheet" href="assets/style.css">
</head>
<body>
  <header class="topbar">
    <div><strong>DuoFree (PRD Only)</strong></div>
    <nav>
      <a href="index.php">Beranda</a>
      <a href="pause.php">Mode Jeda</a>
      <a href="profile.php">Profil &amp; Cache</a>
    </nav>
    <div>
      <span class="badge"><?= $state['streak_paused'] ? '🛡 Terjaga (' . (int) $state['streak_days'] . ')' : '🔥 ' . (int) $state['streak_days'] . ' Hari' ?></span>
      <span class="badge <?= (int) $state['battery'] === 0 ? 'badge-red' : 'badge-green' ?>">⚡ <?= (int) $state['battery'] ?>/<?= (int) $state['max_battery'] ?></span>
    </div>
  </header>

  <main class="container">
    <div class="card">
      <span class="badge badge-green">Akun Gratis Aktif — Tanpa Biaya</span>
      <span>XP Total: <strong><?= (int) $state['xp'] ?></strong> | Target Harian: <?= (int) $state['daily_xp'] ?>/<?= (int) $state['daily_goal_xp'] ?></span>
      <?php if ((int) $state['battery'] < (int) $state['max_battery']): ?>
        <p style="margin-bottom:0;"><a class="btn btn-primary" href="refill.php">Pulihkan Energi Gratis (+2)</a></p>
      <?php endif; ?>
    </div>

    <?php foreach ($units as $u): ?>
      <div class="card">
        <small><?= prdEsc($u['section_label']) ?></small>
        <h2 style="margin:4px 0;"><?= prdEsc($u['title']) ?></h2>
        <p><?= prdEsc($u['description']) ?></p>
        <a class="btn" href="grammar.php?unit_id=<?= (int) $u['id'] ?>">Baca Catatan Tata Bahasa</a>
        <hr>
        <?php foreach ($lessons as $l): ?>
          <?php if ((int) $l['unit_id'] !== (int) $u['id']) continue; ?>
          <?php $done = in_array((string) $l['id'], $state['completed_list'], true); ?>
          <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;border-bottom:1px solid #eee;">
            <div>
              <strong>Pelajaran <?= (int) $l['order_no'] ?>: <?= prdEsc($l['title']) ?></strong><br>
              <small><?= prdEsc($l['subtitle']) ?> <?= $done ? '• Selesai' : '' ?></small>
            </div>
            <a class="btn btn-primary" href="lesson.php?unit_id=<?= (int) $u['id'] ?>&lesson_id=<?= (int) $l['id'] ?>&start=1">
              <?= $done ? 'Ulangi' : 'Mulai' ?>
            </a>
          </div>
        <?php endforeach; ?>
      </div>
    <?php endforeach; ?>

    <div class="card">
      <h3>Daftar Catatan Kesalahan (UX-02)</h3>
      <?php if (count($mistakes) === 0): ?>
        <p>Belum ada kesalahan tercatat.</p>
      <?php else: ?>
        <?php foreach ($mistakes as $m): ?>
          <div style="border-bottom:1px solid #eee;padding:8px 0;">
            <div><strong><?= prdEsc($m['prompt']) ?></strong></div>
            <div><small>Jawaban kamu: <?= prdEsc($m['chosen_answer']) ?> | Benar: <?= prdEsc($m['correct_answer']) ?></small></div>
            <div><small><?= prdEsc($m['explanation']) ?></small></div>
          </div>
        <?php endforeach; ?>
      <?php endif; ?>
    </div>
  </main>
</body>
</html>
