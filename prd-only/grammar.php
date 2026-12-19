<?php
require_once __DIR__ . '/includes/prd_store.php';
$pdo = getPrdDb();
$unitId = (int) ($_GET['unit_id'] ?? 2);
$origin = (string) ($_GET['origin'] ?? 'home');
$stmt = $pdo->prepare('SELECT * FROM units WHERE id = ?');
$stmt->execute([$unitId]);
$unit = $stmt->fetch();
if (!$unit) {
    $unit = $pdo->query('SELECT * FROM units WHERE id = 2')->fetch();
}
$lessonId = (int) ($_GET['lesson_id'] ?? 3);
?>
<!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Catatan Tata Bahasa — DuoFree PRD Only</title>
  <link rel="stylesheet" href="assets/style.css">
</head>
<body>
  <header class="topbar">
    <div><strong>Catatan Tata Bahasa</strong></div>
    <nav><a href="index.php">Beranda</a></nav>
  </header>
  <main class="container">
    <div class="card">
      <h2><?= prdEsc($unit['title']) ?></h2>
      <p><strong>Rumus Inti:</strong> <?= prdEsc($unit['grammar_formula']) ?></p>
      <ul>
        <li><?= prdEsc($unit['grammar_rule_basic']) ?></li>
        <li><?= prdEsc($unit['grammar_rule_singular']) ?></li>
      </ul>
      <div class="alert-warn">
        <strong>Tips:</strong> <?= prdEsc($unit['grammar_tip']) ?>
      </div>
      <?php if ($origin === 'lesson'): ?>
        <a class="btn btn-primary" href="lesson.php?unit_id=<?= (int) $unit['id'] ?>&lesson_id=<?= $lessonId ?>">Kembali ke Soal Aktif</a>
      <?php else: ?>
        <a class="btn btn-primary" href="lesson.php?unit_id=<?= (int) $unit['id'] ?>&lesson_id=<?= $lessonId ?>&start=1">Saya Paham — Mulai Latihan</a>
      <?php endif; ?>
    </div>
  </main>
</body>
</html>
