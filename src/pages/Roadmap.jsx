import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Clock,
  RotateCcw,
  Search,
  AlertCircle,
  X,
} from 'lucide-react';
import { CURRICULUM } from '../data/curriculum';
import { TOPIC_GUIDES } from '../data/topicGuides';
import {
  STUDY_SUBJECTS,
  getCardPreviewSentence,
  getDefaultTrackForLesson,
  getLessonBadgeMeta,
  matchesStudyPart,
  matchesStudySubject,
  matchesTargetMode,
  normalizeVietnamese,
} from '../utils/studyEngine';
import MathMarkdown from '../components/MathMarkdown';

const MASTERY_META = {
  unlearned: {
    label: 'Chưa học',
    textClass: 'text-[var(--mastery-unlearned)] dark:text-[var(--text-muted)]',
    Icon: Circle,
  },
  review: {
    label: 'Cần ôn',
    textClass: 'text-[var(--mastery-review)]',
    Icon: AlertCircle,
  },
  mastered: {
    label: 'Thành thạo',
    textClass: 'text-[var(--mastery-mastered)]',
    Icon: CheckCircle2,
  },
};

const TIER_BADGE_CLASSES = {
  core: 'border border-[var(--mastery-mastered-border)] bg-[var(--mastery-mastered-soft)] text-[var(--mastery-mastered)]',
  target: 'border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)]',
  advanced: 'border border-[var(--mastery-review-border)] bg-[var(--mastery-review-soft)] text-[var(--mastery-review)]',
  khtn: 'studio-khtn-stamp',
};

