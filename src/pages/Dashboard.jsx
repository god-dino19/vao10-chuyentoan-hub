import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Calculator,
  CalendarClock,
  CheckCircle2,
  Compass,
  Flame,
  Languages,
  Play,
  ShieldAlert,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import { STAGES, CURRICULUM, compareLessonId } from '../data/curriculum';
import { getLocalDateString } from '../hooks/useProgress';

const PART_THEMES = {
  1: {
    label: 'Toán Sở HN',
    colorHex: '#0284C7',
    iconBgClass:
      'bg-sky-50 text-[#0284C7] dark:bg-sky-950/70 dark:text-sky-300',
    badgeClass:
      'bg-sky-50/80 text-[#0284C7] border-sky-200/80 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800',
    barClass: 'bg-[#0284C7]',
    textClass: 'text-[#0284C7] dark:text-sky-300',
    btnClass:
      'text-[#0284C7] hover:bg-sky-50/80 dark:text-sky-300 dark:hover:bg-sky-950/50',
    Icon: Calculator,
  },
  2: {
    label: 'Ngữ văn 2018',
    colorHex: '#BE123C',
    iconBgClass:
      'bg-rose-50 text-[#BE123C] dark:bg-rose-950/70 dark:text-rose-300',
    badgeClass:
      'bg-rose-50/80 text-[#BE123C] border-rose-200/80 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800',
    barClass: 'bg-[#BE123C]',
    textClass: 'text-[#BE123C] dark:text-rose-300',
    btnClass:
      'text-[#BE123C] hover:bg-rose-50/80 dark:text-rose-300 dark:hover:bg-rose-950/50',
    Icon: BookOpen,
  },
  3: {
    label: 'Toán Chuyên KHTN',
    colorHex: '#059669',
    iconBgClass:
      'bg-emerald-50 text-[#059669] dark:bg-emerald-950/70 dark:text-emerald-300',
    badgeClass:
      'bg-emerald-50/80 text-[#065F46] border-emerald-200/80 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
    barClass: 'bg-[#059669]',
    textClass: 'text-[#059669] dark:text-emerald-300',
    btnClass:
      'text-[#065F46] hover:bg-emerald-50/80 dark:text-emerald-300 dark:hover:bg-emerald-950/50',
    Icon: Compass,
  },
  4: {
    label: 'Chiến thuật & Casio',
    colorHex: '#6D28D9',
    iconBgClass:
      'bg-violet-50 text-[#6D28D9] dark:bg-violet-950/70 dark:text-violet-300',
    badgeClass:
      'bg-violet-50/80 text-[#6D28D9] border-violet-200/80 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800',
    barClass: 'bg-[#6D28D9]',
    textClass: 'text-[#6D28D9] dark:text-violet-300',
    btnClass:
      'text-[#6D28D9] hover:bg-violet-50/80 dark:text-violet-300 dark:hover:bg-violet-950/50',
    Icon: Languages,
  },
};

function getDaysUntilEndOfMay() {
  const now = new Date();
  const currentYear = now.getFullYear();
  let target = new Date(currentYear, 4, 30); // May 30
  if (now > target) {
    target = new Date(currentYear + 1, 4, 30);
  }
  const diffMs = target.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
}

function getRecent7Days(studyDates = []) {
  const studySet = new Set(studyDates);
  const dayNames = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const days = [];
  const now = new Date();

  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
    const key = getLocalDateString(d);
    days.push({
      key,
      label: dayNames[d.getDay()],
      isToday: i === 0,
      studied: studySet.has(key),
    });
  }
  return days;
}

function getRecentExamHistory() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem('vao10_exam_history');
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 3) : [];
  } catch {
    return [];
  }
}

