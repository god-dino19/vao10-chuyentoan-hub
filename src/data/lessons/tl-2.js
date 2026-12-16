export default {
  id: 'tl-2',
  title: 'Cẩm nang Bấm máy tính Casio thực chiến (fx-580VN X & fx-880BTG)',
  part: 4,
  subject: 'Chiến thuật & Casio',
  level: 'Nền tảng',
  examWeight: 'Kiểm chứng tức thì Câu II, Câu III & Soi điểm rơi Câu V',
  estimatedTime: '15 phút',
  summary30s: {
    examTarget: 'Kiểm chứng tức thì Câu II, Câu III, soi điểm rơi Câu V & nghiệm liên hợp Chuyên',
    coreIdea: 'Dùng Casio làm "giám khảo chấm nháp": CALC tại $x = 2,345$ bắt lỗi rút gọn căn trong 10 giây; TABLE chỉ $f(x)$ (45 hàng trên 880BTG) soi điểm rơi Câu V và nghiệm nguyên; SOLVE dò nghiệm vô tỉ để nhân liên hợp.',
  },
  symbolGlossary: [
    {
      symbol: 'CALC (fx-580: phím CALC | fx-880: TOOLS → CALC)',
      meaning: 'Thay một giá trị số lẻ (như $x = 2,345$) vào biểu thức để tính ngay giá trị, giúp kiểm tra 2 biểu thức có bằng nhau không.',
      example: 'Nhập `(Đề) - (Rút gọn)`, CALC $x = 2,345$: ra $0$ (hoặc $10^{-11}$) là rút gọn đúng.',
    },
    {
      symbol: 'TABLE chỉ $f(x)$',
      meaning: 'Chế độ lập bảng giá trị cho 1 hàm số; trên fx-880BTG tắt $g(x)$ giúp mở rộng từ $30$ lên $45$ hàng.',
      example: 'Quét $f(x) = x + \\frac{600}{x}$ từ $15$ đến $35$ (Step $1$) thấy ngay đáy $49$ tại $x=24, 25$.',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Bắt lỗi sai dấu rút gọn căn trong 10 giây',
    statement: 'Bạn rút gọn $P = \\frac{\\sqrt{x} + 1}{\\sqrt{x} - 1} - \\frac{2}{\\sqrt{x} - 1}$ thành $P_{\\text{nháp}} = \\frac{\\sqrt{x} + 1}{\\sqrt{x} - 1}$ (bị sai dấu). Cách kiểm tra bằng Casio?',
    steps: [
      'Nhập `(Đề) - (Nháp)` vào máy tính.',
      'Bấm **CALC**, nhập $x = 2,345$ (thuộc ĐKXĐ $x \\ge 0, x \\neq 1$) rồi bấm `=` / `EXE`.',
      'Máy trả về khác $0$ ($-\\frac{2}{\\sqrt{2,345}-1} \\approx -3,76 \\neq 0$) $\\implies$ phát hiện ngay sai dấu và sửa thành $\\frac{\\sqrt{x} - 1}{\\sqrt{x} - 1} = 1$!',
    ],
  },
  mistakeCompare: [
    {
      wrong: 'Thử CALC tại $x = 0$ hoặc $x = 1$ khi kiểm tra rút gọn biểu thức (dễ trùng hợp ngẫu nhiên dù sai dấu).',
      right: 'Luôn thử bằng số thập phân lẻ dương thuộc ĐKXĐ như $x = 2,345$ hoặc $x = 3,141$.',
    },
    {
      wrong: 'Chép thẳng nghiệm từ máy tính Casio vào bài thi tự luận mà không trình bày phép biến đổi tay.',
      right: 'Chỉ dùng Casio để soi trước đáp số và kiểm chứng; mọi bước biến đổi (tách nhân tử, nhân liên hợp, AM-GM) phải viết đủ.',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Kỹ thuật kiểm chứng Casio',
    subtitle: 'Chọn thao tác Casio đúng để bắt lỗi sai dấu tức thì trong phòng thi',
    questions: [
      {
        id: 'tl2-q1',
        prompt: 'Để kiểm tra kết quả rút gọn biểu thức $B$ (Câu II.2) có đúng hay không bằng phím **CALC**, ta nên nhập giá trị $x$ nào?',
        options: [
          '$x = 0$ hoặc $x = 1$',
          'Một số lẻ dương thuộc ĐKXĐ (ví dụ $x = 2,345$) rồi kiểm tra `(Đề) - (Rút gọn) = 0`',
          'Một số âm bất kỳ',
          'Giá trị làm mẫu bằng $0$',
        ],
        correctIndex: 1,
        explanation: 'Thử $x = 0$ hay $x = 1$ đôi khi trùng hợp ngẫu nhiên dù rút gọn sai. Nhập số lẻ thuộc ĐKXĐ như $x = 2,345$: nếu hiệu trả về $0$ (hoặc cỡ $10^{-11}$) thì chắc chắn $99,99\\%$ rút gọn đúng!',
      },
      {
        id: 'tl2-q2',
        prompt: 'Trên **Casio fx-880BTG**, để bảng **TABLE** quét được tối đa **$45$ hàng** (thay vì $30$ hàng) khi soi nghiệm nguyên Câu II.3 hoặc điểm rơi Câu V, cần thiết lập gì?',
        options: [
          'Để cả hai hàm $f(x)$ và $g(x)$',
          'Vào `TOOLS → Table Type` chọn **chỉ $f(x)$**',
          'Đặt `Step = 0.1`',
          'Tắt máy mở lại',
        ],
        correctIndex: 1,
        explanation: 'Trên fx-880BTG, chế độ chỉ $f(x)$ hỗ trợ tối đa $45$ hàng (còn để cả $f(x)/g(x)$ chỉ được $30$ hàng). Nhờ đó ta quét được từ $x = 0$ đến $x = 44$ với `Step = 1` chỉ trong 1 lần bấm!',
      },
      {
        id: 'tl2-q3',
        prompt: 'Khi giải phương trình vô tỉ nhân liên hợp ở Chuyên KHTN (như $\\sqrt{x^2+3x+3} + \\sqrt{x^2-x+1} = \\dots$), chức năng nào của Casio giúp tìm nhanh nghiệm $x_0$ trong 10 giây?',
        options: [
          'Chức năng Complex (số phức)',
          'Chức năng SOLVE (`SHIFT + CALC` trên fx-580VN X; `HOME → Equation → Solver` trên fx-880BTG)',
          'Chức năng Matrix (ma trận)',
          'Chức năng Statistics (thống kê)',
        ],
        correctIndex: 1,
        explanation: 'SOLVE tìm nhanh nghiệm gần đúng $x_0$: nếu ra số đẹp ($0, 1, 2$) thì trừ hằng số; nếu ra số vô tỉ ($0,618...$) thì thử $x_1 + x_2, x_1 x_2$ để tìm nhân tử bậc 2.',
      },
    ],
  },
  callouts: [
    {
      type: 'intuition',
      title: 'Hình dung đơn giản: Máy tính là "giám khảo chấm nháp" của bạn',
      content: `- Trong bài thi tự luận, máy tính không thể viết lời giải thay bạn, nhưng nó giúp bạn **biết trước đáp số đúng trong 15 giây**:
  - Rút gọn xong Câu II.2? Bấm **CALC** tại $x = 2,345$ — nếu hiệu khác $0$, bạn biết ngay mình bị sai dấu ở đâu và sửa kịp trước khi làm sang Câu II.3!
  - Bí ý tưởng tách nhân tử Câu V? Bấm **TABLE** quét $f(x) = x + \\frac{600}{x}$ từ $15$ đến $35$ (**Step = 1**) — màn hình hiện ngay đáy **$49$** tại $x = 24$ và $x = 25$, mở thẳng đường tách $(x - 24)(x - 25)$!`,
    },
    {
      type: 'theorem',
      title: 'Bảng đối chiếu thao tác Casio fx-580VN X và Casio fx-880BTG',
      content: `| Tình huống kiểm tra | Thao tác trên **Casio fx-580VN X** | Thao tác trên **Casio fx-880BTG** | Cách đọc kết quả & Mẹo thực chiến |
|---|---|---|---|
| **1. Kiểm tra rút gọn biểu thức (Câu II.2)** | **MENU → 1** (Tính thường). Nhập **(Biểu thức đề) − (Kết quả rút gọn)**. Bấm **CALC**, nhập số lẻ dương thuộc ĐKXĐ (như **2.345**), bấm **=**. | **HOME → Calculate → OK**. Nhập **(Biểu thức đề) − (Kết quả rút gọn)**. Bấm **TOOLS → CALC** → nhập **2.345** → bấm **EXE** 2 lần. | Máy trả về **0** (hoặc sai số cỡ $10^{-11}$) là đúng. Nếu ra số khác **0**, **CALC** từng dòng trung gian để tìm chính xác dòng sai dấu. |
| **2. Kiểm tra nghiệm PT câu hỏi phụ (Câu II.3)** | Ở chế độ tính thường, nhập vế trái trừ vế phải (ví dụ **P − 2/3**), bấm **SHIFT + CALC** (**SOLVE**), nhập giá trị khởi tạo (ví dụ **1**), bấm **=**. | **HOME → Equation → OK → Solver** → nhập phương trình → bấm **EXE**. | Đối chiếu nghiệm máy tìm ra với nghiệm giải tay; thử thay đổi giá trị khởi tạo nếu nghi ngờ PT có hơn một nghiệm. |
| **3. Kiểm tra HPT, PT bậc hai & Tương giao (Câu III)** | **MENU → 9**: chọn **1** (Simul Equation – hệ 2 ẩn) hoặc **2** (Polynomial – bậc 2). Nhập hệ số và bấm **=** liên tiếp. | **HOME → Equation → OK**: chọn **Simul Equation** (2 ẩn) hoặc **Polynomial → ax² + bx + c**. Nhập hệ số và bấm **EXE** liên tiếp. | Bấm **=** / **EXE** tiếp sau $x_1, x_2$ để xem **tọa độ đỉnh cực trị** tam thức bậc hai. Với câu tính $Q(x_1, x_2)$ (Hà Nội 2026), lưu $x_1, x_2$ vào biến **A**, **B** rồi tính trực tiếp $Q$ kiểm chứng ra đúng **18**. |
| **4. Quét nghiệm nguyên & Soi điểm rơi Câu V bằng TABLE** | **MENU → 8** (Table), nhập $f(x)$, nhấn **=** bỏ qua $g(x)$ (hoặc tắt $g(x)$ trong **SHIFT + MENU → Table**), đặt **Start**, **End**, **Step** (nguyên dùng **Step = 1**; thực dùng **(End − Start)/29** hoặc **/19**). | **HOME → Table → OK**. Bấm **TOOLS → Table Type** chọn **chỉ f(x)** (tối đa **45 hàng**; cả **f(x)/g(x)** chỉ 30 hàng). Bấm **TOOLS → Define f(x)/g(x) → Define f(x)** nhập hàm → **EXE**. Bấm **TOOLS → Table Range** đặt **Start**, **End**, **Step** → **Execute → EXE**. | Với Câu II.3 tìm $x \\in \\mathbb{Z}$, quét **Start = 0**, **End = 44**, **Step = 1** để soi nhanh các giá trị nguyên của $f(x)$. Với Câu V Hà Nội 2026, nhập $f(x) = x + \\frac{600}{x}$ quét từ **15** đến **35**, **Step = 1** thấy ngay đáy **49** tại $x = 24$ và $x = 25$. |`,
    },
    {
      type: 'warning',
      title: 'Lưu ý an toàn khi dùng Casio trong phòng thi',
      content: `- **Không mang máy tính có chức năng soạn thảo văn bản / thẻ nhớ** (chỉ dùng các dòng được Bộ GD&ĐT cho phép như fx-580VN X, fx-880BTG).
- **Kiểm tra đơn vị góc (D – Degree) và pin máy** tối hôm trước khi đi thi.
- **Tuyệt đối không chép kết quả máy tính thay cho bước biến đổi tự luận:** Casio chỉ để *soi hướng đi* và *kiểm chứng sai số*, mọi bước giải tay vẫn phải trình bày đầy đủ theo chuẩn chấm điểm.`,
    },
  ],
  examples: [
    {
      id: 'tl2-ex1',
      title: 'Thực hành nhanh: Soi điểm rơi Câu V Sở Hà Nội 2026 bằng TABLE',
      statement: `Cho hàm chi phí $f(x) = x + \\frac{600}{x}$ với $x \\in \\mathbb{N}^*$. Hãy mô tả thao tác TABLE để tìm giá trị nhỏ nhất của $f(x)$ và suy ra cách tách nhân tử trình bày tự luận.`,
      hint: `Quét ` + '`Start = 15, End = 35, Step = 1`' + ` để tìm hai giá trị nguyên cho đáy $f(x) = 49$.`,
      solution: `- Nhập $f(x) = x + \\frac{600}{x}$ vào chế độ **TABLE** (tắt $g(x)$), đặt **Start = 15**, **End = 35**, **Step = 1**.
- Kéo bảng kết quả thấy:
  - $x = 23 \\implies f(23) \\approx 49,087$
  - $x = 24 \\implies f(24) = 49$
  - $x = 25 \\implies f(25) = 49$
  - $x = 26 \\implies f(26) \\approx 49,077$
- Lập tức nhận ra giá trị nhỏ nhất trên $\\mathbb{N}^*$ là **$49$**, đạt tại $x = 24$ và $x = 25$. Từ đó viết ngay phép tách tự luận:
$$x + \\frac{600}{x} - 49 = \\frac{x^2 - 49x + 600}{x} = \\frac{(x - 24)(x - 25)}{x} \\ge 0.$$`,
      whyBox:
        'Tại sao không viết thẳng AM-GM $x + \\frac{600}{x} \\ge 2\\sqrt{600} \\approx 48,99$? Vì $x \\in \\mathbb{N}^*$ không thể nhận giá trị vô tỉ $\\sqrt{600} \\approx 24,49$! Dùng TABLE quét `Step = 1` tìm ngay hai số nguyên kẹp hai bên là $24$ và $25$ cùng cho đáy $49$, từ đó tách nhân tử $(x-24)(x-25) \\ge 0$ ăn trọn điểm tuyệt đối.',
    },
  ],
  exercises: [
    {
      id: 'tl2-bt1',
      title: 'Bài 1 (Dò nghiệm PT bậc 2 & lưu biến A, B kiểm tra Viète)',
      source: 'Thực hành Câu III Sở Hà Nội',
      statement: `Cho phương trình $x^2 - 4x + 1 = 0$ có hai nghiệm $x_1, x_2$. Mô tả thao tác bấm Casio fx-580VN X (hoặc fx-880BTG) để tính nhanh giá trị kiểm chứng $Q = x_1^3 + x_2^3$.`,
      hints: [
        'Gợi ý 1: Giải PT bậc 2 (`MENU 9 → 2 → 2` trên 580; `HOME → Equation → Polynomial` trên 880).',
        'Gợi ý 2: Lưu $x_1$ vào biến `A` (`STO A`), $x_2$ vào biến `B` (`STO B`), quay về Calculate tính `A^3 + B^3`.',
      ],
      solution: `**Các bước thao tác chuẩn:**
1. **Giải PT bậc 2:** Vào **Polynomial** bậc 2, nhập **1**, **-4**, **1** $\\implies$ máy ra $x_1 = 2 + \\sqrt{3}$ và $x_2 = 2 - \\sqrt{3}$.
2. **Lưu vào biến nhớ:** Bấm **STO → A** (hoặc trên 880BTG chọn gán biến **A**), chuyển sang $x_2$ bấm **STO → B**.
3. **Kiểm chứng biểu thức:** Quay lại **Calculate**, nhập **A³ + B³** $\\implies$ máy trả về đúng **$52$** (khớp với giải tay $S^3 - 3PS = 4^3 - 3\\cdot 1\\cdot 4 = 52$).`,
    },
    {
      id: 'tl2-bt2',
      title: 'Bài 2 (Soi nghiệm liên hợp bằng SOLVE trên Casio)',
      source: 'Thực hành Câu 1 Chuyên KHTN',
      statement: `Cho phương trình $\\sqrt{3x + 1} - \\sqrt{x + 4} = 2x - 1$. Hãy mô tả cách bấm **SOLVE** trên fx-580VN X và fx-880BTG để tìm nghiệm $x_0$ trước khi nhân liên hợp.`,
      hints: [
        'Gợi ý 1: Chuyển hết sang một vế: $\\sqrt{3x+1} - \\sqrt{x+4} - (2x - 1) = 0$.',
        'Gợi ý 2: Nhập giá trị khởi tạo `x = 1` (hoặc `0`) rồi bấm `=` / `EXE`.',
      ],
      solution: `**Thao tác SOLVE:**
- **fx-580VN X:** Ở chế độ **Calculate** (**MENU 1**), nhập **√(3X+1) - √(X+4) - (2X-1)**, bấm **SHIFT + CALC** (SOLVE), nhập **0** rồi bấm **=** $\\implies$ ra **X = 0** (hoặc thử thêm khởi tạo **X = 5** để kiểm tra có nghiệm khác không).
- **fx-880BTG:** Vào **HOME → Equation → Solver**, nhập **√(3X+1) - √(X+4) = 2X-1**, bấm **EXE** $\\implies$ ra **X = 0**.
Từ nghiệm $x_0 = 0$, ta lập tức ghép $(\\sqrt{3x+1} - 1) - (\\sqrt{x+4} - 2) = 2x$ để nhân liên hợp!`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Casio thực chiến (580 & 880)', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'CALC & SOLVE (Câu II)', level: 1, x: 50, y: 140 },
      { id: 'n2', label: 'Equation & Biến A, B (Câu III)', level: 1, x: 270, y: 140 },
      { id: 'n3', label: 'TABLE soi điểm rơi (Câu V)', level: 1, x: 500, y: 140 },
      { id: 'n1-1', label: '(Đề) − (Rút gọn) tại x=2,345', level: 2, x: 15, y: 260 },
      { id: 'n2-1', label: 'Giải HPT/PT2 & lưu x₁,x₂ vào A,B', level: 2, x: 250, y: 260 },
      { id: 'n3-1', label: 'Chỉ f(x) (45 hàng), Step = 1', level: 2, x: 485, y: 260 },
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
