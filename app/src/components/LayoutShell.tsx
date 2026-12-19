import React from 'react';
import { BookOpen, Home, Shield, User } from 'lucide-react';
import type { AppState, NavTab } from '../types';
import { formatHMS } from '../state/appStore';
import { EnergySvg, FlameSvg, ShieldSvg, UkFlagSvg } from './DuoAssets';

interface LayoutShellProps {
  state: AppState;
  activeTab: NavTab;
  nowMs: number;
  onSelectTab: (tab: NavTab) => void;
  onOpenBatteryModal: () => void;
  onGoRefill: () => void;
  children: React.ReactNode;
}

export const LayoutShell: React.FC<LayoutShellProps> = ({
  state,
  activeTab,
  nowMs,
  onSelectTab,
  onOpenBatteryModal,
  onGoRefill,
  children
}) => {
  const remainingMs = state.nextBatteryAt ? Math.max(0, state.nextBatteryAt - nowMs) : 0;
  const energyClass =
    state.battery === 0 ? 'energy-zero' : state.battery === 1 ? 'energy-low' : 'energy-ok';
  const energyColor =
    state.battery === 0 ? '#EA2B2B' : state.battery === 1 ? '#FF9600' : '#58CC02';

  const activeMistakeCount = state.mistakes.filter((m) => !m.mastered).length;
  const dailyPct = Math.min(100, Math.round((state.dailyXp / state.dailyGoalXp) * 100));

  const navItems: { id: NavTab; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'learn', label: 'Belajar', icon: <Home size={20} strokeWidth={2.5} /> },
    {
      id: 'notes',
      label: 'Ulasan',
      icon: <BookOpen size={20} strokeWidth={2.5} />,
      badge: activeMistakeCount > 0 ? activeMistakeCount : undefined
    },
    { id: 'pause', label: 'Jeda', icon: <Shield size={20} strokeWidth={2.5} /> },
    { id: 'profile', label: 'Profil', icon: <User size={20} strokeWidth={2.5} /> }
  ];

  return (
    <div className="app-shell">
      {/* DESKTOP SIDEBAR */}
      <aside className="desktop-sidebar" aria-label="Navigasi Utama">
        <div className="brand-row">
          <span className="brand-title">DuoFree</span>
          <span className="brand-tag">GRATIS</span>
        </div>

        {navItems.map((item) => (
          <button
            key={item.id}
            className={`side-nav-btn ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => onSelectTab(item.id)}
          >
            {item.icon}
            <span>{item.label}</span>
            {item.badge !== undefined && <span className="nav-count-badge">{item.badge}</span>}
          </button>
        ))}

        <div style={{ marginTop: 'auto' }}>
          <div className="free-pill" style={{ fontSize: 11.5 }}>
            <span>✓ Akun Gratis Aktif</span>
            <span>Tanpa Biaya</span>
          </div>
        </div>
      </aside>

      {/* MOBILE TOP HEADER */}
      <header className="mobile-topbar">
        <div className="stat-pill static">
          <UkFlagSvg width={22} />
          <span>Inggris</span>
        </div>

        <button
          className={`stat-pill ${state.streakPaused ? 'shield' : 'orange'}`}
          onClick={() => onSelectTab('pause')}
          title="Kelola Mode Jeda Streak"
        >
          {state.streakPaused ? <ShieldSvg size={17} /> : <FlameSvg size={17} />}
          <span>{state.streakPaused ? `${state.streakDays} • Terjaga` : state.streakDays}</span>
        </button>

        <button
          className={`stat-pill ${energyClass}`}
          onClick={onOpenBatteryModal}
          title="Info Kuota Energi Belajar"
        >
          <EnergySvg size={16} color={energyColor} />
          <span>
            {state.battery}/{state.maxBattery}
          </span>
          {state.battery < state.maxBattery && (
            <span style={{ fontSize: 11, opacity: 0.85 }}>{formatHMS(remainingMs)}</span>
          )}
        </button>
      </header>

      {/* MAIN CONTENT + DESKTOP RIGHT RAIL */}
      <div className="shell-main">
        <main className="center-column">{children}</main>

        <aside className="right-rail" aria-label="Panel Status Belajar">
          {/* Top Stats Strip */}
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
            <div className="stat-pill static">
              <UkFlagSvg width={22} />
              <span>Inggris</span>
            </div>

            <button
              className={`stat-pill ${state.streakPaused ? 'shield' : 'orange'}`}
              onClick={() => onSelectTab('pause')}
            >
              {state.streakPaused ? <ShieldSvg size={17} /> : <FlameSvg size={17} />}
              <span>{state.streakPaused ? `${state.streakDays} • Terjaga` : `${state.streakDays} Hari`}</span>
            </button>

            <button className={`stat-pill ${energyClass}`} onClick={onOpenBatteryModal}>
              <EnergySvg size={16} color={energyColor} />
              <span>
                {state.battery}/{state.maxBattery}
              </span>
            </button>
          </div>

          {/* Energy & Instant Refill Card */}
          <div className={`duo-card ${state.battery === 0 ? 'red' : ''}`}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="lbl-xs">Energi Belajar</span>
              <span className={`stat-pill static ${energyClass}`} style={{ padding: '2px 8px', fontSize: 11.5 }}>
                {state.battery}/{state.maxBattery}
              </span>
            </div>
            <div style={{ fontSize: 13, fontWeight: 700 }}>
              {state.battery < state.maxBattery
                ? `Regenerasi +1 energi dalam ${formatHMS(remainingMs)}`
                : 'Energi penuh! Jika berkurang, pulihkan gratis kapan saja lewat Kuis Kilat.'}
            </div>
            {state.battery < state.maxBattery && (
              <button className="duo-btn green sm" style={{ width: '100%' }} onClick={onGoRefill}>
                ⚡ Latihan Pulihkan (+2 Energi)
              </button>
            )}
          </div>

          {/* Daily XP Goal */}
          <div className="duo-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="lbl-xs" style={{ color: 'var(--ink-muted)' }}>
                Target XP Harian
              </span>
              <span style={{ fontSize: 13, fontWeight: 900, color: '#D97706' }}>
                {state.dailyXp} / {state.dailyGoalXp} XP
              </span>
            </div>
            <div className="duo-progress" style={{ height: 12, flex: 'none' }}>
              <div
                className="duo-progress-fill"
                style={{ width: `${dailyPct}%`, background: 'var(--duo-yellow)' }}
              />
            </div>
            <div className="h-sub" style={{ fontSize: 12 }}>
              Total XP Terkumpul: <b>{state.xp} XP</b> • Belajar nyaman tanpa pop-up iklan.
            </div>
          </div>

          {/* Quick Review Summary */}
          <div className="duo-card blue">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="lbl-xs">Ulasan Kesalahan</span>
              <span className="stat-pill static blue" style={{ padding: '2px 8px', fontSize: 11 }}>
                {activeMistakeCount} Aktif
              </span>
            </div>
            <div style={{ fontSize: 12.5, fontWeight: 700 }}>
              {activeMistakeCount === 0
                ? 'Belum ada catatan kesalahan aktif.'
                : `${activeMistakeCount} catatan kesalahan siap ditinjau ulang.`}
            </div>
            <button className="duo-btn white sm" onClick={() => onSelectTab('notes')}>
              📘 Buka Daftar Ulasan
            </button>
          </div>
        </aside>
      </div>

      {/* MOBILE BOTTOM NAV */}
      <nav className="mobile-bottom-nav" aria-label="Menu Bawah">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`mobile-nav-btn ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => onSelectTab(item.id)}
          >
            {item.icon}
            <span>{item.label}</span>
            {item.badge !== undefined && <span className="nav-count-badge">{item.badge}</span>}
          </button>
        ))}
      </nav>
    </div>
  );
};
