import { useMemo, useState } from 'react';
import { Grid2x2, RotateCcw, Scissors } from 'lucide-react';

/** 4. comb-chessboard: Bàn cờ Bất biến & Tô màu */
export function ChessboardInvariantLab() {
  const [size, setSize] = useState(6);
  const [colorMode, setColorMode] = useState('checker'); // checker | row | col
  const [removedCorners, setRemovedCorners] = useState(true);
  const [dominoes, setDominoes] = useState([]); // array of [[r1,c1],[r2,c2]]
  const [selectedCell, setSelectedCell] = useState(null);

  const isRemoved = (r, c) =>
    removedCorners && ((r === 0 && c === 0) || (r === size - 1 && c === size - 1));

  const dominoMap = useMemo(() => {
    const map = new Map();
    dominoes.forEach((pair, idx) => {
      pair.forEach(([r, c]) => map.set(`${r},${c}`, idx));
    });
    return map;
  }, [dominoes]);

  const cellColor = (r, c) => {
    if (colorMode === 'checker') return (r + c) % 2 === 0 ? 'dark' : 'light';
    if (colorMode === 'row') return r % 2 === 0 ? 'dark' : 'light';
    return c % 2 === 0 ? 'dark' : 'light';
  };

  const stats = useMemo(() => {
    let dark = 0;
    let light = 0;
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (isRemoved(r, c) || dominoMap.has(`${r},${c}`)) continue;
        if (cellColor(r, c) === 'dark') dark++;
        else light++;
      }
    }
    return { dark, light, diff: Math.abs(dark - light) };
  }, [size, colorMode, removedCorners, dominoMap]);

  const handleCellClick = (r, c) => {
    if (isRemoved(r, c)) return;
    const key = `${r},${c}`;
    if (dominoMap.has(key)) {
      const idx = dominoMap.get(key);
      setDominoes((prev) => prev.filter((_, i) => i !== idx));
      setSelectedCell(null);
      return;
    }
    if (!selectedCell) {
      setSelectedCell([r, c]);
      return;
    }
    const [sr, sc] = selectedCell;
    if (Math.abs(sr - r) + Math.abs(sc - c) === 1) {
      setDominoes((prev) => [...prev, [[sr, sc], [r, c]]]);
      setSelectedCell(null);
    } else {
      setSelectedCell([r, c]);
    }
  };

  const changeSize = (n) => {
    setSize(n);
    setDominoes([]);
    setSelectedCell(null);
  };

  return (
    <section className="card-hub p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-[#065F46] dark:text-emerald-300 flex items-center justify-center">
            <Grid2x2 className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              Lab Bàn cờ Bất biến &amp; Phủ Domino
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Click 2 ô kề nhau để đặt/gỡ quân domino 1×2 và quan sát chênh lệch Đen – Trắng
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setDominoes([]);
            setSelectedCell(null);
          }}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Xóa domino</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-2 items-center">
        {[4, 6, 8].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => changeSize(n)}
            className={`px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
              size === n
                ? 'bg-[#065F46] text-white border-[#065F46]'
                : 'bg-white dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
            }`}
          >
            {n}×{n}
          </button>
        ))}

        <span className="text-slate-300 dark:text-slate-700">|</span>

        {[
          { id: 'checker', label: 'Tô bàn cờ' },
          { id: 'row', label: 'Tô theo hàng' },
          { id: 'col', label: 'Tô theo cột' },
        ].map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setColorMode(m.id)}
            className={`px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
              colorMode === m.id
                ? 'bg-[#0284C7] text-white border-[#0284C7]'
                : 'bg-white dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
            }`}
          >
            {m.label}
          </button>
        ))}

        <label className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300 ml-auto cursor-pointer">
          <input
            type="checkbox"
            checked={removedCorners}
            onChange={(e) => {
              setRemovedCorners(e.target.checked);
              setDominoes([]);
              setSelectedCell(null);
            }}
            className="accent-[#BE123C]"
          />
          <span>Cắt 2 ô góc đối diện</span>
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <div className="flex justify-center">
          <div
            className="grid gap-0.5 p-2 rounded-xl bg-slate-200 dark:bg-[#1E322C]"
            style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: size }).map((_, r) =>
              Array.from({ length: size }).map((__, c) => {
                const removed = isRemoved(r, c);
                const dIdx = dominoMap.get(`${r},${c}`);
                const isSel = selectedCell && selectedCell[0] === r && selectedCell[1] === c;
                const dark = cellColor(r, c) === 'dark';

                return (
                  <button
                    key={`${r}-${c}`}
                    type="button"
                    disabled={removed}
                    onClick={() => handleCellClick(r, c)}
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-sm text-[10px] font-bold flex items-center justify-center transition-all ${
                      removed
                        ? 'bg-transparent opacity-20 cursor-not-allowed'
                        : dIdx !== undefined
                        ? 'bg-[#D97706] text-white ring-1 ring-amber-300 cursor-pointer'
                        : isSel
                        ? 'bg-[#0284C7] text-white scale-95 cursor-pointer'
                        : dark
                        ? 'bg-slate-800 text-slate-300 hover:opacity-90 cursor-pointer'
                        : 'bg-white text-slate-600 hover:bg-slate-50 cursor-pointer'
                    }`}
                  >
                    {removed ? '×' : dIdx !== undefined ? `D${dIdx + 1}` : ''}
                  </button>
                );
              })
            )}
          </div>
        </div>

        <div className="space-y-3">
          <div className="rounded-xl bg-[#F6F7F4] dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] p-4 space-y-2 text-xs">
            <div className="font-extrabold text-slate-800 dark:text-slate-200">
              Bộ đếm bất biến (các ô còn trống):
            </div>
            <div className="flex items-center gap-4 font-mono text-sm font-extrabold">
              <span className="text-slate-900 dark:text-white">Ô Đen: {stats.dark}</span>
              <span className="text-slate-500 dark:text-slate-400">Ô Trắng: {stats.light}</span>
            </div>
            <div
              className={`rounded-lg p-2.5 font-bold ${
                stats.diff === 0
                  ? 'bg-emerald-50 dark:bg-emerald-950/30 text-[#065F46] dark:text-emerald-300'
                  : 'bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300'
              }`}
            >
              {stats.diff === 0
                ? 'Chênh lệch = 0 ⇒ Mỗi quân domino 1×2 luôn phủ 1 Đen + 1 Trắng nên có thể phủ kín!'
                : `Chênh lệch = ${stats.diff} ≠ 0 ⇒ KHÔNG THỂ phủ kín bằng domino 1×2 (mỗi quân chỉ phủ 1 Đen + 1 Trắng)!`}
            </div>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Mẹo: Khi bật &ldquo;Cắt 2 ô góc đối diện&rdquo; ở chế độ Tô bàn cờ, cả 2 ô bị cắt đều cùng màu nên chênh lệch luôn bị khóa ở 2!
          </p>
        </div>
      </div>
    </section>
  );
}

/** 5. comb-monovariant-game: Trò chơi đối xứng & Đơn biến bảng số */
export function MonovariantGameLab() {
  const [tab, setTab] = useState('coin'); // coin | matrix
  // Coin game state: AI starts at center (150, 150)
  const [coins, setCoins] = useState([{ x: 150, y: 150, owner: 'ai' }]);
  const [coinMsg, setCoinMsg] = useState('Máy đi trước đặt đồng xu ngay tâm O. Hãy click vào bàn tròn để đặt đồng xu của bạn!');
  const R_TABLE = 110;
  const R_COIN = 13;

  const handleTableClick = (e) => {
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 300;
    const y = ((e.clientY - rect.top) / rect.height) * 300;
    const dCenter = Math.hypot(x - 150, y - 150);
    if (dCenter > R_TABLE - R_COIN) {
      setCoinMsg('Đồng xu bị thò ra ngoài mép bàn! Hãy chọn vị trí nằm gọn trong vòng tròn.');
      return;
    }
    const overlap = coins.some((c) => Math.hypot(c.x - x, c.y - y) < 2 * R_COIN - 1);
    if (overlap) {
      setCoinMsg('Chỗ này bị đè lên đồng xu khác rồi! Hãy chọn chỗ trống.');
      return;
    }
    const mx = 300 - x;
    const my = 300 - y;
    setCoins((prev) => [...prev, { x, y, owner: 'user' }, { x: mx, y: my, owner: 'ai' }]);
    setCoinMsg('Máy lập tức đặt đối xứng qua tâm O! Dù bạn đi đâu, điểm đối xứng luôn trống.');
  };

  // Matrix sign-flip monovariant
  const initialMatrix = [
    [-4, 2, -3],
    [1, -5, 2],
    [-2, -3, 4],
  ];
  const [matrix, setMatrix] = useState(initialMatrix);
  const sumAll = (m) => m.flat().reduce((s, v) => s + v, 0);
  const [history, setHistory] = useState([sumAll(initialMatrix)]);

  const flipRow = (r) => {
    const rowSum = matrix[r].reduce((s, v) => s + v, 0);
    if (rowSum >= 0) return;
    const next = matrix.map((row, idx) => (idx === r ? row.map((v) => -v) : row));
    setMatrix(next);
    setHistory((h) => [...h, sumAll(next)]);
  };

  const flipCol = (c) => {
    const colSum = matrix.reduce((s, row) => s + row[c], 0);
    if (colSum >= 0) return;
    const next = matrix.map((row) => row.map((v, idx) => (idx === c ? -v : v)));
    setMatrix(next);
    setHistory((h) => [...h, sumAll(next)]);
  };

  const maxAbs = Math.max(1, ...history.map(Math.abs), 26);

  return (
    <section className="card-hub p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
          Lab Bất biến Đối xứng &amp; Đơn biến Dừng hữu hạn
        </h3>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setTab('coin')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
              tab === 'coin'
                ? 'bg-[#065F46] text-white border-[#065F46]'
                : 'bg-white dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
            }`}
          >
            Trò chơi bàn tròn (Đối xứng)
          </button>
          <button
            type="button"
            onClick={() => setTab('matrix')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
              tab === 'matrix'
                ? 'bg-[#065F46] text-white border-[#065F46]'
                : 'bg-white dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
            }`}
          >
            Bảng 3×3 đổi dấu (Đơn biến)
          </button>
        </div>
      </div>

      {tab === 'coin' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <svg
            viewBox="0 0 300 300"
            onClick={handleTableClick}
            className="w-64 h-64 mx-auto rounded-xl bg-[#F6F7F4] dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] cursor-crosshair"
          >
            <circle cx="150" cy="150" r={R_TABLE} fill="rgba(6, 95, 70, 0.08)" stroke="#065F46" strokeWidth="2.5" />
            <line x1="150" y1="40" x2="150" y2="260" stroke="#CBD5E1" strokeDasharray="3 3" />
            <line x1="40" y1="150" x2="260" y2="150" stroke="#CBD5E1" strokeDasharray="3 3" />
            {coins.map((c, idx) => (
              <g key={idx}>
                <circle
                  cx={c.x}
                  cy={c.y}
                  r={R_COIN}
                  fill={c.owner === 'ai' ? '#065F46' : '#D97706'}
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
                <text x={c.x} y={c.y + 3.5} textAnchor="middle" fontSize="9" fontWeight="bold" fill="#FFFFFF">
                  {c.owner === 'ai' ? 'M' : 'B'}
                </text>
              </g>
            ))}
          </svg>

          <div className="space-y-3">
            <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 p-4 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
              {coinMsg}
            </div>
            <div className="text-xs font-mono text-slate-600 dark:text-slate-400">
              Số đồng xu trên bàn: {coins.length} (Máy: {coins.filter((c) => c.owner === 'ai').length} | Bạn: {coins.filter((c) => c.owner === 'user').length})
            </div>
            <button
              type="button"
              onClick={() => {
                setCoins([{ x: 150, y: 150, owner: 'ai' }]);
                setCoinMsg('Đã đặt lại! Máy đặt ở tâm O, mời bạn đi trước.');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Chơi lại</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
          <div className="space-y-2">
            <div className="text-xs font-bold text-slate-600 dark:text-slate-300">
              Bấm vào nút Hàng/Cột có tổng âm (&lt; 0) để đổi dấu toàn bộ hàng/cột đó:
            </div>
            <div className="inline-grid grid-cols-4 gap-1.5">
              {matrix.map((row, r) => {
                const rSum = row.reduce((s, v) => s + v, 0);
                return (
                  <div key={r} className="contents">
                    {row.map((val, c) => (
                      <div
                        key={`${r}-${c}`}
                        className={`w-12 h-11 rounded-lg flex items-center justify-center font-mono text-sm font-extrabold border ${
                          val < 0
                            ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 border-rose-200 dark:border-rose-800'
                            : 'bg-emerald-50 dark:bg-emerald-950/40 text-[#065F46] dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                        }`}
                      >
                        {val}
                      </div>
                    ))}
                    <button
                      type="button"
                      disabled={rSum >= 0}
                      onClick={() => flipRow(r)}
                      className={`px-2 h-11 rounded-lg text-[11px] font-bold border ${
                        rSum < 0
                          ? 'bg-[#D97706] text-white border-[#D97706] cursor-pointer hover:opacity-90'
                          : 'bg-slate-100 dark:bg-[#0B1311] text-slate-400 border-slate-200 dark:border-[#1E322C] cursor-not-allowed'
                      }`}
                    >
                      H{r + 1}={rSum}
                    </button>
                  </div>
                );
              })}
              {[0, 1, 2].map((c) => {
                const cSum = matrix.reduce((s, row) => s + row[c], 0);
                return (
                  <button
                    key={c}
                    type="button"
                    disabled={cSum >= 0}
                    onClick={() => flipCol(c)}
                    className={`h-9 rounded-lg text-[11px] font-bold border ${
                      cSum < 0
                        ? 'bg-[#0284C7] text-white border-[#0284C7] cursor-pointer hover:opacity-90'
                        : 'bg-slate-100 dark:bg-[#0B1311] text-slate-400 border-slate-200 dark:border-[#1E322C] cursor-not-allowed'
                    }`}
                  >
                    C{c + 1}={cSum}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMatrix(initialMatrix);
                  setHistory([sumAll(initialMatrix)]);
                }}
                className="h-9 rounded-lg text-[11px] font-bold border border-slate-200 dark:border-slate-700 cursor-pointer"
              >
                Reset
              </button>
            </div>
          </div>

          <div className="rounded-xl bg-[#F6F7F4] dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] p-4 space-y-2.5">
            <div className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
              Tổng toàn bảng S = {history[history.length - 1]} (Đơn biến tăng ngặt)
            </div>
            <div className="flex items-end gap-1.5 h-24 pt-2 border-b border-slate-300 dark:border-slate-700">
              {history.map((val, idx) => {
                const hPct = Math.max(12, Math.round(((val + maxAbs) / (2 * maxAbs)) * 100));
                return (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                    <span className="text-[10px] font-mono font-bold text-slate-600 dark:text-slate-300">{val}</span>
                    <div
                      className="w-full max-w-[26px] rounded-t bg-[#065F46]"
                      style={{ height: `${hPct}%` }}
                    />
                  </div>
                );
              })}
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Mỗi lần đổi dấu một hàng/cột có tổng T &lt; 0, tổng toàn bảng S tăng thêm −2T &gt; 0 và không thể vượt quá tổng các trị tuyệt đối ⇒ Thuật toán buộc phải dừng!
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

/** Compute Convex Hull (Andrew's monotone chain) */
function computeHull(points) {
  if (points.length <= 2) return points;
  const pts = [...points].sort((a, b) => (a.x === b.x ? a.y - b.y : a.x - b.x));
  const cross = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
  const lower = [];
  for (const p of pts) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) {
      lower.pop();
    }
    lower.push(p);
  }
  const upper = [];
  for (let i = pts.length - 1; i >= 0; i--) {
    const p = pts[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) {
      upper.pop();
    }
    upper.push(p);
  }
  lower.pop();
  upper.pop();
  return [...lower, ...upper];
}

