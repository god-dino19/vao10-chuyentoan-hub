export default {
  id: 'sh-6',
  title: 'Định lý Fermat nhỏ, Euler & Ước nguyên tố 4k+3',
  part: 3,
  subject: 'Số học',
  level: 'Phân loại 8–10',
  examWeight: '1.5 điểm (Câu phân loại Vòng 2)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  isPlaceholder: false,
  summary30s: {
    targetQuestion: 'Câu 2.1 / Câu phân loại (Vòng 2 Toán Chuyên KHTN)',
    points: '1,5 điểm',
    coreIdea: 'Fermat nhỏ $a^{p-1} \\equiv 1 \\pmod p$ ($p \\nmid a$); ước nguyên tố dạng $4k+3$ không bao giờ chia hết $a^2+b^2$ trừ khi cùng chia hết $a$ và $b$.',
  },
  symbolGlossary: [
    {
      symbol: '$\\varphi(m)$ (Hàm Euler)',
      meaning: 'Số lượng các số nguyên dương $\\le m$ và nguyên tố cùng nhau với $m$. Với $p$ nguyên tố thì $\\varphi(p) = p - 1$.',
      tinyExample: '$\\varphi(7) = 6$ (các số $1,2,3,4,5,6$); $\\varphi(6) = 2$ (chỉ có $1$ và $5$).',
    },
    {
      symbol: '$p = 4k + 3$ và $p \\mid (a^2 + b^2)$',
      meaning: 'Mọi số nguyên tố lẻ hoặc có dạng $4k+1$ (như $5, 13, 17$) hoặc $4k+3$ (như $3, 7, 11$). Riêng loại $4k+3$ hễ chia hết $a^2+b^2$ thì bắt buộc chia hết cả $a$ lẫn $b$.',
      tinyExample: 'Vì $7 = 4 \\cdot 1 + 3$, nếu $7 \\mid (a^2 + b^2)$ thì $7 \\mid a$ và $7 \\mid b$.',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1 — Dùng Fermat nhỏ hạ số mũ lớn)',
    statement: 'Tìm số dư của $3^{20}$ khi chia cho $7$.',
    steps: [
      'Bước 1: Vì $7$ là số nguyên tố và $7 \\nmid 3$, theo Định lý Fermat nhỏ: $3^{7-1} = 3^6 \\equiv 1 \\pmod{7}$.',
      'Bước 2: Chia số mũ $20$ cho $6$: $20 = 6 \\cdot 3 + 2$.',
      'Bước 3: $3^{20} = (3^6)^3 \\cdot 3^2 \\equiv 1^3 \\cdot 9 \\equiv 2 \\pmod{7}$. Vậy $3^{20}$ chia $7$ dư $2$.',
    ],
  },
  mustProveBox: [
    '**Bổ đề ước nguyên tố $4k+3$ (Bắt buộc chứng minh lại nếu dùng trong KHTN):** Nếu $p = 4k + 3$ nguyên tố và $p \\mid (a^2+b^2)$ thì $p \\mid a, b$. Chứng minh nhanh trong 4 dòng bằng phản chứng: giả sử $p \\nmid a \\implies p \\nmid b$; theo Fermat nhỏ $a^{p-1} \\equiv b^{p-1} \\equiv 1 \\pmod p$. Nhưng $a^2 \\equiv -b^2 \\pmod p \\implies (a^2)^{2k+1} \\equiv -(b^2)^{2k+1} \\pmod p \\implies a^{p-1} + b^{p-1} \\equiv 0 \\pmod p \\implies 2 \\equiv 0 \\pmod p$ (vô lý!).',
  ],
  mistakeCompare: [
    {
      wrong: 'Áp dụng Fermat nhỏ viết $a^{p-1} \\equiv 1 \\pmod p$ cho mọi số nguyên $a$ (quên kiểm tra $p \\nmid a$).',
      right: 'Luôn kiểm tra (hoặc xét riêng trường hợp) $p \\mid a$ trước khi dùng $a^{p-1} \\equiv 1 \\pmod p$.',
    },
    {
      wrong: 'Nhầm sang $p = 4k+1$: thấy $5 \\mid (a^2 + b^2)$ liền suy ra $5 \\mid a, b$.',
      right: 'Sai! $5 \\mid (1^2 + 2^2)$ nhưng $5 \\nmid 1, 2$. Tính chất này chỉ đúng cho $p = 4k + 3$!',
    },
  ],
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào công thức',
      content: `- **Định lý Fermat nhỏ:** Khi bạn lấy một số $a$ nhân liên tiếp với chính nó rồi chia lấy dư cho một số nguyên tố $p$ (không chia hết $a$), kết quả sẽ quay vòng thành một chu kỳ lặp lại. Fermat nhỏ nói rằng đến bước thứ $p-1$, số dư chắc chắn quay về $1$ ($a^{p-1} \\equiv 1 \\pmod{p}$).
- **Cấp của số nguyên $\\operatorname{ord}_m(a)$:** Nếu quay vòng mất $p-1$ bước mới về $1$ là tối đa, thì **cấp** $d$ chính là **độ dài vòng lặp nhỏ nhất** đầu tiên đưa ta về $1$. Vì mọi lần về $1$ đều phải đi hết trọn vẹn số vòng lặp nên $d$ luôn là ước của mọi số mũ $n$ làm $a^n \\equiv 1 \\pmod{m}$.
- **Ước nguyên tố dạng $4k+3$:** Tổng hai bình phương $a^2 + b^2$ rất "kỵ" các số nguyên tố dạng $4k+3$ (như $3, 7, 11, 19$). Nếu lỡ chia hết cho một anh $p = 4k+3$, thì bắt buộc cả $a$ và $b$ đều phải chia hết cho $p$.`,
    },
    {
      type: 'theorem',
      title: 'Định lý cốt lõi',
      content: `- **Định lý Fermat nhỏ & Euler:**
  - Nếu $p$ nguyên tố và $p \\nmid a$ thì $a^{p-1} \\equiv 1 \\pmod{p}$.
  - Tổng quát, với $\\gcd(a, m) = 1$ thì $a^{\\varphi(m)} \\equiv 1 \\pmod{m}$ (trong đó $\\varphi(m)$ là số các số nguyên dương $\\le m$ và nguyên tố cùng nhau với $m$).
- **Cấp của số nguyên $\\operatorname{ord}_m(a)$:** Là số nguyên dương $d$ nhỏ nhất sao cho $a^d \\equiv 1 \\pmod{m}$. Khi đó:
  $$a^n \\equiv 1 \\pmod{m} \\iff d \\mid n \\qquad \\text{và luôn có } d \\mid \\varphi(m)$$
- **Ước nguyên tố dạng $4k+3$ và $3k+1$:**
  - Nếu $p$ nguyên tố dạng $4k+3$ và $p \\mid (a^2 + b^2)$ thì $p \\mid a$ và $p \\mid b$.
  - Ước nguyên tố lẻ của $a^2 + ab + b^2$ (với $\\gcd(a, b) = 1$) chỉ có thể là $3$ hoặc có dạng $3k + 1$.`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy phương trình nghiệm nguyên có $a^2 + b^2$ chia hết cho số có ước $4k+3$, hoặc phương trình $x + y + 1 = xyz$:** Nếu không có số mũ lớn, ưu tiên đánh giá thứ tự biến ($1 \\le x \\le y$) để chặn tích $xz \\le 2$; nếu có $a^n \\equiv 1 \\pmod{p}$, dùng ngay $\\operatorname{ord}_p(a) \\mid \\gcd(n, p-1)$.`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Quên điều kiện $\\gcd(a, p) = 1$ khi dùng Fermat nhỏ:** Nếu $p \\mid a$ thì $a^{p-1} \\equiv 0 \\pmod{p}$ chứ không phải $1$!
- **Dùng tính chất ước $4k+3$ mà không chứng minh lại (nếu đề không cho sẵn):** Trong phòng thi Chuyên KHTN, nếu dùng bổ đề "$p = 4k+3$ và $p \\mid a^2+b^2 \\implies p \\mid a, b$", nên dành 3 dòng chứng minh lại bằng Fermat nhỏ ($a^{p-1} + b^{p-1} = (a^2)^{2k+1} + (b^2)^{2k+1} \\equiv 0 \\pmod{p}$, vô lý nếu $p \\nmid a$).`,
    },
  ],
  examples: [
    {
      id: 'sh6-ex1',
      title: 'Ví dụ (Chứng minh bổ đề ước nguyên tố dạng 4k+3)',
      statement: `Cho $p$ là số nguyên tố dạng $4k + 3$ và $a, b$ là các số nguyên thỏa mãn $(a^2 + b^2) \\vdots p$. Chứng minh rằng $a \\vdots p$ và $b \\vdots p$.`,
      hint: `Giả sử phản chứng $a \\not\\vdots p$ (khi đó $b \\not\\vdots p$). Áp dụng Định lý Fermat nhỏ cho $a^{p-1}$ và $b^{p-1}$, viết $p - 1 = 2(2k+1)$ rồi dùng $a^2 \\equiv -b^2 \\pmod{p}$.`,
      solution: `- Giả sử phản chứng $a \\not\\vdots p$. Vì $(a^2 + b^2) \\vdots p$ nên suy ra $b \\not\\vdots p$.
- Áp dụng Định lý Fermat nhỏ vì $\\gcd(a, p) = \\gcd(b, p) = 1$:
$$a^{p-1} \\equiv 1 \\pmod{p} \\qquad \\text{và} \\qquad b^{p-1} \\equiv 1 \\pmod{p}$$
- Mặt khác, $p - 1 = 4k + 2 = 2(2k + 1)$ và từ $a^2 + b^2 \\equiv 0 \\pmod{p}$ ta có $a^2 \\equiv -b^2 \\pmod{p}$. Lũy thừa bậc lẻ $2k+1$ hai vế:
$$(a^2)^{2k+1} \\equiv (-b^2)^{2k+1} = -(b^2)^{2k+1} \\pmod{p}$$
$$\\implies a^{p-1} + b^{p-1} \\equiv 0 \\pmod{p}$$
- Thay $a^{p-1} \\equiv b^{p-1} \\equiv 1 \\pmod{p}$ vào ta được $2 \\equiv 0 \\pmod{p}$, vô lý vì $p = 4k+3 \\ge 3$ lẻ!
- Vậy bắt buộc $a \\vdots p$, từ đó suy ra $b^2 \\vdots p \\implies b \\vdots p$ (đpcm).`,
      whyBox: [
        {
          step: 'Tại sao ước nguyên tố dạng $4k+3$ lại làm bùng mâu thuẫn với Fermat nhỏ?',
          reason: 'Vì $p - 1 = (4k+3) - 1 = 4k + 2 = 2(2k + 1)$, trong đó thừa số $2k + 1$ là **số lẻ**! Khi nâng $a^2 \\equiv -b^2 \\pmod p$ lên lũy thừa bậc lẻ $2k+1$, dấu trừ được giữ nguyên: $(a^2)^{2k+1} \\equiv -(b^2)^{2k+1}$, dẫn đến $1 + 1 = 2 \\equiv 0 \\pmod p$ vô lý!',
        },
      ],
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Fermat nhỏ, Euler & Ước 4k+3',
    subtitle: 'Kiểm tra điều kiện áp dụng Fermat nhỏ và nhận diện ước 4k+3',
    questions: [
      {
        id: 'sh6-q1',
        prompt: 'Cho $p = 11$ và số nguyên $a$ thỏa mãn $11 \\nmid a$. Theo Định lý Fermat nhỏ, $a^{10}$ chia $11$ dư bao nhiêu?',
        options: ['$0$', '$1$', '$10$', '$a$'],
        correctIndex: 1,
        explanation: 'Vì $11$ nguyên tố và $11 \\nmid a$, theo Fermat nhỏ $a^{11-1} = a^{10} \\equiv 1 \\pmod{11}$.',
      },
      {
        id: 'sh6-q2',
        prompt: 'Cho $7 \\mid (x^2 + y^2)$ với $x, y \\in \\mathbb{Z}$. Ta suy ra được điều gì?',
        options: [
          '$7 \\mid x$ và $7 \\mid y$',
          '$x = y$',
          '$x + y \\vdots 7$',
          'Không suy ra được gì',
        ],
        correctIndex: 0,
        explanation: 'Vì $7 = 4 \\cdot 1 + 3$ là số nguyên tố dạng $4k+3$, nên $7 \\mid (x^2 + y^2) \\implies 7 \\mid x$ và $7 \\mid y$.',
      },
      {
        id: 'sh6-q3',
        prompt: 'Nếu $a = 5$ và $p = 5$, giá trị của $a^{p-1} \\pmod{p}$ bằng bao nhiêu?',
        options: ['$1$', '$0$', '$4$', '$5$'],
        correctIndex: 1,
        explanation: 'Vì $p \\mid a$ ($5 \\mid 5$) nên KHÔNG thỏa mãn điều kiện Fermat nhỏ; $5^4 \\equiv 0 \\pmod 5$.',
      },
    ],
  },
  exercises: [
    {
      id: 'sh6-bt1',
      title: 'Bài 1 (Sắp thứ tự biến)',
      source: 'Đề kiểm tra KHTN 2021 Vòng 2 – Đợt 1',
      statement: `Tìm tất cả các bộ ba số nguyên dương $(x; y; z)$ thỏa mãn:
$$x + y + 1 = xyz$$`,
      hints: [
        'Gợi ý 1 (Hướng mở): Vì vai trò của $x$ và $y$ như nhau, giả sử $1 \\le x \\le y$.',
        'Gợi ý 2 (Nút thắt): Nếu $x = y$ thì $y^2 \\mid (2y+1)$ (thử $y=1,2,3$); nếu $x < y$ thì $2y \\ge x + y + 1 = xyz \\implies xz \\le 2$.',
      ],
      solution: `- Không mất tính tổng quát, giả sử $1 \\le x \\le y$.
- Nếu $x = y$: $2y + 1 = y^2 z \\implies y \\mid 1 \\implies y = 1 \\implies x = 1, z = 3$.
- Nếu $x < y$: $x + 1 \\le y \\implies xyz = x + y + 1 \\le 2y \\implies xz \\le 2$.
  - $xz = 1 \\implies x = 1, z = 1 \\implies y + 2 = y$ (vô lý).
  - $xz = 2 \\implies (x, z) = (1, 2)$ cho $y + 2 = 2y \\implies y = 2$; hoặc $(x, z) = (2, 1)$ cho $y + 3 = 2y \\implies y = 3$.
- Đổi vai trò $x, y$ ta được: $(1; 1; 3),\\, (1; 2; 2),\\, (2; 1; 2),\\, (2; 3; 1),\\, (3; 2; 1)$.`,
    },
    {
      id: 'sh6-bt2',
      title: 'Bài 2 (Ứng dụng ước 4k+3)',
      source: 'Ôn thi Số học KHTN',
      statement: `Chứng minh rằng phương trình $x^2 + y^2 = 7z^2$ không có nghiệm nguyên dương $(x; y; z)$.`,
      hints: [
        'Gợi ý 1 (Hướng mở): Số $7 = 4 \\cdot 1 + 3$ là số nguyên tố dạng $4k+3$, và $7 \\mid (x^2 + y^2)$.',
        'Gợi ý 2 (Nút thắt): Suy ra $7 \\mid x$ và $7 \\mid y$, đặt $x = 7x_1, y = 7y_1$ rồi thay vào chia cả hai vế cho $7$ để thấy $7 \\mid z$ (lùi vô hạn).',
      ],
      solution: `- Giả sử có nghiệm nguyên dương $(x; y; z)$, chọn bộ có $x + y + z$ nhỏ nhất.
- Từ $x^2 + y^2 = 7z^2 \\implies 7 \\mid (x^2 + y^2)$. Vì $7$ là số nguyên tố dạng $4k+3$ nên $7 \\mid x$ và $7 \\mid y$.
- Đặt $x = 7x_1,\\; y = 7y_1$ ($x_1, y_1 \\in \\mathbb{Z}^+$), thay vào: $49(x_1^2 + y_1^2) = 7z^2 \\implies 7(x_1^2 + y_1^2) = z^2 \\implies 7 \\mid z$.
- Đặt $z = 7z_1$, rút gọn tiếp được $x_1^2 + y_1^2 = 7z_1^2$ với $x_1 + y_1 + z_1 = \\frac{x+y+z}{7} < x+y+z$ (mâu thuẫn!). Vậy vô nghiệm.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Fermat nhỏ, Euler & Ước 4k+3', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Fermat nhỏ & Euler', level: 1, x: 60, y: 140 },
      { id: 'n2', label: 'Cấp ord_m(a)', level: 1, x: 290, y: 140 },
      { id: 'n3', label: 'Ước nguyên tố đặc biệt', level: 1, x: 520, y: 140 },
      { id: 'n1-1', label: 'a^(p-1) ≡ 1 (mod p) khi p ∤ a', level: 2, x: 20, y: 260 },
      { id: 'n2-1', label: 'a^n ≡ 1 ⇔ ord_m(a) | n', level: 2, x: 270, y: 260 },
      { id: 'n3-1', label: 'p=4k+3 | a²+b² ⇒ p | a, b', level: 2, x: 510, y: 260 },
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
