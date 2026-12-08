import { useMemo, useState } from 'react';
import { Check, Copy, Eye, EyeOff, Compass, Terminal } from 'lucide-react';

// --- Exact Analytic Geometry Helpers ---
function midpoint(P, Q) {
  return [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
}

function dist(P, Q) {
  return Math.hypot(P[0] - Q[0], P[1] - Q[1]);
}

// Foot of perpendicular from P to line AB
function footOfPerpendicular(P, A, B) {
  const dx = B[0] - A[0];
  const dy = B[1] - A[1];
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return [...A];
  const t = ((P[0] - A[0]) * dx + (P[1] - A[1]) * dy) / lenSq;
  return [A[0] + t * dx, A[1] + t * dy];
}

// Circumcenter of triangle ABC
function circumcenter(A, B, C) {
  const [ax, ay] = A;
  const [bx, by] = B;
  const [cx, cy] = C;
  const d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by));
  if (Math.abs(d) < 1e-9) return midpoint(A, C);
  const aSq = ax * ax + ay * ay;
  const bSq = bx * bx + by * by;
  const cSq = cx * cx + cy * cy;
  const ux = (aSq * (by - cy) + bSq * (cy - ay) + cSq * (ay - by)) / d;
  const uy = (aSq * (cx - bx) + bSq * (ax - cx) + cSq * (bx - ax)) / d;
  return [ux, uy];
}

// Orthocenter H = A + B + C - 2*O
function orthocenter(A, B, C, O) {
  return [
    A[0] + B[0] + C[0] - 2 * O[0],
    A[1] + B[1] + C[1] - 2 * O[1],
  ];
}

