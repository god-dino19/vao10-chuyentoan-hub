export default {
  id: 'so-1',
  title: 'Thống kê ghép nhóm, Tần số tương đối & Biểu đồ hình quạt tròn',
  part: 1,
  subject: 'Toán Sở HN',
  level: 'Nền tảng',
  examWeight: '0.75 điểm (Câu I.1 Đề Sở Hà Nội)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  visualDiagram: {
    type: 'stats-pie',
    title: 'Trực quan hóa Biểu đồ Quạt tròn & Quy ước nửa khoảng [a; b)',
    subtitle: 'Quan sát cách quy đổi tỉ lệ phần trăm sang góc ở tâm và cách phân nhóm đầu mút',
    caption: 'Mẹo nhớ nhanh: 1% ứng với 3,6° trên hình tròn 360°; đầu mút bên trái [ nhận, đầu mút bên phải ) loại.',
  },
  summary30s: {
    targetQuestion: 'Câu I.1 (Đề Toán Sở GD&ĐT Hà Nội)',
    points: '0,75 điểm',
    coreIdea: 'Lấy tần số nhóm chia cỡ mẫu nhân 100% để ra $f_i$; nửa khoảng $[a; b)$ nhận đầu trái $a$, loại đầu phải $b$.',
  },
  symbolGlossary: [
    {
      symbol: '$n_i$ (Tần số)',
      meaning: 'Số lần xuất hiện (hoặc số lượng học sinh/sản phẩm) nằm trong nhóm thứ $i$.',
      tinyExample: 'Nhóm $[4; 8)$ có $12$ bạn $\\implies n_i = 12$.',
    },
    {
      symbol: '$f_i$ (Tần số tương đối)',
      meaning: 'Tỉ lệ phần trăm của nhóm thứ $i$ so với tổng cỡ mẫu $N$: $f_i = \\frac{n_i}{N} \\cdot 100\\%$.',
      tinyExample: 'Lớp có $N = 40$ bạn, nhóm có $10$ bạn $\\implies f_i = \\frac{10}{40} \\cdot 100\\% = 25\\%$.',
    },
    {
      symbol: '$[a; b)$ (Nửa khoảng)',
      meaning: 'Tập các số $x$ thỏa mãn $a \\le x < b$: ngoặc vuông $[$ **nhận** $a$, ngoặc tròn $)$ **loại** $b$.',
      tinyExample: 'Số $50$ thuộc nhóm $[50; 60)$, không thuộc $[40; 50)$.',
    },
    {
      symbol: '$\\alpha_i$ (Góc ở tâm quạt tròn)',
      meaning: 'Số đo góc miếng quạt biểu diễn nhóm $i$ trên hình tròn $360^\\circ$: $\\alpha_i = f_i \\cdot 360^\\circ$.',
      tinyExample: '$f_i = 25\\% \\implies \\alpha_i = 25\\% \\cdot 360^\\circ = 90^\\circ$.',
    },
  ],
  labPrompt: 'Kéo thanh trượt tỉ lệ % trong sơ đồ quạt tròn trên để thấy góc ở tâm đổi theo quy tắc $1\\% = 3,6^\\circ$ và thử đặt giá trị ngay biên $50$ vào hai nhóm.',
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1 — Siêu dễ)',
    statement: 'Khảo sát $20$ học sinh về số giờ đọc sách/tuần, nhóm $[2; 4)$ có $5$ học sinh. Tính tần số tương đối $f$ và góc ở tâm $\\alpha$ của nhóm này.',
    steps: [
      'Bước 1: Đọc dữ liệu đề cho: tần số $n = 5$, tổng cỡ mẫu $N = 20$.',
      'Bước 2: Tính tần số tương đối: $f = \\frac{5}{20} \\cdot 100\\% = 25\\%$.',
      'Bước 3: Đổi sang góc ở tâm biểu đồ quạt tròn: $\\alpha = 25\\% \\cdot 360^\\circ = 90^\\circ$.',
    ],
  },
  mistakeCompare: [
    {
      wrong: 'Viết nhóm nhiều học sinh nhất là *"từ $8$ đến $12$ giờ"* hoặc $[8; 12]$.',
      right: 'Ghi đúng ký hiệu nửa khoảng $[8; 12)$ vì giá trị $12$ không thuộc nhóm này.',
    },
    {
      wrong: 'Viết $f = \\frac{75}{300} = 25$ (quên ký hiệu $\\%$) hoặc viết $f = 13,33\\%$ khi kết quả lẻ vô hạn.',
      right: 'Viết đủ ký hiệu $\\%$: $f = 25\\%$; nếu lẻ vô hạn phải dùng dấu $\\approx$: $f \\approx 13,33\\%$.',
    },
    {
      wrong: 'Tính tỉ lệ % tăng bằng $\\frac{\\text{Mới} - \\text{Cũ}}{\\text{Mới}} \\cdot 100\\%$.',
      right: 'Luôn chia cho **mốc gốc (Cũ)**: $\\frac{\\text{Mới} - \\text{Cũ}}{\\text{Cũ}} \\cdot 100\\%$.',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Thống kê & Biểu đồ',
    subtitle: 'Kiểm tra công thức tần số tương đối, góc ở tâm và bẫy nửa khoảng ghép nhóm',
    questions: [
      {
        id: 'so1-q1',
        prompt: 'Trong bảng tần số ghép nhóm có các nhóm $[40; 50)$ và $[50; 60)$, giá trị $x = 50$ thuộc nhóm nào?',
        options: [
          'Thuộc nhóm $[40; 50)$',
          'Thuộc nhóm $[50; 60)$',
          'Thuộc cả hai nhóm',
          'Không thuộc nhóm nào',
        ],
        correctIndex: 1,
        explanation: 'Nhóm $[a; b)$ bao gồm các giá trị $x$ thỏa mãn $a \\le x < b$: **nhận đầu mút trái** $a$ và **loại đầu mút phải** $b$. Do đó $50$ thuộc $[50; 60)$, không thuộc $[40; 50)$.',
      },
      {
        id: 'so1-q2',
        prompt: 'Một nhóm có tần số tương đối $f_i = 25\\%$ trên biểu đồ hình quạt tròn. Góc ở tâm $\\alpha_i$ tương ứng bằng bao nhiêu?',
        options: ['$45^\\circ$', '$75^\\circ$', '$90^\\circ$', '$108^\\circ$'],
        correctIndex: 2,
        explanation: 'Áp dụng công thức $\\alpha_i = f_i \\cdot 360^\\circ = 25\\% \\cdot 360^\\circ = 90^\\circ$.',
      },
      {
        id: 'so1-q3',
        prompt: 'Sản lượng tăng từ $195,8$ nghìn tỷ đồng (Quý I) lên $245,1$ nghìn tỷ đồng (Quý III). Tỉ lệ phần trăm tăng được tính bằng phép chia nào?',
        options: [
          '$\\frac{245,1 - 195,8}{245,1} \\cdot 100\\%$',
          '$\\frac{245,1 - 195,8}{195,8} \\cdot 100\\%$',
          '$\\frac{195,8}{245,1} \\cdot 100\\%$',
          '$(245,1 - 195,8) \\cdot 100\\%$',
        ],
        correctIndex: 1,
        explanation: 'Tỉ lệ tăng phần trăm luôn so với **mốc gốc (Cũ)**: $\\frac{\\text{Mới} - \\text{Cũ}}{\\text{Cũ}} \\cdot 100\\% = \\frac{49,3}{195,8} \\cdot 100\\% \\approx 25,18\\%$.',
      },
    ],
  },
  callouts: [
    {
      type: 'intuition',
      title: 'Hình dung đơn giản trước khi vào công thức',
      content: `- Hãy tưởng tượng cả lớp có $40$ bạn và có $10$ bạn đạt điểm Giỏi. Con số $10$ gọi là **tần số** (đếm được bao nhiêu bạn), còn tỉ lệ $\\frac{10}{40} = 25\\%$ gọi là **tần số tương đối** (chiếm bao nhiêu phần trăm cả lớp).
- Nếu bạn cắt một chiếc bánh pizza tròn $360^\\circ$ để chia phần cho nhóm $25\\%$ đó, miếng bánh sẽ có góc ở tâm đúng bằng $25\\% \\times 360^\\circ = 90^\\circ$ (một góc phần tư cái bánh).
- Còn ký hiệu nửa khoảng $[40; 50)$ giống như hàng rào phân loại: đầu có ngoặc vuông $[$ là **cửa mở đón vào** (nhận số $40$), đầu có ngoặc tròn $)$ là **cửa đóng** (số $50$ phải bước sang ô kế tiếp $[50; 60)$ để không bị đếm đúp hai lần).`,
    },
    {
      type: 'theorem',
      title: 'Công thức cốt lõi Thống kê & Chuyển đổi Biểu đồ',
      content: `Với mẫu số liệu cỡ $N = n_1 + n_2 + \\dots + n_k$, trong đó mỗi giá trị hoặc mỗi nhóm $[a_i; a_{i+1})$ có tần số $n_i$:
$$f_i = \\frac{n_i}{N} \\cdot 100\\%, \\qquad \\sum_{i=1}^{k} f_i = 100\\%, \\qquad n_i = N \\cdot f_i, \\qquad \\alpha_i = f_i \\cdot 360^\\circ = \\frac{n_i}{N} \\cdot 360^\\circ.$$

- **Quy ước nửa khoảng ghép nhóm:** Nhóm $[a; b)$ gồm các giá trị $x$ thỏa mãn $a \\le x < b$ (nhận $a$, loại $b$).
- **Biến thiên trên biểu đồ đoạn thẳng / cột kép** (như đề khảo sát THCS Cầu Giấy A 2026–2027: Quý I là $195,8$ nghìn tỷ đồng, Quý III là $245,1$ nghìn tỷ đồng):
  - Mức tăng tuyệt đối: $\\Delta = \\text{Mới} - \\text{Cũ} = 245,1 - 195,8 = 49,3$ (nghìn tỷ đồng).
  - Tỉ lệ phần trăm tăng: $\\frac{\\text{Mới} - \\text{Cũ}}{\\text{Cũ}} \\cdot 100\\% = \\frac{49,3}{195,8} \\cdot 100\\% \\approx 25,18\\%$.`,
    },
    {
      type: 'mindset',
      title: 'Bảng nhận diện dạng bài Thống kê Sở Hà Nội',
      content: `| Dạng bài & Dấu hiệu | Công cụ xử lý chuẩn chấm điểm | Công thức cốt lõi |
|---|---|---|
| **Bảng tần số ghép nhóm cho sẵn** (Hà Nội 2025, 2026) | Đọc đúng tần số $n_i$, cộng kiểm tra lại cỡ mẫu $N$, tính $f_i$ | $f_i = \\frac{n_i}{N} \\cdot 100\\%$ |
| **Chuyển đổi bảng ↔ Biểu đồ cột, cột kép, đoạn thẳng, quạt tròn** | Cột kép: so sánh cùng mốc; Đoạn thẳng: tính % tăng/giảm so với mốc gốc; Quạt tròn: đổi $f_i \\leftrightarrow n_i \\leftrightarrow \\alpha_i$ | $n_i = N \\cdot f_i$; $\\alpha_i = f_i \\cdot 360^\\circ$ |`,
    },
    {
      type: 'warning',
      title: 'Bẫy mất điểm oan trong bài Thống kê',
      content: `- **Sai số làm tròn và dùng nhầm dấu "=":** Khi $f_i$ là số thập phân vô hạn tuần hoàn (ví dụ $\\frac{8}{60} \\cdot 100\\% \\approx 13,33\\%$ và $\\frac{10}{60} \\cdot 100\\% \\approx 16,67\\%$), bắt buộc dùng dấu $\\approx$, làm tròn đúng hàng đề yêu cầu (hàng phần mười hay hàng phần trăm) và cộng kiểm tra lại tổng bằng $100\\%$.
- **Diễn đạt mơ hồ nhóm ghép:** Nếu đề hỏi nhóm có nhiều học sinh nhất, phải ghi đúng ký hiệu nửa khoảng (ví dụ $[8; 12)$), **không** viết mơ hồ *"từ 8 đến 12 giờ"* vì mốc $12$ không thuộc nhóm này.
- **Quên ký hiệu $\\%$:** Viết $f = \\frac{75}{300} = 25$ thay vì $25\\%$ sẽ bị trừ điểm trình bày.`,
    },
  ],
  examples: [
    {
      id: 'so1-ex1',
      title: 'Ví dụ 1 (Đề chính thức Sở GD&ĐT Hà Nội năm 2025 – Câu I.1)',
      statement: `Kết quả khảo sát $300$ học sinh lớp 9 về thời gian tự học của mỗi bạn trong một tuần (đơn vị: giờ) được cho trong bảng tần số ghép nhóm sau:

| Thời gian tự học (giờ) | $[0; 4)$ | $[4; 8)$ | $[8; 12)$ | $[12; 16)$ | $[16; 20)$ |
|---|---:|---:|---:|---:|---:|
| **Số học sinh** | $17$ | $72$ | $94$ | $75$ | $42$ |

Xác định tần số và tần số tương đối của nhóm $[12; 16)$.`,
      hint: `Cộng kiểm tra tổng tần số $17 + 72 + 94 + 75 + 42 = 300$ khớp với cỡ mẫu $N = 300$, đọc đúng tần số $n$ ở cột $[12; 16)$ rồi tính $f = \\frac{n}{N} \\cdot 100\\%$.`,
      solution: `- Dựa vào bảng tần số ghép nhóm, tần số của nhóm $[12; 16)$ là $n = 75$.
- Tổng số học sinh được khảo sát (cỡ mẫu) là:
$$N = 17 + 72 + 94 + 75 + 42 = 300.$$
- Tần số tương đối của nhóm $[12; 16)$ là:
$$f = \\frac{75}{300} \\cdot 100\\% = 25\\%.$$
- **Kết luận:** Nhóm $[12; 16)$ có tần số là $75$ và tần số tương đối là $25\\%$.`,
      whyBox: [
        {
          step: 'Bước 1: Cộng kiểm tra lại toàn bộ tần số ra $N = 300$',
          reason: 'Đề đã cho sẵn $300$ học sinh, nhưng cộng nhẩm lại giúp phát hiện ngay nếu đọc nhầm một cột. Bấm Casio `17+72+94+75+42=` để chắc chắn khớp $300$.',
        },
        {
          step: 'Bước 2: Nhân thêm $100\\%$ khi tính $f$',
          reason: 'Nếu chỉ lấy $75 : 300 = 0,25$ thì đó là dạng thập phân, phải nhân $100\\%$ để ra $25\\%$ đúng yêu cầu barem.',
        },
      ],
    },
    {
      id: 'so1-ex2',
      title: 'Ví dụ 2 (Đề chính thức Sở GD&ĐT Hà Nội năm 2026 – Câu I.1)',
      statement: `Kết quả đo chiều cao của $50$ học sinh lớp 6 (đơn vị: cm) được thống kê trong bảng tần số ghép nhóm sau:

| Chiều cao (cm) | $[140; 145)$ | $[145; 150)$ | $[150; 155)$ | $[155; 160)$ | $[160; 165)$ |
|---|---:|---:|---:|---:|---:|
| **Số học sinh** | $10$ | $18$ | $14$ | $6$ | $2$ |

Xác định tần số và tần số tương đối của nhóm $[150; 155)$.`,
      hint: `Kiểm tra tổng tần số $10 + 18 + 14 + 6 + 2 = 50$, sau đó áp dụng $f = \\frac{n}{N} \\cdot 100\\%$ và ghi đầy đủ ký hiệu $\\%$.`,
      solution: `- Dựa vào bảng số liệu, tần số của nhóm $[150; 155)$ là $n = 14$.
- Cỡ mẫu là $N = 10 + 18 + 14 + 6 + 2 = 50$.
- Tần số tương đối của nhóm $[150; 155)$ là:
$$f = \\frac{14}{50} \\cdot 100\\% = 28\\%.$$
- **Kết luận:** Nhóm $[150; 155)$ có tần số là $14$ và tần số tương đối là $28\\%$.`,
      whyBox: [
        {
          step: 'Mẹo nhẩm nhanh với mẫu $N = 50$',
          reason: 'Vì $100 : 50 = 2$, nên với $N = 50$ ta chỉ cần lấy tần số nhân $2$ ($14 \\times 2 = 28\\%$) để kiểm tra kết quả bấm máy trong 2 giây.',
        },
      ],
    },
    {
      id: 'so1-ex3',
      title: 'Ví dụ 3 (Đề KSCL Trường THPT Chuyên Hà Nội – Amsterdam khối THCS 2025–2026)',
      statement: `Tỉ lệ học sinh bình chọn cho danh hiệu cầu thủ xuất sắc nhất trong giải bóng đá của trường được cho trong bảng tần số tương đối sau:

| Cầu thủ | Tuấn | Trường | An | Linh |
|---|---:|---:|---:|---:|
| **Tỉ lệ bình chọn** | $30\\%$ | $25\\%$ | $10\\%$ | $35\\%$ |

Biết rằng có $500$ học sinh tham gia bình chọn.
a) Lập bảng tần số biểu diễn số học sinh bình chọn cho mỗi cầu thủ.
b) Tính số đo góc ở tâm của từng hình quạt khi biểu diễn bảng tần số tương đối trên bằng biểu đồ hình quạt tròn.`,
      hint: `Kiểm tra tổng tỉ lệ $30\\% + 25\\% + 10\\% + 35\\% = 100\\%$. Tính tần số $n_i = 500 \\cdot f_i$ (kiểm tra tổng $= 500$) và góc ở tâm $\\alpha_i = f_i \\cdot 360^\\circ$ (kiểm tra tổng $= 360^\\circ$).`,
      solution: `**a) Lập bảng tần số:**
Số học sinh bình chọn cho từng cầu thủ là:
- Tuấn: $500 \\cdot 30\\% = 150$ (học sinh).
- Trường: $500 \\cdot 25\\% = 125$ (học sinh).
- An: $500 \\cdot 10\\% = 50$ (học sinh).
- Linh: $500 \\cdot 35\\% = 175$ (học sinh).

Ta có bảng tần số (tổng kiểm tra $150 + 125 + 50 + 175 = 500$):

| Cầu thủ | Tuấn | Trường | An | Linh | Cộng |
|---|---:|---:|---:|---:|---:|
| **Tần số (học sinh)** | $150$ | $125$ | $50$ | $175$ | $500$ |

**b) Số đo góc ở tâm trên biểu đồ hình quạt tròn:**
- Tuấn: $30\\% \\cdot 360^\\circ = 108^\\circ$.
- Trường: $25\\% \\cdot 360^\\circ = 90^\\circ$.
- An: $10\\% \\cdot 360^\\circ = 36^\\circ$.
- Linh: $35\\% \\cdot 360^\\circ = 126^\\circ$.

*(Kiểm tra tổng: $108^\\circ + 90^\\circ + 36^\\circ + 126^\\circ = 360^\\circ$ — chính xác tuyệt đối).*`,
      whyBox: [
        {
          step: 'Tại sao luôn cộng kiểm tra tổng $500$ và tổng $360^\\circ$?',
          reason: 'Trong phòng thi rất dễ gõ nhầm $10\\%$ thành $0,01$ trên Casio. Bước cộng lại tổng tần số $= 500$ và tổng góc $= 360^\\circ$ là chốt chặn chống sai số 100%.',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'so1-bt1',
      title: 'Bài 1',
      source: 'Khảo sát THCS Cầu Giấy A 2026–2027 (Mở rộng)',
      statement: `Trên biểu đồ đoạn thẳng về sản lượng hàng hóa của một địa phương, Quý I đạt $195,8$ nghìn tỷ đồng và Quý III đạt $245,1$ nghìn tỷ đồng. Tính mức tăng tuyệt đối và tỉ lệ phần trăm tăng của Quý III so với Quý I (làm tròn đến hàng phần trăm).`,
      hints: [
        'Gợi ý 1 (Hướng mở): Mức tăng tuyệt đối là hiệu $\\text{Quý III} - \\text{Quý I}$.',
        'Gợi ý 2 (Nút thắt): Tỉ lệ % tăng so với Quý I phải lấy mức tăng chia cho **mốc gốc Quý I ($195,8$)** rồi nhân $100\\%$, nhớ dùng dấu $\\approx$.',
      ],
      solution: `- Mức tăng tuyệt đối: $245,1 - 195,8 = 49,3$ (nghìn tỷ đồng).
- Tỉ lệ phần trăm tăng của Quý III so với Quý I là:
$$\\frac{49,3}{195,8} \\cdot 100\\% \\approx 25,18\\%.$$`,
    },
    {
      id: 'so1-bt2',
      title: 'Bài 2',
      source: 'Ôn thi vào 10 Sở Hà Nội',
      statement: `Khảo sát điểm kiểm tra Toán của $60$ học sinh lớp 9, nhóm điểm $[8; 9)$ có $10$ học sinh và nhóm $[9; 10]$ có $8$ học sinh. Tính tần số tương đối của hai nhóm này (làm tròn đến hàng phần trăm) và góc ở tâm tương ứng của nhóm $[8; 9)$ trên biểu đồ hình quạt tròn.`,
      hints: [
        'Gợi ý 1 (Hướng mở): Dùng công thức $f = \\frac{n}{60} \\cdot 100\\%$ cho từng nhóm.',
        'Gợi ý 2 (Nút thắt): Khi tính góc ở tâm của $[8; 9)$, hãy lấy phân số gốc $\\frac{10}{60} \\cdot 360^\\circ$ thay vì lấy số đã làm tròn $16,67\\%$ để tránh sai số dây chuyền.',
      ],
      solution: `- Tần số tương đối nhóm $[8; 9)$: $f_1 = \\frac{10}{60} \\cdot 100\\% \\approx 16,67\\%$.
- Tần số tương đối nhóm $[9; 10]$: $f_2 = \\frac{8}{60} \\cdot 100\\% \\approx 13,33\\%$.
- Góc ở tâm của nhóm $[8; 9)$ là: $\\alpha_1 = \\frac{10}{60} \\cdot 360^\\circ = 60^\\circ$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Thống kê & Biểu đồ Sở HN', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Bảng tần số ghép nhóm', level: 1, x: 50, y: 140 },
      { id: 'n2', label: 'Biểu đồ Quạt tròn', level: 1, x: 270, y: 140 },
      { id: 'n3', label: 'Biểu đồ Đoạn thẳng / Cột', level: 1, x: 490, y: 140 },
      { id: 'n1-1', label: 'fᵢ = (nᵢ / N) · 100%', level: 2, x: 10, y: 260 },
      { id: 'n1-2', label: '[a; b): nhận a, loại b', level: 2, x: 155, y: 260 },
      { id: 'n2-1', label: 'αᵢ = fᵢ · 360° (Σ = 360°)', level: 2, x: 300, y: 260 },
      { id: 'n3-1', label: '% tăng = (Mới − Cũ) / Cũ', level: 2, x: 490, y: 260 },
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
