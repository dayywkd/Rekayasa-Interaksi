import React, { useEffect, useReducer, useState } from 'react';
import { CURRICULUM_UNITS } from './data/curriculum';
import {
  CACHE_AUTO_CLEAN_LIMIT_MB,
  appReducer,
  formatHMS,
  loadPersistedState,
  savePersistedState
} from './state/appStore';
import type { ActiveRoute, LessonItem, NavTab, UnitItem } from './types';
import { LayoutShell } from './components/LayoutShell';
import { HomeScreen } from './screens/HomeScreen';
import { NotesBankScreen } from './screens/NotesBankScreen';
import { GrammarScreen } from './screens/GrammarScreen';
import { LessonScreen } from './screens/LessonScreen';
import { RefillScreen } from './screens/RefillScreen';
import { SummaryScreen } from './screens/SummaryScreen';
import { StreakPauseScreen } from './screens/StreakPauseScreen';
import { ProfileScreen } from './screens/ProfileScreen';

export const App: React.FC = () => {
  const [state, dispatch] = useReducer(appReducer, undefined, loadPersistedState);
  const [route, setRoute] = useState<ActiveRoute>({ view: 'tab', tab: 'learn' });
  const [refillStartMode, setRefillStartMode] = useState<'empty' | 'quiz'>('empty');
  const [modal, setModal] = useState<'battery' | 'super' | null>(null);
  const [toast, setToast] = useState<string>('');
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    savePersistedState(state);
  }, [state]);

  useEffect(() => {
    const id = window.setInterval(() => {
      const now = Date.now();
      setNowMs(now);
      dispatch({ type: 'TICK_REGEN', nowMs: now });
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? '' : curr));
    }, 2800);
  };

  const handleSelectTab = (tab: NavTab) => {
    setRoute({ view: 'tab', tab });
  };

  const handleStartLesson = (unit: UnitItem, lesson: LessonItem) => {
    if (state.battery <= 0) {
      dispatch({ type: 'START_LESSON', unitId: unit.id, lessonId: lesson.id });
      setRefillStartMode('empty');
      setRoute({ view: 'refill' });
      return;
    }
    dispatch({ type: 'START_LESSON', unitId: unit.id, lessonId: lesson.id });
    setRoute({ view: 'lesson', unitId: unit.id, lessonId: lesson.id });
  };

  const handleStartPrimaryLesson = () => {
    const unit2 = CURRICULUM_UNITS[1];
    const lesson2 = unit2.lessons[1];
    handleStartLesson(unit2, lesson2);
  };

  const handleOpenRefill = (mode: 'empty' | 'quiz') => {
    setRefillStartMode(mode);
    setModal(null);
    setRoute({ view: 'refill' });
  };

  const remainingMs = state.nextBatteryAt ? Math.max(0, state.nextBatteryAt - nowMs) : 0;

  let content: React.ReactNode = null;

  if (route.view === 'grammar') {
    const unit = CURRICULUM_UNITS.find((u) => u.id === route.unitId) ?? CURRICULUM_UNITS[1];
    const activeLesson =
      route.origin === 'lesson' && state.activeLessonContext
        ? unit.lessons.find((l) => l.id === state.activeLessonContext?.lessonId)
        : undefined;

    content = (
      <GrammarScreen
        note={unit.grammarNote}
        origin={route.origin}
        activeQuestionNumber={(state.activeLessonContext?.qIndex ?? 0) + 1}
        totalQuestions={activeLesson?.questions.length ?? 5}
        soundEnabled={state.soundEffectsEnabled}
        onBack={() => {
          if (route.origin === 'lesson' && state.activeLessonContext) {
            setRoute({
              view: 'lesson',
              unitId: state.activeLessonContext.unitId,
              lessonId: state.activeLessonContext.lessonId
            });
          } else {
            setRoute({ view: 'tab', tab: 'learn' });
          }
        }}
        onStartPractice={() => {
          const targetLesson =
            unit.lessons.find((l) => !state.completedLessonIds.includes(l.id)) ?? unit.lessons[0];
          handleStartLesson(unit, targetLesson);
        }}
      />
    );
  } else if (route.view === 'lesson') {
    const unit = CURRICULUM_UNITS.find((u) => u.id === route.unitId) ?? CURRICULUM_UNITS[1];
    const lesson = unit.lessons.find((l) => l.id === route.lessonId) ?? unit.lessons[0];

    content = (
      <LessonScreen
        state={state}
        unit={unit}
        lesson={lesson}
        onExit={() => {
          dispatch({ type: 'EXIT_LESSON' });
          setRoute({ view: 'tab', tab: 'learn' });
        }}
        onOpenGrammar={() =>
          setRoute({ view: 'grammar', unitId: unit.id, origin: 'lesson' })
        }
        onAnswerCorrect={() => dispatch({ type: 'ANSWER_CORRECT' })}
        onAnswerWrong={(mistake) => dispatch({ type: 'ANSWER_WRONG', mistake })}
        onReplaceAudioQuestion={(questionId) => {
          dispatch({ type: 'REPLACE_AUDIO_QUESTION', questionId });
          showToast('Soal Listening diganti ke soal teks — Energi tetap utuh!');
        }}
        onAdvanceQuestion={() => dispatch({ type: 'ADVANCE_QUESTION' })}
        onFinishLesson={() => {
          dispatch({ type: 'FINISH_LESSON' });
          setRoute({ view: 'summary' });
        }}
        onGoRefill={() => handleOpenRefill('empty')}
      />
    );
  } else if (route.view === 'refill') {
    content = (
      <RefillScreen
        state={state}
        nowMs={nowMs}
        initialMode={refillStartMode}
        onCompleteRefill={() => dispatch({ type: 'COMPLETE_REFILL_QUIZ' })}
        onResumeLesson={() => {
          if (state.activeLessonContext) {
            setRoute({
              view: 'lesson',
              unitId: state.activeLessonContext.unitId,
              lessonId: state.activeLessonContext.lessonId
            });
          } else {
            setRoute({ view: 'tab', tab: 'learn' });
          }
        }}
        onGoHome={() => {
          dispatch({ type: 'EXIT_LESSON' });
          setRoute({ view: 'tab', tab: 'learn' });
        }}
        onOpenSuperInfo={() => setModal('super')}
      />
    );
  } else if (route.view === 'summary') {
    content = (
      <SummaryScreen
        state={state}
        onDismissPromo={() => {
          dispatch({ type: 'DISMISS_PROMO' });
          showToast('Penawaran ditutup. Akun gratis tetap aktif.');
        }}
        onOpenStreakPause={() => setRoute({ view: 'tab', tab: 'pause' })}
        onGoHome={() => setRoute({ view: 'tab', tab: 'learn' })}
      />
    );
  } else {
    const activeTab = route.tab;
    let tabBody: React.ReactNode = null;

    if (activeTab === 'learn') {
      tabBody = (
        <HomeScreen
          state={state}
          onOpenGrammar={(unitId) => setRoute({ view: 'grammar', unitId, origin: 'home' })}
          onStartLesson={handleStartLesson}
          onOpenRefill={() => handleOpenRefill(state.battery === 0 ? 'empty' : 'quiz')}
        />
      );
    } else if (activeTab === 'notes') {
      tabBody = (
        <NotesBankScreen
          state={state}
          onStartPrimaryLesson={handleStartPrimaryLesson}
          onOpenGrammar={(unitId) => setRoute({ view: 'grammar', unitId, origin: 'home' })}
          onToggleMastered={(mistakeId) =>
            dispatch({ type: 'MARK_MISTAKE_MASTERED', mistakeId })
          }
          onClearMistakes={() => {
            dispatch({ type: 'CLEAR_MISTAKES' });
            showToast('Bank Catatan dikosongkan.');
          }}
        />
      );
    } else if (activeTab === 'pause') {
      tabBody = (
        <StreakPauseScreen
          state={state}
          onActivatePause={(days, reason) => {
            dispatch({ type: 'ACTIVATE_STREAK_PAUSE', days, reason });
            showToast(`Mode Jeda Streak (${days} hari) aktif! Rekor streak aman.`);
          }}
          onDeactivatePause={() => {
            dispatch({ type: 'DEACTIVATE_STREAK_PAUSE' });
            showToast('Mode jeda diakhiri. Selamat belajar kembali!');
          }}
          onGoHome={() => setRoute({ view: 'tab', tab: 'learn' })}
        />
      );
    } else {
      tabBody = (
        <ProfileScreen
          state={state}
          onCleanCache={() => {
            dispatch({ type: 'CLEAN_CACHE_NOW' });
            showToast('Cache lokal dibersihkan menjadi 4 MB.');
          }}
          onToggleSound={() => {
            const nextEnabled = !state.soundEffectsEnabled;
            dispatch({ type: 'TOGGLE_SOUND_EFFECTS' });
            showToast(nextEnabled ? 'Efek suara diaktifkan.' : 'Efek suara dimatikan.');
          }}
          onOpenStreakPause={() => setRoute({ view: 'tab', tab: 'pause' })}
          onSimulateDepleteEnergy={() => {
            dispatch({ type: 'SIMULATE_DEPLETE_ENERGY' });
            handleOpenRefill('empty');
          }}
          onSimulateCacheSpike={() => {
            dispatch({ type: 'SIMULATE_CACHE_SPIKE' });
            showToast(
              `Cache sempat melewati ${CACHE_AUTO_CLEAN_LIMIT_MB} MB — Auto-clean otomatis berjalan!`
            );
          }}
          onResetAll={() => {
            dispatch({ type: 'RESET_ALL' });
            setRoute({ view: 'tab', tab: 'learn' });
            showToast('Seluruh progres direset ke kondisi awal.');
          }}
        />
      );
    }

    content = (
      <LayoutShell
        state={state}
        activeTab={activeTab}
        nowMs={nowMs}
        onSelectTab={handleSelectTab}
        onOpenBatteryModal={() => setModal('battery')}
        onGoRefill={() => handleOpenRefill(state.battery === 0 ? 'empty' : 'quiz')}
      >
        {tabBody}
      </LayoutShell>
    );
  }

  return (
    <>
      {content}

      {toast && (
        <div className="toast-banner" role="status">
          {toast}
        </div>
      )}

      {modal === 'battery' && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="h-title">Informasi Energi Belajar</span>
              <button className="duo-btn white sm" onClick={() => setModal(null)}>
                ✕
              </button>
            </div>
            <div className="h-sub">
              Kuota saat ini:{' '}
              <b>
                {state.battery}/{state.maxBattery} Energi
              </b>
              .<br />
              {state.battery < state.maxBattery
                ? `Regenerasi otomatis +1 energi dalam ${formatHMS(remainingMs)}.`
                : 'Kuota energi kamu sudah penuh (5/5). Jika nanti berkurang atau habis, kamu selalu bisa mengisi ulang gratis kapan saja lewat Kuis Kilat (3 soal).'}
            </div>
            {state.battery < state.maxBattery && (
              <button className="duo-btn green" onClick={() => handleOpenRefill('quiz')}>
                ⚡ Isi Ulang Instan via Kuis Kilat (+2)
              </button>
            )}
          </div>
        </div>
      )}

      {modal === 'super' && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="h-title">Info Super Duolingo (Opsional)</span>
              <button className="duo-btn white sm" onClick={() => setModal(null)}>
                ✕ Tutup
              </button>
            </div>
            <div className="h-sub">
              Paket berbayar memberi energi tanpa batas. Namun kamu tetap bisa belajar penuh
              secara gratis lewat fitur <b>Latihan Pulihkan Energi</b> tanpa biaya apa pun.
            </div>
            <button className="duo-btn green" onClick={() => handleOpenRefill('quiz')}>
              ⚡ Pilih Latihan Gratis Pulihkan Energi
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default App;
