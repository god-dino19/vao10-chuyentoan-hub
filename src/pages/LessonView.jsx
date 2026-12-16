import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Clock,
  Compass,
  Eye,
  EyeOff,
  FileWarning,
  HelpCircle,
  Layers,
  Lightbulb,
  Network,
  NotebookPen,
  PlusCircle,
  Save,
  ShieldAlert,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import { CURRICULUM, STAGES, compareLessonId } from '../data/curriculum';
import { getLessonById } from '../data/lessons';
import { GEOMETRY_PRESETS } from '../data/geometryPresets';
import MathMarkdown from '../components/MathMarkdown';
import GeometryDiagram from '../components/GeometryDiagram';
import MindMapViewer from '../components/MindMapViewer';
import MathVisualWidget from '../components/MathVisualWidget';
import RhetoricMatrix from '../components/interactive/RhetoricMatrix';
import TemplateBuilder from '../components/interactive/TemplateBuilder';
import OutlineStepper from '../components/interactive/OutlineStepper';
import VisualDiagram from '../components/interactive/VisualDiagram';
import QuickCalcQuiz from '../components/interactive/QuickCalcQuiz';
import GeometryStudio from './GeometryStudio';
import { INTERACTIVE_LAB_MAP, InteractiveLabRenderer } from '../components/labs';

const STATUS_OPTIONS = [
  {
    value: 'not_started',
    label: 'Chưa học',
    icon: Circle,
    activeClass: 'bg-slate-800 text-white border-slate-800',
  },
  {
    value: 'in_progress',
    label: 'Đang học',
    icon: Clock,
    activeClass: 'bg-amber-500 text-white border-amber-500',
  },
  {
    value: 'completed',
    label: 'Đã hoàn thành',
    icon: CheckCircle2,
    activeClass: 'bg-emerald-600 text-white border-emerald-600',
  },
];

const MASTERY_OPTIONS = [
  {
    value: 'red',
    label: '🔴 Chưa hiểu rõ',
    activeClass: 'bg-rose-600 text-white border-rose-600 shadow-xs',
  },
  {
    value: 'yellow',
    label: '🟡 Hiểu nhưng còn chậm',
    activeClass: 'bg-amber-500 text-white border-amber-500 shadow-xs',
  },
  {
    value: 'green',
    label: '🟢 Đã làm chủ',
    activeClass: 'bg-emerald-600 text-white border-emerald-600 shadow-xs',
  },
];

const LESSON_TABS = [
  { id: 'tab1', label: '1. Hiểu Bản Chất', Icon: Sparkles },
  { id: 'tab2', label: '2. Công Thức & Bẫy Thi', Icon: ShieldAlert },
  { id: 'tab3', label: '3. Giải Đề Thật', Icon: Target },
  { id: 'tab4', label: '4. Tự Luyện & Kiểm Tra', Icon: NotebookPen },
];

const LEVEL_BADGE_STYLES = {
  'Nền tảng': 'bg-sky-50 text-sky-700 border-sky-200',
  'Nâng cao': 'bg-amber-50 text-amber-800 border-amber-200',
  'Phân loại 8–10': 'bg-rose-50 text-rose-700 border-rose-200',
};

const CALLOUT_STYLES = {
  intuition: {
    wrapper:
      'border border-l-4 border-slate-200 border-l-[#0284C7] bg-sky-50/60 dark:border-[#1E322C] dark:border-l-sky-400 dark:bg-sky-950/25',
    badge: 'bg-[#0284C7] text-white dark:bg-sky-500 dark:text-slate-950',
    label: 'Hình dung đơn giản',
    Icon: Sparkles,
  },
  theorem: {
    wrapper:
      'border border-l-4 border-slate-200 border-l-[#065F46] bg-emerald-50/55 dark:border-[#1E322C] dark:border-l-emerald-400 dark:bg-emerald-950/25',
    badge: 'bg-[#065F46] text-white dark:bg-emerald-500 dark:text-slate-950',
    label: 'Định lý & Quy trình cốt lõi',
    Icon: BookOpen,
  },
  mindset: {
    wrapper:
      'border border-l-4 border-slate-200 border-l-[#D97706] bg-amber-50/55 dark:border-[#1E322C] dark:border-l-amber-400 dark:bg-amber-950/25',
    badge: 'bg-[#D97706] text-white dark:bg-amber-400 dark:text-slate-950',
    label: 'Dấu hiệu nhận biết & Tư duy',
    Icon: Lightbulb,
  },
  warning: {
    wrapper:
      'border border-l-4 border-slate-200 border-l-[#BE123C] bg-rose-50/55 dark:border-[#1E322C] dark:border-l-rose-400 dark:bg-rose-950/25',
    badge: 'bg-[#BE123C] text-white dark:bg-rose-500 dark:text-white',
    label: 'Cảnh báo lỗi sai',
    Icon: AlertTriangle,
  },
};

const MISTAKE_CATEGORIES = [
  'Số học (Chia hết / Đồng dư / Kẹp)',
  'Đại số & BĐT (Dấu bằng / Điều kiện)',
  'Hình học phẳng (Ngộ nhận / Thiếu TH)',
  'Tổ hợp (Đếm thiếu / Lập luận)',
  'Toán Sở HN (Tính toán / Đơn vị)',
  'Ngữ văn 2018 (Đọc hiểu / Diễn đạt / Nghị luận)',
];

