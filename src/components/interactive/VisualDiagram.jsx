import { useMemo, useState } from 'react';
import { Eye, EyeOff, Layers, Sparkles } from 'lucide-react';

/* ===================== Analytical Geometry Helpers ===================== */
function lineIntersection(p1, p2, p3, p4) {
  const x1 = p1[0], y1 = p1[1], x2 = p2[0], y2 = p2[1];
  const x3 = p3[0], y3 = p3[1], x4 = p4[0], y4 = p4[1];
  const den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
  if (Math.abs(den) < 1e-9) return [(x1 + x2) / 2, (y1 + y2) / 2];
  const px = ((x1 * y2 - y1 * x2) * (x3 - x4) - (x1 - x2) * (x3 * y4 - y3 * x4)) / den;
  const py = ((x1 * y2 - y1 * x2) * (y3 - y4) - (y1 - y2) * (x3 * y4 - y3 * x4)) / den;
  return [px, py];
}

function projectPointToLine(P, A, B) {
  const dx = B[0] - A[0];
  const dy = B[1] - A[1];
  const len2 = dx * dx + dy * dy;
  if (len2 < 1e-9) return A;
  const t = ((P[0] - A[0]) * dx + (P[1] - A[1]) * dy) / len2;
  return [A[0] + t * dx, A[1] + t * dy];
}

function secondCircleIntersection(P, dirPt, O, R) {
  const dx = dirPt[0] - P[0];
  const dy = dirPt[1] - P[1];
  const a = dx * dx + dy * dy;
  const fx = P[0] - O[0];
  const fy = P[1] - O[1];
  const b = 2 * (fx * dx + fy * dy);
  const t = -b / a;
  return [P[0] + t * dx, P[1] + t * dy];
}

function rightAnglePath(V, P1, P2, size = 9) {
  const v1x = P1[0] - V[0], v1y = P1[1] - V[1];
  const l1 = Math.hypot(v1x, v1y) || 1;
  const u1x = (v1x / l1) * size, u1y = (v1y / l1) * size;

  const v2x = P2[0] - V[0], v2y = P2[1] - V[1];
  const l2 = Math.hypot(v2x, v2y) || 1;
  const u2x = (v2x / l2) * size, u2y = (v2y / l2) * size;

  const pA = [V[0] + u1x, V[1] + u1y];
  const pB = [V[0] + u1x + u2x, V[1] + u1y + u2y];
  const pC = [V[0] + u2x, V[1] + u2y];
  return `M ${pA[0].toFixed(1)} ${pA[1].toFixed(1)} L ${pB[0].toFixed(1)} ${pB[1].toFixed(1)} L ${pC[0].toFixed(1)} ${pC[1].toFixed(1)}`;
}

