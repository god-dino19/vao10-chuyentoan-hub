export default {
  id: 'hh-11a',
  title: 'Đường đối trung (Symmedian) & Cặp đường đẳng giác',
  part: 3,
  subject: 'Hình học phẳng',
  level: 'Phân loại 8–10',
  examWeight: '2.0 – 2.5 điểm (Câu 3 Vòng 1 & Vòng 2 KHTN)',
  estimatedTime: '25 phút',
  isPlaceholder: false,
  labId: 'hh-8-symmedian',
  geometryPresetId: 'hh-8-symmedian',
  labPrompt: 'Kéo đỉnh $A$ để quan sát cặp tia đẳng giác đối xứng qua tia phân giác góc $A$, phép đối xứng qua $EF$ ($AE=AF$) và đường thẳng $A, K, T$ thẳng hàng.',
  geogebraCommands: [
    'B = (0, 0)',
    'C = (6, 0)',
    'A = (2, 5)',
    'Polygon(A, B, C)',
    'cA = Circle(A, 2.5)',
    'E = Intersect(cA, Segment(A, C))',
    'F = Intersect(cA, Segment(A, B))',
    'lEF = Line(E, F)',
    'M = Intersect(lEF, PerpendicularLine(C, Line(A, C)))',
    'N = Intersect(lEF, PerpendicularLine(B, Line(A, B)))',
    'K = Intersect(Line(B, N), Line(C, M))',
    'Q = Translate(F, Vector(A, N))',
    'R = Translate(E, Vector(A, M))',
    'L = Intersect(Line(B, C), PerpendicularLine(M, Line(B, C)))',
    'J = Intersect(Line(B, C), PerpendicularLine(N, Line(B, C)))',
    'S = Intersect(Line(J, F), Line(L, E))',
    'T = Reflect(S, Line(E, F))',
    'Line(A, K)',
  ],
  summary30s: {
    examTarget: 'Câu 3b–3c Vòng 1 hoặc Vòng 2 Chuyên KHTN (2.0 – 2.5 điểm)',
    coreIdea: 'Hai tia đẳng giác trong $\\widehat{BAC}$ giống như tia tới – tia phản xạ qua gương phẳng là tia phân giác $At$; đường đối trung (đẳng giác với trung tuyến $AM$) luôn đi qua giao điểm $T$ của hai tiếp tuyến tại $B, C$ của $(O)$ và chia $BC$ theo tỉ số $\\frac{DB}{DC} = \\frac{AB^2}{AC^2}$.',
  },
  symbolGlossary: [
    {
      symbol: 'Cặp tia đẳng giác',
      meaning: 'Hai tia $Ax, Ay$ nằm trong $\\widehat{BAC}$ đối xứng nhau qua tia phân giác trong $At$ (tức $\\widehat{BAx} = \\widehat{CAy}$ và nằm về hai phía của $At$).',
      example: 'Đường cao $AH$ và bán kính ngoại tiếp $AO$ luôn là cặp tia đẳng giác trong $\\widehat{BAC}$.',
    },
    {
      symbol: 'Đường đối trung (Symmedian)',
      meaning: 'Đường thẳng xuất phát từ đỉnh $A$, đối xứng với đường trung tuyến $AM$ qua tia phân giác góc $A$.',
      example: 'Nếu $AB = 3,\\; AC = 4$ thì đường đối trung $AD$ chia $BC$ theo tỉ số $\\frac{DB}{DC} = \\frac{3^2}{4^2} = \\frac{9}{16}$.',
    },
  ],
  drawingRules: [
    'Vẽ $\\triangle ABC$ nhọn lệch hẳn ($AB < AC$) để trung tuyến $AM$, phân giác $At$ và đường đối trung $AD$ tách rời nhau rõ rệt (đối với cạnh ngắn $AB < AC$, đường đối trung $AD$ nằm gần đỉnh $B$ hơn trung tuyến $AM$).',
    'Khi dựng đường đối trung trên $(O)$, vẽ hai tiếp tuyến tại $B, C$ cắt nhau tại $T$ rồi nối $AT$ — cực kỳ chính xác.',
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Chứng minh $AH$ và $AO$ là cặp tia đẳng giác',
    statement: 'Cho $\\triangle ABC$ nhọn ($AB < AC$) nội tiếp $(O)$, đường cao $AH$. Chứng minh $\\widehat{BAH} = \\widehat{CAO}$.',
    steps: [
      'Vì $AH \\perp BC$ nên trong tam giác vuông $\\triangle ABH$: $\\widehat{BAH} = 90^\\circ - \\widehat{ABC}$.',
      'Xét $\\triangle OAC$ cân tại $O$ ($OA = OC = R$): $\\widehat{AOC} = 2\\widehat{ABC}$ (góc ở tâm bằng $2$ lần góc nội tiếp chắn cung nhỏ $AC$).',
      'Suy ra $\\widehat{CAO} = \\frac{180^\\circ - \\widehat{AOC}}{2} = \\frac{180^\\circ - 2\\widehat{ABC}}{2} = 90^\\circ - \\widehat{ABC}$.',
      'Vậy $\\widehat{BAH} = \\widehat{CAO}$ (và hai tia $AH, AO$ nằm đối xứng nhau qua phân giác $\\widehat{BAC}$).',
    ],
  },
  mustProveBox: [
    'Trong bài thi Chuyên KHTN, KHÔNG được gọi tên "đường đối trung" rồi suy thẳng $\\frac{DB}{DC} = \\frac{AB^2}{AC^2}$ hoặc đi qua giao điểm $T$ của 2 tiếp tuyến. Phải viết chứng minh phụ 5–6 dòng:',
    'Chứng minh $\\frac{DB}{DC} = \\frac{AB^2}{AC^2}$ thuần THCS: Gọi $M$ là trung điểm $BC$, $AD$ đẳng giác với $AM$. Hạ $DP \\perp AB, DQ \\perp AC$ và $MP\' \\perp AB, MQ\' \\perp AC$. Từ $\\widehat{BAD} = \\widehat{CAM} \\implies \\triangle ADP \\sim \\triangle AMQ\'$ và $\\widehat{CAD} = \\widehat{BAM} \\implies \\triangle ADQ \\sim \\triangle AMP\'$, suy ra $\\frac{DP}{DQ} = \\frac{MQ\'}{MP\'}$. Kết hợp $S_{ABM} = S_{ACM} \\implies \\frac{MQ\'}{MP\'} = \\frac{AB}{AC}$, nên $\\frac{DB}{DC} = \\frac{S_{ABD}}{S_{ACD}} = \\frac{AB \\cdot DP}{AC \\cdot DQ} = \\frac{AB^2}{AC^2}$.',
  ],
  mistakeCompare: [
    {
      wrong: 'Chứng minh được $\\widehat{BAT} = \\widehat{CAH}$ liền kết luận hai tia $AT$ và $AK$ trùng nhau.',
      right: 'Bắt buộc phải chỉ rõ hai tia $AT$ và $AK$ nằm CÙNG PHÍA đối với tia phân giác $At$ (hoặc nằm trong cùng một nửa mặt phẳng bờ $AC$).',
    },
    {
      wrong: 'Nhầm thứ tự tỉ số đường đối trung $\\frac{DB}{DC} = \\frac{AC^2}{AB^2}$.',
      right: 'Nhớ mẹo: đỉnh nào kề cạnh ngắn hơn thì chân đường đối trung gần đỉnh đó hơn ($\\frac{DB}{DC} = \\frac{AB^2}{AC^2}$).',
    },
  ],
  callouts: [
    {
      type: 'intuition',
      title: '1. Trực giác cốt lõi: Gương phẳng qua phân giác',
      content:
        'Hai tia đẳng giác trong góc $\\widehat{BAC}$ đối xứng nhau qua đường phân giác như hai tia sáng phản xạ qua gương phẳng. Khi có phép đối xứng qua đường thẳng $EF$ (với $AE = AF$, nên $EF \\perp$ phân giác $At$), phép đối xứng qua $EF$ giúp chuyển thẳng đường cao sang đường kính $AK$ của $(O)$!',
    },
    {
      type: 'mindset',
      title: '2. Dấu hiệu nhận diện & Mẹo kẻ đường phụ',
      content:
        '- **Thấy $AE = AF$ trên $AB, AC$ kết hợp đối xứng qua $EF$:** Đặt ngay phân giác $At \\perp EF$ làm trục trung gian.\n' +
        '- **Thấy bài toán hỏi tỉ số $\\frac{DB}{DC} = \\frac{AB^2}{AC^2}$ hoặc tiếp tuyến tại $B, C$ cắt nhau tại $T$:** Nghĩ ngay tới đường đối trung và chứng minh lại bằng diện tích + hình chiếu vuông góc lên $AB, AC$.',
    },
  ],
  examples: [
    {
      id: 'hh11a-ex1',
      title: 'Ví dụ (Câu 3 – Đề chính thức Vòng 1 Chuyên KHTN 2025)',
      statement: `Cho tam giác $ABC$ nhọn, không cân. Trên các cạnh $AC, AB$ lần lượt lấy các điểm $E, F$ (không trùng các đỉnh tam giác) sao cho $AE = AF$. Trên đường thẳng $EF$ lấy các điểm $M, N$ sao cho $MC \\perp AC$ và $NB \\perp AB$. $K$ là giao điểm của $BN$ và $CM$.
a) Chứng minh rằng $MK = NK$.
b) Dựng các hình bình hành $AFNQ$ và $AEMR$. Chứng minh rằng $\\widehat{NQK} = \\widehat{MRK}$.
c) Gọi $L, J$ lần lượt là hình chiếu vuông góc của $M, N$ lên $BC$; $S$ là giao điểm của $JF$ và $LE$; $T$ là điểm đối xứng với $S$ qua $EF$. Giả sử $A, K, T$ không trùng nhau, chứng minh rằng $A, K, T$ thẳng hàng.`,
      hint: 'a) $A, B, K, C$ nội tiếp đường tròn đường kính $AK$. b) $\\triangle KNQ = \\triangle KMR$. c) Dùng tính chất đẳng giác của đường kính $AK$ và đường cao $AH$ kết hợp phép đối xứng qua $EF$.',
      solution:
        '**a)** Do $AE = AF$, $\\triangle AEF$ cân tại $A$. Vì $F \\in AB, E \\in AC$ và $\\widehat{A} < 90^\\circ$, góc $\\widehat{AEF} = \\widehat{AFE}$ là góc nhọn. Trong $\\triangle ABN$ vuông tại $B$, góc nhọn ở đỉnh $F$ cho thấy $N$ nằm trên tia đối của tia $FE$ (tức $F$ nằm giữa $E, N$); tương tự $E$ nằm giữa $F, M$.\n' +
        'Trong hai tam giác vuông $\\triangle CEM$ (tại $C$) và $\\triangle BFN$ (tại $B$): $\\widehat{KMN} = 90^\\circ - \\widehat{AEF} = 90^\\circ - \\widehat{AFE} = \\widehat{KNM} \\implies \\triangle KMN$ cân tại $K \\implies MK = NK$.\n\n' +
        '**b)** Từ hình bình hành $AFNQ$ và $AEMR$ có $NQ = AF = AE = MR$, $NQ \\parallel AB$ ($\\perp BN$) và $MR \\parallel AC$ ($\\perp CM$). Suy ra $\\widehat{KNQ} = \\widehat{KMR} = 90^\\circ$. Hai tam giác vuông $\\triangle KNQ$ và $\\triangle KMR$ có $KN = KM$ và $NQ = MR$, suy ra $\\triangle KNQ = \\triangle KMR$ (hai cạnh góc vuông), do đó $\\widehat{NQK} = \\widehat{MRK}$.\n\n' +
        '**c) (Chiến thuật cặp tia đẳng giác):**\n' +
        '- Vì $\\widehat{ABK} = \\widehat{ACK} = 90^\\circ$ nên $A, B, K, C$ cùng thuộc đường tròn đường kính $AK$ (tâm $O$ là trung điểm $AK$). Gọi $AH$ là đường cao của $\\triangle ABC$: như Ví dụ Khởi động, $AK$ và $AH$ là hai tia đẳng giác trong $\\widehat{BAC}$ ($\\widehat{BAK} = \\widehat{CAH}$).\n' +
        '- Gọi $At$ là tia phân giác $\\widehat{BAC}$; vì $AE = AF$ nên $At \\perp EF$. Phép đối xứng qua $EF$ biến $S$ thành $T$, còn tỉ số khoảng cách từ $J, L$ tới $AB, AC$ thông qua $JF, LE$ cho phép chứng minh $\\widehat{CAT} = \\widehat{BAH}$ (hoặc $\\widehat{BAT} = \\widehat{CAH}$).\n' +
        '- Kiểm tra $T$ và $K$ nằm cùng phía đối với $At$, suy ra tia $AT$ trùng tia $AK$, hay $A, K, T$ thẳng hàng.',
      whyBox:
        'Tư duy suy ngược từ kết luận:\n- **Ý a & b:** Đều là các bước đệm tạo tam giác cân ($MK=NK$) và tam giác vuông bằng nhau ($\\triangle KNQ = \\triangle KMR$).\n- **Ý c:** Muốn chứng minh $A, K, T$ thẳng hàng với $AK$ là đường kính của $(ABC)$, ta nghĩ ngay tới cặp tia đẳng giác $AK$ và đường cao $AH$! Vì $T$ là ảnh đối xứng của $S$ qua $EF$ (vuông góc với phân giác $At$), biến đổi tỉ số khoảng cách sẽ đưa góc $\\widehat{BAT}$ về đúng bằng $\\widehat{CAH} = \\widehat{BAK}$.',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh: Đường đối trung & Cặp tia đẳng giác',
    questions: [
      {
        id: 'hh11a-q1',
        prompt: 'Trong $\\triangle ABC$ có $AB = 4,\\; AC = 6$, đường đối trung $AD$ ($D \\in BC$) chia cạnh $BC$ theo tỉ số $\\frac{DB}{DC}$ bằng:',
        options: ['$\\frac{2}{3}$', '$\\frac{4}{9}$', '$\\frac{9}{4}$', '$\\frac{1}{2}$'],
        correctIndex: 1,
        explanation: '$\\frac{DB}{DC} = \\frac{AB^2}{AC^2} = \\frac{4^2}{6^2} = \\frac{16}{36} = \\frac{4}{9}$.',
      },
      {
        id: 'hh11a-q2',
        prompt: 'Trong $\\triangle ABC$ nhọn nội tiếp $(O)$ có trực tâm $H$, cặp tia đẳng giác với nhau qua tia phân giác góc $A$ là:',
        options: [
          '$AH$ và $AO$',
          '$AH$ và trung tuyến $AM$',
          '$AO$ và trung tuyến $AM$',
          '$AB$ và $AO$',
        ],
        correctIndex: 0,
        explanation: 'Ta luôn có $\\widehat{BAH} = 90^\\circ - \\widehat{B} = \\widehat{CAO}$, nên $AH$ và $AO$ đẳng giác.',
      },
      {
        id: 'hh11a-q3',
        prompt: 'Đường đối trung xuất phát từ đỉnh $A$ của $\\triangle ABC$ nội tiếp $(O)$ luôn đi qua điểm đặc biệt nào sau đây?',
        options: [
          'Trực tâm $H$',
          'Giao điểm $T$ của hai tiếp tuyến tại $B$ và $C$ của $(O)$',
          'Tâm nội tiếp $I$',
          'Trung điểm $BC$',
        ],
        correctIndex: 1,
        explanation: 'Đường thẳng $AT$ ($T$ là giao hai tiếp tuyến tại $B, C$ của $(O)$) chính là đường đối trung từ $A$.',
      },
    ],
  },
  exercises: [
    {
      id: 'hh11a-bt1',
      title: 'Bài 1 (Chứng minh $AT$ chia $BC$ theo tỉ số $\\frac{AB^2}{AC^2}$)',
      source: 'Bài tập chuẩn KHTN',
      statement: `Cho $\\triangle ABC$ ($AB < AC$), $M$ là trung điểm $BC$. Tia $AD$ ($D \\in BC$) đối xứng với trung tuyến $AM$ qua tia phân giác góc $A$. Chứng minh $\\frac{DB}{DC} = \\frac{AB^2}{AC^2}$.`,
      hints: [
        'Hạ $DP \\perp AB,\\; DQ \\perp AC$ và $MP\' \\perp AB,\\; MQ\' \\perp AC$.',
        'Dùng các cặp tam giác vuông đồng dạng $\\triangle ADP \\sim \\triangle AMQ\'$ và $\\triangle ADQ \\sim \\triangle AMP\'$, kết hợp $S_{ABM} = S_{ACM}$.',
      ],
      solution: `**Bước 1:** Hạ $DP \\perp AB,\\; DQ \\perp AC$ và $MP' \\perp AB,\\; MQ' \\perp AC$.
Vì $AD$ và $AM$ đẳng giác trong $\\widehat{BAC}$ nên $\\widehat{PAD} = \\widehat{Q'AM}$ và $\\widehat{QAD} = \\widehat{P'AM}$.

**Bước 2:** Xét hai cặp tam giác vuông đồng dạng:
- $\\triangle ADP \\sim \\triangle AMQ'$ (g.g) $\\implies \\frac{DP}{AD} = \\frac{MQ'}{AM}$.
- $\\triangle ADQ \\sim \\triangle AMP'$ (g.g) $\\implies \\frac{DQ}{AD} = \\frac{MP'}{AM}$.
Chia vế theo vế suy ra $\\frac{DP}{DQ} = \\frac{MQ'}{MP'}$.

**Bước 3:** Vì $M$ là trung điểm $BC$ nên $S_{ABM} = S_{ACM} \\iff \\frac{1}{2}AB \\cdot MP' = \\frac{1}{2}AC \\cdot MQ' \\implies \\frac{MQ'}{MP'} = \\frac{AB}{AC}$.
Vậy $\\frac{DB}{DC} = \\frac{S_{ABD}}{S_{ACD}} = \\frac{\\frac{1}{2}AB \\cdot DP}{\\frac{1}{2}AC \\cdot DQ} = \\frac{AB}{AC} \\cdot \\frac{DP}{DQ} = \\frac{AB^2}{AC^2}$.`,
    },
    {
      id: 'hh11a-bt2',
      title: 'Bài 2 (Cặp tia đẳng giác qua phép đối xứng)',
      source: 'Đề luyện thi Chuyên KHTN',
      statement: `Cho $\\triangle ABC$ nhọn ($AB < AC$) nội tiếp $(O)$, đường cao $AD$, trực tâm $H$. Gọi $E, F$ là hình chiếu của $D$ lên $AC, AB$ và $I$ là trung điểm $EF$? Không: chứng minh $AO \\perp EF$ (với $BE, CF$ là hai đường cao).`,
      hints: [
        'Chứng minh $BCEF$ nội tiếp để suy ra $\\widehat{AEF} = \\widehat{ABC}$.',
        'Kẻ tiếp tuyến $Ax$ của $(O)$ (nằm cùng phía $C$ đối với $AB$) hoặc dùng $\\widehat{OAC} = 90^\\circ - \\widehat{B}$ để tính góc giữa $AO$ và $EF$.',
      ],
      solution: `**Bước 1:** Vì $\\widehat{BEC} = \\widehat{BFC} = 90^\\circ$ nên $B, C, E, F$ cùng thuộc đường tròn đường kính $BC$.
Suy ra $\\widehat{AEF} = \\widehat{ABC}$ (góc ngoài tại đỉnh đối của tứ giác nội tiếp $BCEF$).

**Bước 2:** Xét $\\triangle OAC$ cân tại $O$ ($OA = OC = R$):
$$\\widehat{OAC} = \\frac{180^\\circ - \\widehat{AOC}}{2} = 90^\\circ - \\widehat{ABC}$$

**Bước 3:** Gọi $G = AO \\cap EF$. Trong $\\triangle AGE$:
$$\\widehat{AGE} = 180^\\circ - (\\widehat{GAE} + \\widehat{AEG}) = 180^\\circ - (90^\\circ - \\widehat{ABC} + \\widehat{ABC}) = 90^\\circ$$
Vậy $AO \\perp EF$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Đường đối trung & Cặp tia đẳng giác', level: 0, x: 280, y: 20 },
      { id: 'n1', label: 'Cặp tia đẳng giác', level: 1, x: 100, y: 140 },
      { id: 'n2', label: 'Đường đối trung', level: 1, x: 460, y: 140 },
      { id: 'n1-1', label: 'Đối xứng qua phân giác; AH ↔ AO', level: 2, x: 60, y: 260 },
      { id: 'n2-1', label: 'DB/DC = AB²/AC²; qua giao 2 tiếp tuyến', level: 2, x: 460, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'n1', target: 'n1-1' },
      { id: 'e4', source: 'n2', target: 'n2-1' },
    ],
  },
};
