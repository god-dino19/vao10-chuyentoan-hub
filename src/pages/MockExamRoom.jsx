import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  BookMarked,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Copy,
  Lightbulb,
  Pause,
  Play,
  RotateCcw,
  Save,
  ShieldAlert,
  Timer,
} from 'lucide-react';
import MathMarkdown from '../components/MathMarkdown';
import {
  KHTN_TIME_ALLOCATION,
  SO_HN_TIME_ALLOCATION,
  THREE_MIN_KEYWORD_MAP,
} from '../data/mockExamsStrategy';
import { TOAN_SO_EXAMS } from '../data/mockExamsToanSo';
import { NGU_VAN_EXAMS } from '../data/mockExamsNguVan';
import { TOAN_KHTN_EXAMS } from '../data/mockExamsToanKHTN';
import { MATH_MISTAKE_TAGS } from '../utils/studyEngine';

const MOCK_RESULTS_KEY = 'vao10_mock_exam_results';
const EXAM_HISTORY_KEY = 'vao10_exam_history';

const ALL_EXAMS = [...TOAN_SO_EXAMS, ...NGU_VAN_EXAMS, ...TOAN_KHTN_EXAMS];

const EXAM_GROUPS = [
  {
    id: 'toan-so',
    title: 'Toán Công lập Sở GD&ĐT Hà Nội (120 phút)',
    subtitle: '2 đề chuẩn 5 câu GDPT 2018 — có barem tự chấm từng ý 0,25đ',
    exams: TOAN_SO_EXAMS,
  },
  {
    id: 'toan-khtn',
    title: 'Toán Chuyên KHTN (Vòng 1: 120p · Vòng 2: 150p)',
    subtitle: '2 đề thuần túy Toán THCS — Số học, PT/HPT, Hình học phẳng & BĐT/Tổ hợp',
    exams: TOAN_KHTN_EXAMS,
  },
  {
    id: 'ngu-van',
    title: 'Ngữ văn vào 10 (Ngữ liệu ngoài SGK — 120 phút)',
    subtitle: '1 đề Tự luận Sở HN + 1 đề Trắc nghiệm & Tự luận Chuyên KHTN',
    exams: NGU_VAN_EXAMS,
  },
];

const QUICK_BAREM_CHECKLIST = [
  { id: 'dkxd', label: 'ĐKXĐ & kiểm tra nghiệm ngoại lai', pts: 0.25, tag: 'Sai ĐKXĐ' },
  { id: 'main', label: 'Biến đổi đại số / lập phương trình chính', pts: 1.0, tag: 'Sai tính toán' },
  { id: 'check', label: 'Đối chiếu điều kiện trước khi nhận nghiệm', pts: 0.25, tag: 'Sai ĐKXĐ' },
  { id: 'eq', label: 'Chỉ rõ dấu "=" xảy ra (BĐT / Cực trị)', pts: 0.25, tag: 'Sót trường hợp / dấu "=" BĐT' },
  { id: 'geo', label: 'Vẽ hình chuẩn & lập luận đủ trường hợp / bổ đề', pts: 0.5, tag: 'Thiếu trường hợp vẽ hình' },
  { id: 'conclude', label: 'Kết luận đáp số & đơn vị rõ ràng', pts: 0.25, tag: 'Quên kết luận / đáp số' },
];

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
      mode: exam.group === 'toan-khtn' ? 'KHTN' : 'Sở HN',
      title: exam.badge,
      total: Number(score.toFixed(2)),
      maxScore: exam.totalPoints,
      detail: `${exam.badge} · ${elapsedMinutes} phút`,
      date: new Date().toLocaleDateString('vi-VN'),
    };
    const next = [entry, ...(Array.isArray(list) ? list : [])].slice(0, 30);
    window.localStorage.setItem(EXAM_HISTORY_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
}

function inferTagFromLabel(label) {
  const lower = (label || '').toLowerCase();
  if (lower.includes('đkxđ') || lower.includes('điều kiện') || lower.includes('đối chiếu')) {
    return MATH_MISTAKE_TAGS[0];
  }
  if (lower.includes('kết luận') || lower.includes('đáp số') || lower.includes('đơn vị')) {
    return MATH_MISTAKE_TAGS[1];
  }
  if (lower.includes('dấu "="') || lower.includes('dấu bằng') || lower.includes('bđt') || lower.includes('cực trị')) {
    return MATH_MISTAKE_TAGS[2];
  }
  if (lower.includes('vẽ hình') || lower.includes('trường hợp') || lower.includes('tứ giác')) {
    return MATH_MISTAKE_TAGS[3];
  }
  if (lower.includes('bổ đề') || lower.includes('chứng minh phụ')) {
    return MATH_MISTAKE_TAGS[4];
  }
  return MATH_MISTAKE_TAGS[5];
}