function midPt(A, B) {
  return [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
}

function dist(A, B) {
  return Math.hypot(A[0] - B[0], A[1] - B[1]);
}

/* ===================== 1. Plane Geometry: Hanoi 2025 ===================== */
function PlaneHN2025() {
  const [showCyclic, setShowCyclic] = useState(true);
  const [showDiameter, setShowDiameter] = useState(true);
  const [showOrthocenter, setShowOrthocenter] = useState(false);

  const geo = useMemo(() => {
    const O = [220, 170];
    const R = 115;
    const ptOnCircle = (deg) => {
      const rad = (deg * Math.PI) / 180;
      return [O[0] + R * Math.cos(rad), O[1] + R * Math.sin(rad)];
    };
    // Acute triangle ABC with AB < AC
    const A = ptOnCircle(-118);
    const B = ptOnCircle(155);
    const C = ptOnCircle(25);
    const D = projectPointToLine(A, B, C);
    const E = secondCircleIntersection(A, D, O, R);
    const K = projectPointToLine(E, A, B);
    const P = [2 * O[0] - A[0], 2 * O[1] - A[1]];
    const S = lineIntersection(A, O, B, C);
    const BF_foot = projectPointToLine(B, A, C);
    const H = lineIntersection(A, D, B, BF_foot);
    const I = midPt(A, B);
    const M_eb = midPt(E, B);
    const r_eb = dist(E, B) / 2;
    return { O, R, A, B, C, D, E, K, P, S, H, I, M_eb, r_eb };
  }, []);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setShowCyclic((v) => !v)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
            showCyclic
              ? 'bg-sky-600 text-white border-sky-600'
              : 'bg-white dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
          }`}
        >
          {showCyclic ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span>Ý a: Tứ giác nội tiếp EDBK</span>
        </button>
        <button
          type="button"
          onClick={() => setShowDiameter((v) => !v)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
            showDiameter
              ? 'bg-amber-600 text-white border-amber-600'
              : 'bg-white dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
          }`}
        >
          {showDiameter ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span>Ý b: Đường kính phụ AP &amp; điểm S</span>
        </button>
        <button
          type="button"
          onClick={() => setShowOrthocenter((v) => !v)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
            showOrthocenter
              ? 'bg-emerald-600 text-white border-emerald-600'
              : 'bg-white dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
          }`}
        >
          {showOrthocenter ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span>Ý c: Trực tâm H, trung điểm I &amp; SI ⊥ HK</span>
        </button>
      </div>

      <div className="rounded-2xl bg-white dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] p-3 flex justify-center">
        <svg viewBox="0 0 440 340" className="w-full max-w-[460px] h-auto">
          {/* Main Circle (O) */}
          <circle cx={geo.O[0]} cy={geo.O[1]} r={geo.R} fill="none" stroke="#64748B" strokeWidth="1.5" />

          {/* Cyclic circle diameter EB */}
          {showCyclic && (
            <circle
              cx={geo.M_eb[0]}
              cy={geo.M_eb[1]}
              r={geo.r_eb}
              fill="rgba(2, 132, 199, 0.08)"
              stroke="#0284C7"
              strokeWidth="1.5"
              strokeDasharray="5 4"
            />
          )}

          {/* Triangle ABC */}
          <polygon
            points={`${geo.A[0]},${geo.A[1]} ${geo.B[0]},${geo.B[1]} ${geo.C[0]},${geo.C[1]}`}
            fill="rgba(16, 185, 129, 0.05)"
            stroke="#0F172A"
            className="dark:stroke-slate-200"
            strokeWidth="1.8"
          />

          {/* Altitude AE & EK */}
          <line x1={geo.A[0]} y1={geo.A[1]} x2={geo.E[0]} y2={geo.E[1]} stroke="#0284C7" strokeWidth="1.6" />
          <line x1={geo.E[0]} y1={geo.E[1]} x2={geo.K[0]} y2={geo.K[1]} stroke="#0284C7" strokeWidth="1.6" />
          <line x1={geo.E[0]} y1={geo.E[1]} x2={geo.B[0]} y2={geo.B[1]} stroke="#0284C7" strokeWidth="1.2" strokeDasharray="3 3" />

          {/* Right angle marks at D and K */}
          <path d={rightAnglePath(geo.D, geo.A, geo.C, 8)} fill="none" stroke="#0284C7" strokeWidth="1.3" />
          <path d={rightAnglePath(geo.K, geo.E, geo.A, 8)} fill="none" stroke="#0284C7" strokeWidth="1.3" />

          {/* Layer 2: Diameter AP, EC, S */}
          {showDiameter && (
            <>
              <line x1={geo.A[0]} y1={geo.A[1]} x2={geo.P[0]} y2={geo.P[1]} stroke="#D97706" strokeWidth="1.5" strokeDasharray="5 3" />
              <line x1={geo.C[0]} y1={geo.C[1]} x2={geo.P[0]} y2={geo.P[1]} stroke="#D97706" strokeWidth="1.2" strokeDasharray="4 4" />
              <line x1={geo.E[0]} y1={geo.E[1]} x2={geo.C[0]} y2={geo.C[1]} stroke="#D97706" strokeWidth="1.3" />
              <path d={rightAnglePath(geo.C, geo.A, geo.P, 8)} fill="none" stroke="#D97706" strokeWidth="1.3" />
              <circle cx={geo.P[0]} cy={geo.P[1]} r="3.5" fill="#D97706" />
              <text x={geo.P[0] + 6} y={geo.P[1] + 12} fontSize="12" fontWeight="700" fill="#D97706">P</text>
              <circle cx={geo.S[0]} cy={geo.S[1]} r="3.5" fill="#D97706" />
              <text x={geo.S[0] + 5} y={geo.S[1] + 14} fontSize="12" fontWeight="700" fill="#D97706">S</text>
            </>
          )}

          {/* Layer 3: Orthocenter H, midpoint I, SI and HK */}
          {showOrthocenter && (
            <>
              <line x1={geo.S[0]} y1={geo.S[1]} x2={geo.I[0]} y2={geo.I[1]} stroke="#059669" strokeWidth="1.8" />
              <line x1={geo.H[0]} y1={geo.H[1]} x2={geo.K[0]} y2={geo.K[1]} stroke="#BE123C" strokeWidth="1.8" />
              <circle cx={geo.H[0]} cy={geo.H[1]} r="3.5" fill="#BE123C" />
              <text x={geo.H[0] + 6} y={geo.H[1] - 4} fontSize="12" fontWeight="700" fill="#BE123C">H</text>
              <circle cx={geo.I[0]} cy={geo.I[1]} r="3.5" fill="#059669" />
              <text x={geo.I[0] - 14} y={geo.I[1] - 4} fontSize="12" fontWeight="700" fill="#059669">I</text>
            </>
          )}

          {/* Main Points & Labels */}
          {[
            { pt: geo.O, label: 'O', dx: 6, dy: -4, color: '#64748B' },
            { pt: geo.A, label: 'A', dx: -12, dy: -8, color: '#0F172A' },
            { pt: geo.B, label: 'B', dx: -16, dy: 4, color: '#0F172A' },
            { pt: geo.C, label: 'C', dx: 8, dy: 6, color: '#0F172A' },
            { pt: geo.D, label: 'D', dx: -14, dy: -6, color: '#0284C7' },
            { pt: geo.E, label: 'E', dx: -14, dy: 14, color: '#0284C7' },
            { pt: geo.K, label: 'K', dx: -15, dy: -2, color: '#0284C7' },
          ].map((item) => (
            <g key={item.label}>
              <circle cx={item.pt[0]} cy={item.pt[1]} r="3.5" fill={item.color} />
              <text
                x={item.pt[0] + item.dx}
                y={item.pt[1] + item.dy}
                fontSize="12"
                fontWeight="800"
                fill={item.color}
                className="dark:fill-slate-100"
              >
                {item.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

/* ===================== 2. Plane Geometry: Hanoi 2026 ===================== */
function PlaneHN2026() {
  const [showCyclicAHDC, setShowCyclicAHDC] = useState(true);
  const [showCircleEH, setShowCircleEH] = useState(true);
  const [showTriangleHKM, setShowTriangleHKM] = useState(false);

  const geo = useMemo(() => {
    const O = [225, 210];
    const R = 105;
    const B = [O[0] - R, O[1]];
    const C = [O[0] + R, O[1]];
    // A on upper semicircle with AB < AC
    const degA = -126;
    const radA = (degA * Math.PI) / 180;
    const A = [O[0] + R * Math.cos(radA), O[1] + R * Math.sin(radA)];
    // H on AB such that HB > HA (t = 0.36 from A to B)
    const H = [A[0] + 0.36 * (B[0] - A[0]), A[1] + 0.36 * (B[1] - A[1])];
    const D = [H[0], O[1]]; // HD perp BC (BC is horizontal!)
    const E = lineIntersection(H, D, A, C);
    const F = secondCircleIntersection(C, H, O, R);
    // AM perp ED (ED is vertical, so AM is horizontal!)
    const M = lineIntersection(A, [A[0] + 100, A[1]], D, F);
    const K = secondCircleIntersection(B, M, O, R);
    const M_hc = midPt(H, C);
    const r_hc = dist(H, C) / 2;
    const M_eh = midPt(E, H);
    const r_eh = dist(E, H) / 2;
    return { O, R, A, B, C, H, D, E, F, M, K, M_hc, r_hc, M_eh, r_eh };
  }, []);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setShowCyclicAHDC((v) => !v)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
            showCyclicAHDC
              ? 'bg-sky-600 text-white border-sky-600'
              : 'bg-white dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
          }`}
        >
          {showCyclicAHDC ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span>Ý a: 4 điểm A, H, D, C đồng viên</span>
        </button>
        <button
          type="button"
          onClick={() => setShowCircleEH((v) => !v)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
            showCircleEH
              ? 'bg-amber-600 text-white border-amber-600'
              : 'bg-white dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
          }`}
        >
          {showCircleEH ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span>Ý b: 5 điểm E, M, F, H, A ∈ (EH)</span>
        </button>
        <button
          type="button"
          onClick={() => setShowTriangleHKM((v) => !v)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
            showTriangleHKM
              ? 'bg-emerald-600 text-white border-emerald-600'
              : 'bg-white dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
          }`}
        >
          {showTriangleHKM ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span>Ý c: ΔHKM cân tại H (HK = HM = HA)</span>
        </button>
      </div>

      <div className="rounded-2xl bg-white dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] p-3 flex justify-center">
        <svg viewBox="0 0 440 340" className="w-full max-w-[460px] h-auto">
          {/* Main Circle (O) */}
          <circle cx={geo.O[0]} cy={geo.O[1]} r={geo.R} fill="none" stroke="#64748B" strokeWidth="1.5" />

          {/* Circle (HC) */}
          {showCyclicAHDC && (
            <circle
              cx={geo.M_hc[0]}
              cy={geo.M_hc[1]}
              r={geo.r_hc}
              fill="rgba(2, 132, 199, 0.06)"
              stroke="#0284C7"
              strokeWidth="1.4"
              strokeDasharray="5 4"
            />
          )}

          {/* Circle (EH) */}
          {showCircleEH && (
            <circle
              cx={geo.M_eh[0]}
              cy={geo.M_eh[1]}
              r={geo.r_eh}
              fill="rgba(217, 119, 6, 0.08)"
              stroke="#D97706"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
          )}

          {/* Triangle ABC */}
          <polygon
            points={`${geo.A[0]},${geo.A[1]} ${geo.B[0]},${geo.B[1]} ${geo.C[0]},${geo.C[1]}`}
            fill="none"
            stroke="#0F172A"
            className="dark:stroke-slate-200"
            strokeWidth="1.8"
          />

          {/* Line ED (extended to E) and AC extended to E */}
          <line x1={geo.E[0]} y1={geo.E[1]} x2={geo.D[0]} y2={geo.D[1]} stroke="#0284C7" strokeWidth="1.6" />
          <line x1={geo.E[0]} y1={geo.E[1]} x2={geo.A[0]} y2={geo.A[1]} stroke="#64748B" strokeWidth="1.3" strokeDasharray="3 3" />

          {/* Right angles at A and D */}
          <path d={rightAnglePath(geo.A, geo.B, geo.C, 8)} fill="none" stroke="#0284C7" strokeWidth="1.3" />
          <path d={rightAnglePath(geo.D, geo.H, geo.C, 8)} fill="none" stroke="#0284C7" strokeWidth="1.3" />

          {/* Layer 2: CH->F, EB, DF->M, AM */}
          {showCircleEH && (
            <>
              <line x1={geo.C[0]} y1={geo.C[1]} x2={geo.F[0]} y2={geo.F[1]} stroke="#D97706" strokeWidth="1.3" />
              <line x1={geo.E[0]} y1={geo.E[1]} x2={geo.B[0]} y2={geo.B[1]} stroke="#D97706" strokeWidth="1.2" strokeDasharray="4 3" />
              <line x1={geo.D[0]} y1={geo.D[1]} x2={geo.M[0]} y2={geo.M[1]} stroke="#D97706" strokeWidth="1.4" />
              <line x1={geo.A[0]} y1={geo.A[1]} x2={geo.M[0]} y2={geo.M[1]} stroke="#D97706" strokeWidth="1.5" />
              <path d={rightAnglePath(geo.M, geo.E, geo.H, 7)} fill="none" stroke="#D97706" strokeWidth="1.2" />
              <circle cx={geo.F[0]} cy={geo.F[1]} r="3.5" fill="#D97706" />
              <text x={geo.F[0] - 14} y={geo.F[1] - 4} fontSize="12" fontWeight="700" fill="#D97706">F</text>
              <circle cx={geo.M[0]} cy={geo.M[1]} r="3.5" fill="#D97706" />
              <text x={geo.M[0] - 16} y={geo.M[1] - 4} fontSize="12" fontWeight="700" fill="#D97706">M</text>
            </>
          )}

          {/* Layer 3: BM -> K and triangle HKM */}
          {showTriangleHKM && (
            <>
              <line x1={geo.B[0]} y1={geo.B[1]} x2={geo.M[0]} y2={geo.M[1]} stroke="#059669" strokeWidth="1.5" />
              <polygon
                points={`${geo.H[0]},${geo.H[1]} ${geo.K[0]},${geo.K[1]} ${geo.M[0]},${geo.M[1]}`}
                fill="rgba(5, 150, 105, 0.16)"
                stroke="#059669"
                strokeWidth="1.8"
              />
              <circle cx={geo.K[0]} cy={geo.K[1]} r="3.5" fill="#059669" />
              <text x={geo.K[0] - 15} y={geo.K[1] + 4} fontSize="12" fontWeight="700" fill="#059669">K</text>
            </>
          )}

          {[
            { pt: geo.O, label: 'O', dx: -4, dy: 16, color: '#64748B' },
            { pt: geo.A, label: 'A', dx: 4, dy: -8, color: '#0F172A' },
            { pt: geo.B, label: 'B', dx: -16, dy: 5, color: '#0F172A' },
            { pt: geo.C, label: 'C', dx: 8, dy: 5, color: '#0F172A' },
            { pt: geo.H, label: 'H', dx: 7, dy: 4, color: '#BE123C' },
            { pt: geo.D, label: 'D', dx: -4, dy: 16, color: '#0284C7' },
            { pt: geo.E, label: 'E', dx: -4, dy: -8, color: '#0284C7' },
          ].map((item) => (
            <g key={item.label}>
              <circle cx={item.pt[0]} cy={item.pt[1]} r="3.5" fill={item.color} />
              <text
                x={item.pt[0] + item.dx}
                y={item.pt[1] + item.dy}
                fontSize="12"
                fontWeight="800"
                fill={item.color}
                className="dark:fill-slate-100"
              >
                {item.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

/* ===================== 3. Solid: Cylinder & Water Drop ===================== */
function SolidCylinderWater() {
  const [showSlice, setShowSlice] = useState(true);
  const [deltaH, setDeltaH] = useState(40);
  const R = 50;
  const H = 150;
  const volUsed = Math.round(3.14 * R * R * deltaH);

  // Map height 0..150 to y = 235..65 (height 170px)
  const dropPx = (deltaH / H) * 150;
  const topWaterY = 75;
  const newWaterY = topWaterY + dropPx;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setShowSlice((v) => !v)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
            showSlice
              ? 'bg-sky-600 text-white border-sky-600'
              : 'bg-white dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
          }`}
        >
          {showSlice ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span>Hiện cột nước đã dùng (h&apos; = {deltaH} cm)</span>
        </button>

        <label className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300">
          <span>Mực nước hạ Δh = {deltaH} cm</span>
          <input
            type="range"
            min={15}
            max={110}
            step={5}
            value={deltaH}
            onChange={(e) => setDeltaH(Number(e.target.value))}
            className="accent-[#0284C7]"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center rounded-2xl bg-white dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] p-4">
        <div className="flex justify-center">
          <svg viewBox="0 0 280 270" className="w-full max-w-[270px] h-auto">
            {/* Remaining water body */}
            <path
              d={`M 65 ${newWaterY} L 65 230 A 65 18 0 0 0 195 230 L 195 ${newWaterY} Z`}
              fill="rgba(2, 132, 199, 0.28)"
            />
            <ellipse cx="130" cy={newWaterY} rx="65" ry="18" fill="rgba(56, 189, 248, 0.45)" stroke="#0284C7" strokeWidth="1.5" />

            {/* Used water slice */}
            {showSlice && (
              <>
                <path
                  d={`M 65 ${topWaterY} L 65 ${newWaterY} A 65 18 0 0 0 195 ${newWaterY} L 195 ${topWaterY} Z`}
                  fill="rgba(245, 158, 11, 0.22)"
                />
                <ellipse cx="130" cy={topWaterY} rx="65" ry="18" fill="rgba(245, 158, 11, 0.15)" stroke="#D97706" strokeWidth="1.4" strokeDasharray="4 3" />
                <line x1="208" y1={topWaterY} x2="208" y2={newWaterY} stroke="#D97706" strokeWidth="1.8" />
                <text x="215" y={(topWaterY + newWaterY) / 2 + 4} fontSize="11" fontWeight="800" fill="#D97706">
                  h&apos; = {deltaH}
                </text>
              </>
            )}

            {/* Outer Cylinder */}
            <ellipse cx="130" cy="60" rx="65" ry="18" fill="none" stroke="#334155" className="dark:stroke-slate-300" strokeWidth="1.8" />
            <line x1="65" y1="60" x2="65" y2="230" stroke="#334155" className="dark:stroke-slate-300" strokeWidth="1.8" />
            <line x1="195" y1="60" x2="195" y2="230" stroke="#334155" className="dark:stroke-slate-300" strokeWidth="1.8" />
            <path d="M 65 230 A 65 18 0 0 0 195 230" fill="none" stroke="#334155" className="dark:stroke-slate-300" strokeWidth="1.8" />
            <path d="M 65 230 A 65 18 0 0 1 195 230" fill="none" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 3" />

            {/* Radius R */}
            <line x1="130" y1="230" x2="195" y2="230" stroke="#059669" strokeWidth="1.8" />
            <circle cx="130" cy="230" r="3" fill="#059669" />
            <text x="150" y="224" fontSize="11" fontWeight="800" fill="#059669">R = 50 cm</text>

            {/* Total height h */}
            <line x1="45" y1="60" x2="45" y2="230" stroke="#64748B" strokeWidth="1.3" strokeDasharray="3 3" />
            <text x="8" y="150" fontSize="11" fontWeight="800" fill="#64748B">h=150</text>
          </svg>
        </div>

        <div className="space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
          <div className="font-extrabold text-slate-900 dark:text-white">
            Bản chất cột nước đã dùng (Đề Sở HN 2025)
          </div>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            Phần nước đã dùng (khối màu vàng) chính là một <strong>hình trụ</strong> có cùng bán kính đáy{' '}
            <span className="font-mono font-bold text-emerald-700 dark:text-emerald-300">R = 50 cm</span> và chiều cao bằng đúng độ hạ mực nước{' '}
            <span className="font-mono font-bold text-amber-700 dark:text-amber-300">h&apos; = {deltaH} cm</span>.
          </p>
          <div className="rounded-xl bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800 p-3 font-mono text-xs space-y-1">
            <div>V_dùng = π · R² · h&apos; ≈ 3,14 · 50² · {deltaH}</div>
            <div className="text-sm font-extrabold text-[#0284C7] dark:text-sky-300">
              ≈ {volUsed.toLocaleString('vi-VN')} cm³ = {(volUsed / 1000).toFixed(1)} lít
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===================== 4. Solid: Cone + Hemisphere & Sphere Overflow ===================== */
function SolidConeSphere() {
  const [mode, setMode] = useState('composite'); // 'composite' | 'overflow'
  const [showAux, setShowAux] = useState(true);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setMode('composite')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
            mode === 'composite'
              ? 'bg-[#065F46] text-white border-[#065F46]'
              : 'bg-white dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
          }`}
        >
          Khối ghép: Bán cầu + Hình nón
        </button>
        <button
          type="button"
          onClick={() => setMode('overflow')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
            mode === 'overflow'
              ? 'bg-[#0284C7] text-white border-[#0284C7]'
              : 'bg-white dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
          }`}
        >
          Thả bi cầu vào cốc trụ nước tràn
        </button>
        <button
          type="button"
          onClick={() => setShowAux((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border bg-white dark:bg-[#0B1311] text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-700 cursor-pointer"
        >
          {showAux ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span>{showAux ? 'Ẩn đường phụ (R, h, l)' : 'Hiện đường phụ (R, h, l)'}</span>
        </button>
      </div>

      <div className="rounded-2xl bg-white dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] p-4 flex justify-center">
        {mode === 'composite' ? (
          <svg viewBox="0 0 340 250" className="w-full max-w-[340px] h-auto">
            {/* Cone top */}
            <path d="M 85 115 L 170 30 L 255 115" fill="rgba(245, 158, 11, 0.14)" stroke="#D97706" strokeWidth="1.8" />
            {/* Hemisphere bottom */}
            <path d="M 85 115 A 85 85 0 0 0 255 115" fill="rgba(16, 185, 129, 0.14)" stroke="#059669" strokeWidth="1.8" />
            {/* Shared base ellipse */}
            <ellipse cx="170" cy="115" rx="85" ry="20" fill="rgba(245, 158, 11, 0.08)" stroke="#475569" strokeWidth="1.4" strokeDasharray="4 3" />

            {showAux && (
              <>
                {/* Height h */}
                <line x1="170" y1="30" x2="170" y2="115" stroke="#BE123C" strokeWidth="1.8" strokeDasharray="4 3" />
                {/* Radius R */}
                <line x1="170" y1="115" x2="255" y2="115" stroke="#059669" strokeWidth="1.8" />
                {/* Right angle */}
                <path d="M 170 105 L 180 105 L 180 115" fill="none" stroke="#BE123C" strokeWidth="1.3" />
                {/* Labels */}
                <text x="150" y="78" fontSize="12" fontWeight="800" fill="#BE123C">h = 12</text>
                <text x="200" y="109" fontSize="12" fontWeight="800" fill="#059669">R = 25</text>
                <text x="220" y="68" fontSize="12" fontWeight="800" fill="#D97706">l = √(h²+R²)</text>
                <text x="128" y="222" fontSize="11" fontWeight="700" fill="#059669">
                  V = V_bán cầu + V_nón
                </text>
              </>
            )}
          </svg>
        ) : (
          <svg viewBox="0 0 340 250" className="w-full max-w-[340px] h-auto">
            {/* Cylinder water */}
            <path d="M 105 55 L 105 205 A 65 16 0 0 0 235 205 L 235 55 Z" fill="rgba(2, 132, 199, 0.18)" />
            <ellipse cx="170" cy="55" rx="65" ry="16" fill="rgba(56, 189, 248, 0.25)" stroke="#0284C7" strokeWidth="1.6" />
            <line x1="105" y1="55" x2="105" y2="205" stroke="#334155" className="dark:stroke-slate-300" strokeWidth="1.8" />
            <line x1="235" y1="55" x2="235" y2="205" stroke="#334155" className="dark:stroke-slate-300" strokeWidth="1.8" />
            <path d="M 105 205 A 65 16 0 0 0 235 205" fill="none" stroke="#334155" className="dark:stroke-slate-300" strokeWidth="1.8" />

            {/* Submerged iron sphere */}
            <circle cx="170" cy="160" r="38" fill="rgba(190, 18, 60, 0.2)" stroke="#BE123C" strokeWidth="1.8" />
            <ellipse cx="170" cy="160" rx="38" ry="10" fill="none" stroke="#BE123C" strokeWidth="1.1" strokeDasharray="3 3" />

            {showAux && (
              <>
                <line x1="170" y1="160" x2="208" y2="160" stroke="#BE123C" strokeWidth="1.6" />
                <text x="174" y="153" fontSize="11" fontWeight="800" fill="#BE123C">R_c = 3</text>
                <line x1="170" y1="55" x2="235" y2="55" stroke="#0284C7" strokeWidth="1.5" />
                <text x="184" y="49" fontSize="11" fontWeight="800" fill="#0284C7">R_t = 5</text>
                <text x="58" y="135" fontSize="11" fontWeight="800" fill="#475569">h = 10</text>
                <text x="95" y="238" fontSize="11" fontWeight="700" fill="#0284C7">
                  V_nước tràn = V_bi = (4/3)πR_c³
                </text>
              </>
            )}
          </svg>
        )}
      </div>
    </div>
  );
}

/* ===================== 5. Stats Pie & Interval Visual ===================== */
function StatsPieVisual() {
  const items = [
    { name: 'Tuấn', pct: 30, deg: 108, color: '#0284C7' },
    { name: 'Trường', pct: 25, deg: 90, color: '#059669' },
    { name: 'An', pct: 10, deg: 36, color: '#D97706' },
    { name: 'Linh', pct: 35, deg: 126, color: '#BE123C' },
  ];

  let startAngle = -90;
  const cx = 100, cy = 100, r = 78;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center rounded-2xl bg-white dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] p-4">
      <div className="flex justify-center">
        <svg viewBox="0 0 200 200" className="w-48 h-48">
          {items.map((it) => {
            const endAngle = startAngle + it.deg;
            const x1 = cx + r * Math.cos((startAngle * Math.PI) / 180);
            const y1 = cy + r * Math.sin((startAngle * Math.PI) / 180);
            const x2 = cx + r * Math.cos((endAngle * Math.PI) / 180);
            const y2 = cy + r * Math.sin((endAngle * Math.PI) / 180);
            const largeArc = it.deg > 180 ? 1 : 0;
            const d = `M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`;
            const mid = ((startAngle + endAngle) / 2) * (Math.PI / 180);
            const tx = cx + r * 0.62 * Math.cos(mid);
            const ty = cy + r * 0.62 * Math.sin(mid);
            startAngle = endAngle;
            return (
              <g key={it.name}>
                <path d={d} fill={it.color} fillOpacity="0.82" stroke="#ffffff" strokeWidth="2" />
                <text x={tx} y={ty} textAnchor="middle" dominantBaseline="central" fontSize="11" fontWeight="800" fill="#ffffff">
                  {it.pct}%
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="space-y-3 text-xs">
        <div className="font-extrabold text-sm text-slate-900 dark:text-white">
          Quy đổi Biểu đồ Quạt tròn &amp; Nửa khoảng [a; b)
        </div>
        <div className="grid grid-cols-2 gap-2">
          {items.map((it) => (
            <div key={it.name} className="flex items-center gap-2 rounded-lg bg-slate-50 dark:bg-[#101C19] px-2.5 py-1.5 border border-slate-200 dark:border-[#1E322C]">
              <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: it.color }} />
              <span className="font-bold text-slate-800 dark:text-slate-100">{it.name}:</span>
              <span className="font-mono text-slate-600 dark:text-slate-300">{it.deg}°</span>
            </div>
          ))}
        </div>
        <div className="rounded-xl bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800 p-3 space-y-1">
          <div className="font-bold text-[#0284C7] dark:text-sky-300">Quy ước nửa khoảng [40; 50) vs [50; 60):</div>
          <svg viewBox="0 0 240 42" className="w-full h-10">
            <line x1="15" y1="22" x2="225" y2="22" stroke="#94A3B8" strokeWidth="2" />
            <line x1="40" y1="22" x2="120" y2="22" stroke="#0284C7" strokeWidth="4" />
            <circle cx="40" cy="22" r="5" fill="#0284C7" />
            <circle cx="120" cy="22" r="5" fill="#ffffff" stroke="#0284C7" strokeWidth="2.5" />
            <line x1="125" y1="22" x2="205" y2="22" stroke="#059669" strokeWidth="4" />
            <circle cx="125" cy="22" r="5" fill="#059669" />
            <circle cx="205" cy="22" r="5" fill="#ffffff" stroke="#059669" strokeWidth="2.5" />
            <text x="34" y="39" fontSize="10" fontWeight="700" fill="#0284C7">40</text>
            <text x="114" y="39" fontSize="10" fontWeight="700" fill="#059669">50 (thuộc nhóm phải!)</text>
          </svg>
        </div>
      </div>
    </div>
  );
}

/* ===================== 6. Probability 2D Grid Visual ===================== */
function ProbGridVisual() {
  const [mode, setMode] = useState('no-replace-ordered'); // 'replace' | 'no-replace-ordered' | 'simultaneous'
  const nums = [1, 2, 3, 4];

  const isValidCell = (r, c) => {
    if (mode === 'replace') return true;
    if (mode === 'no-replace-ordered') return r !== c;
    return r < c;
  };

  let total = 0;
  let fav = 0;
  nums.forEach((r) =>
    nums.forEach((c) => {
      if (isValidCell(r, c)) {
        total += 1;
        if ((r + c) % 2 === 1) fav += 1;
      }
    })
  );

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'replace', label: 'Có hoàn lại (n² = 16)' },
          { id: 'no-replace-ordered', label: 'Không hoàn lại – lần lượt (n(n-1) = 12)' },
          { id: 'simultaneous', label: 'Không hoàn lại – đồng thời (n(n-1)/2 = 6)' },
        ].map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
              mode === m.id
                ? 'bg-[#0284C7] text-white border-[#0284C7]'
                : 'bg-white dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="rounded-2xl bg-white dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] p-4 space-y-3">
        <div className="text-xs font-bold text-slate-600 dark:text-slate-300">
          Biến cố N: &ldquo;Tổng hai số là số lẻ&rdquo; (ô màu xanh lá) —{' '}
          <span className="font-mono text-[#065F46] dark:text-emerald-300">
            n(Ω) = {total}, n(N) = {fav} ⇒ P(N) = {fav}/{total}
          </span>
        </div>
        <div className="grid grid-cols-5 gap-1.5 max-w-sm text-center font-mono text-xs">
          <div className="p-2 font-extrabold text-slate-400">L1\L2</div>
          {nums.map((c) => (
            <div key={c} className="p-2 font-extrabold bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-700 dark:text-slate-200">
              {c}
            </div>
          ))}
          {nums.map((r) => (
            <div key={`row-${r}`} className="contents">
              <div className="p-2 font-extrabold bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-700 dark:text-slate-200">
                {r}
              </div>
              {nums.map((c) => {
                const valid = isValidCell(r, c);
                const oddSum = (r + c) % 2 === 1;
                return (
                  <div
                    key={`${r}-${c}`}
                    className={`p-2 rounded-lg border font-bold ${
                      !valid
                        ? 'bg-slate-100/60 dark:bg-slate-900/40 border-dashed border-slate-200 dark:border-slate-800 text-slate-300 dark:text-slate-600'
                        : oddSum
                          ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-400 text-emerald-800 dark:text-emerald-300'
                          : 'bg-white dark:bg-[#101C19] border-slate-200 dark:border-[#1E322C] text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {!valid ? '×' : mode === 'simultaneous' ? `{${r};${c}}` : `(${r};${c})`}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ===================== 7. Interval Clamping Visual (HN 2026) ===================== */
function IntervalClampVisual() {
  return (
    <div className="rounded-2xl bg-white dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] p-4 space-y-2">
      <div className="text-xs font-extrabold text-slate-800 dark:text-slate-100">
        Trục số kẹp khoảng giá trị: −4/3 &lt; P &lt; 1 (Đề Sở HN 2026)
      </div>
      <svg viewBox="0 0 420 95" className="w-full max-w-[440px] h-auto">
        <line x1="20" y1="45" x2="400" y2="45" stroke="#94A3B8" strokeWidth="2" />
        {/* Clamped open interval (-4/3, 1) -> map -2..2 to x=50..370 (80px per unit) */}
        <line x1="103" y1="45" x2="290" y2="45" stroke="#0284C7" strokeWidth="5" />
        {/* Open endpoints */}
        <circle cx="103" cy="45" r="5.5" fill="#ffffff" stroke="#0284C7" strokeWidth="2.5" />
        <text x="86" y="25" fontSize="11" fontWeight="800" fill="#0284C7">−4/3</text>
        <circle cx="290" cy="45" r="5.5" fill="#ffffff" stroke="#0284C7" strokeWidth="2.5" />
        <text x="286" y="25" fontSize="11" fontWeight="800" fill="#0284C7">1</text>

        {/* Integers */}
        {[
          { val: -2, x: 50, inside: false },
          { val: -1, x: 130, inside: true, xSol: 'x = 1/4' },
          { val: 0, x: 210, inside: true, xSol: 'x = 16' },
          { val: 1, x: 290, inside: false },
          { val: 2, x: 370, inside: false },
        ].map((pt) => (
          <g key={pt.val}>
            <line x1={pt.x} y1="38" x2={pt.x} y2="52" stroke="#475569" strokeWidth="1.5" />
            {pt.inside && (
              <>
                <circle cx={pt.x} cy="45" r="6" fill="#059669" />
                <text x={pt.x - 18} y="82" fontSize="10.5" fontWeight="800" fill="#059669">
                  {pt.xSol}
                </text>
              </>
            )}
            <text
              x={pt.x}
              y="66"
              textAnchor="middle"
              fontSize="11"
              fontWeight={pt.inside ? '800' : '600'}
              fill={pt.inside ? '#059669' : '#64748B'}
            >
              {pt.val}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

/* ===================== 8. Tiered Electricity Visual ===================== */
function TieredTariffVisual() {
  const [kwh, setKwh] = useState(230);
  const b1 = Math.min(kwh, 100);
  const b2 = Math.max(0, Math.min(kwh - 100, 100));
  const b3 = Math.max(0, kwh - 200);
  const cost = b1 * 1600 + b2 * 2000 + b3 * 4000;

  return (
    <div className="rounded-2xl bg-white dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-extrabold text-slate-800 dark:text-slate-100">
          Mô phỏng tính tiền điện bậc thang (3 bậc)
        </div>
        <label className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300">
          <span>Tiêu thụ: {kwh} kWh</span>
          <input
            type="range"
            min={50}
            max={300}
            step={10}
            value={kwh}
            onChange={(e) => setKwh(Number(e.target.value))}
            className="accent-[#065F46]"
          />
        </label>
      </div>
      <div className="grid grid-cols-3 gap-2 text-xs">
        <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-2.5">
          <div className="font-bold text-emerald-700 dark:text-emerald-300">Bậc 1 (1–100 kWh)</div>
          <div className="font-mono mt-1">{b1} × 1.600 = {(b1 * 1600).toLocaleString('vi-VN')}đ</div>
        </div>
        <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 p-2.5">
          <div className="font-bold text-amber-700 dark:text-amber-300">Bậc 2 (101–200 kWh)</div>
          <div className="font-mono mt-1">{b2} × 2.000 = {(b2 * 2000).toLocaleString('vi-VN')}đ</div>
        </div>
        <div className="rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 p-2.5">
          <div className="font-bold text-rose-700 dark:text-rose-300">Bậc 3 (&gt;200 kWh)</div>
          <div className="font-mono mt-1">{b3} × 4.000 = {(b3 * 4000).toLocaleString('vi-VN')}đ</div>
        </div>
      </div>
      <div className="text-xs font-mono font-extrabold text-slate-900 dark:text-white">
        Tổng tiền: <span className="text-[#065F46] dark:text-emerald-300">{cost.toLocaleString('vi-VN')} đồng</span>{' '}
        (Trần Bậc 1: 160.000đ · Trần Bậc 2: 360.000đ)
      </div>
    </div>
  );
}

/* ===================== 9. Garden Path Visual ===================== */
function GardenPathVisual() {
  const [mode, setMode] = useState('border'); // 'border' | 'cross'
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setMode('border')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
            mode === 'border'
              ? 'bg-[#065F46] text-white border-[#065F46]'
              : 'bg-white dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
          }`}
        >
          Lối đi bao quanh: (x − 2d)(y − 2d)
        </button>
        <button
          type="button"
          onClick={() => setMode('cross')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
            mode === 'cross'
              ? 'bg-[#D97706] text-white border-[#D97706]'
              : 'bg-white dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
          }`}
        >
          Lối đi chữ thập: (x − d)(y − d)
        </button>
      </div>
      <div className="rounded-2xl bg-white dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] p-4 flex justify-center">
        <svg viewBox="0 0 320 180" className="w-full max-w-[330px] h-auto">
          {mode === 'border' ? (
            <>
              <rect x="40" y="25" width="240" height="125" fill="rgba(217, 119, 6, 0.22)" stroke="#D97706" strokeWidth="1.8" />
              <rect x="65" y="50" width="190" height="75" fill="rgba(16, 185, 129, 0.25)" stroke="#059669" strokeWidth="1.8" />
              <text x="160" y="92" textAnchor="middle" fontSize="12" fontWeight="800" fill="#065F46">
                Đất trồng: (x − 2d)(y − 2d)
              </text>
              <text x="52" y="42" fontSize="10" fontWeight="800" fill="#B45309">d</text>
              <text x="263" y="42" fontSize="10" fontWeight="800" fill="#B45309">d</text>
              <text x="160" y="168" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">Chiều dài x (bị trừ cả 2 đầu!)</text>
            </>
          ) : (
            <>
              <rect x="40" y="25" width="240" height="125" fill="rgba(16, 185, 129, 0.25)" stroke="#059669" strokeWidth="1.8" />
              <rect x="148" y="25" width="24" height="125" fill="rgba(217, 119, 6, 0.35)" stroke="#D97706" strokeWidth="1.2" />
              <rect x="40" y="76" width="240" height="24" fill="rgba(217, 119, 6, 0.35)" stroke="#D97706" strokeWidth="1.2" />
              <text x="160" y="168" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">
                Dồn 4 ô trồng lại thành hình chữ nhật (x − d)(y − d)
              </text>
            </>
          )}
        </svg>
      </div>
    </div>
  );
}

/* ===================== 10. Parabola & Line Intersection ===================== */
function ParabolaLineVisual() {
  const [mode, setMode] = useState('right'); // 'right' | 'opposite'
  // Map x in [-3, 3] to [40, 280] (40px/unit), y in [-1, 5] to [170, 20] (25px/unit)
  const toX = (x) => 160 + x * 40;
  const toY = (y) => 155 - y * 24;
  const paraPts = [];
  for (let x = -2.4; x <= 2.41; x += 0.1) {
    paraPts.push(`${toX(x).toFixed(1)},${toY(x * x).toFixed(1)}`);
  }

  // Right side: y = 3x - 2 -> x1 = 1, x2 = 2
  // Opposite side: y = 0.5x + 1.5 -> x1 = -1, x2 = 1.5
  const lineEnd1 = mode === 'right' ? [0.2, 3 * 0.2 - 2] : [-2.2, 0.5 * -2.2 + 1.5];
  const lineEnd2 = mode === 'right' ? [2.3, 3 * 2.3 - 2] : [2.3, 0.5 * 2.3 + 1.5];
  const pt1 = mode === 'right' ? [1, 1] : [-1, 1];
  const pt2 = mode === 'right' ? [2, 4] : [1.5, 2.25];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setMode('right')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
            mode === 'right'
              ? 'bg-[#065F46] text-white border-[#065F46]'
              : 'bg-white dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
          }`}
        >
          Cùng bên phải Oy (Δ &gt; 0, S &gt; 0, P &gt; 0)
        </button>
        <button
          type="button"
          onClick={() => setMode('opposite')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
            mode === 'opposite'
              ? 'bg-[#0284C7] text-white border-[#0284C7]'
              : 'bg-white dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
          }`}
        >
          Hai phía trục Oy (ac &lt; 0)
        </button>
      </div>
      <div className="rounded-2xl bg-white dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] p-3 flex justify-center">
        <svg viewBox="0 0 320 190" className="w-full max-w-[340px] h-auto">
          <line x1="30" y1={toY(0)} x2="290" y2={toY(0)} stroke="#94A3B8" strokeWidth="1.4" />
          <line x1={toX(0)} y1="15" x2={toX(0)} y2="180" stroke="#94A3B8" strokeWidth="1.4" />
          <text x="284" y={toY(0) - 5} fontSize="11" fontWeight="700" fill="#64748B">x</text>
          <text x={toX(0) + 6} y="24" fontSize="11" fontWeight="700" fill="#64748B">y</text>

          <polyline points={paraPts.join(' ')} fill="none" stroke="#0284C7" strokeWidth="2.2" />
          <line
            x1={toX(lineEnd1[0])}
            y1={toY(lineEnd1[1])}
            x2={toX(lineEnd2[0])}
            y2={toY(lineEnd2[1])}
            stroke="#D97706"
            strokeWidth="2"
          />

          {[pt1, pt2].map((p, idx) => (
            <g key={idx}>
              <line x1={toX(p[0])} y1={toY(p[1])} x2={toX(p[0])} y2={toY(0)} stroke="#059669" strokeWidth="1.2" strokeDasharray="3 3" />
              <circle cx={toX(p[0])} cy={toY(p[1])} r="4.2" fill="#BE123C" />
              <text x={toX(p[0]) - 6} y={toY(0) + 14} fontSize="11" fontWeight="800" fill="#059669">
                x{idx + 1}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

/* ===================== 11. Solid: Prism Tent & Open Tank ===================== */
function SolidPrismTent() {
  const [showAux, setShowAux] = useState(true);
  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={() => setShowAux((v) => !v)}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border bg-white dark:bg-[#0B1311] text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-700 cursor-pointer"
      >
        {showAux ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
        <span>{showAux ? 'Ẩn đường cao MH & chú thích' : 'Hiện đường cao MH & chú thích'}</span>
      </button>
      <div className="rounded-2xl bg-white dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] p-4 flex justify-center">
        <svg viewBox="0 0 360 210" className="w-full max-w-[360px] h-auto">
          {/* Back triangle BNC */}
          <polygon points="210,140 310,140 260,55" fill="rgba(16, 185, 129, 0.08)" stroke="#94A3B8" strokeWidth="1.3" strokeDasharray="4 3" />
          {/* Roof faces */}
          <polygon points="100,85 260,55 310,140 150,170" fill="rgba(2, 132, 199, 0.14)" stroke="#0284C7" strokeWidth="1.6" />
          {/* Front triangle AMD */}
          <polygon points="50,170 150,170 100,85" fill="rgba(245, 158, 11, 0.16)" stroke="#D97706" strokeWidth="2" />
          {/* Labels */}
          <text x="95" y="78" fontSize="12" fontWeight="800" fill="#D97706">M</text>
          <text x="38" y="176" fontSize="12" fontWeight="800" fill="#0F172A">A</text>
          <text x="154" y="176" fontSize="12" fontWeight="800" fill="#0F172A">D</text>
          <text x="260" y="48" fontSize="12" fontWeight="800" fill="#64748B">N</text>
          <text x="315" y="145" fontSize="12" fontWeight="800" fill="#64748B">C</text>
          <text x="180" y="62" fontSize="11" fontWeight="800" fill="#0284C7">Chiều dài 10 m</text>
          <text x="52" y="124" fontSize="11" fontWeight="800" fill="#D97706">3 m</text>
          <text x="96" y="188" fontSize="11" fontWeight="800" fill="#059669">x (m)</text>

          {showAux && (
            <>
              <line x1="100" y1="85" x2="100" y2="170" stroke="#BE123C" strokeWidth="1.8" strokeDasharray="4 3" />
              <path d="M 100 160 L 110 160 L 110 170" fill="none" stroke="#BE123C" strokeWidth="1.3" />
              <text x="105" y="138" fontSize="10.5" fontWeight="800" fill="#BE123C">MH = √(36−x²)/2</text>
            </>
          )}
        </svg>
      </div>
    </div>
  );
}

/* ===================== 12. Discrete Integer Optimization Visual ===================== */
function DiscreteOptVisual() {
  const pts = [5, 6, 7, 8, 9, 10].map((x) => ({
    x,
    p: (35 + x) * (1000 - 20 * x),
  }));
  return (
    <div className="rounded-2xl bg-white dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] p-4 space-y-2.5">
      <div className="text-xs font-extrabold text-slate-800 dark:text-slate-100">
        Điểm rơi liên tục x = 7,5 ∉ ℕ* ⇒ hai điểm nguyên kề nhau x = 7 và x = 8 cùng đạt Max (Đề Sở HN 2025)
      </div>
      <div className="grid grid-cols-6 gap-2 text-center font-mono text-xs">
        {pts.map((pt) => {
          const isMax = pt.x === 7 || pt.x === 8;
          return (
            <div
              key={pt.x}
              className={`rounded-xl p-2 border ${
                isMax
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-800 dark:text-emerald-200 font-extrabold'
                  : 'bg-slate-50 dark:bg-[#101C19] border-slate-200 dark:border-[#1E322C] text-slate-600 dark:text-slate-300'
              }`}
            >
              <div>x = {pt.x}</div>
              <div className="mt-1 text-[11px]">{(pt.p / 1000).toFixed(2)} tr</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ===================== Main Exported VisualDiagram ===================== */
export default function VisualDiagram({ diagram }) {
  if (!diagram || !diagram.type) return null;

  const renderBody = () => {
    switch (diagram.type) {
      case 'plane-hn2025':
        return <PlaneHN2025 />;
      case 'plane-hn2026':
        return <PlaneHN2026 />;
      case 'solid-cylinder-water':
        return <SolidCylinderWater />;
      case 'solid-cone-sphere':
        return <SolidConeSphere />;
      case 'solid-prism-tent':
        return <SolidPrismTent />;
      case 'stats-pie':
        return <StatsPieVisual />;
      case 'prob-grid':
        return <ProbGridVisual />;
      case 'interval-clamp':
        return <IntervalClampVisual />;
      case 'tiered-tariff':
        return <TieredTariffVisual />;
      case 'garden-path':
        return <GardenPathVisual />;
      case 'parabola-line':
        return <ParabolaLineVisual />;
      case 'discrete-opt':
        return <DiscreteOptVisual />;
      default:
        return null;
    }
  };

  const body = renderBody();
  if (!body) return null;

  return (
    <section className="card-hub p-5 sm:p-6 space-y-4">
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-xl bg-sky-50 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-800 text-[#0284C7] dark:text-sky-400 flex items-center justify-center shrink-0">
          <Layers className="w-4 h-4" />
        </div>
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
            {diagram.title || 'Mô phỏng trực quan chuẩn đề Sở Hà Nội'}
          </h2>
          {diagram.subtitle && (
            <p className="text-xs text-slate-500 dark:text-slate-400">{diagram.subtitle}</p>
          )}
        </div>
      </div>

      {body}

      {diagram.caption && (
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 pt-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
          <span>{diagram.caption}</span>
        </div>
      )}
    </section>
  );
}
