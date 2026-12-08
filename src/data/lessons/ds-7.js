export default {
  id: 'ds-7',
  title: 'Khai triển Abel & Bất đẳng thức Schur',
  part: 1,
  subject: 'Đại số & BĐT',
  level: 'Phân loại 8–10',
  examWeight: '1.0 – 1.5 điểm (Câu 4 Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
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
$$(a_1 + x)(a_2 + x) - 2(a_1 a_2 + x) = -a_1 a_2 + (a_1 + a_2)x + x^2 - 2x$$
$$= -(a_1 - 1)(a_2 - 1) + (a_1 + a_2 - 2)x + (x^2 - 1) - (a_1 + a_2 - 2) + \\dots$$
  Gom khéo hơn theo $(1 - x)$:
$$= -(a_1 - 1)(a_2 - 1) + (x - 1)(a_1 + a_2 - 2 + x + 1 - 1) \\dots$$
  Kiểm tra trực tiếp:
$$2(a_1 a_2 + x) - (a_1 + x)(a_2 + x) = a_1 a_2 - x(a_1 + a_2) + 2x - x^2$$
$$= (a_1 - 1)(a_2 - 1) + (1 - x)(a_1 - 1 + a_2 - 1 + 1 - x) \\ge 0$$
  (đúng vì $a_1 \\ge 1,\\; a_2 \\ge 1$ và $1 - x \\ge 0$).
- Vì $a_1, a_2 \\ge 1$ nên $a_1 a_2 \\ge 1$. Áp dụng bổ đề thêm một lần nữa cho cặp $(a_1 a_2, a_3)$:
$$\\frac{a_1 + x}{2} \\cdot \\frac{a_2 + x}{2} \\cdot \\frac{a_3 + x}{2} \\le \\frac{a_1 a_2 + x}{2} \\cdot \\frac{a_3 + x}{2} \\le \\frac{a_1 a_2 a_3 + x}{2}$$
- Nhân cả hai vế với $8$, ta được:
$$(a_1 + x)(a_2 + x)(a_3 + x) \\le 4(a_1 a_2 a_3 + x) \\quad (\\text{đpcm}).$$`,
    },
  ],
  exercises: [
    {
      id: 'ds7-bt1',
      title: 'Bài 1',
      source: 'Đề thi Chuyên KHTN 2022 Vòng 1 – Câu 4',
      statement: `Cho $a, b, c$ là những số thực dương. Chứng minh rằng:
$$\\frac{2a}{a+b} + \\frac{a+b}{a+c} + \\frac{6a+2c}{3b+c} + \\frac{4a+3b+c}{b+c} \\ge \\frac{32a}{2a+b+c}$$`,
      hint: `Đưa về dạng tổng các phân thức có tử là bình phương (hoặc tách hằng số khéo léo rồi dùng Cauchy-Schwarz dạng Engel sao cho tổng tử số chỉ phụ thuộc vào $a$).`,
      answer: `Áp dụng Cauchy-Schwarz dạng Engel sau khi tách/ghép hằng số thích hợp để thu được mẫu tổng là $2a + b + c$.`,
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
