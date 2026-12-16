export default {
  id: 'so-9',
  title: 'Pha chế dung dịch, Mảnh vườn có lối đi & Cầu nối HPT Chuyên KHTN',
  part: 1,
  subject: 'Toán Sở HN',
  level: 'Nâng cao',
  examWeight: '1.0 điểm (Câu III Sở HN) & 1.5–2.0 điểm (Câu I.2 Vòng 1 KHTN)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  visualDiagram: {
    type: 'garden-path',
    title: 'Phân biệt Lối đi bao quanh (x − 2d)(y − 2d) vs Lối đi chữ thập (x − d)(y − d)',
    subtitle: 'Chuyển giữa hai kiểu thiết kế lối đi để không bao giờ trừ thiếu một đầu cạnh',
    caption: 'Bẫy kinh điển: Lối đi chạy bọc xung quanh 4 phía cắt cả 2 đầu mỗi cạnh nên điều kiện là x, y > 2d!',
  },
  summary30s: {
    targetQuestion: 'Câu III (Đề Sở HN) & Câu I.2 (Vòng 1 KHTN)',
    points: '1,0 – 1,5 điểm',
    coreIdea: 'Pha chế bảo toàn tổng khối lượng & chất tan; Mảnh vườn phân biệt lối đi bao quanh $(x-2d)(y-2d)$ với chữ thập $(x-d)(y-d)$.',
  },
  symbolGlossary: [
    {
      symbol: '$C\\%$ (Nồng độ phần trăm)',
      meaning: 'Tỉ lệ khối lượng chất tan (muối/đường) trên tổng khối lượng dung dịch: $m_{\\text{chất tan}} = m_{\\text{dd}} \\cdot C\\%$.',
      tinyExample: '$200\\text{ g}$ nước muối $10\\%$ chứa $200 \\cdot 10\\% = 20\\text{ g}$ muối.',
    },
    {
      symbol: 'Lối đi bao quanh vs chữ thập',
      meaning: 'Bao quanh viền cắt mất $2$ lần bề rộng $d$ trên mỗi chiều; chữ thập chỉ cắt mất $1$ lần bề rộng $d$ trên mỗi chiều.',
      tinyExample: 'Vườn $20 \\times 10$, lối rộng $1\\text{ m}$: bao quanh còn $18 \\times 8$; chữ thập còn $19 \\times 9$.',
    },
  ],
  labPrompt: 'Chuyển giữa 2 chế độ trên sơ đồ mảnh vườn để nhìn thấy phần đất trồng hoa còn lại $(x - 2d)(y - 2d)$ và $(x - d)(y - d)$.',
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1 — Pha chế dung dịch)',
    statement: 'Trộn $x$ gam dung dịch muối $10\\%$ với $y$ gam dung dịch muối $30\\%$ để được $200$ gam dung dịch muối $15\\%$. Lập hệ phương trình tìm $x, y$.',
    steps: [
      'Bước 1: Bảo toàn tổng khối lượng dung dịch: $x + y = 200$.',
      'Bước 2: Bảo toàn khối lượng muối nguyên chất: $0,10x + 0,30y = 200 \\cdot 0,15 = 30$.',
      'Bước 3: Giải hệ $\\implies x = 150\\text{ g},\\; y = 50\\text{ g}$.',
    ],
  },
  mistakeCompare: [
    {
      wrong: 'Lối đi rộng $d$ bao quanh vườn $x \\times y$ nhưng lại tính diện tích trồng là $(x - d)(y - d)$.',
      right: 'Bao quanh có lối đi ở cả 2 bên chiều dài và 2 bên chiều rộng nên phải là $(x - 2d)(y - 2d)$.',
    },
    {
      wrong: 'Pha dung dịch viết nhầm $10x + 30y = 15$ (quên nhân tổng khối lượng $200$ ở vế phải).',
      right: 'Luôn lấy khối lượng $\\times$ nồng độ: $0,1x + 0,3y = 200 \\cdot 0,15$.',
    },
    {
      wrong: 'Đặt $S = u + v, P = uv$ nhưng quên kiểm tra điều kiện tồn tại nghiệm thực $S^2 \\ge 4P$.',
      right: 'Ghi rõ $S^2 \\ge 4P$ và kiểm tra lại trước khi lập phương trình bậc hai $t^2 - St + P = 0$.',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Pha chế dung dịch & Mảnh vườn lối đi',
    subtitle: 'Kiểm tra công thức bảo toàn chất tan và điều kiện lối đi xung quanh',
    questions: [
      {
        id: 'so9-q1',
        prompt: 'Một mảnh vườn hình chữ nhật kích thước $x \\times y$ (m) làm lối đi rộng $2\\text{ m}$ chạy **bao quanh 4 phía bên trong**. Diện tích phần đất trồng cây là gì?',
        options: [
          '$(x - 2)(y - 2)$',
          '$(x - 4)(y - 4)$ với điều kiện $x, y > 4$',
          '$xy - 2(x + y)$',
          '$(x - 4)(y - 2)$',
        ],
        correctIndex: 1,
        explanation: 'Lối đi rộng $d = 2\\text{ m}$ chạy bao quanh cắt cả hai đầu chiều dài lẫn chiều rộng, nên kích thước phần trồng là $(x - 2d)(y - 2d) = (x - 4)(y - 4)$ với điều kiện $x, y > 4$.',
      },
      {
        id: 'so9-q2',
        prompt: 'Trộn $x$ gam dung dịch muối $10\\%$ với $y$ gam dung dịch muối $25\\%$ để được $300\\text{ g}$ dung dịch muối $15\\%$. Phương trình bảo toàn lượng muối nguyên chất là gì?',
        options: [
          '$10x + 25y = 15$',
          '$0,1x + 0,25y = 0,15 \\cdot 300 = 45$',
          '$x + y = 15 \\cdot 300$',
          '$0,1x + 0,25y = 300$',
        ],
        correctIndex: 1,
        explanation: 'Lượng chất tan $= m_{\\text{dd}} \\cdot C\\%$, nên tổng muối nguyên chất trước khi trộn bằng lượng muối sau khi trộn: $0,1x + 0,25y = 0,15 \\cdot 300 = 45$.',
      },
      {
        id: 'so9-q3',
        prompt: 'Khi đặt $S = u + v$ và $P = uv$ để giải hệ đối xứng, điều kiện bắt buộc để tồn tại hai số thực $u, v$ là gì?',
        options: ['$S > 0$', '$P > 0$', '$S^2 \\ge 4P$', '$S^2 \\le 4P$'],
        correctIndex: 2,
        explanation: 'Theo định lý Viète đảo, $u, v$ là nghiệm của $t^2 - St + P = 0$, nên $\\Delta = S^2 - 4P \\ge 0 \\iff S^2 \\ge 4P$.',
      },
    ],
  },
  callouts: [
    {
      type: 'intuition',
      title: 'Hình dung đơn giản trước khi vào công thức',
      content: `- **Pha chế dung dịch / hợp kim:** Khi đổ hai cốc nước muối vào chung một bình lớn, **hai thứ luôn được bảo toàn nguyên vẹn**: (1) tổng khối lượng dung dịch ($x + y = M$), và (2) tổng lượng muối nguyên chất bên trong ($c_1 x + c_2 y = c_{\\text{mới}} M$).
- **Mảnh vườn có lối đi:** Nếu làm viền khung tranh rộng $d$ chạy bọc xung quanh bên trong bức ảnh, cả chiều ngang lẫn chiều dọc đều bị co vào **$2d$** (mỗi đầu co $d$). Còn nếu chỉ kẻ một dấu cộng (chữ thập) ở giữa, bạn có thể tưởng tượng dồn 4 ô trồng về một góc — kích thước chỉ co vào **$d$**.
- **Cầu nối HPT đối xứng ẩn hệ số (Vòng 1 KHTN):** Khi thấy $2x + 3y$, $6xy = (2x)(3y)$ và $4x^2 + 9y^2 = (2x)^2 + (3y)^2$, hãy đặt ngay $u = 2x, v = 3y$ để hệ lập tức trở thành hệ đối xứng loại I quen thuộc theo $S = u + v$ và $P = uv$!`,
    },
    {
      type: 'theorem',
      title: 'Khung công thức Mô hình 5 (Pha chế / Cấu tạo số) & Mô hình 6 (Hình học thực tế)',
      content: `| Mô hình | Cách đặt ẩn & Điều kiện chuẩn | Công thức cốt lõi |
|---|---|---|
| **Mô hình 5: Pha chế dung dịch / hợp kim & Cấu tạo số** | Pha chế: gọi khối lượng $x, y$ (g, kg, ml; $x, y > 0$). Cấu tạo số $\\overline{ab}$: $a, b \\in \\mathbb{N},\\; 1 \\le a \\le 9,\\; 0 \\le b \\le 9$. | Nồng độ $C\\% = \\frac{m_{\\text{ct}}}{m_{\\text{dd}}} \\cdot 100\\% \\implies m_{\\text{ct}} = m_{\\text{dd}} \\cdot C\\%$. Hệ bảo toàn: $\\begin{cases} x + y = M \\\\ c_1 x + c_2 y = c_{\\text{mới}} M \\end{cases}$. Cấu tạo số: $\\overline{ab} = 10a + b$. |
| **Mô hình 6: Mảnh vườn, lối đi, chu vi – diện tích** | Gọi chiều dài $x$, chiều rộng $y$ (m; $x > y > 0$, hoặc $x, y > 2d$ nếu làm lối đi bao quanh rộng $d$). | Nửa chu vi: $x + y = \\frac{C}{2}$. Đổi kích thước: $(x + a)(y + b) = xy + \\Delta S$. Lối đi bao quanh rộng $d$: $S_{\\text{trồng}} = (x - 2d)(y - 2d)$, $S_{\\text{lối đi}} = xy - (x - 2d)(y - 2d)$. |`,
    },
    {
      type: 'warning',
      title: 'Bẫy mất điểm oan ở Mô hình 5, Mô hình 6 & HPT Chuyên KHTN',
      content: `- **Nhầm $x - d$ với $x - 2d$:** Đọc thật kỹ xem lối đi chạy **bao quanh 4 phía** ($(x-2d)(y-2d)$) hay **chữ thập giữa vườn** ($(x-d)(y-d)$).
- **Quên điều kiện tồn tại nghiệm thực $S^2 \\ge 4P$** khi giải hệ đối xứng theo $S = u + v, P = uv$, và **quên kiểm tra lại nghiệm** $(x; y)$ khi quay về ẩn gốc $u = 2x, v = 3y$.`,
    },
  ],
  examples: [
    {
      id: 'so9-ex1',
      title: 'Ví dụ 1 (Mô hình 5 & 6 chuẩn Sở Hà Nội – Pha chế dung dịch & Mảnh vườn lối đi)',
      statement: `1) *(Pha chế dung dịch)* Cần trộn bao nhiêu gam dung dịch muối ăn nồng độ $10\\%$ với bao nhiêu gam dung dịch muối ăn nồng độ $25\\%$ để thu được $300\\text{ g}$ dung dịch muối ăn nồng độ $15\\%$?
2) *(Mảnh vườn có lối đi)* Một mảnh vườn hình chữ nhật có chu vi $60\\text{ m}$. Người ta làm một lối đi rộng $2\\text{ m}$ chạy bao quanh bốn phía bên trong mảnh vườn, phần đất còn lại ở giữa dùng để trồng hoa có diện tích $112\\text{ m}^2$. Tính chiều dài và chiều rộng của mảnh vườn.`,
      hint: `Ý 1: lập hệ bảo toàn tổng khối lượng $x + y = 300$ và bảo toàn muối nguyên chất $0,1x + 0,25y = 45$. Ý 2: nửa chu vi $x + y = 30$, diện tích trồng hoa $(x - 4)(y - 4) = 112$.`,
      solution: `**1) Bài toán pha chế dung dịch:**
- Gọi khối lượng dung dịch muối $10\\%$ và $25\\%$ cần dùng lần lượt là $x, y$ (gam; điều kiện: $0 < x, y < 300$).
- Tổng khối lượng dung dịch sau khi trộn là $300\\text{ g}$ nên $x + y = 300$.
- Tổng khối lượng muối nguyên chất được bảo toàn: $10\\%x + 25\\%y = 15\\% \\cdot 300 \\iff 0,1x + 0,25y = 45$.
- Giải hệ phương trình:
$$\\begin{cases} x + y = 300 \\\\ 0,1x + 0,25y = 45 \\end{cases} \\iff \\begin{cases} 0,1x + 0,1y = 30 \\\\ 0,1x + 0,25y = 45 \\end{cases} \\iff \\begin{cases} 0,15y = 15 \\\\ x = 300 - y \\end{cases} \\iff \\begin{cases} y = 100 \\\\ x = 200 \\end{cases} \\text{ (thỏa mãn)}.$$
Vậy cần trộn $200\\text{ g}$ dung dịch muối $10\\%$ với $100\\text{ g}$ dung dịch muối $25\\%$.

**2) Bài toán mảnh vườn có lối đi:**
- Gọi chiều dài và chiều rộng mảnh vườn lần lượt là $x, y$ (m; điều kiện: $x > y > 4$).
- Nửa chu vi mảnh vườn là $x + y = 30 \\implies y = 30 - x$.
- Do lối đi rộng $2\\text{ m}$ chạy bao quanh bên trong nên phần đất trồng hoa có kích thước $(x - 4)$ và $(y - 4)$, suy ra:
$$(x - 4)(y - 4) = 112 \\iff (x - 4)(26 - x) = 112 \\iff -x^2 + 30x - 104 = 112$$
$$\\iff x^2 - 30x + 216 = 0 \\iff (x - 18)(x - 12) = 0.$$
Vì $x > y$ nên chọn $x = 18\\text{ m}$ và $y = 30 - 18 = 12\\text{ m}$ (thỏa mãn $x > y > 4$).`,
    },
    {
      id: 'so9-ex2',
      title: 'Ví dụ 2 (Cầu nối Hệ PT Vòng 1 Chuyên KHTN – Đề chính thức KHTN Vòng 1 năm 2026, Câu I.2)',
      statement: `Giải hệ phương trình:
$$\\begin{cases} 2x + 3y + 6xy = 2 \\\\ 3(4x^2 + 9y^2) = 6xy(4x^2 + 9y^2) + 30xy + 12. \\end{cases}$$`,
      hint: `Nhận diện cặp biến $(2x; 3y)$ có tổng $S = 2x + 3y$, tích $P = 6xy$, và $4x^2 + 9y^2 = S^2 - 2P$. Rút $P = 2 - S$ từ phương trình đầu thế vào phương trình sau.`,
      solution: `- Đặt $u = 2x, v = 3y$; tiếp tục đặt $S = u + v = 2x + 3y$ và $P = uv = 6xy$ (điều kiện tồn tại nghiệm thực $u, v$ là $S^2 \\ge 4P$).
- Khi đó $4x^2 + 9y^2 = u^2 + v^2 = S^2 - 2P$ và $30xy = 5P$. Hệ phương trình trở thành:
$$\\begin{cases} S + P = 2 \\\\ 3(S^2 - 2P) = P(S^2 - 2P) + 5P + 12. \\end{cases}$$
- Từ phương trình đầu rút $P = 2 - S$ thế vào phương trình thứ hai:
$$(3 - P)(S^2 - 2P) - 5P - 12 = 0 \\iff (S + 1)(S^2 + 2S - 4) - 5(2 - S) - 12 = 0$$
$$\\iff S^3 + 3S^2 + 3S - 26 = 0 \\iff (S - 2)(S^2 + 5S + 13) = 0.$$
- Vì $S^2 + 5S + 13 = \\left(S + \\frac{5}{2}\\right)^2 + \\frac{27}{4} > 0$ với mọi $S \\in \\mathbb{R}$, nên $S = 2$ và $P = 2 - 2 = 0$ (thỏa mãn $S^2 = 4 \\ge 4P = 0$).
- Do đó $u = 2x$ và $v = 3y$ là hai nghiệm của phương trình $t^2 - 2t = 0 \\iff t = 0$ hoặc $t = 2$.
- Xét hai trường hợp:
  - $2x = 2, 3y = 0 \\implies (x; y) = (1; 0)$.
  - $2x = 0, 3y = 2 \\implies (x; y) = \\left(0; \\frac{2}{3}\\right)$.
- **Kết luận:** Hệ phương trình có hai nghiệm $(x; y) = (1; 0)$ hoặc $(x; y) = \\left(0; \\frac{2}{3}\\right)$.`,
      whyBox: [
        {
          step: 'Tại sao lại đặt $u = 2x$ và $v = 3y$?',
          reason: 'Quan sát đề thấy $2x + 3y$, $6xy = (2x)(3y)$ và $4x^2 + 9y^2 = (2x)^2 + (3y)^2$. Toàn bộ hệ thực chất là hệ đối xứng theo cặp ẩn mới $(u, v) = (2x, 3y)$!',
        },
        {
          step: 'Kiểm tra nhanh bằng Casio',
          reason: 'Thay $(x; y) = (1; 0)$ vào 2 phương trình: PT1 $2(1)+0+0 = 2$ (đúng), PT2 $3(4) = 0 + 0 + 12$ (đúng).',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'so9-bt1',
      title: 'Bài 1',
      source: 'Ôn thi Sở Hà Nội – Cấu tạo số',
      statement: `Tìm một số tự nhiên có hai chữ số biết tổng hai chữ số của nó bằng $11$, và nếu đổi chỗ hai chữ số cho nhau thì được số mới lớn hơn số ban đầu $27$ đơn vị.`,
      hints: [
        'Gợi ý 1 (Hướng mở): Gọi số cần tìm là $\\overline{ab} = 10a + b$ với $a, b \\in \\mathbb{N},\\; 1 \\le a, b \\le 9$.',
        'Gợi ý 2 (Nút thắt): Lập hệ $\\begin{cases} a + b = 11 \\\\ (10b + a) - (10a + b) = 27 \\end{cases}$, rút gọn phương trình sau được $b - a = 3$.',
      ],
      solution: `- Gọi số tự nhiên có hai chữ số là $\\overline{ab} = 10a + b$ ($a, b \\in \\mathbb{N}, 1 \\le a, b \\le 9$).
- Ta có hệ: $\\begin{cases} a + b = 11 \\\\ (10b + a) - (10a + b) = 27 \\end{cases} \\iff \\begin{cases} a + b = 11 \\\\ 9(b - a) = 27 \\end{cases} \\iff \\begin{cases} a + b = 11 \\\\ b - a = 3 \\end{cases} \\iff \\begin{cases} a = 4 \\\\ b = 7 \\end{cases}$ (TMĐK).
- Vậy số cần tìm là $47$.`,
    },
    {
      id: 'so9-bt2',
      title: 'Bài 2',
      source: 'Ôn thi Sở Hà Nội – Mảnh vườn chữ thập',
      statement: `Một mảnh vườn hình chữ nhật có chu vi $60\\text{ m}$. Người ta làm hai lối đi rộng $1\\text{ m}$ cắt nhau theo hình chữ thập (1 dọc, 1 ngang) thì diện tích đất trồng còn lại là $196\\text{ m}^2$. Tính các kích thước ban đầu của mảnh vườn.`,
      hints: [
        'Gợi ý 1 (Hướng mở): Nửa chu vi là $x + y = 30$. Lối đi chữ thập cắt mỗi chiều 1 lần nên diện tích còn lại là $(x - 1)(y - 1) = 196$.',
        'Gợi ý 2 (Nút thắt): Từ $x + y = 30$ và $xy - (x + y) + 1 = 196 \\implies xy = 225$. Giải ra $x = y = 15\\text{ m}$ (hình vuông vẫn là hình chữ nhật đặc biệt).',
      ],
      solution: `- Gọi chiều dài, chiều rộng mảnh vườn là $x, y$ (m; $x \\ge y > 1$).
- Ta có hệ: $\\begin{cases} x + y = 30 \\\\ (x - 1)(y - 1) = 196 \\end{cases} \\iff \\begin{cases} x + y = 30 \\\\ xy - 30 + 1 = 196 \\end{cases} \\iff \\begin{cases} x + y = 30 \\\\ xy = 225 \\end{cases}$.
- Suy ra $x, y$ là nghiệm của $t^2 - 30t + 225 = 0 \\iff (t - 15)^2 = 0 \\iff t = 15$.
- Vậy mảnh vườn có kích thước $15\\text{ m} \\times 15\\text{ m}$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Pha chế, Mảnh vườn & HPT KHTN', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Pha chế dung dịch', level: 1, x: 50, y: 140 },
      { id: 'n2', label: 'Mảnh vườn lối đi', level: 1, x: 270, y: 140 },
      { id: 'n3', label: 'HPT đối xứng ẩn hệ số', level: 1, x: 500, y: 140 },
      { id: 'n1-1', label: 'Bảo toàn tổng m & chất tan', level: 2, x: 20, y: 260 },
      { id: 'n2-1', label: 'Bao quanh: (x−2d)(y−2d)', level: 2, x: 255, y: 260 },
      { id: 'n3-1', label: 'Đặt u=2x, v=3y → S, P (S²≥4P)', level: 2, x: 485, y: 260 },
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
