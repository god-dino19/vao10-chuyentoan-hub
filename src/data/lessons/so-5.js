export default {
  id: 'so-5',
  title: 'Kỹ thuật Kẹp khoảng giá trị tìm x thực (x ∈ ℝ) để P nguyên',
  part: 1,
  subject: 'Toán Sở HN',
  level: 'Phân loại 8–10',
  examWeight: '0.5 điểm (Câu II.3 Đề chính thức Sở HN 2026 – Dạng 5)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  visualDiagram: {
    type: 'interval-clamp',
    title: 'Trực quan hóa Kỹ thuật Kẹp khoảng (Đề Sở Hà Nội 2026)',
    subtitle: 'Từ −4/3 < P < 1, chỉ có đúng 2 số nguyên lọt vào khoảng là P = −1 và P = 0',
    caption: 'Bẫy chí tử năm 2026: Học sinh xét ước của 7 chỉ tìm ra x = 16 mà bỏ sót mất nghiệm phân số x = 1/4!',
  },
  summary30s: {
    targetQuestion: 'Câu II.3 (Đề chính thức Sở HN 2026 — Dạng 5)',
    points: '0,5 điểm',
    coreIdea: 'Đề hỏi **"tìm $x$"** (không có chữ nguyên) $\\implies$ chặn hai đầu $m < P < n$, liệt kê số nguyên trong khoảng rồi giải tìm $x \\in \\mathbb{R}$.',
  },
  symbolGlossary: [
    {
      symbol: '$x \\in \\mathbb{R}$ (Số thực)',
      meaning: 'Mọi số thập phân, phân số, số nguyên hay số vô tỉ thỏa mãn ĐKXĐ (không bị ép phải là số nguyên).',
      tinyExample: 'Nghiệm $x = \\frac{1}{4}$ là số thực hợp lệ (dù không phải số nguyên).',
    },
    {
      symbol: 'Kẹp khoảng $m < P < n$',
      meaning: 'Chặn được cả đầu dưới $m$ lẫn đầu trên $n$ của biểu thức $P$ để biết chỉ có hữu hạn số nguyên lọt vào giữa.',
      tinyExample: '$-\\frac{4}{3} < P < 1$: giữa $-1,33$ và $1$ chỉ có $2$ số nguyên là $-1$ và $0$.',
    },
  ],
  labPrompt: 'Di chuyển thanh trượt $x$ trên trục số ở sơ đồ kẹp khoảng để thấy dù $x$ tiến tới vô cùng, $P$ luôn nằm kẹp giữa $-\\frac{4}{3}$ và $1$, và đi qua đúng $2$ vạch nguyên $-1, 0$.',
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1 — Đối chiếu trực tiếp với Bài so-4)',
    statement: 'Tìm **tất cả các giá trị của $x$** ($x \\ge 0$) để biểu thức $P = \\frac{4}{\\sqrt{x}+1}$ nhận giá trị nguyên.',
    steps: [
      'Bước 1: Đề KHÔNG nói "$x$ nguyên", nên ta dùng kỹ thuật kẹp khoảng giá trị.',
      'Bước 2: Vì $x \\ge 0 \\implies \\sqrt{x}+1 \\ge 1 > 0 \\implies 0 < \\frac{1}{\\sqrt{x}+1} \\le 1 \\implies 0 < P \\le 4$.',
      'Bước 3: Vì $P \\in \\mathbb{Z}$ nên $P \\in \\{1; 2; 3; 4\\}$.',
      'Bước 4: Giải lần lượt: $P=1 \\implies x=9$; $P=2 \\implies x=1$; $P=3 \\implies \\sqrt{x}=\\frac{1}{3} \\implies x=\\frac{1}{9}$; $P=4 \\implies x=0$. Kết luận: $x \\in \\{0; \\frac{1}{9}; 1; 9\\}$!',
    ],
  },
  mistakeCompare: [
    {
      wrong: 'Đề hỏi *"Tìm tất cả các giá trị của $x$"* mà lại đi xét $\\sqrt{x}+3 \\in \\text{Ư}(7)$ (bỏ sót nghiệm phân số $x = \\frac{1}{4}$).',
      right: 'Không có chữ **"$x$ nguyên"** thì bắt buộc kẹp khoảng $-\\frac{4}{3} < P < 1$ để lấy $P \\in \\{-1; 0\\}$.',
    },
    {
      wrong: 'Chỉ viết $\\frac{7}{\\sqrt{x}+3} < \\frac{7}{3}$ mà quên viết $0 < \\frac{7}{\\sqrt{x}+3}$ (thiếu đầu chặn trên $P < 1$).',
      right: 'Vì tử $7 > 0$ và mẫu $\\sqrt{x}+3 > 0$ nên phân số luôn dương: $0 < \\frac{7}{\\sqrt{x}+3} < \\frac{7}{3}$.',
    },
    {
      wrong: 'Quên loại nghiệm trùng ĐKXĐ (ví dụ giải ra $x = 9$ trong khi ĐKXĐ là $x \\neq 9$).',
      right: 'Mỗi nghiệm $x$ tìm được đều phải ghi rõ *(TMĐK)* hoặc *(Loại vì $x \\neq 9$)*.',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Kẹp khoảng giá trị (x ∈ ℝ)',
    subtitle: 'Nhận diện dấu hiệu Dạng 5 và kiểm tra bước chặn hai đầu biểu thức',
    questions: [
      {
        id: 'so5-q1',
        prompt: 'Đề thi hỏi: *"Tìm tất cả các giá trị của $x$ để $P = 1 - \\frac{7}{\\sqrt{x}+3}$ ($x > 0, x \\neq 9$) có giá trị là số nguyên."* Ta dùng phương pháp nào?',
        options: [
          'Xét $\\sqrt{x} + 3 \\in \\text{Ư}(7)$',
          'Kỹ thuật kẹp khoảng giá trị $m < P < n$ vì đề **không** yêu cầu $x$ nguyên',
          'Thử lần lượt $x = 1, 2, 3, \\dots$',
          'Đặt $P = 0$ rồi giải',
        ],
        correctIndex: 1,
        explanation: 'Quy tắc bất di bất dịch: **không thấy chữ "nguyên" hoặc "tự nhiên" trước biến $x$** thì bắt buộc phải dùng kỹ thuật kẹp khoảng giá trị để không bỏ sót nghiệm hữu tỉ/vô tỉ.',
      },
      {
        id: 'so5-q2',
        prompt: 'Với $x > 0$, ta có $\\sqrt{x} + 3 > 3$. Suy ra khoảng chặn đúng của $\\frac{7}{\\sqrt{x}+3}$ là gì?',
        options: [
          '$\\frac{7}{\\sqrt{x}+3} > \\frac{7}{3}$',
          '$0 < \\frac{7}{\\sqrt{x}+3} < \\frac{7}{3}$',
          '$0 \\le \\frac{7}{\\sqrt{x}+3} \\le \\frac{7}{3}$',
          '$-\\frac{7}{3} < \\frac{7}{\\sqrt{x}+3} < 0$',
        ],
        correctIndex: 1,
        explanation: 'Vì $\\sqrt{x} + 3 > 3 > 0$ (cùng dương) nên khi nghịch đảo ta đổi chiều: $0 < \\frac{1}{\\sqrt{x}+3} < \\frac{1}{3}$, nhân hai vế với $7 > 0$ được $0 < \\frac{7}{\\sqrt{x}+3} < \\frac{7}{3}$.',
      },
      {
        id: 'so5-q3',
        prompt: 'Nếu kẹp được $0 < P \\le \\frac{5}{2}$ với ĐKXĐ $x \\ge 0, x \\neq 9$, giá trị $P = 1$ cho ra $x = 9$. Ta xử lý thế nào?',
        options: [
          'Nhận cả $x = 9$',
          'Loại $x = 9$ vì vi phạm ĐKXĐ $x \\neq 9$',
          'Đổi dấu ĐKXĐ',
          'Nhận $\\sqrt{x} = -3$',
        ],
        correctIndex: 1,
        explanation: 'Dù $P = 1$ nằm trong khoảng nguyên, nhưng $x = 9$ làm mẫu ban đầu bằng $0$ nên bắt buộc phải **loại**!',
      },
    ],
  },
  callouts: [
    {
      type: 'intuition',
      title: 'Hình dung đơn giản trước khi vào công thức',
      content: `- Hãy tưởng tượng $P$ giống như nhiệt độ trong phòng điều hòa: bạn biết chắc nhiệt độ luôn nằm trong khoảng từ $-1,33^\\circ\\text{C}$ đến dưới $1^\\circ\\text{C}$ ($-\\frac{4}{3} < P < 1$).
- Nếu hỏi *"có thể chỉnh máy để nhiệt độ rơi vào đúng các vạch **số nguyên** nào?"*, bạn chỉ cần nhìn trên nhiệt kế: giữa $-1,33$ và $1$ chỉ có đúng **2 vạch nguyên** là $-1$ và $0$!
- Lúc đó ta chỉ việc giải ngược $P = -1$ (ra $x = \\frac{1}{4}$, hoàn toàn hợp lệ dù là phân số!) và $P = 0$ (ra $x = 16$). Nếu vội vàng xét ước của $7$, bạn sẽ bỏ mất nghiệm $x = \\frac{1}{4}$ ngay lập tức!`,
    },
    {
      type: 'theorem',
      title: 'Quy trình 4 bước Kỹ thuật Kẹp khoảng giá trị (Dạng 5 – x ∈ ℝ)',
      content: `Khi đề yêu cầu **"Tìm tất cả các giá trị của $x$ để $P$ nhận giá trị nguyên"** (không ràng buộc $x \\in \\mathbb{Z}$):
1. **Tách phần nguyên:** Đưa $P$ về dạng $P = k + \\frac{c}{D(\\sqrt{x})}$ với $D(\\sqrt{x})$ luôn cùng dấu trên ĐKXĐ (thường là $D(\\sqrt{x}) > 0$).
2. **Chặn hai đầu $m < P < n$ (hoặc $m \\le P < n$):**
   - Xuất phát từ ĐKXĐ ($\\sqrt{x} > 0$ hoặc $\\sqrt{x} \\ge 0$) để chặn dưới mẫu $D(\\sqrt{x}) > d_0 > 0$.
   - Nghịch đảo (đổi chiều bất đẳng thức): $0 < \\frac{1}{D(\\sqrt{x})} < \\frac{1}{d_0}$.
   - Nhân với $c$ (chú ý dấu của $c$: nếu $c < 0$ phải đổi chiều!) rồi cộng thêm $k$ để khóa chặt hai đầu của $P$.
3. **Liệt kê các số nguyên $P \\in \\mathbb{Z}$** nằm trong khoảng vừa kẹp.
4. **Giải từng phương trình $P = v$ tìm $x$** và **đối chiếu kỹ ĐKXĐ** (đặc biệt điều kiện $x \\neq x_0$).`,
    },
    {
      type: 'warning',
      title: 'Bẫy mất điểm oan ở Dạng 5 (Bài học Đề chính thức Sở HN 2026)',
      content: `- **Bẫy 1 – Quên đầu chặn $0$:** Nhiều học sinh chỉ viết $\\frac{7}{\\sqrt{x}+3} < \\frac{7}{3}$ mà quên viết $0 < \\frac{7}{\\sqrt{x}+3}$, dẫn đến chỉ chặn được 1 đầu ($P > -\\frac{4}{3}$) mà không chặn được đầu trên ($P < 1$).
- **Bẫy 2 – Sai dấu "$<$" thành "$\\le$":** Khi ĐKXĐ là $x > 0$ thì $\\sqrt{x} > 0$ (không có dấu bằng), nên $P = -\\frac{4}{3}$ không xảy ra. Nếu ĐKXĐ là $x \\ge 0$ thì mới có dấu "$\\le$".
- **Bẫy 3 – Quên loại nghiệm trùng điều kiện $x \\neq x_0$:** Dù $P$ là số nguyên nằm trong khoảng, nghiệm $x$ giải ra vẫn có thể rơi trúng điểm cấm (như $x = 9$ hay $x = 4$), phải kiểm tra từng nghiệm!`,
    },
  ],
  examples: [
    {
      id: 'so5-ex1',
      title: 'Ví dụ 1 (Đề chính thức Sở GD&ĐT Hà Nội năm 2026 – Câu II, 1,5 điểm)',
      statement: `Cho hai biểu thức $A = \\frac{\\sqrt{x}-4}{\\sqrt{x}}$ và $B = \\frac{4}{\\sqrt{x}-3} + \\frac{x-7\\sqrt{x}-12}{x-9}$ với $x > 0, x \\neq 9$.
1) Tính giá trị của biểu thức $A$ khi $x = 25$.
2) Chứng minh $B = \\frac{\\sqrt{x}}{\\sqrt{x}+3}$.
3) Tìm tất cả các giá trị của $x$ để biểu thức $P = A \\cdot B$ có giá trị là số nguyên.`,
      hint: `Ý 3: thu gọn $P = \\frac{\\sqrt{x}-4}{\\sqrt{x}+3} = 1 - \\frac{7}{\\sqrt{x}+3}$. Từ $x > 0 \\implies \\sqrt{x} + 3 > 3$, kẹp chặt $-\\frac{4}{3} < P < 1$ để lấy $P \\in \\{-1; 0\\}$.`,
      solution: `**1) Tính giá trị của $A$ khi $x = 25$:**
Thay $x = 25$ (thỏa mãn điều kiện $x > 0, x \\neq 9$) vào biểu thức $A$, ta được:
$$A = \\frac{\\sqrt{25}-4}{\\sqrt{25}} = \\frac{5-4}{5} = \\frac{1}{5}.$$
Vậy $A = \\frac{1}{5}$ khi $x = 25$.

**2) Chứng minh $B = \\frac{\\sqrt{x}}{\\sqrt{x}+3}$:**
Với $x > 0, x \\neq 9$, ta có $x - 9 = (\\sqrt{x}-3)(\\sqrt{x}+3)$, nên:
$$B = \\frac{4(\\sqrt{x}+3)}{(\\sqrt{x}-3)(\\sqrt{x}+3)} + \\frac{x-7\\sqrt{x}-12}{(\\sqrt{x}-3)(\\sqrt{x}+3)} = \\frac{4\\sqrt{x}+12+x-7\\sqrt{x}-12}{(\\sqrt{x}-3)(\\sqrt{x}+3)} = \\frac{x-3\\sqrt{x}}{(\\sqrt{x}-3)(\\sqrt{x}+3)} = \\frac{\\sqrt{x}(\\sqrt{x}-3)}{(\\sqrt{x}-3)(\\sqrt{x}+3)} = \\frac{\\sqrt{x}}{\\sqrt{x}+3}.$$
Vậy $B = \\frac{\\sqrt{x}}{\\sqrt{x}+3}$ (điều phải chứng minh).

**3) Tìm tất cả các giá trị của $x$ để $P = A \\cdot B$ có giá trị là số nguyên:**
Với $x > 0, x \\neq 9$, ta có:
$$P = A \\cdot B = \\frac{\\sqrt{x}-4}{\\sqrt{x}} \\cdot \\frac{\\sqrt{x}}{\\sqrt{x}+3} = \\frac{\\sqrt{x}-4}{\\sqrt{x}+3} = \\frac{(\\sqrt{x}+3)-7}{\\sqrt{x}+3} = 1 - \\frac{7}{\\sqrt{x}+3}.$$
Vì $x > 0$ nên $\\sqrt{x} > 0 \\implies \\sqrt{x} + 3 > 3 > 0$, suy ra:
$$0 < \\frac{7}{\\sqrt{x}+3} < \\frac{7}{3} \\implies -\\frac{7}{3} < -\\frac{7}{\\sqrt{x}+3} < 0 \\implies -\\frac{4}{3} < 1 - \\frac{7}{\\sqrt{x}+3} < 1 \\iff -\\frac{4}{3} < P < 1.$$
Vì $P \\in \\mathbb{Z}$ nên $P \\in \\{-1; 0\\}$.
- **Trường hợp 1:** $P = -1 \\iff \\frac{\\sqrt{x}-4}{\\sqrt{x}+3} = -1 \\iff \\sqrt{x} - 4 = -\\sqrt{x} - 3 \\iff 2\\sqrt{x} = 1 \\iff \\sqrt{x} = \\frac{1}{2} \\iff x = \\frac{1}{4}$ (thỏa mãn ĐKXĐ).
- **Trường hợp 2:** $P = 0 \\iff \\frac{\\sqrt{x}-4}{\\sqrt{x}+3} = 0 \\iff \\sqrt{x} = 4 \\iff x = 16$ (thỏa mãn ĐKXĐ).

Vậy $x \\in \\left\\{\\frac{1}{4};\\; 16\\right\\}$.`,
      whyBox: [
        {
          step: 'Tại sao phải chứng minh $0 < \\frac{7}{\\sqrt{x}+3} < \\frac{7}{3}$ trước rồi mới suy ra $P \\in \\{-1; 0\\}$?',
          reason: 'Vì chỉ khi chặn được **cả hai đầu** ($-\\frac{4}{3} < P < 1$), ta mới chắc chắn $P$ chỉ có thể là $-1$ hoặc $0$. Nếu thiếu đầu $0 < \\frac{7}{\\sqrt{x}+3}$ thì $P$ có thể âm vô tận ($-2, -3, \\dots$), không liệt kê hết được!',
        },
        {
          step: 'Mẹo bấm Casio kiểm chứng ngay trong phòng thi',
          reason: 'Nhập `(√X - 4)/(√X + 3)` rồi bấm `CALC` với `X = 0.25` ra đúng `-1`, và `X = 16` ra đúng `0`. Nếu dùng `TABLE` (`MENU 8` / `HOME -> Table`) cho `X` chạy từ `0` đến `20`, sẽ thấy ngay đồ thị $P$ đi từ $-1,33$ tiến dần lên sát $1$.',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'so5-bt1',
      title: 'Bài 1',
      source: 'Luyện Dạng 5 (Mẫu bậc nhất)',
      statement: `Cho $P = \\frac{5}{\\sqrt{x}+2}$ với $x \\ge 0, x \\neq 9$. Tìm tất cả các giá trị của $x$ để $P$ nhận giá trị nguyên.`,
      hints: [
        'Gợi ý 1 (Hướng mở): Đề không yêu cầu $x$ nguyên $\\implies$ kẹp khoảng giá trị $P$ xuất phát từ $\\sqrt{x} \\ge 0$.',
        'Gợi ý 2 (Nút thắt): $\\sqrt{x}+2 \\ge 2 \\implies 0 < P \\le \\frac{5}{2} \\implies P \\in \\{1; 2\\}$. Giải từng giá trị và nhớ loại $x = 9$.',
      ],
      solution: `- Vì $x \\ge 0$ nên $\\sqrt{x}+2 \\ge 2 > 0 \\implies 0 < \\frac{5}{\\sqrt{x}+2} \\le \\frac{5}{2} \\iff 0 < P \\le 2,5$.
- Vì $P \\in \\mathbb{Z}$ nên $P \\in \\{1; 2\\}$.
  - $P = 1 \\iff \\sqrt{x}+2 = 5 \\iff \\sqrt{x} = 3 \\iff x = 9$ (**loại** vì ĐKXĐ $x \\neq 9$).
  - $P = 2 \\iff \\sqrt{x}+2 = \\frac{5}{2} \\iff \\sqrt{x} = \\frac{1}{2} \\iff x = \\frac{1}{4}$ (TMĐK).
- Vậy $x = \\frac{1}{4}$.`,
    },
    {
      id: 'so5-bt2',
      title: 'Bài 2',
      source: 'Luyện Dạng 5 (Tách phần nguyên)',
      statement: `Cho $Q = \\frac{2\\sqrt{x}+7}{\\sqrt{x}+2}$ với $x > 0$. Tìm tất cả các giá trị của $x$ để $Q \\in \\mathbb{Z}$.`,
      hints: [
        'Gợi ý 1 (Hướng mở): Tách phần nguyên $Q = 2 + \\frac{3}{\\sqrt{x}+2}$ để cô lập $\\sqrt{x}$ ở mẫu.',
        'Gợi ý 2 (Nút thắt): Từ $x > 0 \\implies \\sqrt{x}+2 > 2 \\implies 0 < \\frac{3}{\\sqrt{x}+2} < \\frac{3}{2} \\implies 2 < Q < 3,5 \\implies Q = 3$.',
      ],
      solution: `- Ta có $Q = 2 + \\frac{3}{\\sqrt{x}+2}$.
- Vì $x > 0 \\implies \\sqrt{x}+2 > 2 > 0 \\implies 0 < \\frac{3}{\\sqrt{x}+2} < \\frac{3}{2} \\implies 2 < Q < 3,5$.
- Vì $Q \\in \\mathbb{Z}$ nên $Q = 3 \\iff \\frac{3}{\\sqrt{x}+2} = 1 \\iff \\sqrt{x} = 1 \\iff x = 1$ (TMĐK).`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Kẹp khoảng giá trị (x ∈ ℝ)', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Dấu hiệu nhận diện', level: 1, x: 50, y: 140 },
      { id: 'n2', label: 'Chặn hai đầu m < P < n', level: 1, x: 270, y: 140 },
      { id: 'n3', label: 'Giải & Đối chiếu ĐKXĐ', level: 1, x: 500, y: 140 },
      { id: 'n1-1', label: 'Không có chữ "x nguyên"', level: 2, x: 20, y: 260 },
      { id: 'n2-1', label: '0 < c / D(√x) < c / d₀', level: 2, x: 250, y: 260 },
      { id: 'n3-1', label: 'Liệt kê P ∈ ℤ & kiểm tra x ≠ x₀', level: 2, x: 480, y: 260 },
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
