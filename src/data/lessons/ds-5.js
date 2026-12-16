export default {
  id: 'ds-5',
  title: 'Kỹ thuật AM-GM ngược dấu',
  part: 3,
  subject: 'Đại số & BĐT',
  level: 'Nâng cao',
  examWeight: '1.0 – 1.5 điểm (Câu 2.2 Vòng 1 & Vòng 2)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  labId: 'reverse-amgm',
  labPrompt: 'Thay đổi giá trị $a, b$ để quan sát vì sao đánh giá thẳng mẫu $a^2+b^2 \\ge 2ab$ làm ngược chiều $\\le$, còn tách thành $a - \\frac{ab^2}{a^2+b^2}$ lại xoay đúng chiều $\\ge$.',
  summary30s: {
    examTarget: 'Câu 2.2 Vòng 1 hoặc Vòng 2 Chuyên KHTN (1.0 – 1.5 điểm)',
    coreIdea: 'Mẫu số đứng dưới làm bất đẳng thức đổi chiều $\\implies$ tách phân thức thành $A - \\frac{\\text{dương}}{\\text{mẫu}}$ để biến dấu cộng thành dấu trừ, rồi đánh giá mẫu tăng lên bằng AM-GM.',
  },
  symbolGlossary: [
    {
      symbol: 'AM-GM ngược dấu',
      meaning: 'Kỹ thuật chia tử cho mẫu (hoặc thêm bớt) để đưa dấu trừ ra trước phân thức chứa mẫu cần đánh giá, nhờ đó bất đẳng thức $\\le$ ở phân thức đổi chiều thành $\\ge$.',
      example: '$\\frac{x}{x + y} = 1 - \\frac{y}{x + y}$ hoặc $\\frac{a^3}{a^2 + b^2} = a - \\frac{ab^2}{a^2 + b^2}$.',
    },
    {
      symbol: 'Chiều bất đẳng thức',
      meaning: 'Nếu $M \\ge N > 0$ thì $\\frac{1}{M} \\le \\frac{1}{N}$ (đảo chiều), nhưng $-\\frac{1}{M} \\ge -\\frac{1}{N}$ (đổi chiều lần nữa về đúng $\\ge$).',
      example: '$a^2 + b^2 \\ge 2ab > 0 \\implies \\frac{ab^2}{a^2+b^2} \\le \\frac{ab^2}{2ab} = \\frac{b}{2} \\implies -\\frac{ab^2}{a^2+b^2} \\ge -\\frac{b}{2}$.',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Tách $\\frac{x}{x+y} = 1 - \\frac{y}{x+y}$',
    statement: 'Cho $a, b > 0$ thỏa mãn $a + b = 2$. Chứng minh $\\frac{a}{1 + b^2} + \\frac{b}{1 + a^2} \\ge 1$.',
    steps: [
      'Xét $\\frac{a}{1 + b^2}$: nếu đánh giá $1 + b^2 \\ge 2b$ trực tiếp thì bị chiều $\\le$, nên ta tách $a = a(1+b^2) - ab^2$:',
      '$\\frac{a}{1 + b^2} = a - \\frac{ab^2}{1 + b^2}$.',
      'Bây giờ dùng AM-GM dưới mẫu: $1 + b^2 \\ge 2b > 0 \\implies \\frac{ab^2}{1 + b^2} \\le \\frac{ab^2}{2b} = \\frac{ab}{2}$.',
      'Do có dấu trừ phía trước nên $\\frac{a}{1 + b^2} \\ge a - \\frac{ab}{2}$. Cộng hai bất đẳng thức: $VT \\ge (a+b) - ab \\ge 2 - \\frac{(a+b)^2}{4} = 1$.',
    ],
  },
  mustProveBox: [
    'Trước khi rút gọn $\\frac{ab^2}{2ab} = \\frac{b}{2}$ hoặc $\\frac{ab^2}{2b} = \\frac{ab}{2}$, phải ghi rõ điều kiện dương $a, b > 0$ để mẫu khác $0$ và không làm đảo chiều sai.',
    'Phải chỉ rõ dấu bằng xảy ra tại $a = b = c$ (hoặc giá trị cụ thể thỏa mãn giả thiết).',
  ],
  mistakeCompare: [
    {
      wrong: 'Đánh giá thẳng $\\frac{a^3}{a^2 + b^2} \\ge \\frac{a^3}{2ab} = \\frac{a^2}{2b}$ (ngược hoàn toàn chiều BĐT vì $a^2+b^2 \\ge 2ab$ thì phân số phải $\\le$).',
      right: 'Tách $\\frac{a^3}{a^2 + b^2} = a - \\frac{ab^2}{a^2 + b^2}$, đánh giá $\\frac{ab^2}{a^2 + b^2} \\le \\frac{b}{2}$, suy ra $-\\frac{ab^2}{a^2+b^2} \\ge -\\frac{b}{2}$.',
    },
    {
      wrong: 'Quên kiểm tra phần còn lại sau khi cộng 3 vế: ví dụ ra $(a+b+c) - \\frac{ab+bc+ca}{2}$ nhưng chưa đánh giá tiếp $ab+bc+ca \\le \\frac{(a+b+c)^2}{3}$.',
      right: 'Tính tiếp phần trừ đi bằng BĐT cùng chiều (như $ab+bc+ca \\le \\frac{(a+b+c)^2}{3} \\implies -\\frac{ab+bc+ca}{2} \\ge -\\frac{(a+b+c)^2}{6}$).',
    },
  ],
  visual: {
    type: 'reverse-amgm',
    title: 'So sánh đánh giá thẳng vs AM-GM ngược dấu',
    subtitle: 'Thay đổi a, b để thấy vì sao tách a - ab²/(a²+b²) lại xoay đúng chiều ≥',
  },
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào công thức',
      content: `- Giả sử bạn cần chứng minh phân số $\\frac{a^3}{a^2 + b^2}$ **lớn hơn hoặc bằng** ($\\ge$) một biểu thức đẹp. Nếu bạn dùng thẳng AM-GM cho mẫu $a^2 + b^2 \\ge 2ab$, thì phân số lại bị **nhỏ hơn hoặc bằng** ($\\le \\frac{a^3}{2ab}$) — ngược mất chiều cần chứng minh!
- Mẹo rất hay là **tách ra rồi trừ đi**: $\\frac{a^3}{a^2 + b^2} = a - \\frac{ab^2}{a^2 + b^2}$. Lúc này phân số bị mang dấu **trừ** ở đằng trước, nên khi đánh giá mẫu $a^2 + b^2 \\ge 2ab$, dấu $\\le$ bị dấu trừ đảo ngược lại thành dấu $\\ge$ đúng như ý muốn!`,
    },
    {
      type: 'theorem',
      title: 'Công thức AM-GM ngược dấu chuẩn',
      content: `- **Dạng bậc 3 trên bậc 2:** Với $a, b > 0$:
$$\\frac{a^3}{a^2 + b^2} = a - \\frac{ab^2}{a^2 + b^2} \\ge a - \\frac{ab^2}{2ab} = a - \\frac{b}{2}$$
- **Dạng tổng quát khi có hằng số hoặc tổng bậc $2$:**
$$\\frac{a}{1 + b^2} = a - \\frac{ab^2}{1 + b^2} \\ge a - \\frac{ab^2}{2b} = a - \\frac{ab}{2}$$`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy phân thức cần chứng minh $\\ge$ (tìm GTNN) mà mẫu thức là tổng bình phương $a^2 + b^2$ hoặc $1 + b^2$:** Chia tử cho mẫu (hoặc thêm bớt để rút gọn phần nguyên), biến phân thức thành $A - \\text{(phân thức dương)}$ rồi dùng AM-GM ở mẫu thức mới.`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Đánh giá mẫu mà quên xét dấu trừ phía trước:** Phải kiểm tra cẩn thận xem sau khi đổi dấu $\\le$ thành $\\ge$ có giữ đúng chiều của bài toán không.
- **Quên kiểm tra dấu bằng:** Với $\\frac{a^3}{a^2+b^2} \\ge a - \\frac{b}{2}$, dấu bằng xảy ra khi $a = b$. Cộng 3 vế lại thì dấu bằng xảy ra khi $a = b = c$.`,
    },
  ],
  examples: [
    {
      id: 'ds5-ex1',
      title: 'Ví dụ (Đề kiểm tra KHTN 2024 Vòng 2 – Đợt 1)',
      statement: `Với $a, b, c > 0$ thỏa mãn $a + b + c = 1$, tìm giá trị nhỏ nhất của:
$$M = \\frac{a^3}{a^2 + b^2} + \\frac{b^3}{b^2 + c^2} + \\frac{c^3}{c^2 + a^2}$$`,
      hint: `Dùng kỹ thuật AM-GM ngược dấu tách $\\frac{a^3}{a^2+b^2} = a - \\frac{ab^2}{a^2+b^2}$, rồi dùng $a^2 + b^2 \\ge 2ab$.`,
      solution: `- Với $a, b > 0$, áp dụng bất đẳng thức AM-GM $a^2 + b^2 \\ge 2ab > 0$, ta có:
$$\\frac{a^3}{a^2 + b^2} = a - \\frac{ab^2}{a^2 + b^2} \\ge a - \\frac{ab^2}{2ab} = a - \\frac{b}{2}$$
- Thiết lập tương tự cho hai phân thức còn lại:
$$\\frac{b^3}{b^2 + c^2} \\ge b - \\frac{c}{2}, \\qquad \\frac{c^3}{c^2 + a^2} \\ge c - \\frac{a}{2}$$
- Cộng vế theo vế cả ba bất đẳng thức trên:
$$M \\ge (a + b + c) - \\frac{a + b + c}{2} = \\frac{a + b + c}{2} = \\frac{1}{2}$$
- Dấu bằng xảy ra khi và chỉ khi $a = b = c = \\frac{1}{3}$.
- Vậy giá trị nhỏ nhất của $M$ là $\\frac{1}{2}$, đạt được tại $a = b = c = \\frac{1}{3}$.`,
      whyBox:
        'Tại sao nhìn vào $\\frac{a^3}{a^2 + b^2}$ lại biết phải tách thành $a - \\frac{ab^2}{a^2+b^2}$? Vì bậc tử là $3$, bậc mẫu là $2$: phép chia đa thức $a^3$ cho $a^2 + b^2$ được thương là $a$ và dư là $-ab^2$! Dấu trừ trước dư $-ab^2$ chính là chìa khóa xoay chiều BĐT khi áp dụng $a^2 + b^2 \\ge 2ab$.',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh: AM-GM ngược dấu',
    questions: [
      {
        id: 'ds5-q1',
        prompt: 'Với $a, b > 0$, phép tách đúng của $\\frac{a}{1 + b^2}$ để chuẩn bị đánh giá AM-GM ngược dấu là:',
        options: [
          '$1 - \\frac{b^2}{1 + b^2}$',
          '$a - \\frac{ab^2}{1 + b^2}$',
          '$a + \\frac{ab^2}{1 + b^2}$',
          '$\\frac{a}{2b}$',
        ],
        correctIndex: 1,
        explanation: '$a - \\frac{ab^2}{1+b^2} = \\frac{a(1+b^2) - ab^2}{1+b^2} = \\frac{a}{1+b^2}$.',
      },
      {
        id: 'ds5-q2',
        prompt: 'Sau khi tách $\\frac{a^3}{a^2 + 1} = a - \\frac{a}{a^2 + 1}$ (với $a > 0$), bước đánh giá tiếp theo đúng chiều là:',
        options: [
          '$a^2 + 1 \\ge 2a \\implies \\frac{a}{a^2 + 1} \\le \\frac{1}{2} \\implies \\frac{a^3}{a^2 + 1} \\ge a - \\frac{1}{2}$',
          '$a^2 + 1 \\ge 2a \\implies \\frac{a^3}{a^2 + 1} \\le a - \\frac{1}{2}$',
          '$a^2 + 1 \\ge 2a \\implies \\frac{a}{a^2 + 1} \\ge \\frac{1}{2}$',
          '$a^2 + 1 \\le 2a$',
        ],
        correctIndex: 0,
        explanation: 'Dấu trừ phía trước đảo chiều $\\le \\frac{1}{2}$ thành $\\ge -\\frac{1}{2}$.',
      },
      {
        id: 'ds5-q3',
        prompt: 'Khi cộng 3 bất đẳng thức sau bước AM-GM ngược dấu, thu được $P \\ge 3 - \\frac{ab + bc + ca}{2}$ với $a + b + c = 3$. Bước chốt đúng để ra hằng số là:',
        options: [
          'Dùng $ab + bc + ca \\ge 3$',
          'Dùng $ab + bc + ca \\le \\frac{(a+b+c)^2}{3} = 3 \\implies -\\frac{ab+bc+ca}{2} \\ge -\\frac{3}{2}$',
          'Dùng $ab + bc + ca \\le \\frac{(a+b+c)^2}{4}$',
          'Thay $a = b = c = 1$ ngay vào biểu thức chưa đánh giá',
        ],
        correctIndex: 1,
        explanation: 'Vì phía trước có dấu trừ nên cần chặn TRÊN cho $ab + bc + ca$: $ab+bc+ca \\le \\frac{(a+b+c)^2}{3} = 3$.',
      },
    ],
  },
  exercises: [
    {
      id: 'ds5-bt1',
      title: 'Bài 1 (KHTN 2023 Vòng 1 – Đợt 2)',
      source: 'Đề kiểm tra KHTN 2023 Vòng 1 – Đợt 2',
      statement: `Với các số thực dương $a$ và $b$ thỏa mãn $a + b = 1$, tìm giá trị lớn nhất của biểu thức:
$$P = \\frac{a + 3b}{2a^2 + 2ab + 5b^2} + \\frac{3a + b}{5a^2 + 2ab + 2b^2}$$`,
      hints: [
        'Tách mẫu thức theo bình phương: $2a^2 + 2ab + 5b^2 = (a + 2b)^2 + (a - b)^2 \\ge (a + 2b)^2$ và $5a^2 + 2ab + 2b^2 = (2a + b)^2 + (a - b)^2 \\ge (2a + b)^2$.',
        'Đặt $x = a + 2b > 0,\\; y = 2a + b > 0$ (có $x + y = 3$), biểu diễn tử theo $x, y$ rồi đưa $P$ về tam thức theo $\\frac{1}{t}$ với $t = xy$.',
      ],
      solution: `**Bước 1:** Vì $a, b > 0$ và $(a - b)^2 \\ge 0$, ta có:
$$2a^2 + 2ab + 5b^2 = (a + 2b)^2 + (a - b)^2 \\ge (a + 2b)^2 > 0$$
$$5a^2 + 2ab + 2b^2 = (2a + b)^2 + (a - b)^2 \\ge (2a + b)^2 > 0$$
Do $a + 3b > 0$ và $3a + b > 0$ nên:
$$P \\le \\frac{a + 3b}{(a + 2b)^2} + \\frac{3a + b}{(2a + b)^2}$$

**Bước 2:** Đặt $x = a + 2b > 0$ và $y = 2a + b > 0$. Vì $a + b = 1$ nên:
- $x + y = 3(a + b) = 3$.
- $2x - 1 = 2(a + 2b) - (a + b) = a + 3b$.
- $2y - 1 = 2(2a + b) - (a + b) = 3a + b$.

Thay vào đánh giá trên với $t = xy > 0$:
$$P \\le \\frac{2x - 1}{x^2} + \\frac{2y - 1}{y^2} = \\frac{2(x + y)}{xy} - \\frac{x^2 + y^2}{(xy)^2} = \\frac{6}{t} - \\frac{9 - 2t}{t^2} = \\frac{8}{t} - \\frac{9}{t^2}$$

**Bước 3:** Hoàn thành bình phương:
$$\\frac{8}{t} - \\frac{9}{t^2} = \\frac{16}{9} - \\left(\\frac{3}{t} - \\frac{4}{3}\\right)^2 \\le \\frac{16}{9}$$
Dấu bằng xảy ra khi và chỉ khi $\\frac{3}{t} = \\frac{4}{3} \\iff t = \\frac{9}{4}$ và $a = b$. Kết hợp $a + b = 1$ cho $a = b = \\frac{1}{2}$ (khi đó $x = y = \\frac{3}{2},\\; xy = \\frac{9}{4}$, thỏa mãn).
Vậy $P_{\\max} = \\frac{16}{9}$ tại $a = b = \\frac{1}{2}$.`,
    },
    {
      id: 'ds5-bt2',
      title: 'Bài 2 (AM-GM ngược dấu chuẩn mẫu $1 + b^2$)',
      source: 'Đề luyện thi Chuyên KHTN',
      statement: `Cho $a, b, c > 0$ thỏa mãn $a + b + c = 3$. Chứng minh rằng:
$$\\frac{a}{1 + b^2} + \\frac{b}{1 + c^2} + \\frac{c}{1 + a^2} \\ge \\frac{3}{2}$$`,
      hints: [
        'Tách $\\frac{a}{1 + b^2} = a - \\frac{ab^2}{1 + b^2}$, rồi đánh giá mẫu $1 + b^2 \\ge 2b$.',
        'Cộng 3 bất đẳng thức lại được $VT \\ge (a+b+c) - \\frac{ab+bc+ca}{2}$, rồi dùng $ab + bc + ca \\le \\frac{(a+b+c)^2}{3} = 3$.',
      ],
      solution: `**Bước 1:** Với $a, b > 0$, ta có:
$$\\frac{a}{1 + b^2} = \\frac{a(1 + b^2) - ab^2}{1 + b^2} = a - \\frac{ab^2}{1 + b^2}$$
Áp dụng bất đẳng thức AM-GM: $1 + b^2 \\ge 2b > 0$, suy ra:
$$\\frac{ab^2}{1 + b^2} \\le \\frac{ab^2}{2b} = \\frac{ab}{2} \\implies \\frac{a}{1 + b^2} \\ge a - \\frac{ab}{2}$$

**Bước 2:** Tương tự với hai phân thức còn lại:
$$\\frac{b}{1 + c^2} \\ge b - \\frac{bc}{2}, \\qquad \\frac{c}{1 + a^2} \\ge c - \\frac{ca}{2}$$

**Bước 3:** Cộng vế theo vế cả ba bất đẳng thức:
$$VT \\ge (a + b + c) - \\frac{ab + bc + ca}{2}$$
Ta lại có $(a + b + c)^2 - 3(ab + bc + ca) = \\frac{1}{2}[(a-b)^2 + (b-c)^2 + (c-a)^2] \\ge 0$, nên $ab + bc + ca \\le \\frac{(a+b+c)^2}{3} = \\frac{9}{3} = 3$.
Do đó:
$$VT \\ge 3 - \\frac{3}{2} = \\frac{3}{2}$$
Dấu bằng xảy ra khi và chỉ khi $a = b = c = 1$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Kỹ thuật AM-GM ngược dấu', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Vấn đề gặp phải', level: 1, x: 70, y: 140 },
      { id: 'n2', label: 'Cách xử lý', level: 1, x: 430, y: 140 },
      { id: 'n1-1', label: 'Đánh giá thẳng mẫu bị ngược chiều', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: 'Tách a³/(a²+b²) = a - ab²/(a²+b²)', level: 2, x: 350, y: 260 },
      { id: 'n2-2', label: 'Dùng a²+b² ≥ 2ab để đảo chiều ≥', level: 2, x: 530, y: 260 },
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
