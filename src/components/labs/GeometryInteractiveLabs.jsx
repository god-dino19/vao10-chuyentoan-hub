import { useMemo, useState } from 'react';
import { Compass, RotateCcw } from 'lucide-react';

function dist(p, q) {
  return Math.hypot(p.x - q.x, p.y - q.y);
}

function lerpPt(p, q, t) {
  return { x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t };
}

function lineIntersect(p1, p2, p3, p4) {
  const denom = (p1.x - p2.x) * (p3.y - p4.y) - (p1.y - p2.y) * (p3.x - p4.x);
  if (Math.abs(denom) < 1e-6) return null;
  const px =
    ((p1.x * p2.y - p1.y * p2.x) * (p3.x - p4.x) -
      (p1.x - p2.x) * (p3.x * p4.y - p3.y * p4.x)) /
    denom;
  const py =
    ((p1.x * p2.y - p1.y * p2.x) * (p3.y - p4.y) -
      (p1.y - p2.y) * (p3.x * p4.y - p3.y * p4.x)) /
    denom;
  return { x: px, y: py };
}

/** 1. hh-6-menelaus-ceva: Menelaus & Ceva tương tác */
export function MenelausCevaLab() {
  const [mode, setMode] = useState('menelaus');
  const [tAB, setTAB] = useState(0.38);
  const [tAC, setTAC] = useState(0.68);
  const [wB, setWB] = useState(0.35);
  const [wC, setWC] = useState(0.28);

  const A = { x: 185, y: 45 };
  const B = { x: 85, y: 245 };
  const C = { x: 315, y: 245 };

  // Menelaus points: D on AB, E on AC, F = DE ∩ BC
  const D = lerpPt(A, B, tAB);
  const E = lerpPt(A, C, tAC);
  const rawF = lineIntersect(D, E, B, C);
  const F = rawF && Math.abs(rawF.x) < 900 ? rawF : null;

  const menelaus = useMemo(() => {
    if (!F) return null;
    const r1 = dist(D, A) / dist(D, B);
    const r2 = dist(F, B) / dist(F, C);
    const r3 = dist(E, C) / dist(E, A);
    return { r1, r2, r3, prod: r1 * r2 * r3 };
  }, [D, E, F]);

  // Ceva point O inside ABC via barycentric weights (wA, wB, wC)
  const wA = Math.max(0.1, 1 - wB - wC);
  const sumW = wA + wB + wC;
  const O = {
    x: (wA * A.x + wB * B.x + wC * C.x) / sumW,
    y: (wA * A.y + wB * B.y + wC * C.y) / sumW,
  };
  const Dc = lineIntersect(A, O, B, C);
  const Ec = lineIntersect(B, O, A, C);
  const Fc = lineIntersect(C, O, A, B);

  const ceva = useMemo(() => {
    if (!Dc || !Ec || !Fc) return null;
    const r1 = dist(Dc, B) / dist(Dc, C);
    const r2 = dist(Ec, C) / dist(Ec, A);
    const r3 = dist(Fc, A) / dist(Fc, B);
    return { r1, r2, r3, prod: r1 * r2 * r3 };
  }, [Dc, Ec, Fc]);

  const reset = () => {
    setTAB(0.38);
    setTAC(0.68);
    setWB(0.35);
    setWC(0.28);
  };

  return (
    <section className="card-hub p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-[#065F46] dark:text-emerald-300 flex items-center justify-center">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              Lab Định lý Menelaus &amp; Ceva
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Kiểm chứng tích 3 tỉ số luôn bằng 1 theo thời gian thực
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMode('menelaus')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
              mode === 'menelaus'
                ? 'bg-[#065F46] text-white border-[#065F46]'
                : 'bg-white dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
            }`}
          >
            Menelaus (Thẳng hàng)
          </button>
          <button
            type="button"
            onClick={() => setMode('ceva')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
              mode === 'ceva'
                ? 'bg-[#065F46] text-white border-[#065F46]'
                : 'bg-white dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
            }`}
          >
            Ceva (Đồng quy)
          </button>
          <button
            type="button"
            onClick={reset}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            title="Đặt lại mặc định"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
        <svg viewBox="0 0 460 285" className="w-full rounded-xl bg-[#F6F7F4] dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C]">
          {/* Đường kéo dài BC nếu F nằm ngoài */}
          {mode === 'menelaus' && F && (
            <line
              x1={Math.min(B.x, F.x) - 10}
              y1={B.y}
              x2={Math.max(C.x, F.x) + 10}
              y2={B.y}
              stroke="#94A3B8"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
          )}

          {/* Tam giác ABC */}
          <polygon
            points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
            fill="rgba(6, 95, 70, 0.08)"
            stroke="#065F46"
            strokeWidth="2.5"
          />

          {mode === 'menelaus' ? (
            <>
              {F && (
                <line
                  x1={D.x - (F.x - D.x) * 0.25}
                  y1={D.y - (F.y - D.y) * 0.25}
                  x2={F.x + (F.x - D.x) * 0.1}
                  y2={F.y + (F.y - D.y) * 0.1}
                  stroke="#D97706"
                  strokeWidth="2.2"
                />
              )}
              {[
                { pt: D, label: 'D', color: '#D97706', dx: -14, dy: -4 },
                { pt: E, label: 'E', color: '#D97706', dx: 10, dy: -4 },
                ...(F && F.x > 10 && F.x < 450 ? [{ pt: F, label: 'F', color: '#BE123C', dx: 0, dy: 18 }] : []),
              ].map((item) => (
                <g key={item.label}>
                  <circle cx={item.pt.x} cy={item.pt.y} r="5" fill={item.color} />
                  <text x={item.pt.x + item.dx} y={item.pt.y + item.dy} fontSize="12" fontWeight="bold" fill={item.color}>
                    {item.label}
                  </text>
                </g>
              ))}
            </>
          ) : (
            <>
              {Dc && <line x1={A.x} y1={A.y} x2={Dc.x} y2={Dc.y} stroke="#0284C7" strokeWidth="1.8" />}
              {Ec && <line x1={B.x} y1={B.y} x2={Ec.x} y2={Ec.y} stroke="#D97706" strokeWidth="1.8" />}
              {Fc && <line x1={C.x} y1={C.y} x2={Fc.x} y2={Fc.y} stroke="#BE123C" strokeWidth="1.8" />}
              <circle cx={O.x} cy={O.y} r="5.5" fill="#065F46" />
              <text x={O.x + 8} y={O.y - 6} fontSize="12" fontWeight="bold" fill="#065F46">O</text>
              {Dc && <circle cx={Dc.x} cy={Dc.y} r="4.5" fill="#0284C7" />}
              {Ec && <circle cx={Ec.x} cy={Ec.y} r="4.5" fill="#D97706" />}
              {Fc && <circle cx={Fc.x} cy={Fc.y} r="4.5" fill="#BE123C" />}
              {Dc && <text x={Dc.x} y={Dc.y + 16} textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0284C7">D</text>}
              {Ec && <text x={Ec.x + 12} y={Ec.y - 2} fontSize="11" fontWeight="bold" fill="#D97706">E</text>}
              {Fc && <text x={Fc.x - 14} y={Fc.y - 2} fontSize="11" fontWeight="bold" fill="#BE123C">F</text>}
            </>
          )}

          {/* Đỉnh A, B, C */}
          <text x={A.x} y={A.y - 10} textAnchor="middle" fontSize="13" fontWeight="bold" fill="#0F172A">A</text>
          <text x={B.x - 14} y={B.y + 16} fontSize="13" fontWeight="bold" fill="#0F172A">B</text>
          <text x={C.x + 8} y={C.y + 16} fontSize="13" fontWeight="bold" fill="#0F172A">C</text>
        </svg>

        <div className="space-y-3">
          {mode === 'menelaus' ? (
            <>
              <label className="flex flex-col gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
                <span>Vị trí D trên AB ({Math.round(tAB * 100)}%)</span>
                <input
                  type="range"
                  min={0.2}
                  max={0.82}
                  step={0.01}
                  value={tAB}
                  onChange={(e) => setTAB(Number(e.target.value))}
                  className="accent-[#065F46]"
                />
              </label>
              <label className="flex flex-col gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
                <span>Vị trí E trên AC ({Math.round(tAC * 100)}%)</span>
                <input
                  type="range"
                  min={0.2}
                  max={0.82}
                  step={0.01}
                  value={tAC}
                  onChange={(e) => setTAC(Number(e.target.value))}
                  className="accent-[#D97706]"
                />
              </label>
              {menelaus ? (
                <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 p-3.5 text-xs font-mono space-y-1.5">
                  <div className="font-sans font-bold text-[#065F46] dark:text-emerald-300">
                    Đường thẳng D-E cắt đường kéo dài BC tại F:
                  </div>
                  <div>DA/DB = {menelaus.r1.toFixed(3)} | FB/FC = {menelaus.r2.toFixed(3)} | EC/EA = {menelaus.r3.toFixed(3)}</div>
                  <div className="text-sm font-extrabold text-[#065F46] dark:text-emerald-300">
                    (DA/DB) × (FB/FC) × (EC/EA) = {menelaus.prod.toFixed(3)}
                  </div>
                </div>
              ) : (
                <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 p-3 text-xs font-bold text-amber-800 dark:text-amber-300">
                  DE đang song song với BC (tỉ lệ bằng nhau) — kéo lệch t_AB và t_AC để thấy giao điểm F!
                </div>
              )}
            </>
          ) : (
            <>
              <label className="flex flex-col gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
                <span>Kéo điểm O nghiêng về B ({Math.round(wB * 100)}%)</span>
                <input
                  type="range"
                  min={0.12}
                  max={0.65}
                  step={0.01}
                  value={wB}
                  onChange={(e) => setWB(Number(e.target.value))}
                  className="accent-[#0284C7]"
                />
              </label>
              <label className="flex flex-col gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
                <span>Kéo điểm O nghiêng về C ({Math.round(wC * 100)}%)</span>
                <input
                  type="range"
                  min={0.12}
                  max={0.65}
                  step={0.01}
                  value={wC}
                  onChange={(e) => setWC(Number(e.target.value))}
                  className="accent-[#D97706]"
                />
              </label>
              {ceva && (
                <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 p-3.5 text-xs font-mono space-y-1.5">
                  <div className="font-sans font-bold text-[#065F46] dark:text-emerald-300">
                    Ba đường AD, BE, CF đồng quy tại O:
                  </div>
                  <div>DB/DC = {ceva.r1.toFixed(3)} | EC/EA = {ceva.r2.toFixed(3)} | FA/FB = {ceva.r3.toFixed(3)}</div>
                  <div className="text-sm font-extrabold text-[#065F46] dark:text-emerald-300">
                    (DB/DC) × (EC/EA) × (FA/FB) = {ceva.prod.toFixed(3)}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}

/** 2. hh-7-radical-axis: Trục đẳng phương & Tiếp tuyến bằng nhau */
export function RadicalAxisLab() {
  const [yM, setYM] = useState(42);
  const O1 = { x: 145, y: 170 };
  const R1 = 92;
  const O2 = { x: 255, y: 170 };
  const R2 = 64;

  // Radical axis x = xA
  const d = O2.x - O1.x;
  const a = (R1 * R1 - R2 * R2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, R1 * R1 - a * a));
  const xRad = O1.x + a;
  const A = { x: xRad, y: O1.y - h };
  const B = { x: xRad, y: O1.y + h };
  const M = { x: xRad, y: yM };

  const tangentPt = (O, R, P) => {
    const dx = P.x - O.x;
    const dy = P.y - O.y;
    const L2 = dx * dx + dy * dy;
    if (L2 <= R * R) return null;
    const len = Math.sqrt(L2 - R * R);
    const phi = Math.atan2(dy, dx);
    const alpha = Math.acos(R / Math.sqrt(L2));
    // Pick upper-left or convenient tangent point
    const ang = O.x < P.x ? phi - alpha : phi + alpha;
    return {
      T: { x: O.x + R * Math.cos(ang), y: O.y + R * Math.sin(ang) },
      len,
    };
  };

  const t1 = tangentPt(O1, R1, M);
  const t2 = tangentPt(O2, R2, M);
  const power = Math.abs((M.y - A.y) * (M.y - B.y));

  return (
    <section className="card-hub p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
            Lab Trục đẳng phương &amp; Phương tích đường tròn
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Kéo điểm M chạy dọc trục đẳng phương AB để thấy 2 tiếp tuyến MT₁ = MT₂
          </p>
        </div>
        <button
          type="button"
          onClick={() => setYM(42)}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Đặt lại</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
        <svg viewBox="0 0 380 310" className="w-full rounded-xl bg-[#F6F7F4] dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C]">
          {/* Hai đường tròn bán kính khác hẳn nhau */}
          <circle cx={O1.x} cy={O1.y} r={R1} fill="rgba(2, 132, 199, 0.08)" stroke="#0284C7" strokeWidth="2" />
          <circle cx={O2.x} cy={O2.y} r={R2} fill="rgba(217, 119, 6, 0.08)" stroke="#D97706" strokeWidth="2" />

          {/* Đường nối tâm */}
          <line x1={O1.x} y1={O1.y} x2={O2.x} y2={O2.y} stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="3 3" />

          {/* Trục đẳng phương AB */}
          <line x1={xRad} y1="15" x2={xRad} y2="295" stroke="#065F46" strokeWidth="2" strokeDasharray="5 3" />

          {/* Tiếp tuyến MT1, MT2 */}
          {t1 && (
            <>
              <line x1={M.x} y1={M.y} x2={t1.T.x} y2={t1.T.y} stroke="#0284C7" strokeWidth="2.2" />
              <line x1={O1.x} y1={O1.y} x2={t1.T.x} y2={t1.T.y} stroke="#0284C7" strokeWidth="1" strokeDasharray="2 2" />
              <circle cx={t1.T.x} cy={t1.T.y} r="4" fill="#0284C7" />
              <text x={t1.T.x - 16} y={t1.T.y - 6} fontSize="11" fontWeight="bold" fill="#0284C7">T₁</text>
            </>
          )}
          {t2 && (
            <>
              <line x1={M.x} y1={M.y} x2={t2.T.x} y2={t2.T.y} stroke="#D97706" strokeWidth="2.2" />
              <line x1={O2.x} y1={O2.y} x2={t2.T.x} y2={t2.T.y} stroke="#D97706" strokeWidth="1" strokeDasharray="2 2" />
              <circle cx={t2.T.x} cy={t2.T.y} r="4" fill="#D97706" />
              <text x={t2.T.x + 8} y={t2.T.y - 6} fontSize="11" fontWeight="bold" fill="#D97706">T₂</text>
            </>
          )}

          {/* Điểm O1, O2, A, B, M */}
          <circle cx={O1.x} cy={O1.y} r="3.5" fill="#0284C7" />
          <text x={O1.x - 16} y={O1.y + 14} fontSize="11" fontWeight="bold" fill="#0284C7">O₁</text>
          <circle cx={O2.x} cy={O2.y} r="3.5" fill="#D97706" />
          <text x={O2.x + 6} y={O2.y + 14} fontSize="11" fontWeight="bold" fill="#D97706">O₂</text>
          <circle cx={A.x} cy={A.y} r="4.5" fill="#065F46" />
          <text x={A.x + 7} y={A.y + 4} fontSize="11" fontWeight="bold" fill="#065F46">A</text>
          <circle cx={B.x} cy={B.y} r="4.5" fill="#065F46" />
          <text x={B.x + 7} y={B.y + 10} fontSize="11" fontWeight="bold" fill="#065F46">B</text>
          <circle cx={M.x} cy={M.y} r="5.5" fill="#BE123C" />
          <text x={M.x + 8} y={M.y + 4} fontSize="12" fontWeight="bold" fill="#BE123C">M</text>
        </svg>

        <div className="space-y-3">
          <label className="flex flex-col gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
            <span>Trượt điểm M ngoài đoạn AB (y = {yM})</span>
            <input
              type="range"
              min={24}
              max={102}
              value={yM}
              onChange={(e) => setYM(Number(e.target.value))}
              className="accent-[#BE123C]"
            />
          </label>

          {t1 && t2 && (
            <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 p-4 space-y-2 text-xs font-mono">
              <div className="font-sans font-bold text-[#065F46] dark:text-emerald-300">
                Phương tích từ M tới hai đường tròn:
              </div>
              <div>MT₁² = MA·MB = {power.toFixed(1)} ⇒ MT₁ = {t1.len.toFixed(2)}</div>
              <div>MT₂² = MA·MB = {power.toFixed(1)} ⇒ MT₂ = {t2.len.toFixed(2)}</div>
              <div className="text-sm font-extrabold text-[#065F46] dark:text-emerald-300">
                ⇒ MT₁ = MT₂ = {t1.len.toFixed(2)} (luôn bằng nhau!)
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** 3. hh-8-symmedian: Đường đối trung & Định lý Ptolemy */
export function SymmedianPtolemyLab() {
  const [tab, setTab] = useState('symmedian');
  const [angleA, setAngleA] = useState(-115); // độ trên đường tròn (O)
  const [showTangents, setShowTangents] = useState(true);
  const [deltaR, setDeltaR] = useState(0); // 0 = D thuộc (O)
  const [angleD, setAngleD] = useState(82);

  const O = { x: 195, y: 150 };
  const R = 95;
  const ptOnCircle = (deg, rad = R) => {
    const r = (deg * Math.PI) / 180;
    return { x: O.x + rad * Math.cos(r), y: O.y + rad * Math.sin(r) };
  };

  const A = ptOnCircle(angleA);
  const B = ptOnCircle(150);
  const C = ptOnCircle(30);
  const M = { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 };

  // Tiếp tuyến tại B và C cắt nhau tại T
  const tanB = { x: B.x - (B.y - O.y), y: B.y + (B.x - O.x) };
  const tanC = { x: C.x - (C.y - O.y), y: C.y + (C.x - O.x) };
  const T = lineIntersect(B, tanB, C, tanC);
  const K = T ? lineIntersect(A, T, B, C) : null;

  // Phân giác AD
  const ab = dist(A, B);
  const ac = dist(A, C);
  const D_bis = {
    x: (ac * B.x + ab * C.x) / (ab + ac),
    y: (ac * B.y + ab * C.y) / (ab + ac),
  };

  // Ptolemy D
  const D_pt = ptOnCircle(angleD, R + deltaR);
  const ptolemyLHS = dist(A, B) * dist(C, D_pt) + dist(A, D_pt) * dist(B, C);
  const ptolemyRHS = dist(A, C) * dist(B, D_pt);

  return (
    <section className="card-hub p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
          Lab Đường đối trung (Symmedian) &amp; BĐT Ptolemy
        </h3>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setTab('symmedian')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
              tab === 'symmedian'
                ? 'bg-[#065F46] text-white border-[#065F46]'
                : 'bg-white dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
            }`}
          >
            Đường đối trung (hh-11a)
          </button>
          <button
            type="button"
            onClick={() => setTab('ptolemy')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
              tab === 'ptolemy'
                ? 'bg-[#065F46] text-white border-[#065F46]'
                : 'bg-white dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
            }`}
          >
            Ptolemy (hh-11b)
          </button>
        </div>
      </div>

      {tab === 'symmedian' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
          <svg viewBox="0 0 390 340" className="w-full rounded-xl bg-[#F6F7F4] dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C]">
            <circle cx={O.x} cy={O.y} r={R} fill="none" stroke="#94A3B8" strokeWidth="1.5" />
            <polygon
              points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
              fill="rgba(6, 95, 70, 0.08)"
              stroke="#0F172A"
              strokeWidth="2"
            />
            <line x1={A.x} y1={A.y} x2={M.x} y2={M.y} stroke="#0284C7" strokeWidth="1.8" />
            <line x1={A.x} y1={A.y} x2={D_bis.x} y2={D_bis.y} stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
            {showTangents && T && (
              <>
                <line x1={B.x} y1={B.y} x2={T.x} y2={T.y} stroke="#D97706" strokeWidth="1.5" strokeDasharray="3 3" />
                <line x1={C.x} y1={C.y} x2={T.x} y2={T.y} stroke="#D97706" strokeWidth="1.5" strokeDasharray="3 3" />
                <line x1={A.x} y1={A.y} x2={T.x} y2={T.y} stroke="#BE123C" strokeWidth="2.2" />
                <circle cx={T.x} cy={T.y} r="4.5" fill="#D97706" />
                <text x={T.x + 8} y={T.y + 4} fontSize="11" fontWeight="bold" fill="#D97706">T</text>
              </>
            )}
            {K && (
              <>
                <circle cx={K.x} cy={K.y} r="4" fill="#BE123C" />
                <text x={K.x - 4} y={K.y + 15} fontSize="11" fontWeight="bold" fill="#BE123C">K</text>
              </>
            )}
            <circle cx={M.x} cy={M.y} r="4" fill="#0284C7" />
            <text x={M.x - 4} y={M.y + 15} fontSize="11" fontWeight="bold" fill="#0284C7">M</text>
            <text x={A.x} y={A.y - 10} textAnchor="middle" fontSize="12" fontWeight="bold" fill="#0F172A">A</text>
            <text x={B.x - 14} y={B.y + 6} fontSize="12" fontWeight="bold" fill="#0F172A">B</text>
            <text x={C.x + 8} y={C.y + 6} fontSize="12" fontWeight="bold" fill="#0F172A">C</text>
          </svg>

          <div className="space-y-3">
            <label className="flex flex-col gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Di chuyển đỉnh A trên cung lớn BC (góc {angleA}°)</span>
              <input
                type="range"
                min={-155}
                max={-35}
                value={angleA}
                onChange={(e) => setAngleA(Number(e.target.value))}
                className="accent-[#065F46]"
              />
            </label>
            <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={showTangents}
                onChange={(e) => setShowTangents(e.target.checked)}
                className="accent-[#D97706]"
              />
              <span>Hiện 2 tiếp tuyến tại B, C cắt nhau tại T</span>
            </label>
            {K && (
              <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 p-3.5 text-xs font-mono space-y-1.5">
                <div className="font-sans font-bold text-[#BE123C]">
                  Đường đối trung AK luôn đi qua giao điểm T của 2 tiếp tuyến!
                </div>
                <div>KB / KC = {(dist(K, B) / dist(K, C)).toFixed(3)}</div>
                <div>AB² / AC² = {((ab * ab) / (ac * ac)).toFixed(3)}</div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
          <svg viewBox="0 0 390 300" className="w-full rounded-xl bg-[#F6F7F4] dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C]">
            <circle cx={O.x} cy={O.y} r={R} fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
            <polygon
              points={`${A.x},${A.y} ${B.x},${B.y} ${D_pt.x},${D_pt.y} ${C.x},${C.y}`}
              fill="rgba(2, 132, 199, 0.08)"
              stroke="#0F172A"
              strokeWidth="2"
            />
            <line x1={A.x} y1={A.y} x2={D_pt.x} y2={D_pt.y} stroke="#D97706" strokeWidth="1.8" />
            <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke="#D97706" strokeWidth="1.8" />
            <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke="#065F46" strokeWidth="2" />
            <line x1={B.x} y1={B.y} x2={D_pt.x} y2={D_pt.y} stroke="#065F46" strokeWidth="2" />
            <circle cx={D_pt.x} cy={D_pt.y} r="5.5" fill={deltaR === 0 ? '#065F46' : '#BE123C'} />
            <text x={D_pt.x + 8} y={D_pt.y + 14} fontSize="12" fontWeight="bold" fill={deltaR === 0 ? '#065F46' : '#BE123C'}>D</text>
            <text x={A.x} y={A.y - 10} textAnchor="middle" fontSize="12" fontWeight="bold">A</text>
            <text x={B.x - 14} y={B.y + 6} fontSize="12" fontWeight="bold">B</text>
            <text x={C.x + 8} y={C.y + 6} fontSize="12" fontWeight="bold">C</text>
          </svg>

          <div className="space-y-3">
            <label className="flex flex-col gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Độ lệch D khỏi đường tròn (ΔR = {deltaR}px)</span>
              <input
                type="range"
                min={-30}
                max={30}
                step={5}
                value={deltaR}
                onChange={(e) => setDeltaR(Number(e.target.value))}
                className="accent-[#065F46]"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Vị trí góc của D ({angleD}°)</span>
              <input
                type="range"
                min={55}
                max={130}
                value={angleD}
                onChange={(e) => setAngleD(Number(e.target.value))}
                className="accent-[#D97706]"
              />
            </label>
            <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 p-3.5 text-xs font-mono space-y-1.5">
              <div>AB·CD + AD·BC = {(ptolemyLHS / 1000).toFixed(2)}</div>
              <div>AC·BD = {(ptolemyRHS / 1000).toFixed(2)}</div>
              <div className={`text-sm font-extrabold ${deltaR === 0 ? 'text-[#065F46] dark:text-emerald-300' : 'text-[#D97706]'}`}>
                {deltaR === 0 ? 'D ∈ (O) ⇒ Dấu "=" xảy ra!' : 'D ∉ (O) ⇒ BĐT ngặt (>)'}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
