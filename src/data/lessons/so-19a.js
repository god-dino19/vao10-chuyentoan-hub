export default {
  id: 'so-19a',
  title: 'Độ dài cung tròn, Hình quạt tròn & Hình vành khuyên',
  part: 1,
  subject: 'Toán Sở HN',
  level: 'Nền tảng',
  examWeight: '1.0 – 1.5 điểm (Câu IV.1 / Hình học thực tế Sở HN GDPT 2018)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  labId: 'arc-sector-rotation',
  labPrompt: 'Kéo bán kính ngoài R, bán kính trong r và góc quét n° ở tab Cần gạt nước để so sánh công thức đúng π(R² − r²) với bẫy sai π(R − r)².',
  summary30s: {
    targetQuestion: 'Câu IV.1 (Hình học thực tế Sở GD&ĐT Hà Nội)',
    points: '1,0 – 1,5 điểm',
    coreIdea: 'Cung tròn & Hình quạt tròn chỉ là **tỉ lệ $\\frac{n}{360}$ của cả hình tròn**; Hình vành khuyên là lấy diện tích tròn lớn trừ tròn nhỏ $\\pi(R^2 - r^2)$.',
  },
  symbolGlossary: [
    {
      symbol: '$l = \\frac{\\pi R n}{180}$ (Độ dài cung $n^\\circ$)',
      meaning: 'Chu vi cả đường tròn là $2\\pi R$ ứng với $360^\\circ$, nên cung $n^\\circ$ chiếm tỉ lệ $\\frac{n}{360} \\cdot 2\\pi R = \\frac{\\pi R n}{180}$.',
      tinyExample: 'Cung $60^\\circ$ trên đường tròn bán kính $R = 6\\text{ cm}$ dài $\\frac{\\pi \\cdot 6 \\cdot 60}{180} = 2\\pi\\text{ cm}$.',
    },
    {
      symbol: '$S_q = \\frac{\\pi R^2 n}{360} = \\frac{lR}{2}$ (Hình quạt tròn)',
      meaning: 'Diện tích cả hình tròn là $\\pi R^2$, miếng quạt góc $n^\\circ$ chiếm phần $\\frac{n}{360}$ của chiếc bánh tròn đó.',
      tinyExample: 'Quạt $90^\\circ$ (1/4 hình tròn) bán kính $R = 4\\text{ cm}$ có $S_q = \\frac{1}{4}\\pi \\cdot 4^2 = 4\\pi\\text{ cm}^2$.',
    },
    {
      symbol: '$S_{vk} = \\pi(R^2 - r^2)$ (Hình vành khuyên)',
      meaning: 'Phần viền nằm giữa hai đường tròn đồng tâm (bán kính ngoài $R$, bán kính lỗ trong $r$). Lưu ý là $R^2 - r^2$, KHÔNG phải $(R - r)^2$!',
      tinyExample: '$R = 5,\\; r = 3 \\implies S_{vk} = \\pi(5^2 - 3^2) = 16\\pi$ (không phải $\\pi(5-3)^2 = 4\\pi$!).',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1 — Tỉ lệ % của $360^\\circ$)',
    statement: 'Một chiếc quạt giấy mở rộng góc $120^\\circ$, bán kính nan quạt $R = 15\\text{ cm}$. Tính diện tích cả phần hình quạt mở ra (giữ nguyên $\\pi$).',
    steps: [
      'Bước 1: Góc $120^\\circ$ chiếm đúng $\\frac{120}{360} = \\frac{1}{3}$ hình tròn.',
      'Bước 2: Diện tích cả hình tròn là $\\pi R^2 = \\pi \\cdot 15^2 = 225\\pi\\text{ cm}^2$.',
      'Bước 3: Diện tích hình quạt là $\\frac{1}{3} \\cdot 225\\pi = 75\\pi\\text{ cm}^2$.',
    ],
  },
  mistakeCompare: [
    {
      wrong: 'Tính diện tích hình vành khuyên bằng $\\pi(R - r)^2$.',
      right: 'Luôn lấy diện tích tròn lớn trừ tròn nhỏ: $S_{vk} = \\pi R^2 - \\pi r^2 = \\pi(R^2 - r^2)$.',
    },
    {
      wrong: 'Cần gạt nước dài $R = 50\\text{ cm}$, phần lưỡi cao su dài $d = 40\\text{ cm}$ lại thay nhầm $r = 40\\text{ cm}$.',
      right: 'Phần lưỡi dài $d$ nằm ở ngoài, nên đoạn gần tâm không quét có bán kính $r = R - d = 50 - 40 = 10\\text{ cm}$.',
    },
    {
      wrong: 'Đề cho $\\pi \\approx 3{,}14$ nhưng vẫn bấm nút `π` ($3{,}14159\\dots$) trên máy tính làm lệch kết quả.',
      right: 'Đọc kỹ cuối đề: nếu ghi $\\pi \\approx 3{,}14$ thì nhập đúng `3.14`; nếu ghi "làm tròn..." không cho $\\pi$ thì bấm nút `π`.',
    },
  ],
  callouts: [
    {
      type: 'intuition',
      title: 'Hình dung đơn giản trước khi vào công thức',
      content: `- Hãy coi cả hình tròn $360^\\circ$ như một chiếc bánh pizza tròn: nếu bạn cắt một miếng có góc ở tâm $n^\\circ$, thì cả **độ dài vỏ bánh** (cung tròn) lẫn **diện tích miếng bánh** (hình quạt) đều bằng toàn bộ cái bánh nhân với tỉ lệ $\\frac{n}{360}$.
- Còn **hình vành khuyên** giống như chiếc bánh vòng donut: lấy diện tích hình tròn lớn bên ngoài $\\pi R^2$ trừ đi lỗ tròn khoét bỏ ở giữa $\\pi r^2$, ta được $\\pi(R^2 - r^2)$.`,
    },
    {
      type: 'theorem',
      title: 'Công thức chuẩn & 4 mô hình thực tế hay thi Sở Hà Nội',
      content: `- **Độ dài cung $n^\\circ$:** $l = \\frac{\\pi R n}{180}$.
- **Diện tích hình quạt $n^\\circ$:** $S_q = \\frac{\\pi R^2 n}{360} = \\frac{lR}{2}$.
- **Diện tích hình vành khuyên ($R > r$):** $S_{vk} = \\pi(R^2 - r^2)$; Quạt vành khuyên góc $n^\\circ$: $S = \\frac{\\pi(R^2 - r^2)n}{360}$.
- **4 mô hình thực tế:**
  1. *Cần gạt nước / Quạt giấy:* Quạt vành khuyên với $r = R - d$ ($d$ là bề rộng lưỡi gạt/phần dán giấy).
  2. *Đường chạy sân vận động:* Hai đoạn thẳng dài $a$ ghép với $2$ nửa hình tròn ở hai đầu $\\implies C = 2a + 2\\pi R$; diện tích đường chạy rộng $d$ là $2ad + \\pi\\big((R+d)^2 - R^2\\big)$.
  3. *Đồng hồ:* Kim phút 1 phút quay $6^\\circ$; kim giờ 1 giờ quay $30^\\circ$ (1 phút quay $0{,}5^\\circ$).
  4. *Hình viên phân:* $S_{vp} = S_q - S_{\\triangle OAB} = \\frac{\\pi R^2 n}{360} - \\frac{1}{2}R^2 \\sin n^\\circ$.`,
    },
    {
      type: 'warning',
      title: 'Bẫy đổi đơn vị & Nhầm bán kính – đường kính',
      content: `- Đề cho **đường kính** $d$, phải chia $2$ ra bán kính $R = \\frac{d}{2}$ trước khi bấm máy.
- Đổi $\\text{cm}^2 \\to \\text{m}^2$: chia cho $10\\,000$ ($1\\text{ m}^2 = 100 \\times 100 = 10\\,000\\text{ cm}^2$).`,
    },
  ],
  examples: [
    {
      id: 'so19a-ex1',
      title: 'Ví dụ 1 (Khảo sát lần 2 Toán 9 – TH–THCS Đông Ngạc, Hà Nội)',
      statement: `Một logo trang trí có dạng hình quạt tròn tâm $O$ với bán kính $R = 60\\text{ cm}$ và góc ở tâm $n = 60^\\circ$, cho biết $\\pi \\approx 3{,}14$. Tính độ dài cung viền $AB$ và diện tích logo hình quạt tròn $OAB$.`,
      hint: `Thay trực tiếp $R = 60\\text{ cm}$, $n = 60^\\circ$ và $\\pi \\approx 3{,}14$ vào $l = \\frac{\\pi R n}{180}$ và $S_q = \\frac{\\pi R^2 n}{360}$.`,
      solution: `- Hình quạt tròn tâm $O$ có bán kính $R = 60\\text{ cm}$ và số đo góc ở tâm $n = 60^\\circ$.
- Độ dài cung tròn $AB$ là:
$$l = \\frac{\\pi R n}{180} \\approx \\frac{3{,}14 \\cdot 60 \\cdot 60}{180} = 62{,}8\\text{ (cm)}.$$
- Diện tích logo hình quạt tròn $OAB$ là:
$$S_q = \\frac{\\pi R^2 n}{360} \\approx \\frac{3{,}14 \\cdot 60^2 \\cdot 60}{360} = 1884\\text{ (cm}^2\\text{)}.$$
- **Kết luận:** Độ dài cung $AB$ xấp xỉ $62{,}8\\text{ cm}$; diện tích logo xấp xỉ $1884\\text{ cm}^2$.`,
      whyBox: [
        {
          step: 'Mẹo kiểm tra chéo 2 công thức trong 3 giây',
          reason: 'Sau khi tính được $l = 62{,}8$, hãy kiểm tra lại diện tích bằng công thức $S_q = \\frac{lR}{2} = \\frac{62{,}8 \\cdot 60}{2} = 1884$ — khớp tuyệt đối!',
        },
      ],
    },
    {
      id: 'so19a-ex2',
      title: 'Ví dụ 2 (Bài toán Cần gạt nước ô tô / Quạt vành khuyên)',
      statement: `Một cần gạt nước kính chắn gió ô tô quay được một góc $120^\\circ$. Chiều dài toàn bộ cần gạt tính từ tâm quay là $R = 50\\text{ cm}$, phần lưỡi cao su tiếp xúc kính dài $d = 40\\text{ cm}$. Tính diện tích phần kính được lau sạch (làm tròn đến hàng đơn vị theo $\\text{cm}^2$, lấy $\\pi \\approx 3{,}14$).`,
      hint: `Tìm bán kính trong $r = R - d = 10\\text{ cm}$, rồi tính diện tích quạt vành khuyên góc $120^\\circ$.`,
      solution: `- Bán kính vòng tròn ngoài do đầu mút cần gạt quét là $R = 50\\text{ cm}$.
- Bán kính vòng tròn trong không được lưỡi cao su quét là $r = R - d = 50 - 40 = 10\\text{ (cm)}$.
- Diện tích phần kính được lau sạch là diện tích hình quạt vành khuyên góc $120^\\circ$:
$$S = \\frac{\\pi(R^2 - r^2) \\cdot 120}{360} = \\frac{\\pi(50^2 - 10^2)}{3} = 800\\pi \\approx 800 \\cdot 3{,}14 = 2512\\text{ (cm}^2\\text{)}.$$
- **Kết luận:** Diện tích phần kính được lau sạch xấp xỉ $2512\\text{ cm}^2$.`,
      whyBox: [
        {
          step: 'Tại sao $r = 10\\text{ cm}$ chứ không phải $40\\text{ cm}$?',
          reason: 'Lưỡi cao su dài $40\\text{ cm}$ nằm ở **phía ngoài** của thanh $50\\text{ cm}$, nên đoạn gần tâm quay dài $50 - 40 = 10\\text{ cm}$ mới là phần lỗ tròn bị bỏ trống.',
        },
      ],
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Cung, Quạt & Vành khuyên',
    subtitle: 'Kiểm tra công thức lR/2, diện tích vành khuyên và kim đồng hồ',
    questions: [
      {
        id: 'so19a-q1',
        prompt: 'Hình vành khuyên giới hạn bởi hai đường tròn đồng tâm có bán kính $R = 7\\text{ cm}$ và $r = 3\\text{ cm}$ có diện tích bằng:',
        options: ['$16\\pi\\text{ cm}^2$', '$40\\pi\\text{ cm}^2$', '$10\\pi\\text{ cm}^2$', '$4\\pi\\text{ cm}^2$'],
        correctIndex: 1,
        explanation: '$S_{vk} = \\pi(R^2 - r^2) = \\pi(7^2 - 3^2) = 40\\pi\\text{ cm}^2$ (cẩn thận bẫy $\\pi(7-3)^2 = 16\\pi$!).',
      },
      {
        id: 'so19a-q2',
        prompt: 'Hình quạt tròn $OAB$ bán kính $R = 8\\text{ cm}$ có độ dài cung $AB$ bằng $5\\pi\\text{ cm}$. Diện tích hình quạt $OAB$ là:',
        options: ['$20\\pi\\text{ cm}^2$', '$40\\pi\\text{ cm}^2$', '$10\\pi\\text{ cm}^2$', '$16\\pi\\text{ cm}^2$'],
        correctIndex: 0,
        explanation: 'Dùng công thức liên hệ $S_q = \\frac{lR}{2} = \\frac{5\\pi \\cdot 8}{2} = 20\\pi\\text{ cm}^2$.',
      },
      {
        id: 'so19a-q3',
        prompt: 'Từ $12$ giờ $00$ phút đến $12$ giờ $20$ phút, kim phút của đồng hồ quét được một góc ở tâm bằng bao nhiêu độ?',
        options: ['$60^\\circ$', '$100^\\circ$', '$120^\\circ$', '$150^\\circ$'],
        correctIndex: 2,
        explanation: 'Mỗi phút kim phút quay $\\frac{360^\\circ}{60} = 6^\\circ$, nên $20$ phút quay được $20 \\cdot 6^\\circ = 120^\\circ$.',
      },
    ],
  },
  exercises: [
    {
      id: 'so19a-bt1',
      title: 'Bài 1 (Quạt giấy gấp)',
      source: 'Ôn thi Sở Hà Nội GDPT 2018',
      statement: `Một chiếc quạt giấy khi xòe hết ra có dạng hình quạt tròn bán kính $R = 25\\text{ cm}$, góc ở tâm $150^\\circ$. Phần giấy dán của quạt có bề rộng $d = 15\\text{ cm}$ tính từ vành ngoài vào. Tính diện tích phần giấy dán (giữ nguyên $\\pi$).`,
      hints: [
        'Gợi ý 1 (Hướng mở): Phần nan tre gần tâm không dán giấy có bán kính $r = R - d = 25 - 15 = 10\\text{ cm}$.',
        'Gợi ý 2 (Nút thắt): Áp dụng diện tích quạt vành khuyên góc $150^\\circ$: $S = \\frac{\\pi(25^2 - 10^2)\\cdot 150}{360}$.',
      ],
      solution: `- Bán kính vòng trong không dán giấy là $r = 25 - 15 = 10\\text{ (cm)}$.
- Diện tích phần giấy dán (1 mặt) là:
$$S = \\frac{\\pi(25^2 - 10^2) \\cdot 150}{360} = \\frac{\\pi \\cdot 525 \\cdot 5}{12} = \\frac{875\\pi}{4}\\text{ (cm}^2\\text{)}.$$`,
    },
    {
      id: 'so19a-bt2',
      title: 'Bài 2 (Đường chạy sân vận động)',
      source: 'Ôn thi Sở Hà Nội GDPT 2018',
      statement: `Một đường chạy gồm $2$ đoạn thẳng song song dài $100\\text{ m}$ nối với $2$ nửa đường tròn ở hai đầu có đường kính $60\\text{ m}$. Tính chu vi của đường chạy này (lấy $\\pi \\approx 3{,}14$).`,
      hints: [
        'Gợi ý 1 (Hướng mở): Hai nửa đường tròn có cùng đường kính $60\\text{ m}$ ghép lại thành đúng $1$ đường tròn bán kính $R = 30\\text{ m}$.',
        'Gợi ý 2 (Nút thắt): Chu vi đường chạy bằng $2 \\cdot 100 + 2\\pi R = 200 + 60\\pi$.',
      ],
      solution: `- Bán kính mỗi nửa đường tròn là $R = \\frac{60}{2} = 30\\text{ (m)}$.
- Hai nửa đường tròn ghép thành $1$ đường tròn có chu vi $2\\pi R = 60\\pi \\approx 60 \\cdot 3{,}14 = 188{,}4\\text{ (m)}$.
- Chu vi toàn bộ đường chạy là: $2 \\cdot 100 + 188{,}4 = 388{,}4\\text{ (m)}$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Cung, Quạt & Vành khuyên', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Cung tròn', level: 1, x: 60, y: 140 },
      { id: 'n2', label: 'Hình quạt tròn', level: 1, x: 270, y: 140 },
      { id: 'n3', label: 'Hình vành khuyên', level: 1, x: 490, y: 140 },
      { id: 'n1-1', label: 'l = πRn / 180', level: 2, x: 30, y: 260 },
      { id: 'n2-1', label: 'Sq = πR²n/360 = lR/2', level: 2, x: 250, y: 260 },
      { id: 'n3-1', label: 'Svk = π(R² − r²); r = R − d', level: 2, x: 480, y: 260 },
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