// Centroid G = (A + B + C) / 3
function centroid(A, B, C) {
  return [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
}

function fmtCoord(P) {
  return `(${Number(P[0].toFixed(2))}, ${Number(P[1].toFixed(2))})`;
}

const DEFAULT_VERTICES = {
  A: [1, 4],
  B: [0, 0],
  C: [5, 0],
};

export default function GeometryDiagram({ geometry }) {
  const [layers, setLayers] = useState({
    altitudes: true,
    circumcircle: true,
    eulerCircle: true,
    eulerLine: true,
  });
  const [copied, setCopied] = useState(false);

  const vertices = geometry?.vertices || DEFAULT_VERTICES;

  const geo = useMemo(() => {
    const A = vertices.A;
    const B = vertices.B;
    const C = vertices.C;
    const O = circumcenter(A, B, C);
    const R = dist(O, A);
    const H = orthocenter(A, B, C, O);
    const G = centroid(A, B, C);
    const N9 = midpoint(O, H);
    const R9 = R / 2;

    // Feet of altitudes
    const D = footOfPerpendicular(A, B, C);
    const E = footOfPerpendicular(B, A, C);
    const F = footOfPerpendicular(C, A, B);

    // Midpoints of sides
    const Ma = midpoint(B, C);
    const Mb = midpoint(A, C);
    const Mc = midpoint(A, B);

    // Midpoints from vertices to orthocenter
    const Ka = midpoint(A, H);
    const Kb = midpoint(B, H);
    const Kc = midpoint(C, H);

    // Extend Euler line slightly beyond O and H
    const eulerDir = [H[0] - O[0], H[1] - O[1]];
    const eulerP1 = [O[0] - 0.55 * eulerDir[0], O[1] - 0.55 * eulerDir[1]];
    const eulerP2 = [H[0] + 0.55 * eulerDir[0], H[1] + 0.55 * eulerDir[1]];

    // Compute bounding box in world space so circumcircle & triangle fit nicely
    const minX = Math.min(A[0], B[0], C[0], O[0] - R) - 0.7;
    const maxX = Math.max(A[0], B[0], C[0], O[0] + R) + 0.7;
    const minY = Math.min(A[1], B[1], C[1], O[1] - R) - 0.7;
    const maxY = Math.max(A[1], B[1], C[1], O[1] + R) + 0.7;

    const svgW = 640;
    const svgH = 440;
    const pad = 28;
    const scale = Math.min(
      (svgW - 2 * pad) / (maxX - minX),
      (svgH - 2 * pad) / (maxY - minY)
    );
    const offsetX = (svgW - (maxX - minX) * scale) / 2;
    const offsetY = (svgH - (maxY - minY) * scale) / 2;

    const toSvg = (P) => [
      offsetX + (P[0] - minX) * scale,
      svgH - (offsetY + (P[1] - minY) * scale),
    ];

    return {
      world: { A, B, C, O, R, H, G, N9, R9, D, E, F, Ma, Mb, Mc, Ka, Kb, Kc },
      svgW,
      svgH,
      scale,
      toSvg,
      pA: toSvg(A),
      pB: toSvg(B),
      pC: toSvg(C),
      pO: toSvg(O),
      pH: toSvg(H),
      pG: toSvg(G),
      pN9: toSvg(N9),
      pD: toSvg(D),
      pE: toSvg(E),
      pF: toSvg(F),
      pMa: toSvg(Ma),
      pMb: toSvg(Mb),
      pKc: toSvg(Kc),
      pMc: toSvg(Mc),
      pKa: toSvg(Ka),
      pKb: toSvg(Kb),
      pEuler1: toSvg(eulerP1),
      pEuler2: toSvg(eulerP2),
      rSvg: R * scale,
      r9Svg: R9 * scale,
    };
  }, [vertices]);

  const toggleLayer = (key) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const geogebraText = (geometry?.geogebraCommands || []).join('\n');

  const handleCopyGeogebra = async () => {
    if (!geogebraText) return;
    try {
      await navigator.clipboard.writeText(geogebraText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  const LAYER_CONTROLS = [
    { key: 'altitudes', label: 'Đường cao & Trực tâm H', color: 'bg-rose-500' },
    { key: 'circumcircle', label: 'Đường tròn ngoại tiếp (O)', color: 'bg-blue-500' },
    { key: 'eulerCircle', label: 'Đường tròn 9 điểm Euler (N₉)', color: 'bg-emerald-500' },
    { key: 'eulerLine', label: 'Đường thẳng Euler (O–G–N₉–H)', color: 'bg-amber-500' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
          <Compass className="w-4 h-4 text-[#2563EB]" />
          <span>{geometry?.title || 'Hình vẽ tọa độ chính xác'}</span>
        </div>
        <span className="font-mono text-xs text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200">
          A{fmtCoord(geo.world.A)} · B{fmtCoord(geo.world.B)} · C{fmtCoord(geo.world.C)}
        </span>
      </div>

      {/* Layer toggles */}
      <div className="flex flex-wrap gap-2">
        {LAYER_CONTROLS.map((ctrl) => {
          const active = layers[ctrl.key];
          return (
            <button
              key={ctrl.key}
              type="button"
              onClick={() => toggleLayer(ctrl.key)}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                active
                  ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${ctrl.color}`} />
              <span>{ctrl.label}</span>
              {active ? <Eye className="w-3.5 h-3.5 opacity-80" /> : <EyeOff className="w-3.5 h-3.5 opacity-50" />}
            </button>
          );
        })}
      </div>

      {/* SVG Canvas */}
      <div className="rounded-2xl border-2 border-slate-200 bg-white overflow-hidden">
        <svg
          viewBox={`0 0 ${geo.svgW} ${geo.svgH}`}
          className="w-full h-auto max-h-[460px] select-none"
          role="img"
          aria-label={geometry?.title || 'Minh họa hình học phẳng'}
        >
          <defs>
            <pattern id="geo-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#F1F5F9" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width={geo.svgW} height={geo.svgH} fill="url(#geo-grid)" />

          {/* Circumcircle (O, R) */}
          {layers.circumcircle && (
            <g>
              <circle
                cx={geo.pO[0]}
                cy={geo.pO[1]}
                r={geo.rSvg}
                fill="rgba(37, 99, 235, 0.03)"
                stroke="#3B82F6"
                strokeWidth="1.75"
                strokeDasharray="6 4"
              />
              <circle cx={geo.pO[0]} cy={geo.pO[1]} r="4" fill="#2563EB" />
              <text x={geo.pO[0] + 7} y={geo.pO[1] - 6} className="fill-blue-700 font-bold text-[12px]">
                O {fmtCoord(geo.world.O)}
              </text>
            </g>
          )}

          {/* Nine-Point Euler Circle (N9, R/2) */}
          {layers.eulerCircle && (
            <g>
              <circle
                cx={geo.pN9[0]}
                cy={geo.pN9[1]}
                r={geo.r9Svg}
                fill="rgba(16, 185, 129, 0.06)"
                stroke="#10B981"
                strokeWidth="2.2"
              />
              <circle cx={geo.pN9[0]} cy={geo.pN9[1]} r="4" fill="#059669" />
              <text x={geo.pN9[0] + 7} y={geo.pN9[1] + 14} className="fill-emerald-700 font-bold text-[12px]">
                N₉ {fmtCoord(geo.world.N9)}
              </text>
            </g>
          )}

          {/* Euler Line */}
          {layers.eulerLine && (
            <g>
              <line
                x1={geo.pEuler1[0]}
                y1={geo.pEuler1[1]}
                x2={geo.pEuler2[0]}
                y2={geo.pEuler2[1]}
                stroke="#F59E0B"
                strokeWidth="2"
                strokeDasharray="5 3"
              />
              <circle cx={geo.pG[0]} cy={geo.pG[1]} r="3.5" fill="#D97706" />
              <text x={geo.pG[0] + 6} y={geo.pG[1] - 6} className="fill-amber-700 font-bold text-[11px]">
                G
              </text>
            </g>
          )}

          {/* Altitudes & Orthocenter H */}
          {layers.altitudes && (
            <g>
              <line x1={geo.pA[0]} y1={geo.pA[1]} x2={geo.pD[0]} y2={geo.pD[1]} stroke="#F43F5E" strokeWidth="1.6" />
              <line x1={geo.pB[0]} y1={geo.pB[1]} x2={geo.pE[0]} y2={geo.pE[1]} stroke="#F43F5E" strokeWidth="1.6" />
              <line x1={geo.pC[0]} y1={geo.pC[1]} x2={geo.pF[0]} y2={geo.pF[1]} stroke="#F43F5E" strokeWidth="1.6" />
              <circle cx={geo.pH[0]} cy={geo.pH[1]} r="4.5" fill="#E11D48" />
              <text x={geo.pH[0] - 18} y={geo.pH[1] - 8} className="fill-rose-700 font-bold text-[12px]">
                H {fmtCoord(geo.world.H)}
              </text>
            </g>
          )}

          {/* Triangle ABC */}
          <polygon
            points={`${geo.pA[0]},${geo.pA[1]} ${geo.pB[0]},${geo.pB[1]} ${geo.pC[0]},${geo.pC[1]}`}
            fill="rgba(15, 23, 42, 0.02)"
            stroke="#0F172A"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />

          {/* 9 points on Euler circle */}
          {layers.eulerCircle && (
            <g>
              {[
                { p: geo.pD, label: 'D', dx: -4, dy: 15 },
                { p: geo.pE, label: 'E', dx: 6, dy: -4 },
                { p: geo.pF, label: 'F', dx: -14, dy: -4 },
                { p: geo.pMa, label: 'Ma', dx: -6, dy: 15 },
                { p: geo.pMb, label: 'Mb', dx: 7, dy: -4 },
                { p: geo.pMc, label: 'Mc', dx: -18, dy: -4 },
                { p: geo.pKa, label: 'Ka', dx: 6, dy: 3 },
                { p: geo.pKb, label: 'Kb', dx: -18, dy: 12 },
                { p: geo.pKc, label: 'Kc', dx: 6, dy: 12 },
              ].map((pt) => (
                <g key={pt.label}>
                  <circle cx={pt.p[0]} cy={pt.p[1]} r="3.4" fill="#10B981" stroke="#FFFFFF" strokeWidth="1" />
                  <text
                    x={pt.p[0] + pt.dx}
                    y={pt.p[1] + pt.dy}
                    className="fill-emerald-800 font-mono font-bold text-[11px]"
                  >
                    {pt.label}
                  </text>
                </g>
              ))}
            </g>
          )}

          {/* Vertices A, B, C */}
          {[
            { p: geo.pA, label: 'A', dx: -6, dy: -10 },
            { p: geo.pB, label: 'B', dx: -16, dy: 14 },
            { p: geo.pC, label: 'C', dx: 8, dy: 14 },
          ].map((v) => (
            <g key={v.label}>
              <circle cx={v.p[0]} cy={v.p[1]} r="5" fill="#0F172A" stroke="#FFFFFF" strokeWidth="1.5" />
              <text x={v.p[0] + v.dx} y={v.p[1] + v.dy} className="fill-slate-900 font-extrabold text-[14px]">
                {v.label}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* Calculated Exact Coordinates Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        <div className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2">
          <div className="font-bold text-rose-800">Trực tâm H</div>
          <div className="font-mono text-rose-700">{fmtCoord(geo.world.H)}</div>
        </div>
        <div className="rounded-xl bg-blue-50 border border-blue-200 px-3 py-2">
          <div className="font-bold text-blue-800">Tâm ngoại tiếp O</div>
          <div className="font-mono text-blue-700">
            {fmtCoord(geo.world.O)} · R≈{geo.world.R.toFixed(2)}
          </div>
        </div>
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2">
          <div className="font-bold text-emerald-800">Tâm Euler N₉</div>
          <div className="font-mono text-emerald-700">
            {fmtCoord(geo.world.N9)} · R₉≈{geo.world.R9.toFixed(2)}
          </div>
        </div>
        <div className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-2">
          <div className="font-bold text-amber-800">Trọng tâm G</div>
          <div className="font-mono text-amber-700">{fmtCoord(geo.world.G)}</div>
        </div>
      </div>

      {/* GeoGebra Command Box */}
      {geogebraText && (
        <div className="rounded-xl border border-slate-800 bg-slate-900 text-slate-100 overflow-hidden">
          <div className="flex items-center justify-between px-3.5 py-2 bg-slate-800/80 border-b border-slate-700">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
              <Terminal className="w-3.5 h-3.5 text-emerald-400" />
              <span>Hộp lệnh GeoGebra Classic (Dán từng dòng để tự kiểm chứng)</span>
            </div>
            <button
              type="button"
              onClick={handleCopyGeogebra}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-700 hover:bg-slate-600 text-xs font-bold text-white transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Đã copy</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy 1 chạm</span>
                </>
              )}
            </button>
          </div>
          <pre className="p-3.5 text-xs font-mono leading-relaxed overflow-x-auto text-emerald-300">
            {geogebraText}
          </pre>
        </div>
      )}
    </div>
  );
}
