export default {
  id: 'so-14',
  title: 'Tứ giác nội tiếp, Đẳng thức tích & Kẻ đường kính phụ (Mô hình HN 2025)',
  part: 2,
  subject: 'Toán Sở HN',
  level: 'Nâng cao',
  examWeight: '3.0 điểm (Câu IV.2 Đề Sở Hà Nội 2025)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  visualDiagram: {
    type: 'plane-hn2025',
    title: 'Hình vẽ chuẩn tọa độ: Đề chính thức Sở GD&ĐT Hà Nội năm 2025 (Câu IV.2)',
    subtitle: 'Bật/tắt từng lớp dựng hình cho Ý a (EDBK), Ý b (đường kính phụ AP) và Ý c (SI ⊥ HK)',
    caption: 'Quan sát rõ cầu nối từ Ý b sang Ý c: ΔABS ~ ΔAEC và EA phân giác ∠CEK giúp dựng ΔEHK ~ ΔBSI (c.g.c)!',
  },
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Tứ giác nội tiếp & Suy ngược hình học',
    subtitle: 'Kiểm tra 4 dấu hiệu đồng viên chuẩn GDPT 2018 và mẹo kẻ đường kính phụ',
    questions: [
      {
        id: 'so14-q1',
        prompt: 'Khi trình bày chứng minh $4$ điểm $E, D, B, K$ cùng thuộc một đường tròn (với $\\widehat{EDB} = \\widehat{EKB} = 90^\\circ$) theo chương trình GDPT 2018, cách trình bày nào chuẩn điểm tối đa?',
        options: [
          'Chỉ ghi "tứ giác $EDBK$ nội tiếp vì có $2$ góc vuông"',
          'Chỉ rõ $D$ thuộc đường tròn đường kính $EB$ (vì $\\widehat{EDB}=90^\\circ$), $K$ thuộc đường tròn đường kính $EB$ (vì $\\widehat{EKB}=90^\\circ$), suy ra $4$ điểm $E, D, B, K$ cùng thuộc đường tròn đường kính $EB$',
          'Suy ra ngay $EDBK$ là hình chữ nhật',
          'Nối $DK$ rồi xét tổng hai góc kề',
        ],
        correctIndex: 1,
        explanation: 'Theo GDPT 2018, trình bày qua **đường tròn đường kính cạnh huyền chung** vừa ngắn gọn, vừa chỉ rõ được tâm và đường kính đường tròn, tránh mọi tranh cãi về thứ tự đỉnh!',
      },
      {
        id: 'so14-q2',
        prompt: 'Khi gặp đẳng thức tích $AB \\cdot AC = AE \\cdot AS$ với $S \\in AO$ ($O$ là tâm đường tròn ngoại tiếp $\\triangle ABC$), đường phụ kinh điển cần kẻ thêm là gì?',
        options: [
          'Kẻ đường trung bình của $\\triangle ABC$',
          'Kẻ đường kính $AP$ của đường tròn $(O)$ để tạo góc nội tiếp $\\widehat{ACP} = 90^\\circ$',
          'Kẻ tiếp tuyến tại $B$',
          'Lấy đối xứng của $C$ qua $AB$',
        ],
        correctIndex: 1,
        explanation: 'Kẻ đường kính $AP$ của $(O)$ tạo $\\widehat{ACP} = 90^\\circ$, lập tức cho $\\widehat{CAS} = 90^\\circ - \\widehat{APC} = 90^\\circ - \\widehat{ABC} = \\widehat{BAE}$, mở thẳng cặp đồng dạng $\\triangle ABS \\sim \\triangle AEC$!',
      },
    ],
  },
  callouts: [
    {
      type: 'intuition',
      title: 'Hình dung đơn giản trước khi vào công thức',
      content: `- Bài hình học $3,0$ điểm của Sở Hà Nội giống như một **chuỗi domino 3 quân bài (a → b → c)**:
  - **Ý a (1,0 điểm):** Gần như luôn là chứng minh $4$ điểm cùng thuộc một đường tròn (đặc biệt là 2 tam giác vuông chung cạnh huyền).
  - **Ý b (1,0–1,5 điểm):** Dùng kết quả Ý a cộng thêm 1 nét vẽ phụ quen thuộc (như kẻ đường kính $AP$) để ra đẳng thức tích hoặc phân giác.
  - **Ý c (0,5 điểm):** Đừng nghĩ nó là bài toán tách rời! Khi bí ý c, hãy rà lại xem **dữ kiện nào ở ý b mình chưa dùng** — kết quả ý b chính là cầu nối trực tiếp dẫn tới ý c!`,
    },
    {
      type: 'theorem',
      title: '4 dấu hiệu đồng viên GDPT 2018 & Ma trận suy ngược 5 mô hình cốt lõi',
      content: `**4 dấu hiệu 4 điểm cùng thuộc đường tròn / tứ giác nội tiếp:**
1. Hai tam giác vuông chung cạnh huyền $AB$ (chỉ rõ từng đỉnh thuộc đường tròn đường kính $AB$).
2. Tổng hai góc đối bằng $180^\\circ$.
3. Góc ngoài tại một đỉnh bằng góc trong tại đỉnh đối diện.
4. Hai đỉnh kề nhau cùng nhìn cạnh chứa hai đỉnh còn lại dưới hai góc bằng nhau (kèm khẳng định **cùng nằm về một phía** đối với cạnh đó).

| Mục tiêu chứng minh | Con đường suy ngược chuẩn | Kỹ thuật kẻ đường phụ / Cầu nối |
|---|---|---|
| **Đẳng thức tích $AB \\cdot AC = AD \\cdot AE$** | Ghép cặp tam giác đồng dạng. Nếu 4 đoạn thẳng hàng hoặc không ghép thẳng được, bắc cầu qua tích trung gian ($2R \\cdot AD$, $MA^2 = MB \\cdot MC$, hệ thức lượng). | Kẻ đường kính $AP$ tạo $\\widehat{ACP} = 90^\\circ$ (Hà Nội 2025). |
| **Chứng minh tiếp tuyến $IE$ của $(O')$** | Xác định tâm $O'$, chứng minh $\\widehat{O'EI} = 90^\\circ$ bằng cộng góc nhọn phụ nhau (hoặc góc tạo bởi tia $IE$ và dây $ED$ bằng góc nội tiếp chắn cung $ED$). | $I$ là trung điểm cạnh huyền $BC$ của $\\triangle BEC, \\triangle BFC \\implies IE = IB = IC \\implies \\triangle IEB$ cân tại $I$. |
| **Song song – Vuông góc – Trung điểm** | Song song: góc đồng vị/so le trong qua tứ giác nội tiếp. Vuông góc: trực tâm, góc chắn nửa đường tròn, hoặc tổng 2 góc nhọn $= 90^\\circ$ (HN 2025). Trung điểm: đường trung bình, hình bình hành, đối xứng trực tâm qua $BC$. | Phát hiện trực tâm ẩn: 2 đường cao cắt tại $H \\implies$ nối đỉnh thứ 3 qua $H$ là đường cao thứ 3 (HN 2026). |
| **3 điểm thẳng hàng** | Cùng vuông góc 1 đường thẳng tại 1 điểm (HN 2026); cộng góc kề bù $= 180^\\circ$; cùng qua trung điểm đường chéo hình bình hành. | Kẻ đường kính qua đỉnh tạo hình bình hành $BHCP$. |
| **Điểm cố định & Cực trị hình học** | Điểm cố định: thử 2 vị trí biên đoán điểm rồi chứng minh. Cực trị: quy về 1 đoạn rồi chặn bằng $AB \\le 2R$, đường vuông góc ngắn hơn đường xiên, AM-GM. | Tách rõ yếu tố cố định và biến thiên trên nháp trước. |`,
    },
    {
      type: 'warning',
      title: 'Quy tắc vẽ hình & 3 lỗi trình bày mất điểm oan',
      content: `- **Không vẽ hình rơi vào trường hợp đặc biệt:** Cho $AB < AC$ phải vẽ $AB$ ngắn rõ hơn $AC$, tránh vẽ $\\widehat{A} = 60^\\circ$ hay $90^\\circ$ để không bị ảo giác bằng nhau/thẳng hàng giả tạo. Chỉ vẽ đường tròn bằng bút chì; mọi điểm gọi thêm phải giới thiệu tường minh trong bài làm.
- **3 lỗi trình bày mất điểm:** (1) Viết lệch thứ tự đỉnh hai tam giác đồng dạng; (2) Thiếu luận cứ trong ngoặc *(góc nội tiếp chắn nửa đường tròn, hai góc nội tiếp cùng chắn một cung...)*; (3) Ngộ nhận vị trí điểm nằm trong/ngoài đường tròn mà không giải thích.`,
    },
  ],
  examples: [
    {
      id: 'so14-ex1',
      title: 'Ví dụ 1 (Đề chính thức Sở GD&ĐT Hà Nội năm 2025 – Câu IV.2, 3,0 điểm)',
      statement: `Cho tam giác $ABC$ có ba góc nhọn ($AB < AC$), nội tiếp đường tròn $(O)$. Đường cao $AD$ của tam giác $ABC$ cắt đường tròn $(O)$ tại điểm $E$ ($E \\neq A$). Gọi $K$ là chân đường vuông góc kẻ từ điểm $E$ đến đường thẳng $AB$.
a) Chứng minh bốn điểm $E, D, B, K$ cùng thuộc một đường tròn.
b) Đường thẳng $AO$ cắt đường thẳng $BC$ tại điểm $S$. Chứng minh $EA$ là tia phân giác của góc $CEK$ và $AB \\cdot AC = AE \\cdot AS$.
c) Gọi $H$ là trực tâm của tam giác $ABC$ và $I$ là trung điểm của đoạn thẳng $AB$. Chứng minh đường thẳng $SI$ vuông góc với đường thẳng $HK$.`,
      hint: `Ý a: hai tam giác vuông chung cạnh huyền $EB$. Ý b: chứng minh $\\widehat{KEA} = \\widehat{ABC} = \\widehat{CEA}$, rồi kẻ đường kính $AP$ của $(O)$ chứng minh $\\triangle ABS \\sim \\triangle AEC$ (g.g). Ý c: chứng minh $D$ là trung điểm $HE$ ($EH = 2ED$), kết hợp $\\triangle EDC \\sim \\triangle EKA$ và ý b suy ra $\\triangle EHK \\sim \\triangle BSI$ (c.g.c), rồi cộng hai góc nhọn bằng $90^\\circ$.`,
      solution: `**a) Chứng minh bốn điểm $E, D, B, K$ cùng thuộc một đường tròn:**
- Vì $AD$ là đường cao của $\\triangle ABC$ và $E \\in AD$ nên $ED \\perp BC$ tại $D \\implies \\widehat{EDB} = 90^\\circ$, suy ra $D$ thuộc đường tròn đường kính $EB$.
- Vì $EK \\perp AB$ tại $K$ nên $\\widehat{EKB} = 90^\\circ$, suy ra $K$ thuộc đường tròn đường kính $EB$.
- Vậy bốn điểm $E, D, B, K$ cùng thuộc đường tròn đường kính $EB$.

**b) Chứng minh $EA$ là tia phân giác của $\\widehat{CEK}$ và $AB \\cdot AC = AE \\cdot AS$:**
- Vì $\\triangle ABC$ nhọn nên $\\widehat{BAD} < 90^\\circ$, suy ra chân đường vuông góc $K$ thuộc tia $AB$ (nên $\\widehat{EAK} = \\widehat{BAD}$).
- Trong $\\triangle EKA$ vuông tại $K$ và $\\triangle ADB$ vuông tại $D$, ta có:
$$\\widehat{KEA} = 90^\\circ - \\widehat{BAD} = \\widehat{ABD} = \\widehat{ABC}.$$
- Mặt khác trong $(O)$ có $\\widehat{CEA} = \\widehat{ABC}$ (hai góc nội tiếp cùng chắn cung nhỏ $AC$), suy ra $\\widehat{KEA} = \\widehat{CEA}$.
- Vì $B$ và $C$ nằm khác phía đối với $AE$, còn $K$ thuộc tia $AB$ nên tia $EA$ nằm giữa hai tia $EK$ và $EC$. Vậy $EA$ là tia phân giác của $\\widehat{CEK}$.
- Kẻ đường kính $AP$ của đường tròn $(O)$ (suy ra $A, O, S, P$ thẳng hàng và $\\widehat{ACP} = 90^\\circ$ do là góc nội tiếp chắn nửa đường tròn).
- Ta có $\\widehat{CAP} = 90^\\circ - \\widehat{APC}$ (trong $\\triangle APC$ vuông tại $C$) và $\\widehat{BAD} = 90^\\circ - \\widehat{ABD}$ (trong $\\triangle ADB$ vuông tại $D$). Vì $\\widehat{APC} = \\widehat{ABC}$ (cùng chắn cung $AC$) nên $\\widehat{CAS} = \\widehat{BAE}$.
- Do $\\triangle ABC$ nhọn nên hai tia $AE, AS$ nằm trong $\\widehat{BAC}$, suy ra $\\widehat{BAS} = \\widehat{BAC} - \\widehat{CAS} = \\widehat{BAC} - \\widehat{BAE} = \\widehat{EAC}$.
- Xét $\\triangle ABS$ và $\\triangle AEC$ có $\\widehat{BAS} = \\widehat{EAC}$ và $\\widehat{ABS} = \\widehat{AEC}$ (cùng chắn cung $AC$), nên $\\triangle ABS \\sim \\triangle AEC$ (g.g), suy ra:
$$\\frac{AB}{AE} = \\frac{AS}{AC} \\implies AB \\cdot AC = AE \\cdot AS \\text{ (đpcm)}.$$

**c) Chứng minh đường thẳng $SI$ vuông góc với đường thẳng $HK$:**
- Gọi $BF$ là đường cao kẻ từ $B$ của $\\triangle ABC$ ($F \\in AC$), suy ra $H = AD \\cap BF$.
- Ta có $\\widehat{HBD} = 90^\\circ - \\widehat{ACB}$ (trong $\\triangle BCF$ vuông tại $F$) và $\\widehat{EBD} = \\widehat{EAC} = 90^\\circ - \\widehat{ACB}$ (hai góc nội tiếp cùng chắn cung $EC$ của $(O)$ và $\\triangle ADC$ vuông tại $D$).
- Suy ra $\\widehat{HBD} = \\widehat{EBD}$, nên $BD$ vừa là đường cao vừa là phân giác của $\\triangle BHE$, kéo theo $\\triangle BHE$ cân tại $B$ và $D$ là trung điểm của $HE$, tức $EH = 2ED$.
- Xét $\\triangle EDC$ và $\\triangle EKA$ có $\\widehat{EDC} = \\widehat{EKA} = 90^\\circ$ và $\\widehat{CED} = \\widehat{AEK}$ (theo ý b), nên $\\triangle EDC \\sim \\triangle EKA$ (g.g), suy ra $\\frac{ED}{EK} = \\frac{EC}{AE}$.
- Mặt khác từ $\\triangle ABS \\sim \\triangle AEC$ (ý b) ta có $\\frac{BS}{EC} = \\frac{AB}{AE} \\iff \\frac{BS}{AB} = \\frac{EC}{AE}$, suy ra $\\frac{ED}{EK} = \\frac{BS}{AB}$.
- Vì $EH = 2ED$ và $I$ là trung điểm $AB$ ($BI = \\frac{1}{2}AB$), ta được:
$$\\frac{EH}{EK} = \\frac{2ED}{EK} = \\frac{2BS}{AB} = \\frac{BS}{BI}.$$
- Vì $\\triangle ABC$ nhọn nên $H$ thuộc đoạn $AD$ (tia $EA$) và $S$ thuộc đoạn $BC$ (tia $BC$), suy ra $\\widehat{HEK} = \\widehat{AEK} = \\widehat{ABC} = \\widehat{SBI}$.
- Xét $\\triangle EHK$ và $\\triangle BSI$ có $\\widehat{HEK} = \\widehat{SBI}$ và $\\frac{EH}{EK} = \\frac{BS}{BI}$, suy ra $\\triangle EHK \\sim \\triangle BSI$ (c.g.c), kéo theo $\\widehat{EHK} = \\widehat{ISB}$.
- Vì $AB < AC$ nên $\\widehat{ABC} > \\widehat{ACB}$, suy ra $\\widehat{BAD} = 90^\\circ - \\widehat{ABC} < 90^\\circ - \\widehat{ACB} = \\widehat{CAD} = \\widehat{BAS}$, do đó $D$ nằm giữa $B$ và $S$. Đoạn $SI$ nối $I \\in AB$ với $S \\in DC$ nên cắt đoạn $AD$ tại điểm $M$; trong $\\triangle MSD$ vuông tại $D$ có $\\widehat{ISB} = \\widehat{MSD} < 90^\\circ$, kéo theo $\\widehat{EHK} < 90^\\circ$.
- Do đó tia $HK$ (nằm về phía $B$ so với $AD$) cắt tia $DB$ tại điểm $N$, và $D$ nằm giữa $N$ và $S$. Gọi $G$ là giao điểm của $HK$ và $SI$. Trong $\\triangle HND$ vuông tại $D$, ta có $\\widehat{GNS} = \\widehat{HND} = 90^\\circ - \\widehat{NHD} = 90^\\circ - \\widehat{EHK}$. Mặt khác $\\widehat{GSN} = \\widehat{ISB} = \\widehat{EHK}$.
- Xét $\\triangle GNS$ có $\\widehat{GNS} + \\widehat{GSN} = (90^\\circ - \\widehat{EHK}) + \\widehat{EHK} = 90^\\circ$, suy ra $\\widehat{NGS} = 90^\\circ$. Vậy $SI \\perp HK$ (điều phải chứng minh).`,
    },
  ],
  exercises: [
    {
      id: 'so14-bt1',
      title: 'Bài 1',
      source: 'Luyện mô hình đường kính phụ & đẳng thức tích',
      statement: `Cho $\\triangle ABC$ nhọn nội tiếp đường tròn $(O)$ đường kính $AP$. Kẻ đường cao $AD$ của $\\triangle ABC$. Chứng minh $AB \\cdot AC = AD \\cdot 2R$ (với $R$ là bán kính đường tròn $(O)$).`,
      hint: `Xét $\\triangle ABD$ và $\\triangle APC$ có $\\widehat{ADB} = \\widehat{ACP} = 90^\\circ$ và $\\widehat{ABD} = \\widehat{APC}$ (cùng chắn cung $AC$).`,
      answer: `$\\triangle ABD \\sim \\triangle APC$ (g.g) $\\implies \\frac{AB}{AP} = \\frac{AD}{AC} \\implies AB \\cdot AC = AD \\cdot AP = AD \\cdot 2R$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Hình phẳng chuẩn Sở HN 2025', level: 0, x: 260, y: 20 },
      { id: 'n1', label: '4 dấu hiệu đồng viên', level: 1, x: 50, y: 140 },
      { id: 'n2', label: 'Đường kính phụ AP', level: 1, x: 270, y: 140 },
      { id: 'n3', label: 'Cầu nối Ý b → Ý c', level: 1, x: 500, y: 140 },
      { id: 'n1-1', label: '2 Δ vuông chung cạnh huyền EB', level: 2, x: 15, y: 260 },
      { id: 'n2-1', label: '∠ACP = 90° ⇒ ΔABS ~ ΔAEC', level: 2, x: 255, y: 260 },
      { id: 'n3-1', label: 'EH=2ED & BI=AB/2 ⇒ ΔEHK~ΔBSI', level: 2, x: 480, y: 260 },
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
