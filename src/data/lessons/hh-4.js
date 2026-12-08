export default {
  id: 'hh-4',
  title: 'Hàng điểm điều hòa & Đường đối cực sơ cấp',
  part: 1,
  subject: 'Hình học phẳng',
  level: 'Nâng cao',
  examWeight: '1.5 – 2.0 điểm (Câu 3b–3c Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  geometryPresetId: 'hh-2',
  geogebraCommands: [
    'O = (0, 0), cO = Circle(O, 3), S = (-5, 0)',
    'Tangent(S, cO) // Tiếp điểm A, B',
    'pS = Polar(S, cO) // Trùng khít đường thẳng AB',
    'D = (0, 3), C = Intersect(Line(S, D), cO, 1)',
    'I = Intersect(Line(A, B), Line(C, D))',
    'K = Intersect(Tangent(C, cO), Tangent(D, cO))',
  ],
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào định lý',
      content: `- Nếu bạn đứng ở điểm $S$ ngoài đường tròn $(O)$, vẽ hai tiếp tuyến chạm vào $(O)$ tại $A, B$, rồi nối dây $AB$, thì đường thẳng $AB$ giống như "đường chân trời" của điểm $S$ đối với $(O)$.
- Bây giờ bạn bắn một tia $SCD$ xuyên qua đường tròn, rồi kẻ hai tiếp tuyến tại $C$ và $D$ cắt nhau tại $K$. Kỳ diệu là dù bạn xoay cát tuyến $SCD$ đi góc nào, giao điểm $K$ **luôn trượt đúng trên đường thẳng $AB$**! Và bốn điểm $(S, I; C, D)$ trên cát tuyến lúc nào cũng chia nhau theo tỉ lệ vàng $\\frac{SC}{SD} = \\frac{IC}{ID}$ (gọi là hàng điểm điều hòa).`,
    },
    {
      type: 'theorem',
      title: 'Tính chất Hàng điểm điều hòa & Đường đối cực',
      content: `Với hai tiếp tuyến $SA, SB$, cát tuyến $SCD$ cắt $AB$ tại $I$, giao hai tiếp tuyến tại $C, D$ là $K$:
- **Phân giác tại $M = SO \\cap AB$:** Từ $MCOD$ nội tiếp và $OC = OD$, suy ra $MA$ ($AB$) là phân giác trong và $MS$ ($SO$) là phân giác ngoài của $\\widehat{CMD}$.
- **Hàng điểm điều hòa $(S, I; C, D) = -1$:**
$$\\frac{SC}{SD} = \\frac{IC}{ID} \\iff \\frac{2}{SI} = \\frac{1}{SC} + \\frac{1}{SD} \\iff SC \\cdot SD = SI \\cdot SN$$
  *(với $N$ là trung điểm $CD$).*
- **Tứ giác điều hòa $ACBD$:** $AC \\cdot BD = AD \\cdot BC = \\frac{1}{2}AB \\cdot CD$.
- **Đường đối cực (La Hire sơ cấp):** $K$ luôn nằm trên $AB$, và $OK \\perp CD$ tại trung điểm $N$ của $CD$ ($ON \\cdot OK = R^2$).`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy hai tiếp tuyến tại $C, D$ cắt nhau tại $K$ và hỏi thẳng hàng với $A, B$:** Đừng gọi tên định lý La Hire, hãy hạ $KH \\perp SO$ rồi chứng minh $OH \\cdot OS = R^2 = OM \\cdot OS \\implies H \\equiv M$ chỉ trong 5 dòng!`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Dùng thẳng hàng điểm điều hòa hay Định lý La Hire mà không chứng minh:** Trong bài thi vào 10 Chuyên KHTN, không được mặc nhiên công nhận $(S, I; C, D) = -1$ hay $K \\in AB$; luôn chứng minh lại nhanh qua tứ giác nội tiếp $MCOD$ hoặc $OH \\cdot OS = R^2$.`,
    },
  ],
  examples: [
    {
      id: 'hh4-ex1',
      title: 'Ví dụ (Mô hình Cực – Đối cực sơ cấp chuẩn phòng thi)',
      statement: `Từ điểm $S$ nằm ngoài đường tròn $(O)$, kẻ hai tiếp tuyến $SA, SB$ ($A, B$ là tiếp điểm) và cát tuyến $SCD$ ($SC < SD$). Gọi $K$ là giao điểm hai tiếp tuyến của $(O)$ tại $C$ và $D$. Chứng minh rằng ba điểm $A, B, K$ thẳng hàng.`,
      hint: `Gọi $M = SO \\cap AB$ và $N = OK \\cap CD$. Kẻ $KH \\perp SO$ ($H \\in SO$), chứng minh $\\triangle OHK \\sim \\triangle ONS$ để suy ra $OH \\cdot OS = ON \\cdot OK = R^2 = OM \\cdot OS$.`,
      solution: `- Gọi $M = SO \\cap AB$, $N = OK \\cap CD$. Vì $SA, SB$ là tiếp tuyến của $(O)$ nên $SO \\perp AB$ tại $M$ và $OM \\cdot OS = OA^2 = R^2$.
- Tương tự, vì $KC, KD$ là tiếp tuyến của $(O)$ nên $OK \\perp CD$ tại $N$ và $ON \\cdot OK = OC^2 = R^2$.
- Kẻ $KH \\perp SO$ ($H \\in SO$). Khi đó $\\widehat{KHO} = \\widehat{SNO} = 90^\\circ$.
- Xét hai tam giác vuông $\\triangle OHK$ và $\\triangle ONS$ có chung góc nhọn $\\widehat{NOS}$, suy ra $\\triangle OHK \\sim \\triangle ONS$ (g.g), do đó:
$$\\frac{OH}{ON} = \\frac{OK}{OS} \\implies OH \\cdot OS = ON \\cdot OK = R^2$$
- Mặt khác $OM \\cdot OS = R^2$, suy ra $OH = OM$. Vì $H$ và $M$ cùng nằm trên tia $OS$ nên $H \\equiv M$, tức $KM \\perp SO$.
- Lại có $AB \\perp SO$ tại $M$, nên qua $M$ chỉ có duy nhất một đường thẳng vuông góc với $SO$, suy ra $K \\in AB$. Vậy $A, B, K$ thẳng hàng.`,
    },
  ],
  exercises: [
    {
      id: 'hh4-bt1',
      title: 'Bài 1',
      source: 'Đề kiểm tra KHTN – Hàng điểm điều hòa',
      statement: `Cho $(O)$ và hai tiếp tuyến $SA, SB$. Đường thẳng qua $S$ cắt $(O)$ tại $C, D$ ($SC < SD$). Gọi $M$ là trung điểm $AB$, $I = AB \\cap CD$. Chứng minh $\\frac{SC}{SD} = \\frac{IC}{ID}$ bằng phương pháp phân giác tại $M$.`,
      hint: `Chứng minh $MCOD$ nội tiếp như ở bài trước, từ $OC = OD$ suy ra $MA$ là phân giác trong và $MS$ là phân giác ngoài của $\\widehat{CMD}$.`,
      answer: `Áp dụng tính chất đường phân giác trong và ngoài của $\\triangle MCD$ tại đỉnh $M$ cho cặp điểm $I, S$ trên $CD$.`,
    },
    {
      id: 'hh4-bt2',
      title: 'Bài 2',
      source: 'Đề thi Chuyên KHTN 2026 Vòng 1 – Câu 3',
      statement: `Cho hình thoi $ABCD$ ($\\widehat{BAD} < 90^\\circ$). Trên $AD$ lấy $M$ ($M \\ne A, D$), $CM \\cap AB = Q$. Trên $AB$ lấy $N$ ($N \\ne A, B$), $CN \\cap AD = R$. Gọi $(O)$ là đường tròn tiếp xúc $AB, AD$ tại $B, D$. Tiếp tuyến qua $R$ (khác $RD$) và qua $Q$ (khác $QB$) của $(O)$ cắt nhau tại $P$, $S = AP \\cap QR$. Chứng minh $CS$ đi qua trung điểm $MN$.`,
      hint: `Chứng minh $\\frac{BN}{BQ} = \\frac{DM}{DR}$, sau đó dùng tính chất tiếp tuyến từ $P, Q, R$ tới $(O)$ và định lý Menelaus/Ceva cho $\\triangle AQR$.`,
      answer: `Kết hợp tỉ số Thalès từ hình thoi và tiếp tuyến bằng nhau từ $Q, R, P$ tới $(O)$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Hàng điểm điều hòa & Đối cực', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Phân giác tại M', level: 1, x: 60, y: 140 },
      { id: 'n2', label: 'Hàng điều hòa (S,I;C,D)=-1', level: 1, x: 290, y: 140 },
      { id: 'n3', label: 'Đường đối cực AB', level: 1, x: 520, y: 140 },
      { id: 'n1-1', label: 'MA trong, MS ngoài của ∠CMD', level: 2, x: 20, y: 260 },
      { id: 'n2-1', label: 'SC/SD = IC/ID ⇔ 2/SI = 1/SC + 1/SD', level: 2, x: 270, y: 260 },
      { id: 'n3-1', label: 'OH · OS = ON · OK = R² ⇒ K ∈ AB', level: 2, x: 520, y: 260 },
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
