<?php
require_once __DIR__ . '/includes/ux_engine.php';
require_once __DIR__ . '/includes/layout.php';

$pdo = getUxDb();
$toast = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_POST['activate_pause'])) {
        $days = (int) ($_POST['days'] ?? 2);
        $reason = (string) ($_POST['reason'] ?? 'Sedang sakit / pemulihan kesehatan');
        uxActivatePause($pdo, $days, $reason);
        $toast = "Mode Jeda Streak ({$days} hari) aktif! Rekor streak aman.";
    } elseif (isset($_POST['deactivate_pause'])) {
        uxDeactivatePause($pdo);
        $toast = 'Mode jeda diakhiri. Selamat belajar kembali!';
    }
}
$state = uxGetState($pdo);
$reasons = [
    'Sedang sakit / pemulihan kesehatan',
    'Ujian / tugas mendadak',
    'Urusan keluarga / darurat lainnya',
];

renderShellStart($state, 'pause', 'Mode Jeda Streak', $toast);
?>
<?php if ((int) $state['streak_paused']): ?>
  <div class="duo-card blue" style="align-items:center;text-align:center;padding:24px;gap:12px;">
    <?= svgOwlMascot('shield', 90) ?>
    <div class="h-title" style="color:var(--duo-blue-ink);font-size:20px;">Streak Terjaga — Mode Jeda Aktif</div>
    <div style="font-size:13.5px;font-weight:700;line-height:1.5;">
      Istirahatlah dengan tenang. Rekor <b><?= (int) $state['streak_days'] ?> Hari</b> aman terlindungi selama <b><?= (int) $state['pause_days'] ?> hari</b> (hingga <b><?= uxEsc((string) $state['pause_until']) ?></b>).
    </div>
    <span class="stat-pill static shield">Status Ikon: 🔥 → 🛡 Terjaga</span>
  </div>

  <div class="duo-card">
    <div class="lbl-xs" style="color:var(--ink-muted);">Ringkasan Perlindungan Streak</div>
    <div style="display:flex;justify-content:space-between;font-size:13.5px;font-weight:700;"><span>Rekor Saat Ini:</span><b><?= (int) $state['streak_days'] ?> Hari (Dibekukan Aman)</b></div>
    <div style="height:1px;background:var(--line);"></div>
    <div style="display:flex;justify-content:space-between;font-size:13.5px;font-weight:700;"><span>Alasan:</span><b><?= uxEsc((string) $state['pause_reason']) ?></b></div>
    <div style="height:1px;background:var(--line);"></div>
    <div style="display:flex;justify-content:space-between;font-size:13.5px;font-weight:700;"><span>Notifikasi Harian:</span><b>Dijeda otomatis</b></div>
  </div>

  <a class="duo-btn green" href="index.php">🏠 Kembali ke Beranda</a>
  <form method="post">
    <button class="duo-btn ghost" type="submit" name="deactivate_pause" value="1">Akhiri Mode Jeda &amp; Lanjut Belajar</button>
  </form>
<?php else: ?>
  <div class="duo-card blue" style="flex-direction:row;align-items:center;gap:14px;">
    <?= svgOwlMascot('shield', 76) ?>
    <div>
      <div class="h-title" style="color:var(--duo-blue-ink);">Mode Jeda Streak</div>
      <div style="font-size:13px;font-weight:700;line-height:1.45;margin-top:4px;">
        Sedang sakit, ujian, atau ada urusan darurat? Aktifkan jeda agar rekor <b><?= (int) $state['streak_days'] ?> Hari</b> kamu tetap terlindungi tanpa tekanan belajar paksa.
      </div>
    </div>
  </div>

  <form method="post" style="display:flex;flex-direction:column;gap:14px;">
    <div class="duo-card">
      <div class="lbl-xs" style="color:var(--ink-muted);">Pilih Durasi Perlindungan (Maks. 3 Hari)</div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;">
        <?php foreach ([1, 2, 3] as $d): ?>
          <label class="opt-card" style="justify-content:center;padding:10px 8px;">
            <input type="radio" name="days" value="<?= $d ?>" <?= (int) $state['pause_days'] === $d ? 'checked' : '' ?>>
            <span><?= $d ?> Hari</span>
          </label>
        <?php endforeach; ?>
      </div>
    </div>

    <div class="duo-card">
      <div class="lbl-xs" style="color:var(--ink-muted);">Alasan Kondisi (Opsional)</div>
      <?php foreach ($reasons as $idx => $r): ?>
        <label class="opt-card" style="padding:11px 13px;font-size:13.5px;">
          <input type="radio" name="reason" value="<?= uxEsc($r) ?>" <?= $state['pause_reason'] === $r ? 'checked' : '' ?>>
          <span><?= $idx + 1 ?>. <?= uxEsc($r) ?></span>
        </label>
      <?php endforeach; ?>
    </div>

    <button class="duo-btn blue" type="submit" name="activate_pause" value="1">🛡 Aktifkan Mode Jeda</button>
  </form>
<?php endif; ?>

<?php renderShellEnd($state, 'pause', $toast); ?>
