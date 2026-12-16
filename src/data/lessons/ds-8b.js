export default {
  id: 'ds-8b',
  title: 'Cauchy-Schwarz 2 tầng & Kỹ thuật Dồn biến cơ bản',
  part: 3,
  subject: 'Đại số & BĐT',
  level: 'Phân loại 8–10',
  examWeight: '1.0 – 1.5 điểm (Câu 4 Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  summary30s: {
    examTarget: 'Câu phân loại (Câu 4) Vòng 1 / Vòng 2 Chuyên KHTN (1.0 – 1.5 điểm)',
    coreIdea: 'Dùng Cauchy-Schwarz tầng 1 để biến tổng bậc cao trên tử thành bình phương $(A)^2$ đồng bậc, dùng Engel tầng 2 để gộp $3$ phân số thành $1$ phân số, rồi dồn biến về $1$ biến $t$ hoặc $2$ biến bằng nhau $f(a,b,c) \\ge f(a,t,t)$.',
  },
  symbolGlossary: [
    {
      symbol: 'Cauchy-Schwarz 2 tầng',
      meaning: 'Áp dụng Cauchy-Schwarz 2 lần liên tiếp: tầng 1 tạo bình phương ở từng tử số; tầng 2 dùng dạng Engel gộp cả 3 phân số.',
      example: '$2x^4 + 1 = x^4 + x^4 + 1 \\ge \\frac{(2x^2 + 1)^2}{3}$ (tầng 1) rồi $\\sum \\frac{(2x^2+1)^2}{Y_i} \\ge \\frac{(\\sum (2x^2+1))^2}{\\sum Y_i}$ (tầng 2).',
    },
    {
      symbol: 'Dồn biến $f(a,b,c) \\ge f(a,t,t)$',
      meaning: 'Thay hai biến $b, c$ bằng trung bình cộng $t = \\frac{b+c}{2}$ (hoặc $\\sqrt{bc}$) để giảm từ $3$ biến xuống còn $2$ biến $a, t$.',
      example: '$b^2 + c^2 \\ge 2\\left(\\frac{b+c}{2}\\right)^2 = 2t^2$, giữ nguyên tổng $b + c = 2t$.',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Dồn biến 3 biến về $f(a, t, t)$',
    statement: 'Cho $a, b, c > 0$ thỏa mãn $a + b + c = 3$. Chứng minh $a^2 + b^2 + c^2 \\ge 3$ bằng kỹ thuật dồn biến $t = \\frac{b+c}{2}$.',
    steps: [
      'Đặt $t = \\frac{b + c}{2} > 0$, khi đó $a + 2t = 3 \\implies 2t = 3 - a$.',
      'Dồn hai biến $b, c$ về $t$: $b^2 + c^2 - 2t^2 = b^2 + c^2 - \\frac{(b+c)^2}{2} = \\frac{(b - c)^2}{2} \\ge 0$.',
      'Suy ra $a^2 + b^2 + c^2 \\ge a^2 + 2t^2 = a^2 + \\frac{(3 - a)^2}{2} = \\frac{3a^2 - 6a + 9}{2} = \\frac{3(a - 1)^2 + 6}{2} \\ge 3$.',
      'Dấu bằng xảy ra khi và chỉ khi $b = c$ và $a = 1$, tức $a = b = c = 1$.',
    ],
  },
  mustProveBox: [
    'Khi dùng Cauchy-Schwarz tầng 1 thêm đại lượng vào tử (như $2x^4 + 1 = x^4 + x^4 + 1 \\ge \\frac{(2x^2+1)^2}{3}$), phải viết rõ phép chứng minh $(x^2 - 1)^2 \\ge 0$ hoặc Bunyakovsky 3 cặp số.',
    'Khi muốn đánh giá phân thức $\\frac{(\\dots)^2}{\\sum Y_i} \\ge \\dots$, bắt buộc phải tìm CHẶN TRÊN cho mẫu số $\\sum Y_i$ (mẫu càng lớn thì phân số càng nhỏ).',
  ],
  mistakeCompare: [
    {
      wrong: 'Sau khi dùng Engel ra $\\frac{(2t+3)^2}{\\sum Y_i}$, lại đi chặn DƯỚI $\\sum Y_i \\ge \\dots$ (làm đảo ngược chiều bất đẳng thức).',
      right: 'Phải chặn TRÊN mẫu số: $x^2y^2 + y^2z^2 + z^2x^2 \\le \\frac{(x^2+y^2+z^2)^2}{3}$ và $xy+yz+zx \\le x^2+y^2+z^2$ để giữ đúng chiều $\\ge$.',
    },
    {
      wrong: 'Dồn biến $f(a, b, c) \\ge f(a, t, t)$ xong nhưng không xét hết miền giá trị của biến còn lại $a$ (hoặc $t$).',
      right: 'Biến đổi biểu thức $f(a, t, t)$ về tam thức bậc hai hoặc bình phương $(t - 3)^2 \\ge 0$ đúng với mọi $t > 0$.',
    },
  ],
  callouts: [
    {
      type: 'intuition',
      title: '1. Trực giác cốt lõi: Ghép tầng tạo bình phương & Giảm số biến',
      content:
        'Cauchy-Schwarz dạng Engel đòi hỏi tử số phải là **bình phương** của một biểu thức. Nếu tử mới chỉ là tổng các lũy thừa (như $2x^4 + 1$), ta dùng Cauchy-Schwarz tầng 1 để nén thành $\\frac{(2x^2 + 1)^2}{3}$, rồi mới dùng Engel ở tầng 2. Còn dồn biến là cách giảm từ 3 biến về 2 biến bằng nhau $b = c = t$, sau đó quy về bài toán 1 biến quen thuộc.',
    },
    {
      type: 'theorem',
      title: '2. Hai công cụ dồn biến & chặn trên mẫu số',
      content:
        '- **Tạo bình phương ở tầng 1:** $x^4 + x^4 + 1 = (1^2+1^2+1^2)^{-1}(1+1+1)(x^4+x^4+1) \\ge \\frac{(2x^2+1)^2}{3}$.\n' +
        '- **Chặn trên mẫu số hay dùng:** $xy + yz + zx \\le x^2 + y^2 + z^2$ và $x^2y^2 + y^2z^2 + z^2x^2 \\le \\frac{(x^2+y^2+z^2)^2}{3}$.\n' +
        '- **Dồn biến trung bình cộng:** $t = \\frac{b+c}{2} \\implies b^2 + c^2 \\ge 2t^2$ và $bc \\le t^2$.',
    },
  ],
  examples: [
    {
      id: 'ds8b-ex1',
      title: 'Ví dụ 1 (Đề chính thức Chuyên KHTN 2023 Vòng 2 – Câu II.2)',
      statement: `Cho $x, y, z$ là những số thực dương. Tìm giá trị nhỏ nhất của biểu thức:
$$M = \\frac{x^{14} - x^6 + 3}{x^2 y^2 + zx + zy} + \\frac{y^{14} - y^6 + 3}{y^2 z^2 + xy + xz} + \\frac{z^{14} - z^6 + 3}{z^2 x^2 + yz + yx}$$`,
      hint: 'Sau khi hạ bậc tử số $a^{14} - a^6 + 3 \\ge 2a^4 + 1$ (bài ds-8a), dùng Cauchy-Schwarz tầng 1: $2x^4 + 1 \\ge \\frac{(2x^2+1)^2}{3}$, rồi dùng Engel tầng 2 và đặt $t = x^2 + y^2 + z^2$.',
      solution: `- **Bước 1 (Áp dụng kết quả hạ bậc):**
  Từ bài trước, với mọi $a > 0$ ta có $a^{14} - a^6 + 3 \\ge 2a^4 + 1$ (dấu bằng tại $a = 1$).
- **Bước 2 (Cauchy-Schwarz tầng 1 — Tạo bình phương trên tử):**
  Theo BĐT Bunyakovsky cho 3 số: $(1^2 + 1^2 + 1^2)(x^4 + x^4 + 1) \\ge (x^2 + x^2 + 1)^2 = (2x^2 + 1)^2$, suy ra:
  $$2x^4 + 1 \\ge \\frac{(2x^2 + 1)^2}{3}$$
  Làm tương tự cho $y, z$ ta thu được:
  $$M \\ge \\frac{1}{3}\\left(\\frac{(2x^2 + 1)^2}{x^2 y^2 + zx + zy} + \\frac{(2y^2 + 1)^2}{y^2 z^2 + xy + xz} + \\frac{(2z^2 + 1)^2}{z^2 x^2 + yz + yx}\\right)$$
- **Bước 3 (Cauchy-Schwarz tầng 2 — Dạng Engel):**
  Vì các mẫu số đều dương, áp dụng BĐT Engel:
  $$M \\ge \\frac{1}{3}\\cdot \\frac{(2x^2 + 2y^2 + 2z^2 + 3)^2}{x^2 y^2 + y^2 z^2 + z^2 x^2 + 2(xy + yz + zx)}$$
- **Bước 4 (Chặn trên mẫu số và dồn về 1 biến $t$):**
  Ta có $x^2 y^2 + y^2 z^2 + z^2 x^2 \\le \\frac{(x^2 + y^2 + z^2)^2}{3}$ và $xy + yz + zx \\le x^2 + y^2 + z^2$.
  Đặt $t = x^2 + y^2 + z^2 > 0$, khi đó mẫu số không vượt quá $\\frac{t^2}{3} + 2t$, suy ra:
  $$M \\ge \\frac{1}{3}\\cdot \\frac{(2t + 3)^2}{\\frac{t^2}{3} + 2t} = \\frac{(2t + 3)^2}{t^2 + 6t} = 3 + \\frac{4t^2 + 12t + 9 - 3t^2 - 18t}{t^2 + 6t} = 3 + \\frac{(t - 3)^2}{t^2 + 6t} \\ge 3$$
  Dấu bằng xảy ra khi và chỉ khi $x = y = z = 1$. Vậy $M_{\\min} = 3$.`,
      whyBox:
        'Tại sao ở tầng 1 phải tách $2x^4 + 1 = x^4 + x^4 + 1$ chứ không giữ $2x^4 + 1$? Vì để áp dụng Engel ở tầng 2, tử số BẮT BUỘC phải là bình phương của một biểu thức bậc hai theo $x$. Nhờ Bunyakovsky cho 3 số $(x^2, x^2, 1)$ với hệ số $(1, 1, 1)$, ta giữ đúng dấu bằng tại $x = 1$ (vì $x^2 = x^2 = 1$) và biến $2x^4 + 1$ thành $\\frac{(2x^2 + 1)^2}{3}$!',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh: Cauchy-Schwarz 2 tầng & Dồn biến',
    questions: [
      {
        id: 'ds8b-q1',
        prompt: 'Muốn tạo bình phương trên tử từ $x^4 + 2$ với điểm rơi $x = 1$, ta tách và áp dụng Bunyakovsky như thế nào để bảo toàn dấu bằng tại $x = 1$?',
        options: [
          '$x^4 + 1 + 1 \\ge \\frac{(x^2 + 2)^2}{3}$',
          '$x^4 + 2 \\ge 2\\sqrt{2}x^2$',
          '$x^4 + 2 \\ge \\frac{(x^2 + 1)^2}{2}$',
          '$x^4 + 2 \\ge (x^2 + 1)^2$',
        ],
        correctIndex: 0,
        explanation: 'Tách $x^4 + 1 + 1$: tại $x = 1$ cả ba số đều bằng $1$, nên $(1+1+1)(x^4+1+1) \\ge (x^2+1+1)^2 = (x^2+2)^2$.',
      },
      {
        id: 'ds8b-q2',
        prompt: 'Khi dồn biến $t = \\frac{b + c}{2}$ (với $b, c > 0$), cặp đánh giá nào sau đây là ĐÚNG?',
        options: [
          '$b^2 + c^2 \\le 2t^2$ và $bc \\ge t^2$',
          '$b^2 + c^2 \\ge 2t^2$ và $bc \\le t^2$',
          '$b^2 + c^2 \\ge t^2$ và $bc \\le 2t^2$',
          '$b^2 + c^2 = 2t^2$',
        ],
        correctIndex: 1,
        explanation: '$b^2 + c^2 \\ge \\frac{(b+c)^2}{2} = 2t^2$ và $bc \\le \\left(\\frac{b+c}{2}\\right)^2 = t^2$.',
      },
      {
        id: 'ds8b-q3',
        prompt: 'Để chứng minh $\\frac{A^2}{B} \\ge 3$ (với $A, B > 0$), bước đánh giá mẫu số $B$ đúng chiều là:',
        options: [
          'Tìm biểu thức $C$ sao cho $B \\ge C$',
          'Tìm biểu thức $C > 0$ sao cho $B \\le C$, rồi chứng minh $\\frac{A^2}{C} \\ge 3$',
          'Thay $B = 1$',
          'Cộng thêm $1$ vào $B$',
        ],
        correctIndex: 1,
        explanation: '$0 < B \\le C \\implies \\frac{A^2}{B} \\ge \\frac{A^2}{C}$.',
      },
    ],
  },
  exercises: [
    {
      id: 'ds8b-bt1',
      title: 'Bài 1 (Dồn biến $f(a,b,c) \\ge f(a, t, t)$)',
      source: 'Đề luyện thi Chuyên KHTN',
      statement: `Cho $a, b, c > 0$ thỏa mãn $a + b + c = 3$. Chứng minh rằng:
$$a^2 + b^2 + c^2 + abc \\ge 4$$`,
      hints: [
        'Cố định một biến nhỏ hơn hoặc bằng $1$ (hoặc biến $a$ sao cho $(b-1)(c-1) \\ge 0$ theo nguyên lý Dirichlet: trong 3 số $a-1, b-1, c-1$ luôn có 2 số cùng dấu, giả sử là $b-1$ và $c-1$).',
        'Khi $(b-1)(c-1) \\ge 0$, ta có $bc \\ge b + c - 1 = 2 - a$, và $b^2 + c^2 \\ge \\frac{(b+c)^2}{2} = \\frac{(3-a)^2}{2}$.',
      ],
      solution: `**Bước 1 (Dùng nguyên lý Dirichlet chọn 2 biến cùng phía với $1$):**
Trong ba số $a - 1,\\; b - 1,\\; c - 1$, theo nguyên lý Dirichlet luôn tồn tại hai số không âm hoặc cùng không dương. Không mất tính tổng quát giả sử $(b - 1)(c - 1) \\ge 0$.
Khai triển ra ta được:
$$bc - (b + c) + 1 \\ge 0 \\implies bc \\ge b + c - 1 = (3 - a) - 1 = 2 - a$$

**Bước 2 (Dồn $b^2 + c^2$ về biến $a$):**
Mặt khác, $b^2 + c^2 \\ge \\frac{(b + c)^2}{2} = \\frac{(3 - a)^2}{2}$.
Kết hợp hai đánh giá trên (với $a > 0$ nên $abc \\ge a(2 - a)$):
$$a^2 + b^2 + c^2 + abc \\ge a^2 + \\frac{(3 - a)^2}{2} + a(2 - a)$$

**Bước 3 (Rút gọn thành bình phương theo $a$):**
$$VT \\ge \\frac{2a^2 + 9 - 6a + a^2 + 4a - 2a^2}{2} = \\frac{a^2 - 2a + 9}{2} = \\frac{(a - 1)^2 + 8}{2} \\ge 4$$
Dấu bằng xảy ra khi và chỉ khi $a = b = c = 1$.`,
    },
    {
      id: 'ds8b-bt2',
      title: 'Bài 2 (Cauchy-Schwarz 2 tầng thuần túy)',
      source: 'Đề ôn tập Phân loại Vòng 2 KHTN',
      statement: `Cho $a, b, c > 0$. Chứng minh rằng:
$$\\frac{a^4 + 1}{b + c} + \\frac{b^4 + 1}{c + a} + \\frac{c^4 + 1}{a + b} \\ge \\frac{(a^2 + b^2 + c^2 + 3)^2}{4(a + b + c)}$$`,
      hints: [
        'Tầng 1: Áp dụng Bunyakovsky $a^4 + 1 \\ge \\frac{(a^2 + 1)^2}{2}$ cho từng tử số.',
        'Tầng 2: Áp dụng BĐT dạng Engel cho 3 phân thức $\\sum \\frac{(a^2 + 1)^2}{b + c}$.',
      ],
      solution: `**Bước 1 (Tầng 1 — Tạo bình phương trên tử):**
Với mọi $a > 0$, theo Bunyakovsky $2$ số: $(1^2 + 1^2)(a^4 + 1^2) \\ge (a^2 + 1)^2 \\implies a^4 + 1 \\ge \\frac{(a^2 + 1)^2}{2}$.
Thiết lập tương tự cho $b, c$:
$$VT \\ge \\frac{1}{2}\\left(\\frac{(a^2 + 1)^2}{b + c} + \\frac{(b^2 + 1)^2}{c + a} + \\frac{(c^2 + 1)^2}{a + b}\\right)$$

**Bước 2 (Tầng 2 — Dạng Engel):**
Vì các mẫu thức $b + c,\\; c + a,\\; a + b > 0$, áp dụng BĐT Cauchy-Schwarz dạng Engel:
$$VT \\ge \\frac{1}{2} \\cdot \\frac{(a^2 + 1 + b^2 + 1 + c^2 + 1)^2}{(b + c) + (c + a) + (a + b)} = \\frac{(a^2 + b^2 + c^2 + 3)^2}{4(a + b + c)}$$
Dấu bằng xảy ra khi $a = b = c = 1$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Cauchy-Schwarz 2 tầng & Dồn biến', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Cauchy-Schwarz 2 tầng', level: 1, x: 100, y: 140 },
      { id: 'n2', label: 'Dồn biến', level: 1, x: 460, y: 140 },
      { id: 'n1-1', label: 'Tạo bình phương ở tử rồi dùng Engel', level: 2, x: 60, y: 260 },
      { id: 'n2-1', label: 'Đưa 3 biến về f(a, t, t) hoặc 1 biến t', level: 2, x: 460, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'n1', target: 'n1-1' },
      { id: 'e4', source: 'n2', target: 'n2-1' },
    ],
  },
};
