<?php
require_once __DIR__ . '/includes/ux_engine.php';
require_once __DIR__ . '/includes/svg_assets.php';

$pdo = getUxDb();
$state = uxGetState($pdo);

$unitId = (int) ($_GET['unit_id'] ?? ($state['active_unit_id'] ?: 2));
$lessonId = (int) ($_GET['lesson_id'] ?? ($state['active_lesson_id'] ?: 4));
if (isset($_GET['start'])) {
    uxStartLesson($pdo, $unitId, $lessonId);
    $state = uxGetState($pdo);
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

$qIndex = count($questions) > 0 ? min(count($questions) - 1, max(0, (int) $state['active_q_index'])) : 0;
$q = $questions[$qIndex] ?? null;

$feedback = null;
$chosenOpt = null;
$toast = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST' && $q) {
    $action = (string) ($_POST['action'] ?? '');
    if ($action === 'replace_audio') {
        uxReplaceAudioQuestion($pdo, (int) $q['id']);
        $state = uxGetState($pdo);
        $toast = 'Soal diganti ke format teks — Energi tetap utuh!';
    } elseif ($action === 'check' && isset($_POST['choice']) && $_POST['choice'] !== '') {
        $chosenOpt = (int) $_POST['choice'];
        $feedback = uxRecordAnswer($pdo, $q, $chosenOpt, $unitId, (string) ($unit['title'] ?? 'Unit'));
        $state = uxGetState($pdo);
    } elseif ($action === 'next') {
        $res = uxAdvanceOrFinish($pdo, count($questions), (int) ($lesson['xp_reward'] ?? 25));
        header('Location: ' . ($res === 'summary' ? 'summary.php' : "lesson.php?unit_id={$unitId}&lesson_id={$lessonId}"));
        exit;
    }
}

$isReplaced = $q && in_array((string) $q['id'], $state['replaced_list'], true);
$displayLabel = $q ? ($isReplaced ? 'Soal Pengganti Mode Teks (Tanpa Penalti):' : $q['label']) : '';
$displayPrompt = $q ? ($isReplaced ? $q['fallback_prompt'] : $q['prompt']) : '';
$displayOptions = $q ? json_decode($isReplaced ? $q['fallback_options_json'] : $q['options_json'], true) : [];
$correctIdx = $q ? (int) ($isReplaced ? $q['fallback_correct_index'] : $q['correct_index']) : 0;

$battery = (int) $state['battery'];
$energyClass = $battery === 0 ? 'energy-zero' : ($battery === 1 ? 'energy-low' : 'energy-ok');
$energyColor = $battery === 0 ? '#EA2B2B' : ($battery === 1 ? '#FF9600' : '#58CC02');
$pct = count($questions) > 0 ? (int) round((($qIndex + 1) / count($questions)) * 100) : 100;
?>
<!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Latihan Soal — DuoFree</title>
  <link rel="stylesheet" href="assets/css/duolingo.css">
