export default {
  id: 'sh-8',
  title: 'Phương trình phân thức đối xứng & Bước nhảy Viète',
  part: 1,
  subject: 'Số học',
  level: 'Phân loại 8–10',
  examWeight: '1.5 điểm (Câu 2a Vòng 1 & Vòng 2)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào công thức',
      content: `- **Phương trình dạng $y + \\frac{1}{y} = A + \\frac{1}{A}$:** Một số cộng với nghịch đảo của chính nó bằng $A + \\frac{1}{A}$ thì chỉ có đúng hai khả năng: hoặc $y = A$, hoặc $y = \\frac{1}{A}$. Vì thế chỉ cần tách được vế phải thành tổng hai phân thức nghịch đảo của nhau là phương trình tự rẽ làm đôi cực gọn!
- **Bước nhảy Viète (Vieta Jumping):** Giống như leo cầu thang đi xuống: giả sử bài toán có nghiệm, ta chọn cặp nghiệm $(a, b)$ có tổng $a + b$ nhỏ nhất. Sau đó dùng định lý Viète cho phương trình bậc 2 để tạo ra một nghiệm mới còn **nhỏ hơn nữa** — trái với giả sử ban đầu là nhỏ nhất rồi! Nhờ đó ta chứng minh được điều cần tìm hoặc ép nghiệm về biên.`,
    },
    {
      type: 'theorem',
      title: 'Kỹ thuật cốt lõi',
      content: `- **Tách phân thức nghịch đảo:** Với $y + \\frac{1}{y} = g(x) + \\frac{1}{g(x)}$ ($y, g(x) \\ne 0$):
$$\\left(y - g(x)\\right) + \\left(\\frac{1}{y} - \\frac{1}{g(x)}\\right) = 0 \\iff \\left(y - g(x)\\right)\\left(1 - \\frac{1}{y \\cdot g(x)}\\right) = 0$$
  Từ đó suy ra $y = g(x)$ hoặc $y = \\frac{1}{g(x)}$.
- **Bước nhảy Viète (Vieta Jumping):** Khi gặp $\\frac{a^2 + b^2 + c}{ab + d} = k$, coi đây là phương trình bậc $2$ theo $a$, chọn cặp $(a, b)$ có $a + b$ nhỏ nhất rồi dùng $a_1 + a_2 = kb$ và $a_1 a_2 = b^2 + c - kd$ để tìm nghiệm nhỏ hơn.`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy $y + \\frac{1}{y} = \\frac{P(x)}{Q(x)}$:** Thử tách tử số thành tổng hai bình phương $A^2 + B^2$ sao cho mẫu số đúng bằng $A \\cdot B$. Khi đó $\\frac{A^2 + B^2}{AB} = \\frac{A}{B} + \\frac{B}{A}$!`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Quên ĐKXĐ $x \\ne 0, y \\ne 0$** ngay từ dòng đầu tiên.
- **Ở Trường hợp 2 ($y = \\frac{2x}{x^2+1}$):** Phải chặn $|y| \\le 1$ rồi xét cả $y = 1$ và $y = -1$ (vì đề hỏi **số nguyên**, không phải số nguyên dương!).`,
    },
  ],
  examples: [
    {
      id: 'sh8-ex1',
      title: 'Ví dụ (Đề chính thức Chuyên KHTN 2025 Vòng 1 – Câu 2a)',
      statement: `Tìm tất cả các cặp số nguyên $(x; y)$ thỏa mãn:
$$y + \\frac{1}{y} = \\frac{x^4 + 6x^2 + 1}{2x(x^2 + 1)}$$`,
      hint: `Nhìn mẫu là tích của $2x$ và $(x^2+1)$. Hãy tách tử $x^4 + 6x^2 + 1$ thành $(x^2+1)^2 + (2x)^2$ để vế phải trở thành $\\frac{x^2+1}{2x} + \\frac{2x}{x^2+1}$.`,
      solution: `- Điều kiện xác định: $x \\ne 0,\\; y \\ne 0$ ($x, y \\in \\mathbb{Z}$).
- Biến đổi vế phải:
$$\\frac{x^4 + 6x^2 + 1}{2x(x^2 + 1)} = \\frac{(x^2 + 1)^2 + 4x^2}{2x(x^2 + 1)} = \\frac{x^2 + 1}{2x} + \\frac{2x}{x^2 + 1}$$
- Phương trình đã cho trở thành:
$$\\left(y - \\frac{x^2 + 1}{2x}\\right) + \\left(\\frac{1}{y} - \\frac{2x}{x^2 + 1}\\right) = 0 \\iff \\left(y - \\frac{x^2 + 1}{2x}\\right)\\left(1 - \\frac{2x}{y(x^2 + 1)}\\right) = 0$$
- **Trường hợp 1:** $y = \\frac{x^2 + 1}{2x}$.
  Vì $y \\in \\mathbb{Z}$ nên $2x \\mid (x^2 + 1)$, suy ra $x \\mid (x^2 + 1) \\implies x \\mid 1$.
  Do $x \\in \\mathbb{Z}$ nên $x \\in \\{1; -1\\}$:
  - Với $x = 1 \\implies y = 1$ (thỏa mãn).
  - Với $x = -1 \\implies y = -1$ (thỏa mãn).
- **Trường hợp 2:** $y = \\frac{2x}{x^2 + 1}$.
  Do $|2x| \\le x^2 + 1$ với mọi $x \\in \\mathbb{Z}$ nên $|y| = \\left|\\frac{2x}{x^2 + 1}\\right| \\le 1$.
  Vì $y \\in \\mathbb{Z}$ và $y \\ne 0$ nên $y \\in \\{1; -1\\}$:
  - Với $y = 1 \\implies \\frac{2x}{x^2 + 1} = 1 \\iff (x - 1)^2 = 0 \\iff x = 1$.
  - Với $y = -1 \\implies \\frac{2x}{x^2 + 1} = -1 \\iff (x + 1)^2 = 0 \\iff x = -1$.
- Thử lại thấy cả hai cặp đều thỏa mãn. Vậy $(x; y) \\in \\{(1; 1),\\; (-1; -1)\\}$.`,
    },
  ],
  exercises: [
    {
      id: 'sh8-bt1',
      title: 'Bài 1',
      source: 'Đề thi Chuyên KHTN 2022 Vòng 1 – Câu 2a',
      statement: `Tìm tất cả các cặp số nguyên $(x; y)$ thỏa mãn:
$$25y^2 + 354x + 60 = 36x^2 + 305y + (5y - 6x)^{2022}$$`,
      hint: `Đặt $t = 5y - 6x \\in \\mathbb{Z}$, chuyển $36x^2$ sang trái tạo $(5y - 6x)(5y + 6x)$, sau đó xét riêng $t = 0$, $t = \\pm 1$ và chặn bất đẳng thức khi $|t| \\ge 2$.`,
      answer: `Kiểm tra các giá trị $t \\in \\{-1; 0; 1\\}$ để tìm nghiệm nguyên $(x; y)$ tương ứng.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Phân thức đối xứng & Vieta Jumping', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'y + 1/y = g(x) + 1/g(x)', level: 1, x: 70, y: 140 },
      { id: 'n2', label: 'Bước nhảy Viète', level: 1, x: 430, y: 140 },
      { id: 'n1-1', label: 'Tách (A² + B²) / AB = A/B + B/A', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: 'Chọn nghiệm có a+b nhỏ nhất', level: 2, x: 350, y: 260 },
      { id: 'n2-2', label: 'Dùng Viète tạo nghiệm nhỏ hơn ⇒ mâu thuẫn', level: 2, x: 520, y: 260 },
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
