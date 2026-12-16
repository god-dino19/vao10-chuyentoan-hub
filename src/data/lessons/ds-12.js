export default {
  id: 'ds-12',
  title: 'Đa thức hệ số nguyên & Phương trình nghiệm nguyên chứa đa thức',
  part: 3,
  subject: 'Đại số & BĐT',
  level: 'Phân loại 8–10',
  examWeight: '1.5 – 2.0 điểm (Câu phân loại Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  summary30s: {
    examTarget: 'Câu phân loại Vòng 2 Chuyên KHTN (1.5 – 2.0 điểm)',
    coreIdea: 'Hai vũ khí tối thượng của đa thức hệ số nguyên $\\mathbb{Z}[x]$: (1) $(a - b) \\mid (P(a) - P(b))$ giúp chặn ước khi không biết bậc; (2) Định lý Bézout giúp tách $(x - a_i)$ ra ngoài khi biết các điểm trùng.',
  },
  symbolGlossary: [
    {
      symbol: '$P(x) \\in \\mathbb{Z}[x]$',
      meaning: 'Đa thức $P(x) = c_n x^n + \\dots + c_1 x + c_0$ có tất cả các hệ số $c_i$ đều là số nguyên.',
      example: '$P(x) = 2x^2 - 3x + 5 \\in \\mathbb{Z}[x]$, còn $\\frac{1}{2}x^2 + 1 \\notin \\mathbb{Z}[x]$.',
    },
    {
      symbol: 'Đa thức monic',
      meaning: 'Đa thức có hệ số của số hạng bậc cao nhất bằng $1$.',
      example: '$x - a$ hay $x^2 - 3x + 2$ là đa thức monic; chia cho đa thức monic hệ số nguyên luôn cho thương hệ số nguyên.',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Tại sao $a - b \\mid P(a) - P(b)$?',
    statement: 'Cho đa thức bậc hai $P(x) = 2x^2 + 3x + 1$. Giải thích trực giác vì sao $P(a) - P(b)$ luôn chia hết cho $a - b$ với mọi số nguyên $a \\neq b$.',
    steps: [
      'Tính trực tiếp hiệu: $P(a) - P(b) = (2a^2 + 3a + 1) - (2b^2 + 3b + 1) = 2(a^2 - b^2) + 3(a - b)$.',
      'Đặt nhân tử chung $(a - b)$ ra ngoài: $P(a) - P(b) = (a - b)[2(a + b) + 3]$.',
      'Vì $a, b \\in \\mathbb{Z}$ nên $2(a + b) + 3$ là một số nguyên, suy ra ngay $a - b \\mid P(a) - P(b)$.',
      'Tổng quát với bậc $k$ bất kỳ: $a^k - b^k = (a - b)(a^{k-1} + a^{k-2}b + \\dots + b^{k-1})$ luôn chia hết cho $a - b$.',
    ],
  },
  mustProveBox: [
    'Khi dùng Định lý Bézout cho $P(x) \\in \\mathbb{Z}[x]$: viết $P(x) = (x - a)Q(x)$ chỉ được kết luận $Q(x) \\in \\mathbb{Z}[x]$ vì $(x - a)$ là đa thức hệ số nguyên có hệ số bậc cao nhất bằng $1$ (monic) — cần nêu rõ điều này trong bài làm.',
    'Khi từ $a - b \\mid P(a) - P(b)$ suy ra $|a - b| \\le |P(a) - P(b)|$, bắt buộc phải kiểm tra $P(a) - P(b) \\neq 0$ trước (vì $0$ chia hết cho mọi số nguyên khác $0$).',
  ],
  mistakeCompare: [
    {
      wrong: 'Có $P(\\frac{1}{2}) = 0$ với $P(x) \\in \\mathbb{Z}[x]$ rồi viết $P(x) = (2x - 1)Q(x)$ và mặc định $Q(x) \\in \\mathbb{Z}[x]$? (Thực ra $2x-1$ không monic, cần chứng minh lại hoặc xét riêng từng hệ số).',
      right: 'Với nghiệm nguyên $a \\in \\mathbb{Z}$, chia cho $(x - a)$ (hệ số cao nhất là $1$) mới suy ra trực tiếp thương $Q(x) \\in \\mathbb{Z}[x]$.',
    },
    {
      wrong: 'Thấy $a - b \\mid P(a) - P(b)$ liền suy ngay ra $|a - b| \\le |P(a) - P(b)|$ mà quên xét trường hợp $P(a) = P(b)$.',
      right: 'Xét riêng trường hợp $P(a) - P(b) = 0$ trước, chỉ khi $P(a) - P(b) \\neq 0$ mới đánh giá $|a - b| \\le |P(a) - P(b)|$.',
    },
  ],
  callouts: [
    {
      type: 'intuition',
      title: '1. Trực giác cốt lõi',
      content:
        'Mọi đa thức hệ số nguyên đều biến khoảng cách $a - b$ thành bội số của chính nó, nên hiệu $P(a) - P(b)$ luôn chia hết cho $a - b$. Khi biết đa thức khớp với một đa thức đơn giản $g(x)$ tại nhiều điểm nguyên, Định lý Bézout giúp tách các nhị thức $(x - a_i)$ ra ngoài để chặn nghiệm nguyên hoặc khử hết ẩn số.',
    },
    {
      type: 'theorem',
      title: '2. Từ khóa cốt lõi & Công thức bắt buộc nhớ',
      content:
        '- **Ký hiệu chuẩn:** $P(x) \\in \\mathbb{Z}[x]$ (đa thức với tất cả hệ số là số nguyên).\n' +
        '- **Bổ đề hiệu số:** Với mọi $a, b \\in \\mathbb{Z}$ ($a \\neq b$) và $P(x) \\in \\mathbb{Z}[x]$, luôn có $a - b \\mid P(a) - P(b)$ (suy ra từ $a^k - b^k$ chia hết cho $a - b$ với mọi $k \\ge 1$).\n' +
        '- **Định lý Bézout (cho đa thức hệ số nguyên):** Nếu $P(x) \\in \\mathbb{Z}[x]$ có nghiệm nguyên $a$ ($P(a) = 0$) thì tồn tại đa thức $Q(x) \\in \\mathbb{Z}[x]$ sao cho $P(x) = (x - a)Q(x)$.\n' +
        '- **Tổng quát qua $k$ điểm:** Nếu $P(x) \\in \\mathbb{Z}[x]$ thỏa $P(a_i) = g(a_i)$ tại $k$ số nguyên phân biệt $a_1, \\dots, a_k$ thì $P(x) - g(x) = (x - a_1)\\cdots(x - a_k)H(x)$ với $H(x) \\in \\mathbb{Z}[x]$.',
    },
    {
      type: 'mindset',
      title: '3. Dấu hiệu nhận diện & Mẹo nhìn hướng giải trong 2 phút đầu',
      content:
        '- Đề bài mở đầu bằng *"Cho đa thức $P(x)$ với hệ số nguyên"* và cho sẵn vài giá trị rời rạc $P(a), P(b), P(c)$ hoặc một vòng lặp $P(a) = b, P(b) = c, P(c) = a$.\n' +
        '- Nếu đề **không cho bậc** của $P(x)$: lập tức áp dụng $a - b \\mid P(a) - P(b)$ cho mọi cặp điểm nguyên có sẵn để chặn ước.\n' +
        '- Nếu thấy các giá trị $P(a_i)$ cùng nằm trên một biểu thức $g(x)$ đơn giản (như $g(x) = x$ hay $g(x) = x^2$) và đề cho biết bậc của $P(x)$: lập tức xét $Q(x) = P(x) - g(x)$ rồi dùng Định lý Bézout phân tích thành tích nhân tử.',
    },
    {
      type: 'warning',
      title: '4. Bẫy mất điểm oan phòng thi KHTN',
      content:
        '- **Suy ra $|a - b| \\le |P(a) - P(b)|$ khi hiệu bằng $0$:** Từ $a - b \\mid P(a) - P(b)$ chỉ được suy ra $|a - b| \\le |P(a) - P(b)|$ sau khi đã chứng minh chắc chắn $P(a) - P(b) \\neq 0$ (vì $0$ chia hết cho mọi số nguyên khác $0$).\n' +
        '- **Tự ý kết luận thương nguyên khi đa thức chia không monic:** Chỉ khi chia cho đa thức hệ số nguyên có hệ số bậc cao nhất bằng $1$ (như $x - a$) mới suy ra ngay thương $Q(x) \\in \\mathbb{Z}[x]$.\n' +
        '- **Bỏ sót trường hợp $a = b$:** Khi đề chưa cho $a, b$ phân biệt, phải xét riêng $a = b$ trước khi chia hết cho $a - b$.',
    },
  ],
  examples: [
    {
      id: 'ds12-ex1',
      title: 'Ví dụ 1 (Tính chất $a - b \\mid P(a) - P(b)$)',
      statement:
        'Cho đa thức $P(x)$ với hệ số nguyên. Chứng minh rằng không tồn tại ba số nguyên phân biệt $a, b, c$ thỏa mãn đồng thời $P(a) = b$, $P(b) = c$ và $P(c) = a$.',
      hint: 'Áp dụng tính chất $x - y \\mid P(x) - P(y)$ cho ba cặp $(a, b), (b, c), (c, a)$ để suy ra $|a - b| = |b - c| = |c - a| = d > 0$, rồi cộng ba hiệu có dấu.',
      solution:
        'Giả sử tồn tại ba số nguyên đôi một phân biệt $a, b, c$ thỏa mãn bài toán. Đặt $P(x) \\in \\mathbb{Z}[x]$. Với mọi hai số nguyên khác nhau $u, v$, ta có $P(u) - P(v)$ luôn chia hết cho $u - v$.\n\n' +
        'Áp dụng tính chất này lần lượt cho ba cặp $(a, b)$, $(b, c)$, $(c, a)$:\n' +
        '- $a - b \\mid P(a) - P(b) = b - c$;\n' +
        '- $b - c \\mid P(b) - P(c) = c - a$;\n' +
        '- $c - a \\mid P(c) - P(a) = a - b$.\n\n' +
        'Vì $a, b, c$ đôi một phân biệt nên các hiệu đều khác $0$, suy ra:\n' +
        '$$|a - b| \\le |b - c| \\le |c - a| \\le |a - b| \\implies |a - b| = |b - c| = |c - a| = d$$\n' +
        'với $d$ là một số nguyên dương.\n\n' +
        'Khi đó, mỗi số trong ba hiệu $a - b$, $b - c$, $c - a$ chỉ có thể nhận giá trị $d$ hoặc $-d$, tức viết được dưới dạng $\\varepsilon_1 d$, $\\varepsilon_2 d$, $\\varepsilon_3 d$ với $\\varepsilon_i \\in \\{1, -1\\}$. Cộng ba hiệu lại:\n' +
        '$$(a - b) + (b - c) + (c - a) = 0 \\implies (\\varepsilon_1 + \\varepsilon_2 + \\varepsilon_3)d = 0.$$\n' +
        'Vì $d > 0$ nên $\\varepsilon_1 + \\varepsilon_2 + \\varepsilon_3 = 0$, vô lý vì tổng của ba số lẻ $\\pm 1$ luôn là một số lẻ (không thể bằng $0$).\n\n' +
        'Vậy điều giả sử sai, bài toán được chứng minh.',
      whyBox:
        'Tại sao trong bài vòng lặp $P(a)=b, P(b)=c, P(c)=a$ lại không cần biết bậc của $P(x)$? Vì ba cặp $(a,b), (b,c), (c,a)$ tạo thành một vòng khép kín của phép chia hết: $|a-b| \\le |b-c| \\le |c-a| \\le |a-b|$ ép cả ba khoảng cách phải bằng nhau ($= d$)! Sau đó chỉ cần dùng tính chất chẵn lẻ của tổng 3 hiệu có dấu bằng $0$ là bẻ gãy bài toán.',
    },
    {
      id: 'ds12-ex2',
      title: 'Ví dụ 2 (Định lý Bézout & Phương trình nghiệm nguyên)',
      statement:
        'Cho đa thức $P(x)$ hệ số nguyên bậc $4$ có hệ số của $x^4$ bằng $1$, thỏa mãn $P(1) = 1$, $P(2) = 4$, $P(3) = 9$.\n' +
        'a) Chứng minh không thể có $P(4) = 15$.\n' +
        'b) Biết thêm $P(4) = 10$, hãy xác định đa thức $P(x)$ và tìm tất cả các số nguyên $x$ sao cho $P(x) = x^2$.',
      hint: 'Xét $Q(x) = P(x) - x^2$; ta có $Q(1) = Q(2) = Q(3) = 0$, nên $Q(x) = (x - 1)(x - 2)(x - 3)(x - m)$ với $m \\in \\mathbb{Z}$.',
      solution:
        'Xét đa thức $Q(x) = P(x) - x^2$. Vì $P(x)$ hệ số nguyên bậc $4$ có hệ số của $x^4$ bằng $1$, nên $Q(x)$ cũng là đa thức hệ số nguyên bậc $4$ có hệ số của $x^4$ bằng $1$.\n\n' +
        'Từ giả thiết ta có $Q(1) = 0$, $Q(2) = 0$, $Q(3) = 0$. Áp dụng liên tiếp Định lý Bézout, $Q(x)$ chia hết cho $(x - 1)(x - 2)(x - 3)$. Vì $Q(x)$ bậc $4$ và có hệ số cao nhất bằng $1$, tồn tại hằng số $m$ sao cho:\n' +
        '$$Q(x) = (x - 1)(x - 2)(x - 3)(x - m).$$\n' +
        'Khai triển $(x - 1)(x - 2)(x - 3)(x - m)$, hệ số của $x^3$ trong $Q(x)$ là $-(1 + 2 + 3 + m) = -(6 + m)$. Do $Q(x)$ có hệ số nguyên nên $m \\in \\mathbb{Z}$. Vậy:\n' +
        '$$P(x) = x^2 + (x - 1)(x - 2)(x - 3)(x - m).$$\n' +
        '**a)** Nếu $P(4) = 15$ thì $Q(4) = 15 - 4^2 = -1$. Mặt khác $Q(4) = (4 - 1)(4 - 2)(4 - 3)(4 - m) = 6(4 - m)$. Vì $m \\in \\mathbb{Z}$ nên $6 \\mid Q(4)$, suy ra $6 \\mid (-1)$ (vô lý). Vậy không thể có $P(4) = 15$.\n\n' +
        '**b)** Với $P(4) = 10$, ta có $Q(4) = 10 - 16 = -6 \\implies 6(4 - m) = -6 \\implies 4 - m = -1 \\implies m = 5$.\n' +
        'Vậy $P(x) = x^2 + (x - 1)(x - 2)(x - 3)(x - 5)$.\n' +
        'Phương trình $P(x) = x^2 \\iff Q(x) = 0 \\iff (x - 1)(x - 2)(x - 3)(x - 5) = 0 \\iff x \\in \\{1; 2; 3; 5\\}$ (đều là số nguyên).',
      whyBox:
        'Tại sao lại đặt đa thức phụ $Q(x) = P(x) - x^2$? Vì đề cho $P(1) = 1^2,\\; P(2) = 2^2,\\; P(3) = 3^2$. Đưa hết về $Q(x) = P(x) - x^2$ biến 3 dữ kiện rời rạc thành 3 nghiệm đẹp $Q(1) = Q(2) = Q(3) = 0$, lập tức kích hoạt Định lý Bézout để viết $Q(x)$ dưới dạng tích $(x-1)(x-2)(x-3)(x-m)$.',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Đa thức hệ số nguyên',
    subtitle: 'Kiểm tra bổ đề hiệu số và điều kiện thương nguyên của Định lý Bézout',
    questions: [
      {
        id: 'ds12-q1',
        prompt: 'Cho $P(x) \\in \\mathbb{Z}[x]$ biết $P(2) = 5$. Có tồn tại đa thức nào như vậy thỏa $P(5) = 10$ không?',
        options: [
          'Có, chọn $P(x) = x + 3$',
          'Không, vì $5 - 2 = 3$ phải là ước của $P(5) - P(2) = 5$, điều này vô lý',
          'Có, nếu bậc của $P(x)$ lớn hơn hoặc bằng 2',
          'Không đủ dữ kiện để kết luận',
        ],
        correctIndex: 1,
        explanation: 'Với mọi $P(x) \\in \\mathbb{Z}[x]$, ta luôn có $(5 - 2) \\mid (P(5) - P(2))$, tức $3 \\mid 5$ (vô lý).',
      },
      {
        id: 'ds12-q2',
        prompt: 'Từ $P(a) = 0$ với $P(x) \\in \\mathbb{Z}[x]$, vì sao viết $P(x) = (x - a)Q(x)$ chắc chắn cho $Q(x) \\in \\mathbb{Z}[x]$, còn tách thừa số $(2x - 1)$ lại không bảo đảm thương nguyên?',
        options: [
          'Vì $x - a$ có bậc 1',
          'Vì $x - a$ là đa thức hệ số nguyên có hệ số bậc cao nhất bằng $1$ (monic) nên phép chia giữ nguyên tính nguyên của mọi hệ số thương',
          'Vì $a$ luôn là số dương',
          'Vì $(2x - 1)$ có hệ số tự do âm',
        ],
        correctIndex: 1,
        explanation: 'Chỉ phép chia đa thức hệ số nguyên cho đa thức monic (hệ số bậc cao nhất bằng $1$) mới bảo đảm thương cũng thuộc $\\mathbb{Z}[x]$.',
      },
      {
        id: 'ds12-q3',
        prompt: 'Cho $P(x) \\in \\mathbb{Z}[x]$ bậc $3$ có hệ số $x^3$ bằng $1$, thỏa $P(1) = 2,\\; P(2) = 3,\\; P(3) = 4$. Dạng chuẩn của $P(x)$ là:',
        options: [
          '$P(x) = (x - 1)(x - 2)(x - 3) + x + 1$',
          '$P(x) = (x - 1)(x - 2)(x - 3) + x$',
          '$P(x) = (x - 1)(x - 2)(x - 3) - x - 1$',
          '$P(x) = x(x - 1)(x - 2) + 2$',
        ],
        correctIndex: 0,
        explanation: 'Thấy $P(k) = k + 1$ tại $k = 1, 2, 3$, nên $Q(x) = P(x) - (x + 1)$ có 3 nghiệm $1, 2, 3$ và bậc 3 monic $\\implies Q(x) = (x-1)(x-2)(x-3)$.',
      },
    ],
  },
  exercises: [
    {
      id: 'ds12-bt1',
      title: 'Bài 1 (Ứng dụng bổ đề hiệu số $a - b \\mid P(a) - P(b)$)',
      source: 'Đề luyện thi Chuyên KHTN',
      statement: `Cho đa thức $P(x)$ với hệ số nguyên thỏa mãn $P(1) = 2$ và $P(4) = 8$. Hỏi phương trình $P(x) = 5$ có thể có nghiệm nguyên $x$ nào không? Nếu có, hãy tìm tất cả các giá trị nguyên $x$ có thể.`,
      hints: [
        'Giả sử $x \\in \\mathbb{Z}$ thỏa $P(x) = 5$. Áp dụng tính chất chia hết cho cặp $(x; 1)$ và cặp $(x; 4)$.',
        'Từ $(x - 1) \\mid (5 - 2) = 3$ và $(x - 4) \\mid (5 - 8) = -3$, liệt kê các ước của $3$ rồi đối chiếu giao hai tập nghiệm.',
      ],
      solution: `**Bước 1:** Giả sử tồn tại $x \\in \\mathbb{Z}$ sao cho $P(x) = 5$. Vì $P(1) = 2 \\neq 5$ và $P(4) = 8 \\neq 5$ nên $x \\neq 1$ và $x \\neq 4$.

**Bước 2:** Áp dụng tính chất $a - b \\mid P(a) - P(b)$ cho $P(x) \\in \\mathbb{Z}[x]$:
- Với $a = x,\\; b = 1$: $(x - 1) \\mid P(x) - P(1) = 5 - 2 = 3 \\implies x - 1 \\in \\{\\pm 1;\\; \\pm 3\\} \\implies x \\in \\{-2;\\; 0;\\; 2;\\; 4\\}$.
- Với $a = x,\\; b = 4$: $(x - 4) \\mid P(x) - P(4) = 5 - 8 = -3 \\implies x - 4 \\in \\{\\pm 1;\\; \\pm 3\\} \\implies x \\in \\{1;\\; 3;\\; 5;\\; 7\\}$.

**Bước 3:** Giao hai tập giá trị trên là tập rỗng!
Vậy không tồn tại số nguyên $x$ nào để $P(x) = 5$.`,
    },
    {
      id: 'ds12-bt2',
      title: 'Bài 2 (Định lý Bézout qua $Q(x) = P(x) - g(x)$)',
      source: 'Đề ôn tập Vòng 2 KHTN',
      statement: `Cho đa thức $P(x)$ hệ số nguyên bậc $4$ có hệ số cao nhất bằng $1$, thỏa mãn $P(1) = 2$, $P(2) = 5$, $P(3) = 10$ và $P(4) = 23$. Tìm tất cả các số nguyên $x$ sao cho $P(x) = x^2 + 1$.`,
      hints: [
        'Nhận xét quy luật $2 = 1^2+1,\\; 5 = 2^2+1,\\; 10 = 3^2+1$, từ đó đặt $Q(x) = P(x) - (x^2 + 1)$.',
        'Viết $Q(x) = (x - 1)(x - 2)(x - 3)(x - m)$ với $m \\in \\mathbb{Z}$, dùng $P(4) = 23$ để tìm $m$.',
      ],
      solution: `**Bước 1:** Đặt $Q(x) = P(x) - (x^2 + 1)$. Vì $P(x) \\in \\mathbb{Z}[x]$ bậc $4$ hệ số cao nhất bằng $1$, nên $Q(x) \\in \\mathbb{Z}[x]$ cũng bậc $4$ và có hệ số cao nhất bằng $1$.

**Bước 2:** Ta có $Q(1) = 2 - 2 = 0$, $Q(2) = 5 - 5 = 0$, $Q(3) = 10 - 10 = 0$.
Theo Định lý Bézout (chia liên tiếp cho các đa thức monic $x-1, x-2, x-3$), tồn tại $m \\in \\mathbb{Z}$ sao cho:
$$Q(x) = (x - 1)(x - 2)(x - 3)(x - m)$$

**Bước 3:** Thay $x = 4$, từ $P(4) = 23$ suy ra $Q(4) = 23 - (4^2 + 1) = 6$:
$$(4 - 1)(4 - 2)(4 - 3)(4 - m) = 6 \\iff 6(4 - m) = 6 \\iff 4 - m = 1 \\iff m = 3$$
Vậy $Q(x) = (x - 1)(x - 2)(x - 3)^2$.
Phương trình $P(x) = x^2 + 1 \\iff Q(x) = 0 \\iff x \\in \\{1;\\; 2;\\; 3\\}$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Đa thức hệ số nguyên Z[x]', level: 0, x: 340, y: 20 },
      { id: 'n1', label: 'Bổ đề hiệu số', level: 1, x: 100, y: 140 },
      { id: 'n2', label: 'Định lý Bézout', level: 1, x: 340, y: 140 },
      { id: 'n3', label: 'Bẫy mất điểm', level: 1, x: 580, y: 140 },
      { id: 'n1-1', label: '(a − b) | (P(a) − P(b))', level: 2, x: 60, y: 260 },
      { id: 'n2-1', label: 'Xét Q(x) = P(x) − g(x) phân tích nhân tử', level: 2, x: 320, y: 260 },
      { id: 'n3-1', label: 'Xét P(a) = P(b) & đa thức chia monic', level: 2, x: 580, y: 260 },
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
