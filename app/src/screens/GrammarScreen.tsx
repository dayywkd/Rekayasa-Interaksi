import React, { useState } from 'react';
import { ArrowLeft, Volume2 } from 'lucide-react';
import type { GrammarNote } from '../types';
import { isSpeechAvailable, speakEnglish } from '../utils/audio';
import { OwlMascot } from '../components/DuoAssets';

interface GrammarScreenProps {
  note: GrammarNote;
  origin: 'home' | 'lesson';
  activeQuestionNumber?: number;
  totalQuestions?: number;
  soundEnabled: boolean;
  onBack: () => void;
  onStartPractice: () => void;
}

export const GrammarScreen: React.FC<GrammarScreenProps> = ({
  note,
  origin,
  activeQuestionNumber,
  totalQuestions,
  soundEnabled,
  onBack,
  onStartPractice
}) => {
  const [playingIdx, setPlayingIdx] = useState<number | null>(null);
  const audioReady = isSpeechAvailable();

  const handleSpeak = (idx: number, sentence: string) => {
    setPlayingIdx(idx);
    speakEnglish(sentence, 'normal', soundEnabled, () => setPlayingIdx(null));
  };

  return (
    <div className="session-page">
      <header className="session-topbar" style={{ borderBottom: '2px solid var(--line)' }}>
        <button className="duo-btn white sm" onClick={onBack}>
          <ArrowLeft size={16} />
          <span>Kembali</span>
        </button>
        <div style={{ flex: 1, textAlign: 'center', fontSize: 15, fontWeight: 900 }}>
          Catatan Tata Bahasa
        </div>
        <span className="stat-pill static blue" style={{ fontSize: 11.5 }}>
          {note.unitTitle}
        </span>
      </header>

      <main className="session-body">
        <div className="duo-card blue" style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <OwlMascot mood="glasses" size={74} />
          <div>
            <div className="lbl-xs">{note.conceptTitle}</div>
            <div style={{ fontSize: 17, fontWeight: 900, color: '#0B557A', marginTop: 2 }}>
              {note.coreFormula}
            </div>
            <div style={{ fontSize: 12.5, fontWeight: 700, marginTop: 4 }}>
              {note.conceptDescription}
            </div>
          </div>
        </div>

        <div className="duo-card">
          <div className="lbl-xs" style={{ color: 'var(--ink-muted)' }}>
            Aturan Perubahan Kata Kerja (Perbandingan 2 Kolom)
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10 }}>
            {note.ruleCards.map((rc) => {
              const isGreen = rc.tone === 'green';
              return (
                <div
                  key={rc.groupLabel}
                  style={{
                    background: isGreen ? '#F0FCE4' : '#DDF4FF',
                    border: `2px solid ${isGreen ? '#BCEF8E' : '#99DEFF'}`,
                    borderRadius: 14,
                    padding: 12
                  }}
                >
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 900,
                      color: isGreen ? '#3D8B00' : '#1485BD'
                    }}
                  >
                    {rc.groupLabel}
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 900, marginTop: 4 }}>{rc.formula}</div>
                  <div style={{ fontSize: 12.5, color: '#4B5563', marginTop: 4, fontStyle: 'italic' }}>
                    {rc.example}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="duo-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="lbl-xs" style={{ color: 'var(--ink-muted)' }}>
              Contoh Kalimat &amp; Pelafalan Audio (UX-05)
            </span>
            <span className="stat-pill static energy-ok" style={{ fontSize: 11, padding: '3px 9px' }}>
              ● {audioReady ? 'Audio siap' : 'Mode simulasi suara'}
            </span>
          </div>

          {note.examples.map((ex, idx) => (
            <div
              key={ex.en}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 12,
                padding: '10px 12px',
                background: '#F8FAFC',
                border: '2px solid var(--line)',
                borderRadius: 14
              }}
            >
              <div>
                <div style={{ fontSize: 14, fontWeight: 800 }}>"{ex.en}"</div>
                <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', fontWeight: 600 }}>
                  {ex.id}
                </div>
              </div>
              <button className="duo-btn blue sm" onClick={() => handleSpeak(idx, ex.en)}>
                <Volume2 size={16} />
                <span>{playingIdx === idx ? 'Memutar...' : 'Putar'}</span>
              </button>
            </div>
          ))}
        </div>

        <div className="duo-card yellow">
          <div className="lbl-xs">💡 Tips Anti-Keliru</div>
          <div style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.45 }}>{note.tip}</div>
        </div>
      </main>

      <footer className="session-footer">
        <div className="session-footer-inner">
          {origin === 'lesson' ? (
            <button className="duo-btn blue" onClick={onBack}>
              ← Kembali ke Soal {activeQuestionNumber}/{totalQuestions} (Progres Aman)
            </button>
          ) : (
            <button className="duo-btn green" onClick={onStartPractice}>
              ✓ Saya Paham — Mulai Latihan
            </button>
          )}
        </div>
      </footer>
    </div>
  );
};
