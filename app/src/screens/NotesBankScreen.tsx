import React from 'react';
import { BookOpen, CheckCircle2, Play, Trash2 } from 'lucide-react';
import type { AppState } from '../types';
import { OwlMascot } from '../components/DuoAssets';

interface NotesBankScreenProps {
  state: AppState;
  onStartPrimaryLesson: () => void;
  onOpenGrammar: (unitId: string) => void;
  onToggleMastered: (mistakeId: string) => void;
  onClearMistakes: () => void;
}

export const NotesBankScreen: React.FC<NotesBankScreenProps> = ({
  state,
  onStartPrimaryLesson,
  onOpenGrammar,
  onToggleMastered,
  onClearMistakes
}) => {
  if (state.mistakes.length === 0) {
    return (
      <div
        className="duo-card dashed"
        style={{ alignItems: 'center', textAlign: 'center', padding: '32px 20px', gap: 14 }}
      >
        <OwlMascot mood="search" size={92} />
        <div className="h-title">Belum Ada Kesalahan Tercatat</div>
        <div className="h-sub" style={{ maxWidth: 420 }}>
          Bagus! Kamu belum memiliki riwayat kesalahan di Unit aktif. Setiap jawaban keliru saat
          latihan akan otomatis tersimpan di sini lengkap dengan pembahasan tata bahasanya.
        </div>
        <div style={{ width: '100%', maxWidth: 360, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button className="duo-btn green" onClick={onStartPrimaryLesson}>
            <Play size={16} fill="#FFFFFF" />
            <span>Mulai Pelajaran Sekarang</span>
          </button>
          <button className="duo-btn white" onClick={() => onOpenGrammar('unit-2')}>
            <BookOpen size={16} />
            <span>Baca Catatan Tata Bahasa</span>
          </button>
        </div>
      </div>
    );
  }

  const activeMistakeCount = state.mistakes.filter((m) => !m.mastered).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="duo-card blue">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
          <div>
            <div className="lbl-xs">Ulasan Kesalahan</div>
            <div className="h-title" style={{ color: '#0B557A', marginTop: 2 }}>
              {activeMistakeCount > 0
                ? `${activeMistakeCount} Catatan Perlu Ditinjau (${state.mistakes.length} Total)`
                : `Semua ${state.mistakes.length} Catatan Sudah Dipahami ✓`}
            </div>
          </div>
          <button className="duo-btn white sm" onClick={onClearMistakes} title="Bersihkan seluruh daftar ulasan">
            <Trash2 size={14} />
            <span>Kosongkan</span>
          </button>
        </div>
        <div style={{ fontSize: 12.5, fontWeight: 700 }}>
          Pelajari kembali pola kalimat yang sempat keliru agar tidak berulang pada sesi berikutnya.
        </div>
      </div>

      {state.mistakes.map((m, idx) => (
        <div
          key={m.id}
          className="duo-card"
          style={{ opacity: m.mastered ? 0.72 : 1, borderColor: m.mastered ? '#A5EC78' : undefined }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <span className="lbl-xs" style={{ color: 'var(--ink-muted)' }}>
              Catatan #{idx + 1} • {m.unitTitle}
            </span>
            <span className="stat-pill static energy-ok" style={{ padding: '3px 9px', fontSize: 11.5 }}>
              ✓ Benar: {m.correctAnswer}
            </span>
          </div>

          <div style={{ fontSize: 14.5, fontWeight: 800 }}>{m.prompt}</div>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--duo-red-lip)' }}>
            Jawaban kamu sebelumnya: {m.chosenAnswer}
          </div>

          <div className="duo-card blue" style={{ padding: '10px 12px', borderBottomWidth: 2 }}>
            <div style={{ fontSize: 12.5, fontWeight: 700 }}>
              <b>Pembahasan Tata Bahasa:</b> {m.explanation}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <button
              className={`duo-btn sm ${m.mastered ? 'green' : 'white'}`}
              onClick={() => onToggleMastered(m.id)}
            >
              <CheckCircle2 size={15} />
              <span>{m.mastered ? 'Sudah Dipahami ✓' : 'Tandai Sudah Paham'}</span>
            </button>
            <button className="duo-btn white sm" onClick={() => onOpenGrammar(m.unitId)}>
              📘 Buka Materi Unit
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