function CalloutBlock({ callout }) {
  const style = CALLOUT_STYLES[callout.type] || CALLOUT_STYLES.theorem;
  const CalloutIcon = style.Icon;
  return (
    <div className={`rounded-2xl p-5 sm:p-6 space-y-3 shadow-xs ${style.wrapper}`}>
      <div className="flex flex-wrap items-center gap-2.5">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-extrabold ${style.badge}`}
        >
          <CalloutIcon className="w-3.5 h-3.5" />
          <span>{style.label}</span>
        </span>
        {callout.title && (
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
            {callout.title}
          </h2>
        )}
      </div>
      <div className="bg-white/90 dark:bg-[#0B1311]/70 rounded-xl border border-slate-200/70 dark:border-[#1E322C] p-4">
        <MathMarkdown content={callout.content} />
      </div>
    </div>
  );
}

function ExampleCardV2({ example, index }) {
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [openPartsCount, setOpenPartsCount] = useState(0);
  const [openWhyMap, setOpenWhyMap] = useState({});

  const hasParts = Array.isArray(example.parts) && example.parts.length > 0;
  const hasWhyBox = Array.isArray(example.whyBox) && example.whyBox.length > 0;

  return (
    <div className="card-hub p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#065F46] text-white text-xs font-extrabold">
          <Target className="w-3.5 h-3.5 text-amber-300" />
          <span>{example.title || `Ví dụ ${index + 1}`}</span>
        </span>
        <span className="text-xs font-semibold text-slate-400">
          Tự nháp trước khi mở Gợi ý hoặc Gia sư giải thích
        </span>
      </div>

      {/* Đề bài */}
      <div className="rounded-xl bg-[#F6F7F4] dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] p-4">
        <MathMarkdown content={example.statement} />
      </div>

      {/* Nút điều khiển */}
      <div className="flex flex-wrap items-center gap-2.5">
        {example.hint && (
          <button
            type="button"
            onClick={() => setShowHint((v) => !v)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              showHint
                ? 'bg-[#D97706] text-white border-[#D97706] shadow-xs'
                : 'bg-amber-50 dark:bg-amber-950/40 text-[#D97706] dark:text-amber-300 border-amber-200 dark:border-amber-800 hover:bg-amber-100'
            }`}
          >
            {showHint ? <EyeOff className="w-4 h-4" /> : <Lightbulb className="w-4 h-4" />}
            <span>{showHint ? 'Ẩn gợi ý mở khóa' : 'Xem gợi ý mở khóa'}</span>
          </button>
        )}

        {hasParts && openPartsCount < example.parts.length && (
          <button
            type="button"
            onClick={() => setOpenPartsCount((c) => Math.min(example.parts.length, c + 1))}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border bg-sky-50 dark:bg-sky-950/40 text-[#0284C7] dark:text-sky-300 border-sky-200 dark:border-sky-800 hover:bg-sky-100 cursor-pointer"
          >
            <Layers className="w-4 h-4" />
            <span>Mở tiếp ý {openPartsCount + 1}/{example.parts.length}</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => setShowSolution((v) => !v)}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
            showSolution
              ? 'bg-[#065F46] text-white border-[#065F46] shadow-xs'
              : 'bg-emerald-50 dark:bg-emerald-950/40 text-[#065F46] dark:text-emerald-300 border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100'
          }`}
        >
          {showSolution ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          <span>{showSolution ? 'Ẩn lời giải chi tiết' : 'Xem lời giải chuẩn giấy thi'}</span>
        </button>
      </div>

      {showHint && example.hint && (
        <div className="rounded-xl border border-l-4 border-amber-200 border-l-[#D97706] bg-amber-50/70 dark:bg-amber-950/25 dark:border-amber-900/60 p-4 space-y-1.5">
          <div className="text-xs font-extrabold uppercase tracking-wider text-[#D97706] dark:text-amber-300">
            Gợi ý mở khóa tư duy
          </div>
          <MathMarkdown content={example.hint} />
        </div>
      )}

      {/* Mở dần từng ý a -> b -> c nếu có */}
      {hasParts && openPartsCount > 0 && (
        <div className="space-y-3">
          {example.parts.slice(0, openPartsCount).map((p, pIdx) => (
            <div
              key={pIdx}
              className="rounded-xl border border-sky-200 dark:border-sky-800/70 bg-sky-50/50 dark:bg-sky-950/20 p-4 space-y-2"
            >
              <div className="text-xs font-extrabold text-[#0284C7] dark:text-sky-300">
                {p.label || `Ý ${pIdx + 1}`}
              </div>
              {p.statement && <MathMarkdown content={p.statement} />}
              {p.solution && (
                <div className="pt-2 border-t border-sky-200/70 dark:border-sky-800/50">
                  <MathMarkdown content={p.solution} />
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Bố cục 2 cột tư duy khi mở lời giải: Cột trái = Giấy thi | Cột phải = WhyBox */}
      {showSolution && example.solution && (
        <div className={`grid grid-cols-1 ${hasWhyBox ? 'lg:grid-cols-12' : ''} gap-4`}>
          <div
            className={`${
              hasWhyBox ? 'lg:col-span-7' : ''
            } rounded-xl border border-l-4 border-emerald-200 border-l-[#065F46] bg-emerald-50/50 dark:bg-emerald-950/25 dark:border-emerald-900/60 p-4 space-y-2`}
          >
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#065F46] dark:text-emerald-300">
              Cột 1 · Lời giải trình bày chuẩn giấy thi
            </div>
            <MathMarkdown content={example.solution} />
          </div>

          {hasWhyBox && (
            <div className="lg:col-span-5 rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/50 dark:bg-amber-950/20 p-4 space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#D97706] dark:text-amber-300">
                <HelpCircle className="w-4 h-4" />
                <span>Cột 2 · Gia sư giải thích động cơ</span>
              </div>
              <div className="space-y-2">
                {example.whyBox.map((w, wIdx) => {
                  const isOpen = openWhyMap[wIdx] ?? true;
                  return (
                    <div
                      key={wIdx}
                      className="rounded-lg bg-white/90 dark:bg-[#0B1311] border border-amber-200/80 dark:border-amber-900/50 p-3 space-y-1.5"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setOpenWhyMap((prev) => ({ ...prev, [wIdx]: !isOpen }))
                        }
                        className="w-full flex items-center justify-between gap-2 text-left text-xs font-bold text-slate-900 dark:text-white cursor-pointer"
                      >
                        <span>{w.step}</span>
                        {isOpen ? (
                          <ChevronUp className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                        )}
                      </button>
                      {isOpen && (
                        <div className="text-xs text-slate-700 dark:text-slate-300 pt-1 border-t border-slate-100 dark:border-[#1E322C]">
                          <MathMarkdown content={w.reason} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function ExerciseCardV2({ exercise, index }) {
  // Hỗ trợ hints: [h1, h2] + solution (V2) và tương thích ngược hint + answer (V1)
  const hintsList = useMemo(() => {
    if (Array.isArray(exercise.hints) && exercise.hints.length > 0) return exercise.hints;
    if (exercise.hint) return [exercise.hint];
    return [];
  }, [exercise]);

  const finalSolution = exercise.solution || exercise.answer || '';

  const [revealedHints, setRevealedHints] = useState(0);
  const [showSolution, setShowSolution] = useState(false);

  return (
    <div className="card-hub p-5 space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800 dark:bg-slate-700 text-white text-xs font-extrabold">
          <NotebookPen className="w-3.5 h-3.5 text-emerald-300" />
          <span>{exercise.title || `Bài ${index + 1}`}</span>
        </span>
        {exercise.source && (
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {exercise.source}
          </span>
        )}
      </div>

      <div className="rounded-xl bg-[#F6F7F4] dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] p-4">
        <MathMarkdown content={exercise.statement} />
      </div>

      {/* Nút mở tuần tự Gợi ý 1 -> Gợi ý 2 -> Lời giải */}
      <div className="flex flex-wrap items-center gap-2">
        {hintsList.length > 0 && revealedHints < hintsList.length && (
          <button
            type="button"
            onClick={() => setRevealedHints((c) => Math.min(hintsList.length, c + 1))}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border bg-amber-50 dark:bg-amber-950/40 text-[#D97706] dark:text-amber-300 border-amber-200 dark:border-amber-800 hover:bg-amber-100 cursor-pointer"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            <span>
              {revealedHints === 0
                ? 'Mở Gợi ý 1 (Hướng mở)'
                : `Mở Gợi ý ${revealedHints + 1} (Nút thắt)`}
            </span>
          </button>
        )}

        {revealedHints > 0 && (
          <button
            type="button"
            onClick={() => setRevealedHints(0)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border border-slate-200 dark:border-[#1E322C] text-slate-600 dark:text-slate-400 hover:bg-slate-100 cursor-pointer"
          >
            <EyeOff className="w-3.5 h-3.5" />
            <span>Thu gọn gợi ý</span>
          </button>
        )}

        {finalSolution && (
          <button
            type="button"
            onClick={() => setShowSolution((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              showSolution
                ? 'bg-[#065F46] text-white border-[#065F46]'
                : 'bg-emerald-50 dark:bg-emerald-950/40 text-[#065F46] dark:text-emerald-300 border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100'
            }`}
          >
            {showSolution ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{showSolution ? 'Ẩn lời giải / đáp số' : 'Xem lời giải chi tiết'}</span>
          </button>
        )}
      </div>

      {revealedHints > 0 && (
        <div className="space-y-2">
          {hintsList.slice(0, revealedHints).map((h, hIdx) => (
            <div
              key={hIdx}
              className="rounded-xl border border-l-4 border-amber-200 border-l-[#D97706] bg-amber-50/70 dark:bg-amber-950/25 dark:border-amber-900/60 p-3.5 space-y-1"
            >
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706] dark:text-amber-300">
                {hIdx === 0 ? 'Gợi ý 1 · Hướng mở tư duy' : `Gợi ý ${hIdx + 1} · Nút thắt kỹ thuật`}
              </div>
              <MathMarkdown content={h} />
            </div>
          ))}
        </div>
      )}

      {showSolution && finalSolution && (
        <div className="rounded-xl border border-l-4 border-emerald-200 border-l-[#065F46] bg-emerald-50/55 dark:bg-emerald-950/25 dark:border-emerald-900/60 p-4 space-y-1">
          <div className="text-xs font-extrabold uppercase tracking-wider text-[#065F46] dark:text-emerald-300">
            Lời giải chi tiết &amp; Đáp số
          </div>
          <MathMarkdown content={finalSolution} />
        </div>
      )}
    </div>
  );
}

export default function LessonView({
  lessonId,
  onBack,
  onSelectLesson,
  onOpenGeometryStudio,
  status = 'not_started',
  onChangeStatus,
  mastery = null,
  onChangeMastery,
  note = '',
  onSaveNote,
  savedQuiz,
  onSaveQuiz,
  onAddMistake,
}) {
  const meta = useMemo(
    () => CURRICULUM.find((item) => item.id === lessonId) || null,
    [lessonId]
  );
  const lesson = useMemo(() => getLessonById(lessonId), [lessonId]);

  const sortedCurriculum = useMemo(
    () => [...CURRICULUM].sort((a, b) => compareLessonId(a.id, b.id)),
    []
  );
  const currentIdx = sortedCurriculum.findIndex((item) => item.id === lessonId);
  const prevLesson = currentIdx > 0 ? sortedCurriculum[currentIdx - 1] : null;
  const nextLesson =
    currentIdx >= 0 && currentIdx < sortedCurriculum.length - 1
      ? sortedCurriculum[currentIdx + 1]
      : null;

  const [activeTab, setActiveTab] = useState('tab1');
  const [showMindMapModal, setShowMindMapModal] = useState(false);
  const [showInlineStudio, setShowInlineStudio] = useState(false);

  const [draftNote, setDraftNote] = useState(note);
  const [noteSavedFeedback, setNoteSavedFeedback] = useState(false);

  const [mistakeCause, setMistakeCause] = useState(MISTAKE_CATEGORIES[0]);
  const [mistakeKey, setMistakeKey] = useState('');
  const [mistakeAddedFeedback, setMistakeAddedFeedback] = useState(false);

  const handleSaveNoteClick = () => {
    onSaveNote?.(lessonId, draftNote);
    setNoteSavedFeedback(true);
    setTimeout(() => setNoteSavedFeedback(false), 2000);
  };

  const handleQuickMistake = (e) => {
    e.preventDefault();
    if (!mistakeKey.trim()) return;
    onAddMistake?.({
      problemName: `${meta?.id?.toUpperCase() || lessonId}: ${meta?.title || 'Bài học'}`,
      errorType: mistakeCause,
      takeaway: mistakeKey.trim(),
    });
    setMistakeKey('');
    setMistakeAddedFeedback(true);
    setTimeout(() => setMistakeAddedFeedback(false), 2200);
  };

  if (!meta || !lesson) {
    return (
      <div className="card-hub p-8 text-center space-y-4">
        <p className="text-slate-600 font-semibold">Không tìm thấy bài học này.</p>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-bold cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại Lộ trình</span>
        </button>
      </div>
    );
  }

  const stageInfo = STAGES.find((s) => s.id === meta.stage);
  const levelClass = LEVEL_BADGE_STYLES[meta.difficulty] || LEVEL_BADGE_STYLES['Nền tảng'];

  const intuitionCallouts = (lesson.callouts || []).filter((c) => c.type === 'intuition');
  const formulaAndTrapCallouts = (lesson.callouts || []).filter((c) => c.type !== 'intuition');

  const isGeoPresetReady = useMemo(() => {
    if (!lesson.geometryPresetId) return true;
    return GEOMETRY_PRESETS.some((p) => p.id === lesson.geometryPresetId);
  }, [lesson.geometryPresetId]);

  return (
    <div className="space-y-6 pb-14">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-[#111C19] border border-slate-200 dark:border-[#1E322C] hover:border-slate-400 text-sm font-bold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại lộ trình</span>
        </button>

        {/* Status Selector */}
        <div className="flex flex-wrap items-center gap-1.5 bg-white dark:bg-[#111C19] p-1.5 rounded-2xl border border-slate-200 dark:border-[#1E322C]">
          {STATUS_OPTIONS.map((opt) => {
            const Icon = opt.icon;
            const isActive = status === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChangeStatus?.(lessonId, opt.value)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  isActive
                    ? opt.activeClass
                    : 'bg-transparent text-slate-600 dark:text-slate-300 border-transparent hover:bg-slate-100 dark:hover:bg-white/5'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lesson Header Card */}
      <header className="card-hub-elevated math-grid-bg p-5 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs font-extrabold uppercase px-2.5 py-1 rounded-lg bg-[#065F46] text-white">
            {meta.id}
          </span>
          {stageInfo && (
            <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-white/90 dark:bg-[#0B1311] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#1E322C]">
              {stageInfo.shortName} · {meta.group || meta.subject}
            </span>
          )}
          <span className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${levelClass}`}>
            Mức độ: {meta.difficulty}
          </span>
          <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/50 text-[#D97706] dark:text-amber-300 border border-amber-200 dark:border-amber-800/60">
            Tỷ trọng: {meta.examWeight}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400 ml-auto">
            <Clock className="w-3.5 h-3.5" />
            {meta.estimatedTime}
          </span>
        </div>

        <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {lesson.title || meta.title}
        </h1>

        {/* 4-Tab Workspace Navigation */}
        <div
          role="tablist"
          aria-label="Không gian học bài 4 bước"
          className="grid grid-cols-2 lg:grid-cols-4 gap-2 pt-2 border-t border-slate-200/80 dark:border-[#1E322C]"
        >
          {LESSON_TABS.map((t) => {
            const TabIcon = t.Icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(t.id)}
                className={`inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#065F46] text-white border-[#065F46] shadow-xs'
                    : 'bg-white/90 dark:bg-[#0B1311] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-[#1E322C] hover:border-emerald-400'
                }`}
              >
                <TabIcon className="w-4 h-4 shrink-0" />
                <span className="truncate">{t.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* ==================== TAB 1: HIỂU BẢN CHẤT ==================== */}
      {activeTab === 'tab1' && (
        <div className="space-y-5">
          {/* Hộp Tóm tắt 30s */}
          {lesson.summary30s && (
            <section className="rounded-2xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/25 p-5 space-y-2">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#065F46] dark:text-emerald-300">
                Tóm tắt 30 giây — Học bài này để làm gì?
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
                <div className="bg-white/90 dark:bg-[#0B1311] rounded-xl p-3 border border-emerald-200/70 dark:border-[#1E322C]">
                  <div className="text-[11px] font-bold text-slate-400 uppercase">Giải câu nào</div>
                  <div className="font-bold text-slate-900 dark:text-white mt-0.5">
                    {lesson.summary30s.targetQuestion}
                  </div>
                </div>
                <div className="bg-white/90 dark:bg-[#0B1311] rounded-xl p-3 border border-emerald-200/70 dark:border-[#1E322C]">
                  <div className="text-[11px] font-bold text-slate-400 uppercase">Số điểm</div>
                  <div className="font-bold text-[#D97706] dark:text-amber-300 mt-0.5">
                    {lesson.summary30s.points}
                  </div>
                </div>
                <div className="bg-white/90 dark:bg-[#0B1311] rounded-xl p-3 border border-emerald-200/70 dark:border-[#1E322C]">
                  <div className="text-[11px] font-bold text-slate-400 uppercase">1 ý cốt lõi</div>
                  <div className="font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                    <MathMarkdown content={lesson.summary30s.coreIdea} />
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Trực giác đời thường */}
          {intuitionCallouts.map((c, idx) => (
            <CalloutBlock key={`int-${idx}`} callout={c} />
          ))}

          {/* Từ điển ký hiệu & thuật ngữ */}
          {Array.isArray(lesson.symbolGlossary) && lesson.symbolGlossary.length > 0 && (
            <section className="card-hub p-5 sm:p-6 space-y-3">
              <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
                <BookOpen className="w-4 h-4 text-[#0284C7]" />
                <span>Từ điển ký hiệu &amp; Thuật ngữ (Giải thích bình dân)</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {lesson.symbolGlossary.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-[#F6F7F4] dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] p-3.5 space-y-1.5"
                  >
                    <div className="font-bold text-sm text-[#065F46] dark:text-emerald-300">
                      <MathMarkdown content={item.symbol} />
                    </div>
                    <div className="text-xs text-slate-700 dark:text-slate-300">
                      <MathMarkdown content={item.meaning} />
                    </div>
                    {item.tinyExample && (
                      <div className="text-xs rounded-lg bg-white dark:bg-[#111C19] border border-slate-200/80 dark:border-[#1E322C] px-2.5 py-1.5 text-slate-800 dark:text-slate-200">
                        <span className="font-bold text-[#D97706] mr-1">Ví dụ nhỏ:</span>
                        <MathMarkdown content={item.tinyExample} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Nhúng Lab / Sơ đồ trực quan ngay tại Tab 1 */}
          {lesson.visual && (
            <div className="space-y-2">
              <MathVisualWidget visual={lesson.visual} />
              {lesson.labPrompt && (
                <div className="rounded-xl bg-sky-50/70 dark:bg-sky-950/25 border border-sky-200 dark:border-sky-800 px-4 py-2.5 text-xs font-semibold text-[#0284C7] dark:text-sky-300">
                  💡 Thử nghiệm 30 giây: {lesson.labPrompt}
                </div>
              )}
            </div>
          )}

          {lesson.visualDiagram && (
            <div className="space-y-2">
              <VisualDiagram key={`vd-${lessonId}`} diagram={lesson.visualDiagram} />
              {lesson.labPrompt && (
                <div className="rounded-xl bg-sky-50/70 dark:bg-sky-950/25 border border-sky-200 dark:border-sky-800 px-4 py-2.5 text-xs font-semibold text-[#0284C7] dark:text-sky-300">
                  💡 Thử nghiệm 30 giây: {lesson.labPrompt}
                </div>
              )}
            </div>
          )}

          {lesson.labId && INTERACTIVE_LAB_MAP[lesson.labId] && (
            <div className="space-y-2">
              <InteractiveLabRenderer key={`ilab-${lessonId}-${lesson.labId}`} labId={lesson.labId} />
              {lesson.labPrompt && (
                <div className="rounded-xl bg-sky-50/70 dark:bg-sky-950/25 border border-sky-200 dark:border-sky-800 px-4 py-2.5 text-xs font-semibold text-[#0284C7] dark:text-sky-300">
                  💡 Thử nghiệm 30 giây: {lesson.labPrompt}
                </div>
              )}
            </div>
          )}

          {lesson.geometry && (
            <section className="card-hub p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                    <Compass className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                      Hình học trực quan chuẩn tọa độ
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Bật/tắt từng lớp dựng hình để nhìn rõ mối liên hệ
                    </p>
                  </div>
                </div>
                {/^hh-\d+/.test(lessonId) && onOpenGeometryStudio && isGeoPresetReady && (
                  <button
                    type="button"
                    onClick={() => onOpenGeometryStudio(lesson.geometryPresetId || 'hh-1')}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer"
                  >
                    <Compass className="w-4 h-4" />
                    <span>Mở trong Xưởng Hình học →</span>
                  </button>
                )}
              </div>
              <GeometryDiagram geometry={lesson.geometry} />
              {lesson.labPrompt && !INTERACTIVE_LAB_MAP[lesson.labId] && (
                <div className="rounded-xl bg-sky-50/70 dark:bg-sky-950/25 border border-sky-200 dark:border-sky-800 px-4 py-2.5 text-xs font-semibold text-[#0284C7] dark:text-sky-300">
                  💡 Thử nghiệm 30 giây: {lesson.labPrompt}
                </div>
              )}
            </section>
          )}

          {/^hh-\d+/.test(lessonId) && (
            <section className="card-hub p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                    Khung vẽ hình tương tác (GeometryStudio)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {isGeoPresetReady
                      ? 'Kéo thả điểm trực tiếp ngay tại đây để kiểm chứng định lý.'
                      : 'Bảng vẽ GeometryStudio tự do để bạn tự dựng hình và kiểm chứng thêm.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowInlineStudio((v) => !v)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border bg-white dark:bg-[#0B1311] text-[#065F46] dark:text-emerald-300 border-[#065F46]/40 hover:bg-emerald-50 cursor-pointer"
                >
                  <Compass className="w-4 h-4" />
                  <span>{showInlineStudio ? 'Thu gọn khung vẽ' : 'Mở khung vẽ tương tác'}</span>
                </button>
              </div>
              {showInlineStudio && (
                <div className="rounded-2xl border border-slate-200 dark:border-[#1E322C] p-3 overflow-hidden">
                  <GeometryStudio
                    key={`inline-${lessonId}-${lesson.geometryPresetId || 'hh-1'}`}
                    initialPresetId={isGeoPresetReady ? lesson.geometryPresetId || 'hh-1' : 'hh-1'}
                  />
                </div>
              )}
            </section>
          )}

          {/* Ví dụ Khởi động Level 1 (Cầu nối siêu dễ) */}
          {lesson.warmupExample && (
            <section className="rounded-2xl border-2 border-sky-200 dark:border-sky-800/70 bg-sky-50/50 dark:bg-sky-950/20 p-5 sm:p-6 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0284C7] text-white text-xs font-extrabold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{lesson.warmupExample.title || 'Ví dụ Khởi động (Level 1 — Siêu dễ)'}</span>
              </div>
              <div className="rounded-xl bg-white dark:bg-[#0B1311] border border-sky-200/80 dark:border-[#1E322C] p-4">
                <MathMarkdown content={lesson.warmupExample.statement} />
              </div>
              {Array.isArray(lesson.warmupExample.steps) && (
                <div className="space-y-1.5">
                  {lesson.warmupExample.steps.map((st, sIdx) => (
                    <div
                      key={sIdx}
                      className="text-xs sm:text-sm bg-white/80 dark:bg-[#0B1311]/70 rounded-lg px-3.5 py-2 border border-slate-200/70 dark:border-[#1E322C]"
                    >
                      <MathMarkdown content={st} />
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setActiveTab('tab2')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white text-xs sm:text-sm font-bold cursor-pointer"
            >
              <span>Sang Tab 2: Công thức &amp; Bẫy thi</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ==================== TAB 2: CÔNG THỨC & BẪY THI ==================== */}
      {activeTab === 'tab2' && (
        <div className="space-y-5">
          {formulaAndTrapCallouts.map((c, idx) => (
            <CalloutBlock key={`ft-${idx}`} callout={c} />
          ))}

          {/* Hộp Bổ đề / Từ khóa bắt buộc chứng minh lại */}
          {Array.isArray(lesson.mustProveBox) && lesson.mustProveBox.length > 0 && (
            <section className="rounded-2xl border border-l-4 border-amber-200 border-l-[#D97706] bg-amber-50/60 dark:bg-amber-950/25 dark:border-amber-800/70 p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#D97706] dark:text-amber-300">
                <ShieldAlert className="w-4 h-4" />
                <span>Bắt buộc chứng minh phụ / Từ khóa chốt điểm barem</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                {lesson.mustProveBox.map((item, idx) => (
                  <li
                    key={idx}
                    className="rounded-xl bg-white/90 dark:bg-[#0B1311] border border-amber-200/70 dark:border-[#1E322C] p-3"
                  >
                    <MathMarkdown content={item} />
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Quy tắc vẽ hình tránh ngộ nhận */}
          {Array.isArray(lesson.drawingRules) && lesson.drawingRules.length > 0 && (
            <section className="rounded-2xl border border-sky-200 dark:border-sky-800/70 bg-sky-50/50 dark:bg-sky-950/20 p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0284C7] dark:text-sky-300">
                <Compass className="w-4 h-4" />
                <span>Quy tắc vẽ hình tránh ngộ nhận</span>
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm">
                {lesson.drawingRules.map((r, idx) => (
                  <li key={idx} className="bg-white/90 dark:bg-[#0B1311] rounded-xl p-3 border border-sky-200/70 dark:border-[#1E322C]">
                    <MathMarkdown content={r} />
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Bảng so sánh 2 cột: Cách hay sai vs Cách viết ăn trọn điểm */}
          {Array.isArray(lesson.mistakeCompare) && lesson.mistakeCompare.length > 0 && (
            <section className="card-hub overflow-hidden">
              <div className="px-5 py-3.5 border-b border-slate-200 dark:border-[#1E322C] font-extrabold text-sm text-slate-900 dark:text-white">
                So sánh: Cách hay sai ❌ vs Cách viết ăn trọn điểm ✅
              </div>
              <div className="divide-y divide-slate-200 dark:divide-[#1E322C]">
                {lesson.mistakeCompare.map((row, idx) => (
                  <div key={idx} className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-[#1E322C]">
                    <div className="p-4 bg-rose-50/40 dark:bg-rose-950/15 text-xs sm:text-sm">
                      <div className="text-[11px] font-extrabold text-rose-600 mb-1">HAY SAI ❌</div>
                      <MathMarkdown content={row.wrong} />
                    </div>
                    <div className="p-4 bg-emerald-50/40 dark:bg-emerald-950/15 text-xs sm:text-sm">
                      <div className="text-[11px] font-extrabold text-[#065F46] dark:text-emerald-300 mb-1">
                        ĂN TRỌN ĐIỂM ✅
                      </div>
                      <MathMarkdown content={row.right} />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Công cụ Ngữ văn nếu có */}
          {lesson.rhetoricMatrix && <RhetoricMatrix data={lesson.rhetoricMatrix} />}
          {lesson.templateBuilder && <TemplateBuilder data={lesson.templateBuilder} />}
          {lesson.outlineStepper && <OutlineStepper data={lesson.outlineStepper} />}

          {/* Nút mở Modal Sơ đồ tư duy */}
          {lesson.mindMap && (
            <section className="card-hub p-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-[#065F46] dark:text-emerald-300 flex items-center justify-center">
                  <Network className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                    Sơ đồ tư duy hệ thống ({lesson.mindMap.nodes?.length || 0} nhánh)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Mở dạng cửa sổ nổi để giữ màn hình học bài gọn gàng, thoáng mắt.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowMindMapModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white text-xs sm:text-sm font-bold cursor-pointer"
              >
                <Network className="w-4 h-4" />
                <span>Mở Sơ đồ tư duy</span>
              </button>
            </section>
          )}

          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => setActiveTab('tab1')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-[#111C19] border border-slate-200 dark:border-[#1E322C] text-xs font-bold cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Về Tab 1</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('tab3')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white text-xs sm:text-sm font-bold cursor-pointer"
            >
              <span>Sang Tab 3: Giải Đề Thật</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ==================== TAB 3: GIẢI ĐỀ THẬT "2 CỘT TƯ DUY" ==================== */}
      {activeTab === 'tab3' && (
        <div className="space-y-5">
          {Array.isArray(lesson.examples) && lesson.examples.length > 0 ? (
            <section className="space-y-4">
              {lesson.examples.map((ex, idx) => (
                <ExampleCardV2 key={ex.id || idx} example={ex} index={idx} />
              ))}
            </section>
          ) : (
            <div className="card-hub p-6 text-sm text-slate-600 dark:text-slate-300">
              Chuyên đề này chưa có ví dụ đề thi mẫu. Hãy chuyển sang Tab 4 để làm bài tự luyện.
            </div>
          )}

          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => setActiveTab('tab2')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-[#111C19] border border-slate-200 dark:border-[#1E322C] text-xs font-bold cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Về Tab 2</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('tab4')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white text-xs sm:text-sm font-bold cursor-pointer"
            >
              <span>Sang Tab 4: Tự Luyện &amp; Kiểm Tra</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ==================== TAB 4: TỰ LUYỆN & KIỂM TRA ==================== */}
      {activeTab === 'tab4' && (
        <div className="space-y-5">
          {/* Phản xạ nhanh 1-chạm */}
          {lesson.quickQuiz && (
            <QuickCalcQuiz
              key={`qq-${lessonId}`}
              quiz={lesson.quickQuiz}
              savedSelectedMap={savedQuiz}
              onSelectedChange={(nextAns) => {
                onSaveQuiz?.(nextAns);
                const totalQ = (lesson.quickQuiz.questions || []).length;
                const answeredQ = Object.keys(nextAns || {}).length;
                if (totalQ > 0 && answeredQ >= totalQ && status !== 'completed') {
                  onChangeStatus?.(lessonId, 'completed');
                } else if (answeredQ > 0 && status === 'not_started') {
                  onChangeStatus?.(lessonId, 'in_progress');
                }
              }}
            />
          )}

          {/* Bài tập tự luyện có Gợi ý 2 tầng + Lời giải */}
          {Array.isArray(lesson.exercises) && lesson.exercises.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-[#065F46] dark:text-emerald-400 flex items-center justify-center">
                  <NotebookPen className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                    Bài tập tự luyện (Gợi ý tuần tự)
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Mở Gợi ý 1 → Gợi ý 2 nếu cần, sau đó đối chiếu lời giải chi tiết.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {lesson.exercises.map((ex, idx) => (
                  <ExerciseCardV2 key={ex.id || idx} exercise={ex} index={idx} />
                ))}
              </div>
            </section>
          )}

          {/* Thanh tự đánh giá làm chủ 3 mức */}
          <section className="card-hub p-5 space-y-3">
            <div className="text-sm font-extrabold text-slate-900 dark:text-white">
              Tự đánh giá mức độ làm chủ bài này
            </div>
            <div className="flex flex-wrap gap-2">
              {MASTERY_OPTIONS.map((opt) => {
                const active = mastery === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onChangeMastery?.(opt.value)}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                      active
                        ? opt.activeClass
                        : 'bg-slate-50 dark:bg-[#0B1311] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-[#1E322C] hover:border-slate-400'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Ghi chú cá nhân + Thêm nhanh Lỗi sai */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="card-hub p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-extrabold text-slate-900 dark:text-white text-sm">
                  <NotebookPen className="w-4 h-4 text-[#0284C7]" />
                  <span>Ghi chú cá nhân cho bài này</span>
                </div>
                {noteSavedFeedback && (
                  <span className="text-xs font-bold text-emerald-600">Đã lưu ghi chú!</span>
                )}
              </div>
              <textarea
                rows={4}
                value={draftNote}
                onChange={(e) => setDraftNote(e.target.value)}
                placeholder="Ghi lại ý tưởng hay, công thức cần nhớ hoặc câu hỏi còn vướng..."
                className="w-full rounded-xl border border-slate-300 dark:border-[#1E322C] bg-slate-50 dark:bg-[#0B1311] p-3 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:border-[#0284C7]"
              />
              <button
                type="button"
                onClick={handleSaveNoteClick}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Lưu ghi chú</span>
              </button>
            </div>

            <form onSubmit={handleQuickMistake} className="card-hub p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-extrabold text-slate-900 dark:text-white text-sm">
                  <FileWarning className="w-4 h-4 text-rose-500" />
                  <span>Thêm nhanh vào Sổ tay Lỗi sai</span>
                </div>
                {mistakeAddedFeedback && (
                  <span className="text-xs font-bold text-emerald-600">Đã lưu vào sổ tay!</span>
                )}
              </div>
              <select
                value={mistakeCause}
                onChange={(e) => setMistakeCause(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-[#1E322C] bg-slate-50 dark:bg-[#0B1311] px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 focus:outline-none focus:border-rose-500"
              >
                {MISTAKE_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <textarea
                rows={2}
                value={mistakeKey}
                onChange={(e) => setMistakeKey(e.target.value)}
                placeholder="Nguyên nhân mất điểm & chìa khóa mở bài (hỗ trợ $LaTeX$)..."
                className="w-full rounded-xl border border-slate-300 dark:border-[#1E322C] bg-slate-50 dark:bg-[#0B1311] p-3 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:border-rose-500"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>Lưu lỗi sai</span>
              </button>
            </form>
          </section>
        </div>
      )}

      {/* Modal Sơ đồ tư duy */}
      {showMindMapModal && lesson.mindMap && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-5xl bg-white dark:bg-[#111C19] rounded-2xl border border-slate-200 dark:border-[#1E322C] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-5 py-3.5 border-b border-slate-200 dark:border-[#1E322C] flex items-center justify-between gap-3">
              <div className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
                Sơ đồ tư duy: {meta.id.toUpperCase()} — {meta.subject}
              </div>
              <button
                type="button"
                onClick={() => setShowMindMapModal(false)}
                className="w-8 h-8 rounded-lg border border-slate-200 dark:border-[#1E322C] flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                aria-label="Đóng sơ đồ tư duy"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 overflow-y-auto">
              <MindMapViewer
                mindMap={lesson.mindMap}
                title={`Sơ đồ tư duy: ${meta.id.toUpperCase()} — ${meta.subject}`}
              />
            </div>
          </div>
        </div>
      )}

      {/* Prev / Next Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        {prevLesson ? (
          <button
            type="button"
            onClick={() => onSelectLesson?.(prevLesson.id)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#111C19] border border-slate-200 dark:border-[#1E322C] hover:border-slate-400 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>
              Bài trước: <span className="font-mono">{prevLesson.id}</span>
            </span>
          </button>
        ) : (
          <div />
        )}

        {nextLesson && (
          <button
            type="button"
            onClick={() => onSelectLesson?.(nextLesson.id)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold cursor-pointer"
          >
            <span>
              Bài tiếp: <span className="font-mono">{nextLesson.id}</span>
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
