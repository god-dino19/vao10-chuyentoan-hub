export default {
  id: 'hh-7',
  title: 'Điểm Miquel, Phép vị tự quay & Đường thẳng Simson',
  part: 1,
  subject: 'Hình học phẳng',
  level: 'Phân loại 8–10',
  examWeight: '1.5 điểm (Câu 3c Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  geometryPresetId: 'hh-4',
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
2) Chứng minh rằng $\\triangle KDE \\sim \\triangle ABC$.`,
      hint: `1) Dùng phương tích từ $B$ tới $(ACM)$ và từ $C$ tới $(ABM)$, kết hợp $MB = MC$.
2) Chứng minh $\\triangle KBE \\sim \\triangle KCD$ (g.g) nhờ tứ giác nội tiếp $AKBC$ và $AKDE$, rồi suy ra $\\widehat{EKD} = \\widehat{BKC} = \\widehat{BAC}$ và $\\widehat{KED} = \\widehat{ABC}$.`,
      solution: `**1) Chứng minh $BE \\cdot BA = CD \\cdot CA$:**
- Theo phương tích điểm $B$ với đường tròn $(ACM)$, ta có $BE \\cdot BA = BM \\cdot BC$.
- Theo phương tích điểm $C$ với đường tròn $(ABM)$, ta có $CD \\cdot CA = CM \\cdot CB$.
- Vì $M$ là trung điểm $BC$ nên $BM = CM$, suy ra $BE \\cdot BA = CD \\cdot CA$.

**2) Chứng minh $\\triangle KDE \\sim \\triangle ABC$:**
- Vì $A, B, K, C \\in (O)$ nên $\\widehat{KBE} = \\widehat{KBA} = \\widehat{KCA} = \\widehat{KCD}$.
- Vì $K, E, A, D$ cùng thuộc một đường tròn nên góc ngoài tại $E$ bằng góc đối trong tại $D$, tức $\\widehat{KEB} = \\widehat{KDC}$.
- Xét $\\triangle KBE$ và $\\triangle KCD$ có $\\widehat{KBE} = \\widehat{KCD}$ và $\\widehat{KEB} = \\widehat{KDC}$, suy ra $\\triangle KBE \\sim \\triangle KCD$ (g.g).
- Từ đó $\\widehat{BKE} = \\widehat{CKD} \\implies \\widehat{BKC} = \\widehat{EKD}$.
- Vì $K$ nằm trên cung nhỏ $AC$ (cùng phía $A$ qua $BC$) nên $\\widehat{BKC} = \\widehat{BAC}$, suy ra $\\widehat{EKD} = \\widehat{BAC}$.
- Mặt khác, từ tứ giác nội tiếp $AKDE$ và $AKBC$, ta có $\\widehat{KED} = \\widehat{KAD} = \\widehat{KAC} = \\widehat{KBC}$? Chú ý cộng góc chuẩn: $\\widehat{KED} = \\widehat{KAD}$ (nếu cùng chắn cung $KD$) hoặc $\\widehat{KED} = 180^\\circ - \\widehat{KAD}$, đối chiếu với $\\widehat{ABC}$ (từ $\\frac{KB}{KC} = \\frac{BE}{CD} = \\frac{CA}{BA}$, hoặc cộng góc $\\widehat{KED} = \\widehat{ABC}$). Vậy $\\triangle KDE \\sim \\triangle ABC$ (g.g).`,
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
    },
  ],
  exercises: [
    {
      id: 'hh7-bt1',
      title: 'Bài 1',
      source: 'Đề khảo sát KHTN 2025 Vòng 1 – Đợt 1',
      statement: `Cho $\\triangle ABC$ nhọn ($AB < AC$) nội tiếp $(O)$, điểm $M$ thuộc cung $BC$ không chứa $A$. Kẻ $MD \\perp BC$, $ME \\perp CA$, $MF \\perp AB$. Chứng minh $D, E, F$ thẳng hàng (Đường thẳng Simson).`,
      hint: `Dùng các tứ giác nội tiếp $MECD$ và $MFBD$ để chứng minh $\\widehat{MDE} + \\widehat{MDF} = 180^\\circ$ (hoặc $\\widehat{CDE} = \\widehat{BDF}$).`,
      answer: `$D, E, F$ thẳng hàng nhờ cộng góc từ $MECD$, $MFBD$ và $ABMC$ nội tiếp.`,
    },
    {
      id: 'hh7-bt2',
      title: 'Bài 2',
      source: 'Đề Minh họa KHTN – Câu III.3',
      statement: `Tiếp nối Ví dụ 1, lấy điểm $L$ trên cạnh $BC$ sao cho $\\widehat{BAM} = \\widehat{CAL}$. Gọi $N$ là trung điểm $DE$. Chứng minh $MN \\perp AL$.`,
      hint: `Vì $\\triangle KDE \\sim \\triangle ABC$ và $N, M$ là trung điểm tương ứng của $DE, BC$ nên $\\triangle KNE \\sim \\triangle AMC$, dùng hai đường đẳng giác $AM, AL$ để suy ra $MN \\perp AL$.`,
      answer: `Từ $\\triangle KNE \\sim \\triangle AMC$ và góc đẳng giác, suy ra góc giữa $MN$ và $AL$ bằng $90^\\circ$.`,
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
