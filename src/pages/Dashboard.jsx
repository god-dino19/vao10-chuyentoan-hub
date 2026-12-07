import { useMemo } from 'react';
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
    label: 'Toán Chuyên KHTN',
    colorHex: '#059669',
    badgeClass:
      'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
    barClass: 'bg-[#059669]',
    borderTopClass: 'border-t-4 border-t-[#059669]',
    btnClass:
      'text-[#059669] hover:bg-emerald-50 dark:text-emerald-300 dark:hover:bg-emerald-950/50',
    Icon: Compass,
  },
  2: {
    label: 'Toán Sở HN',
    colorHex: '#0284C7',
    badgeClass:
      'bg-sky-50 text-[#0284C7] border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800',
    barClass: 'bg-[#0284C7]',
    borderTopClass: 'border-t-4 border-t-[#0284C7]',
    btnClass:
      'text-[#0284C7] hover:bg-sky-50 dark:text-sky-300 dark:hover:bg-sky-950/50',
    Icon: Calculator,
  },
  3: {
    label: 'Ngữ văn 2018',
    colorHex: '#BE123C',
    badgeClass:
      'bg-rose-50 text-[#BE123C] border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800',
    barClass: 'bg-[#BE123C]',
    borderTopClass: 'border-t-4 border-t-[#BE123C]',
    btnClass:
      'text-[#BE123C] hover:bg-rose-50 dark:text-rose-300 dark:hover:bg-rose-950/50',
    Icon: BookOpen,
  },
  4: {
    label: 'Tiếng Anh ĐK & Tài liệu',
    colorHex: '#6D28D9',
    badgeClass:
      'bg-violet-50 text-[#6D28D9] border-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800',
    barClass: 'bg-[#6D28D9]',
    borderTopClass: 'border-t-4 border-t-[#6D28D9]',
    btnClass:
      'text-[#6D28D9] hover:bg-violet-50 dark:text-violet-300 dark:hover:bg-violet-950/50',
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
  const totalLessons = CURRICULUM.length;
  const daysToExam = useMemo(() => getDaysUntilEndOfMay(), []);
  const recentExams = useMemo(() => getRecentExamHistory(), []);

  const resumeLesson = useMemo(() => {
    if (lastLessonId) {
      const found = CURRICULUM.find((item) => item.id === lastLessonId);
      if (found) return found;
    }
    return CURRICULUM[0];
  }, [lastLessonId]);

  const stats = useMemo(() => {
    const stageStats = STAGES.map((stage) => {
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
  }, [progressMap, totalLessons]);

  const recent7Days = useMemo(() => getRecent7Days(studyDates), [studyDates]);
  const safeGoal = Math.max(1, dailyGoal || 2);
  const goalProgressPercent = Math.min(100, Math.round((todayCount / safeGoal) * 100));
  const goalReached = todayCount >= safeGoal;

  return (
    <div className="space-y-6 pb-12">
      {/* TẦNG 1: Compact Hero Strip với Lưới tọa độ Toán học mờ */}
      <section className="card-hub-elevated math-grid-bg p-5 sm:p-7">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Bên trái: Tiêu đề + Bài gần nhất + Nút CTA */}
          <div className="space-y-3.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800 px-3 py-1 text-xs font-bold text-[#065F46] dark:text-emerald-300">
              <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
              <span>Lộ trình tự học {totalLessons} chuyên đề trọng tâm</span>
            </div>

            <h1 className="text-xl sm:text-2xl lg:text-[26px] font-extrabold tracking-tight text-slate-900 dark:text-white leading-snug">
              Chinh phục Lớp 10{' '}
              <span className="text-[#065F46] dark:text-emerald-400">
                Chuyên Toán KHTN &amp; Sở Hà Nội
              </span>
            </h1>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenLesson?.(resumeLesson.id)}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#065F46] to-[#0F766E] hover:from-[#047857] hover:to-[#0D9488] text-white px-4 py-2.5 text-sm font-bold shadow-sm transition-all cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current text-amber-300" />
                <span>Tiếp tục học bài gần nhất</span>
              </button>

              <div className="inline-flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 bg-white/80 dark:bg-[#0B1311]/70 border border-slate-200 dark:border-[#1E322C] rounded-xl px-3 py-2 max-w-full">
                <span className="font-mono font-bold text-[#065F46] dark:text-emerald-300 shrink-0">
                  {resumeLesson.id}
                </span>
                <span className="truncate font-medium">{resumeLesson.title}</span>
              </div>
            </div>
          </div>

          {/* Bên phải: Đếm ngược kỳ thi cuối tháng 5 & Ngưỡng điểm mục tiêu */}
          <div className="grid grid-cols-2 gap-3 shrink-0 lg:w-[340px]">
            <div className="rounded-2xl bg-white/95 dark:bg-[#0B1311]/90 border border-slate-200 dark:border-[#1E322C] p-4 space-y-1">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <CalendarClock className="w-3.5 h-3.5 text-[#0F766E] dark:text-emerald-400" />
                <span>Tới kỳ thi (Cuối T5)</span>
              </div>
              <div className="font-mono text-2xl font-extrabold text-slate-900 dark:text-white">
                {daysToExam}{' '}
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  ngày
                </span>
              </div>
            </div>

            <div className="rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/90 dark:border-amber-800/60 p-4 space-y-1">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                <Target className="w-3.5 h-3.5 text-[#D97706] dark:text-amber-400" />
                <span>Mục tiêu KHTN</span>
              </div>
              <div className="font-mono text-2xl font-extrabold text-[#D97706] dark:text-amber-300">
                21,50{' '}
                <span className="text-xs font-semibold text-amber-800/70 dark:text-amber-200/70">
                  / 30đ
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TẦNG 2: Lưới 4 Thẻ Học phần Trực quan (4-Column Subject Cards) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.stageStats.map((stage) => {
          const theme = PART_THEMES[stage.id] || PART_THEMES[1];
          const PartIcon = theme.Icon;
          return (
            <div
              key={stage.id}
              className={`card-hub ${theme.borderTopClass} p-5 flex flex-col justify-between gap-4`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-lg border ${theme.badgeClass}`}
                  >
                    <PartIcon className="w-3.5 h-3.5" />
                    <span>Phần {stage.id}</span>
                  </span>
                  <span className="font-mono text-xs font-extrabold text-slate-700 dark:text-slate-300">
                    {stage.completed}/{stage.lessons.length} bài
                  </span>
                </div>

                <div>
                  <h2 className="text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                    {theme.label}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                    {stage.description}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    <span>Tiến độ</span>
                    <span className="font-mono font-bold text-slate-700 dark:text-slate-200">
                      {stage.percent}%
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-[#0B1311] overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${theme.barClass}`}
                      style={{ width: `${stage.percent}%` }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenPart?.(stage.id)}
                  className={`w-full inline-flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${theme.btnClass}`}
                >
                  <span>Vào lộ trình Phần {stage.id}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* TẦNG 3: Khu vực Theo dõi Nhịp độ & Sổ tay Lỗi sai (60 / 40) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Cột trái (60% -> 7 cols): Nhịp độ Streak + Mục tiêu ngày + Tiến độ tổng */}
        <div className="lg:col-span-7 card-hub p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/70 flex items-center justify-center">
                <Flame className="w-5 h-5 text-[#D97706] dark:text-amber-400" />
              </div>
              <div>
                <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                  Nhịp độ học tập &amp; Mục tiêu ngày
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Chuỗi hiện tại:{' '}
                  <span className="font-mono font-bold text-[#D97706] dark:text-amber-300">
                    {streak} ngày
                  </span>{' '}
                  · Hoàn thành tổng:{' '}
                  <span className="font-mono font-bold text-[#065F46] dark:text-emerald-300">
                    {stats.completedCount}/{totalLessons} ({stats.completionPercent}%)
                  </span>
                </p>
              </div>
            </div>

            <span
              className={`font-mono text-xs font-extrabold px-2.5 py-1 rounded-lg border ${
                goalReached
                  ? 'bg-emerald-50 text-[#059669] border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
                  : 'bg-slate-50 text-slate-700 border-slate-200 dark:bg-[#0B1311] dark:text-slate-300 dark:border-[#1E322C]'
              }`}
            >
              Hôm nay: {todayCount}/{safeGoal} bài
            </span>
          </div>

          {/* Thanh mục tiêu ngày */}
          <div className="space-y-1.5">
            <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-[#0B1311] overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  goalReached ? 'bg-[#059669]' : 'bg-[#D97706]'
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

          {/* Lịch 7 ngày gần nhất */}
          <div className="pt-3 border-t border-slate-100 dark:border-[#1E322C]">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">
              7 ngày gần nhất
            </div>
            <div className="grid grid-cols-7 gap-2 text-center">
              {recent7Days.map((day) => (
                <div
                  key={day.key}
                  className={`rounded-xl py-2.5 px-1 border transition-colors ${
                    day.studied
                      ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800'
                      : day.isToday
                        ? 'bg-amber-50/70 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/60'
                        : 'bg-slate-50/80 dark:bg-[#0B1311] border-slate-200/70 dark:border-[#1E322C]'
                  }`}
                >
                  <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                    {day.label}
                  </div>
                  <div
                    className={`mt-1 font-mono text-sm font-extrabold ${
                      day.studied
                        ? 'text-[#059669] dark:text-emerald-300'
                        : day.isToday
                          ? 'text-[#D97706] dark:text-amber-300'
                          : 'text-slate-300 dark:text-slate-600'
                    }`}
                  >
                    {day.studied ? '✓' : '·'}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick stats row */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            <div className="rounded-xl bg-slate-50 dark:bg-[#0B1311] border border-slate-200/80 dark:border-[#1E322C] p-3 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0" />
              <div>
                <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                  Đã hoàn thành
                </div>
                <div className="font-mono text-base font-extrabold text-slate-900 dark:text-white">
                  {stats.completedCount} chuyên đề
                </div>
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-[#0B1311] border border-slate-200/80 dark:border-[#1E322C] p-3 flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-[#D97706] shrink-0" />
              <div>
                <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                  Đang học dở
                </div>
                <div className="font-mono text-base font-extrabold text-slate-900 dark:text-white">
                  {stats.inProgressCount} chuyên đề
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cột phải (40% -> 5 cols): Sổ tay Lỗi sai gần nhất & Lịch sử thi thử */}
        <div className="lg:col-span-5 card-hub p-5 sm:p-6 flex flex-col justify-between gap-5">
          {/* Sổ tay Lỗi sai gần nhất */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-[#BE123C] dark:text-rose-400" />
                <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  Lỗi sai cần khắc phục ({mistakes.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab?.('mistakes')}
                className="text-xs font-bold text-[#065F46] dark:text-emerald-300 hover:underline cursor-pointer"
              >
                Mở sổ tay →
              </button>
            </div>

            {mistakes.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 dark:border-[#1E322C] p-3.5 text-xs text-slate-500 dark:text-slate-400">
                Chưa có lỗi sai nào được ghi lại. Hãy lưu lại các bẫy mất điểm khi luyện đề để ôn lại nhanh.
              </div>
            ) : (
              <div className="space-y-2">
                {mistakes.slice(0, 2).map((m, idx) => (
                  <div
                    key={m.id || idx}
                    className="rounded-xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-900/50 p-3 space-y-1"
                  >
                    <div className="text-[11px] font-bold text-[#BE123C] dark:text-rose-300">
                      {m.errorType}
                    </div>
                    <div className="text-xs font-bold text-slate-800 dark:text-slate-100 line-clamp-1">
                      {m.problemName}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Lịch sử điểm thi thử KHTN / Sở HN */}
          <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-[#1E322C]">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <BookMarked className="w-4 h-4 text-[#D97706] dark:text-amber-400" />
                <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  Lịch sử điểm thi thử
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab?.('lab')}
                className="text-xs font-bold text-[#065F46] dark:text-emerald-300 hover:underline cursor-pointer"
              >
                Tính điểm →
              </button>
            </div>

            {recentExams.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 dark:border-[#1E322C] p-3.5 text-xs text-slate-500 dark:text-slate-400">
                Chưa có kết quả thi thử nào. Vào <strong>Phòng Luyện Thi</strong> để bấm giờ &amp; lưu điểm KHTN / Sở HN.
              </div>
            ) : (
              <div className="space-y-2">
                {recentExams.map((ex) => (
                  <div
                    key={ex.id}
                    className="rounded-xl bg-slate-50 dark:bg-[#0B1311] border border-slate-200/80 dark:border-[#1E322C] px-3 py-2.5 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                        {ex.mode} · {ex.date}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {ex.detail}
                      </div>
                    </div>
                    <span className="font-mono text-sm font-extrabold text-[#065F46] dark:text-emerald-300 shrink-0">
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
