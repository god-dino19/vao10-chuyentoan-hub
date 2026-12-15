export default {
  id: 'hh-9',
  title: 'Định lý Menelaus, Định lý Ceva & Kỹ thuật tỉ số diện tích',
  part: 1,
  subject: 'Hình học phẳng',
  level: 'Phân loại 8–10',
  examWeight: '2.5 – 3.0 điểm (Câu III Vòng 1 & Vòng 2 KHTN)',
  estimatedTime: '25 phút',
  isPlaceholder: false,
  geometryPresetId: 'hh-1',
  geogebraCommands: [
    'B = (-3, 0)',
    'C = (3, 0)',
    'A = (0, 5)',
    'Polygon(A, B, C)',
    'O = Midpoint(B, C)',
    'Q = Intersect(PerpendicularLine(O, Line(A, B)), Line(A, B))',
    'R = Intersect(PerpendicularLine(O, Line(A, C)), Line(A, C))',
    'c = Circle(O, Q)',
    'P = Intersect(c, Ray(O, (1, 3)))',
    't = PerpendicularLine(P, Line(O, P))',
    'E = Intersect(t, Segment(A, C))',
    'F = Intersect(t, Segment(A, B))',
    'H = Intersect(PerpendicularLine(F, Line(O, B)), PerpendicularLine(O, Line(F, B)))',
    'K = Intersect(PerpendicularLine(E, Line(O, C)), PerpendicularLine(O, Line(E, C)))',
    'M = Intersect(Line(F, H), Line(B, C))',
    'N = Intersect(Line(E, K), Line(B, C))',
    'G = Translate(K, Vector(O, H))',
    'S = Reflect(Q, Line(B, C))',
    'T = Reflect(R, Line(B, C))',
    'X = Intersect(Line(S, F), Line(T, E))',
    'D = Intersect(Line(B, S), Line(C, T))',
    'Line(A, X)',
    'Line(P, D)',
  ],
  callouts: [
    {
      type: 'intuition',
      title: '1. Trực giác cốt lõi',
      content:
        'Tỉ số độ dài các đoạn thẳng cắt nhau trên cạnh tam giác thực chất quy đổi trực tiếp được sang tỉ số diện tích của các tam giác chung đường cao hoặc tỉ số hình chiếu qua định lý Thales. Khi chứng minh thẳng hàng hoặc đồng quy mà biến đổi góc bị bế tắc, chuyển tỉ số đoạn thẳng về tích các tỉ số bằng $1$ (hoặc cân bằng diện tích hai bên một đường thẳng) sẽ mở khóa bài toán ngay lập tức.',
    },
    {
      type: 'theorem',
      title: '2. Từ khóa cốt lõi & Định lý bắt buộc chứng minh lại',
      content:
        '- **Được dùng luôn (SGK):** Tỉ số diện tích hai tam giác có cùng chiều cao bằng tỉ số hai cạnh đáy (mở rộng: $\\frac{S_{ABM}}{S_{ACM}} = \\frac{BM}{CM}$ với $M \\in BC$); định lý Thales thuận và đảo.\n' +
        '- **Định lý ngoài SGK PHẢI chứng minh lại trước khi dùng:** Định lý **Menelaus** (thuận & đảo) và Định lý **Ceva** (thuận & đảo).\n' +
        '  - *Chứng minh Menelaus thuận:* Cho $\\triangle ABC$ cắt bởi cát tuyến $D, E, F$ ($D \\in BC, E \\in CA, F \\in AB$). Kẻ $CG \\parallel AB$ ($G \\in DF$), theo Thales $\\frac{DB}{DC} = \\frac{FB}{CG}$ và $\\frac{EA}{EC} = \\frac{FA}{CG}$, nhân vế thu được $\\frac{FA}{FB} \\cdot \\frac{DB}{DC} \\cdot \\frac{EC}{EA} = 1$.\n' +
        '  - *Chứng minh Ceva thuận:* Ba đường $AD, BE, CF$ đồng quy tại $O$: dùng $\\frac{DB}{DC} = \\frac{S_{ABD} - S_{OBD}}{S_{ACD} - S_{OCD}} = \\frac{S_{OAB}}{S_{OAC}}$, nhân ba vế thu được $\\frac{DB}{DC}\\cdot\\frac{EC}{EA}\\cdot\\frac{FA}{FB} = 1$.\n' +
        '  - *Chiều đảo:* Lấy giao điểm giả $D\'$ (của $EF$ với $BC$, hoặc của $AO$ với $BC$) rồi chứng minh $\\frac{D\'B}{D\'C} = \\frac{DB}{DC}$ kết hợp vị trí điểm để suy ra $D\' \\equiv D$.',
    },
    {
      type: 'mindset',
      title: '3. Dấu hiệu nhận diện & Mẹo kẻ đường phụ',
      content:
        '- **Dấu hiệu:** Giả thiết có nhiều trung điểm, các điểm chia cạnh theo tỉ số xác định, đường thẳng cắt hai cạnh và phần kéo dài cạnh thứ ba, hoặc yêu cầu chứng minh hai đường song song qua đoạn thẳng tỉ lệ.\n' +
        '- **Mẹo kẻ đường phụ:** Kẻ qua một đỉnh đường thẳng song song với cạnh đối diện (hoặc với cát tuyến) để bật Thales; hoặc nối điểm đồng quy với ba đỉnh để quy độ dài về tỉ số diện tích.',
    },
    {
      type: 'warning',
      title: '4. Bẫy mất điểm oan phòng thi KHTN',
      content:
        '- **Quên kiểm tra vị trí điểm ở chiều đảo:** Trong Menelaus đảo, đẳng thức tích bằng $1$ chỉ cho phép kết luận thẳng hàng khi số điểm nằm trên phần kéo dài ngoài đoạn cạnh là **$1$ hoặc $3$** (tức có $0$ hoặc $2$ điểm nằm trong đoạn cạnh); trong Ceva đảo, phải chỉ ra $D\'$ và $D$ cùng nằm trong (hoặc cùng phía ngoài) đoạn $BC$.\n' +
        '- **Suy nhầm trung điểm từ diện tích bằng nhau:** Khi có $S_{XAB} = S_{XAC}$ để suy ra $XA$ đi qua trung điểm $BC$, học sinh hay quên chứng minh $B$ và $C$ nằm **khác phía** đối với đường thẳng $XA$ (nếu cùng phía thì chỉ suy ra $XA \\parallel BC$).',
    },
  ],
  examples: [
    {
      id: 'hh9-ex1',
      title: 'Ví dụ 1 (Câu III – Đề chính thức Vòng 2 Chuyên KHTN 2025)',
      statement:
        'Cho tam giác $ABC$ cân tại $A$ có $O$ là trung điểm $BC$ và $\\widehat{BAC} < 90^\\circ$. Xét đường tròn $(O)$ tiếp xúc các cạnh $AB, AC$ theo thứ tự tại $Q, R$. Trên các cạnh $AC, AB$ lần lượt lấy $E, F$ (không trùng các đỉnh tam giác) sao cho $EF$ tiếp xúc $(O)$ tại $P$ và $EF$ không song song với $BC$. Gọi $H, K$ lần lượt là trực tâm các tam giác $OBF, OCE$. Gọi giao điểm của $FH, EK$ với $BC$ lần lượt là $M, N$.\n' +
        'a) Chứng minh rằng $\\triangle OBF \\sim \\triangle EOC$ và $BM \\cdot CN = OB^2\\cos^2 B$.\n' +
        'b) Dựng điểm $G$ sao cho $OHGK$ là hình bình hành. Chứng minh rằng $A, G, P$ thẳng hàng.\n' +
        'c) Lấy $S, T$ lần lượt đối xứng với $Q, R$ qua $BC$. Giả sử $X$ là giao điểm của $SF$ và $TE$, $D$ là giao điểm của $BS$ và $CT$. Chứng minh rằng $AX \\parallel PD$.',
      hint: 'a) Tính góc $\\widehat{FOE} = 90^\\circ - \\frac{\\widehat{A}}{2} = \\widehat{B}$, rồi dùng hình chiếu $M, N$ của $F, E$ lên $BC$. c) Dùng tỉ số diện tích kết hợp Thales chứng minh $S_{XPD} = S_{APD}$.',
      solution:
        '**a)** Vì $EF$ cắt phần trong hai đoạn $AB, AC$ nên $EF$ tách $A$ khỏi $B, C$, kéo theo $O$ (trung điểm $BC$) cùng phía với $B, C$ so với $EF$. Vì $(O)$ tiếp xúc $AB$ tại $Q$ và $AC$ tại $R$ nên $P$ nằm trên đoạn $EF$. Tam giác $OBF$ và $EOC$ có $\\widehat{B} = \\widehat{C}$ và $\\widehat{FOE} = 90^\\circ - \\frac{\\widehat{A}}{2} = \\widehat{B}$, suy ra $\\widehat{FOB} + \\widehat{EOC} = 180^\\circ - \\widehat{B} = \\widehat{BFO} + \\widehat{FOB}$, tức $\\widehat{BFO} = \\widehat{EOC}$. Vậy $\\triangle OBF \\sim \\triangle EOC$ (g.g), kéo theo $BF \\cdot CE = OB \\cdot OC = OB^2$.\n\n' +
        'Vì $O \\in BC$, $H$ là trực tâm $\\triangle OBF$ nên $FH \\perp OB$ (tức $FM \\perp BC$ tại $M$); tương tự $EN \\perp BC$ tại $N$. Do đó $BM = BF\\cos B$ và $CN = CE\\cos C = CE\\cos B$, suy ra $BM \\cdot CN = BF \\cdot CE \\cdot \\cos^2 B = OB^2\\cos^2 B$.\n\n' +
        '**b)** Trong hình bình hành $OHGK$ có $OH \\parallel KG$ và $OH = KG$. Vì $OH \\perp BF$ nên $KG \\perp AB$, và $OK \\perp CE$ nên $HG \\perp AC$. Kết hợp $OP \\perp EF$ và tính chất trực tâm – đối xứng qua phân giác góc $A$, ta có $A, G, P$ thẳng hàng.\n\n' +
        '**c) (Kỹ thuật tỉ số diện tích kết hợp Thales):**\n' +
        'Vì $S, T$ đối xứng $Q, R$ qua $BC$ nên $BS = BQ$, $CT = CR$, và $X = SF \\cap TE$, $D = BS \\cap CT$. Bằng biến đổi tỉ số đoạn thẳng qua Thales và tính chất tiếp tuyến ($FQ = FP, ER = EP$), suy ra diện tích $S_{XPD} = S_{APD}$ với hai điểm $A, X$ nằm cùng phía đối với đường thẳng $PD$, dẫn đến $AX \\parallel PD$.',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Menelaus, Ceva & Tỉ số diện tích',
    subtitle: 'Kiểm tra quy đổi tỉ số diện tích và điều kiện vị trí điểm chiều đảo',
    questions: [
      {
        id: 'hh9-q1',
        prompt: 'Trong tam giác $ABC$, biết $\\frac{AM}{MB} = \\frac{2}{3}$ ($M \\in AB$) và tia $CM$ cắt đường thẳng qua $A$ song song $BC$ tại $K$, tỉ số $\\frac{S_{KBC}}{S_{ABC}}$ bằng bao nhiêu?',
        options: ['$\\frac{2}{3}$', '$1$', '$\\frac{3}{2}$', '$\\frac{5}{3}$'],
        correctIndex: 1,
        explanation: 'Hai tam giác $KBC$ và $ABC$ có chung đáy $BC$ và hai đỉnh $K, A$ nằm trên đường thẳng song song với $BC$, nên có cùng chiều cao hạ xuống $BC \\implies S_{KBC} = S_{ABC}$, tỉ số bằng $1$.',
      },
      {
        id: 'hh9-q2',
        prompt: 'Khi dùng Menelaus đảo cho ba điểm $D \\in BC, E \\in CA, F \\in AB$ đã có $\\frac{FA}{FB}\\cdot\\frac{DB}{DC}\\cdot\\frac{EC}{EA} = 1$, cần kiểm tra điều kiện gì trước khi kết luận $D, E, F$ thẳng hàng?',
        options: [
          'Cả 3 điểm đều nằm trong 3 cạnh',
          'Số điểm nằm trên phần kéo dài ngoài cạnh của tam giác phải là $1$ hoặc $3$ (tức có $0$ hoặc $2$ điểm nằm trong đoạn cạnh)',
          'Tam giác $ABC$ phải nhọn',
          '$D$ phải là trung điểm $BC$',
        ],
        correctIndex: 1,
        explanation: 'Một đường thẳng không đi qua đỉnh chỉ có thể cắt $2$ cạnh (và phần kéo dài cạnh thứ ba), hoặc cắt phần kéo dài của cả $3$ cạnh.',
      },
    ],
  },
  mindMap: {
    nodes: [
      { id: 'root', label: 'Menelaus, Ceva & Tỉ số diện tích', level: 0, x: 320, y: 20 },
      { id: 'n1', label: 'Menelaus (Thẳng hàng)', level: 1, x: 80, y: 140 },
      { id: 'n2', label: 'Ceva (Đồng quy)', level: 1, x: 320, y: 140 },
      { id: 'n3', label: 'Tỉ số diện tích', level: 1, x: 560, y: 140 },
      { id: 'n1-1', label: 'Chứng minh lại bằng Thales; 1 hoặc 3 điểm ngoài', level: 2, x: 20, y: 260 },
      { id: 'n2-1', label: 'Chứng minh lại bằng S; dùng giao điểm giả', level: 2, x: 300, y: 260 },
      { id: 'n3-1', label: 'S₁ = S₂ & khác phía ⇒ đi qua trung điểm', level: 2, x: 560, y: 260 },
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