</head>
<body>
  <div class="session-page">
    <header class="session-topbar">
      <a class="stat-pill" href="index.php" title="Keluar ke Beranda" aria-label="Keluar latihan">✕</a>
      <div class="duo-progress" aria-label="Progres soal <?= $qIndex + 1 ?> dari <?= count($questions) ?>">
        <div class="duo-progress-fill" style="width:<?= $pct ?>%;"></div>
      </div>
      <a class="stat-pill blue" href="grammar.php?unit_id=<?= $unitId ?>&lesson_id=<?= $lessonId ?>&origin=lesson">? Tata Bahasa</a>
      <span class="stat-pill static <?= $energyClass ?>">
        <?= svgEnergy(16, $energyColor) ?>
        <span><?= $battery ?>/<?= (int) $state['max_battery'] ?></span>
      </span>
    </header>

    <main class="session-body">
      <?php if ($q): ?>
        <div class="lbl-xs" style="color:var(--ink-muted);">Soal <?= $qIndex + 1 ?> dari <?= count($questions) ?> • <?= uxEsc($displayLabel) ?></div>
        <h1 class="h-title" style="font-size:21px;"><?= uxEsc($displayPrompt) ?></h1>

        <?php if ($q['q_type'] === 'listening' && !$isReplaced): ?>
          <div class="duo-card blue" style="align-items:center;text-align:center;">
            <div style="display:flex;justify-content:space-between;width:100%;align-items:center;gap:8px;flex-wrap:wrap;">
              <span id="audio-status-badge" class="stat-pill static energy-ok" style="font-size:11px;padding:3px 9px;">● Audio siap diputar</span>
              <span style="font-size:12px;font-weight:800;">Kecepatan Normal / Lambat</span>
            </div>
            <div style="display:flex;gap:10px;width:100%;max-width:440px;">
              <button type="button" class="duo-btn blue" style="flex:1.5;" onclick="speakEnglish('<?= uxEsc((string) $q['audio_text']) ?>', 'normal', <?= (int) $state['sound_enabled'] ?>)">🔊 Putar Audio</button>
              <button type="button" class="duo-btn white sm" style="flex:0.9;padding:12px 10px;" onclick="speakEnglish('<?= uxEsc((string) $q['audio_text']) ?>', 'slow', <?= (int) $state['sound_enabled'] ?>)">🐢 Lambat</button>
            </div>
            <div id="audio-waveform" class="waveform">
              <span class="wave-bar"></span><span class="wave-bar"></span><span class="wave-bar"></span><span class="wave-bar"></span><span class="wave-bar"></span>
            </div>
            <?php if ($feedback === null): ?>
              <form method="post" style="width:100%;">
                <input type="hidden" name="action" value="replace_audio">
                <button class="duo-btn white sm" style="width:100%;margin-top:2px;" type="submit">⇄ Audio bermasalah? Ganti langsung ke Soal Teks (Gratis)</button>
              </form>
            <?php endif; ?>
          </div>
        <?php endif; ?>

        <form id="lesson-form" method="post">
          <input type="hidden" name="action" value="check">
          <div style="display:flex;flex-direction:column;gap:10px;">
            <?php foreach ($displayOptions as $idx => $opt): ?>
              <?php
              $cls = 'opt-card';
              if ($feedback !== null) {
                  if ($idx === $correctIdx) $cls .= ' correct';
                  elseif ($idx === $chosenOpt) $cls .= ' wrong';
              }
              ?>
              <label class="<?= $cls ?>">
                <input type="radio" name="choice" value="<?= $idx ?>" <?= $chosenOpt === $idx ? 'checked' : '' ?> <?= $feedback !== null ? 'disabled' : '' ?>>
                <span><?= uxEsc($opt) ?></span>
              </label>
            <?php endforeach; ?>
          </div>
        </form>
      <?php endif; ?>
    </main>

    <footer class="session-footer <?= $feedback === null ? '' : ($feedback['correct'] ? 'ok' : 'err') ?>">
      <div class="session-footer-inner">
        <?php if ($feedback === null): ?>
          <button id="lesson-check-btn" class="duo-btn green" type="submit" form="lesson-form" disabled>Periksa Jawaban</button>
        <?php elseif ($feedback['correct']): ?>
          <div style="font-size:17px;font-weight:900;color:var(--duo-green-ink);">✓ Luar biasa! Jawaban Benar</div>
          <div style="background:#FFF;border-radius:12px;padding:10px 12px;font-size:13px;font-weight:700;color:#2D6A00;border:1.5px solid #A5EC78;">
            <?= uxEsc($feedback['explanation']) ?>
          </div>
          <form method="post">
            <input type="hidden" name="action" value="next">
            <button class="duo-btn green" type="submit"><?= $qIndex + 1 === count($questions) ? 'Lihat Ringkasan Hasil →' : 'Lanjut' ?></button>
          </form>
        <?php else: ?>
          <div style="font-size:17px;font-weight:900;color:var(--duo-red-lip);">✕ Kurang tepat (-1 Energi)</div>
          <div style="background:#FFF;border-radius:12px;padding:10px 12px;font-size:13px;font-weight:700;color:#7F1D1D;border:1.5px solid #FFB3B5;">
            <b>Penjelasan Tata Bahasa:</b> <?= uxEsc($feedback['explanation']) ?>
          </div>
          <?php if ($battery === 0): ?>
            <div style="font-size:12.5px;font-weight:800;color:#991B1B;">⚡ Kuota energi habis (0/5). Progres Soal <?= $qIndex + 1 ?>/<?= count($questions) ?> tersimpan aman!</div>
            <a class="duo-btn red" href="refill.php">⚡ Pulihkan Energi Sekarang (0/5)</a>
          <?php else: ?>
            <form method="post">
              <input type="hidden" name="action" value="next">
              <button class="duo-btn red" type="submit">Mengerti, Lanjut</button>
            </form>
          <?php endif; ?>
        <?php endif; ?>
      </div>
    </footer>
  </div>

  <?php if ($toast !== ''): ?>
    <div class="toast-banner" role="status"><?= uxEsc($toast) ?></div>
  <?php endif; ?>
  <script src="assets/js/ux.js"></script>
</body>
</html>
