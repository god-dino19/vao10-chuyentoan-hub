export default {
  id: 'th-5',
  title: 'Mô hình hóa Đồ thị & Định lý Ramsey R(3,3) = 6',
  part: 3,
  subject: 'Tổ hợp',
  level: 'Phân loại 8–10',
  examWeight: '1.0 điểm (Câu IV Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  summary30s: {
    examTarget: 'Câu IV Vòng 2 Chuyên KHTN (1.0 điểm)',
    coreIdea: 'Biến bài toán quan hệ giữa các cặp phần tử thành đồ thị tô $2$ màu Đỏ/Xanh; luôn có tam giác đơn sắc từ $6$ đỉnh ($R(3,3)=6$), và nếu không có tam giác đơn sắc với $5$ đỉnh thì mỗi đỉnh có đúng $2$ Đỏ, $2$ Xanh tạo thành chu trình $C_5$.',
  },
  symbolGlossary: [
    {
      symbol: 'Đồ thị đầy đủ $K_n$',
      meaning: 'Gồm $n$ đỉnh mà cứ hai đỉnh bất kỳ đều có một cạnh nối với nhau (tổng cộng có $\\binom{n}{2}$ cạnh).',
      example: '$K_5$ có $5$ đỉnh và $\\frac{5 \\cdot 4}{2} = 10$ cạnh.',
    },
    {
      symbol: 'Chu trình $C_5$',
      meaning: 'Đường gấp khúc khép kín đi qua đúng $5$ đỉnh: $x_1 - x_2 - x_3 - x_4 - x_5 - x_1$.',
      example: 'Trong $K_5$ tô $2$ màu không có tam giác đơn sắc, các cạnh Đỏ tạo thành đúng một chu trình $C_5$.',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Bài toán $6$ người bạn ($R(3,3)=6$)',
    statement: 'Trong một nhóm $6$ người bất kỳ, hai người bất kỳ hoặc quen nhau (nối cạnh Đỏ), hoặc lạ nhau (nối cạnh Xanh). Chứng minh luôn có $3$ người đôi một quen nhau hoặc đôi một lạ nhau.',
    steps: [
      'Chọn $1$ người bất kỳ là $A$. Từ $A$ có $5$ đoạn nối tới $5$ người còn lại, mỗi đoạn tô Đỏ hoặc Xanh.',
      'Theo nguyên lý Dirichlet, có ít nhất $\\lceil 5/2 \\rceil = 3$ đoạn cùng màu — giả sử $3$ đoạn $AB, AC, AD$ đều màu Đỏ.',
      'Xét $3$ đoạn nối giữa $B, C, D$: nếu có ít nhất $1$ đoạn màu Đỏ (chẳng hạn $BC$) thì $ABC$ là tam giác Đỏ ($3$ người đôi một quen nhau).',
      'Ngược lại, nếu cả $3$ đoạn $BC, CD, DB$ đều màu Xanh thì $BCD$ là tam giác Xanh ($3$ người đôi một lạ nhau).',
    ],
  },
  mustProveBox: [
    'Trong bài thi vào 10, KHÔNG được gọi tên "Theo định lý Ramsey $R(3,3)=6$" rồi kết luận ngay $|M| \\le 5$; phải viết lại 3 dòng chứng minh qua Dirichlet tại 1 đỉnh $A$ như Ví dụ Khởi động.',
    'Checklist 2 chiều bắt buộc của Cực trị Tổ hợp: Khi tìm số phần tử lớn nhất $|M| = 4$, bắt buộc phải chỉ ra tập $4$ số CỤ THỂ và kiểm tra đủ cả $\\binom{4}{2} = 6$ cặp thỏa mãn điều kiện.',
  ],
  mistakeCompare: [
    {
      wrong: 'Chứng minh không có tam giác đơn sắc rồi kết luận luôn $|M| \\le 5$ là đáp số, quên kiểm tra $C_5$ để loại $|M| = 5$.',
      right: 'Kiểm tra kỹ $|M| = 5$: khi đó mọi đỉnh có đúng $2$ cạnh Đỏ tạo chu trình $C_5$, cộng đan dấu $x_1+x_2, \\dots$ suy ra $x_1 \\in \\mathbb{Q}$ (mâu thuẫn), giảm xuống $|M| \\le 4$.',
    },
    {
      wrong: 'Tìm ra $|M| \\le 4$ rồi kết luận đáp số bằng $4$ mà không đưa ra tập $4$ số cụ thể.',
      right: 'Chỉ ra rõ $M = \\{1+\\sqrt{2},\\; -1+\\sqrt{2},\\; 2-\\sqrt{2},\\; -2-\\sqrt{2}\\}$ và kiểm tra cả $x^2 \\notin \\mathbb{Q}$ lẫn cả $6$ cặp.',
    },
  ],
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
      whyBox:
        'Tại sao nhìn vào đề bài KHTN 2025 Vòng 2 (*"đúng một trong hai số $xy, x+y$ là số hữu tỉ"*) lại nghĩ ngay đến đồ thị tô $2$ màu? Vì mọi cặp phân biệt $(x, y)$ đều rơi vào **đúng $1$ trong $2$ trạng thái** (Đỏ hoặc Xanh)! Khi chuyển sang đồ thị, lập tức có sẵn vũ khí $R(3,3)=6$ để chặn $|M| \\le 5$, và vũ khí $C_5$ (mỗi đỉnh có đúng 2 cạnh Đỏ) để hạ tiếp xuống $|M| \\le 4$.',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh: Đồ thị & Định lý Ramsey',
    questions: [
      {
        id: 'th5-q1',
        prompt: 'Trong đồ thị đầy đủ $K_5$ có các cạnh tô bởi $2$ màu Đỏ và Xanh sao cho KHÔNG có tam giác đơn sắc nào, mỗi đỉnh có bao nhiêu cạnh Đỏ?',
        options: ['$1$', '$2$', '$3$', '$4$'],
        correctIndex: 1,
        explanation: 'Nếu có $\\ge 3$ cạnh cùng màu tại $1$ đỉnh thì lập tức tạo tam giác đơn sắc (như chứng minh $R(3,3)=6$). Vì tổng số cạnh tại mỗi đỉnh là $4$, mỗi đỉnh phải có đúng $2$ Đỏ và $2$ Xanh.',
      },
      {
        id: 'th5-q2',
        prompt: 'Nếu $xy, yz, zx$ đều là số hữu tỷ khác $0$ thì đại lượng nào sau đây CHẮC CHẮN là số hữu tỷ?',
        options: ['$x$', '$x + y$', '$x^2$', '$x + y + z$'],
        correctIndex: 2,
        explanation: '$x^2 = \\frac{(xy)(zx)}{yz} \\in \\mathbb{Q}$ (còn $x$ có thể vô tỷ, ví dụ $x = y = z = \\sqrt{2}$).',
      },
      {
        id: 'th5-q3',
        prompt: 'Có thể tìm được $3$ số thực $x, y, z$ phân biệt có bình phương vô tỷ mà $x+y, y+z, z+x$ đều hữu tỷ không?',
        options: [
          'Có thể',
          'Không thể, vì $x = \\frac{(x+y)+(z+x)-(y+z)}{2} \\in \\mathbb{Q} \\implies x^2 \\in \\mathbb{Q}$ (mâu thuẫn)',
          'Chỉ tìm được nếu $x, y, z > 0$',
          'Chỉ tìm được nếu $x + y + z = 0$',
        ],
        correctIndex: 1,
        explanation: 'Nếu cả 3 tổng đôi một hữu tỷ thì từng số $x, y, z$ đều phải hữu tỷ.',
      },
    ],
  },
  exercises: [
    {
      id: 'th5-bt1',
      title: 'Bài 1 (Ramsey $3$ màu: $17$ điểm tô $3$ màu)',
      source: 'Đề thi Chuyên Sư phạm Hà Nội',
      statement: `Trên mặt phẳng cho $17$ điểm phân biệt sao cho không có $3$ điểm nào thẳng hàng. Nối mỗi cặp điểm bằng một đoạn thẳng và tô mỗi đoạn bởi một trong $3$ màu: Xanh, Đỏ, Vàng. Chứng minh tồn tại một tam giác có $3$ cạnh cùng màu.`,
      hints: [
        'Chọn $1$ điểm $A$ bất kỳ: từ $A$ có $16$ đoạn thẳng nối tới $16$ điểm còn lại được tô bởi $3$ màu, nên theo Dirichlet có ít nhất $\\lceil 16/3 \\rceil = 6$ đoạn cùng màu (giả sử màu Vàng).',
        'Xét $6$ điểm đầu mút kia: nếu có $1$ đoạn Vàng thì tạo tam giác Vàng; ngược lại $6$ điểm chỉ tô $2$ màu Xanh, Đỏ — áp dụng $R(3,3) = 6$!',
      ],
      solution: `**Bước 1 (Áp dụng Dirichlet tại một đỉnh $A$):**
Chọn một điểm $A$ bất kỳ trong $17$ điểm. Từ $A$ kẻ $16$ đoạn thẳng nối tới $16$ điểm còn lại, mỗi đoạn tô bởi một trong $3$ màu Xanh, Đỏ, Vàng.
Theo nguyên lý Dirichlet, vì $16 = 3 \\cdot 5 + 1$, tồn tại ít nhất $6$ đoạn thẳng xuất phát từ $A$ có cùng màu — không mất tính tổng quát giả sử $6$ đoạn $AB_1, AB_2, \\dots, AB_6$ đều màu **Vàng**.

**Bước 2 (Xét $6$ điểm $B_1, \\dots, B_6$):**
- Nếu tồn tại hai điểm $B_i, B_j$ ($1 \\le i < j \\le 6$) sao cho đoạn $B_i B_j$ tô màu Vàng, thì $\\triangle AB_i B_j$ có $3$ cạnh cùng màu Vàng (đpcm).
- Ngược lại, mọi đoạn thẳng nối hai điểm bất kỳ trong $6$ điểm $B_1, \\dots, B_6$ đều chỉ được tô bằng $2$ màu **Xanh** hoặc **Đỏ**.

**Bước 3 (Áp dụng kết quả $R(3,3) = 6$):**
Xét điểm $B_1$ nối với $5$ điểm $B_2, \\dots, B_6$ bằng $2$ màu Xanh/Đỏ. Theo Dirichlet có ít nhất $3$ đoạn cùng màu (giả sử $B_1B_2, B_1B_3, B_1B_4$ cùng màu Đỏ). Nếu trong $3$ đoạn nối giữa $B_2, B_3, B_4$ có một đoạn Đỏ thì tạo tam giác Đỏ; nếu không có đoạn Đỏ nào thì $\\triangle B_2B_3B_4$ là tam giác Xanh. Vậy luôn tồn tại một tam giác đơn sắc.`,
    },
    {
      id: 'th5-bt2',
      title: 'Bài 2 (Cấu trúc chu trình $C_5$ trong đồ thị $5$ đỉnh)',
      source: 'Bài tập rèn luyện chuẩn KHTN',
      statement: `Trong một giải đấu có $5$ đội bóng, hai đội bất kỳ hoặc đã đấu với nhau (cạnh Đỏ), hoặc chưa đấu (cạnh Xanh). Biết rằng không có $3$ đội nào đôi một đã đấu với nhau và cũng không có $3$ đội nào đôi một chưa đấu với nhau. Chứng minh rằng mỗi đội đã đấu đúng $2$ trận.`,
      hints: [
        'Giả sử phản chứng có một đội $A$ đã đấu $\\ge 3$ trận (hoặc $\\le 1$ trận, tức chưa đấu $\\ge 3$ trận).',
        'Lập luận tương tự $R(3,3)=6$: nếu $A$ đấu với $B, C, D$ thì $B, C, D$ phải đôi một chưa đấu (tạo tam giác Xanh — vô lý!).',
      ],
      solution: `**Bước 1:** Giả sử phản chứng có một đội $A$ đã đấu ít nhất $3$ trận (chẳng hạn với $B, C, D$). Để không có $3$ đội đôi một đã đấu với nhau, các cặp $(B,C), (C,D), (D,B)$ đều phải chưa đấu — khi đó $B, C, D$ tạo thành $3$ đội đôi một chưa đấu với nhau (vô lý!).
Vậy mọi đội chỉ có thể đấu tối đa $2$ trận.

**Bước 2:** Tương tự, nếu một đội $A$ đấu tối đa $1$ trận, thì có ít nhất $4 - 1 = 3$ đội mà $A$ chưa đấu (chẳng hạn $B, C, D$). Để không có $3$ đội đôi một chưa đấu, $B, C, D$ phải đôi một đã đấu với nhau (vô lý!).

**Bước 3:** Vậy mọi đội phải đấu ít nhất $2$ trận và tối đa $2$ trận, tức là mỗi đội đã đấu đúng $2$ trận (khi đó $5$ cạnh Đỏ tạo thành chu trình $C_5$).`,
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
