export default {
  id: 'sh-7',
  title: 'Bổ đề nâng số mũ (LTE) & Đếm bậc v₂',
  part: 1,
  subject: 'Số học',
  level: 'Phân loại 8–10',
  examWeight: '1.5 – 2.0 điểm (Câu phân loại Vòng 2)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  visual: {
    type: 'lte-vp',
    title: 'Kiểm chứng bậc v₂(7^y + 1) với y lẻ',
    subtitle: 'Trượt số mũ lẻ y để thấy bậc của 2 luôn bị khóa cứng ở 3',
  },
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào công thức',
      content: `- **Ký hiệu $v_p(N)$ là gì?** Nó chỉ đơn giản là câu hỏi: *"Số $N$ chia hết cho $p$ tối đa bao nhiêu lần?"*. Ví dụ $24 = 2^3 \\cdot 3$, nên $v_2(24) = 3$ và $v_3(24) = 1$.
- **Tại sao cần LTE?** Khi gặp $7^y + 1 = 2^x$, ta cần biết $7^y + 1$ chia hết cho $2$ tối đa bao nhiêu lần để tìm $x$. Nhờ LTE (hoặc khai triển trực tiếp $7^y + 1 = (7+1)(7^{y-1} - \\dots + 1)$), ta thấy phần trong ngoặc toàn số lẻ cộng trừ nhau nên lẻ — suy ra $7^y + 1$ chỉ chia hết cho $2$ đúng $3$ lần ($x = 3$) bất kể $y$ lớn đến đâu!`,
    },
    {
      type: 'theorem',
      title: 'Bổ đề nâng số mũ (LTE)',
      content: `- **Với $p$ nguyên tố lẻ:** Nếu $p \\mid (x - y)$ và $p \\nmid x,\\; p \\nmid y$ thì:
$$v_p(x^n - y^n) = v_p(x - y) + v_p(n)$$
- **Với $p = 2$:** Nếu $x, y$ cùng lẻ và $n$ **chẵn** thì:
$$v_2(x^n - y^n) = v_2(x - y) + v_2(x + y) + v_2(n) - 1$$
  *(Còn nếu $n$ lẻ và $x, y$ cùng lẻ thì $v_2(x^n \\pm y^n) = v_2(x \\pm y)$ — vì phần thương chứa $n$ số lẻ cộng trừ nhau nên luôn là số lẻ).*`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy phương trình nghiệm nguyên có ẩn nằm ở số mũ** (như $4^x + (1+3^y)(1+7^y) = 2^x(3^y+7^y+2)$ hoặc $9^x - 7^x = 2^y$):
  1. Chuyển vế phân tích thành tích $A \\cdot B = 3^y \\cdot 7^y$.
  2. Dùng $\\gcd$ và $\\pmod{3}$ chứng minh $A, B$ nguyên tố cùng nhau để tách thành $2^x = 3^y + 1$ hoặc $2^x = 7^y + 1$.
  3. Dùng $\\pmod{8}$ và đếm bậc $2$ ($v_2$) để chốt nghiệm.`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Dùng LTE sai điều kiện:** Quên kiểm tra $p \\mid (x - y)$ hoặc quên trường hợp đặc biệt $p = 2$ (khi $n$ lẻ không được dùng công thức cộng $v_2(x+y)$!).
- **Mẹo phòng thi an toàn:** Khi đếm $v_2$ của $7^y + 1$ với $y$ lẻ, thay vì trích dẫn tên "LTE", bạn cứ viết hẳn khai triển $7^y + 1 = (7+1)(7^{y-1} - 7^{y-2} + \\dots - 7 + 1) = 8M$ rồi chỉ ra $M$ là tổng đại số của $y$ (lẻ) số lẻ nên $M$ lẻ — giám khảo cho trọn điểm tuyệt đối mà không sợ bắt bẻ!`,
    },
  ],
  examples: [
    {
      id: 'sh7-ex1',
      title: 'Ví dụ (Đề chính thức Chuyên KHTN 2023 Vòng 2 – Câu II.1)',
      statement: `Tìm tất cả các cặp số nguyên dương $(x; y)$ thỏa mãn:
$$4^x + (1 + 3^y)(1 + 7^y) = 2^x(3^y + 7^y + 2)$$`,
      hint: `Chuyển toàn bộ sang vế trái rồi phân tích thành tích $(2^x - 1)(3^y + 7^y + 1 - 2^x) = 3^y \\cdot 7^y$. Chứng minh hai thừa số nguyên tố cùng nhau rồi xét $x$ chẵn / $x$ lẻ.`,
      solution: `- Phương trình tương đương với:
$$4^x - 2^x(3^y + 7^y + 2) + 3^y + 7^y + 1 + 3^y \\cdot 7^y = 0 \\iff (2^x - 1)(3^y + 7^y + 1 - 2^x) = 3^y \\cdot 7^y$$
- Vì $x, y \\in \\mathbb{Z}^+$ nên $2^x - 1 > 0$ và $3^y \\cdot 7^y > 0$, suy ra $3^y + 7^y + 1 - 2^x > 0$.
- Đặt $d = \\gcd(2^x - 1,\\; 3^y + 7^y + 1 - 2^x)$. Ta có $d \\mid 3^y \\cdot 7^y$, nên ước nguyên tố của $d$ chỉ có thể là $3$ hoặc $7$:
  - Nếu $7 \\mid d$: $2^x \\equiv 1 \\pmod{7}$ và $3^y + 7^y + 1 - 2^x \\equiv 0 \\pmod{7} \\implies 3^y \\equiv 0 \\pmod{7}$ (vô lý).
  - Nếu $3 \\mid d$: $2^x \\equiv 1 \\pmod{3}$ và $3^y + 7^y + 1 - 2^x \\equiv 0 \\pmod{3} \\implies 1 + 1 - 1 \\equiv 0 \\pmod{3}$ (vô lý).
- Suy ra $d = 1$. Xét hai trường hợp theo tính chẵn lẻ của $x$:
  - **Trường hợp 1:** $x$ chẵn ($x \\ge 2$). Khi đó $3 \\mid (2^x - 1)$. Vì $d = 1$ nên $2^x - 1$ chỉ có ước nguyên tố là $3$ hoặc $7$ nhưng không thể bằng $3^y \\cdot 7^y$ (vì nếu thế thì $3^y + 7^y + 1 - 2^x = 1 \\implies 2^x = 3^y + 7^y$, vô lý theo $\\pmod{4}$ do $3^y + 7^y \\equiv (-1)^y + (-1)^y \\equiv \\pm 2 \\pmod{4}$ trong khi $4 \\mid 2^x$).
    Do đó bắt buộc:
$$\\begin{cases} 2^x - 1 = 3^y \\\\ 3^y + 7^y + 1 - 2^x = 7^y \\end{cases} \\implies 2^x = 3^y + 1$$
    - Với $x = 2 \\implies 3^y = 3 \\implies y = 1$ (thử lại thỏa mãn).
    - Với $x \\ge 4$ ($x$ chẵn): $2^x \\equiv 0 \\pmod{8}$, còn $3^y + 1 \\equiv 2 \\text{ hoặc } 4 \\pmod{8}$ (vô lý).
  - **Trường hợp 2:** $x$ lẻ. Khi đó $2^x - 1 \\equiv 1 \\pmod{3}$, nên $3 \\nmid (2^x - 1)$, suy ra $2^x - 1 \\mid 7^y$. Nếu $x = 1$ thì $3^y + 7^y - 1 = 3^y \\cdot 7^y \\iff (3^y - 1)(7^y - 1) = 0$ (vô lý vì $y \\ge 1$).
    Do đó bắt buộc:
$$\\begin{cases} 2^x - 1 = 7^y \\\\ 3^y + 7^y + 1 - 2^x = 3^y \\end{cases} \\implies 2^x = 7^y + 1$$
    - Với $y = 1 \\implies 2^x = 8 \\implies x = 3$ (thử lại thỏa mãn).
    - Với $y \\ge 2$: $7^y + 1 \\ge 50 \\implies x \\ge 6 \\implies 8 \\mid 2^x$. Mặt khác $7^y + 1 \\equiv (-1)^y + 1 \\pmod{8}$ nên $y$ phải lẻ ($y \\ge 3$). Khai triển:
$$7^y + 1 = (7 + 1)(7^{y-1} - 7^{y-2} + \\dots - 7 + 1) = 8M$$
      Trong ngoặc có $y$ (lẻ) số lẻ cộng trừ nhau nên $M$ là số lẻ, suy ra $v_2(7^y + 1) = 3 \\implies x = 3 \\implies y = 1$ (trái với $y \\ge 2$).
- Vậy nghiệm nguyên dương là $(x; y) \\in \\{(2; 1),\\; (3; 1)\\}$.`,
    },
  ],
  exercises: [
    {
      id: 'sh7-bt1',
      title: 'Bài 1',
      source: 'Đề kiểm tra KHTN 2023 Vòng 2 – Đợt 3',
      statement: `Tìm tất cả các cặp số nguyên dương $(x; y)$ thỏa mãn:
$$9^x - 7^x = 2^y$$`,
      hint: `Xét $\\pmod{3}$ suy ra $y$ lẻ. Nếu $x$ chẵn ($x = 2k$), phân tích $(3^k - 7^k)$... khoan: $9^x - 7^x$ nếu $x = 2k$ thì $9^{2k} - 7^{2k} = (9^k - 7^k)(9^k + 7^k) = 2^y$ (hoặc dùng $(3^x)^2 - 7^x$: chú ý khi $x$ chẵn đặt $x = 2k$ thì $9^{2k} - 7^{2k} = (9^k - 7^k)(9^k + 7^k)$ và $\\gcd$ bằng $2$); nếu $x$ lẻ thì $v_2(9^x - 7^x) = v_2(9 - 7) = 1 \\implies y = 1$.`,
      answer: `$(1; 1)$ và $(2; 5)$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'LTE & Đếm bậc v_p', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'LTE cho p lẻ', level: 1, x: 60, y: 140 },
      { id: 'n2', label: 'LTE cho p = 2', level: 1, x: 290, y: 140 },
      { id: 'n3', label: 'Mẹo trình bày phòng thi', level: 1, x: 520, y: 140 },
      { id: 'n1-1', label: 'v_p(x^n - y^n) = v_p(x-y) + v_p(n)', level: 2, x: 20, y: 260 },
      { id: 'n2-1', label: 'n chẵn: + v₂(x+y) + v₂(n) - 1', level: 2, x: 270, y: 260 },
      { id: 'n3-1', label: 'Khai triển trực tiếp chứng minh M lẻ', level: 2, x: 510, y: 260 },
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
