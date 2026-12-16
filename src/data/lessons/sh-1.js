export default {
  id: 'sh-1',
  title: 'Phép chia có dư, ƯCLN & Định lý Bézout',
  part: 3,
  subject: 'Số học',
  level: 'Nền tảng',
  examWeight: '1.0 – 1.5 điểm (Câu 2.1 Vòng 1 & Vòng 2)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  visual: {
    type: 'euclid-bezout',
    title: 'Thử chia túi kẹo Euclid & Đẳng thức Bézout',
    subtitle: 'Kéo thanh trượt a, b để xem thương, số dư và bộ số (x, y) thỏa ax + by = gcd(a, b)',
  },
  summary30s: {
    targetQuestion: 'Câu 2.1 (Vòng 1 & Vòng 2 Toán Chuyên KHTN)',
    points: '1,0 – 1,5 điểm',
    coreIdea: 'Muốn tìm nghiệm nguyên của phân thức $\\frac{P(x)}{Q(x)}$, ta nhân thêm đa thức và lấy hiệu để **khử sạch ẩn $x$ trên tử**, ép mẫu $Q(x)$ thành ước của một hằng số nhỏ!',
  },
  symbolGlossary: [
    {
      symbol: '$a \\mid b$ vs $a \\nmid b$',
      meaning: '$a \\mid b$ đọc là *"$a$ chia hết $b$"* (tức $b$ chia hết cho $a$, $b = a \\cdot k$); $a \\nmid b$ đọc là *"$a$ không chia hết $b$"*.',
      tinyExample: '$3 \\mid 12$ (vì $12 = 3 \\cdot 4$), còn $5 \\nmid 12$.',
    },
    {
      symbol: '$(a, b) = \\gcd(a, b)$',
      meaning: 'Ước chung lớn nhất của $a$ và $b$. Nếu $(a, b) = 1$, ta nói $a$ và $b$ **nguyên tố cùng nhau**.',
      tinyExample: '$(12, 18) = 6$; $(8, 15) = 1$.',
    },
    {
      symbol: 'Đẳng thức Bézout',
      meaning: 'Nếu $d = \\gcd(a, b)$ thì luôn tồn tại hai số nguyên $x, y$ sao cho $ax + by = d$ (đặc biệt khi $(a, b) = 1$ thì $ax + by = 1$).',
      tinyExample: '$(17, 5) = 1$ và $17 \\cdot (-2) + 5 \\cdot 7 = 1$.',
    },
  ],
  labPrompt: 'Trượt $a$ và $b$ trên thanh chia khối Euclid để thấy số dư $r$ luôn nhỏ hơn $b$ và cách thuật toán tìm ra cặp số Bézout $(x, y)$.',
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1 — Khử ẩn để tìm ước)',
    statement: 'Tìm tất cả các số nguyên $x$ sao cho $x + 1$ chia hết $x^2 + 3$.',
    steps: [
      'Bước 1: Ta có $x + 1 \\mid x^2 + 3$. Mà $x^2 - 1 = (x - 1)(x + 1)$ luôn chia hết cho $x + 1$.',
      'Bước 2: Lấy hiệu hai biểu thức cùng chia hết cho $x + 1$: $(x^2 + 3) - (x^2 - 1) = 4$.',
      'Bước 3: Suy ra $x + 1 \\mid 4 \\implies x + 1 \\in \\{\\pm 1; \\pm 2; \\pm 4\\} \\implies x \\in \\{-5; -3; -2; 0; 1; 3\\}$.',
    ],
  },
  mistakeCompare: [
    {
      wrong: 'Thấy $d = \\gcd(a, b)$ và $a \\mid bc$ liền kết luận $a \\mid c$ mà quên kiểm tra $(a, b) = 1$.',
      right: 'Chỉ được bỏ thừa số $b$ khi đã chứng minh $\\gcd(a, b) = 1$ (ví dụ $4 \\mid 2 \\cdot 6$ nhưng $4 \\nmid 6$ vì $\\gcd(4, 2) = 2 \\neq 1$).',
    },
    {
      wrong: 'Nhầm thứ tự ký hiệu: viết $12 \\mid 3$ thay vì $3 \\mid 12$.',
      right: 'Số nhỏ (ước) đứng trước gạch thẳng, số lớn (bội) đứng sau: $3 \\mid 12$ (hoặc viết $12 \\vdots 3$).',
    },
  ],
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào công thức',
      content: `- **Phép chia có dư:** Tưởng tượng bạn có $17$ viên kẹo chia đều vào các túi, mỗi túi $5$ viên. Bạn chia được $3$ túi và còn dư $2$ viên. Phần dư ($2$) lúc nào cũng phải **nhỏ hơn** sức chứa của mỗi túi ($5$), nếu không thì đã nhét thêm được một túi nữa rồi!
- **Định lý Bézout:** Giả sử bạn có hai cái ca không vạch chia: một ca $3$ lít và một ca $5$ lít, cùng một bể nước lớn. Bạn có đong được đúng $1$ lít nước không? Có: múc đầy ca $3$ lít $2$ lần đổ sang ca $5$ lít ($3 \\cdot 2 - 5 \\cdot 1 = 1$). Số $1$ chính là $\\gcd(3, 5)$ — đó chính là ý nghĩa của đẳng thức $ax + by = d$.`,
    },
    {
      type: 'theorem',
      title: 'Kiến thức cốt lõi cần nhớ',
      content: `- **Phép chia Euclid:** Với mọi $a, b \\in \\mathbb{Z}$ ($b > 0$), luôn có duy nhất cặp số nguyên $q, r$ sao cho:
$$a = bq + r \\quad (0 \\le r < b)$$
  Ngoài ra, $\\gcd(a, b) = \\gcd(b, r)$ (đây là cách tìm ƯCLN bằng thuật toán Euclid).
- **Định lý Bézout:** Nếu $d = \\gcd(a, b)$ thì luôn tồn tại hai số nguyên $x, y$ sao cho $ax + by = d$.
- **Hai số nguyên tố cùng nhau ($\\gcd(a, b) = 1$):**
  - Nếu $a \\mid bc$ và $\\gcd(a, b) = 1$ thì bắt buộc $a \\mid c$ (vì $a$ không chung ước nào với $b$ cả).
  - Nếu $ab = k^n$ với $a, b \\in \\mathbb{Z}^+$ và $\\gcd(a, b) = 1$ thì mỗi số tự nó cũng là lũy thừa bậc $n$: $a = u^n, b = v^n$ ($u, v \\in \\mathbb{Z}^+$).`,
    },
    {
      type: 'mindset',
      title: 'Khi nào dùng ngay kiến thức này?',
      content: `- **Thấy phương trình nghiệm nguyên có phân thức hoặc bậc nhất theo một ẩn** (như $y = \\frac{x^3+1}{x^4+1}$ hay $(x+y)(x^3+1) = x^4+3$): tách phần nguyên ra rồi dùng tính chất $A \\mid B$ để nhân thêm, khử dần bậc cao của $x$ về hằng số, sau đó xét ước.`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- Đề hỏi **cặp số nguyên $(x; y)$** ($x, y \\in \\mathbb{Z}$) thì phải lấy cả **ước âm** (ví dụ ước của $2$ gồm $\\pm 1, \\pm 2$), khác với đề hỏi **số nguyên dương**.
- Khi suy ra $A \\mid B$ rồi nhân thêm đa thức vào $B$ (tức là bước hệ quả), nhớ **thử lại** các giá trị tìm được vào đề bài để loại nghiệm dư.`,
    },
  ],
  examples: [
    {
      id: 'sh1-ex1',
      title: 'Ví dụ (Đề kiểm tra KHTN 2020 Vòng 1 – Đợt 1)',
      statement: `Tìm tất cả các cặp số nguyên $(x; y)$ thỏa mãn:
$$y = \\frac{x^3 + 1}{x^4 + 1}$$`,
      hint: `Vì $y \\in \\mathbb{Z}$ nên $x^4 + 1$ phải chia hết $x^3 + 1$. Thử nhân $x^3 + 1$ với $x$ để xuất hiện $x^4$, lấy hiệu với $x^4 + 1$ để hạ bậc xuống chỉ còn $x - 1$.`,
      solution: `- Vì $x, y \\in \\mathbb{Z}$ và $x^4 + 1 \\ge 1 > 0$ nên ta có $x^4 + 1 \\mid x^3 + 1$.
- Nhân thêm $x$ vào số bị chia, ta vẫn có:
$$x^4 + 1 \\mid x(x^3 + 1) = x^4 + x$$
- Lấy hiệu hai số đều chia hết cho $x^4 + 1$:
$$x^4 + 1 \\mid (x^4 + x) - (x^4 + 1) = x - 1$$
- Tiếp tục nhân $x - 1$ với $(x^2 + x + 1)$ để tạo lại $x^3 - 1$:
$$x^4 + 1 \\mid (x - 1)(x^2 + x + 1) = x^3 - 1$$
- Kết hợp với giả thiết $x^4 + 1 \\mid x^3 + 1$, lấy hiệu hai số này ta được:
$$x^4 + 1 \\mid (x^3 + 1) - (x^3 - 1) = 2$$
- Vì $x^4 + 1 \\ge 1$ và $x^4 + 1$ là ước của $2$ nên $x^4 + 1 \\in \\{1; 2\\}$:
  - $x^4 + 1 = 1 \\iff x = 0 \\implies y = \\frac{0 + 1}{0 + 1} = 1$.
  - $x^4 + 1 = 2 \\iff x^4 = 1 \\iff x \\in \\{1; -1\\}$:
    - Với $x = 1 \\implies y = \\frac{1 + 1}{1 + 1} = 1$.
    - Với $x = -1 \\implies y = \\frac{-1 + 1}{1 + 1} = 0$.
- Thử lại cả ba cặp đều thỏa mãn. Vậy $(x; y) \\in \\{(0; 1),\\; (1; 1),\\; (-1; 0)\\}$.`,
      whyBox: [
        {
          step: 'Tại sao biết nhân $x^3 + 1$ với $x$ rồi lại nhân $(x-1)$ với $(x^2+x+1)$?',
          reason: 'Mục tiêu là làm **biến mất hoàn toàn $x$**! Ban đầu tử là bậc 3 ($x^3+1$), mẫu là bậc 4 ($x^4+1$). Nhân thêm $x$ lên bậc 4 để trừ đi cho mất $x^4$, hạ xuống bậc 1 ($x-1$). Từ bậc 1 lại nâng lên bậc 3 ($x^3-1$) để trừ tiếp với $x^3+1$ ban đầu cho ra đúng hằng số $2$!',
        },
      ],
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Chia hết, ƯCLN & Bézout',
    subtitle: 'Kiểm tra ký hiệu chia hết, tính chất nguyên tố cùng nhau và khử bậc',
    questions: [
      {
        id: 'sh1-q1',
        prompt: 'Cho $a, b, c \\in \\mathbb{Z}$. Từ $a \\mid bc$, khi nào ta suy ra được $a \\mid c$?',
        options: [
          'Luôn đúng với mọi $a, b, c$',
          'Khi $\\gcd(a, b) = 1$ ($a$ và $b$ nguyên tố cùng nhau)',
          'Khi $a < b$',
          'Khi $b$ là số chẵn',
        ],
        correctIndex: 1,
        explanation: 'Ví dụ $4 \\mid 2 \\cdot 6$ nhưng $4 \\nmid 6$ vì $\\gcd(4, 2) = 2 \\neq 1$. Bắt buộc phải có $\\gcd(a, b) = 1$!',
      },
      {
        id: 'sh1-q2',
        prompt: 'Đặt $d = \\gcd(2n + 1,\\; 3n + 1)$ với $n \\in \\mathbb{Z}$. Khử $n$ bằng cách nào để tìm ra $d = 1$?',
        options: [
          'Lấy $(3n + 1) - (2n + 1)$',
          'Lấy $3(2n + 1) - 2(3n + 1) = 1 \\implies d \\mid 1 \\implies d = 1$',
          'Lấy $(2n + 1) + (3n + 1)$',
          'Chia $3n + 1$ cho $2n + 1$',
        ],
        correctIndex: 1,
        explanation: 'Nhân chéo hệ số của $n$ rồi trừ: $3(2n+1) - 2(3n+1) = 6n + 3 - 6n - 2 = 1$, nên $d \\mid 1 \\implies d = 1$.',
      },
      {
        id: 'sh1-q3',
        prompt: 'Ký hiệu $d \\mid (a - b)$ có nghĩa là gì?',
        options: [
          '$d$ chia cho $a - b$',
          '$a - b$ chia hết cho $d$ ($d$ là ước của $a - b$)',
          '$d = a - b$',
          '$d$ không chia hết $a - b$',
        ],
        correctIndex: 1,
        explanation: 'Trong ký hiệu số học, $x \\mid y$ đọc là "$x$ chia hết $y$" (tức $y \\vdots x$).',
      },
    ],
  },
  exercises: [
    {
      id: 'sh1-bt1',
      title: 'Bài 1 (Khử bậc phân thức)',
      source: 'Đề kiểm tra KHTN 2021 Vòng 1 – Đợt 1',
      statement: `Tìm tất cả các cặp số nguyên không âm $(x; y)$ thỏa mãn:
$$(x + y)(x^3 + 1) = x^4 + 3$$`,
      hints: [
        'Gợi ý 1 (Hướng mở): Chia hai vế cho $x^3 + 1 \\ge 1$ rồi tách phần nguyên: $x + y = x + \\frac{3 - x}{x^3 + 1}$.',
        'Gợi ý 2 (Nút thắt): Từ $x^3 + 1 \\mid 3 - x$, nhân thêm $(9 + 3x + x^2)$ để nâng lên $27 - x^3 = 28 - (x^3 + 1)$, suy ra $x^3 + 1 \\mid 28$.',
      ],
      solution: `- Vì $x \\ge 0$ nên $x^3 + 1 \\ge 1 > 0$. Chia hai vế cho $x^3 + 1$:
$$x + y = \\frac{x^4 + 3}{x^3 + 1} = x + \\frac{3 - x}{x^3 + 1} \\implies y = \\frac{3 - x}{x^3 + 1} \\in \\mathbb{Z}.$$
- Suy ra $x^3 + 1 \\mid (3 - x) \\implies x^3 + 1 \\mid (3 - x)(9 + 3x + x^2) = 27 - x^3 = 28 - (x^3 + 1)$.
- Do đó $x^3 + 1 \\mid 28$, mà $x^3 + 1 \\ge 1$ nên $x^3 + 1 \\in \\{1; 2; 4; 7; 14; 28\\}$.
- Thử từng giá trị thấy $x^3 \\in \\{0; 1; 3; 6; 13; 27\\} \\implies x \\in \\{0; 1; 3\\}$.
- Thay lại tìm $y$: $(x; y) \\in \\{(0; 3),\\; (1; 1),\\; (3; 0)\\}$.`,
    },
    {
      id: 'sh1-bt2',
      title: 'Bài 2 (ƯCLN & Bézout)',
      source: 'Luyện tập Số học KHTN',
      statement: `Chứng minh rằng phân số $\\frac{2n + 3}{3n + 5}$ là phân số tối giản với mọi số nguyên $n$.`,
      hints: [
        'Gợi ý 1 (Hướng mở): Đặt $d = \\gcd(2n + 3,\\; 3n + 5)$ ($d \\in \\mathbb{N}^*$). Ta cần chứng minh $d = 1$.',
        'Gợi ý 2 (Nút thắt): Khử $n$ bằng cách tính $3(2n + 3) - 2(3n + 5) = -1 \\implies d \\mid 1$.',
      ],
      solution: `- Đặt $d = \\gcd(2n + 3,\\; 3n + 5)$ ($d \\ge 1$). Khi đó $d \\mid (2n + 3)$ và $d \\mid (3n + 5)$.
- Suy ra $d \\mid 3(2n + 3) - 2(3n + 5) = (6n + 9) - (6n + 10) = -1$.
- Vì $d \\ge 1$ và $d \\mid -1$ nên $d = 1$. Vậy phân số $\\frac{2n+3}{3n+5}$ luôn tối giản.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Chia có dư, ƯCLN & Bézout', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Chia Euclid & ƯCLN', level: 1, x: 60, y: 140 },
      { id: 'n2', label: 'Nguyên tố cùng nhau', level: 1, x: 280, y: 140 },
      { id: 'n3', label: 'Kỹ thuật khử bậc tìm ước', level: 1, x: 500, y: 140 },
      { id: 'n1-1', label: 'a = bq + r (0 ≤ r < b)', level: 2, x: 20, y: 260 },
      { id: 'n1-2', label: 'Bézout: ax + by = gcd(a,b)', level: 2, x: 165, y: 260 },
      { id: 'n2-1', label: 'a | bc, gcd(a,b)=1 ⇒ a | c', level: 2, x: 325, y: 260 },
      { id: 'n3-1', label: 'Nhân & trừ để ra hằng số', level: 2, x: 500, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'root', target: 'n3' },
      { id: 'e4', source: 'n1', target: 'n1-1' },
      { id: 'e5', source: 'n1', target: 'n1-2' },
      { id: 'e6', source: 'n2', target: 'n2-1' },
      { id: 'e7', source: 'n3', target: 'n3-1' },
    ],
  },
};
