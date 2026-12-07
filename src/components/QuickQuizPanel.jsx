import { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { QUICK_QUIZ_SETS } from '../data/quickQuizzes';
import MathMarkdown from './MathMarkdown';

const QUIZ_SCORES_KEY = 'vao10_quick_quiz_scores';

function loadSavedScores() {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(QUIZ_SCORES_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function normalizeAnswer(val) {
  return String(val || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '');
}

export default function QuickQuizPanel() {
  const [selectedSetId, setSelectedSetId] = useState(QUICK_QUIZ_SETS[0].id);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [savedScores, setSavedScores] = useState(loadSavedScores);

  const currentSet = useMemo(
    () => QUICK_QUIZ_SETS.find((s) => s.id === selectedSetId) || QUICK_QUIZ_SETS[0],
    [selectedSetId]
  );

  const handleSelectSet = (id) => {
    setSelectedSetId(id);
    setAnswers({});
    setSubmitted(false);
  };

  const handleAnswerChange = (qId, value) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qId]: value }));
  };

  const isQuestionCorrect = (q) => {
    const ans = answers[q.id];
    if (q.type === 'mcq') {
      return ans === q.answer;
    }
    const norm = normalizeAnswer(ans);
    return (q.acceptedAnswers || []).some((a) => normalizeAnswer(a) === norm);
  };

  const scoreSummary = useMemo(() => {
    if (!submitted) return null;
    const total = currentSet.questions.length;
    const correct = currentSet.questions.filter(isQuestionCorrect).length;
    const pct = Math.round((correct / total) * 100);
    return { correct, total, pct };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submitted, currentSet, answers]);

  const handleSubmit = () => {
    setSubmitted(true);
    const total = currentSet.questions.length;
    const correct = currentSet.questions.filter(isQuestionCorrect).length;
    const next = {
      ...savedScores,
      [currentSet.id]: {
        correct,
        total,
        date: new Date().toLocaleDateString('vi-VN'),
      },
    };
    setSavedScores(next);
    try {
      window.localStorage.setItem(QUIZ_SCORES_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage error
    }
  };

  const handleRetry = () => {
    setAnswers({});
    setSubmitted(false);
  };

  const answeredCount = currentSet.questions.filter(
    (q) => answers[q.id] !== undefined && String(answers[q.id]).trim() !== ''
  ).length;

  return (
    <section className="space-y-5">
      {/* Quiz Set Selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {QUICK_QUIZ_SETS.map((set) => {
          const active = set.id === selectedSetId;
          const prevScore = savedScores[set.id];
          return (
            <button
              key={set.id}
              type="button"
              onClick={() => handleSelectSet(set.id)}
              className={`text-left p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                active
                  ? 'bg-emerald-50/90 dark:bg-emerald-950/50 border-[#065F46] dark:border-emerald-500 shadow-xs'
                  : 'card-hub hover:border-emerald-300 dark:hover:border-emerald-700'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono text-[11px] font-bold px-2 py-0.5 rounded-md ${
                    active
                      ? 'bg-[#065F46] text-white dark:bg-emerald-500 dark:text-slate-950'
                      : 'bg-slate-100 dark:bg-[#0B1311] text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {set.badge}
                </span>
                {prevScore && (
                  <span className="font-mono text-[11px] font-bold text-[#D97706] dark:text-amber-300">
                    Gần nhất: {prevScore.correct}/{prevScore.total}
                  </span>
                )}
              </div>
              <div>
                <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {set.title}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
                  {set.subtitle}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Score Banner when submitted */}
      {submitted && scoreSummary && (
        <div
          className={`rounded-2xl border p-5 flex flex-wrap items-center justify-between gap-4 ${
            scoreSummary.pct >= 80
              ? 'bg-emerald-50/80 dark:bg-emerald-950/35 border-emerald-300 dark:border-emerald-800'
              : scoreSummary.pct >= 50
                ? 'bg-amber-50/80 dark:bg-amber-950/35 border-amber-300 dark:border-amber-800'
                : 'bg-rose-50/80 dark:bg-rose-950/35 border-rose-300 dark:border-rose-800'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white dark:bg-[#111C19] border border-slate-200 dark:border-[#1E322C] flex items-center justify-center shadow-xs">
              <Award
                className={`w-6 h-6 ${
                  scoreSummary.pct >= 80
                    ? 'text-emerald-600'
                    : scoreSummary.pct >= 50
                      ? 'text-amber-600'
                      : 'text-rose-600'
                }`}
              />
            </div>
            <div>
              <div className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                Kết quả: {scoreSummary.correct}/{scoreSummary.total} câu đúng ({scoreSummary.pct}%)
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Xem giải thích chi tiết từng câu bên dưới để nắm chắc lý do đúng/sai.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleRetry}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 dark:bg-emerald-500 text-white dark:text-slate-950 text-xs font-extrabold cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Làm lại bộ đề này</span>
          </button>
        </div>
      )}

      {/* Questions List */}
      <div className="space-y-4">
        {currentSet.questions.map((q, idx) => {
          const correct = submitted ? isQuestionCorrect(q) : null;
          return (
            <div
              key={q.id}
              className={`card-hub p-5 space-y-3.5 border-l-4 ${
                submitted
                  ? correct
                    ? 'border-l-emerald-500'
                    : 'border-l-rose-500'
                  : 'border-l-[#065F46]'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-extrabold px-2.5 py-1 rounded-lg bg-[#065F46] text-white">
                    Câu {idx + 1}
                  </span>
                  <span className="text-[11px] font-bold text-slate-400">
                    {q.type === 'mcq' ? 'Trắc nghiệm 4 lựa chọn' : 'Điền đáp số'}
                  </span>
                </div>
                {submitted && (
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-extrabold ${
                      correct ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {correct ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Chính xác</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" />
                        <span>Chưa đúng</span>
                      </>
                    )}
                  </span>
                )}
              </div>

              <div className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                <MathMarkdown content={q.prompt} />
              </div>

              {q.type === 'mcq' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, optIdx) => {
                    const selected = answers[q.id] === optIdx;
                    const isRightOpt = submitted && optIdx === q.answer;
                    const isWrongSelected = submitted && selected && optIdx !== q.answer;
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={submitted}
                        onClick={() => handleAnswerChange(q.id, optIdx)}
                        className={`text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition-all flex items-start gap-2.5 ${
                          submitted ? 'cursor-default' : 'cursor-pointer'
                        } ${
                          isRightOpt
                            ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-bold'
                            : isWrongSelected
                              ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-900 dark:text-rose-200'
                              : selected
                                ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-[#065F46] dark:border-emerald-400 text-slate-900 dark:text-white font-bold'
                                : 'bg-slate-50/70 dark:bg-[#0B1311] border-slate-200 dark:border-[#1E322C] text-slate-700 dark:text-slate-300 hover:border-emerald-300'
                        }`}
                      >
                        <span className="font-mono font-extrabold shrink-0">
                          {String.fromCharCode(65 + optIdx)}.
                        </span>
                        <span className="flex-1">
                          <MathMarkdown content={opt} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="text"
                    disabled={submitted}
                    value={answers[q.id] || ''}
                    onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                    placeholder={q.placeholder || 'Nhập đáp số...'}
                    className="w-full sm:w-72 rounded-xl border border-slate-300 dark:border-[#1E322C] bg-slate-50 dark:bg-[#0B1311] px-3.5 py-2 font-mono text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#065F46]"
                  />
                  {submitted && !correct && (
                    <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                      Đáp án đúng: <code className="font-mono">{q.acceptedAnswers[0]}</code>
                    </span>
                  )}
                </div>
              )}

              {submitted && q.explanation && (
                <div className="rounded-xl bg-slate-50 dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] p-3.5 space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#065F46] dark:text-emerald-400">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Giải thích chi tiết</span>
                  </div>
                  <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    <MathMarkdown content={q.explanation} />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Submit Bar */}
      {!submitted && (
        <div className="card-hub p-4 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300">
            Đã trả lời: <span className="font-mono font-extrabold text-[#065F46] dark:text-emerald-300">{answeredCount}/{currentSet.questions.length}</span> câu
          </span>
          <button
            type="button"
            onClick={handleSubmit}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white text-xs sm:text-sm font-extrabold shadow-sm cursor-pointer transition-colors"
          >
            <ClipboardCheck className="w-4 h-4" />
            <span>Nộp bài &amp; Chấm điểm tức thì</span>
          </button>
        </div>
      )}
    </section>
  );
}
