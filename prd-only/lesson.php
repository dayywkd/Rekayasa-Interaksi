<?php
require_once __DIR__ . '/includes/prd_store.php';
$pdo = getPrdDb();
$state = prdGetState($pdo);

$unitId = (int) ($_GET['unit_id'] ?? ($state['active_unit_id'] ?: 2));
$lessonId = (int) ($_GET['lesson_id'] ?? ($state['active_lesson_id'] ?: 3));
if (isset($_GET['start'])) {
    prdStartLesson($pdo, $unitId, $lessonId);
    $state = prdGetState($pdo);
}

if ((int) $state['battery'] <= 0 && $_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: refill.php');
    exit;
}

$uStmt = $pdo->prepare('SELECT * FROM units WHERE id = ?');
$uStmt->execute([$unitId]);
$unit = $uStmt->fetch();
$lStmt = $pdo->prepare('SELECT * FROM lessons WHERE id = ?');
$lStmt->execute([$lessonId]);
$lesson = $lStmt->fetch();
$qStmt = $pdo->prepare('SELECT * FROM questions WHERE lesson_id = ? ORDER BY order_no ASC');
$qStmt->execute([$lessonId]);
$questions = $qStmt->fetchAll();

$qIndex = min(count($questions) - 1, max(0, (int) $state['active_q_index']));
$q = $questions[$qIndex] ?? null;

$feedback = null;
$showAudioErrorBox = isset($_GET['audio_error']);

if ($_SERVER['REQUEST_METHOD'] === 'POST' && $q) {
    $action = (string) ($_POST['action'] ?? '');
    if ($action === 'replace_audio') {
        prdReplaceAudioQuestion($pdo, (int) $q['id']);
        $state = prdGetState($pdo);
    } elseif ($action === 'check') {
        if (!isset($_POST['choice']) || $_POST['choice'] === '') {
            $feedback = ['validation' => true];
        } else {
            $feedback = prdRecordAnswer($pdo, $q, (int) $_POST['choice'], (string) ($unit['title'] ?? 'Unit'));
            $state = prdGetState($pdo);
        }
    } elseif ($action === 'next') {
        $res = prdAdvanceOrFinish($pdo, count($questions), (int) ($lesson['xp_reward'] ?? 25));
        header('Location: ' . ($res === 'summary' ? 'summary.php' : "lesson.php?unit_id={$unitId}&lesson_id={$lessonId}"));
        exit;
    }
}

$isReplaced = $q && in_array((string) $q['id'], $state['replaced_list'], true);
$displayPrompt = $q ? ($isReplaced ? $q['fallback_prompt'] : $q['prompt']) : '';
$displayOptions = $q ? json_decode($isReplaced ? $q['fallback_options_json'] : $q['options_json'], true) : [];
?>
<!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Latihan Soal — DuoFree PRD Only</title>
  <link rel="stylesheet" href="assets/style.css">
</head>
<body>
  <header class="topbar">
    <div><a href="index.php" style="color:#fff;text-decoration:none;">← Keluar</a> | Soal <?= $qIndex + 1 ?>/<?= count($questions) ?></div>
    <div>
      <a class="btn" href="grammar.php?unit_id=<?= $unitId ?>&lesson_id=<?= $lessonId ?>&origin=lesson">? Tata Bahasa</a>
      <span class="badge <?= (int) $state['battery'] === 0 ? 'badge-red' : 'badge-green' ?>">⚡ <?= (int) $state['battery'] ?>/<?= (int) $state['max_battery'] ?></span>
    </div>
  </header>

  <main class="container">
    <?php if ($q): ?>
      <div class="card">
        <h3><?= prdEsc($displayPrompt) ?></h3>

        <?php if ($q['q_type'] === 'listening' && !$isReplaced): ?>
          <div class="card" style="background:#eff6ff;">
            <span class="badge badge-green">Audio siap diputar</span>
            <button type="button" class="btn" onclick="if('speechSynthesis' in window){window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance('<?= prdEsc((string) $q['audio_text']) ?>');u.lang='en-US';window.speechSynthesis.speak(u);}">🔊 Putar Audio</button>
            <a class="btn btn-warn" href="lesson.php?unit_id=<?= $unitId ?>&lesson_id=<?= $lessonId ?>&audio_error=1">Audio bermasalah? Ganti soal</a>
          </div>
          <?php if ($showAudioErrorBox): ?>
            <div class="alert-warn">
              <p>Audio bermasalah? Kuota energi Anda tetap utuh (<?= (int) $state['battery'] ?>/5).</p>
              <form method="post">
                <input type="hidden" name="action" value="replace_audio">
                <button class="btn btn-primary" type="submit">Konfirmasi Ganti ke Soal Teks (Tanpa Potong Energi)</button>
              </form>
            </div>
          <?php endif; ?>
        <?php endif; ?>

        <?php if ($feedback === null || isset($feedback['validation'])): ?>
          <?php if (isset($feedback['validation'])): ?>
            <div class="alert-warn">Pilih salah satu opsi jawaban terlebih dahulu!</div>
          <?php endif; ?>
          <form method="post">
            <input type="hidden" name="action" value="check">
            <?php foreach ($displayOptions as $idx => $opt): ?>
              <label class="option-row">
                <input type="radio" name="choice" value="<?= $idx ?>"> <?= prdEsc($opt) ?>
              </label>
            <?php endforeach; ?>
            <button class="btn btn-primary" type="submit">Periksa Jawaban</button>
          </form>
        <?php else: ?>
          <div class="<?= $feedback['correct'] ? 'alert-ok' : 'alert-err' ?>">
            <strong><?= $feedback['correct'] ? 'Jawaban Benar!' : 'Kurang Tepat (-1 Energi). Jawaban benar: ' . prdEsc($feedback['correct_answer']) ?></strong>
            <p><?= prdEsc($feedback['explanation']) ?></p>
          </div>
          <?php if ((int) $state['battery'] === 0): ?>
            <a class="btn btn-danger" href="refill.php">Energi Habis (0/5) — Pulihkan Sekarang</a>
          <?php else: ?>
            <form method="post">
              <input type="hidden" name="action" value="next">
              <button class="btn btn-primary" type="submit"><?= $qIndex + 1 === count($questions) ? 'Lihat Ringkasan Hasil' : 'Lanjut' ?></button>
            </form>
          <?php endif; ?>
        <?php endif; ?>
      </div>
    <?php endif; ?>
  </main>
</body>
</html>
