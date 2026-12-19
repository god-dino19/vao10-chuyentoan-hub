import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Circle,
  Compass,
  Eye,
  EyeOff,
  FlaskConical,
  Lightbulb,
  Network,
  PanelRightClose,
  PanelRightOpen,
  Pin,
  PlusCircle,
  ShieldAlert,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import { CURRICULUM, compareLessonId } from '../data/curriculum';
import { getLessonById } from '../data/lessons';
import { TOPIC_GUIDES } from '../data/topicGuides';
import { MATH_MISTAKE_TAGS, formatLatexExpression } from '../utils/studyEngine';
import MathMarkdown from '../components/MathMarkdown';
import GeometryDiagram from '../components/GeometryDiagram';
import MindMapViewer from '../components/MindMapViewer';
import VisualDiagram from '../components/interactive/VisualDiagram';
import QuickCalcQuiz from '../components/interactive/QuickCalcQuiz';
import RhetoricMatrix from '../components/interactive/RhetoricMatrix';
import TemplateBuilder from '../components/interactive/TemplateBuilder';
import OutlineStepper from '../components/interactive/OutlineStepper';

const INNER_TABS = [
  { id: 'understand', label: 'Hiểu dễ & Ví dụ' },
  { id: 'thinking', label: 'Cách nghĩ & Bổ đề' },
  { id: 'rubric', label: 'Bẫy barem & Mẹo thi' },
  { id: 'practice', label: 'Tự luyện' },
];

const MASTERY_CHOICES = [
  {
    value: 'unlearned',
    label: 'Chưa học',
    Icon: Circle,
    activeClass:
      'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)]',
  },
  {
    value: 'review',
    label: 'Cần ôn / Dễ sai',
    Icon: AlertCircle,
    activeClass:
      'border-[var(--mastery-review-border)] bg-[var(--mastery-review-soft)] text-[var(--mastery-review)]',
  },
  {
    value: 'mastered',
    label: 'Thành thạo',
    Icon: CheckCircle2,
    activeClass:
      'border-[var(--mastery-mastered-border)] bg-[var(--mastery-mastered-soft)] text-[var(--mastery-mastered)]',
  },
];

function ProgressivePracticeCard({ item, index }) {
  const [stage, setStage] = useState(0); // 0: hidden, 1: hint1, 2: hint1+hint2, 3: full solution

  return (
    <article className="notebook-surface p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
        <span className="font-mono font-bold text-[var(--brand)]">
          Bài tập {index + 1} · {item.level}
        </span>
        <span>Nghĩ trước khi lật từng nấc gợi ý</span>
      </div>

      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4">
        <MathMarkdown content={item.problem} />
      </div>

      {/* 3-Step Hint Ladder Buttons */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setStage((s) => (s >= 1 ? 0 : 1))}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
            stage >= 1
              ? 'border-[var(--khtn-border)] bg-[var(--khtn-soft)] text-[var(--khtn)]'
              : 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
          }`}
        >
          <Lightbulb className="h-3.5 w-3.5" />
          <span>{stage >= 1 ? 'Ẩn Gợi ý 1' : 'Gợi ý 1 · Hướng mở'}</span>
        </button>

        <button
          type="button"
          onClick={() => setStage((s) => (s >= 2 ? 1 : 2))}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
            stage >= 2
              ? 'border-[var(--brand-border)] bg-[var(--brand-soft)] text-[var(--brand)]'
              : 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>{stage >= 2 ? 'Ẩn Gợi ý 2' : 'Gợi ý 2 · Bổ đề / Phép đặt'}</span>
        </button>

        <button
          type="button"
          onClick={() => setStage((s) => (s >= 3 ? 2 : 3))}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
            stage >= 3
              ? 'border-[var(--mastery-mastered-border)] bg-[var(--mastery-mastered-soft)] text-[var(--mastery-mastered)]'
              : 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
          }`}
        >
          {stage >= 3 ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
          <span>{stage >= 3 ? 'Ẩn lời giải' : 'Lời giải & Barem'}</span>
        </button>
      </div>

      {stage >= 1 && (
        <div className="rounded-xl border border-[var(--khtn-border)] bg-[var(--khtn-soft)] p-3.5 space-y-1">
          <div className="text-xs font-bold text-[var(--khtn)]">Gợi ý 1 — Hướng mở bài</div>
          <MathMarkdown content={item.hint1} />
        </div>
      )}

      {stage >= 2 && (
        <div className="rounded-xl border border-[var(--brand-border)] bg-[var(--brand-soft)] p-3.5 space-y-1">
          <div className="text-xs font-bold text-[var(--brand)]">
            Gợi ý 2 — Bổ đề / Phép biến đổi then chốt
          </div>
          <MathMarkdown content={item.hint2} />
        </div>
      )}

      {stage >= 3 && (
        <div className="rounded-xl border border-[var(--mastery-mastered-border)] bg-[var(--mastery-mastered-soft)] p-4 space-y-1.5">
          <div className="text-xs font-bold text-[var(--mastery-mastered)]">
            Lời giải chi tiết &amp; Mốc điểm barem
          </div>
          <MathMarkdown content={item.solution} />
        </div>
      )}
    </article>
  );
}

