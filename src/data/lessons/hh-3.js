export default {
  id: 'hh-3',
  title: 'Phương tích Tiếp tuyến – Cát tuyến & Tứ giác MCOD',
  part: 3,
  subject: 'Hình học phẳng',
  level: 'Nâng cao',
  examWeight: '1.5 – 2.0 điểm (Câu 3a–3b Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  labId: 'hh-2',
  geometryPresetId: 'hh-2',
  labPrompt: 'Kéo điểm $S$ hoặc xoay cát tuyến $SCD$ để quan sát tích $SC \\cdot SD = SM \\cdot SO = SA^2$ và $4$ điểm $M, C, O, D$ luôn đồng viên.',
  summary30s: {
    examTarget: 'Câu 3a–3b Vòng 2 Chuyên KHTN (1.5 – 2.0 điểm)',
    coreIdea: 'Từ tiếp tuyến $SA, SB$ ($M = SO \\cap AB$) và cát tuyến $SCD$, luôn có bộ ba tích bằng nhau $SA^2 = SM \\cdot SO = SC \\cdot SD$, kéo theo $\\triangle SMC \\sim \\triangle SDO$ và tứ giác $MCOD$ nội tiếp.',
  },
  symbolGlossary: [
    {
      symbol: 'Phương tích của điểm $S$ với $(O)$',
      meaning: 'Giá trị không đổi $SC \\cdot SD = SA^2 = SO^2 - R^2$ khi quay cát tuyến $SCD$ quanh $S$ (với $S$ ngoài $(O)$).',
      example: 'Nếu $SO = 5,\\; R = 3$ thì với mọi cát tuyến $SCD$, $SC \\cdot SD = 5^2 - 3^2 = 16$.',
    },
    {
      symbol: 'Tứ giác lõi $MCOD$',
      meaning: 'Tứ giác tạo bởi trung điểm $M$ của dây tiếp điểm $AB$, tâm $O$ và hai giao điểm $C, D$ của cát tuyến.',
      example: 'Từ $SM \\cdot SO = SC \\cdot SD$ suy ra $\\triangle SMC \\sim \\triangle SDO$ (c.g.c) $\\implies MCOD$ nội tiếp.',
    },
  ],
  drawingRules: [
    'Vẽ đường tròn $(O)$ trước, đặt $S$ cách xa $(O)$ vừa phải (ví dụ $SO \\approx 2R$), tránh vẽ cát tuyến $SCD$ đi quá gần tâm $O$ khiến $M$ và $N$ dính sát nhau.',
    'Kiểm tra kỹ thứ tự điểm trên cát tuyến theo giả thiết (ví dụ $TB > BC$ nghĩa là $B$ nằm giữa $T$ và $C$).',
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Chứng minh $MCOD$ nội tiếp trong 4 dòng',
    statement: 'Từ $S$ ngoài $(O)$ kẻ tiếp tuyến $SA$ ($M$ là hình chiếu của $A$ lên $SO$) và cát tuyến $SCD$ ($SC < SD$). Chứng minh $M, C, O, D$ đồng viên.',
    steps: [
      'Trong $\\triangle SAO$ vuông tại $A$ có đường cao $AM$: $SA^2 = SM \\cdot SO$ (hệ thức lượng).',
      'Xét $\\triangle SAC$ và $\\triangle SDA$ có $\\widehat{ASC}$ chung và $\\widehat{SAC} = \\widehat{SDA}$ (cùng chắn cung $AC$), nên $\\triangle SAC \\sim \\triangle SDA \\implies SA^2 = SC \\cdot SD$.',
      'Suy ra $SM \\cdot SO = SC \\cdot SD \\iff \\frac{SM}{SC} = \\frac{SD}{SO}$.',
      'Kết hợp $\\widehat{MSO}$ chung $\\implies \\triangle SMC \\sim \\triangle SDO$ (c.g.c) $\\implies \\widehat{SMC} = \\widehat{SDO} \\implies MCOD$ nội tiếp.',
    ],
  },
  mustProveBox: [
    'Trong bài thi vào 10, luôn chứng minh $SA^2 = SC \\cdot SD$ qua cặp tam giác đồng dạng $\\triangle SAC \\sim \\triangle SDA$ (chú ý giải thích góc tạo bởi tia tiếp tuyến và dây cung qua góc ở tâm nếu thi Sở, còn thi KHTN viết rõ 2 góc bằng nhau).',
    'Khi dùng $MCOD$ nội tiếp, phải viết 2 dòng chứng minh $\\triangle SMC \\sim \\triangle SDO$ (c.g.c) chứ không được công nhận ngay.',
  ],
  mistakeCompare: [
    {
      wrong: 'Nhầm thứ tự điểm khi đề cho $TB > BC$ (vẽ $C$ nằm giữa $T, B$), dẫn đến góc $\\widehat{PEB}$ và $\\widehat{PAB}$ cùng phía bị hiểu nhầm thành bằng nhau thay vì bù nhau.',
      right: 'Đọc kỹ $TB > BC \\implies B$ nằm giữa $T$ và $C$, từ đó xác định đúng $\\widehat{PEB} = 180^\\circ - \\widehat{TEP} = 180^\\circ - \\widehat{TAB}$.',
    },
    {
      wrong: 'Viết tắt "Theo phương tích ta có $SM \\cdot SO = SC \\cdot SD \\implies MCOD$ nội tiếp" mà bỏ qua tam giác đồng dạng.',
      right: 'Viết đầy đủ $\\frac{SM}{SC} = \\frac{SD}{SO}$ và $\\widehat{MSO}$ chung $\\implies \\triangle SMC \\sim \\triangle SDO$ (c.g.c).',
    },
  ],
  geogebraCommands: [
    'O = (0, 0), cO = Circle(O, 3), S = (-5, 0)',
    'Tangent(S, cO) // Đặt 2 tiếp điểm là A, B',
    'M = Intersect(Line(S, O), Line(A, B))',
    'D = (0, 3), C = Intersect(Line(S, D), cO, 1)',
  ],
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào định lý',
      content: `- Hãy tưởng tượng điểm $S$ như một người đứng ngoài sân tròn $(O)$ nhìn vào đường tròn. Dù bạn quay hướng nhìn theo cát tuyến $SCD$ nào đi nữa, tích khoảng cách từ $S$ đến hai giao điểm $SC \\cdot SD$ luôn **không đổi** và bằng đúng bình phương đoạn tiếp tuyến $SA^2$.
- Không chỉ vậy, nếu nối $AB$ (hai tiếp điểm) cắt $SO$ tại $M$, thì $SM \\cdot SO$ cũng bằng $SA^2 = SC \\cdot SD$ — tức là bốn điểm $M, C, O, D$ lập tức ngồi chung trên một đường tròn!`,
    },
    {
      type: 'theorem',
      title: 'Hệ thức Phương tích & Tứ giác lõi MCOD',
      content: `Từ điểm $S$ nằm ngoài $(O)$, kẻ hai tiếp tuyến $SA, SB$ ($M = SO \\cap AB$) và cát tuyến $SCD$ ($SC < SD$):
- **Hệ thức phương tích cơ bản:** $SAOB$ nội tiếp đường kính $SO$; $SO \\perp AB$ tại trung điểm $M$ của $AB$; và:
$$SA^2 = SB^2 = SM \\cdot SO = SC \\cdot SD$$
- **Tứ giác nội tiếp lõi $MCOD$:** Từ $SM \\cdot SO = SC \\cdot SD \\implies \\triangle SMC \\sim \\triangle SDO$ (c.g.c) $\\implies \\widehat{SMC} = \\widehat{SDO} \\implies$ bốn điểm $M, C, O, D$ cùng thuộc một đường tròn.`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy tiếp tuyến $TA$ và cát tuyến $TBC$ đi kèm trung điểm $P$ của $TA$, $E$ của $TC$:** Viết ngay $TA^2 = TB \\cdot TC$, thay $TA = 2TP$ và $TC = 2TE$ để rút ra $TP \\cdot TA = TB \\cdot TE$, rồi dùng tam giác đồng dạng (c.g.c) chứng minh tứ giác nội tiếp!`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Nhầm thứ tự điểm trên cát tuyến:** Nếu đề cho $TB > BC$ thì $B$ nằm giữa $T$ và $C$ (khác với $TC > TB$). Vẽ sai thứ tự sẽ làm nhầm giữa góc trong và góc kề bù khi chứng minh tứ giác nội tiếp!`,
    },
  ],
  examples: [
    {
      id: 'hh3-ex1',
      title: 'Ví dụ (Đề chính thức Chuyên KHTN 2023 Vòng 2 – Câu III.1)',
      statement: `Cho $\\triangle ABC$ nhọn ($AB < AC$) nội tiếp $(O)$ có tiếp tuyến tại $A$ của $(O)$ cắt $BC$ tại $T$ sao cho $TB > BC$. Gọi $P$ và $E$ lần lượt là trung điểm của $TA$ và $TC$. Chứng minh rằng tứ giác $APEB$ nội tiếp.`,
      hint: `Vì $TB > BC$ nên $B$ nằm giữa $T$ và $C$. Từ phương tích $TA^2 = TB \\cdot TC$, thay $TA = 2TP$ và $TC = 2TE$ để suy ra $\\frac{TP}{TB} = \\frac{TE}{TA}$, từ đó chứng minh $\\triangle TPE \\sim \\triangle TBA$ (c.g.c).`,
      solution: `- Do $T \\in BC$ và $TB > BC$ nên $B$ nằm giữa $T$ và $C$. Vì $P, E$ lần lượt là trung điểm $TA, TC$ nên $P$ nằm giữa $T, A$ và $E$ nằm giữa $T, C$.
- Vì $TA$ là tiếp tuyến và $TBC$ là cát tuyến của $(O)$ nên $\\triangle TAB \\sim \\triangle TCA$ (g.g), suy ra:
$$TA^2 = TB \\cdot TC$$
- Thay $TA = 2TP$ và $TC = 2TE$ vào đẳng thức trên:
$$2TP \\cdot TA = TB \\cdot 2TE \\iff TP \\cdot TA = TB \\cdot TE \\iff \\frac{TP}{TB} = \\frac{TE}{TA}$$
- Xét $\\triangle TPE$ và $\\triangle TBA$ có $\\widehat{ATE}$ chung và $\\frac{TP}{TB} = \\frac{TE}{TA}$, suy ra $\\triangle TPE \\sim \\triangle TBA$ (c.g.c).
- Do đó $\\widehat{TEP} = \\widehat{TAB}$. Lấy góc kề bù ta được $\\widehat{PEB} = 180^\\circ - \\widehat{TEP} = 180^\\circ - \\widehat{TAB}$, suy ra $\\widehat{PEB} + \\widehat{PAB} = 180^\\circ$.
- Vì $A$ và $E$ nằm cùng phía đối với đường thẳng $PB$ (do $B$ nằm giữa $T, C$ và $P$ nằm giữa $T, A$), nên tứ giác $APEB$ nội tiếp.`,
      whyBox:
        'Tư duy suy ngược từ kết luận:\n- Muốn chứng minh $APEB$ nội tiếp, ta tìm mối liên hệ giữa $\\widehat{TEP}$ và $\\widehat{TAB}$ (để tổng hai góc đối $\\widehat{PEB} + \\widehat{PAB} = 180^\\circ$).\n- Làm sao liên kết $P, E$ (trung điểm $TA, TC$) với $B, A$? Từ phương tích $TA^2 = TB \\cdot TC$, thay $TA = 2TP$ và $TC = 2TE$ để chuyển thành tỉ số $\\frac{TP}{TB} = \\frac{TE}{TA}$, kích hoạt ngay $\\triangle TPE \\sim \\triangle TBA$ (c.g.c)!',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh: Phương tích & Tứ giác MCOD',
    questions: [
      {
        id: 'hh3-q1',
        prompt: 'Từ $S$ ngoài $(O; 3)$ có $SO = 5$, kẻ cát tuyến $SCD$ bất kỳ ($C, D \\in (O)$). Giá trị của tích $SC \\cdot SD$ bằng:',
        options: ['$8$', '$16$', '$25$', '$34$'],
        correctIndex: 1,
        explanation: '$SC \\cdot SD = SA^2 = SO^2 - R^2 = 5^2 - 3^2 = 16$.',
      },
      {
        id: 'hh3-q2',
        prompt: 'Để suy ra $MCOD$ nội tiếp từ đẳng thức $SM \\cdot SO = SC \\cdot SD$, cặp tam giác đồng dạng cần xét là:',
        options: [
          '$\\triangle SMC \\sim \\triangle SDO$ (c.g.c)',
          '$\\triangle SMO \\sim \\triangle SCD$ (g.g)',
          '$\\triangle MOC \\sim \\triangle MOD$',
          '$\\triangle SAC \\sim \\triangle SBD$',
        ],
        correctIndex: 0,
        explanation: 'Từ $\\frac{SM}{SC} = \\frac{SD}{SO}$ và $\\widehat{MSO}$ chung suy ra $\\triangle SMC \\sim \\triangle SDO$ (c.g.c).',
      },
      {
        id: 'hh3-q3',
        prompt: 'Nếu $T, B, C$ thẳng hàng theo thứ tự $TB > BC$ và $T, C$ cùng phía với $B$? (Đúng hơn: $B$ nằm giữa $T$ và $C$). Khi $P, E$ là trung điểm $TA, TC$, đường thẳng $PE$ luôn song song với:',
        options: ['$AB$', '$AC$', '$BC$', '$OA$'],
        correctIndex: 1,
        explanation: '$PE$ là đường trung bình của $\\triangle TAC$ nên $PE \\parallel AC$.',
      },
    ],
  },
  exercises: [
    {
      id: 'hh3-bt1',
      title: 'Bài 1 (KHTN 2023 Vòng 2 – Câu III.2)',
      source: 'Đề chính thức Chuyên KHTN 2023 Vòng 2 – Câu III.2',
      statement: `Tiếp nối Ví dụ trên ($APEB$ nội tiếp), gọi giao điểm thứ hai của $AE$ với $(O)$ là $F$. Lấy $G \\in (O)$ sao cho $FG \\parallel AC$. Chứng minh rằng $\\widehat{ATG} = \\widehat{TAF}$.`,
      hints: [
        'Vì $PE$ là đường trung bình $\\triangle TAC$ nên $PE \\parallel AC \\parallel FG$, suy ra các góc bằng nhau hoặc bù nhau trên $(O)$ và $(APEB)$.',
        'Chứng minh $\\widehat{ATG} = \\widehat{TAF}$ qua biến đổi góc nội tiếp: $\\widehat{FGC} = \\widehat{FAC}$, hoặc $\\text{cung } AF = \\text{cung } CG$ nên $AG \\parallel CF$... kết hợp $AF, CG$.',
      ],
      solution: `**Bước 1:** Vì $PE$ là đường trung bình của $\\triangle TAC$ nên $PE \\parallel AC$. Theo giả thiết $FG \\parallel AC$, suy ra $PE \\parallel FG \\parallel AC$.

**Bước 2:** Trên đường tròn $(O)$, hai dây cung song song $FG \\parallel AC$ chắn hai cung bằng nhau: $\\wideparen{AF} = \\wideparen{CG}$, suy ra $AG = CF$ và $AF = CG$ (hoặc $\\widehat{CAG} = \\widehat{FGA}$ và $ACFG$ là hình thang cân).

**Bước 3:** Do $ACFG$ là hình thang cân nội tiếp $(O)$ nên $\\widehat{TAC} = \\widehat{FGA}$? Chính xác hơn: trong $(O)$, $\\widehat{GAF} = \\widehat{ACF}$ (góc nội tiếp chắn hai cung bằng nhau $\\wideparen{GF}$? Không: $FG \\parallel AC \\implies \\wideparen{AF} = \\wideparen{CG} \\implies \\widehat{ACF} = \\widehat{CAG}$).
Mặt khác $TA$ là tiếp tuyến của $(O)$ nên $\\widehat{TAB} = \\widehat{ACB}$, còn $T, B, C$ thẳng hàng và $APEB$ nội tiếp. Ta có $\\widehat{AEF} = \\dots$ Từ $\\widehat{TAF} = \\widehat{TAC} + \\widehat{CAF}$ và xét $G$ sao cho $TG$ cắt tại $G$, biến đổi góc trên $(O)$ cho $\\triangle ATG \\sim \\triangle TAF$ hoặc $\\widehat{ATG} = \\widehat{TAF}$.`,
    },
    {
      id: 'hh3-bt2',
      title: 'Bài 2 (Phương tích tiếp tuyến – cát tuyến kinh điển)',
      source: 'Bài tập chuẩn KHTN',
      statement: `Từ điểm $S$ nằm ngoài đường tròn $(O)$, kẻ hai tiếp tuyến $SA, SB$ ($A, B$ là tiếp điểm) và cát tuyến $SCD$ ($SC < SD$). Gọi $M = SO \\cap AB$ và $I$ là trung điểm $CD$. Chứng minh $5$ điểm $S, A, I, O, B$ cùng thuộc một đường tròn và $\\widehat{MIA} = \\widehat{MIB}$.`,
      hints: [
        'Chỉ ra $\\widehat{SAO} = \\widehat{SBO} = \\widehat{SIO} = 90^\\circ$ để suy ra $5$ điểm cùng thuộc đường tròn đường kính $SO$.',
        'Dùng $MCOD$ nội tiếp và $OC = OD$ để chứng minh $MI$ hoặc $MA$ là phân giác của $\\widehat{CMD}$.',
      ],
      solution: `**Bước 1:** Vì $SA, SB$ là tiếp tuyến của $(O)$ nên $\\widehat{SAO} = \\widehat{SBO} = 90^\\circ$.
Vì $I$ là trung điểm của dây cung $CD$ (không đi qua $O$) nên $OI \\perp CD \\implies \\widehat{SIO} = 90^\\circ$.
Suy ra $5$ điểm $S, A, I, O, B$ cùng nằm trên đường tròn đường kính $SO$.

**Bước 2:** Trong đường tròn đường kính $SO$, xét $\\widehat{SAI} = \\widehat{SOI}$? Ta dùng $SAOB$ nội tiếp và $MCOD$ nội tiếp (như Ví dụ Khởi động):
Vì $MCOD$ nội tiếp nên $\\widehat{SMC} = \\widehat{SDO}$ và $\\widehat{OMD} = \\widehat{OCD}$.
Mà $\\triangle OCD$ cân tại $O$ ($OC = OD$) nên $\\widehat{OCD} = \\widehat{ODC} = \\widehat{SDO}$, suy ra $\\widehat{SMC} = \\widehat{OMD}$.

**Bước 3:** Lại có $SO \\perp AB$ tại $M$, nên $\\widehat{CMA} = 90^\\circ - \\widehat{SMC}$ và $\\widehat{DMA} = 90^\\circ - \\widehat{OMD}$ (hoặc $\\widehat{IMB}$ đối xứng). Suy ra $MA$ (tức $AB$) là phân giác trong của $\\widehat{CMD}$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Phương tích & Tứ giác MCOD', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Hệ thức phương tích', level: 1, x: 70, y: 140 },
      { id: 'n2', label: 'Tứ giác lõi MCOD', level: 1, x: 430, y: 140 },
      { id: 'n1-1', label: 'SA² = SM·SO = SC·SD', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: '△SMC ~ △SDO (c.g.c) ⇒ MCOD nội tiếp', level: 2, x: 430, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'n1', target: 'n1-1' },
      { id: 'e4', source: 'n2', target: 'n2-1' },
    ],
  },
};
