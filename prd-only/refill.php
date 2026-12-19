<?php
require_once __DIR__ . '/includes/prd_store.php';
$pdo = getPrdDb();
$state = prdGetState($pdo);

$quiz = [
    ['prompt' => 'Ulasan 1/3: "She ____ coffee every morning."', 'options' => ['drink', 'drinks'], 'correct' => 1],
    ['prompt' => 'Ulasan 2/3: "They ____ to campus together."', 'options' => ['go', 'goes'], 'correct' => 0],
    ['prompt' => 'Ulasan 3/3: "He ____ books every night."', 'options' => ['read', 'reads'], 'correct' => 1],
];

$step = (int) ($_POST['step'] ?? $_GET['step'] ?? 0);
$msg = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['complete_refill'])) {
    prdCompleteRefill($pdo);
    $state = prdGetState($pdo);
    $step = 4;
} elseif ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['answer_step'])) {
    $ans = (int) ($_POST['choice'] ?? -1);
    $cur = $quiz[$step] ?? null;
    if ($cur && $ans === $cur['correct']) {
        $msg = 'Benar! Lanjut soal berikutnya.';
    } else {
        $msg = 'Jawaban dicatat (di pemulihan energi tidak ada penalti baterai).';
    }
    $step++;
    if ($step >= count($quiz)) {
        prdCompleteRefill($pdo);
        $state = prdGetState($pdo);
        $step = 4;
    }
}
?>
<!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Pemulihan Energi — DuoFree PRD Only</title>
  <link rel="stylesheet" href="assets/style.css">
</head>
<body>
  <header class="topbar">
    <div><strong>Pemulihan Energi Instan (UX-01)</strong></div>
    <div><span class="badge badge-red">⚡ <?= (int) $state['battery'] ?>/<?= (int) $state['max_battery'] ?></span></div>
  </header>
  <main class="container">
    <?php if ($step === 0 && (int) $state['battery'] === 0): ?>
      <div class="card">
        <h2>Kuota Energi Habis (0/5)</h2>
        <p>Progres Soal <?= (int) $state['active_q_index'] + 1 ?> tersimpan aman. Regenerasi +1 energi membutuhkan 4 jam.</p>
        <a class="btn btn-primary" href="refill.php?step=1">Latihan Pulihkan Energi (+2)</a>
        <a class="btn" href="index.php">Kembali ke Beranda</a>
      </div>
    <?php elseif ($step >= 1 && $step <= 3): ?>
      <?php $idx = $step - 1; ?>
      <div class="card">
        <h3><?= prdEsc($quiz[$idx]['prompt']) ?></h3>
        <?php if ($msg): ?><div class="alert-ok"><?= prdEsc($msg) ?></div><?php endif; ?>
        <form method="post">
          <input type="hidden" name="step" value="<?= $idx ?>">
          <input type="hidden" name="answer_step" value="1">
          <?php foreach ($quiz[$idx]['options'] as $oIdx => $opt): ?>
            <label class="option-row">
              <input type="radio" name="choice" value="<?= $oIdx ?>" required> <?= prdEsc($opt) ?>
            </label>
          <?php endforeach; ?>
          <button class="btn btn-primary" type="submit">Kirim &amp; Lanjut (<?= $step ?>/3)</button>
        </form>
      </div>
    <?php elseif ($step === 4): ?>
      <div class="card">
        <div class="alert-ok"><strong>+2 Energi Berhasil Terisi! Status baru: <?= (int) $state['battery'] ?>/5</strong></div>
        <?php if ($state['active_lesson_id']): ?>
          <a class="btn btn-primary" href="lesson.php?unit_id=<?= (int) $state['active_unit_id'] ?>&lesson_id=<?= (int) $state['active_lesson_id'] ?>">Lanjutkan Soal <?= (int) $state['active_q_index'] + 1 ?></a>
        <?php endif; ?>
        <a class="btn" href="index.php">Kembali ke Beranda</a>
      </div>
    <?php else: ?>
      <div class="card">
        <h2>Kuis Kilat Pemulihan Energi (+2)</h2>
        <p>Selesaikan 3 soal singkat untuk menambah +2 energi tanpa menunggu berjam-jam.</p>
        <a class="btn btn-primary" href="refill.php?step=1">Mulai 3 Soal Pemulihan</a>
        <a class="btn" href="index.php">Kembali ke Beranda</a>
      </div>
    <?php endif; ?>
  </main>
</body>
</html>
