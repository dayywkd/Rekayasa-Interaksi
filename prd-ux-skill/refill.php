<?php
require_once __DIR__ . '/includes/ux_engine.php';
require_once __DIR__ . '/includes/svg_assets.php';

$pdo = getUxDb();
$state = uxGetState($pdo);

$quiz = [
    ['prompt' => 'Ulasan Kilat: "She ____ coffee every morning."', 'options' => ['drink', 'drinks'], 'correct' => 1],
    ['prompt' => 'Ulasan Kilat: "They ____ to campus together."', 'options' => ['go', 'goes'], 'correct' => 0],
    ['prompt' => 'Ulasan Kilat: "He ____ books every night."', 'options' => ['read', 'reads'], 'correct' => 1],
];

$phase = (string) ($_POST['phase'] ?? $_GET['phase'] ?? ((int) $state['battery'] === 0 ? 'empty' : 'quiz'));
$rIndex = (int) ($_POST['r_index'] ?? $_GET['r_index'] ?? 0);
$feedback = null;
$selected = null;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $act = (string) ($_POST['action'] ?? '');
    if ($act === 'check_refill' && isset($_POST['choice']) && $_POST['choice'] !== '') {
        $selected = (int) $_POST['choice'];
        $rq = $quiz[$rIndex] ?? $quiz[0];
        $feedback = ($selected === $rq['correct']) ? 'ok' : 'fix';
        $phase = 'quiz';
    } elseif ($act === 'next_refill') {
        if ($rIndex < count($quiz) - 1) {
            $rIndex++;
            $phase = 'quiz';
        } else {
            uxCompleteRefill($pdo);
            $state = uxGetState($pdo);
            $phase = 'done';
        }
    }
}

$battery = (int) $state['battery'];
$hasSaved = !empty($state['active_lesson_id']);
$savedNum = (int) $state['active_q_index'] + 1;
$savedUnit = (int) ($state['active_unit_id'] ?: 2);
$savedLesson = (int) ($state['active_lesson_id'] ?: 4);
?>
<!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Pemulihan Energi — DuoFree</title>
  <link rel="stylesheet" href="assets/css/duolingo.css">
