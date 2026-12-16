import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Eye, ListChecks, RotateCcw, Sliders } from 'lucide-react';

function StepByStepBar({ steps }) {
  const [stepMode, setStepMode] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);

  if (!steps || steps.length === 0) return null;

  return (
    <div className="rounded-xl border border-slate-200 dark:border-[#1E322C] bg-[#F6F7F4] dark:bg-[#0B1311] p-3 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            setStepMode((v) => !v);
            setStepIdx(0);
          }}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer transition-colors ${
            stepMode
              ? 'bg-[#065F46] text-white border-[#065F46]'
              : 'bg-white dark:bg-[#111C19] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
          }`}
        >
          <ListChecks className="w-3.5 h-3.5" />
          <span>{stepMode ? 'Đang bật: Chạy từng bước' : 'Chạy từng bước (Step-by-step)'}</span>
        </button>

        {stepMode && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={stepIdx === 0}
              onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
              className="p-1 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300 px-1.5">
              Bước {stepIdx + 1}/{steps.length}
            </span>
            <button
              type="button"
              disabled={stepIdx === steps.length - 1}
              onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))}
              className="p-1 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40 cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {stepMode && (
        <div className="rounded-lg bg-white dark:bg-[#111C19] border border-emerald-200 dark:border-emerald-800/60 p-3 text-xs text-slate-700 dark:text-slate-200 space-y-1">
          <div className="font-extrabold text-[#065F46] dark:text-emerald-300">
            Bước {stepIdx + 1}: {steps[stepIdx].title}
          </div>
          <div className="leading-relaxed">{steps[stepIdx].detail}</div>
        </div>
      )}
    </div>
  );
}

function extendedGcd(a, b) {
  if (b === 0) return { g: a, x: 1, y: 0 };
  const res = extendedGcd(b, a % b);
  return { g: res.g, x: res.y, y: res.x - Math.floor(a / b) * res.y };
}

/** 1. sh-1: Phép chia Euclid & Đẳng thức Bézout */
function EuclidBezoutVisual() {
  const [a, setA] = useState(17);
  const [b, setB] = useState(5);
  const q = Math.floor(a / b);
  const r = a % b;
  const bezout = useMemo(() => extendedGcd(a, b), [a, b]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="flex flex-col gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
          <span>Số bị chia a = {a}</span>
          <input
            type="range"
            min={5}
            max={30}
            value={a}
            onChange={(e) => setA(Number(e.target.value))}
            className="accent-[#065F46]"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
          <span>Số chia b = {b}</span>
          <input
            type="range"
            min={2}
            max={12}
            value={b}
            onChange={(e) => setB(Number(e.target.value))}
            className="accent-[#0284C7]"
          />
        </label>
      </div>

      {/* Thanh chia khối trực quan */}
      <div className="rounded-xl bg-[#F6F7F4] dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] p-4 space-y-3">
        <div className="text-xs font-bold text-slate-600 dark:text-slate-300">
          Chia {a} viên kẹo vào các túi {b} viên: được <span className="text-[#065F46] dark:text-emerald-400">{q} túi</span> và dư <span className="text-[#D97706] dark:text-amber-400">{r} viên</span>
        </div>
        <div className="flex flex-wrap gap-1.5 items-center">
          {Array.from({ length: q }).map((_, idx) => (
            <div
              key={idx}
              className="px-2.5 py-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700 text-xs font-extrabold text-[#065F46] dark:text-emerald-300"
            >
              Túi {idx + 1}: {b}
            </div>
          ))}
          {r > 0 ? (
            <div className="px-2.5 py-1.5 rounded-lg bg-amber-100 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-700 text-xs font-extrabold text-[#D97706] dark:text-amber-300">
              Dư: {r} (&lt; {b})
            </div>
          ) : (
            <div className="px-2.5 py-1.5 rounded-lg bg-sky-100 dark:bg-sky-950/60 border border-sky-300 dark:border-sky-700 text-xs font-extrabold text-sky-700 dark:text-sky-300">
              Chia hết (r = 0)
            </div>
          )}
        </div>
        <div className="pt-2 border-t border-slate-200 dark:border-[#1E322C] text-xs sm:text-sm font-mono text-slate-800 dark:text-slate-200 space-y-1">
          <div>
            Euclid: {a} = {b} × {q} + {r} &nbsp;|&nbsp; gcd({a}, {b}) = {bezout.g}
          </div>
          <div className="text-[#0284C7] dark:text-sky-400 font-bold">
            Bézout: ({a})×({bezout.x}) + ({b})×({bezout.y}) = {bezout.g}
          </div>
        </div>
      </div>

      <StepByStepBar
        steps={[
          { title: 'Đặt phép chia có dư', detail: `Chia ${a} cho ${b} được thương q = ${q} và số dư r = ${r} (0 ≤ r < ${b}).` },
          { title: 'Thuật toán Euclid', detail: `Ước chung lớn nhất giữ nguyên qua phép chia: gcd(${a}, ${b}) = gcd(${b}, ${r}) = ${bezout.g}.` },
          { title: 'Thế ngược tìm Bézout', detail: `Biểu diễn ngược từ bước dư cuối cùng để tìm x = ${bezout.x}, y = ${bezout.y} sao cho ${a}x + ${b}y = ${bezout.g}.` },
        ]}
      />
    </div>
  );
}

/** 2. sh-2: Đồng hồ Modulo */
function ModuloClockVisual() {
  const [m, setM] = useState(12);
  const [a, setA] = useState(14);
  const r = ((a % m) + m) % m;
  const cx = 110;
  const cy = 110;
  const radius = 82;

  const angle = (r / m) * 2 * Math.PI - Math.PI / 2;
  const handX = cx + (radius - 24) * Math.cos(angle);
  const handY = cy + (radius - 24) * Math.sin(angle);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
      <div className="flex justify-center">
        <svg viewBox="0 0 220 220" className="w-52 h-52">
          <circle
            cx={cx}
            cy={cy}
            r={radius + 10}
            className="fill-[#F6F7F4] dark:fill-[#0B1311] stroke-slate-300 dark:stroke-slate-700"
            strokeWidth="2"
          />
          <line
            x1={cx}
            y1={cy}
            x2={handX}
            y2={handY}
            stroke="#D97706"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx={cx} cy={cy} r="5" fill="#065F46" />
          {Array.from({ length: m }).map((_, i) => {
            const ang = (i / m) * 2 * Math.PI - Math.PI / 2;
            const px = cx + radius * Math.cos(ang);
            const py = cy + radius * Math.sin(ang);
            const isActive = i === r;
            return (
              <g key={i}>
                <circle
                  cx={px}
                  cy={py}
                  r={isActive ? 13 : 10}
                  fill={isActive ? '#065F46' : '#E2E8F0'}
                />
                <text
                  x={px}
                  y={py + 4}
                  textAnchor="middle"
                  fontSize={isActive ? '12' : '10'}
                  fontWeight="bold"
                  fill={isActive ? '#FFFFFF' : '#334155'}
                >
                  {i}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {[3, 4, 5, 7, 12].map((modVal) => (
            <button
              key={modVal}
              type="button"
              onClick={() => setM(modVal)}
              className={`px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer transition-colors ${
                m === modVal
                  ? 'bg-[#065F46] text-white border-[#065F46]'
                  : 'bg-white dark:bg-[#0B1311] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
              }`}
            >
              mod {modVal}
            </button>
          ))}
        </div>

        <label className="flex flex-col gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
          <span>Chọn số a = {a} (quay {Math.floor(a / m)} vòng + dư {r})</span>
          <input
            type="range"
            min={0}
            max={40}
            value={a}
            onChange={(e) => setA(Number(e.target.value))}
            className="accent-[#D97706]"
          />
        </label>

        <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 p-3 text-sm font-bold text-[#065F46] dark:text-emerald-300">
          {a} ≡ {r} (mod {m})
        </div>

        <StepByStepBar
          steps={[
            { title: 'Chọn đồng hồ mod m', detail: `Mặt đồng hồ có ${m} vạch từ 0 đến ${m - 1}.` },
            { title: 'Quay hết các vòng tròn', detail: `Số ${a} quay đủ ${Math.floor(a / m)} vòng (${Math.floor(a / m) * m} bước) quay lại vạch 0.` },
            { title: 'Dừng ở số dư', detail: `Đi thêm ${r} bước nữa nên kim dừng tại vạch ${r}: ${a} ≡ ${r} (mod ${m}).` },
          ]}
        />
      </div>
    </div>
  );
}

/** 3. sh-3: Bảng số dư số chính phương */
function QuadraticResidueVisual() {
  const [m, setM] = useState(4);
  const residues = useMemo(() => {
    const set = new Set();
    for (let n = 0; n < m; n++) {
      set.add((n * n) % m);
    }
    return set;
  }, [m]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold text-slate-600 dark:text-slate-300">Chọn modulo:</span>
        {[3, 4, 5, 8, 25].map((val) => (
          <button
            key={val}
            type="button"
            onClick={() => setM(val)}
            className={`px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer transition-colors ${
              m === val
                ? 'bg-[#065F46] text-white border-[#065F46]'
                : 'bg-white dark:bg-[#0B1311] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
            }`}
          >
            mod {val}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {Array.from({ length: m }).map((_, r) => {
          const possible = residues.has(r);
          return (
            <div
              key={r}
              className={`w-9 h-9 rounded-lg flex items-center justify-center text-xs font-extrabold border ${
                possible
                  ? 'bg-emerald-100 dark:bg-emerald-950/70 text-[#065F46] dark:text-emerald-300 border-emerald-300 dark:border-emerald-700'
                  : 'bg-rose-50 dark:bg-rose-950/40 text-rose-400 border-rose-200 dark:border-rose-900 line-through opacity-75'
              }`}
              title={possible ? `n² có thể dư ${r} (mod ${m})` : `n² KHÔNG BAO GIỜ dư ${r} (mod ${m})`}
            >
              {r}
            </div>
          );
        })}
      </div>

      <p className="text-xs text-slate-600 dark:text-slate-300">
        <span className="font-bold text-[#065F46] dark:text-emerald-400">Ô xanh:</span> số dư mà n² có thể nhận ({Array.from(residues).sort((x, y) => x - y).join(', ')}).{' '}
        <span className="font-bold text-rose-600 dark:text-rose-400">Ô gạch đỏ:</span> số dư bị cấm!
      </p>

      <StepByStepBar
        steps={[
          { title: 'Chọn modulo m', detail: `Xét toàn bộ tập số dư từ 0 đến ${m - 1} khi chia cho ${m}.` },
          { title: 'Bình phương từng số dư', detail: `Thử lần lượt n = 0, 1, ..., ${m - 1} và lấy n² mod ${m}.` },
          { title: 'Loại trừ số dư cấm', detail: `Các ô gạch đỏ không bao giờ xuất hiện — đây là vũ khí chứng minh phương trình vô nghiệm!` },
        ]}
      />
    </div>
  );
}

/** 4. sh-4: Trục số Kẹp chính phương */
function SquareSqueezeVisual() {
  const [a, setA] = useState(4);
  const low = a * a;
  const mid = (a + 1) * (a + 1);
  const high = (a + 2) * (a + 2);
  const [bVal, setBVal] = useState(mid);

  const clampedB = Math.min(Math.max(bVal, low + 1), high - 1);
  const toX = (val) => 30 + ((val - low) / (high - low)) * 340;
  const isSquare = clampedB === mid;

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="flex flex-col gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
          <span>Chọn A = {a} (kẹp giữa {low} và {high})</span>
          <input
            type="range"
            min={2}
            max={8}
            value={a}
            onChange={(e) => {
              const nextA = Number(e.target.value);
              setA(nextA);
              setBVal((nextA + 1) * (nextA + 1));
            }}
            className="accent-[#065F46]"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
          <span>Kéo giá trị B = {clampedB}</span>
          <input
            type="range"
            min={low + 1}
            max={high - 1}
            value={clampedB}
            onChange={(e) => setBVal(Number(e.target.value))}
            className="accent-[#D97706]"
          />
        </label>
      </div>

      <svg viewBox="0 0 400 95" className="w-full max-w-lg mx-auto">
        <line x1="25" y1="50" x2="375" y2="50" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
        {[
          { val: low, label: `A²=${low}`, color: '#0284C7' },
          { val: mid, label: `(A+1)²=${mid}`, color: '#065F46' },
          { val: high, label: `(A+2)²=${high}`, color: '#0284C7' },
        ].map((pt) => (
          <g key={pt.val}>
            <circle cx={toX(pt.val)} cy={50} r="6" fill={pt.color} />
            <text x={toX(pt.val)} y={78} textAnchor="middle" fontSize="11" fontWeight="bold" fill={pt.color}>
              {pt.label}
            </text>
          </g>
        ))}
        <circle cx={toX(clampedB)} cy={50} r="8" fill={isSquare ? '#065F46' : '#E11D48'} opacity="0.9" />
        <text
          x={toX(clampedB)}
          y={26}
          textAnchor="middle"
          fontSize="11"
          fontWeight="bold"
          fill={isSquare ? '#065F46' : '#E11D48'}
        >
          B={clampedB} {isSquare ? '(Chính phương!)' : '(Không CP)'}
        </text>
      </svg>

      <StepByStepBar
        steps={[
          { title: 'Đánh giá hai đầu mút', detail: `Chứng minh được A² < B < (A+2)², tức là ${low} < ${clampedB} < ${high}.` },
          { title: 'Xét các số chính phương ở giữa', detail: `Giữa A² và (A+2)² chỉ có duy nhất một số chính phương là (A+1)² = ${mid}.` },
          { title: 'Chốt giá trị', detail: isSquare ? `Vì B = ${mid} = (${a + 1})² nên B là số chính phương!` : `B = ${clampedB} ≠ ${mid} nên không thể là số chính phương.` },
        ]}
      />
    </div>
  );
}

/** 5. sh-7: Đếm bậc v_p(N) */
function LteVpVisual() {
  const [y, setY] = useState(3);
  const oddY = y % 2 === 0 ? y + 1 : y;
  const val = Math.pow(7, oddY) + 1;
  let v2 = 0;
  let temp = val;
  while (temp % 2 === 0) {
    v2++;
    temp = temp / 2;
  }

  return (
    <div className="space-y-3">
      <label className="flex flex-col gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
        <span>Chọn số mũ lẻ y = {oddY}</span>
        <input
          type="range"
          min={1}
          max={7}
          step={2}
          value={oddY}
          onChange={(e) => setY(Number(e.target.value))}
          className="accent-[#065F46]"
        />
      </label>
      <div className="rounded-xl bg-[#F6F7F4] dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] p-4 space-y-2 text-xs sm:text-sm">
        <div className="font-mono font-bold text-slate-800 dark:text-slate-200">
          7^{oddY} + 1 = {val.toLocaleString('en-US')} = 2³ × {temp.toLocaleString('en-US')} (số lẻ)
        </div>
        <div className="text-[#065F46] dark:text-emerald-400 font-bold">
          → Dù y lẻ tăng lên bao nhiêu, v₂(7^y + 1) luôn bị khóa cứng ở {v2}!
        </div>
      </div>

      <StepByStepBar
        steps={[
          { title: 'Kiểm tra điều kiện LTE', detail: `Số mũ y = ${oddY} là số lẻ nên viết được 7^${oddY} + 1 = 7^${oddY} - (-1)^${oddY}.` },
          { title: 'Tách nhân tử', detail: `7^${oddY} + 1 = (7 + 1) × (7^${oddY - 1} - 7^${oddY - 2} + ... + 1).` },
          { title: 'Chốt số mũ của 2', detail: `Tổng trong ngoặc có ${oddY} số hạng lẻ nên là số lẻ ⇒ v₂(7^${oddY} + 1) = v₂(8) = 3.` },
        ]}
      />
    </div>
  );
}

/** 6. ds-3: Hình chữ nhật AM-GM */
function AmGmRectangleVisual() {
  const [a, setA] = useState(5);
  const b = 10 - a;
  const area = a * b;
  const scale = 16;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
      <div className="flex justify-center">
        <svg viewBox="0 0 200 180" className="w-52 h-48">
          <rect
            x={(200 - a * scale) / 2}
            y={(180 - b * scale) / 2}
            width={a * scale}
            height={b * scale}
            rx="4"
            fill={a === 5 ? 'rgba(6, 95, 70, 0.22)' : 'rgba(217, 119, 6, 0.18)'}
            stroke={a === 5 ? '#065F46' : '#D97706'}
            strokeWidth="2.5"
          />
          <text x="100" y="92" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#0F172A">
            S = {area.toFixed(1)}
          </text>
          <text x="100" y="108" textAnchor="middle" fontSize="10" fill="#475569">
            {a} × {b}
          </text>
        </svg>
      </div>
      <div className="space-y-3">
        <label className="flex flex-col gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
          <span>Chu vi không đổi (a + b = 10): chọn a = {a}, b = {b}</span>
          <input
            type="range"
            min={1}
            max={9}
            step={0.5}
            value={a}
            onChange={(e) => setA(Number(e.target.value))}
            className="accent-[#065F46]"
          />
        </label>
        <div
          className={`rounded-xl p-3 text-xs sm:text-sm font-bold border ${
            a === 5
              ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-300 text-[#065F46] dark:text-emerald-300'
              : 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 text-[#D97706] dark:text-amber-300'
          }`}
        >
          Diện tích ab = {area.toFixed(1)} / 25 {a === 5 ? '— Đạt cực đại khi thành hình vuông!' : '(Chưa đạt max 25)'}
        </div>

        <StepByStepBar
          steps={[
            { title: 'Cố định tổng hai cạnh', detail: `Chu vi không đổi nên a + b = ${a} + ${b} = 10.` },
            { title: 'Áp dụng AM-GM', detail: `ab ≤ ((a + b)/2)² = 5² = 25.` },
            { title: 'Dấu bằng hình vuông', detail: `Diện tích đạt cực đại 25 đúng lúc a = b = 5.` },
          ]}
        />
      </div>
    </div>
  );
}

/** 7. ds-5: AM-GM ngược dấu */
function ReverseAmGmVisual() {
  const [a, setA] = useState(2);
  const [b, setB] = useState(1);
  const lhs = (a * a * a) / (a * a + b * b);
  const wrongBound = (a * a * a) / (2 * a * b);
  const rightBound = a - b / 2;

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="flex flex-col gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
          <span>a = {a}</span>
          <input
            type="range"
            min={1}
            max={5}
            step={0.5}
            value={a}
            onChange={(e) => setA(Number(e.target.value))}
            className="accent-[#065F46]"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
          <span>b = {b}</span>
          <input
            type="range"
            min={1}
            max={5}
            step={0.5}
            value={b}
            onChange={(e) => setB(Number(e.target.value))}
            className="accent-[#D97706]"
          />
        </label>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="rounded-xl p-3 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300">
          <div className="font-extrabold">Đánh giá thẳng mẫu (Ngược chiều):</div>
          <div className="font-mono mt-1">
            {lhs.toFixed(3)} ≤ {wrongBound.toFixed(3)} (dấu ≤, không tìm được min!)
          </div>
        </div>
        <div className="rounded-xl p-3 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-[#065F46] dark:text-emerald-300">
          <div className="font-extrabold">Tách a - ab²/(a²+b²) (Đúng chiều ≥):</div>
          <div className="font-mono mt-1">
            {lhs.toFixed(3)} ≥ {rightBound.toFixed(3)} (dấu bằng khi a = b)
          </div>
        </div>
      </div>

      <StepByStepBar
        steps={[
          { title: 'Phát hiện bẫy ngược dấu', detail: `Mẫu số a² + b² ≥ 2ab làm phân thức đảo chiều thành ≤ (sai hướng tìm GTNN).` },
          { title: 'Tách phần nguyên trước dấu trừ', detail: `Viết a³/(a²+b²) = a - ab²/(a²+b²) để đưa phân thức ra sau dấu trừ.` },
          { title: 'Đánh giá mẫu sau dấu trừ', detail: `Vì a² + b² ≥ 2ab nên -ab²/(a²+b²) ≥ -ab²/(2ab) = -b/2 ⇒ ≥ a - b/2.` },
        ]}
      />
    </div>
  );
}

/** 8. ds-8: Đồ thị tiếp xúc Hạ bậc UCT */
function UctTangentVisual() {
  const [xVal, setXVal] = useState(1.0);
  const f = (x) => Math.pow(x, 14) - Math.pow(x, 6) + 3;
  const p = (x) => 2 * Math.pow(x, 4) + 1;

  const xMin = 0.6;
  const xMax = 1.2;
  const yMin = 1.0;
  const yMax = 8.0;

  const toSvgX = (x) => 40 + ((x - xMin) / (xMax - xMin)) * 320;
  const toSvgY = (y) => 170 - ((Math.min(y, yMax) - yMin) / (yMax - yMin)) * 145;

  const buildPath = (fn) => {
    const pts = [];
    for (let i = 0; i <= 60; i++) {
      const x = xMin + (i / 60) * (xMax - xMin);
      const y = fn(x);
      if (y <= yMax + 0.5) {
        pts.push(`${pts.length === 0 ? 'M' : 'L'} ${toSvgX(x).toFixed(1)} ${toSvgY(y).toFixed(1)}`);
      }
    }
    return pts.join(' ');
  };

  return (
    <div className="space-y-3">
      <svg viewBox="0 0 380 195" className="w-full max-w-lg mx-auto bg-[#F6F7F4] dark:bg-[#0B1311] rounded-xl border border-slate-200 dark:border-[#1E322C]">
        <line x1="40" y1="170" x2="360" y2="170" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="40" y1="20" x2="40" y2="170" stroke="#94A3B8" strokeWidth="1.5" />
        <path d={buildPath(f)} fill="none" stroke="#D97706" strokeWidth="2.5" />
        <path d={buildPath(p)} fill="none" stroke="#065F46" strokeWidth="2.5" strokeDasharray="5 3" />
        <circle cx={toSvgX(1)} cy={toSvgY(3)} r="5" fill="#0284C7" />
        <text x={toSvgX(1) + 8} y={toSvgY(3) + 14} fontSize="10" fontWeight="bold" fill="#0284C7">
          Tiếp xúc (1; 3)
        </text>
        <line
          x1={toSvgX(xVal)}
          y1="20"
          x2={toSvgX(xVal)}
          y2="170"
          stroke="#64748B"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <circle cx={toSvgX(xVal)} cy={toSvgY(f(xVal))} r="4" fill="#D97706" />
        <circle cx={toSvgX(xVal)} cy={toSvgY(p(xVal))} r="4" fill="#065F46" />
      </svg>

      <label className="flex flex-col gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
        <span>Trượt giá trị x = {xVal.toFixed(2)}</span>
        <input
          type="range"
          min={0.65}
          max={1.15}
          step={0.01}
          value={xVal}
          onChange={(e) => setXVal(Number(e.target.value))}
          className="accent-[#065F46]"
        />
      </label>

      <div className="flex flex-wrap gap-3 text-xs font-mono">
        <span className="font-bold text-[#D97706]">x¹⁴ - x⁶ + 3 = {f(xVal).toFixed(3)}</span>
        <span className="font-bold text-[#065F46]">≥ 2x⁴ + 1 = {p(xVal).toFixed(3)}</span>
      </div>

      <StepByStepBar
        steps={[
          { title: 'Xác định điểm rơi x₀ = 1', detail: `Tại x = 1, hai đồ thị chạm nhau tại (1; 3).` },
          { title: 'Chốt đa thức hạ bậc bậc 4', detail: `Hiệu f(x) - (2x⁴ + 1) chia hết cho (x - 1)² nên luôn ≥ 0 quanh điểm rơi.` },
          { title: 'Kiểm chứng trên đồ thị', detail: `Tại x = ${xVal.toFixed(2)}, đường cam (${f(xVal).toFixed(3)}) luôn nằm trên đường xanh (${p(xVal).toFixed(3)}).` },
        ]}
      />
    </div>
  );
}

const VISUAL_RENDERERS = {
  'euclid-bezout': EuclidBezoutVisual,
  'modulo-clock': ModuloClockVisual,
  'quadratic-residues': QuadraticResidueVisual,
  'square-squeeze': SquareSqueezeVisual,
  'lte-vp': LteVpVisual,
  'amgm-rectangle': AmGmRectangleVisual,
  'reverse-amgm': ReverseAmGmVisual,
  'uct-tangent': UctTangentVisual,
};

export default function MathVisualWidget({ visual }) {
  const [open, setOpen] = useState(true);
  const [resetKey, setResetKey] = useState(0);

  if (!visual || !VISUAL_RENDERERS[visual.type]) return null;
  const Renderer = VISUAL_RENDERERS[visual.type];

  return (
    <section className="card-hub p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-sky-50 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-800 text-[#0284C7] dark:text-sky-400 flex items-center justify-center">
            <Sliders className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
              {visual.title || 'Minh họa tương tác'}
            </h2>
            {visual.subtitle && (
              <p className="text-xs text-slate-500 dark:text-slate-400">{visual.subtitle}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setResetKey((k) => k + 1)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Đặt lại mặc định</span>
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{open ? 'Thu gọn' : 'Mở hình'}</span>
          </button>
        </div>
      </div>

      {open && <Renderer key={resetKey} />}
    </section>
  );
}
