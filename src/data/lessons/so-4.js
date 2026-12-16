export default {
  id: 'so-4',
  title: 'Tìm x nguyên (x ∈ ℤ) để biểu thức P nhận giá trị nguyên',
  part: 1,
  subject: 'Toán Sở HN',
  level: 'Nền tảng',
  examWeight: '0.5 điểm (Câu II.3 Đề Sở Hà Nội – Dạng 4)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  summary30s: {
    targetQuestion: 'Câu II.3 (Đề Toán Sở GD&ĐT Hà Nội — Dạng 4)',
    points: '0,5 điểm',
    coreIdea: 'Chỉ khi đề ghi rõ **$x \\in \\mathbb{Z}$** mới tách phần nguyên rồi lập luận $\\sqrt{x} \\in \\mathbb{N}$ để cho mẫu là **ước của tử**.',
  },
  symbolGlossary: [
    {
      symbol: '$x \\in \\mathbb{Z}$ (Số nguyên)',
      meaning: 'Tập hợp các số nguyên âm, số $0$ và số nguyên dương: $\\{\\dots; -2; -1; 0; 1; 2; \\dots\\}$.',
      tinyExample: '$x = 1, 9, 49$ là số nguyên; $x = \\frac{1}{4}$ KHÔNG phải số nguyên.',
    },
    {
      symbol: '$\\sqrt{x} \\in \\mathbb{Q} \\text{ và } x \\in \\mathbb{Z} \\implies \\sqrt{x} \\in \\mathbb{N}$',
      meaning: 'Căn bậc hai của một số nguyên chỉ có thể là số nguyên (nếu $x$ là số chính phương) hoặc số vô tỉ, KHÔNG bao giờ là phân số tối giản.',
      tinyExample: '$\\sqrt{9} = 3 \\in \\mathbb{N}$; $\\sqrt{2} \\approx 1,414... \\notin \\mathbb{Q}$.',
    },
    {
      symbol: '$\\text{Ư}(c)$ (Tập ước của $c$)',
      meaning: 'Tất cả các số nguyên chia hết $c$ (bao gồm cả ước âm và ước dương).',
      tinyExample: '$\\text{Ư}(5) = \\{-5; -1; 1; 5\\}$.',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1 — So sánh trực tiếp với Bài so-5)',
    statement: 'Tìm các **số nguyên $x$** ($x \\ge 0$) để biểu thức $P = \\frac{4}{\\sqrt{x}+1}$ nhận giá trị nguyên.',
    steps: [
      'Bước 1: Vì đề yêu cầu **$x \\in \\mathbb{Z}$** và $P \\in \\mathbb{Z}$ nên $\\sqrt{x}+1 = \\frac{4}{P} \\in \\mathbb{Q} \\implies \\sqrt{x} \\in \\mathbb{Q} \\implies \\sqrt{x} \\in \\mathbb{N}$.',
      'Bước 2: Do đó mẫu $\\sqrt{x}+1 \\in \\text{Ư}(4) = \\{-4; -2; -1; 1; 2; 4\\}$.',
      'Bước 3: Vì $\\sqrt{x} \\ge 0 \\implies \\sqrt{x}+1 \\ge 1$, nên chỉ nhận $\\sqrt{x}+1 \\in \\{1; 2; 4\\} \\implies \\sqrt{x} \\in \\{0; 1; 3\\} \\implies x \\in \\{0; 1; 9\\}$.',
      '*(Chú ý: Sang Bài so-5, vẫn biểu thức $P = \\frac{4}{\\sqrt{x}+1}$ này nhưng bỏ chữ "$x$ nguyên", ta sẽ tìm thêm được cả nghiệm phân số $x = \\frac{1}{9}$!)*',
    ],
  },
  mistakeCompare: [
    {
      wrong: 'Thấy $Q = 1 + \\frac{5}{\\sqrt{x}-2}$ liền kết luận ngay $\\sqrt{x}-2 \\in \\text{Ư}(5)$ mà quên chứng minh $\\sqrt{x} \\in \\mathbb{N}$.',
      right: 'Lập luận đủ 2 dòng: $Q \\in \\mathbb{Z} \\implies \\sqrt{x} \\in \\mathbb{Q}$; kết hợp $x \\in \\mathbb{Z} \\implies \\sqrt{x} \\in \\mathbb{N} \\implies \\sqrt{x}-2 \\in \\text{Ư}(5)$.',
    },
    {
      wrong: 'Đề hỏi *"Tìm $x$ để $P \\in \\mathbb{Z}$"* (không có chữ nguyên) nhưng vẫn giải bằng cách xét ước.',
      right: 'Không có chữ **"$x$ nguyên"** thì **tuyệt đối không xét ước**, phải chuyển sang Kỹ thuật Kẹp khoảng (Bài `so-5`).',
    },
    {
      wrong: 'Từ $\\sqrt{x}-2 \\ge -2$ suy ra $\\frac{3}{\\sqrt{x}-2} \\le -\\frac{3}{2}$.',
      right: 'Mẫu đổi dấu qua $x = 4$, phải tách 2 miền $0 \\le x < 4$ ($P < 0$) và $x > 4$ ($P > 0$).',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Tìm x nguyên để P nguyên',
    subtitle: 'Kiểm tra bước lập luận số chính phương và bẫy nghịch đảo qua điểm làm mẫu bằng 0',
    questions: [
      {
        id: 'so4-q1',
        prompt: 'Với $x \\in \\mathbb{Z}, x \\ge 0, x \\neq 4$, ta tách $Q = 1 + \\frac{5}{\\sqrt{x}-2}$. Để $Q \\in \\mathbb{Z}$ thì tập giá trị **nhận được** của $\\sqrt{x} - 2$ là gì?',
        options: [
          '$\\{-5; -1; 1; 5\\}$',
          '$\\{-1; 1; 5\\}$ (vì $\\sqrt{x} - 2 \\ge -2$)',
          '$\\{1; 5\\}$',
          '$\\{-5; 5\\}$',
        ],
        correctIndex: 1,
        explanation: 'Vì $\\sqrt{x} \\ge 0$ nên $\\sqrt{x} - 2 \\ge -2$. Do đó trong tập ước $\\text{Ư}(5) = \\{-5; -1; 1; 5\\}$, giá trị $-5$ bị loại ngay, chỉ còn $\\{-1; 1; 5\\}$.',
      },
      {
        id: 'so4-q2',
        prompt: 'Xét $P = \\frac{3}{\\sqrt{x}-2}$ với $x \\in \\mathbb{Z}, x \\ge 0, x \\neq 4$. Lập luận *"vì $\\sqrt{x}-2 \\ge -2$ nên $P \\le -\\frac{3}{2}$"* đúng hay sai?',
        options: [
          'Đúng, vì nghịch đảo làm đổi chiều bất đẳng thức',
          'Sai, vì $\\sqrt{x}-2$ đổi dấu qua điểm $x = 4$ (có lúc âm, có lúc dương)',
          'Đúng nếu $x > 4$',
          'Sai vì $P$ luôn dương',
        ],
        correctIndex: 1,
        explanation: 'Chỉ được nghịch đảo bất đẳng thức khi hai vế **cùng dấu**! Ở đây $\\sqrt{x}-2 < 0$ khi $0 \\le x < 4$ và $\\sqrt{x}-2 > 0$ khi $x > 4$. Phải tách riêng hai miền để tìm Min ($x = 3$) và Max ($x = 5$).',
      },
      {
        id: 'so4-q3',
        prompt: 'Vì sao khi $x \\in \\mathbb{Z}$ và $P = \\frac{4}{\\sqrt{x}+1} \\in \\mathbb{Z}$ thì $\\sqrt{x}$ bắt buộc phải là số tự nhiên?',
        options: [
          'Vì mọi số nguyên đều có căn bậc hai là số tự nhiên',
          'Vì từ $P \\in \\mathbb{Z}$ suy ra $\\sqrt{x} \\in \\mathbb{Q}$, kết hợp $x \\in \\mathbb{Z}$ thì $x$ phải là số chính phương',
          'Vì đề bài tự cho thế',
          'Vì $\\sqrt{x} > 0$',
        ],
        correctIndex: 1,
        explanation: 'Nếu $x$ không là số chính phương thì $\\sqrt{x}$ là số vô tỉ, khi đó $\\frac{4}{\\sqrt{x}+1}$ cũng vô tỉ, không thể bằng số nguyên $P$ được.',
      },
    ],
  },
  callouts: [
    {
      type: 'intuition',
      title: 'Hình dung đơn giản trước khi vào công thức',
      content: `- Muốn một phân số dạng $\\frac{5}{\\sqrt{x} - 2}$ là số nguyên khi biết trước $x$ là **số nguyên**, bạn cần hai điều:
  1. Trước hết, $\\sqrt{x}$ không thể là số vô tỉ lẻ loe (như $\\sqrt{2}, \\sqrt{3}$), vì nếu $\\sqrt{x}$ vô tỉ thì $\\frac{5}{\\sqrt{x}-2}$ không thể chẵn thành số nguyên được. Vậy $x$ bắt buộc phải là **số chính phương** ($0, 1, 4, 9, 16, \\dots$) để $\\sqrt{x}$ là số tự nhiên!
  2. Khi $\\sqrt{x}$ đã là số tự nhiên thì mẫu $\\sqrt{x} - 2$ là số nguyên, nên nó chỉ việc là **ước của $5$** (và lớn hơn hoặc bằng $-2$).`,
    },
    {
      type: 'theorem',
      title: 'Quy trình chuẩn chấm điểm cho Dạng 4 (Tìm x ∈ ℤ để P ∈ ℤ)',
      content: `Khi đề ghi rõ **"tìm số nguyên $x$"** hoặc **"$x \\in \\mathbb{Z}$"**:
1. **Chia đa thức lấy phần nguyên:** Đưa về dạng
$$P = k + \\frac{c}{a\\sqrt{x} + b} \\qquad (k, c \\in \\mathbb{Z}).$$
2. **Lập luận chặt về $\\sqrt{x} \\in \\mathbb{N}$ (tránh bị trừ 0,25 điểm):**
   - Để $P \\in \\mathbb{Z}$ thì $t = \\frac{c}{a\\sqrt{x}+b} \\in \\mathbb{Z}$ ($t \\neq 0$), suy ra $\\sqrt{x} = \\frac{1}{a}\\left(\\frac{c}{t} - b\\right) \\in \\mathbb{Q}$.
   - Kết hợp với giả thiết $x \\in \\mathbb{Z}$ suy ra $x$ phải là **số chính phương** (tức $\\sqrt{x} \\in \\mathbb{N}$).
   - Từ đó $a\\sqrt{x} + b \\in \\mathbb{Z}$ và $a\\sqrt{x} + b \\in \\text{Ư}(c)$.
3. **Chặn miền của mẫu thức** từ $\\sqrt{x} \\ge 0$ (ví dụ $a\\sqrt{x} + b \\ge b$) để loại nhanh các ước âm quá nhỏ.
4. **Giải tìm $x$ và đối chiếu chặt ĐKXĐ** (nhớ kiểm tra $x \\in \\mathbb{Z}$ và $x \\neq x_0$).`,
    },
    {
      type: 'warning',
      title: 'Bẫy mất điểm oan: Phân biệt Dạng 4 vs Dạng 5 & Nghịch đảo qua 0',
      content: `- **Bẫy 1 – Đọc thiếu chữ "nguyên":** Chỉ được dùng phương pháp xét ước $\\text{Ư}(c)$ khi đề ghi rõ **"$x$ nguyên"** ($x \\in \\mathbb{Z}$ hoặc $x \\in \\mathbb{N}$). Nếu đề chỉ ghi *"tìm tất cả các giá trị của $x$"* (như đề Sở Hà Nội 2026) thì $x$ có thể là phân số như $\\frac{1}{4}$ — bắt buộc chuyển sang **Kỹ thuật kẹp khoảng giá trị (Bài so-5)**!
- **Bẫy 2 – Nghịch đảo bừa bãi qua điểm làm mẫu bằng 0:** Với $P = \\frac{3}{\\sqrt{x}-2}$ ($x \\in \\mathbb{Z}, x \\ge 0, x \\neq 4$), không thể suy từ $\\sqrt{x} - 2 \\ge -2$ ra $P \\le -\\frac{3}{2}$ vì $\\sqrt{x} - 2$ đổi dấu qua $x = 4$. Phải tách hai miền:
  - $0 \\le x < 4 \\implies \\sqrt{x} - 2 < 0 \\implies P < 0$ (nhỏ nhất tại $x = 3$).
  - $x > 4 \\implies \\sqrt{x} - 2 > 0 \\implies P > 0$ (lớn nhất tại $x = 5$).`,
    },
  ],
  examples: [
    {
      id: 'so4-ex1',
      title: 'Ví dụ 1 (Chuỗi đề khảo sát Hà Nội 2025–2026 – Dạng 4 chuẩn)',
      statement: `Tìm tất cả các số nguyên $x$ ($x \\ge 0, x \\neq 4$) để biểu thức $Q = \\frac{\\sqrt{x}+3}{\\sqrt{x}-2}$ nhận giá trị nguyên.`,
      hint: `Tách $Q = \\frac{(\\sqrt{x}-2) + 5}{\\sqrt{x}-2} = 1 + \\frac{5}{\\sqrt{x}-2}$. Lập luận $\\sqrt{x} \\in \\mathbb{Q}$ kết hợp $x \\in \\mathbb{Z} \\implies \\sqrt{x} \\in \\mathbb{N}$, rồi xét $\\sqrt{x}-2 \\in \\text{Ư}(5)$ với điều kiện $\\sqrt{x}-2 \\ge -2$.`,
      solution: `- Với $x \\in \\mathbb{Z},\\; x \\ge 0,\\; x \\neq 4$, ta tách phần nguyên:
$$Q = \\frac{(\\sqrt{x}-2) + 5}{\\sqrt{x}-2} = 1 + \\frac{5}{\\sqrt{x}-2}.$$
- Để $Q \\in \\mathbb{Z}$ thì $k = \\frac{5}{\\sqrt{x}-2} \\in \\mathbb{Z}$ ($k \\neq 0$), suy ra $\\sqrt{x} = 2 + \\frac{5}{k} \\in \\mathbb{Q}$.
- Vì $x \\in \\mathbb{Z}$ và $\\sqrt{x} \\in \\mathbb{Q}$ nên $x$ phải là số chính phương, kéo theo $\\sqrt{x} \\in \\mathbb{N}$ và $\\sqrt{x} - 2 \\in \\text{Ư}(5) = \\{-5; -1; 1; 5\\}$.
- Do $\\sqrt{x} \\ge 0$ nên $\\sqrt{x} - 2 \\ge -2$, ta chỉ nhận $\\sqrt{x} - 2 \\in \\{-1; 1; 5\\}$. Lập bảng xét từng trường hợp:

| $\\sqrt{x} - 2$ | $-1$ | $1$ | $5$ |
|---|---:|---:|---:|
| $\\sqrt{x}$ | $1$ | $3$ | $7$ |
| $x$ | $1$ (TMĐK) | $9$ (TMĐK) | $49$ (TMĐK) |

- **Kết luận:** Vậy $x \\in \\{1; 9; 49\\}$.`,
      whyBox: [
        {
          step: 'Tại sao phải đặt $k = \\frac{5}{\\sqrt{x}-2} \\in \\mathbb{Z}$ rồi rút $\\sqrt{x} = 2 + \\frac{5}{k}$?',
          reason: 'Đây là cầu nối logic bắt buộc để chứng minh $\\sqrt{x}$ là số hữu tỉ, từ đó mới suy ra $x$ là số chính phương ($\\sqrt{x} \\in \\mathbb{N}$). Nếu nhảy thẳng sang $\\sqrt{x}-2 \\in \\text{Ư}(5)$, giám khảo có thể trừ $0,25$ điểm.',
        },
        {
          step: 'Tại sao loại ngay ước $-5$?',
          reason: 'Vì $\\sqrt{x} \\ge 0$ nên $\\sqrt{x}-2 \\ge -2$, ước $-5 < -2$ nên loại luôn không cần giải.',
        },
      ],
    },
    {
      id: 'so4-ex2',
      title: 'Ví dụ 2 (Xử lý hệ số a ≠ 1 ở mẫu & Cực trị trên tập nguyên khi mẫu đổi dấu)',
      statement: `Cho biểu thức $P = \\frac{3}{\\sqrt{x}-2}$ với $x \\in \\mathbb{Z},\\; x \\ge 0,\\; x \\neq 4$.
a) Tìm tất cả các số nguyên $x$ để $P$ nhận giá trị nguyên.
b) Tìm số nguyên $x$ để $P$ đạt giá trị lớn nhất và giá trị nhỏ nhất.`,
      hint: `Ý a: lập luận $\\sqrt{x} \\in \\mathbb{N}$ rồi xét $\\sqrt{x}-2 \\in \\text{Ư}(3)$ thỏa $\\sqrt{x}-2 \\ge -2$. Ý b: tách làm hai miền $0 \\le x < 4$ ($P < 0$) và $x > 4$ ($P > 0$) để tránh bẫy nghịch đảo qua $0$.`,
      solution: `**a) Tìm $x \\in \\mathbb{Z}$ để $P \\in \\mathbb{Z}$:**
- Tương tự Ví dụ 1, để $P = \\frac{3}{\\sqrt{x}-2} \\in \\mathbb{Z}$ với $x \\in \\mathbb{Z}$ thì $\\sqrt{x} \\in \\mathbb{N}$ và $\\sqrt{x} - 2 \\in \\text{Ư}(3) = \\{-3; -1; 1; 3\\}$.
- Kết hợp $\\sqrt{x} - 2 \\ge -2$, ta chỉ nhận $\\sqrt{x} - 2 \\in \\{-1; 1; 3\\}$, suy ra $\\sqrt{x} \\in \\{1; 3; 5\\} \\iff x \\in \\{1; 9; 25\\}$ (đều TMĐK).

**b) Tìm GTLN và GTNN của $P$ khi $x \\in \\mathbb{Z}$:**
- **Tìm GTLN:**
  - Nếu $0 \\le x < 4$ thì $\\sqrt{x} - 2 < 0 \\implies P < 0$.
  - Nếu $x > 4$ (tức $x \\ge 5$ vì $x \\in \\mathbb{Z}$) thì $\\sqrt{x} - 2 \\ge \\sqrt{5} - 2 > 0$, suy ra:
$$P = \\frac{3}{\\sqrt{x}-2} \\le \\frac{3}{\\sqrt{5}-2} = 3(\\sqrt{5}+2).$$
  - Vậy $\\max P = 3(\\sqrt{5}+2)$ khi $x = 5$.
- **Tìm GTNN:**
  - Nếu $x > 4$ thì $P > 0$.
  - Nếu $0 \\le x < 4$ (tức $x \\in \\{0; 1; 2; 3\\}$) thì $-2 \\le \\sqrt{x} - 2 \\le \\sqrt{3} - 2 < 0$. Vì mẫu âm và càng gần $0$ thì phân số càng âm, mẫu lớn nhất (âm gần $0$ nhất) tại $x = 3$, suy ra:
$$P = \\frac{3}{\\sqrt{x}-2} \\ge \\frac{3}{\\sqrt{3}-2} = -3(\\sqrt{3}+2).$$
  - Vậy $\\min P = -3(\\sqrt{3}+2)$ khi $x = 3$.`,
      whyBox: [
        {
          step: 'Ý b: Tại sao Max rơi vào $x = 5$ còn Min rơi vào $x = 3$?',
          reason: 'Mẫu $\\sqrt{x}-2$ bằng $0$ tại $x = 4$. Ở bên phải ($x > 4$), mẫu dương nhỏ nhất tại $x = 5$ nên phân số dương lớn nhất. Ở bên trái ($0 \\le x < 4$), mẫu âm gần $0$ nhất tại $x = 3$ nên phân số âm sâu nhất!',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'so4-bt1',
      title: 'Bài 1',
      source: 'Luyện Dạng 4 có hệ số a = 2',
      statement: `Tìm tất cả các số nguyên $x \\ge 0$ để biểu thức $K = \\frac{4\\sqrt{x}+5}{2\\sqrt{x}+1}$ nhận giá trị nguyên.`,
      hints: [
        'Gợi ý 1 (Hướng mở): Tách phần nguyên bằng cách viết $4\\sqrt{x}+5 = 2(2\\sqrt{x}+1) + 3$.',
        'Gợi ý 2 (Nút thắt): Lập luận $\\sqrt{x} \\in \\mathbb{N}$, suy ra $2\\sqrt{x}+1 \\in \\text{Ư}(3)$ và $2\\sqrt{x}+1 \\ge 1$, nên chỉ nhận $2\\sqrt{x}+1 \\in \\{1; 3\\}$.',
      ],
      solution: `- Ta có $K = 2 + \\frac{3}{2\\sqrt{x}+1}$. Với $x \\in \\mathbb{Z}$ và $K \\in \\mathbb{Z}$ suy ra $\\sqrt{x} \\in \\mathbb{Q} \\implies \\sqrt{x} \\in \\mathbb{N}$.
- Do đó $2\\sqrt{x}+1 \\in \\text{Ư}(3) = \\{-3; -1; 1; 3\\}$. Vì $2\\sqrt{x}+1 \\ge 1$ nên $2\\sqrt{x}+1 \\in \\{1; 3\\}$.
- Giải ra $\\sqrt{x} \\in \\{0; 1\\} \\implies x \\in \\{0; 1\\}$ (TMĐK).`,
    },
    {
      id: 'so4-bt2',
      title: 'Bài 2',
      source: 'Ôn thi Sở Hà Nội',
      statement: `Tìm tất cả các số nguyên $x$ ($x > 0, x \\neq 9$) để biểu thức $H = \\frac{2\\sqrt{x}+1}{\\sqrt{x}-3}$ nhận giá trị nguyên.`,
      hints: [
        'Gợi ý 1 (Hướng mở): Tách $H = \\frac{2(\\sqrt{x}-3) + 7}{\\sqrt{x}-3} = 2 + \\frac{7}{\\sqrt{x}-3}$.',
        'Gợi ý 2 (Nút thắt): Vì $x > 0$ nên $\\sqrt{x}-3 > -3$. Trong các ước của $7$ là $\\{-7; -1; 1; 7\\}$, chỉ giữ $\\{-1; 1; 7\\}$.',
      ],
      solution: `- Ta có $H = 2 + \\frac{7}{\\sqrt{x}-3}$. Lập luận tương tự, $\\sqrt{x} \\in \\mathbb{N}$ và $\\sqrt{x}-3 \\in \\text{Ư}(7)$.
- Vì $x > 0 \\implies \\sqrt{x}-3 > -3$, nên $\\sqrt{x}-3 \\in \\{-1; 1; 7\\}$.
- Suy ra $\\sqrt{x} \\in \\{2; 4; 10\\} \\iff x \\in \\{4; 16; 100\\}$ (đều TMĐK $x > 0, x \\neq 9$).`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Tìm x ∈ ℤ để P ∈ ℤ', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Tách phần nguyên', level: 1, x: 60, y: 140 },
      { id: 'n2', label: 'Lập luận số chính phương', level: 1, x: 270, y: 140 },
      { id: 'n3', label: 'Chặn mẫu & Đối chiếu', level: 1, x: 490, y: 140 },
      { id: 'n1-1', label: 'P = k + c / (a√x + b)', level: 2, x: 30, y: 260 },
      { id: 'n2-1', label: '√x ∈ ℚ và x ∈ ℤ ⇒ √x ∈ ℕ', level: 2, x: 250, y: 260 },
      { id: 'n3-1', label: 'a√x + b ∈ Ư(c) & ≥ b', level: 2, x: 490, y: 260 },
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
