export default {
  id: 'ds-1',
  title: 'Phương trình vô tỉ đặt 2 ẩn phụ (√A, √B, √AB)',
  part: 1,
  subject: 'Đại số & BĐT',
  level: 'Nền tảng',
  examWeight: '1.5 – 2.0 điểm (Câu 1a Vòng 1 & Vòng 2)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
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
    },
  ],
  exercises: [
    {
      id: 'ds1-bt1',
      title: 'Bài 1',
      source: 'Đề kiểm tra KHTN 2020 Vòng 2 – Đợt 1',
      statement: `Giải phương trình:
$$3 + 2\\sqrt{1 - x^2} + 2\\sqrt{1 - x} = x + 5 + 2\\sqrt{x + 1}$$`,
      hint: `ĐKXĐ $-1 \\le x \\le 1$; cộng $2\\sqrt{x+1}$ vào hai vế để ghép hằng đẳng thức $\\left(\\sqrt{1-x} + \\sqrt{x+1} + 1\\right)^2 = \\left(\\sqrt{x+1} + 2\\right)^2$.`,
      answer: `$x = 0$.`,
    },
    {
      id: 'ds1-bt2',
      title: 'Bài 2',
      source: 'Đề thi Chuyên KHTN 2022 Vòng 1 – Câu 1b',
      statement: `Giải phương trình:
$$(\\sqrt{x + 6} + \\sqrt{3 - x})\\left(2 + 3\\sqrt{(x + 6)(3 - x)}\\right) = 24$$`,
      hint: `Đặt $a = \\sqrt{x+6},\\, b = \\sqrt{3-x} \\implies a^2 + b^2 = 9$. Đặt tiếp $S = a + b > 0 \\implies ab = \\frac{S^2 - 9}{2}$, thu được $3S^3 - 23S - 48 = 0 \\iff (S - 3)(3S^2 + 9S + 16) = 0 \\implies S = 3$.`,
      answer: `$x \\in \\{-5;\\; 2\\}$.`,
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
