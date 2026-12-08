export default {
  id: 'sh-1',
  title: 'Phép chia có dư, ƯCLN & Định lý Bézout',
  part: 1,
  subject: 'Số học',
  level: 'Nền tảng',
  examWeight: '1.0 – 1.5 điểm (Câu 2.1 Vòng 1 & Vòng 2)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  visual: {
    type: 'euclid-bezout',
    title: 'Thử chia túi kẹo Euclid & Đẳng thức Bézout',
    subtitle: 'Kéo thanh trượt a, b để xem thương, số dư và bộ số (x, y) thỏa ax + by = gcd(a, b)',
  },
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào công thức',
      content: `- **Phép chia có dư:** Tưởng tượng bạn có $17$ viên kẹo chia đều vào các túi, mỗi túi $5$ viên. Bạn chia được $3$ túi và còn dư $2$ viên. Phần dư ($2$) lúc nào cũng phải **nhỏ hơn** sức chứa của mỗi túi ($5$), nếu không thì đã nhét thêm được một túi nữa rồi!
- **Định lý Bézout:** Giả sử bạn có hai cái ca không vạch chia: một ca $3$ lít và một ca $5$ lít, cùng một bể nước lớn. Bạn có đong được đúng $1$ lít nước không? Có: múc đầy ca $3$ lít $2$ lần đổ sang ca $5$ lít ($3 \\cdot 2 - 5 \\cdot 1 = 1$). Số $1$ chính là $\\gcd(3, 5)$ — đó chính là ý nghĩa của đẳng thức $ax + by = d$.`,
    },
    {
      type: 'theorem',
      title: 'Kiến thức cốt lõi cần nhớ',
      content: `- **Phép chia Euclid:** Với mọi $a, b \\in \\mathbb{Z}$ ($b > 0$), luôn có duy nhất cặp số nguyên $q, r$ sao cho:
$$a = bq + r \\quad (0 \\le r < b)$$
  Ngoài ra, $\\gcd(a, b) = \\gcd(b, r)$ (đây là cách tìm ƯCLN bằng thuật toán Euclid).
- **Định lý Bézout:** Nếu $d = \\gcd(a, b)$ thì luôn tồn tại hai số nguyên $x, y$ sao cho $ax + by = d$.
- **Hai số nguyên tố cùng nhau ($\\gcd(a, b) = 1$):**
  - Nếu $a \\mid bc$ và $\\gcd(a, b) = 1$ thì bắt buộc $a \\mid c$ (vì $a$ không chung ước nào với $b$ cả).
  - Nếu $ab = k^n$ với $a, b \\in \\mathbb{Z}^+$ và $\\gcd(a, b) = 1$ thì mỗi số tự nó cũng là lũy thừa bậc $n$: $a = u^n, b = v^n$ ($u, v \\in \\mathbb{Z}^+$).`,
    },
    {
      type: 'mindset',
      title: 'Khi nào dùng ngay kiến thức này?',
      content: `- **Thấy phương trình nghiệm nguyên có phân thức hoặc bậc nhất theo một ẩn** (như $y = \\frac{x^3+1}{x^4+1}$ hay $(x+y)(x^3+1) = x^4+3$): tách phần nguyên ra rồi dùng tính chất $A \\mid B$ để nhân thêm, khử dần bậc cao của $x$ về hằng số, sau đó xét ước.`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- Đề hỏi **cặp số nguyên $(x; y)$** ($x, y \\in \\mathbb{Z}$) thì phải lấy cả **ước âm** (ví dụ ước của $2$ gồm $\\pm 1, \\pm 2$), khác với đề hỏi **số nguyên dương**.
- Khi suy ra $A \\mid B$ rồi nhân thêm đa thức vào $B$ (tức là bước hệ quả), nhớ **thử lại** các giá trị tìm được vào đề bài để loại nghiệm dư.`,
    },
  ],
  examples: [
    {
      id: 'sh1-ex1',
      title: 'Ví dụ (Đề kiểm tra KHTN 2020 Vòng 1 – Đợt 1)',
      statement: `Tìm tất cả các cặp số nguyên $(x; y)$ thỏa mãn:
$$y = \\frac{x^3 + 1}{x^4 + 1}$$`,
      hint: `Vì $y \\in \\mathbb{Z}$ nên $x^4 + 1$ phải chia hết $x^3 + 1$. Thử nhân $x^3 + 1$ với $x$ để xuất hiện $x^4$, lấy hiệu với $x^4 + 1$ để hạ bậc xuống chỉ còn $x - 1$.`,
      solution: `- Vì $x, y \\in \\mathbb{Z}$ và $x^4 + 1 \\ge 1 > 0$ nên ta có $x^4 + 1 \\mid x^3 + 1$.
- Nhân thêm $x$ vào số bị chia, ta vẫn có:
$$x^4 + 1 \\mid x(x^3 + 1) = x^4 + x$$
- Lấy hiệu hai số đều chia hết cho $x^4 + 1$:
$$x^4 + 1 \\mid (x^4 + x) - (x^4 + 1) = x - 1$$
- Tiếp tục nhân $x - 1$ với $(x^2 + x + 1)$ để tạo lại $x^3 - 1$:
$$x^4 + 1 \\mid (x - 1)(x^2 + x + 1) = x^3 - 1$$
- Kết hợp với giả thiết $x^4 + 1 \\mid x^3 + 1$, lấy hiệu hai số này ta được:
$$x^4 + 1 \\mid (x^3 + 1) - (x^3 - 1) = 2$$
- Vì $x^4 + 1 \\ge 1$ và $x^4 + 1$ là ước của $2$ nên $x^4 + 1 \\in \\{1; 2\\}$:
  - $x^4 + 1 = 1 \\iff x = 0 \\implies y = \\frac{0 + 1}{0 + 1} = 1$.
  - $x^4 + 1 = 2 \\iff x^4 = 1 \\iff x \\in \\{1; -1\\}$:
    - Với $x = 1 \\implies y = \\frac{1 + 1}{1 + 1} = 1$.
    - Với $x = -1 \\implies y = \\frac{-1 + 1}{1 + 1} = 0$.
- Thử lại cả ba cặp đều thỏa mãn. Vậy $(x; y) \\in \\{(0; 1),\\; (1; 1),\\; (-1; 0)\\}$.`,
    },
  ],
  exercises: [
    {
      id: 'sh1-bt1',
      title: 'Bài 1',
      source: 'Đề kiểm tra KHTN 2021 Vòng 1 – Đợt 1',
      statement: `Tìm tất cả các cặp số nguyên không âm $(x; y)$ thỏa mãn:
$$(x + y)(x^3 + 1) = x^4 + 3$$`,
      hint: `Chia lấy phần nguyên: $x + y = \\frac{x^4 + 3}{x^3 + 1} = x + \\frac{3 - x}{x^3 + 1} \\implies x^3 + 1 \\mid 3 - x$. Sau đó nâng bậc $3 - x$ lên $27 - x^3 = 28 - (x^3 + 1)$ để suy ra $x^3 + 1 \\mid 28$.`,
      answer: `$(0; 3),\\, (1; 1),\\, (3; 3)$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Chia có dư, ƯCLN & Bézout', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Chia Euclid & ƯCLN', level: 1, x: 60, y: 140 },
      { id: 'n2', label: 'Nguyên tố cùng nhau', level: 1, x: 280, y: 140 },
      { id: 'n3', label: 'Kỹ thuật khử bậc tìm ước', level: 1, x: 500, y: 140 },
      { id: 'n1-1', label: 'a = bq + r (0 ≤ r < b)', level: 2, x: 20, y: 260 },
      { id: 'n1-2', label: 'Bézout: ax + by = gcd(a,b)', level: 2, x: 165, y: 260 },
      { id: 'n2-1', label: 'a | bc, gcd(a,b)=1 ⇒ a | c', level: 2, x: 325, y: 260 },
      { id: 'n3-1', label: 'Nhân & trừ để ra hằng số', level: 2, x: 500, y: 260 },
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
