export default {
  id: 'hh-1',
  title: 'Mô hình 1: Trực tâm & Đường tròn 9 điểm Euler',
  part: 1,
  subject: 'Hình học phẳng',
  level: 'Nền tảng',
  examWeight: '3.0 điểm (Câu 3a–3b Vòng 2)',
  estimatedTime: '55 phút',
  isPlaceholder: false,
  callouts: [
    {
      type: 'theorem',
      title: 'Cấu trúc Trực tâm & Định lý Đường tròn 9 điểm Euler',
      content: `Cho $\\triangle ABC$ nhọn nội tiếp đường tròn $(O; R)$, các đường cao $AD, BE, CF$ cắt nhau tại trực tâm $H$. Gọi $M_a, M_b, M_c$ là trung điểm $BC, CA, AB$ và $K_a, K_b, K_c$ là trung điểm $HA, HB, HC$.

1. **Tính chất đối xứng của trực tâm $H$:**
   - Điểm đối xứng của $H$ qua các cạnh $BC, CA, AB$ nằm trên $(O)$.
   - Điểm đối xứng của $H$ qua các trung điểm $M_a, M_b, M_c$ cũng nằm trên $(O)$ (chính là các điểm đối xứng của $A, B, C$ qua $O$).
2. **Hệ thức khoảng cách vàng:** $AH = 2 \\cdot OM_a$, $BH = 2 \\cdot OM_b$, $CH = 2 \\cdot OM_c$.
3. **Đường tròn 9 điểm Euler:** 9 điểm gồm 3 chân đường cao $(D, E, F)$, 3 trung điểm cạnh $(M_a, M_b, M_c)$ và 3 trung điểm đoạn nối đỉnh với trực tâm $(K_a, K_b, K_c)$ cùng nằm trên một đường tròn có:
   - Tâm $N_9$ là trung điểm của đoạn $OH$.
   - Bán kính $R_9 = \\frac{R}{2}$.
4. **Đường thẳng Euler:** Bốn điểm $O, G, N_9, H$ thẳng hàng và $\\overrightarrow{OH} = 3\\overrightarrow{OG} = 2\\overrightarrow{ON_9}$.`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết & 4 Hướng khai thác trong đề KHTN',
      content: `- **Thấy 2 đường cao $BE, CF$:** Lập tức đánh dấu 2 tứ giác nội tiếp kinh điển: $BFEC$ (nội tiếp đường tròn đường kính $BC$, tâm $M_a$) và $AEHF$ (nội tiếp đường tròn đường kính $AH$, tâm $K_a$).
- **Thấy tiếp tuyến tại $A$ của $(O)$:** Nhớ ngay tiếp tuyến này song song với $EF$ (do $\\widehat{xAB} = \\widehat{ACB} = \\widehat{AEF}$), suy ra $OA \\perp EF$.
- **Thấy đường kính $AA'$ của $(O)$:** $BHCA'$ là hình bình hành $\\implies H, M_a, A'$ thẳng hàng và $M_a$ là trung điểm $HA'$.`,
    },
    {
      type: 'warning',
      title: 'Cảnh báo lỗi sai hình học',
      content: `- **Trường hợp tam giác tù:** Khi $\\widehat{A} > 90^\\circ$, trực tâm $H$ và tâm $O$ nằm ngoài $\\triangle ABC$, khi đó góc tạo bởi các tia có thể đổi từ bù nhau sang bằng nhau. Luôn kiểm tra cấu hình nhọn/tù trước khi cộng góc.
- **Ngộ nhận thẳng hàng:** Không được mặc nhiên coi $O, G, H$ thẳng hàng nếu đề bài chưa cho phép dùng mà không chứng minh (có thể chứng minh nhanh trong 4 dòng bằng đường kính $AA'$ và trọng tâm $G$).`,
    },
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
  examples: [
    {
      id: 'hh1-ex1',
      title: 'Ví dụ 1 (Nền tảng — Hình bình hành $BHCA\'$ & Hệ thức $AH = 2OM_a$)',
      statement: `Cho $\\triangle ABC$ nhọn nội tiếp đường tròn $(O)$, trực tâm $H$. Gọi $M_a$ là trung điểm $BC$ và $A'$ là điểm đối xứng với $A$ qua $O$. Chứng minh rằng:
1. Tứ giác $BHCA'$ là hình bình hành, từ đó suy ra $H, M_a, A'$ thẳng hàng.
2. $AH = 2 \\cdot OM_a$.`,
      hint: `Vì $AA'$ là đường kính của $(O)$ nên $\\widehat{ABA'} = \\widehat{ACA'} = 90^\\circ$. Hãy so sánh các cặp cạnh song song với $BH$ và $CH$.`,
      solution: `**1. Chứng minh $BHCA'$ là hình bình hành:**
Vì $AA'$ là đường kính của $(O)$ nên $\\widehat{ABA'} = 90^\\circ$ và $\\widehat{ACA'} = 90^\\circ$ (góc nội tiếp chắn nửa đường tròn).
- Ta có $A'B \\perp AB$ và $CH \\perp AB \\implies A'B \\parallel CH$.
- Tương tự, $A'C \\perp AC$ và $BH \\perp AC \\implies A'C \\parallel BH$.

Suy ra tứ giác $BHCA'$ là hình bình hành.
Do $M_a$ là trung điểm đường chéo $BC$ nên $M_a$ cũng là trung điểm của đường chéo $HA'$, hay $H, M_a, A'$ thẳng hàng.

**2. Chứng minh $AH = 2 \\cdot OM_a$:**
Xét $\\triangle AA'H$ có $O$ là trung điểm $AA'$ và $M_a$ là trung điểm $HA'$.
Do đó $OM_a$ là đường trung bình của $\\triangle AA'H$, suy ra $OM_a = \\frac{1}{2} AH$, hay $AH = 2 \\cdot OM_a$.`,
    },
    {
      id: 'hh1-ex2',
      title: 'Ví dụ 2 (Nâng cao — Chứng minh Đường tròn 9 điểm Euler)',
      statement: `Với giả thiết như Mô hình 1, gọi $D, E, F$ là chân các đường cao, $M_a, M_b, M_c$ là trung điểm các cạnh và $K_a, K_b, K_c$ là trung điểm $HA, HB, HC$. Chứng minh 9 điểm $D, E, F, M_a, M_b, M_c, K_a, K_b, K_c$ cùng thuộc một đường tròn tâm $N_9$ (trung điểm $OH$) bán kính $R/2$.`,
      hint: `Hãy chứng minh $M_a K_a$ là đường kính của đường tròn đi qua $D$ (vì $\\widehat{M_a D K_a} = 90^\\circ$) và $N_9$ chính là trung điểm của $M_a K_a$ nhờ hình bình hành $OM_a K_a A$!`,
      solution: `Ta chứng minh với $M_a, K_a, D$; các bộ điểm còn lại hoàn toàn tương tự.

**Bước 1: Chứng minh $N_9$ là trung điểm của $M_a K_a$ và $N_9 K_a = \\frac{R}{2}$:**
Theo Ví dụ 1, $OM_a \\parallel AH$ và $OM_a = \\frac{1}{2} AH$.
Mà $K_a$ là trung điểm $AH$ nên $AK_a = HK_a = \\frac{1}{2} AH$.
- Tứ giác $OM_a K_a H$ có $OM_a \\parallel HK_a$ và $OM_a = HK_a$ nên là **hình bình hành**.
- Suy ra hai đường chéo $OH$ và $M_a K_a$ cắt nhau tại trung điểm $N_9$ của mỗi đường.
- Tương tự, $OM_a K_a A$ cũng là hình bình hành nên $M_a K_a = OA = R$.

Do đó: $N_9 M_a = N_9 K_a = \\frac{1}{2} M_a K_a = \\frac{R}{2}$.

**Bước 2: Chứng minh $D$ thuộc đường tròn đường kính $M_a K_a$:**
Vì $AD \\perp BC$ tại $D$ nên $\\triangle K_a D M_a$ vuông? Chưa vội! Chú ý $K_a$ nằm trên $AD$, nên $K_a D \\perp D M_a$ hay $\\widehat{K_a D M_a} = 90^\\circ$.
Suy ra $D$ nằm trên đường tròn đường kính $M_a K_a$, tức là $N_9 D = \\frac{R}{2}$.

Hoàn toàn tương tự, $N_9$ cũng là trung điểm $M_b K_b, M_c K_c$ và $N_9 E = N_9 F = \\frac{R}{2}$.
Vậy cả 9 điểm cùng thuộc đường tròn $(N_9; R/2)$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Mô hình 1: Trực tâm & Đường tròn Euler', level: 0, x: 280, y: 20 },
      { id: 'n1', label: 'Đối xứng & Đường kính AA\'', level: 1, x: 40, y: 145 },
      { id: 'n2', label: 'Đường tròn 9 điểm (N₉; R/2)', level: 1, x: 300, y: 145 },
      { id: 'n3', label: 'Tứ giác nội tiếp & Góc', level: 1, x: 560, y: 145 },
      { id: 'n1-1', label: 'BHCA\' là hình bình hành', level: 2, x: 10, y: 265 },
      { id: 'n1-2', label: 'AH = 2 · OMa', level: 2, x: 175, y: 265 },
      { id: 'n2-1', label: 'D, E, F | Ma, Mb, Mc | Ka, Kb, Kc', level: 2, x: 325, y: 265 },
      { id: 'n2-2', label: 'N₉ là trung điểm OH & MaKa', level: 2, x: 495, y: 265 },
      { id: 'n3-1', label: 'BFEC (đk BC) & AEHF (đk AH)', level: 2, x: 660, y: 265 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'root', target: 'n3' },
      { id: 'e4', source: 'n1', target: 'n1-1' },
      { id: 'e5', source: 'n1', target: 'n1-2' },
      { id: 'e6', source: 'n2', target: 'n2-1' },
      { id: 'e7', source: 'n2', target: 'n2-2' },
      { id: 'e8', source: 'n3', target: 'n3-1' },
    ],
  },
};
