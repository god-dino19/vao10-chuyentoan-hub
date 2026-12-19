import React, { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';
import MathMarkdown from '../MathMarkdown';
import { RADICAL_EXPRESSIONS, evaluateRadicalSquareTrap } from '../../utils/labMath';

const fmt = (v, d = 3) => (v === null || v === undefined || !Number.isFinite(v) ? 'Vô nghĩa (0/0 hoặc mẫu = 0)' : Number(v.toFixed(d)).toString());

export default function RadicalsLab({ initialPresetId }) {
  const [tab, setTab] = useState('vcurve'); // 'vcurve' | 'dkxd'
  const [cVal, setCVal] = useState(2);
  const [xVal, setXVal] = useState(0);

  // Sub-tab 2: ĐKXĐ & Simplification checker
  const [exprId, setExprId] = useState('hole-x-1');
  const [testX, setTestX] = useState(1);
  const [showWrongVersion, setShowWrongVersion] = useState(true);

  useEffect(() => {
    if (!initialPresetId) return;
    if (initialPresetId === 'bay-can-binh-phuong') {
      setTab('vcurve');
      setCVal(2);
      setXVal(-1);
    } else if (initialPresetId === 'lo-hong-dkxd') {
      setTab('dkxd');
      setExprId('hole-x-1');
      setTestX(1);
      setShowWrongVersion(true);
    } else if (initialPresetId === 'rut-gon-so-hn') {
      setTab('dkxd');
      setExprId('so-hn-classic');
      setTestX(9);
      setShowWrongVersion(true);
    } else if (initialPresetId === 'can-long-nhau') {
      setTab('dkxd');
      setExprId('nested-radical');
      setTestX(1.25);
      setShowWrongVersion(true);
    }
  }, [initialPresetId]);

  const vTrap = useMemo(() => evaluateRadicalSquareTrap(cVal, xVal), [cVal, xVal]);
  const activeExpr = useMemo(
    () => RADICAL_EXPRESSIONS.find((e) => e.id === exprId) || RADICAL_EXPRESSIONS[0],
    [exprId]
  );

  const origVal = activeExpr.evalOriginal(testX);
  const corrVal = activeExpr.evalCorrect(testX);
  const wrongVal = activeExpr.evalWrong(testX);
  const isHoleHit = activeExpr.holes.some((h) => Math.abs(h - testX) < 1e-6) || testX < activeExpr.minX;
  const wrongDiffersFromOrig =
    (origVal === null && wrongVal !== null) ||
    (origVal !== null && wrongVal !== null && Math.abs(origVal - wrongVal) > 1e-4);

  // SVG plot for y = |x - c| vs y = x - c on x in [-5, 7], y in [-6, 8]
  const W = 480;
  const H = 330;
  const xMin = -5;
  const xMax = 7;
  const yMin = -6;
  const yMax = 8;
  const toSx = (x) => ((x - xMin) / (xMax - xMin)) * W;
  const toSy = (y) => ((yMax - y) / (yMax - yMin)) * H;

  return (
    <div className="space-y-4">
      {/* Mode Switch + Presets */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('vcurve')}
            className={`rounded-lg border-[1.5px] px-3 py-1.5 text-xs font-bold transition-all ${
              tab === 'vcurve'
                ? 'border-[#111110] bg-[var(--volt)] text-[#111110] shadow-[0_2px_0_#111110] dark:shadow-[0_2px_0_#000000]'
                : 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-ink)]'
            }`}
          >
            1. Bẫy √((x − c)²) = |x − c|
          </button>
          <button
            type="button"
            onClick={() => setTab('dkxd')}
            className={`rounded-lg border-[1.5px] px-3 py-1.5 text-xs font-bold transition-all ${
              tab === 'dkxd'
                ? 'border-[#111110] bg-[var(--volt)] text-[#111110] shadow-[0_2px_0_#111110] dark:shadow-[0_2px_0_#000000]'
                : 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-ink)]'
            }`}
          >
            2. Máy soi ĐKXĐ &amp; Đối chiếu Rút gọn (5 dạng Sở HN)
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setCVal(2);
            setXVal(-1);
            setExprId('hole-x-1');
            setTestX(1);
          }}
          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      </div>

      {/* TAB 1: V-CURVE TRAP */}
      {tab === 'vcurve' && (
        <>
          <div
            className={`rounded-xl border px-4 py-3 text-sm font-medium ${
              vTrap.isWrongTrapTriggered
                ? 'border-rose-500 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                : 'border-[var(--mastery-mastered)] bg-[color-mix(in_srgb,var(--mastery-mastered)_10%,var(--bg-surface))] text-[var(--text-primary)]'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {vTrap.isWrongTrapTriggered ? (
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              ) : (
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[var(--mastery-mastered)]" />
              )}
              <p>{vTrap.narrator}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-3 lg:col-span-7">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[var(--mastery-mastered)]">
                  ━ Đường ĐÚNG: y = √((x − {cVal})²) = |x − {cVal}|
                </span>
                <span className="font-semibold text-rose-500">
                  ┅ Đường SAI: y = x − {cVal}
                </span>
              </div>

              <svg
                viewBox={`0 0 ${W} ${H}`}
                className="h-auto w-full rounded-lg border-[1.5px] border-[var(--border-ink)] bg-[var(--bg-surface)]"
                role="img"
                aria-label="Đồ thị so sánh giá trị tuyệt đối và sai lầm bỏ căn"
              >
                {/* Danger shaded half-plane x < c */}
                <rect
                  x={0}
                  y={0}
                  width={Math.max(0, toSx(cVal))}
                  height={H}
                  fill="var(--danger)"
                  fillOpacity="0.06"
                />

                {/* Axes */}
                <line x1={0} y1={toSy(0)} x2={W} y2={toSy(0)} stroke="var(--border-strong)" strokeWidth="1.5" />
                <line x1={toSx(0)} y1={0} x2={toSx(0)} y2={H} stroke="var(--border-strong)" strokeWidth="1.5" />
                <line
                  x1={toSx(cVal)}
                  y1={0}
                  x2={toSx(cVal)}
                  y2={H}
                  stroke="var(--svg-curve-accent)"
                  strokeWidth="1.6"
                  strokeDasharray="4 4"
                />
                <text x={toSx(cVal) + 6} y={18} fontSize="11" fontWeight="700" fill="var(--svg-curve-accent)">
                  Mốc x = {cVal}
                </text>

                {/* Wrong line y = x - c */}
                <line
                  x1={toSx(xMin)}
                  y1={toSy(xMin - cVal)}
                  x2={toSx(xMax)}
                  y2={toSy(xMax - cVal)}
                  stroke="var(--danger)"
                  strokeWidth="2.2"
                  strokeDasharray="6 4"
                />

                {/* Correct V-curve y = |x - c| */}
                <polyline
                  points={`${toSx(xMin)},${toSy(Math.abs(xMin - cVal))} ${toSx(cVal)},${toSy(0)} ${toSx(
                    xMax
                  )},${toSy(Math.abs(xMax - cVal))}`}
                  fill="none"
                  stroke="var(--mastery-mastered)"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />

                {/* Vertical gap bar at current x */}
                <line
                  x1={toSx(xVal)}
                  y1={toSy(vTrap.trueVal)}
                  x2={toSx(xVal)}
                  y2={toSy(vTrap.wrongVal)}
                  stroke={vTrap.isWrongTrapTriggered ? 'var(--danger)' : 'var(--mastery-mastered)'}
                  strokeWidth="2"
                  strokeDasharray="3 3"
                />

                {/* Points at x */}
                <circle
                  cx={toSx(xVal)}
                  cy={toSy(vTrap.trueVal)}
                  r="6"
                  fill="var(--mastery-mastered)"
                  stroke="var(--bg-surface)"
                  strokeWidth="2"
                />
                <circle
                  cx={toSx(xVal)}
                  cy={toSy(vTrap.wrongVal)}
                  r="5.5"
                  fill="var(--danger)"
                  stroke="var(--bg-surface)"
                  strokeWidth="2"
                />
              </svg>
            </div>

            <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-4 lg:col-span-5">
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-[var(--text-secondary)]">Kéo giá trị thử x</span>
                  <span className="font-mono font-bold text-[var(--brand)]">x = {xVal}</span>
                </div>
                <input
                  type="range"
                  min={-4}
                  max={6}
                  step={0.5}
                  value={xVal}
                  onChange={(e) => setXVal(parseFloat(e.target.value))}
                  className="w-full accent-[var(--brand)]"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-[var(--text-secondary)]">Chỉnh mốc c trong √((x − c)²)</span>
                  <span className="font-mono font-bold text-[var(--khtn)]">c = {cVal}</span>
                </div>
                <input
                  type="range"
                  min={-2}
                  max={4}
                  step={0.5}
                  value={cVal}
                  onChange={(e) => setCVal(parseFloat(e.target.value))}
                  className="w-full accent-[var(--khtn)]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-2">
                <div className="rounded-lg border border-[var(--mastery-mastered)] bg-[color-mix(in_srgb,var(--mastery-mastered)_10%,var(--bg-page))] p-3">
                  <div className="text-[11px] font-semibold text-[var(--text-secondary)]">Kết quả ĐÚNG</div>
                  <div className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                    √(({xVal} − {cVal})²) = |{vTrap.insideValue}|
                  </div>
                  <div className="mt-1 font-mono text-xl font-extrabold text-[var(--mastery-mastered)]">
                    = {vTrap.trueVal}
                  </div>
                </div>
                <div
                  className={`rounded-lg border p-3 ${
                    vTrap.isWrongTrapTriggered
                      ? 'border-rose-500 bg-rose-500/10'
                      : 'border-[var(--border)] bg-[var(--bg-page)]'
                  }`}
                >
                  <div className="text-[11px] font-semibold text-[var(--text-secondary)]">Bỏ căn ẩu (x − c)</div>
                  <div className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                    {xVal} − {cVal}
                  </div>
                  <div
                    className={`mt-1 font-mono text-xl font-extrabold ${
                      vTrap.isWrongTrapTriggered ? 'text-rose-600 dark:text-rose-400' : 'text-[var(--text-primary)]'
                    }`}
                  >
                    = {vTrap.wrongVal}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* TAB 2: DKXD HOLE & SIMPLIFICATION CHECKER */}
      {tab === 'dkxd' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {RADICAL_EXPRESSIONS.map((e) => (
              <button
                key={e.id}
                type="button"
                onClick={() => {
                  setExprId(e.id);
                  setTestX(e.holes[0] ?? Math.max(e.minX, 1.25));
                }}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                  exprId === e.id
                    ? 'border-[var(--khtn)] bg-[var(--khtn)] text-[var(--khtn-on)]'
                    : 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                }`}
              >
                {e.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-4 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  Biểu thức gốc &amp; Đối chiếu
                </span>
                <span className="rounded bg-[var(--khtn-soft)] px-2 py-0.5 font-mono text-xs font-bold text-[var(--khtn)]">
                  ĐKXĐ: {activeExpr.dkxdText}
                </span>
              </div>

              <div className="overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--bg-page)] p-3">
                <MathMarkdown content={`$$${activeExpr.originalTex}$$`} />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-[var(--mastery-mastered)] bg-[color-mix(in_srgb,var(--mastery-mastered)_8%,var(--bg-page))] p-3">
                  <div className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[var(--mastery-mastered)]">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Bản rút gọn ĐÚNG
                  </div>
                  <div className="overflow-x-auto text-sm">
                    <MathMarkdown content={`$${activeExpr.correctTex}$`} />
                  </div>
                </div>

                <div className="rounded-lg border border-rose-500/60 bg-rose-500/10 p-3">
                  <div className="mb-1 flex items-center justify-between text-xs font-bold text-rose-600 dark:text-rose-400">
                    <span className="inline-flex items-center gap-1.5">
                      <AlertTriangle className="h-3.5 w-3.5" /> Bản SAI kinh điển
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowWrongVersion((v) => !v)}
                      className="underline"
                    >
                      {showWrongVersion ? 'Ẩn' : 'Hiện'}
                    </button>
                  </div>
                  {showWrongVersion && (
                    <div className="overflow-x-auto text-sm">
                      <MathMarkdown content={`$${activeExpr.wrongTex}$`} />
                    </div>
                  )}
                </div>
              </div>

              <p className="rounded-lg bg-[var(--bg-subtle)] p-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                <strong className="text-[var(--text-primary)]">Giải thích bẫy:</strong> {activeExpr.wrongReason}
              </p>
            </div>

            {/* Number line & substitution */}
            <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-4 lg:col-span-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[var(--text-primary)]">Thử thay giá trị x (Soi lỗ hổng)</span>
                <span className="font-mono text-sm font-extrabold text-[var(--brand)]">x = {testX}</span>
              </div>

              <input
                type="range"
                min={-1}
                max={10}
                step={0.25}
                value={testX}
                onChange={(e) => setTestX(parseFloat(e.target.value))}
                className="w-full accent-[var(--brand)]"
              />

              <div className="flex flex-wrap gap-1.5">
                {[-1, 0, ...activeExpr.holes, 1.25, 4, 9]
                  .filter((v, idx, arr) => arr.indexOf(v) === idx)
                  .sort((a, b) => a - b)
                  .map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setTestX(v)}
                      className={`rounded border px-2 py-0.5 font-mono text-xs font-semibold ${
                        Math.abs(testX - v) < 1e-6
                          ? 'border-[var(--brand)] bg-[var(--brand)] text-[var(--brand-on)]'
                          : activeExpr.holes.includes(v) || v < activeExpr.minX
                            ? 'border-rose-400/60 bg-rose-500/10 text-rose-600 dark:text-rose-400'
                            : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                      }`}
                    >
                      x={v}
                      {activeExpr.holes.includes(v) ? ' (lỗ!)' : ''}
                    </button>
                  ))}
              </div>

              {/* Number Line SVG */}
              <svg viewBox="0 0 340 58" className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-page)]">
                <line x1="18" y1="30" x2="322" y2="30" stroke="var(--border-strong)" strokeWidth="2" />
                {/* Valid domain highlight */}
                <line
                  x1={18 + ((activeExpr.minX + 1) / 11) * 304}
                  y1="30"
                  x2="322"
                  y2="30"
                  stroke="var(--mastery-mastered)"
                  strokeWidth="4"
                />
                {/* Forbidden holes */}
                {activeExpr.holes.map((h) => {
                  const hx = 18 + ((h + 1) / 11) * 304;
                  return (
                    <g key={h}>
                      <circle cx={hx} cy="30" r="6" fill="var(--bg-page)" stroke="var(--danger)" strokeWidth="2.5" />
                      <text x={hx} y="50" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
                        ≠{h}
                      </text>
                    </g>
                  );
                })}
                {/* Current testX pointer */}
                <circle
                  cx={18 + ((testX + 1) / 11) * 304}
                  cy="30"
                  r="5.5"
                  fill={isHoleHit ? 'var(--danger)' : 'var(--brand)'}
                />
                <text
                  x={18 + ((testX + 1) / 11) * 304}
                  y="14"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fill="var(--text-primary)"
                >
                  x={testX}
                </text>
              </svg>

              {/* Side-by-side live values */}
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--bg-page)] px-3 py-2">
                  <span className="text-[var(--text-secondary)]">Giá trị Biểu thức GỐC:</span>
                  <span className={`font-mono font-bold ${origVal === null ? 'text-rose-500' : 'text-[var(--text-primary)]'}`}>
                    {fmt(origVal)}
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-[var(--mastery-mastered)] bg-[color-mix(in_srgb,var(--mastery-mastered)_10%,var(--bg-page))] px-3 py-2">
                  <span className="text-[var(--text-secondary)]">Bản rút gọn ĐÚNG:</span>
                  <span className="font-mono font-bold text-[var(--mastery-mastered)]">{fmt(corrVal)}</span>
                </div>
                <div
                  className={`flex items-center justify-between rounded-lg border px-3 py-2 ${
                    wrongDiffersFromOrig
                      ? 'border-rose-500 bg-rose-500/10 text-rose-600 dark:text-rose-400'
                      : 'border-[var(--border)] bg-[var(--bg-page)] text-[var(--text-secondary)]'
                  }`}
                >
                  <span>Bản rút gọn SAI:</span>
                  <span className="font-mono font-bold">
                    {fmt(wrongVal)} {wrongDiffersFromOrig ? '← BẮT TẠI TRẬN!' : ''}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
