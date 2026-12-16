export default {
  id: 'ds-11',
  title: 'Hệ PT đẳng cấp, đối xứng loại I–II & Kỹ thuật Đồng bậc hóa',
  part: 3,
  subject: 'Đại số & BĐT',
  level: 'Nâng cao',
  examWeight: '1.5 – 2.0 điểm (Câu 1.2 Vòng 1 & Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  summary30s: {
    examTarget: 'Câu 1 Vòng 1 hoặc Vòng 2 Chuyên KHTN (1.5 – 2.0 điểm)',
    coreIdea: 'Khi hệ lệch bậc chẵn–lẻ (PT bậc 2 bằng hằng số $c \\neq 0$, PT còn lại có bậc 3 và bậc 1), lấy hằng số từ PT bậc 2 thế vào phần bậc 1 để đồng bậc thành bậc 3, xét $y = 0$ rồi chia cho $y^3$.',
  },
  symbolGlossary: [
    {
      symbol: 'Đơn thức bậc $k$',
      meaning: 'Tổng số mũ của $x$ và $y$ trong đơn thức đó bằng $k$.',
      example: '$x^3$, $x^2y$, $xy^2$, $y^3$ đều có bậc $3$; còn $6x$ có bậc $1$.',
    },
    {
      symbol: 'Đồng bậc hóa',
      meaning: 'Thay một hằng số khác $0$ bằng biểu thức bậc 2 từ phương trình kia để mọi số hạng đều có cùng bậc.',
      example: 'Biết $x^2 + y^2 = 5$, viết $5x = x(x^2 + y^2)$ để nâng bậc $1$ lên bậc $3$.',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Đồng bậc hóa siêu gọn',
    statement: 'Giải hệ phương trình $\\begin{cases} x^2 + y^2 = 5 \\\\ x^3 + y^3 = 5(x + y). \\end{cases}$',
    steps: [
      'Thế $5 = x^2 + y^2$ từ PT(1) vào vế phải PT(2): $x^3 + y^3 = (x^2 + y^2)(x + y) = x^3 + xy^2 + x^2y + y^3$.',
      'Rút gọn hai vế còn $xy(x + y) = 0 \\iff x = 0$ hoặc $y = 0$ hoặc $x = -y$.',
      'Thay lần lượt vào (1): $x=0 \\implies y=\\pm\\sqrt{5}$; $y=0 \\implies x=\\pm\\sqrt{5}$; $x=-y \\implies 2x^2=5$ (thử lại thấy $x^3+y^3=0$ khớp $5(x+y)=0$).',
    ],
  },
  mustProveBox: [
    'Trước khi chia cả hai vế của phương trình đồng bậc cho $y^k$, BẮT BUỘC phải xét riêng trường hợp $y = 0$ và thay vào hệ kiểm tra.',
    'Với hệ đối xứng loại I ($S = x+y,\\; P = xy$), bắt buộc kiểm tra điều kiện $S^2 \\ge 4P$ để loại nghiệm ảo.',
  ],
  mistakeCompare: [
    {
      wrong: 'Thấy phương trình đồng bậc $3y^3 - 2x^2y - xy^2 = 0$ liền chia cả hai vế cho $y^3$ mà không xét $y = 0$.',
      right: 'Đặt nhân tử chung $y(3y^2 - 2x^2 - xy) = 0$, xét $y = 0$ tìm được $(\\pm\\sqrt{3}; 0)$ rồi mới xét $y \\neq 0$ để chia cho $y^2$.',
    },
    {
      wrong: 'Giải hệ đối xứng loại I ra $(S; P) = (1; 2)$ rồi viết luôn phương trình $t^2 - t + 2 = 0$ để giải tiếp mới thấy vô nghiệm hoặc quên kiểm tra.',
      right: 'Kiểm tra ngay $S^2 - 4P = 1 - 8 = -7 < 0$ để loại cặp $(1; 2)$ trước khi lập phương trình bậc hai.',
    },
  ],
  callouts: [
    {
      type: 'intuition',
      title: '1. Trực giác cốt lõi',
      content:
        'Đồng bậc hóa là phép "bơm bậc" cho phần thiếu bậc bằng cách thế một hằng số khác $0$ lấy từ phương trình kia, đưa toàn bộ phương trình về các đơn thức cùng bậc. Khi mọi số hạng đã đồng bậc $k$, ta chỉ việc rút nhân tử chung hoặc chia cho $y^k$ để quy về phương trình một ẩn tỉ số $t = \\frac{x}{y}$.',
    },
    {
      type: 'theorem',
      title: '2. Từ khóa cốt lõi & Công thức bắt buộc nhớ',
      content:
        '- **Hệ đối xứng loại I:** Hai PT giữ nguyên khi đổi chỗ $x \\leftrightarrow y$. Đặt $S = x + y$, $P = xy$ và **bắt buộc kiểm tra $S^2 \\ge 4P$**.\n' +
        '- **Hệ đối xứng loại II:** Đổi $x \\leftrightarrow y$ thì PT này biến thành PT kia. Trừ vế theo vế để tách nhân tử chung $(x - y)$.\n' +
        '- **Hệ đẳng cấp bậc 2:** Dạng $a_1 x^2 + b_1 xy + c_1 y^2 = d_1$ và $a_2 x^2 + b_2 xy + c_2 y^2 = d_2$. Khử hằng số tự do bằng cách lập $d_2\\cdot PT(1) - d_1\\cdot PT(2) = 0$.\n' +
        '- **Đồng bậc hóa bậc 3:** Nếu PT(1) đẳng cấp bậc 2 bằng $c \\neq 0$ và PT(2) chứa bậc 3 và bậc 1, nhân phần bậc 1 với $\\frac{\\text{VT(1)}}{c}$ để đưa hai vế cùng về bậc 3, sau đó xét riêng $y = 0$ rồi chia cho $y^3$ đặt $t = \\frac{x}{y}$.',
    },
    {
      type: 'mindset',
      title: '3. Dấu hiệu nhận diện & Mẹo nhìn hướng giải trong 2 phút đầu',
      content:
        '- Thấy hệ không chứa căn nhưng đầy các số hạng $x^2, xy, y^2, x^3, y^3$ kèm hằng số tự do khác $0$ $\\Rightarrow$ kiểm tra bậc của từng đơn thức.\n' +
        '- Nếu hai phương trình lệch bậc chẵn–lẻ (bậc 2 đứng cạnh bậc 3 và bậc 1), thử nhân hằng số từ phương trình bậc 2 vào phần bậc 1 của phương trình kia để đồng bậc thành bậc 3.\n' +
        '- Luôn kiểm tra xem vế bậc 2 có phân tích được thành tích hai nhị thức bậc nhất hay không để rút nhân tử thẳng sang phương trình còn lại (như đề KHTN 2019 Vòng 2).',
    },
    {
      type: 'warning',
      title: '4. Bẫy mất điểm oan phòng thi KHTN',
      content:
        '- **Chia cho $y^k$ khi chưa xét $y = 0$:** Nếu không thay $y = 0$ vào hệ để kiểm tra trước khi chia, có thể đánh mất cặp nghiệm nằm trên trục $y = 0$ và bị trừ điểm lập luận.\n' +
        '- **Quên điều kiện $S^2 \\ge 4P$ (đối xứng loại I):** Giải ra cặp $(S; P)$ mà không kiểm tra $S^2 \\ge 4P$ sẽ nhận nhầm nghiệm ảo.\n' +
        '- **Mất tương đương khi thế hằng số:** Phép thế hằng số $c$ từ PT(1) vào PT(2) chỉ tương đương khi giữ lại PT(1) làm phương trình ràng buộc, và sau khi tìm xong phải thử lại cả hai phương trình ban đầu.',
    },
  ],
  examples: [
    {
      id: 'ds11-ex1',
      title: 'Ví dụ 1 (Đề thi vào 10 Chuyên KHTN 2019, Vòng 2, Câu 1.1)',
      statement:
        'Giải hệ phương trình:\n$$\\begin{cases} x^2 + 2xy - 3y^2 = -4 \\quad (1) \\\\ (x + y)(x^2 + xy + 2) = 3x^2 + 4xy + y^2 \\quad (2) \\end{cases}$$',
      hint: 'Phân tích vế phải (2) thành $(x + y)(3x + y)$ để rút nhân tử chung $(x + y)$, sau đó xét hai trường hợp thế vào (1).',
      solution:
        'Phân tích vế phải của phương trình (2) thành nhân tử:\n' +
        '$$3x^2 + 4xy + y^2 = (x + y)(3x + y).$$\n' +
        'Phương trình (2) trở thành:\n' +
        '$$(x + y)(x^2 + xy + 2) = (x + y)(3x + y) \\iff (x + y)(x^2 + xy - 3x - y + 2) = 0.$$\n' +
        'Xét hai trường hợp:\n' +
        '- **Trường hợp 1 ($x + y = 0 \\iff y = -x$):** Thay vào (1) được $x^2 - 2x^2 - 3x^2 = -4 \\iff -4x^2 = -4 \\iff x = \\pm 1$. Thu được $(1; -1)$ và $(-1; 1)$.\n' +
        '- **Trường hợp 2 ($x^2 + xy - 3x - y + 2 = 0$):** Nhóm nhân tử $(x - 1)(x + y - 2) = 0 \\iff x = 1$ hoặc $x + y = 2$.\n' +
        '  - Với $x = 1$: Thay vào (1) được $1 + 2y - 3y^2 = -4 \\iff 3y^2 - 2y - 5 = 0 \\iff y = -1$ (trùng nghiệm trên) hoặc $y = \\frac{5}{3}$, cho $\\left(1; \\frac{5}{3}\\right)$.\n' +
        '  - Với $x + y = 2 \\iff y = 2 - x$: Thay vào (1) được $x^2 + 2x(2 - x) - 3(2 - x)^2 = -4 \\iff -4x^2 + 16x - 8 = 0 \\iff x^2 - 4x + 2 = 0 \\iff x = 2 \\pm \\sqrt{2}$, tương ứng $y = \\mp\\sqrt{2}$.\n\n' +
        'Thử lại tất cả các cặp nghiệm vào hệ ban đầu đều thỏa mãn. Vậy tập nghiệm là $\\left\\{(1; -1), (-1; 1), \\left(1; \\frac{5}{3}\\right), (2 + \\sqrt{2}; -\\sqrt{2}), (2 - \\sqrt{2}; \\sqrt{2})\\right\\}$.',
      whyBox:
        'Tại sao nhìn vào PT(2) lại nghĩ ngay tới phân tích $3x^2 + 4xy + y^2$? Vì vế trái đã có sẵn nhân tử $(x + y)$ đứng ngoài! Khi thấy một vế có nhân tử $(x + y)$, ta luôn thử kiểm tra xem vế kia có chia hết cho $(x + y)$ (tức thay $y = -x$ vào xem có bằng $0$) hay không: $3x^2 + 4x(-x) + (-x)^2 = 0$, nên chắc chắn tách được $(x + y)$!',
    },
    {
      id: 'ds11-ex2',
      title: 'Ví dụ 2 (Đồng bậc hóa bậc 3)',
      statement:
        'Giải hệ phương trình:\n$$\\begin{cases} x^2 + xy + y^2 = 3 \\quad (1) \\\\ 2x^3 + xy^2 + 3y^3 = 6x \\quad (2) \\end{cases}$$',
      hint: 'Viết $6x = 2x \\cdot 3$, rồi thế $3 = x^2 + xy + y^2$ từ (1) vào (2) để đồng bậc thành bậc 3.',
      solution:
        'Viết vế phải của (2) thành $2x \\cdot 3$ rồi thế $3 = x^2 + xy + y^2$ từ (1) vào để đồng bậc về bậc 3:\n' +
        '$$2x^3 + xy^2 + 3y^3 = 2x(x^2 + xy + y^2) = 2x^3 + 2x^2y + 2xy^2.$$\n' +
        'Chuyển hết sang một vế và rút gọn:\n' +
        '$$3y^3 - 2x^2y - xy^2 = 0 \\iff y(3y^2 - xy - 2x^2) = 0.$$\n' +
        'Xét hai trường hợp:\n' +
        '- **Trường hợp 1 ($y = 0$):** Thay vào (1) được $x^2 = 3 \\iff x = \\pm\\sqrt{3}$. Thử lại vào (2): vế trái bằng $2x^3 = \\pm 6\\sqrt{3}$ bằng vế phải $6x$, nên $(\\sqrt{3}; 0)$ và $(-\\sqrt{3}; 0)$ đều là nghiệm.\n' +
        '- **Trường hợp 2 ($y \\neq 0$):** Chia cả hai vế của $3y^2 - xy - 2x^2 = 0$ cho $y^2$ và đặt $t = \\frac{x}{y}$:\n' +
        '$$2t^2 + t - 3 = 0 \\iff (t - 1)(2t + 3) = 0 \\iff t = 1 \\text{ hoặc } t = -\\frac{3}{2}.$$\n' +
        '  - Với $t = 1 \\implies x = y$: Thay vào (1) được $3y^2 = 3 \\iff y = \\pm 1$, cho $(1; 1)$ và $(-1; -1)$.\n' +
        '  - Với $t = -\\frac{3}{2} \\implies x = -\\frac{3}{2}y$: Thay vào (1) được $\\left(\\frac{9}{4} - \\frac{3}{2} + 1\\right)y^2 = 3 \\iff \\frac{7}{4}y^2 = 3 \\iff y = \\pm\\frac{2\\sqrt{21}}{7}$, tương ứng $x = \\mp\\frac{3\\sqrt{21}}{7}$.\n\n' +
        'Thử lại trực tiếp cả 6 cặp số này vào hệ ban đầu đều thỏa mãn.',
      whyBox:
        'Tại sao lấy hằng số $3$ từ PT bậc 2 thế vào PT bậc 3 + bậc 1? Vì trong PT(2), $2x^3, xy^2, 3y^3$ đều bậc 3, chỉ có $6x$ là bậc 1 (lệch 2 bậc). Nhân $6x = 2x \\cdot 3 = 2x(x^2+xy+y^2)$ sẽ nâng bậc 1 lên đúng bậc 3 và triệt tiêu luôn hằng số tự do! Sau đó BẮT BUỘC phải xét $y = 0$ trước khi chia cho $y^2$ để không mất 2 nghiệm $(\\pm\\sqrt{3}; 0)$.',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Đồng bậc hóa & Hệ đối xứng',
    subtitle: 'Kiểm tra kỹ thuật bơm bậc và điều kiện nghiệm thực',
    questions: [
      {
        id: 'ds11-q1',
        prompt: 'Cho hệ $\\begin{cases} x^2 + y^2 = 5 \\\\ x^3 + y^3 = 5x + 5y \\end{cases}$, đồng bậc hóa ngay bằng biểu thức nào?',
        options: [
          'Bình phương phương trình thứ hai',
          'Thay $5 = x^2 + y^2$ vào vế phải phương trình hai: $x^3 + y^3 = (x + y)(x^2 + y^2)$',
          'Đặt $S = x + y, P = xy$ rồi thế trực tiếp $x^3 + y^3$',
          'Chia hai phương trình cho nhau',
        ],
        correctIndex: 1,
        explanation: 'Thay $5 = x^2 + y^2$ đưa cả hai vế PT(2) về bậc 3: $x^3 + y^3 = x^3 + xy^2 + x^2y + y^3 \\iff xy(x + y) = 0$.',
      },
      {
        id: 'ds11-q2',
        prompt: 'Giải một hệ đối xứng loại I ra hai nghiệm $(S; P) = (2; -3)$ và $(S; P) = (1; 2)$. Có tất cả bao nhiêu cặp nghiệm $(x; y)$ thực?',
        options: ['4 cặp', '2 cặp', '1 cặp', '0 cặp'],
        correctIndex: 1,
        explanation: 'Chỉ có 2 cặp nghiệm $(3; -1)$ và $(-1; 3)$ từ $(S; P) = (2; -3)$ (vì $2^2 - 4(-3) = 16 > 0$); cặp $(1; 2)$ bị loại vì $S^2 - 4P = 1 - 8 = -7 < 0$.',
      },
      {
        id: 'ds11-q3',
        prompt: 'Khi thu được phương trình đồng bậc $2x^3 - 3x^2y + xy^2 = 0$, bước xử lý an toàn nhất tránh mất nghiệm là:',
        options: [
          'Chia ngay hai vế cho $y^3$ và đặt $t = \\frac{x}{y}$',
          'Xét riêng $y = 0$ (thay vào hệ kiểm tra), sau đó mới xét $y \\neq 0$ và chia hai vế cho $y^3$',
          'Chia ngay hai vế cho $xy$',
          'Chuyển vế rồi bình phương',
        ],
        correctIndex: 1,
        explanation: 'Chia cho $y^3$ khi chưa xét $y = 0$ có thể làm mất nghiệm dạng $(x_0; 0)$.',
      },
    ],
  },
  exercises: [
    {
      id: 'ds11-bt1',
      title: 'Bài 1 (Đồng bậc hóa hệ bậc 2 – bậc 3)',
      source: 'Đề luyện thi Chuyên KHTN',
      statement: `Giải hệ phương trình:
$$\\begin{cases} x^2 + y^2 = 2 \\\\ x^3 + 3xy^2 = 2(x + y). \\end{cases}$$`,
      hints: [
        'Thế $2 = x^2 + y^2$ từ PT(1) vào vế phải PT(2) để đồng bậc toàn bộ về bậc 3.',
        'Rút gọn PT(2) thành $y(x - y)^2 = 0$, nhớ xét riêng trường hợp $y = 0$ trước khi kết luận.',
      ],
      solution: `**Bước 1:** Thế $2 = x^2 + y^2$ từ PT(1) vào vế phải PT(2):
$$x^3 + 3xy^2 = (x + y)(x^2 + y^2) = x^3 + xy^2 + x^2y + y^3$$
Chuyển hết sang một vế và rút gọn:
$$2xy^2 - x^2y - y^3 = 0 \\iff -y(x^2 - 2xy + y^2) = 0 \\iff y(x - y)^2 = 0$$

**Bước 2:** Xét hai trường hợp:
- **Trường hợp 1 ($y = 0$):** Thay vào PT(1) được $x^2 = 2 \\iff x = \\pm\\sqrt{2}$. Thử lại vào PT(2): $(\\pm\\sqrt{2})^3 = \\pm 2\\sqrt{2}$ (đúng). Thu được $(\\sqrt{2}; 0)$ và $(-\\sqrt{2}; 0)$.
- **Trường hợp 2 ($x = y$):** Thay vào PT(1) được $2x^2 = 2 \\iff x = \\pm 1$. Thử lại vào PT(2): $1 + 3 = 4$ (đúng). Thu được $(1; 1)$ và $(-1; -1)$.

Vậy hệ có 4 nghiệm $(x; y) \\in \\{(\\sqrt{2}; 0),\\; (-\\sqrt{2}; 0),\\; (1; 1),\\; (-1; -1)\\}$.`,
    },
    {
      id: 'ds11-bt2',
      title: 'Bài 2 (Hệ đẳng cấp bậc 2 khử hằng số)',
      source: 'Đề ôn tập Chuyên KHTN',
      statement: `Giải hệ phương trình:
$$\\begin{cases} 2x^2 + xy - y^2 = 2 \\\\ x^2 + 3xy + 2y^2 = 6. \\end{cases}$$`,
      hints: [
        'Nhân PT(1) với $3$ rồi trừ cho PT(2) để khử hằng số tự do: $3(2x^2 + xy - y^2) - (x^2 + 3xy + 2y^2) = 0$.',
        'Rút gọn thành phương trình thuần bậc 2 theo $x, y$, giải quan hệ tỉ lệ $x, y$ rồi thế lại vào PT(1).',
      ],
      solution: `**Bước 1:** Khử hằng số tự do bằng cách lấy $3 \\cdot \\text{PT(1)} - \\text{PT(2)}$:
$$3(2x^2 + xy - y^2) - (x^2 + 3xy + 2y^2) = 3 \\cdot 2 - 6 = 0$$
$$5x^2 - 5y^2 = 0 \\iff x^2 = y^2 \\iff x = y \\text{ hoặc } x = -y$$

**Bước 2:** Thế từng trường hợp vào PT(1):
- **Trường hợp 1 ($x = y$):** $2y^2 + y^2 - y^2 = 2 \\iff 2y^2 = 2 \\iff y = \\pm 1$. Thử lại PT(2): $1 + 3 + 2 = 6$ (đúng). Cho $(1; 1)$ và $(-1; -1)$.
- **Trường hợp 2 ($x = -y$):** $2y^2 - y^2 - y^2 = 2 \\iff 0 = 2$ (vô nghiệm).

Vậy hệ có 2 nghiệm $(x; y) \\in \\{(1; 1),\\; (-1; -1)\\}$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Hệ đẳng cấp & Đồng bậc hóa', level: 0, x: 340, y: 20 },
      { id: 'n1', label: 'Đối xứng loại I & II', level: 1, x: 100, y: 140 },
      { id: 'n2', label: 'Đồng bậc hóa', level: 1, x: 340, y: 140 },
      { id: 'n3', label: 'Bẫy mất nghiệm', level: 1, x: 580, y: 140 },
      { id: 'n1-1', label: 'S² ≥ 4P (I); trừ vế tách (x − y) (II)', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: 'Thế hằng số từ PT bậc 2 vào PT bậc 3', level: 2, x: 320, y: 260 },
      { id: 'n3-1', label: 'Xét y = 0 trước khi chia y^k', level: 2, x: 580, y: 260 },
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
