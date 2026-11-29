import React, { useState } from 'react';
import type { AppState } from '../types';
import { addDaysIso, formatIndonesianDate } from '../state/appStore';
import { OwlMascot } from '../components/DuoAssets';

interface StreakPauseScreenProps {
  state: AppState;
  onActivatePause: (days: 1 | 2 | 3, reason: string) => void;
  onDeactivatePause: () => void;
  onGoHome: () => void;
}

const REASONS = [
  'Sedang sakit / pemulihan kesehatan',
  'Ujian / tugas mendadak',
  'Urusan keluarga / darurat lainnya'
];

export const StreakPauseScreen: React.FC<StreakPauseScreenProps> = ({
  state,
  onActivatePause,
  onDeactivatePause,
  onGoHome
}) => {
  const [days, setDays] = useState<1 | 2 | 3>(state.pauseDays);
  const [reason, setReason] = useState<string>(state.pauseReason);

  const previewDate = formatIndonesianDate(addDaysIso(days));

  if (state.streakPaused) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div
          className="duo-card blue"
          style={{ alignItems: 'center', textAlign: 'center', padding: 24, gap: 12 }}
        >
          <OwlMascot mood="shield" size={90} />
          <div className="h-title" style={{ color: 'var(--duo-blue-ink)', fontSize: 20 }}>
            Streak Terjaga — Mode Jeda Aktif
          </div>
          <div style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 1.5 }}>
            Istirahatlah dengan tenang. Rekor <b>{state.streakDays} Hari</b> aman terlindungi
            selama <b>{state.pauseDays} hari</b> (hingga{' '}
            <b>{formatIndonesianDate(state.pauseUntilIso)}</b>).
          </div>
          <span className="stat-pill static shield">Status Ikon: 🔥 → 🛡 Terjaga (Menenangkan)</span>
        </div>

        <div className="duo-card">
          <div className="lbl-xs" style={{ color: 'var(--ink-muted)' }}>
            Ringkasan Perlindungan Streak (UX-03)
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, fontWeight: 700 }}>
            <span>Rekor Saat Ini:</span>
            <b>{state.streakDays} Hari (Dibekukan Aman)</b>
          </div>
          <div style={{ height: 1, background: 'var(--line)' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, fontWeight: 700 }}>
            <span>Alasan:</span>
            <b>{state.pauseReason}</b>
          </div>
          <div style={{ height: 1, background: 'var(--line)' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, fontWeight: 700 }}>
            <span>Notifikasi Harian:</span>
            <b>Dijeda otomatis</b>
          </div>
        </div>

        <button className="duo-btn green" onClick={onGoHome}>
          🏠 Kembali ke Beranda
        </button>
        <button className="duo-btn ghost" onClick={onDeactivatePause}>
          Saya Sudah Sehat — Akhiri Mode Jeda
        </button>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="duo-card blue" style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
        <OwlMascot mood="shield" size={76} />
        <div>
          <div className="h-title" style={{ color: 'var(--duo-blue-ink)' }}>
            Mode Jeda Darurat / Sakit
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.45, marginTop: 4 }}>
            Sedang sakit atau ada kondisi darurat? Aktifkan jeda agar rekor{' '}
            <b>{state.streakDays} Hari</b> kamu tetap terlindungi tanpa tekanan belajar paksa.
          </div>
        </div>
      </div>

      <div className="duo-card">
        <div className="lbl-xs" style={{ color: 'var(--ink-muted)' }}>
          Pilih Durasi Perlindungan (Maks. 3 Hari — US-03)
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {([1, 2, 3] as const).map((d) => (
            <button
              key={d}
              className={`duo-btn sm ${days === d ? 'blue' : 'white'}`}
              style={{ width: '100%', padding: '10px 8px' }}
              onClick={() => setDays(d)}
            >
              {days === d ? '✓ ' : ''}
              {d} Hari
            </button>
          ))}
        </div>
        <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', fontWeight: 700 }}>
          Rekor streak dibekukan aman hingga <b>{previewDate}</b> tanpa mereset angka hari.
        </div>
      </div>

      <div className="duo-card">
        <div className="lbl-xs" style={{ color: 'var(--ink-muted)' }}>
          Alasan Kondisi (Opsional)
        </div>
        {REASONS.map((r, idx) => (
          <button
            key={r}
            className={`opt-card ${reason === r ? 'selected' : ''}`}
            style={{ padding: '11px 13px', fontSize: 13.5 }}
            onClick={() => setReason(r)}
          >
            <span className="opt-num">{idx + 1}</span>
            <span>{r}</span>
          </button>
        ))}
      </div>

      <button className="duo-btn blue" onClick={() => onActivatePause(days, reason)}>
        🛡 Aktifkan Mode Jeda Sakit ({days} Hari)
      </button>
    </div>
  );
};
