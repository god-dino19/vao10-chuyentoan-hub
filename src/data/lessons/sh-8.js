export default {
  id: 'sh-8',
  title: 'Phương trình phân thức đối xứng & Bước nhảy Viète',
  part: 3,
  subject: 'Số học',
  level: 'Phân loại 8–10',
  examWeight: '1.5 điểm (Câu 2a Vòng 1 & Vòng 2)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  isPlaceholder: false,
  summary30s: {
    targetQuestion: 'Câu 2a (Vòng 1 & Vòng 2 Toán Chuyên KHTN)',
    points: '1,5 điểm',
    coreIdea: 'Gặp $y + \\frac{1}{y} = \\frac{A^2+B^2}{AB}$ thì tách thành $\\frac{A}{B} + \\frac{B}{A}$ để rẽ 2 nhánh; gặp $\\frac{a^2+b^2+c}{ab+d}=k$ thì dùng **Bước nhảy Viète** tạo nghiệm nhỏ hơn từ $a_2 = kb - a_1$.',
  },
  symbolGlossary: [
    {
      symbol: '$y + \\frac{1}{y} = A + \\frac{1}{A}$',
      meaning: 'Hai số có tổng với nghịch đảo bằng nhau thì hoặc bằng nhau ($y = A$), hoặc là nghịch đảo của nhau ($y = \\frac{1}{A}$).',
      tinyExample: '$y + \\frac{1}{y} = 2 + \\frac{1}{2} \\implies y = 2$ hoặc $y = \\frac{1}{2}$.',
    },
    {
      symbol: 'Bước nhảy Viète ($y_2 = kx - y_1$)',
      meaning: 'Coi phương trình là bậc 2 theo $y$: $y^2 - kxy + (x^2 + \\dots) = 0$. Nếu đã có 1 nghiệm $y_1$, nghiệm thứ hai là $y_2 = kx - y_1$ (vẫn là số nguyên!) nhưng nhỏ hơn $y_1$, giúp "nhảy lùi" về cặp nhỏ nhất.',
      tinyExample: 'Từ $y^2 - 3xy + x^2 + 1 = 0$, nếu $(x, y_1) = (1, 2)$ thì $y_2 = 3(1) - 2 = 1$ (nhỏ hơn!).',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1 — Trực giác Bước nhảy Viète với số cụ thể)',
    statement: 'Cho phương trình $x^2 + y^2 + 1 = 3xy$ ($x, y \\in \\mathbb{Z}^+$). Nếu biết $(x, y_1) = (2, 5)$ là một nghiệm ($4 + 25 + 1 = 30 = 3 \\cdot 2 \\cdot 5$), hãy dùng Định lý Viète tìm một nghiệm khác nhỏ hơn!',
    steps: [
      'Bước 1: Coi $x = 2$ cố định, viết lại thành phương trình bậc 2 theo $y$: $y^2 - 6y + 5 = 0$.',
      'Bước 2: Theo Viète, tổng hai nghiệm là $y_1 + y_2 = 3x = 6$, tích $y_1 y_2 = x^2 + 1 = 5$.',
      'Bước 3: Biết $y_1 = 5 \\implies$ nghiệm thứ hai là $y_2 = 6 - 5 = 1 < 5$! Ta nhảy lùi từ $(2, 5)$ xuống cặp nhỏ hơn $(2, 1)$ ($4 + 1 + 1 = 6 = 3 \\cdot 2 \\cdot 1$).',
    ],
  },
  mistakeCompare: [
    {
      wrong: 'Ở trường hợp $y = \\frac{2x}{x^2+1}$, chỉ lấy $y = 1$ mà quên $y = -1$ (vì nghĩ $x, y > 0$).',
      right: 'Đọc kỹ đề: *"cặp số nguyên $(x; y)$"* (cho phép âm!), nên từ $|y| \\le 1, y \\neq 0$ phải xét cả $y = 1$ và $y = -1$.',
    },
    {
      wrong: 'Dùng Bước nhảy Viète tìm ra $y_2 = \\frac{x^2+1}{y_1}$ nhưng quên chứng minh $y_2 > 0$ trước khi kết luận mâu thuẫn cực tiểu.',
      right: 'Luôn chỉ rõ $y_2 = kx - y_1 \\in \\mathbb{Z}$ (nguyên) và $y_2 = \\frac{x^2+1}{y_1} > 0$ (dương) để khẳng định $(x, y_2)$ cũng là nghiệm nguyên dương!',
    },
  ],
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
      whyBox: [
        {
          step: 'Tại sao nghĩ ra tách $x^4 + 6x^2 + 1$ thành $(x^2 + 1)^2 + (2x)^2$?',
          reason: 'Nhìn vào mẫu số $2x(x^2 + 1)$, đây chính là tích của $A = x^2 + 1$ và $B = 2x$. Ta thử tính $A^2 + B^2 = (x^2+1)^2 + (2x)^2 = x^4 + 2x^2 + 1 + 4x^2 = x^4 + 6x^2 + 1$ — khớp 100% với tử số!',
        },
      ],
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Phân thức đối xứng & Bước nhảy Viète',
    subtitle: 'Kiểm tra kỹ năng tách nghịch đảo và bước nhảy Viète',
    questions: [
      {
        id: 'sh8-q1',
        prompt: 'Phương trình $y + \\frac{1}{y} = \\frac{x^2 + 9}{3x}$ ($x, y \\neq 0$) tương đương với cặp trường hợp nào?',
        options: [
          '$y = \\frac{x}{3}$ hoặc $y = \\frac{3}{x}$',
          '$y = x$ hoặc $y = 3$',
          '$y = \\frac{x}{9}$ hoặc $y = \\frac{9}{x}$',
          'Vô nghiệm',
        ],
        correctIndex: 0,
        explanation: 'Vì $\\frac{x^2 + 9}{3x} = \\frac{x}{3} + \\frac{3}{x}$, nên $y = \\frac{x}{3}$ hoặc $y = \\frac{3}{x}$.',
      },
      {
        id: 'sh8-q2',
        prompt: 'Với mọi số nguyên $x \\neq 0$, giá trị của $y = \\frac{2x}{x^2 + 1}$ thỏa mãn đánh giá nào?',
        options: ['$y > 1$', '$|y| \\le 1$', '$y < -1$', '$y = 0$'],
        correctIndex: 1,
        explanation: 'Vì $x^2 + 1 \\ge 2|x| > 0$ (theo $(|x|-1)^2 \\ge 0$) nên $|y| = \\frac{2|x|}{x^2+1} \\le 1$.',
      },
      {
        id: 'sh8-q3',
        prompt: 'Cho $a^2 + b^2 + 1 = k ab$ ($a, b \\in \\mathbb{Z}^+$). Nếu cố định $b$ và coi là phương trình bậc 2 theo $a$, tổng và tích hai nghiệm $a_1, a_2$ là:',
        options: [
          '$a_1 + a_2 = kb$ và $a_1 a_2 = b^2 + 1$',
          '$a_1 + a_2 = -kb$ và $a_1 a_2 = b^2$',
          '$a_1 + a_2 = b$ và $a_1 a_2 = k$',
          '$a_1 + a_2 = k$ và $a_1 a_2 = b^2 + 1$',
        ],
        correctIndex: 0,
        explanation: 'Phương trình $a^2 - (kb)a + (b^2 + 1) = 0$ có $S = kb$ và $P = b^2 + 1$.',
      },
    ],
  },
  exercises: [
    {
      id: 'sh8-bt1',
      title: 'Bài 1 (Tách nghịch đảo)',
      source: 'Ôn thi Số học KHTN',
      statement: `Tìm tất cả các cặp số nguyên $(x; y)$ thỏa mãn:
$$y + \\frac{1}{y} = \\frac{x^2 + 4}{2x}$$`,
      hints: [
        'Gợi ý 1 (Hướng mở): ĐKXĐ $x \\neq 0, y \\neq 0$. Tách vế phải thành $\\frac{x}{2} + \\frac{2}{x}$.',
        'Gợi ý 2 (Nút thắt): Xét 2 trường hợp $y = \\frac{x}{2}$ (suy ra $x$ chẵn bất kỳ!) và $y = \\frac{2}{x}$ (suy ra $x \\in \\{\\pm 1; \\pm 2\\}$).',
      ],
      solution: `- Điều kiện: $x, y \\in \\mathbb{Z} \\setminus \\{0\\}$.
- Phương trình $\\iff y + \\frac{1}{y} = \\frac{x}{2} + \\frac{2}{x} \\iff \\left(y - \\frac{x}{2}\\right)\\left(1 - \\frac{2}{xy}\\right) = 0$.
- **TH1:** $y = \\frac{x}{2}$. Vì $y \\in \\mathbb{Z}$ nên $x = 2k$ ($k \\in \\mathbb{Z} \\setminus \\{0\\}$), khi đó $(x; y) = (2k; k)$.
- **TH2:** $y = \\frac{2}{x} \\implies x \\in \\text{Ư}(2) = \\{\\pm 1; \\pm 2\\}$, cho thêm $(1; 2)$ và $(-1; -2)$ (cặp $(2; 1), (-2; -1)$ đã nằm trong TH1).`,
    },
    {
      id: 'sh8-bt2',
      title: 'Bài 2 (Bước nhảy Viète kinh điển)',
      source: 'Ôn thi Chuyên KHTN Vòng 2',
      statement: `Cho $a, b$ là các số nguyên dương sao cho $k = \\frac{a^2 + b^2}{ab + 1}$ là một số nguyên dương. Chứng minh rằng $k$ là số chính phương (hãy kiểm chứng với cặp $(a; b) = (2; 8) \\implies k = 4$).`,
      hints: [
        'Gợi ý 1 (Hướng mở): Giả sử phản chứng $k$ không là số chính phương. Trong các cặp $(a, b) \\in (\\mathbb{Z}^+)^2$ thỏa $\\frac{a^2+b^2}{ab+1} = k$, chọn cặp có tổng $a + b$ nhỏ nhất, giả sử $a \\ge b$.',
        'Gợi ý 2 (Nút thắt): Coi $x^2 - (kb)x + (b^2 - k) = 0$ có 1 nghiệm $x_1 = a$. Tính nghiệm kia $x_2 = kb - a = \\frac{b^2 - k}{a}$ và chỉ ra $0 < x_2 < a$ (mâu thuẫn!).',
      ],
      solution: `- Với $(a, b) = (2, 8)$: $\\frac{4 + 64}{16 + 1} = \\frac{68}{17} = 4 = 2^2$ (đúng).
- Tổng quát, giả sử phản chứng $k$ không chính phương. Chọn cặp $(a, b)$ nguyên dương có $a + b$ nhỏ nhất, giả sử $a \\ge b$.
- Xét phương trình bậc hai $x^2 - (kb)x + (b^2 - k) = 0$ nhận $x_1 = a$ làm nghiệm. Nghiệm thứ hai là $x_2 = kb - a = \\frac{b^2 - k}{a}$.
- Vì $k$ không chính phương nên $b^2 - k \\neq 0 \\implies x_2 \\neq 0$. Nếu $x_2 < 0$ thì $x_2 \\le -1 \\implies x_2^2 - kbx_2 + b^2 - k \\ge 1 + kb + b^2 - k > 0$ (vô lý vì $b \\ge 1$).
- Vậy $x_2 \\in \\mathbb{Z}^+$! Mặt khác $x_2 = \\frac{b^2 - k}{a} < \\frac{a^2}{a} = a$, nên $x_2 + b < a + b$, trái với tính nhỏ nhất của $a + b$! Vậy $k$ phải là số chính phương.`,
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
