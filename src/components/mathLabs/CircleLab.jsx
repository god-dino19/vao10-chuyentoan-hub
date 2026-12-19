import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Compass, Copy, RotateCcw, Sparkles } from 'lucide-react';
import {
  angleBetweenDeg,
  buildCircleGeoGebraCommands,
  computeTwoTangentsMetrics,
  minorArcSpanDeg,
  normalizeDeg,
  polarPoint,
} from '../../utils/labMath';

const MODE_PRESETS = {
  'goc-noi-tiep': {
    mode: 'inscribed',
    label: 'Góc ở tâm & Góc nội tiếp',
    degA: 215,
    degB: 325,
    degM: 95,
    degD: 150,
    dRatio: 1,
    mDist: 2.05,
  },
  'tiep-tuyen-day-cung': {
    mode: 'tangent-chord',
    label: 'Tia tiếp tuyến & Dây cung',
    degA: 250,
    degB: 20,
    degM: 135,
    degD: 165,
    dRatio: 1,
    mDist: 2.05,
  },
  'tu-giac-noi-tiep': {
    mode: 'cyclic',
    label: 'Tứ giác nội tiếp (180°)',
    degA: 210,
    degB: 330,
    degM: 45,
    degD: 135,
    dRatio: 1,
    mDist: 2.05,
  },
  'hai-tiep-tuyen-khtn': {
    mode: 'two-tangents',
    label: 'Hai tiếp tuyến & Phương tích',
    degA: 60,
    degB: 300,
    degM: 0,
    degD: 135,
    dRatio: 1,
    mDist: 2.1,
  },
};

const CX = 250;
const CY = 195;
const R = 128;

const fmt = (v, d = 1) => Number(v.toFixed(d)).toString();

