export default {
  id: 'hh-6',
  title: 'Đường tròn Bàng tiếp (Iₐ), Định lý Đinh ba & Hệ thức Euler',
  part: 3,
  subject: 'Hình học phẳng',
  level: 'Nâng cao',
  examWeight: '1.5 – 2.0 điểm (Câu 3b–3c Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  labId: 'hh-3',
  geometryPresetId: 'hh-3',
  labPrompt: 'Quan sát mô hình đường tròn nội tiếp $(I)$ và đường tròn bàng tiếp $(I_a)$ cùng đối xứng qua điểm chính giữa cung $BC$.',
  summary30s: {
    examTarget: 'Câu 3b–3c Vòng 2 Chuyên KHTN (1.5 – 2.0 điểm)',
    coreIdea: 'Điểm chính giữa $L$ của cung $BC$ không chứa $A$ là tâm đường tròn đi qua $4$ điểm $B, I, C, I_a$ ($LB = LC = LI = LI_a$); còn khi một đường tròn tiếp xúc $AB, AC$ và một đoạn $EF$, nó chính là đường tròn bàng tiếp góc $A$ của $\\triangle AEF$.',
  },
  symbolGlossary: [
    {
      symbol: 'Đường tròn bàng tiếp $(I_a)$',
      meaning: 'Đường tròn nằm ngoài $\\triangle ABC$, tiếp xúc với cạnh $BC$ và phần kéo dài của hai cạnh $AB, AC$; tâm $I_a$ là giao của phân giác trong góc $A$ với hai phân giác ngoài góc $B, C$.',
      example: 'Độ dài từ $A$ đến hai tiếp điểm trên $AB, AC$ bằng đúng nửa chu vi $p = \\frac{a+b+c}{2}$.',
    },
    {
      symbol: 'Định lý Đinh ba',
      meaning: 'Kéo dài $AI$ cắt $(O)$ tại điểm chính giữa cung $BC$ là $L$, khi đó $LB = LC = LI = LI_a$.',
      example: 'Từ $LB = LC = LI = LI_a$ suy ra $\\widehat{IBI_a} = \\widehat{ICI_a} = 90^\\circ$ ($II_a$ là đường kính).',
    },
  ],
  drawingRules: [
    'Vẽ $\\triangle ABC$ nhọn lệch hẳn ($AB < AC$) nội tiếp $(O)$, vẽ phân giác $AI$ cắt $(O)$ tại $L$ rồi dùng compa quay đường tròn tâm $L$ bán kính $LB$ — sẽ cắt tia $AI$ kéo dài tại đúng $I_a$ và đi qua $I$.',
    'Với bài toán bàng tiếp ẩn (như đường tròn $(O)$ tiếp xúc $AB, AC$ và $EF$), luôn vẽ $(O)$ trước để thấy rõ $OQ = OR = OP$.',
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Chứng minh Định lý Đinh ba $LB = LC = LI = LI_a$',
    statement: 'Cho $\\triangle ABC$ nội tiếp $(O)$, tâm nội tiếp $I$, tâm bàng tiếp góc $A$ là $I_a$. Tia $AI$ cắt $(O)$ tại $L$. Chứng minh $LB = LC = LI = LI_a$.',
    steps: [
      'Vì $AL$ là phân giác $\\widehat{BAC}$ nên $L$ là điểm chính giữa cung $BC$ không chứa $A$, suy ra $LB = LC$ và $\\widehat{LBC} = \\widehat{LAC} = \\frac{\\widehat{A}}{2}$.',
      'Xét $\\triangle LBI$: $\\widehat{LIB} = \\widehat{IAB} + \\widehat{IBA} = \\frac{\\widehat{A} + \\widehat{B}}{2}$, còn $\\widehat{LBI} = \\widehat{LBC} + \\widehat{CBI} = \\frac{\\widehat{A}}{2} + \\frac{\\widehat{B}}{2}$.',
      'Suy ra $\\widehat{LIB} = \\widehat{LBI} \\implies \\triangle LBI$ cân tại $L \\implies LB = LI$.',
      'Vì $BI, BI_a$ là hai phân giác trong và ngoài tại $B$ nên $\\widehat{IBI_a} = 90^\\circ$. Trong tam giác vuông $\\triangle IBI_a$, $L$ nằm trên $II_a$ và $LB = LI$, nên $L$ là trung điểm cạnh huyền $II_a \\implies LI_a = LB = LI = LC$.',
    ],
  },
  mustProveBox: [
    'Trong bài thi vào 10, KHÔNG được gọi tên "Theo Định lý Đinh ba" hay "Hệ thức Euler" rồi dùng thẳng kết quả; luôn chứng minh lại 4 dòng như Ví dụ Khởi động trên.',
    'Khi nhận diện $(O)$ là đường tròn bàng tiếp góc $A$ của $\\triangle AEF$, phải ghi rõ $OF, OE$ là phân giác ngoài tại $F, E$ của $\\triangle AEF$ (do tâm cách đều hai cạnh góc).',
  ],
  mistakeCompare: [
    {
      wrong: 'Viết tắt phần cuối lời giải bằng câu chung chung kiểu "chiếu các đoạn thẳng lên $AB, AC$ rồi suy ra $\\frac{OK}{OH} = \\frac{AE}{AF}$".',
      right: 'Chứng minh rõ $\\triangle OHM \\sim \\triangle OBQ$ (g.g) để suy ra $OH = \\frac{OB}{OQ} \\cdot OM = AF \\cot B$, và tương tự $OK = AE \\cot B$.',
    },
    {
      wrong: 'Nhầm bán kính $r$ của $(I)$ với $r_a$ của $(I_a)$ khi tính độ dài tiếp tuyến.',
      right: 'Với $(I)$: $AE = AF = p - a$; còn với $(I_a)$: $AQ = AR = p$ (bằng đúng nửa chu vi).',
    },
  ],
  geogebraCommands: [
    'A = (1, 5), B = (0, 0), C = (6, 0), Polygon(A, B, C)',
    'cO = Circle(A, B, C), I = TriangleCenter(A, B, C, 1)',
    'L = Intersect(Line(A, I), cO, 2)',
    'extB = PerpendicularLine(B, Line(B, I))',
    'Ia = Intersect(Line(A, I), extB)',
    'Circle(L, B) // Đi qua cả B, I, C, Ia',
  ],
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào định lý',
      content: `- Nếu đường tròn nội tiếp $(I)$ nằm **bên trong** tam giác thì đường tròn bàng tiếp $(I_a)$ giống như quả bóng lớn hơn đặt **tựa lưng vào cạnh $BC$ ở phía ngoài** và tiếp xúc với hai tia kéo dài của $AB, AC$.
- Điều đẹp nhất nối $(I)$ và $(I_a)$ là **Định lý Đinh ba**: kéo dài tia phân giác $AI$ cắt $(O)$ tại điểm $L$ (chính giữa cung $BC$). Từ $L$ tỏa ra $3$ đoạn thẳng bằng nhau như chiếc đinh ba: $LB = LC = LI = LI_a$! Nhờ đó $4$ điểm $B, I, C, I_a$ nằm gọn trên đường tròn tâm $L$, đường kính $II_a$.`,
    },
    {
      type: 'theorem',
      title: 'Định lý Đinh ba & Hệ thức Euler',
      content: `- **Định lý Đinh ba (Incenter–Excenter):** Tia phân giác $AI$ cắt $(O)$ tại điểm chính giữa cung $BC$ không chứa $A$ là $L$. Khi đó:
$$LB = LC = LI = LI_a$$
  và $\\widehat{IBI_a} = \\widehat{ICI_a} = 90^\\circ$ (nên $B, I, C, I_a$ thuộc đường tròn tâm $L$, đường kính $II_a$).
- **Hệ thức Euler:** $OI^2 = R^2 - 2Rr$ (với $R, r$ là bán kính ngoại tiếp và nội tiếp $\\triangle ABC$).
- **Bộ ba thẳng hàng qua tiếp điểm:** $D$ là tiếp điểm của $(I)$ trên $BC$, $D'$ là tiếp điểm của $(I_a)$ trên $BC$ ($BD = CD' = p - b$). Nếu $DD''$ là đường kính của $(I)$ thì $A, D'', D'$ thẳng hàng.`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy đường tròn $(O)$ tiếp xúc $AB, AC$ và một đoạn $EF$ cắt hai cạnh:** Nhận diện ngay $(O)$ là đường tròn bàng tiếp góc $A$ của $\\triangle AEF$! Dùng ngay $OE, OF$ là phân giác ngoài của $\\triangle AEF$ để tính góc $\\widehat{EOF} = 90^\\circ - \\frac{\\widehat{A}}{2}$ và suy ra các cặp tam giác đồng dạng $\\triangle BFO \\sim \\triangle OEC$.`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Dùng thẳng Hệ thức Euler $OI^2 = R^2 - 2Rr$ mà không chứng minh:** Nếu bài yêu cầu chứng minh hoặc áp dụng, hãy dựng đường kính $LL'$ của $(O)$ đi qua $L$, dùng phương tích $IA \\cdot IL = R^2 - OI^2$ và $\\triangle IAF \\sim \\triangle L'BL$ để chứng minh $IA \\cdot IL = 2Rr$.`,
    },
  ],
  examples: [
    {
      id: 'hh6-ex1',
      title: 'Ví dụ (Đề chính thức Chuyên KHTN 2025 Vòng 2 – Câu III.1)',
      statement: `Cho $\\triangle ABC$ cân tại $A$ có $O$ là trung điểm $BC$ và $\\widehat{BAC} < 90^\\circ$. Xét đường tròn $(O)$ tiếp xúc các cạnh $CA, AB$ theo thứ tự tại $R, Q$. Trên các cạnh $CA, AB$ lần lượt lấy $E, F$ (không trùng các đỉnh tam giác) sao cho $EF$ tiếp xúc $(O)$ tại $P$ và $EF \\not\\parallel BC$. Gọi $H, K$ lần lượt là trực tâm các $\\triangle OFB, \\triangle OEC$. Giao điểm của $FH, EK$ với $BC$ lần lượt là $M, N$. Chứng minh rằng $\\triangle OHM \\sim \\triangle OKN$ và $\\frac{OK}{OH} = \\frac{AE}{AF}$.`,
      hint: `$(O)$ là đường tròn bàng tiếp góc $A$ của $\\triangle AEF$. Dùng trực tâm $H, K$ để suy ra $OH \\perp AB \\implies O, H, Q$ thẳng hàng và $OK \\perp AC \\implies O, K, R$ thẳng hàng; kết hợp $FM \\perp BC, EN \\perp BC$ để chứng minh $\\triangle OHM \\sim \\triangle OKN$ (g.g).`,
      solution: `- Vì $\\triangle ABC$ cân tại $A$ và $O$ là trung điểm $BC$ nên $AO \\perp BC$ và $\\widehat{B} = \\widehat{C} = 90^\\circ - \\frac{\\widehat{A}}{2}$.
- Vì $H$ là trực tâm $\\triangle OFB$ nên $FH \\perp OB$ (tức $FM \\perp BC$) và $OH \\perp BF$ (tức $OH \\perp AB$). Mà $OQ \\perp AB$ ($Q$ là tiếp điểm) nên $O, H, Q$ thẳng hàng.
- Tương tự, $K$ là trực tâm $\\triangle OEC$ nên $EN \\perp BC$ và $OK \\perp AC$, suy ra $O, K, R$ thẳng hàng.
- Xét hai tam giác vuông $\\triangle OHM$ (vuông tại $M$ do $FM \\perp BC$) và $\\triangle OKN$ (vuông tại $N$ do $EN \\perp BC$):
  - $\\widehat{HOM} = \\widehat{QOB} = 90^\\circ - \\widehat{B}$.
  - $\\widehat{KON} = \\widehat{ROC} = 90^\\circ - \\widehat{C}$.
  Vì $\\widehat{B} = \\widehat{C}$ nên $\\widehat{HOM} = \\widehat{KON}$, suy ra $\\triangle OHM \\sim \\triangle OKN$ (g.g).
- Tiếp theo, do $(O)$ là đường tròn bàng tiếp góc $A$ của $\\triangle AEF$ nên $OF, OE$ là phân giác ngoài tại $F, E$:
$$\\widehat{EOF} = 180^\\circ - \\frac{\\widehat{BFE} + \\widehat{CEF}}{2} = 180^\\circ - \\frac{(180^\\circ - \\widehat{AFE}) + (180^\\circ - \\widehat{AEF})}{2} = 90^\\circ - \\frac{\\widehat{A}}{2} = \\widehat{B} = \\widehat{C}$$
- Suy ra $\\widehat{BOF} + \\widehat{COE} = 180^\\circ - \\widehat{EOF} = 180^\\circ - \\widehat{B} = \\widehat{BOF} + \\widehat{BFO}$, nên $\\widehat{COE} = \\widehat{BFO}$ và $\\widehat{BOF} = \\widehat{CEO}$. Do đó $\\triangle OBF \\sim \\triangle CEO$ (g.g).
- Từ tính chất tiếp tuyến của đường tròn bàng tiếp $(O)$ với $\\triangle AEF$, đặt $AQ = AR = x$, $FQ = FP = y$, $ER = EP = z$. Khi đó $AE = x - z$ và $AF = x - y$.
- Xét hai tam giác vuông $\\triangle OHM$ (vuông tại $M$) và $\\triangle OBQ$ (vuông tại $Q$) có góc nhọn $\\widehat{HOM} = \\widehat{BOQ}$ chung, suy ra $\\triangle OHM \\sim \\triangle OBQ$ (g.g), do đó:
$$OH = \\frac{OB}{OQ} \\cdot OM = \\frac{OM}{\\sin B}$$
- Tương tự, tính $OM$ trên $OB$: vì $\\triangle OQB$ vuông tại $Q$ có $\\widehat{OBQ} = B$ nên $BQ = OB\\cos B$ và $OQ = OB\\sin B$; còn trong $\\triangle AOQ$ vuông tại $Q$ có $\\widehat{OAQ} = 90^\\circ - B$ nên $AQ = OQ \\tan B = \\frac{OB\\sin^2 B}{\\cos B}$.
- Trong $\\triangle BFM$ vuông tại $M$ có $BM = BF\\cos B$. Khi $F$ nằm giữa $A, Q$ thì $BF = BQ + y$ và $M$ nằm giữa $O, B$ nên:
$$OM = OB - BM = OB - (BQ + y)\\cos B = OB(1 - \\cos^2 B) - y\\cos B = \\cos B(AQ - y) = AF \\cdot \\cos B$$
  *(Trường hợp $F$ nằm giữa $Q, B$ tương tự cho $OM = (AQ + y)\\cos B = AF \\cdot \\cos B$).*
- Thay vào công thức của $OH$, ta thu được $OH = AF \\cot B$. Làm hoàn toàn tương tự với $\\triangle OKN \\sim \\triangle OCR$ ta có $OK = AE \\cot C = AE \\cot B$.
- Vậy $\\frac{OK}{OH} = \\frac{AE \\cot B}{AF \\cot B} = \\frac{AE}{AF}$ (đpcm).`,
      whyBox:
        'Tư duy suy ngược từ kết luận:\n- **Ý 1 ($\\triangle OHM \\sim \\triangle OKN$):** Muốn 2 tam giác vuông đồng dạng, chỉ cần 1 cặp góc nhọn bằng nhau. Góc $\\widehat{HOM} = \\widehat{QOB} = 90^\\circ - \\widehat{B}$ và $\\widehat{KON} = \\widehat{ROC} = 90^\\circ - \\widehat{C}$, mà $\\triangle ABC$ cân tại $A$ nên $\\widehat{B} = \\widehat{C}$!\n- **Ý 2 ($\\frac{OK}{OH} = \\frac{AE}{AF}$):** Nhìn thấy $O, H, Q$ thẳng hàng và $HM \\perp OB$, lập tức ghép cặp tam giác vuông chung góc $\\triangle OHM \\sim \\triangle OBQ$ để biểu diễn $OH$ qua $OM$, rồi dùng $OM = OB - BF\\cos B$ đưa thẳng về $AF \\cos B$!',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh: Bàng tiếp, Đinh ba & Hệ thức Euler',
    questions: [
      {
        id: 'hh6-q1',
        prompt: 'Theo Định lý Đinh ba, nếu $AI$ cắt $(O)$ tại $L$ (khác $A$) thì $L$ là tâm của đường tròn đi qua bốn điểm nào?',
        options: [
          '$A, B, I, C$',
          '$B, I, C, I_a$',
          '$D, E, F, I$',
          '$O, B, C, I$',
        ],
        correctIndex: 1,
        explanation: 'Vì $LB = LC = LI = LI_a$ nên $4$ điểm $B, I, C, I_a$ cùng thuộc đường tròn tâm $L$, đường kính $II_a$.',
      },
      {
        id: 'hh6-q2',
        prompt: 'Trong $\\triangle ABC$ có bán kính ngoại tiếp $R = 5$ và bán kính nội tiếp $r = 2$, khoảng cách $OI$ giữa hai tâm bằng:',
        options: ['$\\sqrt{5}$', '$\\sqrt{15}$', '$3$', '$\\sqrt{10}$'],
        correctIndex: 0,
        explanation: 'Theo hệ thức Euler: $OI^2 = R^2 - 2Rr = 25 - 2\\cdot 5\\cdot 2 = 5 \\implies OI = \\sqrt{5}$.',
      },
      {
        id: 'hh6-q3',
        prompt: 'Đường tròn bàng tiếp góc $A$ của $\\triangle ABC$ có hai tiếp điểm trên tia $AB, AC$ là $Q, R$. Độ dài đoạn $AQ$ bằng:',
        options: ['$p - a$', '$p - b$', '$p = \\frac{a+b+c}{2}$', '$a + b + c$'],
        correctIndex: 2,
        explanation: '$AQ + AR = (AB + BQ) + (AC + CR) = AB + BP + AC + CP = a + b + c = 2p \\implies AQ = p$.',
      },
    ],
  },
  exercises: [
    {
      id: 'hh6-bt1',
      title: 'Bài 1 (Chứng minh Hệ thức Euler $OI^2 = R^2 - 2Rr$)',
      source: 'Đề kiểm tra KHTN 2021 Vòng 2 – Đợt 1',
      statement: `Cho $\\triangle ABC$ nhọn nội tiếp $(O; R)$, đường tròn nội tiếp $(I; r)$ tiếp xúc $AB$ tại $F$. Chứng minh hệ thức Euler:
$$OI^2 = R^2 - 2Rr$$`,
      hints: [
        'Kéo dài $AI$ cắt $(O)$ tại $L$, kẻ đường kính $LL\'$ của $(O)$. Chứng minh $IA \\cdot IL = R^2 - OI^2$ bằng đường thẳng $OI$ cắt $(O)$ tại $P, Q$.',
        'Chứng minh $\\triangle IAF \\sim \\triangle L\'BL$ (g.g) để suy ra $IA \\cdot LB = 2Rr$, rồi dùng Định lý Đinh ba $IL = LB$.',
      ],
      solution: `**Bước 1 (Tính $IA \\cdot IL$ theo $R, OI$):**
Kéo dài $AI$ cắt $(O)$ tại $L$. Nếu $I \\equiv O$ thì $OI = 0$, vẫn đúng; xét $I \\neq O$, đường thẳng $OI$ cắt $(O)$ tại $P, Q$ ($I$ nằm giữa $P, Q$).
Theo phương tích điểm $I$ trong $(O)$ ($\\triangle IAP \\sim \\triangle QIL$):
$$IA \\cdot IL = IP \\cdot IQ = (R - OI)(R + OI) = R^2 - OI^2$$

**Bước 2 (Tính $IA \\cdot LB = 2Rr$):**
Kẻ đường kính $LL'$ của $(O)$. Khi đó $\\widehat{L'BL} = 90^\\circ$ và $\\widehat{BL'L} = \\widehat{BAL} = \\widehat{IAF}$ (cùng chắn cung $BL$).
Xét hai tam giác vuông $\\triangle IAF$ (vuông tại $F$) và $\\triangle L'BL$ (vuông tại $B$) có $\\widehat{IAF} = \\widehat{BL'L}$, suy ra $\\triangle IAF \\sim \\triangle L'BL$ (g.g).
Do đó $\\frac{IA}{LL'} = \\frac{IF}{LB} \\implies IA \\cdot LB = IF \\cdot LL' = 2Rr$.

**Bước 3 (Kết hợp Định lý Đinh ba):**
Như đã chứng minh ở Ví dụ Khởi động, $IL = LB$. Suy ra $R^2 - OI^2 = IA \\cdot IL = IA \\cdot LB = 2Rr \\iff OI^2 = R^2 - 2Rr$.`,
    },
    {
      id: 'hh6-bt2',
      title: 'Bài 2 (Tiếp điểm bàng tiếp & Đoạn thẳng bằng nhau)',
      source: 'Bài tập chuẩn KHTN',
      statement: `Cho $\\triangle ABC$ ($AB = c, BC = a, CA = b$), đường tròn nội tiếp $(I)$ tiếp xúc $BC$ tại $D$, đường tròn bàng tiếp $(I_a)$ tiếp xúc $BC$ tại $D'$. Gọi $M$ là trung điểm $BC$. Chứng minh $BD = CD' = p - b$ và $MD = MD'$.`,
      hints: [
        'Biểu diễn $BD = p - b$ theo tiếp điểm $(I)$, và dùng $AQ = AR = p$ với $(I_a)$ để tính $CD\' = CR = AR - AC = p - b$.',
        'Từ $BD = CD\'$ và $MB = MC$, lấy hiệu hai đoạn thẳng để suy ra $MD = MD\'$.',
      ],
      solution: `**Bước 1:** Gọi $E, F$ là tiếp điểm của $(I)$ trên $AC, AB$. Ta có $2BD = BD + BF = (AB - AF) + (BC - CD) = AB + BC - (AE + CE) = c + a - b = 2(p - b) \\implies BD = p - b$.

**Bước 2:** Gọi $Q, R$ là tiếp điểm của $(I_a)$ trên tia $AB, AC$. Ta có $AQ + AR = (AB + BD') + (AC + CD') = a + b + c = 2p$, mà $AQ = AR$ nên $AR = p$.
Suy ra $CD' = CR = AR - AC = p - b$.

**Bước 3:** Vì $BD = CD' = p - b$ và $M$ là trung điểm $BC$ ($MB = MC$), ta có $MD = |MB - BD| = |MC - CD'| = MD'$. Vậy $M$ là trung điểm của $DD'$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Bàng tiếp (Iₐ) & Định lý Đinh ba', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Định lý Đinh ba', level: 1, x: 70, y: 140 },
      { id: 'n2', label: 'Hệ thức Euler', level: 1, x: 430, y: 140 },
      { id: 'n1-1', label: 'LB = LC = LI = LIₐ & ∠IBIₐ = 90°', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: 'OI² = R² - 2Rr', level: 2, x: 430, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'n1', target: 'n1-1' },
      { id: 'e4', source: 'n2', target: 'n2-1' },
    ],
  },
};
