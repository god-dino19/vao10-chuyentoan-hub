export default {
  id: 'ds-1',
  title: 'Phương trình vô tỉ đặt 2 ẩn phụ (√A, √B, √AB)',
  part: 3,
  subject: 'Đại số & BĐT',
  level: 'Nền tảng',
  examWeight: '1.5 – 2.0 điểm (Câu 1a Vòng 1 & Vòng 2)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  summary30s: {
    examTarget: 'Câu 1 Vòng 1 hoặc Vòng 2 Chuyên KHTN (1.5 – 2.0 điểm)',
    coreIdea: 'Khi phương trình chứa 2 căn thức có tổng hoặc hiệu bên trong đơn giản, đặt $a = \\sqrt{A},\\; b = \\sqrt{B} \\ge 0$ để biến phương trình vô tỉ thành hệ hoặc phương trình đa thức bậc 2–3 theo $a, b$.',
  },
  symbolGlossary: [
    {
      symbol: 'ĐKXĐ',
      meaning: 'Điều kiện xác định — tập các giá trị của $x$ để biểu thức dưới căn bậc chẵn không âm ($A \\ge 0$) và mẫu thức khác $0$.',
      example: 'Với $\\sqrt{x+1}$, ĐKXĐ là $x + 1 \\ge 0 \\iff x \\ge -1$.',
    },
    {
      symbol: '$a, b \\ge 0$',
      meaning: 'Điều kiện không âm bắt buộc khi đặt ẩn phụ cho căn bậc hai số học.',
      example: 'Đặt $a = \\sqrt{x+1}$ thì luôn phải ghi $a \\ge 0$; nếu giải ra $a = -2$ phải loại ngay.',
    },
    {
      symbol: 'Đồng bậc theo $a, b$',
      meaning: 'Biểu diễn toàn bộ các hạng tử chứa $x$ theo $a^2$ và $b^2$ để phương trình chỉ còn $a, b$ (không còn $x$).',
      example: 'Nếu $a^2 = x+1,\\; b^2 = x^2-x+1$ thì $2x^2 - x + 3 = a^2 + 2b^2$.',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Đặt 2 ẩn phụ cơ bản',
    statement: 'Giải phương trình $\\sqrt{x + 3} + \\sqrt{1 - x} = 2\\sqrt{2}$.',
    steps: [
      'ĐKXĐ: $-3 \\le x \\le 1$. Đặt $a = \\sqrt{x + 3} \\ge 0$ và $b = \\sqrt{1 - x} \\ge 0$.',
      'Khi đó $a^2 + b^2 = (x + 3) + (1 - x) = 4$ và đề bài cho $a + b = 2\\sqrt{2}$.',
      'Suy ra $2ab = (a + b)^2 - (a^2 + b^2) = 8 - 4 = 4 \\implies ab = 2$.',
      'Do đó $(a - b)^2 = a^2 + b^2 - 2ab = 4 - 4 = 0 \\implies a = b \\iff x + 3 = 1 - x \\iff x = -1$ (thỏa mãn ĐKXĐ).',
    ],
  },
  mustProveBox: [
    'Luôn nêu rõ ĐKXĐ của $x$ và điều kiện không âm $a \\ge 0,\\; b \\ge 0$ ngay khi đặt ẩn phụ.',
    'Nếu bình phương hai vế của phương trình chứa căn, bắt buộc phải đặt điều kiện hai vế cùng dấu (hoặc thử lại nghiệm sau khi giải).',
  ],
  mistakeCompare: [
    {
      wrong: 'Đặt $a = \\sqrt{x+1}$, giải ra $a = -1$ hoặc $a = 1$ rồi lấy cả hai giá trị để tìm $x$.',
      right: 'Ghi $a = \\sqrt{x+1} \\ge 0$, đối chiếu điều kiện $a \\ge 0$ để loại $a = -1$, chỉ nhận $a = 1$.',
    },
    {
      wrong: 'Tìm được $x$ từ hệ $(a, b)$ xong kết luận luôn mà quên đối chiếu ĐKXĐ của $x$.',
      right: 'Luôn kiểm tra lại nghiệm $x$ có thỏa mãn ĐKXĐ ban đầu hay không rồi mới kết luận tập nghiệm.',
    },
  ],
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào công thức',
      content: `- Gặp phương trình vừa có $\\sqrt{x+1}$, vừa có $\\sqrt{x+6}$, lại thêm tích $\\sqrt{(x+1)(x+6)}$, nhiều bạn hay bình phương thẳng lên khiến phương trình phình to ra bậc $4$.
- Thay vào đó, hãy coi $\\sqrt{x+1}$ là $a$ và $\\sqrt{x+6}$ là $b$. Lúc này cái tích rắc rối kia chỉ còn là $ab$, còn $x$ thì viết theo $a^2 - 1$. Phương trình lập tức biến thành bài phân tích nhân tử lớp $8$ cực kỳ nhẹ nhàng!`,
    },
    {
      type: 'theorem',
      title: 'Cách làm chuẩn',
      content: `- Bước 1: Đặt điều kiện xác định (ĐKXĐ) cho các biểu thức trong căn không âm.
- Bước 2: Đặt $a = \\sqrt{A} \\ge 0$ và $b = \\sqrt{B} \\ge 0$, từ đó biểu diễn phần đa thức $x$ theo $a^2$ hoặc $b^2$ (hoặc dùng hằng số $a^2 + b^2$, $b^2 - a^2$ nếu khử được $x$).
- Bước 3: Nhóm nhân tử chung để đưa về phương trình tích $(a - k)(\\dots) = 0$.`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy $\\sqrt{A},\\; \\sqrt{B}$ và $\\sqrt{AB}$ cùng xuất hiện** trong một phương trình: đặt ngay $a = \\sqrt{A} \\ge 0,\\; b = \\sqrt{B} \\ge 0$.
- **Nếu $A + B$ là hằng số** (ví dụ $(x+6) + (3-x) = 9$): đặt $a = \\sqrt{x+6},\\; b = \\sqrt{3-x} \\implies a^2 + b^2 = 9$, rồi đặt tiếp $S = a + b$ để đưa về phương trình bậc $3$ theo $S$.`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Quên ĐKXĐ và quên ghi $a \\ge 0, b > 0$:** Nếu không ghi $a \\ge 0, b > 0$, bạn không đủ căn cứ để kết luận $a + 2b + 3 > 0$ khi loại nhân tử thứ hai.
- **Quên đối chiếu ĐKXĐ ở bước cuối:** Tìm ra $x$ xong phải ghi rõ "(thỏa mãn ĐKXĐ)" hoặc "(loại)".`,
    },
  ],
  examples: [
    {
      id: 'ds1-ex1',
      title: 'Ví dụ (Đề chính thức Chuyên KHTN 2025 Vòng 1 – Câu 1a)',
      statement: `Giải phương trình:
$$x + 2\\sqrt{(x + 1)(x + 6)} + 2\\sqrt{x + 1} = 2 + 2\\sqrt{x + 6}$$`,
      hint: `ĐKXĐ $x \\ge -1$. Đặt $a = \\sqrt{x+1} \\ge 0$ và $b = \\sqrt{x+6} > 0$, rút $x = a^2 - 1$ thế vào phương trình rồi nhóm nhân tử $(a - 1)$.`,
      solution: `- Điều kiện xác định: $x \\ge -1$.
- Đặt $a = \\sqrt{x + 1} \\ge 0$ và $b = \\sqrt{x + 6} \\ge \\sqrt{5} > 0$, suy ra $x = a^2 - 1$.
- Thay vào phương trình ta được:
$$(a^2 - 1) + 2ab + 2a = 2 + 2b \\iff (a^2 + 2a - 3) + 2b(a - 1) = 0$$
$$\\iff (a - 1)(a + 3) + 2b(a - 1) = 0 \\iff (a - 1)(a + 2b + 3) = 0$$
- Vì $a \\ge 0$ và $b > 0$ nên $a + 2b + 3 > 0$. Do đó:
$$a - 1 = 0 \\iff \\sqrt{x + 1} = 1 \\iff x + 1 = 1 \\iff x = 0 \\quad (\\text{thỏa mãn ĐKXĐ})$$
- Vậy phương trình có nghiệm duy nhất $x = 0$.`,
      whyBox:
        'Tại sao nghĩ ra đặt $a = \\sqrt{x+1}$ và $b = \\sqrt{x^2-x+1}$? Nhìn vào biểu thức ngoài căn $2x^2 - x + 3$, ta nhẩm thử tổ hợp tuyến tính của $a^2 = x+1$ và $b^2 = x^2-x+1$: hệ số $x^2$ là $2$ nên chắc chắn phải lấy $2b^2 = 2x^2 - 2x + 2$; cộng thêm $a^2 = x + 1$ cho đúng $2x^2 - x + 3$. Khi đưa về hoàn toàn theo $a, b$, vế trái có nhân tử $(a - 1)$ hoặc nhóm được $(a - 1)(a + 2b^2 - \\dots)$ nhờ nhẩm nghiệm $x = 0 \\implies a = 1, b = 1$.',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh: Đặt 2 ẩn phụ giải phương trình vô tỉ',
    questions: [
      {
        id: 'ds1-q1',
        prompt: 'Đặt $a = \\sqrt{x+2} \\ge 0$ và $b = \\sqrt{5-x} \\ge 0$. Hệ thức liên hệ giữa $a$ và $b$ không phụ thuộc $x$ là gì?',
        options: ['$a + b = 7$', '$a^2 + b^2 = 7$', '$a^2 - b^2 = 7$', '$ab = 7$'],
        correctIndex: 1,
        explanation: '$a^2 + b^2 = (x + 2) + (5 - x) = 7$.',
      },
      {
        id: 'ds1-q2',
        prompt: 'Với $a = \\sqrt{x+1} \\ge 0$ và $b = \\sqrt{x^2 - x + 1} > 0$, biểu thức $2x^2 - x + 3$ viết theo $a, b$ là:',
        options: ['$2a^2 + b^2$', '$a^2 + 2b^2$', '$2b^2 - a^2$', '$a^2 + b^2 + 1$'],
        correctIndex: 1,
        explanation: '$a^2 + 2b^2 = (x + 1) + 2(x^2 - x + 1) = 2x^2 - x + 3$.',
      },
      {
        id: 'ds1-q3',
        prompt: 'Nếu đặt $S = a + b$ với $a = \\sqrt{x+6} \\ge 0,\\; b = \\sqrt{3-x} \\ge 0$ (có $a^2 + b^2 = 9$), thì $ab$ tính theo $S$ bằng:',
        options: ['$\\frac{S^2 - 9}{2}$', '$\\frac{9 - S^2}{2}$', '$S^2 - 9$', '$\\frac{S^2 + 9}{2}$'],
        correctIndex: 0,
        explanation: 'Vì $S^2 = (a+b)^2 = a^2 + b^2 + 2ab = 9 + 2ab$ nên $ab = \\frac{S^2 - 9}{2}$.',
      },
    ],
  },
  exercises: [
    {
      id: 'ds1-bt1',
      title: 'Bài 1 (KHTN 2020 Vòng 2 – Đợt 1)',
      source: 'Đề kiểm tra KHTN 2020 Vòng 2 – Đợt 1',
      statement: `Giải phương trình:
$$3 + 2\\sqrt{1 - x^2} + 2\\sqrt{1 - x} = x + 5 + 2\\sqrt{x + 1}$$`,
      hints: [
        'Tìm ĐKXĐ $-1 \\le x \\le 1$, đặt $a = \\sqrt{1-x} \\ge 0,\\; b = \\sqrt{x+1} \\ge 0$ để có $a^2 + b^2 = 2$ và $\\sqrt{1-x^2} = ab$.',
        'Biến đổi $x + 5 = (x+1) + 4 = b^2 + 4$, rồi cộng thêm $2b$ vào hai vế để ghép thành hai bình phương $(a + b + 1)^2 = (b + 2)^2$.',
      ],
      solution: `**Bước 1:** ĐKXĐ: $-1 \\le x \\le 1$.
Đặt $a = \\sqrt{1 - x} \\ge 0$ và $b = \\sqrt{x + 1} \\ge 0$. Khi đó $a^2 + b^2 = 2$ và $\\sqrt{1 - x^2} = ab$.
Chú ý rằng $x + 5 = (x + 1) + 4 = b^2 + 4$, còn $3 = (a^2 + b^2) + 1$.

**Bước 2:** Phương trình trở thành:
$$a^2 + b^2 + 1 + 2ab + 2a = b^2 + 4 + 2b$$
Cộng thêm $2b$ vào hai vế để xuất hiện hằng đẳng thức $(a + b + 1)^2$:
$$(a + b)^2 + 2(a + b) + 1 = b^2 + 4b + 4$$
$$(a + b + 1)^2 = (b + 2)^2$$

**Bước 3:** Vì $a, b \\ge 0$ nên $a + b + 1 > 0$ và $b + 2 > 0$. Khai căn hai vế:
$$a + b + 1 = b + 2 \\iff a = 1$$
Suy ra $\\sqrt{1 - x} = 1 \\iff 1 - x = 1 \\iff x = 0$ (thỏa mãn ĐKXĐ).
Vậy phương trình có nghiệm duy nhất $x = 0$.`,
    },
    {
      id: 'ds1-bt2',
      title: 'Bài 2 (Biến đổi theo KHTN 2022 Vòng 1)',
      source: 'Đề luyện tập theo mẫu KHTN 2022',
      statement: `Giải phương trình:
$$(\\sqrt{x + 6} + \\sqrt{3 - x})\\left(2 + 3\\sqrt{(x + 6)(3 - x)}\\right) = 6$$`,
      hints: [
        'ĐKXĐ $-6 \\le x \\le 3$. Đặt $a = \\sqrt{x+6} \\ge 0,\\; b = \\sqrt{3-x} \\ge 0$ suy ra $a^2 + b^2 = 9$.',
        'Đặt tiếp $S = a + b > 0 \\implies ab = \\frac{S^2 - 9}{2}$, thay vào thu được $3S^3 - 23S - 12 = 0$.',
      ],
      solution: `**Bước 1:** ĐKXĐ: $-6 \\le x \\le 3$.
Đặt $a = \\sqrt{x + 6} \\ge 0$ và $b = \\sqrt{3 - x} \\ge 0$. Khi đó $a^2 + b^2 = 9$.
Đặt $S = a + b > 0$ (vì $a^2 + b^2 = 9 > 0$). Từ $S^2 = a^2 + b^2 + 2ab = 9 + 2ab \\implies ab = \\frac{S^2 - 9}{2}$.

**Bước 2:** Phương trình trở thành:
$$S\\left(2 + 3 \\cdot \\frac{S^2 - 9}{2}\\right) = 6 \\iff S(3S^2 - 23) = 12 \\iff 3S^3 - 23S - 12 = 0$$
Phân tích nhân tử (nhẩm nghiệm $S = 3$):
$$(S - 3)(3S^2 + 9S + 4) = 0$$
Vì $S > 0$ nên $3S^2 + 9S + 4 > 0$, suy ra $S = 3$.

**Bước 3:** Với $S = 3$, ta có $ab = \\frac{3^2 - 9}{2} = 0$.
Suy ra $\\sqrt{(x + 6)(3 - x)} = 0 \\iff x = -6$ hoặc $x = 3$ (cả hai đều thỏa mãn ĐKXĐ).
Vậy tập nghiệm của phương trình là $S = \\{-6;\\; 3\\}$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'PT Vô tỉ: Đặt 2 ẩn phụ', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Nhận dạng', level: 1, x: 70, y: 140 },
      { id: 'n2', label: 'Biến đổi & Kết luận', level: 1, x: 430, y: 140 },
      { id: 'n1-1', label: 'Có √A, √B và √(AB)', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: 'Đưa về tích (a-k)(...) = 0', level: 2, x: 350, y: 260 },
      { id: 'n2-2', label: 'Nhớ ĐKXĐ & a ≥ 0, b ≥ 0', level: 2, x: 520, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'n1', target: 'n1-1' },
      { id: 'e4', source: 'n2', target: 'n2-1' },
      { id: 'e5', source: 'n2', target: 'n2-2' },
    ],
  },
};
