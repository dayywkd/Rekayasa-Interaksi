<?php
require_once __DIR__ . '/includes/ux_engine.php';
require_once __DIR__ . '/includes/layout.php';

$pdo = getUxDb();
$toast = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_POST['toggle_mastered'])) {
        uxToggleMistakeMastered($pdo, (int) $_POST['toggle_mastered']);
    } elseif (isset($_POST['clear_mistakes'])) {
        uxClearMistakes($pdo);
        $toast = 'Daftar ulasan kesalahan dikosongkan.';
    }
}
$state = uxGetState($pdo);
$mistakes = $pdo->query('SELECT * FROM mistakes ORDER BY id DESC')->fetchAll();
$activeCount = (int) $state['active_mistakes_count'];

renderShellStart($state, 'notes', 'Ulasan Kesalahan', $toast);
?>
<?php if (count($mistakes) === 0): ?>
  <div class="duo-card dashed" style="align-items:center;text-align:center;padding:32px 20px;gap:14px;">
    <?= svgOwlMascot('search', 92) ?>
    <div class="h-title">Belum Ada Kesalahan Tercatat</div>
    <div class="h-sub" style="max-width:420px;">
      Bagus! Kamu belum memiliki riwayat kesalahan di Unit aktif. Setiap jawaban keliru saat latihan akan otomatis tersimpan di sini lengkap dengan pembahasan tata bahasanya.
    </div>
    <div style="width:100%;max-width:360px;display:flex;flex-direction:column;gap:10px;">
      <a class="duo-btn green" href="lesson.php?unit_id=2&lesson_id=4&start=1">▶ Mulai Pelajaran Sekarang</a>
      <a class="duo-btn white" href="grammar.php?unit_id=2">📘 Baca Catatan Tata Bahasa</a>
    </div>
  </div>
<?php else: ?>
  <div class="duo-card blue">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
      <div>
        <div class="lbl-xs">Ulasan Kesalahan</div>
        <div class="h-title" style="color:#0B557A;margin-top:2px;">
          <?= $activeCount > 0 ? "{$activeCount} Catatan Perlu Ditinjau (" . count($mistakes) . ' Total)' : 'Semua ' . count($mistakes) . ' Catatan Sudah Dipahami ✓' ?>
        </div>
      </div>
      <form method="post" style="margin:0;">
        <button class="duo-btn white sm" type="submit" name="clear_mistakes" value="1">🗑 Kosongkan</button>
      </form>
    </div>
    <div style="font-size:12.5px;font-weight:700;">Pelajari kembali pola kalimat yang sempat keliru agar tidak berulang pada sesi berikutnya.</div>
  </div>

  <?php foreach ($mistakes as $idx => $m): ?>
    <div class="duo-card" style="opacity:<?= $m['mastered'] ? '0.72' : '1' ?>;border-color:<?= $m['mastered'] ? '#A5EC78' : 'var(--line)' ?>;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <span class="lbl-xs" style="color:var(--ink-muted);">Catatan #<?= $idx + 1 ?> • <?= uxEsc($m['unit_title']) ?></span>
        <span class="stat-pill static energy-ok" style="padding:3px 9px;font-size:11.5px;">✓ Benar: <?= uxEsc($m['correct_answer']) ?></span>
      </div>
      <div style="font-size:14.5px;font-weight:800;"><?= uxEsc($m['prompt']) ?></div>
      <div style="font-size:12.5px;font-weight:700;color:var(--duo-red-lip);">Jawaban kamu sebelumnya: <?= uxEsc($m['chosen_answer']) ?></div>
      <div class="duo-card blue" style="padding:10px 12px;border-bottom-width:2px;">
        <div style="font-size:12.5px;font-weight:700;"><b>Pembahasan Tata Bahasa:</b> <?= uxEsc($m['explanation']) ?></div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <form method="post" style="margin:0;">
          <button class="duo-btn sm <?= $m['mastered'] ? 'green' : 'white' ?>" type="submit" name="toggle_mastered" value="<?= (int) $m['id'] ?>">
            <?= $m['mastered'] ? 'Sudah Dipahami ✓' : 'Tandai Sudah Paham' ?>
          </button>
        </form>
        <a class="duo-btn white sm" href="grammar.php?unit_id=<?= (int) $m['unit_id'] ?>">📘 Buka Materi Unit</a>
      </div>
    </div>
  <?php endforeach; ?>
<?php endif; ?>

<?php renderShellEnd($state, 'notes', $toast); ?>
