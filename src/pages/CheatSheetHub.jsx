import { useEffect, useMemo, useState } from 'react';
import {
  BookMarked,
  BookOpenCheck,
  Calculator,
  ChevronDown,
  ChevronUp,
  Search,
  Settings as SettingsIcon,
  ShieldAlert,
  X,
  Zap,
} from 'lucide-react';
import { CHEAT_SHEET_TABS } from '../data/cheatSheets';
import { KHTN_EIGHT_LEMMAS } from '../data/mockExamsStrategy';
import { normalizeVietnamese } from '../utils/studyEngine';
import MathMarkdown from '../components/MathMarkdown';
import Reflex45sDrill from '../components/Reflex45sDrill';
import MistakeLog from './MistakeLog';
import Settings from './Settings';

const CASIO_COMPARE_ROWS = [
  {
    feature: 'Giải Phương trình / Hệ PT (Eqn)',
    fx580: '`MENU` → `9` (Equation) → `1` (HPT) / `2` (PT bậc 2–4)',
    fx880: '`HOME` → `Equation` → `Simul Equation` / `Polynomial`',
  },
  {
    feature: 'Lập bảng giá trị `TABLE` f(x) soi điểm rơi',
    fx580: '`MENU` → `8` (Table) → nhập `f(x)`, chọn `Start / End / Step`',
    fx880: '`HOME` → `Table` → `Define f(x)` → `Table Range`',
  },
  {
    feature: 'Thử nghiệm `CALC` / Dò nghiệm `SOLVE`',
    fx580: 'Nhập biểu thức → bấm `CALC` (thử số) hoặc `SHIFT` + `CALC` (`SOLVE`)',
    fx880: 'Dùng phím `TOOLS` hoặc `SOLVE` trong màn hình `Calculate`',
  },
  {
    feature: 'Phân tích thừa số nguyên tố (`FACT`)',
    fx580: 'Nhập số → `=` → `SHIFT` + `° ′ ″` (`FACT`)',
    fx880: 'Nhập số → `EXE` → `FORMAT` → `Prime Factor`',
  },
  {
    feature: 'Kiểm tra phép chia có dư (`÷R`)',
    fx580: 'Nhập `a` → `ALPHA` + `÷` (`÷R`) → nhập `b` → `=`',
    fx880: '`CATALOG` → `Numeric Calc` → `Remainder` (hoặc `÷R`)',
  },
  {
    feature: 'Thống kê ghép nhóm (Trung bình, Tần số)',
    fx580: '`MENU` → `6` (Statistics) → `1` (1-Variable) → bật `Frequency`',
    fx880: '`HOME` → `Statistics` → `1-Variable` → `TOOLS` → `Frequency On`',
  },
];

const SUBTABS = [
  { id: 'formulas', label: 'Bảng tra cứu & Casio', Icon: BookOpenCheck },
  { id: 'reflex45s', label: 'Phản xạ 45s', Icon: Zap },
  { id: 'mistakes', label: 'Sổ tay lỗi sai', Icon: BookMarked },
  { id: 'settings', label: 'Sao lưu & Cài đặt', Icon: SettingsIcon },
];

