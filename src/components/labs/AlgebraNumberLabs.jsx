import { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';

/** 7. ord-cycle-wheel: Vòng tròn chu kỳ Cấp số nguyên ord_p(a) */
export function OrdCycleWheelLab() {
  const [p, setP] = useState(7);
  const [a, setA] = useState(2);

  const validA = Math.min(Math.max(1, a), p - 1);

  const cycle = useMemo(() => {
    const seq = [];
    let cur = validA % p;
    for (let k = 1; k <= p; k++) {
      seq.push({ k, val: cur });
      if (cur === 1) break;
      cur = (cur * validA) % p;
    }
    return seq;
  }, [p, validA]);

  const ord = cycle.length;
  const cx = 135;
  const cy = 135;
  const R = 98;

  const nodePos = (i) => {
    const ang = (i / p) * 2 * Math.PI - Math.PI / 2;
    return { x: cx + R * Math.cos(ang), y: cy + R * Math.sin(ang) };
  };

  const inCycleSet = new Set(cycle.map((item) => item.val));

  return (
    <section className="card-hub p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
            Lab Vòng tròn Cấp số nguyên ord_p(a)
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Quan sát chu kỳ lặp lại của a¹, a², a³,... (mod p) và kiểm chứng ord_p(a) | (p − 1)
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setP(7);
            setA(2);
          }}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Đặt lại</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <svg viewBox="0 0 270 270" className="w-64 h-64 mx-auto">
          <defs>
            <marker id="ord-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <polygon points="0 0, 7 3.5, 0 7" fill="#D97706" />
            </marker>
          </defs>
          <circle cx={cx} cy={cy} r={R + 12} className="fill-[#F6F7F4] dark:fill-[#0B1311] stroke-slate-200 dark:stroke-[#1E322C]" strokeWidth="2" />

          {/* Mũi tên chu kỳ */}
          {cycle.map((item, idx) => {
            if (cycle.length === 1) return null;
            const next = cycle[(idx + 1) % cycle.length];
            const p1 = nodePos(item.val);
            const p2 = nodePos(next.val);
            const dx = p2.x - p1.x;
            const dy = p2.y - p1.y;
            const len = Math.hypot(dx, dy) || 1;
            const trim = 15;
            return (
              <line
                key={idx}
                x1={p1.x + (dx / len) * trim}
                y1={p1.y + (dy / len) * trim}
                x2={p2.x - (dx / len) * trim}
                y2={p2.y - (dy / len) * trim}
                stroke="#D97706"
                strokeWidth="2"
                markerEnd="url(#ord-arrow)"
              />
            );
          })}

          {/* Các nút số dư 0..p-1 */}
          {Array.from({ length: p }).map((_, i) => {
            const pos = nodePos(i);
            const isIn = inCycleSet.has(i);
            const isOne = i === 1;
            return (
              <g key={i}>
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={isOne ? 14 : isIn ? 12 : 9}
                  fill={isOne ? '#065F46' : isIn ? '#D97706' : '#E2E8F0'}
                />
                <text
                  x={pos.x}
                  y={pos.y + 4}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="bold"
                  fill={isIn ? '#FFFFFF' : '#475569'}
                >
                  {i}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5 items-center">
            <span className="text-xs font-bold text-slate-600 dark:text-slate-300 mr-1">Chọn p:</span>
            {[5, 7, 11, 13, 17].map((prime) => (
              <button
                key={prime}
                type="button"
                onClick={() => {
                  setP(prime);
                  setA((prev) => Math.min(prev, prime - 1));
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                  p === prime
                    ? 'bg-[#065F46] text-white border-[#065F46]'
                    : 'bg-white dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
                }`}
              >
                p={prime}
              </button>
            ))}
          </div>

          <label className="flex flex-col gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
            <span>Chọn cơ số a = {validA} (1 ≤ a ≤ {p - 1})</span>
            <input
              type="range"
              min={1}
              max={p - 1}
              value={validA}
              onChange={(e) => setA(Number(e.target.value))}
              className="accent-[#D97706]"
            />
          </label>

          <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 p-3.5 space-y-1.5 text-xs font-mono">
            <div className="font-sans font-bold text-[#065F46] dark:text-emerald-300">
              Chuỗi lũy thừa (mod {p}):
            </div>
            <div className="text-slate-800 dark:text-slate-200 break-words">
              {cycle.map((c) => `${validA}^${c.k}≡${c.val}`).join(' → ')}
            </div>
            <div className="text-sm font-extrabold text-[#065F46] dark:text-emerald-300 pt-1">
              ord_{p}({validA}) = {ord} &nbsp;|&nbsp; ({p} − 1) / {ord} = {(p - 1) / ord} (Chia hết!)
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const CONJUGATE_PRESETS = [
  {
    id: 'rat-1',
    label: 'Mẫu 1 (Nghiệm hữu tỉ x₀ = 2)',
    eq: '√(2x + 5) + √(x + 2) = 5',
    dkxd: 'x ≥ −2',
    xMin: -2,
    xMax: 6,
    x0: 2,
    x0Label: '2',
    splitLine1: '√(2x + 5) − 3 = (2x + 5 − 9) / (√(2x + 5) + 3) = 2(x − 2) / (√(2x + 5) + 3)',
    splitLine2: '√(x + 2) − 2 = (x + 2 − 4) / (√(x + 2) + 2) = (x − 2) / (√(x + 2) + 2)',
    bracketDesc: '2/(√(2x+5)+3) + 1/(√(x+2)+2) > 0 ∀ x ≥ −2',
    evalBracket: (x) => 2 / (Math.sqrt(2 * x + 5) + 3) + 1 / (Math.sqrt(x + 2) + 2),
  },
  {
    id: 'rat-2',
    label: 'Mẫu 2 (Nghiệm hữu tỉ x₀ = 3)',
    eq: '√(x + 1) + √(2x + 3) = 2x − 1',
    dkxd: 'x ≥ 1/2',
    xMin: 0.5,
    xMax: 6,
    x0: 3,
    x0Label: '3',
    splitLine1: '√(x + 1) − 2 = (x − 3) / (√(x + 1) + 2)',
    splitLine2: '√(2x + 3) − 3 = 2(x − 3) / (√(2x + 3) + 3), và (2x − 1) − 5 = 2(x − 3)',
    bracketDesc: '2 − 1/(√(x+1)+2) − 2/(√(2x+3)+3) > 2 − 1/2 − 2/3 = 5/6 > 0 ∀ x ≥ 1/2',
    evalBracket: (x) => 2 - 1 / (Math.sqrt(x + 1) + 2) - 2 / (Math.sqrt(2 * x + 3) + 3),
  },
  {
    id: 'irr-1',
    label: 'Mẫu 3 (Nghiệm vô tỉ x₀ = 1 + √3)',
    eq: '√(2x² − 1) = x + 1',
    dkxd: 'x ≥ 1/√2 ≈ 0,71',
    xMin: 0.75,
    xMax: 4.5,
    x0: 1 + Math.sqrt(3),
    x0Label: '1 + √3 ≈ 2,732',
    splitLine1: '√(2x² − 1) − (x + 1) = [(2x² − 1) − (x + 1)²] / [√(2x² − 1) + x + 1]',
    splitLine2: 'Tử số thu gọn thành x² − 2x − 2 = 0 ⇒ Nghiệm x₀ = 1 + √3 (loại 1 − √3 < 0)',
    bracketDesc: 'Mẫu liên hợp √(2x² − 1) + x + 1 > 0 ∀ x ≥ 1/√2',
    evalBracket: (x) => Math.sqrt(2 * x * x - 1) + x + 1,
  },
];

/** 8. conjugate-balancer: Công cụ trực quan hóa Nhân liên hợp */
export function ConjugateBalancerLab() {
  const [presetId, setPresetId] = useState('rat-1');
  const preset = CONJUGATE_PRESETS.find((p) => p.id === presetId) || CONJUGATE_PRESETS[0];
  const [xTest, setXTest] = useState(preset.x0);

  const clampedX = Math.min(Math.max(xTest, preset.xMin), preset.xMax);
  const bracketVal = preset.evalBracket(clampedX);

  return (
    <section className="card-hub p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
            Lab Nhân liên hợp &amp; Khóa ngoặc dương
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Tách đúng phần tử chứa nghiệm (x − x₀) và chứng minh biểu thức trong ngoặc luôn dương trên ĐKXĐ
          </p>
        </div>
        <button
          type="button"
          onClick={() => setXTest(preset.x0)}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#065F46] text-white text-xs font-bold cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Nhảy tới nghiệm x₀ = {preset.x0Label}</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {CONJUGATE_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setPresetId(p.id);
              setXTest(p.x0);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
              presetId === p.id
                ? 'bg-[#0284C7] text-white border-[#0284C7]'
                : 'bg-white dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="rounded-xl bg-[#F6F7F4] dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] p-4 space-y-2.5 text-xs">
        <div className="text-sm font-extrabold font-mono text-slate-900 dark:text-white">
          Phương trình: {preset.eq} &nbsp; (ĐKXĐ: {preset.dkxd})
        </div>
        <div className="font-mono text-slate-700 dark:text-slate-300">1) {preset.splitLine1}</div>
        <div className="font-mono text-slate-700 dark:text-slate-300">2) {preset.splitLine2}</div>

        <label className="flex flex-col gap-1 pt-2 font-bold text-slate-700 dark:text-slate-300">
          <span>Kiểm tra giá trị trong ngoặc tại x = {clampedX.toFixed(2)} (trên ĐKXĐ):</span>
          <input
            type="range"
            min={preset.xMin}
            max={preset.xMax}
            step={0.05}
            value={clampedX}
            onChange={(e) => setXTest(Number(e.target.value))}
            className="accent-[#065F46]"
          />
        </label>

        <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-3 flex flex-wrap items-center justify-between gap-2 text-[#065F46] dark:text-emerald-300">
          <div className="flex items-center gap-2 font-bold">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Biểu thức trong ngoặc: {preset.bracketDesc}</span>
          </div>
          <span className="font-mono font-extrabold">
            Giá trị tại x = {clampedX.toFixed(2)}: {bracketVal.toFixed(3)} &gt; 0
          </span>
        </div>
      </div>
    </section>
  );
}
