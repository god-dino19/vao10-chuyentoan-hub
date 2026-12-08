import { useState } from 'react';
import { Check, Copy, FileText, Sparkles } from 'lucide-react';

function HighlightedTemplate({ text }) {
  if (!text) return null;
  const parts = text.split(/(\[[^\]]+\])/g);
  return (
    <p className="text-sm sm:text-[15px] leading-7 text-slate-800 dark:text-slate-100 whitespace-pre-line">
      {parts.map((part, idx) => {
        if (part.startsWith('[') && part.endsWith(']')) {
          return (
            <span
              key={idx}
              className="inline-block mx-0.5 px-2 py-0.5 rounded-lg bg-amber-100 dark:bg-amber-900/60 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-700 font-semibold text-xs sm:text-[13px] align-baseline"
            >
              {part}
            </span>
          );
        }
        return <span key={idx}>{part}</span>;
      })}
    </p>
  );
}

export default function TemplateBuilder({ data }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedKey, setCopiedKey] = useState(null);

  if (!data || !Array.isArray(data.templates) || data.templates.length === 0) return null;

  const current = data.templates[activeIndex] || data.templates[0];

  const handleCopy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  return (
    <section className="card-hub p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="space-y-1">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sky-50 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-800 text-[#0284C7] dark:text-sky-300 text-xs font-extrabold">
          <FileText className="w-3.5 h-3.5" />
          <span>Khung Mở bài – Kết bài Lắp ghép [...]</span>
        </div>
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
          {data.title || 'Bộ khung Mở bài – Kết bài đa năng lắp ghép 1 chạm'}
        </h2>
        {data.subtitle && (
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {data.subtitle}
          </p>
        )}
      </div>

      {/* Template Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {data.templates.map((tpl, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={tpl.id || idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold border transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#065F46] text-white border-[#065F46] shadow-xs'
                  : 'bg-slate-50 dark:bg-[#0B1311] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-[#1E322C] hover:border-emerald-300'
              }`}
            >
              {tpl.label}
            </button>
          );
        })}
      </div>

      {/* Active Template Content */}
      <div className="space-y-4">
        {/* Opening Block */}
        <div className="rounded-2xl border border-slate-200 dark:border-[#1E322C] bg-[#F6F7F4] dark:bg-[#0B1311] p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#065F46] dark:text-emerald-300">
                {current.openTitle || 'Công thức Mở đoạn / Mở bài'}
              </span>
              {current.openMeta && (
                <span className="ml-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  ({current.openMeta})
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => handleCopy(current.openTemplate, `${current.id}-open`)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#13221D] border border-slate-200 dark:border-[#1E322C] hover:border-emerald-400 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
            >
              {copiedKey === `${current.id}-open` ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-600">Đã copy khung Mở!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy khung Mở</span>
                </>
              )}
            </button>
          </div>
          <HighlightedTemplate text={current.openTemplate} />
        </div>

        {/* Closing Block */}
        <div className="rounded-2xl border border-slate-200 dark:border-[#1E322C] bg-[#F6F7F4] dark:bg-[#0B1311] p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#BE123C] dark:text-rose-300">
                {current.closeTitle || 'Công thức Kết đoạn / Kết bài'}
              </span>
              {current.closeMeta && (
                <span className="ml-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  ({current.closeMeta})
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => handleCopy(current.closeTemplate, `${current.id}-close`)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#13221D] border border-slate-200 dark:border-[#1E322C] hover:border-rose-400 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
            >
              {copiedKey === `${current.id}-close` ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-600">Đã copy khung Kết!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy khung Kết</span>
                </>
              )}
            </button>
          </div>
          <HighlightedTemplate text={current.closeTemplate} />
        </div>

        {/* Copy Both Button */}
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() =>
              handleCopy(
                `${current.openTitle || 'MỞ'}:\n${current.openTemplate}\n\n${current.closeTitle || 'KẾT'}:\n${current.closeTemplate}`,
                `${current.id}-both`
              )
            }
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs font-extrabold transition-colors cursor-pointer"
          >
            {copiedKey === `${current.id}-both` ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-300" />
                <span>Đã copy trọn bộ Mở &amp; Kết!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy trọn bộ khung Mở + Kết mẫu này</span>
              </>
            )}
          </button>
        </div>

        {/* Real-world Application Example */}
        {current.application && (
          <div className="rounded-2xl border border-l-4 border-emerald-200 border-l-[#065F46] bg-emerald-50/50 dark:bg-emerald-950/20 dark:border-emerald-900/60 p-4 sm:p-5 space-y-2.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#065F46] dark:text-emerald-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{current.application.title}</span>
            </div>
            <div className="space-y-2 text-xs sm:text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              <p>
                <strong className="text-[#065F46] dark:text-emerald-300">Mở thực tế: </strong>
                {current.application.openSample}
              </p>
              <p>
                <strong className="text-[#BE123C] dark:text-rose-300">Kết thực tế: </strong>
                {current.application.closeSample}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
