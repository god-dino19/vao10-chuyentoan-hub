export default {
  id: 'so-17',
  title: 'Tối ưu hình học thực tế (AM-GM, Hằng đẳng thức) & Cầu nối BĐT Vòng 1 KHTN',
  part: 1,
  subject: 'Toán Sở HN',
  level: 'Phân loại 8–10',
  examWeight: '0.5 điểm (Câu V Sở HN) & 1.0 điểm (Câu II.2 Vòng 1 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  visualDiagram: {
    type: 'solid-prism-tent',
    title: 'Mô phỏng Chiếc lều lăng trụ đứng tam giác (Đề Minh họa Sở HN 2025 – Câu V)',
    subtitle: 'Bật/tắt đường cao MH = √(36 − x²)/2 để thấy cách lập hàm thể tích V(x) từ tấm bạt 10m × 6m',
    caption: 'Bí kíp AM-GM không cần đạo hàm: V = (5/2)√(x²(36 − x²)) ≤ (5/2) · [x² + (36 − x²)]/2 = 45 m³!',
  },
  summary30s: {
    targetQuestion: 'Câu V (Đề Sở HN) & Câu II.2 (Vòng 1 KHTN)',
    points: '0,5 – 1,0 điểm',
    coreIdea: 'Không cần đạo hàm: dùng **AM-GM 2 số** khi tổng/tích không đổi, hoặc **xét hiệu tách nhân tử lớp 8** $S - S_0 = \\frac{p(x-x_0)^2(x+2x_0)}{x} \\ge 0$ sau khi soi điểm rơi bằng Casio `TABLE`.',
  },
  symbolGlossary: [
    {
      symbol: 'Xét hiệu tách nhân tử $S - S_0 \\ge 0$',
      meaning: 'Thay vì dùng AM-GM 3 số (vốn cần chứng minh phụ ở kỳ thi Sở HN), ta đoán giá trị nhỏ nhất $S_0$ bằng Casio `TABLE`, rồi quy đồng $S - S_0$ để phân tích tử có chứa bình phương $(x - x_0)^2 \\ge 0$.',
      tinyExample: '$S(x) = 2x^2 + \\frac{108}{x}$ có $\\min = 54$ tại $x = 3 \\implies S - 54 = \\frac{2(x-3)^2(x+6)}{x} \\ge 0$.',
    },
    {
      symbol: 'Bất đẳng thức Mincopxki (2 căn)',
      meaning: '$\\sqrt{x^2 + a^2} + \\sqrt{(d - x)^2 + b^2} \\ge \\sqrt{d^2 + (a + b)^2}$, dấu "$=$" khi $x = \\frac{ad}{a + b}$.',
      tinyExample: 'Chính là tổng độ dài hai đoạn nối bờ sông ngắn nhất khi đi thẳng qua điểm đối xứng.',
    },
  ],
  labPrompt: 'Bật đường cao $MH = \\frac{\\sqrt{36-x^2}}{2}$ trên mô hình chiếc lều lăng trụ để thấy cạnh đáy $x$ bị chặn trong $0 < x < 6$ và cách tối ưu $x^2(36 - x^2)$.',
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1 — Xét hiệu tách nhân tử thay cho AM-GM 3 số)',
    statement: 'Tìm giá trị nhỏ nhất của $T(x) = x^2 + \\frac{16}{x}$ với $x > 0$ (không dùng AM-GM 3 số).',
    steps: [
      'Bước 1: Dùng Casio `TABLE` quét $T(x)$ thấy điểm thấp nhất tại $x = 2$, giá trị $T(2) = 4 + 8 = 12$.',
      'Bước 2: Xét hiệu $T(x) - 12 = \\frac{x^3 - 12x + 16}{x}$. Vì $x = 2$ là nghiệm kép nên tử chia hết cho $(x - 2)^2$: $x^3 - 12x + 16 = (x - 2)^2(x + 4)$.',
      'Bước 3: Vì $x > 0$ nên $(x - 2)^2 \\ge 0$ và $x + 4 > 0 \\implies T(x) - 12 \\ge 0 \\iff T(x) \\ge 12$. Dấu "$=$" tại $x = 2$.',
    ],
  },
  mustProveBox: [
    '**Thi Sở GD&ĐT Hà Nội:** Nếu dùng **AM-GM 3 số** ($a+b+c \\ge 3\\sqrt[3]{abc}$) hoặc **BĐT Mincopxki**, bắt buộc phải chứng minh phụ lại từ hằng đẳng thức lớp 8 hoặc vẽ hình đối xứng. Cách an toàn tuyệt đối là **xét hiệu tách bình phương $(x - x_0)^2 \\ge 0$**.',
  ],
  mistakeCompare: [
    {
      wrong: 'Áp dụng ngay AM-GM 3 số cho $2x^2 + \\frac{54}{x} + \\frac{54}{x} \\ge 3\\sqrt[3]{\\dots} = 54$ mà không chứng minh phụ.',
      right: 'Xét hiệu $S - 54 = \\frac{2(x-3)^2(x+6)}{x} \\ge 0$ — chỉ dùng hằng đẳng thức lớp 8, ăn trọn $0,5/0,5$ điểm.',
    },
    {
      wrong: 'Trong bài chiếc lều, đặt điều kiện chung chung $x > 0$.',
      right: 'Áp dụng bất đẳng thức tam giác cho $\\triangle AMD$ cạnh bên $3, 3$: $0 < x < 6$.',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Công cụ Tối ưu Đại số không cần đạo hàm',
    subtitle: 'Chọn đúng công cụ xử lý bể nước không nắp, chiếc lều lăng trụ và đường ống ven sông',
    questions: [
      {
        id: 'so17-q1',
        prompt: 'Khi tìm GTNN của diện tích xây bể $S = 2x^2 + \\frac{108}{x}$ ($x > 0$), cách nào sau đây vừa gọn vừa **không cần chứng minh phụ BĐT AM-GM 3 số**?',
        options: [
          'Dùng AM-GM $2$ số cho $2x^2$ và $\\frac{108}{x}$',
          'Xét hiệu $S - 54 = \\frac{2(x - 3)^2(x + 6)}{x} \\ge 0$ (sau khi đoán điểm rơi $x = 3$ bằng TABLE)',
          'Thay $x = 1, 2, 3$ rồi kết luận',
          'Bình phương hai vế',
        ],
        correctIndex: 1,
        explanation: 'Tách AM-GM $3$ số ($2x^2 + \\frac{54}{x} + \\frac{54}{x}$) trong bài thi Sở HN thường cần chứng minh phụ BĐT $3$ số; biến đổi thẳng về hằng đẳng thức $S - 54 = \\frac{2(x-3)^2(x+6)}{x} \\ge 0$ an toàn $100\\%$ điểm tối đa!',
      },
      {
        id: 'so17-q2',
        prompt: 'Gặp bài toán tối ưu tổng độ dài đường ống ven sông dạng $\\sqrt{x^2 + a^2} + \\sqrt{(d - x)^2 + b^2}$, công cụ đại số chốt hạ nhanh nhất là gì?',
        options: [
          'Bất đẳng thức Mincopxki: $\\sqrt{x^2+a^2} + \\sqrt{(d-x)^2+b^2} \\ge \\sqrt{d^2 + (a+b)^2}$, dấu "$=$" khi $x = \\frac{ad}{a+b}$',
          'Bình phương hai vế $2$ lần',
          'Chia cả hai căn cho $x$',
          'Dùng định lý Viète',
        ],
        correctIndex: 0,
        explanation: 'Bất đẳng thức Mincopxki (hoặc vẽ điểm đối xứng qua bờ sông tạo đường gấp khúc ngắn nhất) cho ngay giá trị nhỏ nhất $\\sqrt{d^2 + (a+b)^2}$ tại $x = \\frac{ad}{a+b}$.',
      },
      {
        id: 'so17-q3',
        prompt: 'Trong bài chiếc lều lăng trụ đứng tam giác có hai cạnh bên $MA = MD = 3\\text{ m}$ và cạnh đáy $AD = x\\text{ (m)}$, điều kiện chặt của $x$ là gì?',
        options: ['$x > 0$', '$0 < x < 3$', '$0 < x < 6$', '$x \\ge 3$'],
        correctIndex: 2,
        explanation: 'Theo bất đẳng thức tam giác: $AD < MA + MD = 3 + 3 = 6$, nên $0 < x < 6$.',
      },
    ],
  },
  callouts: [
    {
      type: 'intuition',
      title: 'Hình dung đơn giản trước khi vào công thức',
      content: `- Nhiều học sinh sợ bài toán tối ưu thực tế vì nghĩ lớp 12 mới có đạo hàm. Thực tế, toàn bộ đề Sở Hà Nội đều được thiết kế để giải cực đẹp bằng **4 vũ khí THCS**:
  1. **AM-GM 2 số** khi hai đại lượng có **tổng không đổi** (như $x^2$ và $36 - x^2$ trong bài chiếc lều) hoặc **tích không đổi**.
  2. **Hằng đẳng thức tách bình phương $(x - x_0)^2 \\ge 0$** sau khi soi điểm rơi $x_0$ bằng Casio TABLE (tránh phải chứng minh phụ AM-GM 3 số!).
  3. **Cauchy-Schwarz (Engel) & Mincopxki** cho bài đường ống ven sông hoặc BĐT nhiều biến.
  4. **Miền giá trị tam thức bậc hai ($\\Delta_x \\ge 0$)** cho cực trị phân thức bậc hai.`,
    },
    {
      type: 'theorem',
      title: 'Bộ công cụ Đại số chốt hạ Tối ưu thực tế & BĐT Vòng 1 KHTN',
      content: `| Công cụ Đại số | Mô hình bài toán tương ứng | Công thức & Kỹ thuật chọn điểm rơi |
|---|---|---|
| **AM-GM 2 số / 3 số chọn điểm rơi** | Đóng hộp/xây bể không nắp thể tích $V$ cố định; tối ưu thể tích chiếc lều lăng trụ (Đề minh họa 2025) | $a + b \\ge 2\\sqrt{ab}$; $a + b + c \\ge 3\\sqrt[3]{abc}$. Gặp $px^2 + \\frac{q}{x}$, tách $\\frac{q}{x} = \\frac{q}{2x} + \\frac{q}{2x}$ hoặc xét hiệu $S - S_0 = \\frac{p(x-x_0)^2(x+2x_0)}{x} \\ge 0$. |
| **Cauchy-Schwarz (Engel) & Mincopxki** | Tối ưu chi phí lắp đặt đường ống ven sông; BĐT nhiều biến Vòng 1 Chuyên KHTN | Engel: $\\frac{a^2}{x} + \\frac{b^2}{y} \\ge \\frac{(a+b)^2}{x+y}$ ($x, y > 0$). Mincopxki: $\\sqrt{x^2+a^2} + \\sqrt{(d-x)^2+b^2} \\ge \\sqrt{d^2+(a+b)^2}$, dấu "$=$" khi $x = \\frac{ad}{a+b}$. |
| **Miền giá trị tam thức bậc hai ($\\Delta \\ge 0$)** | Cực trị phân thức bậc hai $P = \\frac{ax^2+bx+c}{mx^2+nx+p}$ hoặc cực trị có ràng buộc bậc hai | Nhân chéo đưa về $(mP-a)x^2 + (nP-b)x + (pP-c) = 0$. Điều kiện tồn tại $x$ là $\\Delta_x \\ge 0 \\implies$ giải BPT theo $P$. |`,
    },
    {
      type: 'warning',
      title: 'Bẫy mất điểm oan ở Câu V hình học thực tế & BĐT',
      content: `- **Quên điều kiện chặt của biến hình học:** Ví dụ trong bài chiếc lều, cạnh đáy $AD = x$ của tam giác cân có hai cạnh bên $3\\text{ m}$ phải thỏa mãn bất đẳng thức tam giác $0 < x < 3 + 3 = 6$.
- **Quên chỉ ra dấu "$=$" xảy ra khi nào và đối chiếu ĐK:** Không chỉ ra $x = 3\\sqrt{2}$ (thỏa mãn $0 < x < 6$) sẽ bị trừ nửa số điểm!
- **Dùng AM-GM 3 số không chứng minh phụ:** Trong đề Sở HN, ưu tiên tách hằng đẳng thức $S - S_0 = \\frac{2(x-3)^2(x+6)}{x} \\ge 0$ để chặt chẽ tuyệt đối.`,
    },
  ],
  examples: [
    {
      id: 'so17-ex1',
      title: 'Ví dụ 1 (Đề Minh họa Sở GD&ĐT Hà Nội năm 2025 – Câu V, 0,5 điểm – Chiếc lều lăng trụ)',
      statement: `Trong buổi tham quan dã ngoại, mỗi lớp khối 9 được chuẩn bị một tấm bạt hình chữ nhật $ABCD$ cùng loại, có chiều dài $10\\text{ m}$ và chiều rộng $6\\text{ m}$; với $M, N$ lần lượt là trung điểm của $AD, BC$. Mỗi lớp sử dụng tấm bạt nhựa trên để dựng thành chiếc lều có dạng hình lăng trụ đứng tam giác; hai đáy hình lăng trụ là hai tam giác cân $AMD$ và $BNC$, với độ dài cạnh đáy của hai tam giác cân này là $x$ (m) (tấm bạt chỉ sử dụng để dựng hai mái lều, không trải thành đáy lều). Tìm $x$ để thể tích không gian trong lều là lớn nhất.`,
      hint: `Hai cạnh bên tam giác cân $AMD$ là $MA = MD = 3\\text{ m}$, chiều cao lăng trụ là $AB = 10\\text{ m}$. Kẻ $MH \\perp AD$, dùng Pythagore viết $V = \\frac{5}{2}\\sqrt{x^2(36 - x^2)}$, rồi dùng AM-GM cho $x^2$ và $36 - x^2$.`,
      solution: `- **Điều kiện:** $0 < x < 6$ (do bất đẳng thức tam giác $AD < MA + MD = 3 + 3 = 6$).
- Kẻ đường cao $MH \\perp AD$ ($H$ là trung điểm $AD$), ta có $AH = \\frac{x}{2}$ và $MA = 3\\text{ m}$.
- Theo định lý Pythagore trong $\\triangle AMH$ vuông tại $H$:
$$MH = \\sqrt{3^2 - \\left(\\frac{x}{2}\\right)^2} = \\frac{\\sqrt{36 - x^2}}{2}\\text{ (m)}.$$
- Diện tích tam giác đáy $AMD$ là:
$$S_{\\triangle AMD} = \\frac{1}{2} \\cdot x \\cdot \\frac{\\sqrt{36 - x^2}}{2} = \\frac{x\\sqrt{36 - x^2}}{4}\\text{ (m}^2\\text{)}.$$
- Thể tích không gian trong lều hình lăng trụ đứng (chiều cao $AB = 10\\text{ m}$) là:
$$V = S_{\\triangle AMD} \\cdot 10 = \\frac{5}{2}\\sqrt{x^2(36 - x^2)}\\text{ (m}^3\\text{)}.$$
- Áp dụng bất đẳng thức AM-GM cho hai số dương $x^2$ và $36 - x^2$:
$$\\sqrt{x^2(36 - x^2)} \\le \\frac{x^2 + (36 - x^2)}{2} = 18 \\implies V \\le \\frac{5}{2} \\cdot 18 = 45\\text{ (m}^3\\text{)}.$$
- Dấu "$=$" xảy ra khi $x^2 = 36 - x^2 \\iff x^2 = 18 \\iff x = 3\\sqrt{2}$ (thỏa mãn $0 < 3\\sqrt{2} < 6$).
- **Kết luận:** Vậy $x = 3\\sqrt{2}\\text{ m}$ thì thể tích không gian trong lều đạt lớn nhất bằng $45\\text{ m}^3$.`,
      whyBox: [
        {
          step: 'Tại sao lại đưa $x$ vào trong căn thành $\\sqrt{x^2(36 - x^2)}$?',
          reason: 'Vì tổng của $x^2$ và $(36 - x^2)$ bằng đúng hằng số $36$! Đưa vào trong căn lập tức nhìn thấy tích của hai số có **tổng không đổi** $\\implies$ dùng ngay AM-GM 2 số rất ngắn gọn.',
        },
      ],
    },
    {
      id: 'so17-ex2',
      title: 'Ví dụ 2 (Đề khảo sát Hà Nội 2025–2026 – Tối ưu diện tích bể chứa không nắp)',
      statement: `Bác Sơn muốn xây một bể chứa nước có dạng hình hộp chữ nhật không nắp có thể tích bằng $36\\text{ m}^3$. Đáy bể có dạng hình chữ nhật với chiều rộng là $x$ (m), chiều dài gấp đôi chiều rộng. Bác Sơn muốn phần diện tích cần xây (bao gồm diện tích xung quanh và đáy bể) là nhỏ nhất để tiết kiệm chi phí thì $x$ phải bằng bao nhiêu?`,
      hint: `Chiều dài đáy là $2x$, chiều cao $h = \\frac{36}{2x^2} = \\frac{18}{x^2}$, suy ra $S = 2x^2 + \\frac{108}{x}$. Soi TABLE thấy điểm rơi $x = 3$, xét hiệu $S - 54 = \\frac{2(x-3)^2(x+6)}{x} \\ge 0$.`,
      solution: `- **Điều kiện:** $x > 0$.
- Chiều dài đáy bể là $2x$ (m), diện tích đáy là $2x^2$ ($\\text{m}^2$), chiều cao bể là $h = \\frac{36}{2x^2} = \\frac{18}{x^2}$ (m).
- Tổng diện tích cần xây (gồm diện tích xung quanh và $1$ đáy bể, không nắp) là:
$$S = 2x^2 + 2(x + 2x) \\cdot \\frac{18}{x^2} = 2x^2 + \\frac{108}{x}\\text{ (m}^2\\text{)}.$$
- Xét hiệu $S - 54$:
$$S - 54 = 2x^2 + \\frac{108}{x} - 54 = \\frac{2x^3 - 54x + 108}{x} = \\frac{2(x - 3)^2(x + 6)}{x}.$$
- Vì $x > 0$ nên $(x - 3)^2 \\ge 0$ và $x + 6 > 0$, suy ra $S - 54 \\ge 0 \\iff S \\ge 54$.
- Dấu "$=$" xảy ra khi và chỉ khi $x = 3$ (thỏa mãn $x > 0$).
- **Kết luận:** Để diện tích cần xây nhỏ nhất ($54\\text{ m}^2$) thì $x = 3\\text{ m}$.`,
      whyBox: [
        {
          step: 'Làm sao tìm được số $54$ và nhân tử $(x-3)^2(x+6)$?',
          reason: 'Trên Casio bấm `TABLE` (`MENU 8` / `HOME -> Table`) nhập `2X^2 + 108/X`, quét `Start = 1, End = 6, Step = 0.5` thấy ngay đáy nhỏ nhất là `54` tại `X = 3`. Sau đó lấy $S - 54 = \\frac{2(x^3 - 27x + 54)}{x}$, chia đa thức cho $(x-3)^2 = x^2 - 6x + 9$ ra đúng $(x + 6)$!',
        },
      ],
    },
    {
      id: 'so17-ex3',
      title: 'Ví dụ 3 (Cầu nối BĐT Vòng 1 Chuyên KHTN – Đề khảo sát Vòng 1 KHTN 2025–2026, Câu II.2)',
      statement: `Với $x, y, z > 0$, tìm giá trị lớn nhất của biểu thức:
$$M = \\frac{x + y + z}{\\sqrt{x^2 + 2y^2 + xy} + \\sqrt{y^2 + 2z^2 + yz} + \\sqrt{z^2 + 2x^2 + zx}}.$$`,
      hint: `Tại điểm rơi đối xứng $x = y = z$, tuyến tính hóa căn thức bằng hằng đẳng thức tách bình phương đúng tỉ lệ: $16(x^2 + 2y^2 + xy) = (3x + 5y)^2 + 7(x - y)^2 \\ge (3x + 5y)^2$.`,
      solution: `- Với mọi số thực dương $x, y$, ta có đẳng thức:
$$16(x^2 + 2y^2 + xy) = (9x^2 + 30xy + 25y^2) + (7x^2 - 14xy + 7y^2) = (3x + 5y)^2 + 7(x - y)^2 \\ge (3x + 5y)^2.$$
- Khai căn hai vế (vì $3x + 5y > 0$), suy ra:
$$\\sqrt{x^2 + 2y^2 + xy} \\ge \\frac{3x + 5y}{4}.$$
- Hoàn toàn tương tự, ta có:
$$\\sqrt{y^2 + 2z^2 + yz} \\ge \\frac{3y + 5z}{4}, \\qquad \\sqrt{z^2 + 2x^2 + zx} \\ge \\frac{3z + 5x}{4}.$$
- Cộng vế theo vế ba bất đẳng thức cùng chiều:
$$\\sqrt{x^2 + 2y^2 + xy} + \\sqrt{y^2 + 2z^2 + yz} + \\sqrt{z^2 + 2x^2 + zx} \\ge \\frac{8(x + y + z)}{4} = 2(x + y + z).$$
- Do đó:
$$M \\le \\frac{x + y + z}{2(x + y + z)} = \\frac{1}{2}.$$
- Dấu "$=$" xảy ra khi và chỉ khi $x = y = z > 0$.
- **Kết luận:** Giá trị lớn nhất của $M$ là $\\frac{1}{2}$.`,
      whyBox: [
        {
          step: 'Tại sao tách $16(x^2 + 2y^2 + xy)$ thành $(3x + 5y)^2 + 7(x - y)^2$?',
          reason: 'Tại điểm rơi $x = y$, căn $\\sqrt{x^2+2y^2+xy} = 2x$. Ta tìm biểu thức bậc nhất $ax + by$ sao cho đạo hàm/tiếp xúc khớp tỉ lệ $x = y$: lấy $4\\sqrt{x^2+2y^2+xy} \\ge 3x + 5y$ (tỉ lệ hệ số $3:5$ giúp phần dư bình phương hết thành $7(x-y)^2 \\ge 0$).',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'so17-bt1',
      title: 'Bài 1 (Đường ống ven sông)',
      source: 'Luyện BĐT Mincopxki',
      statement: `Tìm giá trị nhỏ nhất của biểu thức $L = \\sqrt{x^2 + 9} + \\sqrt{(8 - x)^2 + 25}$ với $0 \\le x \\le 8$.`,
      hints: [
        'Gợi ý 1 (Hướng mở): Nhận diện dạng $\\sqrt{x^2 + 3^2} + \\sqrt{(8 - x)^2 + 5^2}$ — có thể dựng hai tam giác vuông hoặc dùng Mincopxki.',
        'Gợi ý 2 (Nút thắt): Áp dụng BĐT Mincopxki với $a = 3, b = 5, d = 8$: $L \\ge \\sqrt{8^2 + (3 + 5)^2} = 8\\sqrt{2}$; dấu "$=$" khi $\\frac{x}{3} = \\frac{8 - x}{5}$.',
      ],
      solution: `- Áp dụng BĐT Mincopxki (hoặc hình học đường gấp khúc):
$$L = \\sqrt{x^2 + 3^2} + \\sqrt{(8 - x)^2 + 5^2} \\ge \\sqrt{(x + 8 - x)^2 + (3 + 5)^2} = \\sqrt{64 + 64} = 8\\sqrt{2}.$$
- Dấu "$=$" xảy ra khi $\\frac{x}{3} = \\frac{8 - x}{5} \\iff 5x = 24 - 3x \\iff x = 3$ (TMĐK $0 \\le 3 \\le 8$).
- Vậy $\\min L = 8\\sqrt{2}$ tại $x = 3$.`,
    },
    {
      id: 'so17-bt2',
      title: 'Bài 2 (Bể chứa có chi phí thành & đáy)',
      source: 'Ôn thi Câu V Sở Hà Nội',
      statement: `Một bể chứa nước hình hộp chữ nhật không nắp có đáy là hình vuông cạnh $x$ (m, $x > 0$) và thể tích $32\\text{ m}^3$. Tìm $x$ để tổng diện tích xây bể (gồm $4$ mặt xung quanh và $1$ mặt đáy) là nhỏ nhất.`,
      hints: [
        'Gợi ý 1 (Hướng mở): Diện tích đáy là $x^2$, suy ra chiều cao $h = \\frac{32}{x^2}$.',
        'Gợi ý 2 (Nút thắt): Lập hàm $S(x) = x^2 + 4x \\cdot \\frac{32}{x^2} = x^2 + \\frac{128}{x}$. Soi Casio `TABLE` thấy điểm rơi $x = 4$, xét hiệu $S(x) - 48$.',
      ],
      solution: `- Điều kiện: $x > 0$. Chiều cao bể là $h = \\frac{32}{x^2}$ (m).
- Tổng diện tích cần xây: $S(x) = x^2 + 4xh = x^2 + \\frac{128}{x}$.
- Xét hiệu $S(x) - 48$:
$$S(x) - 48 = x^2 + \\frac{128}{x} - 48 = \\frac{x^3 - 48x + 128}{x} = \\frac{(x - 4)^2(x + 8)}{x}.$$
- Vì $x > 0$ nên $(x - 4)^2 \\ge 0$ và $x + 8 > 0 \\implies S(x) \\ge 48$.
- Dấu "$=$" khi $x = 4$ (TMĐK). Vậy $x = 4\\text{ m}$ thì diện tích xây nhỏ nhất bằng $48\\text{ m}^2$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Tối ưu Hình học & BĐT KHTN', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'AM-GM & Hằng đẳng thức', level: 1, x: 50, y: 140 },
      { id: 'n2', label: 'Engel, Mincopxki & Δ ≥ 0', level: 1, x: 270, y: 140 },
      { id: 'n3', label: 'Tuyến tính hóa căn (KHTN)', level: 1, x: 500, y: 140 },
      { id: 'n1-1', label: 'Chiếc lều & Bể không nắp', level: 2, x: 20, y: 260 },
      { id: 'n2-1', label: 'Đường ống & Phân thức bậc 2', level: 2, x: 255, y: 260 },
      { id: 'n3-1', label: '16(x²+2y²+xy) ≥ (3x+5y)²', level: 2, x: 485, y: 260 },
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
