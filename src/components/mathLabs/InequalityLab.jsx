import React, { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, RotateCcw, Sparkles, Target } from 'lucide-react';
import MathMarkdown from '../MathMarkdown';
import { evaluateInequalityForm } from '../../utils/labMath';

const FORMS = [
  { id: 'amgm2', label: 'AM-GM 2 số', presetId: 'cauchy-co-ban' },
  { id: 'amgm-trap', label: 'Bẫy điểm rơi a ≥ 2', presetId: 'diem-roi-bay' },
  { id: 'bunyakovsky2', label: 'Bunyakovsky 2 cặp', presetId: 'bunyakovsky-so-hn' },
  { id: 'sq3', label: 'a²+b²+c² ≥ ab+bc+ca', presetId: 'ba-bien-khtn' },
  { id: 'amgm3', label: 'AM-GM 3 số', presetId: '' },
  { id: 'schwarz-frac', label: '1/a + 1/b ≥ 4/(a+b)', presetId: '' },
];

const PRESET_MAP = {
  'cauchy-co-ban': { form: 'amgm2', a: 4, b: 1, c: 2, x: 2, y: 3, split: true },
  'diem-roi-bay': { form: 'amgm-trap', a: 2, b: 2, c: 2, x: 2, y: 3, split: false },
  'bunyakovsky-so-hn': { form: 'bunyakovsky2', a: 3, b: 4, c: 2, x: 2, y: 1, split: true },
  'ba-bien-khtn': { form: 'sq3', a: 3, b: 1, c: 2, x: 2, y: 3, split: true },
};

const fmt = (v, d = 3) => (Number.isFinite(v) ? Number(v.toFixed(d)).toString() : '—');