function LegacyExerciseSpoilerCard({ exercise, index }) {
  const hints = useMemo(() => {
    if (Array.isArray(exercise.hints) && exercise.hints.length > 0) return exercise.hints;
    if (exercise.hint) return [exercise.hint];
    return [];
  }, [exercise]);
  const [stage, setStage] = useState(0);
  const sol = exercise.solution || exercise.answer || '';

  return (
    <article className="notebook-surface p-5 space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
        <span className="font-semibold text-[var(--text-primary)]">
          {exercise.title || `Bài luyện thêm ${index + 1}`}
        </span>
        {exercise.source && <span>{exercise.source}</span>}
      </div>
      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4">
        <MathMarkdown content={exercise.statement} />
      </div>
      <div className="flex flex-wrap gap-2">
        {hints.map((_, hIdx) => (
          <button
            key={hIdx}
            type="button"
            onClick={() => setStage((s) => (s >= hIdx + 1 ? hIdx : hIdx + 1))}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
              stage >= hIdx + 1
                ? 'border-[var(--khtn-border)] bg-[var(--khtn-soft)] text-[var(--khtn)]'
                : 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
            }`}
          >
            {stage >= hIdx + 1 ? `Ẩn gợi ý ${hIdx + 1}` : `Gợi ý ${hIdx + 1}`}
          </button>
        ))}
        {sol && (
          <button
            type="button"
            onClick={() => setStage((s) => (s >= 99 ? hints.length : 99))}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
              stage >= 99
                ? 'border-[var(--mastery-mastered-border)] bg-[var(--mastery-mastered-soft)] text-[var(--mastery-mastered)]'
                : 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
            }`}
          >
            {stage >= 99 ? 'Ẩn lời giải' : 'Lời giải & Barem'}
          </button>
        )}
      </div>
      {hints.slice(0, Math.min(stage, hints.length)).map((h, i) => (
        <div key={i} className="rounded-xl border border-[var(--khtn-border)] bg-[var(--khtn-soft)] p-3.5 text-sm">
          <div className="text-xs font-bold text-[var(--khtn)] mb-1">Gợi ý {i + 1}</div>
          <MathMarkdown content={h} />
        </div>
      ))}
      {stage >= 99 && sol && (
        <div className="rounded-xl border border-[var(--mastery-mastered-border)] bg-[var(--mastery-mastered-soft)] p-4 text-sm">
          <div className="text-xs font-bold text-[var(--mastery-mastered)] mb-1">Lời giải chi tiết</div>
          <MathMarkdown content={sol} />
        </div>
      )}
    </article>
  );
}

