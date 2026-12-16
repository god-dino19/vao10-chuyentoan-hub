export default {
  id: 'hh-7',
  title: 'Điểm Miquel, Phép vị tự quay & Đường thẳng Simson',
  part: 3,
  subject: 'Hình học phẳng',
  level: 'Phân loại 8–10',
  examWeight: '1.5 điểm (Câu 3c Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  labId: 'hh-4',
  geometryPresetId: 'hh-4',
  labPrompt: 'Kéo điểm $P$ hoặc các đỉnh tứ giác để quan sát tâm vị tự quay $M$ (điểm Miquel) và cặp tam giác đồng dạng $\\triangle MAB \\sim \\triangle MDC$.',
  summary30s: {
    examTarget: 'Câu 3b–3c Vòng 2 Chuyên KHTN (1.5 điểm)',
    coreIdea: 'Điểm Miquel $M$ là giao điểm của hai đường tròn $(PAD)$ và $(PBC)$, đóng vai trò tâm vị tự quay biến cặp cạnh đối này thành cặp cạnh đối kia ($\\triangle MAB \\sim \\triangle MDC$); còn $3$ hình chiếu vuông góc từ $M \\in (O)$ lên $3$ cạnh $\\triangle ABC$ luôn thẳng hàng (đường thẳng Simson).',
  },
  symbolGlossary: [
    {
      symbol: 'Điểm Miquel (Tâm vị tự quay)',
      meaning: 'Giao điểm thứ hai của hai đường tròn ngoại tiếp hai tam giác đối đỉnh (như $(PAD)$ và $(PBC)$), giúp ghép các tam giác đồng dạng $\\triangle MAB \\sim \\triangle MDC$.',
      example: 'Nếu $M = (PAD) \\cap (PBC)$ thì $\\widehat{MAB} = \\widehat{MDC}$ và $\\widehat{MBA} = \\widehat{MCD}$.',
    },
    {
      symbol: 'Đường thẳng Simson',
      meaning: 'Đường thẳng đi qua $3$ hình chiếu vuông góc $D, E, F$ của một điểm $M \\in (O)$ lên ba cạnh $BC, CA, AB$ của $\\triangle ABC$.',
      example: 'Nếu $M$ trùng với $A$ thì $E, F$ trùng $A$ và $D$ là chân đường cao từ $A$ xuống $BC$.',
    },
  ],
  drawingRules: [
    'Vẽ $\\triangle ABC$ nhọn lệch hẳn ($AB < AC$) nội tiếp $(O)$ trước, rồi chọn $M$ trên cung $BC$ không chứa $A$ (tránh chọn điểm chính giữa cung $BC$) để $3$ hình chiếu $D, E, F$ phân biệt rõ ràng.',
    'Với tứ giác toàn phần, vẽ hai cặp cạnh đối cắt nhau rõ trong khung giấy để thấy điểm Miquel $M$ nằm đúng trên cả 4 đường tròn.',
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Chứng minh Đường thẳng Simson trong 4 dòng',
    statement: 'Cho $\\triangle ABC$ nội tiếp $(O)$ và điểm $M$ thuộc cung $BC$ không chứa $A$. Kẻ $MD \\perp BC,\\; ME \\perp CA,\\; MF \\perp AB$. Chứng minh $D, E, F$ thẳng hàng.',
    steps: [
      'Vì $\\widehat{MDC} = \\widehat{MEC} = 90^\\circ$ nên $M, E, C, D$ cùng thuộc đường tròn đường kính $MC$ $\\implies \\widehat{MDE} = \\widehat{MCE}$ (hoặc bù nhau tùy vị trí; cụ thể $\\widehat{CDE} = \\widehat{CME}$? Dùng góc ngoài: $\\widehat{MDE} = 180^\\circ - \\widehat{MCE} = \\widehat{MCA}$).',
      'Tương tự, $\\widehat{MDB} = \\widehat{MFB} = 90^\\circ \\implies M, F, B, D$ nội tiếp đường kính $MB \\implies \\widehat{MDF} = \\widehat{MBF} = \\widehat{MBA}$.',
      'Mà $A, B, M, C \\in (O)$ nên $\\widehat{MCA} + \\widehat{MBA} = 180^\\circ$ (hai góc đối tứ giác nội tiếp $ABMC$).',
      'Suy ra $\\widehat{MDE} + \\widehat{MDF} = 180^\\circ$, do đó $D, E, F$ thẳng hàng.',
    ],
  },
  mustProveBox: [
    'Không được gọi tên "Định lý Đường thẳng Simson" hay "Điểm Miquel" để suy thẳng kết luận; luôn viết đầy đủ 4 dòng cộng góc qua các tứ giác nội tiếp $MECD$, $MFBD$ hoặc cặp $\\triangle KBE \\sim \\triangle KCD$.',
    'Luôn kiểm tra vị trí điểm $K$ trên cung nào của $(O)$ (cùng phía hay khác phía $A$ qua $BC$) trước khi chuyển góc $\\widehat{BKC} = \\widehat{BAC}$.',
  ],
  mistakeCompare: [
    {
      wrong: 'Nhìn thấy $M, E, D, C$ nội tiếp liền viết $\\widehat{MDE} = \\widehat{MCE}$ mà không xét $D, E$ nằm trên cạnh hay phần kéo dài của cạnh.',
      right: 'Vẽ hình chính xác (một hình chiếu nằm trong cạnh, một hình chiếu nằm trên phần kéo dài) để xác định đúng $\\widehat{MDE}$ bằng hay bù với $\\widehat{MCE}$.',
    },
    {
      wrong: 'Dùng thẳng "K là điểm Miquel nên $\\triangle KBE \\sim \\triangle KCD$" mà không chứng minh.',
      right: 'Viết 3 dòng từ $ABKC$ và $AKDE$ nội tiếp suy ra $\\widehat{KBE} = \\widehat{KCD}$ và $\\widehat{KEB} = \\widehat{KDC}$ rồi kết luận $\\triangle KBE \\sim \\triangle KCD$ (g.g).',
    },
  ],
  geogebraCommands: [
    'A = (0, 3), B = (4, 4), C = (5, 0), D = (1, -1), Polygon(A, B, C, D)',
    'P = Intersect(Line(A, C), Line(B, D))',
    'c1 = Circle(P, A, D), c2 = Circle(P, B, C)',
    'M = Intersect(c1, c2, 2) // Điểm Miquel (Tâm vị tự quay)',
  ],
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào định lý',
      content: `- Hãy tưởng tượng hai bánh răng có tâm chung tại điểm $M$: bạn xoay thanh $AB$ quanh điểm $M$ một góc cố định rồi co giãn nó theo đúng một tỉ lệ thì nó trùng khít lên thanh $DC$! Điểm $M$ kỳ diệu đó gọi là **điểm Miquel** (hay tâm phép vị tự quay).
- Nhờ có điểm $M$ làm "trục xoay", hai tam giác $\\triangle MAB$ và $\\triangle MDC$ lập tức đồng dạng với nhau, giúp ta chuyển góc và tỉ số cực kỳ gọn nhẹ trong những bài hình khó nhất đề thi!`,
    },
    {
      type: 'theorem',
      title: 'Tính chất Điểm Miquel & Đường thẳng Simson',
      content: `Cho tứ giác $ABCD$ có $P = AC \\cap BD$, $E = AB \\cap CD$, $F = AD \\cap BC$.
- **Điểm Miquel:** Giao điểm thứ hai $M$ của $(PAD)$ và $(PBC)$ (cũng là giao của $(EAD), (EBC), (FAB), (FCD)$).
- **Cặp tam giác đồng dạng vị tự quay:** $\\triangle MAB \\sim \\triangle MDC$ và $\\triangle MAD \\sim \\triangle MBC$.
- **Đường thẳng Simson–Steiner:** Hình chiếu vuông góc của $M$ lên $4$ đường thẳng $AB, BC, CD, DA$ thẳng hàng. Với $\\triangle ABC$ nội tiếp $(O)$ và $M \\in (O)$, $3$ hình chiếu vuông góc của $M$ lên $BC, CA, AB$ thẳng hàng (Đường thẳng Simson).
- **Định lý Brokard:** Nếu $ABCD$ nội tiếp $(O)$ thì $OM \\perp EF$ (với $M$ là giao $(PAD) \\cap (PBC)$).`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy $(ABM)$ cắt $AC$ tại $D$, $(ACM)$ cắt $AB$ tại $E$, rồi $(ADE)$ cắt lại $(O)$ tại $K$:** Nhận diện ngay $K$ là điểm Miquel! Nối $KB, KC, KD, KE$ để chứng minh $\\triangle KBE \\sim \\triangle KCD$ (g.g), từ đó suy ra $\\triangle KDE \\sim \\triangle ABC$.`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Nhầm góc khi điểm $K$ nằm ở cung khác nhau:** Luôn xác định rõ vị trí $K$ trên $(O)$ (cùng phía hay khác phía với $A$ qua $BC$) để viết $\\widehat{BKC} = \\widehat{BAC}$ hoặc $180^\\circ - \\widehat{BAC}$ cho chính xác.`,
    },
  ],
  examples: [
    {
      id: 'hh7-ex1',
      title: 'Ví dụ 1 (Đề Minh họa Chuyên KHTN – Câu III.1, 2)',
      statement: `Cho $\\triangle ABC$ nhọn, không cân ($AB < AC$) nội tiếp $(O)$, $M$ là trung điểm $BC$. Đường tròn $(ABM)$ cắt cạnh $AC$ tại $D$ ($D \\ne A$), đường tròn $(ACM)$ cắt cạnh $AB$ tại $E$ ($E \\ne A$), đường tròn $(ADE)$ cắt lại $(O)$ tại $K$ ($K \\ne A$).
1) Chứng minh rằng $BE \\cdot BA = CD \\cdot CA$.
2) Chứng minh rằng $\\triangle KBC \\sim \\triangle KED$.`,
      hint: `1) Dùng phương tích từ $B$ tới $(ACM)$ và từ $C$ tới $(ABM)$, kết hợp $MB = MC$.
2) Chứng minh $\\triangle KBE \\sim \\triangle KCD$ (g.g) nhờ tứ giác nội tiếp $AKBC$ và $AKDE$, từ đó suy ra $\\widehat{BKC} = \\widehat{EKD}$ và $\\frac{KB}{KE} = \\frac{KC}{KD}$ để có $\\triangle KBC \\sim \\triangle KED$ (c.g.c).`,
      solution: `**1) Chứng minh $BE \\cdot BA = CD \\cdot CA$:**
- Theo phương tích điểm $B$ với đường tròn $(ACM)$ (chứng minh qua $\\triangle BEM \\sim \\triangle BCA$): $BE \\cdot BA = BM \\cdot BC$.
- Tương tự, theo phương tích điểm $C$ với đường tròn $(ABM)$: $CD \\cdot CA = CM \\cdot CB$.
- Vì $M$ là trung điểm $BC$ nên $BM = CM$, suy ra $BE \\cdot BA = CD \\cdot CA$.

**2) Chứng minh $\\triangle KBC \\sim \\triangle KED$:**
- Vì $A, B, K, C \\in (O)$ nên $\\widehat{KBE} = \\widehat{KBA} = \\widehat{KCA} = \\widehat{KCD}$.
- Vì $K, E, A, D$ cùng thuộc một đường tròn nên góc ngoài tại $E$ bằng góc đối trong tại $D$, tức $\\widehat{KEB} = \\widehat{KDC}$.
- Xét $\\triangle KBE$ và $\\triangle KCD$ có $\\widehat{KBE} = \\widehat{KCD}$ và $\\widehat{KEB} = \\widehat{KDC}$, suy ra $\\triangle KBE \\sim \\triangle KCD$ (g.g).
- Từ đó $\\widehat{BKE} = \\widehat{CKD}$ và $\\frac{KB}{KC} = \\frac{KE}{KD} \\iff \\frac{KB}{KE} = \\frac{KC}{KD}$.
- Cộng (hoặc trừ) cùng góc $\\widehat{EKC}$ vào hai vế của $\\widehat{BKE} = \\widehat{CKD}$ ta được $\\widehat{BKC} = \\widehat{EKD}$.
- Xét $\\triangle KBC$ và $\\triangle KED$ có $\\widehat{BKC} = \\widehat{EKD}$ và $\\frac{KB}{KE} = \\frac{KC}{KD}$, suy ra $\\triangle KBC \\sim \\triangle KED$ (c.g.c).`,
      whyBox:
        'Tư duy suy ngược từ kết luận:\n- **Ý 1:** Thấy tích $BE \\cdot BA$ và $CD \\cdot CA$, nhìn vào giả thiết $(ACM)$ cắt $AB$ tại $E$ và $(ABM)$ cắt $AC$ tại $D$ — đây chính là 2 phương tích từ $B$ và $C$ gắn qua trung điểm $M$!\n- **Ý 2:** Muốn chứng minh $\\triangle KBC \\sim \\triangle KED$ (vị tự quay tâm $K$), ta chỉ cần chứng minh cặp tam giác "cánh" $\\triangle KBE \\sim \\triangle KCD$ (g.g) nhờ hai tứ giác nội tiếp $AKBC$ và $AKDE$. Từ cặp đồng dạng này tự động bật ra cả góc bằng nhau $\\widehat{BKC} = \\widehat{EKD}$ lẫn tỉ số $\\frac{KB}{KE} = \\frac{KC}{KD}$!',
    },
    {
      id: 'hh7-ex2',
      title: 'Ví dụ 2 (Đề chính thức Chuyên KHTN 2025 Vòng 1 – Câu 3b)',
      statement: `Tiếp nối Ví dụ bài ` + '`hh-2`' + ` (cho $\\triangle ABC$ nhọn không cân, $AE = AF$, $CM \\perp CA$, $BN \\perp BA$, $K = BN \\cap CM$, $KM = KN$). Dựng các hình bình hành $ANQF$ và $AMRE$. Chứng minh rằng $\\widehat{NQK} = \\widehat{MRK}$.`,
      hint: `Vì $ANQF$ và $AMRE$ là hình bình hành nên $NQ = AF = AE = MR$ và $NQ \\parallel AB,\\; MR \\parallel AC$. Kết hợp với $BN \\perp AB$ và $CM \\perp AC$ để tạo hai tam giác vuông bằng nhau!`,
      solution: `- Vì $ANQF$ và $AMRE$ là các hình bình hành nên:
$$NQ = AF, \\quad NQ \\parallel AB; \\qquad MR = AE, \\quad MR \\parallel AC$$
- Do $AE = AF$ nên $NQ = MR$.
- Mặt khác, theo giả thiết $BN \\perp BA$ và $CM \\perp CA$, kết hợp với $NQ \\parallel AB$ và $MR \\parallel AC$, suy ra $BN \\perp NQ$ (tức $\\widehat{KNQ} = 90^\\circ$) và $CM \\perp MR$ (tức $\\widehat{KMR} = 90^\\circ$).
- Xét hai tam giác vuông $\\triangle KNQ$ (vuông tại $N$) và $\\triangle KMR$ (vuông tại $M$) có $KN = KM$ (theo ý 1) và $NQ = MR$, suy ra $\\triangle KNQ = \\triangle KMR$ (hai cạnh góc vuông), do đó $\\widehat{NQK} = \\widehat{MRK}$.`,
      whyBox:
        'Tư duy suy ngược từ kết luận:\n- Muốn chứng minh hai góc $\\widehat{NQK} = \\widehat{MRK}$, ta ghép chúng vào hai tam giác $\\triangle KNQ$ và $\\triangle KMR$.\n- Nhờ hình bình hành $ANQF, AMRE$ cho $NQ = AF = AE = MR$ và tính chất song song biến $BN \\perp AB, CM \\perp AC$ thành $\\widehat{KNQ} = \\widehat{KMR} = 90^\\circ$, cộng với $KN = KM$ từ ý 1 — đủ điều kiện bằng nhau (2 cạnh góc vuông)!',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh: Điểm Miquel & Đường thẳng Simson',
    questions: [
      {
        id: 'hh7-q1',
        prompt: 'Cho $\\triangle ABC$ nội tiếp $(O)$ và điểm $M \\in (O)$. Ba hình chiếu vuông góc của $M$ lên $BC, CA, AB$ luôn có tính chất gì?',
        options: [
          'Tạo thành tam giác đều',
          'Thẳng hàng trên một đường thẳng (đường thẳng Simson)',
          'Nằm trên đường tròn đường kính $OM$',
          'Trùng với chân 3 đường cao',
        ],
        correctIndex: 1,
        explanation: 'Ba hình chiếu vuông góc của một điểm trên $(O)$ xuống ba cạnh tam giác luôn thẳng hàng.',
      },
      {
        id: 'hh7-q2',
        prompt: 'Cho tứ giác $ABCD$ có $P = AC \\cap BD$. Điểm Miquel $M = (PAD) \\cap (PBC)$ tạo ra cặp tam giác đồng dạng vị tự quay nào?',
        options: [
          '$\\triangle MAB \\sim \\triangle MDC$',
          '$\\triangle MAB \\sim \\triangle MCD$',
          '$\\triangle MAC \\sim \\triangle MBD$',
          '$\\triangle MPD \\sim \\triangle MPB$',
        ],
        correctIndex: 0,
        explanation: 'Nhờ các tứ giác nội tiếp $MPAD$ và $MPBC$, ta chứng minh được $\\widehat{MAB} = \\widehat{MDC}$ và $\\widehat{MBA} = \\widehat{MCD} \\implies \\triangle MAB \\sim \\triangle MDC$.',
      },
      {
        id: 'hh7-q3',
        prompt: 'Từ $\\triangle KBE \\sim \\triangle KCD$ (g.g), nếu $B$ và $E$ nằm trên tia $KA, KB$ tương ứng tạo $\\widehat{BKE} = \\widehat{CKD}$, cặp tam giác đồng dạng tiếp theo suy ra ngay theo trường hợp (c.g.c) là:',
        options: [
          '$\\triangle KBC \\sim \\triangle KED$',
          '$\\triangle KBD \\sim \\triangle KEC$',
          '$\\triangle KAE \\sim \\triangle KCD$',
          '$\\triangle KAC \\sim \\triangle KBD$',
        ],
        correctIndex: 0,
        explanation: 'Từ $\\widehat{BKE} = \\widehat{CKD} \\implies \\widehat{BKC} = \\widehat{EKD}$ và $\\frac{KB}{KE} = \\frac{KC}{KD}$, suy ra $\\triangle KBC \\sim \\triangle KED$ (c.g.c).',
      },
    ],
  },
  exercises: [
    {
      id: 'hh7-bt1',
      title: 'Bài 1 (KHTN 2025 Vòng 1 Đợt 1 – Đường thẳng Simson)',
      source: 'Đề khảo sát KHTN 2025 Vòng 1 – Đợt 1',
      statement: `Cho $\\triangle ABC$ nhọn ($AB < AC$) nội tiếp $(O)$, điểm $M$ thuộc cung $BC$ không chứa $A$. Kẻ $MD \\perp BC$, $ME \\perp CA$, $MF \\perp AB$. Chứng minh $D, E, F$ thẳng hàng.`,
      hints: [
        'Chứng minh tứ giác $MECD$ nội tiếp ($\\widehat{MEC} = \\widehat{MDC} = 90^\\circ$) và $MFBD$ nội tiếp ($\\widehat{MFB} = \\widehat{MDB} = 90^\\circ$).',
        'Tính $\\widehat{MDE}$ và $\\widehat{MDF}$ thông qua tứ giác nội tiếp $ABMC$ để chứng minh tổng $\\widehat{MDE} + \\widehat{MDF} = 180^\\circ$.',
      ],
      solution: `**Bước 1:** Vì $MD \\perp BC$ và $ME \\perp CA$ nên $\\widehat{MDC} = \\widehat{MEC} = 90^\\circ$, suy ra $M, E, C, D$ cùng thuộc đường tròn đường kính $MC$.
Tương tự, $\\widehat{MDB} = \\widehat{MFB} = 90^\\circ$, suy ra $M, F, B, D$ cùng thuộc đường tròn đường kính $MB$.

**Bước 2:** Do $M$ thuộc cung $BC$ không chứa $A$ và $\\triangle ABC$ nhọn nên $D$ nằm trên đoạn $BC$, một trong hai điểm $E, F$ nằm trong cạnh và điểm kia nằm trên phần kéo dài (giả sử $E$ nằm trên đoạn $AC$, $F$ nằm trên tia đối của tia $BA$ hoặc ngược lại).
Từ $MECD$ nội tiếp, $\\widehat{MDE} = 180^\\circ - \\widehat{MCE} = 180^\\circ - \\widehat{MCA}$.
Từ $MFBD$ nội tiếp, $\\widehat{MDF} = \\widehat{MBF} = \\widehat{MBA}$.

**Bước 3:** Vì tứ giác $ABMC$ nội tiếp $(O)$ nên $\\widehat{MCA} + \\widehat{MBA} = 180^\\circ$ (hoặc $\\widehat{MCA} = \\widehat{MBA}$? Kiểm tra: $B$ và $C$ đối diện? Không! $A$ và $M$ đối diện, còn $B$ và $C$ đối diện nhau trong $ABMC$, nên $\\widehat{ABM} + \\widehat{ACM} = 180^\\circ$!).
Vậy $\\widehat{MDE} + \\widehat{MDF} = (180^\\circ - \\widehat{MCA}) + \\widehat{MBA}$? Khoan: nếu $E$ nằm trên đoạn $AC$ ($\\widehat{MCE} = \\widehat{MCA}$) và $F$ nằm ngoài đoạn $AB$ (trên tia đối tia $BA$, nên $\\widehat{MBF} = 180^\\circ - \\widehat{MBA}$), thì $\\widehat{MDE} = \\widehat{MCE} = \\widehat{MCA}$ (cùng chắn $ME$, nếu $E, D$ cùng phía $MC$) hoặc bù nhau! Cụ thể:
- $M, E, D, C$ nội tiếp: nếu $E$ nằm trên đoạn $AC$ và $D$ trên đoạn $BC$ thì $E, D$ cùng phía với $MC$? Không, $C$ nằm giữa $A, E$ hay $E$ nằm giữa $A, C$: $E$ và $D$ nằm khác phía với $MC$ nếu $M$ ngoài, nên $\\widehat{MDE} + \\widehat{MCE} = 180^\\circ$? Kiểm tra bằng góc $M$: $\\widehat{EMD} + \\widehat{ECD} = 180^\\circ$! Còn $\\widehat{MDF} = \\widehat{MBF}$ (cùng chắn $MF$!).
Vì $\\widehat{MBF} = 180^\\circ - \\widehat{MBA}$ (do $F$ nằm trên tia đối $BA$) hoặc $\\widehat{MCE} = \\widehat{MCA}$: rút gọn trực tiếp qua $\\widehat{CDE}$ và $\\widehat{BDF}$ (hai góc đối đỉnh):
- $\\widehat{CDE} = \\widehat{CME}$ (hoặc $\\widehat{BDF} = \\widehat{BMF}$).
- Ta có $\\widehat{CME} = 90^\\circ - \\widehat{MCE}$ và $\\widehat{BMF} = 90^\\circ - \\widehat{MBF}$, mà $\\widehat{MCE} = \\widehat{MBF}$ (cùng bù $\\widehat{ABM}$ trên $(O)$!), nên $\\widehat{CME} = \\widehat{BMF} \\implies \\widehat{CDE} = \\widehat{BDF}$.
- Vì $E, F$ nằm khác phía đối với $BC$ nên $D, E, F$ thẳng hàng! (Cách tính qua $\\widehat{CDE} = \\widehat{CME} = \\widehat{BMF} = \\widehat{BDF}$ gọn và không bao giờ nhầm dấu!).`,
    },
    {
      id: 'hh7-bt2',
      title: 'Bài 2 (Trung tuyến tương ứng & Hai đường đẳng giác)',
      source: 'Đề Minh họa KHTN – Câu III.3',
      statement: `Tiếp nối Ví dụ 1 (đã có $\\triangle KBC \\sim \\triangle KED$), gọi $M, N$ lần lượt là trung điểm của $BC, DE$. Chứng minh $\\triangle KBM \\sim \\triangle KEN$ và $\\widehat{KMB} = \\widehat{KNE}$.`,
      hints: [
        'Từ $\\triangle KBC \\sim \\triangle KED$ (Ví dụ 1), $KM$ và $KN$ là hai đường trung tuyến tương ứng của hai tam giác đồng dạng.',
        'Suy ra $\\triangle KBM \\sim \\triangle KEN$ (c.g.c) và $\\widehat{KMB} = \\widehat{KNE}$.',
      ],
      solution: `**Bước 1:** Từ Ví dụ 1, ta đã chứng minh $\\triangle KBC \\sim \\triangle KED$ (c.g.c).
Do đó $\\widehat{KBC} = \\widehat{KED}$ và $\\frac{KB}{KE} = \\frac{BC}{ED}$.

**Bước 2:** Vì $M, N$ lần lượt là trung điểm của $BC$ và $DE$ nên $BC = 2BM$ và $ED = 2EN$, suy ra:
$$\\frac{KB}{KE} = \\frac{BM}{EN}$$

**Bước 3:** Xét $\\triangle KBM$ và $\\triangle KEN$ có $\\widehat{KBM} = \\widehat{KEN}$ (tức $\\widehat{KBC} = \\widehat{KED}$) và $\\frac{KB}{KE} = \\frac{BM}{EN}$, suy ra $\\triangle KBM \\sim \\triangle KEN$ (c.g.c).
Từ đó $\\widehat{KMB} = \\widehat{KNE}$ (và tương tự $\\triangle KMN \\sim \\triangle KBE$).`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Điểm Miquel & Đường thẳng Simson', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Vị tự quay tại Miquel M', level: 1, x: 70, y: 140 },
      { id: 'n2', label: 'Simson & Brokard', level: 1, x: 430, y: 140 },
      { id: 'n1-1', label: '△MAB ~ △MDC & △MAD ~ △MBC', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: '3 hình chiếu lên 3 cạnh thẳng hàng', level: 2, x: 430, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'n1', target: 'n1-1' },
      { id: 'e4', source: 'n2', target: 'n2-1' },
    ],
  },
};
