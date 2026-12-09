import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  Compass,
  Eye,
  EyeOff,
  FileWarning,
  Lightbulb,
  NotebookPen,
  PlusCircle,
  Save,
  Sparkles,
  Target,
} from 'lucide-react';
import { CURRICULUM, STAGES, compareLessonId } from '../data/curriculum';
import { getLessonById } from '../data/lessons';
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
    label: 'Định lý cốt lõi',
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
  'Ngữ văn / Tiếng Anh (Diễn đạt / Ngữ pháp)',
];

function ExampleCard({ example, index }) {
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  return (
    <div className="card-hub p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#065F46] text-white text-xs font-extrabold">
          <Target className="w-3.5 h-3.5 text-amber-300" />
          <span>{example.title || `Ví dụ ${index + 1}`}</span>
        </span>
        <span className="text-xs font-semibold text-slate-400">
          Chế độ Tự nghĩ: đọc kỹ đề trước khi mở gợi ý
        </span>
      </div>

      {/* Đề bài */}
      <div className="rounded-xl bg-[#F6F7F4] dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] p-4">
        <MathMarkdown content={example.statement} />
      </div>

      {/* 2 nút đóng/mở riêng biệt */}
      <div className="flex flex-wrap items-center gap-2.5">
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
          <span>{showSolution ? 'Ẩn lời giải chi tiết' : 'Xem lời giải chi tiết'}</span>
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

      {showSolution && example.solution && (
        <div className="rounded-xl border border-l-4 border-emerald-200 border-l-[#065F46] bg-emerald-50/50 dark:bg-emerald-950/25 dark:border-emerald-900/60 p-4 space-y-1.5">
          <div className="text-xs font-extrabold uppercase tracking-wider text-[#065F46] dark:text-emerald-300">
            Lời giải trình bày chuẩn phòng thi
          </div>
          <MathMarkdown content={example.solution} />
        </div>
      )}
    </div>
  );
}

