export default {
  id: 'hh-5',
  title: 'Đường tròn Nội tiếp (I) & Bổ đề góc vuông EF',
  part: 3,
  subject: 'Hình học phẳng',
  level: 'Nâng cao',
  examWeight: '1.5 – 2.0 điểm (Câu 3a–3b Vòng 1 & Vòng 2)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  labId: 'hh-3',
  geometryPresetId: 'hh-3',
  labPrompt: 'Kéo đỉnh $A$ để quan sát $I$ luôn là giao của $3$ đường phân giác và $\\widehat{BMC} = \\widehat{BNC} = 90^\\circ$ không đổi.',
  summary30s: {
    examTarget: 'Câu 3a–3b Vòng 1 hoặc Vòng 2 Chuyên KHTN (1.5 – 2.0 điểm)',
    coreIdea: 'Khai thác hai tiếp tuyến bằng nhau từ mỗi đỉnh ($AE=AF=p-a$), góc tại tâm nội tiếp $\\widehat{BIC} = 90^\\circ + \\frac{\\widehat{A}}{2}$ và bổ đề góc vuông khi nối $BI, CI$ cắt $EF$.',
  },
  symbolGlossary: [
    {
      symbol: 'Đường tròn nội tiếp $(I; r)$',
      meaning: 'Đường tròn nằm bên trong và tiếp xúc với cả ba cạnh của tam giác tại $D, E, F$; tâm $I$ là giao điểm ba đường phân giác trong.',
      example: 'Trong $\\triangle ABC$ có cạnh $a=5, b=6, c=7 \\implies p = 9$, đoạn tiếp tuyến $AE = AF = 9 - 5 = 4$.',
    },
    {
      symbol: 'Bổ đề góc vuông $EF$',
      meaning: 'Nếu $(I)$ tiếp xúc $BC, CA, AB$ tại $D, E, F$ và $M = BI \\cap EF$ thì $\\widehat{BMC} = 90^\\circ$.',
      example: 'Khi $\\widehat{BMC} = 90^\\circ$, $M$ nằm trên đường tròn đường kính $BC$.',
    },
  ],
  drawingRules: [
    'Vẽ đường tròn $(I)$ trước rồi mới vẽ 3 tiếp tuyến tạo thành $\\triangle ABC$ lệch ($AB < AC$) để 3 tiếp điểm $D, E, F$ chính xác tuyệt đối.',
    'Không vẽ $\\triangle ABC$ cân tại $A$ vì khi đó tiếp điểm $D$ trên $BC$ sẽ trùng với chân đường cao và chân phân giác.',
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Tính góc $\\widehat{BIC}$ khi $\\widehat{A} = 90^\\circ$',
    statement: 'Cho $\\triangle ABC$ có tâm đường tròn nội tiếp $I$. Chứng minh $\\widehat{BIC} = 90^\\circ + \\frac{\\widehat{A}}{2}$, từ đó suy ra $\\widehat{BIC} = 135^\\circ$ nếu $\\widehat{A} = 90^\\circ$.',
    steps: [
      'Vì $BI, CI$ là các đường phân giác trong của $\\triangle ABC$ nên $\\widehat{IBC} = \\frac{\\widehat{B}}{2}$ và $\\widehat{ICB} = \\frac{\\widehat{C}}{2}$.',
      'Xét $\\triangle IBC$: $\\widehat{BIC} = 180^\\circ - (\\widehat{IBC} + \\widehat{ICB}) = 180^\\circ - \\frac{\\widehat{B} + \\widehat{C}}{2}$.',
      'Thay $\\widehat{B} + \\widehat{C} = 180^\\circ - \\widehat{A}$: $\\widehat{BIC} = 180^\\circ - \\frac{180^\\circ - \\widehat{A}}{2} = 90^\\circ + \\frac{\\widehat{A}}{2}$.',
      'Đặc biệt nếu $\\widehat{A} = 90^\\circ$ thì $\\widehat{BIC} = 90^\\circ + 45^\\circ = 135^\\circ$.',
    ],
  },
  mustProveBox: [
    'Nếu sử dụng bổ đề góc vuông $\\widehat{BMC} = 90^\\circ$ ($M = BI \\cap EF$), bắt buộc phải chứng minh lại trong bài thi (từ tứ giác nội tiếp $BFMI$ hay $\\widehat{BIE} = \\widehat{BMC}$... trong 4–5 dòng).',
    'Công thức $AE = AF = p - a$ nên viết 3 dòng từ $AE = AF,\\; BD = BF,\\; CD = CE$ và cộng chu vi.',
  ],
  mistakeCompare: [
    {
      wrong: 'Nhầm lẫn tiếp điểm $D$ của $(I)$ trên $BC$ với chân đường phân giác trong $AD\'$ của $\\widehat{A}$.',
      right: 'Chỉ khi $AB = AC$ thì $D$ mới trùng $D\'$; tổng quát $BD = p - b$ khác với $BD\' = \\frac{ac}{b+c}$.',
    },
    {
      wrong: 'Vẽ trực tâm $H$ của tam giác tù $\\triangle PJD$ nằm bên trong tam giác.',
      right: 'Kiểm tra $\\widehat{PJD} = 135^\\circ > 90^\\circ$ nên $H$ nằm NGOÀI $\\triangle PJD$, xác định rõ thứ tự $S - J - L - H$.',
    },
  ],
  geogebraCommands: [
    'A = (1, 5), B = (0, 0), C = (6, 0), Polygon(A, B, C)',
    'cI = Incircle(A, B, C), I = TriangleCenter(A, B, C, 1)',
    'D = Intersect(PerpendicularLine(I, Line(B, C)), Line(B, C))',
    'E = Intersect(PerpendicularLine(I, Line(C, A)), Line(C, A))',
    'F = Intersect(PerpendicularLine(I, Line(A, B)), Line(A, B))',
    'M = Intersect(Line(B, I), Line(E, F)), N = Intersect(Line(C, I), Line(E, F))',
    'Angle(B, M, C) // Luôn bằng 90°',
  ],
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào định lý',
      content: `- Đường tròn nội tiếp $(I)$ giống như một quả bóng tròn đặt vừa khít vào góc tam giác $ABC$, chạm vào ba cạnh tại $D, E, F$.
- Vì hai tiếp tuyến xuất phát từ một đỉnh luôn bằng nhau ($AE = AF$, $BD = BF$, $CD = CE$), nên tia phân giác $AI$ cũng là đường trung trực của $EF$ ($AI \\perp EF$). Nhưng điều bất ngờ hơn cả là nếu nối $BI$ cắt $EF$ tại $M$, thì $\\widehat{BMC}$ lúc nào cũng vuông đúng $90^\\circ$!`,
    },
    {
      type: 'theorem',
      title: 'Tính chất Đường tròn Nội tiếp (I)',
      content: `Cho $\\triangle ABC$ có đường tròn nội tiếp $(I)$ tiếp xúc $BC, CA, AB$ tại $D, E, F$ và nửa chu vi $p = \\frac{a+b+c}{2}$:
- **Độ dài tiếp tuyến:** $AE = AF = p - a$, $BD = BF = p - b$, $CD = CE = p - c$.
- **Góc tại tâm nội tiếp:** $\\widehat{BIC} = 90^\\circ + \\frac{\\widehat{A}}{2}$ (đặc biệt nếu $\\widehat{A} = 90^\\circ$ thì $\\widehat{BIC} = 135^\\circ$).
- **Bổ đề góc vuông của đường tròn nội tiếp:** Gọi $M = BI \\cap EF$ và $N = CI \\cap EF$. Khi đó:
  - $\\widehat{BMC} = \\widehat{BNC} = 90^\\circ$ (tức $CM \\perp BI$, $BN \\perp CI$).
  - Tứ giác $BCNM$ nội tiếp đường tròn đường kính $BC$, và $M, N$ nằm trên đường trung bình song song với $BC$ của $\\triangle ABC$.`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy tam giác vuông có tâm nội tiếp $J$:** Tính ngay góc tại tâm $\\widehat{PJD} = 135^\\circ$ rồi ghép với góc $45^\\circ$ (như đường chéo hình vuông) để có tứ giác nội tiếp!
- **Thấy tiếp điểm $D, E, F$ của $(I)$:** Nối ngay $BI, CI$ cắt $EF$ để khai thác góc vuông $90^\\circ$.`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Nhầm chân đường phân giác trong với tiếp điểm $D$ trên $BC$:** Hai điểm này chỉ trùng nhau khi $\\triangle ABC$ cân tại $A$ ($AB = AC$).
- **Khi trực tâm $H$ rơi ra ngoài tam giác tù ($\\widehat{PJD} = 135^\\circ$):** Phải vẽ hình cẩn thận để xác định đúng thứ tự điểm trên đường thẳng (ví dụ $S, J, H$ với $S \\in AD$), tránh cộng nhầm góc trong với góc kề bù.`,
    },
  ],
  examples: [
    {
      id: 'hh5-ex1',
      title: 'Ví dụ (Đề chính thức Chuyên KHTN 2024 Vòng 1 – Câu III)',
      statement: `Cho hình vuông $ABCD$. Lấy điểm $P$ thuộc cạnh $AB$ ($P \\ne A, B$). Gọi $J$ là tâm đường tròn nội tiếp của $\\triangle PAD$.
1) Chứng minh rằng tứ giác $PJDB$ nội tiếp.
2) Gọi $H$ là trực tâm của $\\triangle PJD$, $S$ là giao điểm của $JH$ và $AD$. Chứng minh rằng $SH = SD$.`,
      hint: `1) Vì $\\triangle PAD$ vuông tại $A$ nên $\\widehat{PJD} = 90^\\circ + \\frac{90^\\circ}{2} = 135^\\circ$, cộng với $\\widehat{PBD} = 45^\\circ$ (đường chéo hình vuông) ra $180^\\circ$.
2) $H$ là trực tâm của $\\triangle PJD$ tù ($\\widehat{PJD} = 135^\\circ$) nên $H$ nằm ngoài tam giác. Tính $\\widehat{JHD}$ và $\\widehat{SDH}$ theo $\\widehat{JDP}$ để thấy $\\triangle SHD$ cân tại $S$.`,
      solution: `**1) Chứng minh tứ giác $PJDB$ nội tiếp:**
- Vì $J$ là tâm đường tròn nội tiếp $\\triangle PAD$ vuông tại $A$ ($\\widehat{PAD} = 90^\\circ$) nên $JP, JD$ lần lượt là phân giác của $\\widehat{APD}$ và $\\widehat{ADP}$. Do đó:
$$\\widehat{PJD} = 180^\\circ - \\frac{\\widehat{APD} + \\widehat{ADP}}{2} = 180^\\circ - \\frac{90^\\circ}{2} = 135^\\circ$$
- Mặt khác $ABCD$ là hình vuông nên $\\widehat{ABD} = 45^\\circ$, suy ra $\\widehat{PBD} = 45^\\circ$.
- Xét tứ giác $PJDB$ có $\\widehat{PJD} + \\widehat{PBD} = 135^\\circ + 45^\\circ = 180^\\circ$ (hai góc đối diện), suy ra tứ giác $PJDB$ nội tiếp.

**2) Chứng minh $SH = SD$:**
- Vì $H$ là trực tâm của $\\triangle PJD$ nên $JH \\perp PD$ và $DH \\perp PJ$.
- Do $\\widehat{PJD} = 135^\\circ > 90^\\circ$ nên trực tâm $H$ nằm ngoài $\\triangle PJD$, và trên đường thẳng $JH$ có thứ tự $S - J - L - H$ (với $L = JH \\cap PD$ và $S = JH \\cap AD$).
- Gọi $K = DH \\cap PJ$. Vì $DH \\perp PJ$ tại $K$ và $\\widehat{PJD} = 135^\\circ$ nên $\\widehat{DJK} = 180^\\circ - 135^\\circ = 45^\\circ$. Trong tam giác vuông $\\triangle DKJ$, suy ra $\\widehat{HDJ} = 45^\\circ$.
- Vì $JL \\perp PD$ tại $L$ nên trong tam giác vuông $\\triangle JLD$ có $\\widehat{HJD} = \\widehat{LJD} = 90^\\circ - \\widehat{JDP}$.
- Xét $\\triangle JHD$, ta tính được:
$$\\widehat{JHD} = 180^\\circ - \\widehat{HDJ} - \\widehat{HJD} = 180^\\circ - 45^\\circ - (90^\\circ - \\widehat{JDP}) = 45^\\circ + \\widehat{JDP}$$
- Mặt khác, $DJ$ là phân giác $\\widehat{ADP}$ nên $\\widehat{SDJ} = \\widehat{JDP}$, suy ra:
$$\\widehat{SDH} = \\widehat{SDJ} + \\widehat{HDJ} = \\widehat{JDP} + 45^\\circ$$
- Từ đó $\\widehat{SHD} = \\widehat{SDH}$, nên $\\triangle SHD$ cân tại $S$, tức $SH = SD$.`,
      whyBox:
        'Tư duy suy ngược từ kết luận:\n- **Ý 1:** Muốn chứng minh $PJDB$ nội tiếp khi biết $ABCD$ là hình vuông ($\\widehat{PBD} = 45^\\circ$), ta tính ngay góc đối $\\widehat{PJD}$ của tâm nội tiếp tam giác vuông $\\triangle PAD$: $\\widehat{PJD} = 135^\\circ$. Tổng hai góc đối $135^\\circ + 45^\\circ = 180^\\circ$!\n- **Ý 2:** Muốn chứng minh $SH = SD$, ta chứng minh $\\triangle SHD$ cân tại $S$, tức cần $\\widehat{SHD} = \\widehat{SDH}$. Bằng cách vẽ chính xác $H$ nằm ngoài tam giác tù $\\triangle PJD$, ta tính cả hai góc đó theo cùng một góc $\\widehat{JDP}$ là ra ngay $45^\\circ + \\widehat{JDP}$.',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh: Đường tròn Nội tiếp (I)',
    questions: [
      {
        id: 'hh5-q1',
        prompt: 'Cho $\\triangle ABC$ có độ dài 3 cạnh $a = 7,\\; b = 8,\\; c = 9$, đường tròn nội tiếp $(I)$ tiếp xúc $AB$ tại $F$. Độ dài đoạn $AF$ bằng:',
        options: ['$3$', '$4$', '$5$', '$6$'],
        correctIndex: 2,
        explanation: 'Nửa chu vi $p = \\frac{7+8+9}{2} = 12$, nên $AF = p - a = 12 - 7 = 5$.',
      },
      {
        id: 'hh5-q2',
        prompt: 'Trong tam giác vuông $\\triangle ABC$ ($\\widehat{A} = 90^\\circ$) có tâm nội tiếp $I$, số đo $\\widehat{BIC}$ luôn bằng:',
        options: ['$120^\\circ$', '$135^\\circ$', '$150^\\circ$', '$90^\\circ$'],
        correctIndex: 1,
        explanation: '$\\widehat{BIC} = 90^\\circ + \\frac{90^\\circ}{2} = 135^\\circ$.',
      },
      {
        id: 'hh5-q3',
        prompt: 'Cho $\\triangle ABC$ có $(I)$ tiếp xúc $BC, CA, AB$ tại $D, E, F$. Đường thẳng $AI$ có tính chất gì đối với đoạn $EF$?',
        options: [
          'Song song với $EF$',
          'Là đường trung trực của $EF$ ($AI \\perp EF$ tại trung điểm $EF$)',
          'Cắt $EF$ tại $D$',
          'Không vuông góc với $EF$',
        ],
        correctIndex: 1,
        explanation: 'Vì $AE = AF$ và $AI$ là phân giác $\\widehat{EAF}$ nên $AI$ là đường trung trực của $EF$.',
      },
    ],
  },
  exercises: [
    {
      id: 'hh5-bt1',
      title: 'Bài 1 (Bổ đề góc vuông của đường tròn nội tiếp)',
      source: 'Đề thi Chuyên Hà Nội 2022 / KHTN 2024',
      statement: `Cho $\\triangle ABC$ nhọn ($AB < AC$) có đường tròn nội tiếp $(I)$ tiếp xúc $BC, CA, AB$ tại $D, E, F$. Gọi $M = BI \\cap EF$, $N = CI \\cap EF$, $K$ là trung điểm $BC$. Chứng minh $\\widehat{BMC} = 90^\\circ$ và $\\triangle KMN$ cân tại $K$.`,
      hints: [
        'Chứng minh tứ giác $CEMD$ nội tiếp hoặc $BMIC$? Đúng hơn: $\\widehat{IEC} = \\widehat{IDC} = 90^\\circ$, và $\\widehat{MIE} = \\widehat{IBD} + \\widehat{IAB}$... Tính $\\widehat{EMI} = \\widehat{ECI}$ để suy ra $M, E, C, I$ đồng viên!',
        'Từ $M, E, C, I$ đồng viên suy ra $\\widehat{IMC} = \\widehat{IEC} = 90^\\circ$. Tương tự $\\widehat{BNC} = 90^\\circ$, suy ra $KM = KN = \\frac{1}{2}BC$.',
      ],
      solution: `**Bước 1:** Vì $EF$ cắt $BI$ tại $M$, xét $\\triangle AEF$ cân tại $A$ ($AE = AF$): $\\widehat{AEF} = 90^\\circ - \\frac{\\widehat{A}}{2}$, nên $\\widehat{MEC} = 180^\\circ - \\widehat{AEF} = 90^\\circ + \\frac{\\widehat{A}}{2}$.
Mặt khác, $\\widehat{MIC}$ là góc ngoài tại $I$ của $\\triangle BIC$: $\\widehat{MIC} = \\frac{\\widehat{B} + \\widehat{C}}{2} = 90^\\circ - \\frac{\\widehat{A}}{2}$.
Suy ra $\\widehat{MEC} + \\widehat{MIC} = 180^\\circ$? Kiểm tra vị trí: $M$ nằm trên đoạn $EF$ (hoặc tia $EF$), trong tứ giác $MECI$, $\\widehat{MIC} = \\widehat{IB C} + \\widehat{ICB} = \\frac{\\widehat{B} + \\widehat{C}}{2} = 90^\\circ - \\frac{\\widehat{A}}{2}$ và $\\widehat{MEC} = 90^\\circ + \\frac{\\widehat{A}}{2}$. Vậy tứ giác $MECI$ nội tiếp!

**Bước 2:** Từ tứ giác $MECI$ nội tiếp, hai góc kề bù hoặc góc nội tiếp cùng chắn cung $IC$: $\\widehat{IMC} = \\widehat{IEC} = 90^\\circ$ (do $IE \\perp AC$).
Vậy $\\widehat{BMC} = 90^\\circ$.

**Bước 3:** Chứng minh hoàn toàn tương tự cho $N = CI \\cap EF$, ta có $\\widehat{BNC} = 90^\\circ$.
Trong hai tam giác vuông $\\triangle BMC$ và $\\triangle BNC$ có chung cạnh huyền $BC$ với trung điểm $K$, trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền: $KM = KN = \\frac{1}{2}BC$. Vậy $\\triangle KMN$ cân tại $K$.`,
    },
    {
      id: 'hh5-bt2',
      title: 'Bài 2 (Tính đoạn tiếp tuyến & Diện tích tam giác)',
      source: 'Bài tập rèn luyện chuẩn KHTN',
      statement: `Cho $\\triangle ABC$ vuông tại $A$ có đường tròn nội tiếp $(I; r)$ tiếp xúc cạnh huyền $BC$ tại $D$. Chứng minh rằng diện tích $\\triangle ABC$ bằng $BD \\cdot CD$.`,
      hints: [
        'Gọi $E, F$ là tiếp điểm của $(I)$ trên $AC, AB$. Chứng minh $AEIF$ là hình vuông cạnh $r$, từ đó $AE = AF = r$.',
        'Viết $AB = BF + r = BD + r$ và $AC = CE + r = CD + r$, rồi dùng định lý Pythagore $AB^2 + AC^2 = (BD + CD)^2$.',
      ],
      solution: `**Bước 1:** Gọi $E, F$ lần lượt là tiếp điểm của $(I)$ với $AC, AB$. Tứ giác $AEIF$ có $\\widehat{A} = \\widehat{AEI} = \\widehat{AFI} = 90^\\circ$ và $IE = IF = r$ nên là hình vuông, suy ra $AE = AF = r$.

**Bước 2:** Theo tính chất hai tiếp tuyến cắt nhau: $BF = BD$ và $CE = CD$.
Do đó $AB = BD + r$, $AC = CD + r$, và $BC = BD + CD$.

**Bước 3:** Áp dụng định lý Pythagore trong $\\triangle ABC$ vuông tại $A$:
$$(BD + r)^2 + (CD + r)^2 = (BD + CD)^2$$
$$\\iff BD^2 + 2BD \\cdot r + r^2 + CD^2 + 2CD \\cdot r + r^2 = BD^2 + 2BD \\cdot CD + CD^2$$
$$\\iff 2r^2 + 2r(BD + CD) = 2BD \\cdot CD \\iff r^2 + r(BD + CD) = BD \\cdot CD$$
Mặt khác, $S_{ABC} = \\frac{1}{2}AB \\cdot AC = \\frac{1}{2}(BD + r)(CD + r) = \\frac{1}{2}\\big[BD \\cdot CD + r(BD + CD) + r^2\\big] = BD \\cdot CD$ (đpcm).`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Đường tròn Nội tiếp (I)', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Độ dài & Góc tại tâm', level: 1, x: 70, y: 140 },
      { id: 'n2', label: 'Bổ đề góc vuông EF', level: 1, x: 430, y: 140 },
      { id: 'n1-1', label: 'AE = AF = p - a; ∠BIC = 90° + A/2', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: 'BI ∩ EF = M ⇒ ∠BMC = 90°', level: 2, x: 430, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'n1', target: 'n1-1' },
      { id: 'e4', source: 'n2', target: 'n2-1' },
    ],
  },
};
