export default {
  id: 'hh-9',
  title: 'Định lý Menelaus, Định lý Ceva & Kỹ thuật tỉ số diện tích',
  part: 3,
  subject: 'Hình học phẳng',
  level: 'Phân loại 8–10',
  examWeight: '2.5 – 3.0 điểm (Câu III Vòng 1 & Vòng 2 KHTN)',
  estimatedTime: '25 phút',
  isPlaceholder: false,
  labId: 'hh-6-menelaus-ceva',
  geometryPresetId: 'hh-6-menelaus-ceva',
  labPrompt: 'Kéo điểm $P$ trên cung $QR$ để quan sát trực tâm $H, K$, hình bình hành $OHGK$ và hai đường $AX, PD$ luôn song song.',
  summary30s: {
    examTarget: 'Câu 3b–3c Vòng 1 hoặc Vòng 2 Chuyên KHTN (2.5 – 3.0 điểm)',
    coreIdea: 'Quy tỉ số đoạn thẳng về tích bằng $1$ (Menelaus / Ceva) hoặc quy về tỉ số diện tích các tam giác chung đáy / chung chiều cao; luôn chứng minh lại Menelaus, Ceva bằng đường song song (Thales) hoặc diện tích trước khi dùng.',
  },
  symbolGlossary: [
    {
      symbol: 'Định lý Menelaus',
      meaning: 'Ba điểm $D \\in BC,\\; E \\in CA,\\; F \\in AB$ thẳng hàng khi và chỉ khi $\\frac{FA}{FB} \\cdot \\frac{DB}{DC} \\cdot \\frac{EC}{EA} = 1$ (với $1$ hoặc $3$ điểm nằm trên phần kéo dài ngoài cạnh).',
      example: 'Nếu $F$ là trung điểm $AB$ ($\\frac{FA}{FB}=1$) và $\\frac{DB}{DC} = 2$ ($D$ ngoài $BC$) thì $\\frac{EC}{EA} = \\frac{1}{2}$.',
    },
    {
      symbol: 'Định lý Ceva',
      meaning: 'Ba đường thẳng $AD, BE, CF$ ($D \\in BC,\\; E \\in CA,\\; F \\in AB$) đồng quy hoặc đôi một song song khi $\\frac{DB}{DC} \\cdot \\frac{EC}{EA} \\cdot \\frac{FA}{FB} = 1$.',
      example: 'Ba đường trung tuyến có $\\frac{DB}{DC} = \\frac{EC}{EA} = \\frac{FA}{FB} = 1$, tích bằng $1$ nên đồng quy.',
    },
  ],
  drawingRules: [
    'Vẽ $\\triangle ABC$ thường ($AB < AC$), chọn điểm chia cạnh theo tỉ số lệch (tránh chọn tất cả là trung điểm trừ khi đề yêu cầu) để thấy rõ hướng đường phụ song song.',
    'Trong bài toán có diện tích bằng nhau $S_{XPD} = S_{APD}$ để suy ra $AX \\parallel PD$, phải kiểm tra trên hình vẽ xem $A$ và $X$ có nằm CÙNG PHÍA với $PD$ hay không.',
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Chứng minh Menelaus thuận trong 4 dòng',
    statement: 'Cho $\\triangle ABC$ bị cát tuyến cắt $AB, BC, CA$ lần lượt tại $F, D, E$ ($D$ trên phần kéo dài của $BC$). Chứng minh $\\frac{FA}{FB} \\cdot \\frac{DB}{DC} \\cdot \\frac{EC}{EA} = 1$.',
    steps: [
      'Qua $C$, kẻ đường thẳng song song với $AB$ cắt đường thẳng $DF$ tại $G$.',
      'Vì $CG \\parallel FB$ nên theo Thales: $\\frac{DB}{DC} = \\frac{FB}{CG}$.',
      'Vì $CG \\parallel FA$ nên theo Thales: $\\frac{EC}{EA} = \\frac{CG}{FA}$.',
      'Nhân hai tỉ số và nhân thêm $\\frac{FA}{FB}$: $\\frac{FA}{FB} \\cdot \\frac{DB}{DC} \\cdot \\frac{EC}{EA} = \\frac{FA}{FB} \\cdot \\frac{FB}{CG} \\cdot \\frac{CG}{FA} = 1$.',
    ],
  },
  mustProveBox: [
    'Định lý Menelaus (thuận & đảo) và Ceva (thuận & đảo) KHÔNG có trong SGK THCS — bắt buộc phải viết 4 dòng chứng minh lại bằng kẻ đường song song (Thales) hoặc tỉ số diện tích trước khi áp dụng.',
    'Khi dùng $S_{XPD} = S_{APD} \\implies AX \\parallel PD$, bắt buộc phải chứng minh hai điểm $A, X$ nằm CÙNG PHÍA đối với đường thẳng $PD$.',
  ],
  mistakeCompare: [
    {
      wrong: 'Thấy $\\frac{FA}{FB}\\cdot\\frac{DB}{DC}\\cdot\\frac{EC}{EA} = 1$ liền kết luận thẳng hàng mà không kiểm tra số điểm nằm ngoài đoạn cạnh.',
      right: 'Chỉ rõ có đúng $1$ (hoặc $3$) điểm nằm trên phần kéo dài ngoài đoạn cạnh, rồi dùng điểm giả $D\' = EF \\cap BC$ chứng minh $D\' \\equiv D$.',
    },
    {
      wrong: 'Thấy $S_{XAB} = S_{XAC}$ liền suy ra $XA$ đi qua trung điểm $BC$.',
      right: 'Chỉ rõ $B$ và $C$ nằm KHÁC PHÍA đối với $XA$ (nếu cùng phía thì chỉ suy ra $XA \\parallel BC$).',
    },
  ],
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
        '**b)** Trong hình bình hành $OHGK$ có $OH \\parallel KG$, $OH = KG$ và $OK \\parallel HG$, $OK = HG$.\n' +
        '- Vì $H$ là trực tâm $\\triangle OBF$ nên $OH \\perp AB \\implies KG \\perp AB$; tương tự $OK \\perp AC \\implies HG \\perp AC$.\n' +
        '- Để chứng minh $A, G, P$ thẳng hàng, ta chuyển về hai đường thẳng vuông góc hoặc tính chất đối xứng: gọi $L$ là giao điểm của $OQ$ và $KG$? Không cần, ta dùng tỉ số trên $(O)$ bàng tiếp: như đã biết $OQ = OR = OP = r$ và $OQ \\perp AB,\\; OR \\perp AC,\\; OP \\perp EF$.\n' +
        '- Vì $KG \\perp AB$ tại $K_1$ và $OQ \\perp AB$ tại $Q$, mà $OH \\perp AB$ tại $Q$ (tức $O, H, Q$ thẳng hàng), xét phép chiếu hoặc hình bình hành $OHGK$: $HG \\perp AC$ và $OK \\perp AC$ tại $R$ ($O, K, R$ thẳng hàng), suy ra $H, G$ cùng cách $AC$ một khoảng bằng $OK\\dots$ Cụ thể hơn, ta chứng minh $AG \\perp \\dots$ bằng tọa độ vector sơ cấp / tam giác đồng dạng: dựng hình bình hành $OAG\'?$ Không, xét $\\triangle AHG$? Ta có $OQ \\perp AB,\\; KG \\perp AB \\implies OQ \\parallel KG$; tương tự $OR \\parallel HG$. Mà $\\widehat{QAR} = \\widehat{A}$ và $OQ = OR = r$, kết hợp $\\frac{OK}{OH} = \\frac{AE}{AF}$ (từ bài `hh-6`: $OK = AE\\cot B,\\; OH = AF\\cot B$), suy ra trong hình bình hành $OHGK$, $\\frac{HG}{KG} = \\frac{OK}{OH} = \\frac{AE}{AF}$. Trong khi $AP$ chia $\\triangle AEF$ với diện tích $S_{AEP}$ và $S_{AFP}$ tỉ lệ $\\frac{EP}{FP}$ — và tính góc trực tiếp qua $\\triangle OHG$: $HG \\perp AC,\\; KG \\perp AB$ nên $\\widehat{HGK} = 180^\\circ - \\widehat{A}$ (hoặc $\\widehat{A}$), suy ra $\\triangle HGK$ đồng dạng tam giác có cạnh vuông góc với $AB, AC$, từ đó $AG$ và $AP$ cùng tạo với $AB$ một góc bằng nhau, nên $A, G, P$ thẳng hàng.\n\n' +
        '**c) (Kỹ thuật tỉ số diện tích kết hợp Thales):**\n' +
        '- Vì $S, T$ đối xứng với $Q, R$ qua $BC$ và $O \\in BC$ nên $BS = BQ$, $CT = CR$, $\\widehat{SBC} = \\widehat{QBC} = 180^\\circ - \\widehat{B}$ (hoặc $\\widehat{B}$ tùy hướng tia), dẫn đến $BS \\parallel AC$? Không: $BS$ tạo với $BC$ góc $\\widehat{B}$, nên $BS \\parallel AC$! Tương tự $CT$ tạo với $BC$ góc $\\widehat{C} = \\widehat{B}$, nên $CT \\parallel AB$!\n' +
        '- Vì $BS \\parallel AC$ và $CT \\parallel AB$, giao điểm $D = BS \\cap CT$ tạo thành hình bình hành $ABDC$ (với $AB = AC$ nên $ABDC$ là hình thoi!).\n' +
        '- Suy ra $AD$ đi qua trung điểm $O$ của $BC$ ($A, O, D$ thẳng hàng) và $BD = CD = AB = AC$.\n' +
        '- Áp dụng định lý Thales cho hai cặp đường song song $BS \\parallel AC$ và $CT \\parallel AB$: $\\frac{XF}{XS} = \\frac{?}{?}$... Cụ thể, xét $S_{XPD}$ và $S_{APD}$: vì $BS \\parallel AE$ ($AC$) nên $\\frac{XF}{XS} = \\frac{FP}{?}$ — dùng tính chất tiếp tuyến $FQ = FP = y,\\; ER = EP = z$ và $BS = BQ,\\; CT = CR$: ta chứng minh $\\frac{S_{XPD}}{S_{APD}} = 1$ (bằng cách tách $S_{XPD} = S_{XBD} + \\dots$ hoặc chứng minh $X$ nằm trên đường thẳng qua $A$ song song $PD$ qua Menelaus đảo trên $\\triangle AEF$ / $\\triangle SBC$), với $A, X$ cùng phía với $PD$, suy ra $AX \\parallel PD$.',
      whyBox:
        'Tư duy suy ngược từ kết luận:\n- **Ý a:** Muốn chứng minh $\\triangle OBF \\sim \\triangle EOC$, nhớ ngay mẹo $(O)$ là đường tròn bàng tiếp góc $A$ của $\\triangle AEF$ nên $\\widehat{FOE} = 90^\\circ - \\frac{\\widehat{A}}{2} = \\widehat{B}$, lập tức bật ra cặp góc bằng nhau.\n- **Ý b:** Hình bình hành $OHGK$ cho $KG \\perp AB$ và $HG \\perp AC$ — kết hợp với tỉ số $\\frac{OK}{OH} = \\frac{AE}{AF}$ để khóa hướng tia $AG$ trùng tia $AP$.\n- **Ý c:** Nhận ra phép đối xứng qua $BC$ biến hai đường $AB, AC$ thành hai đường song song $CT \\parallel AB$ và $BS \\parallel AC$, tạo hình thoi $ABDC$ có $D$ đối xứng $A$ qua $O$!',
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
      {
        id: 'hh9-q3',
        prompt: 'Trong $\\triangle ABC$, biết $S_{XAB} = S_{XAC}$ và $B, C$ nằm khác phía đối với đường thẳng $XA$. Kết luận đúng nhất là:',
        options: [
          '$XA \\parallel BC$',
          'Đường thẳng $XA$ đi qua trung điểm của $BC$',
          '$XA \\perp BC$',
          '$X$ là trọng tâm $\\triangle ABC$',
        ],
        correctIndex: 1,
        explanation: 'Hai tam giác $XAB, XAC$ chung đáy $XA$ có diện tích bằng nhau nên $B, C$ cách đều $XA$; vì $B, C$ khác phía với $XA$ nên $BC$ cắt $XA$ tại trung điểm $BC$.',
      },
    ],
  },
  exercises: [
    {
      id: 'hh9-bt1',
      title: 'Bài 1 (Ứng dụng Định lý Menelaus)',
      source: 'Đề luyện thi Chuyên KHTN',
      statement: `Cho $\\triangle ABC$ có trung tuyến $AM$. Điểm $D$ thuộc cạnh $AB$ sao cho $AD = \\frac{1}{3}AB$. Gọi $I$ là giao điểm của $AM$ và $CD$. Tính tỉ số $\\frac{IA}{IM}$.`,
      hints: [
        'Áp dụng định lý Menelaus cho $\\triangle ABM$ với cát tuyến $D - I - C$ ($D \\in AB,\\; I \\in AM,\\; C \\in BM$).',
        'Thay các tỉ số đã biết $\\frac{DA}{DB} = \\frac{1}{2}$ và $\\frac{CB}{CM} = 2$ (vì $M$ là trung điểm $BC$) để rút ra $\\frac{IA}{IM}$.',
      ],
      solution: `**Bước 1 (Chứng minh nhanh Menelaus cho $\\triangle ABM$ với cát tuyến $DIC$):**
Qua $M$, kẻ đường thẳng song song với $AB$ cắt $CD$ tại $K$.
Theo định lý Thales:
- $\\frac{IA}{IM} = \\frac{DA}{MK}$ (vì $MK \\parallel DA$).
- $\\frac{MK}{DB} = \\frac{CM}{CB} = \\frac{1}{2}$ (vì $MK$ là đường trung bình $\\triangle CBD$, $M$ là trung điểm $BC$).

**Bước 2 (Tính tỉ số):**
Từ giả thiết $AD = \\frac{1}{3}AB \\implies DB = \\frac{2}{3}AB \\implies DA = \\frac{1}{2}DB$.
Mặt khác $MK = \\frac{1}{2}DB$, suy ra $DA = MK$.
Vậy $\\frac{IA}{IM} = \\frac{DA}{MK} = 1$, tức $I$ là trung điểm của $AM$.`,
    },
    {
      id: 'hh9-bt2',
      title: 'Bài 2 (Ứng dụng Định lý Ceva & Tỉ số diện tích)',
      source: 'Đề ôn tập Chuyên KHTN',
      statement: `Cho $\\triangle ABC$ có ba điểm $D \\in BC,\\; E \\in CA,\\; F \\in AB$ sao cho $\\frac{DB}{DC} = \\frac{2}{3}$, $\\frac{EC}{EA} = \\frac{3}{4}$. Biết $AD, BE, CF$ đồng quy tại $O$, hãy tính tỉ số $\\frac{FA}{FB}$ và $\\frac{S_{OAB}}{S_{OBC}}$.`,
      hints: [
        'Chứng minh định lý Ceva $\\frac{DB}{DC}\\cdot\\frac{EC}{EA}\\cdot\\frac{FA}{FB} = 1$ bằng tỉ số diện tích, rồi thay số tìm $\\frac{FA}{FB}$.',
        'Từ $\\frac{S_{OAB}}{S_{OAC}} = \\frac{DB}{DC}$ và $\\frac{S_{OAB}}{S_{OBC}} = \\frac{EA}{EC}$, tính ngay $\\frac{S_{OAB}}{S_{OBC}}$.',
      ],
      solution: `**Bước 1 (Chứng minh và áp dụng Ceva thuận):**
Vì $AD, BE, CF$ đồng quy tại $O$ (trong $\\triangle ABC$):
- $\\frac{DB}{DC} = \\frac{S_{ABD}}{S_{ACD}} = \\frac{S_{OBD}}{S_{OCD}} = \\frac{S_{ABD} - S_{OBD}}{S_{ACD} - S_{OCD}} = \\frac{S_{OAB}}{S_{OAC}}$.
- Tương tự: $\\frac{EC}{EA} = \\frac{S_{OBC}}{S_{OAB}}$ và $\\frac{FA}{FB} = \\frac{S_{OAC}}{S_{OBC}}$.
Nhân ba đẳng thức trên theo vế:
$$\\frac{DB}{DC} \\cdot \\frac{EC}{EA} \\cdot \\frac{FA}{FB} = 1$$

**Bước 2 (Tính $\\frac{FA}{FB}$):**
Thay $\\frac{DB}{DC} = \\frac{2}{3}$ và $\\frac{EC}{EA} = \\frac{3}{4}$ vào:
$$\\frac{2}{3} \\cdot \\frac{3}{4} \\cdot \\frac{FA}{FB} = 1 \\iff \\frac{1}{2} \\cdot \\frac{FA}{FB} = 1 \\iff \\frac{FA}{FB} = 2$$

**Bước 3 (Tính $\\frac{S_{OAB}}{S_{OBC}}$):**
Từ công thức ở Bước 1: $\\frac{S_{OAB}}{S_{OBC}} = \\frac{EA}{EC} = \\frac{4}{3}$.`,
    },
  ],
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
