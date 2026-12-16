export default {
  id: 'ds-8a',
  title: 'Kỹ thuật Hạ bậc đa thức (UCT / Tiếp tuyến sơ cấp)',
  part: 3,
  subject: 'Đại số & BĐT',
  level: 'Phân loại 8–10',
  examWeight: '1.0 – 1.5 điểm (Câu 4 Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  labId: 'uct-tangent',
  labPrompt: 'Quan sát đồ thị tiếp xúc tại điểm rơi $(1; 3)$: đường xanh $2x^4 + 1$ nằm hẳn dưới đường cam $x^{14} - x^6 + 3$ và chạm khít tại $x = 1$.',
  summary30s: {
    examTarget: 'Câu phân loại (Câu 4) Vòng 1 / Vòng 2 Chuyên KHTN (1.0 – 1.5 điểm)',
    coreIdea: 'Khi gặp tổng các biểu thức 1 biến tách rời $\\sum f(x_i)$ với bậc quá cao hoặc phân thức phức tạp, hạ bậc bằng bất đẳng thức tiếp xúc $f(x) \\ge k x^m + n$ sao cho hiệu $f(x) - (kx^m+n)$ chứa nhân tử bình phương $(x - x_0)^2$.',
  },
  symbolGlossary: [
    {
      symbol: 'Phương pháp UCT (Hệ số bất định)',
      meaning: 'Tìm $k, n$ sao cho biểu thức bậc thấp $P(x) = kx^m + n$ chạm khít $f(x)$ tại điểm rơi $x_0$ và không cắt xuyên qua $f(x)$ trên miền xét.',
      example: '$x^3 + 2 \\ge 3x$ với mọi $x > 0$ vì $x^3 - 3x + 2 = (x - 1)^2(x + 2) \\ge 0$.',
    },
    {
      symbol: 'Nhân tử kép $(x - x_0)^2$',
      meaning: 'Khi hiệu $f(x) - P(x)$ có nhân tử $(x - x_0)^2 \\ge 0$, hai đồ thị chỉ tiếp xúc chứ không đổi dấu khi đi qua điểm rơi $x_0$.',
      example: '$a^{14} - a^6 + 3 - (2a^4 + 1) = (a^2 - 1)^2(a^2 + 1)(a^8 + a^6 + 2a^4 + 2a^2 + 2) \\ge 0$.',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Hạ bậc $x^3 + 2 \\ge 3x$ tại $x_0 = 1$',
    statement: 'Cho $a, b, c > 0$ thỏa mãn $a + b + c = 3$. Chứng minh $a^3 + b^3 + c^3 \\ge 3$ bằng kỹ thuật tiếp xúc.',
    steps: [
      'Dự đoán điểm rơi $a = b = c = 1$. Tại $a = 1$, $a^3 = 1$, muốn chặn dưới bởi đường thẳng $ka + m$ đi qua $(1; 1)$ và tiếp xúc tại $a = 1$ (chọn $k = 3,\\; m = -2$).',
      'Xét hiệu $a^3 - (3a - 2) = a^3 - 3a + 2 = (a - 1)^2(a + 2) \\ge 0$ với mọi $a > 0$.',
      'Suy ra $a^3 \\ge 3a - 2$. Làm tương tự cho $b, c$ rồi cộng lại:',
      '$a^3 + b^3 + c^3 \\ge 3(a + b + c) - 6 = 3 \\cdot 3 - 6 = 3$ (dấu bằng tại $a = b = c = 1$).',
    ],
  },
  mustProveBox: [
    'Tuyệt đối KHÔNG viết đạo hàm $f\'(x_0) = k$ vào bài thi vào 10. Chỉ dùng ở giấy nháp để dò nhanh hệ số $k, m$; trong bài làm chính thức phải viết phép phân tích nhân tử $(x - x_0)^2(\\dots) \\ge 0$ hoặc $(x^2 - 1)^2(\\dots) \\ge 0$.',
    'Phải kiểm tra bất đẳng thức tiếp xúc $f(x) \\ge kx^m + n$ đúng trên TOÀN BỘ miền giá trị của biến (ví dụ $0 < a < \\sqrt{3} < 2$ khi có $a^2+b^2+c^2 = 3$).',
  ],
  mistakeCompare: [
    {
      wrong: 'Viết trong bài thi: "Ta có $f\'(1) = 3$ nên tiếp tuyến tại $x=1$ là $y = 3x - 2$".',
      right: 'Viết thẳng biến đổi tương đương THCS: $x^3 - 3x + 2 = (x - 1)^2(x + 2) \\ge 0$ với mọi $x > 0$.',
    },
    {
      wrong: 'Chọn đại bất đẳng thức $f(x) \\ge kx + m$ chỉ đi qua $(x_0; f(x_0))$ nhưng không có nhân tử kép $(x - x_0)^2$, dẫn đến sai chiều khi $x < x_0$ hoặc $x > x_0$.',
      right: 'Kiểm tra hệ số của $(x - x_0)$ trong phép chia đa thức phải bằng $0$ để chắc chắn tách được $(x - x_0)^2$.',
    },
  ],
  callouts: [
    {
      type: 'intuition',
      title: '1. Trực giác cốt lõi: Mặt phẳng chạm khít đáy cầu',
      content:
        'Gặp biểu thức bậc quá cao như $x^{14} - x^6 + 3$ hay phân thức phức tạp $\\frac{1}{2 - x}$, không thể dùng thẳng AM-GM. Ý tưởng của UCT là thay biểu thức gồ ghề đó bằng một đa thức bậc thấp $P(x)$ **chạm khít** tại điểm rơi $x_0$ và nằm hẳn về một phía trên toàn miền xét.',
    },
    {
      type: 'theorem',
      title: '2. Cách tìm hệ số $k, m$ thuần THCS (Không cần đạo hàm)',
      content:
        '- **Bước 1:** Đoán điểm rơi $x_0$ (thường $x_0 = 1$). Giá trị tại $x_0$ là $y_0 = f(x_0)$, nên đường tiếp xúc bậc $m$ có dạng $P(x) = k(x^m - x_0^m) + y_0$.\n' +
        '- **Bước 2:** Xét hiệu $f(x) - P(x)$: chắc chắn đã có nhân tử $(x - x_0)$. Chia cho $(x - x_0)$ rồi thay tiếp $x = x_0$ vào thương và cho bằng $0$ để giải ra $k$ — lúc này hiệu tự động có nhân tử kép $(x - x_0)^2$!\n' +
        '- **Bước 3:** Kiểm tra phần còn lại luôn $\\ge 0$ trên miền ràng buộc của đề bài.',
    },
  ],
  examples: [
    {
      id: 'ds8a-ex1',
      title: 'Ví dụ 1 (Hạ bậc phân thức theo $a^2$ với điều kiện $a^2 + b^2 + c^2 = 3$)',
      statement: `Cho $a, b, c > 0$ thỏa mãn $a^2 + b^2 + c^2 = 3$. Chứng minh rằng:
$$\\frac{1}{2 - a} + \\frac{1}{2 - b} + \\frac{1}{2 - c} \\ge 3$$`,
      hint: 'Vì $a^2 + b^2 + c^2 = 3 \\implies 0 < a < \\sqrt{3} < 2$. Hãy chứng minh bất đẳng thức tiếp xúc $\\frac{1}{2 - a} \\ge \\frac{a^2 + 1}{2}$ bằng xét hiệu.',
      solution: `- **Bước 1 (Kiểm tra miền giá trị của biến):**
  Vì $a, b, c > 0$ và $a^2 + b^2 + c^2 = 3$ nên $0 < a < \\sqrt{3} < 2$, suy ra $2 - a > 0$. Tương tự $2 - b > 0,\\; 2 - c > 0$.
- **Bước 2 (Chứng minh bất đẳng thức tiếp xúc tại $a = 1$):**
  Ta chứng minh $\\frac{1}{2 - a} \\ge \\frac{a^2 + 1}{2}$ với mọi $a \\in (0; 2)$. Thật vậy, xét hiệu:
  $$\\frac{1}{2 - a} - \\frac{a^2 + 1}{2} = \\frac{2 - (2 - a)(a^2 + 1)}{2(2 - a)} = \\frac{a^3 - 2a^2 + a}{2(2 - a)} = \\frac{a(a - 1)^2}{2(2 - a)} \\ge 0$$
  (đúng vì $a > 0$, $(a - 1)^2 \\ge 0$ và $2 - a > 0$).
- **Bước 3 (Cộng vế theo vế):**
  Thiết lập tương tự cho $b, c$ rồi cộng lại:
  $$\\frac{1}{2 - a} + \\frac{1}{2 - b} + \\frac{1}{2 - c} \\ge \\frac{a^2 + 1}{2} + \\frac{b^2 + 1}{2} + \\frac{c^2 + 1}{2} = \\frac{(a^2 + b^2 + c^2) + 3}{2} = \\frac{3 + 3}{2} = 3$$
  Dấu bằng xảy ra khi và chỉ khi $a = b = c = 1$.`,
      whyBox:
        'Làm sao tìm ra đa thức $\\frac{a^2 + 1}{2}$ mà không cần nhớ vẹt? Ta cần đánh giá $\\frac{1}{2 - a} \\ge k(a^2 - 1) + 1$ (vì tại $a = 1$, vế trái bằng $1$, và ta muốn xuất hiện $a^2$ để dùng giả thiết $a^2+b^2+c^2=3$). Lấy hiệu $\\frac{1}{2-a} - [k(a^2-1)+1]$ quy đồng tử số: $1 - (2-a)(ka^2 + 1 - k) = (a-1)[k a^2 + (1-k)a + \\dots]$. Thay $a = 1$ vào phần ngoặc sau nhân tử $(a-1)$ rồi cho bằng $0$ sẽ giải ra ngay $k = \\frac{1}{2}$!',
    },
    {
      id: 'ds8a-ex2',
      title: 'Ví dụ 2 (KHTN 2023 Vòng 2 — Phần hạ bậc tử số $a^{14} - a^6 + 3 \\ge 2a^4 + 1$)',
      statement: `Với mọi $a > 0$, chứng minh rằng $a^{14} - a^6 + 3 \\ge 2a^4 + 1$.`,
      hint: 'Chuyển vế và phân tích thành nhân tử chứa $(a^2 - 1)^2$.',
      solution: `- Xét hiệu:
  $$a^{14} - a^6 + 3 - (2a^4 + 1) = a^{14} - a^6 - 2a^4 + 2$$
- Nhóm các hạng tử để xuất hiện nhân tử chung $(a^2 - 1)$:
  $$= (a^{14} - a^6) - 2(a^4 - 1) = a^6(a^8 - 1) - 2(a^2 - 1)(a^2 + 1)$$
  $$= (a^2 - 1)(a^2 + 1)\\big[a^6(a^4 + 1) - 2\\big] = (a^2 - 1)(a^2 + 1)(a^{10} + a^6 - 2)$$
- Tiếp tục tách $a^{10} + a^6 - 2 = (a^{10} - 1) + (a^6 - 1)$, cả hai đều chia hết cho $(a^2 - 1)$:
  $$a^{10} + a^6 - 2 = (a^2 - 1)(a^8 + a^6 + 2a^4 + 2a^2 + 2)$$
- Vậy:
  $$a^{14} - a^6 + 3 - (2a^4 + 1) = (a^2 - 1)^2(a^2 + 1)(a^8 + a^6 + 2a^4 + 2a^2 + 2) \\ge 0$$
  (đúng với mọi $a > 0$). Dấu bằng xảy ra khi $a = 1$.`,
      whyBox:
        'Tại sao trong đề KHTN 2023 lại hạ bậc $a^{14} - a^6 + 3$ xuống đúng $2a^4 + 1$? Đặt $t = a^2$ ($t > 0$, điểm rơi $t = 1$), biểu thức thành $t^7 - t^3 + 3$. Để chuẩn bị cho bước Cauchy-Schwarz tầng tiếp theo tạo bình phương $(2t + 1)^2$, ta muốn hạ xuống bậc 2 theo $t$ (tức $a^4$)! Chọn dạng $kt^2 + (3 - k)$: đặt $t^7 - t^3 + 3 - kt^2 - (3-k) = t^7 - t^3 - kt^2 + k$ có nhân tử $(t - 1)$: tách $t^3(t^4 - 1) - k(t^2 - 1) = (t-1)[t^3(t^3+t^2+t+1) - k(t+1)]$. Thay $t = 1$ vào ngoặc vuông cho $1 \\cdot 4 - 2k = 0 \\implies k = 2$!',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh: Kỹ thuật Hạ bậc UCT',
    questions: [
      {
        id: 'ds8a-q1',
        prompt: 'Để chứng minh $x^4 + 3 \\ge kx + m$ với mọi $x > 0$ và đạt dấu bằng tại $x = 1$, cặp $(k; m)$ đúng là:',
        options: ['$(4; 0)$', '$(3; 1)$', '$(2; 2)$', '$(1; 3)$'],
        correctIndex: 0,
        explanation: '$x^4 - 4x + 3 = (x - 1)^2(x^2 + 2x + 3) \\ge 0$, dấu bằng tại $x = 1$.',
      },
      {
        id: 'ds8a-q2',
        prompt: 'Vì sao khi hạ bậc tại $x_0 = 1$, hiệu $f(x) - P(x)$ bắt buộc phải chứa nhân tử $(x - 1)^2$ (mũ chẵn) chứ không thể chỉ là $(x - 1)$?',
        options: [
          'Để dễ rút gọn mẫu số',
          'Vì nếu chỉ chứa $(x - 1)$ bậc 1 thì hiệu sẽ đổi dấu khi $x$ đi qua $1$, làm bất đẳng thức sai ở một phía',
          'Vì đề bài yêu cầu bậc chẵn',
          'Để áp dụng được định lý Viète',
        ],
        correctIndex: 1,
        explanation: 'Nhân tử $(x - 1)^2 \\ge 0$ giữ nguyên dấu không âm ở cả hai phía $x < 1$ và $x > 1$.',
      },
      {
        id: 'ds8a-q3',
        prompt: 'Trong bài thi vào 10 THCS, sau khi nháp tìm được hệ số tiếp tuyến $k, m$, ta trình bày vào bài thi như thế nào?',
        options: [
          'Viết công thức đạo hàm $f\'(x_0) = k$',
          'Xét hiệu $f(x) - (kx+m)$ rồi phân tích thành $(x - x_0)^2(\\dots) \\ge 0$',
          'Vẽ đồ thị minh họa rồi kết luận',
          'Thử 3 giá trị xung quanh $x_0$',
        ],
        correctIndex: 1,
        explanation: 'Bài thi THCS không được dùng đạo hàm; phải trình bày bằng phân tích nhân tử $(x - x_0)^2(\\dots) \\ge 0$.',
      },
    ],
  },
  exercises: [
    {
      id: 'ds8a-bt1',
      title: 'Bài 1 (Hạ bậc đa thức với điều kiện tổng)',
      source: 'Đề luyện thi Chuyên KHTN',
      statement: `Cho $a, b, c > 0$ thỏa mãn $a + b + c = 3$. Chứng minh rằng:
$$a^4 + b^4 + c^4 + 3(a + b + c) \\ge 12$$`,
      hints: [
        'Tách vế trái theo từng biến: $(a^4 + 3a) + (b^4 + 3b) + (c^4 + 3c)$ hoặc đánh giá $a^4 \\ge 4a - 3$.',
        'Chứng minh $a^4 - 4a + 3 = (a - 1)^2(a^2 + 2a + 3) \\ge 0$ rồi cộng vế theo vế.',
      ],
      solution: `**Bước 1:** Với mọi $a > 0$, xét hiệu:
$$a^4 - 4a + 3 = (a - 1)(a^3 + a^2 + a - 3) = (a - 1)^2(a^2 + 2a + 3) \\ge 0$$
Suy ra $a^4 \\ge 4a - 3$.

**Bước 2:** Tương tự ta có $b^4 \\ge 4b - 3$ và $c^4 \\ge 4c - 3$. Cộng vế theo vế:
$$a^4 + b^4 + c^4 + 3(a + b + c) \\ge 7(a + b + c) - 9 = 7 \\cdot 3 - 9 = 12$$
Dấu bằng xảy ra khi và chỉ khi $a = b = c = 1$.`,
    },
    {
      id: 'ds8a-bt2',
      title: 'Bài 2 (Hạ bậc phân thức với điều kiện $a + b + c = 3$)',
      source: 'Đề ôn tập Phân loại Vòng 2 KHTN',
      statement: `Cho $a, b, c > 0$ thỏa mãn $a + b + c = 3$. Chứng minh rằng:
$$\\frac{a}{a^2 + 1} + \\frac{b}{b^2 + 1} + \\frac{c}{c^2 + 1} \\le \\frac{3}{2}$$`,
      hints: [
        'Xét $\\frac{a}{a^2 + 1}$: tại điểm rơi $a = 1$ có giá trị $\\frac{1}{2}$, thử chứng minh $\\frac{a}{a^2 + 1} \\le \\frac{1}{2}$ hoặc tách theo tiếp tuyến bậc nhất.',
        'Với ý đầu, $\\frac{1}{2} - \\frac{a}{a^2+1} = \\frac{(a-1)^2}{2(a^2+1)} \\ge 0$; còn với $\\frac{1}{a^2+1}$, dùng $1 - \\frac{a^2}{a^2+1} \\ge 1 - \\frac{a}{2}$.',
      ],
      solution: `**Bước 1:** Với mọi $a > 0$, xét hiệu:
$$\\frac{1}{2} - \\frac{a}{a^2 + 1} = \\frac{a^2 - 2a + 1}{2(a^2 + 1)} = \\frac{(a - 1)^2}{2(a^2 + 1)} \\ge 0 \\implies \\frac{a}{a^2 + 1} \\le \\frac{1}{2}$$

**Bước 2:** Làm tương tự cho $b, c$ rồi cộng theo vế:
$$\\frac{a}{a^2 + 1} + \\frac{b}{b^2 + 1} + \\frac{c}{c^2 + 1} \\le \\frac{1}{2} + \\frac{1}{2} + \\frac{1}{2} = \\frac{3}{2}$$
Dấu bằng xảy ra khi $a = b = c = 1$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Kỹ thuật Hạ bậc (UCT)', level: 0, x: 280, y: 20 },
      { id: 'n1', label: 'Nháp tìm k, m', level: 1, x: 100, y: 140 },
      { id: 'n2', label: 'Trình bày THCS', level: 1, x: 460, y: 140 },
      { id: 'n1-1', label: 'Ép thương chia (x - x₀) bằng 0 tại x₀', level: 2, x: 60, y: 260 },
      { id: 'n2-1', label: 'Phân tích (x - x₀)²(...) ≥ 0 trên miền xét', level: 2, x: 460, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'n1', target: 'n1-1' },
      { id: 'e4', source: 'n2', target: 'n2-1' },
    ],
  },
};
