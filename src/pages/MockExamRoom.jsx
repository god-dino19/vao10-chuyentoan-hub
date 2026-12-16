import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
  Copy,
  Eye,
  EyeOff,
  FileCheck2,
  Flame,
  Lightbulb,
  Pause,
  Play,
  RotateCcw,
  Save,
  ShieldAlert,
  Sparkles,
  Target,
  Timer,
} from 'lucide-react';
import MathMarkdown from '../components/MathMarkdown';
import Reflex30sDrill from '../components/Reflex30sDrill';
import {
  KHTN_EIGHT_LEMMAS,
  KHTN_TIME_ALLOCATION,
  SO_HN_TIME_ALLOCATION,
  THREE_MIN_KEYWORD_MAP,
} from '../data/mockExamsStrategy';
import { TOAN_SO_EXAMS } from '../data/mockExamsToanSo';
import { NGU_VAN_EXAMS } from '../data/mockExamsNguVan';
import { TOAN_KHTN_EXAMS } from '../data/mockExamsToanKHTN';

const MOCK_RESULTS_KEY = 'vao10_mock_exam_results';
const EXAM_HISTORY_KEY = 'vao10_exam_history';

const ALL_EXAMS = [...TOAN_SO_EXAMS, ...NGU_VAN_EXAMS, ...TOAN_KHTN_EXAMS];

const EXAM_GROUPS = [
  {
    id: 'toan-so',
    title: 'Toán Công lập Sở GD&ĐT Hà Nội',
    subtitle: '2 đề — 120 phút · Đủ 5 câu chuẩn ma trận GDPT 2018',
    accent: 'sky',
    exams: TOAN_SO_EXAMS,
  },
  {
    id: 'ngu-van',
    title: 'Ngữ văn vào 10 (100% Ngữ liệu ngoài SGK)',
    subtitle: '2 đề — 120 phút · 1 đề Tự luận Sở HN + 1 đề Trắc nghiệm & Tự luận Chuyên KHTN',
    accent: 'rose',
    exams: NGU_VAN_EXAMS,
  },
  {
    id: 'toan-khtn',
    title: 'Toán Chuyên KHTN (HSGS)',
    subtitle: '2 đề — Vòng 1 (120 phút) & Vòng 2 (150 phút) · Thuần túy Toán THCS',
    accent: 'emerald',
    exams: TOAN_KHTN_EXAMS,
  },
];

const GROUP_STYLES = {
  sky: {
    badge: 'bg-sky-50 text-[#0284C7] border-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800',
    accentBorder: 'border-l-4 border-l-[#0284C7]',
    button: 'bg-[#0284C7] hover:bg-sky-700 text-white',
  },
  rose: {
    badge: 'bg-rose-50 text-[#BE123C] border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800',
    accentBorder: 'border-l-4 border-l-[#BE123C]',
    button: 'bg-[#BE123C] hover:bg-rose-800 text-white',
  },
  emerald: {
    badge: 'bg-emerald-50 text-[#059669] border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800',
    accentBorder: 'border-l-4 border-l-[#059669]',
    button: 'bg-[#065F46] hover:bg-[#059669] text-white',
  },
};

