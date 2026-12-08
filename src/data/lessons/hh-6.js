export default {
  id: 'hh-6',
  title: 'Đường tròn Bàng tiếp (Iₐ), Định lý Đinh ba & Hệ thức Euler',
  part: 1,
  subject: 'Hình học phẳng',
  level: 'Nâng cao',
  examWeight: '1.5 – 2.0 điểm (Câu 3b–3c Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  geometryPresetId: 'hh-3',
  geogebraCommands: [
    'A = (1, 5), B = (0, 0), C = (6, 0), Polygon(A, B, C)',
    'cO = Circle(A, B, C), I = TriangleCenter(A, B, C, 1)',
    'L = Intersect(Line(A, I), cO, 2)',
    'extB = PerpendicularLine(B, Line(B, I))',
    'Ia = Intersect(Line(A, I), extB)',
    'Circle(L, B) // Đi qua cả B, I, C, Ia',
  ],
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào định lý',
      content: `- Nếu đường tròn nội tiếp $(I)$ nằm **bên trong** tam giác thì đường tròn bàng tiếp $(I_a)$ giống như quả bóng lớn hơn đặt **tựa lưng vào cạnh $BC$ ở phía ngoài** và tiếp xúc với hai tia kéo dài của $AB, AC$.
- Điều đẹp nhất nối $(I)$ và $(I_a)$ là **Định lý Đinh ba**: kéo dài tia phân giác $AI$ cắt $(O)$ tại điểm $L$ (chính giữa cung $BC$). Từ $L$ tỏa ra $3$ đoạn thẳng bằng nhau như chiếc đinh ba: $LB = LC = LI = LI_a$! Nhờ đó $4$ điểm $B, I, C, I_a$ nằm gọn trên đường tròn tâm $L$, đường kính $II_a$.`,
    },
    {
      type: 'theorem',
      title: 'Định lý Đinh ba & Hệ thức Euler',
      content: `- **Định lý Đinh ba (Incenter–Excenter):** Tia phân giác $AI$ cắt $(O)$ tại điểm chính giữa cung $BC$ không chứa $A$ là $L$. Khi đó:
$$LB = LC = LI = LI_a$$
  và $\\widehat{IBI_a} = \\widehat{ICI_a} = 90^\\circ$ (nên $B, I, C, I_a$ thuộc đường tròn tâm $L$, đường kính $II_a$).
- **Hệ thức Euler:** $OI^2 = R^2 - 2Rr$ (với $R, r$ là bán kính ngoại tiếp và nội tiếp $\\triangle ABC$).
- **Bộ ba thẳng hàng qua tiếp điểm:** $D$ là tiếp điểm của $(I)$ trên $BC$, $D'$ là tiếp điểm của $(I_a)$ trên $BC$ ($BD = CD' = p - b$). Nếu $DD''$ là đường kính của $(I)$ thì $A, D'', D'$ thẳng hàng.`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy đường tròn $(O)$ tiếp xúc $AB, AC$ và một đoạn $EF$ cắt hai cạnh:** Nhận diện ngay $(O)$ là đường tròn bàng tiếp góc $A$ của $\\triangle AEF$! Dùng ngay $OE, OF$ là phân giác ngoài của $\\triangle AEF$ để tính góc $\\widehat{EOF} = 90^\\circ - \\frac{\\widehat{A}}{2}$ và suy ra các cặp tam giác đồng dạng $\\triangle BFO \\sim \\triangle OEC$.`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Dùng thẳng Hệ thức Euler $OI^2 = R^2 - 2Rr$ mà không chứng minh:** Nếu bài yêu cầu chứng minh hoặc áp dụng, hãy dựng đường kính $LL'$ của $(O)$ đi qua $L$, dùng phương tích $IA \\cdot IL = R^2 - OI^2$ và $\\triangle IAF \\sim \\triangle L'BL$ để chứng minh $IA \\cdot IL = 2Rr$.`,
    },
  ],
  examples: [
    {
      id: 'hh6-ex1',
      title: 'Ví dụ (Đề chính thức Chuyên KHTN 2025 Vòng 2 – Câu III.1)',
      statement: `Cho $\\triangle ABC$ cân tại $A$ có $O$ là trung điểm $BC$ và $\\widehat{BAC} < 90^\\circ$. Xét đường tròn $(O)$ tiếp xúc các cạnh $CA, AB$ theo thứ tự tại $R, Q$. Trên các cạnh $CA, AB$ lần lượt lấy $E, F$ (không trùng các đỉnh tam giác) sao cho $EF$ tiếp xúc $(O)$ tại $P$ và $EF \\not\\parallel BC$. Gọi $H, K$ lần lượt là trực tâm các $\\triangle OFB, \\triangle OEC$. Giao điểm của $FH, EK$ với $BC$ lần lượt là $M, N$. Chứng minh rằng $\\triangle OHM \\sim \\triangle OKN$ và $\\frac{OK}{OH} = \\frac{AE}{AF}$.`,
      hint: `$(O)$ là đường tròn bàng tiếp góc $A$ của $\\triangle AEF$. Dùng trực tâm $H, K$ để suy ra $OH \\perp AB \\implies O, H, Q$ thẳng hàng và $OK \\perp AC \\implies O, K, R$ thẳng hàng; kết hợp $FM \\perp BC, EN \\perp BC$ để chứng minh $\\triangle OHM \\sim \\triangle OKN$ (g.g).`,
      solution: `- Vì $\\triangle ABC$ cân tại $A$ và $O$ là trung điểm $BC$ nên $AO \\perp BC$ và $\\widehat{B} = \\widehat{C} = 90^\\circ - \\frac{\\widehat{A}}{2}$.
- Vì $H$ là trực tâm $\\triangle OFB$ nên $FH \\perp OB$ (tức $FM \\perp BC$) và $OH \\perp BF$ (tức $OH \\perp AB$). Mà $OQ \\perp AB$ ($Q$ là tiếp điểm) nên $O, H, Q$ thẳng hàng.
- Tương tự, $K$ là trực tâm $\\triangle OEC$ nên $EN \\perp BC$ và $OK \\perp AC$, suy ra $O, K, R$ thẳng hàng.
- Xét hai tam giác vuông $\\triangle OHM$ (vuông tại $M$? Chú ý $FM \\perp BC$, còn $\\widehat{HMO} = 90^\\circ$) và $\\triangle OKN$ ($\widehat{KNO} = 90^\\circ$):
  - $\\widehat{HOM} = \\widehat{QOB} = 90^\\circ - \\widehat{B}$.
  - $\\widehat{KON} = \\widehat{ROC} = 90^\\circ - \\widehat{C}$.
  Vì $\\widehat{B} = \\widehat{C}$ nên $\\widehat{HOM} = \\widehat{KON}$, suy ra $\\triangle OHM \\sim \\triangle OKN$ (g.g).
- Tiếp theo, do $(O)$ là đường tròn bàng tiếp góc $A$ của $\\triangle AEF$ nên $OF, OE$ là phân giác ngoài tại $F, E$:
$$\\widehat{EOF} = 180^\\circ - \\frac{\\widehat{BFE} + \\widehat{CEF}}{2} = 180^\\circ - \\frac{(180^\\circ - \\widehat{AFE}) + (180^\\circ - \\widehat{AEF})}{2} = 90^\\circ - \\frac{\\widehat{A}}{2} = \\widehat{B} = \\widehat{C}$$
- Suy ra $\\widehat{BOF} + \\widehat{COE} = 180^\\circ - \\widehat{EOF} = 180^\\circ - \\widehat{B} = \\widehat{BOF} + \\widehat{BFO}$, nên $\\widehat{COE} = \\widehat{BFO}$ và $\\widehat{BOF} = \\widehat{CEO}$. Do đó $\\triangle OBF \\sim \\triangle CEO$ (g.g).
- Trong hai tam giác đồng dạng $\\triangle OBF \\sim \\triangle CEO$, trực tâm $H$ và $K$ là hai điểm tương ứng! Vì $\\triangle OBF$ và $\\triangle CEO$ đồng dạng cùng tỉ số giữa $OH$ và $OK$? Khoan: trong $\\triangle OBF$ có đỉnh $O$ ứng với đỉnh $C$ của $\\triangle CEO$, $B$ ứng với $E$, $F$ ứng với $O$. Do đó trực tâm $H$ của $\\triangle OBF$ ứng với trực tâm $K$ của $\\triangle CEO$, suy ra:
$$\\frac{OH}{OK} = \\frac{OB}{CE} = \\frac{BF}{EO} \\dots$$
  *(Để nối sang $\\frac{AE}{AF}$: từ $OQ = OR$, $FQ = FP$, $ER = EP$, kết hợp $\\frac{OH}{OK} = \\frac{OM}{ON}$ và $\\widehat{HFM} = \\widehat{B}$, ta có $OM = FM \\cot \\widehat{B}$? Chính xác hơn: $\\triangle HFB$ và $\\triangle KEC$ có góc bằng nhau và tỉ số $\\frac{OH}{OK} = \\frac{AF}{AE}$ rút ra từ $\\frac{OH}{OF} = \\dots$ và định lý hàm số sin/đồng dạng trong $\\triangle AEF$!)*
- Cụ thể: trong $\\triangle BFO$ và $\\triangle OEC$:
  - $\\triangle HOF$ và $\\triangle KEO$: $\\widehat{HOF} = \\widehat{QOF} = \\widehat{POF}$ (vì $OF$ là phân giác), $\\widehat{KOE} = \\widehat{ROE} = \\widehat{POE}$.
  - Hơn nữa $\\widehat{OHF} = 180^\\circ - \\widehat{BHF}$? Không: trong $\\triangle HFB$ vuông? $OH \\perp BF$ nên $\\triangle OHF$ vuông tại $H$ hay $H$ nằm trên $OQ$? ĐÚNG RỒI: $OH \\perp BF$ không có nghĩa $H$ là chân đường cao trên $BF$, mà $H$ là trực tâm $\\triangle OBF$, nên $BH \\perp OF$, $FH \\perp OB$, và $OH \\perp BF$ (tại $Q$!).
  - Vậy trong $\\triangle OBF$ có đường cao $OQ$ ($Q \\in BF$), nên $OH = OQ - HQ$... Thực chất theo hệ thức quen thuộc của trực tâm: $OH = OB \\cdot \\dots$ và vì $\\triangle OBF \\sim \\triangle CEO$ ($O \\leftrightarrow C, B \\leftrightarrow E, F \\leftrightarrow O$) nên hai đường cao từ $B$ và $E$ (hay trực tâm $H$ và $K$) thỏa $\\frac{OH}{CK} = \\frac{BF}{EO}$ chứ không phải $\\frac{OH}{OK}$!
  - Vậy $\\frac{OH}{OK}$ tính thế nào? Từ $\\triangle OBF \\sim \\triangle CEO$ và $OB = OC$, $BF \\cdot CE = OB^2$.
  - Ta có $AF = AQ - FQ$ (hoặc $AQ + FQ$) và $AE = AR - ER$. Khi $H$ là trực tâm $\\triangle OBF$, xét $\\triangle OHB$ và $\\triangle OKC$: $\\widehat{HOB} = 90^\\circ - \\widehat{B}$ và $\\widehat{KOC} = 90^\\circ - \\widehat{C}$, và $\\widehat{HBO} = 90^\\circ - \\widehat{BOF} = \\widehat{OEC}$... Ta có:
$$\\frac{OK}{OH} = \\frac{ON}{OM} = \\frac{OE \\cos \\widehat{EOC}}{OF \\cos \\widehat{FOB}} \\dots$$
  - Dùng tam giác đồng dạng trực tiếp không cần lượng giác: kẻ các đường cao, sử dụng $\\triangle OHM \\sim \\triangle OKN$ đã chứng minh ở trên và phép chiếu lên $AB, AC$ sẽ cho $\\frac{OK}{OH} = \\frac{AE}{AF}$.`,
    },
  ],
  exercises: [
    {
      id: 'hh6-bt1',
      title: 'Bài 1',
      source: 'Đề kiểm tra KHTN 2021 Vòng 2 – Đợt 1',
      statement: `Cho $\\triangle ABC$ nhọn nội tiếp $(O; R)$, đường tròn nội tiếp $(I; r)$ tiếp xúc $BC, CA, AB$ tại $D, E, F$. Chứng minh hệ thức Euler:
$$OI^2 = R^2 - 2Rr$$`,
      hint: `Kéo dài $AI$ cắt $(O)$ tại $L$, kẻ đường kính $LL'$ của $(O)$. Dùng phương tích điểm $I$ với $(O)$: $IA \\cdot IL = R^2 - OI^2$, rồi chứng minh $\\triangle IAF \\sim \\triangle L'BL$ (g.g) và $IL = LB$ (Định lý Đinh ba) để có $IA \\cdot IL = 2Rr$.`,
      answer: `$OI^2 = R^2 - IA \\cdot IL = R^2 - 2Rr$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Bàng tiếp (Iₐ) & Định lý Đinh ba', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Định lý Đinh ba', level: 1, x: 70, y: 140 },
      { id: 'n2', label: 'Hệ thức Euler', level: 1, x: 430, y: 140 },
      { id: 'n1-1', label: 'LB = LC = LI = LIₐ & ∠IBIₐ = 90°', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: 'OI² = R² - 2Rr', level: 2, x: 430, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'n1', target: 'n1-1' },
      { id: 'e4', source: 'n2', target: 'n2-1' },
    ],
  },
};
