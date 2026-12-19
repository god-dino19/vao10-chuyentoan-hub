export default {
  id: 'sh-5',
  title: 'Phương pháp Biệt thức Δ & Hiệu hai bình phương',
  part: 3,
  subject: 'Số học',
  level: 'Nâng cao',
  examWeight: '1.0 – 1.5 điểm (Câu 2.1 Vòng 2 KHTN)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  isPlaceholder: false,
  summary30s: {
    targetQuestion: 'Câu 2.1 (Vòng 2 Toán Chuyên KHTN)',
    points: '1,0 – 1,5 điểm',
    coreIdea: 'Coi PT bậc 2 theo 1 ẩn rồi ép $\\Delta$ là **số chính phương** ($\\Delta = k^2$), hoặc nhân $4$ để biến về **hiệu hai bình phương** $A^2 - B^2 = C$ rồi xét ước cùng tính chẵn lẻ.',
  },
  symbolGlossary: [
    {
      symbol: '$\\Delta = b^2 - 4ac = k^2$',
      meaning: 'Điều kiện để phương trình bậc hai có nghiệm hữu tỉ/nguyên là biệt thức $\\Delta$ không âm và phải là bình phương của một số nguyên.',
      tinyExample: '$y^2 - 2xy + 3x - 1 = 0$ có $\\Delta\'_y = x^2 - 3x + 1 = k^2$.',
    },
    {
      symbol: '$(A - B)(A + B) = C$ cùng tính chẵn lẻ',
      meaning: 'Hai thừa số $(A-B)$ và $(A+B)$ có hiệu bằng $2B$ (số chẵn), nên chúng **hoặc cùng chẵn, hoặc cùng lẻ** — giúp loại ngay một nửa số cặp ước!',
      tinyExample: 'Nếu $C = 10 = 2 \\cdot 5$ thì không tách được thành $(A-B)(A+B)$ vì $2$ chẵn còn $5$ lẻ!',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1 — Hiệu hai bình phương)',
    statement: 'Tìm tất cả các cặp số nguyên dương $(x; y)$ thỏa mãn $x^2 - y^2 = 15$.',
    steps: [
      'Bước 1: Phân tích $(x - y)(x + y) = 15$. Vì $x, y \\ge 1$ nên $x + y > x - y$ và $x + y > 0 \\implies x - y > 0$.',
      'Bước 2: Các cặp ước dương của $15$ với $x - y < x + y$ là $(1; 15)$ và $(3; 5)$ (cả hai cặp đều cùng lẻ!).',
      'Bước 3: Giải 2 hệ: $(1; 15) \\implies x = 8, y = 7$; $(3; 5) \\implies x = 4, y = 1$.',
    ],
  },
  mistakeCompare: [
    {
      wrong: 'Giải $(A - B)(A + B) = 25$ mà liệt kê cả $(A-B; A+B) = (25; 1)$ khi $A, B \\ge 0$.',
      right: 'Với $A, B \\ge 0$ luôn có $A + B \\ge |A - B|$; kết hợp cùng tính chẵn lẻ để giảm tối đa trường hợp.',
    },
    {
      wrong: 'Nhân $4$ vào phương trình để hoàn thành bình phương nhưng quên nhân $4$ cho hằng số tự do ở vế phải.',
      right: 'Nhân $4$ cho **tất cả** các hạng tử ở cả hai vế rồi mới thêm bớt hằng số để tạo $(2x + \\dots)^2$.',
    },
  ],
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào công thức',
      content: `- **Hiệu hai bình phương $A^2 - B^2 = C$:** Thay vì mò mẫm hai số bình phương trừ nhau ra $25$, ta tách thành $(A - B)(A + B) = 25$. Vì $A, B$ là số nguyên nên $(A - B)$ và $(A + B)$ chỉ có thể là vài cặp ước hiếm hoi của $25$ — giải hệ cộng trừ là ra ngay!
- **Biệt thức $\\Delta$:** Khi coi phương trình bậc 2 theo ẩn $y$ với tham số $x$, công thức nghiệm có chứa $\\sqrt{\\Delta}$. Muốn $y$ là số nguyên thì ít nhất $\\Delta$ phải không âm ($\\Delta \\ge 0$) và rút căn ra số nguyên đẹp — tức $\\Delta$ phải là số chính phương.`,
    },
    {
      type: 'theorem',
      title: 'Kiến thức cốt lõi',
      content: `- **Phương pháp $\\Delta$:** Phương trình $ay^2 + by + c = 0$ ($a \\ne 0$) có ít nhất một nghiệm nguyên khi và chỉ khi $\\Delta = b^2 - 4ac \\ge 0$, $\\Delta$ là số chính phương, và ít nhất một trong hai giá trị $-b + \\sqrt{\\Delta}$ hoặc $-b - \\sqrt{\\Delta}$ chia hết cho $2a$ (có cả hai nghiệm nguyên khi cả hai giá trị đều chia hết cho $2a$).
- **Kỹ thuật nhân $4$ tạo hiệu hai bình phương:** Khi gặp phương trình bậc $2$ hai ẩn không có hệ số chẵn ở $xy$ hoặc $x$, nhân hai vế với $4$ (hoặc hằng số phù hợp) để hoàn thành bình phương $A^2 - B^2 = C$, rồi xét ước của $C$.
- **Mẹo giảm một nửa trường hợp:** $(A - B)$ và $(A + B)$ luôn **cùng tính chẵn lẻ** (vì hiệu của chúng là $2B$ chẵn), và với $A, B \\ge 0$ thì $A + B \\ge |A - B|$.`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy phương trình bậc 2 chứa $y^2 + 2xy$ hoặc hai biểu thức cùng bằng bình phương ($4p + q = x^2$, $9p + q = y^2$):**
  - Với $y^2 + 2xy$: cộng thêm $x^2$ vào hai vế để gom thành $(x + y)^2$!
  - Với hai bình phương cùng chứa $q$: trừ hai phương trình cho nhau để khử $q$, ra ngay $(y - x)(y + x) = 5p$.`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Quên kiểm tra điều kiện cùng tính chẵn lẻ:** Có thể không sai đáp số nhưng mất thời gian xét thừa trường hợp; ngược lại, nếu chia trường hợp sai dấu (ví dụ $(2x+a+2)(2x-a+2) = -25$ có vế phải âm!) rất dễ bỏ sót cặp $(1; -25)$ và $(-25; 1)$.`,
    },
  ],
  examples: [
    {
      id: 'sh5-ex1',
      title: 'Ví dụ (Đề kiểm tra KHTN 2023 Vòng 2 – Đợt 1)',
      statement: `Tìm tất cả các cặp số nguyên dương $(x; y)$ thỏa mãn:
$$3x^2 + 8x + 29 = y(2x + y)$$`,
      hint: `Phá ngoặc vế phải được $y^2 + 2xy$. Để vế phải thành bình phương đúng, cộng thêm $x^2$ vào cả hai vế! Sau đó nhân $4$ vế trái để đưa về hiệu hai bình phương bằng $-25$.`,
      solution: `- Cộng $x^2$ vào hai vế của phương trình:
$$4x^2 + 8x + 29 = x^2 + 2xy + y^2 = (x + y)^2$$
- Đặt $a = x + y$ (vì $x, y \\in \\mathbb{Z}^+$ nên $a \\in \\mathbb{Z}^+$ và $a > x$). Phương trình trở thành:
$$(2x + 2)^2 + 25 = a^2 \\iff a^2 - (2x + 2)^2 = 25$$
$$\\iff (a - 2x - 2)(a + 2x + 2) = 25$$
- Vì $x, a \\in \\mathbb{Z}^+$ nên $a + 2x + 2 > 0$, suy ra $a - 2x - 2 > 0$ và $a + 2x + 2 > a - 2x - 2$.
- Vì $25 = 1 \\cdot 25 = 5 \\cdot 5$, nên chỉ có duy nhất một trường hợp:
$$\\begin{cases} a - 2x - 2 = 1 \\\\ a + 2x + 2 = 25 \\end{cases} \\iff \\begin{cases} 2a = 26 \\implies a = 13 \\\\ 4x + 4 = 24 \\implies x = 5 \\end{cases}$$
- Suy ra $y = a - x = 13 - 5 = 8$ (thỏa mãn $x, y \\in \\mathbb{Z}^+$).
- Thử lại: $3\\cdot 5^2 + 8\\cdot 5 + 29 = 144 = 8(10 + 8)$, đúng! Vậy $(x; y) = (5; 8)$.`,
      whyBox: [
        {
          step: 'Tại sao ở đây lại chọn gom theo $x + y = a$ hoặc xét $\\Delta$ theo $x$?',
          reason: 'Vì $3x^2 + xy - 8y^2 = \\dots$ có thể coi là bậc 2 theo $x$, nhưng đặt $a = x + y$ làm biến đổi về $a^2 - (2x + 2)^2 = 25$ đẹp hơn nhiều vì $x, y$ triệt tiêu gọn thành hiệu hai bình phương!',
        },
      ],
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Biệt thức Δ & Hiệu hai bình phương',
    subtitle: 'Kiểm tra kỹ năng nhân 4 tạo bình phương và tính chẵn lẻ',
    questions: [
      {
        id: 'sh5-q1',
        prompt: 'Phương trình $A^2 - B^2 = 14$ ($A, B \\in \\mathbb{Z}$) có bao nhiêu cặp nghiệm nguyên?',
        options: ['$0$ (vô nghiệm)', '$2$ cặp', '$4$ cặp', '$8$ cặp'],
        correctIndex: 0,
        explanation: '$A - B$ và $A + B$ cùng tính chẵn lẻ nên tích của chúng hoặc lẻ, hoặc chia hết cho $4$. Số $14$ chia $4$ dư $2$ nên vô nghiệm ngay!',
      },
      {
        id: 'sh5-q2',
        prompt: 'Để đưa biểu thức $x^2 + 3x$ về dạng bình phương cộng/trừ hằng số mà không dùng phân số, ta nhân thêm hằng số nào?',
        options: ['Nhân $2$', 'Nhân $4$ để được $4x^2 + 12x = (2x + 3)^2 - 9$', 'Nhân $3$', 'Nhân $8$'],
        correctIndex: 1,
        explanation: 'Nhân $4$ biến hệ số bậc 2 thành $4x^2 = (2x)^2$ và hệ số bậc 1 thành chẵn ($12x = 2 \\cdot 2x \\cdot 3$).',
      },
      {
        id: 'sh5-q3',
        prompt: 'Khi giải $x^2 - 2xy + 2y^2 - 4y + 4 = 0$ theo phương pháp $\\Delta$ hoặc ghép bình phương, cách nhanh nhất là gì?',
        options: [
          'Cộng thêm $y^2$ hai vế',
          'Tách thành $(x - y)^2 + (y - 2)^2 = 0 \\implies x = y = 2$',
          'Xét $\\pmod{3}$',
          'Đặt $x = ky$',
        ],
        correctIndex: 1,
        explanation: 'Tổng hai bình phương bằng $0$ khi cả hai đồng thời bằng $0 \\implies y = 2, x = 2$.',
      },
    ],
  },
  exercises: [
    {
      id: 'sh5-bt1',
      title: 'Bài 1 (Hiệu hai bình phương)',
      source: 'Đề kiểm tra KHTN 2023 Vòng 2 – Đợt 2',
      statement: `Tìm các số nguyên tố $p, q$ sao cho $4p + q$ và $9p + q$ là các bình phương của số tự nhiên.`,
      hints: [
        'Gợi ý 1 (Hướng mở): Đặt $4p + q = x^2$ và $9p + q = y^2$ ($x, y \\in \\mathbb{N}$). Trừ hai phương trình cho nhau để khử $q$.',
        'Gợi ý 2 (Nút thắt): $(y - x)(y + x) = 5p$. Vì $p$ nguyên tố nên xét riêng $p = 5$ và $p \\neq 5$ để tìm $x, y$, từ đó suy ra $p, q$.',
      ],
      solution: `- Đặt $4p + q = x^2$ và $9p + q = y^2$ ($x, y \\in \\mathbb{N},\\; y > x$).
- Trừ vế với vế: $y^2 - x^2 = 5p \\iff (y - x)(y + x) = 5p$.
- Vì $y + x > y - x > 0$ và $p$ là số nguyên tố:
  - Nếu $p = 5$: $(y - x)(y + x) = 25 \\implies y - x = 1, y + x = 25 \\implies x = 12, y = 13 \\implies q = 144 - 20 = 124$ (không nguyên tố, loại).
  - Nếu $p \\neq 5$:
    - TH1: $y - x = 1, y + x = 5p \\implies 2x = 5p - 1$. Thử $p = 2 \\implies x$ lẻ (loại); với $p \\ge 3$ lẻ: $x = \\frac{5p-1}{2} \\implies 4p + q = \\frac{(5p-1)^2}{4}$, từ đó kiểm tra được $p = 3 \\implies x = 7 \\implies q = 49 - 12 = 37$ (nguyên tố, nhận!).
    - TH2: $y - x = 5, y + x = p$ (hoặc ngược lại) $\\implies$ giải tương tự không cho thêm nghiệm nguyên tố.
- Vậy $(p; q) = (3; 37)$.`,
    },
    {
      id: 'sh5-bt2',
      title: 'Bài 2 (Phương pháp Δ)',
      source: 'Ôn thi Số học KHTN',
      statement: `Tìm tất cả các cặp số nguyên $(x; y)$ thỏa mãn $x^2 + y^2 - 2x - 4y = 0$.`,
      hints: [
        'Gợi ý 1 (Hướng mở): Gom thành tổng hai bình phương $(x - 1)^2 + (y - 2)^2 = 5$.',
        'Gợi ý 2 (Nút thắt): Vì $5 = 1^2 + 2^2 = 2^2 + 1^2$, xét các giá trị của $|x - 1|$ và $|y - 2|$ trong $\\{1; 2\\}$.',
      ],
      solution: `- Phương trình tương đương $(x - 1)^2 + (y - 2)^2 = 5$.
- Vì $x, y \\in \\mathbb{Z}$ nên $(x - 1)^2, (y - 2)^2$ là hai số chính phương có tổng bằng $5 = 1 + 4$.
- Suy ra $(|x-1|; |y-2|) \\in \\{(1; 2), (2; 1)\\}$, cho ra $8$ nghiệm nguyên $(x; y) \\in \\{(2;4),(2;0),(0;4),(0;0),(3;3),(3;1),(-1;3),(-1;1)\\}$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Biệt thức Δ & Hiệu hai bình phương', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Phương pháp Δ', level: 1, x: 70, y: 140 },
      { id: 'n2', label: 'Hiệu hai bình phương', level: 1, x: 430, y: 140 },
      { id: 'n1-1', label: 'Δ ≥ 0 và Δ = k²', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: 'Nhân 4 hoặc cộng x² tạo A² - B² = C', level: 2, x: 350, y: 260 },
      { id: 'n2-2', label: 'A-B và A+B cùng tính chẵn lẻ', level: 2, x: 530, y: 260 },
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
