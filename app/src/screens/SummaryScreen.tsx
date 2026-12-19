import React from 'react';
import type { AppState } from '../types';
import { OwlMascot } from '../components/DuoAssets';

interface SummaryScreenProps {
  state: AppState;
  onDismissPromo: () => void;
  onOpenStreakPause: () => void;
  onGoHome: () => void;
}

export const SummaryScreen: React.FC<SummaryScreenProps> = ({
  state,
  onDismissPromo,
  onOpenStreakPause,
  onGoHome
}) => {
  const summary = state.lastSummary;
  if (!summary) return null;

  return (
    <div className="session-page">
      <header className="session-topbar" style={{ borderBottom: '2px solid var(--line)' }}>
        <span className="h-title" style={{ flex: 1 }}>
          Pelajaran Selesai!
        </span>
        <span className="stat-pill static energy-ok">Tuntas ✓</span>
      </header>

      <main className="session-body">
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 8 }}>
          <OwlMascot mood="happy" size={88} />
          <div className="h-title" style={{ color: 'var(--duo-green-ink)', fontSize: 22 }}>
            {summary.lessonTitle} Tuntas!
          </div>
          <div className="h-sub">
            Selamat! Kamu telah menyelesaikan {summary.unitTitle} dengan alur belajar terstruktur.
          </div>
        </div>

        <div className="stat-grid">
          <div className="stat-box" style={{ borderColor: 'var(--duo-yellow)' }}>
            <div className="stat-box-head" style={{ background: 'var(--duo-yellow)', color: '#78350F' }}>
              XP Sesi
            </div>
            <div className="stat-box-val" style={{ color: '#B45309' }}>
              +{summary.xpEarned}
            </div>
          </div>

          <div className="stat-box" style={{ borderColor: 'var(--duo-green)' }}>
            <div className="stat-box-head" style={{ background: 'var(--duo-green)' }}>
              Akurasi
            </div>
            <div className="stat-box-val" style={{ color: 'var(--duo-green-ink)' }}>
              {summary.accuracyPct}%
            </div>
          </div>

          <div
            className="stat-box"
            style={{ borderColor: state.streakPaused ? 'var(--duo-blue)' : 'var(--duo-orange)' }}
          >
            <div
              className="stat-box-head"
              style={{ background: state.streakPaused ? 'var(--duo-blue)' : 'var(--duo-orange)' }}
            >
              Streak
            </div>
            <div
              className="stat-box-val"
              style={{ color: state.streakPaused ? 'var(--duo-blue-ink)' : '#EA7C00' }}
            >
              {summary.streakAfter} Hari
            </div>
          </div>
        </div>

        <div className="duo-card">
          <div className="lbl-xs" style={{ color: 'var(--ink-muted)' }}>
            Ringkasan Progres Sesi
          </div>
          <div style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 1.5 }}>
            • Pelajaran diselesaikan: <b>{summary.lessonTitle}</b> ({summary.unitTitle})
            <br />• Catatan kesalahan baru sesi ini: <b>{summary.mistakesInSession}</b> (tersimpan di daftar Ulasan).
          </div>
        </div>

        {/* UX-04 / US-04: Maksimal 1x di akhir sesi dengan tombol tutup (X) terlihat sejak 0 ms */}
        {!state.promoDismissedThisSession ? (
          <div className="duo-card super" style={{ gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <span
                style={{
                  fontSize: 10.5,
                  fontWeight: 900,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  background: 'rgba(255,255,255,0.22)',
                  padding: '3px 10px',
                  borderRadius: 999
                }}
              >
                Info Opsional (Maks. 1× Akhir Sesi)
              </span>
              <button
                style={{
                  background: '#FFFFFF',
                  color: '#4C1D95',
                  border: 'none',
                  borderRadius: 9,
                  padding: '4px 11px',
                  fontSize: 12,
                  fontWeight: 900,
                  cursor: 'pointer',
                  fontFamily: 'inherit'
                }}
                onClick={onDismissPromo}
              >
                ✕ Tutup
              </button>
            </div>
            <div style={{ fontSize: 15.5, fontWeight: 900 }}>
              Super Duolingo: Energi Tanpa Batas
            </div>
            <div style={{ fontSize: 12.5, opacity: 0.94, fontWeight: 600 }}>
              Opsional sepenuhnya. Tidak ada penagihan otomatis — akun gratis tetap aktif penuh setiap hari.
            </div>
          </div>
        ) : (
          <div className="duo-card" style={{ background: '#F8FAFC', padding: '10px 14px' }}>
            <span style={{ fontSize: 12.5, color: 'var(--ink-muted)', fontWeight: 700 }}>
              ✓ Penawaran opsional telah ditutup. Pengalaman belajar tetap tenang.
            </span>
          </div>
        )}

        <div className="free-pill">
          <span>✓ Akun Gratis Aktif — Tanpa Biaya</span>
        </div>
      </main>

      <footer className="session-footer">
        <div className="session-footer-inner">
          <button className="duo-btn blue" onClick={onOpenStreakPause}>
            🛡 Atur Mode Jeda Streak
          </button>
          <button className="duo-btn green" onClick={onGoHome}>
            🏠 Kembali ke Beranda
          </button>
        </div>
      </footer>
    </div>
  );
};
