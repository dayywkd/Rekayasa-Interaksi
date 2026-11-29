import { CURRICULUM_UNITS, FOUR_HOURS_MS } from '../data/curriculum';
import type { AppState, MistakeRecord, SessionSummaryData } from '../types';

export const STORAGE_KEY = 'duofree_ux_state_v1';
export const CACHE_AUTO_CLEAN_LIMIT_MB = 100;

export function formatHMS(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const h = String(Math.floor(totalSec / 3600)).padStart(2, '0');
  const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
  const s = String(totalSec % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

export function addDaysIso(days: 1 | 2 | 3, baseDate = new Date()): string {
  const next = new Date(baseDate.getTime() + days * 24 * 60 * 60 * 1000);
  return next.toISOString();
}

export function formatIndonesianDate(iso: string | null): string {
  if (!iso) return '-';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '-';
  return d.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

export function getInitialState(nowMs = Date.now()): AppState {
  return {
    xp: 240,
    dailyXp: 15,
    dailyGoalXp: 30,
    streakDays: 124,
    completedLessonIds: ['u1-l1', 'u1-l2', 'u2-l1'],
    battery: 2,
    maxBattery: 5,
    nextBatteryAt: nowMs + 3 * 3600 * 1000 + 45 * 60 * 1000,
    mistakes: [],
    streakPaused: false,
    pauseDays: 2,
    pauseReason: 'Sedang sakit / pemulihan kesehatan',
    pauseUntilIso: null,
    promoShownThisSession: false,
    promoDismissedThisSession: false,
    cacheMb: 28,
    soundEffectsEnabled: true,
    lastCacheCleanupAt: null,
    activeLessonContext: null,
    lastSummary: null
  };
}

export function syncBatteryRegeneration(state: AppState, nowMs = Date.now()): AppState {
  if (state.battery >= state.maxBattery) {
    if (state.nextBatteryAt === null) return state;
    return { ...state, nextBatteryAt: null };
  }
  if (!state.nextBatteryAt) {
    return { ...state, nextBatteryAt: nowMs + FOUR_HOURS_MS };
  }
  if (nowMs < state.nextBatteryAt) {
    return state;
  }

  const elapsed = nowMs - state.nextBatteryAt;
  const recoveredUnits = 1 + Math.floor(elapsed / FOUR_HOURS_MS);
  const nextBattery = Math.min(state.maxBattery, state.battery + recoveredUnits);
  const nextTimer =
    nextBattery >= state.maxBattery
      ? null
      : state.nextBatteryAt + recoveredUnits * FOUR_HOURS_MS;

  return {
    ...state,
    battery: nextBattery,
    nextBatteryAt: nextTimer
  };
}

export function enforceCacheLimit(state: AppState, addedMb = 0, nowIso = new Date().toISOString()): AppState {
  const nextCache = state.cacheMb + addedMb;
  if (nextCache > CACHE_AUTO_CLEAN_LIMIT_MB) {
    // UX-05 / US-05: Pembersihan otomatis cache sesi lama di atas 100 MB
    return {
      ...state,
      cacheMb: 8,
      lastCacheCleanupAt: nowIso
    };
  }
  return {
    ...state,
    cacheMb: nextCache
  };
}

export function loadPersistedState(): AppState {
  const fallback = getInitialState();
  if (typeof window === 'undefined' || !window.localStorage) return fallback;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const merged: AppState = {
      ...fallback,
      ...parsed,
      // Reset per-session promo flags on fresh browser session (UX-04)
      promoShownThisSession: false,
      promoDismissedThisSession: false
    };
    return syncBatteryRegeneration(merged);
  } catch {
    return fallback;
  }
}

export function savePersistedState(state: AppState): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export type AppAction =
  | { type: 'TICK_REGEN'; nowMs: number }
  | { type: 'START_LESSON'; unitId: string; lessonId: string; nowMs?: number }
  | { type: 'ANSWER_CORRECT'; cacheDeltaMb?: number }
  | {
      type: 'ANSWER_WRONG';
      mistake: Omit<MistakeRecord, 'id' | 'createdAt' | 'mastered'>;
      nowMs?: number;
    }
  | { type: 'REPLACE_AUDIO_QUESTION'; questionId: string }
  | { type: 'ADVANCE_QUESTION' }
  | { type: 'COMPLETE_REFILL_QUIZ'; nowMs?: number }
  | { type: 'FINISH_LESSON'; nowIso?: string }
  | { type: 'DISMISS_PROMO' }
  | { type: 'MARK_MISTAKE_MASTERED'; mistakeId: string }
  | { type: 'CLEAR_MISTAKES' }
  | { type: 'ACTIVATE_STREAK_PAUSE'; days: 1 | 2 | 3; reason: string; nowDate?: Date }
  | { type: 'DEACTIVATE_STREAK_PAUSE' }
  | { type: 'CLEAN_CACHE_NOW'; nowIso?: string }
  | { type: 'SIMULATE_DEPLETE_ENERGY'; nowMs?: number }
  | { type: 'SIMULATE_CACHE_SPIKE'; nowIso?: string }
  | { type: 'TOGGLE_SOUND_EFFECTS' }
  | { type: 'EXIT_LESSON' }
  | { type: 'RESET_ALL' };

export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'TICK_REGEN':
      return syncBatteryRegeneration(state, action.nowMs);

    case 'START_LESSON': {
      return {
        ...state,
        activeLessonContext: {
          unitId: action.unitId,
          lessonId: action.lessonId,
          qIndex: 0,
          correctCount: 0,
          attemptsCount: 0,
          mistakesInSession: 0,
          replacedQuestionIds: []
        }
      };
    }

    case 'ANSWER_CORRECT': {
      if (!state.activeLessonContext) return state;
      const withCache = enforceCacheLimit(state, action.cacheDeltaMb ?? 3);
      return {
        ...withCache,
        activeLessonContext: {
          ...state.activeLessonContext,
          correctCount: state.activeLessonContext.correctCount + 1,
          attemptsCount: state.activeLessonContext.attemptsCount + 1
        }
      };
    }

    case 'ANSWER_WRONG': {
      const nowMs = action.nowMs ?? Date.now();
      const nextBattery = Math.max(0, state.battery - 1);
      const nextTimer =
        nextBattery >= state.maxBattery
          ? null
          : state.nextBatteryAt ?? nowMs + FOUR_HOURS_MS;

      const duplicate = state.mistakes.some(
        (m) => m.prompt === action.mistake.prompt && m.unitId === action.mistake.unitId
      );
      const nextMistakes = duplicate
        ? state.mistakes.map((m) =>
            m.prompt === action.mistake.prompt && m.unitId === action.mistake.unitId
              ? { ...m, chosenAnswer: action.mistake.chosenAnswer, mastered: false }
              : m
          )
        : [
            {
              ...action.mistake,
              id: `err-${nowMs}-${state.mistakes.length + 1}`,
              createdAt: new Date(nowMs).toISOString(),
              mastered: false
            },
            ...state.mistakes
          ];

      const withCache = enforceCacheLimit(state, 3, new Date(nowMs).toISOString());
      return {
        ...withCache,
        battery: nextBattery,
        nextBatteryAt: nextTimer,
        mistakes: nextMistakes,
        activeLessonContext: state.activeLessonContext
          ? {
              ...state.activeLessonContext,
              attemptsCount: state.activeLessonContext.attemptsCount + 1,
              mistakesInSession: state.activeLessonContext.mistakesInSession + 1
            }
          : null
      };
    }

    case 'REPLACE_AUDIO_QUESTION': {
      // UX-05: Ganti soal audio bermasalah tanpa mengurangi baterai/energi
      if (!state.activeLessonContext) return state;
      if (state.activeLessonContext.replacedQuestionIds.includes(action.questionId)) return state;
      return {
        ...state,
        activeLessonContext: {
          ...state.activeLessonContext,
          replacedQuestionIds: [...state.activeLessonContext.replacedQuestionIds, action.questionId]
        }
      };
    }

    case 'ADVANCE_QUESTION': {
      if (!state.activeLessonContext) return state;
      return {
        ...state,
        activeLessonContext: {
          ...state.activeLessonContext,
          qIndex: state.activeLessonContext.qIndex + 1
        }
      };
    }

    case 'COMPLETE_REFILL_QUIZ': {
      // UX-01 / US-01: Menyelesaikan 3 soal ulasan singkat langsung menambah +2 unit baterai
      const nowMs = action.nowMs ?? Date.now();
      const nextBattery = Math.min(state.maxBattery, state.battery + 2);
      return {
        ...state,
        battery: nextBattery,
        nextBatteryAt: nextBattery >= state.maxBattery ? null : state.nextBatteryAt ?? nowMs + FOUR_HOURS_MS
      };
    }

    case 'FINISH_LESSON': {
      const ctx = state.activeLessonContext;
      if (!ctx) return state;
      const unit = CURRICULUM_UNITS.find((u) => u.id === ctx.unitId);
      const lesson = unit?.lessons.find((l) => l.id === ctx.lessonId);
      const xpEarned = lesson?.xpReward ?? 25;
      const accuracyPct =
        ctx.attemptsCount > 0 ? Math.max(50, Math.round((ctx.correctCount / ctx.attemptsCount) * 100)) : 100;
      const alreadyDone = state.completedLessonIds.includes(ctx.lessonId);
      const nextCompleted = alreadyDone ? state.completedLessonIds : [...state.completedLessonIds, ctx.lessonId];
      const streakBefore = state.streakDays;
      const streakAfter = alreadyDone ? streakBefore : streakBefore + 1;
      const shouldShowPromo = !state.promoShownThisSession;

      const summary: SessionSummaryData = {
        unitId: ctx.unitId,
        unitTitle: unit?.title ?? 'Unit Belajar',
        lessonId: ctx.lessonId,
        lessonTitle: lesson?.title ?? 'Pelajaran',
        xpEarned,
        accuracyPct,
        streakBefore,
        streakAfter,
        mistakesInSession: ctx.mistakesInSession
      };

      const withCache = enforceCacheLimit(state, 4, action.nowIso ?? new Date().toISOString());
      return {
        ...withCache,
        xp: state.xp + xpEarned,
        dailyXp: state.dailyXp + xpEarned,
        streakDays: streakAfter,
        completedLessonIds: nextCompleted,
        promoShownThisSession: true,
        promoDismissedThisSession: !shouldShowPromo ? state.promoDismissedThisSession : false,
        activeLessonContext: null,
        lastSummary: summary
      };
    }

    case 'DISMISS_PROMO':
      return { ...state, promoDismissedThisSession: true };

    case 'MARK_MISTAKE_MASTERED':
      return {
        ...state,
        mistakes: state.mistakes.map((m) => (m.id === action.mistakeId ? { ...m, mastered: !m.mastered } : m))
      };

    case 'CLEAR_MISTAKES':
      return { ...state, mistakes: [] };

    case 'ACTIVATE_STREAK_PAUSE': {
      // UX-03 / US-03: Membekukan hitungan hingga 3 hari tanpa reset rekor
      return {
        ...state,
        streakPaused: true,
        pauseDays: action.days,
        pauseReason: action.reason,
        pauseUntilIso: addDaysIso(action.days, action.nowDate ?? new Date())
      };
    }

    case 'DEACTIVATE_STREAK_PAUSE':
      return {
        ...state,
        streakPaused: false,
        pauseUntilIso: null
      };

    case 'CLEAN_CACHE_NOW':
      return {
        ...state,
        cacheMb: 4,
        lastCacheCleanupAt: action.nowIso ?? new Date().toISOString()
      };

    case 'SIMULATE_DEPLETE_ENERGY': {
      const nowMs = action.nowMs ?? Date.now();
      return {
        ...state,
        battery: 0,
        nextBatteryAt: nowMs + FOUR_HOURS_MS
      };
    }

    case 'SIMULATE_CACHE_SPIKE':
      // Simulasi penggunaan jangka panjang > 100 MB -> otomatis trigger auto-clean
      return enforceCacheLimit({ ...state, cacheMb: 96 }, 12, action.nowIso ?? new Date().toISOString());

    case 'TOGGLE_SOUND_EFFECTS':
      return { ...state, soundEffectsEnabled: !state.soundEffectsEnabled };

    case 'EXIT_LESSON':
      return { ...state, activeLessonContext: null };

    case 'RESET_ALL':
      return getInitialState();

    default:
      return state;
  }
}
