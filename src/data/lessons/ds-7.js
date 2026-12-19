export default {
  id: 'ds-7',
  title: 'Khai triển Abel & Bất đẳng thức Schur',
  part: 3,
  subject: 'Đại số & BĐT',
  level: 'Phân loại 8–10',
  examWeight: '1.0 – 1.5 điểm (Câu 4 Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  summary30s: {
    examTarget: 'Câu phân loại (Câu 4) Vòng 1 / Vòng 2 Chuyên KHTN (1.0 – 1.5 điểm)',
    coreIdea: 'Khai triển Abel gom tổng $\\sum a_k b_k$ theo hiệu $(b_k - b_{k+1})$ để tận dụng giả thiết chặn tổng cộng dồn $S_k$; còn BĐT Schur bậc 3 xử lý các biểu thức đối xứng chứa $abc$ ở chiều ngược AM-GM.',
  },
  symbolGlossary: [
    {
      symbol: 'Tổng cộng dồn $S_k$',
      meaning: 'Tổng của $k$ số đầu tiên trong dãy: $S_1 = a_1,\\; S_2 = a_1 + a_2,\\; S_3 = a_1 + a_2 + a_3$.',
      example: 'Với dãy $a = (2, 3, 5)$ thì $S_1 = 2,\\; S_2 = 5,\\; S_3 = 10$.',
    },
    {
      symbol: 'BĐT Schur bậc 3',
      meaning: 'Với $a, b, c \\ge 0$: $a^3 + b^3 + c^3 + 3abc \\ge ab(a+b) + bc(b+c) + ca(c+a)$, tương đương $abc \\ge (a+b-c)(b+c-a)(c+a-b)$.',
      example: 'Với $a=b=c=1$: $VT = 1+1+1+3 = 6$, $VP = 2+2+2 = 6$ (dấu bằng xảy ra).',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Gom nhóm Abel cho 3 số & Chứng minh Schur 4 dòng',
    statement: '1) Khai triển Abel cho $a_1 b_1 + a_2 b_2 + a_3 b_3$.\n2) Chứng minh BĐT Schur bậc 3: $a^3 + b^3 + c^3 + 3abc \\ge ab(a+b) + bc(b+c) + ca(c+a)$ với $a, b, c \\ge 0$.',
    steps: [
      '1) Thay $a_1 = S_1,\\; a_2 = S_2 - S_1,\\; a_3 = S_3 - S_2$: $a_1b_1 + a_2b_2 + a_3b_3 = S_1 b_1 + (S_2 - S_1)b_2 + (S_3 - S_2)b_3 = S_1(b_1 - b_2) + S_2(b_2 - b_3) + S_3 b_3$.',
      '2) Không mất tính tổng quát giả sử $a \\ge b \\ge c \\ge 0$. Viết lại $VT - VP = a(a-b)(a-c) + b(b-a)(b-c) + c(c-a)(c-b)$.',
      'Nhóm hai số hạng đầu: $(a-b)[a(a-c) - b(b-c)] + c(a-c)(b-c) = (a-b)^2(a+b-c) + c(a-c)(b-c)$.',
      'Vì $a \\ge b \\ge c \\ge 0$ nên $a + b - c \\ge 0$, $a - c \\ge 0$, $b - c \\ge 0$, suy ra $VT - VP \\ge 0$ (đpcm).',
    ],
  },
  mustProveBox: [
    'BĐT Schur bậc 3 là kiến thức ngoài SGK THCS — khi dùng trong phòng thi Chuyên KHTN, BẮT BUỘC phải viết lại 4 dòng chứng minh ở trên (sắp thứ tự $a \\ge b \\ge c \\ge 0$ và nhóm $(a-b)^2(a+b-c) + c(a-c)(b-c) \\ge 0$).',
    'Khi dùng Khai triển Abel để đánh giá, bắt buộc kiểm tra điều kiện dãy $b_k$ đơn điệu ($b_k - b_{k+1} \\ge 0$) trước khi thay $S_k \\le M_k$.',
  ],
  mistakeCompare: [
    {
      wrong: 'Áp dụng thẳng "Theo bất đẳng thức Schur, ta có $a^3+b^3+c^3+3abc \\ge \\sum ab(a+b)$" mà không chứng minh.',
      right: 'Viết thêm 4 dòng chứng minh Schur từ giả sử $a \\ge b \\ge c \\ge 0$ rồi mới áp dụng.',
    },
    {
      wrong: 'Dùng Abel khi chưa sắp xếp thứ tự $b_1 \\ge b_2 \\ge b_3$, làm hiệu $(b_k - b_{k+1})$ không xác định dấu.',
      right: 'Sắp xếp $b_1 \\ge b_2 \\ge \\dots \\ge b_n$ trước để đảm bảo $b_k - b_{k+1} \\ge 0$.',
    },
  ],
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào công thức',
      content: `- **Khai triển Abel (Tổng từng phần):** Tưởng tượng bạn mua $3$ món hàng giá $b_1 \\ge b_2 \\ge b_3$, với số lượng lần lượt là $a_1, a_2, a_3$. Thay vì tính $a_1 b_1 + a_2 b_2 + a_3 b_3$, bạn có thể tính theo kiểu "bậc thang": trả phần chênh lệch $(b_1 - b_2)$ cho $a_1$ món đầu, trả $(b_2 - b_3)$ cho $(a_1 + a_2)$ món, rồi trả giá gốc $b_3$ cho cả $(a_1 + a_2 + a_3)$ món!
  Cách gom này cực kỳ lợi hại khi đề bài cho sẵn giả thiết chặn từng tổng cộng dồn $a_1$, $a_1 + a_2$, $a_1 + a_2 + a_3$!`,
    },
    {
      type: 'theorem',
      title: 'Công thức Abel & BĐT Schur',
      content: `- **Khai triển Abel:** Cho hai dãy $a_1, \\dots, a_n$ và $b_1, \\dots, b_n$, đặt $S_k = \\sum_{i=1}^k a_i$:
$$\\sum_{k=1}^n a_k b_k = S_n b_n + \\sum_{k=1}^{n-1} S_k (b_k - b_{k+1})$$
- **Bất đẳng thức Schur bậc 3:** Với $a, b, c \\ge 0$:
$$a^3 + b^3 + c^3 + 3abc \\ge ab(a+b) + bc(b+c) + ca(c+a)$$
  *(Dạng hệ quả hay dùng: $abc \\ge (a+b-c)(b+c-a)(c+a-b)$, hoặc $a^2 + b^2 + c^2 + \\frac{9abc}{a+b+c} \\ge 2(ab + bc + ca)$).*`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy điều kiện sắp thứ tự biến ($x_1 \\ge x_2 \\ge \\dots \\ge x_n$) kèm chuỗi chặn tổng từng phần ($x_1 \\le \\dots,\\; x_1+x_2 \\le \\dots$):** Dùng ngay Khai triển Abel!
- **Thấy BĐT 3 biến đối xứng bậc 3 có chứa $abc$ ở chiều ngược với AM-GM thông thường:** Nghĩ ngay đến Schur bậc 3.`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Quên kiểm tra dấu của $(b_k - b_{k+1})$:** Để nhân với $S_k \\le M_k$ mà giữ nguyên chiều, bắt buộc dãy $b_k$ phải giảm dần ($b_k - b_{k+1} \\ge 0$). Nếu ngược lại phải sắp xếp lại thứ tự biến trước.`,
    },
  ],
  examples: [
    {
      id: 'ds7-ex1',
      title: 'Ví dụ (Đề kiểm tra KHTN 2020 Vòng 1 – Đợt 1, Câu IV)',
      statement: `Với $-1 \\le x \\le 1$ và $a_1, a_2, a_3 \\ge 1$, chứng minh rằng:
$$(a_1 + x)(a_2 + x)(a_3 + x) \\le 4(a_1 a_2 a_3 + x)$$`,
      hint: `Thử chứng minh cho $2$ số trước: $\\left(\\frac{a_1+x}{2}\\right)\\left(\\frac{a_2+x}{2}\\right) \\le \\frac{a_1 a_2 + x}{2}$ bằng cách xét hiệu, sau đó áp dụng liên tiếp $2$ lần để mở rộng ra $3$ số!`,
      solution: `- Trước hết ta chứng minh bổ đề cho $2$ số $a_1, a_2 \\ge 1$ và $-1 \\le x \\le 1$:
$$\\frac{a_1 + x}{2} \\cdot \\frac{a_2 + x}{2} \\le \\frac{a_1 a_2 + x}{2} \\iff (a_1 + x)(a_2 + x) \\le 2(a_1 a_2 + x)$$
- Thật vậy, xét hiệu:
$$2(a_1 a_2 + x) - (a_1 + x)(a_2 + x) = a_1 a_2 - x(a_1 + a_2) + 2x - x^2$$
$$= (a_1 - 1)(a_2 - 1) + (1 - x)(a_1 + a_2 - 2) + (1 - x^2) \\ge 0$$
  (đúng vì $a_1, a_2 \\ge 1$ và $-1 \\le x \\le 1 \\implies 1 - x \\ge 0,\\; 1 - x^2 \\ge 0$).
- Vì $a_1, a_2 \\ge 1$ nên $a_1 a_2 \\ge 1$, và vì $a_3 \\ge 1,\\; x \\ge -1$ nên $\\frac{a_3 + x}{2} \\ge 0$. Áp dụng bổ đề thêm một lần nữa cho cặp $(a_1 a_2, a_3)$:
$$\\frac{a_1 + x}{2} \\cdot \\frac{a_2 + x}{2} \\cdot \\frac{a_3 + x}{2} \\le \\frac{a_1 a_2 + x}{2} \\cdot \\frac{a_3 + x}{2} \\le \\frac{a_1 a_2 a_3 + x}{2}$$
- Nhân cả hai vế với $8$, ta được:
$$(a_1 + x)(a_2 + x)(a_3 + x) \\le 4(a_1 a_2 a_3 + x) \\quad (\\text{đpcm}).$$`,
      whyBox:
        'Tại sao trong bài toán 3 biến $(a_1+x)(a_2+x)(a_3+x) \\le 4(a_1a_2a_3+x)$ lại nghĩ ra chia cho $8 = 2^3$ để đưa về dạng $\\frac{a_1+x}{2} \\cdot \\frac{a_2+x}{2} \\le \\frac{a_1a_2+x}{2}$? Vì vế trái là tích 3 thừa số bậc nhất, vế phải là $4 = 2^{3-1}$ nhân với biểu thức chỉ có 1 dấu cộng $+x$! Dạng đó gợi ý ngay tính chất "quy nạp nhân từng cặp": gộp 2 số vẫn giữ nguyên cấu trúc $\\frac{A+x}{2}$ và điều kiện $a_1a_2 \\ge 1$ được bảo toàn.',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh: Khai triển Abel & BĐT Schur',
    questions: [
      {
        id: 'ds7-q1',
        prompt: 'Trong khai triển Abel $a_1b_1 + a_2b_2 + a_3b_3 = S_1(b_1 - b_2) + S_2(b_2 - b_3) + S_3b_3$, hệ số của $S_2$ là:',
        options: ['$b_2 + b_3$', '$b_2 - b_3$', '$b_3 - b_2$', '$b_1 - b_3$'],
        correctIndex: 1,
        explanation: 'Với $S_k = a_1 + \\dots + a_k$, tổng viết thành $\\sum_{k=1}^{n-1} S_k(b_k - b_{k+1}) + S_n b_n$.',
      },
      {
        id: 'ds7-q2',
        prompt: 'Dạng phân tích nào sau đây của BĐT Schur bậc 3 giúp chứng minh $VT \\ge VP$ nhanh nhất khi giả sử $a \\ge b \\ge c \\ge 0$?',
        options: [
          '$(a-b)^2(a+b-c) + c(a-c)(b-c) \\ge 0$',
          '$(a-b)^2 + (b-c)^2 + (c-a)^2 \\ge 0$',
          '$(a+b+c)(ab+bc+ca) \\ge 9abc$',
          '$(a-b)(b-c)(c-a) \\ge 0$',
        ],
        correctIndex: 0,
        explanation: 'Khi $a \\ge b \\ge c \\ge 0$, mọi nhân tử trong $(a-b)^2(a+b-c) + c(a-c)(b-c)$ đều không âm.',
      },
      {
        id: 'ds7-q3',
        prompt: 'Từ BĐT Schur $a^3+b^3+c^3+3abc \\ge ab(a+b)+bc(b+c)+ca(c+a)$, nếu $a + b + c = p$ và $ab + bc + ca = q$, hệ quả đúng cho $p, q, r = abc$ là:',
        options: [
          '$p^3 - 4pq + 9r \\ge 0$',
          '$p^3 + 4pq - 9r \\ge 0$',
          '$p^3 - 2pq + 3r \\ge 0$',
          '$p^2 - 4q + 9r \\ge 0$',
        ],
        correctIndex: 0,
        explanation: 'Thay $a^3+b^3+c^3 = p^3 - 3pq + 3r$ và $\\sum ab(a+b) = pq - 3r$ vào Schur được $p^3 - 4pq + 9r \\ge 0$.',
      },
    ],
  },
  exercises: [
    {
      id: 'ds7-bt1',
      title: 'Bài 1 (Khai triển Abel với chuỗi tổng cộng dồn)',
      source: 'Đề luyện thi Chuyên KHTN',
      statement: `Cho $a \\ge b \\ge c \\ge 0$ và $x, y, z \\ge 0$ thỏa mãn $x \\le 1,\\; x + y \\le 5,\\; x + y + z \\le 14$. Chứng minh rằng:
$$ax + by + cz \\le a + 4b + 9c$$`,
      hints: [
        'Đặt $S_1 = x,\\; S_2 = x + y,\\; S_3 = x + y + z$, viết $ax + by + cz$ theo $S_1, S_2, S_3$ bằng khai triển Abel.',
        'Dùng $a - b \\ge 0,\\; b - c \\ge 0,\\; c \\ge 0$ để thay trực tiếp $S_1 \\le 1,\\; S_2 \\le 5,\\; S_3 \\le 14$.',
      ],
      solution: `**Bước 1:** Đặt $S_1 = x,\\; S_2 = x + y,\\; S_3 = x + y + z$. Ta có $x = S_1$, $y = S_2 - S_1$, $z = S_3 - S_2$.
Áp dụng khai triển Abel:
$$ax + by + cz = a S_1 + b(S_2 - S_1) + c(S_3 - S_2) = S_1(a - b) + S_2(b - c) + S_3 c$$

**Bước 2:** Vì $a \\ge b \\ge c \\ge 0$ nên $a - b \\ge 0,\\; b - c \\ge 0,\\; c \\ge 0$. Kết hợp với giả thiết $S_1 \\le 1,\\; S_2 \\le 5,\\; S_3 \\le 14$:
$$ax + by + cz \\le 1(a - b) + 5(b - c) + 14c = a + 4b + 9c$$

**Bước 3:** Dấu bằng xảy ra chẳng hạn khi $x = 1,\\; y = 4,\\; z = 9$ (đpcm).`,
    },
    {
      id: 'ds7-bt2',
      title: 'Bài 2 (Ứng dụng BĐT Schur bậc 3)',
      source: 'Đề ôn tập Phân loại Vòng 2 KHTN',
      statement: `Cho các số thực không âm $a, b, c$ thỏa mãn $a + b + c = 3$. Chứng minh rằng:
$$a^2 + b^2 + c^2 + abc \\ge 4$$`,
      hints: [
        'Chứng minh BĐT Schur bậc 3 rồi viết theo $p = a+b+c = 3,\\; q = ab+bc+ca,\\; r = abc$ để suy ra $abc \\ge \\frac{4}{3}q - 3$.',
        'Thay $a^2 + b^2 + c^2 = 9 - 2q$ vào biểu thức và dùng $q \\le \\frac{p^2}{3} = 3$.',
      ],
      solution: `**Bước 1 (Chứng minh BĐT Schur bậc 3):**
Không mất tính tổng quát giả sử $a \\ge b \\ge c \\ge 0$. Ta có:
$$a^3 + b^3 + c^3 + 3abc - ab(a+b) - bc(b+c) - ca(c+a) = (a - b)^2(a + b - c) + c(a - c)(b - c) \\ge 0$$
Đặt $p = a + b + c = 3,\\; q = ab + bc + ca,\\; r = abc$. Viết lại bất đẳng thức Schur theo $p, q, r$:
$$p^3 - 3pq + 3r + 3r \\ge pq - 3r \\iff 9r \\ge 4pq - p^3 = 12q - 27 \\iff abc \\ge \\frac{4}{3}q - 3$$

**Bước 2 (Thay vào biểu thức cần chứng minh):**
Ta có $a^2 + b^2 + c^2 = (a + b + c)^2 - 2(ab + bc + ca) = 9 - 2q$. Do đó:
$$a^2 + b^2 + c^2 + abc \\ge (9 - 2q) + \\left(\\frac{4}{3}q - 3\\right) = 6 - \\frac{2}{3}q$$

**Bước 3 (Chốt bất đẳng thức):**
Vì $q = ab + bc + ca \\le \\frac{(a+b+c)^2}{3} = \\frac{9}{3} = 3$, suy ra:
$$6 - \\frac{2}{3}q \\ge 6 - \\frac{2}{3} \\cdot 3 = 4$$
Dấu bằng xảy ra khi và chỉ khi $a = b = c = 1$ (đpcm).`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Khai triển Abel & BĐT Schur', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Khai triển Abel', level: 1, x: 70, y: 140 },
      { id: 'n2', label: 'BĐT Schur bậc 3', level: 1, x: 430, y: 140 },
      { id: 'n1-1', label: '∑a_k b_k = S_n b_n + ∑ S_k(b_k - b_{k+1})', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: 'a³ + b³ + c³ + 3abc ≥ ∑ ab(a + b)', level: 2, x: 430, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'n1', target: 'n1-1' },
      { id: 'e4', source: 'n2', target: 'n2-1' },
    ],
  },
};
