import { useState, useMemo } from 'react';
import {
  Search,
  Filter,
  Clock,
  ArrowRight,
  CheckCircle2,
  CircleDot,
  Circle,
  X,
  BookOpen,
  RotateCcw,
} from 'lucide-react';
import { STAGES, CURRICULUM, compareLessonId } from '../data/curriculum';

const STAGE_TABS = [
  { id: 'all', label: 'Tất cả' },
  { id: 1, label: 'Chặng 1: Toán Sở HN' },
  { id: 2, label: 'Chặng 2: Ngữ văn 2018' },
  { id: 3, label: 'Chặng 3: Toán Chuyên' },
  { id: 4, label: 'Chặng 4: Chiến thuật & Casio' },
];

const MASTERY_BADGES = {
  red: { label: '🔴 Chưa hiểu rõ', cls: 'bg-rose-50 text-rose-700 border-rose-200' },
  yellow: { label: '🟡 Còn chậm', cls: 'bg-amber-50 text-amber-800 border-amber-200' },
  green: { label: '🟢 Đã làm chủ', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
};

const STATUS_FILTERS = [
  { value: 'all', label: 'Mọi trạng thái' },
  { value: 'not_started', label: 'Chưa học' },
  { value: 'in_progress', label: 'Đang học' },
  { value: 'completed', label: 'Hoàn thành' },
];

const DIFFICULTY_FILTERS = [
  { value: 'all', label: 'Mọi mức độ' },
  { value: 'Nền tảng', label: 'Nền tảng' },
  { value: 'Nâng cao', label: 'Nâng cao' },
  { value: 'Phân loại 8–10', label: 'Phân loại 8–10' },
];

const DIFFICULTY_STYLES = {
  'Nền tảng': 'bg-sky-50 text-sky-700 border-sky-200',
  'Nâng cao': 'bg-amber-50 text-amber-800 border-amber-200',
  'Phân loại 8–10': 'bg-rose-50 text-rose-700 border-rose-200',
};

const STATUS_META = {
  not_started: {
    label: 'Chưa học',
    badgeClass: 'bg-slate-100 text-slate-600 border-slate-200',
    codeBoxClass: 'bg-slate-50 text-slate-700 border-slate-300',
    Icon: Circle,
  },
  in_progress: {
    label: 'Đang học',
    badgeClass: 'bg-amber-50 text-[#D97706] border-amber-200',
    codeBoxClass: 'bg-[#F59E0B] text-white border-amber-600',
    Icon: CircleDot,
  },
  completed: {
    label: 'Hoàn thành',
    badgeClass: 'bg-emerald-50 text-[#059669] border-emerald-200',
    codeBoxClass: 'bg-[#10B981] text-white border-emerald-600',
    Icon: CheckCircle2,
  },
};

const PART_BADGE_STYLES = {
  1: 'bg-[#0284C7] text-white',
  2: 'bg-[#BE123C] text-white',
  3: 'bg-[#059669] text-white',
  4: 'bg-[#6D28D9] text-white',
};

export function Roadmap({
  progressMap = {},
  masteryMap = {},
  targetMode = 'khtn-so',
  notesMap = {},
  initialStage = 'all',
  onOpenLesson,
}) {
  const [selectedStage, setSelectedStage] = useState(initialStage);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [difficultyFilter, setDifficultyFilter] = useState('all');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleTabs = useMemo(
    () => (targetMode === 'so-hn' ? STAGE_TABS.filter((t) => t.id !== 3) : STAGE_TABS),
    [targetMode]
  );

  const visibleTotalCount = useMemo(
    () => (targetMode === 'so-hn' ? CURRICULUM.filter((c) => c.stage !== 3).length : CURRICULUM.length),
    [targetMode]
  );

  const filteredLessons = useMemo(() => {
    return CURRICULUM.filter((lesson) => {
      if (targetMode === 'so-hn' && lesson.stage === 3) {
        return false;
      }
      if (selectedStage !== 'all' && lesson.stage !== selectedStage) {
        return false;
      }

      const currentStatus = progressMap[lesson.id] || 'not_started';
      if (statusFilter !== 'all' && currentStatus !== statusFilter) {
        return false;
      }

      if (difficultyFilter !== 'all' && lesson.difficulty !== difficultyFilter) {
        return false;
      }

      if (normalizedQuery) {
        const matchTitle = lesson.title.toLowerCase().includes(normalizedQuery);
        const matchId = lesson.id.toLowerCase().includes(normalizedQuery);
        const matchDiff = lesson.difficulty.toLowerCase().includes(normalizedQuery);
        const matchSubject = (lesson.subject || '').toLowerCase().includes(normalizedQuery);
        if (!matchTitle && !matchId && !matchDiff && !matchSubject) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => compareLessonId(a.id, b.id));
  }, [selectedStage, statusFilter, difficultyFilter, normalizedQuery, progressMap, targetMode]);

  const groupedStages = useMemo(() => {
    const allowedStages = targetMode === 'so-hn' ? STAGES.filter((s) => s.id !== 3) : STAGES;
    const targetStages =
      selectedStage === 'all'
        ? allowedStages
        : allowedStages.filter((s) => s.id === selectedStage);

    return targetStages
      .map((stage) => {
        const stageAllLessons = CURRICULUM.filter((item) => item.stage === stage.id);
        const completedInStage = stageAllLessons.filter(
          (item) => progressMap[item.id] === 'completed'
        ).length;
        const visibleLessons = filteredLessons.filter(
          (item) => item.stage === stage.id
        );

        return {
          ...stage,
          totalCount: stageAllLessons.length,
          completedCount: completedInStage,
          percent:
            stageAllLessons.length > 0
              ? Math.round((completedInStage / stageAllLessons.length) * 100)
              : 0,
          lessons: visibleLessons,
        };
      })
      .filter((group) => group.lessons.length > 0);
  }, [selectedStage, filteredLessons, progressMap, targetMode]);

  const hasActiveFilters =
    selectedStage !== 'all' ||
    statusFilter !== 'all' ||
    difficultyFilter !== 'all' ||
    normalizedQuery !== '';

  const resetFilters = () => {
    setSelectedStage('all');
    setSearchQuery('');
    setStatusFilter('all');
    setDifficultyFilter('all');
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Khối điều khiển chính */}
      <section className="card-hub-elevated p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
              <BookOpen className="w-6 h-6 text-[#065F46] dark:text-emerald-400" />
              Lộ trình chi tiết <span className="font-mono text-[#065F46] dark:text-emerald-400">{visibleTotalCount}</span> bài học
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Sắp xếp theo thứ tự bậc thang từ gốc lên ngọn: Toán Sở HN → Ngữ văn 2018 → Toán Chuyên KHTN → Chiến thuật &amp; Casio.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start sm:self-auto rounded-xl bg-slate-100 dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
            Hiển thị:{' '}
            <span className="font-mono text-[#065F46] dark:text-emerald-400">{filteredLessons.length}</span> /{' '}
            <span className="font-mono">{visibleTotalCount}</span> bài
          </div>
        </div>

        {/* Thanh Tab chọn Chặng */}
        <div
          role="tablist"
          aria-label="Chọn chặng học"
          className="flex flex-wrap gap-2 p-1.5 rounded-xl bg-slate-100 dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C]"
        >
          {visibleTabs.map((tab) => {
            const isActive = selectedStage === tab.id;
            const count =
              tab.id === 'all'
                ? visibleTotalCount
                : STAGES.find((s) => s.id === tab.id)?.count ?? 0;

            return (
              <button
                key={String(tab.id)}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelectedStage(tab.id)}
                className={`flex-1 min-w-[105px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#065F46] text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/80 dark:hover:bg-white/5'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`font-mono text-[11px] px-1.5 py-0.5 rounded-md ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-200/80 text-slate-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Hàng tìm kiếm + Bộ lọc độ khó + Bộ lọc trạng thái */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm theo tên bài học hoặc mã bài (VD: sh-1, hh-1, Euler, NLVH)..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50/70 focus:bg-white pl-10 pr-9 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Xóa từ khóa tìm kiếm"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="md:col-span-3 relative">
            <Filter className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              aria-label="Lọc theo độ khó bài học"
              className="w-full appearance-none rounded-xl border border-slate-300 bg-slate-50/70 focus:bg-white pl-10 pr-8 py-2.5 text-sm font-semibold text-slate-700 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15 transition-all cursor-pointer"
            >
              {DIFFICULTY_FILTERS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3 relative">
            <Filter className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Lọc theo trạng thái bài học"
              className="w-full appearance-none rounded-xl border border-slate-300 bg-slate-50/70 focus:bg-white pl-10 pr-8 py-2.5 text-sm font-semibold text-slate-700 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15 transition-all cursor-pointer"
            >
              {STATUS_FILTERS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Danh sách thẻ bài học theo từng Chặng */}
      {groupedStages.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-10 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center mx-auto">
            <Search className="w-6 h-6" />
          </div>
          <h2 className="text-base font-extrabold text-slate-800">
            Không tìm thấy bài học phù hợp
          </h2>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Thử đổi từ khóa tìm kiếm hoặc đặt lại bộ lọc trạng thái / chặng học để xem đầy đủ lộ trình.
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="mt-2 inline-flex items-center gap-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white px-4 py-2.5 text-xs font-bold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Đặt lại bộ lọc
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-7">
          {groupedStages.map((stage) => (
            <section key={stage.id} className="space-y-3.5">
              {/* Tiêu đề nhóm Chặng */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
                <div className="flex items-center gap-2.5">
                  <span className={`font-mono text-xs font-extrabold px-2.5 py-1 rounded-lg ${PART_BADGE_STYLES[stage.id] || 'bg-[#065F46] text-white'}`}>
                    CHẶNG {stage.id}
                  </span>
                  <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                    {stage.name.replace(/^Chặng \d+:\s*/, '')}
                  </h2>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-28 h-2 rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#10B981] transition-all duration-500"
                      style={{ width: `${stage.percent}%` }}
                    />
                  </div>
                  <span className="font-mono text-xs font-bold text-slate-600">
                    {stage.completedCount}/{stage.totalCount} hoàn thành
                  </span>
                </div>
              </div>

              {/* Lưới các thẻ bài học */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {stage.lessons.map((lesson) => {
                  const status = progressMap[lesson.id] || 'not_started';
                  const statusInfo = STATUS_META[status] || STATUS_META.not_started;
                  const StatusIcon = statusInfo.Icon;
                  const diffClass =
                    DIFFICULTY_STYLES[lesson.difficulty] ||
                    'bg-slate-100 text-slate-700 border-slate-200';
                  const hasNote = Boolean(notesMap[lesson.id]?.trim());

                  return (
                    <article
                      key={lesson.id}
                      className="group card-hub hover:border-[#0F766E] dark:hover:border-emerald-500 p-5 flex flex-col justify-between gap-4"
                    >
                      <div className="flex items-start gap-3.5">
                        {/* Ô mã bài */}
                        <div
                          className={`w-12 h-12 rounded-xl border-2 font-mono text-xs font-extrabold flex items-center justify-center shrink-0 transition-colors ${statusInfo.codeBoxClass}`}
                        >
                          {lesson.id}
                        </div>

                        <div className="min-w-0 flex-1 space-y-2">
                          {/* Hàng nhãn độ khó + thời gian */}
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200">
                              {lesson.group || lesson.subject}
                            </span>
                            <span
                              className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md border ${diffClass}`}
                            >
                              {lesson.difficulty}
                            </span>
                            <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                              <Clock className="w-3.5 h-3.5 text-slate-400" />
                              {lesson.estimatedTime}
                            </span>
                            {hasNote && (
                              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-blue-50 text-[#2563EB] border border-blue-200">
                                Có ghi chú
                              </span>
                            )}
                          </div>

                          {/* Tên bài học */}
                          <h3 className="text-base font-bold text-slate-900 group-hover:text-[#2563EB] transition-colors leading-snug">
                            {lesson.title}
                          </h3>
                        </div>
                      </div>

                      {/* Chân thẻ: Trạng thái hiện tại + Tự đánh giá + Nút Vào học */}
                      <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-lg border ${statusInfo.badgeClass}`}
                          >
                            <StatusIcon className="w-3.5 h-3.5" />
                            {statusInfo.label}
                          </span>
                          {masteryMap[lesson.id] && MASTERY_BADGES[masteryMap[lesson.id]] && (
                            <span
                              className={`text-[11px] font-bold px-2 py-1 rounded-lg border ${MASTERY_BADGES[masteryMap[lesson.id]].cls}`}
                            >
                              {MASTERY_BADGES[masteryMap[lesson.id]].label}
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => onOpenLesson?.(lesson.id)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#065F46] hover:bg-[#047857] active:translate-y-0.5 text-white px-4 py-2 text-xs font-extrabold transition-all cursor-pointer shadow-xs"
                        >
                          Vào học
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

export default Roadmap;
