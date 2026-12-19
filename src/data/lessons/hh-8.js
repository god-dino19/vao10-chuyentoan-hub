export default {
  id: 'hh-8',
  title: 'Điểm cố định, Đối xứng & Cực trị Hình học',
  part: 3,
  subject: 'Hình học phẳng',
  level: 'Phân loại 8–10',
  examWeight: '1.0 – 1.5 điểm (Câu 3c Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  labId: 'hh-5',
  geometryPresetId: 'hh-5',
  labPrompt: 'Kéo điểm $A$ di chuyển trên cung lớn $BC$ của $(O)$ để quan sát đường tròn $(AHM)$ luôn cắt $(O)$ tại $K$ và $KM$ đi qua điểm cố định.',
  summary30s: {
    examTarget: 'Câu 3c Vòng 2 Chuyên KHTN (1.0 – 1.5 điểm)',
    coreIdea: 'Để tìm điểm cố định khi $A$ chạy trên $(O)$, thử $A$ tại $2$ vị trí đặc biệt rồi chứng minh bằng tỉ số không đổi / trục đẳng phương / cộng góc; còn với bài đối xứng qua phân giác, lấy đối xứng trục qua $AD$ kết hợp đối xứng tâm qua trung điểm $A$ của $QR$.',
  },
  symbolGlossary: [
    {
      symbol: 'Điểm cố định',
      meaning: 'Điểm $T$ không phụ thuộc vào vị trí điểm di động $A$, luôn nằm trên đường thẳng $d$ khi $A$ chạy trên đường tròn $(O)$.',
      example: 'Với $B, C$ cố định trên $(O)$, giao điểm $T$ của hai tiếp tuyến tại $B$ và $C$ là điểm cố định.',
    },
    {
      symbol: 'Cực trị hình học',
      meaning: 'Tìm vị trí điểm di động để độ dài, chu vi hoặc diện tích đạt giá trị lớn nhất / nhỏ nhất bằng BĐT tam giác, đường vuông góc – đường xiên hoặc AM-GM.',
      example: 'Với nửa đường tròn đường kính $AB$ và tiếp tuyến $CD$, chu vi $ACDB$ nhỏ nhất khi $CD$ nhỏ nhất (tức $M$ là điểm chính giữa cung $AB$).',
    },
  ],
  drawingRules: [
    'Với bài điểm di động $A$ trên cung lớn $BC$, vẽ $A$ lệch hẳn khỏi điểm chính giữa cung $BC$ để không ngộ nhận $AM \\perp BC$ hay $AB = AC$.',
    'Khi lấy đối xứng trục qua phân giác $AD$ (biến $B \\mapsto B\' \\in AC$), dùng compa đo $AB\' = AB$ cho chính xác để nhận ra hình bình hành $B\'QB_1R$.',
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Dùng đối xứng trục tìm đường đi ngắn nhất',
    statement: 'Cho hai điểm $A, B$ nằm cùng phía đối với đường thẳng $d$. Tìm điểm $M \\in d$ sao cho tổng $MA + MB$ nhỏ nhất.',
    steps: [
      'Lấy $A\'$ đối xứng với $A$ qua đường thẳng $d$. Khi đó với mọi $M \\in d$, ta luôn có $MA = MA\'$.',
      'Áp dụng bất đẳng thức tam giác cho $3$ điểm $A\', M, B$: $MA + MB = MA\' + MB \\ge A\'B$.',
      'Dấu bằng xảy ra khi và chỉ khi $M$ là giao điểm của đoạn thẳng $A\'B$ với đường thẳng $d$ (vì $A\', B$ khác phía với $d$).',
    ],
  },
  mustProveBox: [
    'Trong bài toán quỹ tích hoặc tìm điểm cố định, nếu dùng đường kính $AA\'$ hay tính chất hình bình hành, phải chỉ rõ vì sao điểm cố định không phụ thuộc vào $A$ (ví dụ giao điểm hai tiếp tuyến tại $B, C$ cố định).',
    'Trong bài toán cực trị, BẮT BUỘC phải chỉ rõ dấu bằng xảy ra tại vị trí nào của điểm di động mới được trọn điểm.',
  ],
  mistakeCompare: [
    {
      wrong: 'Vẽ $A$ nằm chính giữa cung $BC$ rồi ngộ nhận $A, O, M$ thẳng hàng.',
      right: 'Vẽ $A$ lệch hẳn ($AB < AC$); chỉ dùng vị trí chính giữa cung $BC$ ở giấy nháp để DỰ ĐOÁN điểm cố định.',
    },
    {
      wrong: 'Tìm được $MA + MB \\ge A\'B$ nhưng quên chỉ ra $M = A\'B \\cap d$ thuộc $d$ (hoặc quên dấu bằng ở bài AM-GM tiếp tuyến).',
      right: 'Luôn kết luận đủ 2 phần: giá trị nhỏ nhất (hoặc lớn nhất) và điều kiện dấu bằng.',
    },
  ],
  geogebraCommands: [
    'O = (0, 0), cO = Circle(O, 3)',
    'B = (-2.2, -2.04), C = (2.2, -2.04)',
    'A = Point(cO) // Kéo A chạy trên cung lớn BC',
    't = Polygon(A, B, C), H = TriangleCenter(A, B, C, 4)',
    'M = Midpoint(B, C), cAHM = Circle(A, H, M)',
    'K = Intersect(cAHM, cO, 2)',
  ],
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào định lý',
      content: `- Khi một điểm $A$ chạy trên đường tròn $(O)$, kéo theo hàng loạt đường thẳng khác quay theo, làm sao biết đường thẳng $d$ luôn đi qua **điểm cố định** nào?
- Mẹo cực hay là **cho $A$ chạy thử tới 2 vị trí đặc biệt**: một là lúc $A$ nằm chính giữa cung $BC$ (đối xứng hoàn toàn), hai là lúc $A$ trượt sát vào $B$ hoặc $C$. Giao điểm của đường thẳng $d$ ở 2 vị trí đặc biệt đó gần như chắc chắn chính là điểm cố định cần tìm!`,
    },
    {
      type: 'theorem',
      title: 'Chiến thuật Điểm cố định & Cực trị Hình học',
      content: `- **4 hướng chứng minh đường thẳng $d$ qua điểm cố định $K$:**
  1. Dùng Menelaus/Thalès chứng minh $d$ chia đoạn cố định theo tỉ số không đổi.
  2. Quy về cực – đối cực (hàng điểm điều hòa).
  3. Cộng góc chứng minh $\\widehat{BKC} = \\text{const}$ hoặc $K, I, J$ thẳng hàng.
  4. Chứng minh $K$ nằm trên trục đẳng phương của hai đường tròn.
- **Công cụ cực trị hình học:** Bất đẳng thức tam giác kết hợp đối xứng trục ($MA + MB \\ge AB'$), quan hệ đường vuông góc – đường xiên ($AH \\le AM$), bất đẳng thức Ptolemy ($AC \\cdot BD \\le AB \\cdot CD + AD \\cdot BC$), và đại số hóa rồi dùng AM-GM.`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy phân giác $AD$ và yêu cầu chứng minh hai đoạn bằng nhau trên hai cạnh ($BR = CQ$):** Nghĩ ngay đến **lấy đối xứng trục qua $AD$** (biến $B \\mapsto B' \\in AC$), kết hợp thêm đối xứng tâm qua trung điểm $A$ của $QR$ để đưa hai đoạn cần chứng minh về hai cạnh của một tam giác cân!`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Trong bài toán quỹ tích:** Quên chứng minh **phần đảo** hoặc quên giới hạn cung/đoạn quỹ tích (khi điểm di động không được trùng $B, C$).
- **Trong bài cực trị:** Quên chỉ rõ vị trí đạt dấu bằng của điểm di động.`,
    },
  ],
  examples: [
    {
      id: 'hh8-ex1',
      title: 'Ví dụ (Đề khảo sát KHTN 2025–2026 Vòng 1 Đợt 1 – Câu III)',
      statement: `Cho $\\triangle ABC$ không cân nội tiếp đường tròn $(w)$. Phân giác $\\widehat{BAC}$ cắt lại $(w)$ tại $D$. Gọi $M$ là trung điểm $BC$. Lấy $P \\in (w)$ sao cho $DP \\parallel AM$. Gọi giao điểm thứ hai của $AM$ với $(w)$ là $J$.
1) Gọi giao điểm của $AD$ với $PC$ là $Q$. Chứng minh rằng $\\triangle PAQ \\sim \\triangle JMC$.
2) Gọi giao điểm của $AD$ với $PB$ là $R$. Chứng minh rằng $A$ là trung điểm $QR$.
3) Chứng minh rằng $BR = CQ$.`,
      hint: `1) Từ $DP \\parallel AJ$ suy ra hình thang cân $ADPJ$ nội tiếp $(w)$ nên $\\text{sđ}\\overset{\\frown}{AP} = \\text{sđ}\\overset{\\frown}{DJ}$, cộng với $\\text{sđ}\\overset{\\frown}{BD} = \\text{sđ}\\overset{\\frown}{DC}$ để chuyển góc $\\widehat{AQP}$ sang $\\widehat{MCJ}$.
