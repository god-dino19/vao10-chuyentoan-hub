export default {
  id: 'hh-3',
  title: 'Phương tích Tiếp tuyến – Cát tuyến & Tứ giác MCOD',
  part: 1,
  subject: 'Hình học phẳng',
  level: 'Nâng cao',
  examWeight: '1.5 – 2.0 điểm (Câu 3a–3b Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  geometryPresetId: 'hh-2',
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
    },
  ],
  exercises: [
    {
      id: 'hh3-bt1',
      title: 'Bài 1',
      source: 'Đề chính thức Chuyên KHTN 2023 Vòng 2 – Câu III.2',
      statement: `Tiếp nối Ví dụ trên, gọi giao điểm thứ hai của $AE$ với $(O)$ là $F$. Lấy $G \\in (O)$ sao cho $FG \\parallel AC$. Chứng minh rằng $\\widehat{ATG} = \\widehat{TAF}$.`,
      hint: `Để ý $PE$ là đường trung bình của $\\triangle TAC$ nên $PE \\parallel AC \\parallel FG$. Kết hợp tứ giác nội tiếp $APEB$ ở ý 1 và $\\text{cung } AF = \\text{cung } CG$ trên $(O)$.`,
      answer: `Từ $PE \\parallel AC \\parallel FG$ và tính chất góc nội tiếp trên $(O)$ và $(APEB)$, suy ra $\\triangle ATG \\sim \\triangle TAF$ hoặc cộng góc trực tiếp được $\\widehat{ATG} = \\widehat{TAF}$.`,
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
