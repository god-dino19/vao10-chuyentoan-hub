export default {
  id: 'sh-7',
  title: 'Bổ đề nâng số mũ (LTE) & Đếm bậc v₂',
  part: 3,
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
  summary30s: {
    targetQuestion: 'Câu phân loại Vòng 2 Toán Chuyên KHTN',
    points: '1,5 – 2,0 điểm',
    coreIdea: '$v_p(N)$ là số mũ của $p$ trong phân tích thừa số nguyên tố của $N$; luôn kiểm tra điều kiện $p \\mid (x-y)$ và $p \\nmid x, y$ trước khi dùng LTE; trong phòng thi nên viết thẳng khai triển $(7+1)(\\dots)$ cho $p=2, n$ lẻ.',
  },
  symbolGlossary: [
    {
      symbol: '$v_p(N)$ (Bậc của $p$ trong $N$)',
      meaning: 'Số lần tối đa mà số nguyên dương $N$ chia hết cho số nguyên tố $p$ (tức là số mũ của $p$ khi phân tích $N$ ra thừa số nguyên tố).',
      tinyExample: '$24 = 2^3 \\cdot 3^1 \\implies v_2(24) = 3,\\; v_3(24) = 1,\\; v_5(24) = 0$.',
    },
    {
      symbol: 'Điều kiện LTE: $p \\mid (x-y)$ và $p \\nmid x, y$',
      meaning: 'Trước khi áp dụng $v_p(x^n - y^n) = v_p(x-y) + v_p(n)$, BẮT BUỘC kiểm tra $x - y$ chia hết cho $p$, còn bản thân $x$ và $y$ không chia hết cho $p$.',
      tinyExample: 'Với $5^9 - 2^9$ và $p = 3$: $3 \\mid (5-2) = 3$ và $3 \\nmid 5, 2 \\implies$ dùng được LTE!',
    },
  ],
  labPrompt: 'Trượt số mũ lẻ $y$ trên mô hình $v_2(7^y + 1)$ để thấy dù $y$ tăng tới đâu thì bậc của $2$ vẫn luôn bị khóa cứng ở $3$.',
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1 — Tính tay $v_2(24)$ và $v_3(5^9 - 2^9)$)',
    statement: 'Tính $v_2(24)$ và $v_3(5^9 - 2^9)$.',
    steps: [
      'a) Phân tích $24 = 8 \\cdot 3 = 2^3 \\cdot 3^1 \\implies$ số mũ của $2$ là $3$, nên $v_2(24) = 3$.',
      'b) Xét $5^9 - 2^9$ với $p = 3$: kiểm tra $3 \\mid (5 - 2) = 3$ và $3 \\nmid 5,\\; 3 \\nmid 2$ (đủ điều kiện LTE cho $p = 3$ lẻ).',
      'Áp dụng LTE: $v_3(5^9 - 2^9) = v_3(5 - 2) + v_3(9) = v_3(3) + v_3(3^2) = 1 + 2 = 3$.',
    ],
  },
  mustProveBox: [
    '**Kỹ thuật phòng thi KHTN không cần trích tên LTE:** Khi đếm $v_2(7^y + 1)$ với $y$ lẻ, viết thẳng khai triển lớp 8: $7^y + 1 = (7+1)(7^{y-1} - 7^{y-2} + \\dots - 7 + 1) = 8M$. Vì $M$ là tổng đại số của $y$ (lẻ) số lẻ nên $M$ là số lẻ $\\implies v_2(7^y + 1) = 3$. Trình bày kiểu này đạt trọn điểm tuyệt đối!',
    '**Với $p$ lẻ nếu muốn chứng minh phụ LTE nhanh:** Chứng minh quy nạp theo $v_p(n)$ từ hằng đẳng thức $a^p - b^p = (a-b)(a^{p-1} + a^{p-2}b + \\dots + b^{p-1})$ với phần ngoặc sau chia $p^2$ dư $p \\cdot a^{p-1} \\not\\equiv 0 \\pmod{p^2}$ khi $p \\mid a-b$.',
  ],
  mistakeCompare: [
    {
      wrong: 'Áp dụng công thức $v_2(x^n - y^n) = v_2(x-y) + v_2(x+y) + v_2(n) - 1$ cả khi $n$ là số lẻ!',
      right: 'Công thức cộng $v_2(x+y)$ CHỈ đúng khi $n$ **chẵn**! Khi $n$ lẻ thì $v_2(x^n \\pm y^n) = v_2(x \\pm y)$.',
    },
    {
      wrong: 'Dùng LTE cho $v_3(6^5 - 3^5)$ mà quên kiểm tra $3 \\nmid x, y$.',
      right: 'Ở đây $3 \\mid 6$ và $3 \\mid 3$ nên KHÔNG dùng được LTE (thực tế $6^5 - 3^5 = 3^5(2^5 - 1)$ có bậc là $5$).',
    },
  ],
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
      whyBox: [
        {
          step: 'Tại sao Trường hợp 1 ($x$ chẵn) dùng $\\pmod{8}$ còn Trường hợp 2 ($x$ lẻ) phải dùng $v_2(7^y + 1)$?',
          reason: 'Ở TH1, $3^y + 1$ chỉ có thể chia $8$ dư $2$ hoặc $4$, nên $\\pmod 8$ đủ loại ngay $x \\ge 4$. Nhưng ở TH2, $7^y + 1$ với $y$ lẻ LUÔN chia hết cho $8$ ($7 \\equiv -1 \\pmod 8 \\implies (-1)^y + 1 = 0$), nên $\\pmod 8$ không loại được nữa — bắt buộc phải đếm xem nó chia hết cho $2$ tối đa bao nhiêu lần ($v_2 = 3$)!',
        },
      ],
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Bổ đề LTE & Đếm bậc v_p',
    subtitle: 'Kiểm tra điều kiện LTE và phân biệt trường hợp p = 2',
    questions: [
      {
        id: 'sh7-q1',
        prompt: 'Giá trị của $v_2(48)$ và $v_3(48)$ lần lượt là bao nhiêu?',
        options: ['$3$ và $1$', '$4$ và $1$', '$4$ và $2$', '$2$ và $3$'],
        correctIndex: 1,
        explanation: '$48 = 16 \\cdot 3 = 2^4 \\cdot 3^1 \\implies v_2(48) = 4$ và $v_3(48) = 1$.',
      },
      {
        id: 'sh7-q2',
        prompt: 'Với $y$ là số nguyên dương **lẻ**, giá trị của $v_2(7^y + 1)$ luôn bằng bao nhiêu?',
        options: ['$1$', '$2$', '$3$', '$v_2(y) + 3$'],
        correctIndex: 2,
        explanation: '$7^y + 1 = (7+1)(7^{y-1} - \\dots + 1) = 8M$, trong đó $M$ là tổng đại số của $y$ (lẻ) số lẻ nên $M$ lẻ $\\implies v_2(7^y + 1) = 3$.',
      },
      {
        id: 'sh7-q3',
        prompt: 'Áp dụng LTE cho $v_5(11^{15} - 6^{15})$, kết quả đúng là:',
        options: [
          '$v_5(11 - 6) + v_5(15) = 1 + 1 = 2$',
          '$v_5(11 - 6) = 1$',
          '$v_5(11 + 6) + v_5(15) = 1$',
          'Không dùng được LTE',
        ],
        correctIndex: 0,
        explanation: 'Kiểm tra: $5 \\mid (11 - 6) = 5$ và $5 \\nmid 11,\\; 5 \\nmid 6$ nên đủ điều kiện LTE với $p = 5$ lẻ: $1 + 1 = 2$.',
      },
    ],
  },
  exercises: [
    {
      id: 'sh7-bt1',
      title: 'Bài 1 (Đếm bậc v₂)',
      source: 'Đề kiểm tra KHTN 2023 Vòng 2 – Đợt 3',
      statement: `Tìm tất cả các cặp số nguyên dương $(x; y)$ thỏa mãn:
$$9^x - 7^x = 2^y$$`,
      hints: [
        'Gợi ý 1 (Hướng mở): Xét $\\pmod{3}$ để chứng minh $y$ phải là số lẻ (vì $9^x - 7^x \\equiv -1 \\equiv 2 \\pmod 3$, còn $2^y$ chẵn mũ mới dư $1$).',
        'Gợi ý 2 (Nút thắt): Nếu $x$ lẻ thì $9^x - 7^x = (9-7)(9^{x-1} + \\dots + 7^{x-1}) = 2M$ với $M$ lẻ $\\implies y = 1$; nếu $x = 2k$ chẵn thì phân tích $(9^k - 7^k)(9^k + 7^k) = 2^y$ và chú ý $\\gcd(9^k - 7^k, 9^k + 7^k) = 2$.',
      ],
      solution: `- Xét $\\pmod{3}$: $9^x - 7^x \\equiv 0 - 1 = -1 \\equiv 2 \\pmod{3}$, nên $2^y \\equiv 2 \\pmod{3} \\implies y$ lẻ.
- **TH1 ($x$ lẻ):** $9^x - 7^x = (9 - 7)(9^{x-1} + \\dots + 7^{x-1}) = 2M$ (với $M$ là tổng $x$ số lẻ nên $M$ lẻ). Suy ra $2^y = 2M \\implies y = 1 \\implies 9^x - 7^x = 2 \\implies x = 1$.
- **TH2 ($x = 2k$ chẵn, $k \\ge 1$):** $(9^k - 7^k)(9^k + 7^k) = 2^y$.
  - Vì $\\gcd(9^k - 7^k,\\; 9^k + 7^k) \\mid 2 \\cdot 9^k$ và cả hai đều chẵn nhưng không chia hết cho $3$, lại có $9^k + 7^k \\equiv 1 + (-1)^k \\pmod{4}$.
  - Nếu $k$ chẵn thì $9^k - 7^k \\equiv 0 \\pmod 4$, $9^k + 7^k \\equiv 2 \\pmod 4 \\implies 9^k + 7^k = 2$ (vô lý).
  - Nếu $k$ lẻ thì $9^k - 7^k \\equiv 2 \\pmod 4 \\implies 9^k - 7^k = 2 \\implies k = 1 \\implies x = 2, y = 5$.
- Vậy $(x; y) \\in \\{(1; 1),\\; (2; 5)\\}$.`,
    },
    {
      id: 'sh7-bt2',
      title: 'Bài 2 (LTE cho p lẻ)',
      source: 'Ôn thi Số học KHTN',
      statement: `Tìm tất cả các số nguyên dương $n$ sao cho $3^n - 1$ chia hết cho $2^n$ (hoặc tìm $n$ nguyên dương để $4^n + 1$ chia hết cho $3$? Tốt hơn: tìm $v_3(10^n - 1)$ theo $n$). Tính $v_3(10^{27} - 1)$ và tìm số nguyên dương $k$ lớn nhất sao cho $3^k \\mid (10^{27} - 1)$.`,
      hints: [
        'Gợi ý 1 (Hướng mở): Kiểm tra điều kiện LTE cho $p = 3$ với $x = 10, y = 1$.',
        'Gợi ý 2 (Nút thắt): Vì $3 \\mid (10 - 1) = 9$ và $3 \\nmid 10, 1$, áp dụng $v_3(10^{27} - 1^{27}) = v_3(9) + v_3(27)$.',
      ],
      solution: `- Xét $p = 3$ (nguyên tố lẻ), $x = 10, y = 1$. Ta có $3 \\mid (10 - 1) = 9$ và $3 \\nmid 10,\\; 3 \\nmid 1$.
- Áp dụng bổ đề LTE:
$$v_3(10^{27} - 1) = v_3(10 - 1) + v_3(27) = v_3(3^2) + v_3(3^3) = 2 + 3 = 5.$$
- Vậy số nguyên dương $k$ lớn nhất để $3^k \\mid (10^{27} - 1)$ là $k = 5$.`,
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