2) Chứng minh tương tự $\\triangle PAR \\sim \\triangle JMB$ rồi dùng $MB = MC$.
3) Lấy $B'$ đối xứng $B$ qua $AD$ ($B' \\in$ tia $AC$) và $B_1$ đối xứng $B'$ qua $A$ (tạo hình bình hành $B'QB_1R$), rồi chứng minh $\\triangle QB_1C$ cân tại $Q$!`,
      solution: `**1) Chứng minh $\\triangle PAQ \\sim \\triangle JMC$:**
- Vì $DP \\parallel AJ$ và $A, D, P, J \\in (w)$ nên $ADPJ$ là hình thang cân nội tiếp $(w)$, suy ra $\\text{sđ}\\overset{\\frown}{AP} = \\text{sđ}\\overset{\\frown}{DJ}$.
- Ta có $\\widehat{APQ} = \\widehat{APC} = \\widehat{AJC} = \\widehat{MJC}$ (hai góc nội tiếp cùng chắn cung $AC$ của $(w)$).
- Mặt khác, góc $\\widehat{AQP}$ có đỉnh $Q$ bên trong $(w)$ nên:
$$\\widehat{AQP} = \\frac{1}{2}\\left(\\text{sđ}\\overset{\\frown}{AP} + \\text{sđ}\\overset{\\frown}{DC}\\right) = \\frac{1}{2}\\left(\\text{sđ}\\overset{\\frown}{DJ} + \\text{sđ}\\overset{\\frown}{BD}\\right) = \\frac{1}{2}\\text{sđ}\\overset{\\frown}{BJ} = \\widehat{BCJ} = \\widehat{MCJ}$$
  (do $AD$ là phân giác $\\widehat{BAC}$ nên $\\text{sđ}\\overset{\\frown}{BD} = \\text{sđ}\\overset{\\frown}{DC}$).
