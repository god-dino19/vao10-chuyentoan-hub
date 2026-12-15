export default {
  id: 'ds-12',
  title: 'Đa thức hệ số nguyên & Phương trình nghiệm nguyên chứa đa thức',
  part: 1,
  subject: 'Đại số & BĐT',
  level: 'Phân loại 8–10',
  examWeight: '1.5 – 2.0 điểm (Câu phân loại Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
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
          'Có, chọn $P(x) = x + 3$? (Không, $5 + 3 = 8$)',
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
    ],
  },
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
