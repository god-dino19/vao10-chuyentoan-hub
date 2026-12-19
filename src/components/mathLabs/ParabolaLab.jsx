import React, { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, RotateCcw, Sparkles } from 'lucide-react';
import {
  analyzeParabolaLine,
  formatLineEq,
  formatParabolaEq,
  formatQuadraticEq,
} from '../../utils/labMath';

const PRESET_CONFIGS = {
  'co-ban': { a: 1, m: 1, n: 2, label: 'Cơ bản: y = x² cắt y = x + 2' },
  'tiep-xuc': { a: 1, m: 2, n: -1, label: 'Tiếp xúc (Δ = 0): y = x² & y = 2x − 1' },
  'bay-vo-nghiem': { a: 1, m: 1, n: -2, label: 'Bẫy Δ < 0: y = x² & y = x − 2' },
  'de-so-hn': { a: 1, m: 2, n: 3, label: 'Đề Sở HN: △OAB với x₁ < 0 < x₂' },
};

const fmt = (v, d = 2) => {
  if (v === null || v === undefined || !Number.isFinite(v)) return '—';
  const clean = Math.abs(v) < 1e-9 ? 0 : v;
  return Number(clean.toFixed(d)).toString();
};

export default function ParabolaLab({ initialPresetId }) {
  const [a, setA] = useState(1);
  const [m, setM] = useState(1);
  const [n, setN] = useState(2);
  const [activePreset, setActivePreset] = useState('co-ban');
  const [showArea, setShowArea] = useState(true);

  useEffect(() => {
    if (initialPresetId && PRESET_CONFIGS[initialPresetId]) {
      const cfg = PRESET_CONFIGS[initialPresetId];
      setA(cfg.a);
      setM(cfg.m);
      setN(cfg.n);
      setActivePreset(initialPresetId);
    }
  }, [initialPresetId]);

  const applyPreset = (id) => {
    const cfg = PRESET_CONFIGS[id];
    if (!cfg) return;
    setA(cfg.a);
    setM(cfg.m);
    setN(cfg.n);
    setActivePreset(id);
  };

  const analysis = useMemo(() => analyzeParabolaLine(a, m, n), [a, m, n]);

  // SVG Coordinate projection: x in [-6, 6], y in [-6, 10]
  const W = 520;
  const H = 400;
  const xMin = -6;
  const xMax = 6;
  const yMin = -6;
  const yMax = 10;
  const toSx = (x) => ((x - xMin) / (xMax - xMin)) * W;
  const toSy = (y) => ((yMax - y) / (yMax - yMin)) * H;

  const parabolaPath = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 140; i++) {
      const x = xMin + (i / 140) * (xMax - xMin);
      const y = a * x * x;
      if (y >= yMin - 3 && y <= yMax + 3) {
        pts.push(`${pts.length === 0 ? 'M' : 'L'} ${toSx(x).toFixed(1)} ${toSy(y).toFixed(1)}`);
      }
    }
    return pts.join(' ');
  }, [a]);

  const lineStart = { x: xMin, y: m * xMin + n };
  const lineEnd = { x: xMax, y: m * xMax + n };

  const statusTone =
    analysis.relation === 'two-intersections'
      ? 'border-[var(--mastery-mastered)] bg-[color-mix(in_srgb,var(--mastery-mastered)_10%,var(--bg-surface))] text-[var(--mastery-mastered)]'
      : analysis.relation === 'tangent'
        ? 'border-[var(--mastery-review)] bg-[color-mix(in_srgb,var(--mastery-review)_12%,var(--bg-surface))] text-[var(--mastery-review)]'
        : 'border-rose-500 bg-rose-500/10 text-rose-600 dark:text-rose-400';

  return (
    <div className="space-y-4">
      {/* Preset Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {Object.entries(PRESET_CONFIGS).map(([id, cfg]) => (
            <button
              key={id}
              type="button"
              onClick={() => applyPreset(id)}
              className={`rounded-lg border-[1.5px] px-3 py-1.5 text-xs font-bold transition-all ${
                activePreset === id
                  ? 'border-[#111110] bg-[var(--volt)] text-[#111110] shadow-[0_2px_0_#111110] dark:shadow-[0_2px_0_#000000]'
                  : 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-ink)] hover:text-[var(--text-primary)]'
              }`}
            >
              {cfg.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setA(a === 0 ? 1 : 0);
              setActivePreset('');
            }}
            className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
              a === 0
                ? 'border-rose-500 bg-rose-500 text-white'
                : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {a === 0 ? 'Khôi phục a = 1' : 'Thử bẫy a = 0'}
          </button>
          <button
            type="button"
            onClick={() => applyPreset('co-ban')}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
      </div>

      {/* Live Narrator */}
      <div className={`rounded-xl border px-4 py-3 text-sm leading-relaxed ${statusTone}`}>
        <div className="flex items-start gap-2.5">
          {analysis.relation === 'no-intersection' || analysis.isDegenerate ? (
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          ) : (
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0" />
          )}
          <p className="font-medium text-[var(--text-primary)]">{analysis.narrator}</p>
        </div>
      </div>

      {/* Main Split: SVG Canvas + Controls & Vi-et Breakdown */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-3 lg:col-span-7">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-mono font-semibold text-[var(--text-primary)]">
              (P): {formatParabolaEq(a)} &nbsp;|&nbsp; (d): {formatLineEq(m, n)}
            </span>
            <label className="inline-flex cursor-pointer items-center gap-1.5 text-[var(--text-secondary)]">
              <input
                type="checkbox"
                checked={showArea}
                onChange={(e) => setShowArea(e.target.checked)}
                className="accent-[var(--brand)]"
              />
              Tô vùng △OAB
            </label>
          </div>

          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="h-auto w-full rounded-lg border-[1.5px] border-[var(--border-ink)] bg-[var(--bg-surface)]"
            role="img"
            aria-label="Đồ thị Parabol y = ax² và đường thẳng y = mx + n"
          >
            {/* Grid */}
            {Array.from({ length: 13 }, (_, i) => xMin + i).map((gx) => (
              <line
                key={`gx-${gx}`}
                x1={toSx(gx)}
                y1={0}
                x2={toSx(gx)}
                y2={H}
                stroke="var(--border)"
                strokeWidth={gx === 0 ? 1.6 : 0.7}
              />
            ))}
            {Array.from({ length: 17 }, (_, i) => yMin + i).map((gy) => (
              <line
                key={`gy-${gy}`}
                x1={0}
                y1={toSy(gy)}
                x2={W}
                y2={toSy(gy)}
                stroke="var(--border)"
                strokeWidth={gy === 0 ? 1.6 : 0.7}
              />
            ))}

            {/* Axes Labels */}
            <text x={W - 14} y={toSy(0) - 6} fontSize="12" fontWeight="700" fill="var(--text-muted)">
              x
            </text>
            <text x={toSx(0) + 8} y={16} fontSize="12" fontWeight="700" fill="var(--text-muted)">
              y
            </text>
            {[-4, -2, 2, 4].map((tx) => (
              <text
                key={`lx-${tx}`}
                x={toSx(tx) - 5}
                y={toSy(0) + 14}
                fontSize="10"
                fill="var(--text-muted)"
              >
                {tx}
              </text>
            ))}
            {[-4, -2, 2, 4, 6, 8].map((ty) => (
              <text
                key={`ly-${ty}`}
                x={toSx(0) + 6}
                y={toSy(ty) + 3}
                fontSize="10"
                fill="var(--text-muted)"
              >
                {ty}
              </text>
            ))}

            {/* Shaded triangle OAB */}
            {showArea && analysis.intersections.length === 2 && (
              <polygon
                points={`${toSx(0)},${toSy(0)} ${toSx(analysis.intersections[0].x)},${toSy(
                  analysis.intersections[0].y
                )} ${toSx(analysis.intersections[1].x)},${toSy(analysis.intersections[1].y)}`}
                fill="var(--svg-area-fill)"
                fillOpacity="0.22"
                stroke="var(--svg-curve-accent)"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
            )}

            {/* Parabola (Light: Carbon Ink #111110 | Dark: Glowing Volt #C8F135) */}
            {parabolaPath && (
              <path
                d={parabolaPath}
                fill="none"
                stroke="var(--svg-curve-primary)"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            )}

            {/* Line (Light: Dark Olive-Lime #5F7E00 | Dark: Chalk White #F5F5F0) */}
            <line
              x1={toSx(lineStart.x)}
              y1={toSy(lineStart.y)}
              x2={toSx(lineEnd.x)}
              y2={toSy(lineEnd.y)}
              stroke="var(--svg-curve-accent)"
              strokeWidth="2.4"
            />

            {/* Y-intercept of line (0, n) */}
            {n >= yMin && n <= yMax && (
              <g>
                <circle
                  cx={toSx(0)}
                  cy={toSy(n)}
                  r="4.5"
                  fill="var(--svg-dot-fill)"
                  stroke="var(--svg-dot-stroke)"
                  strokeWidth="1.8"
                />
                <text x={toSx(0) + 8} y={toSy(n) + 4} fontSize="10.5" fontWeight="700" fill="var(--svg-curve-accent)">
                  I(0; {fmt(n)})
                </text>
              </g>
            )}

            {/* Intersections + Drop lines */}
            {analysis.intersections.map((pt, idx) => {
              const sx = toSx(pt.x);
              const sy = toSy(pt.y);
              const label = idx === 0 ? 'A' : 'B';
              return (
                <g key={label}>
                  <line
                    x1={sx}
                    y1={sy}
                    x2={sx}
                    y2={toSy(0)}
                    stroke="var(--mastery-mastered)"
                    strokeWidth="1.3"
                    strokeDasharray="3 3"
                  />
                  <circle
                    cx={sx}
                    cy={sy}
                    r="6"
                    fill="var(--svg-dot-fill)"
                    stroke="var(--svg-dot-stroke)"
                    strokeWidth="2.2"
                  />
                  <text
                    x={sx + (idx === 0 ? -42 : 8)}
                    y={sy - 8}
                    fontSize="11"
                    fontWeight="700"
                    fill="var(--text-primary)"
                  >
                    {label}({fmt(pt.x)}; {fmt(pt.y)})
                  </text>
                </g>
              );
            })}

            {/* Origin O */}
            <circle cx={toSx(0)} cy={toSy(0)} r="3.5" fill="var(--text-primary)" />
            <text x={toSx(0) - 14} y={toSy(0) + 14} fontSize="11" fontWeight="700" fill="var(--text-primary)">
              O
            </text>
          </svg>
        </div>

        {/* Sliders + Live Vi-et Card */}
        <div className="space-y-3 lg:col-span-5">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-4 space-y-3">
            <h3 className="text-sm font-bold text-[var(--text-primary)]">Chỉnh hệ số trực tiếp</h3>
            {[
              { label: 'Hệ số a (Parabol y = ax²)', val: a, set: setA, min: -2, max: 2, step: 0.25 },
              { label: 'Hệ số góc m (Đường thẳng y = mx + n)', val: m, set: setM, min: -5, max: 5, step: 0.5 },
              { label: 'Tung độ gốc n', val: n, set: setN, min: -5, max: 6, step: 0.5 },
            ].map((ctrl) => (
              <div key={ctrl.label} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[var(--text-secondary)]">{ctrl.label}</span>
                  <span className="font-mono font-bold text-[var(--brand)]">{fmt(ctrl.val)}</span>
                </div>
                <input
                  type="range"
                  min={ctrl.min}
                  max={ctrl.max}
                  step={ctrl.step}
                  value={ctrl.val}
                  onChange={(e) => {
                    ctrl.set(parseFloat(e.target.value));
                    setActivePreset('');
                  }}
                  className="w-full accent-[var(--brand)]"
                />
              </div>
            ))}
          </div>

          {/* Delta & Vi-et Breakdown */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                PT hoành độ giao điểm
              </span>
              <span className={`rounded-md border px-2 py-0.5 font-mono text-xs font-bold ${statusTone}`}>
                {analysis.isDegenerate ? 'a = 0 (LỖI)' : `Δ = ${fmt(analysis.delta)}`}
              </span>
            </div>

            <div className="rounded-lg bg-[var(--bg-subtle)] px-3 py-2 font-mono text-xs text-[var(--text-primary)]">
              {formatQuadraticEq(a, -m, -n)}
            </div>

            <div className="text-xs font-semibold text-[var(--text-secondary)]">
              Dấu nghiệm: <span className="text-[var(--text-primary)]">{analysis.rootSignLabel}</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-page)] p-2">
                <div className="text-[var(--text-muted)]">Tổng S = x₁ + x₂ = m/a</div>
                <div className="font-mono text-sm font-bold text-[var(--text-primary)]">
                  {fmt(analysis.formalS)}
                  {analysis.relation === 'no-intersection' && (
                    <span className="ml-1 text-[10px] text-rose-500">(ảo!)</span>
                  )}
                </div>
              </div>
              <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-page)] p-2">
                <div className="text-[var(--text-muted)]">Tích P = x₁x₂ = −n/a</div>
                <div className="font-mono text-sm font-bold text-[var(--text-primary)]">
                  {fmt(analysis.formalP)}
                  {analysis.relation === 'no-intersection' && (
                    <span className="ml-1 text-[10px] text-rose-500">(ảo!)</span>
                  )}
                </div>
              </div>
              <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-page)] p-2">
                <div className="text-[var(--text-muted)]">x₁² + x₂² = S² − 2P</div>
                <div className="font-mono text-sm font-bold text-[var(--text-primary)]">
                  {analysis.relation === 'no-intersection' ? 'Không tồn tại' : fmt(analysis.sumSquares)}
                </div>
              </div>
              <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-page)] p-2">
                <div className="text-[var(--text-muted)]">|x₁ − x₂| = √Δ / |a|</div>
                <div className="font-mono text-sm font-bold text-[var(--text-primary)]">
                  {fmt(analysis.absDiff)}
                </div>
              </div>
              <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-page)] p-2">
                <div className="text-[var(--text-muted)]">1/x₁ + 1/x₂ = S / P</div>
                <div className="font-mono text-sm font-bold text-[var(--text-primary)]">
                  {analysis.relation === 'no-intersection' ? 'Không tồn tại' : fmt(analysis.sumReciprocals)}
                </div>
              </div>
              <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-page)] p-2">
                <div className="text-[var(--text-muted)]">AB &amp; S(△OAB)</div>
                <div className="font-mono text-sm font-bold text-[var(--brand)]">
                  {fmt(analysis.segmentAB)} &nbsp;|&nbsp; {fmt(analysis.triangleOAB)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
