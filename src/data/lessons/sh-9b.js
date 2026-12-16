export default {
  id: 'sh-9b',
  title: 'Định lý Thặng dư Trung Hoa (CRT) sơ cấp & Lùi vô hạn Fermat',
  part: 3,
  subject: 'Số học',
  level: 'Phân loại 8–10',
  examWeight: '1.5 – 2.0 điểm (Câu phân loại Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  summary30s: {
    targetQuestion: 'Câu phân loại Số học (Vòng 2 Toán Chuyên KHTN)',
    points: '1,5 – 2,0 điểm',
    coreIdea: '**CRT** giải hệ đồng dư khi các mô-đun **đôi một nguyên tố cùng nhau** (như bài toán đếm quân Hàn Tín); **Lùi vô hạn** chọn nghiệm nguyên dương có tổng nhỏ nhất rồi tạo ra bộ nghiệm nhỏ hơn để gây mâu thuẫn!',
  },
  symbolGlossary: [
    {
      symbol: 'Hệ đồng dư CRT',
      meaning: 'Tìm số nguyên $x$ thỏa mãn đồng thời nhiều phép chia có dư: $\\begin{cases} x \\equiv r_1 \\pmod{m_1} \\\\ x \\equiv r_2 \\pmod{m_2} \\end{cases}$ với $\\gcd(m_1, m_2) = 1$.',
      tinyExample: '$x$ chia $3$ dư $2$, chia $5$ dư $3 \\implies x \\equiv 8 \\pmod{15}$.',
    },
    {
      symbol: 'Lùi vô hạn Fermat (Infinite Descent)',
      meaning: 'Giả sử phương trình có nghiệm nguyên dương; chọn bộ nghiệm **nhỏ nhất**, rồi bằng biến đổi số học chỉ ra một bộ nghiệm nguyên dương **nhỏ hơn nữa** $\\implies$ mâu thuẫn vì số nguyên dương không thể giảm mãi vô tận!',
      tinyExample: 'Từ $x^2 + y^2 = 3z^2$ suy ra $3 \\mid x, y, z$, đặt $x = 3x_1, y = 3y_1, z = 3z_1$ được bộ $(x_1, y_1, z_1)$ nhỏ hơn $3$ lần!',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1 — Bài toán đếm quân Hàn Tín số nhỏ)',
    statement: 'Tìm số tự nhiên $x$ nhỏ nhất sao cho $x$ chia cho $3$ dư $2$ và $x$ chia cho $5$ dư $3$.',
    steps: [
      'Bước 1: Vì $x$ chia $5$ dư $3$, liệt kê các số tự nhiên từ nhỏ lên lớn: $3, 8, 13, 18, \\dots$',
      'Bước 2: Kiểm tra phép chia cho $3$: $3 \\vdots 3$ (loại), $8 = 3 \\cdot 2 + 2$ (chia $3$ dư $2$, **nhận ngay $x = 8$!**).',
      'Bước 3: Do $\\gcd(3, 5) = 1$, mọi nghiệm khác đều có dạng $x = 8 + 15k$ ($k \\in \\mathbb{N}$), tức $x \\equiv 8 \\pmod{15}$.',
    ],
  },
  mustProveBox: [
    '**Điều kiện bắt buộc của CRT:** Các mô-đun $m_1, m_2, \\dots, m_k$ phải **đôi một nguyên tố cùng nhau**. Trong bài thi KHTN, với 2 hoặc 3 mô-đun, không cần gọi tên CRT cao siêu — chỉ cần giải trực tiếp bằng cách đặt $x = m_1 t + r_1$ rồi thế vào đồng dư thứ hai là ăn trọn điểm!',
    '**Kỷ luật Lùi vô hạn Fermat:** Khi tạo ra bộ nghiệm mới $(x_1, y_1, z_1)$ nhỏ hơn bộ cực tiểu $(x_0, y_0, z_0)$, **bắt buộc** phải chứng minh $x_1, y_1, z_1$ vẫn là **số nguyên dương** (hoặc cùng thuộc tập đang xét), nếu quên chứng minh $> 0$ sẽ mất điểm logic!',
  ],
  mistakeCompare: [
    {
      wrong: 'Thấy hệ $\\begin{cases} x \\equiv 1 \\pmod 4 \\\\ x \\equiv 2 \\pmod 6 \\end{cases}$ liền kết luận theo CRT luôn có nghiệm.',
      right: 'Ở đây $\\gcd(4, 6) = 2 \\neq 1$! Thực tế $x$ lẻ (từ $\\pmod 4$) không thể chia $6$ dư $2$ (chẵn) $\\implies$ vô nghiệm!',
    },
    {
      wrong: 'Trong Lùi vô hạn, chỉ nói *"lùi mãi được bộ nghiệm nhỏ hơn"* mà không chọn bộ nghiệm nhỏ nhất từ đầu.',
      right: 'Luôn mở đầu bằng: *"Giả sử phương trình có nghiệm nguyên dương. Chọn bộ nghiệm $(x_0, y_0, z_0)$ sao cho $x_0 + y_0 + z_0$ nhỏ nhất"* để chốt mâu thuẫn chỉ trong 1 bước!',
    },
  ],
  callouts: [
    {
      type: 'intuition',
      title: 'Hình dung đơn giản trước khi vào định lý',
      content: `- **Thặng dư Trung Hoa (Đếm quân Hàn Tín):** Tướng quân Hàn Tín không đếm từng người lính mà cho xếp hàng $3$, hàng $5$, hàng $7$ rồi nhìn số lính lẻ ở mỗi hàng để tính ra đúng quân số! Muốn tính ngược được duy nhất trong chu kỳ $3 \\cdot 5 \\cdot 7 = 105$, điều kiện bắt buộc là các cỡ hàng $3, 5, 7$ không được có ước chung lớn hơn $1$.
- **Lùi vô hạn Fermat:** Tưởng tượng có một chiếc cầu thang số nguyên dương đi xuống, bậc thấp nhất là $1$ (không thể tụt xuống mãi vô tận được). Nếu bạn chứng minh được cứ đứng ở một bậc bất kỳ là lại tụt xuống được bậc thấp hơn nữa, thì chiếc cầu thang đó không tồn tại nghiệm nào hết!`,
    },
    {
      type: 'theorem',
      title: 'Định lý CRT sơ cấp & Khung trình bày Lùi vô hạn',
      content: `- **CRT cho $k$ mô-đun đôi một nguyên tố cùng nhau ($\\gcd(m_i, m_j) = 1$):** Hệ đồng dư
$$\\begin{cases} x \\equiv r_1 \\pmod{m_1} \\\\ x \\equiv r_2 \\pmod{m_2} \\\\ \\dots \\\\ x \\equiv r_k \\pmod{m_k} \\end{cases}$$
  luôn có **duy nhất một nghiệm** theo mô-đun $M = m_1 m_2 \\cdots m_k$.
- **Khung Lùi vô hạn Fermat:**
  1. Giả sử có nghiệm khác $(0; 0; 0)$, chọn bộ nghiệm nguyên dương $(x_0, y_0, z_0)$ có tổng $x_0 + y_0 + z_0$ (hoặc một biến) nhỏ nhất.
  2. Dùng $\\pmod p$ (thường là $\\pmod 3, \\pmod 4, \\pmod 8$ hoặc bổ đề $4k+3$) chứng minh tất cả các biến cùng chia hết cho $p$.
  3. Đặt $x_0 = p x_1, y_0 = p y_1, z_0 = p z_1$ thu được bộ nghiệm nguyên dương mới nhỏ hơn $p$ lần $\\implies$ mâu thuẫn!`,
    },
  ],
  examples: [
    {
      id: 'sh9b-ex1',
      title: 'Ví dụ 1 (CRT sơ cấp — Chứng minh tồn tại $n$ liên tiếp đều là hợp số)',
      statement: `Tìm một bộ $3$ số tự nhiên liên tiếp sao cho số thứ nhất chia hết cho $2$, số thứ hai chia hết cho $3$, và số thứ ba chia hết cho $5$ (hãy tìm số đầu tiên nhỏ nhất $> 0$).`,
      hint: `Gọi số đầu tiên là $x$: $x \\equiv 0 \\pmod 2$, $x + 1 \\equiv 0 \\pmod 3 \\iff x \\equiv 2 \\pmod 3$, $x + 2 \\equiv 0 \\pmod 5 \\iff x \\equiv 3 \\pmod 5$.`,
      solution: `- Gọi số thứ nhất là $x \\in \\mathbb{N}^*$. Theo đề bài ta có hệ đồng dư:
$$\\begin{cases} x \\equiv 0 \\pmod 2 \\\\ x \\equiv 2 \\pmod 3 \\\\ x \\equiv 3 \\pmod 5. \\end{cases}$$
- Từ $x \\equiv 3 \\pmod 5$ và $x \\equiv 2 \\pmod 3$: như Ví dụ Khởi động, ta tìm được $x \\equiv 8 \\pmod{15}$, tức $x = 15k + 8$ ($k \\in \\mathbb{N}$).
- Kết hợp điều kiện $x$ chẵn ($x \\equiv 0 \\pmod 2$):
  - $k = 0 \\implies x = 8$ (chẵn, **thỏa mãn ngay!**).
- Kiểm tra lại $3$ số liên tiếp $8, 9, 10$: $8 \\vdots 2$, $9 \\vdots 3$, $10 \\vdots 5$.
- **Kết luận:** Bộ $3$ số nhỏ nhất là $8, 9, 10$ (tổng quát là $x \\equiv 8 \\pmod{30}$).`,
      whyBox: [
        {
          step: 'Mẹo giải nhanh hệ đồng dư 3 phương trình không cần công thức dài dòng',
          reason: 'Luôn bắt đầu từ mô-đun **lớn nhất** ($\\pmod 5$) để liệt kê ít bước nhất: $3, 8, 13\\dots$, kiểm tra nhanh gặp ngay $8$ thỏa $\\pmod 3$ và chẵn $\\pmod 2$!',
        },
      ],
    },
    {
      id: 'sh9b-ex2',
      title: 'Ví dụ 2 (Lùi vô hạn Fermat chuẩn đề thi Chuyên)',
      statement: `Tìm tất cả các bộ số nguyên $(x; y; z)$ thỏa mãn phương trình:
$$x^2 + y^2 + z^2 = 2xyz$$`,
      hint: `Xét $\\pmod{4}$: với mọi $n \\in \\mathbb{Z}$, $n^2 \\pmod 4 \\in \\{0; 1\\}$. Vì vế phải $2xyz$ chẵn nên không thể có đúng $1$ hoặc $3$ số lẻ; nếu có $2$ số lẻ thì vế trái $\\equiv 2 \\pmod 4$ trong khi vế phải $\\equiv 0 \\pmod 4$ (vô lý!). Vậy cả $x, y, z$ đều chẵn.`,
      solution: `- Trước hết, $x = y = z = 0$ là một nghiệm.
- Giả sử phương trình có nghiệm $(x; y; z) \\neq (0; 0; 0)$. Khi đó $(|x|; |y|; |z|)$ cũng có tổng bình phương chẵn; giả sử ngược lại tồn tại nghiệm khác $(0;0;0)$, chọn bộ nghiệm $(x; y; z)$ có $|x| + |y| + |z| > 0$ **nhỏ nhất**.
- Xét tính chẵn lẻ: vế phải $2xyz$ là số chẵn nên tổng $x^2 + y^2 + z^2$ chẵn, suy ra trong $3$ số $x, y, z$ có $0$ hoặc $2$ số lẻ:
  - Nếu có đúng $2$ số lẻ và $1$ số chẵn: $x^2 + y^2 + z^2 \\equiv 1 + 1 + 0 = 2 \\pmod{4}$. Trong khi đó vì có $1$ số chẵn nên $2xyz \\equiv 0 \\pmod{4}$, vô lý!
  - Vậy bắt buộc **cả $3$ số $x, y, z$ đều chẵn**.
- Đặt $x = 2x_1,\\; y = 2y_1,\\; z = 2z_1$ ($x_1, y_1, z_1 \\in \\mathbb{Z}$). Thay vào phương trình:
$$4(x_1^2 + y_1^2 + z_1^2) = 16x_1 y_1 z_1 \\implies x_1^2 + y_1^2 + z_1^2 = 4x_1 y_1 z_1.$$
- Lý luận tương tự $\\pmod 4$ ở trên, ta lại suy ra $x_1, y_1, z_1$ đều chẵn (hoặc nếu tiếp tục chia $2$ mãi cho bậc lũy thừa của $2$): tổng $|x_1| + |y_1| + |z_1| = \\frac{|x| + |y| + |z|}{2} < |x| + |y| + |z|$... *(Chính xác hơn: với $x^2 + y^2 + z^2 = 2^k xyz$, mỗi lần chia $2$ thì bậc của $2$ ở vế phải tăng thêm $1$ thành $4, 8, 16\\dots$ nhưng lập luận chẵn lẻ vẫn ép $x_i, y_i, z_i$ đều chẵn mãi!)*.
- **Cách trình bày cực gọn bằng định nghĩa $v_2$ hoặc lùi vô hạn chuẩn:** Chọn $k = \\min(v_2(x), v_2(y), v_2(z))$ (khi viết ở dạng tổng quát), hoặc ngay ở bước $x_1^2 + y_1^2 + z_1^2 = 4x_1 y_1 z_1$ chứng minh $(x_1, y_1, z_1)$ cũng đều chẵn (vì nếu 2 lẻ 1 chẵn thì $VT \\equiv 2 \\pmod 4$, còn $VP \\equiv 0 \\pmod 4$), từ đó $x_1 = 2x_2\\dots$ dẫn đến vô hạn bước chia đôi một số nguyên dương $> 0$ (mâu thuẫn!).
- Vậy nghiệm nguyên duy nhất là $(x; y; z) = (0; 0; 0)$.`,
      whyBox: [
        {
          step: 'Tại sao chọn xét $\\pmod 4$ ở bài $x^2 + y^2 + z^2 = 2xyz$?',
          reason: 'Vì nếu chỉ xét $\\pmod 2$, trường hợp "2 số lẻ, 1 số chẵn" vẫn có tổng bình phương chẵn ($1 + 1 + 0 = 2$ chẵn), chưa loại được! Nâng lên $\\pmod 4$ thì $1 + 1 + 0 = 2 \\not\\equiv 0 \\pmod 4$, loại sạch trường hợp 2 lẻ 1 chẵn chỉ trong 1 dòng!',
        },
      ],
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: CRT sơ cấp & Lùi vô hạn',
    subtitle: 'Kiểm tra điều kiện CRT và kỹ thuật chọn cực tiểu trong lùi vô hạn',
    questions: [
      {
        id: 'sh9b-q1',
        prompt: 'Số nguyên dương $x$ nhỏ nhất thỏa mãn $x$ chia $4$ dư $1$ và chia $5$ dư $2$ là bao nhiêu?',
        options: ['$7$', '$13$', '$17$', '$21$'],
        correctIndex: 2,
        explanation: 'Liệt kê các số chia $5$ dư $2$: $2, 7, 12, 17\\dots$ Thấy $17 = 4 \\cdot 4 + 1$ chia $4$ dư $1$. Vậy $x = 17$.',
      },
      {
        id: 'sh9b-q2',
        prompt: 'Điều kiện bắt buộc để hệ đồng dư theo CRT luôn có nghiệm duy nhất theo mô-đun $m_1 m_2 \\cdots m_k$ là gì?',
        options: [
          'Các mô-đun phải là số nguyên tố',
          'Các mô-đun phải đôi một nguyên tố cùng nhau',
          'Các số dư phải bằng nhau',
          'Các mô-đun phải cùng chẵn',
        ],
        correctIndex: 1,
        explanation: 'CRT yêu cầu $\\gcd(m_i, m_j) = 1$ với mọi $i \\neq j$ (đôi một nguyên tố cùng nhau).',
      },
      {
        id: 'sh9b-q3',
        prompt: 'Bản chất của phương pháp Lùi vô hạn Fermat để chứng minh phương trình vô nghiệm nguyên dương là gì?',
        options: [
          'Thử hết các số từ $1$ đến $100$',
          'Chọn nghiệm nguyên dương nhỏ nhất rồi chỉ ra một nghiệm nguyên dương khác còn nhỏ hơn nữa $\\implies$ mâu thuẫn',
          'Chứng minh nghiệm là số vô tỉ',
          'Dùng bất đẳng thức AM-GM',
        ],
        correctIndex: 1,
        explanation: 'Tập số nguyên dương luôn có phần tử nhỏ nhất (không thể giảm mãi vô tận), nên tạo ra nghiệm nhỏ hơn nghiệm nhỏ nhất là mâu thuẫn!',
      },
    ],
  },
  exercises: [
    {
      id: 'sh9b-bt1',
      title: 'Bài 1 (Bài toán đếm quân Hàn Tín)',
      source: 'Ôn thi Số học KHTN',
      statement: `Tìm số tự nhiên $x$ nhỏ nhất có $3$ chữ số sao cho khi chia $x$ cho $3, 5, 7$ lần lượt được các số dư là $2, 3, 2$.`,
      hints: [
        'Gợi ý 1 (Hướng mở): Ghép 2 điều kiện dễ nhất trước: $x \\equiv 2 \\pmod 3$ và $x \\equiv 2 \\pmod 7$ có cùng số dư $2$!',
        'Gợi ý 2 (Nút thắt): Suy ra $x - 2$ chia hết cho cả $3$ và $7$, tức $x \\equiv 2 \\pmod{21}$. Viết $x = 21k + 2$ rồi lọc chia $5$ dư $3$.',
      ],
      solution: `- Vì $x$ chia $3$ dư $2$ và chia $7$ dư $2$ nên $(x - 2) \\vdots 3$ và $(x - 2) \\vdots 7$. Do $\\gcd(3, 7) = 1 \\implies (x - 2) \\vdots 21$, tức $x = 21k + 2$ ($k \\in \\mathbb{N}$).
- Lại có $x$ chia $5$ dư $3 \\implies 21k + 2 \\equiv 3 \\pmod 5 \\iff k \\equiv 1 \\pmod 5$, tức $k = 5m + 1$.
- Thay lại: $x = 21(5m + 1) + 2 = 105m + 23$.
- Với $m = 0 \\implies x = 23$ (2 chữ số); với $m = 1 \\implies x = 128$ (số nhỏ nhất có 3 chữ số!).`,
    },
    {
      id: 'sh9b-bt2',
      title: 'Bài 2 (Lùi vô hạn Fermat)',
      source: 'Ôn thi Số học KHTN Vòng 2',
      statement: `Chứng minh rằng phương trình $x^3 + 2y^3 = 4z^3$ không có nghiệm nguyên $(x; y; z)$ nào khác $(0; 0; 0)$.`,
      hints: [
        'Gợi ý 1 (Hướng mở): Giả sử có nghiệm khác $(0; 0; 0)$, chọn bộ nghiệm $(x; y; z)$ có $|x| + |y| + |z|$ nhỏ nhất.',
        'Gợi ý 2 (Nút thắt): Từ vế phải chẵn suy ra $x$ chẵn ($x = 2x_1$), thế vào chia cho $2$ suy ra $y$ chẵn ($y = 2y_1$), tiếp tục suy ra $z$ chẵn ($z = 2z_1$) $\\implies$ tạo bộ nghiệm nhỏ hơn $2$ lần!',
      ],
      solution: `- Giả sử phương trình có nghiệm khác $(0; 0; 0)$, chọn bộ $(x; y; z)$ có $|x| + |y| + |z| > 0$ nhỏ nhất.
- Vì $2y^3$ và $4z^3$ chẵn nên $x^3$ chẵn $\\implies x$ chẵn. Đặt $x = 2x_1$ ($x_1 \\in \\mathbb{Z}$).
- Thay vào: $8x_1^3 + 2y^3 = 4z^3 \\iff 4x_1^3 + y^3 = 2z^3$. Suy ra $y^3$ chẵn $\\implies y = 2y_1$.
- Thay tiếp: $4x_1^3 + 8y_1^3 = 2z^3 \\iff 2x_1^3 + 4y_1^3 = z^3$. Suy ra $z^3$ chẵn $\\implies z = 2z_1$.
- Thay vào được $x_1^3 + 2y_1^3 = 4z_1^3$, với $|x_1| + |y_1| + |z_1| = \\frac{|x|+|y|+|z|}{2} < |x|+|y|+|z|$ (mâu thuẫn!).
- Vậy nghiệm nguyên duy nhất là $(0; 0; 0)$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'CRT sơ cấp & Lùi vô hạn Fermat', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Thặng dư Trung Hoa (CRT)', level: 1, x: 70, y: 140 },
      { id: 'n2', label: 'Lùi vô hạn Fermat', level: 1, x: 430, y: 140 },
      { id: 'n1-1', label: 'Các mô-đun đôi một (mᵢ, mⱼ) = 1', level: 2, x: 30, y: 260 },
      { id: 'n2-1', label: 'Chọn cực tiểu → tạo bộ nhỏ hơn ⇒ Vô lý', level: 2, x: 420, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'n1', target: 'n1-1' },
      { id: 'e4', source: 'n2', target: 'n2-1' },
    ],
  },
};
