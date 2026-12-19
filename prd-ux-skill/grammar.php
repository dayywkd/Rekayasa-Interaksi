<?php
require_once __DIR__ . '/includes/ux_engine.php';
require_once __DIR__ . '/includes/svg_assets.php';

$pdo = getUxDb();
$state = uxGetState($pdo);
$unitId = (int) ($_GET['unit_id'] ?? ($state['active_unit_id'] ?: 2));
$origin = (string) ($_GET['origin'] ?? 'home');

$uStmt = $pdo->prepare('SELECT * FROM units WHERE id = ?');
$uStmt->execute([$unitId]);
$unit = $uStmt->fetch() ?: $pdo->query('SELECT * FROM units WHERE id = 2')->fetch();

$lStmt = $pdo->prepare('SELECT id FROM lessons WHERE unit_id = ? ORDER BY order_no ASC');
$lStmt->execute([(int) $unit['id']]);
$lessonIds = $lStmt->fetchAll(PDO::FETCH_COLUMN);
$targetLessonId = (int) ($_GET['lesson_id'] ?? ($lessonIds[1] ?? $lessonIds[0] ?? 4));
?>
<!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Catatan Tata Bahasa — DuoFree</title>
  <link rel="stylesheet" href="assets/css/duolingo.css">
</head>
<body>
  <div class="session-page">
    <header class="session-topbar" style="border-bottom:2px solid var(--line);">
      <a class="duo-btn white sm" href="<?= $origin === 'lesson' ? "lesson.php?unit_id={$unitId}&lesson_id={$targetLessonId}" : 'index.php' ?>">← Kembali</a>
      <div style="flex:1;text-align:center;font-size:15px;font-weight:900;">Catatan Tata Bahasa</div>
      <span class="stat-pill static blue" style="font-size:11.5px;"><?= uxEsc($unit['title']) ?></span>
    </header>

    <main class="session-body">
      <div class="duo-card blue" style="flex-direction:row;align-items:center;gap:14px;">
        <?= svgOwlMascot('glasses', 74) ?>
        <div>
          <div class="lbl-xs"><?= uxEsc($unit['concept_title']) ?></div>
          <div style="font-size:17px;font-weight:900;color:#0B557A;margin-top:2px;"><?= uxEsc($unit['grammar_formula']) ?></div>
          <div style="font-size:12.5px;font-weight:700;margin-top:4px;"><?= uxEsc($unit['description']) ?></div>
        </div>
      </div>

      <div class="duo-card">
        <div class="lbl-xs" style="color:var(--ink-muted);">Aturan Perubahan Kata Kerja</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;">
          <div style="background:#F0FCE4;border:2px solid #BCEF8E;border-radius:14px;padding:12px;">
            <div style="font-size:12px;font-weight:900;color:#3D8B00;">I / You / We / They</div>
            <div style="font-size:14px;font-weight:900;margin-top:4px;"><?= uxEsc($unit['grammar_rule_basic']) ?></div>
          </div>
          <div style="background:#DDF4FF;border:2px solid #99DEFF;border-radius:14px;padding:12px;">
            <div style="font-size:12px;font-weight:900;color:#1485BD;">He / She / It</div>
            <div style="font-size:14px;font-weight:900;margin-top:4px;"><?= uxEsc($unit['grammar_rule_singular']) ?></div>
          </div>
        </div>
      </div>

      <div class="duo-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="lbl-xs" style="color:var(--ink-muted);">Contoh Kalimat &amp; Pelafalan Audio</span>
          <span id="audio-status-badge" class="stat-pill static energy-ok" style="font-size:11px;padding:3px 9px;">● Audio siap</span>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;background:#F8FAFC;border:2px solid var(--line);border-radius:14px;">
          <div>
            <div style="font-size:14px;font-weight:800;">"<?= uxEsc($unit['example_1_en']) ?>"</div>
            <div style="font-size:12.5px;color:var(--ink-muted);font-weight:600;"><?= uxEsc($unit['example_1_id']) ?></div>
          </div>
          <button type="button" class="duo-btn blue sm" onclick="speakEnglish('<?= uxEsc($unit['example_1_en']) ?>', 'normal', <?= (int) $state['sound_enabled'] ?>)">🔊 Putar</button>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;background:#F8FAFC;border:2px solid var(--line);border-radius:14px;">
          <div>
            <div style="font-size:14px;font-weight:800;">"<?= uxEsc($unit['example_2_en']) ?>"</div>
            <div style="font-size:12.5px;color:var(--ink-muted);font-weight:600;"><?= uxEsc($unit['example_2_id']) ?></div>
          </div>
          <button type="button" class="duo-btn blue sm" onclick="speakEnglish('<?= uxEsc($unit['example_2_en']) ?>', 'normal', <?= (int) $state['sound_enabled'] ?>)">🔊 Putar</button>
        </div>
      </div>

      <div class="duo-card yellow">
        <div class="lbl-xs">💡 Tips Anti-Keliru</div>
        <div style="font-size:13px;font-weight:700;line-height:1.45;"><?= uxEsc($unit['grammar_tip']) ?></div>
      </div>
    </main>

    <footer class="session-footer">
      <div class="session-footer-inner">
        <?php if ($origin === 'lesson'): ?>
          <a class="duo-btn blue" href="lesson.php?unit_id=<?= (int) $unit['id'] ?>&lesson_id=<?= $targetLessonId ?>">
            ← Kembali ke Soal <?= (int) $state['active_q_index'] + 1 ?> (Progres Aman)
          </a>
        <?php else: ?>
          <a class="duo-btn green" href="lesson.php?unit_id=<?= (int) $unit['id'] ?>&lesson_id=<?= $targetLessonId ?>&start=1">
            ✓ Saya Paham — Mulai Latihan
          </a>
        <?php endif; ?>
      </div>
    </footer>
  </div>
  <script src="assets/js/ux.js"></script>
</body>
</html>
