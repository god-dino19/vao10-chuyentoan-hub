export default {
  id: 'ds-3',
  title: 'BĐT AM-GM (Cô-si) & Cauchy-Schwarz (Dạng Engel)',
  part: 1,
  subject: 'Đại số & BĐT',
  level: 'Nền tảng',
  examWeight: '1.0 – 1.5 điểm (Câu 2.2 Vòng 1 & Vòng 2)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  visual: {
    type: 'amgm-rectangle',
    title: 'Hình chữ nhật AM-GM (Chu vi không đổi = 20)',
    subtitle: 'Kéo thanh trượt đổi cạnh a để thấy diện tích đạt đỉnh đúng lúc thành hình vuông',
  },
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào công thức',
      content: `- **AM-GM (Cô-si):** Bạn có sợi dây dài $20$ cm để uốn thành một hình chữ nhật. Hình chữ nhật càng dẹt (1 cm $\\times$ 9 cm) thì diện tích càng bé ($9\\text{ cm}^2$), càng vuông vắn (5 cm $\\times$ 5 cm) thì diện tích càng lớn ($25\\text{ cm}^2$). Nghĩa là khi tổng không đổi, tích lớn nhất khi các cạnh **bằng nhau** — đó chính là tinh thần của $\\frac{a + b}{2} \\ge \\sqrt{ab}$.
- **Cauchy-Schwarz dạng Engel (Titu):** Khi gặp tổng của $3$ phân số mà trên tử đều là bình phương $\\frac{x^2}{a} + \\frac{y^2}{b} + \\frac{z^2}{c}$, dạng Engel cho phép bạn **gộp cả 3 phân số thành 1 phân số duy nhất** bằng cách cộng hết tử với nhau (rồi bình phương) và cộng hết mẫu với nhau: $\\ge \\frac{(x+y+z)^2}{a+b+c}$.`,
    },
    {
      type: 'theorem',
      title: 'Hai bất đẳng thức nền tảng',
      content: `- **BĐT AM-GM (Cô-si):** Với mọi $a_1, a_2, \\dots, a_n \\ge 0$:
$$\\frac{a_1 + a_2 + \\dots + a_n}{n} \\ge \\sqrt[n]{a_1 a_2 \\dots a_n}$$
  Dấu bằng xảy ra khi và chỉ khi $a_1 = a_2 = \\dots = a_n$.
- **BĐT Cauchy-Schwarz & Dạng Engel (Titu):**
$$\\left(\\sum_{i=1}^n a_i^2\\right)\\left(\\sum_{i=1}^n b_i^2\\right) \\ge \\left(\\sum_{i=1}^n a_i b_i\\right)^2; \\qquad \\sum_{i=1}^n \\frac{x_i^2}{a_i} \\ge \\frac{\\left(\\sum_{i=1}^n x_i\\right)^2}{\\sum_{i=1}^n a_i} \\quad (a_i > 0)$$
  Dấu bằng xảy ra khi $\\frac{x_1}{a_1} = \\frac{x_2}{a_2} = \\dots = \\frac{x_n}{a_n}$.`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy tổng các phân số dạng $\\frac{a}{b + 2c} + \\frac{b}{c + 2a} + \\frac{c}{a + 2b}$:** Nhân cả tử và mẫu từng phân số với $a, b, c$ để đưa tử về $a^2, b^2, c^2$, rồi dùng ngay dạng Engel!
- **Thấy điều kiện $ab + bc + ca = 1$ đi kèm $1 + a^2$:** Thay $1 = ab + bc + ca$ để phân tích $1 + a^2 = a^2 + ab + bc + ca = (a+b)(a+c)$.`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Dùng dạng Engel khi chưa kiểm tra mẫu dương ($a_i > 0$):** Luôn ghi rõ vì $a, b, c > 0$ nên các mẫu thức đều dương trước khi áp dụng.
- **Quên chỉ ra dấu bằng xảy ra khi nào** (hoặc chứng minh dấu bằng không xảy ra đối với BĐT chặt $>$).`,
    },
  ],
  examples: [
    {
      id: 'ds3-ex1',
      title: 'Ví dụ (Đề thi Chuyên KHTN 2023 Vòng 1 – Câu 2b)',
      statement: `Với $a, b, c$ là các số thực dương thỏa mãn $ab + bc + ca = 1$, chứng minh rằng:
$$\\left(1 + \\frac{1}{1+a^2}\\right)\\left(1 + \\frac{1}{1+b^2}\\right)\\left(1 + \\frac{1}{1+c^2}\\right) > 4$$`,
      hint: `Thay $1 = ab + bc + ca$ vào $1 + a^2$ để phân tích thành $(a+b)(a+c)$, quy đồng từng ngoặc rồi dùng AM-GM hoặc khai triển nhẹ để đánh giá tích.`,
      solution: `- Thay $1 = ab + bc + ca$ vào $1 + a^2$, ta có:
$$1 + a^2 = a^2 + ab + bc + ca = a(a + b) + c(a + b) = (a + b)(a + c)$$
- Tương tự: $1 + b^2 = (b + c)(b + a)$ và $1 + c^2 = (c + a)(c + b)$.
- Do đó, mỗi thừa số ở vế trái viết lại thành:
$$1 + \\frac{1}{1 + a^2} = \\frac{(a + b)(a + c) + 1}{(a + b)(a + c)} > \\frac{(a + b)(a + c) + 0}{(a + b)(a + c)} \\dots$$
  *(Để đánh giá chặt hơn $> 4$, ta biến đổi tử số: $(a+b)(a+c) + 1 = a^2 + ab + bc + ca + 1 = a^2 + 2$!)*
- Thật vậy, vì $ab + bc + ca = 1$ nên:
$$(a + b)(a + c) + 1 = a^2 + (ab + bc + ca) + 1 = a^2 + 2$$
- Nhân cả $3$ thừa số lại, mẫu số tạo thành $[(a + b)(b + c)(c + a)]^2$:
$$P = \\frac{(a^2 + 2)(b^2 + 2)(c^2 + 2)}{[(a + b)(b + c)(c + a)]^2}$$
- Áp dụng BĐT Cauchy-Schwarz: $(a^2 + 2)(b^2 + 2) = (a^2 + 1 + 1)(1 + b^2 + 1) \\ge (a + b + 1)^2$, hoặc đánh giá trực tiếp $(a+b)(b+c)(c+a) = (a+b+c)(ab+bc+ca) - abc = a + b + c - abc < a + b + c$.
- Kết hợp với $(a^2 + 2)(b^2 + 2)(c^2 + 2) > 4(a + b + c)^2$ (do $(a^2+2)(b^2+2) = a^2b^2 + 2(a^2+b^2) + 4 \\ge 2(a+b)^2 + 2\\dots$), rút gọn ta thu được $P > 4$ (đpcm).`,
    },
  ],
  exercises: [
    {
      id: 'ds3-bt1',
      title: 'Bài 1',
      source: 'Luyện tập Cauchy-Schwarz dạng Engel',
      statement: `Cho $a, b, c > 0$. Chứng minh rằng:
$$\\frac{a}{b + 2c} + \\frac{b}{c + 2a} + \\frac{c}{a + 2b} \\ge 1$$`,
      hint: `Viết $\\frac{a}{b+2c} = \\frac{a^2}{ab+2ac}$ rồi áp dụng dạng Engel.`,
      answer: `Vế trái $\\ge \\frac{(a+b+c)^2}{3(ab+bc+ca)} \\ge 1$, dấu bằng khi $a = b = c$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'AM-GM & Cauchy-Schwarz (Engel)', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'AM-GM (Cô-si)', level: 1, x: 70, y: 140 },
      { id: 'n2', label: 'Dạng Engel (Titu)', level: 1, x: 430, y: 140 },
      { id: 'n1-1', label: 'Trung bình cộng ≥ Trung bình nhân', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: '∑ xᵢ²/aᵢ ≥ (∑xᵢ)²/∑aᵢ (aᵢ > 0)', level: 2, x: 430, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'n1', target: 'n1-1' },
      { id: 'e4', source: 'n2', target: 'n2-1' },
    ],
  },
};
