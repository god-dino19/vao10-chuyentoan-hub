import { useState } from 'react';
import { Eye, EyeOff, RotateCcw, Sparkles, CheckCircle2, HelpCircle } from 'lucide-react';

export default function RhetoricMatrix({ data }) {
  const [quizMode, setQuizMode] = useState(false);
  const [revealedIds, setRevealedIds] = useState({});
  const [activeGroup, setActiveGroup] = useState('all');

  if (!data || !Array.isArray(data.items) || data.items.length === 0) return null;

  const groups = ['all', ...Array.from(new Set(data.items.map((item) => item.group).filter(Boolean)))];

  const filteredItems =
    activeGroup === 'all'
      ? data.items
      : data.items.filter((item) => item.group === activeGroup);

  const toggleReveal = (id) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleToggleQuizMode = () => {
    setQuizMode((prev) => {
      const next = !prev;
      if (next) {
        setRevealedIds({});
      }
      return next;
    });
  };

  const revealAll = () => {
    const next = {};
    filteredItems.forEach((item) => {
      next[item.id] = true;
    });
    setRevealedIds(next);
  };

  const hideAll = () => {
    setRevealedIds({});
  };

  return (
    <section className="card-hub p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-[#BE123C] dark:text-rose-300 text-xs font-extrabold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Bảng &amp; Thẻ lật Biện pháp tu từ chuẩn điểm</span>
          </div>
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
            {data.title || 'Ma trận 3 bước phân tích Biện pháp tu từ'}
          </h2>
          {data.subtitle && (
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              {data.subtitle}
            </p>
          )}
        </div>

        {/* Mode Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleToggleQuizMode}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
              quizMode
                ? 'bg-[#BE123C] text-white border-[#BE123C] shadow-xs'
                : 'bg-white dark:bg-[#0B1311] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-[#1E322C] hover:border-rose-300'
            }`}
          >
            {quizMode ? <EyeOff className="w-3.5 h-3.5" /> : <HelpCircle className="w-3.5 h-3.5" />}
            <span>{quizMode ? 'Đang bật: Tự kiểm tra trí nhớ' : 'Bật chế độ ẩn tác dụng để tự ôn'}</span>
          </button>

          {quizMode && (
            <>
              <button
                type="button"
                onClick={revealAll}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-emerald-50 dark:bg-emerald-950/40 text-[#065F46] dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Lật hết</span>
              </button>
              <button
                type="button"
                onClick={hideAll}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Úp hết</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Group Filter Pills */}
      {groups.length > 2 && (
        <div className="flex flex-wrap items-center gap-2">
          {groups.map((grp) => {
            const active = activeGroup === grp;
            return (
              <button
                key={grp}
                type="button"
                onClick={() => setActiveGroup(grp)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-slate-900 dark:bg-emerald-600 text-white border-slate-900 dark:border-emerald-600'
                    : 'bg-slate-50 dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1E322C] hover:bg-slate-100'
                }`}
              >
                {grp === 'all' ? `Tất cả (${data.items.length})` : grp}
              </button>
            );
          })}
        </div>
      )}

      {/* Column Legend */}
      <div className="hidden md:grid md:grid-cols-12 gap-3 px-4 py-2.5 rounded-xl bg-slate-100/90 dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-400">
        <div className="col-span-3">1. Biện pháp &amp; Dấu hiệu nhận diện</div>
        <div className="col-span-4">2. Tác dụng Nghệ thuật (Bước 2 – 0,25đ)</div>
        <div className="col-span-5">3. Tác dụng Nội dung &amp; Thái độ (Bước 3 – 0,5đ)</div>
      </div>

      {/* Cards / Rows */}
      <div className="space-y-3">
        {filteredItems.map((item, idx) => {
          const isRevealed = !quizMode || !!revealedIds[item.id];
          return (
            <div
              key={item.id || idx}
              className="rounded-2xl border border-slate-200 dark:border-[#1E322C] bg-white dark:bg-[#0F1B17] p-4 transition-all hover:border-rose-300 dark:hover:border-rose-800"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                {/* Col 1: Name & Sign */}
                <div className="md:col-span-3 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#BE123C] dark:text-rose-300">
                      <span className="w-5 h-5 rounded-md bg-rose-100 dark:bg-rose-950/70 text-[#BE123C] dark:text-rose-300 text-[11px] font-mono font-extrabold inline-flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span>{item.name}</span>
                    </span>
                    {item.group && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#0B1311] text-slate-500 dark:text-slate-400">
                        {item.group}
                      </span>
                    )}
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    <strong className="text-slate-800 dark:text-slate-100">Dấu hiệu:</strong>{' '}
                    {item.sign}
                  </p>
                </div>

                {/* Col 2 & 3: Effects (toggleable in quizMode) */}
                {isRevealed ? (
                  <>
                    <div className="md:col-span-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/50 p-3 space-y-1">
                      <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706] dark:text-amber-300">
                        Nghệ thuật (Hình thức / Nhịp điệu)
                      </div>
                      <p className="text-xs sm:text-[13px] leading-relaxed text-slate-800 dark:text-slate-200">
                        {item.artEffect}
                      </p>
                    </div>

                    <div className="md:col-span-5 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/80 dark:border-emerald-900/50 p-3 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#065F46] dark:text-emerald-300">
                          Nội dung &amp; Thái độ tác giả
                        </span>
                        {quizMode && (
                          <button
                            type="button"
                            onClick={() => toggleReveal(item.id)}
                            className="text-[11px] font-bold text-slate-500 hover:text-slate-800 dark:text-slate-400 cursor-pointer"
                          >
                            Úp lại
                          </button>
                        )}
                      </div>
                      <p className="text-xs sm:text-[13px] leading-relaxed text-slate-800 dark:text-slate-200">
                        {item.contentEffect}
                      </p>
                      {item.example && (
                        <div className="pt-1.5 border-t border-emerald-200/70 dark:border-emerald-800/50 text-xs text-slate-600 dark:text-slate-300">
                          <span className="font-bold text-[#065F46] dark:text-emerald-300">VD: </span>
                          <span className="italic">{item.example}</span>
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  <div className="md:col-span-9">
                    <button
                      type="button"
                      onClick={() => toggleReveal(item.id)}
                      className="w-full rounded-xl border-2 border-dashed border-rose-200 dark:border-rose-900/60 bg-rose-50/40 dark:bg-rose-950/15 hover:bg-rose-50 dark:hover:bg-rose-950/30 p-5 text-center transition-colors cursor-pointer space-y-1.5"
                    >
                      <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#BE123C] dark:text-rose-300">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Tự nhẩm Bước 2 (Nghệ thuật) &amp; Bước 3 (Nội dung) rồi bấm để lật đáp án</span>
                      </div>
                      {item.example && (
                        <div className="text-xs text-slate-500 dark:text-slate-400 italic">
                          Gợi ý ngữ liệu: {item.example}
                        </div>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
