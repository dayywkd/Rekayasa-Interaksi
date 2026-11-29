import React, { useEffect, useState } from 'react';
import { AlertTriangle, RefreshCw, Volume2, X } from 'lucide-react';
import type { AppState, ExerciseQuestion, LessonItem, MistakeRecord, UnitItem } from '../types';
import { isSpeechAvailable, playTone, speakEnglish } from '../utils/audio';
import { EnergySvg } from '../components/DuoAssets';

interface LessonScreenProps {
  state: AppState;
  unit: UnitItem;
  lesson: LessonItem;
  onExit: () => void;
  onOpenGrammar: () => void;
  onAnswerCorrect: () => void;
  onAnswerWrong: (mistake: Omit<MistakeRecord, 'id' | 'createdAt' | 'mastered'>) => void;
  onReplaceAudioQuestion: (questionId: string) => void;
  onAdvanceQuestion: () => void;
  onFinishLesson: () => void;
  onGoRefill: () => void;
}

export const LessonScreen: React.FC<LessonScreenProps> = ({
  state,
  unit,
  lesson,
  onExit,
  onOpenGrammar,
  onAnswerCorrect,
  onAnswerWrong,
  onReplaceAudioQuestion,
  onAdvanceQuestion,
  onFinishLesson,
  onGoRefill
}) => {
  const ctx = state.activeLessonContext;
  const qIndex = ctx?.qIndex ?? 0;
  const baseQuestion = lesson.questions[qIndex];
  const isReplaced = baseQuestion ? ctx?.replacedQuestionIds.includes(baseQuestion.id) ?? false : false;
  const activeQuestion: ExerciseQuestion =
    baseQuestion && baseQuestion.type === 'listening' && isReplaced
      ? baseQuestion.fallbackQuestion
      : baseQuestion;

  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [pickedTokenIndices, setPickedTokenIndices] = useState<number[]>([]);
  const [answerStatus, setAnswerStatus] = useState<'idle' | 'validation' | 'correct' | 'wrong'>('idle');
  const [audioErrorMode, setAudioErrorMode] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);

  // Reset per-question local inputs when moving to another question
  useEffect(() => {
    setSelectedOpt(null);
    setPickedTokenIndices([]);
    setAnswerStatus('idle');
    setAudioErrorMode(false);
    setAudioPlaying(false);
  }, [qIndex, isReplaced, lesson.id]);

  if (!activeQuestion) return null;

  const pct = Math.round(((qIndex + 1) / lesson.questions.length) * 100);
  const audioReady = isSpeechAvailable();

  const handlePlayAudio = (rate: 'normal' | 'slow') => {
    if (activeQuestion.type !== 'listening') return;
    setAudioPlaying(true);
    speakEnglish(activeQuestion.audioSentence, rate, state.soundEffectsEnabled, () => {
      setAudioPlaying(false);
    });
  };

  const handleCheck = () => {
    if (activeQuestion.type === 'wordbank') {
      if (pickedTokenIndices.length === 0) {
        setAnswerStatus('validation');
        return;
      }
      const userSentence = pickedTokenIndices.map((idx) => activeQuestion.tokens[idx]).join(' ');
      const isOk = userSentence.trim().toLowerCase() === activeQuestion.correctSentence.trim().toLowerCase();
      if (isOk) {
        setAnswerStatus('correct');
        playTone('correct', state.soundEffectsEnabled);
        onAnswerCorrect();
      } else {
        setAnswerStatus('wrong');
        playTone('wrong', state.soundEffectsEnabled);
        onAnswerWrong({
          unitId: unit.id,
          unitTitle: unit.title,
          prompt: activeQuestion.prompt,
          chosenAnswer: userSentence,
          correctAnswer: activeQuestion.correctSentence,
          explanation: activeQuestion.explanation
        });
      }
      return;
    }

    if (selectedOpt === null) {
      setAnswerStatus('validation');
      return;
    }

    if (selectedOpt === activeQuestion.correctIndex) {
      setAnswerStatus('correct');
      playTone('correct', state.soundEffectsEnabled);
      onAnswerCorrect();
    } else {
      setAnswerStatus('wrong');
      playTone('wrong', state.soundEffectsEnabled);
      onAnswerWrong({
        unitId: unit.id,
        unitTitle: unit.title,
        prompt: activeQuestion.prompt,
        chosenAnswer: activeQuestion.options[selectedOpt],
        correctAnswer: activeQuestion.options[activeQuestion.correctIndex],
        explanation: activeQuestion.explanation
      });
    }
  };

  const handleNext = () => {
    if (answerStatus === 'wrong' && state.battery === 0) {
      // UX-01: Energi habis -> ke Screen 4 dengan menyimpan konteks soal saat ini
      onGoRefill();
      return;
    }
    if (qIndex < lesson.questions.length - 1) {
      onAdvanceQuestion();
    } else {
      playTone('complete', state.soundEffectsEnabled);
      onFinishLesson();
    }
  };

  const energyClass =
    state.battery === 0 ? 'energy-zero' : state.battery === 1 ? 'energy-low' : 'energy-ok';
  const energyColor =
    state.battery === 0 ? '#EA2B2B' : state.battery === 1 ? '#FF9600' : '#58CC02';

  return (
    <div className="session-page">
      <header className="session-topbar">
        <button className="stat-pill" onClick={onExit} title="Keluar ke Beranda" aria-label="Keluar latihan">
          <X size={18} strokeWidth={2.8} />
        </button>

        <div className="duo-progress" aria-label={`Progres soal ${qIndex + 1} dari ${lesson.questions.length}`}>
          <div className="duo-progress-fill" style={{ width: `${pct}%` }} />
        </div>

        <button className="stat-pill blue" onClick={onOpenGrammar}>
          ? Tata Bahasa
        </button>

        <span className={`stat-pill static ${energyClass}`}>
          <EnergySvg size={16} color={energyColor} />
          <span>
            {state.battery}/{state.maxBattery}
          </span>
        </span>
      </header>

      <main className="session-body">
        <div className="lbl-xs" style={{ color: 'var(--ink-muted)' }}>
          Soal {qIndex + 1} dari {lesson.questions.length} • {activeQuestion.label}
        </div>
        <h1 className="h-title" style={{ fontSize: 21 }}>
          {activeQuestion.prompt}
        </h1>

        {activeQuestion.type === 'listening' && !audioErrorMode && (
          <div className="duo-card blue" style={{ alignItems: 'center', textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
              <span className="stat-pill static energy-ok" style={{ fontSize: 11, padding: '3px 9px' }}>
                ● {audioReady ? 'Audio siap diputar' : 'Audio simulasi siap'}
              </span>
              <span style={{ fontSize: 12, fontWeight: 800 }}>Kecepatan Normal / Lambat</span>
            </div>

            <div style={{ display: 'flex', gap: 10, width: '100%', maxWidth: 440 }}>
              <button className="duo-btn blue" style={{ flex: 1.5 }} onClick={() => handlePlayAudio('normal')}>
                <Volume2 size={18} />
                <span>Putar Audio</span>
              </button>
              <button className="duo-btn white sm" style={{ flex: 0.9, padding: '12px 10px' }} onClick={() => handlePlayAudio('slow')}>
                🐢 Lambat
              </button>
            </div>

            <div className={`waveform ${audioPlaying ? 'playing' : ''}`}>
              <span className="wave-bar" />
              <span className="wave-bar" />
              <span className="wave-bar" />
              <span className="wave-bar" />
              <span className="wave-bar" />
            </div>
          </div>
        )}

        {activeQuestion.type === 'listening' && audioErrorMode && (
          <div className="duo-card yellow">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 15, fontWeight: 900 }}>
              <AlertTriangle size={18} />
              <span>Audio Tidak Dapat Diputar</span>
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.45 }}>
              Berkas audio gagal dimuat atau speaker perangkat bermasalah.{' '}
              <b>Kuota energi kamu tetap utuh ({state.battery}/{state.maxBattery}).</b>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                className="duo-btn white sm"
                onClick={() => {
                  setAudioErrorMode(false);
                  handlePlayAudio('normal');
                }}
              >
                <RefreshCw size={14} />
                <span>Coba Muat Ulang Audio</span>
              </button>
              <button
                className="duo-btn blue sm"
                onClick={() => onReplaceAudioQuestion(baseQuestion.id)}
              >
                ⇄ Ganti ke Soal Teks (Tanpa Potong Energi)
              </button>
            </div>
          </div>
        )}

        {(activeQuestion.type === 'choice' || activeQuestion.type === 'listening') && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {activeQuestion.options.map((opt, idx) => {
              let cls = 'opt-card';
              if (answerStatus === 'correct' || answerStatus === 'wrong') {
                if (idx === activeQuestion.correctIndex) cls += ' correct';
                else if (idx === selectedOpt) cls += ' wrong';
              } else if (idx === selectedOpt) {
                cls += ' selected';
              }
              return (
                <button
                  key={opt}
                  className={cls}
                  disabled={answerStatus === 'correct' || answerStatus === 'wrong'}
                  onClick={() => {
                    setSelectedOpt(idx);
                    if (answerStatus === 'validation') setAnswerStatus('idle');
                  }}
                >
                  <span className="opt-num">{idx + 1}</span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
        )}

        {activeQuestion.type === 'wordbank' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="answer-tray" aria-label="Susunan kalimat kamu">
              {pickedTokenIndices.length === 0 ? (
                <span style={{ fontSize: 13.5, color: 'var(--ink-muted)', fontWeight: 700 }}>
                  Ketuk kata-kata di bawah untuk menyusun kalimat...
                </span>
              ) : (
                pickedTokenIndices.map((tokenIdx, pos) => (
                  <button
                    key={`${tokenIdx}-${pos}`}
                    className="word-chip chosen"
                    disabled={answerStatus === 'correct' || answerStatus === 'wrong'}
                    onClick={() => {
                      setPickedTokenIndices((prev) => prev.filter((_, i) => i !== pos));
                      if (answerStatus === 'validation') setAnswerStatus('idle');
                    }}
                  >
                    {activeQuestion.tokens[tokenIdx]}
                  </button>
                ))
              )}
            </div>

            <div className="word-bank-pool">
              {activeQuestion.tokens.map((word, tokenIdx) => {
                const used = pickedTokenIndices.includes(tokenIdx);
                return (
                  <button
                    key={`${word}-${tokenIdx}`}
                    className={`word-chip ${used ? 'used' : ''}`}
                    disabled={used || answerStatus === 'correct' || answerStatus === 'wrong'}
                    onClick={() => {
                      setPickedTokenIndices((prev) => [...prev, tokenIdx]);
                      if (answerStatus === 'validation') setAnswerStatus('idle');
                    }}
                  >
                    {word}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {activeQuestion.type === 'listening' &&
          !audioErrorMode &&
          answerStatus !== 'correct' &&
          answerStatus !== 'wrong' && (
            <button className="duo-btn ghost" onClick={() => setAudioErrorMode(true)}>
              ⚠ Audio bermasalah? Ganti ke soal teks (tanpa potong energi)
            </button>
          )}
      </main>

      <footer
        className={`session-footer ${
          answerStatus === 'correct'
            ? 'ok'
            : answerStatus === 'wrong'
              ? 'err'
              : answerStatus === 'validation'
                ? 'warn'
                : ''
        }`}
      >
        <div className="session-footer-inner">
          {answerStatus === 'validation' && (
            <div style={{ fontSize: 13.5, fontWeight: 800, color: '#854D0E' }}>
              ⚠ Pilih atau susun jawabanmu terlebih dahulu sebelum memeriksa!
            </div>
          )}

          {answerStatus === 'correct' && (
            <>
              <div style={{ fontSize: 17, fontWeight: 900, color: 'var(--duo-green-ink)' }}>
                ✓ Luar biasa! Jawaban Benar
              </div>
              <div
                style={{
                  background: '#FFFFFF',
                  borderRadius: 12,
                  padding: '10px 12px',
                  fontSize: 13,
                  fontWeight: 700,
                  color: '#2D6A00',
                  border: '1.5px solid #A5EC78'
                }}
              >
                {activeQuestion.explanation}
              </div>
              <button className="duo-btn green" onClick={handleNext}>
                {qIndex === lesson.questions.length - 1 ? 'Lihat Ringkasan Hasil →' : 'Lanjut'}
              </button>
            </>
          )}

          {answerStatus === 'wrong' && (
            <>
              <div style={{ fontSize: 17, fontWeight: 900, color: 'var(--duo-red-lip)' }}>
                ✕ Kurang tepat (-1 Energi)
              </div>
              <div
                style={{
                  background: '#FFFFFF',
                  borderRadius: 12,
                  padding: '10px 12px',
                  fontSize: 13,
                  fontWeight: 700,
                  color: '#7F1D1D',
                  border: '1.5px solid #FFB3B5',
                  lineHeight: 1.45
                }}
              >
                <b>Penjelasan Tata Bahasa:</b> {activeQuestion.explanation}
              </div>
              {state.battery === 0 && (
                <div style={{ fontSize: 12.5, fontWeight: 800, color: '#991B1B' }}>
                  ⚡ Kuota energi habis (0/5). Progres Soal {qIndex + 1}/{lesson.questions.length} tersimpan aman!
                </div>
              )}
              <button className="duo-btn red" onClick={handleNext}>
                {state.battery === 0
                  ? '⚡ Pulihkan Energi Sekarang (0/5)'
                  : 'Mengerti, Lanjut'}
              </button>
            </>
          )}

          {(answerStatus === 'idle' || answerStatus === 'validation') && (
            <button className="duo-btn green" onClick={handleCheck}>
              Periksa Jawaban
            </button>
          )}
        </div>
      </footer>
    </div>
  );
};
