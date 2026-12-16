export default {
  id: 'ds-4',
  title: 'Hệ PT ẩn cấu trúc & Chứng minh nhân tử vô nghiệm',
  part: 3,
  subject: 'Đại số & BĐT',
  level: 'Nâng cao',
  examWeight: '1.5 – 2.0 điểm (Câu I.2 Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  summary30s: {
    examTarget: 'Câu 1 Vòng 2 Chuyên KHTN (1.5 – 2.0 điểm)',
    coreIdea: 'Khi gặp hệ không đối xứng hoặc hệ hoán vị vòng quanh có dạng $f(x) = f(y)$, tuyệt đối KHÔNG dùng đạo hàm — hãy tách nhân tử $(x - y)$ rồi chứng minh phần ngoặc còn lại luôn dương bằng tổng các bình phương hoặc 2 tam thức $\\Delta < 0$.',
  },
  symbolGlossary: [
    {
      symbol: '$f(x) = f(y) \\implies x = y$',
      meaning: 'Kỹ thuật chứng minh hàm đơn điệu thuần THCS: chuyển vế $f(x) - f(y) = 0$, rút $(x - y)$ và chứng minh nhân tử còn lại $> 0$.',
      example: '$x^3 + x = y^3 + y \\iff (x - y)(x^2 + xy + y^2 + 1) = 0 \\implies x = y$.',
    },
    {
      symbol: 'Hệ hoán vị vòng quanh',
      meaning: 'Hệ 3 ẩn $(x, y, z)$ giữ nguyên khi xoay vòng $x \\to y \\to z \\to x$ (nhưng KHÔNG giữ nguyên khi chỉ đổi 2 ẩn $x \\leftrightarrow y$).',
      example: 'Với hệ hoán vị vòng quanh, chỉ được giả sử $x = \\max\\{x, y, z\\}$, KHÔNG được giả sử $x \\ge y \\ge z$.',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Tách bình phương thay thế đạo hàm',
    statement: 'Chứng minh rằng nếu $x^3 + 2x = y^3 + 2y$ thì $x = y$ (thuần THCS, không dùng đạo hàm).',
    steps: [
      'Chuyển vế và nhóm nhân tử chung: $(x^3 - y^3) + 2(x - y) = 0$.',
      'Đặt $(x - y)$ ra ngoài: $(x - y)(x^2 + xy + y^2 + 2) = 0$.',
      'Tách bình phương phần trong ngoặc: $x^2 + xy + y^2 + 2 = \\left(x + \\frac{y}{2}\\right)^2 + \\frac{3}{4}y^2 + 2 \\ge 2 > 0$.',
      'Vì phần trong ngoặc luôn dương nên bắt buộc $x - y = 0 \\iff x = y$.',
    ],
  },
  mustProveBox: [
    'Tuyệt đối KHÔNG dùng đạo hàm $f\'(t) > 0$ trong bài thi vào 10; luôn dùng biến đổi lớp 8–9 đặt $(x - y)$ ra ngoài và chứng minh ngoặc còn lại dương bằng bình phương hoặc $\\Delta < 0$.',
    'Với hệ hoán vị vòng quanh 3 ẩn $(x, y, z)$, chỉ được giả sử $x = \\max\\{x, y, z\\}$ (hoặc $\\min$), tuyệt đối không giả sử $x \\ge y \\ge z$ vì không đổi chỗ 2 ẩn tùy ý được.',
  ],
  mistakeCompare: [
    {
      wrong: 'Gặp hệ hoán vị vòng quanh $x^2 + y = 2z,\\; y^2 + z = 2x,\\; z^2 + x = 2y$ rồi viết "Không mất tính tổng quát giả sử $x \\ge y \\ge z$".',
      right: 'Chỉ được viết "Không mất tính tổng quát giả sử $x = \\max\\{x, y, z\\}$" (khi đó biết $x \\ge y$ và $x \\ge z$, nhưng chưa biết $y \\ge z$ hay $y < z$).',
    },
    {
      wrong: 'Gặp đa thức bậc 4 như $7y^4 + 9y^3 + 34y^2 + 21y + 37$ rồi ghi "vô nghiệm" hoặc bấm máy tính báo vô nghiệm.',
      right: 'Tách tường minh thành tổng hai tam thức bậc hai $y^2(7y^2 + 9y + 4) + (30y^2 + 21y + 37)$ và chỉ rõ cả hai có $\\Delta < 0$, hệ số $a > 0$.',
    },
  ],
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào công thức',
      content: `- Đôi khi một hệ phương trình không đối xứng, thế vào nhau lại ra phương trình bậc $4$ hoặc bậc $5$ trông rất đáng sợ. Nhưng đề thi KHTN không đánh đố vô lý: phương trình bậc $5$ đó gần như chắc chắn có một nghiệm đẹp (như $y = 1$).
- Việc của bạn chỉ là nhẩm nghiệm $y = 1$, chia đa thức để tách $(y - 1)$ ra ngoài. Phần bậc $4$ còn lại thì tách khéo thành **tổng của hai cái "bình phương cộng số dương"** (hai tam thức bậc 2 có $\\Delta < 0$) — thế là nó luôn dương, chẳng còn nghiệm nào khác!`,
    },
    {
      type: 'theorem',
      title: 'Kỹ thuật cốt lõi',
      content: `- **Khử cụm đối xứng trước khi thế:** Từ $x + y + xy = 3$, ta vừa có $3 - xy = x + y$, vừa có $(x + 1)(y + 1) = 4 \\implies x = \\frac{3 - y}{y + 1}$ (với $y \\ne -1$).
- **Chứng minh đa thức bậc $4$ vô nghiệm:** Tách $ay^4 + by^3 + cy^2 + dy + e = y^2(ay^2 + by + k) + ((c-k)y^2 + dy + e)$ sao cho cả hai tam thức bậc $2$ đều có hệ số đầu dương và $\\Delta < 0$.`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy hệ có $x + y + xy = 3$ đi kèm phương trình bậc $3$ không đối xứng:** Thử nhẩm nghiệm $(1; 1)$ trước để biết chắc lát nữa sẽ có nhân tử $(y - 1)$, sau đó rút $x$ theo $y$ thế thẳng vào.`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Quên kiểm tra $y + 1 \\ne 0$** trước khi chia để rút $x = \\frac{3 - y}{y + 1}$.
- **Chỉ nói "phương trình bậc 4 vô nghiệm" mà không chứng minh:** Bắt buộc phải tách thành tổng hai tam thức bậc hai có $\\Delta < 0$ (hoặc tổng các bình phương cộng số dương) mới được chấm trọn điểm.`,
    },
  ],
  examples: [
    {
      id: 'ds4-ex1',
      title: 'Ví dụ (Đề chính thức Chuyên KHTN 2025 Vòng 2 – Câu I.2)',
      statement: `Giải hệ phương trình:
$$\\begin{cases} x + y + xy = 3, \\\\ 1 + 12(x + y) = 7y^3 + 6xy(y + 3 - xy). \\end{cases}$$`,
      hint: `Thay $3 - xy = x + y$ vào phương trình (2) cho gọn trước, rồi rút $x = \\frac{3 - y}{y + 1}$ thay vào (2). Quy đồng sẽ ra phương trình bậc $5$ có nhân tử $(y - 1)$.`,
      solution: `- Từ phương trình thứ nhất, ta có $x + y = 3 - xy$ và $(x + 1)(y + 1) = 4$. Suy ra $y + 1 \\ne 0$ (vì nếu $y = -1$ thì $0 = 4$, vô lý) và:
$$x = \\frac{3 - y}{y + 1}$$
- Thay $y + 3 - xy = y + (x + y) = x + 2y$ vào phương trình thứ hai:
$$1 + 12(x + y) = 7y^3 + 6xy(x + 2y)$$
- Thay $x = \\frac{3 - y}{y + 1}$ vào phương trình trên và quy đồng mẫu dương $(y + 1)^2 > 0$:
$$(y + 1)^2 + 12(y + 1)(3 - y + y^2 + y) = 7y^3(y + 1)^2 + 6y(3 - y)(3 - y + 2y^2 + 2y)$$
- Khai triển và chuyển hết sang một vế:
$$7y^5 + 2y^4 + 25y^3 - 13y^2 + 16y - 37 = 0$$
$$\\iff (y - 1)\\left(7y^4 + 9y^3 + 34y^2 + 21y + 37\\right) = 0$$
- Xét biểu thức bậc $4$:
$$7y^4 + 9y^3 + 34y^2 + 21y + 37 = y^2(7y^2 + 9y + 4) + (30y^2 + 21y + 37)$$
  Ta có:
  - $7y^2 + 9y + 4 = 7\\left(y + \\frac{9}{14}\\right)^2 + \\frac{31}{28} > 0,\\; \\forall y \\in \\mathbb{R}$ (vì $\\Delta_1 = 9^2 - 4\\cdot 7\\cdot 4 = -31 < 0$).
  - $30y^2 + 21y + 37 = 30\\left(y + \\frac{7}{20}\\right)^2 + \\frac{1333}{40} > 0,\\; \\forall y \\in \\mathbb{R}$ (vì $\\Delta_2 = 21^2 - 4\\cdot 30\\cdot 37 = -3999 < 0$).
  Suy ra $7y^4 + 9y^3 + 34y^2 + 21y + 37 > 0,\\; \\forall y \\in \\mathbb{R}$.
- Do đó $y - 1 = 0 \\iff y = 1 \\implies x = \\frac{3 - 1}{1 + 1} = 1$.
- Thử lại thấy $(x; y) = (1; 1)$ thỏa mãn. Vậy hệ có nghiệm duy nhất $(x; y) = (1; 1)$.`,
      whyBox:
        'Tại sao trong biểu thức $7y^4 + 9y^3 + 34y^2 + 21y + 37$ lại biết tách $34y^2 = 4y^2 + 30y^2$? Mẹo nháp rất dễ: nhóm hai hạng tử đầu $7y^4 + 9y^3 = y^2(7y^2 + 9y + k)$. Để $7y^2 + 9y + k$ luôn dương thì $\\Delta = 81 - 28k < 0 \\implies k > \\frac{81}{28} \\approx 2.89$. Chọn ngay số nguyên $k = 4$ cho đẹp, phần còn lại $30y^2 + 21y + 37$ kiểm tra $\\Delta = 21^2 - 4\\cdot 30\\cdot 37 < 0$ là xong!',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh: Nhân tử vô nghiệm & Hệ hoán vị (THCS)',
    questions: [
      {
        id: 'ds4-q1',
        prompt: 'Khi giải hệ hoán vị vòng quanh 3 ẩn $(x, y, z)$, giả sử nào sau đây là ĐÚNG về mặt logic?',
        options: [
          'Giả sử $x \\ge y \\ge z$',
          'Giả sử $x = \\max\\{x, y, z\\}$ (tức $x \\ge y$ và $x \\ge z$)',
          'Giả sử $x = y = z$ ngay từ đầu',
          'Giả sử $x > 0, y > 0, z > 0$',
        ],
        correctIndex: 1,
        explanation: 'Hệ hoán vị vòng quanh chỉ giữ nguyên khi xoay vòng $(x, y, z) \\to (y, z, x)$, nên chỉ đưa được số lớn nhất lên vị trí $x$, không sắp thứ tự cả $y$ và $z$.',
      },
      {
        id: 'ds4-q2',
        prompt: 'Muốn chứng minh $x^3 + 5x = y^3 + 5y \\implies x = y$ bằng kiến thức THCS, ta phân tích hiệu hai vế thành:',
        options: [
          '$(x - y)(x^2 - xy + y^2 + 5) = 0$',
          '$(x - y)(x^2 + xy + y^2 + 5) = 0$',
          '$(x + y)(x^2 - xy + y^2 + 5) = 0$',
          'Dùng đạo hàm $f\'(t) = 3t^2 + 5 > 0$',
        ],
        correctIndex: 1,
        explanation: '$x^3 - y^3 + 5(x - y) = (x - y)(x^2 + xy + y^2 + 5) = 0$, với $x^2 + xy + y^2 + 5 = (x + \\frac{y}{2})^2 + \\frac{3}{4}y^2 + 5 > 0$.',
      },
      {
        id: 'ds4-q3',
        prompt: 'Để tách $3y^4 + 6y^3 + 11y^2 + 4y + 5$ thành $y^2(3y^2 + 6y + k) + ((11-k)y^2 + 4y + 5)$ sao cho ngoặc đầu luôn dương, giá trị nguyên nhỏ nhất của $k$ là:',
        options: ['$k = 2$', '$k = 3$', '$k = 4$', '$k = 5$'],
        correctIndex: 2,
        explanation: 'Cần $\\Delta\' = 3^2 - 3k = 9 - 3k < 0 \\iff k > 3$, nên số nguyên nhỏ nhất là $k = 4$.',
      },
    ],
  },
  exercises: [
    {
      id: 'ds4-bt1',
      title: 'Bài 1 (Tách đa thức bậc 4 vô nghiệm)',
      source: 'Luyện tập chuẩn Vòng 2 KHTN',
      statement: `Chứng minh rằng phương trình $2y^4 + 3y^3 + 10y^2 + 4y + 5 = 0$ vô nghiệm trên $\\mathbb{R}$.`,
      hints: [
        'Nhóm $2y^4 + 3y^3$ với $ky^2$ sao cho $2y^2 + 3y + k$ có $\\Delta = 9 - 8k < 0$ (chọn $k = 2$).',
        'Kiểm tra phần còn lại $(10 - 2)y^2 + 4y + 5 = 8y^2 + 4y + 5$ cũng có $\\Delta\' < 0$.',
      ],
      solution: `**Bước 1:** Tách $10y^2 = 2y^2 + 8y^2$, ta viết vế trái thành:
$$2y^4 + 3y^3 + 10y^2 + 4y + 5 = y^2(2y^2 + 3y + 2) + (8y^2 + 4y + 5)$$

**Bước 2:** Đánh giá từng phần bằng biến đổi bình phương (hoặc $\\Delta < 0$):
- $2y^2 + 3y + 2 = 2\\left(y + \\frac{3}{4}\\right)^2 + \\frac{7}{8} > 0$ với mọi $y \\in \\mathbb{R}$.
- $8y^2 + 4y + 5 = 8\\left(y + \\frac{1}{4}\\right)^2 + \\frac{9}{2} > 0$ với mọi $y \\in \\mathbb{R}$.

**Bước 3:** Suy ra $y^2(2y^2 + 3y + 2) + (8y^2 + 4y + 5) > 0$ với mọi $y \\in \\mathbb{R}$. Vậy phương trình đã cho vô nghiệm.`,
    },
    {
      id: 'ds4-bt2',
      title: 'Bài 2 (Hệ hoán vị vòng quanh thuần THCS)',
      source: 'Đề luyện thi Chuyên KHTN',
      statement: `Giải hệ phương trình:
$$\\begin{cases} x^3 + 3x = y^3 + 3y \\\\ y^3 + 3y = z^3 + 3z \\\\ x + y + z = 6. \\end{cases}$$`,
      hints: [
        'Từ PT(1), chuyển vế $x^3 - y^3 + 3(x - y) = 0$ rồi đặt $(x - y)$ ra ngoài (tuyệt đối không dùng đạo hàm).',
        'Chứng minh $x^2 + xy + y^2 + 3 > 0$ để suy ra $x = y$; tương tự $y = z$, rồi thay vào PT(3).',
      ],
      solution: `**Bước 1:** Từ phương trình thứ nhất:
$$(x^3 - y^3) + 3(x - y) = 0 \\iff (x - y)(x^2 + xy + y^2 + 3) = 0$$
Ta có:
$$x^2 + xy + y^2 + 3 = \\left(x + \\frac{y}{2}\\right)^2 + \\frac{3}{4}y^2 + 3 \\ge 3 > 0$$
Do đó $x - y = 0 \\iff x = y$.

**Bước 2:** Làm hoàn toàn tương tự với phương trình thứ hai:
$$(y - z)(y^2 + yz + z^2 + 3) = 0 \\implies y = z$$

**Bước 3:** Suy ra $x = y = z$. Thay vào phương trình thứ ba: $3x = 6 \\iff x = 2$.
Vậy hệ có nghiệm duy nhất $(x; y; z) = (2; 2; 2)$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Hệ ẩn cấu trúc & PT bậc cao', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Thế ẩn gọn', level: 1, x: 70, y: 140 },
      { id: 'n2', label: 'Xử lý đa thức bậc 4', level: 1, x: 430, y: 140 },
      { id: 'n1-1', label: 'Rút 3 - xy = x + y trước khi thế', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: 'Tách (y - 1) rồi chia thành 2 tam thức Δ < 0', level: 2, x: 430, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'n1', target: 'n1-1' },
      { id: 'e4', source: 'n2', target: 'n2-1' },
    ],
  },
};