export default function MockExamRoom({ onAddMistake, onOpenMistakes }) {
  const [section, setSection] = useState('exams'); // 'exams' | 'strategy'
  const [strategyPaceTab, setStrategyPaceTab] = useState('so-hn');
  const [activeExamId, setActiveExamId] = useState(null);
  const [savedResults, setSavedResults] = useState(loadSavedResults);

  // Standalone 120p / 150p quick timer on hub
  const [timerPresetMinutes, setTimerPresetMinutes] = useState(120);
  const [secondsLeft, setSecondsLeft] = useState(120 * 60);
  const [isRunning, setIsRunning] = useState(false);

  const [tierState, setTierState] = useState({});
  const [checkedRubric, setCheckedRubric] = useState({});
  const [quickBarem, setQuickBarem] = useState({});
  const [mcAnswers, setMcAnswers] = useState({});
  const [mcSubmitted, setMcSubmitted] = useState(false);
  const [copiedGeoId, setCopiedGeoId] = useState(null);
  const [saveToast, setSaveToast] = useState('');
  const [pushedMistakeToast, setPushedMistakeToast] = useState('');

  const activeExam = useMemo(
    () => ALL_EXAMS.find((e) => e.id === activeExamId) || null,
    [activeExamId]
  );

  const handleSelectExam = (exam) => {
    setActiveExamId(exam.id);
    setTimerPresetMinutes(exam.durationMinutes);
    setSecondsLeft(exam.durationMinutes * 60);
    setIsRunning(false);
    setTierState({});
    setCheckedRubric({});
    setQuickBarem({});
    setMcAnswers({});
    setMcSubmitted(false);
    setSaveToast('');
    setPushedMistakeToast('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const switchExamDuration = (minutes) => {
    setIsRunning(false);
    setTimerPresetMinutes(minutes);
    setSecondsLeft(minutes * 60);
  };

  useEffect(() => {
    if (!isRunning) return undefined;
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
  }, [isRunning]);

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
      // ignore
    }
  };

  const scoreSummary = useMemo(() => {
    if (!activeExam) return { mcScore: 0, essayScore: 0, totalScore: 0, missedItems: [] };
    let mcScore = 0;
    if (activeExam.mcSection && mcSubmitted) {
      for (const q of activeExam.mcSection.questions) {
        if (mcAnswers[q.id] === q.correctIndex) {
          mcScore += activeExam.mcSection.pointsPerQuestion;
        }
      }
    }
    let essayScore = 0;
    const missedItems = [];
    for (const q of activeExam.questions) {
      for (const item of q.rubricItems || []) {
        if (checkedRubric[item.id]) {
          essayScore += item.points;
        } else {
          missedItems.push({ questionLabel: q.label, ...item });
        }
      }
    }
    return {
      mcScore,
      essayScore,
      totalScore: Math.min(activeExam.totalPoints, mcScore + essayScore),
      missedItems,
    };
  }, [activeExam, mcAnswers, mcSubmitted, checkedRubric]);

  const handlePushMissedToMistakeLog = (itemsToPush, contextTitle) => {
    if (!onAddMistake || itemsToPush.length === 0) return;
    const top = itemsToPush.slice(0, 6);
    for (const item of top) {
      onAddMistake({
        problemName: `${contextTitle} — ${item.questionLabel || 'Ý barem bị thiếu'}`,
        errorType: item.tag || inferTagFromLabel(item.label),
        lessonLearned: `Thiếu mốc +${Number(item.points ?? item.pts ?? 0.25).toFixed(2)}đ: ${item.label}`,
      });
    }
    setPushedMistakeToast(
      `Đã đẩy ${top.length} ý thiếu sang Sổ tay lỗi sai!`
    );
    window.setTimeout(() => setPushedMistakeToast(''), 3500);
  };

  const handleSaveResult = () => {
    if (!activeExam) return;
    const totalSeconds = timerPresetMinutes * 60;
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
      // ignore
    }
    saveExamToHistory(activeExam, currentScore, elapsedMinutes);
    setSaveToast(`Đã lưu điểm ${currentScore.toFixed(2)}/${activeExam.totalPoints} vào lịch sử!`);
    window.setTimeout(() => setSaveToast(''), 3000);
  };

  // --- ACTIVE EXAM WORKSPACE ---
  if (activeExam) {
    const quickEarned = QUICK_BAREM_CHECKLIST.reduce(
      (sum, item) => (quickBarem[item.id] ? sum + item.pts : sum),
      0
    );

    return (
      <div className="space-y-6">
        {/* Sticky Timer & 120p/150p Mode Bar */}
        <div className="sticky top-14 z-30 border-b border-[var(--border)] bg-[var(--bg-page)]/95 backdrop-blur-md py-3">
          <div className="notebook-surface p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => {
                  setIsRunning(false);
                  setActiveExamId(null);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--brand)] shrink-0"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>6 đề thi</span>
              </button>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[var(--brand)]">
                  {activeExam.badge} · {activeExam.targetScoreNote}
                </div>
                <h1 className="text-sm sm:text-base font-bold text-[var(--text-primary)] truncate">
                  {activeExam.title}
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Toggle 120p (Sở HN) / 150p (KHTN) */}
              <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => switchExamDuration(120)}
                  className={`rounded-md px-2 py-1 font-semibold ${
                    timerPresetMinutes === 120
                      ? 'bg-[var(--bg-surface)] text-[var(--brand)]'
                      : 'text-[var(--text-muted)]'
                  }`}
                >
                  120p Sở HN
                </button>
                <button
                  type="button"
                  onClick={() => switchExamDuration(150)}
                  className={`rounded-md px-2 py-1 font-semibold ${
                    timerPresetMinutes === 150
                      ? 'bg-[var(--bg-surface)] text-[var(--khtn)]'
                      : 'text-[var(--text-muted)]'
                  }`}
                >
                  150p KHTN
                </button>
              </div>

              <div
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-sm sm:text-base font-bold tabular-nums ${
                  secondsLeft <= 5 * 60
                    ? 'border-[var(--danger-border)] bg-[var(--danger-soft)] text-[var(--danger)]'
                    : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                }`}
              >
                <Timer className="h-4 w-4 shrink-0" />
                <span>{formatClock(secondsLeft)}</span>
              </div>

              <button
                type="button"
                onClick={() => setIsRunning((r) => !r)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] hover:bg-[var(--brand-hover)] px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[var(--brand-on)]"
              >
                {isRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span>{isRunning ? 'Tạm dừng' : 'Bắt đầu'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsRunning(false);
                  setSecondsLeft(timerPresetMinutes * 60);
                }}
                aria-label="Đặt lại đồng hồ"
                className="inline-flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Reading Passages (Literature exams) */}
        {activeExam.passages?.map((passage) => (
          <section key={passage.id} className="notebook-surface p-5 sm:p-6 space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border)] pb-3">
              <h2 className="font-serif text-lg font-bold text-[var(--text-primary)]">
                {passage.title}
              </h2>
              <span className="text-xs italic text-[var(--text-muted)]">{passage.author}</span>
            </div>
            <div className="whitespace-pre-line text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {passage.body}
            </div>
          </section>
        ))}

        {/* MC Section (Literature KHTN) */}
        {activeExam.mcSection && (
          <section className="notebook-surface p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-[var(--text-primary)]">
                  {activeExam.mcSection.title}
                </h2>
                <p className="text-xs text-[var(--text-muted)]">{activeExam.mcSection.subtitle}</p>
              </div>
              {mcSubmitted && (
                <span className="font-mono text-sm font-bold tabular-nums text-[var(--brand)]">
                  Trắc nghiệm: {scoreSummary.mcScore.toFixed(2)} / 1,00đ
                </span>
              )}
            </div>

            <div className="space-y-4">
              {activeExam.mcSection.questions.map((mq) => {
                const chosen = mcAnswers[mq.id];
                return (
                  <div
                    key={mq.id}
                    className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 space-y-3"
                  >
                    <div className="text-sm font-semibold text-[var(--text-primary)]">
                      {mq.prompt}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {mq.options.map((opt, idx) => {
                        const isSelected = chosen === idx;
                        const isCorrect = idx === mq.correctIndex;
                        let cls =
                          'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)]';
                        if (mcSubmitted) {
                          if (isCorrect) {
                            cls =
                              'border-[var(--mastery-mastered)] bg-[var(--mastery-mastered-soft)] text-[var(--text-primary)] font-semibold';
                          } else if (isSelected) {
                            cls =
                              'border-[var(--danger)] bg-[var(--danger-soft)] text-[var(--text-primary)]';
                          }
                        } else if (isSelected) {
                          cls =
                            'border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--brand)] font-semibold';
                        }
                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={mcSubmitted}
                            onClick={() => setMcAnswers((prev) => ({ ...prev, [mq.id]: idx }))}
                            className={`rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {mcSubmitted && (
                      <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] p-3 text-xs text-[var(--text-secondary)]">
                        <strong className="text-[var(--brand)]">Giải thích: </strong>
                        {mq.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {!mcSubmitted ? (
              <button
                type="button"
                onClick={() => setMcSubmitted(true)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-4 py-2 text-xs font-semibold text-[var(--brand-on)]"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Chấm điểm Trắc nghiệm</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMcSubmitted(false);
                  setMcAnswers({});
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3.5 py-2 text-xs font-semibold text-[var(--text-secondary)]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Làm lại</span>
              </button>
            )}
          </section>
        )}

        {/* Essay Questions + Interactive Barem Checklist */}
        <div className="space-y-5">
          {activeExam.questions.map((q) => {
            const state = tierState[q.id] || {};
            const questionEarned = (q.rubricItems || []).reduce(
              (sum, item) => (checkedRubric[item.id] ? sum + item.points : sum),
              0
            );
            const questionMissed = (q.rubricItems || []).filter((item) => !checkedRubric[item.id]);

            return (
              <section key={q.id} className="notebook-surface p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                    {q.label}
                  </h3>
                  <span className="font-mono text-xs font-bold tabular-nums text-[var(--brand)]">
                    Tự chấm: {questionEarned.toFixed(2)} / {q.points.toFixed(2)}đ
                  </span>
                </div>

                <MathMarkdown content={q.statement} />

                {/* 3 Progressive Controls */}
                <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-3">
                  <button
                    type="button"
                    onClick={() => toggleTier(q.id, 't1')}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                      state.t1
                        ? 'border-[var(--khtn-border)] bg-[var(--khtn-soft)] text-[var(--khtn)]'
                        : 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                    }`}
                  >
                    <Lightbulb className="h-3.5 w-3.5" />
                    <span>Gợi ý mở khóa</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleTier(q.id, 't2')}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                      state.t2
                        ? 'border-[var(--mastery-mastered-border)] bg-[var(--mastery-mastered-soft)] text-[var(--mastery-mastered)]'
                        : 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                    }`}
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Lời giải &amp; Barem tự chấm</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleTier(q.id, 't3')}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                      state.t3
                        ? 'border-[var(--danger-border)] bg-[var(--danger-soft)] text-[var(--danger)]'
                        : 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                    }`}
                  >
                    <ShieldAlert className="h-3.5 w-3.5" />
                    <span>Bẫy mất điểm</span>
                  </button>
                </div>

                {state.t1 && (
                  <div className="rounded-xl border border-[var(--khtn-border)] bg-[var(--khtn-soft)] p-4 space-y-1.5">
                    <div className="text-xs font-bold text-[var(--khtn)]">Gợi ý mở khóa</div>
                    <MathMarkdown content={q.tier1Hint} />
                  </div>
                )}

                {state.t2 && (
                  <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-4 space-y-4">
                    <MathMarkdown content={q.tier2Solution} />

                    {q.geogebraCommands?.length > 0 && (
                      <div className="rounded-xl bg-[#1A1826] p-3.5 text-[#F4F3F8] space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-semibold text-amber-300">
                            Lệnh GeoGebra kiểm chứng hình
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopyGeoGebra(q.id, q.geogebraCommands)}
                            className="inline-flex items-center gap-1 rounded-md border border-stone-700 px-2.5 py-1 text-xs font-semibold hover:bg-stone-800"
                          >
                            {copiedGeoId === q.id ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-emerald-400" />
                                <span>Đã chép</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                        <pre className="overflow-x-auto font-mono text-xs leading-relaxed">
                          {q.geogebraCommands.join('\n')}
                        </pre>
                      </div>
                    )}

                    {/* Interactive Barem Checklist */}
                    {q.rubricItems?.length > 0 && (
                      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-4 space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[var(--text-primary)]">
                            Tích chọn mốc barem làm đúng:
                          </span>
                          {questionMissed.length > 0 && (
                            <button
                              type="button"
                              onClick={() =>
                                handlePushMissedToMistakeLog(
                                  questionMissed.map((m) => ({ ...m, questionLabel: q.label })),
                                  activeExam.badge
                                )
                              }
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--brand)] hover:underline"
                            >
                              <BookMarked className="h-3.5 w-3.5" />
                              <span>Đẩy {questionMissed.length} ý thiếu sang Sổ tay lỗi sai</span>
                            </button>
                          )}
                        </div>

                        <div className="divide-y divide-[var(--border)]">
                          {q.rubricItems.map((item) => (
                            <label
                              key={item.id}
                              className="flex items-start justify-between gap-3 py-2 cursor-pointer"
                            >
                              <div className="flex items-start gap-2.5">
                                <input
                                  type="checkbox"
                                  checked={Boolean(checkedRubric[item.id])}
                                  onChange={() => toggleRubricItem(item.id)}
                                  className="mt-1 h-4 w-4 accent-[var(--brand)]"
                                />
                                <span className="text-xs sm:text-sm text-[var(--text-secondary)]">
                                  <MathMarkdown content={item.label} inline />
                                </span>
                              </div>
                              <span className="font-mono text-xs font-bold tabular-nums text-[var(--mastery-mastered)] shrink-0">
                                +{item.points.toFixed(2)}đ
                              </span>
                            </label>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {state.t3 && (
                  <div className="rounded-xl border border-[var(--danger-border)] bg-[var(--danger-soft)] p-4 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--danger)]">
                      <AlertTriangle className="h-4 w-4" />
                      <span>Cảnh báo bẫy mất điểm oan</span>
                    </div>
                    <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-[var(--text-primary)]">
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

        {/* Universal Quick Self-Audit Checklist + Final Save */}
        <section className="notebook-surface p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                Rà soát 6 bước khóa điểm barem (tự kiểm tra nhanh: +{quickEarned.toFixed(2)}đ)
              </h3>
              <p className="text-xs text-[var(--text-muted)]">
                Tích những bước bạn đã làm chặt trong bài làm giấy; các ý chưa tích có thể đẩy 1 chạm sang Sổ tay lỗi sai.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                const missedQuick = QUICK_BAREM_CHECKLIST.filter((i) => !quickBarem[i.id]);
                handlePushMissedToMistakeLog(
                  missedQuick.map((m) => ({ ...m, questionLabel: 'Checklist khóa barem' })),
                  activeExam.badge
                );
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--brand-border)] bg-[var(--brand-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--brand)] hover:bg-[var(--brand)] hover:text-[var(--brand-on)] transition-colors"
            >
              <BookMarked className="h-3.5 w-3.5" />
              <span>Đẩy ý thiếu sang Sổ tay lỗi sai</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {QUICK_BAREM_CHECKLIST.map((item) => (
              <label
                key={item.id}
                className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-2.5 text-xs cursor-pointer"
              >
                <span className="flex items-center gap-2 text-[var(--text-primary)]">
                  <input
                    type="checkbox"
                    checked={Boolean(quickBarem[item.id])}
                    onChange={() =>
                      setQuickBarem((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                    }
                    className="h-4 w-4 accent-[var(--brand)]"
                  />
                  <span>{item.label}</span>
                </span>
                <span className="font-mono font-bold tabular-nums text-[var(--mastery-mastered)] shrink-0">
                  +{item.pts.toFixed(2)}
                </span>
              </label>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-4">
            <div className="flex items-center gap-3">
              <Award className="h-5 w-5 text-[var(--brand)]" />
              <div>
                <div className="text-xs text-[var(--text-muted)]">Tổng điểm tự chấm theo barem đề</div>
                <div className="font-mono text-2xl font-bold tabular-nums text-[var(--brand)]">
                  {scoreSummary.totalScore.toFixed(2)}
                  <span className="text-sm font-normal text-[var(--text-muted)]">
                    {' '}
                    / {activeExam.totalPoints}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {scoreSummary.missedItems.length > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    handlePushMissedToMistakeLog(scoreSummary.missedItems, activeExam.badge)
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--brand)]"
                >
                  <BookMarked className="h-4 w-4 text-[var(--brand)]" />
                  <span>Đẩy ý thiếu sang Sổ tay</span>
                </button>
              )}
              <button
                type="button"
                onClick={handleSaveResult}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--brand)] hover:bg-[var(--brand-hover)] px-4 py-2.5 text-sm font-semibold text-[var(--brand-on)]"
              >
                <Save className="h-4 w-4" />
                <span>Lưu điểm bài thi</span>
              </button>
            </div>
          </div>

          {(saveToast || pushedMistakeToast) && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--mastery-mastered-border)] bg-[var(--mastery-mastered-soft)] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[var(--mastery-mastered)]">
              <span>{saveToast || pushedMistakeToast}</span>
              {pushedMistakeToast && onOpenMistakes && (
                <button type="button" onClick={onOpenMistakes} className="underline">
                  Mở Sổ tay lỗi sai →
                </button>
              )}
            </div>
          )}
        </section>
      </div>
    );
  }

  // --- MAIN EXAM ROOM HUB ---
  const attemptedCount = ALL_EXAMS.filter((e) => Boolean(savedResults[e.id])).length;
  const highestScoreVal = ALL_EXAMS.reduce((best, e) => {
    const rec = savedResults[e.id];
    if (!rec || !Number.isFinite(rec.bestScore)) return best;
    return best === null ? rec.bestScore : Math.max(best, rec.bestScore);
  }, null);
  const highestScoreLabel = highestScoreVal !== null ? `${highestScoreVal.toFixed(2)}đ` : '--';

  return (
    <div className="space-y-6">
      <section className="studio-card-featured overflow-hidden">
        <div aria-hidden="true" className="h-1 w-full bg-[var(--volt)]" />
        <div className="p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="font-display text-xl sm:text-2xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)]">
                Phòng <span className="highlighter-swipe">Luyện đề</span> &amp; Tự chấm Barem
              </h1>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-0.5">
                6 đề thi thử bấm giờ (120 phút Sở HN / 150 phút Chuyên KHTN) với gợi ý mở khóa từng tầng và bảng tự chấm 0,25đ.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1.5 font-mono text-xs font-bold tabular-nums text-[var(--text-primary)]">
                <span>Đã làm {attemptedCount}/{ALL_EXAMS.length}</span>
                <span aria-hidden="true" className="text-[var(--text-muted)]">·</span>
                <span className="text-[var(--brand)]">Cao nhất: {highestScoreLabel}</span>
              </div>

              <div className="inline-flex rounded-xl border-[1.5px] border-[var(--border)] bg-[var(--bg-subtle)] p-1">
                <button
                  type="button"
                  onClick={() => setSection('exams')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs sm:text-sm font-bold transition-all ${
                    section === 'exams'
                      ? 'bg-[var(--volt)] text-[#111110] border border-[#111110] shadow-[0_2px_0_#111110] dark:shadow-[0_2px_0_#000000]'
                      : 'border border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Clock className="h-4 w-4" />
                  <span>6 Đề thi thử</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSection('strategy')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs sm:text-sm font-bold transition-all ${
                    section === 'strategy'
                      ? 'bg-[var(--volt)] text-[#111110] border border-[#111110] shadow-[0_2px_0_#111110] dark:shadow-[0_2px_0_#000000]'
                      : 'border border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Compass className="h-4 w-4" />
                  <span>Chiến thuật phòng thi</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {section === 'exams' ? (
        <div className="space-y-7">
          {EXAM_GROUPS.map((group) => (
            <section key={group.id} className="space-y-3">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                  {group.title}
                </h2>
                <p className="text-xs text-[var(--text-muted)]">{group.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {group.exams.map((exam) => {
                  const rec = savedResults[exam.id];
                  return (
                    <article
                      key={exam.id}
                      className="notebook-surface-interactive p-5 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                          <span className="font-mono font-bold text-[var(--brand)]">
                            {exam.badge}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{exam.durationMinutes} phút</span>
                          <span aria-hidden="true">·</span>
                          <span>Thang {exam.totalPoints}đ</span>
                        </div>
                        <h3 className="text-base font-bold text-[var(--text-primary)]">
                          {exam.title}
                        </h3>
                        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                          {exam.subtitle}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
                        <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                          {rec
                            ? `Cao nhất: ${rec.bestScore}/${exam.totalPoints}đ (${rec.attempts} lượt)`
                            : 'Chưa làm thử'}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleSelectExam(exam)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] hover:bg-[var(--brand-hover)] px-3.5 py-2 text-xs font-semibold text-[var(--brand-on)]"
                        >
                          <Play className="h-3.5 w-3.5 fill-current" />
                          <span>Vào phòng thi</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          {/* Time Allocation */}
          <section className="notebook-surface p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                Phân bổ thời gian vàng (120 phút &amp; 150 phút)
              </h2>
              <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setStrategyPaceTab('so-hn')}
                  className={`rounded-md px-3 py-1 font-semibold ${
                    strategyPaceTab === 'so-hn'
                      ? 'bg-[var(--bg-surface)] text-[var(--brand)]'
                      : 'text-[var(--text-muted)]'
                  }`}
                >
                  Sở Hà Nội (120p)
                </button>
                <button
                  type="button"
                  onClick={() => setStrategyPaceTab('khtn')}
                  className={`rounded-md px-3 py-1 font-semibold ${
                    strategyPaceTab === 'khtn'
                      ? 'bg-[var(--bg-surface)] text-[var(--khtn)]'
                      : 'text-[var(--text-muted)]'
                  }`}
                >
                  Chuyên KHTN (120p / 150p)
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              {strategyPaceTab === 'so-hn' ? (
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[var(--bg-subtle)] border-b border-[var(--border)]">
                      <th className="px-3 py-2.5 font-bold">Mốc giờ</th>
                      <th className="px-3 py-2.5 font-bold">Toán 120p</th>
                      <th className="px-3 py-2.5 font-bold">Ngữ văn 120p</th>
                      <th className="px-3 py-2.5 font-bold">Nguyên tắc khóa điểm</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)]">
                    {SO_HN_TIME_ALLOCATION.map((r) => (
                      <tr key={r.slot}>
                        <td className="px-3 py-2.5 font-mono font-bold whitespace-nowrap">{r.slot}</td>
                        <td className="px-3 py-2.5 text-[var(--text-secondary)]">{r.math}</td>
                        <td className="px-3 py-2.5 text-[var(--text-secondary)]">{r.literature}</td>
                        <td className="px-3 py-2.5 font-medium text-[var(--brand)]">{r.principle}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[var(--bg-subtle)] border-b border-[var(--border)]">
                      <th className="px-3 py-2.5 font-bold">Chặng</th>
                      <th className="px-3 py-2.5 font-bold">Vòng 1 (120p)</th>
                      <th className="px-3 py-2.5 font-bold">Vòng 2 (150p)</th>
                      <th className="px-3 py-2.5 font-bold">Kỷ luật phòng thi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)]">
                    {KHTN_TIME_ALLOCATION.map((r) => (
                      <tr key={r.stage}>
                        <td className="px-3 py-2.5 font-semibold">{r.stage}</td>
                        <td className="px-3 py-2.5 text-[var(--text-secondary)]">
                          <span className="font-mono">{r.v1Time}</span> · {r.v1Target}
                        </td>
                        <td className="px-3 py-2.5 text-[var(--text-secondary)]">
                          <span className="font-mono">{r.v2Time}</span> · {r.v2Target}
                        </td>
                        <td className="px-3 py-2.5 text-[var(--text-secondary)]">{r.rule}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </section>

          {/* 3-min Keyword Map */}
          <section className="notebook-surface p-5 sm:p-6 space-y-4">
            <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
              Quy trình 3 phút đọc đề khoanh từ khóa mở bài
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[var(--bg-subtle)] border-b border-[var(--border)]">
                    <th className="px-3 py-2.5 font-bold">Dạng bài</th>
                    <th className="px-3 py-2.5 font-bold">Từ khóa nhận diện</th>
                    <th className="px-3 py-2.5 font-bold text-[var(--brand)]">Luồng A (Thử trước)</th>
                    <th className="px-3 py-2.5 font-bold text-[var(--khtn)]">Luồng B (Khi A tắc)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {THREE_MIN_KEYWORD_MAP.map((row) => (
                    <tr key={row.id} className="align-top">
                      <td className="px-3 py-2.5 font-semibold">{row.topic}</td>
                      <td className="px-3 py-2.5"><MathMarkdown content={row.signals} inline /></td>
                      <td className="px-3 py-2.5"><MathMarkdown content={row.flowA} inline /></td>
                      <td className="px-3 py-2.5"><MathMarkdown content={row.flowB} inline /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
