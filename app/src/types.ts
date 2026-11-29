export type QuestionType = 'choice' | 'listening' | 'wordbank';

export interface ChoiceQuestion {
  id: string;
  type: 'choice';
  label: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string; // Maksimal 2 kalimat (UX-02 / US-02)
}

export interface ListeningQuestion {
  id: string;
  type: 'listening';
  label: string;
  prompt: string;
  audioSentence: string;
  options: string[];
  correctIndex: number;
  explanation: string; // Maksimal 2 kalimat (UX-02 / US-02)
  fallbackQuestion: ChoiceQuestion; // Pengganti non-penalti (UX-05 / US-05)
}

export interface WordBankQuestion {
  id: string;
  type: 'wordbank';
  label: string;
  prompt: string;
  indonesianHint: string;
  tokens: string[]; // Seluruh kata acak di bank kata
  correctSentence: string;
  explanation: string; // Maksimal 2 kalimat (UX-02 / US-02)
}

export type ExerciseQuestion = ChoiceQuestion | ListeningQuestion | WordBankQuestion;

export interface LessonItem {
  id: string;
  unitId: string;
  order: number;
  title: string;
  subtitle: string;
  xpReward: number;
  questions: ExerciseQuestion[];
}

export interface GrammarRuleCard {
  groupLabel: string;
  formula: string;
  example: string;
  tone: 'green' | 'blue';
}

export interface GrammarExample {
  en: string;
  id: string;
}

export interface GrammarNote {
  unitId: string;
  unitTitle: string;
  conceptTitle: string;
  coreFormula: string;
  conceptDescription: string;
  ruleCards: GrammarRuleCard[];
  examples: GrammarExample[];
  tip: string;
}

export interface UnitItem {
  id: string;
  sectionLabel: string;
  title: string;
  description: string;
  theme: 'green' | 'blue' | 'purple';
  grammarNote: GrammarNote;
  lessons: LessonItem[];
}

export interface RefillQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
}

export interface MistakeRecord {
  id: string;
  unitId: string;
  unitTitle: string;
  prompt: string;
  chosenAnswer: string;
  correctAnswer: string;
  explanation: string;
  createdAt: string;
  mastered: boolean;
}

export type NavTab = 'learn' | 'notes' | 'pause' | 'profile';

export type ActiveRoute =
  | { view: 'tab'; tab: NavTab }
  | { view: 'grammar'; unitId: string; origin: 'home' | 'lesson' }
  | { view: 'lesson'; unitId: string; lessonId: string }
  | { view: 'refill' }
  | { view: 'summary' };

export interface SessionSummaryData {
  unitId: string;
  unitTitle: string;
  lessonId: string;
  lessonTitle: string;
  xpEarned: number;
  accuracyPct: number;
  streakBefore: number;
  streakAfter: number;
  mistakesInSession: number;
}

export interface AppState {
  // Progres & Gamifikasi
  xp: number;
  dailyXp: number;
  dailyGoalXp: number;
  streakDays: number;
  completedLessonIds: string[];

  // UX-01: Energi / Baterai + Regenerasi Real-Time
  battery: number;
  maxBattery: number;
  nextBatteryAt: number | null; // Epoch ms

  // UX-02: Bank Catatan Kesalahan
  mistakes: MistakeRecord[];

  // UX-03: Mode Jeda Darurat / Sakit (Streak Pause)
  streakPaused: boolean;
  pauseDays: 1 | 2 | 3;
  pauseReason: string;
  pauseUntilIso: string | null;

  // UX-04: Promosi Non-Intrusif Akhir Sesi
  promoShownThisSession: boolean;
  promoDismissedThisSession: boolean;

  // UX-05: Manajemen Memori & Preferensi Audio
  cacheMb: number;
  soundEffectsEnabled: boolean;
  lastCacheCleanupAt: string | null;

  // Konteks Sesi Latihan Aktif (untuk resume akurat dari Grammar & Refill)
  activeLessonContext: {
    unitId: string;
    lessonId: string;
    qIndex: number;
    correctCount: number;
    attemptsCount: number;
    mistakesInSession: number;
    replacedQuestionIds: string[];
  } | null;

  lastSummary: SessionSummaryData | null;
}
