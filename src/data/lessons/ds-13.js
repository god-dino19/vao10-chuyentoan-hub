export default {
  id: 'ds-13',
  title: 'Bất đẳng thức đổi biến chuẩn hóa & Dấu bằng tại biên',
  part: 3,
  subject: 'Đại số & BĐT',
  level: 'Phân loại 8–10',
  examWeight: '1.5 – 2.0 điểm (Câu 4 Vòng 1 & Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  summary30s: {
    examTarget: 'Câu phân loại Vòng 1 / Vòng 2 Chuyên KHTN (1.5 – 2.0 điểm)',
    coreIdea: 'Khi có $abc = 1$, đặt $a = \\frac{x}{y},\\; b = \\frac{y}{z},\\; c = \\frac{z}{x}$ để biến giả thiết tích thành biểu thức đồng bậc tự do; khi đề cho $a, b, c \\ge 0$ và giá trị tại biên $(0; u; u)$ tốt hơn tại tâm $(t; t; t)$, hãy sắp thứ tự $0 \\le a \\le b \\le c$ và dồn $a$ về $0$.',
  },
  symbolGlossary: [
    {
      symbol: 'Chuẩn hóa đồng bậc',
      meaning: 'Gán thêm điều kiện phụ như $a + b + c = 1$ hoặc $abc = 1$ khi mọi hạng tử của bất đẳng thức có cùng bậc.',
      example: '$a^3 + b^3 + c^3 \\ge 3abc$ đồng bậc $3$ nên có thể chuẩn hóa $abc = 1$ hoặc $a + b + c = 3$.',
    },
    {
      symbol: 'Dấu bằng tại biên',
      meaning: 'Giá trị lớn nhất/nhỏ nhất đạt được khi có một hoặc hai biến chạm biên $0$ (như $(0; 1; 1)$) thay vì ở tâm $(t; t; t)$.',
      example: 'Với $a, b, c \\ge 0,\\; a+b+c=2$, tại $(0;1;1)$ thì $a^2b^2+b^2c^2+c^2a^2 = 1$, lớn hơn ở tâm $(\\frac{2}{3}, \\frac{2}{3}, \\frac{2}{3})$ là $\\frac{16}{27}$.',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Tại sao $abc = 1$ lại đặt $a = \\frac{x}{y}, b = \\frac{y}{z}, c = \\frac{z}{x}$?',
    statement: 'Cho $a, b, c > 0$ thỏa mãn $abc = 1$. Chứng minh đẳng thức $\\frac{1}{ab + a + 1} + \\frac{1}{bc + b + 1} + \\frac{1}{ca + c + 1} = 1$.',
    steps: [
      'Đặt $a = \\frac{x}{y},\\; b = \\frac{y}{z},\\; c = \\frac{z}{x}$ với $x, y, z > 0$ (khi đó tự động có $abc = \\frac{x}{y} \\cdot \\frac{y}{z} \\cdot \\frac{z}{x} = 1$).',
      'Thay vào phân thức đầu: $\\frac{1}{\\frac{x}{y}\\cdot\\frac{y}{z} + \\frac{x}{y} + 1} = \\frac{1}{\\frac{x}{z} + \\frac{x}{y} + 1} = \\frac{yz}{xy + xz + yz}$.',
      'Tương tự, hai phân thức sau trở thành $\\frac{zx}{xy + xz + yz}$ và $\\frac{xy}{xy + xz + yz}$.',
      'Cộng ba phân thức cùng mẫu: $\\frac{yz + zx + xy}{xy + xz + yz} = 1$ (rất tự nhiên, không cần mẹo thế phức tạp!).',
    ],
  },
  mustProveBox: [
    'Chỉ được phép chuẩn hóa (giả sử thêm $a + b + c = 3$ hay $abc = 1$) khi đã kiểm tra bất đẳng thức đồng bậc hoàn toàn.',
    'Với biểu thức chỉ hoán vị vòng quanh (không đối xứng hoàn toàn), KHÔNG được viết "giả sử $a \\le b \\le c$", chỉ được giả sử một biến nhỏ nhất hoặc lớn nhất (ví dụ $a = \\min\\{a, b, c\\}$).',
  ],
  mistakeCompare: [
    {
      wrong: 'Thấy $a, b, c \\ge 0,\\; a+b+c=2$ liền dùng $a^2b^2 + b^2c^2 + c^2a^2 \\le \\frac{(a^2+b^2+c^2)^2}{3}$ (làm mất dấu bằng biên $(0; 1; 1)$).',
      right: 'Thử nhanh giá trị tại tâm $(\\frac{2}{3}, \\frac{2}{3}, \\frac{2}{3})$ và tại biên $(0; 1; 1)$ trong 15 giây đầu để phát hiện dấu bằng ở biên, từ đó sắp thứ tự $0 \\le a \\le b \\le c$ và dồn $a$ về $0$.',
    },
    {
      wrong: 'Chuẩn hóa $a + b + c = 1$ cho bất đẳng thức không đồng bậc (có cả bậc 2 và bậc 1).',
      right: 'Kiểm tra bậc từng số hạng trước; nếu lệch bậc, tuyệt đối không chuẩn hóa.',
    },
  ],
  callouts: [
    {
      type: 'intuition',
      title: '1. Trực giác cốt lõi',
      content:
        'Phép đổi biến cho điều kiện $abc = 1$ bẻ gãy ràng buộc tích thành các tỉ số tự do $\\frac{x}{y}, \\frac{y}{z}, \\frac{z}{x}$ để bất đẳng thức quay về dạng đồng bậc quen thuộc. Còn với bất đẳng thức có cực trị tại biên (như $(1; 1; 0)$), chìa khóa là sắp xếp thứ tự các biến rồi dồn biến nhỏ nhất về $0$, tránh xa các bất đẳng thức kéo dấu bằng về tâm $(t; t; t)$.',
    },
    {
      type: 'theorem',
      title: '2. Từ khóa cốt lõi & Công thức bắt buộc nhớ',
      content:
        '- **Đổi biến điều kiện $abc = 1$:** Với $a, b, c > 0$ và $abc = 1$, chọn $x, y, z > 0$ sao cho $a = \\frac{x}{y}, b = \\frac{y}{z}, c = \\frac{z}{x}$ (hoặc đặt $a = \\frac{yz}{x^2}, b = \\frac{zx}{y^2}, c = \\frac{xy}{z^2}$).\n' +
        '- **Đổi biến điều kiện khác:** Với $ab + bc + ca = 1$ có hằng đẳng thức $(a+b)(a+c) = a^2 + 1$; với $\\frac{1}{1+a} + \\frac{1}{1+b} + \\frac{1}{1+c} = 1$ đặt $a = \\frac{y+z}{x}, \\dots$\n' +
        '- **Điều kiện chuẩn hóa:** Chỉ được gán thêm ràng buộc $a + b + c = 1$ (hoặc $3$) hay $abc = 1$ khi bất đẳng thức **đồng bậc hoàn toàn** (thay $(a, b, c) \\to (ka, kb, kc)$ thì BĐT không đổi).\n' +
        '- **Kỹ thuật dấu bằng tại biên $a = 0, b = c$:** Với biểu thức đối xứng, giả sử $0 \\le a \\le b \\le c$ rồi dồn biến $a$ vào hai biến lớn hơn theo cặp $bc + \\frac{a(b+c)}{2}$ và $\\frac{b+c+a}{2}$ (giữ nguyên tổng $a+b+c$).',
    },
    {
      type: 'mindset',
      title: '3. Dấu hiệu nhận diện & Mẹo nhìn hướng giải trong 2 phút đầu',
      content:
        '- Khi BĐT có điều kiện $abc = 1$ mà chứa các cụm $\\frac{1}{a^2 + a + 1}$ hay mẫu thức $a - 1 + \\frac{1}{b}$, thay ngay $a = \\frac{x}{y}, b = \\frac{y}{z}, c = \\frac{z}{x}$ để triệt tiêu điều kiện tích và đồng bậc hóa.\n' +
        '- Khi đề cho giả thiết **không âm $a, b, c \\ge 0$** (để ý kỹ dấu $\\ge 0$ thay vì $> 0$!): trong 2 phút đầu, tính thử giá trị biểu thức tại 3 điểm: tâm $(t, t, t)$, biên đối xứng $(0, t, t)$, và biên lệch $(0, 0, t)$.\n' +
        '- Nếu giá trị ở biên tốt hơn (hoặc bằng) ở tâm, lập tức gạch bỏ ý định dùng bất đẳng thức tâm ($a^2 + b^2 + c^2 \\ge ab + bc + ca$) và chuyển sang sắp thứ tự để dồn biến về $0$.',
    },
    {
      type: 'warning',
      title: '4. Bẫy mất điểm oan phòng thi KHTN',
      content:
        '- **Chuẩn hóa BĐT không đồng bậc:** Giả sử $abc = 1$ cho bài toán trộn nhiều bậc (có cả bậc 2 và bậc 3) là sai bản chất và bị $0$ điểm toàn bài.\n' +
        '- **Sắp thứ tự biến cho biểu thức không đối xứng:** Chỉ được viết *"Không mất tính tổng quát, giả sử $a \\le b \\le c$"* khi biểu thức **đối xứng hoàn toàn**; nếu chỉ hoán vị vòng quanh (như $a^2b + b^2c + c^2a$), chỉ được giả sử một biến nhỏ nhất hoặc lớn nhất (ví dụ $a = \\min\\{a, b, c\\}$).\n' +
        '- **Đánh giá làm mất dấu bằng biên:** Dùng Cô-si $ab + bc + ca \\le a^2 + b^2 + c^2$ làm vế phải tách khỏi giá trị thực tại $(0, 1, 1)$ và không thể chứng minh tiếp.',
    },
  ],
  examples: [
    {
      id: 'ds13-ex1',
      title: 'Ví dụ 1 (Đổi biến chuẩn hóa $abc = 1$)',
      statement:
        'Cho $a, b, c > 0$ thỏa mãn $abc = 1$. Chứng minh rằng:\n' +
        '$$\\left(a - 1 + \\frac{1}{b}\\right)\\left(b - 1 + \\frac{1}{c}\\right)\\left(c - 1 + \\frac{1}{a}\\right) \\le 1.$$',
      hint: 'Đặt $a = \\frac{x}{y}, b = \\frac{y}{z}, c = \\frac{z}{x}$ với $x, y, z > 0$; khi đó $a - 1 + \\frac{1}{b} = \\frac{x - y + z}{y}$.',
      solution:
        'Chọn các số thực dương $x, y, z$ sao cho $a = \\frac{x}{y}$, $b = \\frac{y}{z}$, $c = \\frac{z}{x}$ (chẳng hạn lấy $x = a$, $y = 1$, $z = \\frac{1}{b} = ac$).\n\n' +
        'Thay vào vế trái của bất đẳng thức cần chứng minh:\n' +
        '$$VT = \\frac{x - y + z}{y} \\cdot \\frac{y - z + x}{z} \\cdot \\frac{z - x + y}{x}.$$\n' +
        'Đặt $m = x - y + z$, $n = y - z + x$, $p = z - x + y$. Không thể có hai số nào trong $m, n, p$ cùng nhỏ hơn hoặc bằng $0$, vì chẳng hạn nếu $m \\le 0$ và $n \\le 0$ thì $m + n = 2x \\le 0$, mâu thuẫn với $x > 0$. Do đó xảy ra hai trường hợp:\n\n' +
        '- **Trường hợp 1:** Có đúng một trong ba số $m, n, p$ nhỏ hơn hoặc bằng $0$ và hai số còn lại dương. Khi đó tích $mnp \\le 0$, suy ra $VT = \\frac{mnp}{xyz} \\le 0 < 1$ (bất đẳng thức đúng).\n' +
        '- **Trường hợp 2:** Cả ba số $m, n, p$ đều dương. Áp dụng Cô-si cho từng cặp hai số dương:\n' +
        '$$mn \\le \\left(\\frac{m + n}{2}\\right)^2 = x^2, \\quad np \\le y^2, \\quad pm \\le z^2.$$\n' +
        'Nhân ba bất đẳng thức cùng chiều dương theo vế rồi lấy căn bậc hai:\n' +
        '$$(mnp)^2 \\le (xyz)^2 \\implies mnp \\le xyz \\implies \\frac{mnp}{xyz} \\le 1.$$\n' +
        'Dấu bằng xảy ra khi và chỉ khi $m = n = p \\iff x = y = z \\iff a = b = c = 1$.',
      whyBox:
        'Tại sao nhìn vào $\\left(a - 1 + \\frac{1}{b}\\right)$ với điều kiện $abc = 1$ lại nghĩ ra đặt $a = \\frac{x}{y},\\; b = \\frac{y}{z},\\; c = \\frac{z}{x}$? Vì phép đặt này biến phân số $\\frac{1}{b} = \\frac{z}{y}$ có CÙNG MẪU $y$ với $a = \\frac{x}{y}$! Nhờ đó $a - 1 + \\frac{1}{b}$ gom ngay thành $\\frac{x - y + z}{y}$ — tử thức đối xứng rất dễ kẹp bằng Cô-si.',
    },
    {
      id: 'ds13-ex2',
      title: 'Ví dụ 2 (Bất đẳng thức có dấu bằng tại biên $(0; 1; 1)$)',
      statement:
        'Cho các số thực không âm $a, b, c$ thỏa mãn $a + b + c = 2$. Tìm giá trị lớn nhất của biểu thức:\n' +
        '$$Q = a^2b^2 + b^2c^2 + c^2a^2.$$',
      hint: 'Giả sử $0 \\le a \\le b \\le c$, chứng minh $Q \\le \\left(bc + \\frac{a(b+c)}{2}\\right)^2$ bằng cách xét hiệu trực tiếp.',
      solution:
        'Vì biểu thức $Q$ và giả thiết đối xứng hoàn toàn với $a, b, c$, không mất tính tổng quát ta giả sử $0 \\le a \\le b \\le c$.\n\n' +
        'Ta chứng minh bất đẳng thức trung gian để khử dần $a$:\n' +
        '$$Q \\le \\left(bc + \\frac{a(b + c)}{2}\\right)^2.$$\n' +
        'Xét hiệu:\n' +
        '$$\\left(bc + \\frac{a(b + c)}{2}\\right)^2 - (a^2b^2 + b^2c^2 + c^2a^2) = abc(b + c) + \\frac{a^2(b + c)^2}{4} - a^2(b^2 + c^2).$$\n' +
        '- Nếu $a = 0$, hiệu bằng $0$ (bất đẳng thức đúng).\n' +
        '- Nếu $a > 0$, vì $0 < a \\le b \\le c$ nên $b(c(b+c) - (b^2+c^2)) = b(bc - b^2) = b^2(c - b) \\ge 0$, suy ra $bc(b+c) \\ge b(b^2+c^2) \\ge a(b^2+c^2)$. Nhân hai vế với $a > 0$ ta được $abc(b+c) - a^2(b^2+c^2) \\ge 0$. Cộng thêm $\\frac{a^2(b+c)^2}{4} > 0$, hiệu trên luôn dương.\n\n' +
        'Mặt khác, áp dụng Cô-si cho hai số không âm $b + \\frac{a}{2}$ và $c + \\frac{a}{2}$:\n' +
        '$$bc + \\frac{a(b+c)}{2} \\le \\left(b + \\frac{a}{2}\\right)\\left(c + \\frac{a}{2}\\right) \\le \\left(\\frac{b + c + a}{2}\\right)^2 = \\left(\\frac{2}{2}\\right)^2 = 1.$$\n' +
        'Suy ra $\\sqrt{Q} \\le 1 \\implies Q \\le 1$.\n' +
        'Dấu bằng xảy ra khi và chỉ khi $a = 0$ (vì $a > 0$ làm $\\frac{a^2(b+c)^2}{4} > 0$) và $b = c = 1$, tức là $(a; b; c) = (0; 1; 1)$ và các hoán vị. Vậy $\\max Q = 1$.',
      whyBox:
        'Mẹo 15 giây phát hiện dấu bằng tại biên: vì đề cho $a, b, c \\ge 0$ (có dấu bằng $0$), ta thử ngay 2 điểm: tại tâm $(\\frac{2}{3}; \\frac{2}{3}; \\frac{2}{3})$ được $Q = 3(\\frac{4}{9})^2 = \\frac{16}{27} \\approx 0{,}59$; còn tại biên $(0; 1; 1)$ được $Q = 1 > 0{,}59$. Thấy biên lớn hơn tâm nên chắc chắn phải sắp thứ tự $0 \\le a \\le b \\le c$ và ép $a \\to 0$ thay vì dùng Cô-si kéo về tâm!',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Chuẩn hóa & Cực trị biên',
    subtitle: 'Kiểm tra điều kiện chuẩn hóa đồng bậc và sắp xếp thứ tự biến',
    questions: [
      {
        id: 'ds13-q1',
        prompt: 'Cho các số thực dương $a, b, c$ bất kỳ không có ràng buộc, khi chứng minh $a^3 + b^3 + c^3 \\ge 3abc$, có được giả sử thêm $abc = 1$ không?',
        options: [
          'Không, vì đề không cho $abc = 1$',
          'Được phép, vì tất cả các số hạng ở hai vế đều có bậc $3$ (bất đẳng thức đồng bậc hoàn toàn)',
          'Chỉ được giả sử $a + b + c = 1$',
          'Chỉ được giả sử khi $a = b = c$',
        ],
        correctIndex: 1,
        explanation: 'Khi thay $(a, b, c)$ bởi $(ka, kb, kc)$ với $k > 0$, cả hai vế đều nhân thêm $k^3$ nên bất đẳng thức không đổi.',
      },
      {
        id: 'ds13-q2',
        prompt: 'Với bài tìm cực trị cho $a, b, c \\ge 0$ thỏa $a + b + c = 3$ mà biểu thức chỉ **hoán vị vòng quanh** (đạt dấu bằng tại $(0; 1; 2)$), sai lầm phổ biến nhất ngay từ dòng đầu là gì?',
        options: [
          'Giả sử $a = \\min\\{a, b, c\\}$',
          'Viết "Không mất tính tổng quát giả sử $a \\le b \\le c$"',
          'Thử giá trị tại biên $(0; 1; 2)$',
          'Kiểm tra điều kiện không âm',
        ],
        correctIndex: 1,
        explanation: 'Biểu thức hoán vị vòng quanh không đối xứng hoàn toàn nên không thể đổi chỗ tùy ý hai biến để ép $a \\le b \\le c$; chỉ được giả sử một biến nhỏ nhất hoặc lớn nhất.',
      },
      {
        id: 'ds13-q3',
        prompt: 'Cho $a, b, c \\ge 0$ thỏa $a + b + c = 3$. Giá trị của $P = ab + bc + ca - abc$ tại tâm $(1; 1; 1)$ và tại biên $(0; \\frac{3}{2}; \\frac{3}{2})$ lần lượt là:',
        options: ['$2$ và $\\frac{9}{4}$', '$3$ và $2$', '$2$ và $3$', '$1$ và $\\frac{9}{4}$'],
        correctIndex: 0,
        explanation: 'Tại $(1;1;1)$: $3 - 1 = 2$; tại $(0; \\frac{3}{2}; \\frac{3}{2})$: $0 + \\frac{9}{4} + 0 - 0 = \\frac{9}{4} = 2{,}25 > 2$ (biên lớn hơn tâm!).',
      },
    ],
  },
  exercises: [
    {
      id: 'ds13-bt1',
      title: 'Bài 1 (Đổi biến $abc = 1$ kết hợp Engel)',
      source: 'Đề luyện thi Chuyên KHTN',
      statement: `Cho $a, b, c > 0$ thỏa mãn $abc = 1$. Chứng minh rằng:
$$\\frac{1}{a^2 + a + 1} + \\frac{1}{b^2 + b + 1} + \\frac{1}{c^2 + c + 1} \\ge 1$$`,
      hints: [
        'Đổi biến $a = \\frac{yz}{x^2},\\; b = \\frac{zx}{y^2},\\; c = \\frac{xy}{z^2}$ (với $x, y, z > 0$) để đồng bậc hóa phân thức.',
        'Sau khi quy đồng, áp dụng BĐT Cauchy-Schwarz dạng Engel cho 3 phân thức thu được.',
      ],
      solution: `**Bước 1:** Vì $abc = 1$, tồn tại các số thực dương $x, y, z$ sao cho $a = \\frac{yz}{x^2},\\; b = \\frac{zx}{y^2},\\; c = \\frac{xy}{z^2}$.

**Bước 2:** Thay vào từng phân thức:
$$\\frac{1}{a^2 + a + 1} = \\frac{1}{\\frac{y^2z^2}{x^4} + \\frac{yz}{x^2} + 1} = \\frac{x^4}{y^2z^2 + x^2yz + x^4}$$
Tương tự với $b$ và $c$, áp dụng BĐT Cauchy-Schwarz dạng Engel:
$$VT = \\sum \\frac{(x^2)^2}{x^4 + x^2yz + y^2z^2} \\ge \\frac{(x^2 + y^2 + z^2)^2}{x^4 + y^4 + z^4 + xyz(x + y + z) + x^2y^2 + y^2z^2 + z^2x^2}$$

**Bước 3:** Ta cần chứng minh mẫu thức nhỏ hơn hoặc bằng $(x^2 + y^2 + z^2)^2$:
$$x^4 + y^4 + z^4 + xyz(x + y + z) + x^2y^2 + y^2z^2 + z^2x^2 \\le (x^2 + y^2 + z^2)^2$$
$$\\iff xyz(x + y + z) \\le x^2y^2 + y^2z^2 + z^2x^2$$
Đặt $u = xy,\\; v = yz,\\; w = zx > 0$, bất đẳng thức trên là $uv + vw + wu \\le u^2 + v^2 + w^2$, luôn đúng vì tương đương $\\frac{1}{2}[(u-v)^2+(v-w)^2+(w-u)^2] \\ge 0$.
Vậy $VT \\ge 1$. Dấu bằng xảy ra khi $a = b = c = 1$.`,
    },
    {
      id: 'ds13-bt2',
      title: 'Bài 2 (Cực trị tại biên $(2; 1; 0)$)',
      source: 'Đề ôn tập Phân loại Vòng 2 KHTN',
      statement: `Cho các số thực không âm $a, b, c$ thỏa mãn $a + b + c = 3$. Tìm giá trị lớn nhất của biểu thức:
$$P = a^2b + b^2c + c^2a$$`,
      hints: [
        'Thử tại tâm $(1; 1; 1)$ được $P = 3$; thử tại biên $(2; 1; 0)$ được $P = 4 > 3$, nên dấu bằng chắc chắn rơi tại biên.',
        'Trong $3$ số $a, b, c$, luôn có một số nằm giữa hai số còn lại; xoay vòng để giả sử $(a - b)(b - c) \\ge 0$, từ đó chứng minh $P \\le b(a + c)^2$ rồi dùng AM-GM $3$ số.',
      ],
      solution: `**Bước 1:** Vì biểu thức $P$ hoán vị vòng quanh, trong $3$ số $a, b, c$ luôn có một số nằm giữa hai số còn lại. Bằng phép xoay vòng $(a, b, c)$, không mất tính tổng quát ta giả sử $b$ nằm giữa $a$ và $c$, tức là $(a - b)(b - c) \\ge 0$.

**Bước 2:** Vì $c \\ge 0$ và $(a - b)(b - c) \\ge 0$, ta có:
$$c(a - b)(b - c) \\ge 0 \\iff abc + bc^2 \\ge ac^2 + b^2c \\iff b^2c + c^2a \\le bc^2 + abc$$
Cộng thêm $a^2b$ vào hai vế (và chú ý $abc \\ge 0$ nên $b(a^2 + c^2 + ac) \\le b(a^2 + 2ac + c^2) = b(a + c)^2$):
$$P = a^2b + b^2c + c^2a \\le a^2b + bc^2 + abc = b(a^2 + ac + c^2) \\le b(a + c)^2$$

**Bước 3:** Áp dụng BĐT AM-GM cho $3$ số không âm $2b,\\; a + c,\\; a + c$:
$$b(a + c)^2 = \\frac{1}{2} \\cdot (2b)(a + c)(a + c) \\le \\frac{1}{2}\\left(\\frac{2b + (a + c) + (a + c)}{3}\\right)^3 = \\frac{1}{2}\\left(\\frac{2(a + b + c)}{3}\\right)^3 = \\frac{1}{2} \\cdot 2^3 = 4$$
Dấu bằng xảy ra khi và chỉ khi $ac = 0$, $2b = a + c$ và $(a - b)(b - c) \\ge 0$, tức $(a; b; c) = (2; 1; 0)$ và các hoán vị vòng quanh. Vậy $P_{\\max} = 4$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Đổi biến chuẩn hóa & Cực trị biên', level: 0, x: 320, y: 20 },
      { id: 'n1', label: 'Đổi biến abc = 1', level: 1, x: 100, y: 140 },
      { id: 'n2', label: 'Dồn biến về biên 0', level: 1, x: 340, y: 140 },
      { id: 'n3', label: 'Bẫy phòng thi', level: 1, x: 580, y: 140 },
      { id: 'n1-1', label: 'a = x/y, b = y/z, c = z/x', level: 2, x: 60, y: 260 },
      { id: 'n2-1', label: 'Thử (t,t,t), (0,t,t), (0,0,t) trước', level: 2, x: 320, y: 260 },
      { id: 'n3-1', label: 'Không chuẩn hóa BĐT lệch bậc', level: 2, x: 580, y: 260 },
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
