<?php
require_once __DIR__ . '/includes/ux_engine.php';
require_once __DIR__ . '/includes/layout.php';

$pdo = getUxDb();
$toast = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_POST['clean_cache'])) {
        uxCleanCacheNow($pdo);
        $toast = 'Cache lokal dibersihkan menjadi 4 MB.';
    } elseif (isset($_POST['toggle_sound'])) {
        $enabled = uxToggleSound($pdo);
        $toast = $enabled ? 'Efek suara diaktifkan.' : 'Efek suara dimatikan.';
    } elseif (isset($_POST['deplete_energy'])) {
        $pdo->exec('UPDATE user_state SET battery = 0 WHERE id = 1');
        header('Location: refill.php');
        exit;
    } elseif (isset($_POST['cache_spike'])) {
        uxSimulateCacheSpike($pdo);
        $toast = 'Cache sempat melewati 100 MB — Auto-clean otomatis berjalan!';
    } elseif (isset($_POST['reset_all'])) {
        uxResetAll($pdo);
        $toast = 'Seluruh progres direset ke kondisi awal.';
    }
}
$state = uxGetState($pdo);

renderShellStart($state, 'profile', 'Profil Pelajar', $toast);
?>
<div class="duo-card" style="flex-direction:row;align-items:center;gap:16px;">
  <?= svgOwlMascot('happy', 76) ?>
  <div>
    <div class="lbl-xs" style="color:var(--duo-blue-ink);">Profil Pelajar (Akun Gratis)</div>
    <div class="h-title"><?= uxEsc($state['name']) ?></div>
    <div class="h-sub">Mahasiswa / Pelajar Mandiri • 21 Tahun</div>
    <div style="margin-top:6px;font-size:12.5px;font-weight:800;color:var(--duo-green-ink);">
      <?= (int) $state['xp'] ?> XP Total • <?= count($state['completed_list']) ?> Pelajaran Selesai
    </div>
  </div>
</div>

<div class="free-pill">
  <span>✓ Status: Akun Gratis Aktif — Tanpa Biaya</span>
  <span>Aktif Selamanya</span>
</div>

<div class="duo-card">
  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
    <span class="lbl-xs" style="color:var(--ink-muted);">Manajemen Memori &amp; Cache</span>
    <span style="font-size:12.5px;font-weight:900;color:var(--duo-blue-ink);"><?= (int) $state['cache_mb'] ?> MB / 100 MB</span>
  </div>
  <div class="duo-progress" style="height:11px;flex:none;">
    <div class="duo-progress-fill" style="width:<?= min(100, (int) $state['cache_mb']) ?>%;background:var(--duo-blue);"></div>
  </div>
  <div class="h-sub">Pembersihan otomatis berjalan setiap ukuran aset lokal melewati 100 MB agar aplikasi tetap ringan pada pemakaian jangka panjang.</div>
  <?php if (!empty($state['last_cache_cleanup_at'])): ?>
    <div style="font-size:11.5px;font-weight:700;color:var(--duo-green-ink);">✓ Pembersihan terakhir tercatat: <?= uxEsc((string) $state['last_cache_cleanup_at']) ?></div>
  <?php endif; ?>
  <form method="post" style="margin:0;">
    <button class="duo-btn white sm" type="submit" name="clean_cache" value="1">🧹 Bersihkan Cache Lokal Sekarang</button>
  </form>
</div>

<div class="duo-card">
  <div class="lbl-xs" style="color:var(--ink-muted);">Preferensi Belajar &amp; Perlindungan Streak</div>
  <div style="display:flex;gap:10px;flex-wrap:wrap;">
    <form method="post" style="margin:0;">
      <button class="duo-btn white sm" type="submit" name="toggle_sound" value="1">
        <?= (int) $state['sound_enabled'] ? '🔊 Efek Suara: Aktif' : '🔇 Efek Suara: Nonaktif' ?>
      </button>
    </form>
    <a class="duo-btn blue sm" href="pause.php">🛡 Kelola Mode Jeda Streak (<?= (int) $state['streak_paused'] ? 'Aktif' : 'Nonaktif' ?>)</a>
  </div>
</div>

<div class="duo-card dashed">
  <div style="font-size:13px;font-weight:900;color:var(--ink);">✨ Alat Simulasi &amp; Reset Data</div>
  <div class="h-sub" style="font-size:12px;">Gunakan tombol berikut untuk menguji kondisi energi habis, pembersihan cache otomatis, atau mengembalikan data ke kondisi awal:</div>
  <form method="post" style="display:flex;flex-direction:column;gap:8px;">
    <button class="duo-btn red sm" style="width:100%;" type="submit" name="deplete_energy" value="1">🪫 Simulasi Energi Habis (0/5) → Isi Ulang Gratis</button>
    <button class="duo-btn blue sm" style="width:100%;" type="submit" name="cache_spike" value="1">📦 Simulasi Cache &gt; 100 MB (Uji Auto-Clean)</button>
    <button class="duo-btn white sm" style="width:100%;" type="submit" name="reset_all" value="1">↺ Reset Seluruh Data ke Kondisi Awal</button>
  </form>
</div>

<?php renderShellEnd($state, 'profile', $toast); ?>
