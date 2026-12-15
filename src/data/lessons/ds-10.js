export default {
  id: 'ds-10',
  title: 'Giải PT & HPT bằng đánh giá Bất đẳng thức hai vế',
  part: 1,
  subject: 'Đại số & BĐT',
  level: 'Nâng cao',
  examWeight: '1.5 – 2.0 điểm (Câu 1 Vòng 1 & Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  callouts: [
    {
      type: 'intuition',
      title: '1. Trực giác cốt lõi',
      content:
        'Khi hai vế phương trình khác hẳn dạng thức (một bên toàn căn thức, một bên là đa thức bậc hai/bậc bốn), phép biến đổi tương đương thường đi vào ngõ cụt. Nếu kẹp được một vế luôn $\\le M$ và vế kia luôn $\\ge M$, bài toán lập tức thu gọn về việc giải điều kiện xảy ra dấu bằng.',
    },
    {
      type: 'theorem',
      title: '2. Từ khóa cốt lõi & Công thức bắt buộc nhớ',
      content:
        '- **Cô-si (AM-GM) ghép hằng số điểm rơi:** $\\sqrt{A\\cdot k} \\le \\frac{A + k}{2}$ (chọn $k$ sao cho tại điểm rơi $x_0$ thì $A(x_0) = k$).\n' +
        '- **Bunyakovsky (Cauchy-Schwarz) 2 cặp số:** $(ax + by)^2 \\le (a^2 + b^2)(x^2 + y^2)$, dấu bằng khi $\\frac{x}{a} = \\frac{y}{b}$ (hoặc $ay = bx$).\n' +
        '- **Kẹp miền xác định:** Tận dụng $A \\ge 0$, $x^2 \\ge 0$, hoặc $(x - a)^2 \\ge 0$.\n' +
        '- **Chặn tích theo tổng bình phương:** $|xy| \\le \\frac{x^2 + y^2}{2}$ để kẹp $xy$ giữa hai cận trên và dưới.',
    },
    {
      type: 'mindset',
      title: '3. Dấu hiệu nhận diện & Mẹo nhìn hướng giải trong 2 phút đầu',
      content:
        '- Hai căn thức dạng $\\sqrt{x - a} + \\sqrt{b - x}$ có tổng dưới căn bằng hằng số $b - a$ đứng đối diện với tam thức bậc hai đạt cực tiểu tại đúng trung điểm $x_0 = \\frac{a+b}{2}$.\n' +
        '- Phương trình hoặc hệ phương trình có ẩn nằm cả dưới căn lẫn ở bậc chẵn mà nhẩm nhanh thấy chỉ có 1 hoặc 2 nghiệm đối xứng (như cặp $(1; 1), (-1; -1)$).\n' +
        '- Miền xác định bị kẹp hẹp khiến hai vế chỉ chạm nhau tại một điểm biên duy nhất.',
    },
    {
      type: 'warning',
      title: '4. Bẫy mất điểm oan phòng thi KHTN',
      content:
        '- **Dấu bằng không xảy ra đồng thời:** Đánh giá $VT \\le M$ (tại $x = 2$) và $VP \\ge M$ (tại $x = 3$) mà kết luận $x = 2$ là sai hoàn toàn; hai dấu bằng phải trùng tại cùng một bộ ẩn (nếu lệch thì vô nghiệm).\n' +
        '- **Quên điều kiện không âm trước khi bình phương/lấy căn:** Trước khi suy ra $A \\le B$ từ $A^2 \\le B^2$, phải chứng minh rõ $B \\ge 0$.\n' +
        '- **Sót nghiệm đối xứng âm:** Từ $x^2 = y^2$ phải chia đủ $x = y$ và $x = -y$; từ $xy = 1, x^2+y^2 = 2$ phải lấy đủ $(1;1)$ và $(-1;-1)$.',
    },
  ],
  examples: [
    {
      id: 'ds10-ex1',
      title: 'Ví dụ 1 (Đánh giá AM-GM và tam thức bậc hai)',
      statement:
        'Giải phương trình:\n$$\\sqrt{x - 2} + \\sqrt{4 - x} = x^2 - 6x + 11.$$',
      hint: 'Điểm rơi ở trung điểm $x = 3$; dùng Cô-si $\\sqrt{1\\cdot(x-2)} \\le \\frac{1 + x - 2}{2}$ và $\\sqrt{1\\cdot(4-x)} \\le \\frac{1 + 4 - x}{2}$.',
      solution:
        'Điều kiện xác định: $2 \\le x \\le 4$.\n\n' +
        'Áp dụng bất đẳng thức Cô-si cho hai số không âm $1$ và $x - 2$, rồi cho hai số không âm $1$ và $4 - x$:\n' +
        '$$\\sqrt{1\\cdot(x - 2)} \\le \\frac{1 + (x - 2)}{2} = \\frac{x - 1}{2}, \\quad \\sqrt{1\\cdot(4 - x)} \\le \\frac{1 + (4 - x)}{2} = \\frac{5 - x}{2}.$$\n' +
        'Cộng theo vế hai bất đẳng thức trên ta được:\n' +
        '$$\\sqrt{x - 2} + \\sqrt{4 - x} \\le \\frac{x - 1 + 5 - x}{2} = 2.$$\n' +
        'Dấu bằng xảy ra khi đồng thời $x - 2 = 1$ và $4 - x = 1$, tức là $x = 3$.\n\n' +
        'Xét vế phải:\n' +
        '$$x^2 - 6x + 11 = (x - 3)^2 + 2 \\ge 2.$$\n' +
        'Dấu bằng xảy ra khi và chỉ khi $x = 3$.\n\n' +
        'Do đó $VT \\le 2 \\le VP$, nên phương trình tương đương với cả hai dấu bằng cùng xảy ra tại $x = 3$ (thỏa mãn $2 \\le x \\le 4$). Vậy tập nghiệm là $S = \\{3\\}$.',
    },
    {
      id: 'ds10-ex2',
      title: 'Ví dụ 2 (Hệ phương trình đánh giá Bunyakovsky qua biến phụ)',
      statement:
        'Giải hệ phương trình:\n$$\\begin{cases} x^2 + y^2 = 2 \\\\ (x + y)^2\\sqrt{3 + xy} = 8 \\end{cases}$$',
      hint: 'Từ $x^2+y^2 = 2$, chặn $xy \\le \\frac{x^2+y^2}{2} = 1$ và dùng $(x+y)^2 \\le 2(x^2+y^2) = 4$ (Bunyakovsky).',
      solution:
        'Từ phương trình (1) có $x^2 + y^2 = 2$. Áp dụng bất đẳng thức $(x - y)^2 \\ge 0 \\iff 2xy \\le x^2 + y^2 = 2 \\implies xy \\le 1$.\n' +
        'Đồng thời $(x + y)^2 \\ge 0 \\implies 2xy \\ge -(x^2 + y^2) = -2 \\implies xy \\ge -1$. Vậy $3 + xy \\ge 2 > 0$ nên phương trình (2) luôn xác định.\n\n' +
        'Áp dụng bất đẳng thức Bunyakovsky cho cặp $(1; 1)$ và $(x; y)$:\n' +
        '$$(x + y)^2 \\le (1^2 + 1^2)(x^2 + y^2) = 2 \\cdot 2 = 4.$$\n' +
        'Mặt khác, vì $xy \\le 1$ nên $3 + xy \\le 4 \\implies \\sqrt{3 + xy} \\le 2$.\n\n' +
        'Vì cả $(x+y)^2 \\ge 0$ và $\\sqrt{3 + xy} > 0$, nhân hai bất đẳng thức cùng chiều không âm ta được:\n' +
        '$$(x + y)^2\\sqrt{3 + xy} \\le 4 \\cdot 2 = 8.$$\n' +
        'Dấu bằng xảy ra khi và chỉ khi:\n' +
        '$$\\begin{cases} x = y \\\\ xy = 1 \\\\ x^2 + y^2 = 2 \\end{cases} \\iff x = y = 1 \\text{ hoặc } x = y = -1.$$\n' +
        'Thử lại cả hai cặp $(1; 1)$ và $(-1; -1)$ vào hệ ban đầu đều thỏa mãn. Vậy nghiệm của hệ là $(x; y) \\in \\{(1; 1), (-1; -1)\\}$.',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Đánh giá BĐT hai vế',
    subtitle: 'Kiểm tra phản xạ kẹp cận và chọn hằng số điểm rơi Cô-si',
    questions: [
      {
        id: 'ds10-q1',
        prompt: 'Với phương trình $\\sqrt{x - 1} + \\sqrt{3 - x} = x^2 - 4x + 7$, kết luận nhanh tập nghiệm trong 5 giây?',
        options: ['$S = \\{2\\}$', '$S = \\{1; 3\\}$', '$S = \\varnothing$', '$S = \\{2; 3\\}$'],
        correctIndex: 2,
        explanation: 'Trên $1 \\le x \\le 3$, Bunyakovsky cho $VT \\le \\sqrt{2(x - 1 + 3 - x)} = 2$, còn $VP = (x - 2)^2 + 3 \\ge 3$. Vì $VT \\le 2 < 3 \\le VP$ nên phương trình vô nghiệm.',
      },
      {
        id: 'ds10-q2',
        prompt: 'Dùng Cô-si $\\sqrt{x\\cdot 1} \\le \\frac{x + 1}{2}$ để đánh giá phương trình có cực trị tại $x = 4$ sẽ gặp lỗi gì?',
        options: [
          'Vi phạm điều kiện $x \\ge 0$',
          'Dấu bằng chỉ xảy ra tại $x = 1$, đánh giá bị lỏng và không khóa được nghiệm tại $x = 4$',
          'Làm đổi chiều bất đẳng thức',
          'Không cộng được hai vế',
        ],
        correctIndex: 1,
        explanation: 'Muốn điểm rơi tại $x = 4$ phải ghép với hằng số $4$: $\\sqrt{x \\cdot 4} \\le \\frac{x + 4}{2}$, tức $\\sqrt{x} \\le \\frac{x + 4}{4}$.',
      },
    ],
  },
  mindMap: {
    nodes: [
      { id: 'root', label: 'Đánh giá BĐT hai vế', level: 0, x: 340, y: 20 },
      { id: 'n1', label: 'Công cụ kẹp', level: 1, x: 100, y: 140 },
      { id: 'n2', label: 'Điều kiện dấu bằng', level: 1, x: 340, y: 140 },
      { id: 'n3', label: 'Bẫy thường gặp', level: 1, x: 580, y: 140 },
      { id: 'n1-1', label: 'AM-GM điểm rơi & Bunyakovsky', level: 2, x: 60, y: 260 },
      { id: 'n2-1', label: 'Phải xảy ra ĐỒNG THỜI tại cùng bộ ẩn', level: 2, x: 320, y: 260 },
      { id: 'n3-1', label: 'Sót nghiệm đối xứng âm (-1; -1)', level: 2, x: 580, y: 260 },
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