export default function CheatSheetHub({
  initialSubtab = 'formulas',
  mistakes = [],
  onAddMistake,
  onDeleteMistake,
  onOpenLesson,
  settingsProps = {},
}) {
  const [subtab, setSubtab] = useState(initialSubtab || 'formulas');
  const [activeSheetId, setActiveSheetId] = useState('all');
  const [query, setQuery] = useState('');
  const [openLemmas, setOpenLemmas] = useState({});

  useEffect(() => {
    if (initialSubtab) setSubtab(initialSubtab);
  }, [initialSubtab]);

  const normQuery = useMemo(() => normalizeVietnamese(query), [query]);

  const visibleSections = useMemo(() => {
    const tabs =
      activeSheetId === 'all'
        ? CHEAT_SHEET_TABS
        : CHEAT_SHEET_TABS.filter((t) => t.id === activeSheetId);

    return tabs
      .map((tab) => {
        const filteredRows = normQuery
          ? tab.rows.filter((r) =>
              normalizeVietnamese(`${r.col1} ${r.col2} ${r.col3}`).includes(normQuery)
            )
          : tab.rows;
        return { ...tab, rows: filteredRows };
      })
      .filter((tab) => tab.rows.length > 0 || !normQuery);
  }, [activeSheetId, normQuery]);

  const totalMatches = useMemo(
    () => visibleSections.reduce((sum, s) => sum + s.rows.length, 0),
    [visibleSections]
  );

  return (
    <div className="space-y-6">
      {/* Unified Lookup Hub Header & Sub-tab Switcher */}
      <section className="studio-card-featured overflow-hidden">
        <div aria-hidden="true" className="h-1 w-full bg-[var(--volt)]" />
        <div className="p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <h1 className="font-display text-xl sm:text-2xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)]">
                Trung tâm <span className="highlighter-swipe">Tra cứu</span> &amp; Rèn phản xạ
              </h1>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-0.5">
                Bảng công thức &amp; Casio, luyện phản xạ mở bài 45 giây, sổ tay lỗi sai và sao lưu dữ liệu.
              </p>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Mục con trong Tra cứu"
            className="flex items-center gap-1.5 overflow-x-auto border-t border-[var(--border)] pt-3"
          >
            {SUBTABS.map((t) => {
              const Icon = t.Icon;
              const active = subtab === t.id;
              return (
                <button
                  key={t.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSubtab(t.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-all ${
                    active
                      ? 'bg-[var(--volt)] text-[#111110] border-[1.5px] border-[#111110] shadow-[0_2px_0_#111110] dark:shadow-[0_2px_0_#000000]'
                      : 'border-[1.5px] border-transparent bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{t.label}</span>
                  {t.id === 'mistakes' && mistakes.length > 0 && (
                    <span className="font-mono text-[11px] tabular-nums opacity-85">
                      ({mistakes.length})
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SUBTAB 1: FORMULAS & CASIO */}
      {subtab === 'formulas' && (
        <div className="space-y-6">
          {/* Filter + Search */}
          <section className="notebook-surface p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setActiveSheetId('all')}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  activeSheetId === 'all'
                    ? 'bg-[var(--brand)] text-[var(--brand-on)]'
                    : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                Tất cả (4 bảng)
              </button>
              {CHEAT_SHEET_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveSheetId(tab.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    activeSheetId === tab.id
                      ? 'bg-[var(--brand)] text-[var(--brand-on)]'
                      : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {tab.shortTitle}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <div className="relative flex-1 lg:w-72">
                <Search className="h-4 w-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Tìm không dấu: casio, vi-et, menelaus..."
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] pl-9 pr-8 py-2 text-xs sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:bg-[var(--bg-surface)] focus:border-[var(--brand)] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Xóa từ khóa"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums shrink-0">
                {totalMatches} mục
              </span>
            </div>
          </section>

          {visibleSections.length === 0 ? (
            <div className="notebook-surface p-8 text-center space-y-3">
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                Không tìm thấy mục nào khớp với &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveSheetId('all');
                }}
                className="rounded-lg bg-[var(--brand)] px-4 py-2 text-xs font-semibold text-[var(--brand-on)]"
              >
                Xem toàn bộ 4 bảng
              </button>
            </div>
          ) : (
            visibleSections.map((section) => (
              <section key={section.id} className="notebook-surface overflow-hidden">
                <div className="border-b border-[var(--border)] p-5 flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                      {section.title}
                    </h2>
                    <p className="text-xs text-[var(--text-muted)] mt-0.5">
                      {section.description}
                    </p>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                    {section.rows.length} dòng
                  </span>
                </div>

                {/* Desktop Table */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[var(--bg-subtle)] border-b border-[var(--border)]">
                        {section.columns.map((col, idx) => (
                          <th
                            key={idx}
                            className="px-4 py-3 text-xs font-bold text-[var(--text-primary)] w-1/3"
                          >
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border)]">
                      {section.rows.map((row) => (
                        <tr key={row.id} className="align-top hover:bg-[var(--bg-subtle)]/40">
                          <td className="px-4 py-3.5 text-xs sm:text-sm">
                            <MathMarkdown content={row.col1} />
                          </td>
                          <td className="px-4 py-3.5 text-xs sm:text-sm">
                            <MathMarkdown content={row.col2} />
                          </td>
                          <td className="px-4 py-3.5 text-xs sm:text-sm">
                            <MathMarkdown content={row.col3} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Cards */}
                <div className="md:hidden divide-y divide-[var(--border)]">
                  {section.rows.map((row) => (
                    <div key={row.id} className="p-4 space-y-2.5">
                      <div>
                        <div className="text-[11px] font-bold text-[var(--brand)] mb-0.5">
                          {section.columns[0]}
                        </div>
                        <MathMarkdown content={row.col1} />
                      </div>
                      <div className="rounded-lg bg-[var(--bg-subtle)] p-3">
                        <div className="text-[11px] font-bold text-[var(--text-primary)] mb-0.5">
                          {section.columns[1]}
                        </div>
                        <MathMarkdown content={row.col2} />
                      </div>
                      <div className="rounded-lg border border-[var(--khtn-border)] bg-[var(--khtn-soft)] p-3">
                        <div className="text-[11px] font-bold text-[var(--khtn)] mb-0.5">
                          {section.columns[2]}
                        </div>
                        <MathMarkdown content={row.col3} />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))
          )}

          {/* 8 Bổ đề ngoài SGK kèm chứng minh mẫu */}
          <section className="notebook-surface p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-[var(--khtn)]" />
              <div>
                <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                  8 Bổ đề ngoài SGK (Chứng minh phụ mẫu 4–6 dòng cho KHTN)
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Hội đồng chấm thi Chuyên KHTN yêu cầu chứng minh phụ trước khi áp dụng.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {KHTN_EIGHT_LEMMAS.map((lemma) => {
                const isOpen = Boolean(openLemmas[lemma.id]);
                return (
                  <div
                    key={lemma.id}
                    className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-mono text-[11px] font-bold text-[var(--brand)]">
                          {lemma.tag}
                        </div>
                        <h3 className="text-sm font-bold text-[var(--text-primary)] mt-0.5">
                          {lemma.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenLemmas((prev) => ({ ...prev, [lemma.id]: !prev[lemma.id] }))
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-semibold text-[var(--brand)] shrink-0"
                      >
                        {isOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                        <span>{isOpen ? 'Ẩn CM' : 'Xem CM'}</span>
                      </button>
                    </div>
                    <div className="text-xs">
                      <MathMarkdown content={lemma.statement} />
                    </div>
                    {isOpen && (
                      <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] p-3 text-xs">
                        <div className="font-bold text-[var(--mastery-mastered)] mb-1">
                          Chứng minh mẫu phòng thi
                        </div>
                        <MathMarkdown content={lemma.proof} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Casio fx-580VN X <-> fx-880BTG */}
          <section className="notebook-surface overflow-hidden">
            <div className="border-b border-[var(--border)] px-5 py-4 flex items-center gap-2.5">
              <Calculator className="h-5 w-5 text-[var(--brand)]" />
              <div>
                <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                  Bảng đối chiếu phím bấm Casio fx-580VN X ↔ fx-880BTG
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Kiểm chứng nghiệm, chia dư, phân tích thừa số và bảng giá trị TABLE.
                </p>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[var(--bg-subtle)] border-b border-[var(--border)]">
                    <th className="px-4 py-3 font-bold text-[var(--text-primary)]">Tác vụ</th>
                    <th className="px-4 py-3 font-bold text-[var(--brand)]">Casio fx-580VN X</th>
                    <th className="px-4 py-3 font-bold text-[var(--khtn)]">Casio fx-880BTG</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {CASIO_COMPARE_ROWS.map((row, idx) => (
                    <tr key={idx} className="hover:bg-[var(--bg-subtle)]/40">
                      <td className="px-4 py-3 font-semibold text-[var(--text-primary)]">
                        {row.feature}
                      </td>
                      <td className="px-4 py-3">
                        <MathMarkdown content={row.fx580} />
                      </td>
                      <td className="px-4 py-3">
                        <MathMarkdown content={row.fx880} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* SUBTAB 2: PHẢN XẠ MỞ BÀI 45s */}
      {subtab === 'reflex45s' && <Reflex45sDrill onOpenLesson={onOpenLesson} />}

      {/* SUBTAB 3: SỔ TAY LỖI SAI */}
      {subtab === 'mistakes' && (
        <MistakeLog
          mistakes={mistakes}
          onAddMistake={onAddMistake}
          onDeleteMistake={onDeleteMistake}
        />
      )}

      {/* SUBTAB 4: SAO LƯU & CÀI ĐẶT */}
      {subtab === 'settings' && <Settings {...settingsProps} />}
    </div>
  );
}