</head>
<body>
  <div class="session-page">
    <?php if ($phase === 'empty'): ?>
      <header class="session-topbar" style="border-bottom:2px solid var(--line);">
        <a class="stat-pill" href="index.php" title="Kembali ke Beranda" aria-label="Kembali ke beranda">✕</a>
        <span class="h-title" style="flex:1;">Energi Belajar Habis</span>
        <span class="stat-pill static energy-zero"><?= svgEnergy(16, '#EA2B2B') ?><span><?= $battery ?>/<?= (int) $state['max_battery'] ?></span></span>
      </header>
      <main class="session-body">
        <div class="duo-card red" style="align-items:center;text-align:center;padding:22px;">
          <?= svgOwlMascot('sad', 86) ?>
          <div class="h-title" style="color:#991B1B;">Kuota Energi Kamu <?= $battery ?>/<?= (int) $state['max_battery'] ?></div>
          <div style="font-size:13.5px;font-weight:700;line-height:1.45;">
            Tenang! <b><?= $hasSaved ? "Progres Soal {$savedNum} tersimpan aman." : 'Progres belajar kamu tersimpan aman.' ?></b> Pulihkan energi gratis sekarang tanpa menunggu berjam-jam.
          </div>
          <div style="background:#FFF;border:1.5px solid #FFB3B5;border-radius:12px;padding:9px 14px;font-size:13px;font-weight:800;width:100%;">
            ⏱ Regenerasi otomatis +1 energi setiap 4 jam
          </div>
        </div>
        <div class="duo-card" style="gap:12px;">
          <div class="lbl-xs" style="color:var(--ink-muted);">Pilihan Lanjut Belajar (Gratis &amp; Instan)</div>
          <a class="duo-btn green" href="refill.php?phase=quiz&r_index=0">⚡ Latihan Pulihkan Energi (+2)</a>
          <div class="h-sub" style="text-align:center;font-size:12.5px;">Selesaikan 3 soal ulasan singkat (±45 detik) untuk langsung mendapatkan +2 unit energi.</div>
          <a class="duo-btn ghost" href="index.php">← Kembali ke Beranda</a>
        </div>
        <div class="free-pill" style="margin-top:auto;"><span>✓ Tanpa tagihan tersembunyi • Tetap gratis penuh</span></div>
      </main>
    <?php elseif ($phase === 'quiz'): ?>
      <?php $rq = $quiz[$rIndex] ?? $quiz[0]; $pct = (int) round((($rIndex + 1) / count($quiz)) * 100); ?>
      <header class="session-topbar">
        <a class="stat-pill" href="index.php" title="Batalkan Kuis Pemulihan" aria-label="Batalkan kuis pemulihan energi">✕</a>
        <span style="font-size:14px;font-weight:900;color:var(--duo-green-ink);">⚡ Pemulihan Energi</span>
        <div class="duo-progress"><div class="duo-progress-fill" style="width:<?= $pct ?>%;"></div></div>
        <span class="stat-pill static energy-ok"><?= $rIndex + 1 ?>/<?= count($quiz) ?></span>
      </header>
      <main class="session-body">
        <div class="lbl-xs" style="color:var(--ink-muted);">Kuis Kilat Ulasan (<?= $rIndex + 1 ?> dari 3) • Tanpa Penalti Energi</div>
        <h1 class="h-title" style="font-size:20px;"><?= uxEsc($rq['prompt']) ?></h1>
        <form id="refill-form" method="post">
          <input type="hidden" name="action" value="check_refill">
          <input type="hidden" name="r_index" value="<?= $rIndex ?>">
          <div style="display:flex;flex-direction:column;gap:10px;">
            <?php foreach ($rq['options'] as $idx => $opt): ?>
              <?php
              $cls = 'opt-card';
              if ($feedback !== null) {
                  if ($idx === $rq['correct']) $cls .= ' correct';
                  elseif ($idx === $selected) $cls .= ' wrong';
              }
              ?>
              <label class="<?= $cls ?>">
                <input type="radio" name="choice" value="<?= $idx ?>" <?= $selected === $idx ? 'checked' : '' ?> <?= $feedback !== null ? 'disabled' : '' ?>>
                <span><?= uxEsc($opt) ?></span>
              </label>
            <?php endforeach; ?>
          </div>
        </form>
      </main>
      <footer class="session-footer <?= $feedback === 'ok' ? 'ok' : ($feedback === 'fix' ? 'warn' : '') ?>">
        <div class="session-footer-inner">
          <?php if ($feedback === null): ?>
            <button id="refill-check-btn" class="duo-btn green" type="submit" form="refill-form" disabled>Periksa</button>
          <?php else: ?>
            <?php if ($feedback === 'ok'): ?>
              <div style="font-size:15px;font-weight:900;color:var(--duo-green-ink);">✓ Tepat sekali!</div>
            <?php else: ?>
              <div style="font-size:13.5px;font-weight:800;color:#854D0E;">Jawaban tepat: "<?= uxEsc($rq['options'][$rq['correct']]) ?>". Di kuis pemulihan ini energi tidak dikurangi!</div>
            <?php endif; ?>
            <form method="post">
              <input type="hidden" name="action" value="next_refill">
              <input type="hidden" name="r_index" value="<?= $rIndex ?>">
              <button class="duo-btn green" type="submit"><?= $rIndex === count($quiz) - 1 ? 'Klaim +2 Energi ⚡' : 'Lanjut' ?></button>
            </form>
          <?php endif; ?>
        </div>
      </footer>
    <?php else: ?>
      <header class="session-topbar" style="border-bottom:2px solid var(--line);">
        <span class="h-title" style="flex:1;">Energi Pulih!</span>
        <span class="stat-pill static energy-ok"><?= svgEnergy(16, '#58CC02') ?><span><?= $battery ?>/<?= (int) $state['max_battery'] ?></span></span>
      </header>
      <main class="session-body">
        <div class="duo-card green" style="align-items:center;text-align:center;padding:26px;gap:12px;">
          <?= svgOwlMascot('happy', 88) ?>
          <div class="h-title" style="color:var(--duo-green-ink);font-size:22px;">+2 Energi Berhasil Terisi!</div>
          <span class="stat-pill static energy-ok">Status Baru: ⚡ <?= $battery ?>/<?= (int) $state['max_battery'] ?> Energi</span>
          <div style="font-size:13.5px;font-weight:700;line-height:1.45;">Momentum belajar tetap terjaga tanpa menunggu berjam-jam. Kamu siap melanjutkan sesi!</div>
        </div>
        <?php if ($hasSaved): ?>
          <div class="duo-card dashed">
            <div class="lbl-xs" style="color:var(--ink-muted);">Konteks Sesi Tersimpan</div>
            <div style="font-size:13.5px;font-weight:700;">Melanjutkan tepat ke <b>Soal <?= $savedNum ?></b> tanpa mengulang dari awal.</div>
          </div>
        <?php endif; ?>
      </main>
      <footer class="session-footer">
        <div class="session-footer-inner">
          <?php if ($hasSaved): ?>
            <a class="duo-btn green" href="lesson.php?unit_id=<?= $savedUnit ?>&lesson_id=<?= $savedLesson ?>">▶ Lanjutkan Soal <?= $savedNum ?></a>
          <?php else: ?>
            <a class="duo-btn green" href="index.php">🏠 Kembali ke Beranda</a>
          <?php endif; ?>
        </div>
      </footer>
    <?php endif; ?>
  </div>
  <script src="assets/js/ux.js"></script>
</body>
</html>