export function Roadmap({
  masteryMap = {},
  targetMode = 'khtn-so',
  notesMap = {},
  initialSubject = 'all',
  initialPart = 'all',
  onOpenLesson,
}) {
  const [selectedSubject, setSelectedSubject] = useState(initialSubject || 'all');
  const [selectedPart, setSelectedPart] = useState(initialPart || 'all');
  const [masteryFilter, setMasteryFilter] = useState('all');
  const [showAll84, setShowAll84] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setSelectedSubject(initialSubject || 'all');
    setSelectedPart(initialPart || 'all');
  }, [initialSubject, initialPart]);

  const effectiveMode = showAll84 ? 'khtn-so' : targetMode;
  const normQuery = useMemo(() => normalizeVietnamese(searchQuery), [searchQuery]);

  const visibleSubjects = useMemo(
    () => STUDY_SUBJECTS.filter((s) => matchesTargetMode(s.track, effectiveMode)),
    [effectiveMode]
  );

  // Preserve exact recommended study order from CURRICULUM (Bài 1 -> cuối within each visible subject)
  const studyOrderByLessonId = useMemo(() => {
    const map = new Map();
    for (const subj of visibleSubjects) {
      let idx = 1;
      for (const lesson of CURRICULUM) {
        if (matchesStudySubject(subj, lesson, effectiveMode)) {
          map.set(lesson.id, idx);
          idx += 1;
        }
      }
    }
    return map;
  }, [visibleSubjects, effectiveMode]);

  const visibleBase = useMemo(() => {
    return CURRICULUM.filter((lesson) => {
      const track = TOPIC_GUIDES[lesson.id]?.targetTrack || getDefaultTrackForLesson(lesson);
      return matchesTargetMode(track, effectiveMode);
    });
  }, [effectiveMode]);

  const activeSubjectObj = useMemo(
    () => visibleSubjects.find((s) => s.id === selectedSubject) || null,
    [visibleSubjects, selectedSubject]
  );

  const filteredLessons = useMemo(() => {
    return visibleBase.filter((lesson) => {
      if (activeSubjectObj) {
        if (!matchesStudySubject(activeSubjectObj, lesson, effectiveMode)) return false;
        if (selectedPart !== 'all') {
          const partObj = activeSubjectObj.parts.find((p) => p.id === selectedPart);
          if (partObj && !matchesStudyPart(activeSubjectObj, partObj, lesson, effectiveMode)) {
            return false;
          }
        }
      }

      const m = masteryMap[lesson.id] || 'unlearned';
      if (masteryFilter !== 'all' && m !== masteryFilter) return false;

      if (normQuery) {
        const guide = TOPIC_GUIDES[lesson.id];
        const badge = getLessonBadgeMeta(lesson);
        const hay = normalizeVietnamese(
          `${lesson.id} ${lesson.title} ${lesson.subject} ${lesson.group || ''} ${badge.partLabel} ${badge.tierLabel} ${guide?.intuition15s || ''}`
        );
        if (!hay.includes(normQuery)) return false;
      }

      return true;
    });
  }, [visibleBase, activeSubjectObj, selectedPart, effectiveMode, masteryFilter, normQuery, masteryMap]);

  // Group into clear Subject + Exam Part sections in exact study order
  const groupedSections = useMemo(() => {
    const targetSubjects = activeSubjectObj ? [activeSubjectObj] : visibleSubjects;
    const sections = [];

    for (const subj of targetSubjects) {
      const targetParts =
        activeSubjectObj && selectedPart !== 'all'
          ? subj.parts.filter((p) => p.id === selectedPart)
          : subj.parts;

      for (const part of targetParts) {
        const allInPart = visibleBase.filter((c) =>
          matchesStudyPart(subj, part, c, effectiveMode)
        );
        const lessons = filteredLessons.filter((c) =>
          matchesStudyPart(subj, part, c, effectiveMode)
        );
        if (lessons.length === 0) continue;

        const masteredCount = allInPart.filter((c) => masteryMap[c.id] === 'mastered').length;
        const reviewCount = allInPart.filter((c) => masteryMap[c.id] === 'review').length;

        sections.push({
          id: `${subj.id}-${part.id}`,
          subjectLabel: subj.shortLabel,
          isKhtn: subj.track === 'khtn',
          title: part.label,
          totalCount: allInPart.length,
          masteredCount,
          reviewCount,
          lessons,
        });
      }
    }

    return sections;
  }, [activeSubjectObj, visibleSubjects, visibleBase, selectedPart, effectiveMode, filteredLessons, masteryMap]);

  const handleSelectSubject = (subjId) => {
    setSelectedSubject(subjId);
    setSelectedPart('all');
  };

  const resetFilters = () => {
    setSelectedSubject('all');
    setSelectedPart('all');
    setMasteryFilter('all');
    setSearchQuery('');
  };

  return (
    <div className="space-y-6">
      {/* Header & 2-Level Subject -> Exam Part Controls */}
      <section className="studio-card-featured overflow-hidden">
        <div aria-hidden="true" className="h-1 w-full bg-[var(--volt)]" />
        <div className="p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="font-display text-xl sm:text-2xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)]">
                Lộ trình <span className="highlighter-swipe">{visibleBase.length} chuyên đề</span>
              </h1>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-0.5">
                {effectiveMode === 'so-hn'
                  ? 'Chọn đúng Môn & Câu thi bên dưới — các bài đã được đánh số thứ tự học từ dễ đến khó (Sở HN + Văn 2018 + Casio).'
                  : 'Chọn đúng Môn & Phần thi bên dưới — đủ 84 bài theo thứ tự học gợi ý (Toán Sở HN, Ngữ văn 2018, Chuyên KHTN & Casio).'}
              </p>
            </div>

            <div className="flex items-center gap-3">
              {targetMode === 'so-hn' && (
                <button
                  type="button"
                  onClick={() => setShowAll84((v) => !v)}
                  className="studio-chip rounded-lg px-3 py-1.5 text-xs font-bold whitespace-nowrap"
                >
                  {showAll84 ? 'Lọc lại theo Sở HN' : 'Hiện cả 84 bài'}
                </button>
              )}
              <span className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-xs font-bold tabular-nums text-[var(--text-primary)]">
                {filteredLessons.length}/{visibleBase.length} bài
              </span>
            </div>
          </div>

          {/* Level 1: Subject Tabs */}
          <div className="space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              1. Chọn môn học
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => handleSelectSubject('all')}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all whitespace-nowrap ${
                  selectedSubject === 'all'
                    ? 'bg-[var(--volt)] text-[#111110] border-[1.5px] border-[#111110] shadow-[0_2px_0_#111110] dark:shadow-[0_2px_0_#000000]'
                    : 'border-[1.5px] border-transparent bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                Tất cả môn ({visibleBase.length})
              </button>
              {visibleSubjects.map((s) => {
                const count = visibleBase.filter((c) =>
                  matchesStudySubject(s, c, effectiveMode)
                ).length;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => handleSelectSubject(s.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all whitespace-nowrap ${
                      selectedSubject === s.id
                        ? 'bg-[var(--volt)] text-[#111110] border-[1.5px] border-[#111110] shadow-[0_2px_0_#111110] dark:shadow-[0_2px_0_#000000]'
                        : 'border-[1.5px] border-transparent bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {s.shortLabel} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Level 2: Part / Exam Question Filter (shown when a subject with >1 part is active) */}
          {activeSubjectObj && activeSubjectObj.parts.length > 1 && (
            <div className="space-y-2 pt-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                2. Chọn phần / câu thi trong {activeSubjectObj.shortLabel}
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedPart('all')}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                    selectedPart === 'all'
                      ? 'border border-[var(--border-ink)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[0_1px_0_#111110] dark:shadow-none'
                      : 'border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Tất cả phần
                </button>
                {activeSubjectObj.parts.map((p) => {
                  const pCount = visibleBase.filter((c) =>
                    matchesStudyPart(activeSubjectObj, p, c, effectiveMode)
                  ).length;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedPart(p.id)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                        selectedPart === p.id
                          ? 'border border-[var(--border-ink)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[0_1px_0_#111110] dark:shadow-none'
                          : 'border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {p.shortLabel} ({pCount})
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Search & 3-State Mastery Filter */}
          <div className="flex flex-col md:flex-row gap-3 pt-1">
            <div className="relative flex-1">
              <Search className="h-4 w-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm theo tên phần (căn thức, vi-ét, tứ giác nội tiếp, 200 chữ, số học, dirichlet)..."
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] pl-10 pr-9 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:bg-[var(--bg-surface)] focus:border-[var(--brand)] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Xóa từ khóa"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div
              role="group"
              aria-label="Lọc theo mức độ làm chủ"
              className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-1 shrink-0"
            >
              {[
                { id: 'all', label: 'Tất cả' },
                { id: 'unlearned', label: 'Chưa học' },
                { id: 'review', label: 'Cần ôn' },
                { id: 'mastered', label: 'Thành thạo' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setMasteryFilter(opt.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                    masteryFilter === opt.id
                      ? 'bg-[var(--bg-surface)] text-[var(--brand)] shadow-xs'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Grouped Lesson Lists by Exam Part / Study Order */}
      {groupedSections.length === 0 ? (
        <div className="notebook-surface p-10 text-center space-y-3">
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            Không có chuyên đề nào khớp với bộ lọc hiện tại.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-4 py-2 text-xs font-semibold text-[var(--brand-on)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Đặt lại bộ lọc</span>
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {groupedSections.map((group) => {
            const total = group.totalCount || 1;
            const mPct = Math.round((group.masteredCount / total) * 100);
            const rPct = Math.round((group.reviewCount / total) * 100);

            return (
              <section key={group.id} className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] font-bold text-[var(--text-secondary)]">
                      {group.subjectLabel}
                    </span>
                    <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                      {group.title}
                    </h2>
                    {group.isKhtn && (
                      <span className="studio-khtn-stamp rounded-sm px-1.5 py-0.5 text-[10px] leading-none">
                        KHTN
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-2.5 w-28 overflow-hidden rounded-sm border border-[var(--border-ink)]/30 dark:border-[var(--border-strong)] bg-[var(--mastery-unlearned-soft)]">
                      {mPct > 0 && (
                        <div style={{ width: `${mPct}%` }} className="bg-[var(--mastery-mastered)]" />
                      )}
                      {rPct > 0 && (
                        <div style={{ width: `${rPct}%` }} className="bg-[var(--mastery-review)]" />
                      )}
                    </div>
                    <span className="font-mono text-xs font-bold tabular-nums text-[var(--text-primary)]">
                      {group.masteredCount}/{group.totalCount}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {group.lessons.map((lesson) => {
                    const mState = masteryMap[lesson.id] || 'unlearned';
                    const meta = MASTERY_META[mState] || MASTERY_META.unlearned;
                    const MasteryIcon = meta.Icon;
                    const guide = TOPIC_GUIDES[lesson.id];
                    const hasNote = Boolean(notesMap[lesson.id]?.trim());
                    const badge = getLessonBadgeMeta(lesson);
                    const orderNum = studyOrderByLessonId.get(lesson.id);

                    return (
                      <article
                        key={lesson.id}
                        className="notebook-surface-interactive p-4 sm:p-5 flex flex-col justify-between gap-3.5"
                      >
                        <div className="space-y-2">
                          {/* Plain Vietnamese Study Order + Exam Part + Goal Tier */}
                          <div className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--text-muted)]">
                            {orderNum && (
                              <span className="rounded bg-[var(--volt-soft)] dark:bg-[#22290F] px-1.5 py-0.5 font-mono text-[11px] font-bold text-[#111110] dark:text-[#C8F135]">
                                Bài {orderNum}
                              </span>
                            )}
                            <span
                              className={`rounded-sm px-1.5 py-0.5 text-[10.5px] font-bold leading-none ${TIER_BADGE_CLASSES[badge.tierTone]}`}
                            >
                              {badge.tierLabel}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {lesson.estimatedTime}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono text-[10.5px] uppercase opacity-70">
                              {lesson.id}
                            </span>
                            {hasNote && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-medium text-[var(--brand)]">Có ghi chú</span>
                              </>
                            )}
                          </div>

                          <h3 className="text-[15px] font-bold text-[var(--text-primary)] leading-snug">
                            {lesson.title}
                          </h3>

                          {guide?.intuition15s && (
                            <div className="text-xs text-[var(--text-secondary)] leading-relaxed">
                              <MathMarkdown
                                content={getCardPreviewSentence(guide.intuition15s)}
                                inline
                              />
                            </div>
                          )}
                        </div>

                        <div className="flex items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
                          <span
                            className={`inline-flex items-center gap-1.5 text-xs font-semibold ${meta.textClass}`}
                          >
                            <MasteryIcon className="h-3.5 w-3.5" />
                            <span>{meta.label}</span>
                          </span>

                          <button
                            type="button"
                            onClick={() => onOpenLesson?.(lesson.id)}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--bg-subtle)] hover:bg-[var(--brand)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--brand-on)] transition-colors"
                          >
                            <span>Vào học</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Roadmap;
