import React, { useState } from 'react';
import { BookOpen, Check, ChevronDown, ChevronUp, Lock, Play, Star, Trophy, Zap } from 'lucide-react';
import { CURRICULUM_UNITS } from '../data/curriculum';
import type { AppState, LessonItem, UnitItem } from '../types';
import { OwlMascot } from '../components/DuoAssets';

interface HomeScreenProps {
  state: AppState;
  onOpenGrammar: (unitId: string) => void;
  onStartLesson: (unit: UnitItem, lesson: LessonItem) => void;
  onOpenRefill: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  state,
  onOpenGrammar,
  onStartLesson,
  onOpenRefill
}) => {
  // Urutan kronologis Bagian 1 -> Bagian 2 -> Bagian 3; unit yang sudah 100% tuntas diringkas agar Unit Aktif langsung terlihat
  const [expandedUnitIds, setExpandedUnitIds] = useState<string[]>([]);
  const orderedUnits = CURRICULUM_UNITS;

  const isLessonUnlocked = (unit: UnitItem, lesson: LessonItem, globalIndex: number): boolean => {
    if (state.completedLessonIds.includes(lesson.id)) return true;
    if (globalIndex === 0) return true;
    const prevLesson = unit.lessons[lesson.order - 2];
    if (prevLesson) return state.completedLessonIds.includes(prevLesson.id);
    if (unit.id === 'unit-3') {
      return state.completedLessonIds.includes('u2-l2');
    }
    return true;
  };

  const toggleExpandUnit = (unitId: string) => {
    setExpandedUnitIds((prev) =>
      prev.includes(unitId) ? prev.filter((id) => id !== unitId) : [...prev, unitId]
    );
  };

  const allLessonsFlat = orderedUnits.flatMap((u) => u.lessons);
  const firstPending = allLessonsFlat.find((l) => !state.completedLessonIds.includes(l.id));
  const primaryActiveLessonId = firstPending?.id ?? 'u2-l2';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="free-pill">
        <span>✓ Akun Gratis Aktif — Tanpa Biaya</span>
        <span style={{ fontSize: 11.5 }}>Bebas Pop-up Iklan</span>
      </div>

      {/* Banner pemulihan energi khusus layar seluler saat energi < 5 agar mudah ditemukan */}
      {state.battery < state.maxBattery && (
        <div className={`mobile-energy-banner ${state.battery === 0 ? 'zero' : ''}`}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span
              style={{
                fontSize: 12.5,
                fontWeight: 900,
                color: state.battery === 0 ? '#991B1B' : '#B45309'
              }}
            >
              ⚡ Kuota Energi {state.battery}/{state.maxBattery}
            </span>
            <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ink)' }}>
              {state.battery === 0
                ? 'Energi habis! Pulihkan gratis sekarang.'
                : 'Tambah +2 energi gratis via Kuis Kilat.'}
            </span>
          </div>
          <button className="duo-btn green sm" onClick={onOpenRefill}>
            <Zap size={14} fill="#FFFFFF" />
            <span>Isi Ulang (+2)</span>
          </button>
        </div>
      )}

      {orderedUnits.map((unit) => {
        const doneCount = unit.lessons.filter((l) =>
          state.completedLessonIds.includes(l.id)
        ).length;
        const unitPct = Math.round((doneCount / unit.lessons.length) * 100);
        const themeClass = `theme-${unit.theme}`;
        const containsActiveLesson = unit.lessons.some((l) => l.id === primaryActiveLessonId);
        const isCompletedCollapsed =
          unitPct === 100 && !containsActiveLesson && !expandedUnitIds.includes(unit.id);

        return (
          <section key={unit.id} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className={`unit-banner ${themeClass}`}>
              <div className="unit-banner-head">
                <div>
                  <div className="lbl-xs" style={{ opacity: 0.92 }}>
                    {unit.sectionLabel}
                  </div>
                  <div style={{ fontSize: 19, fontWeight: 900, marginTop: 2 }}>{unit.title}</div>
                  <div style={{ fontSize: 12.5, fontWeight: 600, opacity: 0.95, marginTop: 3 }}>
                    {unit.description}
                  </div>
                </div>
                <span
                  style={{
                    background: 'rgba(255,255,255,0.22)',
                    padding: '4px 10px',
                    borderRadius: 999,
                    fontSize: 11.5,
                    fontWeight: 900,
                    whiteSpace: 'nowrap'
                  }}
                >
                  {unitPct}% Tuntas
                </span>
              </div>

              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button
                  className="guidebook-btn"
                  style={{ flex: 1 }}
                  onClick={() => onOpenGrammar(unit.id)}
                >
                  <BookOpen size={16} strokeWidth={2.5} />
                  <span>Baca Catatan Tata Bahasa (Grammar Notes)</span>
                </button>
                {unitPct === 100 && !containsActiveLesson && (
                  <button
                    className="guidebook-btn"
                    onClick={() => toggleExpandUnit(unit.id)}
                    aria-expanded={!isCompletedCollapsed}
                  >
                    {isCompletedCollapsed ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
                    <span>{isCompletedCollapsed ? 'Lihat Pelajaran' : 'Ringkas'}</span>
                  </button>
                )}
              </div>
            </div>

            {!isCompletedCollapsed && (
              <div className="path-stack">
                {unit.lessons.map((lesson, idx) => {
                  const done = state.completedLessonIds.includes(lesson.id);
                  const isActive = lesson.id === primaryActiveLessonId;
                  const unlocked = isLessonUnlocked(unit, lesson, idx);
                  const offsetX = idx % 3 === 0 ? -36 : idx % 3 === 1 ? 16 : -28;

                  return (
                    <div key={lesson.id} className="path-row">
                      <div
                        className="path-node-col"
                        style={{ transform: `translateX(${offsetX}px)` }}
                      >
                        {isActive && (
                          <button
                            className="start-bubble"
                            onClick={() => onStartLesson(unit, lesson)}
                          >
                            {done ? 'ULANGI' : 'MULAI'}
                          </button>
                        )}

                        <button
                          className={`node-btn ${done && !isActive ? 'done' : isActive || unlocked ? 'active' : 'locked'}`}
                          disabled={!unlocked && !isActive}
                          onClick={() => onStartLesson(unit, lesson)}
                          aria-label={`${lesson.title} — ${done ? 'Selesai' : unlocked ? 'Mulai' : 'Terkunci'}`}
                        >
                          {done && !isActive ? (
                            <Check size={28} strokeWidth={3.2} />
                          ) : isActive || unlocked ? (
                            done ? (
                              <Star size={28} strokeWidth={2.6} />
                            ) : (
                              <Play size={28} fill="#FFFFFF" strokeWidth={2} />
                            )
                          ) : (
                            <Lock size={24} strokeWidth={2.5} />
                          )}
                        </button>

                        <span
                          style={{
                            fontSize: 12.5,
                            fontWeight: 800,
                            color: isActive ? 'var(--duo-green-ink)' : 'var(--ink-muted)',
                            textAlign: 'center'
                          }}
                        >
                          Pelajaran {lesson.order}: {lesson.title}
                        </span>
                        <span style={{ fontSize: 11, color: 'var(--ink-muted)', fontWeight: 600 }}>
                          {lesson.subtitle}
                        </span>
                      </div>

                      {isActive && (
                        <div className="owl-anchor">
                          <OwlMascot mood="happy" size={76} />
                        </div>
                      )}
                    </div>
                  );
                })}

                <div className="path-row">
                  <div className="path-node-col">
                    <div
                      className={`node-btn ${unitPct === 100 ? 'done' : 'locked'}`}
                      style={{ cursor: 'default' }}
                    >
                      <Trophy size={26} strokeWidth={2.5} />
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--ink-muted)' }}>
                      Trofi {unit.title}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
};
