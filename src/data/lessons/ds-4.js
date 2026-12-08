export default {
  id: 'ds-4',
  title: 'Hệ PT ẩn cấu trúc & Chứng minh nhân tử vô nghiệm',
  part: 1,
  subject: 'Đại số & BĐT',
  level: 'Nâng cao',
  examWeight: '1.5 – 2.0 điểm (Câu I.2 Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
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
    },
  ],
  exercises: [
    {
      id: 'ds4-bt1',
      title: 'Bài 1',
      source: 'Luyện tập tách tam thức bậc 4',
      statement: `Chứng minh rằng phương trình $2y^4 + 3y^3 + 10y^2 + 4y + 5 = 0$ vô nghiệm trên $\\mathbb{R}$.`,
      hint: `Tách $10y^2 = 2y^2 + 8y^2$ để nhóm thành $y^2(2y^2 + 3y + 2) + (8y^2 + 4y + 5)$, rồi kiểm tra $\\Delta$ của từng ngoặc.`,
      answer: `Cả hai tam thức $2y^2 + 3y + 2$ ($\\Delta = -7 < 0$) và $8y^2 + 4y + 5$ ($\\Delta' = -36 < 0$) đều dương với mọi $y \\in \\mathbb{R}$.`,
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
