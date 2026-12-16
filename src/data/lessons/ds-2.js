export default {
  id: 'ds-2',
  title: 'Hệ phương trình gom cụm & Hằng đẳng thức bậc 3',
  part: 3,
  subject: 'Đại số & BĐT',
  level: 'Nền tảng',
  examWeight: '1.5 – 2.0 điểm (Câu 1b Vòng 1 & Vòng 2)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  summary30s: {
    examTarget: 'Câu 1 hoặc Câu 2 Vòng 1 / Vòng 2 Chuyên KHTN (1.5 – 2.0 điểm)',
    coreIdea: 'Nhận diện cấu trúc $(a+b)^3 = a^3 + b^3 + 3ab(a+b)$ hoặc $(a+1)(b+1)$ để rút gọn toàn bộ hệ phương trình bậc cao về một phương trình ẩn phụ duy nhất.',
  },
  symbolGlossary: [
    {
      symbol: '$x^3 + y^3 + 3xy(x+y)$',
      meaning: 'Khai triển đầy đủ của lập phương một tổng $(x+y)^3$.',
      example: 'Nếu $x + y = 2$ và $xy = -3$ thì $x^3 + y^3 = 2^3 - 3(-3)(2) = 26$.',
    },
    {
      symbol: 'Cộng/nhân thêm hằng số',
      meaning: 'Thêm cùng một số vào hai vế để đưa biểu thức bậc 2 dạng $xy + x + y$ về tích $(x+1)(y+1)$.',
      example: '$x + y + xy = 3 \\iff (x+1)(y+1) = 4$.',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Gom cụm lập phương một tổng',
    statement: 'Giải hệ $\\begin{cases} xy(x + y) = 2 \\\\ x^3 + y^3 = 2. \\end{cases}$',
    steps: [
      'Nhân phương trình (1) với $3$ rồi cộng với phương trình (2): $x^3 + y^3 + 3xy(x + y) = 8$.',
      'Thu gọn vế trái thành $(x + y)^3 = 8 \\iff x + y = 2$.',
      'Thay $x + y = 2$ vào (1) được $2xy = 2 \\implies xy = 1$.',
      'Theo Viète đảo, $x, y$ là nghiệm của $t^2 - 2t + 1 = 0 \\iff x = y = 1$.',
    ],
  },
  mustProveBox: [
    'Khi chia hai vế cho một biểu thức chứa ẩn (như chia cho $t^3$ hoặc $(x+1)^3$), bắt buộc phải kiểm tra trường hợp biểu thức đó bằng $0$ trước khi chia.',
    'Giải xong ẩn phụ $t$ hoặc $(S, P)$, phải giải tiếp $(x, y)$ và thử lại vào hệ ban đầu nếu có bước biến đổi hệ quả.',
  ],
  mistakeCompare: [
    {
      wrong: 'Thấy $x + y + xy = 3$ rồi rút $y = \\frac{3-x}{x+1}$ thế thẳng vào PT bậc 3, biến đổi dài dễ sai dấu.',
      right: 'Cộng $1$ hai vế thành $(x+1)(y+1) = 4$, giữ cấu trúc đối xứng để thế thẳng vào nhóm $3(x+1)(y+1)$.',
    },
    {
      wrong: 'Chia cả hai vế cho $x+1$ mà không xét $x + 1 = 0$.',
      right: 'Từ $(x+1)(y+1) = 4 \\neq 0$ suy ra ngay $x + 1 \\neq 0$, rồi mới chia hoặc đặt $t = x + 1$.',
    },
  ],
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào công thức',
      content: `- Khi chuyển nhà, thay vì cầm từng cái bát, từng đôi đũa rời rạc, ta đóng chúng thành từng **thùng đồ** cho gọn.
- Giải hệ phương trình KHTN cũng vậy: thay vì phá hết ngoặc ra $x^3, y^3, x^2y$ rối tung, hãy nhìn xem cụm $(x+1)$, $(y+1)$, hay $(x+y)$ có xuất hiện lặp đi lặp lại không. Đóng gói cả cụm đó thành một biến mới $t = x + 1$, phương trình bậc $3$ dài dòng sẽ tự động thu gọn thành $\\left(1 + \\frac{4}{t}\\right)^5 = 3^5$!`,
    },
    {
      type: 'theorem',
      title: 'Hằng đẳng thức mở rộng hay dùng',
      content: `- $(a + b + c)^3 = a^3 + b^3 + c^3 + 3(a + b)(b + c)(c + a)$
- $a^3 + b^3 + c^3 - 3abc = (a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca)$
- $a^3 + b^3 = (a + b)^3 - 3ab(a + b)$`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy một phương trình đơn giản kiểu $(x+y)(x+1) = 4$ hoặc $x + y + xy = 3$ (tức $(x+1)(y+1)=4$):** Dùng ngay phương trình này để rút $x+y$ theo $t = x + 1$, hoặc thay số $12 = 3(x+1)(y+1)$ vào phương trình còn lại để ép ra hằng đẳng thức lập phương $(x+y+1)^3$.`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Chia hai vế cho $(x+1)$ khi chưa xét $x + 1 \\ne 0$:** Dù nhìn $(x+y)(x+1) = 4$ thấy hiển nhiên $x + 1 \\ne 0$, vẫn phải viết rõ một câu *"Từ (1) suy ra $x + 1 \\ne 0$"* rồi mới được chia.
- **Nhầm dấu khi khai triển $(a+b)^3$ hoặc rút $y = \\frac{4}{t} - t + 1$:** Luôn thử lại nghiệm $(x; y)$ vào cả hai phương trình ban đầu.`,
    },
  ],
  examples: [
    {
      id: 'ds2-ex1',
      title: 'Ví dụ (Đề chính thức Chuyên KHTN 2022 Vòng 2 – Câu I.2)',
      statement: `Giải hệ phương trình:
$$\\begin{cases} (x + y)(x + 1) = 4, \\\\ (y^2 + xy + x + y + 5)(x^3 + y^3 + 12y + 13) = 243. \\end{cases}$$`,
      hint: `Từ phương trình (1) đặt $t = x + 1 \\ne 0$, rút $x = t - 1$ và $y = \\frac{4}{t} - t + 1$. Thế vào phương trình (2), hai thừa số lần lượt gom gọn thành $\\left(1 + \\frac{4}{t}\\right)^2$ và $\\left(1 + \\frac{4}{t}\\right)^3$.`,
      solution: `- Từ phương trình thứ nhất, suy ra $x + 1 \\ne 0$. Đặt $t = x + 1 \\ne 0$, ta có:
$$x = t - 1, \\qquad x + y = \\frac{4}{t} \\implies y = \\frac{4}{t} - t + 1$$
- Biến đổi từng thừa số của phương trình thứ hai theo $t$:
  - **Thừa số thứ nhất:**
$$y^2 + xy + x + y + 5 = (x + y)(y + 1) + 5 = \\frac{4}{t}\\left(\\frac{4}{t} - t + 2\\right) + 5 = \\frac{16}{t^2} + \\frac{8}{t} + 1 = \\left(1 + \\frac{4}{t}\\right)^2$$
  - **Thừa số thứ hai:** Áp dụng $a^3 + b^3 = (a+b)^3 - 3ab(a+b)$ với $a = t - 1,\\; b = \\frac{4}{t} - t + 1$ (có $a + b = \\frac{4}{t}$):
$$x^3 + y^3 + 12y + 13 = \\frac{64}{t^3} - \\frac{12}{t}(t - 1)\\left(\\frac{4}{t} - t + 1\\right) + 12\\left(\\frac{4}{t} - t + 1\\right) + 13$$
$$= \\frac{64}{t^3} - \\frac{12}{t}\\left(\\frac{4t}{t} - t^2 + t - \\frac{4}{t} + t - 1\\right) + \\frac{48}{t} - 12t + 25 = \\frac{64}{t^3} + \\frac{48}{t^2} + \\frac{12}{t} + 1 = \\left(1 + \\frac{4}{t}\\right)^3$$
- Thay vào phương trình thứ hai:
$$\\left(1 + \\frac{4}{t}\\right)^2 \\cdot \\left(1 + \\frac{4}{t}\\right)^3 = 243 \\iff \\left(1 + \\frac{4}{t}\\right)^5 = 3^5 \\iff 1 + \\frac{4}{t} = 3 \\iff t = 2$$
- Với $t = 2 \\implies x = 1,\\; y = 1$. Thử lại thấy $(1; 1)$ thỏa mãn hệ. Vậy hệ có nghiệm duy nhất $(x; y) = (1; 1)$.`,
      whyBox:
        'Tại sao nghĩ ra biến đổi $(x+1)(y+1) = 4$ rồi thay vào phương trình thứ hai? Vì phương trình (2) có bậc 3 ($x^3 + y^3$) và bậc 1 ($12x, 12y$), thiếu hẳn hạng tử bậc 2 và hằng số để lập thành $(x+y+1)^3$ hay $(1 + \\frac{4}{t})^3$. Khi đặt $t = x + 1$, ta biết $y + 1 = \\frac{4}{t}$, nên mọi biểu thức của $x, y$ đều biến thành hàm của một biến $t$ duy nhất — cộng thêm việc nhẩm nghiệm $(1;1)$ giúp ta định hướng gom thành $(1 + \\frac{4}{t})^3$.',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh: Gom cụm & Hằng đẳng thức bậc 3',
    questions: [
      {
        id: 'ds2-q1',
        prompt: 'Phương trình $xy + 2x + 2y = 5$ khi cộng thêm hằng số vào hai vế để phân tích nhân tử sẽ trở thành:',
        options: ['$(x+2)(y+2) = 9$', '$(x+2)(y+2) = 5$', '$(x+1)(y+1) = 7$', '$(x+2)(y+2) = 7$'],
        correctIndex: 0,
        explanation: 'Cộng $4$ vào hai vế: $xy + 2x + 2y + 4 = 9 \\iff (x+2)(y+2) = 9$.',
      },
      {
        id: 'ds2-q2',
        prompt: 'Cho $a + b + c = 0$. Giá trị của $a^3 + b^3 + c^3$ luôn bằng:',
        options: ['$0$', '$3abc$', '$(a+b+c)^3$', '$-3abc$'],
        correctIndex: 1,
        explanation: 'Hằng đẳng thức quen thuộc: $a^3 + b^3 + c^3 - 3abc = (a+b+c)(a^2+b^2+c^2-ab-bc-ca) = 0 \\implies a^3+b^3+c^3 = 3abc$.',
      },
      {
        id: 'ds2-q3',
        prompt: 'Nếu $(x+1)(y+1) = 4$ và đặt $S = x + y$, $P = xy$ thì đẳng thức liên hệ đúng là:',
        options: ['$S + P = 3$', '$S + P = 4$', '$S - P = 3$', '$S + P = 5$'],
        correctIndex: 0,
        explanation: '$(x+1)(y+1) = xy + x + y + 1 = P + S + 1 = 4 \\implies S + P = 3$.',
      },
    ],
  },
  exercises: [
    {
      id: 'ds2-bt1',
      title: 'Bài 1 (KHTN 2023 Vòng 1 – Đợt 1)',
      source: 'Đề kiểm tra KHTN 2023 Vòng 1 – Đợt 1',
      statement: `Giải hệ phương trình:
$$\\begin{cases} x + y + xy = 3 \\\\ x^3 + y^3 + 12(x + y) = 26. \\end{cases}$$`,
      hints: [
        'Từ phương trình (1) suy ra $x + y + xy + 1 = 4 \\iff (x+1)(y+1) = 4$.',
        'Đặt $S = x + y$, từ (1) có $xy = 3 - S$. Thay vào $x^3 + y^3 = S^3 - 3xyS$ để đưa phương trình (2) về phương trình bậc 3 theo $S$.',
      ],
      solution: `**Bước 1:** Đặt $S = x + y$ và $P = xy$ (điều kiện $S^2 \\ge 4P$).
Từ phương trình (1): $S + P = 3 \\implies P = 3 - S$.

**Bước 2:** Thay $P = 3 - S$ và $x^3 + y^3 = S^3 - 3PS$ vào phương trình (2):
$$S^3 - 3(3 - S)S + 12S = 26 \\iff S^3 + 3S^2 + 3S - 26 = 0$$
Cộng thêm $27$ (tức đưa về hằng đẳng thức $(S + 1)^3$):
$$(S^3 + 3S^2 + 3S + 1) = 27 \\iff (S + 1)^3 = 3^3 \\iff S + 1 = 3 \\iff S = 2$$

**Bước 3:** Với $S = 2 \\implies P = 3 - 2 = 1$.
Kiểm tra $S^2 - 4P = 4 - 4 = 0 \\ge 0$ (thỏa mãn).
Khi đó $x, y$ là nghiệm của phương trình $t^2 - 2t + 1 = 0 \\iff t = 1$.
Vậy hệ có nghiệm duy nhất $(x; y) = (1; 1)$.`,
    },
    {
      id: 'ds2-bt2',
      title: 'Bài 2 (Cộng hằng số tạo lập phương tổng)',
      source: 'Bài tập rèn luyện chuẩn KHTN',
      statement: `Giải hệ phương trình:
$$\\begin{cases} xy + x + y = 7 \\\\ x^3 + y^3 + 6(x + y) = 52. \\end{cases}$$`,
      hints: [
        'Từ (1) suy ra $xy = 7 - (x + y)$. Đặt $S = x + y$, thay vào $x^3 + y^3 = S^3 - 3xyS$.',
        'Thu gọn phương trình theo $S$ thành $S^3 + 3S^2 - 15S - 52 = 0$, nhẩm nghiệm $S = 4$ để phân tích nhân tử.',
      ],
      solution: `**Bước 1:** Đặt $S = x + y,\\; P = xy$ ($S^2 \\ge 4P$). Từ (1): $P = 7 - S$.

**Bước 2:** Thay $P = 7 - S$ và $x^3 + y^3 = S^3 - 3PS$ vào (2):
$$S^3 - 3(7 - S)S + 6S = 52 \\iff S^3 + 3S^2 - 15S - 52 = 0$$
Nhẩm thấy $S = 4$ là nghiệm ($64 + 48 - 60 - 52 = 0$), phân tích nhân tử:
$$(S - 4)(S^2 + 7S + 13) = 0$$
Vì $S^2 + 7S + 13 = \\left(S + \\frac{7}{2}\\right)^2 + \\frac{3}{4} > 0$, suy ra $S = 4$.

**Bước 3:** Với $S = 4 \\implies P = 7 - 4 = 3$ ($S^2 - 4P = 16 - 12 = 4 > 0$).
$x, y$ là nghiệm của $t^2 - 4t + 3 = 0 \\iff t = 1$ hoặc $t = 3$.
Vậy hệ có nghiệm $(x; y) \\in \\{(1; 3),\\; (3; 1)\\}$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Hệ PT gom cụm & HĐT bậc 3', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Gom cụm biến mới', level: 1, x: 70, y: 140 },
      { id: 'n2', label: 'HĐT lập phương', level: 1, x: 430, y: 140 },
      { id: 'n1-1', label: 'Đặt t = x + 1, rút y theo t', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: '(a+b+c)³ = a³+b³+c³ + 3(a+b)(b+c)(c+a)', level: 2, x: 430, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'n1', target: 'n1-1' },
      { id: 'e4', source: 'n2', target: 'n2-1' },
    ],
  },
};
