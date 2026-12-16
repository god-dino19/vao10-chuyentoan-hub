export default {
  id: 'so-6',
  title: 'GTLN/GTNN biểu thức căn, Tham số m & Cầu nối PT vô tỉ KHTN',
  part: 1,
  subject: 'Toán Sở HN',
  level: 'Phân loại 8–10',
  examWeight: '0.5 điểm (Câu II.3 Sở HN) & 1.5–2.0 điểm (Câu I.1 Vòng 1 KHTN)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  summary30s: {
    targetQuestion: 'Câu II.3 (Đề Sở HN) & Câu I.1 (Vòng 1 KHTN)',
    points: '0,5 – 1,5 điểm',
    coreIdea: 'Min/Max tách $a\\sqrt{x} + \\frac{b}{\\sqrt{x}}$ dùng AM-GM; Tham số $m$ cô lập $\\sqrt{x} = f(m)$ và ép đủ điều kiện ($\\ge 0$ và $\\neq t_0$).',
  },
  symbolGlossary: [
    {
      symbol: 'BĐT AM-GM (Cô-si) 2 số',
      meaning: 'Với $a, b > 0$: $a + b \\ge 2\\sqrt{ab}$. Dấu "$=$" xảy ra khi và chỉ khi $a = b$.',
      tinyExample: '$\\sqrt{x} + \\frac{4}{\\sqrt{x}} \\ge 2\\sqrt{\\sqrt{x} \\cdot \\frac{4}{\\sqrt{x}}} = 4$ (dấu "$=$" khi $x = 4$).',
    },
    {
      symbol: 'Điều kiện tham số $m$ để $P = m$ có nghiệm',
      meaning: 'Giá trị $m$ sao cho giải ra $\\sqrt{x}$ không âm ($\\ge 0$) và KHÔNG trùng với giá trị làm mẫu ban đầu bằng $0$.',
      tinyExample: 'Nếu ĐKXĐ là $x \\neq 4$ thì phải ép thêm $\\sqrt{x} \\neq 2$.',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1 — Chia tử cho mẫu dùng AM-GM)',
    statement: 'Tìm giá trị nhỏ nhất của $A = \\frac{x + 9}{\\sqrt{x}}$ với $x > 0$.',
    steps: [
      'Bước 1: Chia từng hạng tử trên tử cho $\\sqrt{x}$: $A = \\frac{x}{\\sqrt{x}} + \\frac{9}{\\sqrt{x}} = \\sqrt{x} + \\frac{9}{\\sqrt{x}}$.',
      'Bước 2: Áp dụng AM-GM cho 2 số dương $\\sqrt{x}$ và $\\frac{9}{\\sqrt{x}}$: $A \\ge 2\\sqrt{\\sqrt{x} \\cdot \\frac{9}{\\sqrt{x}}} = 2 \\cdot 3 = 6$.',
      'Bước 3: Dấu "$=$" khi $\\sqrt{x} = \\frac{9}{\\sqrt{x}} \\iff x = 9$ (TMĐK $x > 0$). Vậy $\\min A = 6$ tại $x = 9$.',
    ],
  },
  mistakeCompare: [
    {
      wrong: 'Áp dụng AM-GM xong kết luận luôn $\\min M = 3$ mà không chỉ ra dấu "$=$" xảy ra khi nào (hoặc dấu "$=$" rơi vào $x = 4$ bị loại bởi ĐKXĐ).',
      right: 'Luôn giải phương trình dấu "$=$": $\\sqrt{x} = \\frac{1}{\\sqrt{x}} \\iff x = 1$ (ghi rõ *TMĐK*) rồi mới kết luận.',
    },
    {
      wrong: 'Từ $(1-m)\\sqrt{x} = m$ chia ngay cho $1-m$ mà quên xét $m = 1$.',
      right: 'Tách 2 trường hợp: TH1 $m = 1 \\implies 0\\sqrt{x} = 1$ (vô nghiệm); TH2 $m \\neq 1$ mới chia.',
    },
    {
      wrong: 'Chỉ giải $\\frac{m}{1-m} \\ge 0$ mà quên điều kiện $\\frac{m}{1-m} \\neq 2$ (từ $x \\neq 4$).',
      right: 'Ghép hệ điều kiện đầy đủ $\\begin{cases} \\frac{m}{1-m} \\ge 0 \\\\ \\frac{m}{1-m} \\neq 2 \\end{cases} \\implies 0 \\le m < 1, m \\neq \\frac{2}{3}$.',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Min/Max biểu thức căn & Tham số m',
    subtitle: 'Kiểm tra dấu "=" AM-GM và điều kiện tồn tại nghiệm của phương trình P = m',
    questions: [
      {
        id: 'so6-q1',
        prompt: 'Với $x > 0$, biểu thức $M = \\frac{x + \\sqrt{x} + 1}{\\sqrt{x}} = \\sqrt{x} + \\frac{1}{\\sqrt{x}} + 1$ đạt GTNN bằng bao nhiêu và tại $x$ bằng mấy?',
        options: [
          '$\\min M = 2$ tại $x = 1$',
          '$\\min M = 3$ tại $x = 1$',
          '$\\min M = 1$ tại $x = 0$',
          '$\\min M = 3$ tại $x = 2$',
        ],
        correctIndex: 1,
        explanation: 'Áp dụng AM-GM cho hai số dương $\\sqrt{x}$ và $\\frac{1}{\\sqrt{x}}$: $\\sqrt{x} + \\frac{1}{\\sqrt{x}} \\ge 2$, suy ra $M \\ge 2 + 1 = 3$. Dấu "$=$" khi $\\sqrt{x} = \\frac{1}{\\sqrt{x}} \\iff x = 1$ (TMĐK $x > 0$).',
      },
      {
        id: 'so6-q2',
        prompt: 'Cho $P = \\frac{\\sqrt{x}}{\\sqrt{x}+1}$ với ĐKXĐ $x \\ge 0, x \\neq 4$. Khi biện luận $P = m \\iff (1-m)\\sqrt{x} = m$, ngoài điều kiện $\\frac{m}{1-m} \\ge 0$, ta **bắt buộc** phải thêm điều kiện nào?',
        options: [
          '$m \\neq 0$',
          '$\\frac{m}{1-m} \\neq 2$ (tức $m \\neq \\frac{2}{3}$, ứng với $x \\neq 4$)',
          '$m > 1$',
          'Không cần thêm điều kiện nào',
        ],
        correctIndex: 1,
        explanation: 'ĐKXĐ ban đầu có $x \\neq 4 \\iff \\sqrt{x} \\neq 2$. Do đó $\\sqrt{x} = \\frac{m}{1-m}$ phải khác $2 \\iff m \\neq \\frac{2}{3}$. Quên điều kiện này là mất ngay $0,25$ điểm!',
      },
      {
        id: 'so6-q3',
        prompt: 'Khi tìm tham số $m$ từ phương trình $(1 - m)\\sqrt{x} = m$, vì sao phải xét riêng $m = 1$ trước khi chia hai vế cho $(1 - m)$?',
        options: [
          'Vì $m = 1$ luôn là nghiệm',
          'Vì khi $m = 1$ thì hệ số $1 - m = 0$, không được phép chia cho $0$',
          'Vì $m = 1$ làm $\\sqrt{x}$ âm',
          'Để biểu thức đẹp hơn',
        ],
        correctIndex: 1,
        explanation: 'Quy tắc đại số cơ bản: chỉ được chia hai vế cho $(1 - m)$ khi $1 - m \\neq 0 \\iff m \\neq 1$.',
      },
    ],
  },
  callouts: [
    {
      type: 'intuition',
      title: 'Hình dung đơn giản trước khi vào công thức',
      content: `- **Tìm Min/Max (Dạng 6):** Gặp biểu thức dạng $\\frac{x + a\\sqrt{x} + b}{\\sqrt{x}}$, hãy chia từng số hạng cho $\\sqrt{x}$ để tách ra cặp "nghịch đảo" $a\\sqrt{x} + \\frac{b}{\\sqrt{x}}$ rồi cân bằng bằng AM-GM (khi hai số bằng nhau thì tổng nhỏ nhất).
- **Tìm tham số $m$ (Dạng 7):** Giống như việc hỏi *"với mức giá $m$ bao nhiêu thì chiếc máy $P(x)$ mới sản xuất ra được sản phẩm $x$ hợp lệ?"* — ta chỉ cần rút $\\sqrt{x}$ theo $m$ rồi ép nó thỏa mãn **đầy đủ mọi điều kiện** của $\\sqrt{x}$ (không âm và không chạm điểm cấm $x_0$).
- **Cầu nối PT vô tỉ Vòng 1 KHTN:** Khi thấy hai căn $\\sqrt{A}, \\sqrt{B}$ cùng tích $\\sqrt{AB}$ trong một phương trình, đừng bình phương bừa bãi lên bậc 4! Đặt $u = \\sqrt{A}, v = \\sqrt{B}$ sẽ biến ngay thành phương trình tích gọn gàng.`,
    },
    {
      type: 'theorem',
      title: 'Bảng nhận diện Dạng 6 (Min/Max) & Dạng 7 (Tham số m)',
      content: `| Dạng câu hỏi phụ | Dấu hiệu nhận diện | Quy trình giải chuẩn & đối chiếu |
|---|---|---|
| **Dạng 6:** Tìm GTLN / GTNN của $P$ hoặc $M = P \\cdot Q$ | $P = \\frac{x + a\\sqrt{x} + b}{\\sqrt{x}}$ hoặc phân thức mẫu bậc 1, bậc 2 | Chia tử cho mẫu: gặp $a\\sqrt{x} + \\frac{b}{\\sqrt{x}} + c$ dùng **AM-GM** (khi điểm rơi thuộc ĐKXĐ); gặp $\\frac{c}{(\\sqrt{x}-a)^2 + b}$ đánh giá mẫu nhỏ nhất; gặp $\\frac{k}{\\sqrt{x}+a}$ đánh giá trực tiếp từ $\\sqrt{x} \\ge 0$. **Luôn chỉ rõ dấu "$=$" xảy ra khi $x = \\dots$ (TMĐK).** |
| **Dạng 7:** Tìm tham số $m$ để $P = m$ có nghiệm thỏa ĐK | Tìm $m$ để $P = m$ có nghiệm, có nghiệm duy nhất, hoặc nghiệm $x > 1$ | Quy đồng $P = m$ theo ẩn $t = \\sqrt{x}$ ($t \\ge 0$ hoặc $t > 0, t \\neq t_0$). Nếu bậc nhất theo $t$: xét riêng hệ số trước $t$ bằng $0$, rồi cô lập $t = f(m)$ và ép $f(m)$ thỏa đủ mọi ràng buộc (kể cả $t \\neq t_0$). Nếu bậc hai theo $t$: dùng $\\Delta \\ge 0$ kết hợp dấu nghiệm Viète. |`,
    },
    {
      type: 'warning',
      title: 'Bẫy mất điểm oan ở Dạng 6 & Dạng 7',
      content: `- **Quên kiểm tra dấu "$=$" có thuộc ĐKXĐ không:** Nếu dùng AM-GM ra dấu "$=$" tại $x = 4$ mà ĐKXĐ là $x \\neq 4$, thì dấu "$=$" không xảy ra!
- **Quên xét hệ số đứng trước $\\sqrt{x}$ bằng $0$:** Trong phương trình $(1 - m)\\sqrt{x} = m$, phải xét riêng $m = 1$ trước khi chia hai vế cho $1 - m$.
- **Bỏ quên điều kiện loại trừ $t \\neq t_0$** (từ $x \\neq x_0$ của ĐKXĐ gốc).`,
    },
  ],
  examples: [
    {
      id: 'so6-ex1',
      title: 'Ví dụ 1 (Sách Ôn tập thi vào 10 năm 2025–2026 NXBGD & Khảo sát Hà Nội – Dạng 6 & Dạng 7)',
      statement: `1) Xét biểu thức $M = \\frac{x + \\sqrt{x} + 1}{\\sqrt{x}}$ với $x > 0$. Tìm giá trị nhỏ nhất của $M$.
2) Cho $P = \\frac{\\sqrt{x}}{\\sqrt{x}+1}$ với $x \\ge 0, x \\neq 4$. Tìm tất cả các giá trị của tham số $m$ để phương trình $P = m$ có nghiệm.`,
      hint: `Ý 1: chia tử cho mẫu để tách $\\sqrt{x} + \\frac{1}{\\sqrt{x}} + 1$ rồi áp dụng AM-GM cho hai số dương. Ý 2: biến đổi về $(1 - m)\\sqrt{x} = m$, xét riêng $m = 1$, rồi ép $\\frac{m}{1-m} \\ge 0$ và $\\frac{m}{1-m} \\neq 2$.`,
      solution: `**1) Tìm GTNN của $M$:**
Với $x > 0$, chia từng hạng tử của tử cho mẫu $\\sqrt{x}$, ta có:
$$M = \\sqrt{x} + \\frac{1}{\\sqrt{x}} + 1.$$
Áp dụng bất đẳng thức AM-GM cho hai số dương $\\sqrt{x}$ và $\\frac{1}{\\sqrt{x}}$:
$$M = \\sqrt{x} + \\frac{1}{\\sqrt{x}} + 1 \\ge 2\\sqrt{\\sqrt{x} \\cdot \\frac{1}{\\sqrt{x}}} + 1 = 2 + 1 = 3.$$
Dấu "$=$" xảy ra khi và chỉ khi $\\sqrt{x} = \\frac{1}{\\sqrt{x}} \\iff x = 1$ (thỏa mãn ĐKXĐ $x > 0$).
Vậy $\\min M = 3$ tại $x = 1$.

**2) Tìm tham số $m$ để phương trình $P = m$ có nghiệm:**
Với ĐKXĐ $x \\ge 0, x \\neq 4$ (tương đương $\\sqrt{x} \\ge 0, \\sqrt{x} \\neq 2$), ta có:
$$P = m \\iff \\frac{\\sqrt{x}}{\\sqrt{x}+1} = m \\iff \\sqrt{x} = m\\sqrt{x} + m \\iff (1 - m)\\sqrt{x} = m.$$
- **Trường hợp 1:** $m = 1$, phương trình trở thành $0 \\cdot \\sqrt{x} = 1$ (vô nghiệm).
- **Trường hợp 2:** $m \\neq 1$, ta rút được $\\sqrt{x} = \\frac{m}{1 - m}$. Để phương trình có nghiệm $x$ thỏa mãn ĐKXĐ, cần và đủ là:
$$\\begin{cases} \\frac{m}{1 - m} \\ge 0 \\\\ \\frac{m}{1 - m} \\neq 2 \\end{cases} \\iff \\begin{cases} 0 \\le m < 1 \\\\ m \\neq 2 - 2m \\end{cases} \\iff 0 \\le m < 1 \\text{ và } m \\neq \\frac{2}{3}.$$
Vậy $0 \\le m < 1$ và $m \\neq \\frac{2}{3}$.`,
      whyBox: [
        {
          step: 'Ý 1: Tại sao thấy $\\frac{x + \\sqrt{x} + 1}{\\sqrt{x}}$ lại nghĩ đến AM-GM?',
          reason: 'Khi chia xuống $\\sqrt{x}$, ta được $\\sqrt{x} + \\frac{1}{\\sqrt{x}}$ — tích của chúng triệt tiêu hết biến ($\\sqrt{x} \\cdot \\frac{1}{\\sqrt{x}} = 1$), đúng dấu hiệu kinh điển của AM-GM.',
        },
        {
          step: 'Ý 2: Tại sao phải có điều kiện $\\frac{m}{1-m} \\neq 2$?',
          reason: 'Bởi vì ĐKXĐ của bài toán gốc cấm $x = 4$, tức cấm $\\sqrt{x} = 2$. Nếu $m = \\frac{2}{3}$ thì giải ra $\\sqrt{x} = 2 \\implies x = 4$ (bị loại, tức phương trình vô nghiệm trên ĐKXĐ).',
        },
      ],
    },
    {
      id: 'so6-ex2',
      title: 'Ví dụ 2 (Nâng cao – Cầu nối Toán Vòng 1 Chuyên KHTN – Đề chính thức KHTN Vòng 1 năm 2025, Câu I.1)',
      statement: `Giải phương trình:
$$x + 2\\sqrt{(x+1)(x+6)} + 2\\sqrt{x+1} = 2 + 2\\sqrt{x+6}.$$`,
      hint: `Đặt hai ẩn phụ không âm $u = \\sqrt{x+1} \\ge 0$ và $v = \\sqrt{x+6} > 0$, thay $x = u^2 - 1$ vào phương trình để gom nhân tử chung $(u - 1)$.`,
      solution: `- **Điều kiện xác định:** $x \\ge -1$.
- Đặt $u = \\sqrt{x+1} \\ge 0$ và $v = \\sqrt{x+6} > 0$ (do $x \\ge -1 \\implies x + 6 \\ge 5 > 0$). Khi đó $u^2 = x + 1 \\implies x = u^2 - 1$ và $\\sqrt{(x+1)(x+6)} = uv$.
- Thay vào phương trình ban đầu, ta được:
$$(u^2 - 1) + 2uv + 2u = 2 + 2v \\iff (u^2 + 2u - 3) + 2v(u - 1) = 0$$
$$\\iff (u - 1)(u + 3) + 2v(u - 1) = 0 \\iff (u - 1)(u + 2v + 3) = 0.$$
- Vì $u \\ge 0$ và $v > 0$ nên $u + 2v + 3 > 0$. Do đó phương trình tương đương với:
$$u = 1 \\iff \\sqrt{x+1} = 1 \\iff x + 1 = 1 \\iff x = 0 \\text{ (thỏa mãn } x \\ge -1\\text{)}.$$
- **Kết luận:** Phương trình có nghiệm duy nhất $x = 0$.`,
      whyBox: [
        {
          step: 'Tại sao đặt 2 ẩn phụ $u = \\sqrt{x+1}$ và $v = \\sqrt{x+6}$ thay vì bình phương?',
          reason: 'Bình phương hai vế sẽ ra phương trình bậc 4 rất dài. Đặt $u, v$ biến tích $\\sqrt{(x+1)(x+6)}$ thành $uv$, đưa toàn bộ về đa thức bậc 2 theo $u$ dễ phân tích thành nhân tử $(u-1)(u+2v+3) = 0$. Bấm Casio `SHIFT+CALC` (`SOLVE`) kiểm tra ra ngay $x = 0$.',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'so6-bt1',
      title: 'Bài 1',
      source: 'Luyện Dạng 6 (AM-GM)',
      statement: `Cho $A = \\frac{x + 4}{\\sqrt{x}}$ với $x > 0$. Tìm giá trị nhỏ nhất của $A$.`,
      hints: [
        'Gợi ý 1 (Hướng mở): Chia từng số hạng trên tử cho $\\sqrt{x}$ để tách $A = \\sqrt{x} + \\frac{4}{\\sqrt{x}}$.',
        'Gợi ý 2 (Nút thắt): Áp dụng AM-GM cho 2 số dương $\\sqrt{x}$ và $\\frac{4}{\\sqrt{x}}$, nhớ giải dấu "$=$" xảy ra tại $x = 4$.',
      ],
      solution: `- Với $x > 0$, $A = \\sqrt{x} + \\frac{4}{\\sqrt{x}} \\ge 2\\sqrt{\\sqrt{x} \\cdot \\frac{4}{\\sqrt{x}}} = 2 \\cdot 2 = 4$.
- Dấu "$=$" xảy ra khi $\\sqrt{x} = \\frac{4}{\\sqrt{x}} \\iff x = 4$ (TMĐK $x > 0$).
- Vậy $\\min A = 4$ tại $x = 4$.`,
    },
    {
      id: 'so6-bt2',
      title: 'Bài 2',
      source: 'Luyện Dạng 7 (Tham số m)',
      statement: `Cho $P = \\frac{2\\sqrt{x}}{\\sqrt{x}+3}$ với $x \\ge 0, x \\neq 9$. Tìm $m$ để phương trình $P = m$ có nghiệm.`,
      hints: [
        'Gợi ý 1 (Hướng mở): Quy đồng $P = m$ thành $(2 - m)\\sqrt{x} = 3m$, xét riêng $m = 2$.',
        'Gợi ý 2 (Nút thắt): Với $m \\neq 2$, rút $\\sqrt{x} = \\frac{3m}{2-m}$ rồi ép $\\frac{3m}{2-m} \\ge 0$ và $\\frac{3m}{2-m} \\neq 3$ (do $x \\neq 9$).',
      ],
      solution: `- Ta có $P = m \\iff 2\\sqrt{x} = m\\sqrt{x} + 3m \\iff (2 - m)\\sqrt{x} = 3m$.
- Với $m = 2$: $0\\sqrt{x} = 6$ (vô nghiệm).
- Với $m \\neq 2$: $\\sqrt{x} = \\frac{3m}{2-m}$. Để thỏa ĐKXĐ ($\\sqrt{x} \\ge 0, \\sqrt{x} \\neq 3$):
  - $\\frac{3m}{2-m} \\ge 0 \\iff 0 \\le m < 2$.
  - $\\frac{3m}{2-m} \\neq 3 \\iff 3m \\neq 6 - 3m \\iff m \\neq 1$.
- Vậy $0 \\le m < 2$ và $m \\neq 1$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Min/Max, Tham số m & PT vô tỉ', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Dạng 6: Min / Max', level: 1, x: 40, y: 140 },
      { id: 'n2', label: 'Dạng 7: Tham số m', level: 1, x: 270, y: 140 },
      { id: 'n3', label: 'Cầu nối KHTN Vòng 1', level: 1, x: 500, y: 140 },
      { id: 'n1-1', label: 'AM-GM & kiểm tra dấu "="', level: 2, x: 15, y: 260 },
      { id: 'n2-1', label: 'Xét hệ số = 0 & t ≥ 0, t ≠ t₀', level: 2, x: 250, y: 260 },
      { id: 'n3-1', label: 'Đặt 2 ẩn phụ u, v ra PT tích', level: 2, x: 485, y: 260 },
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
