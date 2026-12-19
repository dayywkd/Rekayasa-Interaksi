import React, { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { REFILL_QUESTION_POOL } from '../data/curriculum';
import type { AppState } from '../types';
import { formatHMS } from '../state/appStore';
import { playTone } from '../utils/audio';
import { EnergySvg, OwlMascot } from '../components/DuoAssets';

interface RefillScreenProps {
  state: AppState;
  nowMs: number;
  initialMode?: 'empty' | 'quiz';
  onCompleteRefill: () => void;
  onResumeLesson: () => void;
  onGoHome: () => void;
  onOpenSuperInfo: () => void;
}

export const RefillScreen: React.FC<RefillScreenProps> = ({
  state,
  nowMs,
  initialMode = 'empty',
  onCompleteRefill,
  onResumeLesson,
  onGoHome,
  onOpenSuperInfo
}) => {
  const [phase, setPhase] = useState<'empty' | 'quiz' | 'done'>(
    state.battery > 0 && initialMode === 'quiz' ? 'quiz' : state.battery === 0 ? 'empty' : initialMode
  );
  const [quizOffset] = useState<number>(() => Math.floor(Math.random() * REFILL_QUESTION_POOL.length));
  const [rIndex, setRIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<'idle' | 'ok' | 'fix'>('idle');

  const quizQuestions = useMemo(() => {
    return [0, 1, 2].map(
      (i) => REFILL_QUESTION_POOL[(quizOffset + i) % REFILL_QUESTION_POOL.length]
    );
  }, [quizOffset]);

  const remainingMs = state.nextBatteryAt ? Math.max(0, state.nextBatteryAt - nowMs) : 0;
  const hasSavedLesson = Boolean(state.activeLessonContext);
  const savedQuestionNum = (state.activeLessonContext?.qIndex ?? 0) + 1;

  if (phase === 'empty') {
    return (
      <div className="session-page">
        <header className="session-topbar" style={{ borderBottom: '2px solid var(--line)' }}>
          <button className="stat-pill" onClick={onGoHome} title="Kembali ke Beranda" aria-label="Batal dan kembali ke beranda">
            <X size={18} strokeWidth={2.8} />
          </button>
          <span className="h-title" style={{ flex: 1 }}>
            Energi Belajar Habis
          </span>
          <span className="stat-pill static energy-zero">
            <EnergySvg size={16} color="#EA2B2B" />
            <span>
              {state.battery}/{state.maxBattery}
            </span>
          </span>
        </header>

        <main className="session-body">
          <div className="duo-card red" style={{ alignItems: 'center', textAlign: 'center', padding: 22 }}>
            <OwlMascot mood="sad" size={86} />
            <div className="h-title" style={{ color: '#991B1B' }}>
              Kuota Energi Kamu {state.battery}/{state.maxBattery}
            </div>
            <div style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 1.45 }}>
              Tenang!{' '}
              <b>
                {hasSavedLesson
                  ? `Progres Soal ${savedQuestionNum} tersimpan aman.`
                  : 'Progres belajar kamu tersimpan aman.'}
              </b>{' '}
              Pulihkan energi gratis sekarang tanpa perlu menunggu berjam-jam.
            </div>
            <div
              style={{
                background: '#FFFFFF',
                border: '1.5px solid #FFB3B5',
                borderRadius: 12,
                padding: '9px 14px',
                fontSize: 13,
                fontWeight: 800,
                width: '100%'
              }}
            >
              ⏱ Regenerasi otomatis 1 energi dalam: <b>{formatHMS(remainingMs)}</b>
            </div>
          </div>

          <div className="duo-card" style={{ gap: 12 }}>
            <div className="lbl-xs" style={{ color: 'var(--ink-muted)' }}>
              Pilihan Lanjut Belajar (Gratis &amp; Instan)
            </div>
            <button
              className="duo-btn green"
              onClick={() => {
                setPhase('quiz');
                setRIndex(0);
                setSelected(null);
                setFeedback('idle');
              }}
            >
              ⚡ Latihan Pulihkan Energi (+2)
            </button>
            <div className="h-sub" style={{ textAlign: 'center', fontSize: 12.5 }}>
              Selesaikan 3 soal ulasan singkat (±45 detik) untuk langsung mendapatkan +2 unit energi.
            </div>
            <button className="duo-btn white" onClick={onOpenSuperInfo}>
              ★ Info Super Duolingo (Opsional)
            </button>
            <button className="duo-btn ghost" onClick={onGoHome}>
              ← Kembali ke Beranda
            </button>
          </div>

          <div className="free-pill" style={{ marginTop: 'auto' }}>
            <span>✓ Tanpa tagihan tersembunyi • Tetap gratis penuh</span>
          </div>
        </main>
      </div>
    );
  }

  if (phase === 'quiz') {
    const rq = quizQuestions[rIndex];
    const pct = Math.round(((rIndex + 1) / quizQuestions.length) * 100);

    const handleCheck = () => {
      if (selected === null) return;
      const isOk = selected === rq.correctIndex;
      playTone(isOk ? 'correct' : 'tap', state.soundEffectsEnabled);
      setFeedback(isOk ? 'ok' : 'fix');
    };

    const handleNext = () => {
      if (rIndex < quizQuestions.length - 1) {
        setRIndex((prev) => prev + 1);
        setSelected(null);
        setFeedback('idle');
      } else {
        playTone('complete', state.soundEffectsEnabled);
        onCompleteRefill();
        setPhase('done');
      }
    };

    return (
      <div className="session-page">
        <header className="session-topbar">
          <button
            className="stat-pill"
            onClick={onGoHome}
            title="Batalkan Kuis Pemulihan"
            aria-label="Batalkan kuis pemulihan energi"
          >
            <X size={18} strokeWidth={2.8} />
          </button>
          <span style={{ fontSize: 14, fontWeight: 900, color: 'var(--duo-green-ink)' }}>
            ⚡ Pemulihan Energi
          </span>
          <div className="duo-progress">
            <div className="duo-progress-fill" style={{ width: `${pct}%` }} />
          </div>
          <span className="stat-pill static energy-ok">
            {rIndex + 1}/{quizQuestions.length}
          </span>
        </header>

        <main className="session-body">
          <div className="lbl-xs" style={{ color: 'var(--ink-muted)' }}>
            Kuis Kilat Ulasan ({rIndex + 1} dari 3) • Tanpa Penalti Energi
          </div>
          <h1 className="h-title" style={{ fontSize: 20 }}>
            {rq.prompt}
          </h1>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {rq.options.map((opt, idx) => {
              let cls = 'opt-card';
              if (feedback !== 'idle') {
                if (idx === rq.correctIndex) cls += ' correct';
                else if (idx === selected) cls += ' wrong';
              } else if (idx === selected) {
                cls += ' selected';
              }
              return (
                <button
                  key={opt}
                  className={cls}
                  disabled={feedback !== 'idle'}
                  onClick={() => setSelected(idx)}
                >
                  <span className="opt-num">{idx + 1}</span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
        </main>

        <footer className={`session-footer ${feedback === 'ok' ? 'ok' : feedback === 'fix' ? 'warn' : ''}`}>
          <div className="session-footer-inner">
            {feedback === 'ok' && (
              <div style={{ fontSize: 15, fontWeight: 900, color: 'var(--duo-green-ink)' }}>
                ✓ Tepat sekali!
              </div>
            )}
            {feedback === 'fix' && (
              <div style={{ fontSize: 13.5, fontWeight: 800, color: '#854D0E' }}>
                Jawaban tepat: "{rq.options[rq.correctIndex]}". Di kuis pemulihan ini energi tidak dikurangi!
              </div>
            )}

            {feedback === 'idle' ? (
              <button className="duo-btn green" disabled={selected === null} onClick={handleCheck}>
                Periksa
              </button>
            ) : (
              <button className="duo-btn green" onClick={handleNext}>
                {rIndex === quizQuestions.length - 1 ? 'Klaim +2 Energi ⚡' : 'Lanjut'}
              </button>
            )}
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="session-page">
      <header className="session-topbar" style={{ borderBottom: '2px solid var(--line)' }}>
        <span className="h-title" style={{ flex: 1 }}>
          Energi Pulih!
        </span>
        <span className="stat-pill static energy-ok">
          <EnergySvg size={16} color="#58CC02" />
          <span>
            {state.battery}/{state.maxBattery}
          </span>
        </span>
      </header>

      <main className="session-body">
        <div className="duo-card green" style={{ alignItems: 'center', textAlign: 'center', padding: 26, gap: 12 }}>
          <OwlMascot mood="happy" size={88} />
          <div className="h-title" style={{ color: 'var(--duo-green-ink)', fontSize: 22 }}>
            +2 Energi Berhasil Terisi!
          </div>
          <span className="stat-pill static energy-ok">
            Status Baru: ⚡ {state.battery}/{state.maxBattery} Energi
          </span>
          <div style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 1.45 }}>
            Momentum belajar tetap terjaga tanpa menunggu berjam-jam. Kamu siap melanjutkan sesi!
          </div>
        </div>

        {hasSavedLesson && (
          <div className="duo-card dashed">
            <div className="lbl-xs" style={{ color: 'var(--ink-muted)' }}>
              Konteks Sesi Tersimpan
            </div>
            <div style={{ fontSize: 13.5, fontWeight: 700 }}>
              Melanjutkan tepat ke <b>Soal {savedQuestionNum}</b> tanpa mengulang dari awal.
            </div>
          </div>
        )}
      </main>

      <footer className="session-footer">
        <div className="session-footer-inner">
          {hasSavedLesson ? (
            <button className="duo-btn green" onClick={onResumeLesson}>
              ▶ Lanjutkan Soal {savedQuestionNum}
            </button>
          ) : (
            <button className="duo-btn green" onClick={onGoHome}>
              🏠 Kembali ke Beranda
            </button>
          )}
        </div>
      </footer>
    </div>
  );
};
