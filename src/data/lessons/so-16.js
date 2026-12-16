export default {
  id: 'so-16',
  title: 'Tối ưu biến nguyên dương & Ràng buộc bất đẳng thức thực tế (Câu V HN 2025–2026)',
  part: 1,
  subject: 'Toán Sở HN',
  level: 'Phân loại 8–10',
  examWeight: '0.5 điểm (Câu V Đề chính thức Sở HN 2025 & 2026)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  visualDiagram: {
    type: 'discrete-opt',
    title: 'Trực quan hóa Điểm rơi biến nguyên dương (Đề Sở HN 2025)',
    subtitle: 'Khi đỉnh parabol rơi vào x = 7,5 ∉ ℕ*, hai số nguyên kề nhau x = 7 và x = 8 cùng đạt lợi nhuận cực đại 36,12 triệu',
    caption: 'Công thức vàng cho biến nguyên: với mọi x ∈ ℤ thì (x − k)(x − k − 1) ≥ 0 (vì tích hai số nguyên liên tiếp không thể âm)!',
  },
  summary30s: {
    targetQuestion: 'Câu V (Đề chính thức Sở GD&ĐT Hà Nội 2025 & 2026)',
    points: '0,5 điểm',
    coreIdea: 'Khác với $x \\in \\mathbb{R}$, biến nguyên $x \\in \\mathbb{N}^*$ nếu đỉnh parabol rơi vào số lẻ ($7,5$) thì phải kiểm tra **2 số nguyên kề hai bên** ($7$ và $8$) bằng $(x-k)(x-k-1) \\ge 0$; bài đơn hàng bắt buộc viết dấu $\\ge$.',
  },
  symbolGlossary: [
    {
      symbol: '$(x - k)(x - k - 1) \\ge 0$ ($x \\in \\mathbb{Z}$)',
      meaning: 'Tích của hai số nguyên liên tiếp luôn lớn hơn hoặc bằng $0$ (vì không có số nguyên nào lọt vào giữa $k$ và $k+1$ để làm 1 thừa số dương, 1 thừa số âm).',
      tinyExample: 'Với $x \\in \\mathbb{Z}$: $(x - 7)(x - 8) \\ge 0$, bằng $0$ đúng tại $x = 7$ hoặc $x = 8$.',
    },
    {
      symbol: 'Cực trị $x \\in \\mathbb{R}$ vs $x \\in \\mathbb{N}^*$',
      meaning: 'Trên $x \\in \\mathbb{R}$, parabol đạt đỉnh tại $x_0 = -\\frac{b}{2a}$. Trên $x \\in \\mathbb{N}^*$, nếu $x_0 \\notin \\mathbb{N}^*$, cực trị rơi vào **số nguyên kề sát hai bên** $x_0$.',
      tinyExample: 'Đỉnh $x_0 = 7,5 \\implies$ kiểm tra $x = 7$ và $x = 8$.',
    },
  ],
  labPrompt: 'Quan sát 2 điểm nguyên $x = 7$ và $x = 8$ nằm hai bên đỉnh $x = 7,5$ trên đồ thị parabol để thấy chúng đạt cùng độ cao cực đại $36,12$ triệu.',
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1 — So sánh cực trị $x \\in \\mathbb{R}$ và $x \\in \\mathbb{N}^*$)',
    statement: 'Tìm giá trị nhỏ nhất của $A = x^2 - 5x + 10$ trong hai trường hợp: a) $x \\in \\mathbb{R}$; b) $x \\in \\mathbb{N}^*$.',
    steps: [
      'a) Nếu $x \\in \\mathbb{R}$: tách bình phương $A = \\left(x - \\frac{5}{2}\\right)^2 + \\frac{15}{4} \\ge 3,75$, đạt tại $x = 2,5$.',
      'b) Nếu $x \\in \\mathbb{N}^*$: vì $2,5 \\notin \\mathbb{N}^*$, tách theo 2 số nguyên kề hai bên là $2$ và $3$: $A = (x - 2)(x - 3) + 4$.',
      'Vì $(x - 2)(x - 3) \\ge 0$ với mọi $x \\in \\mathbb{N}^*$, nên $\\min A = 4$ tại $x = 2$ hoặc $x = 3$!',
    ],
  },
  mistakeCompare: [
    {
      wrong: 'Trong Câu V Sở HN 2026, viết $5xy = 1000$ thay vì $5xy \\ge 1000$.',
      right: 'Viết đúng $5xy \\ge 1000 \\iff y \\ge \\frac{200}{x}$ vì hoàn thành giữa ngày cuối vẫn tính đủ tiền thuê trọn ngày.',
    },
    {
      wrong: 'Giải $P(x) = -20(x - 7,5)^2 + 36125$ rồi kết luận tăng $7,5$ xe (vô lý!).',
      right: 'Vì số xe $x \\in \\mathbb{N}^*$, tách $P(x) = -20(x - 7)(x - 8) + 36120 \\le 36120$ tại $x = 7$ hoặc $x = 8$.',
    },
    {
      wrong: 'Ở Câu V 2026, thấy $(x-24)(x-25) = 0$ liền kết luận cả $x = 24$ và $x = 25$.',
      right: 'Thế ngược vào $xy = 200$: $x = 24 \\implies y = \\frac{25}{3} \\notin \\mathbb{N}^*$ (**loại**), chỉ nhận $x = 25, y = 8$.',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Cực trị biến nguyên & Ràng buộc thực tế',
    subtitle: 'Tránh bẫy bị trừ 0,25/0,5 điểm theo Hướng dẫn chấm Sở Hà Nội 2026',
    questions: [
      {
        id: 'so16-q1',
        prompt: 'Trong Câu V đề Sở Hà Nội 2026 (hoàn thành đơn hàng $1000$ sản phẩm, $x$ công nhân, $y$ ngày thuê kho, mỗi người $5$ SP/ngày), điều kiện ràng buộc chuẩn chấm điểm tối đa là gì?',
        options: [
          '$5xy = 1000$',
          '$5xy \\ge 1000$ (vì hoàn thành giữa ngày cuối vẫn phải trả tiền thuê trọn ngày)',
          '$5xy \\le 1000$',
          '$x + y \\ge 1000$',
        ],
        correctIndex: 1,
        explanation: 'Theo hướng dẫn chấm thống nhất ngày 3/6/2026 của Sở GD&ĐT Hà Nội, viết $5xy = 1000$ thay vì $5xy \\ge 1000$ bị trừ ngay **$0,25/0,5$ điểm** dù ra đúng đáp số cuối!',
      },
      {
        id: 'so16-q2',
        prompt: 'Với $x \\in \\mathbb{N}^*$, vì sao ta khẳng định được $(x - 24)(x - 25) \\ge 0$?',
        options: [
          'Vì $x > 25$',
          'Vì $x - 24$ và $x - 25$ là hai số nguyên liên tiếp nên tích của chúng không thể âm (chỉ $= 0$ hoặc $\\ge 2$)',
          'Vì bình phương luôn không âm',
          'Theo bất đẳng thức AM-GM',
        ],
        correctIndex: 1,
        explanation: 'Với mọi $x \\in \\mathbb{Z}$, không có số nguyên nào lọt vào giữa $24$ và $25$, nên $(x - 24)$ và $(x - 25)$ hoặc cùng dấu, hoặc một trong hai số bằng $0 \\implies (x - 24)(x - 25) \\ge 0$!',
      },
      {
        id: 'so16-q3',
        prompt: 'Cho $P(x) = -(x - 4,5)^2 + 20,25$ với $x \\in \\mathbb{N}^*$. Giá trị lớn nhất của $P(x)$ đạt tại đâu?',
        options: [
          '$x = 4,5$',
          '$x = 4$ hoặc $x = 5$ (cùng đạt $P = 20$)',
          'Chỉ tại $x = 4$',
          '$x = 9$',
        ],
        correctIndex: 1,
        explanation: 'Đỉnh parabol là $4,5 \\notin \\mathbb{N}^*$, hai số nguyên kề hai bên là $4$ và $5$: $P(x) = -(x - 4)(x - 5) + 20 \\le 20$.',
      },
    ],
  },
  callouts: [
    {
      type: 'intuition',
      title: 'Hình dung đơn giản trước khi vào công thức',
      content: `- **Tại sao không dùng $x = 7,5$ được?** Trong thực tế, bạn không thể mua *"7,5 chiếc xe tải"* hay thuê *"8,33 ngày kho"*! Khi đỉnh đẹp nhất trên đồ thị liên tục rơi vào số lẻ ($7,5$), hai bậc thang số nguyên gần đỉnh nhất ($x = 7$ và $x = 8$) chính là điểm cao nhất!
- **Bí kíp tích 2 số nguyên liên tiếp:** Với mọi số nguyên $x$, không có số nguyên nào nằm giữa $k$ và $k+1$ cả, nên tích $(x - k)(x - k - 1)$ **luôn $\\ge 0$** (và bằng $0$ đúng tại $x = k$ hoặc $x = k + 1$). Đó là vũ khí sắc bén nhất để giải Câu V Sở Hà Nội mà không cần đạo hàm!`,
    },
    {
      type: 'theorem',
      title: 'Công cụ 1 & Công cụ 5: Tối ưu biến nguyên dương & Ràng buộc bất đẳng thức',
      content: `- **Công cụ 1 – Tam thức bậc hai & Tách nhân tử nguyên liên tiếp:**
  - Nếu $f(x) = a(x - x_0)^2 + M$ với $x \\in \\mathbb{N}^*$ mà đỉnh liên tục $x_0 = k + 0,5 \\notin \\mathbb{N}^*$, hãy tách:
$$f(x) = a(x - k)(x - k - 1) + M'$$
  rồi dùng $(x - k)(x - k - 1) \\ge 0$ với mọi $x \\in \\mathbb{Z}$.
- **Kỹ thuật biến nguyên cho hàm $x + \\frac{C}{x}$ ($x \\in \\mathbb{N}^*$):** Khi $k < \\sqrt{C} < k + 1$ (như $24 < \\sqrt{600} \\approx 24,49 < 25$), tách thành:
$$x + \\frac{C}{x} = \\frac{x^2 - (2k+1)x + C}{x} + (2k + 1) = \\frac{(x - k)(x - k - 1)}{x} + (2k + 1) \\ge 2k + 1$$
  *(khi $C = k(k+1)$, như $600 = 24 \\cdot 25$)*.
- **Công cụ 5 – Khử biến bằng ràng buộc bất đẳng thức thực tiễn:** Với mọi bài toán sản xuất, vận tải, kho bãi hoàn thành đơn hàng tối thiểu $A$ sản phẩm theo đơn vị nguyên dương, phải đặt **$5xy \\ge 1000$** (thay vì dấu "$=$") vì hoàn thành đơn hàng giữa ngày cuối vẫn phải trả tiền thuê trọn ngày.`,
    },
    {
      type: 'warning',
      title: 'Bẫy mất điểm oan ở Câu V biến nguyên (Bài học Hà Nội 2025 & 2026)',
      content: `- **Viết dấu "$=$" thay vì dấu "$\\ge$":** Bị trừ ngay $0,25/0,5$ điểm ở đề Sở Hà Nội 2026!
- **Quên kiểm tra điều kiện nguyên của CẢ HAI biến tại dấu "$=$":** Trong Câu V năm 2026, $\\frac{(x-24)(x-25)}{x} + 49 \\ge 49$ cho dấu "$=$" tại $x = 24$ hoặc $x = 25$, nhưng bắt buộc thế lại $xy = 200$ để **loại $x = 24$** (vì $y = \\frac{25}{3} \\notin \\mathbb{N}^*$) và chỉ giữ $x = 25, y = 8$.
- **Mẹo Casio TABLE:** Nhập hàm mục tiêu vào **TABLE** mất chưa tới $15$ giây để soi ngay điểm rơi nguyên hay lẻ trước khi tách nhân tử!`,
    },
  ],
  examples: [
    {
      id: 'so16-ex1',
      title: 'Ví dụ 1 (Đề chính thức Sở GD&ĐT Hà Nội năm 2025 – Câu V, 0,5 điểm – Tối ưu lợi nhuận)',
      statement: `Một công ty kinh doanh trong lĩnh vực vận tải đang vận hành một đội gồm $35$ xe chở hàng cùng loại, với lợi nhuận trung bình của mỗi xe là $1$ triệu đồng một ngày. Để mở rộng mô hình kinh doanh, công ty dự định bổ sung một số xe chở hàng cùng loại với xe đang vận hành. Qua khảo sát thị trường, kết quả cho thấy: cứ bổ sung thêm một xe chở hàng cùng loại vào hoạt động thì lợi nhuận trung bình của mỗi xe trong cả đội lại giảm đi $20$ nghìn đồng một ngày. Hỏi công ty nên bổ sung bao nhiêu xe để lợi nhuận mỗi ngày của cả đội xe là lớn nhất?`,
      hint: `Quy đổi thống nhất về nghìn đồng ($1$ triệu $= 1000$ nghìn đồng). Lập hàm lợi nhuận $P(x) = (35+x)(1000-20x) = -20x^2 + 300x + 35000$. Đỉnh ở $x = 7,5 \\notin \\mathbb{N}^*$ nên tách thành $-20(x - 7)(x - 8) + 36120$.`,
      solution: `- Đổi $1$ triệu đồng $= 1000$ nghìn đồng.
- Gọi số xe công ty bổ sung là $x$ (xe; điều kiện: $x \\in \\mathbb{N}^*$ và $1000 - 20x > 0 \\iff 1 \\le x < 50$).
- Số xe sau khi bổ sung là $35 + x$ (xe), lợi nhuận trung bình mỗi xe là $1000 - 20x$ (nghìn đồng/ngày).
- Tổng lợi nhuận mỗi ngày của cả đội xe là:
$$P(x) = (35 + x)(1000 - 20x) = -20x^2 + 300x + 35000 = -20(x^2 - 15x + 56) + 36120$$
$$= -20(x - 7)(x - 8) + 36120 \\text{ (nghìn đồng)}.$$
- Vì $x \\in \\mathbb{N}^*$ nên $x - 7$ và $x - 8$ là hai số nguyên liên tiếp, suy ra $(x - 7)(x - 8) \\ge 0$, do đó:
$$P(x) \\le 36120.$$
- Dấu "$=$" xảy ra khi và chỉ khi $(x - 7)(x - 8) = 0 \\iff x = 7$ hoặc $x = 8$ (đều thỏa mãn điều kiện).
- **Kết luận:** Công ty nên bổ sung **$7$ xe hoặc $8$ xe** để lợi nhuận mỗi ngày của cả đội xe đạt lớn nhất ($36,12$ triệu đồng).`,
      whyBox: [
        {
          step: 'Làm sao biết tách $-20x^2 + 300x + 35000$ thành $-20(x-7)(x-8) + 36120$?',
          reason: 'Trên nháp, tính đỉnh parabol $x_0 = -\\frac{b}{2a} = -\\frac{300}{2(-20)} = 7,5$. Vì $x$ là số xe nguyên nên chọn ngay 2 số nguyên kẹp hai bên là $7$ và $8$, rồi lấy $(x-7)(x-8) = x^2 - 15x + 56$ để tách phần dư $36120$!',
        },
      ],
    },
    {
      id: 'so16-ex2',
      title: 'Ví dụ 2 (Đề chính thức Sở GD&ĐT Hà Nội năm 2026 – Câu V, 0,5 điểm – Tối ưu chi phí với ràng buộc ≥)',
      statement: `Một công ty dự định thuê một kho xưởng và điều động một số công nhân để hoàn thành đơn hàng $1000$ sản phẩm. Chi phí thuê kho xưởng được tính theo ngày với giá $3$ triệu đồng một ngày. Biết một ngày mỗi công nhân làm được $5$ sản phẩm và công ty dự định thưởng mỗi công nhân $1$ triệu đồng sau khi đơn hàng được hoàn thành. Công ty muốn tổng chi phí thuê kho xưởng và thưởng công nhân khi hoàn thành đơn hàng là nhỏ nhất. Hỏi công ty nên điều động bao nhiêu công nhân và thuê kho xưởng trong bao nhiêu ngày?`,
      hint: `Đặt $x, y \\in \\mathbb{N}^*$. Ràng buộc hoàn thành đơn hàng là $5xy \\ge 1000 \\iff y \\ge \\frac{200}{x}$. Đánh giá $S = x + 3y \\ge x + \\frac{600}{x} = \\frac{(x-24)(x-25)}{x} + 49 \\ge 49$, rồi xét dấu "$=$" loại $x = 24$.`,
      solution: `- Gọi số công nhân cần điều động là $x$ (người; $x \\in \\mathbb{N}^*$) và số ngày thuê kho xưởng là $y$ (ngày; $y \\in \\mathbb{N}^*$).
- Để hoàn thành đơn hàng $1000$ sản phẩm, tổng số sản phẩm làm ra trong $y$ ngày phải đạt ít nhất $1000$ sản phẩm:
$$5xy \\ge 1000 \\iff xy \\ge 200 \\iff y \\ge \\frac{200}{x}.$$
- Tổng chi phí thuê kho xưởng và thưởng công nhân là $S = x + 3y$ (triệu đồng). Từ $y \\ge \\frac{200}{x}$, ta suy ra:
$$S = x + 3y \\ge x + \\frac{600}{x} = \\frac{x^2 - 49x + 600}{x} + 49 = \\frac{(x - 24)(x - 25)}{x} + 49.$$
- Vì $x \\in \\mathbb{N}^*$ nên $x - 24$ và $x - 25$ là hai số nguyên liên tiếp, suy ra $(x - 24)(x - 25) \\ge 0$ và $x > 0$, do đó $S \\ge 49$.
- Dấu "$=$" xảy ra khi và chỉ khi $(x - 24)(x - 25) = 0$ và $5xy = 1000$, tức $x \\in \\{24; 25\\}$ và $xy = 200$:
  - Với $x = 24 \\implies y = \\frac{200}{24} = \\frac{25}{3} \\notin \\mathbb{N}^*$ (**loại**).
  - Với $x = 25 \\implies y = \\frac{200}{25} = 8 \\in \\mathbb{N}^*$ (**thỏa mãn**).
- **Kết luận:** Công ty nên điều động **$25$ công nhân** và thuê kho xưởng trong **$8$ ngày** để tổng chi phí nhỏ nhất (bằng $49$ triệu đồng).`,
      whyBox: [
        {
          step: 'Tại sao nghĩ ra tách $x + \\frac{600}{x}$ thành $\\frac{(x-24)(x-25)}{x} + 49$?',
          reason: 'Thử AM-GM trên nháp: $x + \\frac{600}{x} \\ge 2\\sqrt{600} \\approx 48,99$, dấu bằng tại $x = \\sqrt{600} \\approx 24,49$. Hai số nguyên kẹp hai bên là $24$ và $25$, mà $24 \\cdot 25 = 600$ và $24 + 25 = 49$! Nên lấy $S - 49$ sẽ tách ngay ra tử $(x-24)(x-25)$. Dùng Casio `TABLE` quét `f(x) = x + 600/x` với `Step = 1` cũng thấy ngay đáy là `49`!',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'so16-bt1',
      title: 'Bài 1 (Tối ưu giá vé)',
      source: 'Biến thể Câu V Sở HN',
      statement: `Một rạp chiếu phim bán giá vé $80$ nghìn đồng thì có trung bình $200$ khách mỗi suất. Nếu cứ tăng giá vé thêm $5$ nghìn đồng thì giảm đi $10$ khách mỗi suất. Hỏi rạp nên tăng giá vé thêm bao nhiêu lần (mỗi lần $5$ nghìn đồng, số lần là số nguyên dương) để doanh thu lớn nhất?`,
      hints: [
        'Gợi ý 1 (Hướng mở): Gọi số lần tăng giá vé là $x$ ($x \\in \\mathbb{N}^*,\\; x < 20$). Doanh thu là $R(x) = (80 + 5x)(200 - 10x)$.',
        'Gợi ý 2 (Nút thắt): Khai triển $R(x) = -50x^2 + 200x + 16000 = -50(x - 2)^2 + 16200$. Đỉnh $x = 2 \\in \\mathbb{N}^*$ nên đạt tại $x = 2$.',
      ],
      solution: `- Gọi số lần tăng giá vé là $x$ ($x \\in \\mathbb{N}^*,\\; 1 \\le x < 20$).
- Giá vé mới là $80 + 5x$ (nghìn đồng), số khách là $200 - 10x$ (khách).
- Doanh thu: $R(x) = (80 + 5x)(200 - 10x) = -50x^2 + 200x + 16000 = -50(x - 2)^2 + 16200 \\le 16200$.
- Dấu "$=$" khi $x = 2$ (TMĐK). Vậy nên tăng $2$ lần (tăng $10$ nghìn đồng, giá vé mới $90$ nghìn đồng).`,
    },
    {
      id: 'so16-bt2',
      title: 'Bài 2 (Tối ưu biến nguyên có tách nhân tử)',
      source: 'Ôn thi Câu V Sở Hà Nội',
      statement: `Một nhà vườn có $40$ cây bưởi, mỗi cây cho trung bình $60$ quả/vụ. Nếu trồng thêm mỗi $1$ cây trên cùng mảnh đất thì sản lượng trung bình của mỗi cây giảm đi $1$ quả. Hỏi nhà vườn nên trồng thêm bao nhiêu cây để tổng số quả thu hoạch là lớn nhất?`,
      hints: [
        'Gợi ý 1 (Hướng mở): Gọi số cây trồng thêm là $x$ ($x \\in \\mathbb{N}^*,\\; x < 60$). Tổng số quả là $Q(x) = (40 + x)(60 - x) = -x^2 + 20x + 2400$.',
        'Gợi ý 2 (Nút thắt): Đỉnh parabol là $x_0 = 10 \\in \\mathbb{N}^*$, tách $Q(x) = -(x - 10)^2 + 2500 \\le 2500$.',
      ],
      solution: `- Gọi số cây trồng thêm là $x$ ($x \\in \\mathbb{N}^*,\\; 1 \\le x < 60$).
- Tổng số quả: $Q(x) = (40 + x)(60 - x) = -x^2 + 20x + 2400 = -(x - 10)^2 + 2500 \\le 2500$.
- Dấu "$=$" khi $x = 10$ (TMĐK). Vậy nên trồng thêm $10$ cây để tổng sản lượng lớn nhất ($2500$ quả).`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Tối ưu biến nguyên (Câu V)', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Nhân tử nguyên liên tiếp', level: 1, x: 50, y: 140 },
      { id: 'n2', label: 'Ràng buộc bất đẳng thức ≥', level: 1, x: 270, y: 140 },
      { id: 'n3', label: 'Soi điểm rơi Casio TABLE', level: 1, x: 500, y: 140 },
      { id: 'n1-1', label: '(x−k)(x−k−1) ≥ 0 với ∀x ∈ ℤ', level: 2, x: 15, y: 260 },
      { id: 'n2-1', label: '5xy ≥ 1000 & kiểm tra y ∈ ℕ*', level: 2, x: 255, y: 260 },
      { id: 'n3-1', label: 'Quét Step = 1 thấy ngay đáy 49', level: 2, x: 485, y: 260 },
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
