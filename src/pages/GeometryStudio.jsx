import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import JXG from 'jsxgraph';
import {
  Activity,
  BookmarkCheck,
  Check,
  CheckCircle2,
  Circle,
  CircleDot,
  Compass,
  Copy,
  Crosshair,
  Download,
  Eraser,
  Eye,
  EyeOff,
  FlipHorizontal2,
  FolderOpen,
  GitCommitHorizontal,
  Grid3x3,
  Hexagon,
  Layers,
  ListTree,
  Minus,
  MousePointer2,
  MoveDiagonal,
  Pause,
  Pencil,
  Play,
  Plus,
  Redo2,
  RotateCcw,
  Ruler,
  Save,
  SeparatorVertical,
  Share2,
  Slash,
  Sparkles,
  Tangent,
  Terminal,
  Trash2,
  Triangle,
  Undo2,
  X,
} from 'lucide-react';
import { GEOMETRY_PRESETS, getPresetById } from '../data/geometryPresets';
import { buildPresetOnBoard } from '../utils/geometryPresetsBuilder';
import { buildUserSpecsOnBoard, nextPointName, specsToGeoGebra } from '../utils/geometryUserBuilder';
import { buildGeoGebraScript, exportBoardToPng } from '../utils/geometryExport';
import { parseGeometryCommand } from '../utils/geometryCommandParser';
import MathMarkdown from '../components/MathMarkdown';

const SAVED_DRAWINGS_KEY = 'vao10_saved_drawings';

const TOOLS = [
  {
    id: 'select',
    label: 'Di chuyển / Kéo thả',
    shortcut: 'V',
    Icon: MousePointer2,
    group: 'nav',
    prompt: 'Kéo thả bất kỳ điểm cơ sở nào (A, B, C, P, S, D...) để quan sát hình biến thiên.',
  },
  {
    id: 'point',
    label: 'Điểm tự do',
    shortcut: 'P',
    Icon: CircleDot,
    group: 'point',
    prompt: 'Nhấp vào vị trí bất kỳ trên bảng vẽ để tạo điểm mới.',
  },
  {
    id: 'glider',
    label: 'Điểm trên đường',
    shortcut: 'G',
    Icon: Crosshair,
    group: 'point',
    prompt: 'Nhấp vào một đường thẳng, đoạn thẳng hoặc đường tròn để gắn điểm trượt.',
  },
  {
    id: 'segment',
    label: 'Đoạn thẳng',
    shortcut: 'S',
    Icon: Minus,
    group: 'line',
    prompt: 'Chọn 2 điểm (hoặc nhấp vào vùng trống) để dựng đoạn thẳng.',
  },
  {
    id: 'line',
    label: 'Đường thẳng',
    shortcut: 'L',
    Icon: Slash,
    group: 'line',
    prompt: 'Chọn 2 điểm để dựng đường thẳng đi qua.',
  },
  {
    id: 'ray',
    label: 'Tia',
    shortcut: 'R',
    Icon: MoveDiagonal,
    group: 'line',
    prompt: 'Chọn điểm gốc rồi chọn điểm thứ hai để dựng tia.',
  },
  {
    id: 'polygon',
    label: 'Đa giác',
    shortcut: 'Y',
    Icon: Hexagon,
    group: 'line',
    prompt: 'Chọn lần lượt các đỉnh, nhấp lại đỉnh đầu tiên để khép kín đa giác.',
  },
  {
    id: 'circle',
    label: 'Đường tròn (Tâm + Điểm)',
    shortcut: 'C',
    Icon: Circle,
    group: 'circle',
    prompt: 'Chọn tâm đường tròn, sau đó chọn 1 điểm thuộc đường tròn.',
  },
  {
    id: 'diameterCircle',
    label: 'Đường tròn đường kính AB',
    shortcut: 'Q',
    Icon: CircleDot,
    group: 'circle',
    prompt: 'Chọn 2 điểm A, B để dựng đường tròn nhận AB làm đường kính.',
  },
  {
    id: 'circumcircle',
    label: 'Đường tròn qua 3 điểm',
    shortcut: 'O',
    Icon: Triangle,
    group: 'circle',
    prompt: 'Chọn 3 điểm không thẳng hàng để dựng đường tròn ngoại tiếp.',
  },
  {
    id: 'perpendicular',
    label: 'Đường vuông góc',
    shortcut: 'T',
    Icon: Plus,
    group: 'construct',
    prompt: 'Chọn 1 điểm và 1 đường (đoạn/đường thẳng) để dựng đường vuông góc.',
  },
  {
    id: 'perpBisector',
    label: 'Đường trung trực',
    shortcut: 'U',
    Icon: SeparatorVertical,
    group: 'construct',
    prompt: 'Chọn 2 điểm hoặc nhấp trực tiếp vào 1 đoạn thẳng để dựng đường trung trực.',
  },
  {
    id: 'parallel',
    label: 'Đường song song',
    shortcut: 'W',
    Icon: GitCommitHorizontal,
    group: 'construct',
    prompt: 'Chọn 1 điểm và 1 đường để dựng đường song song.',
  },
  {
    id: 'midpoint',
    label: 'Trung điểm',
    shortcut: 'M',
    Icon: GitCommitHorizontal,
    group: 'construct',
    prompt: 'Chọn 2 điểm hoặc nhấp trực tiếp vào 1 đoạn thẳng để lấy trung điểm.',
  },
  {
    id: 'reflect',
    label: 'Phép đối xứng',
    shortcut: 'F',
    Icon: FlipHorizontal2,
    group: 'construct',
    prompt: 'Chọn điểm cần lấy đối xứng, sau đó chọn tâm đối xứng (điểm) hoặc trục đối xứng (đường).',
  },
  {
    id: 'bisector',
    label: 'Đường phân giác',
    shortcut: 'B',
    Icon: Compass,
    group: 'construct',
    prompt: 'Chọn 3 điểm (cạnh 1 → đỉnh góc → cạnh 2) để dựng tia phân giác.',
  },
  {
    id: 'tangent',
    label: 'Tiếp tuyến tới đường tròn',
    shortcut: 'N',
    Icon: Tangent,
    group: 'construct',
    prompt: 'Chọn 1 điểm (ngoài hoặc trên đường tròn) và 1 đường tròn.',
  },
  {
    id: 'intersect',
    label: 'Giao điểm',
    shortcut: 'I',
    Icon: X,
    group: 'construct',
    prompt: 'Chọn 2 đường (đoạn, đường thẳng hoặc đường tròn) để lấy giao điểm.',
  },
  {
    id: 'angle',
    label: 'Đo góc',
    shortcut: 'A',
    Icon: Compass,
    group: 'measure',
    prompt: 'Chọn 3 điểm (cạnh 1 → đỉnh → cạnh 2) để đo góc theo độ.',
  },
  {
    id: 'distance',
    label: 'Đo độ dài',
    shortcut: 'D',
    Icon: Ruler,
    group: 'measure',
    prompt: 'Chọn 2 điểm để đo khoảng cách.',
  },
  {
    id: 'verify',
    label: 'Kiểm chứng Thẳng hàng / Đồng viên',
    shortcut: 'K',
    Icon: CheckCircle2,
    group: 'measure',
    prompt: 'Chọn 3 điểm để kiểm tra thẳng hàng, hoặc 4 điểm để kiểm tra đồng viên.',
  },
];

const COLOR_SWATCHES = [
  '#0F172A',
  '#0F766E',
  '#2563EB',
  '#D97706',
  '#BE123C',
  '#7C3AED',
];

function isDarkModeActive() {
  if (typeof document === 'undefined') return false;
  return document.documentElement.classList.contains('dark');
}

