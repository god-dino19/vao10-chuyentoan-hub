export default {
  id: 'hh-11b',
  title: 'Định lý & Bất đẳng thức Ptolemy (Ứng dụng Câu 3b–3c)',
  part: 3,
  subject: 'Hình học phẳng',
  level: 'Phân loại 8–10',
  examWeight: '1.5 – 2.0 điểm (Câu 3b–3c Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  labId: 'hh-8-symmedian',
  geometryPresetId: 'hh-8-symmedian',
  labPrompt: 'Quan sát mô hình hình học và kiểm nghiệm mối liên hệ tích các cạnh đối với tích hai đường chéo của tứ giác nội tiếp.',
  geogebraCommands: [
    'O = (0, 0), cO = Circle(O, 3)',
    'A = (-2.4, 1.8), B = (-2.6, -1.5), C = (2.1, -2.14), D = (2.7, 1.3)',
    'Polygon(A, B, C, D)',
    'Segment(A, C), Segment(B, D)',
  ],
  summary30s: {
    examTarget: 'Câu 3b–3c Vòng 1 hoặc Vòng 2 Chuyên KHTN (1.5 – 2.0 điểm)',
    coreIdea: 'Với mọi tứ giác lồi $ABCD$, tổng hai tích cạnh đối luôn $\\ge$ tích hai đường chéo ($AB \\cdot CD + AD \\cdot BC \\ge AC \\cdot BD$), và dấu bằng xảy ra khi và chỉ khi $ABCD$ nội tiếp.',
  },
  symbolGlossary: [
    {
      symbol: 'Định lý Ptolemy',
      meaning: 'Trong tứ giác nội tiếp $ABCD$ (theo đúng vòng đỉnh), tích hai đường chéo bằng tổng các tích hai cạnh đối: $AC \\cdot BD = AB \\cdot CD + AD \\cdot BC$.',
      example: 'Với hình chữ nhật có hai cạnh $3, 4$ và đường chéo $5$: $3\\cdot 3 + 4\\cdot 4 = 5\\cdot 5$ (chính là Pythagore!).',
    },
    {
      symbol: 'Bất đẳng thức Ptolemy',
      meaning: 'Với tứ giác lồi $ABCD$ bất kỳ (chưa chắc nội tiếp): $AB \\cdot CD + AD \\cdot BC \\ge AC \\cdot BD$.',
      example: 'Nếu tứ giác $ABDC$ có $\\triangle ABC$ đều thì $BD + CD \\ge AD$ (dấu bằng khi $D$ thuộc cung nhỏ $BC$).',
    },
  ],
  drawingRules: [
    'Khi vẽ tứ giác lồi $ABCD$ để chứng minh BĐT Ptolemy, vẽ $ABCD$ lệch hẳn khỏi đường tròn sao cho điểm phụ $E$ nằm ngoài đoạn $BD$ (thấy rõ $BE + ED > BD$).',
    'Luôn kiểm tra đúng thứ tự vòng đỉnh $A - B - C - D$: hai đường chéo là $AC$ và $BD$, hai cặp cạnh đối là $(AB, CD)$ và $(AD, BC)$.',
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Hình chữ nhật — Ptolemy biến thành Pythagore',
    statement: 'Cho hình chữ nhật $ABCD$ có $AB = CD = a,\\; AD = BC = b$ và hai đường chéo $AC = BD = d$. Kiểm tra Định lý Ptolemy cho $ABCD$.',
    steps: [
      'Vì hình chữ nhật $ABCD$ có $\\widehat{A} = \\widehat{C} = 90^\\circ$ nên $ABCD$ là tứ giác nội tiếp đường tròn đường kính $BD$.',
      'Áp dụng định lý Ptolemy cho $ABCD$: $AB \\cdot CD + AD \\cdot BC = AC \\cdot BD$.',
      'Thay độ dài các cạnh: $a \\cdot a + b \\cdot b = d \\cdot d \\iff a^2 + b^2 = d^2$ (chính là định lý Pythagore quen thuộc!).',
    ],
  },
  mustProveBox: [
    'Định lý và Bất đẳng thức Ptolemy KHÔNG nằm trong SGK THCS — khi dùng trong phòng thi Chuyên KHTN, BẮT BUỘC phải viết lại chứng minh phụ 5 dòng sau:',
    'Chứng minh Định lý Ptolemy (khi $ABCD$ nội tiếp): Trên đường chéo $BD$, lấy điểm $K$ sao cho $\\widehat{BAK} = \\widehat{CAD}$. Ta có $\\triangle ABK \\sim \\triangle ACD$ (g.g, vì $\\widehat{ABK} = \\widehat{ACD}$) $\\implies AB \\cdot CD = AC \\cdot BK$; và $\\triangle ADK \\sim \\triangle ACB$ (g.g, vì $\\widehat{DAK} = \\widehat{CAB}$ và $\\widehat{ADK} = \\widehat{ACB}$) $\\implies AD \\cdot BC = AC \\cdot DK$. Cộng lại: $AB \\cdot CD + AD \\cdot BC = AC(BK + DK) = AC \\cdot BD$.',
  ],
  mistakeCompare: [
    {
      wrong: 'Viết thẳng "Theo định lý Ptolemy, $AB\\cdot CD + AD\\cdot BC = AC\\cdot BD$" mà không chứng minh lại.',
      right: 'Dựng điểm $K \\in BD$ thỏa $\\widehat{BAK} = \\widehat{CAD}$ rồi chứng minh 5 dòng qua 2 cặp tam giác đồng dạng.',
    },
    {
      wrong: 'Áp dụng cho tứ giác $ABDC$ nhưng lại viết nhầm thứ tự đỉnh thành $AB \\cdot CD + AD \\cdot BC = AC \\cdot BD$.',
      right: 'Đọc đúng vòng đỉnh $A - B - D - C$: đường chéo là $AD$ và $BC$, nên tích đường chéo là $AD \\cdot BC$, suy ra $AB \\cdot CD + AC \\cdot BD \\ge AD \\cdot BC$.',
    },
  ],
  callouts: [
    {
      type: 'intuition',
      title: '1. Trực giác cốt lõi',
      content:
        'Bất đẳng thức Ptolemy là "bất đẳng thức tam giác" phiên bản $4$ đỉnh: nó biến đường gấp khúc $B - E - D$ thành $BE + ED \\ge BD$, và chỉ đạt dấu bằng khi điểm phụ $E$ rơi đúng lên đoạn thẳng $BD$ — điều chỉ xảy ra khi $4$ đỉnh $A, B, C, D$ ngồi chung trên một đường tròn.',
    },
    {
      type: 'mindset',
      title: '2. Dấu hiệu nhận diện',
      content:
        '- **Thấy hệ thức dạng $MA + MB = MC$ hoặc $MA \\cdot a + MB \\cdot b = MC \\cdot c$ với $M$ nằm trên cung tròn ngoại tiếp $\\triangle ABC$:** Chứng minh ngay bằng Định lý Ptolemy cho tứ giác nội tiếp $AMBC$!',
    },
  ],
  examples: [
    {
      id: 'hh11b-ex1',
      title: 'Ví dụ 1 (Chứng minh đầy đủ Bất đẳng thức Ptolemy & Áp dụng)',
      statement: `Cho tứ giác lồi $ABCD$. Chứng minh $AB \\cdot CD + AD \\cdot BC \\ge AC \\cdot BD$.
Áp dụng: Cho $\\triangle ABC$ đều nội tiếp $(O)$ và điểm $D$ bất kỳ nằm trên cung nhỏ $BC$. Chứng minh $AD = BD + CD$.`,
      hint: 'Trên nửa mặt phẳng bờ $AB$ chứa $C$, dựng điểm $E$ sao cho $\\widehat{BAE} = \\widehat{CAD}$ và $\\widehat{ABE} = \\widehat{ACD}$ để tạo hai cặp tam giác đồng dạng $\\triangle ABE \\sim \\triangle ACD$ và $\\triangle AED \\sim \\triangle ABC$.',
      solution:
        '**Chứng minh BĐT Ptolemy:**\n' +
        'Vì tia $AC$ nằm trong $\\widehat{BAD}$ nên $\\widehat{BAC} < \\widehat{BAD}$. Trên nửa mặt phẳng bờ $AB$ chứa $C$, dựng điểm $E$ sao cho $\\widehat{BAE} = \\widehat{CAD}$ và $\\widehat{ABE} = \\widehat{ACD}$.\n' +
        '1. Xét $\\triangle ABE$ và $\\triangle ACD$ có $\\widehat{BAE} = \\widehat{CAD}$ và $\\widehat{ABE} = \\widehat{ACD}$, suy ra $\\triangle ABE \\sim \\triangle ACD$ (g.g), kéo theo:\n' +
        '$$\\frac{BE}{CD} = \\frac{AB}{AC} \\implies AB \\cdot CD = AC \\cdot BE, \\quad \\text{và} \\quad \\frac{AE}{AD} = \\frac{AB}{AC}.$$\n' +
        '2. Cộng thêm $\\widehat{EAC}$ vào hai vế của $\\widehat{BAE} = \\widehat{CAD}$ được $\\widehat{BAC} = \\widehat{EAD}$. Kết hợp $\\frac{AE}{AD} = \\frac{AB}{AC}$ thu được $\\triangle AED \\sim \\triangle ABC$ (c.g.c), suy ra:\n' +
        '$$\\frac{ED}{BC} = \\frac{AD}{AC} \\implies AD \\cdot BC = AC \\cdot ED.$$\n' +
        '3. Cộng hai đẳng thức theo vế: $AB \\cdot CD + AD \\cdot BC = AC(BE + ED) \\ge AC \\cdot BD$ (bất đẳng thức tam giác cho $\\triangle BED$).\n' +
        'Dấu bằng xảy ra $\\iff E$ nằm trên đoạn $BD \\iff \\widehat{ABD} = \\widehat{ABE} = \\widehat{ACD} \\iff ABCD$ nội tiếp.\n\n' +
        '**Áp dụng:** Vì $D$ thuộc cung nhỏ $BC$ của $(O)$ nên tứ giác lồi $ABDC$ nội tiếp. Áp dụng phần chứng minh trên với dấu bằng (lưu ý thứ tự đỉnh $A - B - D - C$): $AB \\cdot CD + AC \\cdot BD = AD \\cdot BC$. Chia hai vế cho $AB = AC = BC > 0$, ta được $CD + BD = AD$.',
      whyBox:
        'Tại sao trong chứng minh BĐT Ptolemy lại dựng điểm $E$ thỏa $\\widehat{BAE} = \\widehat{CAD}$ và $\\widehat{ABE} = \\widehat{ACD}$? Vì ta muốn biến hai tích $AB \\cdot CD$ và $AD \\cdot BC$ thành $AC \\cdot BE$ và $AC \\cdot ED$ (có nhân tử chung $AC$) để gom thành $AC(BE + ED) \\ge AC \\cdot BD$! Muốn vậy, phải tạo $\\triangle ABE \\sim \\triangle ACD$ (cho tỉ số $AB/AC = BE/CD$), và góc xen giữa $\\widehat{BAE} = \\widehat{CAD}$ tự động kích hoạt luôn cặp $\\triangle AED \\sim \\triangle ABC$!',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh: Định lý & Bất đẳng thức Ptolemy',
    questions: [
      {
        id: 'hh11b-q1',
        prompt: 'Cho tứ giác nội tiếp $MNPQ$ (theo đúng vòng đỉnh). Đẳng thức Ptolemy đúng là:',
        options: [
          '$MN \\cdot PQ + MQ \\cdot NP = MP \\cdot NQ$',
          '$MN \\cdot NQ + MP \\cdot PQ = MQ \\cdot NP$',
          '$MP \\cdot NQ = MN \\cdot NP + PQ \\cdot QM$',
          '$MN \\cdot PQ = MP \\cdot NQ$',
        ],
        correctIndex: 0,
        explanation: 'Hai đường chéo là $MP$ và $NQ$; hai cặp cạnh đối là $(MN, PQ)$ và $(MQ, NP)$.',
      },
      {
        id: 'hh11b-q2',
        prompt: 'Để chứng minh Định lý Ptolemy cho tứ giác nội tiếp $ABCD$ trong phòng thi (không dựng điểm $E$ ngoài $BD$), ta lấy điểm $K$ trên đoạn $BD$ sao cho:',
        options: [
          '$K$ là trung điểm $BD$',
          '$\\widehat{BAK} = \\widehat{CAD}$',
          '$AK \\perp BD$',
          '$AK = AC$',
        ],
        correctIndex: 1,
        explanation: 'Lấy $K \\in BD$ sao cho $\\widehat{BAK} = \\widehat{CAD}$ tạo ngay $\\triangle ABK \\sim \\triangle ACD$ và $\\triangle ADK \\sim \\triangle ACB$.',
      },
      {
        id: 'hh11b-q3',
        prompt: 'Cho $\\triangle ABC$ vuông cân tại $A$ ($AB = AC = a,\\; BC = a\\sqrt{2}$) nội tiếp $(O)$ và $M$ thuộc cung nhỏ $BC$. Tỉ số $\\frac{MB + MC}{MA}$ luôn bằng:',
        options: ['$1$', '$\\sqrt{2}$', '$2$', '$\\frac{\\sqrt{2}}{2}$'],
        correctIndex: 1,
        explanation: 'Theo Ptolemy cho $ABMC$ nội tiếp: $AB \\cdot MC + AC \\cdot MB = AM \\cdot BC \\implies a(MB + MC) = a\\sqrt{2}\\cdot MA \\implies \\frac{MB + MC}{MA} = \\sqrt{2}$.',
      },
    ],
  },
  exercises: [
    {
      id: 'hh11b-bt1',
      title: 'Bài 1 (Ứng dụng Ptolemy cho tam giác cân nội tiếp)',
      source: 'Đề luyện thi Chuyên KHTN',
      statement: `Cho $\\triangle ABC$ cân tại $A$ ($AB = AC = 5,\\; BC = 6$) nội tiếp đường tròn $(O)$. Điểm $M$ di động trên cung nhỏ $BC$. Chứng minh $\\frac{MB + MC}{MA} = \\frac{6}{5}$ (trình bày đầy đủ cả bước chứng minh phụ Ptolemy).`,
      hints: [
        'Trên đoạn $AM$, dựng điểm $K$ sao cho $\\widehat{ABK} = \\widehat{CBM}$ để chứng minh lại Ptolemy cho tứ giác nội tiếp $ABMC$.',
        'Thay $AB = AC = 5$ và $BC = 6$ vào đẳng thức $AB \\cdot MC + AC \\cdot MB = AM \\cdot BC$.',
      ],
      solution: `**Bước 1 (Chứng minh phụ Ptolemy cho tứ giác nội tiếp $ABMC$):**
Trên đoạn $AM$, lấy điểm $K$ sao cho $\\widehat{ABK} = \\widehat{CBM}$.
- Xét $\\triangle ABK$ và $\\triangle CBM$ có $\\widehat{ABK} = \\widehat{CBM}$ và $\\widehat{BAK} = \\widehat{BCM}$ (cùng chắn cung $BM$ của $(O)$), suy ra $\\triangle ABK \\sim \\triangle CBM$ (g.g).
  Do đó $\\frac{AK}{CM} = \\frac{AB}{CB} \\implies AB \\cdot CM = AK \\cdot BC$.
- Cộng $\\widehat{KBC}$ vào hai vế $\\widehat{ABK} = \\widehat{CBM}$ được $\\widehat{ABC} = \\widehat{KBM}$. Kết hợp $\\widehat{ACB} = \\widehat{KMB}$ (cùng chắn cung $AB$), suy ra $\\triangle ABC \\sim \\triangle KBM$ (g.g).
  Do đó $\\frac{KM}{AC} = \\frac{BM}{BC} \\implies AC \\cdot BM = KM \\cdot BC$.
Cộng hai đẳng thức lại: $AB \\cdot CM + AC \\cdot BM = (AK + KM)BC = AM \\cdot BC$.

**Bước 2 (Thay số kết luận):**
Thay $AB = AC = 5$ và $BC = 6$:
$$5(MB + MC) = 6MA \\implies \\frac{MB + MC}{MA} = \\frac{6}{5}$$`,
    },
    {
      id: 'hh11b-bt2',
      title: 'Bài 2 (Cực trị tổng độ dài bằng BĐT Ptolemy)',
      source: 'Đề ôn tập Câu 3c KHTN',
      statement: `Cho $\\triangle ABC$ đều cạnh $a$ nội tiếp đường tròn $(O)$ và một điểm $P$ bất kỳ trong mặt phẳng. Chứng minh $PA \\le PB + PC$ (và chỉ rõ dấu bằng xảy ra khi nào).`,
      hints: [
        'Nếu $P$ trùng với $B$ hoặc $C$ thì hiển nhiên. Nếu $P$ không nằm trên cung nhỏ $BC$, xét tứ giác $ABPC$ (có thể không lồi, nhưng BĐT Ptolemy vẫn áp dụng bằng cách dựng điểm $E$ tương tự: $\\triangle ABE \\sim \\triangle ACP$ và $\\triangle AEP \\sim \\triangle ABC$).',
        'Từ $AB \\cdot PC + AC \\cdot PB = AP \\cdot BC$ (hoặc $\\ge AP \\cdot BC$) và $AB = AC = BC = a$, rút ra $PB + PC \\ge PA$.',
      ],
      solution: `**Bước 1:** Dựng điểm $E$ trên nửa mặt phẳng bờ $AB$ sao cho $\\triangle ABE$ và $\\triangle ACP$ cùng hướng và $\\widehat{BAE} = \\widehat{CAP},\\; \\widehat{ABE} = \\widehat{ACP}$ (khi đó $AB \\cdot PC = AC \\cdot BE$? Đơn giản hơn bằng phép quay $60^\\circ$ tâm $A$ biến $B \\mapsto C$: dựng $\\triangle APE$ đều với $E$ cùng phía $C$ đối với $AP$):
- Xét $\\triangle ABP$ và $\\triangle ACE$ có $AB = AC,\\; AP = AE$ và $\\widehat{BAP} = 60^\\circ - \\widehat{PAC} = \\widehat{CAE}$ (hoặc cộng $\\widehat{PAC}$), suy ra $\\triangle ABP = \\triangle ACE$ (c.g.c) $\\implies BP = CE$.
- Trong $\\triangle PCE$, theo bất đẳng thức tam giác: $PE \\le PC + CE = PC + PB$.
- Mà $\\triangle APE$ đều nên $PE = PA$, suy ra $PA \\le PB + PC$.

**Bước 2:** Dấu bằng xảy ra khi và chỉ khi $E$ nằm trên đoạn $PC$, tức $\\widehat{APC} = 60^\\circ$ và $P$ nằm trên cung nhỏ $BC$ của đường tròn ngoại tiếp $\\triangle ABC$ đều.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Định lý & BĐT Ptolemy', level: 0, x: 280, y: 20 },
      { id: 'n1', label: 'Chứng minh 5 dòng', level: 1, x: 100, y: 140 },
      { id: 'n2', label: 'Ứng dụng KHTN', level: 1, x: 460, y: 140 },
      { id: 'n1-1', label: 'Dựng K ∈ BD: ∠BAK = ∠CAD', level: 2, x: 60, y: 260 },
      { id: 'n2-1', label: 'AB·CD + AD·BC ≥ AC·BD', level: 2, x: 460, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'n1', target: 'n1-1' },
      { id: 'e4', source: 'n2', target: 'n2-1' },
    ],
  },
};
