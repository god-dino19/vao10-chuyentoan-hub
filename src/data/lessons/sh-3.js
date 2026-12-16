export default {
  id: 'sh-3',
  title: 'Số dư của số chính phương & Bài toán giai thừa',
  part: 3,
  subject: 'Số học',
  level: 'Nền tảng',
  examWeight: '1.0 – 1.5 điểm (Câu 2.1 Vòng 1 & Vòng 2)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  visual: {
    type: 'quadratic-residues',
    title: 'Bảng số dư của số chính phương n² (mod m)',
    subtitle: 'Bấm chọn mod 3, 4, 5, 8, 25 để thấy ngay các ô số dư bị cấm',
  },
  summary30s: {
    targetQuestion: 'Câu 2.1 (Vòng 1 & Vòng 2 Toán Chuyên KHTN)',
    points: '1,0 – 1,5 điểm',
    coreIdea: 'Số chính phương chia $3, 4$ chỉ dư $0, 1$; chia $8$ chỉ dư $0, 1, 4$. Nếu $p \\mid n^2$ ($p$ nguyên tố) thì $p^2 \\mid n^2$; gặp $n!$ lớn hơn mốc thì dùng $\\pmod{25}$ hoặc $\\pmod{9}$ khóa cứng!',
  },
  symbolGlossary: [
    {
      symbol: '$n!$ (Giai thừa)',
      meaning: 'Tích các số nguyên dương từ $1$ đến $n$: $n! = 1 \\cdot 2 \\cdot 3 \\cdots n$.',
      tinyExample: '$4! = 1 \\cdot 2 \\cdot 3 \\cdot 4 = 24$; từ $5!$ trở đi luôn tận cùng bằng $0$ (chia hết $10$).',
    },
    {
      symbol: '$p \\mid n^2 \\implies p^2 \\mid n^2$',
      meaning: 'Nếu một số nguyên tố $p$ chia hết $n^2$ thì $p$ phải chia hết $n$, kéo theo $p^2$ cũng phải chia hết $n^2$ (bậc của $p$ trong số chính phương luôn **chẵn**).',
      tinyExample: '$5 \\mid m^2 \\implies 25 \\mid m^2$. Nếu $m^2$ chia $25$ dư $5$ thì VÔ LÝ ngay!',
    },
  ],
  labPrompt: 'Chọn $m = 8$ trên bảng số dư chính phương để thấy $x^2 + y^2 \\pmod 8$ chỉ nhận tối đa $\\{0, 1, 2, 4, 5\\}$, hoàn toàn loại trừ được $3, 6, 7$.',
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1 — Chứng minh vô nghiệm bằng mod 4)',
    statement: 'Chứng minh rằng tổng bình phương của hai số lẻ bất kỳ không bao giờ là một số chính phương.',
    steps: [
      'Bước 1: Mọi số lẻ chia $4$ dư $1$ hoặc $3$, bình phương lên đều $\\equiv 1 \\pmod{4}$.',
      'Bước 2: Tổng bình phương của $2$ số lẻ là $a^2 + b^2 \\equiv 1 + 1 = 2 \\pmod{4}$.',
      'Bước 3: Mà một số chính phương chia $4$ chỉ có thể dư $0$ hoặc $1$, không thể dư $2$. Vậy $a^2 + b^2$ không thể là số chính phương.',
    ],
  },
  mistakeCompare: [
    {
      wrong: 'Gặp $n! + 505 = m^2$ chỉ thử $n = 1, 2, 3, 4$ rồi vội xét $\\pmod{10}$.',
      right: 'Vì $505 \\equiv 5 \\pmod{25}$, phải xét đến tận $n = 9$ (chưa có $10 = 2 \\cdot 5$), từ $n \\ge 10$ mới có $n! \\vdots 25$ để chốt $m^2 \\equiv 5 \\pmod{25}$ vô lý!',
    },
    {
      wrong: 'Nhầm $a^2 \\equiv 2 \\pmod{3}$ hoặc $a^2 \\equiv 3 \\pmod{4}$ có thể xảy ra.',
      right: 'Nhớ bảng cứng: $a^2 \\pmod 3 \\in \\{0, 1\\}$; $a^2 \\pmod 4 \\in \\{0, 1\\}$; $a^2 \\pmod 8 \\in \\{0, 1, 4\\}$.',
    },
  ],
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào công thức',
      content: `- **Tại sao số chính phương hay bị "lộ" khi chia lấy dư?** Nếu bạn bình phương mọi số nguyên từ $0, 1, 2, 3$ rồi chia cho $4$, bạn chỉ thấy kết quả dư $0$ hoặc $1$ — **không bao giờ** ra dư $2$ hay dư $3$! Giống như số chính phương luôn phải "đứng gọn" vào một vài ô dư cố định, nên chỉ cần vế kia rơi ra ngoài ô đó là phương trình vô nghiệm ngay.
- **Tại sao bài giai thừa $n!$ lại dễ chặn?** Vì càng nhân lên cao ($10! = 1\\cdot 2 \\cdots 10$), $n!$ càng chứa nhiều số $2$ và $5$, nên đuôi của nó toàn số $0$ (chia hết cho $25$, cho $100$...). Từ một ngưỡng $n$ trở đi, số dư của $n!$ sẽ đứng yên ở $0$, giúp ta loại sạch các $n$ lớn.`,
    },
    {
      type: 'theorem',
      title: 'Bảng số dư chính phương hay dùng nhất',
      content: `Với mọi số nguyên $n$:
- **Theo $\\pmod{3}$:** $n^2 \\equiv 0, 1 \\pmod{3}$ (không bao giờ dư $2$).
- **Theo $\\pmod{4}$:** $n^2 \\equiv 0, 1 \\pmod{4}$ (tổng hai số chính phương không bao giờ $\\equiv 3 \\pmod{4}$).
- **Theo $\\pmod{5}$:** $n^2 \\equiv 0, 1, 4 \\pmod{5}$ (không bao giờ dư $2, 3$).
- **Theo $\\pmod{8}$:** $n^2 \\equiv 0, 1, 4 \\pmod{8}$ (số lẻ bình phương luôn $\\equiv 1 \\pmod{8}$).
- **Số mũ ước nguyên tố luôn chẵn:** Nếu $p$ là số nguyên tố và $p \\mid n^2$ thì bắt buộc $p^2 \\mid n^2$ (ví dụ: không thể có số chính phương nào chia hết cho $5$ mà lại không chia hết cho $25$).`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy $n! + C = m^2$ (hoặc $2^n + 3^n = m^2$):** Thử trực tiếp các giá trị $n$ nhỏ trước (vì nghiệm thường nằm ở $n \\le 8$). Sau đó chọn modulo phù hợp (thường là $3, 4, 8, 25$) để chứng minh với $n$ lớn thì vế trái không thể là số chính phương.`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Quên kiểm tra các giá trị nhỏ trước khi chặn:** Nếu bạn vội kết luận từ $n \\ge 10$ vô nghiệm mà quên thử từ $n = 1$ đến $n = 9$, bạn sẽ mất sạch các nghiệm đúng (như $n = 4, 5, 6$).
- **Với ẩn nguyên tố $p$:** Luôn thử riêng $p = 2, p = 3$ trước khi xét $p > 3$.`,
    },
  ],
  examples: [
    {
      id: 'sh3-ex1',
      title: 'Ví dụ 1 (Đề kiểm tra KHTN Vòng 2 – Đợt 1 ngày 05/01/2020)',
      statement: `Tìm tất cả các cặp số nguyên dương $(m, n)$ thỏa mãn:
$$n! + 505 = m^2$$`,
      hint: `Thử trực tiếp $n$ từ $1$ đến $9$. Từ $n \\ge 10$ trở đi, $n!$ chứa cả số $5$ và số $10$ nên chia hết cho $25$, lúc đó $n! + 505$ chia $25$ dư $5$ — chia hết cho $5$ nhưng không chia hết cho $25$!`,
      solution: `- **Thử trực tiếp với $1 \\le n \\le 9$:**
  - $n = 1 \\implies m^2 = 1! + 505 = 506$ (loại).
  - $n = 2 \\implies m^2 = 2! + 505 = 507$ (loại).
  - $n = 3 \\implies m^2 = 3! + 505 = 511$ (loại).
  - $n = 4 \\implies m^2 = 4! + 505 = 529 = 23^2 \\implies m = 23$ (nhận $(23; 4)$).
  - $n = 5 \\implies m^2 = 5! + 505 = 625 = 25^2 \\implies m = 25$ (nhận $(25; 5)$).
  - $n = 6 \\implies m^2 = 6! + 505 = 1225 = 35^2 \\implies m = 35$ (nhận $(35; 6)$).
  - $n = 7 \\implies m^2 = 7! + 505 = 5545 = 5 \\cdot 1109$ (loại vì chia hết cho $5$ nhưng không chia hết cho $25$).
  - $n = 8 \\implies m^2 = 8! + 505 = 40825 = 25 \\cdot 1633$ (loại vì $40^2 < 1633 < 41^2$).
  - $n = 9 \\implies m^2 = 9! + 505 = 363385$ (loại vì chia hết cho $5$ nhưng không chia hết cho $25$).
- **Xét $n \\ge 10$:** Khi đó $n!$ chứa thừa số $5$ và $10$ nên $n! \\vdots 25$. Mặt khác $505 = 25 \\cdot 20 + 5 \\equiv 5 \\pmod{25}$.
  Suy ra $m^2 = n! + 505 \\equiv 5 \\pmod{25}$, tức là $m^2 \\vdots 5$ nhưng $m^2 \\not\\vdots 25$ — vô lý vì số chính phương chia hết cho số nguyên tố $5$ thì phải chia hết cho $5^2 = 25$.
- Vậy các cặp số nguyên dương $(m, n)$ thỏa mãn là $(23; 4),\\, (25; 5),\\, (35; 6)$.`,
      whyBox: [
        {
          step: 'Tại sao phải thử tận $n = 9$ mới dùng $\\pmod{25}$?',
          reason: 'Vì $505 = 5 \\cdot 101$ chia hết cho $5$ nhưng **không** chia hết cho $25$. Muốn $n! \\vdots 25$ thì $n!$ cần có ít nhất $2$ thừa số chia hết cho $5$ (tức $5$ và $10$), nên phải từ $n = 10$ trở đi mới khóa được $n! + 505 \\equiv 5 \\pmod{25}$!',
        },
      ],
    },
    {
      id: 'sh3-ex2',
      title: 'Ví dụ 2 (Luyện dùng mod 3 với số nguyên tố)',
      statement: `Tìm tất cả các cặp số nguyên tố $(p, q)$ thỏa mãn:
$$p^2 + 2^p = q$$`,
      hint: `Thử $p = 2, p = 3$. Với $p > 3$, $p$ vừa lẻ vừa không chia hết cho $3$, hãy xét $\\pmod{3}$ của $p^2 + 2^p$.`,
      solution: `- **Thử $p = 2$:** $q = 2^2 + 2^2 = 8$ (không nguyên tố, loại).
- **Thử $p = 3$:** $q = 3^2 + 2^3 = 17$ (nguyên tố, nhận $(3; 17)$).
- **Xét $p > 3$:** Vì $p$ là số nguyên tố lớn hơn $3$ nên $p$ lẻ và $p \\not\\vdots 3$.
  - $p \\not\\vdots 3 \\implies p^2 \\equiv 1 \\pmod{3}$.
  - $p$ lẻ và $2 \\equiv -1 \\pmod{3} \\implies 2^p \\equiv (-1)^p = -1 \\equiv 2 \\pmod{3}$.
  Suy ra $q = p^2 + 2^p \\equiv 1 + 2 \\equiv 0 \\pmod{3}$, mà $q$ nguyên tố nên $q = 3$. Nhưng với $p > 3$ thì $p^2 + 2^p > 17 > 3$, vô lý!
- Vậy cặp số nguyên tố duy nhất là $(p, q) = (3, 17)$.`,
      whyBox: [
        {
          step: 'Tại sao bài $p^2 + 2^p = q$ lại chọn xét $\\pmod{3}$?',
          reason: 'Vì $2 \\equiv -1 \\pmod{3}$ nên $2^p$ dễ tính theo tính chẵn lẻ của $p$, đồng thời $p^2 \\equiv 1 \\pmod{3}$ với mọi $p \\neq 3$. Cộng lại ra $1 + 2 = 3 \\equiv 0 \\pmod{3}$, ép $q = 3$ gây mâu thuẫn ngay!',
        },
      ],
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Số dư chính phương & Giai thừa',
    subtitle: 'Kiểm tra bảng số dư mod 3, 4, 5, 8 và bậc ước nguyên tố',
    questions: [
      {
        id: 'sh3-q1',
        prompt: 'Một số chính phương $n^2$ khi chia cho $8$ chỉ có thể nhận tập số dư nào?',
        options: ['$\\{0; 1; 2; 4\\}$', '$\\{0; 1; 4\\}$', '$\\{0; 1; 3; 4\\}$', '$\\{0; 1\\}$'],
        correctIndex: 1,
        explanation: 'Thử $n \\pmod 8 \\in \\{0, \\pm 1, \\pm 2, \\pm 3, 4\\}$ bình phương lên chỉ ra $\\{0; 1; 4\\}$.',
      },
      {
        id: 'sh3-q2',
        prompt: 'Từ $n \\ge 5$, chữ số tận cùng của $n! + 3$ bằng bao nhiêu và kết luận gì về tính chính phương?',
        options: [
          'Tận cùng là $3$, không phải số chính phương',
          'Tận cùng là $8$, là số chính phương',
          'Tận cùng là $5$, chia hết cho $5$',
          'Không xác định được',
        ],
        correctIndex: 0,
        explanation: 'Từ $n \\ge 5$, $n!$ có chứa $2 \\cdot 5 = 10$ nên tận cùng là $0 \\implies n! + 3$ tận cùng là $3$, mà số chính phương không bao giờ tận cùng là $2, 3, 7, 8$.',
      },
      {
        id: 'sh3-q3',
        prompt: 'Cho $p$ là số nguyên tố và $m^2 \\equiv p \\pmod{p^2}$. Khẳng định nào đúng?',
        options: [
          'Luôn có nghiệm $m$',
          'Vô nghiệm nguyên, vì $p \\mid m^2 \\implies p^2 \\mid m^2$',
          'Chỉ có nghiệm khi $p = 2$',
          'Chỉ có nghiệm khi $p = 3$',
        ],
        correctIndex: 1,
        explanation: 'Nếu $m^2$ chia hết cho số nguyên tố $p$ thì bắt buộc $m^2$ phải chia hết cho $p^2$, không thể dư $p$ khi chia cho $p^2$.',
      },
    ],
  },
  exercises: [
    {
      id: 'sh3-bt1',
      title: 'Bài 1 (Mod 8)',
      source: 'Luyện tập số dư chính phương mod 8',
      statement: `Chứng minh rằng phương trình sau không có nghiệm nguyên:
$$x^2 + y^2 - 8z = 6$$`,
      hints: [
        'Gợi ý 1 (Hướng mở): Viết lại phương trình dưới dạng $x^2 + y^2 = 8z + 6 \\equiv 6 \\pmod{8}$.',
        'Gợi ý 2 (Nút thắt): Với mọi $n \\in \\mathbb{Z}$, $n^2 \\pmod{8} \\in \\{0; 1; 4\\}$. Liệt kê mọi tổng có thể của hai phần tử trong tập $\\{0; 1; 4\\}$ theo $\\pmod{8}$.',
      ],
      solution: `- Ta có $x^2 + y^2 = 8z + 6 \\equiv 6 \\pmod{8}$.
- Mặt khác, với mọi số nguyên $n$, $n^2 \\pmod{8} \\in \\{0; 1; 4\\}$.
- Khi đó $x^2 + y^2 \\pmod{8}$ chỉ có thể nhận các giá trị: $0+0=0,\\; 0+1=1,\\; 0+4=4,\\; 1+1=2,\\; 1+4=5,\\; 4+4=8 \\equiv 0$.
- Tập giá trị có thể là $\\{0; 1; 2; 4; 5\\}$, không chứa $6$. Vậy phương trình vô nghiệm nguyên.`,
    },
    {
      id: 'sh3-bt2',
      title: 'Bài 2 (Giai thừa)',
      source: 'Ôn thi Số học KHTN',
      statement: `Tìm tất cả các số nguyên dương $n$ sao cho $1! + 2! + 3! + \\dots + n!$ là một số chính phương.`,
      hints: [
        'Gợi ý 1 (Hướng mở): Thử trực tiếp $n = 1, 2, 3, 4$.',
        'Gợi ý 2 (Nút thắt): Với $n \\ge 5$, mọi số hạng từ $5!$ trở đi đều tận cùng là $0$ (chia hết $10$), nên chữ số tận cùng của tổng bằng tận cùng của $1!+2!+3!+4! = 33$.',
      ],
      solution: `- Thử $n = 1 \\implies 1 = 1^2$ (nhận).
- $n = 2 \\implies 1 + 2 = 3$ (loại).
- $n = 3 \\implies 1 + 2 + 6 = 9 = 3^2$ (nhận).
- $n = 4 \\implies 9 + 24 = 33$ (loại).
- Với $n \\ge 5$: $5!, 6!, \\dots, n!$ đều chia hết cho $10$, nên tổng $1! + 2! + \\dots + n! \\equiv 33 \\equiv 3 \\pmod{10}$ (tận cùng là $3$, không thể là số chính phương).
- Vậy $n \\in \\{1; 3\\}$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Số dư chính phương & Giai thừa', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Bảng số dư chính phương', level: 1, x: 60, y: 140 },
      { id: 'n2', label: 'Bậc ước nguyên tố chẵn', level: 1, x: 290, y: 140 },
      { id: 'n3', label: 'Chiến thuật bài giai thừa', level: 1, x: 520, y: 140 },
      { id: 'n1-1', label: 'mod 3,4: {0,1} | mod 8: {0,1,4}', level: 2, x: 20, y: 260 },
      { id: 'n2-1', label: 'p | n² ⇒ p² | n²', level: 2, x: 260, y: 260 },
      { id: 'n3-1', label: 'Thử n nhỏ trước, chặn n ≥ 10 bằng mod 25', level: 2, x: 510, y: 260 },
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