function formatClock(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(3, '0')}:${String(secs).padStart(2, '0')}`;
}

function loadSavedResults() {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(MOCK_RESULTS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveExamToHistory(exam, score, elapsedMinutes) {
  if (typeof window === 'undefined') return;
  try {
    const raw = window.localStorage.getItem(EXAM_HISTORY_KEY);
    const list = raw ? JSON.parse(raw) : [];
    const entry = {
      id: `mock_${exam.id}_${Date.now()}`,
      examId: exam.id,
      title: exam.badge,
      score: Number(score.toFixed(2)),
      maxScore: exam.totalPoints,
      durationMinutes: elapsedMinutes,
      date: new Date().toLocaleDateString('vi-VN'),
    };
    const next = [entry, ...(Array.isArray(list) ? list : [])].slice(0, 30);
    window.localStorage.setItem(EXAM_HISTORY_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
}

export default function MockExamRoom({ onOpenLesson }) {
  const [section, setSection] = useState('exams'); // 'strategy' | 'exams'
  const [strategyPaceTab, setStrategyPaceTab] = useState('khtn'); // 'khtn' | 'so-hn'
  const [openLemmas, setOpenLemmas] = useState({});
  const [activeExamId, setActiveExamId] = useState(null);
  const [savedResults, setSavedResults] = useState(loadSavedResults);

  // Active exam state
  const activeExam = useMemo(
    () => ALL_EXAMS.find((e) => e.id === activeExamId) || null,
    [activeExamId]
  );

  const [secondsLeft, setSecondsLeft] = useState(120 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [tierState, setTierState] = useState({}); // { [questionId]: { t1: bool, t2: bool, t3: bool } }
  const [checkedRubric, setCheckedRubric] = useState({}); // { [rubricItemId]: bool }
  const [mcAnswers, setMcAnswers] = useState({}); // { [mcId]: optionIndex }
  const [mcSubmitted, setMcSubmitted] = useState(false);
  const [copiedGeoId, setCopiedGeoId] = useState(null);
  const [saveToast, setSaveToast] = useState(false);

  // Reset timer & question states when entering an exam
  const handleSelectExam = (exam) => {
    setActiveExamId(exam.id);
    setSecondsLeft(exam.durationMinutes * 60);
    setIsRunning(false);
    setTierState({});
    setCheckedRubric({});
    setMcAnswers({});
    setMcSubmitted(false);
    setSaveToast(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Countdown tick
  useEffect(() => {
    if (!isRunning || !activeExam) return undefined;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRunning, activeExam]);

  const toggleLemma = (id) => {
    setOpenLemmas((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleTier = (questionId, tierKey) => {
    setTierState((prev) => ({
      ...prev,
      [questionId]: {
        ...prev[questionId],
        [tierKey]: !prev[questionId]?.[tierKey],
      },
    }));
  };

  const toggleRubricItem = (itemId) => {
    setCheckedRubric((prev) => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  const handleCopyGeoGebra = async (questionId, commands) => {
    try {
      await navigator.clipboard.writeText(commands.join('\n'));
      setCopiedGeoId(questionId);
      window.setTimeout(() => setCopiedGeoId(null), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  // Calculate current self-graded score
  const scoreSummary = useMemo(() => {
    if (!activeExam) return { mcScore: 0, essayScore: 0, totalScore: 0 };
    let mcScore = 0;
    if (activeExam.mcSection && mcSubmitted) {
      for (const q of activeExam.mcSection.questions) {
        if (mcAnswers[q.id] === q.correctIndex) {
          mcScore += activeExam.mcSection.pointsPerQuestion;
        }
      }
    }
    let essayScore = 0;
    for (const q of activeExam.questions) {
      for (const item of q.rubricItems || []) {
        if (checkedRubric[item.id]) {
          essayScore += item.points;
        }
      }
    }
    return {
      mcScore,
      essayScore,
      totalScore: Math.min(activeExam.totalPoints, mcScore + essayScore),
    };
  }, [activeExam, mcAnswers, mcSubmitted, checkedRubric]);

  const handleSaveResult = () => {
    if (!activeExam) return;
    const totalSeconds = activeExam.durationMinutes * 60;
    const elapsedMinutes = Math.max(1, Math.round((totalSeconds - secondsLeft) / 60));
    const currentScore = Number(scoreSummary.totalScore.toFixed(2));
    const prevRecord = savedResults[activeExam.id];
    const bestScore = prevRecord ? Math.max(prevRecord.bestScore, currentScore) : currentScore;

    const nextResults = {
      ...savedResults,
      [activeExam.id]: {
        bestScore,
        lastScore: currentScore,
        attempts: (prevRecord?.attempts || 0) + 1,
        lastDate: new Date().toLocaleDateString('vi-VN'),
      },
    };
    setSavedResults(nextResults);
    try {
      window.localStorage.setItem(MOCK_RESULTS_KEY, JSON.stringify(nextResults));
    } catch {
      // Ignore quota error
    }
    saveExamToHistory(activeExam, currentScore, elapsedMinutes);
    setSaveToast(true);
    window.setTimeout(() => setSaveToast(false), 3000);
  };

  // Timer warning color
  const timerColorClass = useMemo(() => {
    if (secondsLeft <= 5 * 60) {
      return 'bg-rose-50 dark:bg-rose-950/60 border-rose-300 dark:border-rose-700 text-rose-700 dark:text-rose-300';
    }
    if (secondsLeft <= 15 * 60) {
      return 'bg-amber-50 dark:bg-amber-950/60 border-amber-300 dark:border-amber-700 text-[#D97706] dark:text-amber-300';
    }
    return 'bg-emerald-50/80 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-[#065F46] dark:text-emerald-300';
  }, [secondsLeft]);

  // --- EXAM WORKSPACE VIEW ---
  if (activeExam) {
    const groupStyle =
      GROUP_STYLES[EXAM_GROUPS.find((g) => g.id === activeExam.group)?.accent || 'emerald'];

    return (
      <div className="space-y-6 pb-16">
        {/* Sticky Timer & Control Header */}
        <div className="sticky top-16 z-30 bg-[#F6F7F4]/95 dark:bg-[#0B1311]/95 backdrop-blur-md py-3 border-b border-slate-200/80 dark:border-[#1E322C]">
          <div className="card-hub p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => {
                  setIsRunning(false);
                  setActiveExamId(null);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-[#1E322C] bg-white dark:bg-[#0B1311] text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-slate-300 shrink-0"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Danh sách 6 đề</span>
              </button>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`font-mono text-[11px] font-semibold px-2 py-0.5 rounded-md border ${groupStyle.badge}`}>
                    {activeExam.badge}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:inline">
                    {activeExam.targetScoreNote}
                  </span>
                </div>
                <h1 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate mt-0.5">
                  {activeExam.title}
                </h1>
              </div>
            </div>

            {/* Countdown Controls */}
            <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
              <div
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border font-mono tabular-nums font-bold text-base sm:text-lg transition-colors ${timerColorClass}`}
              >
                <Timer className="w-4 h-4 shrink-0" />
                <span>{formatClock(secondsLeft)}</span>
              </div>

              {secondsLeft <= 5 * 60 && secondsLeft > 0 && (
                <span className="text-xs font-bold text-rose-600 dark:text-rose-400 animate-pulse">
                  5 phút cuối!
                </span>
              )}
              {secondsLeft > 5 * 60 && secondsLeft <= 15 * 60 && (
                <span className="text-xs font-bold text-[#D97706] dark:text-amber-400">
                  Còn &le; 15 phút
                </span>
              )}

              <button
                type="button"
                onClick={() => setIsRunning((r) => !r)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#065F46] hover:bg-[#059669] text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors"
              >
                {isRunning ? (
                  <>
                    <Pause className="w-4 h-4" />
                    <span>Tạm dừng</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>{secondsLeft === activeExam.durationMinutes * 60 ? 'Bắt đầu làm bài' : 'Tiếp tục'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsRunning(false);
                  setSecondsLeft(activeExam.durationMinutes * 60);
                }}
                title="Đặt lại đồng hồ"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-[#1E322C] bg-white dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 hover:bg-slate-50 text-xs font-semibold"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Đặt lại</span>
              </button>
            </div>
          </div>
        </div>

        {/* Reading Passages (for Ngữ văn) */}
        {activeExam.passages?.map((passage) => (
          <section key={passage.id} className="card-hub-elevated p-5 sm:p-7 space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-200/80 dark:border-[#1E322C] pb-3">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#BE123C] dark:text-rose-400">
                  Ngữ liệu đọc hiểu ngoài SGK
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                  {passage.title}
                </h2>
              </div>
              <span className="text-xs italic text-slate-500 dark:text-slate-400">
                {passage.author}
              </span>
            </div>
            <div className="prose prose-slate dark:prose-invert max-w-none text-[15px] leading-relaxed whitespace-pre-line text-slate-700 dark:text-slate-200">
              {passage.body}
            </div>
          </section>
        ))}

        {/* Interactive Vietnamese Multiple Choice Section (Đề 4) */}
        {activeExam.mcSection && (
          <section className="card-hub-elevated p-5 sm:p-6 space-y-4 border-t-4 border-t-[#BE123C]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  {activeExam.mcSection.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                  {activeExam.mcSection.subtitle}
                </p>
              </div>
              {mcSubmitted && (
                <div className="font-mono tabular-nums px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-sm font-bold text-[#BE123C] dark:text-rose-300">
                  Điểm Trắc nghiệm: {scoreSummary.mcScore.toFixed(2)} / 1,00đ
                </div>
              )}
            </div>

            <div className="space-y-4">
              {activeExam.mcSection.questions.map((mq) => {
                const chosen = mcAnswers[mq.id];
                return (
                  <div
                    key={mq.id}
                    className="rounded-xl border border-slate-200/90 dark:border-[#1E322C] bg-[#F9FAF7] dark:bg-[#0B1311] p-4 space-y-3"
                  >
                    <div className="text-sm sm:text-[15px] font-semibold text-slate-900 dark:text-white">
                      {mq.prompt}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {mq.options.map((opt, idx) => {
                        const isSelected = chosen === idx;
                        const isCorrect = idx === mq.correctIndex;
                        let optClass =
                          'border-slate-200 dark:border-[#1E322C] bg-white dark:bg-[#111C19] text-slate-700 dark:text-slate-200 hover:border-slate-400';
                        if (mcSubmitted) {
                          if (isCorrect) {
                            optClass =
                              'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 font-semibold';
                          } else if (isSelected && !isCorrect) {
                            optClass =
                              'border-rose-500 bg-rose-50 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200';
                          }
                        } else if (isSelected) {
                          optClass =
                            'border-[#065F46] bg-emerald-50/70 dark:bg-emerald-950/40 text-[#065F46] dark:text-emerald-300 font-semibold ring-1 ring-[#065F46]';
                        }

                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={mcSubmitted}
                            onClick={() => setMcAnswers((prev) => ({ ...prev, [mq.id]: idx }))}
                            className={`text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition-all ${optClass}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {mcSubmitted && (
                      <div className="rounded-lg bg-white dark:bg-[#111C19] border border-slate-200 dark:border-[#1E322C] p-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                        <span className="font-bold text-[#065F46] dark:text-emerald-400">
                          Giải thích bẫy Tiếng Việt:{' '}
                        </span>
                        {mq.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-3 pt-1">
              {!mcSubmitted ? (
                <button
                  type="button"
                  onClick={() => setMcSubmitted(true)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#BE123C] hover:bg-rose-800 text-white text-xs sm:text-sm font-semibold shadow-xs"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Chấm điểm Trắc nghiệm ngay</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMcSubmitted(false);
                    setMcAnswers({});
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 dark:border-[#1E322C] bg-white dark:bg-[#0B1311] text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-semibold"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Làm lại Trắc nghiệm</span>
                </button>
              )}
            </div>
          </section>
        )}

        {/* Essay / Problem Questions with 3-Tier Progressive Disclosure */}
        <div className="space-y-5">
          {activeExam.questions.map((q) => {
            const state = tierState[q.id] || {};
            const questionEarned = (q.rubricItems || []).reduce(
              (sum, item) => (checkedRubric[item.id] ? sum + item.points : sum),
              0
            );

            return (
              <section key={q.id} className={`card-hub p-5 sm:p-6 space-y-4 ${groupStyle.accentBorder}`}>
                {/* Question Header */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {q.label}
                  </h3>
                  <div className="font-mono tabular-nums text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] text-slate-700 dark:text-slate-300">
                    Tự chấm: {questionEarned.toFixed(2)} / {q.points.toFixed(2)}đ
                  </div>
                </div>

                {/* Problem Statement */}
                <div className="text-slate-800 dark:text-slate-100">
                  <MathMarkdown content={q.statement} />
                </div>

                {/* 3-Tier Progressive Disclosure Controls */}
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200/70 dark:border-[#1E322C]">
                  <button
                    type="button"
                    onClick={() => toggleTier(q.id, 't1')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                      state.t1
                        ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-[#904d00] dark:text-amber-300'
                        : 'bg-white dark:bg-[#0B1311] border-slate-200 dark:border-[#1E322C] text-slate-700 dark:text-slate-300 hover:border-amber-300'
                    }`}
                  >
                    <Lightbulb className="w-3.5 h-3.5" />
                    <span>Tầng 1: Gợi ý mở khóa</span>
                    {state.t1 ? <EyeOff className="w-3.5 h-3.5 ml-0.5" /> : <Eye className="w-3.5 h-3.5 ml-0.5" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleTier(q.id, 't2')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                      state.t2
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-[#065F46] dark:text-emerald-300'
                        : 'bg-white dark:bg-[#0B1311] border-slate-200 dark:border-[#1E322C] text-slate-700 dark:text-slate-300 hover:border-emerald-300'
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Tầng 2: Lời giải chuẩn &amp; Barem 0,25đ</span>
                    {state.t2 ? <EyeOff className="w-3.5 h-3.5 ml-0.5" /> : <Eye className="w-3.5 h-3.5 ml-0.5" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleTier(q.id, 't3')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                      state.t3
                        ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-300 dark:border-rose-700 text-[#BE123C] dark:text-rose-300'
                        : 'bg-white dark:bg-[#0B1311] border-slate-200 dark:border-[#1E322C] text-slate-700 dark:text-slate-300 hover:border-rose-300'
                    }`}
                  >
                    <ShieldAlert className="w-3.5 h-3.5" />
                    <span>Tầng 3: Cảnh báo bẫy mất điểm</span>
                    {state.t3 ? <EyeOff className="w-3.5 h-3.5 ml-0.5" /> : <Eye className="w-3.5 h-3.5 ml-0.5" />}
                  </button>
                </div>

                {/* Tier 1 Content */}
                {state.t1 && (
                  <div className="rounded-xl border border-amber-200 dark:border-amber-800/80 bg-amber-50/60 dark:bg-amber-950/30 p-4 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#D97706] dark:text-amber-300">
                      <Lightbulb className="w-4 h-4" />
                      <span>Tầng 1 — Gợi ý mở khóa (60s / 2 phút đầu) &amp; Mẹo Casio</span>
                    </div>
                    <MathMarkdown content={q.tier1Hint} />
                  </div>
                )}

                {/* Tier 2 Content + GeoGebra + Self-Grading Checklist */}
                {state.t2 && (
                  <div className="rounded-xl border border-emerald-200 dark:border-emerald-800/80 bg-emerald-50/40 dark:bg-emerald-950/20 p-4 space-y-4">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#065F46] dark:text-emerald-300">
                      <BookOpen className="w-4 h-4" />
                      <span>Tầng 2 — Lời giải chuẩn không nhảy bước</span>
                    </div>

                    <MathMarkdown content={q.tier2Solution} />

                    {q.geogebraCommands && q.geogebraCommands.length > 0 && (
                      <div className="rounded-xl border border-slate-300 dark:border-[#1E322C] bg-slate-900 text-slate-100 p-3.5 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold text-emerald-300">
                            Đoạn lệnh GeoGebra dựng hình kiểm chứng
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopyGeoGebra(q.id, q.geogebraCommands)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700"
                          >
                            {copiedGeoId === q.id ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                                <span>Đã sao chép</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy lệnh</span>
                              </>
                            )}
                          </button>
                        </div>
                        <pre className="text-xs font-mono leading-relaxed overflow-x-auto text-slate-200">
                          {q.geogebraCommands.join('\n')}
                        </pre>
                      </div>
                    )}

                    {/* Inline Rubric Checkboxes */}
                    {q.rubricItems && q.rubricItems.length > 0 && (
                      <div className="rounded-xl border border-slate-200 dark:border-[#1E322C] bg-white dark:bg-[#111C19] p-3.5 space-y-2">
                        <div className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                          Tích chọn các ý bạn làm đúng để tự chấm điểm:
                        </div>
                        <div className="divide-y divide-slate-100 dark:divide-[#1E322C]">
                          {q.rubricItems.map((item) => {
                            const checked = Boolean(checkedRubric[item.id]);
                            return (
                              <label
                                key={item.id}
                                className="flex items-start justify-between gap-3 py-2 cursor-pointer hover:bg-slate-50/80 dark:hover:bg-white/5 px-2 rounded-lg"
                              >
                                <div className="flex items-start gap-2.5">
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={() => toggleRubricItem(item.id)}
                                    className="mt-1 h-4 w-4 rounded border-slate-300 text-[#065F46] focus:ring-[#065F46]"
                                  />
                                  <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                                    <MathMarkdown content={item.label} inline />
                                  </span>
                                </div>
                                <span className="font-mono tabular-nums text-xs font-bold text-[#065F46] dark:text-emerald-300 shrink-0">
                                  +{item.points.toFixed(2)}đ
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Tier 3 Content */}
                {state.t3 && (
                  <div className="rounded-xl border border-rose-200 dark:border-rose-800/80 bg-rose-50/70 dark:bg-rose-950/30 p-4 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#BE123C] dark:text-rose-300">
                      <AlertTriangle className="w-4 h-4" />
                      <span>Tầng 3 — Cảnh báo bẫy mất điểm oan</span>
                    </div>
                    <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                      {q.tier3Traps.map((trap, idx) => (
                        <li key={idx}>
                          <MathMarkdown content={trap} inline />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            );
          })}
        </div>

        {/* Bottom Self-Grading Summary & Save Card */}
        <section className="card-hub-elevated p-5 sm:p-6 space-y-4 border-t-4 border-t-[#065F46]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#065F46] dark:text-emerald-400">
                <Award className="w-4 h-4" />
                <span>Tổng kết &amp; Lưu điểm bài thi</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                Bảng tự chấm điểm: {activeExam.badge}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                Mở Tầng 2 ở từng câu hỏi để tích chọn các mốc điểm 0,25đ bạn làm đúng, sau đó lưu lại kết quả.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Tổng điểm tự chấm
                </div>
                <div className="font-mono tabular-nums text-2xl sm:text-3xl font-extrabold text-[#065F46] dark:text-emerald-300">
                  {scoreSummary.totalScore.toFixed(2)} <span className="text-base font-semibold text-slate-400">/ {activeExam.totalPoints}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSaveResult}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#065F46] to-[#0F766E] text-white text-sm font-semibold shadow-sm hover:opacity-95"
              >
                <Save className="w-4 h-4" />
                <span>Lưu kết quả</span>
              </button>
            </div>
          </div>

          {saveToast && (
            <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#065F46] dark:text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>
                Đã lưu điểm {scoreSummary.totalScore.toFixed(2)}/{activeExam.totalPoints} vào lịch sử thi thử!
              </span>
            </div>
          )}
        </section>
      </div>
    );
  }

  // --- MAIN HUB VIEW (PHÂN KHU A & PHÂN KHU B) ---
  return (
    <div className="space-y-6 pb-16">
      {/* Hero Header */}
      <section className="card-hub-elevated math-grid-bg p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#065F46] to-[#0F766E] text-white flex items-center justify-center shadow-sm shrink-0">
              <FileCheck2 className="w-5 h-5" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#065F46] dark:text-emerald-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Phòng Luyện Đề Thực Chiến &amp; Chiến Thuật Phòng Thi</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
                Bộ 6 Đề Thi Thử Bấm Giờ &amp; Cẩm Nang Chuyên KHTN
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-3xl">
                Luyện thi thật không nhìn lướt đáp án với đồng hồ đếm ngược 120/150 phút, mở khóa gợi ý 3 tầng, trắc nghiệm Tiếng Việt tương tác và bảng tự chấm 0,25đ.
              </p>
            </div>
          </div>

          {/* Sub-navigation between Phân khu A & Phân khu B */}
          <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C]">
            <button
              type="button"
              onClick={() => setSection('exams')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                section === 'exams'
                  ? 'bg-[#065F46] text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>Phân khu B: Bộ 6 Đề Thi Thử</span>
            </button>
            <button
              type="button"
              onClick={() => setSection('strategy')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                section === 'strategy'
                  ? 'bg-[#065F46] text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>Phân khu A: Chiến Thuật KHTN</span>
            </button>
            <button
              type="button"
              onClick={() => setSection('reflex30s')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                section === 'reflex30s'
                  ? 'bg-[#D97706] text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Phản xạ 30s — Chọn chìa khóa</span>
            </button>
          </div>
        </div>
      </section>

      {/* PHÂN KHU C — PHẢN XẠ 30s ĐỌC ĐỀ CHỌN CHÌA KHÓA */}
      {section === 'reflex30s' && <Reflex30sDrill onOpenLesson={onOpenLesson} />}

      {/* PHÂN KHU A — CHIẾN THUẬT PHÒNG THI CHUYÊN KHTN */}
      {section === 'strategy' && (
        <div className="space-y-6">
          {/* 1. Bảng phân bổ thời gian vàng */}
          <section className="card-hub p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#065F46] dark:text-emerald-400">
                  <Target className="w-4 h-4" />
                  <span>Nội dung 1 · Phân bổ thời gian vàng</span>
                </div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                  Lộ trình phòng thi 120 phút &amp; 150 phút
                </h2>
              </div>

              <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C]">
                <button
                  type="button"
                  onClick={() => setStrategyPaceTab('khtn')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                    strategyPaceTab === 'khtn'
                      ? 'bg-[#059669] text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Chuyên KHTN (V1 120p &amp; V2 150p)
                </button>
                <button
                  type="button"
                  onClick={() => setStrategyPaceTab('so-hn')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                    strategyPaceTab === 'so-hn'
                      ? 'bg-[#0284C7] text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Sở Hà Nội (Toán &amp; Văn 120p)
                </button>
              </div>
            </div>

            {strategyPaceTab === 'khtn' ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-[#1E322C] bg-slate-50 dark:bg-[#0B1311]">
                      <th className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">Chặng làm bài</th>
                      <th className="py-2.5 px-3 font-bold text-emerald-700 dark:text-emerald-300">Vòng 1 (120p)</th>
                      <th className="py-2.5 px-3 font-bold text-emerald-700 dark:text-emerald-300">Mục tiêu V1</th>
                      <th className="py-2.5 px-3 font-bold text-sky-700 dark:text-sky-300">Vòng 2 (150p)</th>
                      <th className="py-2.5 px-3 font-bold text-sky-700 dark:text-sky-300">Mục tiêu V2</th>
                      <th className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">Nguyên tắc kỷ luật phòng thi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-[#1E322C]">
                    {KHTN_TIME_ALLOCATION.map((row) => (
                      <tr key={row.stage} className="hover:bg-slate-50/70 dark:hover:bg-white/5">
                        <td className="py-2.5 px-3 font-semibold text-slate-900 dark:text-white">{row.stage}</td>
                        <td className="py-2.5 px-3 font-mono text-xs">{row.v1Time}</td>
                        <td className="py-2.5 px-3 font-semibold text-emerald-700 dark:text-emerald-300">{row.v1Target}</td>
                        <td className="py-2.5 px-3 font-mono text-xs">{row.v2Time}</td>
                        <td className="py-2.5 px-3 font-semibold text-sky-700 dark:text-sky-300">{row.v2Target}</td>
                        <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300">{row.rule}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-[#1E322C] bg-slate-50 dark:bg-[#0B1311]">
                      <th className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">Khung thời gian</th>
                      <th className="py-2.5 px-3 font-bold text-sky-700 dark:text-sky-300">Môn Toán (120p — 5 câu)</th>
                      <th className="py-2.5 px-3 font-bold text-rose-700 dark:text-rose-300">Môn Ngữ văn (120p)</th>
                      <th className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">Nguyên tắc kiểm soát điểm</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-[#1E322C]">
                    {SO_HN_TIME_ALLOCATION.map((row) => (
                      <tr key={row.slot} className="hover:bg-slate-50/70 dark:hover:bg-white/5">
                        <td className="py-2.5 px-3 font-mono font-bold text-slate-900 dark:text-white whitespace-nowrap">{row.slot}</td>
                        <td className="py-2.5 px-3 text-slate-700 dark:text-slate-300">{row.math}</td>
                        <td className="py-2.5 px-3 text-slate-700 dark:text-slate-300">{row.literature}</td>
                        <td className="py-2.5 px-3 font-medium text-[#065F46] dark:text-emerald-300">{row.principle}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* 2. Quy trình 3 phút đọc đề không cầm bút & Bảng khoanh từ khóa */}
          <section className="card-hub p-5 sm:p-6 space-y-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#D97706] dark:text-amber-400">
                <Flame className="w-4 h-4" />
                <span>Nội dung 2 · Quy trình 3 phút đọc đề không cầm bút</span>
              </div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                Bảng khoanh từ khóa mở khóa Luồng kỹ thuật A / B
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                Đặt bút xuống trong 3 phút đầu, đọc lướt từ Câu 1 đến Câu 4 để nhận diện cấu trúc và chốt hướng xử lý ngay từ nháp đầu tiên.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-[#1E322C] bg-slate-50 dark:bg-[#0B1311]">
                    <th className="py-2.5 px-3 font-bold text-slate-900 dark:text-white w-36">Dạng bài</th>
                    <th className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">Dấu hiệu nhận diện (Từ khóa)</th>
                    <th className="py-2.5 px-3 font-bold text-[#065F46] dark:text-emerald-300">Luồng kỹ thuật A (Ưu tiên thử trước)</th>
                    <th className="py-2.5 px-3 font-bold text-[#904d00] dark:text-amber-300">Luồng kỹ thuật B (Chuyển hướng khi A tắc)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-[#1E322C]">
                  {THREE_MIN_KEYWORD_MAP.map((row) => (
                    <tr key={row.id} className="align-top hover:bg-slate-50/70 dark:hover:bg-white/5">
                      <td className="py-3 px-3 font-bold text-slate-900 dark:text-white">{row.topic}</td>
                      <td className="py-3 px-3 text-slate-600 dark:text-slate-300">
                        <MathMarkdown content={row.signals} inline />
                      </td>
                      <td className="py-3 px-3 text-slate-700 dark:text-slate-200">
                        <MathMarkdown content={row.flowA} inline />
                      </td>
                      <td className="py-3 px-3 text-slate-700 dark:text-slate-200">
                        <MathMarkdown content={row.flowB} inline />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 3. Danh mục 8 định lý / bổ đề ngoài SGK */}
          <section className="card-hub p-5 sm:p-6 space-y-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6D28D9] dark:text-violet-400">
                <ShieldAlert className="w-4 h-4" />
                <span>Nội dung 3 · Bắt buộc chứng minh phụ trong phòng thi KHTN</span>
              </div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                8 Định lý / Bổ đề ngoài SGK kèm bản chứng minh mẫu 4–6 dòng
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                Hội đồng chấm thi KHTN yêu cầu tuân thủ phạm vi Toán THCS; bấm từng mục để xem chứng minh phụ mẫu tránh bị trừ điểm.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {KHTN_EIGHT_LEMMAS.map((lemma) => {
                const isOpen = Boolean(openLemmas[lemma.id]);
                return (
                  <div
                    key={lemma.id}
                    className="rounded-xl border border-slate-200 dark:border-[#1E322C] bg-[#F9FAF7] dark:bg-[#0B1311] p-4 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1 flex-1 min-w-[240px]">
                        <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                          <MathMarkdown content={lemma.title} inline />
                        </h3>
                        <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                          <MathMarkdown content={lemma.statement} />
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleLemma(lemma.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-[#1E322C] bg-white dark:bg-[#111C19] text-xs font-semibold text-[#065F46] dark:text-emerald-300 hover:border-emerald-400 shrink-0"
                      >
                        <span>{isOpen ? 'Ẩn chứng minh mẫu' : 'Xem chứng minh mẫu'}</span>
                        {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                    {isOpen && (
                      <div className="rounded-xl border border-emerald-200 dark:border-emerald-800/80 bg-white dark:bg-[#111C19] p-3.5 text-xs sm:text-sm">
                        <MathMarkdown content={lemma.proof} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* PHÂN KHU B — BỘ 6 ĐỀ THI THỬ BẤM GIỜ */}
      {section === 'exams' && (
        <div className="space-y-6">
          {EXAM_GROUPS.map((group) => {
            const gStyle = GROUP_STYLES[group.accent];
            return (
              <section key={group.id} className="space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">{group.title}</h2>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">{group.subtitle}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {group.exams.map((exam) => {
                    const record = savedResults[exam.id];
                    return (
                      <div
                        key={exam.id}
                        className={`card-hub p-5 flex flex-col justify-between gap-4 ${gStyle.accentBorder}`}
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <span className={`font-mono text-[11px] font-semibold px-2 py-0.5 rounded-md border ${gStyle.badge}`}>
                              {exam.badge}
                            </span>
                            <span className="font-mono tabular-nums text-xs font-semibold text-slate-500 dark:text-slate-400 inline-flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" />
                              {exam.durationMinutes} phút
                            </span>
                          </div>

                          <h3 className="text-base font-bold text-slate-900 dark:text-white">
                            {exam.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                            {exam.subtitle}
                          </p>
                          <p className="text-xs font-medium text-[#065F46] dark:text-emerald-400">
                            {exam.targetScoreNote}
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-[#1E322C]">
                          <div className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                            {record ? (
                              <span>
                                Cao nhất:{' '}
                                <strong className="text-[#065F46] dark:text-emerald-300">
                                  {record.bestScore.toFixed(2)}/{exam.totalPoints}
                                </strong>{' '}
                                ({record.attempts} lượt)
                              </span>
                            ) : (
                              <span>Chưa làm bài</span>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => handleSelectExam(exam)}
                            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold shadow-xs transition-colors ${gStyle.button}`}
                          >
                            <Play className="w-3.5 h-3.5" />
                            <span>Vào phòng thi</span>
                          </button>
                        </div>
                      </div>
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
