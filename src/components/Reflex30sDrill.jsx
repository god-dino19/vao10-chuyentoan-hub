import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Lightbulb,
  RotateCcw,
  Sparkles,
  XCircle,
  Zap,
} from 'lucide-react';
import MathMarkdown from './MathMarkdown';
import { REFLEX_30S_ITEMS } from '../data/reflex30s';

const FILTERS = [
  { id: 'all', label: 'Trộn tất cả (20)' },
  { id: 'Toán Sở HN', label: 'Toán Sở HN (8)' },
  { id: 'Toán Chuyên KHTN', label: 'Toán Chuyên KHTN (8)' },
  { id: 'Ngữ văn 2018', label: 'Ngữ văn 2018 (4)' },
];

export default function Reflex30sDrill({ onOpenLesson }) {
  const [filter, setFilter] = useState('all');
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [timerOn, setTimerOn] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [score, setScore] = useState({ right: 0, answered: 0 });

  const items =
    filter === 'all'
      ? REFLEX_30S_ITEMS
      : REFLEX_30S_ITEMS.filter((item) => item.subject === filter);

  const current = items[idx] || items[0];

  useEffect(() => {
    if (!timerOn || selected !== null) return undefined;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerOn, selected, idx, filter]);

  const changeFilter = (next) => {
    setFilter(next);
    setIdx(0);
    setSelected(null);
    setSecondsLeft(30);
    setScore({ right: 0, answered: 0 });
  };

  const handleSelect = (optIdx) => {
    if (selected !== null) return;
    setSelected(optIdx);
    const isCorrect = optIdx === current.correctIndex;
    setScore((prev) => ({
      right: prev.right + (isCorrect ? 1 : 0),
      answered: prev.answered + 1,
    }));
  };

  const goNext = () => {
    setIdx((i) => (i + 1) % items.length);
    setSelected(null);
    setSecondsLeft(30);
  };

  const resetAll = () => {
    setIdx(0);
    setSelected(null);
    setSecondsLeft(30);
    setScore({ right: 0, answered: 0 });
  };

  if (!current) return null;

  return (
    <div className="space-y-5">
      {/* Controls & Timer */}
      <section className="card-hub p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-[#D97706] flex items-center justify-center">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                Phản xạ 30 giây — Đọc Đề Chọn Chìa Khóa
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Đề trộn thực chiến không gắn nhãn trước. Chọn hướng mở bài đầu tiên đúng nhất!
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-[#1E322C] text-xs font-bold text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={timerOn}
                onChange={(e) => {
                  setTimerOn(e.target.checked);
                  setSecondsLeft(30);
                }}
                className="accent-[#D97706]"
              />
              <span>Đồng hồ 30s</span>
            </label>

            {timerOn && (
              <div
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-xs font-extrabold border ${
                  secondsLeft <= 5 && selected === null
                    ? 'bg-rose-50 text-rose-700 border-rose-300 animate-pulse'
                    : 'bg-slate-50 dark:bg-[#0B1311] text-slate-800 dark:text-slate-200 border-slate-200 dark:border-[#1E322C]'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>{String(secondsLeft).padStart(2, '0')}s</span>
              </div>
            )}

            <div className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs font-extrabold text-[#065F46] dark:text-emerald-300 font-mono">
              {score.right}/{score.answered} đúng
            </div>

            <button
              type="button"
              onClick={resetAll}
              className="p-1.5 rounded-xl border border-slate-200 dark:border-[#1E322C] text-slate-600 dark:text-slate-300 hover:bg-slate-100 cursor-pointer"
              title="Làm lại từ đầu"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => changeFilter(f.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                filter === f.id
                  ? 'bg-[#065F46] text-white border-[#065F46]'
                  : 'bg-white dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </section>

      {/* Active Question Card */}
      <section className="card-hub-elevated p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-extrabold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#0B1311] text-slate-700 dark:text-slate-300">
            Tình huống {idx + 1} / {items.length}
          </span>
          {selected !== null ? (
            <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-sky-50 dark:bg-sky-950/50 text-[#0284C7] dark:text-sky-300 border border-sky-200 dark:border-sky-800">
              {current.subject} · {current.lessonId}
            </span>
          ) : (
            <span className="text-xs font-semibold text-slate-400">
              Đề ẩn nhãn môn — đọc dấu hiệu để chọn hướng!
            </span>
          )}
        </div>

        <div className="rounded-xl bg-[#F6F7F4] dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] p-4 sm:p-5 text-sm sm:text-base text-slate-900 dark:text-white leading-relaxed">
          <MathMarkdown content={current.prompt} />
        </div>

        <div className="grid grid-cols-1 gap-2.5">
          {current.options.map((opt, oIdx) => {
            const isPicked = selected === oIdx;
            const isRight = oIdx === current.correctIndex;
            let cls =
              'bg-white dark:bg-[#0B1311] border-slate-200 dark:border-[#1E322C] text-slate-800 dark:text-slate-200 hover:border-[#065F46]';
            if (selected !== null) {
              if (isRight) {
                cls = 'bg-emerald-50 dark:bg-emerald-950/40 border-[#065F46] text-[#065F46] dark:text-emerald-300';
              } else if (isPicked) {
                cls = 'bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-700 dark:text-rose-300';
              } else {
                cls = 'bg-slate-50/50 dark:bg-[#0B1311]/50 border-slate-200 dark:border-[#1E322C] opacity-65';
              }
            }

            return (
              <button
                key={oIdx}
                type="button"
                disabled={selected !== null}
                onClick={() => handleSelect(oIdx)}
                className={`w-full text-left p-3.5 rounded-xl border-2 text-xs sm:text-sm font-medium transition-all flex items-start gap-3 ${
                  selected === null ? 'cursor-pointer' : 'cursor-default'
                } ${cls}`}
              >
                <span className="font-mono font-extrabold shrink-0 mt-0.5">
                  {String.fromCharCode(65 + oIdx)}.
                </span>
                <div className="flex-1 min-w-0">
                  <MathMarkdown content={opt} />
                </div>
                {selected !== null && isRight && <CheckCircle2 className="w-4 h-4 text-[#065F46] shrink-0 mt-0.5" />}
                {selected !== null && isPicked && !isRight && <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />}
              </button>
            );
          })}
        </div>

        {selected !== null && (
          <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-800 p-4 space-y-3">
            <div className="flex items-start gap-2 text-xs sm:text-sm text-slate-800 dark:text-slate-200">
              <Lightbulb className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
              <div>
                <div className="font-extrabold text-[#92400E] dark:text-amber-300 mb-0.5">
                  Dấu hiệu nhận diện:
                </div>
                <MathMarkdown content={current.clue} />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-amber-200/70 dark:border-amber-800/60">
              {onOpenLesson ? (
                <button
                  type="button"
                  onClick={() => onOpenLesson(current.lessonId)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-[#111C19] border border-amber-300 dark:border-amber-700 text-xs font-bold text-[#065F46] dark:text-emerald-300 hover:bg-emerald-50 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Mở bài học {current.lessonId} →</span>
                </button>
              ) : (
                <span />
              )}

              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white text-xs sm:text-sm font-bold cursor-pointer"
              >
                <span>Tình huống tiếp theo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
