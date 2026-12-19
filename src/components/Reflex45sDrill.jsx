import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Eye,
  Lightbulb,
  RotateCcw,
  ShieldAlert,
  Shuffle,
  XCircle,
  Zap,
} from 'lucide-react';
import { CURRICULUM } from '../data/curriculum';
import { TOPIC_GUIDES } from '../data/topicGuides';
import { REFLEX_STATS_KEY } from '../hooks/useProgress';
import MathMarkdown from './MathMarkdown';

function loadReflexStats() {
  if (typeof window === 'undefined') {
    return { answered: 0, correct: 0, streak: 0, bestStreak: 0 };
  }
  try {
    const raw = window.localStorage.getItem(REFLEX_STATS_KEY);
    if (!raw) return { answered: 0, correct: 0, streak: 0, bestStreak: 0 };
    const parsed = JSON.parse(raw);
    return {
      answered: Number(parsed.answered) || 0,
      correct: Number(parsed.correct) || 0,
      streak: Number(parsed.streak) || 0,
      bestStreak: Number(parsed.bestStreak) || 0,
    };
  } catch {
    return { answered: 0, correct: 0, streak: 0, bestStreak: 0 };
  }
}

function buildReflexDeck(trackFilter) {
  const guides = Object.values(TOPIC_GUIDES).filter((g) => {
    if (trackFilter === 'all') return true;
    if (trackFilter === 'so_hn') return g.targetTrack === 'so_hn' || g.targetTrack === 'both';
    if (trackFilter === 'khtn') return g.targetTrack === 'khtn' || g.targetTrack === 'both';
    return true;
  });

  return guides.map((g, i) => {
    const meta = CURRICULUM.find((c) => c.id === g.topicId);
    const prompt =
      g.practiceHints?.[0]?.problem ||
      g.workedExample?.problem ||
      `Gặp dấu hiệu: ${g.triggers?.[0] || ''}`;
    const correctCue = g.triggers?.[0] || g.keyLemmas?.[0] || g.intuition15s;

    // Pick 3 real distractor cues from other topics deterministically
    const distractors = [];
    for (let step = 1; step < guides.length && distractors.length < 3; step += 1) {
      const other = guides[(i + step * 7) % guides.length];
      if (other.topicId !== g.topicId && other.triggers?.[0]) {
        const cue = other.triggers[0];
        if (cue !== correctCue && !distractors.includes(cue)) {
          distractors.push(cue);
        }
      }
    }

    const rawOptions = [correctCue, ...distractors];
    const rot = i % rawOptions.length;
    const options = [...rawOptions.slice(rot), ...rawOptions.slice(0, rot)];
    const correctIndex = options.indexOf(correctCue);

    return {
      topicId: g.topicId,
      title: meta?.title || g.topicId,
      subject: meta?.subject || '',
      targetTrack: g.targetTrack,
      prompt,
      options,
      correctIndex,
      guide: g,
    };
  });
}

