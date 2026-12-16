export default {
  id: 'so-11',
  title: 'Tương giao Parabol (P) – Đường thẳng (d) & Viète có điều kiện ràng buộc',
  part: 1,
  subject: 'Toán Sở HN',
  level: 'Phân loại 8–10',
  examWeight: '0.5 – 0.75 điểm (Câu III.3 Khảo sát các quận Hà Nội)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  visualDiagram: {
    type: 'parabola-line',
    title: 'Trực quan hóa Tương giao Parabol (P): y = x² và Đường thẳng (d)',
    subtitle: 'So sánh vị trí hai giao điểm nằm cùng bên phải Oy vs nằm về hai phía trục Oy',
    caption: 'Nhớ nhanh: Hai phía Oy chỉ cần ac < 0 (đã tự kéo theo Δ > 0); cùng bên phải Oy cần đủ 3 điều kiện Δ > 0, S > 0, P > 0.',
  },
  summary30s: {
    targetQuestion: 'Câu III.3 (Đề Khảo sát các quận Hà Nội)',
    points: '0,5 – 0,75 điểm',
    coreIdea: 'Hoành độ giao điểm là nghiệm PT bậc hai; hai phía $Oy \\iff ac < 0$; cùng bên phải $Oy \\iff \\Delta > 0, S > 0, P > 0$; trị tuyệt đối thì bình phương rồi chia dấu $P$.',
  },
  symbolGlossary: [
    {
      symbol: 'Phương trình hoành độ giao điểm',
      meaning: 'Cho hai vế phải của $(P): y = ax^2$ và $(d): y = kx + b$ bằng nhau để tìm tọa độ $x$ của điểm cắt.',
      tinyExample: '$(P): y = x^2$ cắt $(d): y = 2x + 3 \\implies x^2 = 2x + 3 \\iff x^2 - 2x - 3 = 0$.',
    },
    {
      symbol: 'Hai nghiệm cùng lớn hơn $\\alpha$',
      meaning: 'Dịch chuyển mốc về $0$ bằng cách đặt $t = x - \\alpha > 0$: khi đó $(x_1 - \\alpha) + (x_2 - \\alpha) > 0$ và $(x_1 - \\alpha)(x_2 - \\alpha) > 0$.',
      tinyExample: '$x_1, x_2 > 1 \\iff (x_1-1)+(x_2-1) > 0$ và $(x_1-1)(x_2-1) > 0$.',
    },
  ],
  labPrompt: 'Chuyển qua lại 2 chế độ trên đồ thị $(P)$ và $(d)$ để quan sát hoành độ $x_1, x_2$ nằm cùng bên phải trục $Oy$ hay nằm hai phía trục $Oy$.',
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1 — Hạ bậc $x_1^2 = sx_1 - p$ trong bài Parabol)',
    statement: 'Cho $(P): y = x^2$ và $(d): y = 4x - 1$. Tìm hoành độ giao điểm $x_1, x_2$ thỏa mãn $x_1^2 + 4x_2$ bằng cách hạ bậc.',
    steps: [
      'Bước 1: Phương trình hoành độ giao điểm: $x^2 - 4x + 1 = 0$ ($\\Delta\' = 3 > 0$, $S = 4, P = 1$).',
      'Bước 2: Vì $x_1$ là nghiệm nên $x_1^2 = 4x_1 - 1$ (hạ bậc từ bậc 2 xuống bậc 1).',
      'Bước 3: Thay vào biểu thức: $x_1^2 + 4x_2 = (4x_1 - 1) + 4x_2 = 4(x_1 + x_2) - 1 = 4 \\cdot 4 - 1 = 15$.',
    ],
  },
  mistakeCompare: [
    {
      wrong: 'Yêu cầu hai nghiệm cùng lớn hơn $2$ mà viết $x_1 + x_2 > 4$ và $x_1 x_2 > 4$.',
      right: 'Phải xét dấu hiệu so với $2$: $\\Delta > 0$, $(x_1-2)+(x_2-2) > 0$ và $(x_1-2)(x_2-2) > 0$.',
    },
    {
      wrong: 'Dùng công thức tích hệ số góc vuông góc $k_1 k_2 = -1$ hoặc khoảng cách $AB = \\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$ chưa chứng minh.',
      right: 'Trong thi Sở HN GDPT 2018, dùng hình chiếu vuông góc xuống trục tọa độ + định lý Pythagore để tránh bị trừ điểm vượt cấp.',
    },
    {
      wrong: 'Tìm ra $m = 1, m = -1$ rồi quên đối chiếu lại với điều kiện $\\Delta > 0$ ban đầu.',
      right: 'Luôn đối chiếu từng giá trị $m$ với điều kiện $\\Delta > 0$ (hoặc $m > 0$) trước khi kết luận.',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Điều kiện tương giao & Dấu nghiệm Viète',
    subtitle: 'Phát hiện nhanh bẫy đặt điều kiện sai cho hai nghiệm cùng lớn hơn α',
    questions: [
      {
        id: 'so11-q1',
        prompt: 'Điều kiện để phương trình bậc hai có hai nghiệm đều lớn hơn số $\\alpha$ ($x_1 > \\alpha, x_2 > \\alpha$) là gì?',
        options: [
          '$\\Delta \\ge 0,\\; x_1 + x_2 > 2\\alpha,\\; x_1 x_2 > \\alpha^2$',
          '$\\Delta \\ge 0,\\; (x_1 - \\alpha) + (x_2 - \\alpha) > 0,\\; (x_1 - \\alpha)(x_2 - \\alpha) > 0$',
          '$x_1 x_2 > 0$ và $x_1 + x_2 > \\alpha$',
          '$\\Delta > 0$ và $x_1 + x_2 > \\alpha$',
        ],
        correctIndex: 1,
        explanation: 'Viết $x_1 + x_2 > 2\\alpha$ và $x_1 x_2 > \\alpha^2$ là **sai bản chất**! Phải đặt $t = x - \\alpha > 0$, nên tổng $t_1 + t_2 > 0$ và tích $t_1 t_2 = (x_1 - \\alpha)(x_2 - \\alpha) > 0$.',
      },
      {
        id: 'so11-q2',
        prompt: 'Đường thẳng $(d)$ cắt Parabol $(P): y = x^2$ tại hai điểm phân biệt nằm về **hai phía của trục tung $Oy$** khi và chỉ khi phương trình hoành độ giao điểm thỏa mãn điều kiện nào?',
        options: [
          '$\\Delta > 0$ và $S > 0$',
          '$a \\cdot c < 0$ (hai nghiệm trái dấu)',
          '$a \\cdot c > 0$',
          '$\\Delta = 0$',
        ],
        correctIndex: 1,
        explanation: 'Hai giao điểm nằm hai phía trục $Oy \\iff x_1 x_2 < 0 \\iff ac < 0$. Khi $ac < 0$ thì $\\Delta = b^2 - 4ac > 0$ đã tự động đúng, không cần giải thêm $\\Delta > 0$!',
      },
      {
        id: 'so11-q3',
        prompt: 'Để $(d)$ cắt $(P)$ tại hai điểm phân biệt nằm **cùng bên phải trục tung $Oy$**, cần điều kiện nào?',
        options: [
          'Chỉ cần $x_1 x_2 > 0$',
          '$\\Delta > 0,\\; x_1 + x_2 > 0$ và $x_1 x_2 > 0$',
          '$\\Delta > 0$ và $x_1 + x_2 < 0$',
          '$ac < 0$',
        ],
        correctIndex: 1,
        explanation: 'Cùng bên phải $Oy$ nghĩa là cả hai hoành độ đều dương ($x_1 > 0, x_2 > 0$), cần đủ 3 điều kiện: $\\Delta > 0, S > 0, P > 0$.',
      },
    ],
  },
  callouts: [
    {
      type: 'intuition',
      title: 'Hình dung đơn giản trước khi vào công thức',
      content: `- Đường thẳng $(d)$ cắt Parabol $(P)$ ở đâu thì hoành độ giao điểm chính là **nghiệm của phương trình hoành độ giao điểm** $ax^2 + bx + c = 0$.
- Nhìn trên trục $Ox$:
  - Nằm về **hai phía trục $Oy$** nghĩa là một bạn đứng bên âm ($x_1 < 0$), một bạn đứng bên dương ($x_2 > 0$) $\\implies$ tích trái dấu $x_1 x_2 < 0$.
  - Nằm **cùng bên phải trục $Oy$** nghĩa là cả hai bạn đều đứng bên dương ($x_1 > 0, x_2 > 0$) $\\implies$ có 2 bạn ($\\Delta > 0$), tổng dương ($S > 0$) và tích dương ($P > 0$).`,
    },
    {
      type: 'theorem',
      title: 'Bảng tra cứu toàn bộ Điều kiện Tương giao & Ràng buộc nghiệm',
      content: `| Điều kiện hình học hoặc đại số | Điều kiện tương đương chuẩn chấm điểm | Lưu ý bẫy hay gặp |
|---|---|---|
| $(d)$ cắt $(P)$ tại $2$ điểm phân biệt | $\\Delta > 0$ (hoặc $\\Delta' > 0$) | Bắt buộc chứng minh trước khi áp dụng Viète. |
| $(d)$ tiếp xúc với $(P)$ | $\\Delta = 0$; hoành độ tiếp điểm $x_0 = -\\frac{b}{2a}$ | Tìm tọa độ tiếp điểm phải tính thêm $y_0 = ax_0^2$. |
| $2$ giao điểm nằm về **hai phía trục tung $Oy$** | $x_1 x_2 < 0 \\iff ac < 0$ (đã tự kéo theo $\\Delta > 0$) | Không cần giải thêm $\\Delta > 0$ khi đã có $ac < 0$. |
| $2$ giao điểm nằm **cùng phía trục tung $Oy$** | $\\Delta > 0$ và $P > 0$ | Bên phải $Oy$ ($x_1, x_2 > 0$) thêm $S > 0$; bên trái $Oy$ ($x_1, x_2 < 0$) thêm $S < 0$. |
| $2$ nghiệm đều lớn hơn số $\\alpha$ ($x_1 > \\alpha, x_2 > \\alpha$) | $\\Delta \\ge 0,\\; (x_1-\\alpha)+(x_2-\\alpha) > 0,\\; (x_1-\\alpha)(x_2-\\alpha) > 0$ | Không được viết $x_1 + x_2 > 2\\alpha$ và $x_1 x_2 > \\alpha^2$ (sai bản chất). |
| $2$ nghiệm trái dấu và nghiệm âm có trị tuyệt đối lớn hơn | $P < 0$ và $S < 0$ | Kiểm tra kỹ dấu của $S = -\\frac{b}{a}$. |
| Phương trình có $2$ nghiệm nguyên (tham số $m$) | $\\Delta = k^2$ (số chính phương) hoặc khử $m$ giữa $S$ và $P$ | Luôn thử ngược các giá trị $m$ tìm được vào phương trình gốc. |`,
    },
    {
      type: 'warning',
      title: 'Bẫy mất điểm oan ở bài Tương giao Parabol – Đường thẳng',
      content: `- **Nhầm tung độ $y_1, y_2$ thành hoành độ $x_1, x_2$:** Gặp biểu thức chứa $y_2$ (như $x_1^2 - 2y_2 = 15$ với $(P): y = x^2$), linh hoạt thay $y_2 = x_2^2$ hoặc thay $y_2 = kx_2 + b$ từ đường thẳng $(d)$ tùy cách nào khử lệch nhanh hơn.
- **Không dùng công cụ THPT vượt chương trình THCS:** Trong bài thi Toán chung lớp 10 Hà Nội, **không** dùng trực tiếp công thức độ dài đoạn thẳng theo tọa độ hoặc tích hệ số góc vuông góc $k_1 k_2 = -1$ chưa chứng minh; khi cần độ dài đoạn nối hai giao điểm, hãy dùng hình chiếu vuông góc xuống trục tọa độ kết hợp định lý Pythagore.
- **Quên đối chiếu $m$ với điều kiện ban đầu** ở bước kết luận.`,
    },
  ],
  examples: [
    {
      id: 'so11-ex1',
      title: 'Ví dụ 1 (Dạng chuẩn khảo sát các quận Hà Nội 2024–2026 – Bên phải Oy & Hạ bậc)',
      statement: `Trong mặt phẳng tọa độ $Oxy$, cho parabol $(P): y = x^2$ và đường thẳng $(d): y = 2(m+1)x - m^2 - m$ ($m$ là tham số). Tìm tất cả các giá trị của $m$ để $(d)$ cắt $(P)$ tại hai điểm phân biệt nằm bên phải trục tung có hoành độ $x_1, x_2$ thỏa mãn:
$$x_1^2 + 2(m+1)x_2 = 12m + 2.$$`,
      hint: `Nằm bên phải $Oy \\iff$ phương trình hoành độ có hai nghiệm dương phân biệt ($\\Delta' > 0, S > 0, P > 0$). Hạ bậc $x_1^2 = 2(m+1)x_1 - m^2 - m$ để gom $2(m+1)(x_1 + x_2)$.`,
      solution: `- Phương trình hoành độ giao điểm của $(d)$ và $(P)$ là:
$$x^2 - 2(m+1)x + m^2 + m = 0 \\quad (1).$$
- Ta có $\\Delta' = (m+1)^2 - (m^2 + m) = m + 1$.
- Để $(d)$ cắt $(P)$ tại hai điểm phân biệt nằm bên phải trục tung, phương trình $(1)$ phải có hai nghiệm dương phân biệt:
$$\\begin{cases} \\Delta' > 0 \\\\ S = 2(m+1) > 0 \\\\ P = m(m+1) > 0 \\end{cases} \\iff \\begin{cases} m > -1 \\\\ m > 0 \\text{ hoặc } m < -1 \\end{cases} \\iff m > 0.$$
- Với $m > 0$, theo định lý Viète ta có $x_1 + x_2 = 2(m+1)$ và $x_1 x_2 = m^2 + m$.
- Vì $x_1$ là nghiệm của $(1)$ nên $x_1^2 = 2(m+1)x_1 - m^2 - m$. Thay vào đẳng thức đề bài:
$$2(m+1)x_1 - m^2 - m + 2(m+1)x_2 = 12m + 2 \\iff 2(m+1)(x_1 + x_2) - m^2 - m = 12m + 2$$
$$\\iff 4(m+1)^2 - m^2 - m - 12m - 2 = 0 \\iff 3m^2 - 5m + 2 = 0 \\iff (m - 1)(3m - 2) = 0.$$
- Suy ra $m = 1$ hoặc $m = \\frac{2}{3}$ (cả hai đều thỏa mãn điều kiện $m > 0$).
- **Kết luận:** Vậy $m \\in \\left\\{\\frac{2}{3};\\; 1\\right\\}$.`,
      whyBox: [
        {
          step: 'Tại sao bài toán yêu cầu "bên phải trục tung" lại dẫn đến hệ 3 điều kiện?',
          reason: 'Mọi điểm bên phải trục $Oy$ đều có hoành độ dương ($x > 0$). Do đó $(1)$ phải có 2 nghiệm dương phân biệt $\\iff$ có 2 nghiệm ($\\Delta\' > 0$), tích dương ($P > 0$ để cùng dấu) và tổng dương ($S > 0$ để cùng dương).',
        },
        {
          step: 'Kiểm tra nhanh bằng Casio',
          reason: 'Thay $m = 1$ vào $(1)$: $x^2 - 4x + 2 = 0$, bấm Casio ra $x_1 = 2 + \\sqrt{2} > 0, x_2 = 2 - \\sqrt{2} > 0$ (cùng dương!).',
        },
      ],
    },
    {
      id: 'so11-ex2',
      title: 'Ví dụ 2 (Dạng kinh điển Hà Nội – Hai phía trục tung & Dấu giá trị tuyệt đối)',
      statement: `Cho parabol $(P): y = x^2$ và đường thẳng $(d): y = 2x - m^2 + 9$.
a) Tìm $m$ để $(d)$ cắt $(P)$ tại hai điểm phân biệt nằm về hai phía của trục tung.
b) Tìm $m$ để $(d)$ cắt $(P)$ tại hai điểm phân biệt có hoành độ $x_1, x_2$ thỏa mãn $|x_1| + |x_2| = 6$.`,
      hint: `Ý a: chỉ cần $ac < 0$. Ý b: đặt $\\Delta' > 0$, bình phương hai vế không âm của $|x_1| + |x_2| = 6$ ra $S^2 - 2P + 2|P| = 36$, rồi chia 2 trường hợp $P \\ge 0$ và $P < 0$.`,
      solution: `Phương trình hoành độ giao điểm của $(d)$ và $(P)$ là:
$$x^2 - 2x + m^2 - 9 = 0 \\quad (*).$$

**a) Tìm $m$ để $(d)$ cắt $(P)$ tại hai điểm nằm về hai phía trục tung:**
Điều kiện tương đương phương trình $(*)$ có hai nghiệm trái dấu:
$$ac < 0 \\iff m^2 - 9 < 0 \\iff -3 < m < 3.$$

**b) Tìm $m$ để $|x_1| + |x_2| = 6$:**
- Điều kiện để $(d)$ cắt $(P)$ tại hai điểm phân biệt là:
$$\\Delta' = 1 - (m^2 - 9) = 10 - m^2 > 0 \\iff -\\sqrt{10} < m < \\sqrt{10}.$$
- Khi đó theo định lý Viète có $x_1 + x_2 = 2$ và $x_1 x_2 = m^2 - 9$.
- Bình phương hai vế không âm của $|x_1| + |x_2| = 6$:
$$x_1^2 + x_2^2 + 2|x_1 x_2| = 36 \\iff (x_1 + x_2)^2 - 2x_1 x_2 + 2|x_1 x_2| = 36$$
$$\\iff 4 - 2(m^2 - 9) + 2|m^2 - 9| = 36.$$
- **Trường hợp 1:** $m^2 - 9 \\ge 0$, phương trình trở thành $4 - 2(m^2 - 9) + 2(m^2 - 9) = 36 \\iff 4 = 36$ (vô lý).
- **Trường hợp 2:** $m^2 - 9 < 0$ (tức $-3 < m < 3$), phương trình trở thành:
$$4 - 4(m^2 - 9) = 36 \\iff 4m^2 = 4 \\iff m = \\pm 1.$$
Cả $m = 1$ và $m = -1$ đều thỏa mãn $-3 < m < 3$ (và thỏa mãn $-\\sqrt{10} < m < \\sqrt{10}$).
- **Kết luận:** Vậy $m \\in \\{-1;\\; 1\\}$.`,
      whyBox: [
        {
          step: 'Ý b: Tại sao bình phương $|x_1| + |x_2| = 6$ lại xuất hiện $2|P|$?',
          reason: 'Vì $|x_1|^2 = x_1^2$, $|x_2|^2 = x_2^2$, còn $2|x_1|\\cdot|x_2| = 2|x_1 x_2| = 2|P|$. Sau đó ta chỉ việc chia $P \\ge 0$ (bỏ trị tuyệt đối giữ dấu) và $P < 0$ (bỏ trị tuyệt đối thêm dấu trừ).',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'so11-bt1',
      title: 'Bài 1',
      source: 'Ôn thi Sở Hà Nội – Biểu thức chứa căn',
      statement: `Cho $(P): y = x^2$ và $(d): y = 2x + m$. Tìm $m$ để $(d)$ cắt $(P)$ tại hai điểm phân biệt có hoành độ $x_1, x_2$ thỏa mãn $\\sqrt{x_1} + \\sqrt{x_2} = 2$ (với $x_1, x_2 \\ge 0$).`,
      hints: [
        'Gợi ý 1 (Hướng mở): Phương trình hoành độ $x^2 - 2x - m = 0$. Đặt đủ điều kiện $x_1, x_2 \\ge 0 \\iff \\Delta\' > 0,\\; S \\ge 0,\\; P \\ge 0$.',
        'Gợi ý 2 (Nút thắt): Từ $-1 < m \\le 0$, bình phương hai vế $\\sqrt{x_1} + \\sqrt{x_2} = 2$ ra $S + 2\\sqrt{P} = 4 \\iff 2 + 2\\sqrt{-m} = 4$. Chú ý đối chiếu $m > -1$!',
      ],
      solution: `- Phương trình hoành độ giao điểm: $x^2 - 2x - m = 0$.
- Điều kiện có 2 nghiệm phân biệt không âm: $\\begin{cases} \\Delta' = 1 + m > 0 \\\\ S = 2 \\ge 0 \\\\ P = -m \\ge 0 \\end{cases} \\iff -1 < m \\le 0$.
- Bình phương hai vế không âm của $\\sqrt{x_1} + \\sqrt{x_2} = 2$:
$$x_1 + x_2 + 2\\sqrt{x_1 x_2} = 4 \\iff 2 + 2\\sqrt{-m} = 4 \\iff \\sqrt{-m} = 1 \\iff m = -1.$$
- Vì $m = -1$ **không thỏa mãn** $-1 < m \\le 0$ (lúc này $\\Delta' = 0$, chỉ có nghiệm kép), nên loại. Vậy không có giá trị $m$ thỏa mãn.`,
    },
    {
      id: 'so11-bt2',
      title: 'Bài 2',
      source: 'Ôn thi Sở Hà Nội – Hai giao điểm nằm hai phía Oy',
      statement: `Cho $(P): y = x^2$ và $(d): y = 2x + m^2 - 4$. Tìm $m$ để $(d)$ cắt $(P)$ tại hai điểm phân biệt nằm về hai phía của trục tung $Oy$ và thỏa mãn $x_1^2 + x_2^2 = 10$.`,
      hints: [
        'Gợi ý 1 (Hướng mở): Hai phía $Oy \\iff ac < 0 \\iff -(m^2 - 4) < 0$ (chú ý dấu của $c$ trong $x^2 - 2x - (m^2 - 4) = 0$).',
        'Gợi ý 2 (Nút thắt): Áp dụng $x_1^2 + x_2^2 = S^2 - 2P = 4 + 2(m^2 - 4) = 10$ để giải tìm $m$.',
      ],
      solution: `- Phương trình hoành độ giao điểm: $x^2 - 2x - (m^2 - 4) = 0$.
- Hai giao điểm nằm hai phía $Oy \\iff ac < 0 \\iff -(m^2 - 4) < 0 \\iff m^2 > 4 \\iff m > 2$ hoặc $m < -2$.
- Theo Viète: $S = 2,\\; P = -(m^2 - 4) = 4 - m^2$.
- Ta có $x_1^2 + x_2^2 = S^2 - 2P = 4 - 2(4 - m^2) = 2m^2 - 4 = 10 \\iff 2m^2 = 14 \\iff m^2 = 7 \\iff m = \\pm\\sqrt{7}$.
- Vì $7 > 4$ nên cả $m = \\sqrt{7}$ và $m = -\\sqrt{7}$ đều thỏa mãn. Vậy $m = \\pm\\sqrt{7}$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Tương giao (P) – (d) & Viète', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Vị trí so với trục Oy', level: 1, x: 50, y: 140 },
      { id: 'n2', label: 'Trị tuyệt đối & Căn', level: 1, x: 270, y: 140 },
      { id: 'n3', label: 'Kỷ luật chấm thi', level: 1, x: 500, y: 140 },
      { id: 'n1-1', label: '2 phía: ac<0 | Phải Oy: Δ>0, S>0, P>0', level: 2, x: 10, y: 260 },
      { id: 'n2-1', label: 'Bình phương & chia dấu P', level: 2, x: 265, y: 260 },
      { id: 'n3-1', label: 'Đối chiếu m & không dùng k₁k₂=−1', level: 2, x: 490, y: 260 },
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
