export default {
  id: 'so-3',
  title: 'Quy trình 4 bước rút gọn căn, Tính giá trị & Giải BPT phân thức',
  part: 1,
  subject: 'Toán Sở HN',
  level: 'Nền tảng',
  examWeight: '1.5 điểm (Câu II Đề Sở Hà Nội)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  summary30s: {
    targetQuestion: 'Câu II.1 & II.2 (Đề Toán Sở GD&ĐT Hà Nội)',
    points: '1,5 điểm',
    coreIdea: 'Giữ ĐKXĐ, đổi dấu mẫu $a - x \\to -(x-a)$, bọc ngoặc khi trừ tử, và giải BPT phân thức bằng chuyển vế $0$ (CẤM nhân chéo).',
  },
  symbolGlossary: [
    {
      symbol: 'ĐKXĐ (Điều kiện xác định)',
      meaning: 'Tập các giá trị $x$ làm cho mọi căn bậc hai có nghĩa (biểu thức dưới căn $\\ge 0$) và mọi mẫu thức $\\neq 0$.',
      tinyExample: '$\\frac{\\sqrt{x}}{\\sqrt{x}-2}$ có ĐKXĐ: $x \\ge 0$ và $\\sqrt{x} - 2 \\neq 0 \\iff x \\neq 4$.',
    },
    {
      symbol: 'Căn hai lớp $\\sqrt{A \\pm 2\\sqrt{B}}$',
      meaning: 'Biểu thức dạng căn lồng căn; cần tách thành bình phương $(a \\pm b)^2$ để rút gọn theo công thức $\\sqrt{M^2} = |M|$.',
      tinyExample: '$7 - 4\\sqrt{3} = 4 - 4\\sqrt{3} + 3 = (2 - \\sqrt{3})^2 \\implies \\sqrt{7-4\\sqrt{3}} = |2 - \\sqrt{3}| = 2 - \\sqrt{3}$.',
    },
    {
      symbol: 'BPT phân thức $\\frac{A}{B} < 0$',
      meaning: 'Phân số nhỏ hơn $0$ khi tử $A$ và mẫu $B$ **trái dấu** ($A > 0, B < 0$ hoặc $A < 0, B > 0$).',
      tinyExample: '$\\frac{\\sqrt{x}+2}{\\sqrt{x}-2} < 0$ ($x \\ge 0, x \\neq 4$): vì $\\sqrt{x}+2 > 0$ nên bắt buộc mẫu $\\sqrt{x}-2 < 0 \\iff 0 \\le x < 4$.',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1 — Rút gọn & Giải BPT không nhân chéo)',
    statement: 'Cho $P = \\frac{1}{\\sqrt{x}-1}$ ($x \\ge 0, x \\neq 1$). Tìm $x$ để $P < 1$.',
    steps: [
      'Bước 1: Chuyển $1$ sang vế trái (TUYỆT ĐỐI không nhân $\\sqrt{x}-1$ lên): $\\frac{1}{\\sqrt{x}-1} - 1 < 0$.',
      'Bước 2: Quy đồng mẫu chung $\\sqrt{x}-1$: $\\frac{1 - (\\sqrt{x}-1)}{\\sqrt{x}-1} < 0 \\iff \\frac{2 - \\sqrt{x}}{\\sqrt{x}-1} < 0$.',
      'Bước 3: Xét 2 trường hợp trái dấu hoặc lập bảng xét dấu $\\implies x < 1$ hoặc $x > 4$. Giao ĐKXĐ $x \\ge 0$: $0 \\le x < 1$ hoặc $x > 4$.',
    ],
  },
  mistakeCompare: [
    {
      wrong: 'Nhân chéo $\\frac{\\sqrt{x}}{\\sqrt{x}-2} < \\frac{1}{2} \\implies 2\\sqrt{x} < \\sqrt{x} - 2 \\implies \\sqrt{x} < -2$ (vô nghiệm!).',
      right: 'Chuyển vế quy đồng: $\\frac{\\sqrt{x}}{\\sqrt{x}-2} - \\frac{1}{2} < 0 \\iff \\frac{\\sqrt{x}+2}{2(\\sqrt{x}-2)} < 0 \\implies 0 \\le x < 4$.',
    },
    {
      wrong: 'Phá ngoặc quên đổi dấu: $\\frac{x+\\sqrt{x}-4}{\\sqrt{x}(\\sqrt{x}-2)} - \\frac{\\sqrt{x}-1}{\\sqrt{x}-2} = \\frac{x+\\sqrt{x}-4 - x - \\sqrt{x}}{\\dots}$.',
      right: 'Bọc ngoặc tử thức bị trừ: $\\dots - \\sqrt{x}(\\sqrt{x}-1) = \\dots - (x - \\sqrt{x}) = \\dots - x + \\sqrt{x}$.',
    },
    {
      wrong: 'Giải $\\sqrt{x} = 2 \\implies x = 4$ rồi kết luận luôn *"Vậy $x = 4$"* mà không nhìn ĐKXĐ $x \\neq 4$.',
      right: 'Đối chiếu ĐKXĐ $x \\neq 4$: ghi rõ *"$x = 4$ không thỏa mãn ĐKXĐ (loại)"* và kết luận không có $x$ thỏa mãn.',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Rút gọn & Bẫy giải bất phương trình',
    subtitle: 'Chọn bước biến đổi đúng chuẩn chấm điểm Sở Hà Nội',
    questions: [
      {
        id: 'so3-q1',
        prompt: 'Khi giải bất phương trình $\\frac{\\sqrt{x}}{\\sqrt{x}-2} < \\frac{1}{2}$ với $x > 0, x \\neq 4$, bước biến đổi nào sau đây **ĐÚNG**?',
        options: [
          'Nhân chéo ngay: $2\\sqrt{x} < \\sqrt{x} - 2$',
          'Chuyển vế quy đồng: $\\frac{\\sqrt{x}}{\\sqrt{x}-2} - \\frac{1}{2} < 0 \\iff \\frac{\\sqrt{x}+2}{2(\\sqrt{x}-2)} < 0$',
          'Bình phương hai vế',
          'Bỏ mẫu $\\sqrt{x} - 2$ vì $\\sqrt{x} > 0$',
        ],
        correctIndex: 1,
        explanation: 'Với $0 < x < 4$ thì mẫu $\\sqrt{x} - 2 < 0$, nhân chéo sẽ làm **sai chiều bất đẳng thức** và mất sạch nghiệm! Luôn chuyển vế đưa vế phải về $0$, quy đồng rồi xét dấu tử – mẫu.',
      },
      {
        id: 'so3-q2',
        prompt: 'Biết $x = 7 - 4\\sqrt{3}$. Giá trị của $\\sqrt{x}$ bằng bao nhiêu?',
        options: ['$\\sqrt{3} - 2$', '$2 - \\sqrt{3}$', '$4 - \\sqrt{3}$', '$\\sqrt{7} - 2\\sqrt{3}$'],
        correctIndex: 1,
        explanation: '$7 - 4\\sqrt{3} = 4 - 4\\sqrt{3} + 3 = (2 - \\sqrt{3})^2$. Do $2 = \\sqrt{4} > \\sqrt{3}$ nên $\\sqrt{x} = |2 - \\sqrt{3}| = 2 - \\sqrt{3}$.',
      },
      {
        id: 'so3-q3',
        prompt: 'Với ĐKXĐ $x \\ge 0, x \\neq 4$, giải phương trình $\\frac{\\sqrt{x}}{\\sqrt{x}+1} = \\frac{2}{3}$ ra $\\sqrt{x} = 2 \\iff x = 4$. Kết luận đúng là gì?',
        options: [
          'Vậy $x = 4$',
          'Vậy $x \\in \\{0; 4\\}$',
          'Không có giá trị nào của $x$ thỏa mãn (vì $x = 4$ không thỏa ĐKXĐ)',
          'Vậy $x = 2$',
        ],
        correctIndex: 2,
        explanation: 'Đây chính là bẫy kinh điển của đề KSCL THCS Cầu Giấy A 2026–2027: nghiệm tìm được là $x = 4$ vi phạm ĐKXĐ $x \\neq 4$ nên phải **loại**!',
      },
    ],
  },
  callouts: [
    {
      type: 'intuition',
      title: 'Hình dung đơn giản trước khi vào công thức',
      content: `- Rút gọn biểu thức chứa căn giống như **dọn dẹp một chiếc bàn bừa bộn**: trước khi gộp các phân số, bạn phải xoay các mẫu thức về cùng một chiều (đổi $4 - x$ thành $-(x - 4)$), khi trừ cả một cụm tử thức thì phải **đóng ngoặc bảo vệ** để dấu trừ không bị rơi rớt.
- Còn khi giải bất phương trình có ẩn ở mẫu $\\frac{A}{B} < k$, tuyệt đối đừng "nhảy cóc" nhân chéo $B$ lên, vì bạn chưa biết $B$ là số dương hay số âm (nhân số âm làm lật ngược chiều bất phương trình). Hãy chuyển hết về một vế so sánh với $0$ rồi nhìn dấu tử và mẫu!`,
    },
    {
      type: 'theorem',
      title: 'Quy trình 4 bước rút gọn chuẩn & Dạng 1–2–3 Câu hỏi phụ',
      content: `**Quy trình 4 bước rút gọn không sai dấu:**
1. **Ghi lại hoặc tìm ĐKXĐ:** Biểu thức trong căn $\\ge 0$, mọi mẫu thức $\\neq 0$, biểu thức chia $\\neq 0$. Ngay cả khi đề cho sẵn, vẫn mở đầu bằng câu *"Với $x > 0, x \\neq 4$, ta có:"*.
2. **Phân tích mẫu & chuẩn hóa dấu:** Đổi mọi mẫu dạng $a - x$ hay $a - \\sqrt{x}$ về $x - a$ hay $\\sqrt{x} - a$ bằng cách đổi dấu ngay trước phân thức (ví dụ $+\\frac{2\\sqrt{x}+3}{4-x} = -\\frac{2\\sqrt{x}+3}{x-4}$).
3. **Giữ ngoặc khi trừ tử thức:** Trước phân thức có dấu trừ luôn bọc tử trong ngoặc rồi mới phá ngoặc ở bước tiếp theo.
4. **Phân tích tử thành nhân tử & trục căn (nếu cần):** Nhóm hạng tử hoặc tách tam thức theo $\\sqrt{x}$ (như $x + \\sqrt{x} - 2 = (\\sqrt{x}-1)(\\sqrt{x}+2)$), rút gọn nhân tử chung, rồi kiểm tra ngay bằng phím **CALC** trên Casio.

| Dạng câu hỏi phụ | Dấu hiệu nhận diện | Quy trình giải chuẩn & đối chiếu |
|---|---|---|
| **Dạng 1:** Tính giá trị $A$ khi $x = x_0$ | Cho $x = 9, 25, \\frac{9}{4}$ hoặc căn hai lớp $x = 7 - 4\\sqrt{3},\\; 3 - 2\\sqrt{2}$ | Ghi rõ *"thỏa mãn ĐKXĐ"*. Nếu chứa căn hai lớp, đưa về $x_0 = (a \\pm b)^2 \\implies \\sqrt{x_0} = |a \\pm b|$. |
| **Dạng 2:** Giải PT $P = k$ hoặc BPT $P > k, P \\le k$ | Tìm $x$ (hoặc $x$ nguyên lớn nhất/nhỏ nhất) để $P = k, P < k$ | Chuyển vế đưa vế phải về $0$, quy đồng thành $\\frac{N(\\sqrt{x})}{D(\\sqrt{x})} < 0$. Xét dấu tử – mẫu, giao chặt với ĐKXĐ rồi mới lọc giá trị nguyên. |
| **Dạng 3:** So sánh $P$ với hằng số, $\\sqrt{P}$ hoặc $P^2$ | So sánh $P$ với $1$, với $\\sqrt{P}$, $P^2$ hoặc $|P|$ | Xét hiệu $P - 1$, $P - P^2 = P(1 - P)$, hoặc $P - \\sqrt{P} = \\sqrt{P}(\\sqrt{P} - 1)$ rồi đánh giá dấu theo ĐKXĐ. |`,
    },
    {
      type: 'warning',
      title: 'Bẫy mất điểm oan ở Câu II.1 – II.3',
      content: `- **Nhân chéo khử mẫu khi giải BPT:** Khi giải $\\frac{\\sqrt{x}}{\\sqrt{x}-2} < \\frac{1}{2}$ (Hà Nội 2025), nhân chéo trực tiếp sẽ đánh mất toàn bộ miền $0 < x < 4$ (nơi mẫu âm).
- **Quên đối chiếu ĐKXĐ ở bước kết luận:** Luôn ghi rõ *"thỏa mãn ĐKXĐ"* hoặc *"không thỏa mãn ĐKXĐ (loại)"* ngay cạnh từng nghiệm tìm được.
- **Quên dấu giá trị tuyệt đối khi khai căn bậc hai:** $\\sqrt{(a-b)^2} = |a-b|$, phải so sánh $a$ và $b$ trước khi bỏ dấu trị tuyệt đối.`,
    },
  ],
  examples: [
    {
      id: 'so3-ex1',
      title: 'Ví dụ 1 (Đề chính thức Sở GD&ĐT Hà Nội năm 2025 – Câu II, 1,5 điểm)',
      statement: `Cho hai biểu thức $A = \\frac{\\sqrt{x}+2}{\\sqrt{x}-2}$ và $B = \\frac{x+\\sqrt{x}-4}{x-2\\sqrt{x}} - \\frac{1}{\\sqrt{x}-2}$ với $x > 0, x \\neq 4$.
1) Tính giá trị của biểu thức $A$ khi $x = 9$.
2) Chứng minh $B = \\frac{\\sqrt{x}+2}{\\sqrt{x}}$.
3) Tìm số nguyên dương $x$ lớn nhất để $\\frac{A}{B} < \\frac{1}{2}$.`,
      hint: `Ý 2: đặt nhân tử chung ở mẫu $x - 2\\sqrt{x} = \\sqrt{x}(\\sqrt{x}-2)$ để quy đồng. Ý 3: rút gọn $\\frac{A}{B} = \\frac{\\sqrt{x}}{\\sqrt{x}-2}$, chuyển $\\frac{1}{2}$ sang vế trái quy đồng xét dấu, tuyệt đối không nhân chéo.`,
      solution: `**1) Tính giá trị của $A$ khi $x = 9$:**
Thay $x = 9$ (thỏa mãn điều kiện $x > 0, x \\neq 4$) vào biểu thức $A$, ta được:
$$A = \\frac{\\sqrt{9}+2}{\\sqrt{9}-2} = \\frac{3+2}{3-2} = 5.$$
Vậy khi $x = 9$ thì $A = 5$.

**2) Chứng minh $B = \\frac{\\sqrt{x}+2}{\\sqrt{x}}$:**
Với $x > 0, x \\neq 4$, ta có:
$$B = \\frac{x+\\sqrt{x}-4}{\\sqrt{x}(\\sqrt{x}-2)} - \\frac{\\sqrt{x}}{\\sqrt{x}(\\sqrt{x}-2)} = \\frac{x+\\sqrt{x}-4-\\sqrt{x}}{\\sqrt{x}(\\sqrt{x}-2)} = \\frac{x-4}{\\sqrt{x}(\\sqrt{x}-2)} = \\frac{(\\sqrt{x}-2)(\\sqrt{x}+2)}{\\sqrt{x}(\\sqrt{x}-2)} = \\frac{\\sqrt{x}+2}{\\sqrt{x}}.$$
Vậy $B = \\frac{\\sqrt{x}+2}{\\sqrt{x}}$ (điều phải chứng minh).

**3) Tìm số nguyên dương $x$ lớn nhất để $\\frac{A}{B} < \\frac{1}{2}$:**
Với $x > 0, x \\neq 4$, vì $B = \\frac{\\sqrt{x}+2}{\\sqrt{x}} > 0$ nên:
$$\\frac{A}{B} = \\frac{\\sqrt{x}+2}{\\sqrt{x}-2} : \\frac{\\sqrt{x}+2}{\\sqrt{x}} = \\frac{\\sqrt{x}}{\\sqrt{x}-2}.$$
Khi đó:
$$\\frac{A}{B} < \\frac{1}{2} \\iff \\frac{\\sqrt{x}}{\\sqrt{x}-2} - \\frac{1}{2} < 0 \\iff \\frac{2\\sqrt{x} - (\\sqrt{x}-2)}{2(\\sqrt{x}-2)} < 0 \\iff \\frac{\\sqrt{x}+2}{2(\\sqrt{x}-2)} < 0.$$
Vì $x > 0$ nên $\\sqrt{x} + 2 > 0$. Do đó bất phương trình tương đương với:
$$2(\\sqrt{x}-2) < 0 \\iff \\sqrt{x} < 2 \\iff x < 4.$$
Kết hợp với ĐKXĐ $x > 0, x \\neq 4$, ta được $0 < x < 4$. Vì $x$ là số nguyên dương lớn nhất nên $x = 3$.`,
      whyBox: [
        {
          step: 'Ý 2: Tại sao mẫu $x - 2\\sqrt{x}$ lại tách thành $\\sqrt{x}(\\sqrt{x}-2)$?',
          reason: 'Thấy phân thức thứ hai có mẫu là $\\sqrt{x}-2$, nên ta đặt $\\sqrt{x}$ ra ngoài ở $x - 2\\sqrt{x}$ để nhận ra ngay mẫu thức chung là $\\sqrt{x}(\\sqrt{x}-2)$.',
        },
        {
          step: 'Ý 3: Tại sao không nhân chéo $2(\\sqrt{x}-2)$ mà phải chuyển $\\frac{1}{2}$ sang trái?',
          reason: 'Vì ta chưa biết $\\sqrt{x}-2$ âm hay dương (với $0 < x < 4$ thì nó âm!). Chuyển vế sang trái rồi quy đồng giúp giữ nguyên chiều BPT. Sau khi rút gọn nhớ bấm Casio `CALC` thử $x = 3$ xem $\\frac{A}{B} < 0,5$ đúng không.',
        },
      ],
    },
    {
      id: 'so3-ex2',
      title: 'Ví dụ 2 (Đề KSCL THCS Cầu Giấy A – Hà Nội năm học 2026–2027 – Căn hai lớp, So sánh & Bẫy ĐKXĐ)',
      statement: `Cho hai biểu thức $A = \\frac{\\sqrt{x}-2}{\\sqrt{x}+1}$ và $B = \\frac{\\sqrt{x}}{\\sqrt{x}+2} + \\frac{4\\sqrt{x}}{x-4}$ với $x \\ge 0, x \\neq 4$.
1) Tính giá trị của $A$ khi $x = 7 - 4\\sqrt{3}$.
2) Rút gọn $B$, đặt $P = A \\cdot B$. Chứng minh $P \\ge P^2$ và tìm $x$ để $P = \\frac{2}{3}$.`,
      hint: `Ý 1: viết $7 - 4\\sqrt{3} = (2 - \\sqrt{3})^2$. Ý 2: rút gọn $P = \\frac{\\sqrt{x}}{\\sqrt{x}+1}$, xét hiệu $P - P^2 = P(1 - P)$ và kiểm tra cẩn thận nghiệm của $P = \\frac{2}{3}$ với ĐKXĐ $x \\neq 4$.`,
      solution: `**1) Tính $A$ khi $x = 7 - 4\\sqrt{3}$:**
Ta có $x = 7 - 4\\sqrt{3} = 4 - 4\\sqrt{3} + 3 = (2 - \\sqrt{3})^2$. Do $0 < (2 - \\sqrt{3})^2 < 4$ nên $x$ thỏa mãn ĐKXĐ.
Suy ra $\\sqrt{x} = |2 - \\sqrt{3}| = 2 - \\sqrt{3}$ (vì $2 = \\sqrt{4} > \\sqrt{3}$). Thay vào $A$:
$$A = \\frac{(2 - \\sqrt{3}) - 2}{(2 - \\sqrt{3}) + 1} = \\frac{-\\sqrt{3}}{3 - \\sqrt{3}} = \\frac{-\\sqrt{3}(3 + \\sqrt{3})}{9 - 3} = \\frac{-3\\sqrt{3} - 3}{6} = \\frac{-1 - \\sqrt{3}}{2}.$$

**2) Rút gọn $B$, chứng minh $P \\ge P^2$ và giải $P = \\frac{2}{3}$:**
Với $x \\ge 0, x \\neq 4$, ta có:
$$B = \\frac{\\sqrt{x}(\\sqrt{x}-2) + 4\\sqrt{x}}{(\\sqrt{x}-2)(\\sqrt{x}+2)} = \\frac{x + 2\\sqrt{x}}{(\\sqrt{x}-2)(\\sqrt{x}+2)} = \\frac{\\sqrt{x}(\\sqrt{x}+2)}{(\\sqrt{x}-2)(\\sqrt{x}+2)} = \\frac{\\sqrt{x}}{\\sqrt{x}-2}.$$
Suy ra:
$$P = A \\cdot B = \\frac{\\sqrt{x}-2}{\\sqrt{x}+1} \\cdot \\frac{\\sqrt{x}}{\\sqrt{x}-2} = \\frac{\\sqrt{x}}{\\sqrt{x}+1}.$$
- **Chứng minh $P \\ge P^2$:** Xét hiệu:
$$P - P^2 = P(1 - P) = \\frac{\\sqrt{x}}{\\sqrt{x}+1} \\cdot \\left(1 - \\frac{\\sqrt{x}}{\\sqrt{x}+1}\\right) = \\frac{\\sqrt{x}}{(\\sqrt{x}+1)^2}.$$
Vì $x \\ge 0$ nên $\\sqrt{x} \\ge 0$ và $(\\sqrt{x}+1)^2 > 0$, suy ra $P - P^2 \\ge 0 \\iff P \\ge P^2$ (điều phải chứng minh).
- **Giải $P = \\frac{2}{3}$:**
$$\\frac{\\sqrt{x}}{\\sqrt{x}+1} = \\frac{2}{3} \\iff 3\\sqrt{x} = 2\\sqrt{x} + 2 \\iff \\sqrt{x} = 2 \\iff x = 4.$$
Vì $x = 4$ **không thỏa mãn ĐKXĐ** ($x \\neq 4$) nên loại.
Vậy không có giá trị nào của $x$ để $P = \\frac{2}{3}$.`,
      whyBox: [
        {
          step: 'Ý 1: Làm sao tách nhanh $7 - 4\\sqrt{3}$ thành bình phương?',
          reason: 'Lấy phần chứa căn $4\\sqrt{3}$ chia cho $2$ được $2\\sqrt{3} = 2 \\cdot \\sqrt{3}$. Kiểm tra $2^2 + (\\sqrt{3})^2 = 4 + 3 = 7$ khớp đúng số $7$! Vậy $7 - 4\\sqrt{3} = (2 - \\sqrt{3})^2$. Mẹo Casio: bấm `√(7-4√3)` ra $0,2679...$ rồi kiểm tra $2 - \\sqrt{3}$ khớp y hệt.',
        },
        {
          step: 'Ý 2: Tại sao biết so sánh $P$ với $P^2$ bằng cách xét hiệu $P - P^2$?',
          reason: 'Muốn chứng minh $A \\ge B$, cách an toàn nhất là xét hiệu $A - B = P - P^2 = P(1 - P)$ rồi chứng minh từng nhân tử không âm.',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'so3-bt1',
      title: 'Bài 1',
      source: 'Luyện kỹ năng BPT phân thức',
      statement: `Cho $P = \\frac{\\sqrt{x}+1}{\\sqrt{x}-3}$ với $x \\ge 0, x \\neq 9$. Tìm các số nguyên $x$ để $P < 2$.`,
      hints: [
        'Gợi ý 1 (Hướng mở): Tuyệt đối không nhân $\\sqrt{x}-3$ lên vế phải. Hãy chuyển $2$ sang vế trái rồi quy đồng mẫu chung $\\sqrt{x}-3$.',
        'Gợi ý 2 (Nút thắt): Thu gọn thành $\\frac{7 - \\sqrt{x}}{\\sqrt{x}-3} < 0$. Phân thức âm khi tử và mẫu trái dấu (xét 2 trường hợp).',
      ],
      solution: `- Chuyển vế quy đồng:
$$\\frac{\\sqrt{x}+1}{\\sqrt{x}-3} - 2 < 0 \\iff \\frac{\\sqrt{x}+1 - 2(\\sqrt{x}-3)}{\\sqrt{x}-3} < 0 \\iff \\frac{7 - \\sqrt{x}}{\\sqrt{x}-3} < 0.$$
- Tử và mẫu trái dấu khi:
  - TH1: $\\begin{cases} 7 - \\sqrt{x} > 0 \\\\ \\sqrt{x} - 3 < 0 \\end{cases} \\iff \\begin{cases} \\sqrt{x} < 7 \\\\ \\sqrt{x} < 3 \\end{cases} \\iff 0 \\le x < 9$.
  - TH2: $\\begin{cases} 7 - \\sqrt{x} < 0 \\\\ \\sqrt{x} - 3 > 0 \\end{cases} \\iff \\sqrt{x} > 7 \\iff x > 49$.
- Vậy các số nguyên $x$ thỏa mãn là $x \\in \\{0; 1; \\dots; 8\\}$ hoặc $x \\ge 50$ ($x \\in \\mathbb{Z}$).`,
    },
    {
      id: 'so3-bt2',
      title: 'Bài 2',
      source: 'Luyện căn hai lớp & So sánh',
      statement: `Cho $A = \\frac{\\sqrt{x}+1}{\\sqrt{x}+2}$ với $x \\ge 0$. Tính $A$ khi $x = 3 - 2\\sqrt{2}$ và so sánh $A$ với $\\sqrt{A}$.`,
      hints: [
        'Gợi ý 1 (Hướng mở): Tách $3 - 2\\sqrt{2} = (\\sqrt{2}-1)^2$ để tìm $\\sqrt{x} = \\sqrt{2}-1$.',
        'Gợi ý 2 (Nút thắt): Để so sánh $A$ với $\\sqrt{A}$, hãy xét hiệu $A - \\sqrt{A} = \\sqrt{A}(\\sqrt{A}-1)$ và nhận xét $0 < A < 1$.',
      ],
      solution: `- Ta có $x = 3 - 2\\sqrt{2} = (\\sqrt{2}-1)^2 > 0$ (TMĐK), suy ra $\\sqrt{x} = \\sqrt{2}-1$.
- Thay vào $A$: $A = \\frac{\\sqrt{2}}{\\sqrt{2}+1} = \\sqrt{2}(\\sqrt{2}-1) = 2 - \\sqrt{2}$.
- Với mọi $x \\ge 0$: $0 < \\sqrt{x}+1 < \\sqrt{x}+2 \\implies 0 < A < 1 \\implies 0 < \\sqrt{A} < 1 \\implies \\sqrt{A} - 1 < 0$.
- Do đó $A - \\sqrt{A} = \\sqrt{A}(\\sqrt{A}-1) < 0 \\implies A < \\sqrt{A}$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Rút gọn & BPT phân thức', level: 0, x: 260, y: 20 },
      { id: 'n1', label: '4 bước rút gọn', level: 1, x: 40, y: 140 },
      { id: 'n2', label: 'Dạng 1 & 3: Giá trị / So sánh', level: 1, x: 265, y: 140 },
      { id: 'n3', label: 'Dạng 2: Giải PT & BPT', level: 1, x: 500, y: 140 },
      { id: 'n1-1', label: 'Ghi ĐKXĐ & đổi dấu mẫu', level: 2, x: 10, y: 260 },
      { id: 'n1-2', label: 'Giữ ngoặc trừ & thử CALC', level: 2, x: 155, y: 260 },
      { id: 'n2-1', label: 'Căn 2 lớp & xét hiệu P − P²', level: 2, x: 310, y: 260 },
      { id: 'n3-1', label: 'Chuyển vế 0, không nhân chéo', level: 2, x: 500, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'root', target: 'n3' },
      { id: 'e4', source: 'n1', target: 'n1-1' },
      { id: 'e5', source: 'n1', target: 'n1-2' },
      { id: 'e6', source: 'n2', target: 'n2-1' },
      { id: 'e7', source: 'n3', target: 'n3-1' },
    ],
  },
};
