export default {
  id: 'sh-6',
  title: 'Định lý Fermat nhỏ, Euler & Ước nguyên tố 4k+3',
  part: 1,
  subject: 'Số học',
  level: 'Phân loại 8–10',
  examWeight: '1.5 điểm (Câu phân loại Vòng 2)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào công thức',
      content: `- **Định lý Fermat nhỏ:** Khi bạn lấy một số $a$ nhân liên tiếp với chính nó rồi chia lấy dư cho một số nguyên tố $p$ (không chia hết $a$), kết quả sẽ quay vòng thành một chu kỳ lặp lại. Fermat nhỏ nói rằng đến bước thứ $p-1$, số dư chắc chắn quay về $1$ ($a^{p-1} \\equiv 1 \\pmod{p}$).
- **Cấp của số nguyên $\\operatorname{ord}_m(a)$:** Nếu quay vòng mất $p-1$ bước mới về $1$ là tối đa, thì **cấp** $d$ chính là **độ dài vòng lặp nhỏ nhất** đầu tiên đưa ta về $1$. Vì mọi lần về $1$ đều phải đi hết trọn vẹn số vòng lặp nên $d$ luôn là ước của mọi số mũ $n$ làm $a^n \\equiv 1 \\pmod{m}$.
- **Ước nguyên tố dạng $4k+3$:** Tổng hai bình phương $a^2 + b^2$ rất "kỵ" các số nguyên tố dạng $4k+3$ (như $3, 7, 11, 19$). Nếu lỡ chia hết cho một anh $p = 4k+3$, thì bắt buộc cả $a$ và $b$ đều phải chia hết cho $p$.`,
    },
    {
      type: 'theorem',
      title: 'Định lý cốt lõi',
      content: `- **Định lý Fermat nhỏ & Euler:**
  - Nếu $p$ nguyên tố và $p \\nmid a$ thì $a^{p-1} \\equiv 1 \\pmod{p}$.
  - Tổng quát, với $\\gcd(a, m) = 1$ thì $a^{\\varphi(m)} \\equiv 1 \\pmod{m}$ (trong đó $\\varphi(m)$ là số các số nguyên dương $\\le m$ và nguyên tố cùng nhau với $m$).
- **Cấp của số nguyên $\\operatorname{ord}_m(a)$:** Là số nguyên dương $d$ nhỏ nhất sao cho $a^d \\equiv 1 \\pmod{m}$. Khi đó:
  $$a^n \\equiv 1 \\pmod{m} \\iff d \\mid n \\qquad \\text{và luôn có } d \\mid \\varphi(m)$$
- **Ước nguyên tố dạng $4k+3$ và $3k+1$:**
  - Nếu $p$ nguyên tố dạng $4k+3$ và $p \\mid (a^2 + b^2)$ thì $p \\mid a$ và $p \\mid b$.
  - Ước nguyên tố lẻ của $a^2 + ab + b^2$ (với $\\gcd(a, b) = 1$) chỉ có thể là $3$ hoặc có dạng $3k + 1$.`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy phương trình nghiệm nguyên có $a^2 + b^2$ chia hết cho số có ước $4k+3$, hoặc phương trình $x + y + 1 = xyz$:** Nếu không có số mũ lớn, ưu tiên đánh giá thứ tự biến ($1 \\le x \\le y$) để chặn tích $xz \\le 2$; nếu có $a^n \\equiv 1 \\pmod{p}$, dùng ngay $\\operatorname{ord}_p(a) \\mid \\gcd(n, p-1)$.`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Quên điều kiện $\\gcd(a, p) = 1$ khi dùng Fermat nhỏ:** Nếu $p \\mid a$ thì $a^{p-1} \\equiv 0 \\pmod{p}$ chứ không phải $1$!
- **Dùng tính chất ước $4k+3$ mà không chứng minh lại (nếu đề không cho sẵn):** Trong phòng thi Chuyên KHTN, nếu dùng bổ đề "$p = 4k+3$ và $p \\mid a^2+b^2 \\implies p \\mid a, b$", nên dành 3 dòng chứng minh lại bằng Fermat nhỏ ($a^{p-1} + b^{p-1} = (a^2)^{2k+1} + (b^2)^{2k+1} \\equiv 0 \\pmod{p}$, vô lý nếu $p \\nmid a$).`,
    },
  ],
  examples: [
    {
      id: 'sh6-ex1',
      title: 'Ví dụ (Chứng minh bổ đề ước nguyên tố dạng 4k+3)',
      statement: `Cho $p$ là số nguyên tố dạng $4k + 3$ và $a, b$ là các số nguyên thỏa mãn $(a^2 + b^2) \\vdots p$. Chứng minh rằng $a \\vdots p$ và $b \\vdots p$.`,
      hint: `Giả sử phản chứng $a \\not\\vdots p$ (khi đó $b \\not\\vdots p$). Áp dụng Định lý Fermat nhỏ cho $a^{p-1}$ và $b^{p-1}$, viết $p - 1 = 2(2k+1)$ rồi dùng $a^2 \\equiv -b^2 \\pmod{p}$.`,
      solution: `- Giả sử phản chứng $a \\not\\vdots p$. Vì $(a^2 + b^2) \\vdots p$ nên suy ra $b \\not\\vdots p$.
- Áp dụng Định lý Fermat nhỏ vì $\\gcd(a, p) = \\gcd(b, p) = 1$:
$$a^{p-1} \\equiv 1 \\pmod{p} \\qquad \\text{và} \\qquad b^{p-1} \\equiv 1 \\pmod{p}$$
- Mặt khác, $p - 1 = 4k + 2 = 2(2k + 1)$ và từ $a^2 + b^2 \\equiv 0 \\pmod{p}$ ta có $a^2 \\equiv -b^2 \\pmod{p}$. Lũy thừa bậc lẻ $2k+1$ hai vế:
$$(a^2)^{2k+1} \\equiv (-b^2)^{2k+1} = -(b^2)^{2k+1} \\pmod{p}$$
$$\\implies a^{p-1} + b^{p-1} \\equiv 0 \\pmod{p}$$
- Thay $a^{p-1} \\equiv b^{p-1} \\equiv 1 \\pmod{p}$ vào ta được $2 \\equiv 0 \\pmod{p}$, vô lý vì $p = 4k+3 \\ge 3$ lẻ!
- Vậy bắt buộc $a \\vdots p$, từ đó suy ra $b^2 \\vdots p \\implies b \\vdots p$ (đpcm).`,
    },
  ],
  exercises: [
    {
      id: 'sh6-bt1',
      title: 'Bài 1',
      source: 'Đề kiểm tra KHTN 2021 Vòng 2 – Đợt 1',
      statement: `Tìm tất cả các bộ ba số nguyên dương $(x; y; z)$ thỏa mãn:
$$x + y + 1 = xyz$$`,
      hint: `Vì vai trò $x, y$ như nhau, giả sử $1 \\le x \\le y$. Nếu $x = y \\implies y^2 \\mid 2y + 1$; nếu $x < y \\implies 2y \\ge x + y + 1 = xyz \\implies xz \\le 2$.`,
      answer: `$(1; 1; 3),\\, (1; 2; 2),\\, (2; 1; 2),\\, (2; 3; 1),\\, (3; 2; 1)$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Fermat nhỏ, Euler & Ước 4k+3', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Fermat nhỏ & Euler', level: 1, x: 60, y: 140 },
      { id: 'n2', label: 'Cấp ord_m(a)', level: 1, x: 290, y: 140 },
      { id: 'n3', label: 'Ước nguyên tố đặc biệt', level: 1, x: 520, y: 140 },
      { id: 'n1-1', label: 'a^(p-1) ≡ 1 (mod p) khi p ∤ a', level: 2, x: 20, y: 260 },
      { id: 'n2-1', label: 'a^n ≡ 1 ⇔ ord_m(a) | n', level: 2, x: 270, y: 260 },
      { id: 'n3-1', label: 'p=4k+3 | a²+b² ⇒ p | a, b', level: 2, x: 510, y: 260 },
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
