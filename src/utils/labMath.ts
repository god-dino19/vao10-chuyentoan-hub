// Pure, unit-testable mathematical engines powering all 6 Interactive Math Labs.

export interface ParabolaAnalysis {
  a: number;
  m: number;
  n: number;
  isDegenerate: boolean;
  delta: number;
  relation: 'degenerate' | 'two-intersections' | 'tangent' | 'no-intersection';
  roots: number[];
  intersections: Array<{ x: number; y: number }>;
  formalS: number | null;
  formalP: number | null;
  sumSquares: number | null;
  absDiff: number | null;
  sumReciprocals: number | null;
  segmentAB: number | null;
  triangleOAB: number | null;
  rootSignLabel: string;
  narrator: string;
}

const fmt = (v: number, digits = 2): string => {
  if (!Number.isFinite(v)) return '—';
  const cleaned = Math.abs(v) < 1e-9 ? 0 : v;
  return Number(cleaned.toFixed(digits)).toString();
};

const SUPERSCRIPT_MAP: Record<string, string> = {
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
  '-': '⁻',
  '+': '⁺',
  k: 'ᵏ',
  n: 'ⁿ',
};

export function toSuperscript(value: number | string): string {
  return String(value)
    .split('')
    .map((ch) => SUPERSCRIPT_MAP[ch] ?? ch)
    .join('');
}

export function formatParabolaEq(a: number): string {
  const cleanA = Math.abs(a) < 1e-9 ? 0 : a;
  if (cleanA === 0) return 'y = 0';
  if (Math.abs(cleanA - 1) < 1e-9) return 'y = x²';
  if (Math.abs(cleanA + 1) < 1e-9) return 'y = −x²';
  return cleanA < 0 ? `y = −${fmt(Math.abs(cleanA))}x²` : `y = ${fmt(cleanA)}x²`;
}

export function formatLineEq(m: number, n: number): string {
  const cleanM = Math.abs(m) < 1e-9 ? 0 : m;
  const cleanN = Math.abs(n) < 1e-9 ? 0 : n;
  const parts: string[] = [];

  if (cleanM !== 0) {
    if (Math.abs(cleanM - 1) < 1e-9) parts.push('x');
    else if (Math.abs(cleanM + 1) < 1e-9) parts.push('−x');
    else parts.push(cleanM < 0 ? `−${fmt(Math.abs(cleanM))}x` : `${fmt(cleanM)}x`);
  }

  if (cleanN !== 0) {
    if (parts.length === 0) {
      parts.push(cleanN < 0 ? `−${fmt(Math.abs(cleanN))}` : fmt(cleanN));
    } else {
      parts.push(cleanN < 0 ? `− ${fmt(Math.abs(cleanN))}` : `+ ${fmt(cleanN)}`);
    }
  }

  if (parts.length === 0) return 'y = 0';
  return `y = ${parts.join(' ')}`;
}

export function formatQuadraticEq(a: number, b: number, c: number): string {
  const cleanA = Math.abs(a) < 1e-9 ? 0 : a;
  const cleanB = Math.abs(b) < 1e-9 ? 0 : b;
  const cleanC = Math.abs(c) < 1e-9 ? 0 : c;
  const parts: string[] = [];

  const pushTerm = (coeff: number, variable: string) => {
    if (coeff === 0) return;
    const absCoeff = Math.abs(coeff);
    const mag = variable && Math.abs(absCoeff - 1) < 1e-9 ? variable : `${fmt(absCoeff)}${variable}`;
    if (parts.length === 0) {
      parts.push(coeff < 0 ? `−${mag}` : mag);
    } else {
      parts.push(coeff < 0 ? `− ${mag}` : `+ ${mag}`);
    }
  };

  pushTerm(cleanA, 'x²');
  pushTerm(cleanB, 'x');
  pushTerm(cleanC, '');

  if (parts.length === 0) return '0 = 0';
  return `${parts.join(' ')} = 0`;
}

