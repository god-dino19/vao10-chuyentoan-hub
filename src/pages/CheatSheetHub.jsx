import { useMemo, useState } from 'react';
import { BookOpenCheck, Filter, Search, Sparkles, X } from 'lucide-react';
import { CHEAT_SHEET_TABS } from '../data/cheatSheets';
import MathMarkdown from '../components/MathMarkdown';

const ACCENT_STYLES = {
  sky: {
    pillActive: 'bg-[#0284C7] text-white border-[#0284C7]',
    badge: 'bg-sky-50 text-[#0284C7] border-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800',
    borderTop: 'border-t-4 border-t-[#0284C7]',
  },
  emerald: {
    pillActive: 'bg-[#059669] text-white border-[#059669]',
    badge:
      'bg-emerald-50 text-[#059669] border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800',
    borderTop: 'border-t-4 border-t-[#059669]',
  },
  primary: {
    pillActive: 'bg-[#065F46] text-white border-[#065F46]',
    badge:
      'bg-emerald-50 text-[#065F46] border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800',
    borderTop: 'border-t-4 border-t-[#065F46]',
  },
  rose: {
    pillActive: 'bg-[#BE123C] text-white border-[#BE123C]',
    badge: 'bg-rose-50 text-[#BE123C] border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800',
    borderTop: 'border-t-4 border-t-[#BE123C]',
  },
};

export default function CheatSheetHub() {
  const [activeTabId, setActiveTabId] = useState('all');
  const [query, setQuery] = useState('');

  const normalizedQuery = query.trim().toLowerCase();

  const visibleSections = useMemo(() => {
    const tabs =
      activeTabId === 'all'
        ? CHEAT_SHEET_TABS
        : CHEAT_SHEET_TABS.filter((t) => t.id === activeTabId);

    return tabs
      .map((tab) => {
        const filteredRows = normalizedQuery
          ? tab.rows.filter((r) =>
              `${r.col1} ${r.col2} ${r.col3}`.toLowerCase().includes(normalizedQuery)
            )
          : tab.rows;
        return { ...tab, rows: filteredRows };
      })
      .filter((tab) => tab.rows.length > 0 || !normalizedQuery);
  }, [activeTabId, normalizedQuery]);

  const totalMatches = useMemo(
    () => visibleSections.reduce((sum, s) => sum + s.rows.length, 0),
    [visibleSections]
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="card-hub-elevated p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#065F46] text-white flex items-center justify-center shadow-xs shrink-0">
              <BookOpenCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#065F46] dark:text-emerald-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Sổ tay Tra cứu nhanh &amp; Mẹo phòng thi</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                4 Bảng Chiến Thuật Chốt Điểm Vào 10
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-3xl">
                Tra cứu nhanh dấu hiệu nhận diện, mẹo bấm Casio fx-880BTG / fx-580VN X, mẹo kẻ đúng 1 đường phụ và từ khóa bắt buộc ghi theo barem chấm thi.
              </p>
            </div>
          </div>

          <div className="font-mono text-xs font-bold px-3 py-1.5 rounded-xl bg-[#F6F7F4] dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] text-slate-700 dark:text-slate-300 tabular-nums">
            Đang hiển thị: {totalMatches} mục
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-2 border-t border-slate-200/80 dark:border-[#1E322C]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400 mr-1">
              <Filter className="w-3.5 h-3.5" />
              <span>Chuyên mục:</span>
            </span>
            <button
              type="button"
              onClick={() => setActiveTabId('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                activeTabId === 'all'
                  ? 'bg-slate-900 text-white border-slate-900 dark:bg-emerald-500 dark:text-slate-950 dark:border-emerald-500'
                  : 'bg-white dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1E322C] hover:border-slate-400'
              }`}
            >
              Tất cả (4 bảng)
            </button>
            {CHEAT_SHEET_TABS.map((tab) => {
              const style = ACCENT_STYLES[tab.accent] || ACCENT_STYLES.primary;
              const isActive = activeTabId === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTabId(tab.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                    isActive
                      ? style.pillActive
                      : 'bg-white dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1E322C] hover:border-slate-400'
                  }`}
                >
                  {tab.shortTitle}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm từ khóa: Casio, Viète, Menelaus, Kí..."
              className="w-full pl-9 pr-8 py-2 rounded-xl text-xs sm:text-sm bg-[#F6F7F4] dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-[#065F46]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                aria-label="Xóa tìm kiếm"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Tables */}
      {visibleSections.length === 0 ? (
        <div className="card-hub p-8 text-center space-y-2">
          <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
            Không tìm thấy mục nào khớp với từ khóa &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveTabId('all');
            }}
            className="px-4 py-2 rounded-xl bg-[#065F46] text-white text-xs font-bold cursor-pointer"
          >
            Xem lại toàn bộ 4 bảng
          </button>
        </div>
      ) : (
        visibleSections.map((section) => {
          const style = ACCENT_STYLES[section.accent] || ACCENT_STYLES.primary;
          return (
            <section
              key={section.id}
              className={`card-hub overflow-hidden ${style.borderTop}`}
            >
              <div className="p-5 border-b border-slate-200 dark:border-[#1E322C] flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-[#111C19]">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                      {section.title}
                    </h2>
                    <span
                      className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${style.badge}`}
                    >
                      {section.badge}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {section.description}
                  </p>
                </div>
                <span className="font-mono text-xs font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                  {section.rows.length} dòng
                </span>
              </div>

              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#F6F7F4] dark:bg-[#0B1311] border-b border-slate-200 dark:border-[#1E322C]">
                      {section.columns.map((col, idx) => (
                        <th
                          key={idx}
                          className="px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300 w-1/3"
                        >
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/80 dark:divide-[#1E322C]">
                    {section.rows.map((row) => (
                      <tr
                        key={row.id}
                        className="hover:bg-[#F6F7F4]/70 dark:hover:bg-[#0B1311]/50 transition-colors align-top"
                      >
                        <td className="px-4 py-3.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                          <MathMarkdown content={row.col1} />
                        </td>
                        <td className="px-4 py-3.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                          <MathMarkdown content={row.col2} />
                        </td>
                        <td className="px-4 py-3.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                          <MathMarkdown content={row.col3} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card Stack */}
              <div className="md:hidden divide-y divide-slate-200 dark:divide-[#1E322C]">
                {section.rows.map((row) => (
                  <div key={row.id} className="p-4 space-y-3">
                    <div>
                      <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">
                        {section.columns[0]}
                      </div>
                      <div className="text-sm text-slate-900 dark:text-white">
                        <MathMarkdown content={row.col1} />
                      </div>
                    </div>
                    <div className="rounded-xl bg-[#F6F7F4] dark:bg-[#0B1311] p-3">
                      <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#0284C7] dark:text-sky-400 mb-1">
                        {section.columns[1]}
                      </div>
                      <div className="text-xs text-slate-700 dark:text-slate-300">
                        <MathMarkdown content={row.col2} />
                      </div>
                    </div>
                    <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/70 dark:border-amber-900/50 p-3">
                      <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706] dark:text-amber-400 mb-1">
                        {section.columns[2]}
                      </div>
                      <div className="text-xs text-slate-700 dark:text-slate-300">
                        <MathMarkdown content={row.col3} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })
      )}
    </div>
  );
}
