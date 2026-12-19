<?php
require_once __DIR__ . '/svg_assets.php';

function renderShellStart(array $state, string $activeTab, string $title, string $toast = ''): void
{
    $battery = (int) $state['battery'];
    $maxBattery = (int) $state['max_battery'];
    $energyClass = $battery === 0 ? 'energy-zero' : ($battery === 1 ? 'energy-low' : 'energy-ok');
    $energyColor = $battery === 0 ? '#EA2B2B' : ($battery === 1 ? '#FF9600' : '#58CC02');
    $activeMistakes = (int) $state['active_mistakes_count'];
    $dailyPct = min(100, (int) round(((int) $state['daily_xp'] / max(1, (int) $state['daily_goal_xp'])) * 100));
    $paused = (bool) $state['streak_paused'];

    $navItems = [
        ['id' => 'learn', 'label' => 'Belajar', 'href' => 'index.php', 'icon' => '🏠'],
        ['id' => 'notes', 'label' => 'Ulasan', 'href' => 'notes.php', 'icon' => '📘', 'badge' => $activeMistakes > 0 ? $activeMistakes : null],
        ['id' => 'pause', 'label' => 'Jeda', 'href' => 'pause.php', 'icon' => '🛡'],
        ['id' => 'profile', 'label' => 'Profil', 'href' => 'profile.php', 'icon' => '👤'],
    ];
    ?>
<!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= uxEsc($title) ?> — DuoFree</title>
  <link rel="stylesheet" href="assets/css/duolingo.css">
</head>
<body>
  <div class="app-shell">
    <aside class="desktop-sidebar" aria-label="Navigasi Utama">
      <div class="brand-row">
        <span class="brand-title">DuoFree</span>
        <span class="brand-tag">GRATIS</span>
      </div>
      <?php foreach ($navItems as $item): ?>
        <a class="side-nav-btn <?= $activeTab === $item['id'] ? 'active' : '' ?>" href="<?= $item['href'] ?>">
          <span><?= $item['icon'] ?></span>
          <span><?= uxEsc($item['label']) ?></span>
          <?php if (!empty($item['badge'])): ?>
            <span class="nav-count-badge"><?= (int) $item['badge'] ?></span>
          <?php endif; ?>
        </a>
      <?php endforeach; ?>
      <div style="margin-top:auto;">
        <div class="free-pill" style="font-size:11.5px;">
          <span>✓ Akun Gratis Aktif</span>
          <span>Tanpa Biaya</span>
        </div>
      </div>
    </aside>

    <header class="mobile-topbar">
      <div class="stat-pill static">
        <?= svgUkFlag(22) ?>
        <span>Inggris</span>
      </div>
      <a class="stat-pill <?= $paused ? 'shield' : 'orange' ?>" href="pause.php">
        <?= $paused ? svgShield(17) : svgFlame(17) ?>
        <span><?= $paused ? ((int) $state['streak_days'] . ' • Terjaga') : (int) $state['streak_days'] ?></span>
      </a>
      <button type="button" class="stat-pill <?= $energyClass ?>" onclick="openBatteryModal()">
        <?= svgEnergy(16, $energyColor) ?>
        <span><?= $battery ?>/<?= $maxBattery ?></span>
      </button>
    </header>

    <div class="shell-main">
      <main class="center-column">
    <?php
}

