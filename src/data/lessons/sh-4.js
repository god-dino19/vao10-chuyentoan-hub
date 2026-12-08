export default {
  id: 'sh-4',
  title: 'Nguyên lý Kẹp số chính phương',
  part: 1,
  subject: 'Số học',
  level: 'Nâng cao',
  examWeight: '1.0 – 1.5 điểm (Câu 2.1 Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  visual: {
    type: 'square-squeeze',
    title: 'Trục số Kẹp chính phương',
    subtitle: 'Trượt B giữa A² và (A+2)² để thấy chỉ có đúng 1 số chính phương nằm giữa',
  },
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào công thức',
      content: `- Giữa $4^2 = 16$ và $6^2 = 36$ chỉ có đúng **một** số chính phương nằm lọt ở giữa là $5^2 = 25$. Vì vậy, nếu bạn nhốt được một số chính phương $B$ vào giữa $A^2$ và $(A+2)^2$ ($A^2 < B < (A+2)^2$), thì $B$ hết đường chạy — bắt buộc $B = (A+1)^2$. Phương trình đang từ bậc $2$ khó nhằn lập tức hạ về dấu bằng cực dễ giải!`,
    },
    {
      type: 'theorem',
      title: 'Nguyên lý kẹp & Thứ tự biến hoán vị',
      content: `- **Kẹp giữa hai bình phương liên tiếp:** Nếu tồn tại số nguyên $A$ sao cho $A^2 < B < (A + 1)^2$ thì $B$ **không thể** là số chính phương.
- **Kẹp cách $2$ đơn vị:** Nếu $A^2 < B < (A + 2)^2$ và $B$ là số chính phương ($A \\ge 0$) thì bắt buộc $B = (A + 1)^2$.
- **Thứ tự cho biến hoán vị vòng quanh:** Với $3$ biến hoán vị vòng quanh $(a, b, c)$ (ví dụ $4a^2+5b$, $4b^2+5c$, $4c^2+5a$), ta **chỉ được** giả sử một biến lớn nhất hoặc nhỏ nhất (ví dụ $a = \\max(a, b, c)$).`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy biểu thức có dạng $k^2 a^2 + \\text{(phần nhỏ hơn nhiều so với } a\\text{)}$** là số chính phương: kẹp ngay nó giữa $(ka)^2$ và $(ka + 2)^2$ (hoặc $(ka + 1)^2$ nếu phần cộng thêm nhỏ hơn $2ka + 1$).`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Sai lầm kinh điển về thứ tự:** Với bài hoán vị vòng quanh $(a,b,c)$ mà không đối xứng hoàn toàn, **tuyệt đối không** được giả sử $a \\ge b \\ge c$ (vì đổi chỗ $b$ và $c$ làm bài toán thay đổi!). Chỉ được giả sử $a = \\max(a, b, c)$ (tức $b \\le a$ và $c \\le a$).`,
    },
  ],
  examples: [
    {
      id: 'sh4-ex1',
      title: 'Ví dụ (Đề chính thức Chuyên KHTN 2020 Vòng 2 – Câu II.1)',
      statement: `Tìm tất cả các số nguyên dương $a, b, c$ sao cho cả ba số $4a^2+5b$, $4b^2+5c$, $4c^2+5a$ đều là bình phương của số nguyên dương.`,
      hint: `Giả sử $a = \\max(a, b, c)$. Từ $b \\le a$, kẹp $4a^2 + 5b$ giữa $(2a)^2$ và $(2a + 2)^2$ để ép nó bằng $(2a + 1)^2$, suy ra $5b = 4a + 1$. Thế tiếp $a$ theo $b$ vào $4b^2 + 5c$ để kẹp tiếp!`,
      solution: `- Vì vai trò $a, b, c$ hoán vị vòng quanh, không mất tính tổng quát giả sử $a = \\max(a, b, c)$ (tức $b \\le a$ và $c \\le a$). Khi đó:
$$4a^2 < 4a^2 + 5b \\le 4a^2 + 5a < 4a^2 + 8a + 4 = (2a + 2)^2$$
- Vì $4a^2 + 5b$ là số chính phương nên bắt buộc:
$$4a^2 + 5b = (2a + 1)^2 = 4a^2 + 4a + 1 \\implies 5b = 4a + 1 \\implies a = \\frac{5b - 1}{4}$$
- Tương tự với số thứ hai (vì $c \\le a$):
$$4b^2 < 4b^2 + 5c \\le 4b^2 + 5a = 4b^2 + \\frac{25b - 5}{4} < 4b^2 + 8b + 4 = (2b + 2)^2$$
  Suy ra $5c = 4b + 1 \\implies b = \\frac{5c - 1}{4} \\implies a = \\frac{25c - 9}{16}$.
- Kẹp số thứ ba:
$$4c^2 < 4c^2 + 5a = 4c^2 + \\frac{125c - 45}{16} < (2c + 2)^2$$
  (do $125c - 45 < 128c + 64$ với mọi $c \\in \\mathbb{Z}^+$), suy ra $5a = 4c + 1$.
- Cộng cả ba đẳng thức vừa có:
$$5(a + b + c) = 4(a + b + c) + 3 \\implies a + b + c = 3$$
- Vì $a, b, c \\in \\mathbb{Z}^+$ nên nghiệm duy nhất là $(a, b, c) = (1, 1, 1)$ (thử lại: $4\\cdot 1^2 + 5\\cdot 1 = 9 = 3^2$, thỏa mãn).`,
    },
  ],
  exercises: [
    {
      id: 'sh4-bt1',
      title: 'Bài 1',
      source: 'Đề kiểm tra KHTN 2023 Vòng 1 – Đợt 2',
      statement: `Tìm các cặp số nguyên dương $(x; y)$ thỏa mãn:
$$x^2 y^2 + 4 = 4x^2 + y^2 + 3x + 3y$$`,
      hint: `Chuyển $4x^2 + y^2$ sang cộng thêm $4xy$ hai vế để viết thành $(xy + 2)^2 = (2x + y)^2 + 3x + 3y$, rồi kẹp $(xy + 2)^2$ giữa $(2x + y)^2$ và $(2x + y + 2)^2$.`,
      answer: `$(x; y) = (2; 3)$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Nguyên lý Kẹp số chính phương', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Kẹp giữa 2 bình phương', level: 1, x: 70, y: 140 },
      { id: 'n2', label: 'Thứ tự biến hoán vị', level: 1, x: 430, y: 140 },
      { id: 'n1-1', label: 'A² < B < (A+2)² ⇒ B = (A+1)²', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: 'Chỉ giả sử a = max(a,b,c)', level: 2, x: 350, y: 260 },
      { id: 'n2-2', label: 'Không giả sử a ≥ b ≥ c', level: 2, x: 520, y: 260 },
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
