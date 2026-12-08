export default {
  id: 'so-15',
  title: 'Trực tâm ẩn, 5 điểm đồng viên & Cầu nối Hình học Vòng 1 KHTN (Mô hình HN 2026)',
  part: 2,
  subject: 'Toán Sở HN',
  level: 'Phân loại 8–10',
  examWeight: '3.0 điểm (Câu IV.2 Sở HN 2026 & Câu III Vòng 1 KHTN 2025)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  visualDiagram: {
    type: 'plane-hn2026',
    title: 'Hình vẽ chuẩn tọa độ: Đề chính thức Sở GD&ĐT Hà Nội năm 2026 (Câu IV.2)',
    subtitle: 'Bật/tắt từng lớp để thấy trực tâm ẩn H, 5 điểm E, M, F, H, A thuộc đường tròn (EH) và ΔHKM cân tại H',
    caption: 'Mẹo phát hiện trực tâm ẩn: Hễ thấy 2 đường cao BA ⊥ EC và ED ⊥ BC cắt tại H ⇒ CH ⊥ EB, kết hợp CF ⊥ BF ⇒ E, F, B thẳng hàng!',
  },
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Trực tâm ẩn & 5 điểm đồng viên',
    subtitle: 'Kiểm tra kỹ thuật chứng minh 3 điểm thẳng hàng và góc vuông qua đường tròn đường kính',
    questions: [
      {
        id: 'so15-q1',
        prompt: 'Trong đề Sở Hà Nội 2026, vì sao $3$ điểm $E, F, B$ thẳng hàng?',
        options: [
          'Vì cùng nằm trên đường tròn $(O)$',
          'Vì $H$ là trực tâm $\\triangle EBC \\implies CH \\perp EB$, mà $F \\in (O)$ đường kính $BC \\implies CF \\perp BF$; lại có $C, H, F$ thẳng hàng nên $EB$ và $FB$ cùng vuông góc $CH$ tại $F$',
          'Vì $\\triangle EBC$ cân tại $E$',
          'Vì $AM \\parallel BC$',
        ],
        correctIndex: 1,
        explanation: 'Đây là mũi nhọn kinh điển chứng minh $3$ điểm thẳng hàng: cùng đi qua $B$ và cùng vuông góc với đường thẳng $CH$ (dùng trực tâm ẩn $H$ của $\\triangle EBC$)!',
      },
      {
        id: 'so15-q2',
        prompt: 'Muốn chứng minh $\\widehat{EMH} = 90^\\circ$ khi đã biết $\\widehat{EAH} = \\widehat{EFH} = 90^\\circ$, hướng đi ngắn nhất là gì?',
        options: [
          'Dùng định lý Pythagore đảo cho $\\triangle EMH$',
          'Chứng minh tứ giác $EMFA$ nội tiếp $\\implies M$ nằm trên đường tròn ngoại tiếp $\\triangle EAF$, mà đường tròn này chính là đường tròn đường kính $EH \\implies \\widehat{EMH} = 90^\\circ$',
          'Kẻ đường trung tuyến ứng với $EH$',
          'Chứng minh $EM \\parallel AB$',
        ],
        correctIndex: 1,
        explanation: 'Kỹ thuật **5 điểm đồng viên**: khi $E, A, F$ đã nằm trên đường tròn đường kính $EH$, chỉ cần chứng minh thêm $EMFA$ nội tiếp là lập tức $M \\in (EH) \\implies \\widehat{EMH} = 90^\\circ$!',
      },
    ],
  },
  callouts: [
    {
      type: 'intuition',
      title: 'Hình dung đơn giản trước khi vào công thức',
      content: `- **Trực tâm ẩn:** Đôi khi đề bài không hề nhắc đến chữ *"trực tâm"*, nhưng chỉ cần bạn liếc thấy trong một tam giác (như $\\triangle EBC$) có **hai đường vuông góc cắt nhau tại $H$** ($BA \\perp EC$ và $ED \\perp BC$), hãy reo lên ngay: $H$ chính là trực tâm! Đường thẳng nối đỉnh còn lại $C$ qua $H$ chắc chắn vuông góc với cạnh đối diện $EB$.
- **5 điểm đồng viên:** Một tam giác $EAF$ chỉ có **duy nhất một** đường tròn đi qua cả $3$ đỉnh của nó. Nếu $E, A, F$ đã cùng thuộc đường tròn đường kính $EH$, thì bất kỳ điểm $M$ nào làm $EMFA$ nội tiếp đều **bắt buộc** phải đậu lên đúng đường tròn đường kính $EH$ đó $\\implies \\widehat{EMH} = 90^\\circ$!`,
    },
    {
      type: 'theorem',
      title: 'Kỹ thuật chốt điểm Ý b – Ý c & Cầu nối Hình học Vòng 1 Chuyên KHTN',
      content: `- **Kỹ thuật 5 điểm đồng viên:** Chứng minh $3$ điểm $E, A, F$ thuộc đường tròn đường kính $EH$ (do $\\widehat{EAH} = \\widehat{EFH} = 90^\\circ$), rồi chứng minh tứ giác $EMFA$ nội tiếp ($\\widehat{EAM} = \\widehat{EFM}$ cùng phía $EM$) $\\implies 5$ điểm $E, M, F, H, A$ đồng viên trên $(EH) \\implies \\widehat{EMH} = 90^\\circ$.
- **Kỹ thuật chứng minh $H$ là tâm ngoại tiếp $\\triangle AKM$ (trùng điểm $I \\equiv H$):** Gọi $I$ là tâm ngoại tiếp $\\triangle AKM$, chứng minh $\\triangle IAM = \\triangle HAM$ (g.c.g) và hai điểm $I, H$ nằm **cùng một nửa mặt phẳng bờ $AM$** $\\implies I \\equiv H \\implies HK = HM = HA$.
- **Cầu nối Hình học phẳng Vòng 1 Chuyên KHTN:** Khai thác góc nhọn đối đỉnh trong tam giác vuông, tính chất cạnh đối song song – bằng nhau của hình bình hành để ghép hai tam giác vuông bằng nhau.`,
    },
    {
      type: 'warning',
      title: 'Bẫy mất điểm oan ở Ý c (Bài học Đề chính thức Sở HN 2026)',
      content: `- **Bỏ quên giả thiết $AB < AC$ và $HB > HA$:** Trong Ý c đề Sở Hà Nội 2026, hai giả thiết này không hề thừa! Chúng dùng để chứng minh chặt $M$ nằm **ngoài** $(O)$ và $K$ nằm trên **đoạn thẳng $BM$** (tức $K$ và $H$ nằm cùng phía đối với $AM$), tránh lỗi ngộ nhận hình vẽ!
- **Quên khẳng định "cùng phía đối với $AM$":** Hai tam giác $\\triangle IAM = \\triangle HAM$ chưa đủ suy ra $I \\equiv H$ nếu không chỉ rõ $I$ và $H$ nằm cùng một nửa mặt phẳng bờ $AM$ (vì vẫn có thể đối xứng nhau qua $AM$).`,
    },
  ],
  examples: [
    {
      id: 'so15-ex1',
      title: 'Ví dụ 1 (Đề chính thức Sở GD&ĐT Hà Nội năm 2026 – Câu IV.2, 3,0 điểm)',
      statement: `Cho tam giác $ABC$ vuông tại $A$ ($AB < AC$) nội tiếp đường tròn tâm $O$, đường kính $BC$. Lấy điểm $H$ thuộc đoạn thẳng $AB$ sao cho $HB > HA$ ($H \\neq A$). Kẻ đường thẳng qua $H$ vuông góc với đường thẳng $BC$ tại điểm $D$ và cắt đường thẳng $AC$ tại điểm $E$.
a) Chứng minh bốn điểm $A, H, D, C$ cùng thuộc một đường tròn.
b) Đường thẳng $CH$ cắt đường tròn $(O)$ tại điểm thứ hai $F$. Đường thẳng qua $A$ vuông góc với đường thẳng $ED$ cắt đường thẳng $DF$ tại điểm $M$. Chứng minh $AE \\cdot BC = EH \\cdot AB$ và $\\widehat{EMH} = 90^\\circ$.
c) Đường thẳng $BM$ cắt đường tròn $(O)$ tại điểm thứ hai $K$. Chứng minh tam giác $HKM$ là tam giác cân.`,
      hint: `Ý a: hai tam giác vuông chung cạnh huyền $HC$. Ý b: $\\triangle EAH \\sim \\triangle BAC$ (g.g); phát hiện $H$ là trực tâm $\\triangle EBC \\implies E, F, B$ thẳng hàng, rồi chứng minh $EMFA$ nội tiếp để đưa $5$ điểm lên đường tròn $(EH)$. Ý c: chứng minh $H$ trùng tâm ngoại tiếp $I$ của $\\triangle AKM$.`,
      solution: `**a) Chứng minh bốn điểm $A, H, D, C$ cùng thuộc một đường tròn:**
- Vì $\\triangle ABC$ vuông tại $A$ và $H \\in AB$ nên $\\widehat{HAC} = 90^\\circ$, suy ra $A$ thuộc đường tròn đường kính $HC$.
- Vì $HD \\perp BC$ tại $D$ nên $\\widehat{HDC} = 90^\\circ$, suy ra $D$ thuộc đường tròn đường kính $HC$.
- Vậy bốn điểm $A, H, D, C$ cùng thuộc đường tròn đường kính $HC$.

**b) Chứng minh $AE \\cdot BC = EH \\cdot AB$ và $\\widehat{EMH} = 90^\\circ$:**
- Trong $\\triangle EDC$ vuông tại $D$ có $\\widehat{AEH} = 90^\\circ - \\widehat{ACB}$; trong $\\triangle ABC$ vuông tại $A$ có $\\widehat{ABC} = 90^\\circ - \\widehat{ACB}$, suy ra $\\widehat{AEH} = \\widehat{ABC}$.
- Xét $\\triangle EAH$ và $\\triangle BAC$ có $\\widehat{EAH} = \\widehat{BAC} = 90^\\circ$ và $\\widehat{AEH} = \\widehat{ABC}$, nên $\\triangle EAH \\sim \\triangle BAC$ (g.g), suy ra:
$$\\frac{AE}{AB} = \\frac{EH}{BC} \\implies AE \\cdot BC = EH \\cdot AB \\text{ (đpcm)}.$$
- Xét $\\triangle EBC$ có hai đường cao $BA \\perp EC$ và $ED \\perp BC$ cắt nhau tại $H$, nên $H$ là trực tâm $\\triangle EBC \\implies CH \\perp EB$.
- Lại có $F \\in (O)$ đường kính $BC$ nên $\\widehat{BFC} = 90^\\circ \\implies CF \\perp BF$. Vì $C, H, F$ thẳng hàng nên $E, F, B$ thẳng hàng, kéo theo $\\widehat{EFH} = 90^\\circ$.
- Tứ giác $BFHD$ có $\\widehat{BFH} = \\widehat{BDH} = 90^\\circ$ nên bốn điểm $B, F, H, D$ cùng thuộc đường tròn đường kính $BH$, suy ra $\\widehat{BFD} = \\widehat{BHD}$ (hai góc nội tiếp cùng chắn cung $BD$).
- Do $E, F, B$ thẳng hàng và $M, F, D$ thẳng hàng nên $\\widehat{EFM} = \\widehat{BFD}$ (đối đỉnh), kéo theo $\\widehat{EFM} = \\widehat{BHD} = 90^\\circ - \\widehat{ABC} = \\widehat{ACB}$.
- Mặt khác $AM \\perp ED$ và $BC \\perp ED$ nên $AM \\parallel BC \\implies \\widehat{EAM} = \\widehat{ACB}$ (đồng vị). Suy ra $\\widehat{EAM} = \\widehat{EFM}$, mà $A, F$ nằm cùng phía đối với $EM$ nên tứ giác $EMFA$ nội tiếp.
- Vì $\\widehat{EAH} = \\widehat{EFH} = 90^\\circ$, ba điểm $E, A, F$ thuộc đường tròn đường kính $EH$; do đó $M$ cũng thuộc đường tròn đường kính $EH$, suy ra $\\widehat{EMH} = 90^\\circ$ (góc nội tiếp chắn nửa đường tròn, đpcm).

**c) Chứng minh tam giác $HKM$ là tam giác cân:**
- Vì $AM \\parallel BC$ nên $\\widehat{MAH} = \\widehat{ABC}$ (so le trong). Vì bốn điểm $M, A, H, E$ thuộc đường tròn đường kính $EH$ nên $\\widehat{AMH} = \\widehat{AEH} = \\widehat{ABC}$ (hai góc nội tiếp cùng chắn cung $AH$).
- Suy ra $\\widehat{MAH} = \\widehat{AMH} = \\widehat{ABC}$, nên $\\triangle HAM$ cân tại $H$ ($HA = HM$) và $\\widehat{AHM} = 180^\\circ - 2\\widehat{ABC} = 2\\widehat{ACB}$, đồng thời $ED$ là đường trung trực của $AM$.
- Gọi $A_0, M_0$ lần lượt là hình chiếu vuông góc của $A, M$ trên $BC$; khi đó $AA_0 = MM_0$ và $D$ là trung điểm $A_0 M_0$. Vì $AB < AC$ nên $A_0$ nằm giữa $B$ và $O$, mà $D$ nằm giữa $B$ và $A_0$ nên $OM_0 = OA_0 + A_0 M_0 > OA_0$, kéo theo $OM^2 = OM_0^2 + MM_0^2 > OA_0^2 + AA_0^2 = OA^2$, tức $M$ nằm ngoài đường tròn $(O)$.
- Hơn nữa, vì $HB > HA$ nên hình chiếu trên $BC$ thỏa mãn $DB > DA_0 = DM_0$, suy ra $M_0$ thuộc đoạn $BO$, kéo theo $\\widehat{OBM} < 90^\\circ$ nên giao điểm thứ hai $K$ của $BM$ với $(O)$ nằm trên đoạn thẳng $BM$.
- Xét tứ giác $AKBC$ nội tiếp $(O)$, góc ngoài tại $K$ bằng góc đối trong: $\\widehat{AKM} = \\widehat{ACB}$.
- Gọi $I$ là tâm đường tròn ngoại tiếp $\\triangle AKM$. Vì $\\triangle ABC$ vuông tại $A$ có $AB < AC$ nên $\\widehat{ACB} < 45^\\circ < 90^\\circ$, do đó $\\widehat{AKM}$ là góc nhọn, suy ra $I$ và $K$ cùng phía đối với $AM$ và $\\widehat{AIM} = 2\\widehat{AKM} = 2\\widehat{ACB}$.
- Trong $\\triangle IAM$ cân tại $I$ có $\\widehat{IAM} = \\widehat{IMA} = 90^\\circ - \\widehat{ACB} = \\widehat{ABC}$. Vì $AM \\parallel BC$, cả $H \\in AB$ và $K \\in BM$ đều nằm cùng một nửa mặt phẳng bờ $AM$, nên $I$ và $H$ cùng phía đối với $AM$.
- Xét $\\triangle IAM$ và $\\triangle HAM$ có $\\widehat{IAM} = \\widehat{HAM} = \\widehat{ABC}$, $AM$ chung, $\\widehat{IMA} = \\widehat{HMA} = \\widehat{ABC}$, suy ra $\\triangle IAM = \\triangle HAM$ (g.c.g).
- Do $I$ và $H$ cùng phía đối với $AM$ nên $I \\equiv H$, tức $H$ là tâm đường tròn ngoại tiếp $\\triangle AKM$. Suy ra $HK = HM$, vậy $\\triangle HKM$ cân tại $H$ (điều phải chứng minh).`,
    },
    {
      id: 'so15-ex2',
      title: 'Ví dụ 2 (Cầu nối Hình học phẳng Vòng 1 Chuyên KHTN – Đề chính thức KHTN Vòng 1 năm 2025, Câu III, ý 1 & 2)',
      statement: `Cho tam giác $ABC$ nhọn, không cân. Trên các cạnh $CA, AB$ lần lượt lấy các điểm $E, F$ (không trùng các đỉnh tam giác) sao cho $AE = AF$. Trên đường thẳng $EF$ lấy các điểm $M, N$ sao cho $CM \\perp CA, BN \\perp BA$. Gọi $K$ là giao điểm của $BN$ và $CM$.
1) Chứng minh rằng $KM = KN$.
2) Dựng các hình bình hành $ANQF$ và $AMRE$. Chứng minh rằng $\\widehat{NQK} = \\widehat{MRK}$.`,
      hint: `Ý 1: từ $\\triangle AEF$ cân tại $A$ với $\\widehat{A} < 90^\\circ$ suy ra $E$ nằm giữa $F, M$ và $F$ nằm giữa $E, N$, rồi tính $\\widehat{KMN} = \\widehat{KNM}$. Ý 2: dùng cạnh đối song song và bằng nhau của hình bình hành chứng minh $\\triangle KNQ = \\triangle KMR$ (hai cạnh góc vuông).`,
      solution: `**1) Chứng minh $KM = KN$:**
- Vì $AE = AF$ nên $\\triangle AEF$ cân tại $A$, suy ra $\\widehat{AEF} = \\widehat{AFE} = 90^\\circ - \\frac{\\widehat{BAC}}{2} < 90^\\circ$.
- Trong $\\triangle CEM$ vuông tại $C$, góc $\\widehat{CEM}$ phải nhọn nên $E$ nằm giữa $F$ và $M$, suy ra $\\widehat{CEM} = \\widehat{AEF}$ (đối đỉnh). Tương tự, $F$ nằm giữa $E$ và $N$ và $\\widehat{BFN} = \\widehat{AFE}$.
- Trong hai tam giác vuông $\\triangle CEM$ và $\\triangle BFN$, ta có:
$$\\widehat{KMN} = \\widehat{CME} = 90^\\circ - \\widehat{CEM} = 90^\\circ - \\widehat{AEF} = 90^\\circ - \\widehat{AFE} = 90^\\circ - \\widehat{BFN} = \\widehat{BNF} = \\widehat{KNM}.$$
- Do đó $\\triangle KMN$ cân tại $K$, suy ra $KM = KN$ (đpcm).

**2) Chứng minh $\\widehat{NQK} = \\widehat{MRK}$:**
- Vì $ANQF$ là hình bình hành nên $NQ \\parallel AF$ (tức $NQ \\parallel AB$) và $NQ = AF$. Vì $BN \\perp AB$ nên $BN \\perp NQ \\implies \\widehat{KNQ} = 90^\\circ$.
- Tương tự, vì $AMRE$ là hình bình hành nên $MR \\parallel AC$ và $MR = AE$, mà $CM \\perp AC$ nên $\\widehat{KMR} = 90^\\circ$.
- Xét hai tam giác vuông $\\triangle KNQ$ (vuông tại $N$) và $\\triangle KMR$ (vuông tại $M$) có $KN = KM$ (ý 1) và $NQ = MR$ (vì cùng bằng $AF = AE$).
- Suy ra $\\triangle KNQ = \\triangle KMR$ (hai cạnh góc vuông), do đó $\\widehat{NQK} = \\widehat{MRK}$ (đpcm).`,
    },
  ],
  exercises: [
    {
      id: 'so15-bt1',
      title: 'Bài 1',
      source: 'Luyện kỹ thuật Trực tâm ẩn',
      statement: `Cho $\\triangle ABC$ có ba góc nhọn, hai đường cao $BE$ và $CF$ cắt nhau tại $H$. Chứng minh $4$ điểm $A, E, H, F$ cùng thuộc một đường tròn và $AH \\perp BC$.`,
      hint: `$\\widehat{AEH} = \\widehat{AFH} = 90^\\circ \\implies A, E, H, F$ thuộc đường tròn đường kính $AH$. Vì $H$ là giao hai đường cao nên $H$ là trực tâm $\\triangle ABC \\implies AH \\perp BC$.`,
      answer: `$A, E, H, F$ cùng thuộc đường tròn đường kính $AH$; $AH$ là đường cao thứ ba nên $AH \\perp BC$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Trực tâm ẩn & 5 điểm đồng viên', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Trực tâm ẩn H', level: 1, x: 50, y: 140 },
      { id: 'n2', label: '5 điểm trên (EH)', level: 1, x: 270, y: 140 },
      { id: 'n3', label: 'Tâm ngoại tiếp & KHTN', level: 1, x: 500, y: 140 },
      { id: 'n1-1', label: '2 đường cao cắt H ⇒ E, F, B thẳng hàng', level: 2, x: 10, y: 260 },
      { id: 'n2-1', label: 'EMFA nội tiếp ⇒ ∠EMH = 90°', level: 2, x: 255, y: 260 },
      { id: 'n3-1', label: 'ΔIAM = ΔHAM cùng phía ⇒ I ≡ H', level: 2, x: 485, y: 260 },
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
