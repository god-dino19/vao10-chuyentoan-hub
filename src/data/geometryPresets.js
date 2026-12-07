export const GEOMETRY_PRESETS = [
  {
    id: 'hh-1',
    shortTitle: 'Mô hình 1: Euler & Trực tâm H',
    title: 'Trực tâm H & Đường tròn 9 điểm Euler',
    badge: 'hh-1',
    subtitle: 'Kéo đỉnh A, B, C để quan sát H, G, O, N₉ thẳng hàng và 9 điểm cùng thuộc (N₉).',
    defaultLayers: {
      altitudes: true,
      circumcircle: true,
      eulerCircle: true,
      eulerLine: true,
      reflections: false,
    },
    layerControls: [
      { key: 'altitudes', label: '3 Đường cao (AD, BE, CF) & Trực tâm H', color: '#0F766E' },
      { key: 'circumcircle', label: 'Đường tròn ngoại tiếp (O; R)', color: '#2563EB' },
      { key: 'eulerCircle', label: 'Đường tròn 9 điểm Euler (N₉; R/2)', color: '#D97706' },
      { key: 'eulerLine', label: 'Đường thẳng Euler (O – G – N₉ – H)', color: '#BE123C' },
      { key: 'reflections', label: 'Điểm đối xứng H qua 3 cạnh nằm trên (O)', color: '#7C3AED' },
    ],
    relations: `**Các hệ thức vàng cần nhớ:**
- **Đường thẳng Euler:** $O, G, N_9, H$ thẳng hàng và $\\overrightarrow{OH} = 3\\overrightarrow{OG} = 2\\overrightarrow{ON_9}$.
- **Bán kính Euler:** $N_9$ là trung điểm $OH$, bán kính $R_9 = \\frac{R}{2}$.
- **Khoảng cách:** $AH = 2 \\cdot OM_a$, $BH = 2 \\cdot OM_b$, $CH = 2 \\cdot OM_c$.
- **Đối xứng:** Điểm đối xứng của $H$ qua $BC, CA, AB$ và qua $M_a, M_b, M_c$ đều nằm trên $(O)$.`,
    geogebraCommands: [
      'A = (1.2, 3.8)',
      'B = (-2.5, -1.5)',
      'C = (3.5, -1.5)',
      't = Polygon(A, B, C)',
      'O = Circumcircle(A, B, C)',
      'dA = PerpendicularLine(A, Line(B, C))',
      'dB = PerpendicularLine(B, Line(A, C))',
      'dC = PerpendicularLine(C, Line(A, B))',
      'H = Intersect(dA, dB)',
      'D = Intersect(dA, Line(B, C))',
      'E = Intersect(dB, Line(A, C))',
      'F = Intersect(dC, Line(A, B))',
      'N9 = Midpoint(Center(O), H)',
      'EulerCircle = Circle(N9, D)',
      'EulerLine = Line(Center(O), H)',
    ],
  },
  {
    id: 'hh-2',
    shortTitle: 'Mô hình 2: Tiếp tuyến & Hàng điều hòa',
    title: 'Tiếp tuyến – Cát tuyến & Hàng điểm điều hòa',
    badge: 'hh-2',
    subtitle: 'Kéo điểm D trên (O) hoặc điểm S ngoài (O): giao điểm K của hai tiếp tuyến tại C, D luôn trượt trên đường đối cực AB.',
    defaultLayers: {
      tangentsS: true,
      secantSCD: true,
      tangentsCD: true,
      harmonicRatio: true,
    },
    layerControls: [
      { key: 'tangentsS', label: 'Tiếp tuyến SA, SB & Đường đối cực AB', color: '#0F766E' },
      { key: 'secantSCD', label: 'Cát tuyến SCD & Giao điểm I = CD ∩ AB', color: '#2563EB' },
      { key: 'tangentsCD', label: 'Tiếp tuyến tại C, D cắt nhau tại K ∈ AB', color: '#D97706' },
      { key: 'harmonicRatio', label: 'Kiểm chứng hàng điểm điều hòa (S, I; C, D) = -1', color: '#BE123C' },
    ],
    relations: `**Cấu hình Đối cực – Hàng điểm điều hòa:**
- **Định lý đối cực:** Từ $S$ ngoài $(O)$ kẻ hai tiếp tuyến $SA, SB$ và cát tuyến $SCD$ cắt $AB$ tại $I$. Khi đó $(S, I; C, D) = -1$, tức là:
  $$\\frac{IC}{ID} = \\frac{SC}{SD} \\quad \\text{và} \\quad \\frac{1}{SC} + \\frac{1}{SD} = \\frac{2}{SI}$$
- **Tính chất đồng quy:** Tiếp tuyến tại $C$ và $D$ của $(O)$ cắt nhau tại $K$ luôn nằm trên đường thẳng $AB$ (đường đối cực của $S$).
- **Hệ thức Maclaurin:** Với $M$ là trung điểm $CD$, ta có $MI \\cdot MS = MC^2 = MD^2$.`,
    geogebraCommands: [
      'O = (0, 0)',
      'P_rad = (2.8, 0)',
      'c = Circle(O, P_rad)',
      'S = (-5.2, 0.4)',
      'tS = Tangent(S, c)',
      'A = Intersect(tS_1, c)',
      'B = Intersect(tS_2, c)',
      'polarAB = Line(A, B)',
      'D = Point(c)',
      'sec = Line(S, D)',
      'C = Intersect(sec, c, 1)',
      'I = Intersect(sec, polarAB)',
      'tC = Tangent(C, c)',
      'tD = Tangent(D, c)',
      'K = Intersect(tC, tD)',
    ],
  },
  {
    id: 'hh-3',
    shortTitle: 'Mô hình 3: Nội tiếp & Incenter–Excenter',
    title: 'Đường tròn Nội tiếp (I) & Bổ đề Incenter–Excenter',
    badge: 'hh-3',
    subtitle: 'Kéo đỉnh A, B, C để kiểm chứng góc vuông ∠IBIₐ = 90° và đường tròn tâm M qua B, I, C, Iₐ.',
    defaultLayers: {
      incircle: true,
      circumcircle: true,
      excenter: true,
      mCircle: true,
    },
    layerControls: [
      { key: 'incircle', label: 'Đường tròn nội tiếp (I) & tiếp điểm', color: '#0F766E' },
      { key: 'circumcircle', label: 'Đường tròn ngoại tiếp (O) & điểm M', color: '#2563EB' },
      { key: 'excenter', label: 'Tâm bàng tiếp Iₐ & Góc vuông ∠IBIₐ = 90°', color: '#BE123C' },
      { key: 'mCircle', label: 'Đường tròn tâm M qua B, I, C, Iₐ (Bổ đề đinh ba)', color: '#D97706' },
    ],
    relations: `**Bổ đề Incenter – Excenter (Định lý Đinh ba / Trillium):**
- Phân giác góc $\\widehat{BAC}$ cắt $(O)$ tại $M$ (điểm chính giữa cung $BC$ không chứa $A$).
- Khi đó $M$ là tâm đường tròn ngoại tiếp tứ giác $BICI_a$:
  $$MB = MI = MC = MI_a$$
- Hai phân giác trong và ngoài tại $B$ (và $C$) vuông góc nhau: $\\widehat{IBI_a} = \\widehat{ICI_a} = 90^\\circ$.
- **Hệ thức Euler:** $OI^2 = R(R - 2r)$ với $r$ là bán kính đường tròn nội tiếp $(I)$.`,
    geogebraCommands: [
      'A = (0.8, 3.8)',
      'B = (-2.8, -1.8)',
      'C = (3.4, -1.8)',
      't = Polygon(A, B, C)',
      'cO = Circumcircle(A, B, C)',
      'I = Incircle(A, B, C)',
      'bisA = AngleBisector(B, A, C)',
      'M = Intersect(bisA, cO, 2)',
      'extB = PerpendicularLine(B, Line(B, Center(I)))',
      'Ia = Intersect(bisA, extB)',
      'cM = Circle(M, B)',
    ],
  },
  {
    id: 'hh-4',
    shortTitle: 'Mô hình 4: Điểm Miquel & Vị tự quay',
    title: 'Điểm Miquel M & Phép vị tự quay tứ giác toàn phần',
    badge: 'hh-4',
    subtitle: 'Kéo các đỉnh A, B, C, D để thấy 4 đường tròn (EAD), (EBC), (FAB), (FDC) luôn đồng quy tại điểm Miquel M.',
    defaultLayers: {
      quadrilateral: true,
      circlesPair1: true,
      circlesPair2: true,
      centersLine: true,
    },
    layerControls: [
      { key: 'quadrilateral', label: 'Tứ giác toàn phần ABCD & giao điểm E, F', color: '#0F766E' },
      { key: 'circlesPair1', label: 'Đường tròn (EAD) và (EBC)', color: '#2563EB' },
      { key: 'circlesPair2', label: 'Đường tròn (FAB) và (FDC)', color: '#D97706' },
      { key: 'centersLine', label: 'Điểm Miquel M & Đường thẳng Steiner/tâm', color: '#BE123C' },
    ],
    relations: `**Định lý Miquel cho Tứ giác toàn phần:**
- Cho tứ giác $ABCD$ có $E = AB \\cap CD$ và $F = AD \\cap BC$.
- **Đồng quy:** Bốn đường tròn $(EAD), (EBC), (FAB), (FDC)$ cùng đi qua một điểm duy nhất là **điểm Miquel $M$**.
- **Phép vị tự quay:** Phép vị tự quay tâm $M$ biến $\\triangle MAB \\sim \\triangle MDC$ và $\\triangle MAD \\sim \\triangle MBC$.
- **Đẳng thức góc:** $M$ là tâm đường tròn ngoại tiếp tứ giác nội tiếp đặc biệt khi $M \\in EF$ (khi $ABCD$ nội tiếp, $OM \\perp EF$ theo định lý Brocard).`,
    geogebraCommands: [
      'A = (-2.6, 2.2)',
      'B = (1.6, 2.6)',
      'C = (2.8, -1.2)',
      'D = (-2.0, -2.0)',
      'E = Intersect(Line(A, B), Line(C, D))',
      'F = Intersect(Line(A, D), Line(B, C))',
      'c1 = Circumcircle(E, A, D)',
      'c2 = Circumcircle(E, B, C)',
      'c3 = Circumcircle(F, A, B)',
      'c4 = Circumcircle(F, D, C)',
      'M = Intersect(c1, c2, 2)',
    ],
  },
  {
    id: 'hh-5',
    shortTitle: 'Mô hình 5: Điểm cố định & Quỹ tích',
    title: 'Điểm cố định & Quỹ tích (Điểm P chạy trên cung lớn BC)',
    badge: 'hh-5',
    subtitle: 'Kéo điểm P trên cung lớn BC hoặc bật chế độ Lưu vết (Trace) để quan sát quỹ tích trực tâm Hₚ và đường tròn đối xứng.',
    defaultLayers: {
      circumcircle: true,
      movingTriangle: true,
      locusCurve: true,
      traceEnabled: true,
    },
    layerControls: [
      { key: 'circumcircle', label: 'Đường tròn (O) cố định & dây BC cố định', color: '#2563EB' },
      { key: 'movingTriangle', label: 'Tam giác PBC & Trực tâm Hₚ di động', color: '#0F766E' },
      { key: 'locusCurve', label: 'Đường tròn quỹ tích lý thuyết của Hₚ', color: '#D97706' },
      { key: 'traceEnabled', label: 'Lưu vết (Trace) điểm Hₚ & trung điểm Mₚ', color: '#BE123C' },
    ],
    relations: `**Bài toán Quỹ tích Trực tâm kinh điển:**
- Cho $(O)$ và dây $BC$ cố định, điểm $P$ di chuyển trên cung lớn $BC$.
- **Góc không đổi:** $\\widehat{BH_P C} = 180^\\circ - \\widehat{BPC} = \\text{const}$.
- **Quỹ tích $H_P$:** Trực tâm $H_P$ của $\\triangle PBC$ chạy trên cung tròn đối xứng với cung $BC$ qua đường thẳng $BC$ (bán kính bằng $R$).
- **Mở rộng:** Điểm đối xứng của $H_P$ qua $BC$ luôn nằm trên $(O)$, và đường tròn $(PH_P B)$ có bán kính không đổi bằng $R$.`,
    geogebraCommands: [
      'O = (0, 0)',
      'R_pt = (3.2, 0)',
      'c = Circle(O, R_pt)',
      'B = (-2.6, -1.85)',
      'C = (2.6, -1.85)',
      'P = Point(c)',
      'dP = PerpendicularLine(P, Line(B, C))',
      'dB = PerpendicularLine(B, Line(P, C))',
      'Hp = Intersect(dP, dB)',
      'SetTrace(Hp, true)',
    ],
  },
];

export function getPresetById(id) {
  return GEOMETRY_PRESETS.find((p) => p.id === id) || GEOMETRY_PRESETS[0];
}