export function Dashboard({
  progressMap = {},
  masteryMap = {},
  targetMode = 'khtn-so',
  onChangeTargetMode,
  mistakes = [],
  studyDates = [],
  streak = 0,
  todayCount = 0,
  dailyGoal = 2,
  lastLessonId = null,
  onOpenLesson,
  onOpenPart,
  onNavigateTab,
}) {
  const [masteryFilter, setMasteryFilter] = useState('red');
  const visibleStages = useMemo(
    () => (targetMode === 'so-hn' ? STAGES.filter((s) => s.id !== 3) : STAGES),
    [targetMode]
  );
  const visibleCurriculum = useMemo(
    () => (targetMode === 'so-hn' ? CURRICULUM.filter((c) => c.stage !== 3) : CURRICULUM),
    [targetMode]
  );
  const totalLessons = visibleCurriculum.length;
  const daysToExam = useMemo(() => getDaysUntilEndOfMay(), []);
  const recentExams = useMemo(() => getRecentExamHistory(), []);

  const resumeLesson = useMemo(() => {
    if (lastLessonId) {
      const found = visibleCurriculum.find((item) => item.id === lastLessonId);
      if (found) return found;
    }
    return visibleCurriculum[0] || CURRICULUM[0];
  }, [lastLessonId, visibleCurriculum]);

  const masteryStats = useMemo(() => {
    const red = [];
    const yellow = [];
    const green = [];
    for (const item of visibleCurriculum) {
      const m = masteryMap[item.id];
      if (m === 'red') red.push(item);
      else if (m === 'yellow') yellow.push(item);
      else if (m === 'green') green.push(item);
    }
    return { red, yellow, green };
  }, [visibleCurriculum, masteryMap]);

  const stats = useMemo(() => {
    const stageStats = visibleStages.map((stage) => {
      const lessons = CURRICULUM.filter((item) => item.stage === stage.id).sort((a, b) =>
        compareLessonId(a.id, b.id)
      );
      let completed = 0;
      let inProgress = 0;

      for (const lesson of lessons) {
        const st = progressMap[lesson.id] || 'not_started';
        if (st === 'completed') completed += 1;
        else if (st === 'in_progress') inProgress += 1;
      }

      const percent =
        lessons.length > 0 ? Math.round((completed / lessons.length) * 100) : 0;

      return {
        ...stage,
        lessons,
        completed,
        inProgress,
        percent,
      };
    });

    const completedCount = stageStats.reduce((sum, s) => sum + s.completed, 0);
    const inProgressCount = stageStats.reduce((sum, s) => sum + s.inProgress, 0);
    const completionPercent =
      totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

    return {
      completedCount,
      inProgressCount,
      completionPercent,
      stageStats,
    };
  }, [progressMap, totalLessons, visibleStages]);

  const recent7Days = useMemo(() => getRecent7Days(studyDates), [studyDates]);
  const safeGoal = Math.max(1, dailyGoal || 2);
  const goalProgressPercent = Math.min(100, Math.round((todayCount / safeGoal) * 100));
  const goalReached = todayCount >= safeGoal;

  return (
    <div className="space-y-7 pb-14">
      {/* TẦNG 0: Nút gạt 2 chế độ mục tiêu */}
      <section className="card-hub px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200">
          Chế độ mục tiêu ôn thi:
        </div>
        <div className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-100 dark:bg-[#0B1311] p-1 border border-slate-200 dark:border-[#1E322C]">
          <button
            type="button"
            onClick={() => onChangeTargetMode?.('so-hn')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              targetMode === 'so-hn'
                ? 'bg-[#0284C7] text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
            }`}
          >
            🎯 Công lập Sở Hà Nội
          </button>
          <button
            type="button"
            onClick={() => onChangeTargetMode?.('khtn-so')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              targetMode === 'khtn-so'
                ? 'bg-[#065F46] text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
            }`}
          >
            🚀 Chuyên KHTN + Sở Hà Nội
          </button>
        </div>
      </section>

      {/* TẦNG 1: Hero Strip hiện đại với Lưới tọa độ Toán học tinh tế */}
      <section className="card-hub-elevated math-grid-bg p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Bên trái: Tiêu đề + Bài gần nhất + Nút CTA */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50/90 dark:bg-emerald-950/70 border border-emerald-200/80 dark:border-emerald-800 px-3 py-1 text-xs font-semibold text-[#065F46] dark:text-emerald-300">
              <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
              <span className="font-mono">Lộ trình tự học {totalLessons} chuyên đề trọng tâm</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white leading-snug">
              Chinh phục Lớp 10{' '}
              <span className="text-[#065F46] dark:text-emerald-400">
                Chuyên Toán KHTN &amp; Sở Hà Nội
              </span>
            </h1>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenLesson?.(resumeLesson.id)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white px-5 py-2.5 text-sm font-semibold shadow-sm transition-colors cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current text-amber-300" />
                <span>Tiếp tục học bài gần nhất</span>
              </button>

              <div className="inline-flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 bg-slate-50/90 dark:bg-[#0B1311]/80 border border-slate-200/80 dark:border-[#1E322C] rounded-xl px-3.5 py-2 max-w-full">
                <span className="font-mono font-semibold text-[#065F46] dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.5 rounded shrink-0">
                  {resumeLesson.id}
                </span>
                <span className="truncate font-medium">{resumeLesson.title}</span>
              </div>
            </div>
          </div>

          {/* Bên phải: Đếm ngược kỳ thi cuối tháng 5 & Ngưỡng điểm mục tiêu */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white/95 dark:bg-[#0B1311]/90 border border-slate-200/80 dark:border-[#1E322C] p-5 flex flex-col justify-between gap-3 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Tới kỳ thi (Cuối T5)
                </span>
                <CalendarClock className="w-4 h-4 text-[#0F766E] dark:text-emerald-400 shrink-0" />
              </div>
              <div>
                <div className="font-mono tabular-nums text-2xl font-bold text-[#065F46] dark:text-emerald-300">
                  {daysToExam}{' '}
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    ngày
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">
                  Đếm ngược tự động
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-amber-50/50 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-800/50 p-5 flex flex-col justify-between gap-3 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-amber-800 dark:text-amber-300">
                  Mục tiêu KHTN
                </span>
                <Target className="w-4 h-4 text-[#D97706] dark:text-amber-400 shrink-0" />
              </div>
              <div>
                <div className="font-mono tabular-nums text-2xl font-bold text-[#D97706] dark:text-amber-300">
                  21,50{' '}
                  <span className="text-xs font-medium text-amber-800/70 dark:text-amber-200/70">
                    / 30đ
                  </span>
                </div>
                <div className="text-[11px] text-amber-800/70 dark:text-amber-300/70 mt-0.5">
                  Toán chuyên hệ số 2
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TẦNG 2: Lưới Thẻ Chặng học tập */}
      <section
        className={`grid grid-cols-1 sm:grid-cols-2 ${
          visibleStages.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
        } gap-5`}
      >
        {stats.stageStats.map((stage) => {
          const theme = PART_THEMES[stage.id] || PART_THEMES[1];
          const PartIcon = theme.Icon;
          return (
            <article
              key={stage.id}
              className="card-hub p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${theme.iconBgClass}`}
                    >
                      <PartIcon className="w-[18px] h-[18px]" />
                    </div>
                    <span
                      className={`font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${theme.badgeClass}`}
                    >
                      Chặng {stage.id}
                    </span>
                  </div>
                  <span className="font-mono tabular-nums text-xs font-medium text-slate-500 dark:text-slate-400">
                    {stage.completed}/{stage.lessons.length} bài
                  </span>
                </div>

                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                    {theme.label}
                  </h2>
                  <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 dark:text-slate-400">Tiến độ</span>
                    <span className={`font-mono tabular-nums font-semibold ${theme.textClass}`}>
                      {stage.percent}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-[#0B1311] overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${theme.barClass}`}
                      style={{ width: `${stage.percent}%` }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenPart?.(stage.id)}
                  className={`w-full inline-flex items-center justify-between pt-3 border-t border-slate-100 dark:border-[#1E322C] px-1 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${theme.btnClass}`}
                >
                  <span>Vào lộ trình Chặng {stage.id}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          );
        })}
      </section>

      {/* TẦNG 2.5: Tự đánh giá làm chủ 3 mức (🔴 / 🟡 / 🟢) */}
      <section className="card-hub p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              Mức độ làm chủ kiến thức (Tự đánh giá 3 mức)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Chọn bộ lọc để mở lại ngay những bài còn vướng hoặc làm chậm.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'red', label: `🔴 Chưa hiểu rõ (${masteryStats.red.length})`, activeClass: 'bg-rose-600 text-white border-rose-600' },
              { id: 'yellow', label: `🟡 Hiểu nhưng chậm (${masteryStats.yellow.length})`, activeClass: 'bg-amber-500 text-white border-amber-500' },
              { id: 'green', label: `🟢 Đã làm chủ (${masteryStats.green.length})`, activeClass: 'bg-emerald-600 text-white border-emerald-600' },
            ].map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => setMasteryFilter(pill.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                  masteryFilter === pill.id
                    ? pill.activeClass
                    : 'bg-slate-50 dark:bg-[#0B1311] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {(masteryFilter === 'red'
            ? masteryStats.red
            : masteryFilter === 'yellow'
              ? masteryStats.yellow
              : masteryStats.green
          ).length === 0 ? (
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Chưa có bài nào được đánh dấu ở mức này. Hãy tự đánh giá ở Tab 4 trong mỗi bài học.
            </span>
          ) : (
            (masteryFilter === 'red'
              ? masteryStats.red
              : masteryFilter === 'yellow'
                ? masteryStats.yellow
                : masteryStats.green
            )
              .slice(0, 12)
              .map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenLesson?.(item.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] hover:border-[#065F46] text-xs font-semibold text-slate-800 dark:text-slate-200 cursor-pointer"
                >
                  <span className="font-mono font-bold text-[#065F46] dark:text-emerald-300">
                    {item.id}
                  </span>
                  <span className="truncate max-w-[220px]">{item.title}</span>
                </button>
              ))
          )}
        </div>
      </section>

      {/* TẦNG 3: Khu vực Theo dõi Nhịp độ & Sổ tay Lỗi sai (Bento 7 / 5) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Cột trái (7 cols): Nhịp độ Streak + Mục tiêu ngày + Tiến độ tổng */}
        <div className="lg:col-span-7 card-hub p-6 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200/80 dark:border-amber-800/70 flex items-center justify-center shrink-0">
                  <Flame className="w-5 h-5 text-[#D97706] dark:text-amber-400" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    Nhịp độ học tập &amp; Mục tiêu ngày
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Chuỗi hiện tại:{' '}
                    <span className="font-mono tabular-nums font-semibold text-[#D97706] dark:text-amber-300">
                      {streak} ngày
                    </span>{' '}
                    · Hoàn thành tổng:{' '}
                    <span className="font-mono tabular-nums font-semibold text-[#065F46] dark:text-emerald-300">
                      {stats.completedCount}/{totalLessons} ({stats.completionPercent}%)
                    </span>
                  </p>
                </div>
              </div>

              <span
                className={`font-mono tabular-nums text-xs font-semibold px-3 py-1 rounded-full border ${
                  goalReached
                    ? 'bg-emerald-50 text-[#065F46] border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
                    : 'bg-slate-50 text-slate-700 border-slate-200 dark:bg-[#0B1311] dark:text-slate-300 dark:border-[#1E322C]'
                }`}
              >
                Hôm nay: {todayCount}/{safeGoal} bài
              </span>
            </div>

            {/* Thanh mục tiêu ngày */}
            <div className="space-y-1.5">
              <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-[#0B1311] overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    goalReached ? 'bg-[#065F46] dark:bg-emerald-500' : 'bg-[#D97706]'
                  }`}
                  style={{ width: `${goalProgressPercent}%` }}
                />
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {goalReached
                  ? 'Bạn đã đạt mục tiêu hôm nay! Có thể ôn thêm Sổ tay Lỗi sai hoặc bấm giờ làm 1 đề.'
                  : `Hoàn thành thêm ${Math.max(0, safeGoal - todayCount)} chuyên đề nữa để giữ vững chuỗi ngày học.`}
              </p>
            </div>
          </div>

          {/* Lịch 7 ngày gần nhất */}
          <div className="space-y-2.5">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500">
              7 ngày gần nhất
            </div>
            <div className="grid grid-cols-7 gap-2 text-center">
              {recent7Days.map((day) => (
                <div
                  key={day.key}
                  className={`flex flex-col items-center gap-2 rounded-xl py-2.5 px-1 border transition-colors ${
                    day.isToday
                      ? 'bg-emerald-50/70 dark:bg-emerald-950/40 border-emerald-300/80 dark:border-emerald-700'
                      : day.studied
                        ? 'bg-slate-50/80 dark:bg-[#0B1311] border-slate-200/70 dark:border-[#1E322C]'
                        : 'bg-slate-50/50 dark:bg-[#0B1311]/70 border-slate-200/50 dark:border-[#1E322C]/70'
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] font-semibold ${
                      day.isToday
                        ? 'text-[#065F46] dark:text-emerald-300'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {day.label}
                  </span>
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-xs font-bold ${
                      day.studied
                        ? 'bg-[#065F46] text-white dark:bg-emerald-500 dark:text-slate-950'
                        : day.isToday
                          ? 'border border-dashed border-[#D97706] text-[#D97706] dark:text-amber-300'
                          : 'border border-dashed border-slate-300 dark:border-slate-700 text-slate-300 dark:text-slate-600'
                    }`}
                  >
                    {day.studied ? '✓' : '·'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick stats row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div className="rounded-xl bg-slate-50/80 dark:bg-[#0B1311] border border-slate-200/70 dark:border-[#1E322C] p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-[#059669] dark:text-emerald-300 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Đã hoàn thành
                </div>
                <div className="font-mono tabular-nums text-base font-bold text-slate-900 dark:text-white">
                  {stats.completedCount} chuyên đề
                </div>
              </div>
            </div>
            <div className="rounded-xl bg-slate-50/80 dark:bg-[#0B1311] border border-slate-200/70 dark:border-[#1E322C] p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-[#D97706] dark:text-amber-300 flex items-center justify-center shrink-0">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Đang học dở
                </div>
                <div className="font-mono tabular-nums text-base font-bold text-slate-900 dark:text-white">
                  {stats.inProgressCount} chuyên đề
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cột phải (5 cols): Sổ tay Lỗi sai gần nhất & Lịch sử thi thử */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          {/* Sổ tay Lỗi sai gần nhất */}
          <div className="card-hub p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-[#BE123C] dark:text-rose-400 shrink-0" />
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Lỗi sai cần khắc phục ({mistakes.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab?.('mistakes')}
                className="text-xs font-semibold text-[#BE123C] dark:text-rose-300 hover:underline cursor-pointer shrink-0"
              >
                Mở sổ tay →
              </button>
            </div>

            {mistakes.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 dark:border-[#1E322C] p-4 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Chưa có lỗi sai nào được ghi lại. Hãy lưu lại các bẫy mất điểm khi luyện đề để ôn lại nhanh.
              </div>
            ) : (
              <div className="space-y-2.5">
                {mistakes.slice(0, 2).map((m, idx) => (
                  <div
                    key={m.id || idx}
                    className="rounded-xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-900/50 p-3.5 space-y-1"
                  >
                    <div className="text-[11px] font-semibold text-[#BE123C] dark:text-rose-300">
                      {m.errorType}
                    </div>
                    <div className="text-[13px] font-medium text-slate-800 dark:text-slate-100 line-clamp-1">
                      {m.problemName}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Lịch sử điểm thi thử KHTN / Sở HN */}
          <div className="card-hub p-6 space-y-4 flex-1">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <BookMarked className="w-4 h-4 text-[#D97706] dark:text-amber-400 shrink-0" />
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Lịch sử điểm thi thử
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab?.('lab')}
                className="text-xs font-semibold text-[#065F46] dark:text-emerald-300 hover:underline cursor-pointer shrink-0"
              >
                Tính điểm →
              </button>
            </div>

            {recentExams.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 dark:border-[#1E322C] p-4 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Chưa có kết quả thi thử nào. Vào <strong>Phòng Luyện Thi</strong> để bấm giờ &amp; lưu điểm KHTN / Sở HN.
              </div>
            ) : (
              <div className="space-y-2.5">
                {recentExams.map((ex) => (
                  <div
                    key={ex.id}
                    className="rounded-xl bg-slate-50/90 dark:bg-[#0B1311] border border-slate-200/70 dark:border-[#1E322C] px-3.5 py-3 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">
                        {ex.mode} · {ex.date}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                        {ex.detail}
                      </div>
                    </div>
                    <span className="font-mono tabular-nums text-sm font-bold text-[#065F46] dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-lg border border-emerald-200/70 dark:border-emerald-800/60 shrink-0">
                      {ex.total}/30
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
