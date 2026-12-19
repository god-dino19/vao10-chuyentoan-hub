import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  CalendarClock,
  Check,
  Edit3,
  Flame,
  FlaskConical,
  Play,
  RefreshCw,
  RotateCcw,
  ShieldAlert,
  Zap,
} from 'lucide-react';
import { CURRICULUM, compareLessonId } from '../data/curriculum';
import { TOPIC_GUIDES } from '../data/topicGuides';
import {
  ACADEMIC_BRANCHES,
  STUDY_SUBJECTS,
  formatLatexExpression,
  getCardPreviewSentence,
  getDefaultTrackForLesson,
  getLessonBadgeMeta,
  matchesStudyPart,
  matchesTargetMode,
} from '../utils/studyEngine';
import MathMarkdown from '../components/MathMarkdown';

function getDaysUntil(dateStr) {
  if (!dateStr) return null;
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3) return null;
  const target = new Date(parts[0], parts[1] - 1, parts[2]);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diff = Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(0, diff);
}

const FLASHCARD_TOPIC_IDS = [
  'so-3',
  'so-10',
  'so-14',
  'ds-3',
  'sh-2',
  'hh-1',
  'hh-3',
  'th-1',
];

export function Dashboard({
  masteryMap = {},
  targetMode = 'khtn-so',
  mistakes = [],
  streak = 0,
  todayCount = 0,
  dailyGoal = 2,
  lastLessonId = null,
  examTargetDate = '',
  onChangeExamTargetDate,
  onOpenLesson,
  onOpenBranch,
  onOpenStudyPart,
  onNavigateTab,
  onOpenLab,
}) {
  const [editingDate, setEditingDate] = useState(false);
  const [draftDate, setDraftDate] = useState(examTargetDate);
  const [flashIdx, setFlashIdx] = useState(0);
  const [flashFlipped, setFlashFlipped] = useState(false);

  const visibleCurriculum = useMemo(() => {
    return CURRICULUM.filter((item) => {
      const track = TOPIC_GUIDES[item.id]?.targetTrack || getDefaultTrackForLesson(item);
      return matchesTargetMode(track, targetMode);
    }).sort((a, b) => compareLessonId(a.id, b.id));
  }, [targetMode]);

  const recommendedLesson = useMemo(() => {
    if (lastLessonId) {
      const found = visibleCurriculum.find((item) => item.id === lastLessonId);
      if (found) return found;
    }
    const reviewFirst = visibleCurriculum.find((item) => masteryMap[item.id] === 'review');
    if (reviewFirst) return reviewFirst;
    const unlearnedFirst = visibleCurriculum.find(
      (item) => !masteryMap[item.id] || masteryMap[item.id] === 'unlearned'
    );
    return unlearnedFirst || visibleCurriculum[0] || CURRICULUM[0];
  }, [lastLessonId, visibleCurriculum, masteryMap]);

  const branchRows = useMemo(() => {
    return ACADEMIC_BRANCHES.filter((branch) =>
      matchesTargetMode(branch.track, targetMode)
    ).map((branch) => {
      const items = CURRICULUM.filter((c) => branch.match(c));
      let mastered = 0;
      let review = 0;
      let unlearned = 0;
      for (const item of items) {
        const m = masteryMap[item.id] || 'unlearned';
        if (m === 'mastered') mastered += 1;
        else if (m === 'review') review += 1;
        else unlearned += 1;
      }
      const total = items.length || 1;
      return {
        ...branch,
        total: items.length,
        mastered,
        review,
        unlearned,
        masteredPct: Math.round((mastered / total) * 100),
        reviewPct: Math.round((review / total) * 100),
      };
    });
  }, [targetMode, masteryMap]);

  const overallCounts = useMemo(() => {
    let mastered = 0;
    let review = 0;
    for (const item of visibleCurriculum) {
      const m = masteryMap[item.id] || 'unlearned';
      if (m === 'mastered') mastered += 1;
      else if (m === 'review') review += 1;
    }
    return {
      total: visibleCurriculum.length,
      mastered,
      review,
      unlearned: visibleCurriculum.length - mastered - review,
    };
  }, [visibleCurriculum, masteryMap]);

  const reviewQueue = useMemo(() => {
    return visibleCurriculum.filter((item) => masteryMap[item.id] === 'review').slice(0, 6);
  }, [visibleCurriculum, masteryMap]);

  const topMistakeTags = useMemo(() => {
    const counts = new Map();
    for (const m of mistakes || []) {
      const tag = m.errorType || 'Sai ĐKXĐ';
      counts.set(tag, (counts.get(tag) || 0) + 1);
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4);
  }, [mistakes]);

  const flashCards = useMemo(() => {
    const ids = FLASHCARD_TOPIC_IDS.filter((id) => Boolean(TOPIC_GUIDES[id]));
    const pool = ids.length > 0 ? ids : Object.keys(TOPIC_GUIDES).slice(0, 8);
    return pool.map((id) => {
      const guide = TOPIC_GUIDES[id];
      const meta = CURRICULUM.find((c) => c.id === id);
      return {
        topicId: id,
        title: meta?.title || id,
        front: guide?.keyLemmas?.[0] || meta?.title || id,
        back: guide?.intuition15s || '',
      };
    });
  }, []);

  const recommendedBadge = useMemo(
    () => getLessonBadgeMeta(recommendedLesson),
    [recommendedLesson]
  );

  const quickPickSubjects = useMemo(
    () => STUDY_SUBJECTS.filter((s) => matchesTargetMode(s.track, targetMode)),
    [targetMode]
  );

  const activeFlash = flashCards[flashIdx % Math.max(1, flashCards.length)];
  const daysRemaining = useMemo(() => getDaysUntil(examTargetDate), [examTargetDate]);

  const handleSaveDate = () => {
    onChangeExamTargetDate?.(draftDate);
    setEditingDate(false);
  };

  return (
    <div className="space-y-6">
      {/* Page Title Row (youth-editorial Highlighter Studio) */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-[28px] font-extrabold tracking-[-0.03em] text-[var(--text-primary)] leading-tight">
            Bàn học <span className="highlighter-swipe">hôm nay</span>
          </h1>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-1">
            {targetMode === 'so-hn'
              ? `Lộ trình Công lập Sở GD&ĐT Hà Nội · ${overallCounts.total} chuyên đề trọng tâm`
              : `Lộ trình Chuyên Toán KHTN + Sở Hà Nội · Đủ ${overallCounts.total} chuyên đề`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigateTab?.('cheatsheets', 'reflex45s')}
            className="studio-chip inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold whitespace-nowrap"
          >
            <Zap className="h-3.5 w-3.5 text-[#111110] dark:text-[#C8F135]" />
            <span>Phản xạ 45s</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab?.('cheatsheets', 'mistakes')}
            className="studio-chip inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold whitespace-nowrap"
          >
            <BookMarked className="h-3.5 w-3.5 text-[var(--mastery-review)]" />
            <span>Sổ tay lỗi sai</span>
            <span className="font-mono text-[11px] tabular-nums opacity-75">
              ({mistakes.length})
            </span>
          </button>
        </div>
      </div>

      {/* Asymmetric 2-Column Bento Grid (~68% Left / ~32% Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN (~68% -> 8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* 1. Featured Studio Resume Card (ink frame + 4px Volt top bar + hard offset shadow + geometric parabola line-art) */}
          <section className="studio-card-featured relative overflow-hidden">
            {/* Thin 4px Stabilo Volt top marker bar */}
            <div aria-hidden="true" className="h-1 w-full bg-[var(--volt)]" />

            {/* Subtle geometric parabola & compass line-art watermark on right edge */}
            <svg
              aria-hidden="true"
              viewBox="0 0 220 150"
              className="pointer-events-none absolute right-2 bottom-0 h-36 w-52 text-[var(--text-primary)] opacity-[0.06] dark:opacity-[0.09]"
              fill="none"
            >
              <line x1="16" y1="126" x2="208" y2="126" stroke="currentColor" strokeWidth="1.2" />
              <line x1="112" y1="12" x2="112" y2="142" stroke="currentColor" strokeWidth="1.2" />
              <path d="M 38 18 Q 112 226 186 18" stroke="currentColor" strokeWidth="2" />
              <line x1="28" y1="98" x2="196" y2="30" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
              <circle cx="112" cy="76" r="46" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 4" />
              <circle cx="62" cy="84" r="4" fill="currentColor" />
              <circle cx="154" cy="47" r="4" fill="currentColor" />
            </svg>

            <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6">
              <div className="space-y-2 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="volt-pill inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 font-mono text-[11px] tracking-tight">
                    <span>{recommendedBadge.subjectLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{recommendedBadge.partLabel}</span>
                  </span>
                  <span className="font-semibold text-[var(--text-secondary)]">
                    Gợi ý học tiếp theo · {recommendedBadge.tierLabel}
                  </span>
                </div>
                <h2 className="font-display text-lg sm:text-[20px] font-extrabold tracking-[-0.025em] text-[var(--text-primary)] leading-snug">
                  {recommendedLesson.title}
                </h2>
                <div className="text-xs sm:text-[13.5px] text-[var(--text-secondary)] leading-relaxed">
                  <MathMarkdown
                    content={getCardPreviewSentence(
                      TOPIC_GUIDES[recommendedLesson.id]?.intuition15s ||
                        recommendedLesson.examWeight
                    )}
                    inline
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenLesson?.(recommendedLesson.id)}
                  className="studio-btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold whitespace-nowrap"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>Tiếp tục học</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </section>

          {/* 1.5 Quick Study Picker: Em đang muốn ôn phần nào? */}
          <section className="notebook-surface p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                  Em đang muốn ôn phần nào?
                </h2>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  Chọn đúng môn và câu thi đang cần ôn — web sẽ mở thẳng danh sách bài theo thứ tự từ dễ đến khó.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenStudyPart?.('all', 'all')}
                className="text-xs font-semibold text-[var(--brand)] hover:underline whitespace-nowrap"
              >
                Xem đủ {overallCounts.total} bài →
              </button>
            </div>

            <div className="space-y-3">
              {quickPickSubjects.map((subj) => (
                <div key={subj.id} className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenStudyPart?.(subj.id, 'all')}
                      className="text-xs font-bold text-[var(--text-primary)] hover:underline decoration-[var(--volt)] decoration-2 underline-offset-4"
                    >
                      {subj.label}
                    </button>
                    {subj.track === 'khtn' && (
                      <span className="studio-khtn-stamp rounded-sm px-1.5 py-0.5 text-[10px] leading-none">
                        Chuyên
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {subj.parts.map((part) => {
                      const partCount = visibleCurriculum.filter((c) =>
                        matchesStudyPart(subj, part, c, targetMode)
                      ).length;
                      return (
                        <button
                          key={part.id}
                          type="button"
                          onClick={() => onOpenStudyPart?.(subj.id, part.id)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-ink)] hover:bg-[var(--volt-soft)] dark:hover:bg-[#22290F] dark:hover:text-[#C8F135] transition-colors"
                        >
                          <span>{part.shortLabel}</span>
                          <span className="font-mono text-[10.5px] text-[var(--text-muted)] tabular-nums">
                            ({partCount})
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 2. Branch Mastery Matrix (all real Math/Lit branches, 3-state segmented bars) */}
          <section className="notebook-surface p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                  Ma trận làm chủ theo phân môn
                </h2>
                <p className="text-xs text-[var(--text-muted)] mt-0.5 tabular-nums">
                  Thành thạo {overallCounts.mastered} · Cần ôn {overallCounts.review} · Chưa học{' '}
                  {overallCounts.unlearned} (tổng {overallCounts.total} bài)
                </p>
              </div>

              <div className="flex items-center gap-3 text-[11px] font-semibold text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-[2px] border border-[#111110]/30 bg-[var(--mastery-mastered)]" />
                  Thành thạo
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-[2px] border border-[#111110]/30 bg-[var(--mastery-review)]" />
                  Cần ôn
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-[2px] border border-[#111110]/25 bg-[var(--mastery-unlearned-soft)]" />
                  Chưa học
                </span>
              </div>
            </div>

            <div className="divide-y divide-[var(--border)]">
              {branchRows.map((branch) => (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => onOpenBranch?.(branch.id)}
                  className="group w-full py-3.5 first:pt-0 last:pb-0 text-left transition-colors"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-[var(--text-primary)] group-hover:underline decoration-[var(--volt)] decoration-2 underline-offset-4 transition-colors">
                          {branch.label}
                        </span>
                        {branch.track === 'khtn' && (
                          <span className="studio-khtn-stamp rounded-sm px-1.5 py-0.5 text-[10px] leading-none">
                            Chuyên KHTN
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[var(--text-muted)] mt-0.5 line-clamp-1">
                        {branch.subtitle}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 font-mono text-xs font-bold tabular-nums text-[var(--text-primary)]">
                      <span>
                        <strong className="text-[var(--mastery-mastered)]">{branch.mastered}</strong>
                        <span className="text-[var(--text-muted)]">/{branch.total}</span>
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-[var(--text-muted)] group-hover:translate-x-0.5 group-hover:text-[var(--text-primary)] transition-transform" />
                    </div>
                  </div>

                  {/* Sharp Rectangular 3-State Segmented Mastery Progress Bar */}
                  <div className="mt-2.5 flex h-2.5 w-full overflow-hidden rounded-sm border border-[var(--border-ink)]/30 dark:border-[var(--border-strong)] bg-[var(--mastery-unlearned-soft)]">
                    {branch.masteredPct > 0 && (
                      <div
                        style={{ width: `${branch.masteredPct}%` }}
                        className="h-full bg-[var(--mastery-mastered)] transition-all duration-300"
                      />
                    )}
                    {branch.reviewPct > 0 && (
                      <div
                        style={{ width: `${branch.reviewPct}%` }}
                        className="h-full bg-[var(--mastery-review)] transition-all duration-300"
                      />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* 3. Hàng đợi cần ôn lại */}
          <section className="notebook-surface p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-[var(--text-primary)]">
                  Hàng đợi cần ôn lại
                </h2>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  Các chuyên đề đánh dấu &ldquo;Cần ôn / Dễ sai&rdquo; và ý barem vừa bỏ sót.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab?.('roadmap')}
                className="text-xs font-semibold text-[var(--brand)] hover:underline whitespace-nowrap"
              >
                Xem lộ trình →
              </button>
            </div>

            {reviewQueue.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[var(--border-strong)] p-4 text-xs sm:text-sm text-[var(--text-muted)] flex flex-wrap items-center justify-between gap-3">
                <span>
                  Chưa có bài nào trong hàng đợi cần ôn. Khi học bài, chọn mức &ldquo;Cần ôn / Dễ sai&rdquo; ở thanh bên phải để ghim vào đây.
                </span>
                <button
                  type="button"
                  onClick={() => onOpenLab?.('parabola', 'co-ban')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand)] hover:underline"
                >
                  <FlaskConical className="h-3.5 w-3.5" />
                  <span>Thử 6 Lab Toán tương tác →</span>
                </button>
              </div>
            ) : (
              <div className="divide-y divide-[var(--border)]">
                {reviewQueue.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <div className="text-xs text-[var(--mastery-review)] font-semibold">
                        Cần ôn · {item.id} · {item.subject}
                      </div>
                      <div className="text-sm font-medium text-[var(--text-primary)] truncate">
                        {item.title}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenLesson?.(item.id)}
                      className="shrink-0 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--brand)] hover:text-[var(--brand)]"
                    >
                      Ôn ngay
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* RIGHT RAIL (~32% -> 4 cols) */}
        <aside className="lg:col-span-4 space-y-5">
          {/* 1. Streak + Editable Exam Countdown */}
          <section className="notebook-surface p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
                <CalendarClock className="h-4 w-4 text-[var(--brand)]" />
                <span>Đếm ngược ngày thi</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setDraftDate(examTargetDate);
                  setEditingDate((v) => !v);
                }}
                aria-label="Chỉnh ngày thi mục tiêu"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--brand)] hover:underline"
              >
                <Edit3 className="h-3.5 w-3.5" />
                <span>{examTargetDate ? 'Đổi ngày' : 'Đặt ngày'}</span>
              </button>
            </div>

            {editingDate ? (
              <div className="space-y-2.5">
                <label className="block text-xs text-[var(--text-muted)]">
                  Chọn ngày thi dự kiến của bạn (lưu riêng trên máy):
                </label>
                <input
                  type="date"
                  value={draftDate}
                  onChange={(e) => setDraftDate(e.target.value)}
                  className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 py-2 text-sm text-[var(--text-primary)]"
                />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSaveDate}
                    className="inline-flex items-center gap-1 rounded-lg bg-[var(--brand)] px-3 py-1.5 text-xs font-semibold text-[var(--brand-on)]"
                  >
                    <Check className="h-3.5 w-3.5" />
                    <span>Lưu ngày</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingDate(false)}
                    className="rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Hủy
                  </button>
                </div>
              </div>
            ) : daysRemaining !== null ? (
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <div className="font-mono text-3xl font-bold tabular-nums text-[var(--brand)]">
                    {daysRemaining}
                    <span className="ml-1.5 font-sans text-sm font-medium text-[var(--text-muted)]">
                      ngày nữa
                    </span>
                  </div>
                  <div className="text-xs text-[var(--text-muted)] mt-0.5 font-mono">
                    Mục tiêu: {examTargetDate.split('-').reverse().join('/')}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-xs leading-relaxed text-[var(--text-secondary)]">
                Chưa đặt ngày thi. Bấm <strong>Đặt ngày</strong> để chọn lịch thi Sở Hà Nội hoặc Chuyên KHTN của năm học bạn dự thi.
              </div>
            )}

            <div className="border-t border-[var(--border)] pt-3.5 flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 font-semibold text-[var(--khtn)] tabular-nums">
                <Flame className="h-4 w-4" />
                <span>Chuỗi {streak} ngày</span>
              </div>
              <span className="font-mono tabular-nums text-[var(--text-muted)]">
                Hôm nay: {todayCount}/{dailyGoal} bài
              </span>
            </div>
          </section>

          {/* 2. Hiểu nhanh trong 10 giây (Interactive Flip Card) */}
          {activeFlash && (
            <section className="notebook-surface p-5 space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-bold text-[var(--text-primary)]">
                  Hiểu nhanh trong 10 giây
                </h2>
                <span className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                  {(flashIdx % flashCards.length) + 1}/{flashCards.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setFlashFlipped((v) => !v)}
                className="w-full rounded-xl border-[1.5px] border-[var(--border)] bg-[var(--bg-page)] p-4 text-left transition-colors hover:border-[var(--border-ink)] min-h-[124px] flex flex-col justify-between gap-2"
              >
                <div className="inline-flex w-fit items-center rounded bg-[var(--volt-soft)] px-2 py-0.5 font-mono text-[10.5px] font-bold text-[#111110] dark:bg-[#22290F] dark:text-[#C8F135]">
                  {flashFlipped
                    ? `Trực giác bản chất (${activeFlash.topicId.toUpperCase()})`
                    : `Công thức / Bổ đề (${activeFlash.topicId.toUpperCase()})`}
                </div>
                <div className="text-xs sm:text-[13px] text-[var(--text-primary)] leading-relaxed overflow-x-auto">
                  <MathMarkdown
                    content={
                      flashFlipped
                        ? activeFlash.back
                        : formatLatexExpression(activeFlash.front, true)
                    }
                  />
                </div>
                <div className="text-[11px] text-[var(--text-muted)]">
                  {flashFlipped ? 'Bấm để xem lại công thức' : 'Bấm để lật xem trực giác 10 giây'}
                </div>
              </button>

              <div className="flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => onOpenLesson?.(activeFlash.topicId)}
                  className="font-bold text-[var(--text-primary)] underline decoration-[var(--volt)] decoration-2 underline-offset-4 hover:opacity-80"
                >
                  Mở bài {activeFlash.topicId} →
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setFlashFlipped((v) => !v)}
                    className="inline-flex items-center gap-1 rounded-lg border-[1.5px] border-[var(--border)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-ink)]"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Lật</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFlashIdx((i) => (i + 1) % flashCards.length);
                      setFlashFlipped(false);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border-[1.5px] border-[var(--border)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-ink)]"
                  >
                    <RefreshCw className="h-3 w-3" />
                    <span>Thẻ khác</span>
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* 3. Bẫy mất điểm gần đây */}
          <section className="notebook-surface p-5 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-sm font-bold text-[var(--text-primary)]">
                <ShieldAlert className="h-4 w-4 text-[var(--mastery-review)]" />
                <span>Bẫy mất điểm gần đây</span>
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab?.('cheatsheets', 'mistakes')}
                className="text-xs font-semibold text-[var(--brand)] hover:underline"
              >
                Mở sổ tay →
              </button>
            </div>

            {mistakes.length === 0 ? (
              <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                Chưa có lỗi nào được ghi. Khi tự chấm đề ở <strong>Luyện đề</strong>, bạn có thể đẩy thẳng ý barem bị thiếu sang Sổ tay chỉ với 1 chạm.
              </p>
            ) : (
              <div className="space-y-3">
                <div className="space-y-1.5">
                  {topMistakeTags.map(([tag, count]) => (
                    <div
                      key={tag}
                      className="flex items-center justify-between text-xs py-1 border-b border-[var(--border)] last:border-b-0"
                    >
                      <span className="font-medium text-[var(--text-secondary)] truncate pr-2">
                        {tag}
                      </span>
                      <span className="font-mono font-bold tabular-nums text-[var(--brand)] shrink-0">
                        {count} lần
                      </span>
                    </div>
                  ))}
                </div>
                {mistakes[0] && (
                  <div className="rounded-lg bg-[var(--bg-subtle)] p-3 text-xs">
                    <div className="font-semibold text-[var(--text-primary)] line-clamp-1">
                      Gần nhất: {mistakes[0].problemName}
                    </div>
                    <div className="text-[var(--text-muted)] line-clamp-2 mt-0.5">
                      {mistakes[0].lessonLearned || mistakes[0].takeaway}
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}

export default Dashboard;
