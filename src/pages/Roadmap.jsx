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
import { CURRICULUM, compareLessonId } from '../data/curriculum';
import { TOPIC_GUIDES } from '../data/topicGuides';
import {
  ACADEMIC_BRANCHES,
  getCardPreviewSentence,
  getDefaultTrackForLesson,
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

export function Roadmap({
  masteryMap = {},
  targetMode = 'khtn-so',
  notesMap = {},
  initialBranch = 'all',
  onOpenLesson,
}) {
  const [selectedBranch, setSelectedBranch] = useState(initialBranch || 'all');
  const [masteryFilter, setMasteryFilter] = useState('all');
  const [showAll84, setShowAll84] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setSelectedBranch(initialBranch || 'all');
  }, [initialBranch]);

  const effectiveMode = showAll84 ? 'khtn-so' : targetMode;
  const normQuery = useMemo(() => normalizeVietnamese(searchQuery), [searchQuery]);

  const visibleBranches = useMemo(
    () => ACADEMIC_BRANCHES.filter((b) => matchesTargetMode(b.track, effectiveMode)),
    [effectiveMode]
  );

  const visibleBase = useMemo(() => {
    return CURRICULUM.filter((lesson) => {
      const track = TOPIC_GUIDES[lesson.id]?.targetTrack || getDefaultTrackForLesson(lesson);
      return matchesTargetMode(track, effectiveMode);
    }).sort((a, b) => compareLessonId(a.id, b.id));
  }, [effectiveMode]);

  const filteredLessons = useMemo(() => {
    return visibleBase.filter((lesson) => {
      if (selectedBranch !== 'all') {
        const branchObj = ACADEMIC_BRANCHES.find((b) => b.id === selectedBranch);
        if (branchObj && !branchObj.match(lesson)) return false;
      }

      const m = masteryMap[lesson.id] || 'unlearned';
      if (masteryFilter !== 'all' && m !== masteryFilter) return false;

      if (normQuery) {
        const guide = TOPIC_GUIDES[lesson.id];
        const hay = normalizeVietnamese(
          `${lesson.id} ${lesson.title} ${lesson.subject} ${lesson.group || ''} ${guide?.intuition15s || ''}`
        );
        if (!hay.includes(normQuery)) return false;
      }

      return true;
    });
  }, [visibleBase, selectedBranch, masteryFilter, normQuery, masteryMap]);

  const groupedSections = useMemo(() => {
    const targetBranches =
      selectedBranch === 'all'
        ? visibleBranches
        : visibleBranches.filter((b) => b.id === selectedBranch);

    return targetBranches
      .map((branch) => {
        const allInBranch = CURRICULUM.filter((c) => branch.match(c));
        const masteredCount = allInBranch.filter((c) => masteryMap[c.id] === 'mastered').length;
        const reviewCount = allInBranch.filter((c) => masteryMap[c.id] === 'review').length;
        const lessons = filteredLessons.filter((c) => branch.match(c));
        return {
          ...branch,
          totalCount: allInBranch.length,
          masteredCount,
          reviewCount,
          lessons,
        };
      })
      .filter((g) => g.lessons.length > 0);
  }, [visibleBranches, selectedBranch, filteredLessons, masteryMap]);

  const resetFilters = () => {
    setSelectedBranch('all');
    setMasteryFilter('all');
    setSearchQuery('');
  };

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <section className="studio-card-featured overflow-hidden">
        <div aria-hidden="true" className="h-1 w-full bg-[var(--volt)]" />
        <div className="p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="font-display text-xl sm:text-2xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)]">
                Lộ trình <span className="highlighter-swipe">{visibleBase.length} chuyên đề</span>
              </h1>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-0.5">
                {effectiveMode === 'so-hn'
                  ? 'Đang lọc theo mục tiêu Công lập Sở Hà Nội (Toán Sở + Văn 2018 + Chiến thuật).'
                  : 'Hiển thị đầy đủ 84 chuyên đề (Toán Sở HN, Ngữ văn 2018, Toán Chuyên KHTN & Casio).'}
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

          {/* Branch Filter Tabs */}
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedBranch('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all whitespace-nowrap ${
                selectedBranch === 'all'
                  ? 'bg-[var(--volt)] text-[#111110] border-[1.5px] border-[#111110] shadow-[0_2px_0_#111110] dark:shadow-[0_2px_0_#000000]'
                  : 'border-[1.5px] border-transparent bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              Tất cả phân môn
            </button>
            {visibleBranches.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setSelectedBranch(b.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all whitespace-nowrap ${
                  selectedBranch === b.id
                    ? 'bg-[var(--volt)] text-[#111110] border-[1.5px] border-[#111110] shadow-[0_2px_0_#111110] dark:shadow-[0_2px_0_#000000]'
                    : 'border-[1.5px] border-transparent bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>

        {/* Search & 3-State Mastery Filter */}
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="h-4 w-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm không dấu theo tên bài, mã bài (so-10, sh-2, hh-1, vi-et, dirichlet)..."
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

      {/* Grouped Lesson Lists */}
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
                  <div>
                    <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                      {group.label}
                    </h2>
                    <p className="text-xs text-[var(--text-muted)]">{group.subtitle}</p>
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

                    return (
                      <article
                        key={lesson.id}
                        className="notebook-surface-interactive p-4 sm:p-5 flex flex-col justify-between gap-3.5"
                      >
                        <div className="space-y-2">
                          {/* Clean Metadata Line */}
                          <div className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--text-muted)]">
                            <span className="rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[11px] font-bold uppercase text-[var(--text-primary)]">
                              {lesson.id}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{lesson.difficulty}</span>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {lesson.estimatedTime}
                            </span>
                            {guide?.targetTrack === 'khtn' && (
                              <span className="studio-khtn-stamp rounded-sm px-1.5 py-0.5 text-[10px] leading-none">
                                KHTN
                              </span>
                            )}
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
