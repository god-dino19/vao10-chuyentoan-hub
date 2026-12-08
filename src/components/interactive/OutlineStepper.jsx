import { useState } from 'react';
import { ChevronRight, Lightbulb, ListOrdered, Quote } from 'lucide-react';

export default function OutlineStepper({ data }) {
  const [variantIdx, setVariantIdx] = useState(0);
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  if (!data) return null;

  const variants = Array.isArray(data.variants) && data.variants.length > 0
    ? data.variants
    : [{ id: 'default', label: data.title || 'Dàn ý chuẩn', steps: data.steps || [] }];

  const currentVariant = variants[variantIdx] || variants[0];
  const steps = currentVariant.steps || [];
  const activeStep = steps[activeStepIdx] || steps[0];

  if (steps.length === 0) return null;

  const handleSelectVariant = (idx) => {
    setVariantIdx(idx);
    setActiveStepIdx(0);
  };

  return (
    <section className="card-hub p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-[#065F46] dark:text-emerald-300 text-xs font-extrabold">
            <ListOrdered className="w-3.5 h-3.5" />
            <span>Dàn ý tương tác từng bước</span>
          </div>
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
            {data.title || 'Dàn ý chuẩn từng câu / từng đoạn'}
          </h2>
          {data.subtitle && (
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              {data.subtitle}
            </p>
          )}
        </div>

        {variants.length > 1 && (
          <div className="flex flex-wrap items-center gap-2">
            {variants.map((v, idx) => (
              <button
                key={v.id || idx}
                type="button"
                onClick={() => handleSelectVariant(idx)}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
                  idx === variantIdx
                    ? 'bg-[#065F46] text-white border-[#065F46] shadow-xs'
                    : 'bg-slate-50 dark:bg-[#0B1311] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-[#1E322C] hover:border-emerald-300'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Stepper Layout: Left step list + Right detail panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Stepper List */}
        <div className="lg:col-span-5 space-y-2">
          {steps.map((step, idx) => {
            const isActive = idx === activeStepIdx;
            return (
              <button
                key={step.id || idx}
                type="button"
                onClick={() => setActiveStepIdx(idx)}
                className={`w-full text-left rounded-xl p-3 border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                  isActive
                    ? 'bg-[#065F46] text-white border-[#065F46] shadow-sm'
                    : 'bg-slate-50/80 dark:bg-[#0B1311] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-[#1E322C] hover:border-emerald-300'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-7 h-7 rounded-lg font-mono text-xs font-extrabold inline-flex items-center justify-center shrink-0 ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-white dark:bg-[#13221D] text-[#065F46] dark:text-emerald-300 border border-slate-200 dark:border-[#1E322C]'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-extrabold truncate">
                      {step.stepLabel}
                    </div>
                    <div
                      className={`text-[11px] truncate ${
                        isActive ? 'text-emerald-100' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {step.role}
                    </div>
                  </div>
                </div>
                <ChevronRight
                  className={`w-4 h-4 shrink-0 ${isActive ? 'text-amber-300' : 'text-slate-400'}`}
                />
              </button>
            );
          })}
        </div>

        {/* Active Step Detail Card */}
        {activeStep && (
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-[#1E322C] bg-[#F6F7F4] dark:bg-[#0B1311] p-5 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#065F46] text-white text-xs font-extrabold">
                  <span>{activeStep.stepLabel}</span>
                </span>
                {activeStep.sentenceCount && (
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                    Khuyến nghị: {activeStep.sentenceCount}
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  {activeStep.role}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {activeStep.task}
                </p>
              </div>

              {activeStep.tip && (
                <div className="rounded-xl border border-l-4 border-amber-200 border-l-[#D97706] bg-amber-50/75 dark:bg-amber-950/25 dark:border-amber-900/60 p-3.5 space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#D97706] dark:text-amber-300">
                    <Lightbulb className="w-3.5 h-3.5" />
                    <span>Mẹo viết trúng điểm giám khảo</span>
                  </div>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-slate-800 dark:text-slate-200">
                    {activeStep.tip}
                  </p>
                </div>
              )}

              {activeStep.sample && (
                <div className="rounded-xl border border-l-4 border-emerald-200 border-l-[#065F46] bg-white dark:bg-[#0F1B17] dark:border-emerald-900/60 p-3.5 space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#065F46] dark:text-emerald-300">
                    <Quote className="w-3.5 h-3.5" />
                    <span>Câu / Đoạn mẫu minh họa thực tế</span>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-800 dark:text-slate-200 italic">
                    &ldquo;{activeStep.sample}&rdquo;
                  </p>
                </div>
              )}
            </div>

            {/* Step Prev / Next Controls */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-[#1E322C]">
              <button
                type="button"
                disabled={activeStepIdx === 0}
                onClick={() => setActiveStepIdx((i) => Math.max(0, i - 1))}
                className="px-3 py-1.5 rounded-lg text-xs font-bold border border-slate-200 dark:border-[#1E322C] bg-white dark:bg-[#13221D] text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                ← Bước trước
              </button>
              <span className="font-mono text-xs font-bold text-slate-500 dark:text-slate-400">
                Bước {activeStepIdx + 1} / {steps.length}
              </span>
              <button
                type="button"
                disabled={activeStepIdx === steps.length - 1}
                onClick={() => setActiveStepIdx((i) => Math.min(steps.length - 1, i + 1))}
                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-900 dark:bg-emerald-600 text-white disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                Bước tiếp →
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
