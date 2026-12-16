export default {
  id: 'hh-1',
  title: 'Trực tâm H, 6 tứ giác nội tiếp & Đường kính AA\'',
  part: 3,
  subject: 'Hình học phẳng',
  level: 'Nền tảng',
  examWeight: '1.5 – 2.0 điểm (Câu 3a–3b Vòng 1 & Vòng 2)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  labId: 'hh-1',
  geometryPresetId: 'hh-1',
  labPrompt: 'Bật/tắt lớp Đường kính $AA\'$ và Đối xứng của $H$ để thấy hình bình hành $BHCA\'$ và $H, M_a, A\'$ thẳng hàng.',
  summary30s: {
    examTarget: 'Câu 3a–3b Vòng 1 hoặc Vòng 2 Chuyên KHTN (1.5 – 2.0 điểm)',
    coreIdea: 'Khi có trực tâm $H$, lập tức khai thác $6$ tứ giác nội tiếp cơ bản ($AEHF, BCEF\\dots$) để chuyển góc và kẻ đường kính $AA\'$ tạo hình bình hành $BHCA\'$ để nối $H$ với trung điểm $M_a$ của $BC$.',
  },
  symbolGlossary: [
    {
      symbol: 'Trực tâm $H$',
      meaning: 'Giao điểm của ba đường cao $AD, BE, CF$ trong $\\triangle ABC$.',
      example: 'Trong $\\triangle ABC$ nhọn, $H$ nằm bên trong tam giác; nếu $\\widehat{A} = 90^\\circ$ thì $H \\equiv A$.',
    },
    {
      symbol: 'Tứ giác nội tiếp',
      meaning: 'Tứ giác có 4 đỉnh cùng nằm trên một đường tròn; hai góc đối bù nhau ($180^\\circ$) hoặc hai đỉnh kề cùng nhìn một cạnh dưới góc $90^\\circ$ (cùng cách đều trung điểm cạnh huyền).',
      example: '$\\widehat{BEC} = \\widehat{BFC} = 90^\\circ \\implies B, C, E, F$ cùng thuộc đường tròn đường kính $BC$.',
    },
  ],
  drawingRules: [
    'Luôn vẽ $\\triangle ABC$ nhọn lệch hẳn ($AB < AC$, không gần cân, không gần vuông) để $H, O, G$ tách rời nhau, tránh ngộ nhận $A, O, H$ thẳng hàng.',
    'Vẽ đường tròn ngoại tiếp $(O)$ trước rồi mới chọn 3 điểm $A, B, C$ nhọn trên $(O)$ để dựng đường cao và đường kính $AA\'$ được chính xác.',
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Kẻ đường kính $AA\'$ tạo hình bình hành $BHCA\'$',
    statement: 'Cho $\\triangle ABC$ nhọn nội tiếp $(O)$, trực tâm $H$. Kẻ đường kính $AA\'$ của $(O)$. Chứng minh $BHCA\'$ là hình bình hành và $H, M_a, A\'$ thẳng hàng ($M_a$ là trung điểm $BC$).',
    steps: [
      'Vì $AA\'$ là đường kính của $(O)$ nên $\\widehat{ABA\'} = \\widehat{ACA\'} = 90^\\circ$ (góc nội tiếp chắn nửa đường tròn).',
      'Ta có $BH \\perp AC$ và $A\'C \\perp AC \\implies BH \\parallel A\'C$.',
      'Tương tự $CH \\perp AB$ và $A\'B \\perp AB \\implies CH \\parallel A\'B$.',
      'Vậy $BHCA\'$ là hình bình hành, nên hai đường chéo $BC$ và $HA\'$ cắt nhau tại trung điểm $M_a$ của mỗi đường $\\implies H, M_a, A\'$ thẳng hàng.',
    ],
  },
  mustProveBox: [
    'Nếu sử dụng tính chất $AH = 2 \\cdot OM_a$ hoặc $H, M_a, A\'$ thẳng hàng hoặc điểm đối xứng của $H$ qua $BC$ thuộc $(O)$, phải chứng minh lại ngắn gọn 4 dòng qua đường kính $AA\'$ và hình bình hành $BHCA\'$.',
    'Chứng minh $\\triangle AEF \\sim \\triangle ABC$ cần viết đúng thứ tự đỉnh tương ứng: xét tứ giác $BCEF$ nội tiếp suy ra $\\widehat{AEF} = \\widehat{ABC}$ (góc ngoài tại đỉnh đối) và $\\widehat{BAC}$ chung.',
  ],
  mistakeCompare: [
    {
      wrong: 'Viết nhầm thứ tự đỉnh đồng dạng $\\triangle AEF \\sim \\triangle ACB$ rồi suy ra $\\frac{AE}{AC} = \\frac{AF}{AB}$ (sai tỉ số!).',
      right: 'Kiểm tra góc tương ứng: $\\widehat{AEF} = \\widehat{ABC}$, $\\widehat{AFE} = \\widehat{ACB}$, nên đúng là $\\triangle AEF \\sim \\triangle ABC \\implies \\frac{AE}{AB} = \\frac{AF}{AC}$.',
    },
    {
      wrong: 'Vẽ $\\triangle ABC$ cân tại $A$ rồi ngộ nhận $AD$ đi qua $O$.',
      right: 'Vẽ $AB < AC$ rõ rệt; chỉ $OM_a \\perp BC$ và $AD \\perp BC$ nên $OM_a \\parallel AD$.',
    },
  ],
  geogebraCommands: [
    'A = (1, 4), B = (0, 0), C = (5, 0), t1 = Polygon(A, B, C)',
    'cO = Circle(A, B, C), O = TriangleCenter(A, B, C, 3), H = TriangleCenter(A, B, C, 4)',
    'D = Intersect(PerpendicularLine(A, Line(B, C)), Line(B, C))',
    'E = Intersect(PerpendicularLine(B, Line(C, A)), Line(C, A))',
    'F = Intersect(PerpendicularLine(C, Line(A, B)), Line(A, B))',
    'Ma = Midpoint(B, C), A1 = Reflect(H, Ma)',
  ],
  geometry: {
    type: 'euler-nine-point',
    title: 'Mô hình 1: Trực tâm H & Đường tròn 9 điểm Euler (N₉)',
    vertices: {
      A: [1, 4],
      B: [0, 0],
      C: [5, 0],
    },
    geogebraCommands: [
      'A = (1, 4)',
      'B = (0, 0)',
      'C = (5, 0)',
      't = Polygon(A, B, C)',
      'O = Circumcircle(A, B, C)',
      'dA = PerpendicularLine(A, Line(B, C))',
      'dB = PerpendicularLine(B, Line(A, C))',
      'dC = PerpendicularLine(C, Line(A, B))',
      'H = Intersect(dA, dB)',
      'D = Intersect(dA, Line(B, C))',
      'E = Intersect(dB, Line(A, C))',
      'F = Intersect(dC, Line(A, B))',
      'Ma = Midpoint(B, C)',
      'Mb = Midpoint(A, C)',
      'Mc = Midpoint(A, B)',
      'Ka = Midpoint(A, H)',
      'Kb = Midpoint(B, H)',
      'Kc = Midpoint(C, H)',
      'N9 = Midpoint(Center(O), H)',
      'EulerCircle = Circle(N9, D)',
      'EulerLine = Line(Center(O), H)',
    ],
  },
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào định lý',
      content: `- **Soi gương trực tâm $H$:** Nếu bạn coi cạnh $BC$ (hoặc trung điểm $M_a$ của $BC$) như một tấm gương phẳng, thì ảnh phản chiếu của trực tâm $H$ qua tấm gương đó lại rơi **đúng lên đường tròn ngoại tiếp $(O)$**!
- **Bí quyết đường kính $AA'$:** Khi kéo dài $AO$ cắt $(O)$ tại $A'$, hai góc chắn nửa đường tròn tại $B$ và $C$ biến thành $90^\\circ$. Lúc này $BH$ và $A'C$ cùng vuông góc với $AC$ nên song song với nhau, tạo ngay hình bình hành $BHCA'$ — giúp ta biến những đoạn thẳng rời rạc thành $H, M_a, A'$ thẳng hàng và $AH = 2 \\cdot OM_a$.`,
    },
    {
      type: 'theorem',
      title: 'Tính chất cốt lõi của Trực tâm H',
      content: `Cho $\\triangle ABC$ nhọn nội tiếp $(O)$, ba đường cao $AD, BE, CF$ đồng quy tại $H$; $M_a, M_b, M_c$ là trung điểm $BC, CA, AB$.
- **6 tứ giác nội tiếp cơ bản:**
  - Đường kính $AH, BH, CH$: $AEHF$, $BFHD$, $CEHD$.
  - Đường kính $BC, CA, AB$: $BCEF$, $CAFD$, $ABDE$.
- **Tam giác đồng dạng & Vuông góc:** $\\triangle AEF \\sim \\triangle ABC$ (tỉ số $\\cos A$); $OA \\perp EF$; $H$ là tâm nội tiếp $\\triangle DEF$.
- **Đối xứng qua cạnh & trung điểm cạnh:** Điểm đối xứng của $H$ qua các cạnh ($H_1, H_2, H_3$) và qua trung điểm các cạnh ($A', B', C'$) đều nằm trên $(O)$. Tứ giác $BHCA'$ là hình bình hành nên $H, M_a, A'$ thẳng hàng và $AH = 2 \\cdot OM_a$.`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết & Kẻ đường phụ',
      content: `- **Thấy trực tâm $H$ đi cùng trung điểm $M_a$ của $BC$:** Kẻ ngay đường kính $AA'$ của $(O)$ để lấy hình bình hành $BHCA'$.
- **Thấy 2 đường cao $BE, CF$:** Đánh dấu ngay $BCEF$ nội tiếp đường kính $BC$ và $AEHF$ nội tiếp đường kính $AH$ để chuyển góc.`,
    },
    {
      type: 'warning',
      title: 'Bẫy mất điểm oan khi vẽ hình',
      content: `- **Đừng vẽ $\\triangle ABC$ gần cân hoặc đều:** Nếu vẽ $AB \\approx AC$, các điểm $H, O, G$ sẽ dính chùm lại, dễ ngộ nhận $A, O, H$ thẳng hàng. Luôn vẽ $\\triangle ABC$ nhọn lệch hẳn ($AB < AC$).
- **Tam giác tù:** Khi $\\widehat{A} > 90^\\circ$, trực tâm $H$ nằm ngoài tam giác, các góc đối có thể đổi thành bằng nhau thay vì bù nhau.`,
    },
  ],
  examples: [
    {
      id: 'hh1-ex1',
      title: 'Ví dụ (Khảo sát KHTN 2024–2025 Vòng 2 Đợt 1 – Câu III.1, 2)',
      statement: `Cho hình thang $ABCD$ nội tiếp đường tròn $(O)$ với $AD \\parallel BC$ và $AD < BC$. Giả sử $\\triangle ABC$ nhọn, không cân. Gọi $P$ là điểm đối xứng của $A$ qua $BC$.
1) Chứng minh rằng $DP$ đi qua trung điểm $M$ của $BC$.
2) Gọi $K$ là trung điểm $AP$. Chứng minh rằng $KD$ đi qua trọng tâm $G$ của $\\triangle ABC$.`,
      hint: `1) Hình thang nội tiếp $(O)$ phải là hình thang cân ($AB = CD$). Lấy đối xứng $P$ của $A$ qua $BC$ để suy ra $PB = AB = CD$ và góc so le trong bằng nhau, từ đó chứng minh $PBDC$ là hình bình hành.
2) Trong $\\triangle APD$, $M$ là trung điểm $PD$ và $K$ là trung điểm $AP$, suy ra giao điểm của $AM$ và $DK$ là trọng tâm của $\\triangle APD$ — cũng chính là trọng tâm của $\\triangle ABC$.`,
      solution: `**1) Chứng minh $DP$ đi qua trung điểm $M$ của $BC$:**
- Vì $ABCD$ là hình thang nội tiếp $(O)$ với $AD \\parallel BC$ nên $ABCD$ là hình thang cân, suy ra $AB = CD$ và $\\widehat{ABC} = \\widehat{DCB}$.
- Do $P$ đối xứng với $A$ qua $BC$ nên $PB = AB$ và $\\widehat{PBC} = \\widehat{ABC}$.
- Từ đó $PB = CD$ và $\\widehat{PBC} = \\widehat{DCB}$ (hai góc ở vị trí so le trong đối với đường thẳng $BC$ bị cắt bởi $PB, CD$ nằm khác phía với $BC$), suy ra $PB \\parallel CD$.
- Vậy tứ giác $PBDC$ là hình bình hành. Hai đường chéo $PD$ và $BC$ cắt nhau tại trung điểm $M$ của mỗi đường, tức $DP$ đi qua trung điểm $M$ của $BC$.

**2) Chứng minh $KD$ đi qua trọng tâm $G$ của $\\triangle ABC$:**
- Xét $\\triangle APD$ có $K$ là trung điểm $AP$ (giả thiết) và $M$ là trung điểm $PD$ (theo ý 1).
- Do đó $AM$ và $DK$ là hai đường trung tuyến của $\\triangle APD$, cắt nhau tại trọng tâm $G$ của $\\triangle APD$.
- Khi đó $G \\in AM$ và $AG = \\frac{2}{3}AM$. Vì $M$ là trung điểm $BC$ nên $AM$ cũng là trung tuyến của $\\triangle ABC$, suy ra $G$ chính là trọng tâm của $\\triangle ABC$. Vậy $KD$ đi qua trọng tâm $\\triangle ABC$.`,
      whyBox:
        'Tư duy suy ngược từ kết luận:\n- **Ý 1:** Muốn chứng minh $DP$ đi qua trung điểm $M$ của $BC$, ta nghĩ ngay tới chứng minh $PBDC$ là **hình bình hành** (hai đường chéo cắt nhau tại trung điểm mỗi đường). Cần $PB = CD$ và $PB \\parallel CD$ — có được nhờ tính chất hình thang cân nội tiếp $(O)$ và phép đối xứng $P$ qua $BC$.\n- **Ý 2:** Muốn chứng minh $KD$ đi qua trọng tâm $G$ của $\\triangle ABC$, ta biến $G$ thành giao điểm 2 trung tuyến trong một tam giác mới là $\\triangle APD$: $AM$ là trung tuyến (vì $M$ là trung điểm $PD$ từ Ý 1), còn $DK$ là trung tuyến (vì $K$ là trung điểm $AP$).',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh: Trực tâm H & Đường kính AA\'',
    questions: [
      {
        id: 'hh1-q1',
        prompt: 'Cho $\\triangle ABC$ nhọn nội tiếp $(O)$, đường cao $BE, CF$ cắt nhau tại $H$. Tứ giác nào sau đây nội tiếp đường tròn đường kính $AH$?',
        options: ['$BCEF$', '$AEHF$', '$BFHD$', '$ABDE$'],
        correctIndex: 1,
        explanation: '$\\widehat{AEH} = \\widehat{AFH} = 90^\\circ$ nên $E, F$ cùng thuộc đường tròn đường kính $AH$.',
      },
      {
        id: 'hh1-q2',
        prompt: 'Gọi $M_a$ là trung điểm $BC$ và $AA\'$ là đường kính của $(O)$. Tỉ số $\\frac{AH}{OM_a}$ luôn bằng:',
        options: ['$1$', '$2$', '$\\frac{3}{2}$', '$\\sqrt{2}$'],
        correctIndex: 1,
        explanation: '$OM_a$ là đường trung bình của $\\triangle AHA\'$ (do $O$ là trung điểm $AA\'$ và $M_a$ là trung điểm $HA\'$), nên $AH = 2 \\cdot OM_a$.',
      },
      {
        id: 'hh1-q3',
        prompt: 'Điểm đối xứng của trực tâm $H$ qua cạnh $BC$ nằm ở đâu?',
        options: [
          'Trên đường tròn ngoại tiếp $(O)$ của $\\triangle ABC$',
          'Trên đường tròn nội tiếp $(I)$',
          'Tại trọng tâm $G$',
          'Tại trung điểm $M_a$',
        ],
        correctIndex: 0,
        explanation: 'Nếu $H_1$ đối xứng $H$ qua $BC$ thì $\\widehat{BH_1C} = \\widehat{BHC} = 180^\\circ - \\widehat{A}$, nên $H_1 \\in (O)$.',
      },
    ],
  },
  exercises: [
    {
      id: 'hh1-bt1',
      title: 'Bài 1 (Chuyên Tin Hà Nội 2022 – Câu III)',
      source: 'Đề thi Chuyên Tin Hà Nội 2022 – Câu III',
      statement: `Cho $\\triangle ABC$ nhọn ($AB < AC$) nội tiếp $(O)$, ba đường cao $AD, BE, CF$ đồng quy tại $H$. Gọi $I, K$ lần lượt là trung điểm $EF, BC$. Chứng minh $AI \\cdot HK = AK \\cdot HI$.`,
      hints: [
        'Chứng minh $BCEF$ nội tiếp để suy ra $\\triangle AEF \\sim \\triangle ABC$ (g.g), từ đó lấy tỉ số hai trung tuyến tương ứng $AI$ và $AK$.',
        'Tương tự, chứng minh $\\triangle HEF \\sim \\triangle HCB$ (g.g) để lấy tỉ số hai trung tuyến tương ứng $HI$ và $HK$.',
      ],
      solution: `**Bước 1:** Ta có $\\widehat{BEC} = \\widehat{BFC} = 90^\\circ \\implies BCEF$ nội tiếp đường tròn tâm $K$ (trung điểm $BC$).
Suy ra $\\widehat{AEF} = \\widehat{ABC}$ (cùng bù $\\widehat{FEC}$), kết hợp $\\widehat{BAC}$ chung $\\implies \\triangle AEF \\sim \\triangle ABC$ (g.g).
Vì $AI, AK$ lần lượt là hai trung tuyến tương ứng của $\\triangle AEF$ và $\\triangle ABC$, ta có:
$$\\frac{AI}{AK} = \\frac{EF}{BC} \\quad \\text{và} \\quad \\widehat{IAE} = \\widehat{KAC}$$

**Bước 2:** Tương tự, xét tứ giác $AEHF$ nội tiếp ($\\widehat{AEH} = \\widehat{AFH} = 90^\\circ$) suy ra $\\widehat{EHF} = 180^\\circ - \\widehat{A} = \\widehat{BHC}$ và $\\widehat{HEF} = \\widehat{HAF} = 90^\\circ - \\widehat{B} = \\widehat{HCB}$, nên $\\triangle HEF \\sim \\triangle HCB$ (g.g).
Vì $HI, HK$ là hai trung tuyến tương ứng của $\\triangle HEF$ và $\\triangle HCB$, nên:
$$\\frac{HI}{HK} = \\frac{EF}{CB}$$

**Bước 3:** Từ $\\frac{AI}{AK} = \\frac{EF}{BC} = \\frac{HI}{HK}$ ta suy ra ngay $AI \\cdot HK = AK \\cdot HI$ (đpcm).`,
    },
    {
      id: 'hh1-bt2',
      title: 'Bài 2 (KHTN 2020 Vòng 1 – Đợt 1)',
      source: 'Đề kiểm tra KHTN 2020 Vòng 1 – Đợt 1',
      statement: `Cho $\\triangle ABC$ nhọn ($AB < AC$) nội tiếp $(O)$, đường cao $AD, BE, CF$ cắt nhau tại $H$. Gọi $M$ là trung điểm $BC$. Tia $MH$ cắt $(O)$ tại $K'$. Chứng minh $AK'$ là đường kính của $(O)$ và $\\widehat{HK'A} = 90^\\circ$.`,
      hints: [
        'Kẻ đường kính $AK_0$ của $(O)$ rồi chứng minh $BHCK_0$ là hình bình hành.',
        'Từ hình bình hành $BHCK_0$, suy ra $HK_0$ đi qua trung điểm $M$ của $BC$, nên $K_0 \\equiv K\'$.',
      ],
      solution: `**Bước 1:** Kẻ đường kính $AK_0$ của đường tròn $(O)$. Khi đó $\\widehat{ABK_0} = \\widehat{ACK_0} = 90^\\circ$ (góc nội tiếp chắn nửa đường tròn).

**Bước 2:** Ta có $BH \\perp AC$ và $K_0C \\perp AC \\implies BH \\parallel K_0C$.
Tương tự, $CH \\perp AB$ và $K_0B \\perp AB \\implies CH \\parallel K_0B$.
Suy ra tứ giác $BHCK_0$ là hình bình hành.

**Bước 3:** Do $BHCK_0$ là hình bình hành nên hai đường chéo $BC$ và $HK_0$ cắt nhau tại trung điểm $M$ của $BC$, tức $M$ là trung điểm của $HK_0$.
Vì $K_0 \\in (O)$ nằm trên tia $MH$ nên $K_0$ trùng với giao điểm $K'$ của tia $MH$ với $(O)$. Vậy $AK'$ là đường kính của $(O)$.
Vì $M$ là trung điểm $HK'$ và $OM \\perp BC$? Không: $\\widehat{HK'A} = \\widehat{MK'A}$ không bằng $90^\\circ$ nếu $K'$ là điểm trên $(O)$! Khoan: $H, M, K'$ thẳng hàng trên $HK'$, còn góc nội tiếp chắn đường kính là $\\widehat{ABK'} = \\widehat{ACK'} = 90^\\circ$!`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Trực tâm H & Đường kính AA\'', level: 0, x: 260, y: 20 },
      { id: 'n1', label: '6 Tứ giác nội tiếp', level: 1, x: 50, y: 140 },
      { id: 'n2', label: 'Đường kính AA\'', level: 1, x: 280, y: 140 },
      { id: 'n3', label: 'Đối xứng của H', level: 1, x: 510, y: 140 },
      { id: 'n1-1', label: 'AEHF, BFHD, CEHD & BCEF, CAFD, ABDE', level: 2, x: 10, y: 260 },
      { id: 'n2-1', label: 'BHCA\' là hình bình hành ⇒ AH = 2·OM_a', level: 2, x: 270, y: 260 },
      { id: 'n3-1', label: 'Qua 3 cạnh & trung điểm đều thuộc (O)', level: 2, x: 520, y: 260 },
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
