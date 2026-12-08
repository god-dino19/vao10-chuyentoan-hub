export default {
  id: 'sh-3',
  title: 'Số dư của số chính phương & Bài toán giai thừa',
  part: 1,
  subject: 'Số học',
  level: 'Nền tảng',
  examWeight: '1.0 – 1.5 điểm (Câu 2.1 Vòng 1 & Vòng 2)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  visual: {
    type: 'quadratic-residues',
    title: 'Bảng số dư của số chính phương n² (mod m)',
    subtitle: 'Bấm chọn mod 3, 4, 5, 8, 25 để thấy ngay các ô số dư bị cấm',
  },
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào công thức',
      content: `- **Tại sao số chính phương hay bị "lộ" khi chia lấy dư?** Nếu bạn bình phương mọi số nguyên từ $0, 1, 2, 3$ rồi chia cho $4$, bạn chỉ thấy kết quả dư $0$ hoặc $1$ — **không bao giờ** ra dư $2$ hay dư $3$! Giống như số chính phương luôn phải "đứng gọn" vào một vài ô dư cố định, nên chỉ cần vế kia rơi ra ngoài ô đó là phương trình vô nghiệm ngay.
- **Tại sao bài giai thừa $n!$ lại dễ chặn?** Vì càng nhân lên cao ($10! = 1\\cdot 2 \\cdots 10$), $n!$ càng chứa nhiều số $2$ và $5$, nên đuôi của nó toàn số $0$ (chia hết cho $25$, cho $100$...). Từ một ngưỡng $n$ trở đi, số dư của $n!$ sẽ đứng yên ở $0$, giúp ta loại sạch các $n$ lớn.`,
    },
    {
      type: 'theorem',
      title: 'Bảng số dư chính phương hay dùng nhất',
      content: `Với mọi số nguyên $n$:
- **Theo $\\pmod{3}$:** $n^2 \\equiv 0, 1 \\pmod{3}$ (không bao giờ dư $2$).
- **Theo $\\pmod{4}$:** $n^2 \\equiv 0, 1 \\pmod{4}$ (tổng hai số chính phương không bao giờ $\\equiv 3 \\pmod{4}$).
- **Theo $\\pmod{5}$:** $n^2 \\equiv 0, 1, 4 \\pmod{5}$ (không bao giờ dư $2, 3$).
- **Theo $\\pmod{8}$:** $n^2 \\equiv 0, 1, 4 \\pmod{8}$ (số lẻ bình phương luôn $\\equiv 1 \\pmod{8}$).
- **Số mũ ước nguyên tố luôn chẵn:** Nếu $p$ là số nguyên tố và $p \\mid n^2$ thì bắt buộc $p^2 \\mid n^2$ (ví dụ: không thể có số chính phương nào chia hết cho $5$ mà lại không chia hết cho $25$).`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy $n! + C = m^2$ (hoặc $2^n + 3^n = m^2$):** Thử trực tiếp các giá trị $n$ nhỏ trước (vì nghiệm thường nằm ở $n \\le 8$). Sau đó chọn modulo phù hợp (thường là $3, 4, 8, 25$) để chứng minh với $n$ lớn thì vế trái không thể là số chính phương.`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Quên kiểm tra các giá trị nhỏ trước khi chặn:** Nếu bạn vội kết luận từ $n \\ge 10$ vô nghiệm mà quên thử từ $n = 1$ đến $n = 9$, bạn sẽ mất sạch các nghiệm đúng (như $n = 4, 5, 6$).
- **Với ẩn nguyên tố $p$:** Luôn thử riêng $p = 2, p = 3$ trước khi xét $p > 3$.`,
    },
  ],
  examples: [
    {
      id: 'sh3-ex1',
      title: 'Ví dụ 1 (Đề kiểm tra KHTN Vòng 2 – Đợt 1 ngày 05/01/2020)',
      statement: `Tìm tất cả các cặp số nguyên dương $(m, n)$ thỏa mãn:
$$n! + 505 = m^2$$`,
      hint: `Thử trực tiếp $n$ từ $1$ đến $9$. Từ $n \\ge 10$ trở đi, $n!$ chứa cả số $5$ và số $10$ nên chia hết cho $25$, lúc đó $n! + 505$ chia $25$ dư $5$ — chia hết cho $5$ nhưng không chia hết cho $25$!`,
      solution: `- **Thử trực tiếp với $1 \\le n \\le 9$:**
  - $n = 1 \\implies m^2 = 1! + 505 = 506$ (loại).
  - $n = 2 \\implies m^2 = 2! + 505 = 507$ (loại).
  - $n = 3 \\implies m^2 = 3! + 505 = 511$ (loại).
  - $n = 4 \\implies m^2 = 4! + 505 = 529 = 23^2 \\implies m = 23$ (nhận $(23; 4)$).
  - $n = 5 \\implies m^2 = 5! + 505 = 625 = 25^2 \\implies m = 25$ (nhận $(25; 5)$).
  - $n = 6 \\implies m^2 = 6! + 505 = 1225 = 35^2 \\implies m = 35$ (nhận $(35; 6)$).
  - $n = 7 \\implies m^2 = 7! + 505 = 5545 = 5 \\cdot 1109$ (loại vì chia hết cho $5$ nhưng không chia hết cho $25$).
  - $n = 8 \\implies m^2 = 8! + 505 = 40825 = 25 \\cdot 1633$ (loại vì $40^2 < 1633 < 41^2$).
  - $n = 9 \\implies m^2 = 9! + 505 = 363385$ (loại vì chia hết cho $5$ nhưng không chia hết cho $25$).
- **Xét $n \\ge 10$:** Khi đó $n!$ chứa thừa số $5$ và $10$ nên $n! \\vdots 25$. Mặt khác $505 = 25 \\cdot 20 + 5 \\equiv 5 \\pmod{25}$.
  Suy ra $m^2 = n! + 505 \\equiv 5 \\pmod{25}$, tức là $m^2 \\vdots 5$ nhưng $m^2 \\not\\vdots 25$ — vô lý vì số chính phương chia hết cho số nguyên tố $5$ thì phải chia hết cho $5^2 = 25$.
- Vậy các cặp số nguyên dương $(m, n)$ thỏa mãn là $(23; 4),\\, (25; 5),\\, (35; 6)$.`,
    },
    {
      id: 'sh3-ex2',
      title: 'Ví dụ 2 (Luyện dùng mod 3 với số nguyên tố)',
      statement: `Tìm tất cả các cặp số nguyên tố $(p, q)$ thỏa mãn:
$$p^2 + 2^p = q$$`,
      hint: `Thử $p = 2, p = 3$. Với $p > 3$, $p$ vừa lẻ vừa không chia hết cho $3$, hãy xét $\\pmod{3}$ của $p^2 + 2^p$.`,
      solution: `- **Thử $p = 2$:** $q = 2^2 + 2^2 = 8$ (không nguyên tố, loại).
- **Thử $p = 3$:** $q = 3^2 + 2^3 = 17$ (nguyên tố, nhận $(3; 17)$).
- **Xét $p > 3$:** Vì $p$ là số nguyên tố lớn hơn $3$ nên $p$ lẻ và $p \\not\\vdots 3$.
  - $p \\not\\vdots 3 \\implies p^2 \\equiv 1 \\pmod{3}$.
  - $p$ lẻ và $2 \\equiv -1 \\pmod{3} \\implies 2^p \\equiv (-1)^p = -1 \\equiv 2 \\pmod{3}$.
  Suy ra $q = p^2 + 2^p \\equiv 1 + 2 \\equiv 0 \\pmod{3}$, mà $q$ nguyên tố nên $q = 3$. Nhưng với $p > 3$ thì $p^2 + 2^p > 17 > 3$, vô lý!
- Vậy cặp số nguyên tố duy nhất là $(p, q) = (3, 17)$.`,
    },
  ],
  exercises: [
    {
      id: 'sh3-bt1',
      title: 'Bài 1',
      source: 'Luyện tập số dư chính phương mod 8',
      statement: `Chứng minh rằng phương trình sau không có nghiệm nguyên:
$$x^2 + y^2 - 8z = 6$$`,
      hint: `Với mọi $n \\in \\mathbb{Z}$, $n^2 \\pmod{8} \\in \\{0, 1, 4\\}$. Liệt kê mọi tổng có thể của $x^2 + y^2 \\pmod{8}$ rồi so sánh với $6$.`,
      answer: `$x^2 + y^2 \\pmod{8} \\in \\{0, 1, 2, 4, 5\\}$, không thể bằng $6$, nên phương trình vô nghiệm nguyên.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Số dư chính phương & Giai thừa', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Bảng số dư chính phương', level: 1, x: 60, y: 140 },
      { id: 'n2', label: 'Bậc ước nguyên tố chẵn', level: 1, x: 290, y: 140 },
      { id: 'n3', label: 'Chiến thuật bài giai thừa', level: 1, x: 520, y: 140 },
      { id: 'n1-1', label: 'mod 3,4: {0,1} | mod 8: {0,1,4}', level: 2, x: 20, y: 260 },
      { id: 'n2-1', label: 'p | n² ⇒ p² | n²', level: 2, x: 260, y: 260 },
      { id: 'n3-1', label: 'Thử n nhỏ trước, chặn n ≥ 10 bằng mod 25', level: 2, x: 510, y: 260 },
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
