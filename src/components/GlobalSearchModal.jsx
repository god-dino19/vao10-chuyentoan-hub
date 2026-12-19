import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  FlaskConical,
  Search,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import { CURRICULUM } from '../data/curriculum';
import { TOPIC_GUIDES } from '../data/topicGuides';
import { LAB_CATALOG, formatLatexExpression, normalizeVietnamese } from '../utils/studyEngine';
import MathMarkdown from './MathMarkdown';

export default function GlobalSearchModal({
  isOpen,
  onClose,
  mistakes = [],
  onOpenLesson,
  onOpenLab,
  onOpenMistakes,
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    const t = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => window.clearTimeout(t);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose?.();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const normQuery = useMemo(() => normalizeVietnamese(query), [query]);

  const results = useMemo(() => {
    if (!normQuery) {
      return {
        topics: CURRICULUM.slice(0, 6),
        labs: LAB_CATALOG,
        formulas: Object.values(TOPIC_GUIDES).slice(0, 4).map((g) => ({
          topicId: g.topicId,
          lemma: g.keyLemmas[0] || g.intuition15s,
          title: CURRICULUM.find((c) => c.id === g.topicId)?.title || g.topicId,
        })),
        mistakes: mistakes.slice(0, 3),
      };
    }

    const topics = CURRICULUM.filter((item) => {
      const guide = TOPIC_GUIDES[item.id];
      const hay = normalizeVietnamese(
        `${item.id} ${item.title} ${item.subject} ${item.group || ''} ${guide?.intuition15s || ''} ${(guide?.triggers || []).join(' ')}`
      );
      return hay.includes(normQuery);
    }).slice(0, 10);

    const labs = LAB_CATALOG.filter((lab) => {
      const hay = normalizeVietnamese(
        `${lab.id} ${lab.shortTitle} ${lab.title} ${lab.tagline15s} ${lab.presets.map((p) => `${p.label} ${p.summary}`).join(' ')}`
      );
      return hay.includes(normQuery);
    });

    const formulas = [];
    for (const guide of Object.values(TOPIC_GUIDES)) {
      for (const lemma of guide.keyLemmas || []) {
        if (normalizeVietnamese(lemma).includes(normQuery)) {
          formulas.push({
            topicId: guide.topicId,
            lemma,
            title: CURRICULUM.find((c) => c.id === guide.topicId)?.title || guide.topicId,
          });
          if (formulas.length >= 6) break;
        }
      }
      if (formulas.length >= 6) break;
    }

    const matchedMistakes = (mistakes || [])
      .filter((m) =>
        normalizeVietnamese(`${m.problemName || ''} ${m.errorType || ''} ${m.lessonLearned || m.takeaway || ''}`).includes(
          normQuery
        )
      )
      .slice(0, 5);

    return { topics, labs, formulas, mistakes: matchedMistakes };
  }, [normQuery, mistakes]);

  if (!isOpen) return null;

  const totalFound =
    results.topics.length +
    results.labs.length +
    results.formulas.length +
    results.mistakes.length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Tìm kiếm nhanh toàn hệ thống"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 pt-12 sm:pt-20 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Row */}
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
          <Search className="h-5 w-5 shrink-0 text-[var(--brand)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm không dấu: vi-et, am-gm, euler, dirichlet, can thuc, so-10..."
            className="w-full bg-transparent text-sm sm:text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Xóa từ khóa"
              className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-1 font-mono text-[11px] font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            ESC
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[70vh] overflow-y-auto p-4 space-y-5">
          {totalFound === 0 ? (
            <div className="py-10 text-center text-sm text-[var(--text-muted)]">
              Không tìm thấy chuyên đề, công thức hay Lab nào khớp với &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <>
              {results.topics.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)]">
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Chuyên đề ({results.topics.length})</span>
                  </div>
                  <div className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)]">
                    {results.topics.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => {
                          onOpenLesson?.(t.id);
                          onClose?.();
                        }}
                        className="flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left hover:bg-[var(--bg-subtle)] transition-colors"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[var(--text-primary)] truncate">
                            {t.title}
                          </div>
                          <div className="text-xs text-[var(--text-muted)]">
                            {t.id} · {t.subject} · {t.difficulty}
                          </div>
                        </div>
                        <span className="shrink-0 text-xs font-semibold text-[var(--brand)]">
                          Mở →
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.labs.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)]">
                    <FlaskConical className="h-3.5 w-3.5" />
                    <span>Phòng thí nghiệm tương tác ({results.labs.length})</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {results.labs.map((lab) => (
                      <button
                        key={lab.id}
                        type="button"
                        onClick={() => {
                          onOpenLab?.(lab.id, lab.presets[0]?.id);
                          onClose?.();
                        }}
                        className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]/50 p-3 text-left hover:border-[var(--brand)] transition-colors"
                      >
                        <div className="text-xs font-bold text-[var(--brand)]">
                          {lab.shortTitle}
                        </div>
                        <div className="text-xs text-[var(--text-secondary)] line-clamp-1 mt-0.5">
                          {lab.title}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.formulas.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Công thức &amp; Bổ đề trọng tâm</span>
                  </div>
                  <div className="space-y-1.5">
                    {results.formulas.map((f, idx) => (
                      <button
                        key={`${f.topicId}-${idx}`}
                        type="button"
                        onClick={() => {
                          onOpenLesson?.(f.topicId);
                          onClose?.();
                        }}
                        className="flex w-full items-center justify-between gap-3 rounded-xl border border-[var(--border)] px-3.5 py-2 text-left hover:bg-[var(--bg-subtle)]"
                      >
                        <div className="min-w-0 flex-1 overflow-x-auto">
                          <div className="text-xs font-medium text-[var(--text-primary)]">
                            <MathMarkdown content={formatLatexExpression(f.lemma, false)} inline />
                          </div>
                          <div className="text-[11px] text-[var(--text-muted)] truncate">
                            {f.topicId} · {f.title}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.mistakes.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)]">
                    <ShieldAlert className="h-3.5 w-3.5" />
                    <span>Sổ tay lỗi sai ({results.mistakes.length})</span>
                  </div>
                  <div className="space-y-1.5">
                    {results.mistakes.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => {
                          onOpenMistakes?.();
                          onClose?.();
                        }}
                        className="flex w-full items-center justify-between gap-3 rounded-xl border border-[var(--border)] px-3.5 py-2 text-left hover:bg-[var(--bg-subtle)]"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-[var(--text-primary)] truncate">
                            {m.problemName}
                          </div>
                          <div className="text-[11px] text-[var(--text-muted)] truncate">
                            {m.errorType} · {m.lessonLearned || m.takeaway}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
