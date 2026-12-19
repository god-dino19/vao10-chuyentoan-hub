import { useMemo, useState } from 'react';
import {
  AlertOctagon,
  BookMarked,
  Calendar,
  PlusCircle,
  Trash2,
} from 'lucide-react';
import MathMarkdown from '../components/MathMarkdown';
import { MATH_MISTAKE_TAGS } from '../utils/studyEngine';

function getItemProblem(item) {
  return item.problemName || item.title || item.problem || 'Bài tập chưa đặt tên';
}

function getItemErrorType(item) {
  return item.errorType || item.type || item.category || MATH_MISTAKE_TAGS[0];
}

function getItemTakeaway(item) {
  return item.takeaway || item.lessonLearned || item.lesson || item.note || '';
}

function formatDate(dateStr) {
  if (!dateStr) return null;
  try {
    const d = new Date(dateStr);
    if (Number.isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

export default function MistakeLog({ mistakes = [], onAddMistake, onDeleteMistake }) {
  const [problemName, setProblemName] = useState('');
  const [errorType, setErrorType] = useState(MATH_MISTAKE_TAGS[0]);
  const [takeaway, setTakeaway] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('ALL');

  const safeMistakes = useMemo(
    () => (Array.isArray(mistakes) ? mistakes : []),
    [mistakes]
  );

  // Include both standard 6 Math tags and any legacy tags preserved from previous user data
  const allFilterTags = useMemo(() => {
    const set = new Set(MATH_MISTAKE_TAGS);
    for (const item of safeMistakes) {
      set.add(getItemErrorType(item));
    }
    return Array.from(set);
  }, [safeMistakes]);

  const countsByType = useMemo(() => {
    const counts = {};
    for (const item of safeMistakes) {
      const t = getItemErrorType(item);
      counts[t] = (counts[t] || 0) + 1;
    }
    return counts;
  }, [safeMistakes]);

  const filteredMistakes = useMemo(() => {
    if (selectedFilter === 'ALL') return safeMistakes;
    return safeMistakes.filter((item) => getItemErrorType(item) === selectedFilter);
  }, [safeMistakes, selectedFilter]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!problemName.trim() || !takeaway.trim()) return;

    onAddMistake?.({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      problemName: problemName.trim(),
      errorType,
      lessonLearned: takeaway.trim(),
      createdAt: new Date().toISOString(),
    });

    setProblemName('');
    setTakeaway('');
  };

  return (
    <div className="space-y-6">
      {/* Add Form */}
      <section className="notebook-surface p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AlertOctagon className="h-5 w-5 text-[var(--brand)]" />
            <h2 className="text-base font-bold text-[var(--text-primary)]">
              Ghi chép bẫy mất điểm mới
            </h2>
          </div>
          <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
            Tổng đã lưu: {safeMistakes.length} lỗi
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="mistake-problem-name"
                className="block text-xs font-semibold text-[var(--text-secondary)]"
              >
                Bài toán / Câu đề thi
              </label>
              <input
                id="mistake-problem-name"
                type="text"
                required
                value={problemName}
                onChange={(e) => setProblemName(e.target.value)}
                placeholder="VD: Câu II.3 Sở HN — Rút gọn căn quên loại x = 1"
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:bg-[var(--bg-surface)] focus:border-[var(--brand)] focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="mistake-error-type"
                className="block text-xs font-semibold text-[var(--text-secondary)]"
              >
                Nhóm lỗi tự chấm
              </label>
              <select
                id="mistake-error-type"
                value={errorType}
                onChange={(e) => setErrorType(e.target.value)}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] focus:bg-[var(--bg-surface)] focus:border-[var(--brand)] focus:outline-none"
              >
                {MATH_MISTAKE_TAGS.map((tag) => (
                  <option key={tag} value={tag}>
                    {tag}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="mistake-takeaway"
              className="block text-xs font-semibold text-[var(--text-secondary)]"
            >
              Vì sao mất điểm &amp; Lần sau kiểm tra gì? (Hỗ trợ $LaTeX$)
            </label>
            <textarea
              id="mistake-takeaway"
              rows={3}
              required
              value={takeaway}
              onChange={(e) => setTakeaway(e.target.value)}
              placeholder="VD: Khi dùng AM-GM phải kiểm tra a > 0 và chỉ rõ dấu '=' xảy ra khi a = b = 2."
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-3.5 text-sm leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:bg-[var(--bg-surface)] focus:border-[var(--brand)] focus:outline-none"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--brand)] hover:bg-[var(--brand-hover)] px-5 py-2.5 text-sm font-semibold text-[var(--brand-on)] transition-colors"
            >
              <PlusCircle className="h-4 w-4" />
              <span>Lưu vào Sổ tay</span>
            </button>
          </div>
        </form>
      </section>

      {/* Filter Bar */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedFilter('ALL')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              selectedFilter === 'ALL'
                ? 'bg-[var(--brand)] text-[var(--brand-on)]'
                : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            Tất cả ({safeMistakes.length})
          </button>

          {allFilterTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedFilter(tag)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                selectedFilter === tag
                  ? 'bg-[var(--brand)] text-[var(--brand-on)]'
                  : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {tag} ({countsByType[tag] || 0})
            </button>
          ))}
        </div>

        {/* Entries */}
        {filteredMistakes.length === 0 ? (
          <div className="notebook-surface border-dashed p-10 text-center space-y-2">
            <BookMarked className="mx-auto h-7 w-7 text-[var(--text-muted)]" />
            <p className="text-sm font-semibold text-[var(--text-primary)]">
              {safeMistakes.length === 0
                ? 'Chưa có lỗi sai nào được ghi lại.'
                : 'Không có lỗi sai nào thuộc nhóm này.'}
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              Hãy thêm lỗi sai đầu tiên hoặc đẩy thẳng các ý thiếu từ Phòng Luyện đề.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredMistakes.map((item, idx) => {
              const type = getItemErrorType(item);
              const formattedDate = formatDate(item.createdAt || item.date);

              return (
                <article key={item.id ?? idx} className="notebook-surface p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                        <span className="font-semibold text-[var(--mastery-review)]">{type}</span>
                        {item.lessonId && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono font-semibold text-[var(--brand)]">
                              {item.lessonId}
                            </span>
                          </>
                        )}
                        {formattedDate && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {formattedDate}
                            </span>
                          </>
                        )}
                      </div>

                      <h3 className="text-[15px] font-bold text-[var(--text-primary)]">
                        {getItemProblem(item)}
                      </h3>

                      <div className="text-sm">
                        <MathMarkdown content={getItemTakeaway(item)} />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onDeleteMistake?.(item.id)}
                      title="Xóa ghi chép này"
                      aria-label={`Xóa lỗi ${getItemProblem(item)}`}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--danger)] hover:text-[var(--danger)]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
