import React, { useEffect, useMemo, useState } from 'react';
import { Play, RotateCcw, SkipForward, Sparkles } from 'lucide-react';
import {
  analyzeModuloPowerCycle,
  computeEuclidSteps,
  factorizeWithSteps,
  solveDiophantineFactor,
  toSuperscript,
} from '../../utils/labMath';

const SUBTOOLS = [
  { id: 'factor', presetId: 'dem-uoc-co-ban', label: '1. Cây thừa số & Đếm ước' },
  { id: 'euclid', presetId: 'euclid-nhanh', label: '2. Thang chia Euclid' },
  { id: 'modclock', presetId: 'dong-ho-mod-7', label: '3. Đồng hồ đồng dư' },
  { id: 'diophantine', presetId: 'pt-nghiem-nguyen-khtn', label: '4. PT Nghiệm nguyên' },
];

export default function NumberTheoryLab({ initialPresetId }) {
  const [subTool, setSubTool] = useState('factor');

  // Tool 1: Factor
  const [factorN, setFactorN] = useState(72);
  const [factorVisibleSteps, setFactorVisibleSteps] = useState(10);

  // Tool 2: Euclid
  const [euclidA, setEuclidA] = useState(252);
  const [euclidB, setEuclidB] = useState(105);
  const [euclidVisibleSteps, setEuclidVisibleSteps] = useState(10);

  // Tool 3: Modulo clock
  const [modBase, setModBase] = useState(2);
  const [modM, setModM] = useState(7);
  const [modTargetExp, setModTargetExp] = useState(2026);
  const [modStepIdx, setModStepIdx] = useState(1);
  const [isPlayingMod, setIsPlayingMod] = useState(false);

  // Tool 4: Diophantine
  const [dioMode, setDioMode] = useState('xy');
  const [dioA, setDioA] = useState(2);
  const [dioB, setDioB] = useState(-3);
  const [dioC, setDioC] = useState(12);
  const [naturalOnly, setNaturalOnly] = useState(false);

  useEffect(() => {
    if (!initialPresetId) return;
    if (initialPresetId === 'dem-uoc-co-ban') {
      setSubTool('factor');
      setFactorN(72);
      setFactorVisibleSteps(10);
    } else if (initialPresetId === 'euclid-nhanh') {
      setSubTool('euclid');
      setEuclidA(252);
      setEuclidB(105);
      setEuclidVisibleSteps(10);
    } else if (initialPresetId === 'dong-ho-mod-7') {
      setSubTool('modclock');
      setModBase(2);
      setModM(7);
      setModTargetExp(2026);
      setModStepIdx(1);
      setIsPlayingMod(false);
    } else if (initialPresetId === 'pt-nghiem-nguyen-khtn') {
      setSubTool('diophantine');
      setDioMode('xy');
      setDioA(2);
      setDioB(-3);
      setDioC(12);
      setNaturalOnly(false);
    }
  }, [initialPresetId]);

  const factorRes = useMemo(() => factorizeWithSteps(factorN), [factorN]);
  const euclidRes = useMemo(() => computeEuclidSteps(euclidA, euclidB), [euclidA, euclidB]);
  const modRes = useMemo(
    () => analyzeModuloPowerCycle(modBase, modM, modTargetExp),
    [modBase, modM, modTargetExp]
  );
  const dioRes = useMemo(
    () => solveDiophantineFactor(dioMode, dioA, dioB, dioC),
    [dioMode, dioA, dioB, dioC]
  );

  // Auto-step clock animation when playing
  useEffect(() => {
    if (!isPlayingMod || subTool !== 'modclock') return;
    const timer = setInterval(() => {
      setModStepIdx((prev) => {
        if (prev >= modRes.sequence.length) {
          setIsPlayingMod(false);
          return prev;
        }
        return prev + 1;
      });
    }, 650);
    return () => clearInterval(timer);
  }, [isPlayingMod, subTool, modRes.sequence.length]);

  const activeModSeq = modRes.sequence.slice(0, Math.min(modStepIdx, modRes.sequence.length));
  const currentModPoint = activeModSeq[activeModSeq.length - 1] || modRes.sequence[0];

  const narrator = useMemo(() => {
    if (subTool === 'factor') {
      const expStr = factorRes.factors.map((f) => `(${f.exp}+1)`).join('·');
      return `Phân tích ${factorRes.n} = ${factorRes.formulaStr}. Mỗi ước nguyên dương được chọn bằng cách lấy số mũ từ 0 đến eᵢ cho từng thừa số nguyên tố → tổng cộng ${expStr} = ${factorRes.divisorCount} ước nguyên dương!`;
    }
    if (subTool === 'euclid') {
      return `Thang chia Euclid tìm ƯCLN(${euclidRes.a}, ${euclidRes.b}) = ${euclidRes.gcd} sau đúng ${euclidRes.steps.length} phép chia có dư. Khi số dư chạm 0, số chia cuối cùng chính là ƯCLN!`;
    }
    if (subTool === 'modclock') {
      return `Đồng hồ mod ${modRes.mod}: Dãy ${modRes.base}ᵏ lặp theo chu kỳ T = ${modRes.cycleLength}${
        modRes.isPureOrd ? ` (vì ${modRes.base}${toSuperscript(modRes.cycleLength)} ≡ 1 mod ${modRes.mod})` : ''
      }. Do đó ${modRes.base}${toSuperscript(modRes.targetExp)} ≡ ${modRes.finalRemainder} (mod ${modRes.mod}).`;
    }
    if (dioRes.isInfinite) {
      return `Kỹ thuật ép nhân tử: ${dioRes.equationStr} ⇔ ${dioRes.factoredStr}. ${dioRes.infiniteText}`;
    }
    return `Kỹ thuật ép nhân tử: ${dioRes.equationStr} ⇔ ${dioRes.factoredStr}. Xét hết các cặp ước của ${dioRes.rhsK}, ta tìm được ${dioRes.integerSolutions.length} nghiệm nguyên (ℤ) và ${dioRes.naturalSolutions.length} nghiệm nguyên dương (ℕ*).`;
  }, [subTool, factorRes, euclidRes, modRes, dioRes]);

  return (
    <div className="space-y-4">
      {/* Subtool tabs */}
      <div className="flex flex-wrap gap-2">
        {SUBTOOLS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSubTool(t.id)}
            className={`rounded-lg border-[1.5px] px-3 py-1.5 text-xs font-bold transition-all ${
              subTool === t.id
                ? 'border-[#111110] bg-[var(--volt)] text-[#111110] shadow-[0_2px_0_#111110] dark:shadow-[0_2px_0_#000000]'
                : 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-ink)] hover:text-[var(--text-primary)]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Live Narrator */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] px-4 py-3 text-sm leading-relaxed">
        <div className="flex items-start gap-2.5">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[var(--khtn)]" />
          <p className="font-medium text-[var(--text-primary)]">{narrator}</p>
        </div>
      </div>

      {/* SUBTOOL 1: PRIME FACTORIZATION & DIVISORS */}
      {subTool === 'factor' && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-4 lg:col-span-5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[var(--text-primary)]">Chọn số tự nhiên n (2..9999)</label>
              <input
                type="number"
                min={2}
                max={9999}
                value={factorN}
                onChange={(e) => {
                  setFactorN(Number(e.target.value) || 2);
                  setFactorVisibleSteps(1);
                }}
                className="w-24 rounded-lg border border-[var(--border)] bg-[var(--bg-page)] px-2.5 py-1 text-right font-mono text-sm font-bold text-[var(--brand)]"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[36, 72, 120, 360, 2025].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    setFactorN(preset);
                    setFactorVisibleSteps(1);
                  }}
                  className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--brand)]"
                >
                  n = {preset}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setFactorVisibleSteps((s) => Math.min(factorRes.steps.length, s + 1))}
                className="inline-flex items-center gap-1 rounded-lg bg-[var(--brand)] px-3 py-1.5 text-xs font-semibold text-[var(--brand-on)]"
              >
                <SkipForward className="h-3.5 w-3.5" /> Bước chia tiếp ({Math.min(factorVisibleSteps, factorRes.steps.length)}/{factorRes.steps.length})
              </button>
              <button
                type="button"
                onClick={() => setFactorVisibleSteps(factorRes.steps.length)}
                className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-primary)]"
              >
                Hiện hết
              </button>
              <button
                type="button"
                onClick={() => setFactorVisibleSteps(1)}
                className="rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-2 py-1.5 text-xs text-[var(--text-secondary)]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Step-by-step division ladder */}
            <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-page)] p-3 font-mono text-xs space-y-1.5">
              {factorRes.steps.slice(0, factorVisibleSteps).map((st, idx) => (
                <div key={idx} className="flex items-center justify-between border-b border-[var(--border)] pb-1 last:border-b-0">
                  <span className="font-bold text-[var(--text-primary)]">{st.current}</span>
                  <span className="text-[var(--text-muted)]">÷</span>
                  <span className="rounded bg-[var(--brand-soft)] px-1.5 py-0.5 font-bold text-[var(--brand)]">
                    {st.prime}
                  </span>
                  <span className="text-[var(--text-muted)]">=</span>
                  <span className="font-semibold text-[var(--mastery-mastered)]">{st.next}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-4 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-mono text-sm font-bold text-[var(--text-primary)]">
                {factorRes.n} = <span className="text-[var(--brand)]">{factorRes.formulaStr}</span>
              </div>
              <div className="rounded-md bg-[var(--khtn-soft)] px-2.5 py-1 font-mono text-xs font-bold text-[var(--khtn)]">
                Số ước dương = {factorRes.divisorCount} (ước nguyên = {factorRes.divisorCount * 2})
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-[var(--text-secondary)]">
                Lựa chọn số mũ cho từng thừa số nguyên tố:
              </div>
              <div className="flex flex-wrap gap-2">
                {factorRes.factors.map((f) => (
                  <div
                    key={f.prime}
                    className="rounded-lg border border-[var(--border)] bg-[var(--bg-page)] px-3 py-2 text-xs"
                  >
                    <div className="font-bold text-[var(--brand)]">
                      Cơ số {f.prime} ({f.exp + 1} cách chọn mũ)
                    </div>
                    <div className="mt-1 flex flex-wrap gap-1 font-mono">
                      {Array.from({ length: f.exp + 1 }, (_, e) => (
                        <span key={e} className="rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[var(--text-primary)]">
                          {f.prime}
                          <sup>{e}</sup>
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-[var(--text-secondary)]">
                Toàn bộ {factorRes.divisors.length} ước nguyên dương của {factorRes.n}:
              </div>
              <div className="flex max-h-40 flex-wrap gap-1.5 overflow-y-auto rounded-lg border border-[var(--border)] bg-[var(--bg-page)] p-2.5 font-mono text-xs">
                {factorRes.divisors.map((d) => (
                  <span
                    key={d}
                    className="rounded border border-[var(--border)] bg-[var(--bg-surface)] px-2 py-0.5 font-semibold text-[var(--text-primary)]"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUBTOOL 2: EUCLID LADDER */}
      {subTool === 'euclid' && (
        <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-4">
          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 text-xs font-semibold text-[var(--text-secondary)]">
              Số lớn a:
              <input
                type="number"
                min={2}
                max={5000}
                value={euclidA}
                onChange={(e) => {
                  setEuclidA(Number(e.target.value) || 2);
                  setEuclidVisibleSteps(1);
                }}
                className="w-24 rounded-lg border border-[var(--border)] bg-[var(--bg-page)] px-2 py-1 font-mono font-bold text-[var(--text-primary)]"
              />
            </label>
            <label className="flex items-center gap-2 text-xs font-semibold text-[var(--text-secondary)]">
              Số nhỏ b:
              <input
                type="number"
                min={1}
                max={5000}
                value={euclidB}
                onChange={(e) => {
                  setEuclidB(Number(e.target.value) || 1);
                  setEuclidVisibleSteps(1);
                }}
                className="w-24 rounded-lg border border-[var(--border)] bg-[var(--bg-page)] px-2 py-1 font-mono font-bold text-[var(--text-primary)]"
              />
            </label>
            <button
              type="button"
              onClick={() => setEuclidVisibleSteps((s) => Math.min(euclidRes.steps.length, s + 1))}
              className="inline-flex items-center gap-1 rounded-lg bg-[var(--brand)] px-3 py-1.5 text-xs font-semibold text-[var(--brand-on)]"
            >
              <SkipForward className="h-3.5 w-3.5" /> Bước tiếp
            </button>
            <button
              type="button"
              onClick={() => setEuclidVisibleSteps(euclidRes.steps.length)}
              className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-primary)]"
            >
              Hiện đủ {euclidRes.steps.length} bước
            </button>
            <button
              type="button"
              onClick={() => setEuclidVisibleSteps(1)}
              className="rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-2 py-1.5 text-xs text-[var(--text-secondary)]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="space-y-2.5 pt-2">
            {euclidRes.steps.slice(0, euclidVisibleSteps).map((st, i) => {
              const barPct = Math.max(8, (st.a / euclidRes.a) * 100);
              const remPct = Math.max(st.r > 0 ? 4 : 0, (st.r / st.a) * 100);
              return (
                <div key={i} className="rounded-lg border border-[var(--border)] bg-[var(--bg-page)] p-3 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <span className="font-bold text-[var(--text-primary)]">
                      Bước {i + 1}: {st.a} = {st.b} · {st.q} +{' '}
                      <span className={st.r === 0 ? 'text-[var(--mastery-mastered)]' : 'text-[var(--brand)]'}>
                        {st.r}
                      </span>
                    </span>
                    <span className="text-[var(--text-muted)]">
                      gcd({st.a}, {st.b}) = {st.r === 0 ? `${st.b} (XONG!)` : `gcd(${st.b}, ${st.r})`}
                    </span>
                  </div>
                  <div className="h-4 overflow-hidden rounded bg-[var(--bg-subtle)]" style={{ width: `${barPct}%` }}>
                    <div className="flex h-full w-full">
                      <div
                        className="h-full bg-[var(--khtn)]/75"
                        style={{ width: `${Math.max(0, 100 - remPct)}%` }}
                      />
                      {st.r > 0 && (
                        <div className="h-full bg-[var(--brand)]" style={{ width: `${remPct}%` }} />
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUBTOOL 3: MODULO CLOCK */}
      {subTool === 'modclock' && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-4 lg:col-span-6">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (modStepIdx >= modRes.sequence.length) setModStepIdx(1);
                  setIsPlayingMod((p) => !p);
                }}
                className="inline-flex items-center gap-1 rounded-lg bg-[var(--brand)] px-3 py-1.5 text-xs font-semibold text-[var(--brand-on)]"
              >
                <Play className="h-3.5 w-3.5" /> {isPlayingMod ? 'Tạm dừng' : 'Chạy kim đồng hồ'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlayingMod(false);
                  setModStepIdx((s) => (s >= modRes.sequence.length ? 1 : s + 1));
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-primary)]"
              >
                <SkipForward className="h-3.5 w-3.5" /> Bước tiếp ({Math.min(modStepIdx, modRes.sequence.length)}/{modRes.sequence.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlayingMod(false);
                  setModStepIdx(1);
                }}
                className="rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-2 py-1.5 text-xs text-[var(--text-secondary)]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>

            <svg viewBox="0 0 320 300" className="mx-auto h-auto w-full max-w-[320px]" role="img" aria-label="Đồng hồ đồng dư">
              <circle cx="160" cy="150" r="108" fill="none" stroke="var(--border-strong)" strokeWidth="2" />
              <circle cx="160" cy="150" r="4" fill="var(--text-primary)" />

              {/* Trail lines between sequential remainders */}
              {activeModSeq.map((pt, idx) => {
                if (idx === 0) return null;
                const prev = activeModSeq[idx - 1];
                const a1 = ((prev.rem / modRes.mod) * 360 - 90) * (Math.PI / 180);
                const a2 = ((pt.rem / modRes.mod) * 360 - 90) * (Math.PI / 180);
                return (
                  <line
                    key={`trail-${idx}`}
                    x1={160 + 92 * Math.cos(a1)}
                    y1={150 + 92 * Math.sin(a1)}
                    x2={160 + 92 * Math.cos(a2)}
                    y2={150 + 92 * Math.sin(a2)}
                    stroke="var(--svg-curve-accent)"
                    strokeWidth="2"
                    strokeDasharray="4 3"
                  />
                );
              })}

              {/* Current hand */}
              {currentModPoint && (() => {
                const rad = ((currentModPoint.rem / modRes.mod) * 360 - 90) * (Math.PI / 180);
                return (
                  <line
                    x1="160"
                    y1="150"
                    x2={160 + 88 * Math.cos(rad)}
                    y2={150 + 88 * Math.sin(rad)}
                    stroke="var(--svg-curve-primary)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                );
              })()}

              {/* Clock marks 0..m-1 */}
              {Array.from({ length: modRes.mod }, (_, r) => {
                const rad = ((r / modRes.mod) * 360 - 90) * (Math.PI / 180);
                const x = 160 + 108 * Math.cos(rad);
                const y = 150 + 108 * Math.sin(rad);
                const isActive = currentModPoint?.rem === r;
                const wasVisited = activeModSeq.some((p) => p.rem === r);
                return (
                  <g key={r}>
                    <circle
                      cx={x}
                      cy={y}
                      r={isActive ? 14 : 11}
                      fill={
                        isActive
                          ? 'var(--volt)'
                          : wasVisited
                            ? 'var(--volt-soft)'
                            : 'var(--bg-surface)'
                      }
                      stroke={isActive ? 'var(--svg-dot-stroke)' : wasVisited ? 'var(--svg-curve-accent)' : 'var(--border-strong)'}
                      strokeWidth="2"
                    />
                    <text
                      x={x}
                      y={y + 4}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="800"
                      fill={isActive ? '#111110' : 'var(--text-primary)'}
                    >
                      {r}
                    </text>
                  </g>
                );
              })}

              <text x="160" y="286" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-primary)">
                {currentModPoint
                  ? `${modRes.base}${toSuperscript(currentModPoint.exp)} ≡ ${currentModPoint.rem} (mod ${modRes.mod})`
                  : ''}
              </text>
            </svg>
          </div>

          <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-4 lg:col-span-6">
            <div className="grid grid-cols-3 gap-2 text-xs">
              <label className="space-y-1">
                <span className="font-semibold text-[var(--text-secondary)]">Cơ số a</span>
                <input
                  type="number"
                  min={2}
                  max={25}
                  value={modBase}
                  onChange={(e) => {
                    setModBase(Number(e.target.value) || 2);
                    setModStepIdx(1);
                  }}
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-page)] px-2.5 py-1.5 font-mono font-bold text-[var(--text-primary)]"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-[var(--text-secondary)]">Mod m</span>
                <input
                  type="number"
                  min={2}
                  max={19}
                  value={modM}
                  onChange={(e) => {
                    setModM(Number(e.target.value) || 7);
                    setModStepIdx(1);
                  }}
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-page)] px-2.5 py-1.5 font-mono font-bold text-[var(--text-primary)]"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-[var(--text-secondary)]">Số mũ N</span>
                <input
                  type="number"
                  min={1}
                  max={9999}
                  value={modTargetExp}
                  onChange={(e) => setModTargetExp(Number(e.target.value) || 2026)}
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-page)] px-2.5 py-1.5 font-mono font-bold text-[var(--brand)]"
                />
              </label>
            </div>

            <div className="flex flex-wrap gap-1.5 font-mono text-xs">
              {modRes.sequence.map((s) => (
                <span
                  key={s.exp}
                  className={`rounded border px-2 py-1 ${
                    s.exp <= modStepIdx
                      ? 'border-[var(--brand-border)] bg-[var(--brand-soft)] font-bold text-[var(--brand)]'
                      : 'border-[var(--border)] bg-[var(--bg-page)] text-[var(--text-muted)]'
                  }`}
                >
                  {modRes.base}
                  <sup>{s.exp}</sup> ≡ {s.rem}
                </span>
              ))}
            </div>

            <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-3 space-y-1.5 text-xs">
              <div className="font-bold text-[var(--text-primary)]">
                Lời giải trình bày chuẩn 3 dòng trong phòng thi:
              </div>
              {modRes.examLines.map((line, i) => (
                <p key={i} className="leading-relaxed text-[var(--text-secondary)]">
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUBTOOL 4: DIOPHANTINE FACTORING */}
      {subTool === 'diophantine' && (
        <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setDioMode('xy')}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                  dioMode === 'xy'
                    ? 'border-[var(--brand)] bg-[var(--brand)] text-[var(--brand-on)]'
                    : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                }`}
              >
                xy + ax + by = c
              </button>
              <button
                type="button"
                onClick={() => setDioMode('sqdiff')}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                  dioMode === 'sqdiff'
                    ? 'border-[var(--brand)] bg-[var(--brand)] text-[var(--brand-on)]'
                    : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                }`}
              >
                x² − y² = k
              </button>
            </div>

            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[var(--text-primary)]">
              <input
                type="checkbox"
                checked={naturalOnly}
                onChange={(e) => setNaturalOnly(e.target.checked)}
                className="accent-[var(--brand)]"
              />
              Chỉ lọc nghiệm nguyên dương (ℕ*)
            </label>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {dioMode === 'xy' && (
              <>
                <label className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--bg-page)] px-3 py-2 text-xs">
                  <span className="font-semibold text-[var(--text-secondary)]">Hệ số a</span>
                  <input
                    type="number"
                    min={-12}
                    max={12}
                    value={dioA}
                    onChange={(e) => setDioA(Number(e.target.value) || 0)}
                    className="w-16 rounded border border-[var(--border)] bg-[var(--bg-surface)] px-2 py-0.5 text-right font-mono font-bold text-[var(--text-primary)]"
                  />
                </label>
                <label className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--bg-page)] px-3 py-2 text-xs">
                  <span className="font-semibold text-[var(--text-secondary)]">Hệ số b</span>
                  <input
                    type="number"
                    min={-12}
                    max={12}
                    value={dioB}
                    onChange={(e) => setDioB(Number(e.target.value) || 0)}
                    className="w-16 rounded border border-[var(--border)] bg-[var(--bg-surface)] px-2 py-0.5 text-right font-mono font-bold text-[var(--text-primary)]"
                  />
                </label>
              </>
            )}
            <label className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--bg-page)] px-3 py-2 text-xs">
              <span className="font-semibold text-[var(--text-secondary)]">
                {dioMode === 'xy' ? 'Hằng số c' : 'Hằng số k'}
              </span>
              <input
                type="number"
                min={-60}
                max={60}
                value={dioC}
                onChange={(e) => {
                  const parsed = Number(e.target.value);
                  setDioC(Number.isFinite(parsed) ? parsed : 0);
                }}
                className="w-16 rounded border border-[var(--border)] bg-[var(--bg-surface)] px-2 py-0.5 text-right font-mono font-bold text-[var(--brand)]"
              />
            </label>
          </div>

          <div className="rounded-lg bg-[var(--bg-subtle)] px-3.5 py-2.5 font-mono text-xs text-[var(--text-primary)]">
            {dioRes.equationStr} &nbsp;⇔&nbsp; <strong className="text-[var(--brand)]">{dioRes.factoredStr}</strong>
          </div>

          {dioRes.isInfinite ? (
            <div className="rounded-lg border border-[var(--mastery-review-border)] bg-[var(--mastery-review-soft)] p-3.5 text-xs font-semibold text-[var(--text-primary)]">
              {dioRes.infiniteText}
            </div>
          ) : (
            <div className="overflow-x-auto rounded-lg border border-[var(--border)]">
              <table className="w-full text-left font-mono text-xs">
                <thead className="bg-[var(--bg-subtle)] text-[var(--text-muted)]">
                  <tr>
                    <th className="px-3 py-2">Nhân tử 1</th>
                    <th className="px-3 py-2">Nhân tử 2</th>
                    <th className="px-3 py-2">Nghiệm x</th>
                    <th className="px-3 py-2">Nghiệm y</th>
                    <th className="px-3 py-2">Trạng thái</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {dioRes.rows
                    .filter((r) => (!naturalOnly ? true : r.isNaturalPositive))
                    .map((r, idx) => (
                      <tr key={idx} className="bg-[var(--bg-surface)]">
                        <td className="px-3 py-1.5 text-[var(--text-primary)]">{r.d1}</td>
                        <td className="px-3 py-1.5 text-[var(--text-primary)]">{r.d2}</td>
                        <td className="px-3 py-1.5 font-bold text-[var(--brand)]">{r.x ?? 'không nguyên'}</td>
                        <td className="px-3 py-1.5 font-bold text-[var(--brand)]">{r.y ?? 'không nguyên'}</td>
                        <td className="px-3 py-1.5">
                          {!r.isInteger ? (
                            <span className="text-[var(--text-muted)]">Loại (khác tính chẵn lẻ)</span>
                          ) : r.isNaturalPositive ? (
                            <span className="font-semibold text-[var(--mastery-mastered)]">✓ ∈ ℕ* (và ∈ ℤ)</span>
                          ) : (
                            <span className="text-[var(--khtn)]">✓ ∈ ℤ (loại nếu cần ℕ*)</span>
                          )}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
