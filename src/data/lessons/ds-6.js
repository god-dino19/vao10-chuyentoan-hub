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
- Giả sử bài toán đạt giá trị nhỏ nhất tại $a = \\frac{1}{2}$, nhưng trong biểu thức lại có $\\sqrt{a}$ hay $(a + 1)(2 - a)^4(2a + 5)^2$. Nếu thay $a = \\frac{1}{2}$ vào, ta thấy $6 = 12a = 4(2 - a) = 2a + 5 = 6$ — **vừa khít bằng $6$**!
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
      content: `- **Thấy phân thức có $\\sqrt{a}$ trên tử và tích $(2-a)^2(2a+5)$ dưới mẫu:** Dùng AM-GM $8$ số tại điểm rơi $a = \\frac{1}{2}$ (chọn trọng số sao cho $6 = 12a = 4(2-a) = 2a+5$) để chặn trên $\\sqrt{a}(2-a)^2(2a+5)$, rồi chốt bằng Cauchy-Schwarz dạng Engel.`,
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
$$P = \\frac{\\sqrt{a}}{(2 - a)^2(2a + 5)} + \\frac{\\sqrt{b}}{(2 - b)^2(2b + 5)} + \\frac{\\sqrt{c}}{(2 - c)^2(2c + 5)} + \\frac{1}{a + b + \\frac{1}{2}} + \\frac{1}{b + c + \\frac{1}{2}} + \\frac{1}{c + a + \\frac{1}{2}}$$`,
      hint: `Dự đoán dấu bằng tại $a = b = c = \\frac{1}{2}$. Chứng minh bổ đề Cô-si $8$ số từ Cô-si $2$ số, áp dụng cho bộ $8$ số: $6$, $12a$, bốn số $4(2-a)$ và hai số $(2a+5)$ (cộng lại bằng $48$!) để chặn dưới $\\frac{\\sqrt{a}}{(2-a)^2(2a+5)} \\ge \\frac{\\sqrt{2}}{18}a$, rồi dùng Engel cho phần còn lại.`,
      solution: `- **Bước 1 (Chứng minh bổ đề Cô-si $8$ số dương từ Cô-si $2$ số):**
  Với $x_1, x_2 > 0$, từ $(\\sqrt{x_1} - \\sqrt{x_2})^2 \\ge 0$ ta có $x_1 x_2 \\le \\left(\\frac{x_1 + x_2}{2}\\right)^2$. Áp dụng liên tiếp cho $4$ số dương:
  $$x_1 x_2 x_3 x_4 \\le \\left(\\frac{x_1 + x_2}{2}\\right)^2\\left(\\frac{x_3 + x_4}{2}\\right)^2 \\le \\left(\\frac{x_1 + x_2 + x_3 + x_4}{4}\\right)^4.$$
  Tương tự, gom $8$ số dương thành hai nhóm $4$ số: $x_1 x_2 \\cdots x_8 \\le \\left(\\frac{x_1 + \\dots + x_8}{8}\\right)^8$. Dấu bằng khi $x_1 = \\dots = x_8$.
- **Bước 2 (Đánh giá tách biến tại điểm rơi $a = \\frac{1}{2}$):**
  Vì $a, b, c > 0$ và $a + b + c = \\frac{3}{2}$ nên $0 < a < \\frac{3}{2} < 2 \\implies 2 - a > 0$. Áp dụng Cô-si $8$ số cho bộ gồm: một số $6$, một số $12a$, bốn số $4(2 - a)$ và hai số $(2a + 5)$:
  $$6 \\cdot 12a \\cdot \\big[4(2 - a)\\big]^4 \\cdot (2a + 5)^2 \\le \\left(\\frac{6 + 12a + 4\\cdot 4(2 - a) + 2(2a + 5)}{8}\\right)^8 = \\left(\\frac{48}{8}\\right)^8 = 6^8.$$
  Suy ra $6\\cdot 12\\cdot 256\\cdot a(2-a)^4(2a+5)^2 \\le 6^8 \\implies a(2-a)^4(2a+5)^2 \\le \\frac{6^7}{12\\cdot 256} = \\frac{6^6}{2\\cdot 256} = \\frac{729}{8}$.
  Lấy căn bậc hai hai vế dương và chia cho $a$:
  $$\\sqrt{a}(2 - a)^2(2a + 5) \\le \\frac{27}{2\\sqrt{2}} \\implies \\frac{\\sqrt{a}}{(2 - a)^2(2a + 5)} \\ge \\frac{2\\sqrt{2}}{27}a.$$
  *(Kiểm tra tại $a = \\frac{1}{2}$: $\\frac{\\sqrt{1/2}}{(3/2)^2 \\cdot 6} = \\frac{1/\\sqrt{2}}{27/2} = \\frac{\\sqrt{2}}{27}$, và $\\frac{2\\sqrt{2}}{27} \\cdot \\frac{1}{2} = \\frac{\\sqrt{2}}{27}$, khớp 100%!)*
  Làm tương tự cho $b, c$ rồi cộng theo vế (với $a + b + c = \\frac{3}{2}$):
  $$\\sum \\frac{\\sqrt{a}}{(2 - a)^2(2a + 5)} \\ge \\frac{2\\sqrt{2}}{27}(a + b + c) = \\frac{2\\sqrt{2}}{27} \\cdot \\frac{3}{2} = \\frac{\\sqrt{2}}{9}.$$
- **Bước 3 (Chứng minh và áp dụng BĐT cộng mẫu Engel cho $3$ số):**
  Với các số dương $y_1, y_2, y_3$, theo Bunyakovsky: $(1 + 1 + 1)(y_1 + y_2 + y_3) \\ge (1+1+1)^2 \\implies \\frac{1}{y_1} + \\frac{1}{y_2} + \\frac{1}{y_3} \\ge \\frac{9}{y_1 + y_2 + y_3}$.
  Áp dụng cho $\\sum \\frac{1}{a + b + \\frac{1}{2}}$:
  $$\\frac{1}{a + b + \\frac{1}{2}} + \\frac{1}{b + c + \\frac{1}{2}} + \\frac{1}{c + a + \\frac{1}{2}} \\ge \\frac{9}{2(a + b + c) + \\frac{3}{2}} = \\frac{9}{3 + \\frac{3}{2}} = 2.$$
- **Bước 4 (Kết luận):**
  Cộng hai đánh giá ta có $P \\ge 2 + \\frac{\\sqrt{2}}{9}$. Dấu bằng xảy ra khi và chỉ khi $a = b = c = \\frac{1}{2}$. Vậy $P_{\\min} = 2 + \\frac{\\sqrt{2}}{9}$.`,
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
