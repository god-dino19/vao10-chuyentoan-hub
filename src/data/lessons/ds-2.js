export default {
  id: 'ds-2',
  title: 'Hệ phương trình gom cụm & Hằng đẳng thức bậc 3',
  part: 1,
  subject: 'Đại số & BĐT',
  level: 'Nền tảng',
  examWeight: '1.5 – 2.0 điểm (Câu 1b Vòng 1 & Vòng 2)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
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
    },
  ],
  exercises: [
    {
      id: 'ds2-bt1',
      title: 'Bài 1',
      source: 'Đề kiểm tra KHTN 2023 Vòng 1 – Đợt 1',
      statement: `Giải hệ phương trình:
$$\\begin{cases} x + y + xy = 3, \\\\ x^3 + y^3 + 12(x + y) = 26. \\end{cases}$$`,
      hint: `Từ (1) suy ra $(x+1)(y+1) = 4$, thay $12 = 3(x+1)(y+1)$ vào (2) rồi cộng $1$ vào hai vế để đưa về $(x + y + 1)^3 = 27$.`,
      answer: `$(x; y) = (1; 1)$.`,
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
