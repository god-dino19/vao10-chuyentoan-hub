import { nextPointName } from './geometryUserBuilder';

/**
 * Parses a quick GeoGebra-like input command into declarative userSpecs.
 * Supported:
 * - A = (x, y)
 * - Midpoint(A, B) or M = Midpoint(A, B)
 * - Circle(O, r) or Circle(O, A)
 * - Circle(A, B, C)
 * - Line(A, B)
 * - Segment(A, B)
 * - Perpendicular(A, d)
 */
export function parseGeometryCommand(rawInput, boardObjects) {
  const input = (rawInput || '').trim();
  if (!input) return { ok: false, error: 'Hãy nhập lệnh dựng hình.' };

  const existingNames = new Set(
    boardObjects
      .filter((o) => o.type === 'point' || o.type === 'midpoint' || o.type === 'intersect' || o.type === 'glider' || o.type === 'reflect')
      .map((o) => o.name)
  );

  const findPointByName = (name) => {
    const target = name.trim();
    return boardObjects.find(
      (o) =>
        o.name === target &&
        (o.type === 'point' ||
          o.type === 'midpoint' ||
          o.type === 'intersect' ||
          o.type === 'glider' ||
          o.type === 'reflect')
    );
  };

  const findLineByName = (name) => {
    const target = name.trim();
    return boardObjects.find(
      (o) =>
        (o.name === target || o.label === target) &&
        (o.type === 'line' ||
          o.type === 'segment' ||
          o.type === 'ray' ||
          o.type === 'perpendicular' ||
          o.type === 'parallel' ||
          o.type === 'perpBisector')
    );
  };

  // Optional LHS assignment: e.g. M = Midpoint(A, B)
  let assignedName = null;
  let expr = input;
  const assignMatch = input.match(/^([A-Za-z][A-Za-z0-9_']*)\s*=\s*(.+)$/);
  if (assignMatch) {
    assignedName = assignMatch[1].trim();
    expr = assignMatch[2].trim();
  }

  // 1. Point coordinate: A = (x, y) or (x, y)
  const coordMatch = expr.match(/^\(\s*([-+]?\d*\.?\d+)\s*,\s*([-+]?\d*\.?\d+)\s*\)$/);
  if (coordMatch) {
    const x = parseFloat(coordMatch[1]);
    const y = parseFloat(coordMatch[2]);
    const name = assignedName || nextPointName(existingNames);
    return {
      ok: true,
      specs: [
        {
          id: `u-pt-${Date.now()}`,
          kind: 'point',
          name,
          x,
          y,
        },
      ],
      message: `Đã dựng điểm ${name}(${x}, ${y})`,
    };
  }

  // 2. Function call: Name(arg1, arg2, ...)
  const fnMatch = expr.match(/^([A-Za-z]+)\s*\((.+)\)$/);
  if (!fnMatch) {
    return {
      ok: false,
      error: 'Cú pháp chưa hợp lệ. Ví dụ: A=(1,4), Midpoint(A,B), Circle(O,3), Line(A,B), Segment(A,B), Perpendicular(A,d).',
    };
  }

  const fnName = fnMatch[1].toLowerCase();
  const args = fnMatch[2].split(',').map((s) => s.trim()).filter(Boolean);
  const ts = Date.now();

  if (fnName === 'midpoint' && args.length === 2) {
    const p1 = findPointByName(args[0]);
    const p2 = findPointByName(args[1]);
    if (!p1 || !p2) {
      return { ok: false, error: `Không tìm thấy điểm ${!p1 ? args[0] : args[1]} trên bảng vẽ.` };
    }
    const name = assignedName || nextPointName(existingNames);
    return {
      ok: true,
      specs: [{ id: `u-mid-${ts}`, kind: 'midpoint', name, p1: p1.id, p2: p2.id }],
      message: `Đã dựng trung điểm ${name} của ${p1.name}${p2.name}`,
    };
  }

  if (fnName === 'segment' && args.length === 2) {
    const p1 = findPointByName(args[0]);
    const p2 = findPointByName(args[1]);
    if (!p1 || !p2) {
      return { ok: false, error: `Không tìm thấy điểm ${!p1 ? args[0] : args[1]} trên bảng vẽ.` };
    }
    return {
      ok: true,
      specs: [
        {
          id: `u-segment-${ts}`,
          kind: 'segment',
          label: assignedName || `${p1.name}${p2.name}`,
          p1: p1.id,
          p2: p2.id,
        },
      ],
      message: `Đã dựng đoạn thẳng ${p1.name}${p2.name}`,
    };
  }

  if (fnName === 'line' && args.length === 2) {
    const p1 = findPointByName(args[0]);
    const p2 = findPointByName(args[1]);
    if (!p1 || !p2) {
      return { ok: false, error: `Không tìm thấy điểm ${!p1 ? args[0] : args[1]} trên bảng vẽ.` };
    }
    return {
      ok: true,
      specs: [
        {
          id: `u-line-${ts}`,
          kind: 'line',
          label: assignedName || `Đường thẳng ${p1.name}${p2.name}`,
          p1: p1.id,
          p2: p2.id,
        },
      ],
      message: `Đã dựng đường thẳng ${p1.name}${p2.name}`,
    };
  }

  if (fnName === 'circle' && args.length === 2) {
    const center = findPointByName(args[0]);
    if (!center) {
      return { ok: false, error: `Không tìm thấy tâm ${args[0]} trên bảng vẽ.` };
    }
    const numR = parseFloat(args[1]);
    if (Number.isFinite(numR) && /^\d*\.?\d+$/.test(args[1])) {
      return {
        ok: true,
        specs: [
          {
            id: `u-circleR-${ts}`,
            kind: 'circleRadius',
            label: assignedName || `(${center.name}; ${numR})`,
            center: center.id,
            radius: numR,
          },
        ],
        message: `Đã dựng đường tròn (${center.name}; ${numR})`,
      };
    }
    const through = findPointByName(args[1]);
    if (!through) {
      return { ok: false, error: `Không tìm thấy điểm hoặc bán kính "${args[1]}".` };
    }
    return {
      ok: true,
      specs: [
        {
          id: `u-circle-${ts}`,
          kind: 'circle',
          label: assignedName || `(${center.name}; ${center.name}${through.name})`,
          center: center.id,
          through: through.id,
        },
      ],
      message: `Đã dựng đường tròn (${center.name}; ${center.name}${through.name})`,
    };
  }

  if ((fnName === 'circle' || fnName === 'circumcircle') && args.length === 3) {
    const p1 = findPointByName(args[0]);
    const p2 = findPointByName(args[1]);
    const p3 = findPointByName(args[2]);
    if (!p1 || !p2 || !p3) {
      return { ok: false, error: 'Cần đủ 3 điểm có sẵn trên bảng vẽ cho đường tròn ngoại tiếp.' };
    }
    return {
      ok: true,
      specs: [
        {
          id: `u-circumcircle-${ts}`,
          kind: 'circumcircle',
          label: assignedName || `(${p1.name}${p2.name}${p3.name})`,
          p1: p1.id,
          p2: p2.id,
          p3: p3.id,
        },
      ],
      message: `Đã dựng đường tròn (${p1.name}${p2.name}${p3.name})`,
    };
  }

  if ((fnName === 'perpendicular' || fnName === 'perpendicularline') && args.length === 2) {
    const pt = findPointByName(args[0]);
    const line = findLineByName(args[1]);
    if (!pt) return { ok: false, error: `Không tìm thấy điểm ${args[0]}.` };
    if (!line) return { ok: false, error: `Không tìm thấy đường thẳng/đoạn thẳng "${args[1]}".` };
    return {
      ok: true,
      specs: [
        {
          id: `u-perp-${ts}`,
          kind: 'perpendicular',
          label: assignedName || `Vuông góc qua ${pt.name}`,
          pointId: pt.id,
          lineId: line.id,
        },
      ],
      message: `Đã dựng đường vuông góc qua ${pt.name}`,
    };
  }

  return {
    ok: false,
    error: `Chưa hỗ trợ lệnh "${fnMatch[1]}" với ${args.length} tham số.`,
  };
}