export default function CircleLab({ initialPresetId }) {
  const [activePreset, setActivePreset] = useState('goc-noi-tiep');
  const [mode, setMode] = useState('inscribed');
  const [degA, setDegA] = useState(215);
  const [degB, setDegB] = useState(325);
  const [degM, setDegM] = useState(95);
  const [degD, setDegD] = useState(135);
  const [dRatio, setDRatio] = useState(1); // 1 = on circle, !=1 = off circle
  const [mDist, setMDist] = useState(2.1); // ratio to R for external point M
  const [dragging, setDragging] = useState(null);
  const [showGeoGebra, setShowGeoGebra] = useState(false);
  const [copied, setCopied] = useState(false);
  const svgRef = useRef(null);

  useEffect(() => {
    if (initialPresetId && MODE_PRESETS[initialPresetId]) {
      const p = MODE_PRESETS[initialPresetId];
      setActivePreset(initialPresetId);
      setMode(p.mode);
      setDegA(p.degA);
      setDegB(p.degB);
      setDegM(p.degM);
      setDegD(p.degD);
      setDRatio(p.dRatio);
      setMDist(p.mDist);
    }
  }, [initialPresetId]);

  const applyPreset = (id) => {
    const p = MODE_PRESETS[id];
    if (!p) return;
    setActivePreset(id);
    setMode(p.mode);
    setDegA(p.degA);
    setDegB(p.degB);
    setDegM(p.degM);
    setDegD(p.degD);
    setDRatio(p.dRatio);
    setMDist(p.mDist);
  };

  const getSvgCoords = (e) => {
    const svg = svgRef.current;
    if (!svg) return { x: CX, y: CY };
    const rect = svg.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 500;
    const y = ((e.clientY - rect.top) / rect.height) * 390;
    return { x, y };
  };

  const handlePointerMove = (e) => {
    if (!dragging) return;
    const { x, y } = getSvgCoords(e);
    const dx = x - CX;
    const dy = CY - y;
    const deg = normalizeDeg((Math.atan2(dy, dx) * 180) / Math.PI);

    if (dragging === 'A') {
      // Snap to diameter (opposite B) within 5 degrees in inscribed mode
      const opp = normalizeDeg(degB + 180);
      const nearOpp = Math.min(Math.abs(deg - opp), 360 - Math.abs(deg - opp)) < 5;
      setDegA(mode === 'inscribed' && nearOpp ? opp : deg);
    } else if (dragging === 'B') {
      const opp = normalizeDeg(degA + 180);
      const nearOpp = Math.min(Math.abs(deg - opp), 360 - Math.abs(deg - opp)) < 5;
      setDegB(mode === 'inscribed' && nearOpp ? opp : deg);
    } else if (dragging === 'M') {
      setDegM(deg);
    } else if (dragging === 'D') {
      const dist = Math.hypot(dx, dy);
      const rawRatio = Math.max(0.55, Math.min(1.42, dist / R));
      const snapped = Math.abs(rawRatio - 1) < 0.06 ? 1 : rawRatio;
      setDegD(deg);
      setDRatio(snapped);
    } else if (dragging === 'M_EXT') {
      const rawDist = Math.max(1.25, Math.min(2.35, (x - CX) / R));
      setMDist(rawDist);
    }
  };

  const ptO = { x: CX, y: CY };
  const ptA = polarPoint(CX, CY, R, degA);
  const ptB = polarPoint(CX, CY, R, degB);
  const ptM = polarPoint(CX, CY, R, degM);
  const ptD = polarPoint(CX, CY, R * dRatio, degD);

  // Mode-specific metrics
  const centralAngle = minorArcSpanDeg(degA, degB);
  const inscribedAngle = angleBetweenDeg(ptA, ptM, ptB);
  const isDiameter = Math.abs(centralAngle - 180) < 1.2;

  // Cyclic quad opposite angles (B and D)
  const angleB = angleBetweenDeg(ptA, ptB, ptM);
  const angleD = angleBetweenDeg(ptM, ptD, ptA);
  const sumOpp = angleB + angleD;
  const isCyclic = Math.abs(dRatio - 1) < 0.015 && Math.abs(sumOpp - 180) < 0.8;

  // Two tangents geometry (M on +x axis at distance mDist * R)
  const extR = 102;
  const extCx = 168;
  const extCy = 195;
  const twoTan = useMemo(() => computeTwoTangentsMetrics(3, 3 * mDist, 18), [mDist]);
  const ptMExt = { x: extCx + extR * mDist, y: extCy };
  const alphaDeg = (Math.acos(1 / mDist) * 180) / Math.PI;
  const ptT1 = polarPoint(extCx, extCy, extR, alphaDeg);
  const ptT2 = polarPoint(extCx, extCy, extR, -alphaDeg);

  // Secant ray from M_EXT tilted 18 deg upward toward circle
  const secAngle = (18 * Math.PI) / 180;
  const dPerpSvg = extR * mDist * Math.sin(secAngle);
  const halfChordSvg = Math.sqrt(Math.max(0, extR * extR - dPerpSvg * dPerpSvg));
  const midSvg = Math.sqrt(Math.max(0, (extR * mDist) ** 2 - dPerpSvg * dPerpSvg));
  const dirX = -Math.cos(secAngle);
  const dirY = -Math.sin(secAngle);
  const ptC = { x: ptMExt.x + dirX * (midSvg - halfChordSvg), y: ptMExt.y + dirY * (midSvg - halfChordSvg) };
  const ptDSec = { x: ptMExt.x + dirX * (midSvg + halfChordSvg), y: ptMExt.y + dirY * (midSvg + halfChordSvg) };

  // Tangent ray at A for tangent-chord mode
  const tanAngleRad = ((degA - 90) * Math.PI) / 180;
  const tanP1 = { x: ptA.x + 125 * Math.cos(tanAngleRad), y: ptA.y - 125 * Math.sin(tanAngleRad) };
  const tanP2 = { x: ptA.x - 95 * Math.cos(tanAngleRad), y: ptA.y + 95 * Math.sin(tanAngleRad) };
  const angleACB = angleBetweenDeg(ptA, ptM, ptB);
  const tanChordAngle = Math.min(
    angleBetweenDeg(tanP1, ptA, ptB),
    angleBetweenDeg(tanP2, ptA, ptB)
  );

  const ggbCommands = useMemo(
    () => buildCircleGeoGebraCommands(mode, degA, degB, degM, degD, mDist),
    [mode, degA, degB, degM, degD, mDist]
  );

  const copyGeoGebra = async () => {
    try {
      await navigator.clipboard.writeText(ggbCommands.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const narrator = useMemo(() => {
    if (mode === 'inscribed') {
      if (isDiameter) {
        return `Bắt dính ĐƯỜNG KÍNH AB (∠AOB = 180°)! Kéo M đi bất kỳ đâu trên (O), góc nội tiếp ∠AMB luôn đóng đinh ở đúng 90,0° — chìa khóa vàng để chứng minh vuông góc trong Câu IV Sở HN.`;
      }
      return `Kéo điểm M chạy quanh (O): Góc ở tâm ∠AOB = ${fmt(centralAngle)}°, góc nội tiếp ∠AMB = ${fmt(inscribedAngle)}° (đúng bằng ½ số đo cung bị chắn!). Lưu ý nếu kéo M sang cung nhỏ, ∠AMB bù với góc ban đầu (tổng = 180°).`;
    }
    if (mode === 'tangent-chord') {
      const isSupplementary = Math.abs(tanChordAngle + angleACB - 180) < 1.5 && Math.abs(tanChordAngle - angleACB) > 1.5;
      if (isSupplementary) {
        return `Điểm C đang nằm trên cung nhỏ AB nên góc nội tiếp ∠ACB = ${fmt(angleACB)}° BÙ với góc tạo bởi tiếp tuyến – dây cung chắn cung nhỏ (${fmt(tanChordAngle)}°): ${fmt(tanChordAngle)}° + ${fmt(angleACB)}° = 180°. Kéo C sang cung lớn để thấy hai góc bằng nhau!`;
      }
      return `Góc tạo bởi tia tiếp tuyến Ax và dây cung AB (${fmt(tanChordAngle)}°) bằng góc nội tiếp ∠ACB (${fmt(angleACB)}°) vì cả hai cùng chắn cung nhỏ AB. Đây là cầu nối chứng minh tam giác đồng dạng & phương tích!`;
    }
    if (mode === 'cyclic') {
      if (isCyclic) {
        return `TỨ GIÁC NỘI TIẾP CHUẨN! Điểm D nằm đúng trên đường tròn (O) nên ∠B + ∠D = ${fmt(angleB)}° + ${fmt(angleD)}° = ${fmt(sumOpp)}° (chạm 180,0°). Thử kéo D ra ngoài hoặc vào trong để thấy tổng góc lập tức bị lệch!`;
      }
      return `D ĐANG LỆCH KHỎI (O) (${dRatio > 1 ? 'ra ngoài' : 'vào trong'}): Tổng hai góc đối ∠B + ∠D = ${fmt(sumOpp)}° ≠ 180° ⇒ Tứ giác ABCD KHÔNG nội tiếp. Hãy kéo D chạm lại đường tròn (tự hút vào 180,0°)!`;
    }
    return `Hai tiếp tuyến từ M ngoài (O): MA = MB = ${fmt(twoTan.tangentLength, 2)} (R = 3), OM ⊥ AB tại H. Với cát tuyến MCD bất kỳ: MC · MD = ${fmt(twoTan.secantMC, 2)} · ${fmt(twoTan.secantMD, 2)} = ${fmt(twoTan.powerProduct, 2)} = MA² (${fmt(twoTan.maSquared, 2)})!`;
  }, [mode, isDiameter, centralAngle, inscribedAngle, tanChordAngle, angleACB, isCyclic, angleB, angleD, sumOpp, dRatio, twoTan]);

  return (
    <div className="space-y-4">
      {/* Mode / Preset Selector */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {Object.entries(MODE_PRESETS).map(([id, cfg]) => (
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
            onClick={() => setShowGeoGebra((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--brand)]"
          >
            <Compass className="h-3.5 w-3.5 text-[var(--brand)]" />
            {showGeoGebra ? 'Ẩn lệnh GeoGebra' : 'Lệnh GeoGebra'}
          </button>
          <button
            type="button"
            onClick={() => applyPreset(activePreset)}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
      </div>

      {/* Live Narrator */}
      <div
        className={`rounded-xl border px-4 py-3 text-sm leading-relaxed ${
          mode === 'cyclic' && !isCyclic
            ? 'border-[var(--mastery-review)] bg-[color-mix(in_srgb,var(--mastery-review)_12%,var(--bg-surface))]'
            : 'border-[var(--mastery-mastered)] bg-[color-mix(in_srgb,var(--mastery-mastered)_10%,var(--bg-surface))]'
        }`}
      >
        <div className="flex items-start gap-2.5">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand)]" />
          <p className="font-medium text-[var(--text-primary)]">{narrator}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Interactive SVG Board */}
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-3 lg:col-span-7">
          <div className="mb-2 flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>Cầm &amp; kéo trực tiếp các điểm có viền đậm (hỗ trợ cả chuột &amp; cảm ứng)</span>
            {mode === 'inscribed' && (
              <button
                type="button"
                onClick={() => {
                  setDegA(180);
                  setDegB(0);
                }}
                className="rounded border border-[var(--brand-border)] bg-[var(--brand-soft)] px-2 py-0.5 font-semibold text-[var(--brand)]"
              >
                Bắt đường kính AB (90°)
              </button>
            )}
            {mode === 'cyclic' && (
              <button
                type="button"
                onClick={() => setDRatio(dRatio === 1 ? 1.28 : 1)}
                className="rounded border border-[var(--khtn-border)] bg-[var(--khtn-soft)] px-2 py-0.5 font-semibold text-[var(--khtn)]"
              >
                {dRatio === 1 ? 'Đẩy D lệch khỏi (O)' : 'Hút D về (O)'}
              </button>
            )}
          </div>

          <svg
            ref={svgRef}
            viewBox="0 0 500 390"
            onPointerMove={handlePointerMove}
            onPointerUp={() => setDragging(null)}
            onPointerLeave={() => setDragging(null)}
            className="h-auto w-full touch-none select-none rounded-lg border-[1.5px] border-[var(--border-ink)] bg-[var(--bg-surface)]"
            role="img"
            aria-label="Phòng thí nghiệm hình học đường tròn tương tác"
          >
            {mode !== 'two-tangents' ? (
              <>
                <circle cx={CX} cy={CY} r={R} fill="none" stroke="var(--text-primary)" strokeWidth="2" />
                <circle cx={CX} cy={CY} r="3.5" fill="var(--text-primary)" />
                <text x={CX + 8} y={CY + 4} fontSize="12" fontWeight="700" fill="var(--text-primary)">
                  O
                </text>

                {mode === 'inscribed' && (
                  <>
                    <line x1={ptO.x} y1={ptO.y} x2={ptA.x} y2={ptA.y} stroke="var(--svg-curve-accent)" strokeWidth="2.2" strokeDasharray="5 3" />
                    <line x1={ptO.x} y1={ptO.y} x2={ptB.x} y2={ptB.y} stroke="var(--svg-curve-accent)" strokeWidth="2.2" strokeDasharray="5 3" />
                    <line x1={ptM.x} y1={ptM.y} x2={ptA.x} y2={ptA.y} stroke="var(--svg-curve-primary)" strokeWidth="2.5" />
                    <line x1={ptM.x} y1={ptM.y} x2={ptB.x} y2={ptB.y} stroke="var(--svg-curve-primary)" strokeWidth="2.5" />
                    <line x1={ptA.x} y1={ptA.y} x2={ptB.x} y2={ptB.y} stroke="var(--border-strong)" strokeWidth="1.5" />
                  </>
                )}

                {mode === 'tangent-chord' && (
                  <>
                    <line x1={tanP2.x} y1={tanP2.y} x2={tanP1.x} y2={tanP1.y} stroke="var(--svg-curve-primary)" strokeWidth="2.5" />
                    <text x={tanP1.x - 10} y={tanP1.y - 6} fontSize="12" fontWeight="700" fill="var(--svg-curve-primary)">
                      x
                    </text>
                    <line x1={ptO.x} y1={ptO.y} x2={ptA.x} y2={ptA.y} stroke="var(--text-muted)" strokeWidth="1.4" strokeDasharray="4 3" />
                    <line x1={ptA.x} y1={ptA.y} x2={ptB.x} y2={ptB.y} stroke="var(--svg-curve-accent)" strokeWidth="2.6" />
                    <line x1={ptM.x} y1={ptM.y} x2={ptA.x} y2={ptA.y} stroke="var(--mastery-mastered)" strokeWidth="2.2" />
                    <line x1={ptM.x} y1={ptM.y} x2={ptB.x} y2={ptB.y} stroke="var(--mastery-mastered)" strokeWidth="2.2" />
                  </>
                )}

                {mode === 'cyclic' && (
                  <>
                    <polygon
                      points={`${ptA.x},${ptA.y} ${ptB.x},${ptB.y} ${ptM.x},${ptM.y} ${ptD.x},${ptD.y}`}
                      fill={isCyclic ? 'var(--mastery-mastered)' : 'var(--mastery-review)'}
                      fillOpacity="0.14"
                      stroke={isCyclic ? 'var(--mastery-mastered)' : 'var(--mastery-review)'}
                      strokeWidth="2.4"
                    />
                  </>
                )}

                {/* Draggable Points (Volt fill outlined in Carbon Ink #111110!) */}
                {[
                  { key: 'A', pt: ptA, label: 'A', color: 'var(--svg-dot-fill)', stroke: 'var(--svg-dot-stroke)' },
                  { key: 'B', pt: ptB, label: 'B', color: 'var(--svg-dot-fill)', stroke: 'var(--svg-dot-stroke)' },
                  { key: 'M', pt: ptM, label: mode === 'inscribed' ? 'M' : 'C', color: 'var(--mastery-mastered)', stroke: 'var(--bg-surface)' },
                  ...(mode === 'cyclic'
                    ? [{ key: 'D', pt: ptD, label: 'D', color: isCyclic ? 'var(--mastery-mastered)' : 'var(--mastery-review)', stroke: 'var(--bg-surface)' }]
                    : []),
                ].map((item) => (
                  <g
                    key={item.key}
                    onPointerDown={(e) => {
                      e.currentTarget.setPointerCapture?.(e.pointerId);
                      setDragging(item.key);
                    }}
                    className="cursor-grab active:cursor-grabbing"
                  >
                    <circle cx={item.pt.x} cy={item.pt.y} r="14" fill="transparent" />
                    <circle
                      cx={item.pt.x}
                      cy={item.pt.y}
                      r="7"
                      fill={item.color}
                      stroke={item.stroke}
                      strokeWidth="2.4"
                    />
                    <text
                      x={item.pt.x + 11}
                      y={item.pt.y - 8}
                      fontSize="13"
                      fontWeight="800"
                      fill="var(--text-primary)"
                    >
                      {item.label}
                    </text>
                  </g>
                ))}
              </>
            ) : (
              <>
                <circle cx={extCx} cy={extCy} r={extR} fill="none" stroke="var(--text-primary)" strokeWidth="2" />
                <circle cx={extCx} cy={extCy} r="3.5" fill="var(--text-primary)" />
                <text x={extCx - 16} y={extCy + 4} fontSize="12" fontWeight="700" fill="var(--text-primary)">
                  O
                </text>

                {/* Tangents MA, MB */}
                <line x1={ptMExt.x} y1={ptMExt.y} x2={ptT1.x} y2={ptT1.y} stroke="var(--svg-curve-primary)" strokeWidth="2.6" />
                <line x1={ptMExt.x} y1={ptMExt.y} x2={ptT2.x} y2={ptT2.y} stroke="var(--svg-curve-primary)" strokeWidth="2.6" />
                <line x1={extCx} y1={extCy} x2={ptT1.x} y2={ptT1.y} stroke="var(--text-muted)" strokeWidth="1.4" strokeDasharray="4 3" />
                <line x1={extCx} y1={extCy} x2={ptT2.x} y2={ptT2.y} stroke="var(--text-muted)" strokeWidth="1.4" strokeDasharray="4 3" />
                <line x1={extCx} y1={extCy} x2={ptMExt.x} y2={ptMExt.y} stroke="var(--svg-curve-accent)" strokeWidth="2" strokeDasharray="5 3" />
                <line x1={ptT1.x} y1={ptT1.y} x2={ptT2.x} y2={ptT2.y} stroke="var(--svg-curve-accent)" strokeWidth="2" />

                {/* Secant MCD */}
                <line x1={ptMExt.x} y1={ptMExt.y} x2={ptDSec.x} y2={ptDSec.y} stroke="var(--mastery-mastered)" strokeWidth="2.2" />

                {[
                  { pt: ptT1, lbl: 'A', c: 'var(--svg-dot-fill)', s: 'var(--svg-dot-stroke)', dy: -10 },
                  { pt: ptT2, lbl: 'B', c: 'var(--svg-dot-fill)', s: 'var(--svg-dot-stroke)', dy: 16 },
                  { pt: ptC, lbl: 'C', c: 'var(--mastery-mastered)', s: 'var(--bg-surface)', dy: -10 },
                  { pt: ptDSec, lbl: 'D', c: 'var(--mastery-mastered)', s: 'var(--bg-surface)', dy: -10 },
                ].map((p) => (
                  <g key={p.lbl}>
                    <circle cx={p.pt.x} cy={p.pt.y} r="5.5" fill={p.c} stroke={p.s} strokeWidth="2" />
                    <text x={p.pt.x - 4} y={p.pt.y + p.dy} fontSize="12" fontWeight="800" fill="var(--text-primary)">
                      {p.lbl}
                    </text>
                  </g>
                ))}

                {/* Draggable external M */}
                <g
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture?.(e.pointerId);
                    setDragging('M_EXT');
                  }}
                  className="cursor-ew-resize"
                >
                  <circle cx={ptMExt.x} cy={ptMExt.y} r="15" fill="transparent" />
                  <circle cx={ptMExt.x} cy={ptMExt.y} r="7.5" fill="var(--svg-dot-fill)" stroke="var(--svg-dot-stroke)" strokeWidth="2.5" />
                  <text x={ptMExt.x + 10} y={ptMExt.y + 4} fontSize="13" fontWeight="800" fill="var(--text-primary)">
                    M (kéo ↔)
                  </text>
                </g>
              </>
            )}
          </svg>
        </div>

        {/* Live Telemetry & Theorems */}
        <div className="space-y-3 lg:col-span-5">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-4 space-y-3">
            <h3 className="text-sm font-bold text-[var(--text-primary)]">Số đo trực tiếp trên hình</h3>

            {mode === 'inscribed' && (
              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between rounded-lg bg-[var(--bg-subtle)] p-2.5">
                  <span className="text-[var(--text-secondary)]">Góc ở tâm ∠AOB</span>
                  <span className="font-mono text-base font-bold text-[var(--khtn)]">{fmt(centralAngle)}°</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-[var(--bg-subtle)] p-2.5">
                  <span className="text-[var(--text-secondary)]">Góc nội tiếp ∠AMB</span>
                  <span className="font-mono text-base font-bold text-[var(--brand)]">{fmt(inscribedAngle)}°</span>
                </div>
                <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-page)] p-3 leading-relaxed text-[var(--text-secondary)]">
                  <strong className="text-[var(--text-primary)]">Kiểm chứng:</strong> 2 · ∠AMB ={' '}
                  <span className="font-mono font-bold text-[var(--mastery-mastered)]">
                    {fmt(2 * inscribedAngle)}°
                  </span>{' '}
                  {Math.abs(2 * inscribedAngle - centralAngle) < 1
                    ? '(đúng bằng cung nhỏ AB!)'
                    : '(M đang ở cung nhỏ AB nên ∠AMB = 180° − ½∠AOB!)'}
                </div>
              </div>
            )}

            {mode === 'tangent-chord' && (
              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between rounded-lg bg-[var(--bg-subtle)] p-2.5">
                  <span className="text-[var(--text-secondary)]">Góc tiếp tuyến – dây cung ∠xAB</span>
                  <span className="font-mono text-base font-bold text-[var(--brand)]">{fmt(tanChordAngle)}°</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-[var(--bg-subtle)] p-2.5">
                  <span className="text-[var(--text-secondary)]">Góc nội tiếp ∠ACB</span>
                  <span className="font-mono text-base font-bold text-[var(--mastery-mastered)]">{fmt(angleACB)}°</span>
                </div>
                <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-page)] p-3 leading-relaxed text-[var(--text-secondary)]">
                  Hai góc cùng chắn cung AB nên luôn bằng nhau (hoặc bù nhau nếu C nằm khác phía dây AB).
                </div>
              </div>
            )}

            {mode === 'cyclic' && (
              <div className="space-y-2.5 text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-lg bg-[var(--bg-subtle)] p-2.5">
                    <div className="text-[var(--text-muted)]">Góc ∠B</div>
                    <div className="font-mono text-base font-bold text-[var(--text-primary)]">{fmt(angleB)}°</div>
                  </div>
                  <div className="rounded-lg bg-[var(--bg-subtle)] p-2.5">
                    <div className="text-[var(--text-muted)]">Góc ∠D</div>
                    <div className="font-mono text-base font-bold text-[var(--text-primary)]">{fmt(angleD)}°</div>
                  </div>
                </div>
                <div
                  className={`rounded-lg border p-3 ${
                    isCyclic
                      ? 'border-[var(--mastery-mastered)] bg-[color-mix(in_srgb,var(--mastery-mastered)_12%,var(--bg-surface))]'
                      : 'border-[var(--mastery-review)] bg-[color-mix(in_srgb,var(--mastery-review)_12%,var(--bg-surface))]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[var(--text-primary)]">Tổng đối diện ∠B + ∠D</span>
                    <span className="font-mono text-lg font-extrabold text-[var(--text-primary)]">
                      {fmt(sumOpp)}°
                    </span>
                  </div>
                  <div className="mt-1 text-[11px] font-medium text-[var(--text-secondary)]">
                    {isCyclic ? '✓ Đạt chuẩn 180,0° → Tứ giác ABCD nội tiếp (O)' : '⚠ Lệch khỏi 180° → D không nằm trên (O)'}
                  </div>
                </div>
              </div>
            )}

            {mode === 'two-tangents' && (
              <div className="space-y-2 text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-lg bg-[var(--bg-subtle)] p-2.5">
                    <div className="text-[var(--text-muted)]">MA = MB</div>
                    <div className="font-mono text-sm font-bold text-[var(--brand)]">
                      {fmt(twoTan.tangentLength, 2)}
                    </div>
                  </div>
                  <div className="rounded-lg bg-[var(--bg-subtle)] p-2.5">
                    <div className="text-[var(--text-muted)]">Khoảng cách OM</div>
                    <div className="font-mono text-sm font-bold text-[var(--khtn)]">
                      {fmt(twoTan.distOM, 2)} (R=3)
                    </div>
                  </div>
                  <div className="rounded-lg bg-[var(--bg-subtle)] p-2.5">
                    <div className="text-[var(--text-muted)]">MA² = OM² − R²</div>
                    <div className="font-mono text-sm font-bold text-[var(--mastery-mastered)]">
                      {fmt(twoTan.maSquared, 2)}
                    </div>
                  </div>
                  <div className="rounded-lg bg-[var(--bg-subtle)] p-2.5">
                    <div className="text-[var(--text-muted)]">Phương tích MC · MD</div>
                    <div className="font-mono text-sm font-bold text-[var(--mastery-mastered)]">
                      {fmt(twoTan.powerProduct, 2)}
                    </div>
                  </div>
                </div>
                <div className="space-y-1 pt-1">
                  <div className="flex justify-between text-[var(--text-secondary)]">
                    <span>Kéo khoảng cách OM/R</span>
                    <span className="font-mono font-bold text-[var(--brand)]">{fmt(mDist, 2)}R</span>
                  </div>
                  <input
                    type="range"
                    min="1.25"
                    max="2.35"
                    step="0.05"
                    value={mDist}
                    onChange={(e) => setMDist(parseFloat(e.target.value))}
                    className="w-full accent-[var(--brand)]"
                  />
                </div>
              </div>
            )}
          </div>

          {/* GeoGebra Command Drawer */}
          {showGeoGebra && (
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[var(--text-primary)]">
                  Lệnh dựng hình GeoGebra chuẩn
                </span>
                <button
                  type="button"
                  onClick={copyGeoGebra}
                  className="inline-flex items-center gap-1 rounded-md border border-[var(--brand-border)] bg-[var(--brand-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--brand)]"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'Đã copy!' : 'Copy 1 chạm'}
                </button>
              </div>
              <pre className="max-h-36 overflow-auto rounded-lg bg-[var(--bg-subtle)] p-2.5 font-mono text-[11px] leading-relaxed text-[var(--text-primary)]">
                {ggbCommands.join('\n')}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
