export default {
  id: 'hh-4',
  title: 'Hàng điểm điều hòa & Đường đối cực sơ cấp',
  part: 3,
  subject: 'Hình học phẳng',
  level: 'Nâng cao',
  examWeight: '1.5 – 2.0 điểm (Câu 3b–3c Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  labId: 'hh-2',
  geometryPresetId: 'hh-2',
  labPrompt: 'Xoay cát tuyến $SCD$ và quan sát giao điểm $K$ của hai tiếp tuyến tại $C, D$ luôn trượt đúng trên đường thẳng $AB$, còn $(S, I; C, D)$ giữ tỉ lệ điều hòa.',
  summary30s: {
    examTarget: 'Câu 3b–3c Vòng 2 Chuyên KHTN (1.5 – 2.0 điểm)',
    coreIdea: 'Khi thấy hai tiếp tuyến tại $C, D$ cắt nhau tại $K$, chứng minh $K \\in AB$ bằng cách hạ $KH \\perp SO$ và dùng $OH \\cdot OS = ON \\cdot OK = R^2 = OM \\cdot OS$; còn hàng điểm điều hòa $(S,I;C,D)=-1$ chứng minh qua phân giác trong/ngoài tại $M$.',
  },
  symbolGlossary: [
    {
      symbol: 'Hàng điểm điều hòa $(S, I; C, D) = -1$',
      meaning: 'Bốn điểm thẳng hàng sao cho tỉ số khoảng cách thỏa $\\frac{SC}{SD} = \\frac{IC}{ID}$ (trong đó $I$ nằm trong đoạn $CD$, $S$ nằm ngoài đoạn $CD$).',
      example: 'Nếu $SC = 2,\\; IC = 1,\\; ID = 3$ thì $\\frac{IC}{ID} = \\frac{1}{3} = \\frac{SC}{SD} \\implies SD = 6$.',
    },
    {
      symbol: 'Đường đối cực của $S$',
      meaning: 'Đường thẳng $AB$ nối hai tiếp điểm của hai tiếp tuyến kẻ từ $S$ tới $(O)$. Giao điểm hai tiếp tuyến tại $C, D$ luôn nằm trên $AB$.',
      example: 'Trong $(O)$, $AB$ vuông góc với $SO$ tại $M$ và thỏa $OM \\cdot OS = R^2$.',
    },
  ],
  drawingRules: [
    'Vẽ đường tròn $(O)$ trước, đặt $S$ bên ngoài ($SO \\approx 2R$), kẻ 2 tiếp tuyến $SA, SB$ trước rồi mới vẽ cát tuyến $SCD$ lệch hẳn $SO$ (không vẽ $SCD$ đi qua $O$).',
    'Kẻ 2 tiếp tuyến tại $C, D$ cắt nhau tại $K$ và kiểm tra bằng mắt xem $A, B, K$ có thẳng hàng không trước khi chứng minh.',
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Tính chất phân giác tạo hàng điểm điều hòa',
    statement: 'Cho $\\triangle MCD$ có $MA$ là phân giác trong ($A \\in CD$) và $MS$ là phân giác ngoài ($S \\in CD$ kéo dài). Chứng minh $\\frac{SC}{SD} = \\frac{AC}{AD}$.',
    steps: [
      'Theo tính chất đường phân giác trong của $\\triangle MCD$: $\\frac{AC}{AD} = \\frac{MC}{MD}$.',
      'Theo tính chất đường phân giác ngoài tại đỉnh $M$ của $\\triangle MCD$: $\\frac{SC}{SD} = \\frac{MC}{MD}$.',
      'Từ hai đẳng thức trên suy ra ngay $\\frac{SC}{SD} = \\frac{AC}{AD}$ (đây chính là nguồn gốc của mọi hàng điểm điều hòa trong bài thi THCS!).',
    ],
  },
  mustProveBox: [
    'Tuyệt đối KHÔNG viết "Theo tính chất cực – đối cực (Định lý La Hire), suy ra $A, B, K$ thẳng hàng" trong bài thi vào 10. Bắt buộc chứng minh lại 5 dòng qua $KH \\perp SO$ và $OH \\cdot OS = ON \\cdot OK = R^2 = OM \\cdot OS$.',
    'Khi dùng hệ thức Maclaurin $SC \\cdot SD = SI \\cdot SN$ hay $\\frac{2}{SI} = \\frac{1}{SC} + \\frac{1}{SD}$, phải suy ra trực tiếp từ $\\frac{SC}{SD} = \\frac{IC}{ID}$ bằng phép biến đổi đại số 2 dòng.',
  ],
  mistakeCompare: [
    {
      wrong: 'Thấy $(S, I; C, D) = -1$ liền áp dụng ngay $\\frac{2}{SI} = \\frac{1}{SC} + \\frac{1}{SD}$ mà không kiểm tra hướng đoạn thẳng ($S$ ở gần $C$ hay gần $D$).',
      right: 'Luôn kiểm tra $SC < SD$: viết $\\frac{SC}{SD} = \\frac{IC}{ID} = \\frac{SI - SC}{SD - SI}$ rồi nhân chéo để rút ra $\\frac{2}{SI} = \\frac{1}{SC} + \\frac{1}{SD}$ cho chắc chắn 100%.',
    },
    {
      wrong: 'Dùng thẳng "tứ giác điều hòa" hoặc "hàng điểm điều hòa" thay cho lời giải phân giác.',
      right: 'Chứng minh $MA$ là phân giác trong và $MS$ là phân giác ngoài của $\\widehat{CMD}$ rồi suy ra tỉ số phân giác.',
    },
  ],
  geogebraCommands: [
    'O = (0, 0), cO = Circle(O, 3), S = (-5, 0)',
    'Tangent(S, cO) // Tiếp điểm A, B',
    'pS = Polar(S, cO) // Trùng khít đường thẳng AB',
    'D = (0, 3), C = Intersect(Line(S, D), cO, 1)',
    'I = Intersect(Line(A, B), Line(C, D))',
    'K = Intersect(Tangent(C, cO), Tangent(D, cO))',
  ],
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào định lý',
      content: `- Nếu bạn đứng ở điểm $S$ ngoài đường tròn $(O)$, vẽ hai tiếp tuyến chạm vào $(O)$ tại $A, B$, rồi nối dây $AB$, thì đường thẳng $AB$ giống như "đường chân trời" của điểm $S$ đối với $(O)$.
- Bây giờ bạn bắn một tia $SCD$ xuyên qua đường tròn, rồi kẻ hai tiếp tuyến tại $C$ và $D$ cắt nhau tại $K$. Kỳ diệu là dù bạn xoay cát tuyến $SCD$ đi góc nào, giao điểm $K$ **luôn trượt đúng trên đường thẳng $AB$**! Và bốn điểm $(S, I; C, D)$ trên cát tuyến lúc nào cũng chia nhau theo tỉ lệ vàng $\\frac{SC}{SD} = \\frac{IC}{ID}$ (gọi là hàng điểm điều hòa).`,
    },
    {
      type: 'theorem',
      title: 'Tính chất Hàng điểm điều hòa & Đường đối cực',
      content: `Với hai tiếp tuyến $SA, SB$, cát tuyến $SCD$ cắt $AB$ tại $I$, giao hai tiếp tuyến tại $C, D$ là $K$:
- **Phân giác tại $M = SO \\cap AB$:** Từ $MCOD$ nội tiếp và $OC = OD$, suy ra $MA$ ($AB$) là phân giác trong và $MS$ ($SO$) là phân giác ngoài của $\\widehat{CMD}$.
- **Hàng điểm điều hòa $(S, I; C, D) = -1$:**
$$\\frac{SC}{SD} = \\frac{IC}{ID} \\iff \\frac{2}{SI} = \\frac{1}{SC} + \\frac{1}{SD} \\iff SC \\cdot SD = SI \\cdot SN$$
  *(với $N$ là trung điểm $CD$).*
- **Tứ giác điều hòa $ACBD$:** $AC \\cdot BD = AD \\cdot BC = \\frac{1}{2}AB \\cdot CD$.
- **Đường đối cực (La Hire sơ cấp):** $K$ luôn nằm trên $AB$, và $OK \\perp CD$ tại trung điểm $N$ của $CD$ ($ON \\cdot OK = R^2$).`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy hai tiếp tuyến tại $C, D$ cắt nhau tại $K$ và hỏi thẳng hàng với $A, B$:** Đừng gọi tên định lý La Hire, hãy hạ $KH \\perp SO$ rồi chứng minh $OH \\cdot OS = R^2 = OM \\cdot OS \\implies H \\equiv M$ chỉ trong 5 dòng!`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Dùng thẳng hàng điểm điều hòa hay Định lý La Hire mà không chứng minh:** Trong bài thi vào 10 Chuyên KHTN, không được mặc nhiên công nhận $(S, I; C, D) = -1$ hay $K \\in AB$; luôn chứng minh lại nhanh qua tứ giác nội tiếp $MCOD$ hoặc $OH \\cdot OS = R^2$.`,
    },
  ],
  examples: [
    {
      id: 'hh4-ex1',
      title: 'Ví dụ (Mô hình Cực – Đối cực sơ cấp chuẩn phòng thi)',
      statement: `Từ điểm $S$ nằm ngoài đường tròn $(O)$, kẻ hai tiếp tuyến $SA, SB$ ($A, B$ là tiếp điểm) và cát tuyến $SCD$ ($SC < SD$). Gọi $K$ là giao điểm hai tiếp tuyến của $(O)$ tại $C$ và $D$. Chứng minh rằng ba điểm $A, B, K$ thẳng hàng.`,
      hint: `Gọi $M = SO \\cap AB$ và $N = OK \\cap CD$. Kẻ $KH \\perp SO$ ($H \\in SO$), chứng minh $\\triangle OHK \\sim \\triangle ONS$ để suy ra $OH \\cdot OS = ON \\cdot OK = R^2 = OM \\cdot OS$.`,
      solution: `- Gọi $M = SO \\cap AB$, $N = OK \\cap CD$. Vì $SA, SB$ là tiếp tuyến của $(O)$ nên $SO \\perp AB$ tại $M$ và $OM \\cdot OS = OA^2 = R^2$.
- Tương tự, vì $KC, KD$ là tiếp tuyến của $(O)$ nên $OK \\perp CD$ tại $N$ và $ON \\cdot OK = OC^2 = R^2$.
- Kẻ $KH \\perp SO$ ($H \\in SO$). Khi đó $\\widehat{KHO} = \\widehat{SNO} = 90^\\circ$.
- Xét hai tam giác vuông $\\triangle OHK$ và $\\triangle ONS$ có chung góc nhọn $\\widehat{NOS}$, suy ra $\\triangle OHK \\sim \\triangle ONS$ (g.g), do đó:
$$\\frac{OH}{ON} = \\frac{OK}{OS} \\implies OH \\cdot OS = ON \\cdot OK = R^2$$
- Mặt khác $OM \\cdot OS = R^2$, suy ra $OH = OM$. Vì $H$ và $M$ cùng nằm trên tia $OS$ nên $H \\equiv M$, tức $KM \\perp SO$.
- Lại có $AB \\perp SO$ tại $M$, nên qua $M$ chỉ có duy nhất một đường thẳng vuông góc với $SO$, suy ra $K \\in AB$. Vậy $A, B, K$ thẳng hàng.`,
      whyBox:
        'Tư duy suy ngược từ kết luận:\n- Muốn chứng minh $K \\in AB$ (mà $AB$ là đường thẳng đi qua $M$ và vuông góc với $SO$), ta chỉ cần hạ $KH \\perp SO$ rồi chứng minh **$H$ trùng với $M$**!\n- Làm sao chứng minh $H \\equiv M$ trên tia $OS$? Chứng minh $OH \\cdot OS = OM \\cdot OS$! Ta đã biết $OM \\cdot OS = R^2$, còn $ON \\cdot OK = R^2$, nên chỉ cần cặp tam giác vuông $\\triangle OHK \\sim \\triangle ONS$ là nối được hai tích lại với nhau!',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh: Hàng điểm điều hòa & Đường đối cực',
    questions: [
      {
        id: 'hh4-q1',
        prompt: 'Cho $S, C, I, D$ thẳng hàng theo thứ tự đó thỏa $\\frac{SC}{SD} = \\frac{IC}{ID}$. Hệ thức đúng là:',
        options: [
          '$\\frac{2}{SI} = \\frac{1}{SC} + \\frac{1}{SD}$',
          '$SI^2 = SC \\cdot SD$',
          '$\\frac{2}{SC} = \\frac{1}{SI} + \\frac{1}{SD}$',
          '$SI = \\frac{SC + SD}{2}$',
        ],
        correctIndex: 0,
        explanation: 'Từ $\\frac{SC}{SD} = \\frac{SI - SC}{SD - SI} \\implies SC\\cdot SD - SC\\cdot SI = SI\\cdot SD - SC\\cdot SD \\implies 2SC\\cdot SD = SI(SC + SD) \\implies \\frac{2}{SI} = \\frac{1}{SC} + \\frac{1}{SD}$.',
      },
      {
        id: 'hh4-q2',
        prompt: 'Để chứng minh $K \\in AB$ (giao hai tiếp tuyến tại $C, D$ nằm trên dây tiếp điểm $AB$), đường phụ chuẩn cần kẻ là:',
        options: [
          'Kẻ $KH \\perp SO$ ($H \\in SO$) rồi chứng minh $OH \\cdot OS = R^2 = OM \\cdot OS$',
          'Nối $KC$ cắt $SO$',
          'Kẻ đường kính qua $K$',
          'Vẽ đường tròn ngoại tiếp $\\triangle KCD$',
        ],
        correctIndex: 0,
        explanation: 'Hạ $KH \\perp SO$ giúp tạo $\\triangle OHK \\sim \\triangle ONS$, dẫn ngay tới $OH \\cdot OS = ON \\cdot OK = R^2 = OM \\cdot OS \\implies H \\equiv M$.',
      },
      {
        id: 'hh4-q3',
        prompt: 'Nếu gọi $N$ là trung điểm của $CD$ (với $\\frac{SC}{SD} = \\frac{IC}{ID}$ và $S, C, I, D$ theo thứ tự đó), đẳng thức Newton đúng là:',
        options: [
          '$NC^2 = NI \\cdot NS$',
          '$SI^2 = SC \\cdot SD$',
          '$NI^2 = NC \\cdot ND$',
          '$SC^2 = SI \\cdot SN$',
        ],
        correctIndex: 0,
        explanation: 'Với $N$ là trung điểm $CD$, $\\frac{SC}{SD} = \\frac{IC}{ID} \\iff \\frac{NS - NC}{NS + NC} = \\frac{NC - NI}{NC + NI} \\iff NC^2 = NI \\cdot NS$.',
      },
    ],
  },
  exercises: [
    {
      id: 'hh4-bt1',
      title: 'Bài 1 (Chứng minh hàng điểm điều hòa qua phân giác tại $M$)',
      source: 'Đề kiểm tra KHTN – Hàng điểm điều hòa',
      statement: `Cho $(O)$ và hai tiếp tuyến $SA, SB$. Đường thẳng qua $S$ cắt $(O)$ tại $C, D$ ($SC < SD$). Gọi $M = SO \\cap AB$ và $I = AB \\cap CD$. Chứng minh $\\frac{SC}{SD} = \\frac{IC}{ID}$ bằng phương pháp phân giác tại $M$.`,
      hints: [
        'Chứng minh $MCOD$ nội tiếp từ $SM \\cdot SO = SA^2 = SC \\cdot SD$ và $\\triangle SMC \\sim \\triangle SDO$.',
        'Từ $OC = OD$ suy ra $\\widehat{OMC} = \\widehat{OMD}$ (hoặc $\\widehat{SMC} = \\widehat{OMD}$), kết hợp $SO \\perp AB$ để chỉ ra $MI$ là phân giác trong và $MS$ là phân giác ngoài của $\\widehat{CMD}$.',
      ],
      solution: `**Bước 1:** Ta có $SA^2 = SM \\cdot SO$ (hệ thức lượng $\\triangle SAO$ vuông tại $A$) và $SA^2 = SC \\cdot SD$ ($\\triangle SAC \\sim \\triangle SDA$), suy ra $SM \\cdot SO = SC \\cdot SD \\implies \\triangle SMC \\sim \\triangle SDO$ (c.g.c).
Do đó $\\widehat{SMC} = \\widehat{SDO}$, suy ra tứ giác $MCOD$ nội tiếp.

**Bước 2:** Trong đường tròn ngoại tiếp $MCOD$, ta có $\\widehat{OMD} = \\widehat{OCD}$ (cùng chắn cung $OD$).
Mà $\\triangle OCD$ cân tại $O$ ($OC = OD$) nên $\\widehat{OCD} = \\widehat{ODC} = \\widehat{SDO} = \\widehat{SMC}$.
Suy ra $\\widehat{SMC} = \\widehat{OMD}$.

**Bước 3:** Vì $MA \\perp SO$ tại $M$ nên $\\widehat{CMI} = 90^\\circ - \\widehat{SMC}$ và $\\widehat{DMI} = 90^\\circ - \\widehat{OMD}$, suy ra $\\widehat{CMI} = \\widehat{DMI}$.
Do đó $MI$ là phân giác trong của $\\widehat{CMD}$, còn $MS \\perp MI$ nên $MS$ là phân giác ngoài tại đỉnh $M$ của $\\triangle MCD$.
Áp dụng tính chất đường phân giác trong và ngoài của $\\triangle MCD$: $\\frac{IC}{ID} = \\frac{MC}{MD} = \\frac{SC}{SD}$.`,
    },
    {
      id: 'hh4-bt2',
      title: 'Bài 2 (Hệ thức Newton & Hệ thức Maclaurin)',
      source: 'Đề luyện thi Chuyên KHTN',
      statement: `Cho $4$ điểm $S, C, I, D$ thẳng hàng theo thứ tự đó thỏa mãn $\\frac{SC}{SD} = \\frac{IC}{ID}$. Gọi $N$ là trung điểm của đoạn $CD$. Chứng minh rằng $NC^2 = NI \\cdot NS$ và $SC \\cdot SD = SI \\cdot SN$.`,
      hints: [
        'Vì $N$ là trung điểm $CD$, đặt $NC = ND = d > 0$, biểu diễn $SC = NS - d,\\; SD = NS + d,\\; IC = d - NI,\\; ID = d + NI$.',
        'Thay vào $\\frac{SC}{SD} = \\frac{IC}{ID}$ và nhân chéo để rút gọn thành $d^2 = NI \\cdot NS$; sau đó tính $SC \\cdot SD = NS^2 - d^2$.',
      ],
      solution: `**Bước 1:** Đặt $NC = ND = d > 0$. Vì $S, C, I, D$ nằm theo thứ tự đó và $N$ là trung điểm $CD$ ($I$ nằm giữa $C, N$ vì $\\frac{IC}{ID} = \\frac{SC}{SD} < 1 \\implies IC < ID$), ta có:
$$SC = NS - d, \\qquad SD = NS + d, \\qquad IC = d - NI, \\qquad ID = d + NI$$

**Bước 2:** Thay vào giả thiết $\\frac{SC}{SD} = \\frac{IC}{ID}$:
$$\\frac{NS - d}{NS + d} = \\frac{d - NI}{d + NI} \\iff (NS - d)(d + NI) = (NS + d)(d - NI)$$
Khai triển hai vế:
$$NS \\cdot d + NS \\cdot NI - d^2 - d \\cdot NI = NS \\cdot d - NS \\cdot NI + d^2 - d \\cdot NI$$
Rút gọn còn $2 NS \\cdot NI = 2 d^2 \\iff NC^2 = NI \\cdot NS$.

**Bước 3:** Từ $NC^2 = NI \\cdot NS$, ta tính:
$$SC \\cdot SD = (NS - d)(NS + d) = NS^2 - d^2 = NS^2 - NI \\cdot NS = NS(NS - NI) = NS \\cdot SI$$
(vì $S, I, N$ theo thứ tự đó nên $NS - NI = SI$). Bài toán được chứng minh.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Hàng điểm điều hòa & Đối cực', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Phân giác tại M', level: 1, x: 60, y: 140 },
      { id: 'n2', label: 'Hàng điều hòa (S,I;C,D)=-1', level: 1, x: 290, y: 140 },
      { id: 'n3', label: 'Đường đối cực AB', level: 1, x: 520, y: 140 },
      { id: 'n1-1', label: 'MA trong, MS ngoài của ∠CMD', level: 2, x: 20, y: 260 },
      { id: 'n2-1', label: 'SC/SD = IC/ID ⇔ 2/SI = 1/SC + 1/SD', level: 2, x: 270, y: 260 },
      { id: 'n3-1', label: 'OH · OS = ON · OK = R² ⇒ K ∈ AB', level: 2, x: 520, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'root', target: 'n3' },
      { id: 'e4', source: 'n1', target: 'n1-1' },
      { id: 'e5', source: 'n2', target: 'n2-1' },
      { id: 'e6', source: 'n3', target: 'n3-1' },
    ],
  },
};
