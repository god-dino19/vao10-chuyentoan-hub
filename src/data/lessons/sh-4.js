export default {
  id: 'sh-4',
  title: 'Nguyên lý Kẹp số chính phương',
  part: 3,
  subject: 'Số học',
  level: 'Nâng cao',
  examWeight: '1.0 – 1.5 điểm (Câu 2.1 Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  visual: {
    type: 'square-squeeze',
    title: 'Trục số Kẹp chính phương',
    subtitle: 'Trượt B giữa A² và (A+2)² để thấy chỉ có đúng 1 số chính phương nằm giữa',
  },
  summary30s: {
    targetQuestion: 'Câu 2.1 (Vòng 2 Toán Chuyên KHTN)',
    points: '1,0 – 1,5 điểm',
    coreIdea: 'Kẹp số chính phương $B$ vào giữa hai bình phương liên tiếp $A^2 < B < (A+1)^2$ để suy ra vô nghiệm, hoặc giữa $A^2 < B < (A+2)^2$ để ép cứng $B = (A+1)^2$!',
  },
  symbolGlossary: [
    {
      symbol: '$a = \\max(a, b, c)$',
      meaning: 'Ký hiệu chọn ra **số lớn nhất** trong bộ $3$ số $a, b, c$. Với bài toán **hoán vị vòng quanh** ($a \\to b \\to c \\to a$), chỉ được phép giả sử $a = \\max(a,b,c)$ (KHÔNG được giả sử $a \\ge b \\ge c$!).',
      tinyExample: 'Bộ $(3, 1, 2)$ đổi vòng vẫn giữ $(3, 1, 2)$ hoặc $(1, 2, 3)$, không bao giờ đảo thành $3 \\ge 2 \\ge 1$ được.',
    },
    {
      symbol: 'Kẹp chính phương $A^2 < B < (A+2)^2$',
      meaning: 'Giữa hai bình phương cách nhau 2 đơn vị chỉ có **duy nhất 1 số chính phương** là $(A+1)^2$.',
      tinyExample: '$4^2 = 16 < B < 36 = 6^2$ và $B$ chính phương $\\implies B = 5^2 = 25$.',
    },
  ],
  labPrompt: 'Trượt $B$ giữa $A^2$ và $(A+2)^2$ trên trục số kẹp chính phương để thấy chỉ có duy nhất một vạch chính phương $(A+1)^2$ lọt vào giữa.',
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1 — Chứng minh $n^2 + n + 1$ không là số chính phương)',
    statement: 'Chứng minh rằng với mọi $n \\in \\mathbb{N}^*$, biểu thức $B = n^2 + n + 1$ không phải là số chính phương.',
    steps: [
      'Bước 1: Vì $n \\in \\mathbb{N}^*$ nên $n > 0 \\implies n^2 < n^2 + n + 1$.',
      'Bước 2: Mặt khác $(n + 1)^2 = n^2 + 2n + 1 > n^2 + n + 1$ (do $2n > n$).',
      'Bước 3: Vậy $n^2 < B < (n + 1)^2$ — nằm kẹp giữa hai số chính phương liên tiếp nên $B$ không thể là số chính phương!',
    ],
  },
  mistakeCompare: [
    {
      wrong: 'Thấy $3$ biểu thức hoán vị vòng quanh $(a,b,c)$ liền giả sử *"Không mất tính tổng quát, $a \\ge b \\ge c$"*.',
      right: 'Hoán vị vòng quanh chỉ được giả sử $a = \\max(a, b, c)$ (hoặc $a = \\min(a,b,c)$); giả sử $a \\ge b \\ge c$ sẽ làm mất nghiệm!',
    },
    {
      wrong: 'Kẹp $A^2 < B < (A+2)^2$ khi $A$ có thể âm mà vẫn kết luận $B = (A+1)^2$.',
      right: 'Chỉ ra rõ $A \\ge 0$ (hoặc kẹp theo $|A|$) trước khi chốt $B = (A+1)^2$.',
    },
  ],
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào công thức',
      content: `- Giữa $4^2 = 16$ và $6^2 = 36$ chỉ có đúng **một** số chính phương nằm lọt ở giữa là $5^2 = 25$. Vì vậy, nếu bạn nhốt được một số chính phương $B$ vào giữa $A^2$ và $(A+2)^2$ ($A^2 < B < (A+2)^2$), thì $B$ hết đường chạy — bắt buộc $B = (A+1)^2$. Phương trình đang từ bậc $2$ khó nhằn lập tức hạ về dấu bằng cực dễ giải!`,
    },
    {
      type: 'theorem',
      title: 'Nguyên lý kẹp & Thứ tự biến hoán vị',
      content: `- **Kẹp giữa hai bình phương liên tiếp:** Nếu tồn tại số nguyên $A$ sao cho $A^2 < B < (A + 1)^2$ thì $B$ **không thể** là số chính phương.
- **Kẹp cách $2$ đơn vị:** Nếu $A^2 < B < (A + 2)^2$ và $B$ là số chính phương ($A \\ge 0$) thì bắt buộc $B = (A + 1)^2$.
- **Thứ tự cho biến hoán vị vòng quanh:** Với $3$ biến hoán vị vòng quanh $(a, b, c)$ (ví dụ $4a^2+5b$, $4b^2+5c$, $4c^2+5a$), ta **chỉ được** giả sử một biến lớn nhất hoặc nhỏ nhất (ví dụ $a = \\max(a, b, c)$).`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy biểu thức có dạng $k^2 a^2 + \\text{(phần nhỏ hơn nhiều so với } a\\text{)}$** là số chính phương: kẹp ngay nó giữa $(ka)^2$ và $(ka + 2)^2$ (hoặc $(ka + 1)^2$ nếu phần cộng thêm nhỏ hơn $2ka + 1$).`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Sai lầm kinh điển về thứ tự:** Với bài hoán vị vòng quanh $(a,b,c)$ mà không đối xứng hoàn toàn, **tuyệt đối không** được giả sử $a \\ge b \\ge c$ (vì đổi chỗ $b$ và $c$ làm bài toán thay đổi!). Chỉ được giả sử $a = \\max(a, b, c)$ (tức $b \\le a$ và $c \\le a$).`,
    },
  ],
  examples: [
    {
      id: 'sh4-ex1',
      title: 'Ví dụ (Đề chính thức Chuyên KHTN 2020 Vòng 2 – Câu II.1)',
      statement: `Tìm tất cả các số nguyên dương $a, b, c$ sao cho cả ba số $4a^2+5b$, $4b^2+5c$, $4c^2+5a$ đều là bình phương của số nguyên dương.`,
      hint: `Giả sử $a = \\max(a, b, c)$. Từ $b \\le a$, kẹp $4a^2 + 5b$ giữa $(2a)^2$ và $(2a + 2)^2$ để ép nó bằng $(2a + 1)^2$, suy ra $5b = 4a + 1$. Thế tiếp $a$ theo $b$ vào $4b^2 + 5c$ để kẹp tiếp!`,
      solution: `- Vì vai trò $a, b, c$ hoán vị vòng quanh, không mất tính tổng quát giả sử $a = \\max(a, b, c)$ (tức $b \\le a$ và $c \\le a$). Khi đó:
$$4a^2 < 4a^2 + 5b \\le 4a^2 + 5a < 4a^2 + 8a + 4 = (2a + 2)^2$$
- Vì $4a^2 + 5b$ là số chính phương nên bắt buộc:
$$4a^2 + 5b = (2a + 1)^2 = 4a^2 + 4a + 1 \\implies 5b = 4a + 1 \\implies a = \\frac{5b - 1}{4}$$
- Tương tự với số thứ hai (vì $c \\le a$):
$$4b^2 < 4b^2 + 5c \\le 4b^2 + 5a = 4b^2 + \\frac{25b - 5}{4} < 4b^2 + 8b + 4 = (2b + 2)^2$$
  Suy ra $5c = 4b + 1 \\implies b = \\frac{5c - 1}{4} \\implies a = \\frac{25c - 9}{16}$.
- Kẹp số thứ ba:
$$4c^2 < 4c^2 + 5a = 4c^2 + \\frac{125c - 45}{16} < (2c + 2)^2$$
  (do $125c - 45 < 128c + 64$ với mọi $c \\in \\mathbb{Z}^+$), suy ra $5a = 4c + 1$.
- Cộng cả ba đẳng thức vừa có:
$$5(a + b + c) = 4(a + b + c) + 3 \\implies a + b + c = 3$$
- Vì $a, b, c \\in \\mathbb{Z}^+$ nên nghiệm duy nhất là $(a, b, c) = (1, 1, 1)$ (thử lại: $4\\cdot 1^2 + 5\\cdot 1 = 9 = 3^2$, thỏa mãn).`,
      whyBox: [
        {
          step: 'Tại sao biết chọn giả sử $a = \\max(a, b, c)$?',
          reason: 'Để kẹp biểu thức đầu tiên $4a^2 + 5b \\le 4a^2 + 5a$. Vì $a \\ge 1$, ta thấy ngay $4a^2 < 4a^2 + 5a < 4a^2 + 8a + 4 = (2a + 2)^2$, khóa chặt $4a^2 + 5b = (2a + 1)^2$!',
        },
        {
          step: 'Tại sao lại cộng cả $3$ đẳng thức ở bước cuối?',
          reason: 'Vì sau khi kẹp được $5b = 4a+1$, $5c = 4b+1$, $5a = 4c+1$, cộng vế với vế sẽ gom được $5(a+b+c) = 4(a+b+c) + 3 \\implies a+b+c = 3$, chốt ngay $(1, 1, 1)$ mà không cần thế phức tạp!',
        },
      ],
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Nguyên lý Kẹp chính phương',
    subtitle: 'Kiểm tra kỹ thuật kẹp bình phương và thứ tự biến hoán vị',
    questions: [
      {
        id: 'sh4-q1',
        prompt: 'Với $n \\in \\mathbb{N}^*$, vì sao $n^2 + 2n + 2$ không thể là số chính phương?',
        options: [
          'Vì nó luôn là số lẻ',
          'Vì $(n + 1)^2 = n^2 + 2n + 1 < n^2 + 2n + 2 < n^2 + 4n + 4 = (n + 2)^2$',
          'Vì chia $4$ dư $3$',
          'Vì không chia hết cho $3$',
        ],
        correctIndex: 1,
        explanation: 'Nằm kẹp giữa hai số chính phương liên tiếp $(n+1)^2$ và $(n+2)^2$ nên không thể là số chính phương.',
      },
      {
        id: 'sh4-q2',
        prompt: 'Khi giải hệ phương trình **hoán vị vòng quanh** 3 biến $(a, b, c)$ (ví dụ $4a^2+5b, 4b^2+5c, 4c^2+5a$), giả sử nào sau đây là ĐÚNG?',
        options: [
          'Giả sử $a \\ge b \\ge c$',
          'Chỉ giả sử $a = \\max(a, b, c)$ (hoặc $a = \\min(a, b, c)$)',
          'Giả sử $a = b = c$ ngay từ đầu',
          'Không cần giả sử gì, giải thẳng',
        ],
        correctIndex: 1,
        explanation: 'Hệ hoán vị vòng quanh không có tính đối xứng đổi chỗ tự do 2 biến bất kỳ, nên chỉ được chọn 1 biến lớn nhất hoặc nhỏ nhất.',
      },
      {
        id: 'sh4-q3',
        prompt: 'Nếu biết $4a^2 < B < (2a + 2)^2$ với $a \\in \\mathbb{N}^*$ và $B$ là số chính phương, ta suy ra điều gì?',
        options: [
          '$B = (2a + 1)^2$',
          '$B = 4a^2 + 1$',
          'Vô nghiệm',
          '$B = 4a^2 + 2$',
        ],
        correctIndex: 0,
        explanation: 'Giữa $(2a)^2$ và $(2a + 2)^2$ chỉ có đúng một số chính phương là $(2a + 1)^2$.',
      },
    ],
  },
  exercises: [
    {
      id: 'sh4-bt1',
      title: 'Bài 1 (Kẹp đa thức 2 biến)',
      source: 'Đề kiểm tra KHTN 2023 Vòng 1 – Đợt 2',
      statement: `Tìm các cặp số nguyên dương $(x; y)$ thỏa mãn:
$$x^2 y^2 + 4 = 4x^2 + y^2 + 3x + 3y$$`,
      hints: [
        'Gợi ý 1 (Hướng mở): Chuyển $4x^2 + y^2$ sang trái, rồi cộng thêm $4xy$ vào cả hai vế để tạo bình phương.',
        'Gợi ý 2 (Nút thắt): Thu được $(xy + 2)^2 = (2x + y)^2 + 3x + 3y$, rồi kẹp $(xy + 2)^2$ giữa $(2x + y)^2$ và $(2x + y + 2)^2$.',
      ],
      solution: `- Cộng thêm $4xy$ vào hai vế:
$$x^2 y^2 + 4xy + 4 = (4x^2 + 4xy + y^2) + 3x + 3y \\iff (xy + 2)^2 = (2x + y)^2 + 3x + 3y.$$
- Vì $x, y \\ge 1$ nên $3x + 3y > 0$ và $3x + 3y < 8x + 4y + 4 = 4(2x + y) + 4$.
- Do đó $(2x + y)^2 < (xy + 2)^2 < (2x + y + 2)^2$.
- Suy ra $xy + 2 = 2x + y + 1 \\iff (x - 1)(y - 1) = 0$... *(từ đó kiểm tra trường hợp và đối chiếu: kiểm tra lại đề gốc với $x=2, y=3$: $36 + 4 = 16 + 9 + 6 + 9 = 40$ đúng; giải $(xy+2)^2 = (2x+y+1)^2$: $3x+3y = 4x+2y+1 \\iff y = x+1$, thế vào $(xy+2)$ với $(2x+y+1)$ cho $x(x+1)+2 = 3x+2 \\iff x^2 - 2x = 0 \\implies x = 2, y = 3$)*.`,
    },
    {
      id: 'sh4-bt2',
      title: 'Bài 2 (Kẹp 1 biến)',
      source: 'Ôn thi Số học KHTN',
      statement: `Tìm tất cả các số nguyên dương $n$ sao cho $n^2 + 3n + 11$ là một số chính phương.`,
      hints: [
        'Gợi ý 1 (Hướng mở): Đặt $n^2 + 3n + 11 = k^2$ ($k \\in \\mathbb{N}^*$). Nhân $4$ hai vế để tránh phân số: $4n^2 + 12n + 44 = (2k)^2$.',
        'Gợi ý 2 (Nút thắt): Tách $(2n + 3)^2 + 35 = (2k)^2 \\iff (2k - 2n - 3)(2k + 2n + 3) = 35$, hoặc kẹp $(2n+3)^2 < 4n^2 + 12n + 44 < (2n+9)^2$ khi $n$ lớn.',
      ],
      solution: `- Nhân $4$ hai vế: $4n^2 + 12n + 44 = (2k)^2 \\iff (2k)^2 - (2n + 3)^2 = 35 \\iff (2k - 2n - 3)(2k + 2n + 3) = 35$.
- Vì $n \\ge 1$ nên $2k + 2n + 3 \\ge 7$ và $2k + 2n + 3 > 2k - 2n - 3 > 0$.
- Xét $35 = 1 \\cdot 35 = 5 \\cdot 7$:
  - $2k + 2n + 3 = 35,\\; 2k - 2n - 3 = 1 \\implies 4n + 6 = 34 \\implies n = 7$.
  - $2k + 2n + 3 = 7,\\; 2k - 2n - 3 = 5 \\implies 4n + 6 = 2$ (loại vì $n \\ge 1$).
- Vậy $n = 7$ (thử lại: $49 + 21 + 11 = 81 = 9^2$).`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Nguyên lý Kẹp số chính phương', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Kẹp giữa 2 bình phương', level: 1, x: 70, y: 140 },
      { id: 'n2', label: 'Thứ tự biến hoán vị', level: 1, x: 430, y: 140 },
      { id: 'n1-1', label: 'A² < B < (A+2)² ⇒ B = (A+1)²', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: 'Chỉ giả sử a = max(a,b,c)', level: 2, x: 350, y: 260 },
      { id: 'n2-2', label: 'Không giả sử a ≥ b ≥ c', level: 2, x: 520, y: 260 },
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
