export default {
  id: 'hh-2',
  title: 'Đường tròn 9 điểm Euler & Đường thẳng Euler',
  part: 3,
  subject: 'Hình học phẳng',
  level: 'Nền tảng',
  examWeight: '1.5 – 2.0 điểm (Câu 3a–3b Vòng 1 & Vòng 2)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  labId: 'hh-1',
  geometryPresetId: 'hh-1',
  labPrompt: 'Bật lớp Đường tròn 9 điểm Euler ($N_9$) và Đường thẳng Euler để thấy 9 điểm đặc biệt cùng nằm trên $(N_9; R/2)$ và $O, G, N_9, H$ thẳng hàng.',
  summary30s: {
    examTarget: 'Câu 3a–3b Vòng 1 hoặc Vòng 2 Chuyên KHTN (1.5 – 2.0 điểm)',
    coreIdea: 'Đường tròn 9 điểm có tâm $N_9$ là trung điểm $OH$, bán kính $\\frac{R}{2}$, đi qua $3$ chân đường cao, $3$ trung điểm cạnh và $3$ trung điểm $HA, HB, HC$; đồng thời $O, G, N_9, H$ thẳng hàng với $HG = 2GO$.',
  },
  symbolGlossary: [
    {
      symbol: 'Đường tròn 9 điểm Euler $(N_9)$',
      meaning: 'Đường tròn đi qua 9 điểm: 3 chân đường cao ($D, E, F$), 3 trung điểm cạnh ($M_a, M_b, M_c$) và 3 trung điểm $HA, HB, HC$ ($K_a, K_b, K_c$).',
      example: 'Trong $\\triangle ABC$ có bán kính ngoại tiếp $R = 6$, bán kính đường tròn Euler là $R_9 = \\frac{6}{2} = 3$.',
    },
    {
      symbol: 'Đường thẳng Euler',
      meaning: 'Đường thẳng đi qua trực tâm $H$, trọng tâm $G$, tâm Euler $N_9$ và tâm ngoại tiếp $O$ (với $HG = 2GO$).',
      example: 'Nếu $OG = 2\\text{ cm}$ thì $HG = 4\\text{ cm}$ và $OH = 6\\text{ cm}$.',
    },
  ],
  drawingRules: [
    'Vẽ $\\triangle ABC$ nhọn lệch hẳn ($AB < AC$) để đường thẳng Euler $O-G-N_9-H$ hiện rõ độ dài khác nhau, không bị trùng vào đường cao $AD$.',
    'Khi vẽ đường tròn Euler, lấy trung điểm $N_9$ của $OH$ làm tâm rồi quay bán kính $N_9D$ (hoặc $N_9M_a$) để kiểm tra đi qua đủ 9 điểm.',
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Chứng minh $O, G, H$ thẳng hàng và $HG = 2GO$',
    statement: 'Cho $\\triangle ABC$ nhọn có trực tâm $H$, trọng tâm $G$, tâm ngoại tiếp $O$, trung điểm $M_a$ của $BC$. Chứng minh $O, G, H$ thẳng hàng và $HG = 2GO$.',
    steps: [
      'Từ bài `hh-1`, ta có $AH = 2 \\cdot OM_a$ và $AH \\parallel OM_a$ (cùng vuông góc $BC$).',
      'Xét $\\triangle AHG$ và $\\triangle M_aOG$ (với $G$ là giao của $AM_a$ và $OH$? Gọi $G\' = AM_a \\cap OH$):',
      'Do $AH \\parallel OM_a$ nên $\\triangle AG\'H \\sim \\triangle M_aG\'O$ (g.g), suy ra $\\frac{G\'A}{G\'M_a} = \\frac{G\'H}{G\'O} = \\frac{AH}{OM_a} = 2$.',
      'Vì $G\'$ nằm trên trung tuyến $AM_a$ thỏa $G\'A = 2G\'M_a$ nên $G\' \\equiv G$, vậy $O, G, H$ thẳng hàng và $HG = 2GO$.',
    ],
  },
  mustProveBox: [
    'Trong bài thi KHTN, không được mặc nhiên gọi tên "Định lý đường tròn 9 điểm Euler" để kết luận 6 hoặc 9 điểm đồng viên; hãy chứng minh $M_a K_a$ là đường kính của $(D E F)$ bằng tam giác vuông $\\widehat{M_a D K_a} = 90^\\circ$ và $N_9$ là trung điểm $M_a K_a$.',
    'Nếu cần dùng $O, G, H$ thẳng hàng, chứng minh nhanh trong 4 dòng như Ví dụ Khởi động.',
  ],
  mistakeCompare: [
    {
      wrong: 'Viết "Theo đường tròn Euler, 4 điểm $D, E, M_a, K_a$ cùng thuộc một đường tròn" mà không chứng minh.',
      right: 'Chứng minh đường trung bình $M_a M_b \\parallel AB$ và $M_b K_a \\parallel CH \\perp AB \\implies \\widehat{M_a M_b K_a} = 90^\\circ$ để chỉ rõ $M_a K_a$ là đường kính.',
    },
    {
      wrong: 'Quên chứng minh $M, N$ nằm về hai phía của đoạn $EF$ khi lấy giao điểm $CM \\perp CA$ với $EF$.',
      right: 'Chỉ rõ $\\widehat{AEF} < 90^\\circ$ (tam giác $AEF$ cân tại $A$) nên góc kề bù $> 90^\\circ$, suy ra vị trí $E$ nằm giữa $M, F$.',
    },
  ],
  geogebraCommands: [
    'A = (1, 4), B = (0, 0), C = (5, 0), t1 = Polygon(A, B, C)',
    'O = TriangleCenter(A, B, C, 3), H = TriangleCenter(A, B, C, 4)',
    'G = TriangleCenter(A, B, C, 2), N = TriangleCenter(A, B, C, 5)',
    'D = Intersect(PerpendicularLine(A, Line(B, C)), Line(B, C))',
    'E = Intersect(PerpendicularLine(B, Line(C, A)), Line(C, A))',
    'F = Intersect(PerpendicularLine(C, Line(A, B)), Line(A, B))',
    'cEuler = Circle(D, E, F)',
  ],
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào định lý',
      content: `- Hãy tưởng tượng đường tròn ngoại tiếp $(O; R)$ giống như một chiếc bánh xe lớn. Nếu bạn thu nhỏ toàn bộ hình vẽ quanh điểm $H$ đi đúng một nửa (tỉ số $\\frac{1}{2}$), thì bán kính thu nhỏ lại còn $\\frac{R}{2}$, tâm $O$ bị kéo về trung điểm $N_9$ của $OH$, còn $3$ đỉnh $A, B, C$ thu về trung điểm $P_a, P_b, P_c$ của $HA, HB, HC$ — và kỳ diệu là chiếc bánh xe nhỏ này đi qua trọn vẹn **9 điểm đặc biệt** của tam giác!`,
    },
    {
      type: 'theorem',
      title: 'Định lý Đường tròn 9 điểm & Đường thẳng Euler',
      content: `Cho $\\triangle ABC$ nhọn nội tiếp $(O; R)$, trực tâm $H$, trọng tâm $G$, $N_9$ là trung điểm $OH$.
- **9 điểm cùng thuộc đường tròn tâm $N_9$, bán kính $R_9 = \\frac{R}{2}$:**
  1. $3$ chân đường cao: $D, E, F$.
  2. $3$ trung điểm cạnh: $M_a, M_b, M_c$.
  3. $3$ trung điểm các đoạn nối đỉnh với trực tâm: $P_a, P_b, P_c$ (trung điểm $HA, HB, HC$).
- **Đường thẳng Euler:** $O, G, N_9, H$ thẳng hàng theo thứ tự đó với $HG = 2GO$ và $N_9O = N_9H$.
- **Phương tích trực tâm:** $HA \\cdot HD = HB \\cdot HE = HC \\cdot HF = \\frac{1}{2}\\left(R^2 - OH^2\\right)$.`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy bài toán yêu cầu chứng minh trung điểm cạnh và chân đường cao cùng thuộc một đường tròn (hoặc đường kính là đoạn nối trung điểm $M_a P_a$):** Ghép ngay hình bình hành $OM_a P_a A$ và $OM_a P_a H$ để chứng minh $M_a P_a = R$ và đi qua trung điểm $N_9$ của $OH$.
- **Thấy hai đường thẳng vuông góc với hai cạnh của một tam giác cân ($AE = AF$, $CM \\perp CA$, $BN \\perp BA$):** Chuyển ngay sang góc nhọn phụ nhau trong hai tam giác vuông để tạo tam giác cân mới.`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Quên chứng minh $O, G, H$ thẳng hàng:** Khi đề bài chưa cho phép dùng sẵn đường thẳng Euler, hãy chứng minh nhanh trong 4 dòng bằng đường kính $AA'$ ($H, M_a, A'$ thẳng hàng) và trọng tâm $G$ trên trung tuyến $AM_a$.`,
    },
  ],
  examples: [
    {
      id: 'hh2-ex1',
      title: 'Ví dụ (Đề chính thức Chuyên KHTN 2025 Vòng 1 – Câu 3a)',
      statement: `Cho $\\triangle ABC$ nhọn, không cân. Trên các cạnh $CA, AB$ lần lượt lấy các điểm $E, F$ (không trùng các đỉnh tam giác) sao cho $AE = AF$. Trên đường thẳng $EF$ lấy các điểm $M, N$ sao cho $CM \\perp CA$, $BN \\perp BA$. Gọi $K$ là giao điểm của $BN$ và $CM$. Chứng minh rằng $KM = KN$.`,
      hint: `$\\triangle AEF$ cân tại $A$ nên $\\widehat{AEF} = \\widehat{AFE}$. Xét hai tam giác vuông $\\triangle CEM$ (vuông tại $C$) và $\\triangle BFN$ (vuông tại $B$) để tính hai góc nhọn $\\widehat{CME}$ và $\\widehat{BNF}$.`,
      solution: `- Vì $AE = AF$ nên $\\triangle AEF$ cân tại $A$, suy ra $\\widehat{AEF} = \\widehat{AFE}$.
- Do $\\widehat{AEF} < 90^\\circ$ và $\\widehat{AFE} < 90^\\circ$, hai đường vuông góc $CM \\perp CA$ tại $C$ và $BN \\perp BA$ tại $B$ cắt đường thẳng $EF$ tại $M, N$ nằm về hai phía đối nhau ngoài đoạn $EF$ (tức $E$ nằm giữa $M, F$ và $F$ nằm giữa $E, N$).
- Trong hai tam giác vuông $\\triangle CEM$ (vuông tại $C$) và $\\triangle BFN$ (vuông tại $B$), ta có:
$$\\widehat{CME} = 90^\\circ - \\widehat{CEM} = 90^\\circ - \\widehat{AEF}, \\qquad \\widehat{BNF} = 90^\\circ - \\widehat{BFN} = 90^\\circ - \\widehat{AFE}$$
- Vì $\\widehat{AEF} = \\widehat{AFE}$ nên $\\widehat{CME} = \\widehat{BNF}$, hay $\\widehat{KMN} = \\widehat{KNM}$.
- Do đó $\\triangle KMN$ cân tại $K$, suy ra $KM = KN$.`,
      whyBox:
        'Tư duy suy ngược từ kết luận:\n- Muốn chứng minh $KM = KN$ trong $\\triangle KMN$, ta cần $\\widehat{KMN} = \\widehat{KNM}$.\n- Hai góc này lần lượt là góc nhọn trong hai tam giác vuông $\\triangle CEM$ (tại $C$) và $\\triangle BFN$ (tại $B$), nên chúng phụ với $\\widehat{CEM} = \\widehat{AEF}$ và $\\widehat{BFN} = \\widehat{AFE}$.\n- Mà $\\triangle AEF$ cân tại $A$ ($AE = AF$) nên $\\widehat{AEF} = \\widehat{AFE}$ — bài toán tự khớp!',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh: Đường tròn 9 điểm & Đường thẳng Euler',
    questions: [
      {
        id: 'hh2-q1',
        prompt: 'Tâm $N_9$ của đường tròn 9 điểm Euler nằm ở vị trí nào trên đường thẳng Euler?',
        options: [
          'Trùng với trọng tâm $G$',
          'Trung điểm của đoạn thẳng $OH$',
          'Trung điểm của đoạn thẳng $OG$',
          'Trung điểm của đoạn thẳng $GH$',
        ],
        correctIndex: 1,
        explanation: 'Tâm đường tròn 9 điểm $N_9$ là trung điểm của $OH$, bán kính $R_9 = \\frac{R}{2}$.',
      },
      {
        id: 'hh2-q2',
        prompt: 'Nếu biết $OH = 12\\text{ cm}$, độ dài đoạn thẳng $HG$ (từ trực tâm đến trọng tâm) bằng:',
        options: ['$4\\text{ cm}$', '$6\\text{ cm}$', '$8\\text{ cm}$', '$9\\text{ cm}$'],
        correctIndex: 2,
        explanation: 'Vì $HG = 2GO$ và $G$ nằm giữa $O, H$ nên $HG = \\frac{2}{3}OH = 8\\text{ cm}$.',
      },
      {
        id: 'hh2-q3',
        prompt: 'Nhóm điểm nào sau đây KHÔNG thuộc đường tròn 9 điểm Euler của $\\triangle ABC$?',
        options: [
          '3 chân đường cao $D, E, F$',
          '3 trung điểm cạnh $M_a, M_b, M_c$',
          '3 trung điểm các đoạn $HA, HB, HC$',
          '3 chân đường phân giác trong',
        ],
        correctIndex: 3,
        explanation: 'Đường tròn 9 điểm đi qua 3 chân đường cao, 3 trung điểm cạnh và 3 trung điểm $HA, HB, HC$ (không đi qua chân phân giác nói chung).',
      },
    ],
  },
  exercises: [
    {
      id: 'hh2-bt1',
      title: 'Bài 1 (KHTN 2021 Vòng 2 – Câu III.1)',
      source: 'Đề thi Chuyên KHTN 2021 Vòng 2 – Câu III.1',
      statement: `Cho hình thoi $ABCD$ ($\\widehat{BAD} < 90^\\circ$) có đường tròn nội tiếp $(O)$. Các điểm $M \\in CB, N \\in CD$ sao cho $MN$ tiếp xúc $(O)$ tại $P$, $\\triangle CMN$ nhọn, không cân. $MN$ cắt $AB, AD$ tại $E, F$. Gọi $K, L$ là trực tâm $\\triangle BME, \\triangle DNF$. Chứng minh $OP$ đi qua trung điểm $I$ của $KL$.`,
      hints: [
        'Vì $OP \\perp EF$, $BK \\perp EF$ và $DL \\perp EF$ nên $BK \\parallel OP \\parallel DL$.',
        'Chứng minh $O$ là trung điểm $BD$ (tâm hình thoi), nên hình chiếu của $K, O, L$ lên một đường thẳng hoặc theo định lý Thalès cho hình thang $BKLD$, đường thẳng qua $O$ song song $BK, DL$ đi qua trung điểm $I$ của $KL$.',
      ],
      solution: `**Bước 1:** Vì $(O)$ nội tiếp hình thoi $ABCD$ nên $O$ là giao điểm hai đường chéo $AC$ và $BD$, suy ra $O$ là trung điểm của $BD$.

**Bước 2:** Do $MN$ (tức $EF$) tiếp xúc với $(O)$ tại $P$ nên $OP \\perp EF$.
Mặt khác, $K$ là trực tâm $\\triangle BME$ nên $BK \\perp ME$ (tức $BK \\perp EF$); $L$ là trực tâm $\\triangle DNF$ nên $DL \\perp NF$ (tức $DL \\perp EF$).
Suy ra ba đường thẳng $BK, OP, DL$ cùng vuông góc với $EF$, nên $BK \\parallel OP \\parallel DL$.

**Bước 3:** Nếu $K \\equiv L$ thì hiển nhiên. Xét $BKLD$ là hình thang (hoặc tứ giác có $BK \\parallel DL$, kể cả trường hợp $B, K, L, D$ thẳng hàng thì $O$ trùng hình chiếu). Đường thẳng qua trung điểm $O$ của cạnh bên $BD$ và song song với hai đáy $BK, DL$ chính là đường trung bình của hình thang $BKLD$, do đó $OP$ đi qua trung điểm $I$ của cạnh bên còn lại $KL$.`,
    },
    {
      id: 'hh2-bt2',
      title: 'Bài 2 (Chứng minh 6 điểm thuộc đường tròn Euler)',
      source: 'Bài tập chuẩn nền tảng KHTN',
      statement: `Cho $\\triangle ABC$ nhọn ($AB < AC$), các đường cao $AD, BE, CF$ cắt nhau tại $H$. Gọi $M_a, M_b, M_c$ là trung điểm $BC, CA, AB$ và $K_a$ là trung điểm $HA$. Chứng minh $M_a, M_b, M_c, K_a, D$ cùng nằm trên một đường tròn.`,
      hints: [
        'Chứng minh $M_a M_b K_a M_c$ là hình chữ nhật nhờ các đường trung bình của $\\triangle ABC$ và $\\triangle HAB, \\triangle HAC$.',
        'Chỉ ra $M_a K_a$ là đường kính và $\\widehat{M_a D K_a} = 90^\\circ$ để kết luận $D$ cùng thuộc đường tròn đường kính $M_a K_a$.',
      ],
      solution: `**Bước 1:** Trong $\\triangle ABC$, $M_c M_b$ là đường trung bình nên $M_c M_b \\parallel BC$.
Trong $\\triangle ABH$, $M_c K_a$ là đường trung bình nên $M_c K_a \\parallel BH$, mà $BH \\perp AC$ và $M_a M_b \\parallel AB$...
Cụ thể hơn:
- $M_c M_a$ là đường trung bình $\\triangle ABC \\implies M_c M_a \\parallel AC$.
- $M_c K_a$ là đường trung bình $\\triangle ABH \\implies M_c K_a \\parallel BH$.
Vì $BH \\perp AC$ nên $M_c K_a \\perp M_c M_a$, tức $\\widehat{K_a M_c M_a} = 90^\\circ$.

**Bước 2:** Chứng minh hoàn toàn tương tự với $\\triangle ACH$: $M_b M_a \\parallel AB$ và $M_b K_a \\parallel CH \\perp AB \\implies \\widehat{K_a M_b M_a} = 90^\\circ$.
Suy ra $M_b, M_c$ cùng thuộc đường tròn đường kính $M_a K_a$.

**Bước 3:** Vì $AD \\perp BC$ nên $\\widehat{K_a D M_a} = 90^\\circ$, suy ra $D$ cũng nằm trên đường tròn đường kính $M_a K_a$. Vậy $5$ điểm $M_a, M_b, M_c, K_a, D$ cùng thuộc một đường tròn.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Đường tròn 9 điểm & Đường thẳng Euler', level: 0, x: 260, y: 20 },
      { id: 'n1', label: '9 điểm thuộc (N₉; R/2)', level: 1, x: 60, y: 140 },
      { id: 'n2', label: 'Đường thẳng Euler', level: 1, x: 450, y: 140 },
      { id: 'n1-1', label: 'Chân cao D, E, F', level: 2, x: 10, y: 260 },
      { id: 'n1-2', label: 'Trung điểm cạnh & trung điểm HA, HB, HC', level: 2, x: 200, y: 260 },
      { id: 'n2-1', label: 'O, G, N₉, H thẳng hàng; HG = 2GO', level: 2, x: 460, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'n1', target: 'n1-1' },
      { id: 'e4', source: 'n1', target: 'n1-2' },
      { id: 'e5', source: 'n2', target: 'n2-1' },
    ],
  },
};
