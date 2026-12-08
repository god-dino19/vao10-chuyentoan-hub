export default {
  id: 'hh-2',
  title: 'Đường tròn 9 điểm Euler & Đường thẳng Euler',
  part: 1,
  subject: 'Hình học phẳng',
  level: 'Nền tảng',
  examWeight: '1.5 – 2.0 điểm (Câu 3a–3b Vòng 1 & Vòng 2)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  geometryPresetId: 'hh-1',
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
      content: `Cho $\\triangle ABC$ nhọn ngoại tiếp $(O; R)$, trực tâm $H$, trọng tâm $G$, $N_9$ là trung điểm $OH$.
- **9 điểm cùng thuộc đường tròn tâm $N_9$, bán kính $R_9 = \\frac{R}{2}$:**
  1. $3$ chân đường cao: $D, E, F$.
  2. $3$ trung điểm cạnh: $M_a, M_b, M_c$.
  3. $3$ trung điểm các đoạn nối đỉnh với trực tâm: $P_a, P_b, P_c$ (trung điểm $HA, HB, HC$).
- **Đường thẳng Euler:** $O, G, N_9, H$ thẳng hàng theo thứ tự đó với $HG = 2GO$ và $NO = NH$.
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
    },
  ],
  exercises: [
    {
      id: 'hh2-bt1',
      title: 'Bài 1',
      source: 'Đề thi Chuyên KHTN 2021 Vòng 2 – Câu III.1',
      statement: `Cho hình thoi $ABCD$ ($\\widehat{BAD} < 90^\\circ$) có đường tròn nội tiếp $(O)$. Các điểm $M \\in CB, N \\in CD$ sao cho $MN$ tiếp xúc $(O)$ tại $P$, $\\triangle CMN$ nhọn, không cân. $MN$ cắt $AB, AD$ tại $E, F$. Gọi $K, L$ là trực tâm $\\triangle BME, \\triangle DNF$. Chứng minh $OP$ đi qua trung điểm $I$ của $KL$.`,
      hint: `Vì $OP \\perp EF$, $BK \\perp EF$ và $DL \\perp EF$ nên $BK \\parallel OP \\parallel DL$. Sử dụng tính chất hình bình hành/hình thang vuông để chứng minh $P$ là trung điểm hình chiếu của $K, L$ lên $EF$.`,
      answer: `Từ $BK \\parallel OP \\parallel DL$ suy ra $OP$ là đường trung bình của hình thang $BKLD$ (hay đi qua trung điểm $I$ của $KL$).`,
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
