export default {
  id: 'so-10',
  title: 'Định lý Viète: Biểu thức đối xứng & Kỹ thuật Hạ bậc không đối xứng',
  part: 2,
  subject: 'Toán Sở HN',
  level: 'Nâng cao',
  examWeight: '0.5 – 0.75 điểm (Câu III.3 Đề Sở Hà Nội)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Định lý Viète & Hạ bậc không đối xứng',
    subtitle: 'Kiểm tra phản xạ tận dụng tích x₁x₂ = 1 và điều kiện trước khi khử mẫu',
    questions: [
      {
        id: 'so10-q1',
        prompt: 'Phương trình $x^2 - 3x + 1 = 0$ có hai nghiệm $x_1, x_2$. Để rút gọn nhanh biểu thức $Q = \\frac{3x_2 - 1}{x_1} + \\frac{3x_1}{x_2} - x_1$, chìa khóa gọn nhất là gì?',
        options: [
          'Quy đồng mẫu chung $x_1 x_2$ rồi tính $x_1^3 + x_2^3$',
          'Giải công thức nghiệm tìm $x_1 = \\frac{3+\\sqrt{5}}{2}$ rồi thay trực tiếp',
          'Dùng $x_1 x_2 = 1 \\implies \\frac{1}{x_1} = x_2$ và $\\frac{1}{x_2} = x_1$ để khử sạch mẫu ngay lập tức',
          'Bình phương hai vế',
        ],
        correctIndex: 2,
        explanation: 'Vì $x_1 x_2 = 1$ nên $\\frac{1}{x_1} = x_2$ và $\\frac{1}{x_2} = x_1$. Thay vào lập tức biến $Q = (3x_2 - 1)x_2 + 3x_1^2 - x_1 = 3(x_1^2 + x_2^2) - (x_1 + x_2) = 18$ chỉ sau $2$ dòng!',
      },
      {
        id: 'so10-q2',
        prompt: 'Trước khi nhân khử mẫu hoặc quy đồng biểu thức có $x_1, x_2$ ở mẫu, ta **bắt buộc** phải chỉ ra điều gì để không bị trừ điểm?',
        options: [
          'Chỉ cần viết $\\Delta > 0$',
          'Chỉ ra $x_1 x_2 = \\frac{c}{a} \\neq 0 \\implies x_1 \\neq 0, x_2 \\neq 0$',
          'Chỉ ra $x_1 + x_2 \\neq 0$',
          'Không cần giải thích gì thêm',
        ],
        correctIndex: 1,
        explanation: 'Nghiệm nằm ở mẫu phải được khẳng định khác $0$ tường minh từ $x_1 x_2 = \\frac{c}{a} \\neq 0$ (hoặc $ac < 0$).',
      },
    ],
  },
  callouts: [
    {
      type: 'intuition',
      title: 'Hình dung đơn giản trước khi vào công thức',
      content: `- Định lý Viète giống như việc bạn biết **tổng cân nặng** ($S = x_1 + x_2$) và **tích cân nặng** ($P = x_1 x_2$) của hai bạn mà không cần cân riêng từng người.
- Nếu đề cho một biểu thức **lệch vai** (không đối xứng giữa $x_1$ và $x_2$), bạn có 3 "chiêu" làm nó cân xứng trở lại:
  1. Nếu $x_1 x_2 = 1$, lập tức thay $\\frac{1}{x_1} = x_2$ và $\\frac{1}{x_2} = x_1$ để bay sạch mẫu số!
  2. Nếu có $x_1^2$ đứng lẻ loi, nhớ rằng $x_1$ là nghiệm của phương trình gốc nên $ax_1^2 = -bx_1 - c$ — thay vào là hạ bậc ngay xuống bậc nhất!
  3. Nếu gặp hệ thức bậc nhất lệch hệ số $px_1 + qx_2 = r$ ($p \\neq q$), ghép thẳng với $x_1 + x_2 = S$ thành hệ bậc nhất tìm $x_1, x_2$ rồi thay vào $x_1 x_2 = P$.`,
    },
    {
      type: 'theorem',
      title: '5 kỹ thuật xử lý mọi biểu thức Định lý Viète',
      content: `Xét phương trình bậc hai $ax^2 + bx + c = 0$ ($a \\neq 0$) có $\\Delta = b^2 - 4ac \\ge 0$ (hoặc $> 0$ khi cần 2 nghiệm phân biệt), tổng $S = x_1 + x_2 = -\\frac{b}{a}$ và tích $P = x_1 x_2 = \\frac{c}{a}$:

1. **Quy về tổng – tích với biểu thức đối xứng:**
$$x_1^2 + x_2^2 = S^2 - 2P, \\qquad x_1^3 + x_2^3 = S^3 - 3SP, \\qquad (x_1 - x_2)^2 = S^2 - 4P = \\frac{\\Delta}{a^2}.$$
2. **Hạ bậc biểu thức không đối xứng bằng chính phương trình gốc:** Vì $x_1$ là nghiệm nên $ax_1^2 = -bx_1 - c$; thay trực tiếp để hạ bậc $x_1^2$ xuống bậc nhất sao cho ghép đôi được với $x_2$. Đặc biệt khi $x_1 x_2 = 1$ (như đề Hà Nội 2026), dùng ngay $\\frac{1}{x_1} = x_2$ và $\\frac{1}{x_2} = x_1$.
3. **Giải hệ phương trình cho biểu thức bậc nhất lệch hệ số ($px_1 + qx_2 = r$, $p \\neq q$):** Ghép trực tiếp với $x_1 + x_2 = S$ giải tìm $x_1, x_2$ theo $m$, rồi thế vào $x_1 x_2 = P$.
4. **Xử lý dấu giá trị tuyệt đối:** Với $|x_1 - x_2| = k$ ($k \\ge 0$), bình phương hai vế ra $S^2 - 4P = k^2$. Với $|x_1| + |x_2| = k$ ($k \\ge 0$), bình phương hai vế ra $S^2 - 2P + 2|P| = k^2$ rồi chia hai trường hợp $P \\ge 0$ và $P < 0$.
5. **Xử lý biểu thức chứa căn $\\sqrt{x_1} + \\sqrt{x_2} = k$ hoặc $|\\sqrt{x_1} - \\sqrt{x_2}| = k$:** Đặt đủ điều kiện tồn tại căn $x_1 \\ge 0, x_2 \\ge 0 \\iff \\Delta \\ge 0, S \\ge 0, P \\ge 0$ (và $k \\ge 0$), rồi mới bình phương hai vế ra $S \\pm 2\\sqrt{P} = k^2$.`,
    },
    {
      type: 'warning',
      title: 'Bẫy mất điểm oan ở Câu III.3 Viète',
      content: `- **Quên chứng minh $\\Delta > 0$ (hoặc $ac < 0$)** trước khi áp dụng Viète.
- **Quên lập luận $x_1 \\neq 0, x_2 \\neq 0$** khi nghiệm nằm ở mẫu thức.
- **Nhầm dấu $S = -\\frac{b}{a}$** thành $\\frac{b}{a}$.`,
    },
  ],
  examples: [
    {
      id: 'so10-ex1',
      title: 'Ví dụ 1 (Đề chính thức Sở GD&ĐT Hà Nội năm 2025 – Câu III.3)',
      statement: `Biết phương trình bậc hai $x^2 + 8x - 6 = 0$ có hai nghiệm $x_1$ và $x_2$, tìm tất cả các giá trị của $m$ thỏa mãn:
$$\\frac{70 - mx_1^2}{x_2} = x_1 + mx_2.$$`,
      hint: `Kiểm tra $ac = -6 < 0$ để khẳng định đồng thời hai nghiệm phân biệt và $x_1, x_2 \\neq 0$. Nhân hai vế với $x_2$ rồi chuyển vế gom được $m(x_1^2 + x_2^2) = 70 - x_1 x_2$.`,
      solution: `- Phương trình $x^2 + 8x - 6 = 0$ có $a \\cdot c = 1 \\cdot (-6) = -6 < 0$ nên luôn có hai nghiệm phân biệt $x_1, x_2$ trái dấu (suy ra $x_1 \\neq 0, x_2 \\neq 0$).
- Theo định lý Viète, ta có $x_1 + x_2 = -8$ và $x_1 x_2 = -6$.
- Vì $x_2 \\neq 0$, nhân hai vế đẳng thức đề bài với $x_2$, ta được:
$$70 - mx_1^2 = x_1 x_2 + mx_2^2 \\iff m(x_1^2 + x_2^2) = 70 - x_1 x_2.$$
- Ta tính $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = (-8)^2 - 2(-6) = 64 + 12 = 76$.
- Thay vào phương trình trên:
$$76m = 70 - (-6) \\iff 76m = 76 \\iff m = 1.$$
- **Kết luận:** Vậy $m = 1$.`,
    },
    {
      id: 'so10-ex2',
      title: 'Ví dụ 2 (Đề chính thức Sở GD&ĐT Hà Nội năm 2026 – Câu III.3 – Biểu thức không đối xứng)',
      statement: `Biết phương trình bậc hai $x^2 - 3x + 1 = 0$ có hai nghiệm phân biệt $x_1$ và $x_2$, tính giá trị của biểu thức:
$$Q = \\frac{3x_2 - 1}{x_1} + \\frac{3x_1}{x_2} - x_1.$$`,
      hint: `Tận dụng ngay tích Viète $x_1 x_2 = 1 \\implies \\frac{1}{x_1} = x_2$ và $\\frac{1}{x_2} = x_1$ để khử sạch mẫu và đưa $Q$ về dạng đối xứng hoàn hảo.`,
      solution: `- Phương trình $x^2 - 3x + 1 = 0$ có $\\Delta = (-3)^2 - 4 \\cdot 1 \\cdot 1 = 5 > 0$ nên có hai nghiệm phân biệt $x_1, x_2$.
- Theo định lý Viète, ta có $x_1 + x_2 = 3$ và $x_1 x_2 = 1$.
- Vì $x_1 x_2 = 1 \\neq 0$ nên $x_1 \\neq 0, x_2 \\neq 0$, đồng thời $\\frac{1}{x_1} = x_2$ và $\\frac{1}{x_2} = x_1$.
- Thay vào biểu thức $Q$:
$$Q = (3x_2 - 1) \\cdot \\frac{1}{x_1} + 3x_1 \\cdot \\frac{1}{x_2} - x_1 = (3x_2 - 1)x_2 + 3x_1 \\cdot x_1 - x_1 = 3x_2^2 - x_2 + 3x_1^2 - x_1 = 3(x_1^2 + x_2^2) - (x_1 + x_2).$$
- Mà $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = 3^2 - 2 \\cdot 1 = 7$.
- Do đó $Q = 3 \\cdot 7 - 3 = 18$.
- **Kết luận:** Vậy $Q = 18$. *(Mẹo Casio: giải PT lưu $x_1, x_2$ vào biến A, B rồi bấm trực tiếp biểu thức $Q$ kiểm chứng ra đúng $18$!)*`,
    },
  ],
  exercises: [
    {
      id: 'so10-bt1',
      title: 'Bài 1',
      source: 'Ôn thi Sở Hà Nội – Hạ bậc không đối xứng',
      statement: `Cho phương trình $x^2 - 5x + 3 = 0$ có hai nghiệm phân biệt $x_1, x_2$. Không giải phương trình, hãy tính giá trị của biểu thức $A = x_1^2 + 5x_2 - 3$.`,
      hint: `Vì $x_1$ là nghiệm nên $x_1^2 = 5x_1 - 3$. Thay vào $A$ ta được $A = 5(x_1 + x_2) - 6$.`,
      answer: `$x_1 + x_2 = 5 \\implies A = 5 \\cdot 5 - 6 = 19$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Định lý Viète & Hạ bậc', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Điều kiện tiên quyết', level: 1, x: 50, y: 140 },
      { id: 'n2', label: 'Biểu thức đối xứng', level: 1, x: 270, y: 140 },
      { id: 'n3', label: 'Biểu thức không đối xứng', level: 1, x: 500, y: 140 },
      { id: 'n1-1', label: 'Δ > 0 (hoặc ac < 0) & x₁,x₂ ≠ 0', level: 2, x: 20, y: 260 },
      { id: 'n2-1', label: 'x₁²+x₂² = S²−2P; (x₁−x₂)² = S²−4P', level: 2, x: 250, y: 260 },
      { id: 'n3-1', label: 'Hạ bậc ax₁² = −bx₁−c; 1/x₁ = x₂', level: 2, x: 485, y: 260 },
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
