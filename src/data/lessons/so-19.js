export default {
  id: 'so-19',
  title: 'Độ dài cung tròn, Hình quạt tròn, Hình vành khuyên & Đa giác đều, Phép quay',
  part: 2,
  subject: 'Toán Sở HN',
  level: 'Nền tảng',
  examWeight: '1.0 – 1.5 điểm (Câu IV.1 / Hình học thực tế Sở HN GDPT 2018)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  callouts: [
    {
      type: 'intuition',
      title: '1. Trực giác cốt lõi',
      content:
        'Cung tròn và hình quạt tròn chỉ là phần "miếng bánh" có góc ở tâm $n^\\circ$ trên tổng số $360^\\circ$ của cả hình tròn, nên độ dài cung và diện tích quạt đều lấy toàn bộ hình tròn nhân thêm tỉ lệ $\\frac{n}{360}$; còn hình vành khuyên chính là phần viền còn lại sau khi khoét bỏ hình tròn nhỏ đồng tâm ở giữa. Với đa giác đều $k$ đỉnh, mọi đỉnh cách đều tâm $O$ theo các góc $\\frac{360^\\circ}{k}$, nên khi xoay đúng bội số của góc này thì đa giác đều trùng khít lên chính nó.',
    },
    {
      type: 'theorem',
      title: '2. Công thức & Từ khóa bắt buộc ghi',
      content:
        '- **Độ dài cung tròn $n^\\circ$ bán kính $R$:** $l = \\frac{\\pi R n}{180}$ (cả đường tròn: $C = 2\\pi R$).\n' +
        '- **Diện tích hình quạt tròn bán kính $R$, cung $n^\\circ$:** $S_q = \\frac{\\pi R^2 n}{360} = \\frac{lR}{2}$.\n' +
        '- **Diện tích hình vành khuyên ($R > r$):** $S_{vk} = \\pi(R^2 - r^2)$; quạt vành khuyên góc $n^\\circ$: $S = \\frac{\\pi(R^2 - r^2)n}{360}$.\n' +
        '- **Diện tích hình viên phân (góc $n^\\circ$):** $S_{vp} = S_q - S_{\\triangle OAB} = \\frac{\\pi R^2 n}{360} - \\frac{1}{2}R^2\\sin n^\\circ$.\n' +
        '- **Phép quay giữ nguyên đa giác đều $k$ cạnh:** Quay tâm $O$ thuận hoặc ngược chiều kim đồng hồ góc $\\alpha = m\\cdot\\frac{360^\\circ}{k}$ ($m \\in \\{1, 2, \\dots, k\\}$).\n\n' +
        '**Từ khóa bắt buộc ghi:** Nêu rõ *"Bán kính đường tròn lớn $R = \\dots$, bán kính đường tròn nhỏ $r = \\dots$"* ở bài vành khuyên; với phép quay phải nêu đủ 3 yếu tố: **tâm quay ($O$), chiều quay (thuận/ngược chiều kim đồng hồ) và số đo góc quay**.',
    },
    {
      type: 'mindset',
      title: '3. Dấu hiệu nhận diện & Mẹo giải nhanh',
      content:
        '- **Cần gạt nước ô tô / Quạt giấy gấp:** Phần lưỡi gạt rộng $d$ tạo thành quạt vành khuyên với $r = R - d$, tính nhanh $S = \\frac{\\pi(R^2 - (R-d)^2)n}{360}$.\n' +
        '- **Đường chạy sân vận động:** Hai đoạn thẳng dài $a$ ghép với hai nửa đường tròn ở hai đầu $\\Rightarrow$ chu vi $C = 2a + 2\\pi R$, diện tích làn chạy rộng $d$ là $S = 2ad + \\pi\\big((R+d)^2 - R^2\\big)$.\n' +
        '- **Đồng hồ:** Kim phút đi 1 phút quay $6^\\circ$; kim giờ đi 1 giờ quay $30^\\circ$ (1 phút quay $0{,}5^\\circ$).\n' +
        '- **Đa giác đều đặc biệt nội tiếp $(O; R)$:** Tam giác đều cạnh $a$ có $R = \\frac{a\\sqrt{3}}{3}$; hình vuông cạnh $a$ có $R = \\frac{a\\sqrt{2}}{2}$; lục giác đều cạnh $a$ có $R = a$.',
    },
    {
      type: 'warning',
      title: '4. Bẫy mất điểm oan phòng thi',
      content:
        '- **Lấy nhầm $\\pi$:** Khi đề ghi *"Cho biết $\\pi \\approx 3{,}14$"*, bắt buộc bấm số `3.14` thay vì phím `π` ($3{,}14159\\dots$) để tránh lệch kết quả làm tròn.\n' +
        '- **Sót chiều quay hoặc sót góc $360^\\circ$ ở Phép quay:** Khi liệt kê các phép quay giữ nguyên đa giác đều $k$ cạnh, phải ghi đủ cả **chiều thuận** và **chiều ngược** với đầy đủ $m = 1, 2, \\dots, k$.\n' +
        '- **Nhầm bề rộng phần quét làm bán kính $r$ & quên đổi đơn vị:** Lưỡi gạt dài $d$ thì $r = R - d$ (không phải $r = d$). Đổi $\\text{cm}^2 \\to \\text{m}^2$ nhớ chia cho $10\\,000$.',
    },
  ],
  examples: [
    {
      id: 'so19-ex1',
      title: 'Ví dụ 1 (Khảo sát lần 2 Toán 9 – TH–THCS Đông Ngạc, Hà Nội)',
      statement:
        'Một logo trang trí có dạng hình quạt tròn tâm $O$ với bán kính $R = 60\\text{ cm}$ và góc ở tâm $n = 60^\\circ$, cho biết $\\pi \\approx 3{,}14$. Tính độ dài cung viền $AB$ và diện tích logo hình quạt tròn $OAB$.',
      hint: 'Thay trực tiếp $R = 60\\text{ cm}$, $n = 60^\\circ$ và $\\pi \\approx 3{,}14$ vào công thức $l = \\frac{\\pi R n}{180}$ và $S_q = \\frac{\\pi R^2 n}{360}$.',
      solution:
        'Hình quạt tròn tâm $O$ có bán kính $R = 60\\text{ cm}$ và số đo góc ở tâm $n = 60^\\circ$.\n\n' +
        '1. Độ dài cung tròn $AB$ là:\n' +
        '$$l = \\frac{\\pi R n}{180} \\approx \\frac{3{,}14 \\cdot 60 \\cdot 60}{180} = 62{,}8\\text{ (cm)}.$$\n' +
        '2. Diện tích logo hình quạt tròn $OAB$ là:\n' +
        '$$S_q = \\frac{\\pi R^2 n}{360} \\approx \\frac{3{,}14 \\cdot 60^2 \\cdot 60}{360} = 1884\\text{ (cm}^2\\text{)}.$$\n' +
        '*(Kiểm tra lại bằng công thức $S_q = \\frac{lR}{2} = \\frac{62{,}8 \\cdot 60}{2} = 1884\\text{ cm}^2$.)*\n\n' +
        '**Kết luận:** Độ dài cung tròn $AB$ xấp xỉ $62{,}8\\text{ cm}$ và diện tích logo hình quạt tròn $OAB$ xấp xỉ $1884\\text{ cm}^2$.',
    },
    {
      id: 'so19-ex2',
      title: 'Ví dụ 2 (Đa giác đều & Phép quay chuẩn SGK GDPT 2018)',
      statement:
        'Cho hình bát giác đều $ABCDEFGH$ (8 đỉnh liệt kê liên tiếp theo chiều kim đồng hồ) nội tiếp đường tròn $(O)$.\n' +
        'a) Tính số đo các góc $\\widehat{AOB}$ và $\\widehat{AOC}$.\n' +
        'b) Chỉ ra các phép quay tâm $O$ giữ nguyên hình bát giác đều $ABCDEFGH$; xác định phép quay thuận chiều tâm $O$ biến điểm $A$ thành điểm $C$.',
      hint: '8 tam giác có chung đỉnh $O$ bằng nhau theo trường hợp c.c.c nên 8 góc ở tâm bằng nhau, mỗi góc bằng $\\frac{360^\\circ}{8} = 45^\\circ$.',
      solution:
        '**Câu a:** Vì $ABCDEFGH$ là bát giác đều nội tiếp $(O)$ nên $AB = BC = \\dots = HA$ và $OA = OB = \\dots = OH = R$. Xét $\\triangle OAB$ và $\\triangle OBC$ có $OA = OB$, $OB = OC$, $AB = BC$, suy ra $\\triangle OAB = \\triangle OBC$ (c.c.c). Tương tự, 8 tam giác chung đỉnh $O$ bằng nhau từng đôi một, nên 8 góc ở tâm bằng nhau:\n' +
        '$$\\widehat{AOB} = \\widehat{BOC} = \\dots = \\widehat{HOA}.$$\n' +
        'Tổng 8 góc ở tâm bằng $360^\\circ$, do đó $\\widehat{AOB} = \\frac{360^\\circ}{8} = 45^\\circ$.\n' +
        'Vì tia $OB$ nằm giữa hai tia $OA$ và $OC$ nên $\\widehat{AOC} = \\widehat{AOB} + \\widehat{BOC} = 45^\\circ + 45^\\circ = 90^\\circ$.\n\n' +
        '**Câu b:** Các phép quay tâm $O$ giữ nguyên hình bát giác đều $ABCDEFGH$ gồm 8 phép quay **thuận chiều** $\\alpha^\\circ$ tâm $O$ và 8 phép quay **ngược chiều** $\\alpha^\\circ$ tâm $O$, với $\\alpha$ lần lượt nhận các giá trị là bội của $45^\\circ$: $45^\\circ, 90^\\circ, 135^\\circ, 180^\\circ, 225^\\circ, 270^\\circ, 315^\\circ, 360^\\circ$.\n\n' +
        'Theo chiều kim đồng hồ, từ đỉnh $A$ quay qua đỉnh $B$ tới đỉnh $C$ tạo cung $AC$ có số đo bằng $90^\\circ$, nên **phép quay thuận chiều $90^\\circ$ tâm $O$** biến điểm $A$ thành điểm $C$.',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Quạt tròn, Vành khuyên & Phép quay',
    subtitle: 'Kiểm tra công thức liên hệ lR/2, bán kính vành khuyên và góc quay đa giác đều',
    questions: [
      {
        id: 'so19-q1',
        prompt: 'Một cần gạt nước ô tô dài $R = 50\\text{ cm}$ quay một góc $120^\\circ$, phần lưỡi cao su dài $40\\text{ cm}$ (đoạn gần tâm dài $r = 10\\text{ cm}$ không quét). Diện tích kính được lau sạch bằng:',
        options: ['$500\\pi\\text{ cm}^2$', '$800\\pi\\text{ cm}^2$', '$1600\\pi\\text{ cm}^2$', '$2400\\pi\\text{ cm}^2$'],
        correctIndex: 1,
        explanation: '$S = \\frac{\\pi(50^2 - 10^2)\\cdot 120}{360} = \\frac{2400\\pi}{3} = 800\\pi\\text{ cm}^2$.',
      },
      {
        id: 'so19-q2',
        prompt: 'Hình quạt tròn $OAB$ bán kính $R = 8\\text{ cm}$ có độ dài cung $AB$ bằng $5\\pi\\text{ cm}$. Diện tích hình quạt $OAB$ là:',
        options: ['$20\\pi\\text{ cm}^2$', '$40\\pi\\text{ cm}^2$', '$10\\pi\\text{ cm}^2$', '$16\\pi\\text{ cm}^2$'],
        correctIndex: 0,
        explanation: 'Dùng công thức liên hệ $S_q = \\frac{lR}{2} = \\frac{5\\pi \\cdot 8}{2} = 20\\pi\\text{ cm}^2$.',
      },
      {
        id: 'so19-q3',
        prompt: 'Cho lục giác đều $ABCDEF$ tâm $O$ có các đỉnh theo thứ tự thuận chiều kim đồng hồ. Phép quay thuận chiều $120^\\circ$ tâm $O$ biến cạnh $AB$ thành cạnh nào?',
        options: ['$BC$', '$CD$', '$DE$', '$EF$'],
        correctIndex: 1,
        explanation: 'Mỗi cạnh ứng với góc ở tâm $\\frac{360^\\circ}{6} = 60^\\circ$; quay thuận chiều $120^\\circ$ là dịch tiến 2 đỉnh ($A \\to C$, $B \\to D$), nên $AB$ biến thành $CD$.',
      },
    ],
  },
  mindMap: {
    nodes: [
      { id: 'root', label: 'Cung, Quạt, Vành khuyên & Phép quay', level: 0, x: 320, y: 20 },
      { id: 'n1', label: 'Cung & Quạt tròn', level: 1, x: 80, y: 140 },
      { id: 'n2', label: 'Vành khuyên & Viên phân', level: 1, x: 340, y: 140 },
      { id: 'n3', label: 'Đa giác đều & Phép quay', level: 1, x: 600, y: 140 },
      { id: 'n1-1', label: 'l = πRn/180; Sq = πR²n/360 = lR/2', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: 'Svk = π(R² − r²); r = R − d', level: 2, x: 340, y: 260 },
      { id: 'n3-1', label: 'Đủ 3 yếu tố: Tâm, Chiều, Góc m·360°/k', level: 2, x: 580, y: 260 },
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