const PRESET_TH1 = [
  { id: 1, x: 75, y: 70, color: 'red' },
  { id: 2, x: 185, y: 55, color: 'blue' },
  { id: 3, x: 315, y: 85, color: 'blue' },
  { id: 4, x: 340, y: 185, color: 'red' },
  { id: 5, x: 225, y: 225, color: 'blue' },
  { id: 6, x: 105, y: 205, color: 'blue' },
  { id: 7, x: 165, y: 135, color: 'red' },
  { id: 8, x: 245, y: 145, color: 'blue' },
  { id: 9, x: 195, y: 175, color: 'red' },
];

const PRESET_ALL_BLUE_HULL = [
  { id: 1, x: 95, y: 65, color: 'blue' },
  { id: 2, x: 245, y: 50, color: 'blue' },
  { id: 3, x: 335, y: 120, color: 'blue' },
  { id: 4, x: 310, y: 215, color: 'blue' },
  { id: 5, x: 155, y: 230, color: 'blue' },
  { id: 6, x: 70, y: 165, color: 'blue' },
  { id: 7, x: 175, y: 125, color: 'red' },
  { id: 8, x: 235, y: 155, color: 'red' },
  { id: 9, x: 195, y: 175, color: 'red' },
];

/** 6. comb-convex-hull: Bao lồi & Thuật toán cắt KHTN 2025 */
export function ConvexHullLab() {
  const [points, setPoints] = useState(PRESET_TH1);
  const [addColor, setAddColor] = useState('red');
  const [cutLine, setCutLine] = useState(null);
  const [statusMsg, setStatusMsg] = useState('Click lên mặt phẳng để thêm điểm hoặc bấm "Cắt 1 bước" để xem cách tách điểm Đỏ – Xanh.');

  const hull = useMemo(() => computeHull(points), [points]);

  const handleSvgClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 400);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 260);
    setPoints((prev) => [...prev, { id: Date.now(), x, y, color: addColor }]);
    setCutLine(null);
  };

  const simulateOneCut = () => {
    if (hull.length < 3) {
      setStatusMsg('Cần ít nhất 3 điểm không thẳng hàng để tạo bao lồi.');
      return;
    }
    const redIdx = hull.findIndex((p) => p.color === 'red');
    if (redIdx !== -1) {
      // TH1: Tách 1 đỉnh đỏ
      const v = hull[redIdx];
      const prev = hull[(redIdx - 1 + hull.length) % hull.length];
      const next = hull[(redIdx + 1) % hull.length];
      const m1 = { x: (v.x + prev.x) / 2, y: (v.y + prev.y) / 2 };
      const m2 = { x: (v.x + next.x) / 2, y: (v.y + next.y) / 2 };
      setCutLine({ p1: m1, p2: m2 });
      setPoints((ps) => ps.filter((p) => p.id !== v.id));
      setStatusMsg('TH1 (Có đỉnh Đỏ trên bao lồi): Dùng 1 đường thẳng cắt tách riêng 1 đỉnh Đỏ ra ngoài!');
    } else {
      // TH2: Toàn bộ đỉnh bao lồi là Xanh -> cắt 2 đỉnh xanh kề nhau
      const v1 = hull[0];
      const v2 = hull[1];
      const vPrev = hull[hull.length - 1];
      const vNext = hull[2 % hull.length];
      const m1 = { x: (v1.x + vPrev.x) / 2, y: (v1.y + vPrev.y) / 2 };
      const m2 = { x: (v2.x + vNext.x) / 2, y: (v2.y + vNext.y) / 2 };
      setCutLine({ p1: m1, p2: m2 });
      setPoints((ps) => ps.filter((p) => p.id !== v1.id && p.id !== v2.id));
      setStatusMsg('TH2 (Bao lồi toàn đỉnh Xanh): Cắt tách liền 2 đỉnh Xanh kề nhau bằng 1 đường thẳng!');
    }
  };

  return (
    <section className="card-hub p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
            Lab Bao lồi (Dây chun) &amp; Tách điểm Đỏ – Xanh
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Minh họa trực tiếp Câu IV Vòng 1 KHTN 2025: 1 đường cắt tách 1 Đỏ hoặc 2 Xanh
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setPoints(PRESET_TH1);
              setCutLine(null);
              setStatusMsg('Mẫu TH1: Bao lồi có đỉnh Đỏ.');
            }}
            className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold cursor-pointer"
          >
            Mẫu TH1
          </button>
          <button
            type="button"
            onClick={() => {
              setPoints(PRESET_ALL_BLUE_HULL);
              setCutLine(null);
              setStatusMsg('Mẫu TH2: Bao lồi toàn đỉnh Xanh.');
            }}
            className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold cursor-pointer"
          >
            Mẫu TH2 (Toàn Xanh)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
        <svg
          viewBox="0 0 400 260"
          onClick={handleSvgClick}
          className="w-full rounded-xl bg-[#F6F7F4] dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] cursor-crosshair"
        >
          {hull.length >= 3 && (
            <polygon
              points={hull.map((p) => `${p.x},${p.y}`).join(' ')}
              fill="rgba(6, 95, 70, 0.08)"
              stroke="#065F46"
              strokeWidth="2.5"
            />
          )}
          {cutLine && (
            <line
              x1={cutLine.p1.x - (cutLine.p2.x - cutLine.p1.x) * 2}
              y1={cutLine.p1.y - (cutLine.p2.y - cutLine.p1.y) * 2}
              x2={cutLine.p2.x + (cutLine.p2.x - cutLine.p1.x) * 2}
              y2={cutLine.p2.y + (cutLine.p2.y - cutLine.p1.y) * 2}
              stroke="#D97706"
              strokeWidth="2.5"
              strokeDasharray="6 4"
            />
          )}
          {points.map((p) => (
            <circle
              key={p.id}
              cx={p.x}
              cy={p.y}
              r="5.5"
              fill={p.color === 'red' ? '#BE123C' : '#0284C7'}
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
          ))}
        </svg>

        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setAddColor('red')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                addColor === 'red' ? 'bg-[#BE123C] text-white border-[#BE123C]' : 'bg-white dark:bg-[#0B1311] border-slate-200'
              }`}
            >
              + Điểm Đỏ ({points.filter((p) => p.color === 'red').length})
            </button>
            <button
              type="button"
              onClick={() => setAddColor('blue')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                addColor === 'blue' ? 'bg-[#0284C7] text-white border-[#0284C7]' : 'bg-white dark:bg-[#0B1311] border-slate-200'
              }`}
            >
              + Điểm Xanh ({points.filter((p) => p.color === 'blue').length})
            </button>
          </div>

          <button
            type="button"
            onClick={simulateOneCut}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-xs sm:text-sm font-extrabold cursor-pointer"
          >
            <Scissors className="w-4 h-4" />
            <span>Cắt 1 bước trên Bao lồi hiện tại</span>
          </button>

          <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 p-3.5 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
            {statusMsg}
          </div>
        </div>
      </div>
    </section>
  );
}
