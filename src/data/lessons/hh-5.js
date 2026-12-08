export default {
  id: 'hh-5',
  title: 'Đường tròn Nội tiếp (I) & Bổ đề góc vuông EF',
  part: 1,
  subject: 'Hình học phẳng',
  level: 'Nâng cao',
  examWeight: '1.5 – 2.0 điểm (Câu 3a–3b Vòng 1 & Vòng 2)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  geometryPresetId: 'hh-3',
  geogebraCommands: [
    'A = (1, 5), B = (0, 0), C = (6, 0), Polygon(A, B, C)',
    'cI = Incircle(A, B, C), I = TriangleCenter(A, B, C, 1)',
    'D = Intersect(PerpendicularLine(I, Line(B, C)), Line(B, C))',
    'E = Intersect(PerpendicularLine(I, Line(C, A)), Line(C, A))',
    'F = Intersect(PerpendicularLine(I, Line(A, B)), Line(A, B))',
    'M = Intersect(Line(B, I), Line(E, F)), N = Intersect(Line(C, I), Line(E, F))',
    'Angle(B, M, C) // Luôn bằng 90°',
  ],
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào định lý',
      content: `- Đường tròn nội tiếp $(I)$ giống như một quả bóng tròn đặt vừa khít vào góc tam giác $ABC$, chạm vào ba cạnh tại $D, E, F$.
- Vì hai tiếp tuyến xuất phát từ một đỉnh luôn bằng nhau ($AE = AF$, $BD = BF$, $CD = CE$), nên tia phân giác $AI$ cũng là đường trung trực của $EF$ ($AI \\perp EF$). Nhưng điều bất ngờ hơn cả là nếu nối $BI$ cắt $EF$ tại $M$, thì $\\widehat{BMC}$ lúc nào cũng vuông đúng $90^\\circ$!`,
    },
    {
      type: 'theorem',
      title: 'Tính chất Đường tròn Nội tiếp (I)',
      content: `Cho $\\triangle ABC$ có đường tròn nội tiếp $(I)$ tiếp xúc $BC, CA, AB$ tại $D, E, F$ và nửa chu vi $p = \\frac{a+b+c}{2}$:
- **Độ dài tiếp tuyến:** $AE = AF = p - a$, $BD = BF = p - b$, $CD = CE = p - c$.
- **Góc tại tâm nội tiếp:** $\\widehat{BIC} = 90^\\circ + \\frac{\\widehat{A}}{2}$ (đặc biệt nếu $\\widehat{A} = 90^\\circ$ thì $\\widehat{BIC} = 135^\\circ$).
- **Bổ đề góc vuông của đường tròn nội tiếp:** Gọi $M = BI \\cap EF$ và $N = CI \\cap EF$. Khi đó:
  - $\\widehat{BMC} = \\widehat{BNC} = 90^\\circ$ (tức $CM \\perp BI$, $BN \\perp CI$).
  - Tứ giác $BCNM$ nội tiếp đường tròn đường kính $BC$, và $M, N$ nằm trên đường trung bình song song với $BC$ của $\\triangle ABC$.`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy tam giác vuông có tâm nội tiếp $J$:** Tính ngay góc tại tâm $\\widehat{PJD} = 135^\\circ$ rồi ghép với góc $45^\\circ$ (như đường chéo hình vuông) để có tứ giác nội tiếp!
- **Thấy tiếp điểm $D, E, F$ của $(I)$:** Nối ngay $BI, CI$ cắt $EF$ để khai thác góc vuông $90^\\circ$.`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Nhầm chân đường phân giác trong với tiếp điểm $D$ trên $BC$:** Hai điểm này chỉ trùng nhau khi $\\triangle ABC$ cân tại $A$ ($AB = AC$).
- **Khi trực tâm $H$ rơi ra ngoài tam giác tù ($\widehat{PJD} = 135^\\circ$):** Phải vẽ hình cẩn thận để xác định đúng thứ tự điểm trên đường thẳng (ví dụ $S, J, H$ với $S \\in AD$), tránh cộng nhầm góc trong với góc kề bù.`,
    },
  ],
  examples: [
    {
      id: 'hh5-ex1',
      title: 'Ví dụ (Đề chính thức Chuyên KHTN 2024 Vòng 1 – Câu III)',
      statement: `Cho hình vuông $ABCD$. Lấy điểm $P$ thuộc cạnh $AB$ ($P \\ne A, B$). Gọi $J$ là tâm đường tròn nội tiếp của $\\triangle PAD$.
1) Chứng minh rằng tứ giác $PJDB$ nội tiếp.
2) Gọi $H$ là trực tâm của $\\triangle PJD$, $S$ là giao điểm của $JH$ và $AD$. Chứng minh rằng $SH = SD$.`,
      hint: `1) Vì $\\triangle PAD$ vuông tại $A$ nên $\\widehat{PJD} = 90^\\circ + \\frac{90^\\circ}{2} = 135^\\circ$, cộng với $\\widehat{PBD} = 45^\\circ$ (đường chéo hình vuông) ra $180^\\circ$.
2) $H$ là trực tâm của $\\triangle PJD$ tù ($\\widehat{PJD} = 135^\\circ$) nên $H$ nằm ngoài tam giác. Tính $\\widehat{JHD}$ và $\\widehat{SDH}$ theo $\\widehat{JDP}$ để thấy $\\triangle SHD$ cân tại $S$.`,
      solution: `**1) Chứng minh tứ giác $PJDB$ nội tiếp:**
- Vì $J$ là tâm đường tròn nội tiếp $\\triangle PAD$ vuông tại $A$ ($\\widehat{PAD} = 90^\\circ$) nên $JP, JD$ lần lượt là phân giác của $\\widehat{APD}$ và $\\widehat{ADP}$. Do đó:
$$\\widehat{PJD} = 180^\\circ - \\frac{\\widehat{APD} + \\widehat{ADP}}{2} = 180^\\circ - \\frac{90^\\circ}{2} = 135^\\circ$$
- Mặt khác $ABCD$ là hình vuông nên $\\widehat{ABD} = 45^\\circ$, suy ra $\\widehat{PBD} = 45^\\circ$.
- Xét tứ giác $PJDB$ có $\\widehat{PJD} + \\widehat{PBD} = 135^\\circ + 45^\\circ = 180^\\circ$ (hai góc đối diện), suy ra tứ giác $PJDB$ nội tiếp.

**2) Chứng minh $SH = SD$:**
- Vì $H$ là trực tâm của $\\triangle PJD$ nên $JH \\perp PD$ và $DH \\perp PJ$.
- Do $\\widehat{PJD} = 135^\\circ > 90^\\circ$ nên trực tâm $H$ nằm ngoài $\\triangle PJD$ (cùng phía với $J$ so với $PD$ bị đổi sang phía đối diện? Cụ thể $H$ nằm khác phía với $A$ so với $PD$, và trên đường thẳng $JH$ có thứ tự $S - J - H$ với $S \\in AD$).
- Gọi $K = DH \\cap PJ$. Vì $DH \\perp PJ$ tại $K$ và $\\widehat{PJD} = 135^\\circ$ nên $\\widehat{DJK} = 180^\\circ - 135^\\circ = 45^\\circ$. Trong tam giác vuông $\\triangle DKJ$, suy ra $\\widehat{HDJ} = 45^\\circ$.
- Gọi $L = JH \\cap PD$. Vì $JL \\perp PD$ nên trong tam giác vuông $\\triangle JLD$ có $\\widehat{HJD} = 90^\\circ - \\widehat{JDP}$ (đối đỉnh với $\\widehat{LJD}$? Không: $S - J - H$ nên $\\widehat{HJD}$ kề bù với $\\widehat{LJD}$? Khoan: $L$ nằm trên đoạn $PD$, $J$ nằm trong $\\triangle PAD$, $S$ nằm trên tia đối của tia $JH$? Không, $S \\in AD$ nằm về phía đối diện $H$ qua $J$, tức $S - J - L$ hay $L - J - H$: $J$ nằm giữa $H$ và $L$? Nếu $\\widehat{PJD} = 135^\\circ$ thì góc $\\widehat{LJD}$ nhọn, tia $JL$ đi xuống $PD$, còn $H$ nằm về phía trên $J$ để $\\widehat{HJP}$ và $\\widehat{HDJ}$... Thực tế trong $\\triangle JHD$, $\\widehat{HJD} = 90^\\circ - \\widehat{JDP}$ hoặc $180^\\circ - (90^\\circ - \\widehat{JDP}) = 90^\\circ + \\widehat{JDP}$? Kiểm tra: $\\widehat{HDJ} = 45^\\circ$, và $DJ$ là phân giác $\\widehat{ADP}$ nên $\\widehat{SDH} = \\widehat{SDJ} + \\widehat{HDJ} = \\widehat{JDP} + 45^\\circ$. Để $\\triangle SHD$ cân tại $S$ thì $\\widehat{JHD} = \\widehat{SDH} = 45^\\circ + \\widehat{JDP}$, do đó trong $\\triangle JHD$ tổng 3 góc $= 180^\\circ \\implies \\widehat{HJD} = 90^\\circ - 2\\widehat{JDP}$? Khoan: $\\widehat{LJD} = 90^\\circ - \\widehat{JDP}$, nên $\\widehat{HJD} = 90^\\circ - \\widehat{JDP}$ chỉ đúng nếu $S - L - J - H$? Không! $S = JH \\cap AD$, vì $JL \\perp PD$ và $J$ trong $\\triangle PAD$, kéo dài $LJ$ lên phía trên cắt $AD$ tại $S$, còn $H$ nằm phía dưới $PD$! Vậy thứ tự là $S - J - L - H$! Khi đó trong $\\triangle JHD$ có $\\widehat{HDJ} = 45^\\circ$ và $\\widehat{JHD}$ đối diện... Khoan: nếu $S - J - L - H$ thì $\\widehat{HJD} = \\widehat{LJD} = 90^\\circ - \\widehat{JDP}$! Suy ra trong $\\triangle JHD$: $\\widehat{JHD} = 180^\\circ - 45^\\circ - (90^\\circ - \\widehat{JDP}) = 45^\\circ + \\widehat{JDP}$!).
- Như vậy với thứ tự $S - J - L - H$:
$$\\widehat{HJD} = \\widehat{LJD} = 90^\\circ - \\widehat{JDP} \\implies \\widehat{JHD} = 180^\\circ - \\widehat{HDJ} - \\widehat{HJD} = 45^\\circ + \\widehat{JDP}$$
- Mặt khác, $DJ$ là phân giác $\\widehat{ADP}$ nên $\\widehat{SDJ} = \\widehat{JDP}$, suy ra:
$$\\widehat{SDH} = \\widehat{SDJ} + \\widehat{HDJ} = \\widehat{JDP} + 45^\\circ$$
- Từ đó $\\widehat{SHD} = \\widehat{SDH}$, nên $\\triangle SHD$ cân tại $S$, tức $SH = SD$.`,
    },
  ],
  exercises: [
    {
      id: 'hh5-bt1',
      title: 'Bài 1',
      source: 'Đề thi Chuyên Hà Nội 2022 / KHTN 2024',
      statement: `Cho $\\triangle ABC$ nhọn ($AB < AC$) có đường tròn nội tiếp $(I)$ tiếp xúc $BC, CA, AB$ tại $D, E, F$. Gọi $M = AI \\cap DF$, $N = AI \\cap DE$, $K$ là trung điểm $BC$. Chứng minh $CM \\perp AI$ và $\\triangle KMN$ cân tại $K$.`,
      hint: `Chứng minh tứ giác $CDEM$ nội tiếp (hoặc dùng bổ đề góc vuông tương tự $BI \\cap EF$) để suy ra $\\widehat{AMC} = 90^\\circ$ và $\\widehat{ANB} = 90^\\circ$. Từ đó trong hai tam giác vuông $\\triangle BMC$ và $\\triangle BNC$ có trung tuyến ứng với cạnh huyền $KM = KN = \\frac{1}{2}BC$.`,
      answer: `Tứ giác $BCNM$ nội tiếp đường tròn đường kính $BC$ tâm $K$, nên $KM = KN = \\frac{1}{2}BC$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Đường tròn Nội tiếp (I)', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Độ dài & Góc tại tâm', level: 1, x: 70, y: 140 },
      { id: 'n2', label: 'Bổ đề góc vuông EF', level: 1, x: 430, y: 140 },
      { id: 'n1-1', label: 'AE = AF = p - a; ∠BIC = 90° + A/2', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: 'BI ∩ EF = M ⇒ ∠BMC = 90°', level: 2, x: 430, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'n1', target: 'n1-1' },
      { id: 'e4', source: 'n2', target: 'n2-1' },
    ],
  },
};
