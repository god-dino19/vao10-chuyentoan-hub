export default {
  id: 'so-13',
  title: 'Hình nón, Hình cầu, Thả vật nước tràn & Khối hình ghép',
  part: 2,
  subject: 'Toán Sở HN',
  level: 'Nâng cao',
  examWeight: '1.0 điểm (Câu IV.1 Khảo sát các quận Hà Nội)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  visualDiagram: {
    type: 'solid-cone-sphere',
    title: 'Mô phỏng Khối ghép (Bán cầu + Nón) & Thả bi cầu nước tràn',
    subtitle: 'Chuyển giữa hai mô hình thực tế và bật/tắt đường phụ (R, h, l) để thấy ngay công thức Pythagore l² = h² + R²',
    caption: 'Nguyên tắc vàng: Bảo toàn thể tích (V_tràn = V_vật) và giữ nguyên π khi chia hai thể tích để triệt tiêu!',
  },
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Hình nón, Hình cầu & Khối ghép',
    subtitle: 'Kiểm tra công thức đường sinh l, diện tích nửa cầu và quy tắc thả vật chìm',
    questions: [
      {
        id: 'so13-q1',
        prompt: 'Thả một viên bi sắt đặc chìm hoàn toàn vào một cốc hình trụ đang đựng **chưa đầy** nước (nước không tràn ra ngoài). Mực nước dâng thêm $\\Delta h$ bằng gì?',
        options: [
          '$\\Delta h = \\frac{V_{\\text{bi}}}{2\\pi R_{\\text{cốc}}}$',
          '$\\Delta h = \\frac{V_{\\text{bi}}}{\\pi R_{\\text{cốc}}^2}$',
          '$\\Delta h = V_{\\text{bi}} \\cdot \\pi R_{\\text{cốc}}^2$',
          '$\\Delta h = \\frac{4}{3} R_{\\text{bi}}$',
        ],
        correctIndex: 1,
        explanation: 'Thể tích phần nước dâng lên có dạng hình trụ $\\pi R_{\\text{cốc}}^2 \\cdot \\Delta h = V_{\\text{bi}} \\implies \\Delta h = \\frac{V_{\\text{bi}}}{\\pi R_{\\text{cốc}}^2}$ (kèm kiểm tra $h_0 + \\Delta h \\le h_{\\text{cốc}}$).',
      },
      {
        id: 'so13-q2',
        prompt: 'Làm một chiếc nón lá (không đáy) đường kính $28\\text{ cm}$, đường sinh $30\\text{ cm}$, hao hụt lá $10\\%$ so với diện tích sản phẩm. Bán kính $R$ và công thức diện tích lá cần dùng là gì?',
        options: [
          '$R = 28\\text{ cm}$, $S_{\\text{lá}} = \\pi \\cdot 28 \\cdot 30 \\cdot 1,1$',
          '$R = 14\\text{ cm}$, $S_{\\text{lá}} = \\pi \\cdot 14 \\cdot 30 \\cdot 1,1$',
          '$R = 14\\text{ cm}$, $S_{\\text{lá}} = \\pi \\cdot 14 \\cdot 30 \\cdot 0,9$',
          '$R = 14\\text{ cm}$, $S_{\\text{lá}} = (\\pi \\cdot 14 \\cdot 30 + \\pi \\cdot 14^2) \\cdot 1,1$',
        ],
        correctIndex: 1,
        explanation: 'Đường kính $28 \\implies R = 14\\text{ cm}$. Nón lá không đáy chỉ tính $S_{xq} = \\pi R l = \\pi \\cdot 14 \\cdot 30 \\approx 1318,8\\text{ cm}^2$. Hao hụt $10\\%$ nghĩa là phải mua **thêm** $10\\%$, tức nhân $1,1 \\implies 1450,68\\text{ cm}^2$.',
      },
    ],
  },
  callouts: [
    {
      type: 'intuition',
      title: 'Hình dung đơn giản trước khi vào công thức',
      content: `- **Hình nón ($V = \\frac{1}{3}\\pi R^2 h$):** Nếu lấy một cái phễu hình nón có cùng đáy và cùng chiều cao với cái cốc hình trụ, bạn cần đong đúng **$3$ phễu nước** mới đổ đầy cái cốc trụ đó! Và cạnh nghiêng $l$ (đường sinh) cùng chiều cao $h$, bán kính $R$ luôn tạo thành một **tam giác vuông** ($l^2 = h^2 + R^2$).
- **Thả vật chìm vào nước (Định luật Ác-si-mét):** Vật chiếm bao nhiêu chỗ dưới nước thì nó đẩy đúng bấy nhiêu thể tích nước tràn ra ngoài (nếu bình đầy) hoặc dâng lên trên (nếu bình còn khoảng trống).
- **Khối ghép (như thùng gạo nửa cầu + nón):** Tổng thể tích = cộng thể tích các phần lại; nhưng diện tích bề mặt ngoài phải **trừ bỏ mặt tiếp xúc nằm ẩn bên trong** (mặt cắt ở giữa bị che khuất, không sơn tới!).`,
    },
    {
      type: 'theorem',
      title: 'Bảng công thức Hình nón – Hình cầu & 3 mô hình thực tế',
      content: `| Hình khối | Kích thước | Diện tích xung quanh ($S_{xq}$) / Mặt cầu ($S$) | Diện tích toàn phần ($S_{tp}$) | Thể tích ($V$) |
|---|---|---|---|---|
| **Hình nón** | Bán kính $R$, chiều cao $h$, đường sinh $l = \\sqrt{h^2 + R^2}$ | $S_{xq} = \\pi R l$ | $S_{tp} = \\pi R l + \\pi R^2$ (không đáy: chỉ $S_{xq}$) | $V = \\frac{1}{3}\\pi R^2 h$ |
| **Hình cầu** | Bán kính $R$ (đường kính $d = 2R$) | $S_{\\text{cầu}} = 4\\pi R^2 = \\pi d^2$ | Nửa mặt cầu hở: $2\\pi R^2$; nửa khối cầu kín có mặt cắt: $3\\pi R^2$ | $V = \\frac{4}{3}\\pi R^3$ (nửa cầu: $\\frac{2}{3}\\pi R^3$) |

**3 mô hình thực tế cốt lõi:**
1. **Thả vật đặc chìm vào bình trụ:** Bình đầy $\\implies V_{\\text{tràn}} = V_{\\text{vật}}$ và $V_{\\text{còn lại}} = V_{\\text{bình}} - V_{\\text{vật}}$. Bình chưa đầy (không tràn) $\\implies \\Delta h = \\frac{V_{\\text{vật}}}{\\pi R_{\\text{bình}}^2}$ (kiểm tra $h_0 + \\Delta h \\le h_{\\text{bình}}$).
2. **Diện tích vật liệu, sơn & hao hụt $k\\%$:** Phân biệt kín/hở, sơn 1 mặt hay 2 mặt; hao hụt $k\\%$ so với diện tích sản phẩm thì nhân $(1 + k\\%)$.
3. **Khối hình ghép:** Tổng thể tích $=$ tổng các thành phần; diện tích ngoài bỏ phần đáy tiếp xúc ẩn bên trong.`,
    },
    {
      type: 'warning',
      title: 'Bẫy mất điểm oan ở Hình nón, Hình cầu & Khối ghép',
      content: `- **Nhầm $h$ với $l$ trong công thức Hình nón:** $S_{xq} = \\pi R l$ (dùng đường sinh $l$), còn $V = \\frac{1}{3}\\pi R^2 h$ (dùng chiều cao $h$).
- **Nhầm $R$ với $d$:** Luôn chia đôi đường kính ngay dòng đầu tiên!
- **Thay $\\pi \\approx 3,14$ trước khi chia/trừ:** Giữ nguyên $\\pi$ để triệt tiêu chính xác ở phép chia tìm số ngày/số lần múc (như Ví dụ 2 bên dưới).`,
    },
  ],
  examples: [
    {
      id: 'so13-ex1',
      title: 'Ví dụ 1 (Đề KSCL THCS Chương Dương / Giảng Võ – Hà Nội 5/2025 – Thả bi cầu nước tràn)',
      statement: `Một viên bi bằng sắt đặc ruột hình cầu có đường kính $6\\text{ cm}$. Người ta sơn màu xanh bề mặt của viên bi đó. Một cái cốc hình trụ đựng đầy nước có chiều cao $10\\text{ cm}$ và bán kính đáy là $5\\text{ cm}$. Người ta thả viên bi vào trong cốc để nước tràn ra ngoài (bi chìm hoàn toàn và nước vẫn đầy đến miệng cốc), sau đó vớt viên bi ra. Lấy $\\pi \\approx 3,14$, coi lượng nước bám vào viên bi khi vớt ra không đáng kể.
a) Tính diện tích bề mặt cần sơn của viên bi.
b) Tính thể tích nước còn lại trong cốc sau khi vớt viên bi ra.`,
      hint: `Đổi đường kính $6\\text{ cm}$ thành bán kính $R_c = 3\\text{ cm}$. Lượng nước tràn ra bằng thể tích viên bi; giữ nguyên $\\pi$ khi trừ $V_{\\text{cốc}} - V_{\\text{bi}}$ trước khi thay $\\pi \\approx 3,14$.`,
      solution: `**a) Diện tích bề mặt cần sơn của viên bi:**
- Bán kính của viên bi sắt hình cầu là $R_c = \\frac{6}{2} = 3\\text{ (cm)}$.
- Diện tích bề mặt cần sơn của viên bi là:
$$S = 4\\pi R_c^2 = 4\\pi \\cdot 3^2 = 36\\pi \\approx 36 \\cdot 3,14 = 113,04\\text{ (cm}^2\\text{)}.$$

**b) Thể tích nước còn lại trong cốc sau khi vớt viên bi ra:**
- Thể tích viên bi (bằng thể tích nước tràn ra ngoài) là:
$$V_{\\text{bi}} = \\frac{4}{3}\\pi R_c^3 = \\frac{4}{3}\\pi \\cdot 3^3 = 36\\pi\\text{ (cm}^3\\text{)}.$$
- Thể tích nước ban đầu trong cốc trụ là:
$$V_{\\text{cốc}} = \\pi R_t^2 h = \\pi \\cdot 5^2 \\cdot 10 = 250\\pi\\text{ (cm}^3\\text{)}.$$
- Thể tích nước còn lại trong cốc sau khi vớt viên bi ra là:
$$V_{\\text{còn lại}} = V_{\\text{cốc}} - V_{\\text{bi}} = 250\\pi - 36\\pi = 214\\pi \\approx 214 \\cdot 3,14 = 671,96\\text{ (cm}^3\\text{)}.$$`,
    },
    {
      id: 'so13-ex2',
      title: 'Ví dụ 2 (Đề tham khảo thi vào 10 Hà Nội năm 2025 – Khối ghép Bán cầu & Hình nón)',
      statement: `Một cái thùng dùng để đựng gạo có dạng nửa hình cầu với đường kính $50\\text{ cm}$, phần gạo vun lên có dạng hình nón cao $12\\text{ cm}$.
a) Tính thể tích phần gạo trong thùng (để kết quả theo $\\pi$).
b) Nhà bạn An dùng lon sữa bò dạng hình trụ với bán kính đáy là $5\\text{ cm}$, chiều cao $14\\text{ cm}$ dùng để đong gạo mỗi ngày. Biết rằng mỗi ngày nhà An ăn $4$ lon gạo và mỗi lần đong thì lượng gạo chiếm $90\\%$ thể tích của lon. Hỏi cần ít nhất bao nhiêu ngày để nhà An ăn hết số gạo trong thùng?`,
      hint: `Đổi đường kính $50\\text{ cm} \\implies R = 25\\text{ cm}$ chung cho cả nửa hình cầu và đáy hình nón. Giữ nguyên $\\pi$ để triệt tiêu hoàn toàn $\\pi$ ở ý b.`,
      solution: `**a) Thể tích phần gạo trong thùng:**
- Bán kính chung của nửa hình cầu và đáy hình nón là $R = \\frac{50}{2} = 25\\text{ (cm)}$.
- Thể tích phần gạo trong nửa hình cầu là:
$$V_{\\text{bán cầu}} = \\frac{2}{3}\\pi R^3 = \\frac{2}{3}\\pi \\cdot 25^3 = \\frac{31250}{3}\\pi\\text{ (cm}^3\\text{)}.$$
- Thể tích phần gạo vun lên dạng hình nón là:
$$V_{\\text{nón}} = \\frac{1}{3}\\pi R^2 h = \\frac{1}{3}\\pi \\cdot 25^2 \\cdot 12 = 2500\\pi\\text{ (cm}^3\\text{)}.$$
- Tổng thể tích phần gạo trong thùng là:
$$V_{\\text{gạo}} = \\frac{31250}{3}\\pi + 2500\\pi = \\frac{38750}{3}\\pi\\text{ (cm}^3\\text{)}.$$

**b) Số ngày ít nhất để ăn hết số gạo:**
- Thể tích một lon sữa bò hình trụ là $V_{\\text{lon}} = \\pi \\cdot 5^2 \\cdot 14 = 350\\pi\\text{ (cm}^3\\text{)}$.
- Thể tích gạo nhà An ăn mỗi ngày là:
$$V_{\\text{ngày}} = 4 \\cdot 90\\% \\cdot 350\\pi = 1260\\pi\\text{ (cm}^3\\text{)}.$$
- Xét tỉ số (triệt tiêu hoàn toàn $\\pi$):
$$\\frac{V_{\\text{gạo}}}{V_{\\text{ngày}}} = \\frac{38750\\pi}{3} : (1260\\pi) = \\frac{3875}{378} \\approx 10,25.$$
- Vì số ngày là số nguyên dương và sau $10$ ngày vẫn còn dư gạo, nên cần **ít nhất $11$ ngày** để nhà An ăn hết số gạo trong thùng.`,
    },
  ],
  exercises: [
    {
      id: 'so13-bt1',
      title: 'Bài 1',
      source: 'Ôn thi Sở Hà Nội – Nón lá hao hụt vật liệu',
      statement: `Một chiếc nón lá hình nón (không đáy) có đường kính đáy $28\\text{ cm}$ và độ dài đường sinh $30\\text{ cm}$. Biết tỉ lệ lá hao hụt khi làm nón là $10\\%$ so với diện tích xung quanh chiếc nón. Tính diện tích lá cần dùng để làm một chiếc nón (lấy $\\pi \\approx 3,14$).`,
      hint: `$R = 14\\text{ cm}$, tính $S_{xq} = \\pi R l$ rồi nhân $(1 + 10\\%) = 1,1$.`,
      answer: `$S_{xq} \\approx 3,14 \\cdot 14 \\cdot 30 = 1318,8\\text{ cm}^2$; diện tích lá cần dùng $\\approx 1318,8 \\cdot 1,1 = 1450,68\\text{ cm}^2$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Hình nón, Hình cầu & Khối ghép', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Hình nón', level: 1, x: 50, y: 140 },
      { id: 'n2', label: 'Hình cầu', level: 1, x: 270, y: 140 },
      { id: 'n3', label: 'Thả vật & Khối ghép', level: 1, x: 500, y: 140 },
      { id: 'n1-1', label: 'l²=h²+R² | Sxq=πRl | V=⅓πR²h', level: 2, x: 10, y: 260 },
      { id: 'n2-1', label: 'S=4πR² | V=(4/3)πR³', level: 2, x: 255, y: 260 },
      { id: 'n3-1', label: 'V_tràn = V_vật; giữ π triệt tiêu', level: 2, x: 480, y: 260 },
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
