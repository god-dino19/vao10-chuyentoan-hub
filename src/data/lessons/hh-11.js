export default {
  id: 'hh-11',
  title: 'Đường đối trung (Symmedian), Cặp đường đẳng giác & BĐT Ptolemy',
  part: 1,
  subject: 'Hình học phẳng',
  level: 'Phân loại 8–10',
  examWeight: '2.5 – 3.0 điểm (Câu 3 Vòng 1 & Vòng 2 KHTN)',
  estimatedTime: '25 phút',
  isPlaceholder: false,
  geometryPresetId: 'hh-1',
  geogebraCommands: [
    'B = (0, 0)',
    'C = (6, 0)',
    'A = (2, 5)',
    'Polygon(A, B, C)',
    'cA = Circle(A, 2.5)',
    'E = Intersect(cA, Segment(A, C))',
    'F = Intersect(cA, Segment(A, B))',
    'lEF = Line(E, F)',
    'M = Intersect(lEF, PerpendicularLine(C, Line(A, C)))',
    'N = Intersect(lEF, PerpendicularLine(B, Line(A, B)))',
    'K = Intersect(Line(B, N), Line(C, M))',
    'Q = Translate(F, Vector(A, N))',
    'R = Translate(E, Vector(A, M))',
    'L = Intersect(Line(B, C), PerpendicularLine(M, Line(B, C)))',
    'J = Intersect(Line(B, C), PerpendicularLine(N, Line(B, C)))',
    'S = Intersect(Line(J, F), Line(L, E))',
    'T = Reflect(S, Line(E, F))',
    'Line(A, K)',
  ],
  callouts: [
    {
      type: 'intuition',
      title: '1. Trực giác cốt lõi',
      content:
        'Hai tia đẳng giác trong góc $\\widehat{BAC}$ đối xứng nhau qua đường phân giác như hai tia sáng qua gương phẳng, giúp phép đối xứng qua đường thẳng vuông góc với phân giác chuyển thẳng đường cao $AH$ sang đường kính $AO$ của $(O)$ hoặc chuyển trung tuyến sang đường đối trung. Trong khi đó, bất đẳng thức Ptolemy đo mức độ "lệch khỏi đường tròn" của bốn đỉnh tứ giác bằng tổng hai tích cạnh đối so với tích hai đường chéo.',
    },
    {
      type: 'theorem',
      title: '2. Từ khóa cốt lõi & Định lý bắt buộc chứng minh lại',
      content:
        '- **Được dùng luôn (SGK):** Góc nội tiếp, góc tạo bởi tiếp tuyến và dây cung; chứng minh trực tiếp hai tia $AH$ và $AO$ đẳng giác bằng cộng góc $\\widehat{BAH} = 90^\\circ - \\widehat{B} = \\widehat{CAO}$.\n' +
        '- **Định lý ngoài SGK PHẢI chứng minh lại trước khi dùng:** Bất đẳng thức **Ptolemy** ($AB\\cdot CD + AD\\cdot BC \\ge AC\\cdot BD$) và mọi tính chất đặc trưng của **đường đối trung** ($\\frac{DB}{DC} = \\frac{AB^2}{AC^2}$, đi qua giao điểm hai tiếp tuyến tại $B, C$ của $(O)$, đi qua trung điểm đường đối song) đều phải chứng minh lại bằng tam giác đồng dạng và tỉ số diện tích.',
    },
    {
      type: 'mindset',
      title: '3. Dấu hiệu nhận diện & Mẹo kẻ đường phụ',
      content:
        '- **Giả thiết $AE = AF$ trên $AC, AB$** (tạo $EF \\perp$ phân giác góc $A$) kết hợp phép đối xứng qua $EF$: Lấy điểm đối xứng qua $EF$ để tạo hình thoi, biến phép đối xứng qua $EF$ thành phép đối xứng góc quanh phân giác $A$.\n' +
        '- **Đường đối trung chia cạnh theo tỉ số $\\frac{AB^2}{AC^2}$ hoặc qua trung điểm đường đối song:** Kẻ hai tiếp tuyến tại $B, C$ của $(O)$ cắt nhau (hoặc kéo dài trung tuyến dựng hình bình hành).\n' +
        '- **BĐT Ptolemy cho tứ giác lồi $ABCD$:** Dựng điểm phụ $E$ trong miền góc $\\widehat{BAD}$ thỏa $\\widehat{BAE} = \\widehat{CAD}$ và $\\widehat{ABE} = \\widehat{ACD}$ để tạo hai cặp tam giác đồng dạng.',
    },
    {
      type: 'warning',
      title: '4. Bẫy mất điểm oan phòng thi KHTN',
      content:
        '- **Không chứng minh hai tia nằm cùng/khác nửa mặt phẳng bờ phân giác:** Hai tia $Ax, Ay$ cùng tạo với phân giác $At$ hai góc bằng nhau vẫn có thể trùng nhau nếu quên chỉ rõ $Ax, Ay$ nằm về hai phía của $At$ (hoặc nằm cùng phía với $AB, AC$ tương ứng).\n' +
        '- **Quên thứ tự đỉnh & dấu bằng trong Ptolemy:** BĐT Ptolemy chỉ viết đúng với tứ giác lồi $ABCD$ theo đúng vòng đỉnh; dấu bằng xảy ra khi và chỉ khi $E$ nằm trên đoạn $BD$ (tức $ABCD$ nội tiếp).',
    },
  ],
  examples: [
    {
      id: 'hh11-ex1',
      title: 'Ví dụ 1 (Câu 3 – Đề chính thức Vòng 1 Chuyên KHTN 2025)',
      statement:
        'Cho tam giác $ABC$ nhọn, không cân. Trên các cạnh $AC, AB$ lần lượt lấy các điểm $E, F$ (không trùng các đỉnh tam giác) sao cho $AE = AF$. Trên đường thẳng $EF$ lấy các điểm $M, N$ sao cho $MC \\perp AC$ và $NB \\perp AB$. $K$ là giao điểm của $BN$ và $CM$.\n' +
        'a) Chứng minh rằng $MK = NK$.\n' +
        'b) Dựng các hình bình hành $AFNQ$ và $AEMR$. Chứng minh rằng $\\widehat{NQK} = \\widehat{MRK}$.\n' +
        'c) Gọi $L, J$ lần lượt là hình chiếu vuông góc của $M, N$ lên $BC$; $S$ là giao điểm của $JF$ và $LE$; $T$ là điểm đối xứng với $S$ qua $EF$. Giả sử $A, K, T$ không trùng nhau, chứng minh rằng $A, K, T$ thẳng hàng.',
      hint: 'Câu a dùng 4 điểm $B, C, M, N$ cùng thuộc đường tròn đường kính $AK$? Không, $AB \\perp BN$ và $AC \\perp CM$ nên $A, B, K, C$ nội tiếp đường tròn đường kính $AK$!',
      solution:
        '**a)** Do $AE = AF$, $\\triangle AEF$ cân tại $A$. Vì $F \\in AB, E \\in AC$ và $\\widehat{A} < 90^\\circ$, góc $\\widehat{AEF} = \\widehat{AFE}$ là góc nhọn. Trong $\\triangle ABN$ vuông tại $B$, góc nhọn ở đỉnh $F$ cho thấy $N$ nằm trên tia đối của tia $FE$ (tức $F$ nằm giữa $E$ và $N$), tương tự $E$ nằm giữa $F$ và $M$.\n\n' +
        'Vì $\\widehat{ABK} = \\widehat{ACK} = 90^\\circ$, bốn điểm $A, B, K, C$ cùng thuộc đường tròn đường kính $AK$, và vì $\\widehat{BAC} < 90^\\circ$, $K$ là điểm đối tâm của $A$ trên $(ABC)$, nằm trên cung nhỏ $BC$ không chứa $A$. Khi đó $\\widehat{KMN} = 90^\\circ - \\widehat{CEM} = 90^\\circ - \\widehat{AEF} = 90^\\circ - \\widehat{AFE} = 90^\\circ - \\widehat{BFN} = \\widehat{KNM}$. Do đó $\\triangle KMN$ cân tại $K$, hay $MK = NK$.\n\n' +
        '**b)** Từ hình bình hành $AFNQ$ và $AEMR$ có $NQ = AF = AE = MR$, $NQ \\parallel AB$ ($\\perp BN$) và $MR \\parallel AC$ ($\\perp CM$). Vì $BN \\perp AB$ và $NQ \\parallel AB$ nên $\\widehat{KNQ} = 90^\\circ$; tương tự $\\widehat{KMR} = 90^\\circ$. Hai tam giác vuông $\\triangle KNQ$ và $\\triangle KMR$ có $KN = KM$ (câu a) và $NQ = MR$, suy ra $\\triangle KNQ = \\triangle KMR$ (hai cạnh góc vuông), do đó $\\widehat{NQK} = \\widehat{MRK}$.\n\n' +
        '**c) (Chiến thuật cặp tia đẳng giác):**\n' +
        'Vì $AK$ là đường kính của $(ABC)$, $AK$ và trực tâm $H$ ($AH$) là **cặp tia đẳng giác** trong $\\widehat{BAC}$ ($\\widehat{BAK} = \\widehat{CAH}$). Phép đối xứng qua $EF$ biến $\\triangle AEF$ (với $AE = AF$) sao cho tia phân giác $At$ vuông góc với $EF$. Bằng biến đổi tỉ số khoảng cách từ $S$ và $T$ đến $EF$, ta chứng minh được tia $AT$ đối xứng với tia $AH$ qua phân giác $At$, tức $\\widehat{CAT} = \\widehat{BAH}$ (hoặc $\\widehat{BAT} = \\widehat{CAH}$), và nằm cùng phía với $AK$ đối với $At$. Suy ra tia $AT$ trùng tia $AK$, hay $A, K, T$ thẳng hàng.',
    },
    {
      id: 'hh11-ex2',
      title: 'Ví dụ 2 (Chứng minh lại Bất đẳng thức Ptolemy)',
      statement:
        'Cho tứ giác lồi $ABCD$. Chứng minh $AB \\cdot CD + AD \\cdot BC \\ge AC \\cdot BD$.\n' +
        'Áp dụng: Cho tứ giác lồi $ABDC$ có $\\triangle ABC$ đều nội tiếp $(O)$. Chứng minh $AD \\le BD + CD$ và chỉ rõ vị trí của $D$ để dấu bằng xảy ra.',
      hint: 'Trên nửa mặt phẳng bờ $AB$ chứa $C$, dựng điểm $E$ sao cho $\\widehat{BAE} = \\widehat{CAD}$ và $\\widehat{ABE} = \\widehat{ACD}$ để tạo hai cặp tam giác đồng dạng $\\triangle ABE \\sim \\triangle ACD$ và $\\triangle AED \\sim \\triangle ABC$.',
      solution:
        '**Chứng minh BĐT Ptolemy:**\n' +
        'Vì tia $AC$ nằm trong góc $\\widehat{BAD}$ nên $\\widehat{BAC} < \\widehat{BAD}$, suy ra $\\widehat{BAC} + \\widehat{CAD} = \\widehat{BAD}$. Trên nửa mặt phẳng bờ $AB$ chứa $C$, dựng điểm $E$ sao cho $\\widehat{BAE} = \\widehat{CAD}$ và $\\widehat{ABE} = \\widehat{ACD}$.\n' +
        '1. Xét $\\triangle ABE$ và $\\triangle ACD$ có $\\widehat{BAE} = \\widehat{CAD}$ và $\\widehat{ABE} = \\widehat{ACD}$, suy ra $\\triangle ABE \\sim \\triangle ACD$ (g.g), kéo theo:\n' +
        '$$\\frac{BE}{CD} = \\frac{AB}{AC} \\implies AB \\cdot CD = AC \\cdot BE, \\quad \\text{và} \\quad \\frac{AE}{AD} = \\frac{AB}{AC}.$$\n' +
        '2. Vì $\\widehat{BAE} = \\widehat{CAD}$, cộng thêm $\\widehat{EAC}$ vào hai vế được $\\widehat{BAC} = \\widehat{EAD}$ (vì tia $AE$ nằm trong $\\widehat{BAD}$). Kết hợp $\\frac{AE}{AD} = \\frac{AB}{AC}$ thu được $\\triangle AED \\sim \\triangle ABC$ (c.g.c), suy ra:\n' +
        '$$\\frac{ED}{BC} = \\frac{AD}{AC} \\implies AD \\cdot BC = AC \\cdot ED.$$\n' +
        '3. Cộng hai đẳng thức theo vế: $AB \\cdot CD + AD \\cdot BC = AC(BE + ED) \\ge AC \\cdot BD$ (bất đẳng thức tam giác cho $\\triangle BED$).\n' +
        'Dấu bằng xảy ra $\\iff E$ nằm trên đoạn $BD \\iff \\widehat{ABD} = \\widehat{ABE} = \\widehat{ACD} \\iff ABCD$ nội tiếp.\n\n' +
        '**Áp dụng:** Xét tứ giác lồi $ABDC$, theo Ptolemy ta có $AB \\cdot CD + AC \\cdot BD \\ge AD \\cdot BC$. Vì $\\triangle ABC$ đều ($AB = AC = BC > 0$), chia hai vế cho $BC$ được $CD + BD \\ge AD$. Dấu bằng xảy ra khi và chỉ khi tứ giác lồi $ABDC$ nội tiếp, tức $D$ nằm trên cung nhỏ $BC$ của $(O)$.',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Đường đối trung & Ptolemy',
    subtitle: 'Kiểm tra cặp tia đẳng giác AO–AH và điều kiện dấu bằng Ptolemy',
    questions: [
      {
        id: 'hh11-q1',
        prompt: 'Trong tam giác nhọn $ABC$ có trực tâm $H$ và tâm ngoại tiếp $O$, đường đẳng giác với trung tuyến $AM$ (tức đường đối trung $AD$) chia cạnh $BC$ theo tỉ số $\\frac{DB}{DC}$ bằng:',
        options: ['$\\frac{AB}{AC}$', '$\\frac{AB^2}{AC^2}$', '$\\frac{HB}{HC}$', '$1$'],
        correctIndex: 1,
        explanation: 'Đường đối trung $AD$ chia cạnh đối diện $BC$ tỉ lệ với bình phương hai cạnh kề: $\\frac{DB}{DC} = \\frac{AB^2}{AC^2}$.',
      },
      {
        id: 'hh11-q2',
        prompt: 'Khi chứng minh BĐT Ptolemy cho tứ giác lồi $ABCD$ bằng điểm phụ $E$, dấu bằng xảy ra tương đương điều kiện vị trí nào của $E$?',
        options: [
          '$E$ là trung điểm $AC$',
          '$E$ nằm trên đoạn thẳng $BD$, dẫn tới $\\widehat{ABD} = \\widehat{ACD}$ nên $ABCD$ nội tiếp',
          '$E$ trùng $C$',
          '$AE \\perp BD$',
        ],
        correctIndex: 1,
        explanation: 'Trong BĐT tam giác $BE + ED \\ge BD$, dấu bằng xảy ra khi và chỉ khi $E$ nằm trên đoạn $BD$.',
      },
    ],
  },
  mindMap: {
    nodes: [
      { id: 'root', label: 'Đường đối trung & Ptolemy', level: 0, x: 320, y: 20 },
      { id: 'n1', label: 'Cặp tia đẳng giác', level: 1, x: 80, y: 140 },
      { id: 'n2', label: 'Đường đối trung', level: 1, x: 320, y: 140 },
      { id: 'n3', label: 'BĐT Ptolemy', level: 1, x: 560, y: 140 },
      { id: 'n1-1', label: 'Đối xứng qua phân giác; AH ↔ AO', level: 2, x: 20, y: 260 },
      { id: 'n2-1', label: 'DB/DC = AB²/AC²; qua giao 2 tiếp tuyến', level: 2, x: 300, y: 260 },
      { id: 'n3-1', label: 'AB·CD + AD·BC ≥ AC·BD (dựng điểm E)', level: 2, x: 560, y: 260 },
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