- Vậy $\\triangle PAQ \\sim \\triangle JMC$ (g.g).

**2) Chứng minh $A$ là trung điểm $QR$:**
- Hoàn toàn tương tự ý 1, ta có $\\widehat{APR} = \\widehat{APB} = \\widehat{AJB} = \\widehat{MJB}$ và $\\widehat{ARP} = \\frac{1}{2}(\\text{sđ}\\overset{\\frown}{AP} + \\text{sđ}\\overset{\\frown}{BD}) = \\frac{1}{2}(\\text{sđ}\\overset{\\frown}{DJ} + \\text{sđ}\\overset{\\frown}{DC}) = \\frac{1}{2}\\text{sđ}\\overset{\\frown}{CJ} = \\widehat{CBJ} = \\widehat{MBJ}$.
- Suy ra $\\triangle PAR \\sim \\triangle JMB$ (g.g).
- Từ hai cặp đồng dạng trên:
$$\\frac{AQ}{PA} = \\frac{MC}{JM}, \\qquad \\frac{AR}{PA} = \\frac{MB}{JM}$$
- Vì $M$ là trung điểm $BC$ nên $MB = MC \\implies AQ = AR$. Do $B, C$ nằm khác phía đối với $AD$ nên $Q, R$ nằm khác phía đối với $A$ trên đường thẳng $AD$, tức $A$ là trung điểm $QR$.