function ExerciseCard({ exercise, index }) {
  const [showAnswer, setShowAnswer] = useState(false);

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

      {(exercise.hint || exercise.answer) && (
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => setShowAnswer((v) => !v)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              showAnswer
                ? 'bg-[#D97706] text-white border-[#D97706] shadow-xs'
                : 'bg-amber-50 dark:bg-amber-950/40 text-[#D97706] dark:text-amber-300 border-amber-200 dark:border-amber-800 hover:bg-amber-100'
            }`}
          >
            {showAnswer ? <EyeOff className="w-4 h-4" /> : <Lightbulb className="w-4 h-4" />}
            <span>{showAnswer ? 'Ẩn gợi ý & đáp số' : 'Xem gợi ý & đáp số'}</span>
          </button>

          {showAnswer && (
            <div className="rounded-xl border border-l-4 border-amber-200 border-l-[#D97706] bg-amber-50/70 dark:bg-amber-950/25 dark:border-amber-900/60 p-4 space-y-2">
              {exercise.hint && (
                <div className="space-y-1">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#D97706] dark:text-amber-300">
                    Gợi ý hướng giải
                  </div>
                  <MathMarkdown content={exercise.hint} />
                </div>
              )}
              {exercise.answer && (
                <div className="space-y-1 pt-1 border-t border-amber-200/70 dark:border-amber-800/50">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#065F46] dark:text-emerald-300">
                    Đáp số
                  </div>
                  <MathMarkdown content={exercise.answer} />
                </div>
              )}
            </div>
          )}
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

  const [draftNote, setDraftNote] = useState(note);
  const [noteSavedFeedback, setNoteSavedFeedback] = useState(false);

  const [mistakeCause, setMistakeCause] = useState(MISTAKE_CATEGORIES[0]);
  const [mistakeKey, setMistakeKey] = useState('');
  const [mistakeAddedFeedback, setMistakeAddedFeedback] = useState(false);
  const [showInlineStudio, setShowInlineStudio] = useState(false);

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

  return (
    <div className="space-y-6 pb-12">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border-2 border-slate-200 hover:border-slate-400 text-sm font-bold text-slate-700 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại danh sách</span>
        </button>

        {/* Status Selector */}
        <div className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-2xl border-2 border-slate-200">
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
                    : 'bg-transparent text-slate-600 border-transparent hover:bg-slate-100'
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
      <header className="card-hub-elevated math-grid-bg p-6 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs font-extrabold uppercase px-2.5 py-1 rounded-lg bg-[#065F46] text-white">
            {meta.id}
          </span>
          {stageInfo && (
            <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-white/90 dark:bg-[#0B1311] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#1E322C]">
              {stageInfo.shortName} · {meta.subject}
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
      </header>

      {/* Placeholder notice if applicable */}
      {lesson.isPlaceholder && (
        <div className="rounded-2xl border-2 border-dashed border-amber-300 bg-amber-50/70 p-6 space-y-2">
          <div className="flex items-center gap-2 text-amber-800 font-extrabold text-sm">
            <Sparkles className="w-4 h-4" />
            <span>Bài học đang cập nhật nội dung chi tiết</span>
          </div>
          <p className="text-sm text-amber-900/80 leading-relaxed">
            Chuyên đề này đã được gắn vào lộ trình chuẩn. Bạn có thể đánh dấu trạng thái học tập, ghi chú cá nhân hoặc xem trước sơ đồ tư duy khung bên dưới.
          </p>
        </div>
      )}

      {/* Callouts: Định lý cốt lõi / Tư duy / Cảnh báo lỗi sai */}
      {Array.isArray(lesson.callouts) && lesson.callouts.length > 0 && (
        <section className="space-y-4">
          {lesson.callouts.map((c, idx) => {
            const style = CALLOUT_STYLES[c.type] || CALLOUT_STYLES.theorem;
            const CalloutIcon = style.Icon;
            return (
              <div
                key={idx}
                className={`rounded-2xl p-5 sm:p-6 space-y-3 shadow-xs ${style.wrapper}`}
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-extrabold ${style.badge}`}
                  >
                    <CalloutIcon className="w-3.5 h-3.5" />
                    <span>{style.label}</span>
                  </span>
                  {c.title && (
                    <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                      {c.title}
                    </h2>
                  )}
                </div>
                <div className="bg-white/90 dark:bg-[#0B1311]/70 rounded-xl border border-slate-200/70 dark:border-[#1E322C] p-4">
                  <MathMarkdown content={c.content} />
                </div>
              </div>
            );
          })}
        </section>
      )}

      {/* Interactive Math Visual (for Số học / Đại số lessons) */}
      {lesson.visual && <MathVisualWidget visual={lesson.visual} />}

      {/* Interactive Visual Diagram (for Toán Sở HN plane/solid/stats/opt) */}
      {lesson.visualDiagram && <VisualDiagram key={`vd-${lessonId}`} diagram={lesson.visualDiagram} />}

      {/* Interactive Quick Calc Quiz (1-tap reflex check) */}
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

      {/* Interactive Literature Components (for Ngữ văn 2018 lessons) */}
      {lesson.rhetoricMatrix && <RhetoricMatrix data={lesson.rhetoricMatrix} />}
      {lesson.templateBuilder && <TemplateBuilder data={lesson.templateBuilder} />}
      {lesson.outlineStepper && <OutlineStepper data={lesson.outlineStepper} />}

      {/* Geometry Diagram Section (if present) */}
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
                  Tính toán tọa độ giải tích chính xác bằng JS · Bật/tắt từng lớp dựng hình
                </p>
              </div>
            </div>
            {/^hh-\d+$/.test(lessonId) && onOpenGeometryStudio && (
              <button
                type="button"
                onClick={() => onOpenGeometryStudio(lesson.geometryPresetId || 'hh-1')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer"
              >
                <Compass className="w-4 h-4" />
                <span>Mở mô hình này trong Xưởng Hình học →</span>
              </button>
            )}
          </div>
          <GeometryDiagram geometry={lesson.geometry} />
        </section>
      )}

      {/* Interactive Geometry Studio Section for all hh-* lessons */}
      {/^hh-\d+$/.test(lessonId) && (
        <section className="card-hub-elevated math-grid-bg p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#065F46] text-white flex items-center justify-center shadow-xs shrink-0">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                  Khung vẽ hình tương tác (GeometryStudio)
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  Kéo thả điểm trực tiếp, đo góc/độ dài và vẽ thêm đường phụ ngay trong bài học{' '}
                  <span className="font-mono font-bold">{lessonId}</span>.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowInlineStudio((v) => !v)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold border transition-colors cursor-pointer ${
                  showInlineStudio
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white dark:bg-[#0B1311] text-[#065F46] dark:text-emerald-300 border-[#065F46]/40 hover:bg-emerald-50'
                }`}
              >
                <Compass className="w-4 h-4" />
                <span>{showInlineStudio ? 'Thu gọn khung vẽ hình' : 'Vẽ hình tương tác ngay tại đây'}</span>
              </button>
              {onOpenGeometryStudio && (
                <button
                  type="button"
                  onClick={() => onOpenGeometryStudio(lesson.geometryPresetId || 'hh-1')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white text-xs sm:text-sm font-extrabold shadow-sm transition-colors cursor-pointer"
                >
                  <Compass className="w-4 h-4" />
                  <span>Mở toàn màn hình →</span>
                </button>
              )}
            </div>
          </div>

          {Array.isArray(lesson.geogebraCommands) && lesson.geogebraCommands.length > 0 && (
            <div className="rounded-xl bg-white/90 dark:bg-[#0B1311]/80 border border-slate-200 dark:border-[#1E322C] p-3.5 space-y-1.5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Bộ lệnh dựng hình GeoGebra chuẩn tọa độ của mô hình
              </div>
              <pre className="text-xs font-mono text-slate-700 dark:text-slate-300 overflow-x-auto whitespace-pre-wrap leading-relaxed">
                {lesson.geogebraCommands.join('\n')}
              </pre>
            </div>
          )}

          {showInlineStudio && (
            <div className="rounded-2xl border-2 border-slate-200 dark:border-[#1E322C] bg-white dark:bg-[#0B1311] p-3 sm:p-4 overflow-hidden">
              <GeometryStudio
                key={`inline-${lessonId}-${lesson.geometryPresetId || 'hh-1'}`}
                initialPresetId={lesson.geometryPresetId || 'hh-1'}
              />
            </div>
          )}
        </section>
      )}

      {/* Examples Section */}
      {Array.isArray(lesson.examples) && lesson.examples.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center">
              <Target className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                Ví dụ thực chiến (Chế độ Tự nghĩ)
              </h2>
              <p className="text-xs text-slate-500">
                Tự nháp 10–15 phút trước khi bấm &ldquo;Xem gợi ý mở khóa&rdquo; hoặc &ldquo;Xem lời giải chi tiết&rdquo;
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {lesson.examples.map((ex, idx) => (
              <ExampleCard key={ex.id || idx} example={ex} index={idx} />
            ))}
          </div>
        </section>
      )}

      {/* MindMap Section */}
      {lesson.mindMap && (
        <MindMapViewer
          mindMap={lesson.mindMap}
          title={`Sơ đồ tư duy: ${meta.id.toUpperCase()} — ${meta.subject}`}
        />
      )}

      {/* Exercises / Practice Section */}
      {Array.isArray(lesson.exercises) && lesson.exercises.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-[#065F46] dark:text-emerald-400 flex items-center justify-center">
              <NotebookPen className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                Bài tập tự luyện
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Tự giải ra nháp trước khi mở gợi ý &amp; đối chiếu đáp số
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {lesson.exercises.map((ex, idx) => (
              <ExerciseCard key={ex.id || idx} exercise={ex} index={idx} />
            ))}
          </div>
        </section>
      )}

      {/* Personal Note + Quick Mistake Log */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Note */}
        <div className="card-hub p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-extrabold text-slate-900 text-sm">
              <NotebookPen className="w-4 h-4 text-[#2563EB]" />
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
            className="w-full rounded-xl border border-slate-300 bg-slate-50 p-3 text-sm text-slate-800 focus:outline-none focus:border-[#2563EB] focus:bg-white"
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

        {/* Quick Mistake */}
        <form onSubmit={handleQuickMistake} className="card-hub p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-extrabold text-slate-900 text-sm">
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
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:border-rose-500"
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
            className="w-full rounded-xl border border-slate-300 bg-slate-50 p-3 text-sm text-slate-800 focus:outline-none focus:border-rose-500 focus:bg-white"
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

      {/* Prev / Next Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        {prevLesson ? (
          <button
            type="button"
            onClick={() => onSelectLesson?.(prevLesson.id)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border-2 border-slate-200 hover:border-slate-400 text-xs sm:text-sm font-bold text-slate-700 cursor-pointer"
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
