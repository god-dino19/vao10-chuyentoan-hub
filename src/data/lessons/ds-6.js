export default {
  id: 'ds-6',
  title: 'BĐT Hölder & AM-GM cân bằng trọng số tại điểm rơi',
  part: 1,
  subject: 'Đại số & BĐT',
  level: 'Nâng cao',
  examWeight: '1.0 – 1.5 điểm (Câu 2.2 Vòng 1 & Vòng 2)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào công thức',
      content: `- Bất đẳng thức AM-GM chỉ đạt dấu bằng khi các số đem đi trung bình cộng **phải bằng nhau**.
- Giả sử bài toán đạt giá trị nhỏ nhất tại $a = \\frac{1}{2}$, nhưng trong biểu thức lại có $\\sqrt{a} = \\frac{a}{\\sqrt{a^2}}$ hay $(4a + 1)(4 - 2a)^2$. Nếu thay $a = \\frac{1}{2}$ vào, ta thấy $4a + 1 = 3$ và $4 - 2a = 3$ — **vừa khít bằng $3$**!
- Bí quyết của kỹ thuật "cân bằng trọng số" là: **nhẩm trước điểm rơi** $a = \\frac{1}{2}$, rồi ghép thêm đúng hằng số sao cho các thừa số bằng nhau tại đúng điểm rơi đó.`,
    },
    {
      type: 'theorem',
      title: 'BĐT Hölder 3 dãy & Cách ghép điểm rơi',
      content: `- **Bất đẳng thức Hölder 3 dãy:** Với các số thực dương $a_i, b_i, c_i$:
$$\\left(\\sum_{i=1}^n a_i^3\\right)\\left(\\sum_{i=1}^n b_i^3\\right)\\left(\\sum_{i=1}^n c_i^3\\right) \\ge \\left(\\sum_{i=1}^n a_i b_i c_i\\right)^3$$
- **AM-GM $3$ số tại điểm rơi $a = k$:**
  - Để khử $\\sqrt{a^2}$ (hoặc $\\sqrt[3]{a^2 k}$): viết $\\sqrt{a^2} = \\frac{1}{\\sqrt{k}} \\sqrt{a \\cdot a \\cdot k} \\le \\frac{1}{\\sqrt{k}} \\cdot \\frac{2a + k}{3}$.
  - Để chặn trên $(2a + k)(M - a)^2$: nhân hệ số cho biến $a$ ở hai thừa số triệt tiêu nhau khi cộng (ví dụ $(4a+1) + (4-2a) + (4-2a) = 9$, hằng số!).`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy phân thức có $\\sqrt{a}$ trên tử và tích $(2-a)^2(a+2b)$ dưới mẫu:** Đưa $\\sqrt{a} = \\frac{a}{\\sqrt{a^2}}$, chặn trên phần $\\sqrt{a^2}(2-a)^2$ bằng AM-GM $3$ số tại điểm rơi để biến mẫu chỉ còn $(a + 2b)$, rồi chốt bằng Cauchy-Schwarz dạng Engel.`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Quên chứng minh $2 - a > 0$:** Trước khi dùng AM-GM cho $(4 - 2a)$, phải chỉ rõ từ $a, b, c > 0$ và $a + b + c = \\frac{3}{2}$ suy ra $a < \\frac{3}{2} < 2$, nên $2 - a > 0$.`,
    },
  ],
  examples: [
    {
      id: 'ds6-ex1',
      title: 'Ví dụ (Đề chính thức Chuyên KHTN 2025 Vòng 1 – Câu 2b)',
      statement: `Xét các số thực dương $a, b, c$ thỏa mãn $a + b + c = \\frac{3}{2}$. Tìm giá trị nhỏ nhất của biểu thức:
$$M = \\frac{\\sqrt{a}}{(2 - a)^2(a + 2b)} + \\frac{\\sqrt{b}}{(2 - b)^2(b + 2c)} + \\frac{\\sqrt{c}}{(2 - c)^2(c + 2a)}$$`,
      hint: `Dự đoán dấu bằng tại $a = b = c = \\frac{1}{2}$. Viết $\\sqrt{a} = \\frac{a}{\\sqrt{a^2}}$, dùng AM-GM $3$ số cho $a, a, \\frac{1}{2}$ để chặn trên $\\sqrt{a^2} \\le \\frac{\\sqrt{2}}{6}(4a+1)$, rồi dùng tiếp AM-GM $3$ số cho $(4a+1)(4-2a)(4-2a)$.`,
      solution: `- Vì $a, b, c > 0$ và $a + b + c = \\frac{3}{2}$ nên $0 < a, b, c < \\frac{3}{2} < 2$, do đó $2 - a > 0,\\, 2 - b > 0,\\, 2 - c > 0$.
- Viết lại biểu thức:
$$M = \\frac{a}{\\sqrt{a^2}(2 - a)^2(a + 2b)} + \\frac{b}{\\sqrt{b^2}(2 - b)^2(b + 2c)} + \\frac{c}{\\sqrt{c^2}(2 - c)^2(c + 2a)}$$
- Áp dụng bất đẳng thức AM-GM cho $3$ số dương $a, a, \\frac{1}{2}$:
$$\\sqrt{a^2} = \\sqrt{2}\\cdot\\sqrt{a \\cdot a \\cdot \\frac{1}{2}} \\le \\sqrt{2}\\cdot \\frac{a + a + \\frac{1}{2}}{3} = \\frac{\\sqrt{2}}{6}(4a + 1)$$
- Tiếp tục áp dụng bất đẳng thức AM-GM cho $3$ số dương $(4a+1),\\, (4-2a),\\, (4-2a)$:
$$\\sqrt{a^2}(2 - a)^2 \\le \\frac{\\sqrt{2}}{6}(4a + 1)(2 - a)^2 = \\frac{\\sqrt{2}}{24}(4a + 1)(4 - 2a)(4 - 2a)$$
$$\\le \\frac{\\sqrt{2}}{24}\\left(\\frac{(4a + 1) + (4 - 2a) + (4 - 2a)}{3}\\right)^3 = \\frac{\\sqrt{2}}{24}\\cdot \\frac{9^3}{27} = \\frac{9\\sqrt{2}}{8}$$
- Đánh giá tương tự cho $b$ và $c$, kết hợp với bất đẳng thức Cauchy-Schwarz dạng Engel ta có:
$$M \\ge \\frac{8}{9\\sqrt{2}}\\left(\\frac{a}{a + 2b} + \\frac{b}{b + 2c} + \\frac{c}{c + 2a}\\right) = \\frac{8}{9\\sqrt{2}}\\left(\\frac{a^2}{a^2 + 2ab} + \\frac{b^2}{b^2 + 2bc} + \\frac{c^2}{c^2 + 2ca}\\right)$$
$$\\ge \\frac{8}{9\\sqrt{2}}\\cdot \\frac{(a + b + c)^2}{(a + b + c)^2} = \\frac{8}{9\\sqrt{2}} = \\frac{4\\sqrt{2}}{9}$$
- Dấu bằng xảy ra khi và chỉ khi $a = b = c = \\frac{1}{2}$.
- Vậy giá trị nhỏ nhất của $M$ là $\\frac{4\\sqrt{2}}{9}$, đạt được tại $a = b = c = \\frac{1}{2}$.`,
    },
  ],
  exercises: [
    {
      id: 'ds6-bt1',
      title: 'Bài 1',
      source: 'Luyện tập AM-GM cân bằng trọng số',
      statement: `Cho $a > 0$. Chứng minh rằng $\\sqrt{a} \\le \\frac{a + 1}{2}$ và tìm $k$ để $\\sqrt[3]{a} \\le \\frac{a + 2k}{3}$ đạt dấu bằng tại $a = 8$.`,
      hint: `Với $\\sqrt[3]{a} = \\frac{1}{\\sqrt[3]{k^2}}\\sqrt[3]{a \\cdot k \\cdot k}$, chọn $k = 8$ để ba số $a, 8, 8$ bằng nhau tại $a = 8$.`,
      answer: `$\\sqrt[3]{a} = \\frac{1}{4}\\sqrt[3]{a \\cdot 8 \\cdot 8} \\le \\frac{a + 16}{12}$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Hölder & Cân bằng trọng số', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'BĐT Hölder 3 dãy', level: 1, x: 70, y: 140 },
      { id: 'n2', label: 'AM-GM tại điểm rơi', level: 1, x: 430, y: 140 },
      { id: 'n1-1', label: '(∑a³)(∑b³)(∑c³) ≥ (∑abc)³', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: 'Chọn hằng số để các số bằng nhau', level: 2, x: 350, y: 260 },
      { id: 'n2-2', label: 'Triệt tiêu biến trong tổng 3 số', level: 2, x: 530, y: 260 },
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