export function analyzeParabolaLine(a: number, m: number, n: number): ParabolaAnalysis {
  if (Math.abs(a) < 1e-9) {
    return {
      a,
      m,
      n,
      isDegenerate: true,
      delta: NaN,
      relation: 'degenerate',
      roots: [],
      intersections: [],
      formalS: null,
      formalP: null,
      sumSquares: null,
      absDiff: null,
      sumReciprocals: null,
      segmentAB: null,
      triangleOAB: null,
      rootSignLabel: 'Không còn là Parabol (a = 0)',
      narrator:
        'Cảnh báo ĐKXĐ hệ số bậc hai: Khi a = 0, đồ thị y = ax² suy biến thành trục hoành y = 0, KHÔNG còn là Parabol và tuyệt đối không được dùng công thức Δ hay Vi-ét!',
    };
  }

  // Equation: a x^2 - m x - n = 0
  const delta = m * m + 4 * a * n;
  const formalS = m / a;
  const formalP = -n / a;

  if (delta < -1e-7) {
    return {
      a,
      m,
      n,
      isDegenerate: false,
      delta,
      relation: 'no-intersection',
      roots: [],
      intersections: [],
      formalS,
      formalP,
      sumSquares: formalS * formalS - 2 * formalP,
      absDiff: null,
      sumReciprocals: Math.abs(formalP) > 1e-9 ? formalS / formalP : null,
      segmentAB: null,
      triangleOAB: null,
      rootSignLabel: 'Vô nghiệm thực (không có giao điểm)',
      narrator: `BẪY KINH ĐIỂN: Δ = ${fmt(delta)} < 0 nên đường thẳng và Parabol KHÔNG cắt nhau. Nếu bấm máy S = ${fmt(formalS)}, P = ${fmt(formalP)} mà quên xét Δ ≥ 0 là mất trắng điểm Câu III Sở HN!`,
    };
  }

  if (Math.abs(delta) <= 1e-7) {
    const x0 = m / (2 * a);
    const y0 = a * x0 * x0;
    return {
      a,
      m,
      n,
      isDegenerate: false,
      delta: 0,
      relation: 'tangent',
      roots: [x0],
      intersections: [{ x: x0, y: y0 }],
      formalS,
      formalP,
      sumSquares: 2 * x0 * x0,
      absDiff: 0,
      sumReciprocals: Math.abs(x0) > 1e-9 ? 2 / x0 : null,
      segmentAB: 0,
      triangleOAB: 0,
      rootSignLabel: `Nghiệm kép x₁ = x₂ = ${fmt(x0)}`,
      narrator: `Δ = 0: Đường thẳng (d) TIẾP XÚC với Parabol (P) tại đúng 1 điểm kép T(${fmt(x0)}; ${fmt(y0)}). Chú ý đề hỏi "2 giao điểm phân biệt" thì phải loại trường hợp Δ = 0 này!`,
    };
  }

  const sqrtD = Math.sqrt(delta);
  const r1 = (m - sqrtD) / (2 * a);
  const r2 = (m + sqrtD) / (2 * a);
  const x1 = Math.min(r1, r2);
  const x2 = Math.max(r1, r2);
  const y1 = a * x1 * x1;
  const y2 = a * x2 * x2;
  const absDiff = Math.abs(x2 - x1);
  const sumSquares = formalS * formalS - 2 * formalP;
  const sumReciprocals = Math.abs(formalP) > 1e-9 ? formalS / formalP : null;
  const segmentAB = Math.hypot(x2 - x1, y2 - y1);
  const triangleOAB = 0.5 * Math.abs(n) * absDiff;

  let rootSignLabel = 'Hai nghiệm phân biệt';
  if (Math.abs(x1) < 1e-7 || Math.abs(x2) < 1e-7) {
    rootSignLabel = 'Một nghiệm bằng 0 (cắt tại gốc O)';
  } else if (formalP < 0) {
    rootSignLabel = 'Hai nghiệm TRÁI DẤU (x₁ < 0 < x₂)';
  } else if (formalS > 0) {
    rootSignLabel = 'Hai nghiệm CÙNG DƯƠNG (0 < x₁ < x₂)';
  } else {
    rootSignLabel = 'Hai nghiệm CÙNG ÂM (x₁ < x₂ < 0)';
  }

  return {
    a,
    m,
    n,
    isDegenerate: false,
    delta,
    relation: 'two-intersections',
    roots: [x1, x2],
    intersections: [
      { x: x1, y: y1 },
      { x: x2, y: y2 },
    ],
    formalS,
    formalP,
    sumSquares,
    absDiff,
    sumReciprocals,
    segmentAB,
    triangleOAB,
    rootSignLabel,
    narrator: `Δ = ${fmt(delta)} > 0: Đường thẳng cắt Parabol tại 2 điểm phân biệt A(${fmt(x1)}; ${fmt(y1)}) và B(${fmt(x2)}; ${fmt(y2)}). ${rootSignLabel}. Diện tích △OAB = ½·|n|·|x₁ − x₂| = ${fmt(triangleOAB)}.`,
  };
}

// ============================================================
// LAB 2: CIRCLE GEOMETRY ENGINE
// ============================================================

export interface Point2D {
  x: number;
  y: number;
}

export function polarPoint(cx: number, cy: number, r: number, deg: number): Point2D {
  const rad = (deg * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy - r * Math.sin(rad) };
}

export function angleBetweenDeg(p1: Point2D, vertex: Point2D, p2: Point2D): number {
  const v1x = p1.x - vertex.x;
  const v1y = p1.y - vertex.y;
  const v2x = p2.x - vertex.x;
  const v2y = p2.y - vertex.y;
  const len1 = Math.hypot(v1x, v1y);
  const len2 = Math.hypot(v2x, v2y);
  if (len1 < 1e-9 || len2 < 1e-9) return 0;
  const cosA = Math.max(-1, Math.min(1, (v1x * v2x + v1y * v2y) / (len1 * len2)));
  return (Math.acos(cosA) * 180) / Math.PI;
}