export default function LessonView({
  lessonId,
  onBack,
  onSelectLesson,
  onOpenLab,
  onOpenGeometryStudio,
  mastery = 'unlearned',
  onChangeMastery,
  note = '',
  onSaveNote,
  savedQuiz,
  onSaveQuiz,
  onAddMistake,
  pinnedFormulas = [],
  onTogglePinFormula,
}) {
  const meta = useMemo(() => CURRICULUM.find((c) => c.id === lessonId) || null, [lessonId]);
  const lesson = useMemo(() => getLessonById(lessonId), [lessonId]);
  const guide = TOPIC_GUIDES[lessonId] || null;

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

  const [activeTab, setActiveTab] = useState('understand');
  const [railOpen, setRailOpen] = useState(true);
  const [mobileRailOpen, setMobileRailOpen] = useState(false);
  const [showMindMapModal, setShowMindMapModal] = useState(false);

  // Auto-saved personal note
  const [draftNote, setDraftNote] = useState(note);
  const [noteStatus, setNoteStatus] = useState('');

  useEffect(() => {
    setDraftNote(note);
  }, [note, lessonId]);

  useEffect(() => {
    if (draftNote === note) return undefined;
    const t = window.setTimeout(() => {
      onSaveNote?.(lessonId, draftNote);
      setNoteStatus('Đã tự động lưu');
      window.setTimeout(() => setNoteStatus(''), 1600);
    }, 450);
    return () => window.clearTimeout(t);
  }, [draftNote, note, lessonId, onSaveNote]);

  // Quick Mistake Push inside Study Rail
  const [mistakeTag, setMistakeTag] = useState(MATH_MISTAKE_TAGS[0]);
  const [mistakeNote, setMistakeNote] = useState('');
  const [mistakeSaved, setMistakeSaved] = useState(false);

  const handleQuickMistake = (e) => {
    e.preventDefault();
    if (!mistakeNote.trim()) return;
    onAddMistake?.({
      lessonId,
      problemName: `${lessonId} — ${meta?.title || ''}`,
      errorType: mistakeTag,
      lessonLearned: mistakeNote.trim(),
    });
    setMistakeNote('');
    setMistakeSaved(true);
    window.setTimeout(() => setMistakeSaved(false), 2000);
  };

  if (!meta || !lesson) {
    return (
      <div className="notebook-surface p-8 text-center space-y-4">
        <p className="text-sm font-semibold text-[var(--text-primary)]">
          Không tìm thấy chuyên đề này.
        </p>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-lg bg-[var(--brand)] px-4 py-2 text-xs font-semibold text-[var(--brand-on)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Quay lại Lộ trình</span>
        </button>
      </div>
    );
  }

  const isFormulaPinned = (formula) =>
    pinnedFormulas.some((p) => p.topicId === lessonId && p.formula === formula);

  const renderStudyRailContent = () => (
    <div className="space-y-5">
      {/* 3-State Mastery Selector */}
      <div className="space-y-2">
        <div className="text-xs font-bold text-[var(--text-primary)]">Mức độ làm chủ</div>
        <div className="grid grid-cols-1 gap-1.5">
          {MASTERY_CHOICES.map((opt) => {
            const Icon = opt.Icon;
            const active = mastery === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChangeMastery?.(opt.value)}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? opt.activeClass
                    : 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Topic Outline Navigation */}
      <div className="space-y-1.5 border-t border-[var(--border)] pt-4">
        <div className="text-xs font-bold text-[var(--text-primary)]">Mục lục bài học</div>
        <div className="space-y-1">
          {INNER_TABS.map((tab, i) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                setMobileRailOpen(false);
              }}
              className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-[var(--brand-soft)] text-[var(--brand)] font-semibold'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              <span className="font-mono text-[11px]">{i + 1}.</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Quick Formula Pin */}
      {guide?.keyLemmas?.length > 0 && (
        <div className="space-y-2 border-t border-[var(--border)] pt-4">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--text-primary)]">
            <Bookmark className="h-3.5 w-3.5 text-[var(--brand)]" />
            <span>Ghim công thức hay quên</span>
          </div>
          <div className="space-y-1.5">
            {guide.keyLemmas.slice(0, 3).map((formula, idx) => {
              const pinned = isFormulaPinned(formula);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onTogglePinFormula?.(lessonId, formula)}
                  className={`flex w-full items-start justify-between gap-2 rounded-lg border p-2.5 text-left text-[11px] transition-colors ${
                    pinned
                      ? 'border-[var(--brand-border)] bg-[var(--brand-soft)] text-[var(--text-primary)]'
                      : 'border-[var(--border)] bg-[var(--bg-subtle)]/60 text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <span className="line-clamp-2 flex-1 overflow-x-auto">
                    <MathMarkdown content={formatLatexExpression(formula, false)} inline />
                  </span>
                  <Pin
                    className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${
                      pinned ? 'text-[var(--brand)] fill-current' : 'text-[var(--text-muted)]'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Auto-Saved Personal Note Box */}
      <div className="space-y-2 border-t border-[var(--border)] pt-4">
        <div className="flex items-center justify-between text-xs">
          <label htmlFor="lesson-personal-note" className="font-bold text-[var(--text-primary)]">
            Ghi chú của mình / Chỗ hay nhầm
          </label>
          {noteStatus && (
            <span className="text-[11px] font-medium text-[var(--mastery-mastered)]">
              {noteStatus}
            </span>
          )}
        </div>
        <textarea
          id="lesson-personal-note"
          rows={4}
          value={draftNote}
          onChange={(e) => setDraftNote(e.target.value)}
          placeholder="Ghi ngắn mẹo nhớ riêng, chỗ bạn hay tính nhầm..."
          className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-3 text-xs leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:bg-[var(--bg-surface)] focus:border-[var(--brand)] focus:outline-none"
        />
      </div>

      {/* Quick Mistake Entry */}
      <form onSubmit={handleQuickMistake} className="space-y-2 border-t border-[var(--border)] pt-4">
        <div className="text-xs font-bold text-[var(--text-primary)]">
          Đẩy nhanh bẫy sang Sổ tay lỗi sai
        </div>
        <select
          value={mistakeTag}
          onChange={(e) => setMistakeTag(e.target.value)}
          aria-label="Chọn nhóm lỗi"
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1.5 text-xs text-[var(--text-primary)]"
        >
          {MATH_MISTAKE_TAGS.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>
        <input
          type="text"
          value={mistakeNote}
          onChange={(e) => setMistakeNote(e.target.value)}
          placeholder="VD: Quên đối chiếu ĐKXĐ x ≠ 1..."
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1.5 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
        />
        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--brand-border)] bg-[var(--brand-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--brand)] hover:bg-[var(--brand)] hover:text-[var(--brand-on)] transition-colors"
        >
          <PlusCircle className="h-3.5 w-3.5" />
          <span>{mistakeSaved ? 'Đã lưu vào Sổ tay!' : 'Lưu vào Sổ tay lỗi sai'}</span>
        </button>
      </form>
    </div>
  );

  return (
    <div className="space-y-5">
      {/* Top Action Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--brand)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Quay lại Lộ trình</span>
        </button>

        <div className="flex items-center gap-2">
          {guide?.linkedLab && (
            <button
              type="button"
              onClick={() => onOpenLab?.(guide.linkedLab.labId, guide.linkedLab.presetId)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--brand-border)] bg-[var(--brand-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--brand)] hover:bg-[var(--brand)] hover:text-[var(--brand-on)] transition-colors"
            >
              <FlaskConical className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{guide.linkedLab.label}</span>
              <span className="sm:hidden">Mở Lab</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setRailOpen((v) => !v)}
            className="hidden lg:inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            {railOpen ? (
              <>
                <PanelRightClose className="h-4 w-4" />
                <span>Ẩn sổ ghi chú</span>
              </>
            ) : (
              <>
                <PanelRightOpen className="h-4 w-4" />
                <span>Mở sổ ghi chú</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileRailOpen(true)}
            className="lg:hidden inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)]"
          >
            <PanelRightOpen className="h-4 w-4 text-[var(--brand)]" />
            <span>Ghi chú &amp; Mức độ</span>
          </button>
        </div>
      </div>

      {/* 2-Column Academic Notebook Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main Reading Column (max-w-3xl comfortable line measure) */}
        <div className={`${railOpen ? 'lg:col-span-8' : 'lg:col-span-12'} space-y-5`}>
          <div className="max-w-3xl space-y-5">
            {/* Lesson Header */}
            <header className="studio-card-featured overflow-hidden">
              <div aria-hidden="true" className="h-1 w-full bg-[var(--volt)]" />
              <div className="p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                  <span className="volt-pill rounded-md px-2 py-0.5 font-mono text-[11px] uppercase">
                    {meta.id}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[var(--text-secondary)]">{meta.subject}</span>
                  <span aria-hidden="true">·</span>
                  <span>{meta.difficulty}</span>
                  <span aria-hidden="true">·</span>
                  <span>{meta.examWeight}</span>
                </div>

                <h1 className="font-display text-xl sm:text-2xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)] leading-snug">
                  {lesson.title || meta.title}
                </h1>

                {/* 4 Clean Inner Tabs */}
                <div
                  role="tablist"
                  aria-label="Các phần bài học"
                  className="flex items-center gap-1.5 overflow-x-auto border-t border-[var(--border)] pt-3"
                >
                  {INNER_TABS.map((t) => {
                    const active = activeTab === t.id;
                    return (
                      <button
                        key={t.id}
                        role="tab"
                        type="button"
                        aria-selected={active}
                        onClick={() => setActiveTab(t.id)}
                        className={`rounded-lg px-3 py-1.5 text-xs sm:text-[13px] font-bold whitespace-nowrap shrink-0 transition-all ${
                          active
                            ? 'bg-[var(--volt)] text-[#111110] border-[1.5px] border-[#111110] shadow-[0_2px_0_#111110] dark:shadow-[0_2px_0_#000000]'
                            : 'border-[1.5px] border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {t.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </header>

            {/* ================= TAB 1: HIỂU DỄ & VÍ DỤ ================= */}
            {activeTab === 'understand' && (
              <div className="space-y-5">
                {guide && (
                  <>
                    {/* 15s Intuition Card (soft highlighter tint strip, crisp Carbon Ink text) */}
                    <section className="rounded-2xl border-[1.5px] border-[var(--border-ink)] bg-[var(--bg-surface)] overflow-hidden shadow-[var(--shadow-hard-sm)]">
                      <div className="flex items-center gap-1.5 border-b border-[var(--border)] bg-[var(--volt-soft)] px-5 py-2.5 text-xs font-extrabold text-[#111110] dark:bg-[#22290F] dark:text-[#C8F135]">
                        <Sparkles className="h-4 w-4" />
                        <span>Hiểu bản chất trong 15 giây</span>
                      </div>
                      <div className="p-5 sm:p-6">
                        <MathMarkdown content={guide.intuition15s} className="text-[var(--text-primary)]" />
                      </div>
                    </section>

                    {/* Why Formula Works (Proof / Derivation) */}
                    <section className="notebook-surface p-5 sm:p-6 space-y-2.5">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--text-primary)]">
                        <BookOpen className="h-4 w-4 text-[var(--brand)]" />
                        <span>Vì sao quy tắc / công thức này luôn đúng?</span>
                      </div>
                      <MathMarkdown content={guide.whyFormulaWorks} />
                    </section>

                    {/* Micro-Step Vertical Ladder Worked Example */}
                    <section className="notebook-surface p-5 sm:p-6 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--brand)]">
                          <Target className="h-4 w-4" />
                          <span>{guide.workedExample.title}</span>
                        </div>
                        <span className="text-xs text-[var(--text-muted)]">
                          Từng bước siêu rõ · Không nhảy bước
                        </span>
                      </div>

                      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4">
                        <MathMarkdown content={guide.workedExample.problem} />
                      </div>

                      {/* Vertical Ladder */}
                      <ol className="space-y-3">
                        {guide.workedExample.steps.map((step, sIdx) => (
                          <li
                            key={sIdx}
                            className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-4 space-y-2.5"
                          >
                            <div className="flex items-start gap-3">
                              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[var(--brand-soft)] font-mono text-xs font-bold text-[var(--brand)]">
                                {sIdx + 1}
                              </span>
                              <div className="min-w-0 flex-1 overflow-x-auto">
                                <MathMarkdown content={formatLatexExpression(step.expr, true)} />
                              </div>
                            </div>

                            <div className="ml-9 rounded-lg bg-[var(--bg-subtle)] px-3 py-2 text-xs sm:text-[13px] text-[var(--text-secondary)]">
                              <span className="font-semibold text-[var(--brand)] mr-1.5">
                                → Tại sao làm bước này?
                              </span>
                              <MathMarkdown content={step.why} inline />
                            </div>

                            {step.warn && (
                              <div className="ml-9 flex items-start gap-2 rounded-lg border border-[var(--mastery-review-border)] bg-[var(--mastery-review-soft)] px-3 py-2 text-xs text-[var(--text-primary)]">
                                <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[var(--mastery-review)] mt-0.5" />
                                <div>
                                  <span className="font-bold text-[var(--mastery-review)] mr-1">
                                    Bẫy hay dính:
                                  </span>
                                  <MathMarkdown content={step.warn} inline />
                                </div>
                              </div>
                            )}
                          </li>
                        ))}
                      </ol>

                      {/* Final Verification Check */}
                      <div className="rounded-xl border border-[var(--mastery-mastered-border)] bg-[var(--mastery-mastered-soft)] p-3.5 text-xs sm:text-sm text-[var(--text-primary)]">
                        <span className="font-bold text-[var(--mastery-mastered)] mr-1.5">
                          Kiểm tra chốt bài:
                        </span>
                        <MathMarkdown content={guide.workedExample.finalCheck} inline />
                      </div>
                    </section>

                    {/* Linked Interactive Lab Button */}
                    {guide.linkedLab && (
                      <section className="notebook-surface p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                        <div className="space-y-0.5">
                          <div className="text-sm font-bold text-[var(--text-primary)]">
                            Thử tay ngay trên Phòng thí nghiệm trực quan
                          </div>
                          <p className="text-xs text-[var(--text-muted)]">
                            Kéo tham số để tự thấy quy luật vừa học biến đổi trực tiếp.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            onOpenLab?.(guide.linkedLab.labId, guide.linkedLab.presetId)
                          }
                          className="inline-flex items-center gap-2 rounded-xl bg-[var(--brand)] hover:bg-[var(--brand-hover)] px-4 py-2 text-xs sm:text-sm font-semibold text-[var(--brand-on)] whitespace-nowrap"
                        >
                          <FlaskConical className="h-4 w-4" />
                          <span>{guide.linkedLab.label}</span>
                        </button>
                      </section>
                    )}
                  </>
                )}

                {/* Preserve existing lesson VisualDiagram / GeometryDiagram */}
                {lesson.visualDiagram && (
                  <VisualDiagram key={`vd-${lessonId}`} diagram={lesson.visualDiagram} />
                )}

                {lesson.geometry && (
                  <section className="notebook-surface p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="text-sm font-bold text-[var(--text-primary)]">
                        Hình vẽ tọa độ chuẩn của chuyên đề
                      </h2>
                      {onOpenGeometryStudio && (
                        <button
                          type="button"
                          onClick={() => onOpenGeometryStudio(lesson.geometryPresetId || 'hh-1')}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand)] hover:underline"
                        >
                          <Compass className="h-3.5 w-3.5" />
                          <span>Mở Xưởng Hình học →</span>
                        </button>
                      )}
                    </div>
                    <GeometryDiagram geometry={lesson.geometry} />
                  </section>
                )}
              </div>
            )}

            {/* ================= TAB 2: CÁCH NGHĨ & BỔ ĐỀ ================= */}
            {activeTab === 'thinking' && (
              <div className="space-y-5">
                {guide && (
                  <>
                    {/* Triggers */}
                    <section className="notebook-surface p-5 sm:p-6 space-y-3">
                      <h2 className="text-base font-bold text-[var(--text-primary)]">
                        Dấu hiệu nhận diện trong đề thi (Triggers)
                      </h2>
                      <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                        {guide.triggers.map((tr, i) => (
                          <li
                            key={i}
                            className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2.5"
                          >
                            <MathMarkdown content={tr} inline />
                          </li>
                        ))}
                      </ul>
                    </section>

                    {/* Mandatory Preconditions */}
                    <section className="notebook-surface p-5 sm:p-6 space-y-3">
                      <h2 className="text-base font-bold text-[var(--text-primary)]">
                        Điều kiện bắt buộc kiểm tra TRƯỚC khi áp dụng
                      </h2>
                      <ul className="list-disc pl-5 space-y-1.5 text-sm text-[var(--text-secondary)]">
                        {guide.preconditions.map((pre, i) => (
                          <li key={i}>
                            <MathMarkdown content={pre} inline />
                          </li>
                        ))}
                      </ul>
                    </section>

                    {/* False-Trigger Traps */}
                    {guide.falseTriggers?.length > 0 && (
                      <section className="notebook-surface p-5 sm:p-6 space-y-3">
                        <h2 className="text-base font-bold text-[var(--text-primary)]">
                          Cẩn thận &ldquo;Dấu hiệu giả&rdquo; dễ dẫn đi sai đường
                        </h2>
                        <div className="space-y-3">
                          {guide.falseTriggers.map((ft, i) => (
                            <div
                              key={i}
                              className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 space-y-1.5 text-xs sm:text-sm"
                            >
                              <div className="font-bold text-[var(--text-primary)]">
                                Gặp dấu hiệu: <MathMarkdown content={ft.cue} inline />
                              </div>
                              <div className="text-[var(--danger)]">
                                <strong>Vì sao là bẫy:</strong>{' '}
                                <MathMarkdown content={ft.whyTrap} inline />
                              </div>
                              <div className="text-[var(--mastery-mastered)]">
                                <strong>Nên làm thay thế:</strong>{' '}
                                <MathMarkdown content={ft.doInstead} inline />
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>
                    )}

                    {/* Key Lemmas */}
                    <section className="notebook-surface p-5 sm:p-6 space-y-3">
                      <h2 className="text-base font-bold text-[var(--text-primary)]">
                        Công thức &amp; Bổ đề cốt lõi cần nhớ
                      </h2>
                      <div className="space-y-2">
                        {guide.keyLemmas.map((lemma, i) => (
                          <div
                            key={i}
                            className="flex items-start justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-3.5"
                          >
                            <div className="min-w-0 flex-1 overflow-x-auto text-sm">
                              <MathMarkdown content={formatLatexExpression(lemma, true)} />
                            </div>
                            <button
                              type="button"
                              onClick={() => onTogglePinFormula?.(lessonId, lemma)}
                              title="Ghim công thức này"
                              aria-label="Ghim công thức"
                              className={`shrink-0 rounded-lg border p-1.5 transition-colors ${
                                isFormulaPinned(lemma)
                                  ? 'border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--brand)]'
                                  : 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--brand)]'
                              }`}
                            >
                              <Pin className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </section>
                  </>
                )}

                {/* Preserve Literature Interactive Widgets & MindMap */}
                {lesson.rhetoricMatrix && <RhetoricMatrix data={lesson.rhetoricMatrix} />}
                {lesson.templateBuilder && <TemplateBuilder data={lesson.templateBuilder} />}
                {lesson.outlineStepper && <OutlineStepper data={lesson.outlineStepper} />}

                {lesson.mindMap && (
                  <section className="notebook-surface p-5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-bold text-[var(--text-primary)]">
                        Sơ đồ tư duy toàn bài ({lesson.mindMap.nodes?.length || 0} nhánh)
                      </h3>
                      <p className="text-xs text-[var(--text-muted)]">
                        Mở cửa sổ sơ đồ kéo thả để hệ thống lại các nhánh kiến thức.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowMindMapModal(true)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-3.5 py-2 text-xs font-semibold text-[var(--brand-on)]"
                    >
                      <Network className="h-4 w-4" />
                      <span>Mở Sơ đồ tư duy</span>
                    </button>
                  </section>
                )}

                {/* Preserve original lesson callouts as supplementary textbook reference */}
                {Array.isArray(lesson.callouts) && lesson.callouts.length > 0 && (
                  <details className="notebook-surface p-5">
                    <summary className="cursor-pointer text-sm font-bold text-[var(--text-primary)]">
                      Tài liệu mở rộng gốc của chuyên đề ({lesson.callouts.length} mục)
                    </summary>
                    <div className="mt-4 space-y-4">
                      {lesson.callouts.map((c, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 space-y-2"
                        >
                          {c.title && (
                            <h3 className="text-sm font-bold text-[var(--text-primary)]">
                              {c.title}
                            </h3>
                          )}
                          <MathMarkdown content={c.content} />
                        </div>
                      ))}
                    </div>
                  </details>
                )}
              </div>
            )}

            {/* ================= TAB 3: BẪY BAREM & MẸO THI ================= */}
            {activeTab === 'rubric' && (
              <div className="space-y-5">
                {guide && (
                  <>
                    <section className="notebook-surface p-5 sm:p-6 space-y-3">
                      <div className="flex items-center gap-2 text-base font-bold text-[var(--text-primary)]">
                        <ShieldAlert className="h-5 w-5 text-[var(--mastery-review)]" />
                        <span>Bẫy trừ 0,25–0,5 điểm đặc trưng của bài này</span>
                      </div>
                      <ul className="space-y-2.5">
                        {guide.rubricTraps.map((trap, i) => (
                          <li
                            key={i}
                            className="rounded-xl border border-[var(--mastery-review-border)] bg-[var(--mastery-review-soft)] p-3.5 text-sm text-[var(--text-primary)]"
                          >
                            <MathMarkdown content={trap} inline />
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="notebook-surface p-5 space-y-2">
                        <div className="text-xs font-bold text-[var(--brand)]">
                          Mức đề Công lập Sở GD&amp;ĐT Hà Nội
                        </div>
                        <MathMarkdown content={guide.examScaling.soHaNoi} />
                      </div>
                      <div className="notebook-surface p-5 space-y-2">
                        <div className="text-xs font-bold text-[var(--khtn)]">
                          Biến tấu đề Chuyên Toán KHTN
                        </div>
                        <MathMarkdown content={guide.examScaling.chuyenKhtn} />
                      </div>
                    </section>
                  </>
                )}

                {Array.isArray(lesson.mistakeCompare) && lesson.mistakeCompare.length > 0 && (
                  <section className="notebook-surface overflow-hidden">
                    <div className="border-b border-[var(--border)] px-5 py-3.5 text-sm font-bold text-[var(--text-primary)]">
                      Đối chiếu: Cách viết bị trừ điểm vs Cách viết ăn trọn barem
                    </div>
                    <div className="divide-y divide-[var(--border)]">
                      {lesson.mistakeCompare.map((row, idx) => (
                        <div
                          key={idx}
                          className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[var(--border)]"
                        >
                          <div className="bg-[var(--danger-soft)] p-4 text-xs sm:text-sm">
                            <div className="text-[11px] font-bold text-[var(--danger)] mb-1">
                              HAY SAI
                            </div>
                            <MathMarkdown content={row.wrong} />
                          </div>
                          <div className="bg-[var(--mastery-mastered-soft)] p-4 text-xs sm:text-sm">
                            <div className="text-[11px] font-bold text-[var(--mastery-mastered)] mb-1">
                              CHUẨN BAREM
                            </div>
                            <MathMarkdown content={row.right} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </div>
            )}

            {/* ================= TAB 4: TỰ LUYỆN (3-STEP HINT LADDER) ================= */}
            {activeTab === 'practice' && (
              <div className="space-y-5">
                {guide?.practiceHints?.length > 0 && (
                  <section className="space-y-4">
                    {guide.practiceHints.map((item, idx) => (
                      <ProgressivePracticeCard key={idx} item={item} index={idx} />
                    ))}
                  </section>
                )}

                {lesson.quickQuiz && (
                  <QuickCalcQuiz
                    key={`qq-${lessonId}`}
                    quiz={lesson.quickQuiz}
                    savedSelectedMap={savedQuiz}
                    onSelectedChange={(nextAns) => onSaveQuiz?.(nextAns)}
                  />
                )}

                {Array.isArray(lesson.exercises) && lesson.exercises.length > 0 && (
                  <section className="space-y-4">
                    <h2 className="text-base font-bold text-[var(--text-primary)]">
                      Kho bài luyện thêm của chuyên đề ({lesson.exercises.length} bài)
                    </h2>
                    {lesson.exercises.map((ex, idx) => (
                      <LegacyExerciseSpoilerCard key={ex.id || idx} exercise={ex} index={idx} />
                    ))}
                  </section>
                )}

                {Array.isArray(lesson.examples) && lesson.examples.length > 0 && (
                  <details className="notebook-surface p-5">
                    <summary className="cursor-pointer text-sm font-bold text-[var(--text-primary)]">
                      Ví dụ đề thi gốc trong chuyên đề ({lesson.examples.length} ví dụ)
                    </summary>
                    <div className="mt-4 space-y-4">
                      {lesson.examples.map((ex, idx) => (
                        <LegacyExerciseSpoilerCard key={ex.id || idx} exercise={ex} index={idx} />
                      ))}
                    </div>
                  </details>
                )}
              </div>
            )}

            {/* Prev / Next Lesson Footer */}
            <nav className="flex items-center justify-between gap-3 border-t border-[var(--border)] pt-5">
              {prevLesson ? (
                <button
                  type="button"
                  onClick={() => onSelectLesson?.(prevLesson.id)}
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--brand)] max-w-[46%]"
                >
                  <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">
                    {prevLesson.id}: {prevLesson.title}
                  </span>
                </button>
              ) : (
                <span />
              )}

              {nextLesson && (
                <button
                  type="button"
                  onClick={() => onSelectLesson?.(nextLesson.id)}
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--brand)] hover:bg-[var(--brand-hover)] px-3.5 py-2 text-xs font-semibold text-[var(--brand-on)] max-w-[46%]"
                >
                  <span className="truncate">
                    {nextLesson.id}: {nextLesson.title}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                </button>
              )}
            </nav>
          </div>
        </div>

        {/* Right Collapsible Study Rail (Desktop) */}
        {railOpen && (
          <aside className="hidden lg:block lg:col-span-4 sticky top-20">
            <div className="notebook-surface p-5">{renderStudyRailContent()}</div>
          </aside>
        )}
      </div>

      {/* Mobile Study Rail Drawer */}
      {mobileRailOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Sổ ghi chú & mức độ làm chủ"
          className="lg:hidden fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
          onClick={() => setMobileRailOpen(false)}
        >
          <div
            className="h-full w-full max-w-sm overflow-y-auto bg-[var(--bg-surface)] p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-3 mb-4">
              <span className="text-sm font-bold text-[var(--text-primary)]">
                Sổ học tập · {lessonId}
              </span>
              <button
                type="button"
                onClick={() => setMobileRailOpen(false)}
                aria-label="Đóng sổ ghi chú"
                className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--bg-subtle)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {renderStudyRailContent()}
          </div>
        </div>
      )}

      {/* MindMap Modal */}
      {showMindMapModal && lesson.mindMap && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Sơ đồ tư duy chuyên đề"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setShowMindMapModal(false)}
        >
          <div
            className="w-full max-w-5xl rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-sm sm:text-base font-bold text-[var(--text-primary)]">
                Sơ đồ tư duy — {lesson.title || meta.title}
              </h2>
              <button
                type="button"
                onClick={() => setShowMindMapModal(false)}
                aria-label="Đóng sơ đồ tư duy"
                className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-subtle)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <MindMapViewer mindMap={lesson.mindMap} />
          </div>
        </div>
      )}
    </div>
  );
}
