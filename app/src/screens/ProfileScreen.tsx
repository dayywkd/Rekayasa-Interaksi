import React, { useState } from 'react';
import { ChevronDown, ChevronUp, RotateCcw, Sparkles, Volume2, VolumeX } from 'lucide-react';
import type { AppState } from '../types';
import { CACHE_AUTO_CLEAN_LIMIT_MB } from '../state/appStore';
import { OwlMascot } from '../components/DuoAssets';

interface ProfileScreenProps {
  state: AppState;
  onCleanCache: () => void;
  onToggleSound: () => void;
  onOpenStreakPause: () => void;
  onSimulateDepleteEnergy: () => void;
  onSimulateCacheSpike: () => void;
  onResetAll: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  state,
  onCleanCache,
  onToggleSound,
  onOpenStreakPause,
  onSimulateDepleteEnergy,
  onSimulateCacheSpike,
  onResetAll
}) => {
  const [showTestTools, setShowTestTools] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="duo-card" style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
        <OwlMascot mood="happy" size={76} />
        <div>
          <div className="lbl-xs" style={{ color: 'var(--duo-blue-ink)' }}>
            Persona Pengguna Acuan (PRD v1.1)
          </div>
          <div className="h-title">Rizky Ramadhan</div>
          <div className="h-sub">Mahasiswa / Pelajar Mandiri • 21 Tahun</div>
          <div style={{ marginTop: 6, fontSize: 12.5, fontWeight: 800, color: 'var(--duo-green-ink)' }}>
            {state.xp} XP Total • {state.completedLessonIds.length} Pelajaran Selesai
          </div>
        </div>
      </div>

      <div className="free-pill">
        <span>✓ Status: Akun Gratis Aktif — Tanpa Biaya</span>
        <span>Transparan (UX-04)</span>
      </div>

      {/* UX-05: Manajemen Memori & Cache */}
      <div className="duo-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="lbl-xs" style={{ color: 'var(--ink-muted)' }}>
            Manajemen Memori &amp; Performa (UX-05)
          </span>
          <span style={{ fontSize: 12.5, fontWeight: 900, color: 'var(--duo-blue-ink)' }}>
            {state.cacheMb} MB / {CACHE_AUTO_CLEAN_LIMIT_MB} MB
          </span>
        </div>
        <div className="duo-progress" style={{ height: 11, flex: 'none' }}>
          <div
            className="duo-progress-fill"
            style={{ width: `${Math.min(100, state.cacheMb)}%`, background: 'var(--duo-blue)' }}
          />
        </div>
        <div className="h-sub">
          Pembersihan otomatis berjalan setiap ukuran aset lokal melewati 100 MB agar aplikasi
          tetap ringan pada pemakaian jangka panjang.
        </div>
        {state.lastCacheCleanupAt && (
          <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--duo-green-ink)' }}>
            ✓ Pembersihan terakhir tercatat otomatis.
          </div>
        )}
        <button className="duo-btn white sm" onClick={onCleanCache}>
          🧹 Bersihkan Cache Lokal Sekarang
        </button>
      </div>

      {/* Preferensi Suara & Streak */}
      <div className="duo-card">
        <div className="lbl-xs" style={{ color: 'var(--ink-muted)' }}>
          Preferensi Belajar &amp; Perlindungan Streak
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button className="duo-btn white sm" onClick={onToggleSound}>
            {state.soundEffectsEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
            <span>Efek Suara: {state.soundEffectsEnabled ? 'Aktif' : 'Nonaktif'}</span>
          </button>
          <button className="duo-btn blue sm" onClick={onOpenStreakPause}>
            🛡 Kelola Mode Jeda Sakit ({state.streakPaused ? 'Aktif' : 'Nonaktif'})
          </button>
        </div>
      </div>

      {/* Alat Pengujian Acceptance Criteria PRD (Collapsible) */}
      <div className="duo-card dashed">
        <button
          style={{
            background: 'none',
            border: 'none',
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            cursor: 'pointer',
            fontFamily: 'inherit'
          }}
          onClick={() => setShowTestTools((prev) => !prev)}
        >
          <span style={{ fontSize: 13, fontWeight: 900, color: 'var(--ink)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Sparkles size={16} />
            <span>Alat Simulasi Pengujian PRD (US-01 – US-05)</span>
          </span>
          {showTestTools ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>

        {showTestTools && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingTop: 6 }}>
            <div className="h-sub" style={{ fontSize: 12 }}>
              Gunakan tombol berikut saat presentasi untuk menguji skenario *Moment of Truth* dan *auto-clean cache* secara instan:
            </div>
            <button className="duo-btn red sm" style={{ width: '100%' }} onClick={onSimulateDepleteEnergy}>
              🪫 Simulasi Energi Habis (0/5) → Buka Practice to Refill (US-01)
            </button>
            <button className="duo-btn blue sm" style={{ width: '100%' }} onClick={onSimulateCacheSpike}>
              📦 Simulasi Lonjakan Cache &gt; 100 MB → Uji Auto-Clean (US-05)
            </button>
            <button className="duo-btn white sm" style={{ width: '100%' }} onClick={onResetAll}>
              <RotateCcw size={14} />
              <span>Reset Seluruh Data ke Kondisi Awal</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