**3) Chứng minh $BR = CQ$:**
- Gọi $B'$ là điểm đối xứng của $B$ qua đường thẳng $AD$. Vì $AD$ là phân giác $\\widehat{BAC}$ nên $B'$ thuộc tia $AC$ và $B'R = BR$ (do $R \\in AD$).
- Gọi $B_1$ là điểm đối xứng của $B'$ qua $A$ (suy ra $A$ là trung điểm $B'B_1$ và $B_1$ nằm trên tia đối của tia $AC$).
- Vì $A$ là trung điểm của cả $QR$ (theo ý 2) và $B'B_1$ nên tứ giác $B'QB_1R$ là hình bình hành, suy ra $B'R = B_1Q$ và $\\widehat{AB_1Q} = \\widehat{AB'R}$.
- Mặt khác, do tính đối xứng qua $AD$ và các góc nội tiếp cùng chắn cung $AP$ của $(w)$:
$$\\widehat{AB'R} = \\widehat{ABR} = \\widehat{ABP} = \\widehat{ACP} = \\widehat{ACQ}$$
- Suy ra $\\widehat{AB_1Q} = \\widehat{ACQ}$, hay $\\widehat{CB_1Q} = \\widehat{B_1CQ}$. Do đó $\\triangle QB_1C$ cân tại $Q$, suy ra $B_1Q = CQ$.
- Kết hợp với $BR = B'R = B_1Q$, ta kết luận $BR = CQ$ (đpcm).`,
      whyBox:
        'Tư duy suy ngược từ kết luận:\n- **Ý 1 ($\\triangle PAQ \\sim \\triangle JMC$):** Muốn đồng dạng, tìm 2 cặp góc bằng nhau: $\\widehat{APQ} = \\widehat{MJC}$ (cùng chắn cung $AC$); còn $\\widehat{AQP}$ là góc có đỉnh trong $(w)$ nên chuyển cung $\\overset{\\frown}{AP} = \\overset{\\frown}{DJ}$ nhờ hình thang cân $ADPJ$ và $\\overset{\\frown}{BD} = \\overset{\\frown}{DC}$ (phân giác $AD$).\n- **Ý 2 ($A$ trung điểm $QR$):** Lặp lại tương tự cho $\\triangle PAR \\sim \\triangle JMB$ rồi ghép $MB = MC$.\n- **Ý 3 ($BR = CQ$):** Thấy $AD$ là phân giác $\\widehat{BAC}$ và $A$ là trung điểm $QR$, lập tức bật combo **đối xứng trục qua $AD$** ($B \\mapsto B\' \\in AC$) + **đối xứng tâm qua $A$** ($B\' \\mapsto B_1$) để tạo hình bình hành $B\'QB_1R$, đưa $BR = B_1Q$ về cạnh tam giác cân $\\triangle QB_1C$!',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh: Điểm cố định, Đối xứng & Cực trị',
    questions: [
      {
        id: 'hh8-q1',
        prompt: 'Khi muốn dự đoán một đường thẳng $d$ (phụ thuộc vào điểm $A$ di động trên $(O)$) đi qua điểm cố định nào, cách thử nhanh nhất ở giấy nháp là:',
        options: [
          'Vẽ 1 hình thật to rồi đo bằng thước',
          'Cho $A$ chạy tới $2$ vị trí đặc biệt (ví dụ chính giữa cung $BC$ và gần $B$) rồi tìm giao điểm của $d$',
          'Đặt $A$ trùng tâm $O$',
          'Chỉ xét lúc $\\triangle ABC$ vuông',
        ],
        correctIndex: 1,
        explanation: 'Thử 2 vị trí đặc biệt giúp xác định ngay tọa độ/vị trí ứng viên của điểm cố định trước khi chứng minh tổng quát.',
      },
      {
        id: 'hh8-q2',
        prompt: 'Cho nửa đường tròn $(O; R)$ đường kính $AB$, tiếp tuyến tại $M$ cắt tiếp tuyến tại $A, B$ lần lượt tại $C, D$. Giá trị của tích $AC \\cdot BD$ luôn bằng:',
        options: ['$R^2$', '$2R^2$', '$4R^2$', '$\\frac{R^2}{2}$'],
        correctIndex: 0,
        explanation: '$OC, OD$ là phân giác hai góc kề bù nên $\\widehat{COD} = 90^\\circ$, có đường cao $OM = R \\implies CM \\cdot DM = OM^2 = R^2 \\implies AC \\cdot BD = R^2$.',
      },
      {
        id: 'hh8-q3',
        prompt: 'Khi lấy $B\'$ đối xứng $B$ qua đường phân giác $AD$ của $\\widehat{BAC}$, điểm $B\'$ chắc chắn nằm trên:',
        options: [
          'Tia $BC$',
          'Tia $AC$',
          'Đường cao $BE$',
          'Trung trực $BC$',
        ],
        correctIndex: 1,
        explanation: 'Phép đối xứng trục qua tia phân giác $AD$ biến tia $AB$ thành tia $AC$, nên $B\' \\in$ tia $AC$.',
      },
    ],
  },
  exercises: [
    {
      id: 'hh8-bt1',
      title: 'Bài 1 (Quỹ tích tâm nội tiếp khi $A$ di động trên $(O)$)',
      source: 'Đề luyện thi Chuyên KHTN',
      statement: `Cho đường tròn $(O; R)$ và dây cung $BC$ cố định ($BC < 2R$). Điểm $A$ di động trên cung lớn $BC$ ($A \\neq B, C$). Gọi $I$ là tâm đường tròn nội tiếp $\\triangle ABC$. Chứng minh khi $A$ di động, điểm $I$ luôn nằm trên một đường tròn cố định.`,
      hints: [
        'Kéo dài $AI$ cắt $(O)$ tại $D$ ($D \\neq A$). Vì $AD$ là phân giác $\\widehat{BAC}$ nên $D$ là điểm chính giữa cung nhỏ $BC$ (cố định!).',
        'Chứng minh $DI = DB$ (bằng $\\triangle DIB$ cân tại $D$) để kết luận $I$ thuộc đường tròn cố định tâm $D$, bán kính $DB$.',
      ],
      solution: `**Bước 1 (Tìm điểm cố định $D$):**
Kéo dài $AI$ cắt đường tròn $(O)$ tại $D$ ($D \\neq A$).
Vì $AD$ là phân giác của góc nội tiếp $\\widehat{BAC}$ nên $D$ là điểm chính giữa của cung nhỏ $BC$ không chứa $A$. Do $B, C$ và $(O)$ cố định nên điểm $D$ và độ dài $DB$ là **cố định**.

**Bước 2 (Chứng minh $DI = DB$):**
Ta có $\\widehat{DBC} = \\widehat{DAC} = \\frac{\\widehat{A}}{2}$ (cùng chắn cung $DC$ của $(O)$).
Vì $BI$ là phân giác $\\widehat{ABC}$ nên $\\widehat{IBC} = \\frac{\\widehat{B}}{2}$.
Do đó $\\widehat{DBI} = \\widehat{DBC} + \\widehat{CBI} = \\frac{\\widehat{A} + \\widehat{B}}{2}$.
Mặt khác, $\\widehat{DIB}$ là góc ngoài tại $I$ của $\\triangle AIB$:
$$\\widehat{DIB} = \\widehat{IAB} + \\widehat{IBA} = \\frac{\\widehat{A}}{2} + \\frac{\\widehat{B}}{2} = \\frac{\\widehat{A} + \\widehat{B}}{2}$$
Suy ra $\\widehat{DBI} = \\widehat{DIB}$, nên $\\triangle DBI$ cân tại $D$, tức $DI = DB$ (không đổi).

**Bước 3 (Kết luận):**
Khi $A$ di động trên cung lớn $BC$, tâm nội tiếp $I$ luôn nằm trên đường tròn cố định tâm $D$, bán kính $DB$ (cụ thể là cung $BC$ nằm trong $(O)$).`,
    },
    {
      id: 'hh8-bt2',
      title: 'Bài 2 (Cực trị tiếp tuyến nửa đường tròn)',
      source: 'Đề kiểm tra KHTN – Cực trị hình học',
      statement: `Cho nửa đường tròn $(O; R)$ đường kính $AB$. Điểm $M$ di động trên nửa đường tròn ($M \\ne A, B$). Tiếp tuyến tại $M$ cắt tiếp tuyến tại $A, B$ lần lượt tại $C, D$. Tìm vị trí của $M$ để chu vi và diện tích tứ giác $ACDB$ đạt giá trị nhỏ nhất.`,
      hints: [
        'Chứng minh $AC = CM,\\; BD = DM \\implies CD = AC + BD$, và $\\widehat{COD} = 90^\\circ$ để suy ra $AC \\cdot BD = CM \\cdot DM = OM^2 = R^2$.',
        'Áp dụng AM-GM: $AC + BD \\ge 2\\sqrt{AC \\cdot BD} = 2R$, từ đó suy ra giá trị nhỏ nhất của chu vi $AB + AC + BD + CD$ và diện tích $\\frac{1}{2}(AC + BD) \\cdot AB$.',
      ],
      solution: `**Bước 1:** Theo tính chất hai tiếp tuyến cắt nhau tại $C$ và $D$:
$$AC = CM, \\qquad BD = DM \\implies CD = CM + DM = AC + BD$$
Đồng thời $OC, OD$ lần lượt là tia phân giác của hai góc kề bù $\\widehat{AOM}$ và $\\widehat{BOM}$, nên $OC \\perp OD$, tức $\\widehat{COD} = 90^\\circ$.

**Bước 2:** Trong tam giác vuông $\\triangle COD$ có đường cao $OM \\perp CD$ ($OM = R$), theo hệ thức lượng:
$$CM \\cdot DM = OM^2 = R^2 \\implies AC \\cdot BD = R^2$$

**Bước 3:** Áp dụng BĐT AM-GM cho hai số dương $AC, BD$:
$$AC + BD \\ge 2\\sqrt{AC \\cdot BD} = 2\\sqrt{R^2} = 2R$$
Dấu bằng xảy ra khi và chỉ khi $AC = BD \\iff CM = DM \\iff M$ là điểm chính giữa cung $AB$.
- Chu vi tứ giác $ACDB$: $P = AB + AC + BD + CD = 2R + 2(AC + BD) \\ge 2R + 4R = 6R$.
- Diện tích hình thang vuông $ACDB$: $S = \\frac{1}{2}(AC + BD) \\cdot AB \\ge \\frac{1}{2} \\cdot 2R \\cdot 2R = 2R^2$.
Vậy $P_{\\min} = 6R$ và $S_{\\min} = 2R^2$ khi $M$ là điểm chính giữa cung $AB$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Điểm cố định, Đối xứng & Cực trị', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Tìm điểm cố định', level: 1, x: 60, y: 140 },
      { id: 'n2', label: 'Đối xứng & Cực trị', level: 1, x: 450, y: 140 },
      { id: 'n1-1', label: 'Thử 2 vị trí đặc biệt trước', level: 2, x: 10, y: 260 },
      { id: 'n1-2', label: 'Menelaus, Đối cực, Trục đẳng phương', level: 2, x: 190, y: 260 },
      { id: 'n2-1', label: 'Lấy đối xứng trục qua phân giác + tâm', level: 2, x: 450, y: 260 },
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
