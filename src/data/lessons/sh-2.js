export default {
  id: 'sh-2',
  title: 'Đồng dư thức & Mẹo chia hết cho hợp số (30, 60)',
  part: 3,
  subject: 'Số học',
  level: 'Nền tảng',
  examWeight: '1.0 – 1.5 điểm (Câu 2.1 Vòng 1 & Vòng 2)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  visual: {
    type: 'modulo-clock',
    title: 'Đồng hồ Modulo tương tác',
    subtitle: 'Chọn modulo m và trượt số a để xem kim đồng hồ chỉ đúng số dư',
  },
  summary30s: {
    targetQuestion: 'Câu 2.1 (Vòng 1 & Vòng 2 Toán Chuyên KHTN)',
    points: '1,0 – 1,5 điểm',
    coreIdea: 'Đồng dư $a \\equiv b \\pmod m$ nghĩa là $a - b$ chia hết cho $m$ (dư giống nhau khi chia $m$); muốn chứng minh chia hết cho hợp số $60$, tách thành $3 \\cdot 4 \\cdot 5$ **đôi một nguyên tố cùng nhau**.',
  },
  symbolGlossary: [
    {
      symbol: '$a \\equiv b \\pmod{m}$',
      meaning: 'Đọc là *"$a$ đồng dư với $b$ theo mô-đun $m$"*, nghĩa là $a$ và $b$ có **cùng số dư** khi chia cho $m$, tức $(a - b) \\vdots m$.',
      tinyExample: '$17 \\equiv 2 \\pmod{5}$ và $17 \\equiv -3 \\pmod{5}$ (dùng số âm nhỏ để nâng lũy thừa rất tiện!).',
    },
    {
      symbol: 'Đôi một nguyên tố cùng nhau',
      meaning: 'Mọi cặp 2 số chọn ra trong nhóm đều có ƯCLN bằng $1$ (bắt buộc khi tách hợp số!).',
      tinyExample: '$30 = 2 \\cdot 3 \\cdot 5$ hợp lệ; $12 = 2 \\cdot 6$ KHÔNG hợp lệ vì $\\gcd(2, 6) = 2 \\neq 1$.',
    },
  ],
  labPrompt: 'Chọn mô-đun $m = 5$ hoặc $m = 7$ trên đồng hồ đồng dư rồi kéo thanh $a$ để thấy mọi số rơi vào cùng một vạch kim đều cộng/trừ/nhân giống hệt nhau.',
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1 — Dùng số dư âm để nâng lũy thừa)',
    statement: 'Tìm số dư của $2^{100}$ khi chia cho $3$ và chứng minh $n^3 - n$ chia hết cho $6$ với mọi $n \\in \\mathbb{Z}$.',
    steps: [
      'a) Vì $2 \\equiv -1 \\pmod{3}$ nên $2^{100} \\equiv (-1)^{100} = 1 \\pmod{3}$. Vậy $2^{100}$ chia $3$ dư $1$.',
      'b) $n^3 - n = (n - 1)n(n + 1)$ là tích $3$ số nguyên liên tiếp nên chia hết cho $2$ và cho $3$. Vì $\\gcd(2, 3) = 1$ nên chia hết cho $2 \\cdot 3 = 6$.',
    ],
  },
  mistakeCompare: [
    {
      wrong: 'Thấy $N \\vdots 4$ và $N \\vdots 6$ liền suy ra $N \\vdots 24$.',
      right: 'Phải tách $24 = 3 \\cdot 8$ (vì $\\gcd(3, 8) = 1$, còn $\\gcd(4, 6) = 2 \\neq 1$ nên chỉ suy ra được $N \\vdots 12$).',
    },
    {
      wrong: 'Từ $2a \\equiv 2b \\pmod{6}$ chia cả hai vế cho $2$ ra $a \\equiv b \\pmod{6}$.',
      right: 'Chỉ được chia cho $c$ khi $\\gcd(c, m) = 1$; nếu không phải chia cả mô-đun: $a \\equiv b \\pmod{3}$.',
    },
  ],
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào công thức',
      content: `- **Đồng dư là gì?** Hãy nhìn chiếc đồng hồ $12$ giờ: $14$ giờ chiều hay $26$ giờ nữa thì kim giờ cũng đều chỉ đúng vào số $2$. Trong toán học, ta viết $14 \\equiv 2 \\pmod{12}$ — nghĩa là chia cho $12$ đều dư $2$. Thay vì tính với số khổng lồ (như $2^{100}$), ta chỉ cần giữ lại **phần dư** nhỏ xíu của nó để cộng, trừ, nhân cho nhẹ đầu.
- **Chia hết cho hợp số ($30, 60$):** Muốn biết một số có chia hết cho $60$ hay không, kiểm tra trực tiếp rất khó. Ta tách $60 = 3 \\cdot 4 \\cdot 5$. Vì $3, 4, 5$ không có ước chung nào lớn hơn $1$, nên chỉ cần số đó chia hết cho từng anh $3, 4, 5$ riêng lẻ là chắc chắn chia hết cho $60$.`,
    },
    {
      type: 'theorem',
      title: 'Tính chất đồng dư cần nắm',
      content: `Cho số nguyên dương $m > 0$. Ta viết $a \\equiv b \\pmod{m}$ nếu $(a - b) \\vdots m$.
- **Cộng, trừ, nhân, lũy thừa:** Nếu $a \\equiv b \\pmod{m}$ và $c \\equiv d \\pmod{m}$ thì:
  - $a \\pm c \\equiv b \\pm d \\pmod{m}$
  - $ac \\equiv bd \\pmod{m}$
  - $a^k \\equiv b^k \\pmod{m}$ với mọi $k \\in \\mathbb{Z}^+$.
- **Tách hợp số:** Nếu $m = p_1^{e_1} p_2^{e_2} \\cdots p_k^{e_k}$ (các $p_i$ nguyên tố khác nhau), muốn chứng minh $A \\vdots m$, chỉ cần chứng minh $A$ chia hết cho từng lũy thừa $p_i^{e_i}$.`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy nhiều số nguyên tố liên tiếp hoặc nằm trong khoảng hẹp** (như $p < q < r < s < p+10$): xét số dư của chúng khi chia cho $3$ và $5$ để khóa chặt vị trí của từng số.
- **Thấy lũy thừa bậc $5$ như $a^5 + b^5$ và số $30$:** Nhớ ngay tính chất $n^5 - n = n(n-1)(n+1)(n^2+1)$ luôn chia hết cho $30$ với mọi số nguyên $n$.`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Không được tùy tiện chia 2 vế đồng dư:** Từ $2a \\equiv 2b \\pmod{6}$ **không** suy ra được $a \\equiv b \\pmod{6}$ (mà chỉ là $\\pmod{3}$). Chỉ được chia cả hai vế cho $c$ khi $\\gcd(c, m) = 1$.
- **Tách hợp số sai:** Không được tách $12 = 2 \\cdot 6$ rồi chứng minh chia hết cho $2$ và $6$ (vì $\\gcd(2, 6) = 2 \\ne 1$, ví dụ số $6$ chia hết cho cả $2$ và $6$ nhưng không chia hết cho $12$). Phải tách thành $12 = 3 \\cdot 4$.`,
    },
  ],
  examples: [
    {
      id: 'sh2-ex1',
      title: 'Ví dụ (Đề kiểm tra KHTN Vòng 2 – Đợt 1 ngày 21/01/2024)',
      statement: `Với $p, q, r, s$ là những số nguyên tố thỏa mãn $5 < p < q < r < s < p + 10$. Chứng minh rằng $p + q + r + s$ chia hết cho $60$.`,
      hint: `Vì $p > 5$ nên $p, q, r, s$ đều là số lẻ và nằm gọn trong $5$ số lẻ liên tiếp $\\{p, p+2, p+4, p+6, p+8\\}$. Chỉ có đúng $1$ số bị bỏ ra khỏi bộ $5$ số này. Hãy xét $\\pmod{3}$ xem số nào bị bỏ ra!`,
      solution: `- Do $p > 5$ nên $p, q, r, s$ đều là số nguyên tố lẻ. Vì $p < q < r < s < p + 10$ nên $4$ số này nằm trong tập $5$ số lẻ liên tiếp:
$$A = \\{p,\\, p+2,\\, p+4,\\, p+6,\\, p+8\\}$$
- **Xét $\\pmod{3}$ để tìm xem số nào bị loại:** Ba số $p, p+2, p+4$ có số dư khi chia cho $3$ đôi một khác nhau. Vì $p > 3$ nên không có số nguyên tố nào trong $\\{p, q, r, s\\}$ chia hết cho $3$:
  - Nếu $p \\equiv 1 \\pmod{3}$: cả $p+2$ và $p+8$ đều chia hết cho $3$ nên bị loại, trong $A$ chỉ còn tối đa $3$ số $\\{p, p+4, p+6\\}$ — không đủ $4$ số nguyên tố (loại).
  - Nếu $p \\equiv 2 \\pmod{3}$: chỉ có duy nhất $p+4$ chia hết cho $3$. Vậy $p+4$ là số bị bỏ ra, $4$ số nguyên tố bắt buộc là:
$$p,\\quad q = p+2,\\quad r = p+6,\\quad s = p+8$$
- Cộng cả $4$ số lại:
$$p + q + r + s = p + (p+2) + (p+6) + (p+8) = 4(p+4)$$
- Tách $60 = 4 \\cdot 3 \\cdot 5$ (đôi một nguyên tố cùng nhau):
  - **Chia hết cho $4$:** Rõ ràng $4(p+4) \\vdots 4$.
  - **Chia hết cho $3$:** Vì $p \\equiv 2 \\pmod{3}$ nên $p + 4 \\equiv 0 \\pmod{3}$, suy ra $4(p+4) \\vdots 3$.
  - **Chia hết cho $5$:** Năm số lẻ liên tiếp trong $A$ có đủ cả $5$ số dư khi chia cho $5$. Vì $p, q, r, s > 5$ đều là số nguyên tố nên không số nào chia hết cho $5$. Vậy số duy nhất chia hết cho $5$ trong $A$ phải là số bị bỏ ra, tức $(p + 4) \\vdots 5$, suy ra $4(p+4) \\vdots 5$.
- Vậy $p + q + r + s$ chia hết cho $3 \\cdot 4 \\cdot 5 = 60$ (đpcm).`,
      whyBox: [
        {
          step: 'Tại sao chọn xét $\\pmod{3}$ đầu tiên cho 5 số lẻ liên tiếp?',
          reason: 'Vì trong $3$ số lẻ liên tiếp bất kỳ ($p, p+2, p+4$) luôn có **đúng 1 số chia hết cho 3**. Mà $p > 5$ nên các số nguyên tố không thể chia hết cho $3$ — nhờ đó ta khóa chết vị trí số bị bỏ ra chính là $p + 4$!',
        },
        {
          step: 'Tại sao tách $60 = 3 \\cdot 4 \\cdot 5$?',
          reason: 'Vì $3, 4, 5$ đôi một nguyên tố cùng nhau và $p + 4$ tự động dính cả $\\vdots 3$ lẫn $\\vdots 5$, còn thừa số $4$ đứng ngay phía trước $4(p+4)$!',
        },
      ],
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Đồng dư thức & Hợp số',
    subtitle: 'Kiểm tra phép toán đồng dư, tách hợp số và bẫy chia hai vế',
    questions: [
      {
        id: 'sh2-q1',
        prompt: 'Số dư của $7^{2026}$ khi chia cho $8$ là bao nhiêu?',
        options: ['$7$', '$1$', '$0$', '$3$'],
        correctIndex: 1,
        explanation: 'Vì $7 \\equiv -1 \\pmod{8}$ nên $7^{2026} \\equiv (-1)^{2026} = 1 \\pmod{8}$.',
      },
      {
        id: 'sh2-q2',
        prompt: 'Để chứng minh $A$ chia hết cho $30$, ta nên chứng minh $A$ chia hết cho cặp bộ số nào sau đây?',
        options: [
          '$5$ và $6$ (hoặc $2, 3, 5$)',
          '$3$ và $15$',
          '$2$ và $10$',
          '$6$ và $10$',
        ],
        correctIndex: 0,
        explanation: 'Vì $\\gcd(5, 6) = 1$ và $2, 3, 5$ đôi một nguyên tố cùng nhau. Các cặp khác đều có ƯCLN $> 1$.',
      },
      {
        id: 'sh2-q3',
        prompt: 'Từ $3x \\equiv 3y \\pmod{10}$, ta có suy ra được $x \\equiv y \\pmod{10}$ không?',
        options: [
          'Có, vì $\\gcd(3, 10) = 1$',
          'Không, phải chia mô-đun cho $3$',
          'Chỉ đúng khi $x, y$ chẵn',
          'Không bao giờ được chia trong đồng dư',
        ],
        correctIndex: 0,
        explanation: 'Vì $\\gcd(3, 10) = 1$ nên $10 \\mid 3(x - y) \\implies 10 \\mid (x - y) \\iff x \\equiv y \\pmod{10}$.',
      },
    ],
  },
  exercises: [
    {
      id: 'sh2-bt1',
      title: 'Bài 1 (Chia hết cho 30)',
      source: 'Đề kiểm tra KHTN 2023 Vòng 1 – Đợt 3',
      statement: `Với $a, b, c$ là các số nguyên thỏa mãn $a^5 + b^5 = 29c^5 + 30$, chứng minh rằng $a + b + c$ chia hết cho $30$.`,
      hints: [
        'Gợi ý 1 (Hướng mở): Cộng $c^5$ vào hai vế để biến vế phải thành $30(c^5 + 1) \\vdots 30$.',
        'Gợi ý 2 (Nút thắt): Chứng minh bổ đề $n^5 - n = n(n-1)(n+1)(n^2+1)$ luôn chia hết cho $30 = 2 \\cdot 3 \\cdot 5$ với mọi $n \\in \\mathbb{Z}$.',
      ],
      solution: `- Ta chứng minh $n^5 - n \\vdots 30$ với mọi $n \\in \\mathbb{Z}$:
  - $n^5 - n = n(n^2-1)(n^2+1) = (n-1)n(n+1)(n^2+1)$.
  - Tích $3$ số liên tiếp $(n-1)n(n+1) \\vdots 6$.
  - Xét $\\pmod{5}$: $n \\equiv 0, \\pm 1 \\pmod 5 \\implies (n-1)n(n+1) \\vdots 5$; $n \\equiv \\pm 2 \\pmod 5 \\implies n^2+1 \\equiv 5 \\equiv 0 \\pmod 5$. Vậy $(n^5 - n) \\vdots 30$.
- Cộng $c^5$ vào 2 vế giả thiết: $a^5 + b^5 + c^5 = 30(c^5 + 1) \\vdots 30$.
- Do đó $(a+b+c) = (a^5+b^5+c^5) - (a^5-a) - (b^5-b) - (c^5-c) \\vdots 30$.`,
    },
    {
      id: 'sh2-bt2',
      title: 'Bài 2 (Đồng dư lũy thừa)',
      source: 'Luyện tập Số học KHTN',
      statement: `Tìm số dư của $A = 3^{2025} + 5^{2025}$ khi chia cho $8$.`,
      hints: [
        'Gợi ý 1 (Hướng mở): Nhận xét $3^2 = 9 \\equiv 1 \\pmod{8}$ và $5^2 = 25 \\equiv 1 \\pmod{8}$.',
        'Gợi ý 2 (Nút thắt): Tách $2025 = 2 \\cdot 1012 + 1$ để hạ bậc $3^{2025} \\equiv 3 \\pmod{8}$ và $5^{2025} \\equiv 5 \\pmod{8}$.',
      ],
      solution: `- Ta có $3^2 = 9 \\equiv 1 \\pmod{8} \\implies 3^{2025} = (3^2)^{1012} \\cdot 3 \\equiv 1^{1012} \\cdot 3 = 3 \\pmod{8}$.
- Tương tự, $5^2 = 25 \\equiv 1 \\pmod{8} \\implies 5^{2025} = (5^2)^{1012} \\cdot 5 \\equiv 5 \\pmod{8}$.
- Vậy $A \\equiv 3 + 5 = 8 \\equiv 0 \\pmod{8}$, tức $A$ chia hết cho $8$ (dư $0$).`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Đồng dư & Chia hết cho hợp số', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Phép toán Đồng dư', level: 1, x: 60, y: 140 },
      { id: 'n2', label: 'Tách hợp số (60 = 3·4·5)', level: 1, x: 290, y: 140 },
      { id: 'n3', label: 'Bẫy chia 2 vế', level: 1, x: 520, y: 140 },
      { id: 'n1-1', label: 'Cộng, trừ, nhân, lũy thừa', level: 2, x: 20, y: 260 },
      { id: 'n2-1', label: 'Các thừa số phải nguyên tố cùng nhau', level: 2, x: 260, y: 260 },
      { id: 'n3-1', label: 'Chỉ chia cho c khi gcd(c, m) = 1', level: 2, x: 510, y: 260 },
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
