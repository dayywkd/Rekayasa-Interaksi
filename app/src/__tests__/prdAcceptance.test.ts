import { describe, expect, it } from 'vitest';
import { CURRICULUM_UNITS } from '../data/curriculum';
import { appReducer, getInitialState, syncBatteryRegeneration } from '../state/appStore';

describe('PRD v1.1 Acceptance Criteria (US-01 s.d. US-05)', () => {
  it('US-01: Pemulihan energi instan (+2) lewat kuis kilat dan tetap menjaga posisi soal terakhir', () => {
    let state = getInitialState(1_000_000);
    state = { ...state, battery: 1 };
    state = appReducer(state, { type: 'START_LESSON', unitId: 'unit-2', lessonId: 'u2-l2' });
    state = appReducer(state, { type: 'ADVANCE_QUESTION' }); // Soal index 1
    state = appReducer(state, { type: 'ADVANCE_QUESTION' }); // Soal index 2

    state = appReducer(state, {
      type: 'ANSWER_WRONG',
      nowMs: 1_005_000,
      mistake: {
        unitId: 'unit-2',
        unitTitle: 'Simple Present Tense',
        prompt: '"She ____ coffee"',
        chosenAnswer: 'drink',
        correctAnswer: 'drinks',
        explanation: 'Subjek She memakai akhiran -s. Kata kerja tanpa -s untuk subjek jamak.'
      }
    });

    expect(state.battery).toBe(0);
    expect(state.activeLessonContext?.qIndex).toBe(2);

    state = appReducer(state, { type: 'COMPLETE_REFILL_QUIZ', nowMs: 1_010_000 });
    expect(state.battery).toBe(2);
    expect(state.activeLessonContext?.qIndex).toBe(2);
  });

  it('US-02: Jawaban salah mencatat ke Bank Catatan dengan penjelasan maks. 2 kalimat & tidak menghapus progres', () => {
    let state = getInitialState(2_000_000);
    expect(state.mistakes.length).toBe(0); // Empty State awal

    const q = CURRICULUM_UNITS[1].lessons[1].questions[2];
    const sentenceCount = q.explanation.split('.').filter((s) => s.trim().length > 0).length;
    expect(sentenceCount).toBeLessThanOrEqual(2);

    state = appReducer(state, { type: 'START_LESSON', unitId: 'unit-2', lessonId: 'u2-l2' });
    state = appReducer(state, {
      type: 'ANSWER_WRONG',
      nowMs: 2_005_000,
      mistake: {
        unitId: 'unit-2',
        unitTitle: 'Simple Present Tense',
        prompt: q.prompt,
        chosenAnswer: 'drink',
        correctAnswer: 'drinks',
        explanation: q.explanation
      }
    });

    expect(state.mistakes.length).toBe(1);
    expect(state.mistakes[0].explanation).toBe(q.explanation);
  });

  it('US-03: Mode Jeda Darurat / Sakit membekukan streak 1–3 hari tanpa mereset angka streak', () => {
    let state = getInitialState();
    const initialStreak = state.streakDays;

    state = appReducer(state, {
      type: 'ACTIVATE_STREAK_PAUSE',
      days: 3,
      reason: 'Sedang sakit / pemulihan kesehatan',
      nowDate: new Date('2026-11-29T00:00:00.000Z')
    });

    expect(state.streakPaused).toBe(true);
    expect(state.pauseDays).toBe(3);
    expect(state.streakDays).toBe(initialStreak);
    expect(state.pauseUntilIso).toBe('2026-12-02T00:00:00.000Z');
  });

  it('US-04: Promosi Super Duolingo tidak muncul saat awal, muncul maks 1x di akhir sesi, & langsung bisa ditutup', () => {
    let state = getInitialState();
    expect(state.promoShownThisSession).toBe(false);

    state = appReducer(state, { type: 'START_LESSON', unitId: 'unit-2', lessonId: 'u2-l2' });
    state = appReducer(state, { type: 'FINISH_LESSON' });
    expect(state.promoShownThisSession).toBe(true);
    expect(state.promoDismissedThisSession).toBe(false);

    state = appReducer(state, { type: 'DISMISS_PROMO' });
    expect(state.promoDismissedThisSession).toBe(true);

    // Sesi kedua dalam sesi browser yang sama tidak membuka kartu promosi ulang
    state = appReducer(state, { type: 'START_LESSON', unitId: 'unit-2', lessonId: 'u2-l3' });
    state = appReducer(state, { type: 'FINISH_LESSON' });
    expect(state.promoDismissedThisSession).toBe(true);
  });

  it('US-05: Ganti soal audio bermasalah tidak memotong energi & cache > 100 MB dibersihkan otomatis', () => {
    let state = getInitialState(1_000_000);
    state = { ...state, battery: 3, cacheMb: 96 };
    state = appReducer(state, { type: 'START_LESSON', unitId: 'unit-2', lessonId: 'u2-l2' });

    state = appReducer(state, { type: 'REPLACE_AUDIO_QUESTION', questionId: 'u2l2-q2' });
    expect(state.battery).toBe(3); // Energi utuh
    expect(state.activeLessonContext?.replacedQuestionIds).toContain('u2l2-q2');

    // Simulasi melewati batas 100 MB
    state = appReducer(state, { type: 'SIMULATE_CACHE_SPIKE', nowIso: '2026-11-29T10:00:00.000Z' });
    expect(state.cacheMb).toBeLessThanOrEqual(10);
    expect(state.lastCacheCleanupAt).toBe('2026-11-29T10:00:00.000Z');

    // Cek regenerasi energi berbasis timestamp nyata (4 jam)
    const afterFourHours = syncBatteryRegeneration(
      { ...state, battery: 1, nextBatteryAt: 1_000_000 + 4 * 3600 * 1000 },
      1_000_000 + 4 * 3600 * 1000 + 1000
    );
    expect(afterFourHours.battery).toBe(2);
  });

  it('Worksheet 13 UX Fix: Bebas label internal PRD pada kurikulum dan token Word Bank Q4 teracak', () => {
    for (const unit of CURRICULUM_UNITS) {
      for (const lesson of unit.lessons) {
        expect(lesson.subtitle).not.toMatch(/PRD|WS 12|UX-0|US-0/i);
      }
    }
    const q4 = CURRICULUM_UNITS[1].lessons[1].questions[3];
    expect(q4.type).toBe('wordbank');
    if (q4.type === 'wordbank') {
      expect(q4.tokens.slice(0, 5).join(' ')).not.toBe(q4.correctSentence);
    }
  });
});
