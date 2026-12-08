export default {
  id: 'sh-5',
  title: 'Phương pháp Biệt thức Δ & Hiệu hai bình phương',
  part: 1,
  subject: 'Số học',
  level: 'Nâng cao',
  examWeight: '1.0 – 1.5 điểm (Câu 2.1 Vòng 2 KHTN)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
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
      content: `- **Phương pháp $\\Delta$:** Phương trình $ay^2 + by + c = 0$ ($a \\ne 0$) có nghiệm nguyên khi và chỉ khi $\\Delta = b^2 - 4ac \\ge 0$ và $\\Delta$ là số chính phương (cộng thêm điều kiện $a \\mid -b \\pm \\sqrt{\\Delta}$).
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
    },
  ],
  exercises: [
    {
      id: 'sh5-bt1',
      title: 'Bài 1',
      source: 'Đề kiểm tra KHTN 2023 Vòng 2 – Đợt 2',
      statement: `Tìm các số nguyên tố $p, q$ sao cho $4p + q$ và $9p + q$ là các bình phương của số tự nhiên.`,
      hint: `Đặt $4p + q = x^2$ và $9p + q = y^2$ ($x, y \\in \\mathbb{N}$). Trừ hai vế để khử $q$: $(y - x)(y + x) = 5p$. Vì $p$ nguyên tố nên các cặp ước dương của $5p$ rất ít (xét riêng $p = 5$ và $p \\ne 5$).`,
      answer: `$(p; q) = (3; 37)$.`,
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
