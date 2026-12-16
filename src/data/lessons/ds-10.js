export default {
  id: 'ds-10',
  title: 'Giải PT & HPT bằng đánh giá Bất đẳng thức hai vế',
  part: 3,
  subject: 'Đại số & BĐT',
  level: 'Nâng cao',
  examWeight: '1.5 – 2.0 điểm (Câu 1 Vòng 1 & Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  summary30s: {
    examTarget: 'Câu 1 Vòng 1 hoặc Vòng 2 Chuyên KHTN (1.5 – 2.0 điểm)',
    coreIdea: 'Kẹp một vế $\\le c$ và vế còn lại $\\ge c$ bằng AM-GM hoặc Bunyakovsky (Cauchy-Schwarz). Phương trình chỉ có nghiệm khi cả hai vế cùng đạt dấu bằng tại cùng một giá trị $x$.',
  },
  symbolGlossary: [
    {
      symbol: '$VT \\le c \\le VP$',
      meaning: 'Vế trái không vượt quá hằng số $c$, còn vế phải không nhỏ hơn $c$.',
      example: 'Nếu $VT \\le 2$ và $VP \\ge 2$ thì $VT = VP \\iff VT = 2$ và $VP = 2$.',
    },
    {
      symbol: 'Điểm rơi kép',
      meaning: 'Giá trị $x_0$ (hoặc $(x_0; y_0)$) làm đồng thời tất cả các bất đẳng thức thành dấu bằng.',
      example: 'Ở $\\sqrt{x-2} + \\sqrt{4-x} \\le 2$, dấu bằng xảy ra khi $x-2 = 4-x \\iff x = 3$.',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Kẹp qua hằng số $c = 2$',
    statement: 'Giải phương trình $\\sqrt{x - 1} + \\sqrt{3 - x} = x^2 - 4x + 6$.',
    steps: [
      'ĐKXĐ: $1 \\le x \\le 3$.',
      'Áp dụng BĐT Bunyakovsky (hoặc AM-GM) cho vế trái: $VT^2 \\le (1^2 + 1^2)(x - 1 + 3 - x) = 4 \\implies VT \\le 2$.',
      'Vế phải: $VP = (x - 2)^2 + 2 \\ge 2$ với mọi $x$.',
      'Suy ra $VT = VP \\iff \\begin{cases} x - 1 = 3 - x \\\\ x - 2 = 0 \\end{cases} \\iff x = 2$ (thỏa mãn ĐKXĐ).',
    ],
  },
  mustProveBox: [
    'Khi dùng BĐT Bunyakovsky $(a + b)^2 \\le 2(a^2 + b^2)$ hay AM-GM trong bài thi Chuyên KHTN, chỉ cần biến đổi tương đương $(a - b)^2 \\ge 0$ trong 1 dòng là đủ an toàn tuyệt đối.',
    'Phải kiểm tra điều kiện xảy ra dấu bằng của TẤT CẢ các BĐT đã dùng xem chúng có giao nhau tại cùng một nghiệm hay không.',
  ],
  mistakeCompare: [
    {
      wrong: 'Thấy $VT \\le 2$ và $VP \\ge 2$ rồi chỉ giải $VP = 2$ mà không kiểm tra dấu bằng của $VT = 2$.',
      right: 'Phải giải hệ điều kiện dấu bằng của cả hai vế ($VT = 2$ và $VP = 2$) và kiểm tra chúng khớp nhau.',
    },
    {
      wrong: 'Dùng AM-GM tách $\\sqrt{x} \\le \\frac{x+1}{2}$ khi điểm rơi thực tế là $x = 4$, dẫn đến lệch hằng số.',
      right: 'Thử nghiệm $x_0 = 4$ trước, ghép $\\sqrt{x \\cdot 4} \\le \\frac{x+4}{2} \\implies \\sqrt{x} \\le \\frac{x+4}{4}$ để dấu bằng rơi đúng tại $x = 4$.',
    },
  ],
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
      whyBox:
        'Làm sao biết hằng số kẹp là $c = 2$? Nhìn hai căn $\\sqrt{x-2}$ và $\\sqrt{4-x}$ có tổng biểu thức dưới căn bằng $(x-2)+(4-x) = 2$ (hằng số!), nên trung điểm đối xứng là $x = 3$. Thay $x = 3$ vào hai vế đều ra $2$: đó chính là dấu hiệu kinh điển của nghiệm kép tiếp xúc $VT \\le 2 \\le VP$.',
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
      whyBox:
        'Tại sao trong hệ đối xứng này lại nghĩ ra đánh giá $x^2 + y^2 \\ge 2|xy|$ rồi tách $x^3 + y^3$? Khi thấy bậc cao không phân tích nhân tử được nhưng thay $(1;1)$ và $(-1;-1)$ vào thỏa mãn, ta thử tính giá trị ở gần $(1;1)$ (ví dụ $x=1, y=0.9$) để xem một vế luôn lớn hơn hoặc bằng vế kia. Việc ghép $(x-y)^2 \\ge 0$ hoặc $(x^2-1)^2 \\ge 0$ chính là cách hợp thức hóa dấu bằng kép đó.',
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
      {
        id: 'ds10-q3',
        prompt: 'Với mọi $x \\in [1; 5]$, giá trị lớn nhất của $A = \\sqrt{x - 1} + \\sqrt{5 - x}$ bằng:',
        options: ['$2$', '$2\\sqrt{2}$', '$4$', '$\\sqrt{6}$'],
        correctIndex: 1,
        explanation: 'Theo Bunyakovsky: $A^2 \\le (1^2 + 1^2)(x - 1 + 5 - x) = 8 \\implies A \\le 2\\sqrt{2}$, dấu bằng tại $x = 3$.',
      },
    ],
  },
  exercises: [
    {
      id: 'ds10-bt1',
      title: 'Bài 1 (Kẹp hằng số qua điểm rơi đối xứng)',
      source: 'Đề ôn tập Chuyên KHTN',
      statement: `Giải phương trình:
$$\\sqrt{2x + 2} + \\sqrt{6 - 2x} = x^2 - 2x + 5$$`,
      hints: [
        'ĐKXĐ: $-1 \\le x \\le 3$. Thử trung điểm $x = 1$ thấy hai vế đều bằng $4$.',
        'Dùng Bunyakovsky $(a+b)^2 \\le 2(a^2+b^2)$ đánh giá $VT \\le 4$, và viết $VP = (x - 1)^2 + 4 \\ge 4$.',
      ],
      solution: `**Bước 1:** ĐKXĐ: $-1 \\le x \\le 3$. Thử tại $x = 1$: $VT = 2 + 2 = 4$, $VP = 1 - 2 + 5 = 4$.

**Bước 2:** Đánh giá vế trái bằng BĐT $(a + b)^2 \\le 2(a^2 + b^2)$:
$$VT^2 = \\left(\\sqrt{2x + 2} + \\sqrt{6 - 2x}\\right)^2 \\le 2(2x + 2 + 6 - 2x) = 16 \\implies VT \\le 4$$
Dấu bằng xảy ra khi $2x + 2 = 6 - 2x \\iff x = 1$.

**Bước 3:** Đánh giá vế phải:
$$VP = (x - 1)^2 + 4 \\ge 4$$
Dấu bằng xảy ra khi $x = 1$.
Vậy $VT \\le 4 \\le VP$, dấu bằng đồng thời xảy ra tại $x = 1$ (thỏa mãn ĐKXĐ). Tập nghiệm $S = \\{1\\}$.`,
    },
    {
      id: 'ds10-bt2',
      title: 'Bài 2 (Tiếp xúc cực tiểu tại điểm rơi $x = 4$)',
      source: 'Đề luyện thi Chuyên KHTN',
      statement: `Giải phương trình:
$$x + \\frac{32}{x} + 4\\sqrt{x} = 20$$`,
      hints: [
        'ĐKXĐ: $x > 0$. Nhẩm thấy $x = 4$ thỏa mãn ($4 + 8 + 8 = 20$).',
        'Đặt $t = \\sqrt{x} > 0$, quy đồng rồi phân tích thành nhân tử $(t - 2)^2(t^2 + 8t + 8) = 0$.',
      ],
      solution: `**Bước 1:** ĐKXĐ: $x > 0$. Đặt $t = \\sqrt{x} > 0 \\implies x = t^2$.
Phương trình trở thành:
$$t^2 + \\frac{32}{t^2} + 4t - 20 = 0 \\iff \\frac{t^4 + 4t^3 - 20t^2 + 32}{t^2} = 0$$

**Bước 2:** Phân tích tử thức thành nhân tử tại điểm tiếp xúc $t = 2$:
$$t^4 + 4t^3 - 20t^2 + 32 = (t - 2)^2(t^2 + 8t + 8)$$
*(Hoặc đánh giá trực tiếp bằng BĐT: $x + \\frac{16}{x} + \\frac{16}{x} + 2\\sqrt{x} + 2\\sqrt{x} \\ge 20$).*

**Bước 3:** Vì $t > 0$ nên $t^2 + 8t + 8 > 0$, suy ra $(t - 2)^2 = 0 \\iff t = 2 \\iff x = 4$ (thỏa mãn ĐKXĐ).
Vậy phương trình có nghiệm duy nhất $x = 4$.`,
    },
  ],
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
