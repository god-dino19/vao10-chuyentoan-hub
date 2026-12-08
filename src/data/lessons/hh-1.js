export default {
  id: 'hh-1',
  title: 'Trực tâm H, 6 tứ giác nội tiếp & Đường kính AA\'',
  part: 1,
  subject: 'Hình học phẳng',
  level: 'Nền tảng',
  examWeight: '1.5 – 2.0 điểm (Câu 3a–3b Vòng 1 & Vòng 2)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  geometryPresetId: 'hh-1',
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
    },
  ],
  exercises: [
    {
      id: 'hh1-bt1',
      title: 'Bài 1',
      source: 'Đề thi Chuyên Tin Hà Nội 2022 – Câu III',
      statement: `Cho $\\triangle ABC$ nhọn ($AB < AC$) nội tiếp $(O)$, ba đường cao $AD, BE, CF$ đồng quy tại $H$. Gọi $I, K$ lần lượt là trung điểm $EF, BC$. Chứng minh $AI \\cdot HI = AK \\cdot HK$? *(Gợi ý kiểm chứng hệ thức tâm đường tròn ngoại tiếp $AEHF$ và $BCEF$)* và $AH$ là tiếp tuyến của $(IHK)$.`,
      hint: `Để ý $I$ là tâm đường tròn ngoại tiếp tứ giác $AEHF$ và $K$ là tâm đường tròn ngoại tiếp tứ giác $BCEF$. Dùng tính chất trung tuyến tương ứng trong hai cặp tam giác đồng dạng $\\triangle AEF \\sim \\triangle ABC$ và $\\triangle HEF \\sim \\triangle HBC$.`,
      answer: `Chứng minh $\\widehat{AHI} = \\widehat{AKH}$ (hoặc $\\triangle AHI \\sim \\triangle AKH$) để suy ra $AH$ tiếp xúc với $(IHK)$.`,
    },
    {
      id: 'hh1-bt2',
      title: 'Bài 2',
      source: 'Đề kiểm tra KHTN 2020 Vòng 1 – Đợt 1',
      statement: `Cho $\\triangle ABC$ nhọn ($AB < AC$) nội tiếp $(O)$, đường cao $AD, BE, CF$ cắt nhau tại $H$. Gọi $M$ là trung điểm $BC$. Tia $MH$ cắt $(O)$ tại $K'$. Chứng minh $AK'$ là đường kính của $(O)$ và $\\widehat{H K' A} = 90^\\circ$? *(Thực chất $H, M, K'$ thẳng hàng với $K'$ đối xứng $A$ qua $O$)*.`,
      hint: `Kẻ đường kính $AK'$ của $(O)$ rồi chứng minh $BHCK'$ là hình bình hành, suy ra hai đường chéo $BC$ và $HK'$ cắt nhau tại trung điểm $M$ của mỗi đường.`,
      answer: `Tứ giác $BHCK'$ là hình bình hành nên tia $MH$ đi qua $K'$ đối xứng $A$ qua $O$.`,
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
