export default {
  id: 'ds-3',
  title: 'BĐT AM-GM (Cô-si) & Cauchy-Schwarz (Dạng Engel)',
  part: 3,
  subject: 'Đại số & BĐT',
  level: 'Nền tảng',
  examWeight: '1.0 – 1.5 điểm (Câu 2.2 Vòng 1 & Vòng 2)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  labId: 'amgm-rectangle',
  labPrompt: 'Kéo thanh trượt đổi cạnh $a$ của hình chữ nhật có chu vi $20$ để quan sát diện tích $a(10-a)$ đạt cực đại đúng lúc hình chữ nhật trở thành hình vuông $a = b = 5$.',
  summary30s: {
    examTarget: 'Câu 2.2 Vòng 1 hoặc Vòng 2 Chuyên KHTN (1.0 – 1.5 điểm)',
    coreIdea: 'AM-GM chuyển đổi giữa tổng và tích ($a + b \\ge 2\\sqrt{ab}$), còn Cauchy-Schwarz dạng Engel gộp tổng các phân số có tử là bình phương thành một phân số duy nhất $\\sum \\frac{x_i^2}{a_i} \\ge \\frac{(\\sum x_i)^2}{\\sum a_i}$.',
  },
  symbolGlossary: [
    {
      symbol: '$\\sum$ và $\\prod$',
      meaning: '$\\sum$ (xích-ma) là ký hiệu viết gọn cho phép cộng các biểu thức tương tự; $\\prod$ (pi lớn) là ký hiệu viết gọn cho phép nhân.',
      example: 'Với 3 biến $a, b, c$: $\\sum a^2 = a^2 + b^2 + c^2$; $\\prod (a+1) = (a+1)(b+1)(c+1)$.',
    },
    {
      symbol: 'BĐT Engel (Titu)',
      meaning: 'Hệ quả trực tiếp của Bunyakovsky: tổng các phân thức có tử bình phương và mẫu dương luôn $\\ge$ bình phương tổng các tử chia cho tổng các mẫu.',
      example: '$\\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c} = \\frac{1^2}{a} + \\frac{1^2}{b} + \\frac{1^2}{c} \\ge \\frac{(1+1+1)^2}{a+b+c} = \\frac{9}{a+b+c}$.',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Gộp phân số bằng dạng Engel',
    statement: 'Cho $a, b, c > 0$ thỏa mãn $a + b + c = 3$. Chứng minh $\\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c} \\ge 3$.',
    steps: [
      'Vì $a, b, c > 0$, áp dụng bất đẳng thức Cauchy-Schwarz dạng Engel cho 3 phân số $\\frac{1^2}{a}, \\frac{1^2}{b}, \\frac{1^2}{c}$:',
      '$\\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c} \\ge \\frac{(1 + 1 + 1)^2}{a + b + c} = \\frac{9}{3} = 3$.',
      'Dấu bằng xảy ra khi và chỉ khi $\\frac{1}{a} = \\frac{1}{b} = \\frac{1}{c} \\iff a = b = c = 1$.',
    ],
  },
  mustProveBox: [
    'Trong bài thi Chuyên KHTN, nếu dùng dạng Engel $\\sum \\frac{x_i^2}{a_i} \\ge \\frac{(\\sum x_i)^2}{\\sum a_i}$, nên viết thêm 1 dòng chứng minh từ BĐT Bunyakovsky: $(\\sum a_i)\\left(\\sum \\frac{x_i^2}{a_i}\\right) \\ge \\left(\\sum \\sqrt{a_i} \\cdot \\frac{x_i}{\\sqrt{a_i}}\\right)^2 = (\\sum x_i)^2$.',
    'Nếu dùng AM-GM 3 số $a + b + c \\ge 3\\sqrt[3]{abc}$, viết nhanh chứng minh từ hằng đẳng thức $x^3 + y^3 + z^3 - 3xyz = \\frac{1}{2}(x+y+z)[(x-y)^2+(y-z)^2+(z-x)^2] \\ge 0$ với $x, y, z \\ge 0$.',
  ],
  mistakeCompare: [
    {
      wrong: 'Dùng BĐT dạng Engel khi chưa biết các mẫu thức $a_i$ có dương hay không.',
      right: 'Luôn kiểm tra và ghi rõ từng mẫu $a_i > 0$ trước khi áp dụng dạng Engel.',
    },
    {
      wrong: 'Gặp bất đẳng thức chặt $>$ nhưng cuối bài chỉ chứng minh được $\\ge$ rồi kết luận ngay $>$.',
      right: 'Phải chỉ rõ dấu bằng KHÔNG xảy ra (hoặc chỉ ra một đánh giá trung gian chặt hẳn như $a + b + c - abc < a + b + c$ vì $abc > 0$).',
    },
  ],
  visual: {
    type: 'amgm-rectangle',
    title: 'Hình chữ nhật AM-GM (Chu vi không đổi = 20)',
    subtitle: 'Kéo thanh trượt đổi cạnh a để thấy diện tích đạt đỉnh đúng lúc thành hình vuông',
  },
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào công thức',
      content: `- **AM-GM (Cô-si):** Bạn có sợi dây dài $20$ cm để uốn thành một hình chữ nhật. Hình chữ nhật càng dẹt (1 cm $\\times$ 9 cm) thì diện tích càng bé ($9\\text{ cm}^2$), càng vuông vắn (5 cm $\\times$ 5 cm) thì diện tích càng lớn ($25\\text{ cm}^2$). Nghĩa là khi tổng không đổi, tích lớn nhất khi các cạnh **bằng nhau** — đó chính là tinh thần của $\\frac{a + b}{2} \\ge \\sqrt{ab}$.
- **Cauchy-Schwarz dạng Engel (Titu):** Khi gặp tổng của $3$ phân số mà trên tử đều là bình phương $\\frac{x^2}{a} + \\frac{y^2}{b} + \\frac{z^2}{c}$, dạng Engel cho phép bạn **gộp cả 3 phân số thành 1 phân số duy nhất** bằng cách cộng hết tử với nhau (rồi bình phương) và cộng hết mẫu với nhau: $\\ge \\frac{(x+y+z)^2}{a+b+c}$.`,
    },
    {
      type: 'theorem',
      title: 'Hai bất đẳng thức nền tảng',
      content: `- **BĐT AM-GM (Cô-si):** Với mọi $a_1, a_2, \\dots, a_n \\ge 0$:
$$\\frac{a_1 + a_2 + \\dots + a_n}{n} \\ge \\sqrt[n]{a_1 a_2 \\dots a_n}$$
  Dấu bằng xảy ra khi và chỉ khi $a_1 = a_2 = \\dots = a_n$.
- **BĐT Cauchy-Schwarz & Dạng Engel (Titu):**
$$\\left(\\sum_{i=1}^n a_i^2\\right)\\left(\\sum_{i=1}^n b_i^2\\right) \\ge \\left(\\sum_{i=1}^n a_i b_i\\right)^2; \\qquad \\sum_{i=1}^n \\frac{x_i^2}{a_i} \\ge \\frac{\\left(\\sum_{i=1}^n x_i\\right)^2}{\\sum_{i=1}^n a_i} \\quad (a_i > 0)$$
  Dấu bằng xảy ra khi $\\frac{x_1}{a_1} = \\frac{x_2}{a_2} = \\dots = \\frac{x_n}{a_n}$.`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy tổng các phân số dạng $\\frac{a}{b + 2c} + \\frac{b}{c + 2a} + \\frac{c}{a + 2b}$:** Nhân cả tử và mẫu từng phân số với $a, b, c$ để đưa tử về $a^2, b^2, c^2$, rồi dùng ngay dạng Engel!
- **Thấy điều kiện $ab + bc + ca = 1$ đi kèm $1 + a^2$:** Thay $1 = ab + bc + ca$ để phân tích $1 + a^2 = a^2 + ab + bc + ca = (a+b)(a+c)$.`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Dùng dạng Engel khi chưa kiểm tra mẫu dương ($a_i > 0$):** Luôn ghi rõ vì $a, b, c > 0$ nên các mẫu thức đều dương trước khi áp dụng.
- **Quên chỉ ra dấu bằng xảy ra khi nào** (hoặc chứng minh dấu bằng không xảy ra đối với BĐT chặt $>$).`,
    },
  ],
  examples: [
    {
      id: 'ds3-ex1',
      title: 'Ví dụ (Đề thi Chuyên KHTN 2023 Vòng 1 – Câu 2b)',
      statement: `Với $a, b, c$ là các số thực dương thỏa mãn $ab + bc + ca = 1$, chứng minh rằng:
$$\\left(1 + \\frac{1}{1+a^2}\\right)\\left(1 + \\frac{1}{1+b^2}\\right)\\left(1 + \\frac{1}{1+c^2}\\right) > 4$$`,
      hint: `Thay $1 = ab + bc + ca$ vào $1 + a^2$ để phân tích thành $(a+b)(a+c)$, quy đồng từng ngoặc rồi dùng AM-GM hoặc khai triển nhẹ để đánh giá tích.`,
      solution: `- **Bước 1 (Phân tích mẫu và quy đồng thành bất đẳng thức đa thức):**
  Vì $ab + bc + ca = 1$ nên:
  $$1 + a^2 = a^2 + ab + bc + ca = a(a + b) + c(a + b) = (a + b)(a + c).$$
  Tương tự: $1 + b^2 = (b + c)(b + a)$ và $1 + c^2 = (c + a)(c + b)$.
  Do đó:
  $$1 + \\frac{1}{1 + a^2} = \\frac{(1 + a^2) + 1}{1 + a^2} = \\frac{a^2 + 2}{(a + b)(a + c)}.$$
  Nhân ba biểu thức tương ứng với nhau, vế trái cần chứng minh trở thành:
  $$VT = \\frac{(a^2 + 2)(b^2 + 2)(c^2 + 2)}{(a + b)^2(b + c)^2(c + a)^2}.$$
  Vậy ta cần chứng minh:
  $$(a^2 + 2)(b^2 + 2)(c^2 + 2) > 4(a + b)^2(b + c)^2(c + a)^2.$$

- **Bước 2 (Đánh giá chặt tích $(a+b)(b+c)(c+a)$ nhờ $abc > 0$):**
  Ta có hằng đẳng thức quen thuộc:
  $$(a + b)(b + c)(c + a) = (a + b + c)(ab + bc + ca) - abc.$$
  Thay $ab + bc + ca = 1$ vào và sử dụng giả thiết $a, b, c > 0 \\implies abc > 0$, ta được:
  $$0 < (a + b)(b + c)(c + a) = (a + b + c) - abc < a + b + c.$$
  Bình phương hai vế dương (chiều bất đẳng thức ngặt được giữ nguyên):
  $$(a + b)^2(b + c)^2(c + a)^2 < (a + b + c)^2 \\implies 4(a + b)^2(b + c)^2(c + a)^2 < 4(a + b + c)^2.$$

- **Bước 3 (Chứng minh $(a^2 + 2)(b^2 + 2)(c^2 + 2) \\ge 4(a + b + c)^2$ bằng biến đổi tương đương):**
  Khai triển vế trái:
  $$(a^2 + 2)(b^2 + 2)(c^2 + 2) = a^2b^2c^2 + 2(a^2b^2 + b^2c^2 + c^2a^2) + 4(a^2 + b^2 + c^2) + 8.$$
  Khai triển vế phải và thay $ab + bc + ca = 1$:
  $$4(a + b + c)^2 = 4(a^2 + b^2 + c^2) + 8(ab + bc + ca) = 4(a^2 + b^2 + c^2) + 8.$$
  Lấy vế trái trừ vế phải:
  $$(a^2 + 2)(b^2 + 2)(c^2 + 2) - 4(a + b + c)^2 = a^2b^2c^2 + 2(a^2b^2 + b^2c^2 + c^2a^2) > 0 \\quad (\\text{vì } a, b, c > 0).$$

- **Bước 4 (Kết luận):**
  Từ Bước 2 và Bước 3 ta có chuỗi bất đẳng thức ngặt:
  $$(a^2 + 2)(b^2 + 2)(c^2 + 2) > 4(a + b + c)^2 > 4(a + b)^2(b + c)^2(c + a)^2.$$
  Chia cả hai vế cho $(a + b)^2(b + c)^2(c + a)^2 > 0$, ta được:
  $$\\left(1 + \\frac{1}{1 + a^2}\\right)\\left(1 + \\frac{1}{1 + b^2}\\right)\\left(1 + \\frac{1}{1 + c^2}\\right) > 4 \\quad (\\text{đpcm}).$$`,
      whyBox:
        'Tại sao nhìn vào $1 + a^2$ với giả thiết $ab + bc + ca = 1$ lại thay ngay $1 = ab + bc + ca$? Vì khi thay vào, $a^2 + ab + bc + ca$ lập tức phân tích thành tích $(a+b)(a+c)$ — biến một mẫu thức rời rạc thành tích đối xứng! Nhờ hằng đẳng thức $(a+b)(b+c)(c+a) = (a+b+c)(ab+bc+ca) - abc$, ta dễ dàng triệt tiêu $-abc$ để tạo ra dấu $>$ chặt và đưa về bài toán so sánh bậc 2 siêu gọn.',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh: AM-GM & Cauchy-Schwarz (Engel)',
    questions: [
      {
        id: 'ds3-q1',
        prompt: 'Với $ab + bc + ca = 1$, biểu thức $1 + b^2$ phân tích thành tích nào sau đây?',
        options: ['$(b + a)(b + c)$', '$(a + c)^2$', '$(b - a)(b - c)$', '$(b + 1)(a + c)$'],
        correctIndex: 0,
        explanation: '$1 + b^2 = b^2 + ab + bc + ca = b(a + b) + c(a + b) = (b + a)(b + c)$.',
      },
      {
        id: 'ds3-q2',
        prompt: 'Áp dụng dạng Engel cho $\\frac{a^2}{b+c} + \\frac{b^2}{c+a} + \\frac{c^2}{a+b}$ (với $a, b, c > 0$), ta được cận dưới trực tiếp là:',
        options: ['$\\frac{a+b+c}{2}$', '$\\frac{(a+b+c)^2}{a+b+c}$', '$\\frac{a+b+c}{3}$', '$a + b + c$'],
        correctIndex: 0,
        explanation: '$\\sum \\frac{a^2}{b+c} \\ge \\frac{(a+b+c)^2}{(b+c)+(c+a)+(a+b)} = \\frac{(a+b+c)^2}{2(a+b+c)} = \\frac{a+b+c}{2}$.',
      },
      {
        id: 'ds3-q3',
        prompt: 'Điều kiện bắt buộc để áp dụng bất đẳng thức Engel $\\frac{x^2}{m} + \\frac{y^2}{n} \\ge \\frac{(x+y)^2}{m+n}$ là gì?',
        options: ['$x, y > 0$', '$m, n > 0$', '$x + y > 0$', '$m + n = 1$'],
        correctIndex: 1,
        explanation: 'Tử số $x, y$ có thể là số thực bất kỳ, nhưng hai mẫu số $m, n$ bắt buộc phải dương ($m, n > 0$).',
      },
    ],
  },
  exercises: [
    {
      id: 'ds3-bt1',
      title: 'Bài 1 (Kỹ thuật nhân tử để dùng dạng Engel)',
      source: 'Luyện tập Cauchy-Schwarz dạng Engel',
      statement: `Cho $a, b, c > 0$. Chứng minh rằng:
$$\\frac{a}{b + 2c} + \\frac{b}{c + 2a} + \\frac{c}{a + 2b} \\ge 1$$`,
      hints: [
        'Tử thức hiện là $a, b, c$ (chưa có bình phương). Hãy nhân cả tử và mẫu từng phân số với $a, b, c$ tương ứng.',
        'Áp dụng dạng Engel rồi sử dụng bất đẳng thức quen thuộc $(a+b+c)^2 \\ge 3(ab+bc+ca)$.',
      ],
      solution: `**Bước 1:** Vì $a, b, c > 0$, nhân cả tử và mẫu của ba phân thức lần lượt với $a, b, c$:
$$VT = \\frac{a^2}{ab + 2ac} + \\frac{b^2}{bc + 2ba} + \\frac{c^2}{ca + 2cb}$$

**Bước 2:** Các mẫu thức đều dương nên theo bất đẳng thức Cauchy-Schwarz dạng Engel:
$$VT \\ge \\frac{(a + b + c)^2}{(ab + 2ac) + (bc + 2ba) + (ca + 2cb)} = \\frac{(a + b + c)^2}{3(ab + bc + ca)}$$

**Bước 3:** Ta lại có:
$$(a + b + c)^2 - 3(ab + bc + ca) = a^2 + b^2 + c^2 - ab - bc - ca = \\frac{1}{2}\\big[(a - b)^2 + (b - c)^2 + (c - a)^2\\big] \\ge 0$$
Suy ra $(a + b + c)^2 \\ge 3(ab + bc + ca)$, do đó $VT \\ge 1$.
Dấu bằng xảy ra khi và chỉ khi $a = b = c$.`,
    },
    {
      id: 'ds3-bt2',
      title: 'Bài 2 (Phân tích mẫu với giả thiết $ab + bc + ca = 1$)',
      source: 'Đề luyện thi Chuyên KHTN',
      statement: `Cho $a, b, c > 0$ thỏa mãn $ab + bc + ca = 1$. Chứng minh rằng:
$$\\frac{a}{\\sqrt{1 + a^2}} + \\frac{b}{\\sqrt{1 + b^2}} + \\frac{c}{\\sqrt{1 + c^2}} \\le \\frac{3}{2}$$`,
      hints: [
        'Thay $1 = ab + bc + ca$ để biến đổi $1 + a^2 = (a + b)(a + c)$.',
        'Áp dụng AM-GM $\\frac{a}{\\sqrt{(a+b)(a+c)}} \\le \\frac{1}{2}\\left(\\frac{a}{a+b} + \\frac{a}{a+c}\\right)$ rồi cộng vế theo vế.',
      ],
      solution: `**Bước 1:** Thay $1 = ab + bc + ca$, ta có:
$$1 + a^2 = (a + b)(a + c), \\qquad 1 + b^2 = (b + c)(b + a), \\qquad 1 + c^2 = (c + a)(c + b)$$

**Bước 2:** Áp dụng bất đẳng thức AM-GM cho hai số dương $\\frac{a}{a+b}$ và $\\frac{a}{a+c}$:
$$\\frac{a}{\\sqrt{1 + a^2}} = \\sqrt{\\frac{a}{a + b} \\cdot \\frac{a}{a + c}} \\le \\frac{1}{2}\\left(\\frac{a}{a + b} + \\frac{a}{a + c}\\right)$$
Tương tự cho hai số hạng còn lại:
$$\\frac{b}{\\sqrt{1 + b^2}} \\le \\frac{1}{2}\\left(\\frac{b}{b + c} + \\frac{b}{b + a}\\right), \\qquad \\frac{c}{\\sqrt{1 + c^2}} \\le \\frac{1}{2}\\left(\\frac{c}{c + a} + \\frac{c}{c + b}\\right)$$

**Bước 3:** Cộng vế theo vế và ghép các phân số có cùng mẫu:
$$VT \\le \\frac{1}{2}\\left(\\frac{a + b}{a + b} + \\frac{b + c}{b + c} + \\frac{c + a}{c + a}\\right) = \\frac{1}{2}(1 + 1 + 1) = \\frac{3}{2}$$
Dấu bằng xảy ra khi và chỉ khi $a = b = c = \\frac{1}{\\sqrt{3}}$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'AM-GM & Cauchy-Schwarz (Engel)', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'AM-GM (Cô-si)', level: 1, x: 70, y: 140 },
      { id: 'n2', label: 'Dạng Engel (Titu)', level: 1, x: 430, y: 140 },
      { id: 'n1-1', label: 'Trung bình cộng ≥ Trung bình nhân', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: '∑ xᵢ²/aᵢ ≥ (∑xᵢ)²/∑aᵢ (aᵢ > 0)', level: 2, x: 430, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'n1', target: 'n1-1' },
      { id: 'e4', source: 'n2', target: 'n2-1' },
    ],
  },
};