function renderShellEnd(array $state, string $activeTab, string $toast = ''): void
{
    $battery = (int) $state['battery'];
    $maxBattery = (int) $state['max_battery'];
    $energyClass = $battery === 0 ? 'energy-zero' : ($battery === 1 ? 'energy-low' : 'energy-ok');
    $energyColor = $battery === 0 ? '#EA2B2B' : ($battery === 1 ? '#FF9600' : '#58CC02');
    $activeMistakes = (int) $state['active_mistakes_count'];
    $dailyPct = min(100, (int) round(((int) $state['daily_xp'] / max(1, (int) $state['daily_goal_xp'])) * 100));
    $paused = (bool) $state['streak_paused'];

    $navItems = [
        ['id' => 'learn', 'label' => 'Belajar', 'href' => 'index.php', 'icon' => '🏠'],
        ['id' => 'notes', 'label' => 'Ulasan', 'href' => 'notes.php', 'icon' => '📘', 'badge' => $activeMistakes > 0 ? $activeMistakes : null],
        ['id' => 'pause', 'label' => 'Jeda', 'href' => 'pause.php', 'icon' => '🛡'],
        ['id' => 'profile', 'label' => 'Profil', 'href' => 'profile.php', 'icon' => '👤'],
    ];
    ?>
      </main>

      <aside class="right-rail" aria-label="Panel Status Belajar">
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <div class="stat-pill static">
            <?= svgUkFlag(22) ?>
            <span>Inggris</span>
          </div>
          <a class="stat-pill <?= $paused ? 'shield' : 'orange' ?>" href="pause.php">
            <?= $paused ? svgShield(17) : svgFlame(17) ?>
            <span><?= $paused ? ((int) $state['streak_days'] . ' • Terjaga') : ((int) $state['streak_days'] . ' Hari') ?></span>
          </a>
          <button type="button" class="stat-pill <?= $energyClass ?>" onclick="openBatteryModal()">
            <?= svgEnergy(16, $energyColor) ?>
            <span><?= $battery ?>/<?= $maxBattery ?></span>
          </button>
        </div>

        <div class="duo-card <?= $battery === 0 ? 'red' : '' ?>">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="lbl-xs">Energi Belajar</span>
            <span class="stat-pill static <?= $energyClass ?>" style="padding:2px 8px;font-size:11.5px;"><?= $battery ?>/<?= $maxBattery ?></span>
          </div>
          <div style="font-size:13px;font-weight:700;">
            <?= $battery < $maxBattery
                ? 'Regenerasi +1 energi setiap 4 jam, atau isi ulang cepat gratis sekarang.'
                : 'Energi penuh! Jika berkurang, pulihkan gratis kapan saja lewat Kuis Kilat.' ?>
          </div>
          <?php if ($battery < $maxBattery): ?>
            <a class="duo-btn green sm" style="width:100%;" href="refill.php">⚡ Latihan Pulihkan (+2 Energi)</a>
          <?php endif; ?>
        </div>

        <div class="duo-card">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="lbl-xs" style="color:var(--ink-muted);">Target XP Harian</span>
            <span style="font-size:13px;font-weight:900;color:#D97706;"><?= (int) $state['daily_xp'] ?> / <?= (int) $state['daily_goal_xp'] ?> XP</span>
          </div>
          <div class="duo-progress" style="height:12px;flex:none;">
            <div class="duo-progress-fill" style="width:<?= $dailyPct ?>%;background:var(--duo-yellow);"></div>
          </div>
          <div class="h-sub" style="font-size:12px;">
            Total XP Terkumpul: <b><?= (int) $state['xp'] ?> XP</b> • Belajar nyaman tanpa pop-up iklan.
          </div>
        </div>

        <div class="duo-card blue">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="lbl-xs">Ulasan Kesalahan</span>
            <span class="stat-pill static blue" style="padding:2px 8px;font-size:11px;"><?= $activeMistakes ?> Aktif</span>
          </div>
          <div style="font-size:12.5px;font-weight:700;">
            <?= $activeMistakes === 0 ? 'Belum ada catatan kesalahan aktif.' : ($activeMistakes . ' catatan kesalahan siap ditinjau ulang.') ?>
          </div>
          <a class="duo-btn white sm" href="notes.php">📘 Buka Daftar Ulasan</a>
        </div>
      </aside>
    </div>

    <nav class="mobile-bottom-nav" aria-label="Menu Bawah">
      <?php foreach ($navItems as $item): ?>
        <a class="mobile-nav-btn <?= $activeTab === $item['id'] ? 'active' : '' ?>" href="<?= $item['href'] ?>">
          <span><?= $item['icon'] ?></span>
          <span><?= uxEsc($item['label']) ?></span>
          <?php if (!empty($item['badge'])): ?>
            <span class="nav-count-badge"><?= (int) $item['badge'] ?></span>
          <?php endif; ?>
        </a>
      <?php endforeach; ?>
    </nav>
  </div>

  <?php if ($toast !== ''): ?>
    <div class="toast-banner" role="status"><?= uxEsc($toast) ?></div>
  <?php endif; ?>

  <div id="battery-modal" class="modal-overlay" style="display:none;" onclick="closeBatteryModal()">
    <div class="modal-card" onclick="event.stopPropagation()">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span class="h-title">Informasi Energi Belajar</span>
        <button type="button" class="duo-btn white sm" onclick="closeBatteryModal()">✕</button>
      </div>
      <div class="h-sub">
        Kuota saat ini: <b><?= $battery ?>/<?= $maxBattery ?> Energi</b>.<br>
        <?= $battery < $maxBattery
            ? 'Kamu dapat mengisi ulang gratis (+2 energi) lewat Kuis Kilat tanpa menunggu lama.'
            : 'Kuota energi kamu sudah penuh (5/5). Jika nanti berkurang atau habis, kamu selalu bisa mengisi ulang gratis lewat Kuis Kilat (3 soal).' ?>
      </div>
      <?php if ($battery < $maxBattery): ?>
        <a class="duo-btn green" href="refill.php">⚡ Isi Ulang Instan via Kuis Kilat (+2)</a>
      <?php endif; ?>
    </div>
  </div>

  <script src="assets/js/ux.js"></script>
</body>
</html>
    <?php
}
