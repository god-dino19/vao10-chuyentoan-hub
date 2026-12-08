export default {
  id: 'th-5',
  title: 'Mô hình hóa Đồ thị & Định lý Ramsey R(3,3) = 6',
  part: 1,
  subject: 'Tổ hợp',
  level: 'Phân loại 8–10',
  examWeight: '1.0 điểm (Câu IV Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào công thức',
      content: `- Trong một bữa tiệc có $6$ người, hai người bất kỳ hoặc là **quen nhau** (nối bằng dây màu Đỏ), hoặc là **chưa từng gặp** (nối bằng dây màu Xanh). Định lý Ramsey $R(3, 3) = 6$ khẳng định: kiểu gì cũng có ít nhất một nhóm $3$ người **đôi một quen nhau** (tam giác Đỏ) hoặc **đôi một lạ nhau** (tam giác Xanh)!
- Còn nếu chỉ có $5$ người thì sao? Có đúng một cách xếp tránh được tam giác cùng màu: xếp $5$ người thành vòng tròn $5$ đỉnh ($C_5$), ai cũng chỉ quen $2$ người ngồi ngay cạnh mình và lạ $2$ người ngồi đối diện!`,
    },
    {
      type: 'theorem',
      title: 'Đồ thị tô 2 màu & Cấu trúc biên C₅',
      content: `- **Định lý Ramsey $R(3,3) = 6$:** Trong đồ thị đầy đủ $K_6$ mà mỗi cạnh được tô một trong $2$ màu Đỏ hoặc Xanh, luôn tồn tại ít nhất một tam giác đơn sắc (cả $3$ cạnh cùng Đỏ hoặc cùng Xanh).
- **Cấu hình biên $K_5$:** Trong $K_5$ tô $2$ màu không có tam giác đơn sắc, mọi đỉnh đều phải có đúng $2$ cạnh Đỏ và $2$ cạnh Xanh; khi đó các cạnh Đỏ tạo thành một **chu trình đơn $5$ đỉnh ($C_5$)** và các cạnh Xanh cũng tạo thành một chu trình $C_5$.`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy bài toán tìm số phần tử lớn nhất của tập $M$ mà mỗi cặp $x \\ne y$ thỏa đúng $1$ trong $2$ tính chất** (như $x+y \\in \\mathbb{Q}$ hoặc $xy \\in \\mathbb{Q}$):
  1. Coi mỗi số là một đỉnh của $K_{|M|}$, tô cạnh Đỏ nếu $x+y \\in \\mathbb{Q}$, Xanh nếu $xy \\in \\mathbb{Q}$.
  2. Chứng minh không có tam giác đơn sắc $\\implies |M| \\le 5$ (theo $R(3,3) = 6$).
  3. Xét $|M| = 5$ bằng chu trình $C_5$ để loại tiếp $\\implies |M| \\le 4$.
  4. Chỉ ra tập $4$ số cụ thể đạt dấu bằng!`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Quên chỉ ra tập $4$ số cụ thể thỏa mãn cả hai điều kiện:** Chứng minh $|M| \\le 4$ mới được $0,5/1,0$ điểm; phải xây dựng được tập $4$ số (như $\\{1+\\sqrt{2}, -1+\\sqrt{2}, 2-\\sqrt{2}, -2-\\sqrt{2}\\}$) và kiểm tra đủ cả $6$ cặp mới ăn trọn điểm!`,
    },
  ],
  examples: [
    {
      id: 'th5-ex1',
      title: 'Ví dụ (Đề chính thức Chuyên KHTN 2025 Vòng 2 – Câu IV)',
      statement: `Một tập $M$ các số thực phân biệt được gọi là *tập đặc biệt* nếu nó có những tính chất sau:
(i) Với mỗi $x, y \\in M,\\; x \\ne y$ thì $xy \\ne 0$, $x + y \\ne 0$ và đúng một trong hai số $xy,\\; x + y$ là số hữu tỷ;
(ii) Với mỗi $x \\in M$ thì $x^2$ là số vô tỷ.
Hãy tìm số phần tử lớn nhất có thể có của tập đặc biệt.`,
      hint: `Mô hình hóa thành đồ thị đầy đủ $K_{|M|}$: tô cạnh $xy$ màu Đỏ nếu $x+y \\in \\mathbb{Q}$, màu Xanh nếu $xy \\in \\mathbb{Q}$. Chứng minh không có tam giác đơn sắc để chặn $|M| \\le 5$, rồi dùng chu trình $C_5$ loại $|M| = 5$.`,
      solution: `- Xem các phần tử của $M$ là các đỉnh của đồ thị đầy đủ $K_{|M|}$. Với mỗi cặp phân biệt $x, y \\in M$, theo (i) có đúng một trong hai số $x + y$ và $xy$ là số hữu tỷ:
  - Tô cạnh $xy$ màu **Đỏ** nếu $x + y \\in \\mathbb{Q}$;
  - Tô cạnh $xy$ màu **Xanh** nếu $xy \\in \\mathbb{Q}$.
- **Bước 1 (Chứng minh không có tam giác đơn sắc):**
  - Nếu có tam giác $xyz$ toàn màu Đỏ ($x+y, y+z, z+x \\in \\mathbb{Q}$):
$$x = \\frac{(x + y) + (z + x) - (y + z)}{2} \\in \\mathbb{Q} \\implies x^2 \\in \\mathbb{Q} \\quad (\\text{trái với (ii)})$$
  - Nếu có tam giác $xyz$ toàn màu Xanh ($xy, yz, zx \\in \\mathbb{Q}$): vì $yz \\ne 0$ theo (i), ta có:
$$x^2 = \\frac{(xy)(zx)}{yz} \\in \\mathbb{Q} \\quad (\\text{trái với (ii)})$$
- **Bước 2 (Chặn $|M| \\le 5$):**
  - Nếu $|M| \\ge 6$, chọn $6$ đỉnh bất kỳ. Xét $1$ đỉnh $A$; $5$ cạnh từ $A$ đến $5$ đỉnh còn lại tô bởi $2$ màu nên theo Dirichlet có ít nhất $3$ cạnh cùng màu (giả sử Đỏ) nối $A$ với $B, C, D$. Để không có tam giác Đỏ thì $BC, CD, DB$ phải cùng màu Xanh, tạo tam giác Xanh $BCD$ (vô lý). Vậy $|M| \\le 5$.
- **Bước 3 (Loại trừ $|M| = 5$ bằng chu trình $C_5$):**
  - Nếu $|M| = 5$, mỗi đỉnh chỉ có tối đa $2$ cạnh Đỏ và tối đa $2$ cạnh Xanh (nếu có $\\ge 3$ cạnh cùng màu thì lập lại lý luận trên sẽ ra tam giác đơn sắc). Do đó mỗi đỉnh có đúng $2$ cạnh Đỏ và $2$ cạnh Xanh.
  - Khi đó $5$ cạnh Đỏ tạo thành chu trình $5$ đỉnh $x_1 - x_2 - x_3 - x_4 - x_5 - x_1$. Từ $x_1+x_2, x_2+x_3, x_3+x_4, x_4+x_5, x_5+x_1 \\in \\mathbb{Q}$, suy ra:
$$x_1 = \\frac{(x_1 + x_2) - (x_2 + x_3) + (x_3 + x_4) - (x_4 + x_5) + (x_5 + x_1)}{2} \\in \\mathbb{Q} \\implies x_1^2 \\in \\mathbb{Q} \\quad (\\text{vô lý})$$
  - Vậy $|M| \\le 4$.
- **Bước 4 (Chỉ ra cấu hình $|M| = 4$):**
  - Xét $M = \\{1 + \\sqrt{2},\\; -1 + \\sqrt{2},\\; 2 - \\sqrt{2},\\; -2 - \\sqrt{2}\\}$:
    - Bình phương mỗi số đều chứa $\\pm 2\\sqrt{2}$ hoặc $\\pm 4\\sqrt{2}$ nên đều vô tỷ (thỏa (ii)).
    - $(1+\\sqrt{2})(-1+\\sqrt{2}) = 1 \\in \\mathbb{Q}$ (tổng $2\\sqrt{2} \\notin \\mathbb{Q}$); $(2-\\sqrt{2})(-2-\\sqrt{2}) = -2 \\in \\mathbb{Q}$ (tổng $-2\\sqrt{2} \\notin \\mathbb{Q}$); $4$ cặp còn lại đều có tổng hữu tỷ ($3, -1, 1, -3$) và tích vô tỷ, đồng thời $xy \\ne 0, x + y \\ne 0$.
- Vậy số phần tử lớn nhất của tập đặc biệt là $4$.`,
    },
  ],
  exercises: [
    {
      id: 'th5-bt1',
      title: 'Bài 1',
      source: 'Đề thi Chuyên Sư phạm Hà Nội',
      statement: `Trên mặt phẳng cho $17$ điểm phân biệt sao cho không có $3$ điểm nào thẳng hàng. Nối mỗi cặp điểm bằng một đoạn thẳng và tô mỗi đoạn bởi một trong $3$ màu: Xanh, Đỏ, Vàng. Chứng minh tồn tại một tam giác có $3$ cạnh cùng màu.`,
      hint: `Xét $1$ điểm bất kỳ $A$, có $16$ đoạn nối từ $A$ được tô bởi $3$ màu nên theo Dirichlet có ít nhất $\\lceil 16/3 \\rceil = 6$ đoạn cùng màu (giả sử Đỏ) nối $A$ với $6$ điểm. Nếu trong $6$ điểm này có $1$ cạnh Đỏ thì xong; nếu không có cạnh Đỏ nào thì $6$ điểm đó chỉ được tô bằng $2$ màu Xanh/Vàng — áp dụng $R(3,3) = 6$!`,
      answer: `Tồn tại tam giác đơn sắc nhờ $R(3,3,3) \\le 17$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Đồ thị & Ramsey R(3,3) = 6', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Định lý R(3,3) = 6', level: 1, x: 70, y: 140 },
      { id: 'n2', label: 'Cấu hình biên C₅', level: 1, x: 430, y: 140 },
      { id: 'n1-1', label: 'K₆ tô 2 màu luôn có tam giác đơn sắc', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: 'K₅ không có Δ đơn sắc ⇒ chu trình C₅', level: 2, x: 430, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'n1', target: 'n1-1' },
      { id: 'e4', source: 'n2', target: 'n2-1' },
    ],
  },
};
