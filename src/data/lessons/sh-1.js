export default {
  id: 'sh-1',
  title: 'Chia hết & Đồng dư (Cấp độ 1)',
  part: 1,
  subject: 'Số học',
  level: 'Nền tảng',
  examWeight: '2.0 điểm (Câu 1 Vòng 2 KHTN)',
  estimatedTime: '45 phút',
  isPlaceholder: false,
  callouts: [
    {
      type: 'theorem',
      title: 'Định lý & Tính chất đồng dư cốt lõi',
      content: `Cho số nguyên dương $m > 0$. Ta nói $a \\equiv b \\pmod{m}$ nếu $(a - b) \\vdots m$.

1. **Tính chất bảo toàn phép toán:** Nếu $a \\equiv b \\pmod{m}$ và $c \\equiv d \\pmod{m}$ thì:
   - $a \\pm c \\equiv b \\pm d \\pmod{m}$
   - $a \\cdot c \\equiv b \\cdot d \\pmod{m}$
   - $a^k \\equiv b^k \\pmod{m}$ với mọi số nguyên dương $k$.
2. **Hằng đẳng thức chia hết:** Với mọi số nguyên $a \\neq b$ và $n \\in \\mathbb{N}^*$:
   - $a^n - b^n \\vdots (a - b)$
   - $a^{2k+1} + b^{2k+1} \\vdots (a + b)$
3. **Số chính phương theo modulo thường gặp:**
   - $\\pmod{3}$: $n^2 \\equiv 0, 1 \\pmod{3}$
   - $\\pmod{4}$: $n^2 \\equiv 0, 1 \\pmod{4}$ (tổng 2 số chính phương $\\not\\equiv 3 \\pmod{4}$)
   - $\\pmod{8}$: $n^2 \\equiv 0, 1, 4 \\pmod{8}$ (lẻ bình phương luôn $\\equiv 1 \\pmod{8}$)
   - $\\pmod{5}$: $n^2 \\equiv 0, 1, 4 \\pmod{5}$`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết & Tư duy chọn Modulo',
      content: `- **Thấy bình phương $x^2, y^2$ cộng/trừ nhau:** Nghĩ ngay đến $\\pmod{4}$, $\\pmod{8}$ hoặc $\\pmod{3}$, $\\pmod{5}$.
- **Thấy lũy thừa $2^n, 3^n, 5^n$:** Thử $\\pmod{3}$, $\\pmod{4}$, $\\pmod{7}$, $\\pmod{8}$ để tạo chu kỳ lặp ngắn ($2^2 \\equiv 1 \\pmod{3}$, $3^2 \\equiv 1 \\pmod{8}$).
- **Thấy số nguyên tố $p$:** Luôn tách riêng trường hợp nhỏ $p = 2$, $p = 3$ trước khi xét $p > 3$ (khi đó $p$ lẻ và $p \\equiv \\pm 1 \\pmod{6}$).`,
    },
    {
      type: 'warning',
      title: 'Cảnh báo lỗi sai phòng thi KHTN',
      content: `- **Tuyệt đối không** chia cả hai vế của $ac \\equiv bc \\pmod{m}$ cho $c$ nếu chưa kiểm tra $\\gcd(c, m) = 1$. Đúng phải là: $a \\equiv b \\pmod{\\frac{m}{\\gcd(c, m)}}$.
- **Bẫy quên xét $p = 2$:** Rất nhiều bài phương trình nghiệm nguyên tố có nghiệm duy nhất tại $p = 2$ hoặc $p = 3$; nếu nhảy thẳng vào lập luận chẵn lẻ hoặc $\\pmod{3}$ sẽ mất trắng 0.5–1.0 điểm.`,
    },
  ],
  examples: [
    {
      id: 'sh1-ex1',
      title: 'Ví dụ 1 (Phong cách Câu 1 Vòng 2 KHTN)',
      statement: `Tìm tất cả các cặp số nguyên tố $(p, q)$ thỏa mãn phương trình:
$$p^2 + 2^p = q$$`,
      hint: `Thử trực tiếp $p = 2$ và $p = 3$. Với $p > 3$, số nguyên tố $p$ vừa lẻ vừa không chia hết cho $3$. Hãy xét đồng dư của vế trái theo $\\pmod{3}$!`,
      solution: `**Bước 1: Xét các giá trị nguyên tố nhỏ**
- Với $p = 2$: $q = 2^2 + 2^2 = 8$ (không phải số nguyên tố, loại).
- Với $p = 3$: $q = 3^2 + 2^3 = 9 + 8 = 17$ (là số nguyên tố, **nhận** $(p, q) = (3, 17)$).

**Bước 2: Xét $p > 3$**
Vì $p$ là số nguyên tố lớn hơn $3$ nên $p$ lẻ và $p \\not\\vdots 3$.
- Do $p \\not\\vdots 3 \\implies p^2 \\equiv 1 \\pmod{3}$.
- Do $p$ lẻ và $2 \\equiv -1 \\pmod{3} \\implies 2^p \\equiv (-1)^p = -1 \\equiv 2 \\pmod{3}$.

Suy ra:
$$q = p^2 + 2^p \\equiv 1 + 2 = 3 \\equiv 0 \\pmod{3}$$
Vì $q$ chia hết cho $3$ và $q$ là số nguyên tố nên bắt buộc $q = 3$.
Tuy nhiên, với $p > 3$ thì $p^2 + 2^p > 3^2 + 2^3 = 17 > 3$, mâu thuẫn!

**Kết luận:** Cặp số nguyên tố duy nhất thỏa mãn là $(p, q) = (3, 17)$.`,
    },
    {
      id: 'sh1-ex2',
      title: 'Ví dụ 2 (Phương trình nghiệm nguyên dùng $\\pmod{8}$)',
      statement: `Chứng minh rằng phương trình sau **không có nghiệm nguyên**:
$$x^2 + y^2 - 8z = 6$$`,
      hint: `Hệ số của $z$ là $8$, gợi ý mạnh mẽ việc lấy đồng dư hai vế theo $\\pmod{8}$ (hoặc $\\pmod{4}$). Hãy liệt kê tất cả số dư của $n^2$ khi chia cho $8$.`,
      solution: `Xét số dư của một số chính phương bất kỳ khi chia cho $8$:
- Nếu $n = 2k$ (chẵn): $n^2 = 4k^2$. Với $k$ chẵn thì $n^2 \\equiv 0 \\pmod{8}$; với $k$ lẻ thì $n^2 \\equiv 4 \\pmod{8}$.
- Nếu $n = 2k + 1$ (lẻ): $n^2 = 4k(k+1) + 1 \\equiv 1 \\pmod{8}$ (vì $k(k+1)$ chẵn).

Vậy với mọi $x, y \\in \\mathbb{Z}$, ta chỉ có $x^2, y^2 \\in \\{0, 1, 4\\} \\pmod{8}$.

Lập bảng tổng $x^2 + y^2 \\pmod{8}$ từ tập $\\{0, 1, 4\\}$:
- $0 + 0 = 0$, $0 + 1 = 1$, $0 + 4 = 4$
- $1 + 1 = 2$, $1 + 4 = 5$, $4 + 4 = 8 \\equiv 0$

Do đó $x^2 + y^2 \\pmod{8}$ chỉ nhận các giá trị $\\{0, 1, 2, 4, 5\\}$, **không bao giờ** đồng dư với $6 \\pmod{8}$.
Trong khi đó từ đề bài ta có $x^2 + y^2 = 8z + 6 \\equiv 6 \\pmod{8}$, mâu thuẫn!

Vậy phương trình đã cho vô nghiệm nguyên.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Số học Cấp 1: Chia hết & Đồng dư', level: 0, x: 300, y: 20 },
      { id: 'n1', label: 'Tính chất Đồng dư', level: 1, x: 60, y: 140 },
      { id: 'n2', label: 'Modulo Số chính phương', level: 1, x: 310, y: 140 },
      { id: 'n3', label: 'Bẫy & Chiến thuật KHTN', level: 1, x: 560, y: 140 },
      { id: 'n1-1', label: 'Cộng, trừ, nhân, lũy thừa', level: 2, x: 20, y: 260 },
      { id: 'n1-2', label: 'Chia 2 vế cần gcd(c, m) = 1', level: 2, x: 190, y: 260 },
      { id: 'n2-1', label: 'mod 3: {0, 1} | mod 4: {0, 1}', level: 2, x: 340, y: 260 },
      { id: 'n2-2', label: 'mod 8: {0, 1, 4} | mod 5: {0, 1, 4}', level: 2, x: 490, y: 260 },
      { id: 'n3-1', label: 'Luôn thử p = 2, p = 3 trước', level: 2, x: 650, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'root', target: 'n3' },
      { id: 'e4', source: 'n1', target: 'n1-1' },
      { id: 'e5', source: 'n1', target: 'n1-2' },
      { id: 'e6', source: 'n2', target: 'n2-1' },
      { id: 'e7', source: 'n2', target: 'n2-2' },
      { id: 'e8', source: 'n3', target: 'n3-1' },
    ],
  },
};
