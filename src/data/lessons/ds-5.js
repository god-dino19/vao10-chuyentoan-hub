export default {
  id: 'ds-5',
  title: 'Kỹ thuật AM-GM ngược dấu',
  part: 1,
  subject: 'Đại số & BĐT',
  level: 'Nâng cao',
  examWeight: '1.0 – 1.5 điểm (Câu 2.2 Vòng 1 & Vòng 2)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  visual: {
    type: 'reverse-amgm',
    title: 'So sánh đánh giá thẳng vs AM-GM ngược dấu',
    subtitle: 'Thay đổi a, b để thấy vì sao tách a - ab²/(a²+b²) lại xoay đúng chiều ≥',
  },
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào công thức',
      content: `- Giả sử bạn cần chứng minh phân số $\\frac{a^3}{a^2 + b^2}$ **lớn hơn hoặc bằng** ($\\ge$) một biểu thức đẹp. Nếu bạn dùng thẳng AM-GM cho mẫu $a^2 + b^2 \\ge 2ab$, thì phân số lại bị **nhỏ hơn hoặc bằng** ($\\le \\frac{a^3}{2ab}$) — ngược mất chiều cần chứng minh!
- Mẹo rất hay là **tách ra rồi trừ đi**: $\\frac{a^3}{a^2 + b^2} = a - \\frac{ab^2}{a^2 + b^2}$. Lúc này phân số bị mang dấu **trừ** ở đằng trước, nên khi đánh giá mẫu $a^2 + b^2 \\ge 2ab$, dấu $\\le$ bị dấu trừ đảo ngược lại thành dấu $\\ge$ đúng như ý muốn!`,
    },
    {
      type: 'theorem',
      title: 'Công thức AM-GM ngược dấu chuẩn',
      content: `- **Dạng bậc 3 trên bậc 2:** Với $a, b > 0$:
$$\\frac{a^3}{a^2 + b^2} = a - \\frac{ab^2}{a^2 + b^2} \\ge a - \\frac{ab^2}{2ab} = a - \\frac{b}{2}$$
- **Dạng tổng quát khi có hằng số hoặc tổng bậc $2$:**
$$\\frac{a}{1 + b^2} = a - \\frac{ab^2}{1 + b^2} \\ge a - \\frac{ab^2}{2b} = a - \\frac{ab}{2}$$`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy phân thức cần chứng minh $\\ge$ (tìm GTNN) mà mẫu thức là tổng bình phương $a^2 + b^2$ hoặc $1 + b^2$:** Chia tử cho mẫu (hoặc thêm bớt để rút gọn phần nguyên), biến phân thức thành $A - \\text{(phân thức dương)}$ rồi dùng AM-GM ở mẫu thức mới.`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Đánh giá mẫu mà quên xét dấu trừ phía trước:** Phải kiểm tra cẩn thận xem sau khi đổi dấu $\\le$ thành $\\ge$ có giữ đúng chiều của bài toán không.
- **Quên kiểm tra dấu bằng:** Với $\\frac{a^3}{a^2+b^2} \\ge a - \\frac{b}{2}$, dấu bằng xảy ra khi $a = b$. Cộng 3 vế lại thì dấu bằng xảy ra khi $a = b = c$.`,
    },
  ],
  examples: [
    {
      id: 'ds5-ex1',
      title: 'Ví dụ (Đề kiểm tra KHTN 2024 Vòng 2 – Đợt 1)',
      statement: `Với $a, b, c > 0$ thỏa mãn $a + b + c = 1$, tìm giá trị nhỏ nhất của:
$$M = \\frac{a^3}{a^2 + b^2} + \\frac{b^3}{b^2 + c^2} + \\frac{c^3}{c^2 + a^2}$$`,
      hint: `Dùng kỹ thuật AM-GM ngược dấu tách $\\frac{a^3}{a^2+b^2} = a - \\frac{ab^2}{a^2+b^2}$, rồi dùng $a^2 + b^2 \\ge 2ab$.`,
      solution: `- Với $a, b > 0$, áp dụng bất đẳng thức AM-GM $a^2 + b^2 \\ge 2ab > 0$, ta có:
$$\\frac{a^3}{a^2 + b^2} = a - \\frac{ab^2}{a^2 + b^2} \\ge a - \\frac{ab^2}{2ab} = a - \\frac{b}{2}$$
- Thiết lập tương tự cho hai phân thức còn lại:
$$\\frac{b^3}{b^2 + c^2} \\ge b - \\frac{c}{2}, \\qquad \\frac{c^3}{c^2 + a^2} \\ge c - \\frac{a}{2}$$
- Cộng vế theo vế cả ba bất đẳng thức trên:
$$M \\ge (a + b + c) - \\frac{a + b + c}{2} = \\frac{a + b + c}{2} = \\frac{1}{2}$$
- Dấu bằng xảy ra khi và chỉ khi $a = b = c = \\frac{1}{3}$.
- Vậy giá trị nhỏ nhất của $M$ là $\\frac{1}{2}$, đạt được tại $a = b = c = \\frac{1}{3}$.`,
    },
  ],
  exercises: [
    {
      id: 'ds5-bt1',
      title: 'Bài 1',
      source: 'Đề kiểm tra KHTN 2023 Vòng 1 – Đợt 2',
      statement: `Với các số thực dương $a$ và $b$ thỏa mãn $a + b = 1$, tìm giá trị lớn nhất của biểu thức:
$$P = \\frac{a + 3b}{2a^2 + 2ab + 5b^2} + \\frac{3a + b}{5a^2 + 2ab + 2b^2}$$`,
      hint: `Biến đổi $2a^2 + 2ab + 5b^2 = (a + 2b)^2 + (a - b)^2 \\ge (a + 2b)^2$ và $5a^2 + 2ab + 2b^2 = (2a + b)^2 + (a - b)^2 \\ge (2a + b)^2$. Đặt $x = a + 2b$, $y = 2a + b$ (có $x + y = 3$), rồi đưa $P$ về hàm theo $t = xy \\le \\frac{9}{4}$.`,
      solution: `Do $(a - b)^2 \\ge 0$ nên $2a^2 + 2ab + 5b^2 = (a + 2b)^2 + (a - b)^2 \\ge (a + 2b)^2$ và $5a^2 + 2ab + 2b^2 = (2a + b)^2 + (a - b)^2 \\ge (2a + b)^2$. Đặt $x = a + 2b > 0$, $y = 2a + b > 0$. Với $a + b = 1$, ta có $x + y = 3(a + b) = 3$, $a + 3b = 2x - 1$, $3a + b = 2y - 1$. Khi đó:
$$P \\le \\frac{2x - 1}{x^2} + \\frac{2y - 1}{y^2} = \\frac{2(x + y)}{xy} - \\frac{(x + y)^2 - 2xy}{(xy)^2} = \\frac{8}{t} - \\frac{9}{t^2}$$
với $t = xy$. Ta có $\\frac{8}{t} - \\frac{9}{t^2} = \\frac{16}{9} - \\left(\\frac{3}{t} - \\frac{4}{3}\\right)^2 \\le \\frac{16}{9}$. Dấu bằng xảy ra khi và chỉ khi $t = \\frac{9}{4}$ và $a = b$, tức $a = b = \\frac{1}{2}$. Vậy $P_{\\max} = \\frac{16}{9}$.`,
      answer: `$P_{\\max} = \\frac{16}{9}$ khi $a = b = \\frac{1}{2}$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Kỹ thuật AM-GM ngược dấu', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Vấn đề gặp phải', level: 1, x: 70, y: 140 },
      { id: 'n2', label: 'Cách xử lý', level: 1, x: 430, y: 140 },
      { id: 'n1-1', label: 'Đánh giá thẳng mẫu bị ngược chiều', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: 'Tách a³/(a²+b²) = a - ab²/(a²+b²)', level: 2, x: 350, y: 260 },
      { id: 'n2-2', label: 'Dùng a²+b² ≥ 2ab để đảo chiều ≥', level: 2, x: 530, y: 260 },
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
