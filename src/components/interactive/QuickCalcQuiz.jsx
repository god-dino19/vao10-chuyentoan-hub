import { useState } from 'react';
import { CheckCircle2, RotateCcw, Sparkles, XCircle, Zap } from 'lucide-react';
import MathMarkdown from '../MathMarkdown';

/**
 * QuickCalcQuiz: Thẻ luyện phản xạ & kiểm tra nhanh 1-chạm ngay trong bài học.
 * Props:
 * - quiz: {
 *     title?: string,
 *     subtitle?: string,
 *     questions: Array<{
 *       id: string,
 *       prompt: string,
 *       options: string[],
 *       correctIndex: number,
 *       explanation: string,
 *     }>
 *   }
 */
export default function QuickCalcQuiz({ quiz, savedSelectedMap, onSelectedChange }) {
  const [selectedMap, setSelectedMap] = useState(() =>
    savedSelectedMap && typeof savedSelectedMap === 'object' ? savedSelectedMap : {}
  );

  if (!quiz || !Array.isArray(quiz.questions) || quiz.questions.length === 0) {
    return null;
  }

  const total = quiz.questions.length;
  const answeredCount = quiz.questions.filter((q) => selectedMap[q.id] !== undefined).length;
  const correctCount = quiz.questions.filter(
    (q) => selectedMap[q.id] !== undefined && selectedMap[q.id] === q.correctIndex
  ).length;

  const handlePick = (qId, optIdx) => {
    if (selectedMap[qId] !== undefined) return;
    const next = { ...selectedMap, [qId]: optIdx };
    setSelectedMap(next);
    onSelectedChange?.(next);
  };

  const handleReset = () => {
    setSelectedMap({});
    onSelectedChange?.({});
  };

  return (
    <section className="card-hub p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-[#D97706] dark:text-amber-400 flex items-center justify-center shrink-0">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
              {quiz.title || 'Luyện phản xạ nhanh (1-chạm)'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {quiz.subtitle ||
                'Chọn đáp án để kiểm tra nhanh công thức, bẫy phòng thi và xem giải thích tức thì'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-extrabold px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-[#065F46] dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            Đúng {correctCount}/{total}
          </span>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] text-xs font-bold text-slate-600 dark:text-slate-300 hover:border-slate-400 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Làm lại</span>
            </button>
          )}
        </div>
      </div>

      <div className="space-y-4">
        {quiz.questions.map((q, qIdx) => {
          const picked = selectedMap[q.id];
          const isAnswered = picked !== undefined;
          const isCorrect = isAnswered && picked === q.correctIndex;

          return (
            <div
              key={q.id || qIdx}
              className="rounded-2xl bg-[#F6F7F4] dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] p-4 space-y-3"
            >
              <div className="flex items-start gap-2.5">
                <span className="font-mono text-xs font-extrabold px-2 py-0.5 rounded-md bg-slate-800 dark:bg-slate-700 text-white shrink-0 mt-0.5">
                  Q{qIdx + 1}
                </span>
                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex-1">
                  <MathMarkdown content={q.prompt} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {q.options.map((opt, optIdx) => {
                  const letter = String.fromCharCode(65 + optIdx);
                  let btnStyle =
                    'bg-white dark:bg-[#101C19] border-slate-200 dark:border-[#1E322C] text-slate-800 dark:text-slate-200 hover:border-[#0284C7] hover:bg-sky-50/40 dark:hover:bg-sky-950/30';

                  if (isAnswered) {
                    if (optIdx === q.correctIndex) {
                      btnStyle =
                        'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-900 dark:text-emerald-200 ring-1 ring-emerald-500/30';
                    } else if (optIdx === picked) {
                      btnStyle =
                        'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-900 dark:text-rose-200';
                    } else {
                      btnStyle =
                        'bg-white/60 dark:bg-[#0B1311]/50 border-slate-200/70 dark:border-[#1E322C]/60 text-slate-400 dark:text-slate-500 opacity-75';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handlePick(q.id, optIdx)}
                      className={`flex items-start gap-2.5 text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition-all ${
                        isAnswered ? 'cursor-default' : 'cursor-pointer'
                      } ${btnStyle}`}
                    >
                      <span className="font-mono font-extrabold text-xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 shrink-0 mt-0.5">
                        {letter}
                      </span>
                      <div className="flex-1 min-w-0">
                        <MathMarkdown content={opt} />
                      </div>
                      {isAnswered && optIdx === q.correctIndex && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      )}
                      {isAnswered && optIdx === picked && optIdx !== q.correctIndex && (
                        <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`rounded-xl border border-l-4 p-3.5 text-xs sm:text-sm space-y-1 ${
                    isCorrect
                      ? 'bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-200 dark:border-emerald-900/60 border-l-emerald-600'
                      : 'bg-rose-50/70 dark:bg-rose-950/25 border-rose-200 dark:border-rose-900/60 border-l-rose-600'
                  }`}
                >
                  <div
                    className={`flex items-center gap-1.5 font-extrabold text-xs uppercase tracking-wider ${
                      isCorrect
                        ? 'text-emerald-700 dark:text-emerald-300'
                        : 'text-rose-700 dark:text-rose-300'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{isCorrect ? 'Chính xác!' : 'Cần lưu ý bẫy này:'}</span>
                  </div>
                  <MathMarkdown content={q.explanation} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