function loadSavedDrawings() {
  try {
    const raw = window.localStorage.getItem(SAVED_DRAWINGS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function persistSavedDrawings(list) {
  try {
    window.localStorage.setItem(SAVED_DRAWINGS_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage quota errors
  }
}

export default function GeometryStudio({ initialPresetId = 'hh-1' }) {
  const [activePresetId, setActivePresetId] = useState(initialPresetId);
  const [layerState, setLayerState] = useState(() => ({
    ...getPresetById(initialPresetId).defaultLayers,
  }));
  const [activeTool, setActiveTool] = useState('select');
  const [inspectorTab, setInspectorTab] = useState('presets');
  const [showGrid, setShowGrid] = useState(true);
  const [showAxes, setShowAxes] = useState(true);
  const [isDark, setIsDark] = useState(isDarkModeActive);

  // Declarative user constructions & undo/redo
  const [userSpecs, setUserSpecs] = useState([]);
  const [redoStack, setRedoStack] = useState([]);
  const [pendingPicks, setPendingPicks] = useState([]);
  const [boardObjects, setBoardObjects] = useState([]);
  const [liveStats, setLiveStats] = useState([]);
  const [verifyFeedback, setVerifyFeedback] = useState(null);
  const [isAnimatingP, setIsAnimatingP] = useState(false);

  // Saved drawings & export
  const [savedDrawings, setSavedDrawings] = useState(loadSavedDrawings);
  const [drawingName, setDrawingName] = useState('');
  const [saveToast, setSaveToast] = useState('');
  const [copiedGgb, setCopiedGgb] = useState(false);
  const [editingPointId, setEditingPointId] = useState(null);
  const [editingNameDraft, setEditingNameDraft] = useState('');
  const [cmdInput, setCmdInput] = useState('');
  const [cmdFeedback, setCmdFeedback] = useState(null);

  const boardContainerRef = useRef(null);
  const boardRef = useRef(null);
  const previewRef = useRef(null);
  const presetResultRef = useRef(null);
  const elementMapRef = useRef(new Map());
  const activeToolRef = useRef(activeTool);
  const pendingPicksRef = useRef(pendingPicks);
  const userSpecsRef = useRef(userSpecs);
  const boardObjectsRef = useRef(boardObjects);

  useEffect(() => {
    activeToolRef.current = activeTool;
  }, [activeTool]);

  useEffect(() => {
    pendingPicksRef.current = pendingPicks;
  }, [pendingPicks]);

  useEffect(() => {
    userSpecsRef.current = userSpecs;
  }, [userSpecs]);

  useEffect(() => {
    boardObjectsRef.current = boardObjects;
  }, [boardObjects]);

  const pushSpecs = useCallback((newSpecs) => {
    setUserSpecs((prev) => [...prev, ...newSpecs]);
    setRedoStack([]);
  }, []);

  const handleUndo = useCallback(() => {
    setUserSpecs((prev) => {
      if (prev.length === 0) return prev;
      const last = prev[prev.length - 1];
      setRedoStack((r) => [...r, last]);
      return prev.slice(0, -1);
    });
    setPendingPicks([]);
  }, []);

  const handleRedo = useCallback(() => {
    setRedoStack((r) => {
      if (r.length === 0) return r;
      const item = r[r.length - 1];
      setUserSpecs((prev) => [...prev, item]);
      return r.slice(0, -1);
    });
  }, []);

  // Watch html.dark class changes so canvas theme updates live
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(isDarkModeActive());
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => observer.disconnect();
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (
        e.target.tagName === 'INPUT' ||
        e.target.tagName === 'TEXTAREA' ||
        e.target.isContentEditable
      ) {
        return;
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          handleRedo();
        } else {
          handleUndo();
        }
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        handleRedo();
        return;
      }
      if (e.key === 'Escape') {
        setPendingPicks([]);
        setActiveTool('select');
        return;
      }

      const key = e.key.toUpperCase();
      const matched = TOOLS.find((t) => t.shortcut === key);
      if (matched) {
        setPendingPicks([]);
        setActiveTool(matched.id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleUndo, handleRedo]);

  const currentPreset = useMemo(
    () => (activePresetId ? getPresetById(activePresetId) : null),
    [activePresetId]
  );

  const currentToolMeta = useMemo(
    () => TOOLS.find((t) => t.id === activeTool) || TOOLS[0],
    [activeTool]
  );

  // Rebuild board whenever preset, theme, grid, axes, or userSpecs change
  useEffect(() => {
    const container = boardContainerRef.current;
    if (!container) return;

    if (boardRef.current) {
      try {
        JXG.JSXGraph.freeBoard(boardRef.current);
      } catch {
        // Ignore cleanup error
      }
      boardRef.current = null;
    }

    const gridColor = isDark ? 'rgba(52, 211, 153, 0.10)' : 'rgba(15, 118, 110, 0.09)';
    const axisStroke = isDark ? '#334155' : '#CBD5E1';
    const tickLabelColor = isDark ? '#94A3B8' : '#64748B';

    const board = JXG.JSXGraph.initBoard(container.id, {
      boundingbox: [-6.5, 5.0, 6.5, -4.5],
      axis: showAxes,
      grid: showGrid,
      keepAspectRatio: true,
      showCopyright: false,
      showNavigation: false,
      pan: {
        enabled: true,
        needShift: false,
        needTwoFingers: true,
      },
      zoom: {
        enabled: true,
        wheel: true,
        needShift: false,
        min: 0.2,
        max: 5,
      },
      defaultAxes: {
        x: {
          strokeColor: axisStroke,
          ticks: {
            strokeColor: axisStroke,
            minorTicks: 1,
            label: { strokeColor: tickLabelColor, fontSize: 10 },
          },
        },
        y: {
          strokeColor: axisStroke,
          ticks: {
            strokeColor: axisStroke,
            minorTicks: 1,
            label: { strokeColor: tickLabelColor, fontSize: 10 },
          },
        },
      },
    });

    if (showGrid && board.grids?.[0]) {
      board.grids[0].setAttribute({
        major: { face: 'line', strokeColor: gridColor },
        minor: { face: 'line', strokeColor: gridColor },
      });
    }

    boardRef.current = board;
    const elMap = new Map();
    elementMapRef.current = elMap;

    let allRecords = [];

    if (activePresetId) {
      const presetRes = buildPresetOnBoard(board, activePresetId, layerState, isDark);
      presetResultRef.current = presetRes;
      presetRes.records.forEach((rec) => {
        elMap.set(rec.id, rec.jxgEl);
      });
      allRecords = [...presetRes.records];
    } else {
      presetResultRef.current = null;
    }

    if (userSpecs.length > 0) {
      const userRecs = buildUserSpecsOnBoard(board, userSpecs, elMap, isDark);
      allRecords = [...allRecords, ...userRecs];
    }

    setBoardObjects(allRecords);

    const refreshStats = () => {
      if (presetResultRef.current?.getStats) {
        setLiveStats(presetResultRef.current.getStats());
      } else {
        setLiveStats([]);
      }
    };
    refreshStats();

    board.on('update', refreshStats);

    // Interactive click handler for drafting tools
    board.on('down', (e) => {
      const tool = activeToolRef.current;
      if (tool === 'select') return;

      const coords = board.getUsrCoordsOfMouse(e);
      if (!coords || !Number.isFinite(coords[0]) || !Number.isFinite(coords[1])) return;
      const [ux, uy] = coords;

      // Find nearest existing point or curve under cursor
      const underMouse = board.getAllObjectsUnderMouse(e) || [];
      let hitPoint = underMouse.find((el) => el.elementClass === JXG.OBJECT_CLASS_POINT && el.visProp?.visible !== false);

      // Proximity fallback for points (within 0.32 user units)
      if (!hitPoint) {
        let bestDist = 0.34;
        for (const [id, el] of elementMapRef.current.entries()) {
          void id;
          if (el && el.elementClass === JXG.OBJECT_CLASS_POINT && el.visProp?.visible !== false) {
            const d = Math.hypot(el.X() - ux, el.Y() - uy);
            if (d < bestDist) {
              bestDist = d;
              hitPoint = el;
            }
          }
        }
      }

      const hitCurve = underMouse.find(
        (el) =>
          (el.elementClass === JXG.OBJECT_CLASS_LINE ||
            el.elementClass === JXG.OBJECT_CLASS_CIRCLE) &&
          el.visProp?.visible !== false
      );

      const getRecordIdForEl = (jxgEl) => {
        for (const [id, el] of elementMapRef.current.entries()) {
          if (el === jxgEl) return id;
        }
        return null;
      };

      const existingNames = new Set(
        Array.from(elementMapRef.current.values())
          .filter((el) => el?.elementClass === JXG.OBJECT_CLASS_POINT)
          .map((el) => el.name)
      );

      const ensurePointSpec = () => {
        if (hitPoint) {
          const id = getRecordIdForEl(hitPoint);
          if (id) return { id, name: hitPoint.name, el: hitPoint, newSpecs: [] };
        }
        const name = nextPointName(existingNames);
        existingNames.add(name);
        const id = `u-pt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        return {
          id,
          name,
          el: null,
          newSpecs: [{ id, kind: 'point', name, x: ux, y: uy }],
        };
      };

      if (tool === 'point') {
        if (!hitPoint) {
          const name = nextPointName(existingNames);
          const id = `u-pt-${Date.now()}`;
          pushSpecs([{ id, kind: 'point', name, x: ux, y: uy }]);
        }
        return;
      }

      if (tool === 'glider') {
        if (hitCurve) {
          const hostId = getRecordIdForEl(hitCurve);
          if (hostId) {
            const name = nextPointName(existingNames);
            const id = `u-gl-${Date.now()}`;
            pushSpecs([{ id, kind: 'glider', name, hostId, x: ux, y: uy }]);
          }
        }
        return;
      }

      const isSegmentEl = (el) =>
        el &&
        el.elementClass === JXG.OBJECT_CLASS_LINE &&
        el.visProp?.straightfirst === false &&
        el.visProp?.straightlast === false &&
        el.point1 &&
        el.point2;

      const tryDirectSegmentEndpoints = () => {
        if (hitPoint || !isSegmentEl(hitCurve) || pendingPicksRef.current.length > 0) return null;
        const id1 = getRecordIdForEl(hitCurve.point1);
        const id2 = getRecordIdForEl(hitCurve.point2);
        if (!id1 || !id2) return null;
        return {
          id1,
          id2,
          name1: hitCurve.point1.name || 'A',
          name2: hitCurve.point2.name || 'B',
        };
      };

      // 2-point tools (including diameterCircle, perpBisector)
      if (['segment', 'line', 'ray', 'circle', 'diameterCircle', 'perpBisector', 'distance'].includes(tool)) {
        if (tool === 'distance' || tool === 'perpBisector') {
          const segPts = tryDirectSegmentEndpoints();
          if (segPts) {
            setPendingPicks([]);
            pushSpecs([
              {
                id: `u-${tool}-${Date.now()}`,
                kind: tool,
                label:
                  tool === 'distance'
                    ? `Đo ${segPts.name1}${segPts.name2}`
                    : `Trung trực ${segPts.name1}${segPts.name2}`,
                p1: segPts.id1,
                p2: segPts.id2,
              },
            ]);
            return;
          }
        }

        const ptInfo = ensurePointSpec();
        const picks = [...pendingPicksRef.current, { type: 'point', ...ptInfo }];
        if (picks.length < 2) {
          setPendingPicks(picks);
        } else {
          const [p1, p2] = picks;
          if (p1.id === p2.id) return;
          const allNew = [...p1.newSpecs, ...p2.newSpecs];
          const specId = `u-${tool}-${Date.now()}`;
          if (tool === 'circle') {
            allNew.push({
              id: specId,
              kind: 'circle',
              label: `(${p1.name}; ${p1.name}${p2.name})`,
              center: p1.id,
              through: p2.id,
            });
          } else if (tool === 'diameterCircle') {
            allNew.push({
              id: specId,
              kind: 'diameterCircle',
              label: `Đường tròn đk ${p1.name}${p2.name}`,
              p1: p1.id,
              p2: p2.id,
            });
          } else {
            allNew.push({
              id: specId,
              kind: tool,
              label:
                tool === 'distance'
                  ? `Đo ${p1.name}${p2.name}`
                  : tool === 'perpBisector'
                    ? `Trung trực ${p1.name}${p2.name}`
                    : `${p1.name}${p2.name}`,
              p1: p1.id,
              p2: p2.id,
            });
          }
          setPendingPicks([]);
          pushSpecs(allNew);
        }
        return;
      }

      // Polygon: click vertices, click first vertex again to close
      if (tool === 'polygon') {
        const ptInfo = ensurePointSpec();
        const picks = pendingPicksRef.current;
        if (picks.length >= 3 && picks[0].id === ptInfo.id) {
          const allNew = picks.flatMap((p) => p.newSpecs);
          allNew.push({
            id: `u-poly-${Date.now()}`,
            kind: 'polygon',
            label: `Đa giác ${picks.map((p) => p.name).join('')}`,
            pointIds: picks.map((p) => p.id),
          });
          setPendingPicks([]);
          pushSpecs(allNew);
          return;
        }
        if (picks.some((p) => p.id === ptInfo.id)) return;
        setPendingPicks([...picks, { type: 'point', ...ptInfo }]);
        return;
      }

      // Midpoint: 2 points OR direct segment click
      if (tool === 'midpoint') {
        const segPts = tryDirectSegmentEndpoints();
        if (segPts) {
          const mName = nextPointName(existingNames);
          setPendingPicks([]);
          pushSpecs([
            {
              id: `u-mid-${Date.now()}`,
              kind: 'midpoint',
              name: mName,
              p1: segPts.id1,
              p2: segPts.id2,
            },
          ]);
          return;
        }
        const ptInfo = ensurePointSpec();
        const picks = [...pendingPicksRef.current, { type: 'point', ...ptInfo }];
        if (picks.length < 2) {
          setPendingPicks(picks);
        } else {
          const [p1, p2] = picks;
          if (p1.id === p2.id) return;
          const allNew = [...p1.newSpecs, ...p2.newSpecs];
          const mName = nextPointName(existingNames);
          allNew.push({
            id: `u-mid-${Date.now()}`,
            kind: 'midpoint',
            name: mName,
            p1: p1.id,
            p2: p2.id,
          });
          setPendingPicks([]);
          pushSpecs(allNew);
        }
        return;
      }

      // Reflect: point + (point or line)
      if (tool === 'reflect') {
        const picks = pendingPicksRef.current;
        if (picks.length === 0) {
          if (!hitPoint) return;
          const id = getRecordIdForEl(hitPoint);
          if (id) setPendingPicks([{ type: 'point', id, name: hitPoint.name }]);
          return;
        }
        const src = picks[0];
        if (hitPoint) {
          const targetId = getRecordIdForEl(hitPoint);
          if (!targetId || targetId === src.id) return;
          setPendingPicks([]);
          pushSpecs([
            {
              id: `u-ref-${Date.now()}`,
              kind: 'reflect',
              name: `${src.name}'`,
              pointId: src.id,
              targetId,
              targetKind: 'point',
            },
          ]);
        } else if (hitCurve && hitCurve.elementClass === JXG.OBJECT_CLASS_LINE) {
          const targetId = getRecordIdForEl(hitCurve);
          if (!targetId) return;
          setPendingPicks([]);
          pushSpecs([
            {
              id: `u-ref-${Date.now()}`,
              kind: 'reflect',
              name: `${src.name}'`,
              pointId: src.id,
              targetId,
              targetKind: 'line',
            },
          ]);
        }
        return;
      }

      // 3-point tools: circumcircle, bisector, angle
      if (['circumcircle', 'bisector', 'angle'].includes(tool)) {
        const ptInfo = ensurePointSpec();
        const picks = [...pendingPicksRef.current, { type: 'point', ...ptInfo }];
        if (picks.length < 3) {
          setPendingPicks(picks);
        } else {
          const [p1, p2, p3] = picks;
          const allNew = [...p1.newSpecs, ...p2.newSpecs, ...p3.newSpecs];
          allNew.push({
            id: `u-${tool}-${Date.now()}`,
            kind: tool,
            label: `${tool === 'angle' ? '∠' : tool === 'bisector' ? 'Phân giác ' : 'Đường tròn '}${p1.name}${p2.name}${p3.name}`,
            p1: p1.id,
            p2: p2.id,
            p3: p3.id,
          });
          setPendingPicks([]);
          pushSpecs(allNew);
        }
        return;
      }

      // Perpendicular / Parallel: 1 point + 1 line
      if (tool === 'perpendicular' || tool === 'parallel') {
        const picks = [...pendingPicksRef.current];
        if (hitPoint) {
          const id = getRecordIdForEl(hitPoint);
          if (id) picks.push({ type: 'point', id, name: hitPoint.name, newSpecs: [] });
        } else if (hitCurve && hitCurve.elementClass === JXG.OBJECT_CLASS_LINE) {
          const id = getRecordIdForEl(hitCurve);
          if (id) picks.push({ type: 'line', id, name: hitCurve.name || 'd' });
        }
        const ptPick = picks.find((p) => p.type === 'point');
        const linePick = picks.find((p) => p.type === 'line');
        if (ptPick && linePick) {
          setPendingPicks([]);
          pushSpecs([
            {
              id: `u-${tool}-${Date.now()}`,
              kind: tool,
              label: `${tool === 'perpendicular' ? 'Vuông góc' : 'Song song'} qua ${ptPick.name}`,
              pointId: ptPick.id,
              lineId: linePick.id,
            },
          ]);
        } else {
          setPendingPicks(picks.slice(-1));
        }
        return;
      }

      // Tangent: 1 point + 1 circle
      if (tool === 'tangent') {
        const picks = [...pendingPicksRef.current];
        if (hitPoint) {
          const id = getRecordIdForEl(hitPoint);
          if (id) picks.push({ type: 'point', id, name: hitPoint.name });
        } else if (hitCurve && hitCurve.elementClass === JXG.OBJECT_CLASS_CIRCLE) {
          const id = getRecordIdForEl(hitCurve);
          if (id) picks.push({ type: 'circle', id, name: hitCurve.name || '(O)' });
        }
        const ptPick = picks.find((p) => p.type === 'point');
        const circlePick = picks.find((p) => p.type === 'circle');
        if (ptPick && circlePick) {
          const ts = Date.now();
          setPendingPicks([]);
          pushSpecs([
            {
              id: `u-tan1-${ts}`,
              kind: 'tangent',
              branch: 1,
              label: `Tiếp tuyến 1 từ ${ptPick.name}`,
              pointId: ptPick.id,
              circleId: circlePick.id,
            },
            {
              id: `u-tan2-${ts}`,
              kind: 'tangent',
              branch: 2,
              label: `Tiếp tuyến 2 từ ${ptPick.name}`,
              pointId: ptPick.id,
              circleId: circlePick.id,
            },
          ]);
        } else {
          setPendingPicks(picks.slice(-1));
        }
        return;
      }

      // Intersect: 2 curves
      if (tool === 'intersect') {
        if (!hitCurve) return;
        const id = getRecordIdForEl(hitCurve);
        if (!id) return;
        const picks = [...pendingPicksRef.current, { type: 'curve', id, el: hitCurve }];
        if (picks.length < 2) {
          setPendingPicks(picks);
        } else {
          const [c1, c2] = picks;
          if (c1.id === c2.id) return;
          const name1 = nextPointName(existingNames);
          existingNames.add(name1);
          const specsToAdd = [
            {
              id: `u-int0-${Date.now()}`,
              kind: 'intersect',
              name: name1,
              obj1: c1.id,
              obj2: c2.id,
              index: 0,
            },
          ];
          // If at least one is a circle, also add second intersection point
          if (
            c1.el.elementClass === JXG.OBJECT_CLASS_CIRCLE ||
            c2.el.elementClass === JXG.OBJECT_CLASS_CIRCLE
          ) {
            const name2 = nextPointName(existingNames);
            specsToAdd.push({
              id: `u-int1-${Date.now()}`,
              kind: 'intersect',
              name: name2,
              obj1: c1.id,
              obj2: c2.id,
              index: 1,
            });
          }
          setPendingPicks([]);
          pushSpecs(specsToAdd);
        }
        return;
      }

      // Verify collinearity (3 pts) or concyclicity (4 pts)
      if (tool === 'verify') {
        if (!hitPoint) return;
        const id = getRecordIdForEl(hitPoint);
        if (!id) return;
        const picks = [...pendingPicksRef.current, { type: 'point', id, name: hitPoint.name, el: hitPoint }];
        if (picks.length === 3) {
          const [p1, p2, p3] = picks.map((p) => p.el);
          const area2 = Math.abs(
            (p2.X() - p1.X()) * (p3.Y() - p1.Y()) - (p2.Y() - p1.Y()) * (p3.X() - p1.X())
          );
          const isCollinear = area2 < 0.08;
          setVerifyFeedback({
            ok: isCollinear,
            text: isCollinear
              ? `✓ 3 điểm ${picks.map((p) => p.name).join(', ')} THẲNG HÀNG (chọn thêm điểm thứ 4 nếu muốn kiểm tra đồng viên)`
              : `3 điểm ${picks.map((p) => p.name).join(', ')} không thẳng hàng — hãy chọn điểm thứ 4 để kiểm tra đồng viên.`,
          });
          setPendingPicks(picks);
        } else if (picks.length === 4) {
          const [p1, p2, p3, p4] = picks.map((p) => p.el);
          // Determinant test for concyclicity
          const ax = p1.X() - p4.X();
          const ay = p1.Y() - p4.Y();
          const bx = p2.X() - p4.X();
          const by = p2.Y() - p4.Y();
          const cx = p3.X() - p4.X();
          const cy = p3.Y() - p4.Y();
          const det =
            (ax * ax + ay * ay) * (bx * cy - cx * by) -
            (bx * bx + by * by) * (ax * cy - cx * ay) +
            (cx * cx + cy * cy) * (ax * by - bx * ay);
          const isCyclic = Math.abs(det) < 0.35;
          setVerifyFeedback({
            ok: isCyclic,
            text: isCyclic
              ? `✓ 4 điểm ${picks.map((p) => p.name).join(', ')} ĐỒNG VIÊN (cùng thuộc 1 đường tròn)!`
              : `✗ 4 điểm ${picks.map((p) => p.name).join(', ')} chưa đồng viên (sai số Δ = ${det.toFixed(2)}).`,
          });
          if (isCyclic) {
            pushSpecs([
              {
                id: `u-ver-${Date.now()}`,
                kind: 'verify',
                label: `Kiểm chứng ${picks.map((p) => p.name).join('')}`,
                pointIds: picks.map((p) => p.id),
              },
            ]);
          }
          setPendingPicks([]);
        } else {
          setPendingPicks(picks);
        }
      }
    });

    // Live mousemove preview for 2-point & polygon tools
    board.on('move', (e) => {
      const pv = previewRef.current;
      if (!pv?.ghostPt) return;
      const coords = board.getUsrCoordsOfMouse(e);
      if (!coords || !Number.isFinite(coords[0]) || !Number.isFinite(coords[1])) return;
      pv.ghostPt.moveTo([coords[0], coords[1]]);
    });

    return () => {
      previewRef.current = null;
      if (boardRef.current) {
        try {
          JXG.JSXGraph.freeBoard(boardRef.current);
        } catch {
          // Ignore cleanup
        }
        boardRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activePresetId, isDark, showGrid, showAxes, userSpecs]);

  // Toggle preset layers without rebuilding board (preserves dragged vertices!)
  useEffect(() => {
    const res = presetResultRef.current;
    if (!res || !boardRef.current) return;
    Object.entries(res.layerMap).forEach(([key, els]) => {
      const vis = Boolean(layerState[key]);
      els.forEach((el) => {
        el.setAttribute({ visible: vis });
      });
    });
    if (res.tracePoints) {
      res.tracePoints.forEach((pt) => {
        pt.setAttribute({ trace: Boolean(layerState.traceEnabled) });
      });
    }
    boardRef.current.update();
  }, [layerState]);

  // Live dashed preview element following cursor during step 2+ of construction
  useEffect(() => {
    const board = boardRef.current;
    if (!board) return;

    const cleanupPreview = () => {
      const pv = previewRef.current;
      if (!pv) return;
      pv.elements.forEach((el) => {
        try {
          board.removeObject(el);
        } catch {
          // Ignore
        }
      });
      previewRef.current = null;
    };

    cleanupPreview();

    const previewTools = ['segment', 'line', 'ray', 'circle', 'diameterCircle', 'perpBisector', 'polygon'];
    if (pendingPicks.length === 0 || !previewTools.includes(activeTool)) {
      return cleanupPreview;
    }

    const lastPick = pendingPicks[pendingPicks.length - 1];
    const startPt = elementMapRef.current.get(lastPick.id) || (lastPick.newSpecs?.[0] ? [lastPick.newSpecs[0].x, lastPick.newSpecs[0].y] : null);
    if (!startPt) return cleanupPreview;

    const startX = typeof startPt.X === 'function' ? startPt.X() : startPt[0];
    const startY = typeof startPt.Y === 'function' ? startPt.Y() : startPt[1];
    const previewColor = isDark ? '#2DD4BF' : '#0F766E';
    const created = [];

    const anchorPt = board.create('point', [startX, startY], {
      visible: false,
      name: '',
      fixed: true,
    });
    const ghostPt = board.create('point', [startX + 0.01, startY + 0.01], {
      size: 2.5,
      fillColor: previewColor,
      strokeColor: previewColor,
      strokeOpacity: 0.6,
      fillOpacity: 0.4,
      name: '',
      highlight: false,
    });
    created.push(anchorPt, ghostPt);

    if (activeTool === 'segment' || activeTool === 'polygon') {
      created.push(
        board.create('segment', [anchorPt, ghostPt], {
          strokeColor: previewColor,
          strokeWidth: 1.6,
          dash: 2,
          strokeOpacity: 0.65,
          highlight: false,
        })
      );
      if (activeTool === 'polygon' && pendingPicks.length >= 2) {
        const firstPick = pendingPicks[0];
        const firstEl = elementMapRef.current.get(firstPick.id) || (firstPick.newSpecs?.[0] ? [firstPick.newSpecs[0].x, firstPick.newSpecs[0].y] : null);
        if (firstEl) {
          const fx = typeof firstEl.X === 'function' ? firstEl.X() : firstEl[0];
          const fy = typeof firstEl.Y === 'function' ? firstEl.Y() : firstEl[1];
          const firstAnchor = board.create('point', [fx, fy], { visible: false, name: '', fixed: true });
          created.push(
            firstAnchor,
            board.create('segment', [ghostPt, firstAnchor], {
              strokeColor: previewColor,
              strokeWidth: 1.3,
              dash: 3,
              strokeOpacity: 0.45,
              highlight: false,
            })
          );
        }
      }
    } else if (activeTool === 'line') {
      created.push(
        board.create('line', [anchorPt, ghostPt], {
          strokeColor: previewColor,
          strokeWidth: 1.5,
          dash: 2,
          strokeOpacity: 0.6,
          highlight: false,
        })
      );
    } else if (activeTool === 'ray') {
      created.push(
        board.create('line', [anchorPt, ghostPt], {
          straightFirst: false,
          straightLast: true,
          strokeColor: previewColor,
          strokeWidth: 1.5,
          dash: 2,
          strokeOpacity: 0.6,
          highlight: false,
        })
      );
    } else if (activeTool === 'circle') {
      created.push(
        board.create('circle', [anchorPt, ghostPt], {
          strokeColor: previewColor,
          strokeWidth: 1.6,
          dash: 2,
          strokeOpacity: 0.6,
          highlight: false,
        })
      );
    } else if (activeTool === 'diameterCircle') {
      const mid = board.create('midpoint', [anchorPt, ghostPt], { visible: false, name: '' });
      created.push(
        mid,
        board.create('circle', [mid, anchorPt], {
          strokeColor: previewColor,
          strokeWidth: 1.6,
          dash: 2,
          strokeOpacity: 0.6,
          highlight: false,
        })
      );
    } else if (activeTool === 'perpBisector') {
      const mid = board.create('midpoint', [anchorPt, ghostPt], { visible: false, name: '' });
      const dir = board.create(
        'point',
        [() => mid.X() - (ghostPt.Y() - anchorPt.Y()), () => mid.Y() + (ghostPt.X() - anchorPt.X())],
        { visible: false, name: '' }
      );
      created.push(
        mid,
        dir,
        board.create('line', [mid, dir], {
          strokeColor: previewColor,
          strokeWidth: 1.5,
          dash: 2,
          strokeOpacity: 0.6,
          highlight: false,
        })
      );
    }

    previewRef.current = { ghostPt, elements: created };
    return cleanupPreview;
  }, [pendingPicks, activeTool, isDark]);

  // ResizeObserver for smooth responsive canvas
  useEffect(() => {
    const container = boardContainerRef.current;
    if (!container) return;
    const ro = new ResizeObserver(() => {
      if (boardRef.current) {
        boardRef.current.resizeContainer(container.clientWidth, container.clientHeight);
      }
    });
    ro.observe(container);
    return () => ro.disconnect();
  }, []);

  // Animation for Model 5 (P moving along major arc BC)
  useEffect(() => {
    if (!isAnimatingP || activePresetId !== 'hh-5') return;
    let angle = Math.PI / 2;
    const timer = window.setInterval(() => {
      const res = presetResultRef.current;
      const board = boardRef.current;
      if (!res?.movingPoint || !board) return;
      angle += 0.04;
      // Sweep major arc from -0.35 rad to PI + 0.35 rad
      const t = (Math.sin(angle) + 1) / 2; // 0..1
      const theta = -0.35 + t * (Math.PI + 0.7);
      const r = 3.0;
      res.movingPoint.moveTo([r * Math.cos(theta), 0.5 + r * Math.sin(theta)]);
    }, 35);
    return () => window.clearInterval(timer);
  }, [isAnimatingP, activePresetId]);

  const handleSelectPreset = useCallback((presetId) => {
    const preset = getPresetById(presetId);
    setActivePresetId(presetId);
    setLayerState({ ...preset.defaultLayers });
    setPendingPicks([]);
    setVerifyFeedback(null);
    setIsAnimatingP(false);
  }, []);

  const handleClearBoard = useCallback(() => {
    setActivePresetId(null);
    setUserSpecs([]);
    setRedoStack([]);
    setPendingPicks([]);
    setVerifyFeedback(null);
    setIsAnimatingP(false);
  }, []);

  const handleClearTraces = useCallback(() => {
    if (boardRef.current) {
      boardRef.current.clearTraces();
    }
  }, []);

  const handleZoom = useCallback((factor) => {
    const board = boardRef.current;
    if (!board) return;
    if (factor > 1) {
      board.zoomIn();
    } else {
      board.zoomOut();
    }
  }, []);

  const handleResetView = useCallback(() => {
    const board = boardRef.current;
    if (!board) return;
    board.setBoundingBox([-6.5, 5.0, 6.5, -4.5], true);
  }, []);

  const handleToggleObjectVisibility = useCallback((rec) => {
    if (!rec?.jxgEl) return;
    const nextVis = !rec.visible;
    rec.jxgEl.setAttribute({ visible: nextVis });
    rec.visible = nextVis;
    setBoardObjects((prev) => prev.map((o) => (o.id === rec.id ? { ...o, visible: nextVis } : o)));
    boardRef.current?.update();
  }, []);

  const handleChangeObjectColor = useCallback((rec, color) => {
    if (!rec?.jxgEl) return;
    rec.jxgEl.setAttribute({ strokeColor: color, fillColor: color });
    rec.color = color;
    setBoardObjects((prev) => prev.map((o) => (o.id === rec.id ? { ...o, color } : o)));
    setUserSpecs((prev) => prev.map((s) => (s.id === rec.id ? { ...s, color } : s)));
    boardRef.current?.update();
  }, []);

  const handleSaveRename = useCallback((rec) => {
    const trimmed = editingNameDraft.trim();
    if (trimmed && rec?.jxgEl) {
      rec.jxgEl.setAttribute({ name: trimmed });
      rec.name = trimmed;
      setBoardObjects((prev) => prev.map((o) => (o.id === rec.id ? { ...o, name: trimmed } : o)));
      setUserSpecs((prev) => prev.map((s) => (s.id === rec.id ? { ...s, name: trimmed } : s)));
      boardRef.current?.update();
    }
    setEditingPointId(null);
    setEditingNameDraft('');
  }, [editingNameDraft]);

  const handleDeleteUserObject = useCallback((id) => {
    setUserSpecs((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const handleSaveDrawing = useCallback(() => {
    const label =
      drawingName.trim() ||
      (currentPreset ? `${currentPreset.shortTitle}` : `Bản vẽ ${new Date().toLocaleTimeString('vi-VN')}`);
    const entry = {
      id: `draw-${Date.now()}`,
      name: label,
      createdAt: new Date().toISOString(),
      presetId: activePresetId,
      layers: layerState,
      userSpecs,
    };
    const next = [entry, ...savedDrawings].slice(0, 20);
    setSavedDrawings(next);
    persistSavedDrawings(next);
    setDrawingName('');
    setSaveToast('Đã lưu bản vẽ vào trình duyệt!');
    window.setTimeout(() => setSaveToast(''), 2500);
  }, [drawingName, currentPreset, activePresetId, layerState, userSpecs, savedDrawings]);

  const handleLoadDrawing = useCallback((entry) => {
    setActivePresetId(entry.presetId || null);
    setLayerState(entry.layers || {});
    setUserSpecs(Array.isArray(entry.userSpecs) ? entry.userSpecs : []);
    setRedoStack([]);
    setPendingPicks([]);
    setVerifyFeedback(null);
    setSaveToast(`Đã mở "${entry.name}"`);
    window.setTimeout(() => setSaveToast(''), 2200);
  }, []);

  const handleDeleteDrawing = useCallback((id) => {
    setSavedDrawings((prev) => {
      const next = prev.filter((d) => d.id !== id);
      persistSavedDrawings(next);
      return next;
    });
  }, []);

  const handleDownloadPng = useCallback(async () => {
    const ok = await exportBoardToPng(
      boardContainerRef.current,
      isDark,
      `xuong-hinh-hoc-${activePresetId || 'tu-do'}.png`
    );
    if (ok) {
      setSaveToast('Đã tải xuống ảnh PNG chất lượng cao!');
      window.setTimeout(() => setSaveToast(''), 2500);
    }
  }, [isDark, activePresetId]);

  const geogebraScript = useMemo(() => {
    const nameLookup = new Map();
    boardObjects.forEach((o) => nameLookup.set(o.id, o.name));
    const userGgb = specsToGeoGebra(userSpecs, nameLookup);
    return buildGeoGebraScript(activePresetId, userGgb);
  }, [activePresetId, userSpecs, boardObjects]);

  const handleCopyGeoGebra = useCallback(() => {
    if (!geogebraScript) return;
    navigator.clipboard?.writeText(geogebraScript).then(() => {
      setCopiedGgb(true);
      window.setTimeout(() => setCopiedGgb(false), 2000);
    });
  }, [geogebraScript]);

  const handleRunCommand = useCallback(
    (e) => {
      e.preventDefault();
      const res = parseGeometryCommand(cmdInput, boardObjects);
      if (!res.ok) {
        setCmdFeedback({ ok: false, text: res.error });
        return;
      }
      pushSpecs(res.specs);
      setCmdInput('');
      setCmdFeedback({ ok: true, text: res.message });
      window.setTimeout(() => setCmdFeedback(null), 2600);
    },
    [cmdInput, boardObjects, pushSpecs]
  );

  return (
    <div className="flex flex-col gap-3 pb-6">
      {/* Studio Top Bar */}
      <div className="card-hub px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#065F46] to-[#0F766E] text-white flex items-center justify-center shadow-xs">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white tracking-tight">
                Xưởng Hình học Phẳng
              </h1>
              {currentPreset && (
                <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-[#065F46] dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  {currentPreset.badge}
                </span>
              )}
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 hidden sm:block">
              {currentToolMeta.prompt}
              {pendingPicks.length > 0 && (
                <span className="ml-2 font-bold text-[#D97706] dark:text-amber-300">
                  (Đã chọn: {pendingPicks.map((p) => p.name).join(' → ')})
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Canvas Controls */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={handleUndo}
            disabled={userSpecs.length === 0}
            title="Hoàn tác (Ctrl+Z)"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-[#1E322C] text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 disabled:opacity-40 cursor-pointer"
          >
            <Undo2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Hoàn tác</span>
          </button>
          <button
            type="button"
            onClick={handleRedo}
            disabled={redoStack.length === 0}
            title="Làm lại (Ctrl+Y)"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-[#1E322C] text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 disabled:opacity-40 cursor-pointer"
          >
            <Redo2 className="w-3.5 h-3.5" />
          </button>

          <div className="w-px h-5 bg-slate-200 dark:bg-[#1E322C] mx-0.5" />

          <button
            type="button"
            onClick={() => setShowGrid((v) => !v)}
            title="Bật/tắt lưới tọa độ"
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-bold cursor-pointer transition-colors ${
              showGrid
                ? 'bg-emerald-50 dark:bg-emerald-950/50 text-[#065F46] dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                : 'border-slate-200 dark:border-[#1E322C] text-slate-600 dark:text-slate-400'
            }`}
          >
            <Grid3x3 className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Lưới</span>
          </button>

          <button
            type="button"
            onClick={() => setShowAxes((v) => !v)}
            title="Bật/tắt trục tọa độ"
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-bold cursor-pointer transition-colors ${
              showAxes
                ? 'bg-emerald-50 dark:bg-emerald-950/50 text-[#065F46] dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                : 'border-slate-200 dark:border-[#1E322C] text-slate-600 dark:text-slate-400'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Trục</span>
          </button>

          <button
            type="button"
            onClick={() => handleZoom(1.2)}
            title="Phóng to"
            className="p-1.5 rounded-lg border border-slate-200 dark:border-[#1E322C] text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => handleZoom(0.8)}
            title="Thu nhỏ"
            className="p-1.5 rounded-lg border border-slate-200 dark:border-[#1E322C] text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleResetView}
            title="Đặt lại khung nhìn"
            className="p-1.5 rounded-lg border border-slate-200 dark:border-[#1E322C] text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={handleClearBoard}
            title="Xóa sạch bảng vẽ"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-200 dark:border-rose-900/60 bg-rose-50/70 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300 text-xs font-bold hover:bg-rose-100 dark:hover:bg-rose-950/60 cursor-pointer"
          >
            <Eraser className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Xóa bảng</span>
          </button>
        </div>
      </div>

      {/* Verification / Toast Banner */}
      {(verifyFeedback || saveToast) && (
        <div
          className={`px-4 py-2 rounded-xl border text-xs font-bold flex items-center justify-between ${
            saveToast
              ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
              : verifyFeedback?.ok
                ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-200'
                : 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-200'
          }`}
        >
          <span>{saveToast || verifyFeedback?.text}</span>
          <button
            type="button"
            onClick={() => {
              setVerifyFeedback(null);
              setSaveToast('');
            }}
            className="p-0.5 hover:opacity-70 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 3-Area Drafting Studio Workspace */}
      <div className="flex flex-col lg:flex-row gap-3 items-stretch">
        {/* 1. LEFT TOOL DOCK */}
        <aside
          aria-label="Thanh công cụ dựng hình"
          className="card-hub p-2 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-y-auto lg:w-[68px] shrink-0 lg:max-h-[calc(100vh-155px)]"
        >
          {TOOLS.map((tool, idx) => {
            const Icon = tool.Icon;
            const isActive = activeTool === tool.id;
            const prevGroup = idx > 0 ? TOOLS[idx - 1].group : tool.group;
            return (
              <div key={tool.id} className="flex lg:flex-col items-center">
                {idx > 0 && prevGroup !== tool.group && (
                  <div className="w-px h-6 lg:w-8 lg:h-px bg-slate-200 dark:bg-[#1E322C] mx-1 lg:my-1 shrink-0" />
                )}
                <button
                  type="button"
                  onClick={() => {
                    setPendingPicks([]);
                    setActiveTool(tool.id);
                  }}
                  title={`${tool.label} (${tool.shortcut})`}
                  className={`relative group w-11 h-11 lg:w-12 lg:h-11 rounded-xl flex flex-col items-center justify-center gap-0.5 transition-all cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-[#065F46] text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span
                    className={`font-mono text-[9px] font-bold leading-none ${
                      isActive ? 'text-emerald-200' : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {tool.shortcut}
                  </span>
                </button>
              </div>
            );
          })}
        </aside>

        {/* 2. CENTER INTERACTIVE CANVAS */}
        <section className="flex-1 min-w-0 card-hub overflow-hidden flex flex-col">
          <div
            id="jxg-studio-board"
            ref={boardContainerRef}
            className="jxgbox w-full h-[440px] sm:h-[510px] lg:h-[calc(100vh-235px)] min-h-[430px]"
          />
          {/* Quick Input Bar (GeoGebra-style) */}
          <form
            onSubmit={handleRunCommand}
            className="px-3 py-2 border-t border-slate-200 dark:border-[#1E322C] bg-white dark:bg-[#111C19] flex flex-wrap items-center gap-2"
          >
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#065F46] dark:text-emerald-300 shrink-0">
              <Terminal className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Lệnh nhanh:</span>
            </div>
            <input
              type="text"
              value={cmdInput}
              onChange={(e) => {
                setCmdInput(e.target.value);
                if (cmdFeedback) setCmdFeedback(null);
              }}
              placeholder="A=(1,4), Midpoint(A,B), Circle(O,3), Circle(A,B,C), Line(A,B), Segment(A,B), Perpendicular(A,d)..."
              className="flex-1 min-w-[200px] rounded-lg border border-slate-300 dark:border-[#1E322C] bg-slate-50 dark:bg-[#0B1311] px-2.5 py-1.5 font-mono text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:border-[#065F46]"
            />
            <button
              type="submit"
              className="px-3 py-1.5 rounded-lg bg-[#065F46] hover:bg-[#047857] text-white text-xs font-bold cursor-pointer shrink-0"
            >
              Dựng
            </button>
            {cmdFeedback && (
              <span
                className={`text-[11px] font-semibold w-full sm:w-auto ${
                  cmdFeedback.ok ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                }`}
              >
                {cmdFeedback.text}
              </span>
            )}
          </form>
          {/* Live Telemetry Footer */}
          <div className="px-3.5 py-2 border-t border-slate-200 dark:border-[#1E322C] bg-slate-50/80 dark:bg-[#0B1311] flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-bold text-slate-600 dark:text-slate-300">
                Công cụ: <span className="text-[#065F46] dark:text-emerald-300">{currentToolMeta.label}</span>
              </span>
              {liveStats.map((st) => (
                <span
                  key={st.label}
                  className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white dark:bg-[#111C19] border border-slate-200 dark:border-[#1E322C] font-mono"
                >
                  <span className="text-slate-500 dark:text-slate-400">{st.label}:</span>
                  <span className="font-bold text-slate-900 dark:text-white">{st.value}</span>
                </span>
              ))}
            </div>
            <span className="text-slate-400 dark:text-slate-500 font-mono">
              {boardObjects.length} đối tượng · Esc để về Kéo thả
            </span>
          </div>
        </section>

        {/* 3. RIGHT INSPECTOR & MODEL LIBRARY */}
        <aside className="card-hub w-full lg:w-[345px] xl:w-[375px] shrink-0 flex flex-col lg:max-h-[calc(100vh-155px)] overflow-hidden">
          {/* Inspector Tabs */}
          <div className="grid grid-cols-3 border-b border-slate-200 dark:border-[#1E322C] p-1.5 gap-1 bg-slate-50/70 dark:bg-[#0B1311]">
            <button
              type="button"
              onClick={() => setInspectorTab('presets')}
              className={`inline-flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                inspectorTab === 'presets'
                  ? 'bg-white dark:bg-[#111C19] text-[#065F46] dark:text-emerald-300 shadow-xs border border-slate-200 dark:border-[#1E322C]'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>5 Mô hình</span>
            </button>
            <button
              type="button"
              onClick={() => setInspectorTab('objects')}
              className={`inline-flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                inspectorTab === 'objects'
                  ? 'bg-white dark:bg-[#111C19] text-[#065F46] dark:text-emerald-300 shadow-xs border border-slate-200 dark:border-[#1E322C]'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <ListTree className="w-3.5 h-3.5" />
              <span>Đối tượng</span>
            </button>
            <button
              type="button"
              onClick={() => setInspectorTab('export')}
              className={`inline-flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                inspectorTab === 'export'
                  ? 'bg-white dark:bg-[#111C19] text-[#065F46] dark:text-emerald-300 shadow-xs border border-slate-200 dark:border-[#1E322C]'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Xuất &amp; Lưu</span>
            </button>
          </div>

          {/* Inspector Body */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-4">
            {/* TAB 1: 5 KHTN PRESETS */}
            {inspectorTab === 'presets' && (
              <div className="space-y-3.5">
                <div className="space-y-1.5">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                    Nạp nhanh 5 Mô hình Kinh điển KHTN
                  </div>
                  <div className="grid grid-cols-1 gap-1.5">
                    {GEOMETRY_PRESETS.map((preset) => {
                      const active = activePresetId === preset.id;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => handleSelectPreset(preset.id)}
                          className={`text-left px-3 py-2 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                            active
                              ? 'bg-emerald-50/90 dark:bg-emerald-950/50 border-[#065F46] dark:border-emerald-500 text-slate-900 dark:text-white'
                              : 'bg-white dark:bg-[#0B1311] border-slate-200 dark:border-[#1E322C] text-slate-700 dark:text-slate-300 hover:border-emerald-300 dark:hover:border-emerald-700'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-extrabold truncate">
                              {preset.shortTitle}
                            </div>
                          </div>
                          <span
                            className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded ${
                              active
                                ? 'bg-[#065F46] text-white dark:bg-emerald-500 dark:text-slate-950'
                                : 'bg-slate-100 dark:bg-[#111C19] text-slate-500'
                            }`}
                          >
                            {preset.badge}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {currentPreset && (
                  <>
                    {/* Layer toggles */}
                    <div className="rounded-xl border border-slate-200 dark:border-[#1E322C] bg-slate-50/70 dark:bg-[#0B1311] p-3 space-y-2">
                      <div className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
                        Bật / Tắt lớp tính chất
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                        {currentPreset.subtitle}
                      </p>
                      <div className="space-y-1.5 pt-1">
                        {currentPreset.layerControls.map((ctrl) => {
                          const checked = Boolean(layerState[ctrl.key]);
                          return (
                            <label
                              key={ctrl.key}
                              className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#111C19] border border-slate-200/80 dark:border-[#1E322C] cursor-pointer hover:border-emerald-300"
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={(e) =>
                                  setLayerState((prev) => ({
                                    ...prev,
                                    [ctrl.key]: e.target.checked,
                                  }))
                                }
                                className="accent-[#065F46] w-3.5 h-3.5 rounded cursor-pointer"
                              />
                              <span
                                className="w-2.5 h-2.5 rounded-full shrink-0"
                                style={{ backgroundColor: ctrl.color }}
                              />
                              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 leading-snug">
                                {ctrl.label}
                              </span>
                            </label>
                          );
                        })}
                      </div>

                      {/* Special Trace & Animation controls for Model 5 */}
                      {activePresetId === 'hh-5' && (
                        <div className="flex flex-wrap gap-2 pt-1.5">
                          <button
                            type="button"
                            onClick={() => setIsAnimatingP((v) => !v)}
                            className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                              isAnimatingP
                                ? 'bg-amber-500 text-white'
                                : 'bg-[#065F46] text-white hover:bg-[#047857]'
                            }`}
                          >
                            {isAnimatingP ? (
                              <>
                                <Pause className="w-3.5 h-3.5" />
                                <span>Dừng P</span>
                              </>
                            ) : (
                              <>
                                <Play className="w-3.5 h-3.5" />
                                <span>Cho P tự chạy</span>
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={handleClearTraces}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-[#1E322C] bg-white dark:bg-[#111C19] text-xs font-bold text-slate-700 dark:text-slate-300 cursor-pointer"
                          >
                            <Eraser className="w-3.5 h-3.5" />
                            <span>Xóa vết</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Short mathematical explanation & relations */}
                    <div className="rounded-xl border border-l-4 border-slate-200 border-l-[#065F46] dark:border-[#1E322C] dark:border-l-emerald-400 bg-white dark:bg-[#0B1311] p-3.5 space-y-2">
                      <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#065F46] dark:text-emerald-300">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Hệ thức suy ra</span>
                      </div>
                      <div className="text-xs leading-relaxed">
                        <MathMarkdown content={currentPreset.relations} />
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* TAB 2: OBJECT LIST & HISTORY */}
            {inspectorTab === 'objects' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-slate-700 dark:text-slate-200">
                    Danh sách đối tượng ({boardObjects.length})
                  </span>
                  <button
                    type="button"
                    onClick={handleClearBoard}
                    className="text-xs font-bold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                  >
                    Xóa sạch bảng
                  </button>
                </div>

                {boardObjects.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-slate-300 dark:border-[#1E322C] p-6 text-center text-xs text-slate-500">
                    Bảng vẽ đang trống. Chọn công cụ bên trái để vẽ hoặc nạp 1 trong 5 mô hình KHTN.
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    {boardObjects.map((rec) => (
                      <div
                        key={rec.id}
                        className="rounded-xl border border-slate-200 dark:border-[#1E322C] bg-slate-50/70 dark:bg-[#0B1311] px-2.5 py-2 flex items-center justify-between gap-2"
                      >
                        <div className="flex items-center gap-2 min-w-0 flex-1">
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: rec.color }}
                          />
                          {editingPointId === rec.id ? (
                            <input
                              type="text"
                              value={editingNameDraft}
                              onChange={(e) => setEditingNameDraft(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') handleSaveRename(rec);
                                if (e.key === 'Escape') setEditingPointId(null);
                              }}
                              onBlur={() => handleSaveRename(rec)}
                              autoFocus
                              className="w-20 px-1.5 py-0.5 text-xs font-bold rounded border border-emerald-500 bg-white dark:bg-[#111C19] text-slate-900 dark:text-white"
                            />
                          ) : (
                            <span className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                              {rec.name}
                            </span>
                          )}
                          <span className="font-mono text-[10px] text-slate-400 uppercase shrink-0">
                            {rec.type}
                          </span>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          {/* Color cycle */}
                          <button
                            type="button"
                            title="Đổi màu nét"
                            onClick={() => {
                              const idx = COLOR_SWATCHES.indexOf(rec.color);
                              const next = COLOR_SWATCHES[(idx + 1) % COLOR_SWATCHES.length];
                              handleChangeObjectColor(rec, next);
                            }}
                            className="w-5 h-5 rounded-md border border-slate-300 dark:border-[#1E322C] flex items-center justify-center cursor-pointer"
                          >
                            <span
                              className="w-2.5 h-2.5 rounded-full"
                              style={{ backgroundColor: rec.color }}
                            />
                          </button>

                          {(rec.type === 'point' || rec.type === 'midpoint' || rec.type === 'intersect' || rec.type === 'glider') && (
                            <button
                              type="button"
                              title="Đổi tên điểm"
                              onClick={() => {
                                setEditingPointId(rec.id);
                                setEditingNameDraft(rec.name);
                              }}
                              className="p-1 text-slate-500 hover:text-slate-800 dark:hover:text-white cursor-pointer"
                            >
                              <Pencil className="w-3 h-3" />
                            </button>
                          )}

                          <button
                            type="button"
                            title={rec.visible ? 'Ẩn đối tượng' : 'Hiện đối tượng'}
                            onClick={() => handleToggleObjectVisibility(rec)}
                            className="p-1 text-slate-500 hover:text-slate-800 dark:hover:text-white cursor-pointer"
                          >
                            {rec.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                          </button>

                          {!rec.isPreset && (
                            <button
                              type="button"
                              title="Xóa đối tượng"
                              onClick={() => handleDeleteUserObject(rec.id)}
                              className="p-1 text-rose-500 hover:text-rose-700 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: EXPORT & SAVE */}
            {inspectorTab === 'export' && (
              <div className="space-y-4">
                {/* Save to localStorage */}
                <div className="rounded-xl border border-slate-200 dark:border-[#1E322C] bg-slate-50/70 dark:bg-[#0B1311] p-3 space-y-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-800 dark:text-slate-200">
                    <BookmarkCheck className="w-4 h-4 text-[#065F46] dark:text-emerald-400" />
                    <span>Lưu bản vẽ vào trình duyệt</span>
                  </div>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={drawingName}
                      onChange={(e) => setDrawingName(e.target.value)}
                      placeholder="Tên bản vẽ (VD: Câu 3c KHTN 2024)..."
                      className="flex-1 min-w-0 rounded-lg border border-slate-300 dark:border-[#1E322C] bg-white dark:bg-[#111C19] px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:border-[#065F46]"
                    />
                    <button
                      type="button"
                      onClick={handleSaveDrawing}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#065F46] hover:bg-[#047857] text-white text-xs font-bold cursor-pointer shrink-0"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>Lưu</span>
                    </button>
                  </div>

                  {savedDrawings.length > 0 && (
                    <div className="space-y-1.5 pt-1 max-h-40 overflow-y-auto">
                      {savedDrawings.map((d) => (
                        <div
                          key={d.id}
                          className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#111C19] border border-slate-200 dark:border-[#1E322C]"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                              {d.name}
                            </div>
                            <div className="text-[10px] text-slate-400">
                              {new Date(d.createdAt).toLocaleDateString('vi-VN')}
                            </div>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleLoadDrawing(d)}
                              title="Mở bản vẽ"
                              className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-emerald-50 dark:bg-emerald-950/50 text-[#065F46] dark:text-emerald-300 text-[11px] font-bold cursor-pointer"
                            >
                              <FolderOpen className="w-3 h-3" />
                              <span>Mở</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteDrawing(d.id)}
                              title="Xóa"
                              className="p-1 text-rose-500 hover:text-rose-700 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Download PNG */}
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-emerald-500 hover:bg-slate-800 dark:hover:bg-emerald-400 text-white dark:text-slate-950 text-xs font-extrabold cursor-pointer transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Tải ảnh PNG chất lượng cao</span>
                </button>

                {/* GeoGebra Commands */}
                <div className="rounded-xl border border-slate-200 dark:border-[#1E322C] bg-slate-900 text-slate-100 p-3 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-emerald-300">
                      Mã lệnh GeoGebra tương ứng
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyGeoGebra}
                      disabled={!geogebraScript}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-white cursor-pointer disabled:opacity-40"
                    >
                      {copiedGgb ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-300" />
                          <span>Đã copy</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="font-mono text-[11px] leading-relaxed text-slate-300 overflow-x-auto max-h-48 whitespace-pre-wrap">
                    {geogebraScript || '// Chưa có đối tượng nào để xuất lệnh GeoGebra.'}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
