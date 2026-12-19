import React, { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';
import { analyzeBoardParity, distributeDirichlet } from '../../utils/labMath';

export default function CombinatoricsLab({ initialPresetId }) {
  const [subTab, setSubTab] = useState('dirichlet'); // 'dirichlet' | 'board'

  // Tool 1: Dirichlet
  const [rabbits, setRabbits] = useState(7);
  const [cages, setCages] = useState(3);
  const [visibleRabbits, setVisibleRabbits] = useState(7);
  const [dirichletContext, setDirichletContext] = useState('classic'); // 'classic' | 'mod'

  // Tool 2: Checkerboard & Dominoes
  const [boardSize, setBoardSize] = useState(8);
  const [removedCells, setRemovedCells] = useState(() => new Set(['0,0', '7,7']));
  const [dominoes, setDominoes] = useState([]);
  const [selectedCell, setSelectedCell] = useState(null);
  const [editMode, setEditMode] = useState('domino'); // 'domino' | 'remove'

  useEffect(() => {
    if (!initialPresetId) return;
    if (initialPresetId === 'dirichlet-co-ban') {
      setSubTab('dirichlet');
      setDirichletContext('classic');
      setRabbits(7);
      setCages(3);
      setVisibleRabbits(7);
    } else if (initialPresetId === 'dirichlet-chia-het') {
      setSubTab('dirichlet');
      setDirichletContext('mod');
      setRabbits(6);
      setCages(5);
      setVisibleRabbits(6);
    } else if (initialPresetId === 'ban-co-mat-2-goc') {
      setSubTab('board');
      setBoardSize(8);
      setRemovedCells(new Set(['0,0', '7,7']));
      setDominoes([]);
      setSelectedCell(null);
    } else if (initialPresetId === 'lat-domino-5x5') {
      setSubTab('board');
      setBoardSize(5);
      setRemovedCells(new Set(['0,0']));
      setDominoes([]);
      setSelectedCell(null);
    }
  }, [initialPresetId]);

  const dirRes = useMemo(() => distributeDirichlet(visibleRabbits, cages), [visibleRabbits, cages]);
  const fullDirRes = useMemo(() => distributeDirichlet(rabbits, cages), [rabbits, cages]);

  const boardAnalysis = useMemo(
    () => analyzeBoardParity(boardSize, removedCells, dominoes),
    [boardSize, removedCells, dominoes]
  );

  // Build lookup of cell -> domino index
  const dominoLookup = useMemo(() => {
    const map = new Map();
    dominoes.forEach((d, idx) => {
      map.set(`${d.r1},${d.c1}`, idx);
      map.set(`${d.r2},${d.c2}`, idx);
    });
    return map;
  }, [dominoes]);

  const handleCellClick = (r, c) => {
    const key = `${r},${c}`;
    if (editMode === 'remove') {
      if (dominoLookup.has(key)) return;
      const next = new Set(removedCells);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      setRemovedCells(next);
      setSelectedCell(null);
      return;
    }

    if (removedCells.has(key)) return;
    if (dominoLookup.has(key)) {
      const idx = dominoLookup.get(key);
      setDominoes((prev) => prev.filter((_, i) => i !== idx));
      setSelectedCell(null);
      return;
    }

    if (!selectedCell) {
      setSelectedCell({ r, c });
      return;
    }

    const dr = Math.abs(selectedCell.r - r);
    const dc = Math.abs(selectedCell.c - c);
    if (dr + dc === 1) {
      setDominoes((prev) => [...prev, { r1: selectedCell.r, c1: selectedCell.c, r2: r, c2: c }]);
      setSelectedCell(null);
    } else {
      setSelectedCell({ r, c });
    }
  };

  const applyBoardPreset = (preset) => {
    setDominoes([]);
    setSelectedCell(null);
    if (preset === '8x8-corners') {
      setBoardSize(8);
      setRemovedCells(new Set(['0,0', '7,7']));
    } else if (preset === '5x5-corner') {
      setBoardSize(5);
      setRemovedCells(new Set(['0,0']));
    } else if (preset === '5x5-white') {
      setBoardSize(5);
      setRemovedCells(new Set(['0,1']));
    } else if (preset === '4x4-clean') {
      setBoardSize(4);
      setRemovedCells(new Set());
    }
  };

  const runEvenDistributionAnim = () => {
    setVisibleRabbits(0);
    let cur = 0;
    const step = () => {
      cur += 1;
      setVisibleRabbits(cur);
      if (cur < rabbits) {
        setTimeout(step, Math.max(70, Math.floor(900 / rabbits)));
      }
    };
    setTimeout(step, 80);
  };

  return (
    <div className="space-y-4">
      {/* Mode Switch */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSubTab('dirichlet')}
            className={`rounded-lg border-[1.5px] px-3 py-1.5 text-xs font-bold transition-all ${
              subTab === 'dirichlet'
                ? 'border-[#111110] bg-[var(--volt)] text-[#111110] shadow-[0_2px_0_#111110] dark:shadow-[0_2px_0_#000000]'
                : 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-ink)]'
            }`}
          >
            1. Hộp Thỏ &amp; Lồng (Nguyên lý Dirichlet)
          </button>
          <button
            type="button"
            onClick={() => setSubTab('board')}
            className={`rounded-lg border-[1.5px] px-3 py-1.5 text-xs font-bold transition-all ${
              subTab === 'board'
                ? 'border-[#111110] bg-[var(--volt)] text-[#111110] shadow-[0_2px_0_#111110] dark:shadow-[0_2px_0_#000000]'
                : 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-ink)]'
            }`}
          >
            2. Tô màu Bàn cờ &amp; Lát Domino (Bất biến)
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            if (subTab === 'dirichlet') {
              setRabbits(7);
              setCages(3);
              setVisibleRabbits(7);
            } else {
              applyBoardPreset('8x8-corners');
            }
          }}
          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      </div>

      {/* TOOL 1: DIRICHLET */}
      {subTab === 'dirichlet' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-[var(--mastery-mastered)] bg-[color-mix(in_srgb,var(--mastery-mastered)_10%,var(--bg-surface))] px-4 py-3 text-sm font-medium text-[var(--text-primary)]">
            <div className="flex items-start gap-2.5">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[var(--mastery-mastered)]" />
              <p>{fullDirRes.proofText}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-4 lg:col-span-5">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setDirichletContext('classic');
                    setRabbits(7);
                    setCages(3);
                    setVisibleRabbits(7);
                  }}
                  className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)]"
                >
                  7 thỏ / 3 lồng
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDirichletContext('mod');
                    setRabbits(6);
                    setCages(5);
                    setVisibleRabbits(6);
                  }}
                  className="rounded-md border border-[var(--khtn-border)] bg-[var(--khtn-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--khtn)]"
                >
                  6 số chia 5 (Số dư)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDirichletContext('classic');
                    setRabbits(13);
                    setCages(4);
                    setVisibleRabbits(13);
                  }}
                  className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)]"
                >
                  13 điểm / 4 ô vuông
                </button>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-[var(--text-secondary)]">
                    {dirichletContext === 'mod' ? 'Số lượng số nguyên (Thỏ n)' : 'Số con thỏ (n = 1..30)'}
                  </span>
                  <span className="font-mono font-bold text-[var(--brand)]">n = {rabbits}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={30}
                  value={rabbits}
                  onChange={(e) => {
                    const val = parseInt(e.target.value, 10);
                    setRabbits(val);
                    setVisibleRabbits(val);
                  }}
                  className="w-full accent-[var(--brand)]"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-[var(--text-secondary)]">
                    {dirichletContext === 'mod' ? 'Số lượng số dư (Lồng k)' : 'Số cái lồng (k = 2..8)'}
                  </span>
                  <span className="font-mono font-bold text-[var(--khtn)]">k = {cages}</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={8}
                  value={cages}
                  onChange={(e) => setCages(parseInt(e.target.value, 10))}
                  className="w-full accent-[var(--khtn)]"
                />
              </div>

              <button
                type="button"
                onClick={runEvenDistributionAnim}
                className="w-full rounded-lg bg-[var(--brand)] px-4 py-2 text-xs font-bold text-[var(--brand-on)] hover:bg-[var(--brand-hover)]"
              >
                Rải đều nhất có thể (Từng con một)
              </button>

              <div className="rounded-lg bg-[var(--bg-subtle)] p-3 font-mono text-xs text-[var(--text-primary)] space-y-1">
                <div>
                  Phép chia: {rabbits} = {cages} · {fullDirRes.q} + {fullDirRes.r}
                </div>
                <div className="font-bold text-[var(--mastery-mastered)]">
                  Mức tối thiểu bắt buộc: ⌈{rabbits}/{cages}⌉ = {fullDirRes.guaranteedMin} thỏ/lồng
                </div>
              </div>
            </div>

            {/* Cages Grid */}
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-4 lg:col-span-7">
              <div className="mb-3 flex items-center justify-between text-xs text-[var(--text-muted)]">
                <span>Đang hiển thị {visibleRabbits}/{rabbits} phần tử phân bổ đều vòng tròn</span>
                <span className="font-bold text-[var(--text-primary)]">
                  Viền đậm = Lồng đạt ≥ {fullDirRes.guaranteedMin}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {dirRes.counts.map((count, idx) => {
                  const hitsBound = count >= fullDirRes.guaranteedMin && visibleRabbits === rabbits;
                  return (
                    <div
                      key={idx}
                      className={`rounded-xl border-[1.5px] p-3 transition ${
                        hitsBound
                          ? 'border-[var(--border-ink)] bg-[var(--volt-soft)] shadow-[var(--shadow-hard-sm)]'
                          : 'border-[var(--border)] bg-[var(--bg-page)]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="text-[var(--text-secondary)]">
                          {dirichletContext === 'mod' ? `Dư ${idx}` : `Lồng ${idx + 1}`}
                        </span>
                        <span className="font-mono text-[var(--text-primary)]">{count}</span>
                      </div>
                      <div className="mt-2.5 flex min-h-[54px] flex-wrap content-start gap-1.5">
                        {Array.from({ length: count }, (_, rIdx) => (
                          <span
                            key={rIdx}
                            className={`inline-flex h-6 w-6 items-center justify-center rounded-full font-mono text-[10px] font-extrabold ${
                              rIdx === count - 1 && hitsBound && fullDirRes.r > 0
                                ? 'bg-[var(--volt)] text-[#111110] border-[1.5px] border-[#111110]'
                                : 'bg-[#111110] text-[#C8F135] dark:bg-[#2E2E2A] dark:text-[#F5F5F0]'
                            }`}
                          >
                            {rIdx + 1}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TOOL 2: CHECKERBOARD & DOMINOES */}
      {subTab === 'board' && (
        <div className="space-y-4">
          <div
            className={`rounded-xl border px-4 py-3 text-sm font-medium ${
              boardAnalysis.parityImpossible
                ? 'border-rose-500 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                : 'border-[var(--mastery-mastered)] bg-[color-mix(in_srgb,var(--mastery-mastered)_10%,var(--bg-surface))] text-[var(--text-primary)]'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {boardAnalysis.parityImpossible ? (
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              ) : (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--mastery-mastered)]" />
              )}
              <p>{boardAnalysis.narrator}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Interactive Grid */}
            <div className="flex flex-col items-center rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-4 lg:col-span-7">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 w-full text-xs">
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setEditMode('domino')}
                    className={`rounded-md border px-2.5 py-1 font-semibold ${
                      editMode === 'domino'
                        ? 'border-[var(--brand)] bg-[var(--brand)] text-[var(--brand-on)]'
                        : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                    }`}
                  >
                    Đặt / gỡ Domino (bấm 2 ô kề)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditMode('remove');
                      setSelectedCell(null);
                    }}
                    className={`rounded-md border px-2.5 py-1 font-semibold ${
                      editMode === 'remove'
                        ? 'border-[var(--khtn)] bg-[var(--khtn)] text-[var(--khtn-on)]'
                        : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                    }`}
                  >
                    Cắt / khôi phục ô
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setDominoes([]);
                    setSelectedCell(null);
                  }}
                  className="text-[var(--text-muted)] underline hover:text-[var(--text-primary)]"
                >
                  Xóa hết Domino
                </button>
              </div>

              <div
                className="grid gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-2"
                style={{
                  gridTemplateColumns: `repeat(${boardSize}, minmax(0, 1fr))`,
                  width: '100%',
                  maxWidth: boardSize <= 5 ? '310px' : '380px',
                }}
              >
                {Array.from({ length: boardSize }, (_, r) =>
                  Array.from({ length: boardSize }, (_, c) => {
                    const key = `${r},${c}`;
                    const isRemoved = removedCells.has(key);
                    const isBlack = (r + c) % 2 === 0;
                    const domIdx = dominoLookup.get(key);
                    const isSelected = selectedCell?.r === r && selectedCell?.c === c;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleCellClick(r, c)}
                        className={`aspect-square rounded-sm border text-[10px] font-mono font-bold transition ${
                          isRemoved
                            ? 'border-dashed border-rose-400/60 bg-transparent text-rose-500'
                            : domIdx !== undefined
                              ? 'border-[var(--mastery-mastered)] bg-[var(--mastery-mastered)] text-white dark:text-[#0E0E0D]'
                              : isSelected
                                ? 'border-[#111110] bg-[var(--volt)] text-[#111110] ring-2 ring-[#111110]'
                                : isBlack
                                  ? 'border-[var(--border-strong)] bg-[#23231F] text-[#F5F5F0] dark:bg-[#2E2E2A]'
                                  : 'border-[var(--border)] bg-[#F4F4F0] text-[#111110] dark:bg-[#C8C8BE]'
                        }`}
                      >
                        {isRemoved ? '✕' : domIdx !== undefined ? `D${domIdx + 1}` : ''}
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* Presets & Parity Counters */}
            <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-4 lg:col-span-5">
              <h3 className="text-sm font-bold text-[var(--text-primary)]">Preset kinh điển thi Chuyên</h3>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => applyBoardPreset('8x8-corners')}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg-page)] px-3 py-2 text-left text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--brand)]"
                >
                  8×8 mất 2 góc đối diện (30 Đen, 32 Trắng → Bất khả thi!)
                </button>
                <button
                  type="button"
                  onClick={() => applyBoardPreset('5x5-corner')}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg-page)] px-3 py-2 text-left text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--brand)]"
                >
                  5×5 bỏ góc Đen (12 Đen, 12 Trắng → Lát kín được!)
                </button>
                <button
                  type="button"
                  onClick={() => applyBoardPreset('5x5-white')}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg-page)] px-3 py-2 text-left text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--brand)]"
                >
                  5×5 bỏ 1 ô Trắng (13 Đen, 11 Trắng → Lệch 2 ô!)
                </button>
                <button
                  type="button"
                  onClick={() => applyBoardPreset('4x4-clean')}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg-page)] px-3 py-2 text-left text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--brand)]"
                >
                  Bàn cờ 4×4 nguyên vẹn (thử tự tay lát 8 Domino)
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 text-xs">
                <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-page)] p-2.5">
                  <div className="text-[var(--text-muted)]">Tổng ô Đen</div>
                  <div className="font-mono text-lg font-extrabold text-[var(--text-primary)]">
                    {boardAnalysis.blackTotal}{' '}
                    <span className="text-[11px] font-normal text-[var(--text-muted)]">
                      (còn {boardAnalysis.blackRemaining})
                    </span>
                  </div>
                </div>
                <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-page)] p-2.5">
                  <div className="text-[var(--text-muted)]">Tổng ô Trắng</div>
                  <div className="font-mono text-lg font-extrabold text-[var(--text-primary)]">
                    {boardAnalysis.whiteTotal}{' '}
                    <span className="text-[11px] font-normal text-[var(--text-muted)]">
                      (còn {boardAnalysis.whiteRemaining})
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-lg bg-[var(--bg-subtle)] p-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                <strong className="text-[var(--text-primary)]">Ý tưởng bất biến:</strong> Mỗi quân Domino 1×2 che đúng
                <strong> 1 Đen + 1 Trắng</strong> nên hiệu (Số Đen − Số Trắng) không bao giờ thay đổi khi đặt thêm Domino!
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
