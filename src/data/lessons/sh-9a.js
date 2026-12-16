export default {
  id: 'sh-9a',
  title: 'Cấp số nguyên ord_p(a) & Ứng dụng giải PT nghiệm nguyên mũ',
  part: 3,
  subject: 'Số học',
  level: 'Phân loại 8–10',
  examWeight: '1.5 – 2.0 điểm (Câu phân loại Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  labId: 'ord-cycle-wheel',
  labPrompt: 'Xoay vòng lặp lũy thừa $a^k \\pmod p$ trên bánh xe chu kỳ để quan sát thời điểm đầu tiên số dư quay về $1$ — đó chính là cấp $\\operatorname{ord}_p(a)$.',
  summary30s: {
    targetQuestion: 'Câu phân loại Số học (Vòng 2 Toán Chuyên KHTN)',
    points: '1,5 – 2,0 điểm',
    coreIdea: '$\\operatorname{ord}_p(a)$ là **chu kỳ ngắn nhất** để $a^d$ quay về $1 \\pmod p$; mọi số mũ $n$ khác muốn $a^n \\equiv 1 \\pmod p$ bắt buộc phải chia hết cho $d$, và luôn có $d \\mid (p - 1)$.',
  },
  symbolGlossary: [
    {
      symbol: '$\\operatorname{ord}_p(a)$ (Cấp của $a$ theo mô-đun $p$)',
      meaning: 'Số nguyên dương $d$ **nhỏ nhất** sao cho $a^d \\equiv 1 \\pmod{p}$ (với điều kiện $\\gcd(a, p) = 1$).',
      tinyExample: 'Xét lũy thừa của $2$ theo $\\pmod 7$: $2^1 \\equiv 2$, $2^2 \\equiv 4$, $2^3 \\equiv 1$, $2^4 \\equiv 2\\dots$ Lặp lại theo chu kỳ $3 \\implies \\operatorname{ord}_7(2) = 3$.',
    },
    {
      symbol: '$d \\mid \\gcd(n, p - 1)$',
      meaning: 'Vì cấp $d$ vừa chia hết số mũ $n$ (khi $a^n \\equiv 1$), vừa chia hết $p - 1$ (theo Fermat nhỏ $a^{p-1} \\equiv 1$), nên $d$ phải là ước chung của cả $n$ và $p - 1$.',
      tinyExample: 'Nếu $2^7 \\equiv 1 \\pmod p$ ($p$ lẻ): $d \\mid 7$ và $d > 1 \\implies d = 7 \\implies 7 \\mid (p - 1)$.',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1 — Tính tay chu kỳ và tìm $\\operatorname{ord}_7(2)$)',
    statement: 'Tìm $\\operatorname{ord}_7(2)$ và tìm tất cả các số nguyên dương $n$ sao cho $2^n - 1$ chia hết cho $7$.',
    steps: [
      'Bước 1: Thử lần lượt $2^1 = 2 \\equiv 2 \\pmod 7$; $2^2 = 4 \\equiv 4 \\pmod 7$; $2^3 = 8 \\equiv 1 \\pmod 7$.',
      'Bước 2: Vậy số mũ dương nhỏ nhất để $2^d \\equiv 1 \\pmod 7$ là $d = 3 \\implies \\operatorname{ord}_7(2) = 3$.',
      'Bước 3: Do đó $2^n \\equiv 1 \\pmod 7 \\iff 3 \\mid n$, tức $n = 3k$ ($k \\in \\mathbb{Z}^+$).',
    ],
  },
  mustProveBox: [
    '**Bổ đề bắt buộc chứng minh lại trong phòng thi KHTN (3–4 dòng):** Cho $d = \\operatorname{ord}_p(a)$. Chứng minh $a^n \\equiv 1 \\pmod p \\iff d \\mid n$ (từ đó suy ra $d \\mid p - 1$):',
    '1. *Chiều đảo ($d \\mid n$):* Viết $n = dq \\implies a^n = (a^d)^q \\equiv 1^q = 1 \\pmod p$.',
    '2. *Chiều thuận ($a^n \\equiv 1 \\pmod p$):* Chia có dư $n = dq + r$ với $0 \\le r < d$. Khi đó $1 \\equiv a^n = (a^d)^q \\cdot a^r \\equiv 1^q \\cdot a^r = a^r \\pmod p$. Nếu $r > 0$ thì trái với tính **nhỏ nhất** của $d$! Vậy $r = 0$, tức $d \\mid n$.',
    '3. Áp dụng với $n = p - 1$ (theo Fermat nhỏ $a^{p-1} \\equiv 1 \\pmod p$), suy ra ngay $d \\mid (p - 1)$.',
  ],
  mistakeCompare: [
    {
      wrong: 'Dùng thẳng tính chất $a^n \\equiv 1 \\pmod p \\implies d \\mid n$ và $d \\mid p - 1$ mà không chứng minh lại.',
      right: 'Viết 3–4 dòng chứng minh bằng phép chia có dư $n = dq + r$ ngay trong bài thi để ăn trọn điểm tuyệt đối.',
    },
    {
      wrong: 'Thấy $p \\mid (a^n - 1)$ liền kết luận $p - 1 \\mid n$ (nhầm lẫn giữa Fermat nhỏ và cấp $d$!).',
      right: 'Chỉ có $\\operatorname{ord}_p(a) = d \\mid n$ và $d \\mid (p - 1)$, không phải $p - 1$ chia hết $n$!',
    },
  ],
  callouts: [
    {
      type: 'intuition',
      title: 'Hình dung đơn giản trước khi vào định lý',
      content: `- Lấy $2$ nhân liên tiếp với chính nó rồi chia lấy dư cho $7$, ta được dãy số dư: $2, 4, 1, 2, 4, 1, 2, 4, 1\\dots$ Cứ sau đúng **$3$ bước** thì số dư quay về $1$!
- Con số $3$ (độ dài vòng lặp ngắn nhất) gọi là **cấp** $\\operatorname{ord}_7(2) = 3$. Vì vòng lặp cứ $3$ bước lại về $1$ một lần, nên bất kỳ khi nào $2^n$ chia $7$ dư $1$ thì $n$ bắt buộc phải là bội của $3$ ($3 \\mid n$)!`,
    },
    {
      type: 'theorem',
      title: 'Tính chất vàng của Cấp số nguyên ord_p(a)',
      content: `Với $p$ nguyên tố và $\\gcd(a, p) = 1$, đặt $d = \\operatorname{ord}_p(a)$:
1. $a^n \\equiv 1 \\pmod{p} \\iff d \\mid n$.
2. $d \\mid (p - 1)$ (suy ra từ Định lý Fermat nhỏ $a^{p-1} \\equiv 1 \\pmod{p}$).
3. Nếu $p \\mid (a^q - 1)$ với $q$ là **số nguyên tố** và $p \\nmid (a - 1)$ thì $\\operatorname{ord}_p(a) = q \\implies q \\mid (p - 1) \\implies p \\equiv 1 \\pmod{q}$.`,
    },
    {
      type: 'warning',
      title: 'Bẫy mất điểm oan khi dùng Cấp số nguyên',
      content: `- **Quên trường hợp $d = 1$:** Khi thấy $p \\mid (a^q - 1)$ ($q$ nguyên tố), chỉ kết luận được $d \\mid q \\implies d = 1$ hoặc $d = q$. Phải kiểm tra thêm $p \\nmid (a - 1)$ mới loại được $d = 1$!`,
    },
  ],
  examples: [
    {
      id: 'sh9a-ex1',
      title: 'Ví dụ (Ứng dụng $\\operatorname{ord}_p(a)$ chứng minh ước nguyên tố của $2^p - 1$)',
      statement: `Cho $p$ là số nguyên tố lẻ. Chứng minh rằng mọi ước nguyên tố $q$ của số $M = 2^p - 1$ đều có dạng $q = 2kp + 1$ ($k \\in \\mathbb{Z}^+$).`,
      hint: `Gọi $d = \\operatorname{ord}_q(2)$. Từ $2^p \\equiv 1 \\pmod q$ suy ra $d \\mid p$, loại $d = 1$ để có $d = p \\implies p \\mid (q - 1)$. Kết hợp $q$ lẻ để suy ra $2p \\mid (q - 1)$.`,
      solution: `- Vì $q$ là ước nguyên tố của $2^p - 1$ nên $2^p - 1$ lẻ $\\implies q$ là số nguyên tố lẻ ($q \\ge 3$) và $2^p \\equiv 1 \\pmod{q}$.
- Đặt $d = \\operatorname{ord}_q(2)$ (số nguyên dương nhỏ nhất sao cho $2^d \\equiv 1 \\pmod{q}$).
- Chứng minh bổ đề: chia $p = dm + r$ ($0 \\le r < d$), ta có $1 \\equiv 2^p = (2^d)^m \\cdot 2^r \\equiv 2^r \\pmod q$. Do $d$ nhỏ nhất nên $r = 0$, tức $d \\mid p$.
- Vì $p$ là số nguyên tố nên $d \\in \\{1; p\\}$. Nếu $d = 1$ thì $2^1 \\equiv 1 \\pmod q \\implies q \\mid 1$ (vô lý). Vậy $d = p$.
- Theo Định lý Fermat nhỏ, $2^{q-1} \\equiv 1 \\pmod q$ (vì $q$ lẻ nên $q \\nmid 2$). Áp dụng lại bổ đề chia có dư cho $n = q - 1$, ta suy ra $d \\mid (q - 1)$, tức $p \\mid (q - 1)$.
- Hơn nữa, $p$ lẻ và $q - 1$ chẵn (do $q$ lẻ), với $\\gcd(2, p) = 1$, nên $2p \\mid (q - 1)$, tức $q = 2kp + 1$ ($k \\in \\mathbb{Z}^+$).`,
      whyBox: [
        {
          step: 'Tại sao biết chắc $d \\neq 1$ và kết hợp được $2p \\mid (q - 1)$?',
          reason: 'Nếu $d = 1$ thì $2^1 - 1 = 1 \\vdots q$ (vô lý ngay!), nên ép được $d = p$. Sau đó thấy $q - 1$ vừa chia hết cho $p$ (lẻ), vừa chia hết cho $2$ (vì $q$ lẻ), nên chia hết cho $2p$!',
        },
      ],
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Cấp số nguyên ord_p(a)',
    subtitle: 'Kiểm tra cách tính chu kỳ lặp và tính chất chia hết của ord_p(a)',
    questions: [
      {
        id: 'sh9a-q1',
        prompt: 'Tính giá trị của $\\operatorname{ord}_5(2)$ (số mũ nguyên dương nhỏ nhất để $2^d \\equiv 1 \\pmod 5$):',
        options: ['$1$', '$2$', '$3$', '$4$'],
        correctIndex: 3,
        explanation: '$2^1 \\equiv 2,\\; 2^2 \\equiv 4,\\; 2^3 \\equiv 3,\\; 2^4 = 16 \\equiv 1 \\pmod 5$. Vậy $\\operatorname{ord}_5(2) = 4$.',
      },
      {
        id: 'sh9a-q2',
        prompt: 'Biết $\\operatorname{ord}_{11}(3) = 5$. Nếu $3^n \\equiv 1 \\pmod{11}$ ($n \\in \\mathbb{Z}^+$) thì điều kiện cần và đủ của $n$ là gì?',
        options: ['$n = 5$', '$5 \\mid n$', '$10 \\mid n$', '$11 \\mid n$'],
        correctIndex: 1,
        explanation: 'Theo tính chất cấp số nguyên: $a^n \\equiv 1 \\pmod p \\iff \\operatorname{ord}_p(a) \\mid n$, tức $5 \\mid n$.',
      },
      {
        id: 'sh9a-q3',
        prompt: 'Cho $p = 13$ là số nguyên tố. Giá trị của $\\operatorname{ord}_{13}(a)$ (với $13 \\nmid a$) KHÔNG thể nhận giá trị nào sau đây?',
        options: ['$3$', '$4$', '$5$', '$6$'],
        correctIndex: 2,
        explanation: 'Vì $\\operatorname{ord}_{13}(a) \\mid (13 - 1) = 12$. Số $5$ không phải ước của $12$ nên không thể xảy ra.',
      },
    ],
  },
  exercises: [
    {
      id: 'sh9a-bt1',
      title: 'Bài 1 (Tìm ước nguyên tố của $a^n + 1$)',
      source: 'Ôn thi Số học KHTN Vòng 2',
      statement: `Cho $q$ là một ước nguyên tố lẻ của số $3^{11} + 1$. Chứng minh rằng $q = 2$ hoặc $q \\equiv 1 \\pmod{11}$ (chú ý $q$ lẻ nên $q \\equiv 1 \\pmod{22}$).`,
      hints: [
        'Gợi ý 1 (Hướng mở): Từ $3^{11} \\equiv -1 \\pmod q$, bình phương hai vế để đưa về $3^{22} \\equiv 1 \\pmod q$.',
        'Gợi ý 2 (Nút thắt): Đặt $d = \\operatorname{ord}_q(3)$, suy ra $d \\mid 22 \\implies d \\in \\{1; 2; 11; 22\\}$. Kiểm tra $d = 1$ ($q=2$), $d=2$ ($q \\mid 8 \\implies q=2$), $d=11$ (trái $3^{11} \\equiv -1 \\pmod q$ vì $q > 2$), nên $d = 22$.',
      ],
      solution: `- Vì $q$ là ước nguyên tố lẻ của $3^{11} + 1$ nên $q \\ge 3$, $q \\nmid 3$ và $3^{11} \\equiv -1 \\pmod q$.
- Bình phương hai vế: $3^{22} \\equiv 1 \\pmod q$. Đặt $d = \\operatorname{ord}_q(3) \\implies d \\mid 22$ và $d \\mid (q - 1)$.
- Suy ra $d \\in \\{1; 2; 11; 22\\}$:
  - Nếu $d = 1$: $3^1 \\equiv 1 \\pmod q \\implies q \\mid 2$ (loại vì $q$ lẻ).
  - Nếu $d = 2$: $3^2 \\equiv 1 \\pmod q \\implies q \\mid 8$ (loại vì $q$ lẻ).
  - Nếu $d = 11$: $3^{11} \\equiv 1 \\pmod q$, kết hợp $3^{11} \\equiv -1 \\pmod q \\implies 2 \\equiv 0 \\pmod q$ (loại vì $q$ lẻ).
- Vậy $d = 22$, suy ra $22 \\mid (q - 1) \\implies q \\equiv 1 \\pmod{22}$ (đpcm).`,
    },
    {
      id: 'sh9a-bt2',
      title: 'Bài 2 (Phương trình mũ với cấp số nguyên)',
      source: 'Ôn thi Số học KHTN',
      statement: `Tìm tất cả các số nguyên dương $n$ sao cho $2^n - 1$ chia hết cho $21$.`,
      hints: [
        'Gợi ý 1 (Hướng mở): Tách $21 = 3 \\cdot 7$ (đôi một nguyên tố cùng nhau).',
        'Gợi ý 2 (Nút thắt): Tính $\\operatorname{ord}_3(2) = 2$ (suy ra $2 \\mid n$) và $\\operatorname{ord}_7(2) = 3$ (suy ra $3 \\mid n$). Kết hợp $\\gcd(2, 3) = 1 \\implies 6 \\mid n$.',
      ],
      solution: `- Vì $21 = 3 \\cdot 7$ và $\\gcd(3, 7) = 1$, nên $21 \\mid (2^n - 1) \\iff 3 \\mid (2^n - 1)$ và $7 \\mid (2^n - 1)$.
- Ta có $\\operatorname{ord}_3(2) = 2$ (do $2^1 \\equiv 2,\\; 2^2 \\equiv 1 \\pmod 3$) $\\implies 2 \\mid n$.
- Ta có $\\operatorname{ord}_7(2) = 3$ (do $2^1 \\equiv 2,\\; 2^2 \\equiv 4,\\; 2^3 \\equiv 1 \\pmod 7$) $\\implies 3 \\mid n$.
- Vì $\\gcd(2, 3) = 1$ nên $6 \\mid n$, tức $n = 6k$ ($k \\in \\mathbb{Z}^+$).`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Cấp số nguyên ord_p(a)', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Định nghĩa & Chu kỳ', level: 1, x: 60, y: 140 },
      { id: 'n2', label: 'Bổ đề chia hết bắt buộc CM', level: 1, x: 290, y: 140 },
      { id: 'n3', label: 'Ứng dụng PT mũ & Ước p', level: 1, x: 520, y: 140 },
      { id: 'n1-1', label: 'd nhỏ nhất để a^d ≡ 1 (mod p)', level: 2, x: 20, y: 260 },
      { id: 'n2-1', label: 'a^n ≡ 1 ⇔ d | n và d | (p − 1)', level: 2, x: 265, y: 260 },
      { id: 'n3-1', label: 'p | (2^q − 1) ⇒ p ≡ 1 (mod 2q)', level: 2, x: 510, y: 260 },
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