export default function Reflex45sDrill({ onOpenLesson }) {
  const [trackFilter, setTrackFilter] = useState('all');
  const [seedOffset, setSeedOffset] = useState(0);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [timerOn, setTimerOn] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(45);
  const [stats, setStats] = useState(loadReflexStats);

  const deck = useMemo(() => {
    const base = buildReflexDeck(trackFilter);
    if (seedOffset === 0) return base;
    const shift = seedOffset % Math.max(1, base.length);
    return [...base.slice(shift), ...base.slice(0, shift)];
  }, [trackFilter, seedOffset]);

  const current = deck[idx % Math.max(1, deck.length)];

  useEffect(() => {
    try {
      window.localStorage.setItem(REFLEX_STATS_KEY, JSON.stringify(stats));
    } catch {
      // ignore
    }
  }, [stats]);

  useEffect(() => {
    if (!timerOn || revealed) return undefined;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerOn, revealed, idx, trackFilter]);

  const handleChoose = (optIdx) => {
    if (revealed || !current) return;
    setSelected(optIdx);
    setRevealed(true);
    const ok = optIdx === current.correctIndex;
    setStats((prev) => {
      const nextStreak = ok ? prev.streak + 1 : 0;
      return {
        answered: prev.answered + 1,
        correct: prev.correct + (ok ? 1 : 0),
        streak: nextStreak,
        bestStreak: Math.max(prev.bestStreak, nextStreak),
      };
    });
  };

  const handleRevealOnly = () => {
    if (revealed) return;
    setRevealed(true);
  };

  const goNext = () => {
    setIdx((prev) => (prev + 1) % Math.max(1, deck.length));
    setSelected(null);
    setRevealed(false);
    setSecondsLeft(45);
  };

  const handleShuffle = () => {
    setSeedOffset((s) => s + 11);
    setIdx(0);
    setSelected(null);
    setRevealed(false);
    setSecondsLeft(45);
  };

  const accuracy =
    stats.answered > 0 ? Math.round((stats.correct / stats.answered) * 100) : 0;

  if (!current) {
    return (
      <div className="notebook-surface p-6 text-sm text-[var(--text-muted)]">
        Đang tải ngân hàng đề phản xạ...
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Control Strip */}
      <section className="notebook-surface p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
              <Zap className="h-5 w-5 text-[var(--brand)]" />
              <span>Luyện phản xạ mở bài 45 giây</span>
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-0.5">
              Ẩn tên chuyên đề &amp; lời giải. Đọc đề trong 45 giây, chốt dấu hiệu mở bài trước khi lật thẻ đáp án.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <label className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1.5 font-medium text-[var(--text-primary)] cursor-pointer">
              <input
                type="checkbox"
                checked={timerOn}
                onChange={(e) => {
                  setTimerOn(e.target.checked);
                  setSecondsLeft(45);
                }}
                className="accent-[var(--brand)]"
              />
              <span>Đồng hồ 45s</span>
            </label>

            {timerOn && (
              <div
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono font-bold tabular-nums ${
                  secondsLeft <= 10 && !revealed
                    ? 'border-[var(--danger-border)] bg-[var(--danger-soft)] text-[var(--danger)]'
                    : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                }`}
              >
                <Clock className="h-3.5 w-3.5" />
                <span>{String(secondsLeft).padStart(2, '0')}s</span>
              </div>
            )}

            <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1.5 font-mono font-semibold tabular-nums text-[var(--text-primary)]">
              Đúng {stats.correct}/{stats.answered} ({accuracy}%) · Chuỗi {stats.streak}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
          <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-1">
            {[
              { id: 'all', label: 'Cả 84 chuyên đề' },
              { id: 'so_hn', label: 'Sở HN' },
              { id: 'khtn', label: 'Chuyên KHTN' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setTrackFilter(f.id);
                  setIdx(0);
                  setSelected(null);
                  setRevealed(false);
                  setSecondsLeft(45);
                }}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  trackFilter === f.id
                    ? 'bg-[var(--bg-surface)] text-[var(--brand)] shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span>Trộn đề khác</span>
            </button>
            <button
              type="button"
              onClick={() => setStats({ answered: 0, correct: 0, streak: 0, bestStreak: 0 })}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              title="Đặt lại thống kê phản xạ"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset điểm</span>
            </button>
          </div>
        </div>
      </section>

      {/* Active Prompt Card */}
      <section className="notebook-surface p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
          <span className="font-mono font-semibold tabular-nums">
            Câu {(idx % deck.length) + 1} / {deck.length}
          </span>
          <span>
            {revealed
              ? `${current.topicId} · ${current.subject} — ${current.title}`
              : 'Tên chuyên đề đang ẩn — hãy đọc cấu trúc đề để chọn hướng mở'}
          </span>
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 sm:p-5">
          <MathMarkdown content={current.prompt} />
        </div>

        {/* Opening Cue Options */}
        <div className="space-y-2.5">
          <div className="text-xs font-semibold text-[var(--text-muted)]">
            Chọn phản xạ mở bài chính xác nhất:
          </div>
          {current.options.map((opt, oIdx) => {
            const isPicked = selected === oIdx;
            const isRight = oIdx === current.correctIndex;
            let stateStyle =
              'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--brand)]';
            if (revealed) {
              if (isRight) {
                stateStyle =
                  'border-[var(--mastery-mastered)] bg-[var(--mastery-mastered-soft)] text-[var(--text-primary)]';
              } else if (isPicked && !isRight) {
                stateStyle =
                  'border-[var(--danger)] bg-[var(--danger-soft)] text-[var(--text-primary)]';
              } else {
                stateStyle = 'border-[var(--border)] bg-[var(--bg-subtle)]/40 opacity-65';
              }
            }

            return (
              <button
                key={oIdx}
                type="button"
                disabled={revealed}
                onClick={() => handleChoose(oIdx)}
                className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-xs sm:text-sm transition-colors ${stateStyle}`}
              >
                <span className="font-mono font-bold text-[var(--brand)] shrink-0 mt-0.5">
                  {String.fromCharCode(65 + oIdx)}.
                </span>
                <div className="flex-1 min-w-0">
                  <MathMarkdown content={opt} inline />
                </div>
                {revealed && isRight && (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--mastery-mastered)] mt-0.5" />
                )}
                {revealed && isPicked && !isRight && (
                  <XCircle className="h-4 w-4 shrink-0 text-[var(--danger)] mt-0.5" />
                )}
              </button>
            );
          })}
        </div>

        {!revealed && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleRevealOnly}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Tôi đã tự nhẩm — Lật thẻ đáp án</span>
            </button>
          </div>
        )}

        {/* Reveal Panel: intuition15s + keyLemmas + rubricTraps */}
        {revealed && (
          <div className="space-y-4 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)]/70 p-4 sm:p-5">
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--brand)]">
                <Lightbulb className="h-4 w-4" />
                <span>Hiểu bản chất trong 15 giây ({current.topicId})</span>
              </div>
              <div className="text-sm text-[var(--text-primary)]">
                <MathMarkdown content={current.guide.intuition15s} />
              </div>
            </div>

            {current.guide.keyLemmas?.length > 0 && (
              <div className="space-y-1.5 border-t border-[var(--border)] pt-3">
                <div className="text-xs font-bold text-[var(--text-primary)]">
                  Công thức / Bổ đề chốt hạ:
                </div>
                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-[var(--text-secondary)]">
                  {current.guide.keyLemmas.slice(0, 3).map((lemma, i) => (
                    <li key={i}>
                      <MathMarkdown content={lemma} inline />
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {current.guide.rubricTraps?.length > 0 && (
              <div className="space-y-1.5 border-t border-[var(--border)] pt-3">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--mastery-review)]">
                  <ShieldAlert className="h-4 w-4" />
                  <span>Bẫy barem hay mất 0,25–0,5đ:</span>
                </div>
                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-[var(--text-secondary)]">
                  {current.guide.rubricTraps.slice(0, 2).map((trap, i) => (
                    <li key={i}>
                      <MathMarkdown content={trap} inline />
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
              <button
                type="button"
                onClick={() => onOpenLesson?.(current.topicId)}
                className="text-xs font-semibold text-[var(--brand)] hover:underline"
              >
                Mở chuyên đề {current.topicId} →
              </button>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] hover:bg-[var(--brand-hover)] px-4 py-2 text-xs sm:text-sm font-semibold text-[var(--brand-on)]"
              >
                <span>Câu tiếp theo</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
