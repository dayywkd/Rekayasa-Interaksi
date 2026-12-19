<?php
require_once __DIR__ . '/includes/ux_engine.php';
require_once __DIR__ . '/includes/layout.php';

$pdo = getUxDb();
$state = uxGetState($pdo);
$units = $pdo->query('SELECT * FROM units ORDER BY id ASC')->fetchAll();
$lessons = $pdo->query('SELECT * FROM lessons ORDER BY unit_id ASC, order_no ASC')->fetchAll();

$firstPendingId = null;
foreach ($lessons as $l) {
    if (!in_array((string) $l['id'], $state['completed_list'], true)) {
        $firstPendingId = (int) $l['id'];
        break;
    }
}
if ($firstPendingId === null) {
    $firstPendingId = 4;
}

renderShellStart($state, 'learn', 'Beranda Belajar', $_GET['toast'] ?? '');
?>
<div class="free-pill">
  <span>✓ Akun Gratis Aktif — Tanpa Biaya</span>
  <span style="font-size:11.5px;">Bebas Pop-up Iklan</span>
</div>

<?php if ((int) $state['battery'] < (int) $state['max_battery']): ?>
  <div class="mobile-energy-banner <?= (int) $state['battery'] === 0 ? 'zero' : '' ?>">
    <div style="display:flex;flex-direction:column;gap:2px;">
      <span style="font-size:12.5px;font-weight:900;color:<?= (int) $state['battery'] === 0 ? '#991B1B' : '#B45309' ?>;">
        ⚡ Kuota Energi <?= (int) $state['battery'] ?>/<?= (int) $state['max_battery'] ?>
      </span>
      <span style="font-size:11.5px;font-weight:700;">
        <?= (int) $state['battery'] === 0 ? 'Energi habis! Pulihkan gratis sekarang.' : 'Tambah +2 energi gratis via Kuis Kilat.' ?>
      </span>
    </div>
    <a class="duo-btn green sm" href="refill.php">⚡ Isi Ulang (+2)</a>
  </div>
<?php endif; ?>

<?php foreach ($units as $u): ?>
  <?php
  $unitLessons = array_values(array_filter($lessons, fn ($l) => (int) $l['unit_id'] === (int) $u['id']));
  $doneCount = count(array_filter($unitLessons, fn ($l) => in_array((string) $l['id'], $state['completed_list'], true)));
  $unitPct = count($unitLessons) > 0 ? (int) round(($doneCount / count($unitLessons)) * 100) : 0;
  $hasActive = count(array_filter($unitLessons, fn ($l) => (int) $l['id'] === $firstPendingId)) > 0;
  $collapsed = ($unitPct === 100 && !$hasActive);
  ?>
  <section style="display:flex;flex-direction:column;gap:10px;">
    <div class="unit-banner theme-<?= uxEsc($u['theme']) ?>">
      <div class="unit-banner-head">
        <div>
          <div class="lbl-xs" style="opacity:0.92;"><?= uxEsc($u['section_label']) ?></div>
          <div style="font-size:19px;font-weight:900;margin-top:2px;"><?= uxEsc($u['title']) ?></div>
          <div style="font-size:12.5px;font-weight:600;opacity:0.95;margin-top:3px;"><?= uxEsc($u['description']) ?></div>
        </div>
        <span style="background:rgba(255,255,255,0.22);padding:4px 10px;border-radius:999px;font-size:11.5px;font-weight:900;white-space:nowrap;">
          <?= $unitPct ?>% Tuntas
        </span>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <a class="guidebook-btn" style="flex:1;" href="grammar.php?unit_id=<?= (int) $u['id'] ?>">
          📘 Baca Catatan Tata Bahasa (Grammar Notes)
        </a>
        <?php if ($unitPct === 100 && !$hasActive): ?>
          <button type="button" id="unit-toggle-<?= (int) $u['id'] ?>" class="guidebook-btn" onclick="toggleUnitPath(<?= (int) $u['id'] ?>)">
            ▾ Lihat Pelajaran
          </button>
        <?php endif; ?>
      </div>
    </div>

    <div id="unit-path-<?= (int) $u['id'] ?>" class="path-stack" style="<?= $collapsed ? 'display:none;' : '' ?>">
      <?php foreach ($unitLessons as $idx => $l): ?>
        <?php
        $done = in_array((string) $l['id'], $state['completed_list'], true);
        $isActive = ((int) $l['id'] === $firstPendingId);
        $offsetX = $idx % 3 === 0 ? -32 : ($idx % 3 === 1 ? 16 : -24);
        ?>
        <div class="path-row">
          <div class="path-node-col" style="transform:translateX(<?= $offsetX ?>px);">
            <?php if ($isActive): ?>
              <a class="start-bubble" href="lesson.php?unit_id=<?= (int) $u['id'] ?>&lesson_id=<?= (int) $l['id'] ?>&start=1">
                <?= $done ? 'ULANGI' : 'MULAI' ?>
              </a>
            <?php endif; ?>
            <a class="node-btn <?= ($done && !$isActive) ? 'done' : 'active' ?>" href="lesson.php?unit_id=<?= (int) $u['id'] ?>&lesson_id=<?= (int) $l['id'] ?>&start=1">
              <?= ($done && !$isActive) ? '✓' : '▶' ?>
            </a>
            <span style="font-size:12.5px;font-weight:800;color:<?= $isActive ? 'var(--duo-green-ink)' : 'var(--ink-muted)' ?>;text-align:center;">
              Pelajaran <?= (int) $l['order_no'] ?>: <?= uxEsc($l['title']) ?>
            </span>
            <span style="font-size:11px;color:var(--ink-muted);font-weight:600;"><?= uxEsc($l['subtitle']) ?></span>
          </div>
          <?php if ($isActive): ?>
            <div class="owl-anchor"><?= svgOwlMascot('happy', 76) ?></div>
          <?php endif; ?>
        </div>
      <?php endforeach; ?>
    </div>
  </section>
<?php endforeach; ?>

<?php renderShellEnd($state, 'learn', $_GET['toast'] ?? ''); ?>