export default function InequalityLab({ initialPresetId }) {
  const [formId, setFormId] = useState('amgm2');
  const [a, setA] = useState(4);
  const [b, setB] = useState(1);
  const [c, setC] = useState(2);
  const [x, setX] = useState(2);
  const [y, setY] = useState(3);
  const [useSplit, setUseSplit] = useState(true);

  useEffect(() => {
    if (initialPresetId && PRESET_MAP[initialPresetId]) {
      const p = PRESET_MAP[initialPresetId];
      setFormId(p.form);
      setA(p.a);
      setB(p.b);
      setC(p.c);
      setX(p.x);
      setY(p.y);
      setUseSplit(p.split);
    }
  }, [initialPresetId]);

  const applyForm = (id) => {
    setFormId(id);
    if (id === 'amgm2') {
      setA(4);
      setB(1);
    } else if (id === 'amgm-trap') {
      setA(2);
      setUseSplit(false);
    } else if (id === 'bunyakovsky2') {
      setA(3);
      setB(4);
      setX(2);
      setY(1);
    } else if (id === 'sq3' || id === 'amgm3') {
      setA(3);
      setB(1);
      setC(2);
    } else if (id === 'schwarz-frac') {
      setA(1);
      setB(3);
    }
  };

  const snapToEquality = () => {
    if (formId === 'amgm2' || formId === 'schwarz-frac') {
      const mid = Math.max(0.5, Number(((Math.max(0.5, a) + Math.max(0.5, b)) / 2).toFixed(1)));
      setA(mid);
      setB(mid);
    } else if (formId === 'amgm-trap') {
      setUseSplit(true);
      setA(2);
    } else if (formId === 'bunyakovsky2') {
      setA(x);
      setB(y);
    } else if (formId === 'sq3' || formId === 'amgm3') {
      const val = Math.max(1, Number(a.toFixed(1)));
      setA(val);
      setB(val);
      setC(val);
    }
  };

  const res = useMemo(
    () => evaluateInequalityForm(formId, { a, b, c, x, y }, useSplit),
    [formId, a, b, c, x, y, useSplit]
  );

  const maxBar = Math.max(1, Math.abs(res.lhs || 0), Math.abs(res.rhs || 0)) * 1.15;
  const lhsPct = Number.isFinite(res.lhs) ? Math.min(100, Math.max(4, (Math.max(0, res.lhs) / maxBar) * 100)) : 0;
  const rhsPct = Number.isFinite(res.rhs) ? Math.min(100, Math.max(4, (Math.max(0, res.rhs) / maxBar) * 100)) : 0;

  return (
    <div className="space-y-4">
      {/* Form Selector */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {FORMS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => applyForm(f.id)}
              className={`rounded-lg border-[1.5px] px-3 py-1.5 text-xs font-bold transition-all ${
                formId === f.id
                  ? 'border-[#111110] bg-[var(--volt)] text-[#111110] shadow-[0_2px_0_#111110] dark:shadow-[0_2px_0_#000000]'
                  : 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-ink)] hover:text-[var(--text-primary)]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={snapToEquality}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--mastery-mastered)] bg-[color-mix(in_srgb,var(--mastery-mastered)_12%,var(--bg-surface))] px-2.5 py-1.5 text-xs font-semibold text-[var(--mastery-mastered)]"
          >
            <Target className="h-3.5 w-3.5" /> Chạm đúng dấu "="
          </button>
          <button
            type="button"
            onClick={() => applyForm(formId)}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
      </div>

      {/* Warning or Equality Banner */}
      {res.domainWarning ? (
        <div className="rounded-xl border border-rose-500 bg-rose-500/10 px-4 py-3 text-sm font-medium text-rose-700 dark:text-rose-300">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <p>{res.domainWarning}</p>
          </div>
        </div>
      ) : (
        <div
          className={`rounded-xl border px-4 py-3 text-sm font-medium transition ${
            res.isEquality
              ? 'border-[var(--mastery-mastered)] bg-[color-mix(in_srgb,var(--mastery-mastered)_14%,var(--bg-surface))] text-[var(--text-primary)]'
              : 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
          }`}
        >
          <div className="flex items-start gap-2.5">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand)]" />
            <div>
              {res.isEquality && (
                <span className="mr-2 inline-block rounded bg-[var(--mastery-mastered)] px-2 py-0.5 text-xs font-bold text-white dark:text-[#0E0E0D]">
                  Chạm đúng dấu = !
                </span>
              )}
              <span>{res.narrator}</span>
            </div>
          </div>
        </div>
      )}

      {/* Split Panel */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Visual Balance Bar Chart + Identity Proof */}
        <div className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-4 lg:col-span-7">
          {formId === 'amgm-trap' && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--khtn-border)] bg-[var(--khtn-soft)] p-3 text-xs">
              <span className="font-semibold text-[var(--khtn)]">
                Bài toán: Tìm GTNN của P = a + 1/a với điều kiện a ≥ 2
              </span>
              <button
                type="button"
                onClick={() => setUseSplit((v) => !v)}
                className={`rounded-md px-3 py-1 font-bold transition ${
                  useSplit
                    ? 'bg-[var(--mastery-mastered)] text-white dark:text-[#0E0E0D]'
                    : 'bg-[var(--brand)] text-[var(--brand-on)]'
                }`}
              >
                {useSplit ? 'Đang bật: Tách điểm rơi a = 2 ✓' : 'Bật kỹ thuật: Tách điểm rơi a = 2'}
              </button>
            </div>
          )}

          {/* Side-by-side VT vs VP Columns */}
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="flex flex-col items-center rounded-xl border border-[var(--border)] bg-[var(--bg-page)] p-4">
              <div className="text-xs font-semibold text-[var(--text-muted)]">VẾ TRÁI (VT)</div>
              <div className="mt-0.5 font-mono text-xs font-bold text-[var(--text-primary)]">{res.lhsLabel}</div>
              <div className="mt-3 flex h-40 w-24 items-end justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] p-2">
                <div
                  className="w-full rounded-sm transition-all duration-200"
                  style={{
                    height: `${lhsPct}%`,
                    backgroundColor: res.isEquality ? 'var(--mastery-mastered)' : 'var(--svg-curve-primary)',
                  }}
                />
              </div>
              <div className="mt-2 font-mono text-xl font-extrabold text-[var(--text-primary)]">
                {fmt(res.lhs)}
              </div>
            </div>

            <div className="flex flex-col items-center rounded-xl border border-[var(--border)] bg-[var(--bg-page)] p-4">
              <div className="text-xs font-semibold text-[var(--text-muted)]">VẾ PHẢI (VP)</div>
              <div className="mt-0.5 font-mono text-xs font-bold text-[var(--text-primary)]">{res.rhsLabel}</div>
              <div className="mt-3 flex h-40 w-24 items-end justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] p-2">
                <div
                  className="w-full rounded-sm transition-all duration-200"
                  style={{
                    height: `${rhsPct}%`,
                    backgroundColor: res.isEquality ? 'var(--mastery-mastered)' : 'var(--svg-curve-accent)',
                  }}
                />
              </div>
              <div className="mt-2 font-mono text-xl font-extrabold text-[var(--text-primary)]">
                {fmt(res.rhs)}
              </div>
            </div>
          </div>

          {/* Live Algebraic Proof Box */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-3.5 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Chứng minh bản chất (Phần dư bình phương)
              </span>
              <span className="font-mono font-bold text-[var(--mastery-mastered)]">
                VT − VP = {fmt(res.diff, 4)}
              </span>
            </div>
            <div className="overflow-x-auto text-sm">
              <MathMarkdown content={`$$${res.identityProofTex}$$`} />
            </div>
            <div className="rounded-lg bg-[var(--bg-surface)] px-3 py-2 font-mono text-xs text-[var(--text-primary)]">
              Thay số thật: {res.substitutedIdentity}
            </div>
            <div className="text-xs text-[var(--text-secondary)]">
              <strong className="text-[var(--text-primary)]">Điều kiện dấu &quot;=&quot;:</strong> {res.equalityCondition}
            </div>
          </div>
        </div>

        {/* Sliders */}
        <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-4 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[var(--text-primary)]">Kéo biến số kiểm chứng</h3>
            {(formId === 'amgm2' || formId === 'schwarz-frac') && (
              <button
                type="button"
                onClick={() => setA(-1)}
                className="rounded border border-rose-400/50 bg-rose-500/10 px-2 py-0.5 text-[11px] font-semibold text-rose-600 dark:text-rose-400"
              >
                Thử bẫy a âm
              </button>
            )}
          </div>

          {[
            {
              key: 'a',
              show: true,
              label: formId === 'amgm-trap' ? 'Biến a (Đề cho a ≥ 2)' : 'Biến a',
              val: a,
              set: setA,
              min: formId === 'amgm-trap' ? 0.5 : -3,
              max: 6,
              step: 0.25,
            },
            {
              key: 'b',
              show: formId !== 'amgm-trap',
              label: 'Biến b',
              val: b,
              set: setB,
              min: -3,
              max: 6,
              step: 0.25,
            },
            {
              key: 'c',
              show: formId === 'sq3' || formId === 'amgm3',
              label: 'Biến c',
              val: c,
              set: setC,
              min: formId === 'amgm3' ? -1 : -3,
              max: 6,
              step: 0.25,
            },
            {
              key: 'x',
              show: formId === 'bunyakovsky2',
              label: 'Biến x',
              val: x,
              set: setX,
              min: -4,
              max: 5,
              step: 0.5,
            },
            {
              key: 'y',
              show: formId === 'bunyakovsky2',
              label: 'Biến y',
              val: y,
              set: setY,
              min: -4,
              max: 5,
              step: 0.5,
            },
          ]
            .filter((s) => s.show)
            .map((s) => (
              <div key={s.key} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[var(--text-secondary)]">{s.label}</span>
                  <span className="font-mono font-bold text-[var(--brand)]">{fmt(s.val, 2)}</span>
                </div>
                <input
                  type="range"
                  min={s.min}
                  max={s.max}
                  step={s.step}
                  value={s.val}
                  onChange={(e) => s.set(parseFloat(e.target.value))}
                  className="w-full accent-[var(--brand)]"
                />
              </div>
            ))}

          <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-page)] p-3 text-xs leading-relaxed text-[var(--text-secondary)]">
            <p className="font-bold text-[var(--text-primary)]">Mẹo kiểm điểm rơi trong phòng thi:</p>
            <p className="mt-1">
              Mọi BĐT lớp 9 đều quy về tổng bình phương không âm. Sau khi đánh giá xong, luôn thay ngược điểm rơi
              vào <strong>TỪNG dấu &quot;≥&quot;</strong> — nếu chỉ một bước không chạm dấu &quot;=&quot;, kết luận cực trị lập tức sai!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