export function normalizeDeg(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

export function minorArcSpanDeg(degA: number, degB: number): number {
  const diff = Math.abs(normalizeDeg(degA) - normalizeDeg(degB));
  return diff > 180 ? 360 - diff : diff;
}

export interface TwoTangentsMetrics {
  distOM: number;
  tangentLength: number;
  secantMC: number;
  secantMD: number;
  powerProduct: number;
  maSquared: number;
  angleOMB: number;
}

export function computeTwoTangentsMetrics(radius: number, distOM: number, secantOffsetDeg = 18): TwoTangentsMetrics {
  const safeOM = Math.max(radius * 1.12, distOM);
  const tangentLength = Math.sqrt(safeOM * safeOM - radius * radius);
  const maSquared = tangentLength * tangentLength;
  const sinAlpha = Math.sin((secantOffsetDeg * Math.PI) / 180);
  const dPerp = safeOM * sinAlpha;
  const halfChord = dPerp < radius ? Math.sqrt(Math.max(0, radius * radius - dPerp * dPerp)) : 0;
  const midDist = Math.sqrt(Math.max(0, safeOM * safeOM - dPerp * dPerp));
  const secantMC = Math.max(0.01, midDist - halfChord);
  const secantMD = midDist + halfChord;
  const angleOMB = (Math.asin(radius / safeOM) * 180) / Math.PI;
  return {
    distOM: safeOM,
    tangentLength,
    secantMC,
    secantMD,
    powerProduct: secantMC * secantMD,
    maSquared,
    angleOMB,
  };
}

export function buildCircleGeoGebraCommands(
  mode: 'inscribed' | 'tangent-chord' | 'cyclic' | 'two-tangents',
  degA: number,
  degB: number,
  degM: number,
  degD: number,
  distRatio = 2.05
): string[] {
  const pt = (deg: number, r = 3) => {
    const rad = (deg * Math.PI) / 180;
    return `(${fmt(r * Math.cos(rad), 2)}, ${fmt(r * Math.sin(rad), 2)})`;
  };
  if (mode === 'inscribed') {
    return [
      'O = (0, 0)',
      'c = Circle(O, 3)',
      `A = ${pt(degA)}`,
      `B = ${pt(degB)}`,
      `M = ${pt(degM)}`,
      'Segment(O, A)',
      'Segment(O, B)',
      'Segment(M, A)',
      'Segment(M, B)',
      'Angle(A, O, B)',
      'Angle(A, M, B)',
    ];
  }
  if (mode === 'tangent-chord') {
    return [
      'O = (0, 0)',
      'c = Circle(O, 3)',
      `A = ${pt(degA)}`,
      `B = ${pt(degB)}`,
      `C = ${pt(degM)}`,
      't = Tangent(A, c)',
      'Segment(A, B)',
      'Segment(C, A)',
      'Segment(C, B)',
      'Angle(A, C, B)',
    ];
  }
  if (mode === 'cyclic') {
    return [
      'O = (0, 0)',
      'c = Circle(O, 3)',
      `A = ${pt(degA)}`,
      `B = ${pt(degB)}`,
      `C = ${pt(degM)}`,
      `D = ${pt(degD)}`,
      'Polygon(A, B, C, D)',
      'Angle(A, B, C)',
      'Angle(C, D, A)',
    ];
  }
  return [
    'O = (0, 0)',
    'c = Circle(O, 3)',
    `M = (${fmt(3 * distRatio, 2)}, 0)`,
    'Tangent(M, c)',
    'Segment(O, M)',
    'l = Line(M, Rotate(O, 18deg, M))',
    'Intersect(l, c)',
  ];
}

// ============================================================
// LAB 3: INEQUALITY & EQUALITY-POINT ENGINE
// ============================================================

export type InequalityFormId =
  | 'amgm2'
  | 'amgm-trap'
  | 'bunyakovsky2'
  | 'sq3'
  | 'amgm3'
  | 'schwarz-frac';

export interface InequalityEvalResult {
  validDomain: boolean;
  domainWarning?: string;
  lhsLabel: string;
  rhsLabel: string;
  lhs: number;
  rhs: number;
  diff: number;
  isEquality: boolean;
  equalityCondition: string;
  identityProofTex: string;
  substitutedIdentity: string;
  narrator: string;
}

export function evaluateInequalityForm(
  formId: InequalityFormId,
  params: { a: number; b: number; c: number; x: number; y: number },
  useSplitDropPoint = true
): InequalityEvalResult {
  const { a, b, c, x, y } = params;

  if (formId === 'amgm2') {
    if (a < 0 || b < 0) {
      return {
        validDomain: false,
        domainWarning:
          'BẪY ĐIỀU KIỆN AM-GM (CÔ-SI): Hiện có số âm (< 0)! BĐT a + b ≥ 2√(ab) CHỈ ĐÚNG khi a ≥ 0, b ≥ 0. Nếu a, b âm thì √(ab) vẫn dương còn a + b âm — lập tức sai ngược chiều!',
        lhsLabel: 'a + b',
        rhsLabel: '2√(ab)',
        lhs: a + b,
        rhs: a * b >= 0 ? 2 * Math.sqrt(a * b) : NaN,
        diff: NaN,
        isEquality: false,
        equalityCondition: 'a = b ≥ 0',
        identityProofTex: 'a + b - 2\\sqrt{ab} = (\\sqrt{a} - \\sqrt{b})^2 \\ge 0',
        substitutedIdentity: `a = ${fmt(a)}, b = ${fmt(b)} vi phạm điều kiện không âm!`,
        narrator:
          'Dừng lại! Bạn vừa kéo a hoặc b về < 0. Trong phòng thi, quên ghi dòng "Vì a ≥ 0, b ≥ 0 áp dụng BĐT AM-GM..." là mất ngay 0,25 điểm hoặc sai toàn bài nếu biến đổi dấu.',
      };
    }
    const lhs = a + b;
    const rhs = 2 * Math.sqrt(a * b);
    const diff = lhs - rhs;
    const isEquality = Math.abs(diff) < 1e-4;
    const sqDiff = Math.sqrt(a) - Math.sqrt(b);
    return {
      validDomain: true,
      lhsLabel: 'a + b',
      rhsLabel: '2√(ab)',
      lhs,
      rhs,
      diff,
      isEquality,
      equalityCondition: 'a = b',
      identityProofTex: 'a + b - 2\\sqrt{ab} = (\\sqrt{a} - \\sqrt{b})^2 \\ge 0',
      substitutedIdentity: `(${fmt(Math.sqrt(a))} − ${fmt(Math.sqrt(b))})² = (${fmt(sqDiff)})² = ${fmt(diff, 4)} ≥ 0`,
      narrator: isEquality
        ? `Chạm đúng dấu "=" tại a = b = ${fmt(a)}! Phần dư (√a − √b)² co về đúng 0.`
        : `a = ${fmt(a)}, b = ${fmt(b)} còn lệch nhau nên phần dư (√a − √b)² = ${fmt(diff, 3)} > 0. Hãy kéo a tiến về b để thấy hai cột cân bằng nhau.`,
    };
  }

  if (formId === 'amgm-trap') {
    const safeA = Math.max(0.2, a);
    const lhs = safeA + 1 / safeA;
    if (!useSplitDropPoint) {
      const rhs = 2;
      const diff = lhs - rhs;
      const inRange = safeA >= 2 - 1e-9;
      return {
        validDomain: false,
        domainWarning: inRange
          ? 'BẪY GHÉP CẶP SAI ĐIỂM RƠI: Đề ràng buộc a ≥ 2, nếu đánh giá a + 1/a ≥ 2 thì dấu "=" xảy ra khi a = 1 (LOẠI vì 1 < 2)! GTNN thật sự là 5/2 = 2,5 chứ KHÔNG phải 2!'
          : `Hiện a = ${fmt(safeA)} < 2 (NGOÀI miền ràng buộc a ≥ 2 của đề bài!). Dù tại a = 1 biểu thức đạt 2 nhưng bị LOẠI vì vi phạm a ≥ 2.`,
        lhsLabel: 'a + 1/a',
        rhsLabel: '2 (ghép thẳng — SAI mốc)',
        lhs,
        rhs,
        diff,
        isEquality: false,
        equalityCondition: 'a = 1 (KHÔNG thỏa a ≥ 2!)',
        identityProofTex: 'a + \\frac{1}{a} - 2 = \\frac{(a - 1)^2}{a} \\ge 0',
        substitutedIdentity: `(${fmt(safeA)} − 1)² / ${fmt(safeA)} = ${fmt(diff, 4)} (khi a ≥ 2, phần dư KHÔNG BAO GIỜ chạm 0!)`,
        narrator:
          'Hãy bật nút "Tách điểm rơi a = 2" để xem kỹ thuật cân bằng hệ số k·a = 1/a tại a = 2 ⇒ k = 1/4!',
      };
    }
    const rhs = 2.5;
    const diff = lhs - rhs;
    const inRange = safeA >= 2 - 1e-9;
    const isEquality = inRange && Math.abs(safeA - 2) < 1e-3;
    const term1 = (safeA - 2) * (safeA - 2) / (4 * safeA);
    const term2 = 0.75 * (safeA - 2);
    return {
      validDomain: inRange,
      domainWarning: !inRange
        ? `Hiện a = ${fmt(safeA)} < 2 (ngoài miền đề cho a ≥ 2). Kéo thanh trượt a ≥ 2 để quan sát điểm rơi a = 2.`
        : undefined,
      lhsLabel: 'a/4 + 1/a + 3a/4',
      rhsLabel: '1 + 3/2 = 5/2',
      lhs,
      rhs,
      diff,
      isEquality,
      equalityCondition: 'a/4 = 1/a và a = 2 ⇔ a = 2',
      identityProofTex: '\\left(\\frac{a}{4} + \\frac{1}{a} - 1\\right) + \\frac{3}{4}(a - 2) = \\frac{(a-2)^2}{4a} + \\frac{3}{4}(a-2) \\ge 0',
      substitutedIdentity: `(${fmt(safeA)}−2)²/(4·${fmt(safeA)}) + ¾(${fmt(safeA)}−2) = ${fmt(term1, 4)} + ${fmt(term2, 4)} = ${fmt(diff, 4)}`,
      narrator: isEquality
        ? 'Chạm đúng dấu "=" tại a = 2! Nhờ tách a = a/4 + 3a/4, cả hai đánh giá đều đồng thời đạt dấu "=" tại a = 2 ⇒ Min = 5/2.'
        : `Tại a = ${fmt(safeA)} ≥ 2, cả hai hạng tử dư đều ≥ 0. Kéo a về đúng 2 để thấy phần dư về 0 tuyệt đối!`,
    };
  }

  if (formId === 'bunyakovsky2') {
    const lhs = (a * a + b * b) * (x * x + y * y);
    const rhs = (a * x + b * y) * (a * x + b * y);
    const diff = lhs - rhs;
    const cross = a * y - b * x;
    const isEquality = Math.abs(diff) < 1e-4;
    return {
      validDomain: true,
      lhsLabel: '(a² + b²)(x² + y²)',
      rhsLabel: '(ax + by)²',
      lhs,
      rhs,
      diff,
      isEquality,
      equalityCondition: 'ay = bx (tỉ lệ a/x = b/y)',
      identityProofTex: '(a^2+b^2)(x^2+y^2) - (ax+by)^2 = (ay - bx)^2 \\ge 0',
      substitutedIdentity: `(${fmt(a)}·${fmt(y)} − ${fmt(b)}·${fmt(x)})² = (${fmt(cross)})² = ${fmt(diff, 4)} ≥ 0`,
      narrator: isEquality
        ? `Chạm đúng dấu "=" vì a·y = b·x = ${fmt(a * y)}! Lưu ý Bunyakovsky dùng được cho MỌI số thực (kể cả số âm).`
        : `Phần dư (ay − bx)² = ${fmt(diff, 3)}. Kéo sao cho a/x = b/y (ví dụ a=${fmt(x)}, b=${fmt(y)}) để thấy dấu "=" bật sáng!`,
    };
  }

  if (formId === 'sq3') {
    const lhs = a * a + b * b + c * c;
    const rhs = a * b + b * c + c * a;
    const diff = lhs - rhs;
    const isEquality = Math.abs(diff) < 1e-4;
    return {
      validDomain: true,
      lhsLabel: 'a² + b² + c²',
      rhsLabel: 'ab + bc + ca',
      lhs,
      rhs,
      diff,
      isEquality,
      equalityCondition: 'a = b = c',
      identityProofTex: 'a^2+b^2+c^2 - (ab+bc+ca) = \\frac{1}{2}\\left[(a-b)^2+(b-c)^2+(c-a)^2\\right] \\ge 0',
      substitutedIdentity: `½[(${fmt(a - b)})² + (${fmt(b - c)})² + (${fmt(c - a)})²] = ${fmt(diff, 4)} ≥ 0`,
      narrator: isEquality
        ? `Chạm đúng dấu "=" tại a = b = c = ${fmt(a)}! Ba bình phương hiệu đồng thời bằng 0.`
        : `Chỉ cần hai trong ba biến còn khác nhau thì tổng 3 bình phương vẫn > 0 (hiện dư ${fmt(diff, 3)}).`,
    };
  }

  if (formId === 'amgm3') {
    if (a < 0 || b < 0 || c < 0) {
      return {
        validDomain: false,
        domainWarning: 'AM-GM 3 số yêu cầu cả a, b, c đều không âm (a, b, c ≥ 0)!',
        lhsLabel: 'a + b + c',
        rhsLabel: '3∛(abc)',
        lhs: a + b + c,
        rhs: 3 * Math.cbrt(a * b * c),
        diff: NaN,
        isEquality: false,
        equalityCondition: 'a = b = c ≥ 0',
        identityProofTex: 'x^3+y^3+z^3 - 3xyz = \\frac{1}{2}(x+y+z)\\left[(x-y)^2+(y-z)^2+(z-x)^2\\right]',
        substitutedIdentity: 'Vi phạm điều kiện không âm cho a, b, c!',
        narrator: 'Cẩn thận: Khi có biến âm (< 0), BĐT a + b + c ≥ 3∛(abc) không còn đảm bảo đúng.',
      };
    }
    const lhs = a + b + c;
    const rhs = 3 * Math.cbrt(a * b * c);
    const diff = lhs - rhs;
    const isEquality = Math.abs(diff) < 1e-4;
    const xa = Math.cbrt(a);
    const xb = Math.cbrt(b);
    const xc = Math.cbrt(c);
    return {
      validDomain: true,
      lhsLabel: 'a + b + c',
      rhsLabel: '3∛(abc)',
      lhs,
      rhs,
      diff,
      isEquality,
      equalityCondition: 'a = b = c',
      identityProofTex: 'a+b+c - 3\\sqrt[3]{abc} = \\frac{1}{2}(\\sqrt[3]{a}+\\sqrt[3]{b}+\\sqrt[3]{c})\\sum(\\sqrt[3]{a}-\\sqrt[3]{b})^2 \\ge 0',
      substitutedIdentity: `½(${fmt(xa + xb + xc)})·[(${fmt(xa - xb)})²+(${fmt(xb - xc)})²+(${fmt(xc - xa)})²] = ${fmt(diff, 4)}`,
      narrator: isEquality
        ? `Chạm đúng dấu "=" tại a = b = c = ${fmt(a)}!`
        : `Khi đặt x = ∛a, y = ∛b, z = ∛c, phần dư = ${fmt(diff, 3)} > 0. Kéo 3 thanh bằng nhau để chạm dấu "=".`,
    };
  }

  // schwarz-frac: 1/a + 1/b >= 4/(a+b)
  if (a <= 0 || b <= 0) {
    return {
      validDomain: false,
      domainWarning: 'BĐT 1/a + 1/b ≥ 4/(a+b) BẮT BUỘC a > 0, b > 0 (nếu trái dấu hoặc âm sẽ đảo chiều ngay)!',
      lhsLabel: '1/a + 1/b',
      rhsLabel: '4/(a + b)',
      lhs: NaN,
      rhs: NaN,
      diff: NaN,
      isEquality: false,
      equalityCondition: 'a = b > 0',
      identityProofTex: '\\frac{1}{a} + \\frac{1}{b} - \\frac{4}{a+b} = \\frac{(a-b)^2}{ab(a+b)} \\ge 0',
      substitutedIdentity: 'Vi phạm điều kiện a > 0, b > 0!',
      narrator: 'Hệ quả Cauchy-Schwarz dạng phân thức chỉ đúng khi các mẫu dương!',
    };
  }
  const lhs = 1 / a + 1 / b;
  const rhs = 4 / (a + b);
  const diff = lhs - rhs;
  const isEquality = Math.abs(diff) < 1e-4;
  return {
    validDomain: true,
    lhsLabel: '1/a + 1/b',
    rhsLabel: '4/(a + b)',
    lhs,
    rhs,
    diff,
    isEquality,
    equalityCondition: 'a = b > 0',
    identityProofTex: '\\frac{1}{a} + \\frac{1}{b} - \\frac{4}{a+b} = \\frac{(a-b)^2}{ab(a+b)} \\ge 0',
    substitutedIdentity: `(${fmt(a)} − ${fmt(b)})² / (${fmt(a * b)}·${fmt(a + b)}) = ${fmt(diff, 4)} ≥ 0`,
    narrator: isEquality
      ? `Chạm đúng dấu "=" tại a = b = ${fmt(a)}! 1/a + 1/b = 4/(a+b) = ${fmt(lhs, 3)}.`
      : `Phần dư (a − b)² / [ab(a + b)] = ${fmt(diff, 4)} > 0 vì tử là bình phương, mẫu dương.`,
  };
}

// ============================================================
// LAB 4: NUMBER THEORY & MODULAR ARITHMETIC ENGINE
// ============================================================

export interface FactorStep {
  current: number;
  prime: number;
  next: number;
}

export interface FactorizationResult {
  n: number;
  steps: FactorStep[];
  factors: Array<{ prime: number; exp: number }>;
  divisorCount: number;
  divisors: number[];
  formulaStr: string;
}

export function factorizeWithSteps(rawN: number): FactorizationResult {
  const n = Math.max(2, Math.min(9999, Math.floor(rawN)));
  const steps: FactorStep[] = [];
  const counts = new Map<number, number>();
  let rem = n;
  let d = 2;
  while (d * d <= rem) {
    while (rem % d === 0) {
      steps.push({ current: rem, prime: d, next: rem / d });
      counts.set(d, (counts.get(d) || 0) + 1);
      rem /= d;
    }
    d += d === 2 ? 1 : 2;
  }
  if (rem > 1) {
    steps.push({ current: rem, prime: rem, next: 1 });
    counts.set(rem, (counts.get(rem) || 0) + 1);
  }

  const factors = Array.from(counts.entries()).map(([prime, exp]) => ({ prime, exp }));
  const divisorCount = factors.reduce((acc, f) => acc * (f.exp + 1), 1);

  let divisors = [1];
  for (const f of factors) {
    const nextDivs: number[] = [];
    for (const baseDiv of divisors) {
      let mult = 1;
      for (let e = 0; e <= f.exp; e++) {
        nextDivs.push(baseDiv * mult);
        mult *= f.prime;
      }
    }
    divisors = nextDivs;
  }
  divisors.sort((x, y) => x - y);

  const formulaStr = factors
    .map((f) => (f.exp > 1 ? `${f.prime}${toSuperscript(f.exp)}` : `${f.prime}`))
    .join(' · ');

  return { n, steps, factors, divisorCount, divisors, formulaStr };
}

export interface EuclidStep {
  a: number;
  b: number;
  q: number;
  r: number;
}

export function computeEuclidSteps(rawA: number, rawB: number): {
  a: number;
  b: number;
  steps: EuclidStep[];
  gcd: number;
} {
  let a = Math.max(1, Math.min(5000, Math.floor(Math.abs(rawA))));
  let b = Math.max(1, Math.min(5000, Math.floor(Math.abs(rawB))));
  if (a < b) [a, b] = [b, a];
  const origA = a;
  const origB = b;
  const steps: EuclidStep[] = [];
  while (b > 0) {
    const q = Math.floor(a / b);
    const r = a % b;
    steps.push({ a, b, q, r });
    a = b;
    b = r;
  }
  return { a: origA, b: origB, steps, gcd: a };
}

export interface ModPowerAnalysis {
  base: number;
  mod: number;
  targetExp: number;
  sequence: Array<{ exp: number; rem: number }>;
  cycleStartExp: number;
  cycleLength: number;
  isPureOrd: boolean;
  finalRemainder: number;
  examLines: string[];
}

export function analyzeModuloPowerCycle(rawBase: number, rawMod: number, rawTargetExp: number): ModPowerAnalysis {
  const base = Math.max(2, Math.min(30, Math.floor(rawBase)));
  const mod = Math.max(2, Math.min(24, Math.floor(rawMod)));
  const targetExp = Math.max(1, Math.min(9999, Math.floor(rawTargetExp)));

  const seen = new Map<number, number>();
  const sequence: Array<{ exp: number; rem: number }> = [];
  let cur = base % mod;
  let exp = 1;
  let cycleStartExp = 1;
  let cycleLength = 1;

  while (exp <= mod + 2) {
    if (seen.has(cur)) {
      cycleStartExp = seen.get(cur)!;
      cycleLength = exp - cycleStartExp;
      break;
    }
    seen.set(cur, exp);
    sequence.push({ exp, rem: cur });
    if (cur === 1) {
      cycleStartExp = 1;
      cycleLength = exp;
      break;
    }
    cur = (cur * base) % mod;
    exp++;
  }

  let finalRemainder: number;
  if (targetExp <= sequence.length) {
    finalRemainder = sequence[targetExp - 1].rem;
  } else {
    const offset = (targetExp - cycleStartExp) % cycleLength;
    finalRemainder = sequence[cycleStartExp - 1 + offset].rem;
  }

  const isPureOrd = sequence.some((s) => s.rem === 1);
  const q = Math.floor(targetExp / cycleLength);
  const r = targetExp % cycleLength;

  const examLines = isPureOrd
    ? [
        `Bước 1 (Tìm chu kỳ ord): Tính dần lũy thừa của ${base} theo mod ${mod}, ta có ${base}${toSuperscript(cycleLength)} ≡ 1 (mod ${mod}).`,
        `Bước 2 (Chia số mũ cho chu kỳ): ${targetExp} = ${cycleLength}·${q} + ${r}.`,
        `Bước 3 (Kết luận): ${base}${toSuperscript(targetExp)} = (${base}${toSuperscript(cycleLength)})${toSuperscript(q)} · ${base}${toSuperscript(r)} ≡ 1${toSuperscript(q)} · ${base}${toSuperscript(r)} ≡ ${finalRemainder} (mod ${mod}).`,
      ]
    : [
        `Bước 1 (Nhận diện chu kỳ lặp): Dãy số dư của ${base}ᵏ (mod ${mod}) lặp lại từ k = ${cycleStartExp} với chu kỳ T = ${cycleLength}.`,
        targetExp < cycleStartExp
          ? `Bước 2 (Tính trực tiếp): Vì số mũ ${targetExp} < ${cycleStartExp} (chưa vào chu kỳ lặp), ta đọc thẳng số dư từ bảng ở k = ${targetExp}.`
          : `Bước 2 (Quy về vị trí trong chu kỳ): (${targetExp} − ${cycleStartExp}) chia ${cycleLength} dư ${(targetExp - cycleStartExp) % cycleLength}.`,
        `Bước 3 (Kết luận): ${base}${toSuperscript(targetExp)} ≡ ${finalRemainder} (mod ${mod}).`,
      ];

  return {
    base,
    mod,
    targetExp,
    sequence,
    cycleStartExp,
    cycleLength,
    isPureOrd,
    finalRemainder,
    examLines,
  };
}

export interface DiophantineRow {
  d1: number;
  d2: number;
  x: number | null;
  y: number | null;
  isInteger: boolean;
  isNaturalPositive: boolean;
}

export interface DiophantineFactorResult {
  mode: 'xy' | 'sqdiff';
  equationStr: string;
  factoredStr: string;
  rhsK: number;
  isInfinite: boolean;
  infiniteText?: string;
  rows: DiophantineRow[];
  integerSolutions: Array<{ x: number; y: number }>;
  naturalSolutions: Array<{ x: number; y: number }>;
}

function formatLinearTerm(coeff: number, variable: string): string {
  if (coeff === 0) return '';
  const sign = coeff > 0 ? ' + ' : ' − ';
  const abs = Math.abs(coeff);
  return `${sign}${abs === 1 ? '' : abs}${variable}`;
}

function formatBinomialFactor(variable: string, offset: number): string {
  if (offset === 0) return variable;
  return `(${variable} ${offset > 0 ? '+' : '−'} ${Math.abs(offset)})`;
}

export function solveDiophantineFactor(
  mode: 'xy' | 'sqdiff',
  a: number,
  b: number,
  c: number
): DiophantineFactorResult {
  const rhsK = mode === 'xy' ? c + a * b : c;
  const equationStr =
    mode === 'xy'
      ? `xy${formatLinearTerm(a, 'x')}${formatLinearTerm(b, 'y')} = ${c}`
      : `x² − y² = ${c}`;
  const factoredStr =
    mode === 'xy'
      ? `${formatBinomialFactor('x', b)}${formatBinomialFactor('y', a)} = ${rhsK}`
      : `(x − y)(x + y) = ${rhsK}`;

  const isInfinite = rhsK === 0;
  const infiniteText = isInfinite
    ? mode === 'xy'
      ? `Vế phải K = 0 nên tích bằng 0 ⇔ x = ${-b} (mọi y ∈ ℤ) hoặc y = ${-a} (mọi x ∈ ℤ) → VÔ SỐ nghiệm nguyên!`
      : `Vế phải k = 0 nên (x − y)(x + y) = 0 ⇔ x = y hoặc x = −y (mọi x ∈ ℤ) → VÔ SỐ nghiệm nguyên!`
    : undefined;

  const rows: DiophantineRow[] = [];
  if (rhsK !== 0) {
    const absK = Math.abs(rhsK);
    const posDivs: number[] = [];
    for (let d = 1; d * d <= absK; d++) {
      if (absK % d === 0) {
        posDivs.push(d);
        if (d * d !== absK) posDivs.push(absK / d);
      }
    }
    posDivs.sort((u, v) => u - v);
    const allDivs = [...posDivs.map((d) => -d).reverse(), ...posDivs];
    for (const d1 of allDivs) {
      const d2 = rhsK / d1;
      if (mode === 'xy') {
        const x = d1 - b;
        const y = d2 - a;
        rows.push({
          d1,
          d2,
          x,
          y,
          isInteger: true,
          isNaturalPositive: x > 0 && y > 0,
        });
      } else {
        const sameParity = (d1 + d2) % 2 === 0;
        const x = sameParity ? (d1 + d2) / 2 : null;
        const y = sameParity ? (d2 - d1) / 2 : null;
        rows.push({
          d1,
          d2,
          x,
          y,
          isInteger: sameParity,
          isNaturalPositive: sameParity && x !== null && y !== null && x > 0 && y > 0,
        });
      }
    }
  }

  const integerSolutions = rows
    .filter((r) => r.isInteger && r.x !== null && r.y !== null)
    .map((r) => ({ x: r.x!, y: r.y! }));
  const naturalSolutions = rows
    .filter((r) => r.isNaturalPositive && r.x !== null && r.y !== null)
    .map((r) => ({ x: r.x!, y: r.y! }));

  return {
    mode,
    equationStr,
    factoredStr,
    rhsK,
    isInfinite,
    infiniteText,
    rows,
    integerSolutions,
    naturalSolutions,
  };
}

// ============================================================
// LAB 5: RADICALS & DOMAIN HOLE ENGINE
// ============================================================

export interface RadicalExpressionPreset {
  id: string;
  label: string;
  originalTex: string;
  dkxdText: string;
  correctTex: string;
  wrongTex: string;
  wrongReason: string;
  holes: number[];
  minX: number;
  evalOriginal: (x: number) => number | null;
  evalCorrect: (x: number) => number | null;
  evalWrong: (x: number) => number | null;
}

export const RADICAL_EXPRESSIONS: RadicalExpressionPreset[] = [
  {
    id: 'hole-x-1',
    label: 'Lỗ hổng mẫu (x − 1)/(√x − 1)',
    originalTex: 'A = \\frac{x - 1}{\\sqrt{x} - 1}',
    dkxdText: 'x ≥ 0 và x ≠ 1',
    correctTex: 'A = \\sqrt{x} + 1 \\quad (x \\ge 0,\\; x \\ne 1)',
    wrongTex: 'A = \\sqrt{x} + 1 \\quad (\\text{quên loại } x = 1!)',
    wrongReason:
      'Tại x = 1, biểu thức rút gọn √1 + 1 = 2 vẫn ra số đẹp, NHƯNG biểu thức gốc có mẫu √1 − 1 = 0 bị THỦNG (không xác định). Giải A = 2 mà nhận x = 1 là mất ngay 0,5 điểm!',
    holes: [1],
    minX: 0,
    evalOriginal: (x) => (x < 0 || Math.abs(x - 1) < 1e-6 ? null : (x - 1) / (Math.sqrt(x) - 1)),
    evalCorrect: (x) => (x < 0 || Math.abs(x - 1) < 1e-6 ? null : Math.sqrt(x) + 1),
    evalWrong: (x) => (x < 0 ? null : Math.sqrt(x) + 1),
  },
  {
    id: 'sign-flip-sub',
    label: 'Quên đổi dấu trừ phân thức',
    originalTex: 'B = \\frac{1}{\\sqrt{x} - 2} - \\frac{1}{\\sqrt{x} + 2}',
    dkxdText: 'x ≥ 0 và x ≠ 4',
    correctTex: 'B = \\frac{(\\sqrt{x}+2) - (\\sqrt{x}-2)}{x - 4} = \\frac{4}{x - 4}',
    wrongTex: 'B_{\\text{sai}} = \\frac{\\sqrt{x}+2 - \\sqrt{x} - 2}{x - 4} = 0',
    wrongReason:
      'Dấu trừ đứng trước phân thức phải đổi dấu CẢ ngoặc −(√x − 2) = −√x + 2. Rất nhiều bạn quên dấu ngoặc nên ra tử bằng 0!',
    holes: [4],
    minX: 0,
    evalOriginal: (x) =>
      x < 0 || Math.abs(x - 4) < 1e-6 ? null : 1 / (Math.sqrt(x) - 2) - 1 / (Math.sqrt(x) + 2),
    evalCorrect: (x) => (x < 0 || Math.abs(x - 4) < 1e-6 ? null : 4 / (x - 4)),
    evalWrong: (x) => (x < 0 || Math.abs(x - 4) < 1e-6 ? null : 0),
  },
  {
    id: 'nested-radical',
    label: 'Căn lồng nhau √(x + 2√(x − 1))',
    originalTex: 'C = \\sqrt{x + 2\\sqrt{x - 1}} - \\sqrt{x - 2\\sqrt{x - 1}}',
    dkxdText: 'x ≥ 1',
    correctTex: 'C = (\\sqrt{x-1} + 1) - |\\sqrt{x-1} - 1|',
    wrongTex: 'C_{\\text{sai}} = (\\sqrt{x-1} + 1) - (\\sqrt{x-1} - 1) = 2',
    wrongReason:
      'Khi 1 ≤ x < 2 thì √(x−1) < 1 nên |√(x−1) − 1| = 1 − √(x−1) ⇒ C = 2√(x−1), KHÔNG phải hằng số 2!',
    holes: [],
    minX: 1,
    evalOriginal: (x) => {
      if (x < 1) return null;
      const t = Math.sqrt(x - 1);
      return Math.sqrt(x + 2 * t) - Math.sqrt(Math.max(0, x - 2 * t));
    },
    evalCorrect: (x) => {
      if (x < 1) return null;
      const t = Math.sqrt(x - 1);
      return t + 1 - Math.abs(t - 1);
    },
    evalWrong: (x) => (x < 1 ? null : 2),
  },
  {
    id: 'cancel-root-x',
    label: 'Rút gọn √x ở tử & mẫu',
    originalTex: 'D = \\frac{x + 2\\sqrt{x}}{\\sqrt{x}}',
    dkxdText: 'x > 0 (KHÔNG lấy x = 0!)',
    correctTex: 'D = \\sqrt{x} + 2 \\quad (x > 0)',
    wrongTex: 'D = \\sqrt{x} + 2 \\quad (\\text{ghi nhầm } x \\ge 0!)',
    wrongReason:
      'Mẫu số là √x nên phải có x > 0 (nghiêm ngặt). Tại x = 0 biểu thức gốc có dạng 0/0 vô nghĩa dù √0 + 2 = 2.',
    holes: [0],
    minX: 0,
    evalOriginal: (x) => (x <= 1e-6 ? null : (x + 2 * Math.sqrt(x)) / Math.sqrt(x)),
    evalCorrect: (x) => (x <= 1e-6 ? null : Math.sqrt(x) + 2),
    evalWrong: (x) => (x < 0 ? null : Math.sqrt(x) + 2),
  },
  {
    id: 'so-hn-classic',
    label: 'Rút gọn chuẩn Câu I Sở HN',
    originalTex: 'P = \\frac{\\sqrt{x}}{\\sqrt{x} - 3} - \\frac{3\\sqrt{x}}{x - 9}',
    dkxdText: 'x ≥ 0 và x ≠ 9',
    correctTex: 'P = \\frac{\\sqrt{x}(\\sqrt{x}+3) - 3\\sqrt{x}}{x - 9} = \\frac{x}{x - 9}',
    wrongTex: 'P_{\\text{sai}} = \\frac{\\sqrt{x} - 3\\sqrt{x}}{x - 9} = \\frac{-2\\sqrt{x}}{x - 9}',
    wrongReason:
      'Khi quy đồng mẫu chung (√x − 3)(√x + 3) = x − 9, tử phân thức thứ nhất phải nhân thêm (√x + 3) mới đúng!',
    holes: [9],
    minX: 0,
    evalOriginal: (x) =>
      x < 0 || Math.abs(x - 9) < 1e-6 ? null : Math.sqrt(x) / (Math.sqrt(x) - 3) - (3 * Math.sqrt(x)) / (x - 9),
    evalCorrect: (x) => (x < 0 || Math.abs(x - 9) < 1e-6 ? null : x / (x - 9)),
    evalWrong: (x) => (x < 0 || Math.abs(x - 9) < 1e-6 ? null : (-2 * Math.sqrt(x)) / (x - 9)),
  },
];

export function evaluateRadicalSquareTrap(c: number, x: number): {
  trueVal: number;
  wrongVal: number;
  isWrongTrapTriggered: boolean;
  insideValue: number;
  narrator: string;
} {
  const insideValue = x - c;
  const trueVal = Math.abs(insideValue);
  const wrongVal = insideValue;
  const isWrongTrapTriggered = insideValue < -1e-9;
  const narrator = isWrongTrapTriggered
    ? `BẪY KÍCH HOẠT! Tại x = ${fmt(x)} < ${fmt(c)}, biểu thức trong ngoặc (x − ${fmt(c)}) = ${fmt(insideValue)} bị ÂM. Bình phương lên vẫn dương (${fmt(insideValue * insideValue)}), lấy căn phải ra |${fmt(insideValue)}| = ${fmt(trueVal)} (KHÔNG phải ${fmt(wrongVal)})!`
    : `Tại x = ${fmt(x)} ≥ ${fmt(c)}, x − ${fmt(c)} = ${fmt(insideValue)} ≥ 0 nên hai nhánh |x − ${fmt(c)}| và x − ${fmt(c)} trùng nhau (= ${fmt(trueVal)}). Thử kéo x sang bên TRÁI mốc ${fmt(c)} để thấy bẫy vỡ ra!`;
  return { trueVal, wrongVal, isWrongTrapTriggered, insideValue, narrator };
}

// ============================================================
// LAB 6: COMBINATORICS (DIRICHLET & CHECKERBOARD PARITY)
// ============================================================

export interface DirichletDistribution {
  rabbits: number;
  cages: number;
  counts: number[];
  q: number;
  r: number;
  guaranteedMin: number;
  maxCount: number;
  proofText: string;
}

export function distributeDirichlet(rawRabbits: number, rawCages: number): DirichletDistribution {
  const rabbits = Math.max(1, Math.min(30, Math.floor(rawRabbits)));
  const cages = Math.max(2, Math.min(8, Math.floor(rawCages)));
  const q = Math.floor(rabbits / cages);
  const r = rabbits % cages;
  const counts = Array.from({ length: cages }, (_, idx) => (idx < r ? q + 1 : q));
  const guaranteedMin = Math.ceil(rabbits / cages);
  const maxCount = Math.max(...counts);
  const proofText =
    r > 0
      ? `Ta có ${rabbits} = ${cages} · ${q} + ${r} (số dư r = ${r}, thỏa 1 ≤ r < ${cages}). Giả sử ngược lại mỗi lồng có nhiều nhất ${q} con thỏ thì tổng số thỏ tối đa là ${cages} · ${q} = ${cages * q} < ${rabbits} (vô lý!). Vậy CHẮC CHẮN tồn tại ít nhất 1 lồng chứa từ ${q + 1} con thỏ trở lên.`
      : `Ta có ${rabbits} = ${cages} · ${q} (chia hết). Khi rải đều tuyệt đối, mỗi lồng chứa đúng ${q} con thỏ; nếu bất kỳ lồng nào giảm bớt 1 con thì lập tức có lồng khác tăng lên ≥ ${q + 1} con.`;
  return { rabbits, cages, counts, q, r, guaranteedMin, maxCount, proofText };
}

export interface BoardParityAnalysis {
  size: number;
  totalAvailable: number;
  blackTotal: number;
  whiteTotal: number;
  blackRemaining: number;
  whiteRemaining: number;
  dominoCount: number;
  parityImpossible: boolean;
  isCompletelyTiled: boolean;
  narrator: string;
}

export function analyzeBoardParity(
  size: number,
  removedKeys: Set<string>,
  dominoes: Array<{ r1: number; c1: number; r2: number; c2: number }>
): BoardParityAnalysis {
  let blackTotal = 0;
  let whiteTotal = 0;
  const covered = new Set<string>();
  for (const d of dominoes) {
    covered.add(`${d.r1},${d.c1}`);
    covered.add(`${d.r2},${d.c2}`);
  }
  let blackRemaining = 0;
  let whiteRemaining = 0;

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const key = `${r},${c}`;
      if (removedKeys.has(key)) continue;
      const isBlack = (r + c) % 2 === 0;
      if (isBlack) blackTotal++;
      else whiteTotal++;
      if (!covered.has(key)) {
        if (isBlack) blackRemaining++;
        else whiteRemaining++;
      }
    }
  }

  const totalAvailable = blackTotal + whiteTotal;
  const parityImpossible = blackTotal !== whiteTotal;
  const isCompletelyTiled = totalAvailable > 0 && blackRemaining === 0 && whiteRemaining === 0;

  let narrator = '';
  if (isCompletelyTiled) {
    narrator = `Tuyệt vời! Bạn đã lát kín toàn bộ ${totalAvailable} ô bằng đúng ${dominoes.length} quân Domino 1×2.`;
  } else if (parityImpossible) {
    narrator = `BẤT BIẾN ĐEN–TRẮNG: Bàn cờ hiện có ${blackTotal} ô Đen và ${whiteTotal} ô Trắng (lệch nhau ${Math.abs(blackTotal - whiteTotal)} ô). Vì mỗi quân Domino 1×2 LUÔN phủ đúng 1 Đen + 1 Trắng nên KHÔNG BAO GIỜ lát kín được!`;
  } else {
    narrator = `Số ô Đen (${blackTotal}) = số ô Trắng (${whiteTotal}): Điều kiện cần đã thỏa mãn! Còn lại ${blackRemaining} Đen & ${whiteRemaining} Trắng — hãy bấm 2 ô kề nhau để thử đặt Domino.`;
  }

  return {
    size,
    totalAvailable,
    blackTotal,
    whiteTotal,
    blackRemaining,
    whiteRemaining,
    dominoCount: dominoes.length,
    parityImpossible,
    isCompletelyTiled,
    narrator,
  };
}
