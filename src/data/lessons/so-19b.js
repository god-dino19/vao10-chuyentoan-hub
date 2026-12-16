export default {
  id: 'so-19b',
  title: 'Đa giác đều & Phép quay',
  part: 1,
  subject: 'Toán Sở HN',
  level: 'Nền tảng',
  examWeight: '0.5 – 1.0 điểm (Nội dung mới GDPT 2018 – Sở Hà Nội)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  labId: 'arc-sector-rotation',
  labPrompt: 'Chọn tab "Phép quay Đa giác đều", đổi số cạnh n và kéo góc quay 0° → 360° để thấy đa giác tự khớp lên chính nó tại bội của 360°/n.',
  summary30s: {
    targetQuestion: 'Câu IV.1 hoặc Câu trắc nghiệm/tự luận mới GDPT 2018',
    points: '0,5 – 1,0 điểm',
    coreIdea: 'Đa giác đều $n$ cạnh nội tiếp $(O)$ chia vòng tròn $360^\\circ$ thành $n$ góc ở tâm bằng nhau $\\frac{360^\\circ}{n}$; phải nêu đủ **3 yếu tố** của phép quay: tâm, chiều, góc quay.',
  },
  symbolGlossary: [
    {
      symbol: 'Đa giác đều $n$ cạnh',
      meaning: 'Đa giác có tất cả $n$ cạnh bằng nhau và $n$ góc ở các đỉnh bằng nhau (ví dụ: tam giác đều $n=3$, hình vuông $n=4$, lục giác đều $n=6$).',
      tinyExample: 'Ngũ giác đều ($n=5$) có $5$ cạnh bằng nhau và $5$ góc ở tâm mỗi góc $\\frac{360^\\circ}{5} = 72^\\circ$.',
    },
    {
      symbol: 'Phép quay thuận / ngược chiều kim đồng hồ',
      meaning: 'Xoay quanh tâm $O$ theo chiều kim đồng hồ chạy (thuận) hoặc ngược lại (ngược) một góc $\\alpha^\\circ$ ($0^\\circ < \\alpha \\le 360^\\circ$).',
      tinyExample: 'Trên mặt đồng hồ, từ số 12 quay thuận chiều $90^\\circ$ sẽ đến số 3; quay ngược chiều $90^\\circ$ sẽ đến số 9.',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1 — Góc quay cơ bản của 4 đa giác quen thuộc)',
    statement: 'Tìm góc quay nhỏ nhất $\\alpha > 0^\\circ$ quanh tâm $O$ để giữ nguyên: tam giác đều ($n=3$), hình vuông ($n=4$), ngũ giác đều ($n=5$) và lục giác đều ($n=6$).',
    steps: [
      'Bước 1: Lấy $360^\\circ$ chia đều cho số đỉnh $n$ của đa giác.',
      'Bước 2: Tam giác đều: $\\frac{360^\\circ}{3} = 120^\\circ$; Hình vuông: $\\frac{360^\\circ}{4} = 90^\\circ$.',
      'Bước 3: Ngũ giác đều: $\\frac{360^\\circ}{5} = 72^\\circ$; Lục giác đều: $\\frac{360^\\circ}{6} = 60^\\circ$.',
    ],
  },
  mistakeCompare: [
    {
      wrong: 'Trả lời phép quay giữ nguyên hình vuông là *"quay $90^\\circ$"* (thiếu tâm, thiếu chiều, thiếu các bội $180^\\circ, 270^\\circ, 360^\\circ$).',
      right: 'Nêu đủ **3 yếu tố**: phép quay **tâm $O$**, **chiều thuận hoặc ngược chiều kim đồng hồ**, góc quay là bội của $90^\\circ$ ($90^\\circ, 180^\\circ, 270^\\circ, 360^\\circ$).',
    },
    {
      wrong: 'Nhầm bán kính đường tròn ngoại tiếp tam giác đều cạnh $a$ là $R = \\frac{a\\sqrt{3}}{2}$ (nhầm với đường cao!).',
      right: 'Đường cao tam giác đều là $h = \\frac{a\\sqrt{3}}{2}$, còn tâm $O$ là trọng tâm nên $R = \\frac{2}{3}h = \\frac{a\\sqrt{3}}{3}$.',
    },
  ],
  callouts: [
    {
      type: 'intuition',
      title: 'Hình dung đơn giản trước khi vào định lý',
      content: `- Hãy tưởng tượng đa giác đều $n$ đỉnh giống như chiếc **chong chóng $n$ cánh đều nhau** gắn đinh ghim ngay tại tâm $O$.
- Nếu bạn xoay chong chóng đi đúng **1 bước** (góc $\\frac{360^\\circ}{n}$) theo chiều kim đồng hồ (hoặc ngược chiều), cánh số 1 nhảy sang đúng vị trí cánh số 2, cánh số 2 nhảy sang cánh số 3... nhìn từ ngoài vào thì hình chong chóng **nằm khít y hệt như cũ**!`,
    },
    {
      type: 'theorem',
      title: 'Công thức Đa giác đều & Phép quay (GDPT 2018)',
      content: `Cho đa giác đều $n$ cạnh nội tiếp đường tròn tâm $O$ bán kính $R$:
- **Góc ở tâm chắn 1 cạnh:** $\\alpha_0 = \\frac{360^\\circ}{n}$.
- **Mỗi góc trong của đa giác đều $n$ cạnh:** $\\frac{(n - 2)\\cdot 180^\\circ}{n}$.
- **Các phép quay giữ nguyên đa giác đều $n$ cạnh:** Các phép quay tâm $O$, **thuận chiều** hoặc **ngược chiều** kim đồng hồ góc $\\alpha = m \\cdot \\frac{360^\\circ}{n}$ với $m \\in \\{1; 2; \\dots; n\\}$.
- **Bán kính ngoại tiếp $R$ theo cạnh $a$:**
  - Tam giác đều ($n=3$): $R = \\frac{a\\sqrt{3}}{3}$.
  - Hình vuông ($n=4$): $R = \\frac{a\\sqrt{2}}{2}$.
  - Lục giác đều ($n=6$): $R = a$.`,
    },
    {
      type: 'warning',
      title: 'Bẫy mất điểm oan với Phép quay',
      content: `- **Quên kiểm tra thứ tự đỉnh:** Đề có thể đánh tên đỉnh $A, B, C, D...$ theo chiều thuận HOẶC ngược chiều kim đồng hồ. Luôn vẽ nháp hình tròn và đánh dấu chiều mũi tên trước khi kết luận quay thuận hay ngược chiều!
- **Thiếu góc $360^\\circ$:** Khi liệt kê tất cả các phép quay giữ nguyên hình, đừng quên $m = n$ (góc quay $360^\\circ$).`,
    },
  ],
  examples: [
    {
      id: 'so19b-ex1',
      title: 'Ví dụ 1 (Đa giác đều & Phép quay chuẩn SGK GDPT 2018)',
      statement: `Cho hình bát giác đều $ABCDEFGH$ (8 đỉnh liệt kê liên tiếp theo chiều kim đồng hồ) nội tiếp đường tròn $(O)$.
a) Tính số đo các góc $\\widehat{AOB}$ và $\\widehat{AOC}$.
b) Chỉ ra các phép quay tâm $O$ giữ nguyên hình bát giác đều $ABCDEFGH$; xác định phép quay thuận chiều tâm $O$ biến điểm $A$ thành điểm $C$.`,
      hint: `8 tam giác chung đỉnh $O$ bằng nhau (c.c.c) nên mỗi góc ở tâm bằng $\\frac{360^\\circ}{8} = 45^\\circ$.`,
      solution: `**a) Tính $\\widehat{AOB}$ và $\\widehat{AOC}$:**
- Vì $ABCDEFGH$ là bát giác đều nội tiếp $(O)$ nên $AB = BC = \\dots = HA$ và $OA = OB = \\dots = OH = R$.
- Xét $\\triangle OAB$ và $\\triangle OBC$ có $OA = OB$, $OB = OC$, $AB = BC \\implies \\triangle OAB = \\triangle OBC$ (c.c.c). Tương tự, 8 góc ở tâm bằng nhau:
$$\\widehat{AOB} = \\widehat{BOC} = \\dots = \\widehat{HOA} = \\frac{360^\\circ}{8} = 45^\\circ.$$
- Vì tia $OB$ nằm giữa hai tia $OA, OC$ nên $\\widehat{AOC} = \\widehat{AOB} + \\widehat{BOC} = 45^\\circ + 45^\\circ = 90^\\circ$.

**b) Các phép quay giữ nguyên bát giác đều:**
- Gồm 8 phép quay **thuận chiều** kim đồng hồ tâm $O$ và 8 phép quay **ngược chiều** kim đồng hồ tâm $O$ với góc quay lần lượt là $45^\\circ, 90^\\circ, 135^\\circ, 180^\\circ, 225^\\circ, 270^\\circ, 315^\\circ, 360^\\circ$.
- Vì các đỉnh liệt kê theo chiều kim đồng hồ nên từ $A$ đi qua $B$ tới $C$ là **thuận chiều** với góc $\\widehat{AOC} = 90^\\circ$: đó là **phép quay thuận chiều $90^\\circ$ tâm $O$**.`,
      whyBox: [
        {
          step: 'Tại sao phải viết đủ 3 yếu tố: tâm, chiều, góc quay?',
          reason: 'Theo chương trình GDPT 2018, một phép quay chỉ được xác định duy nhất khi biết đủ cả 3 thông số này. Nếu chỉ ghi "quay $90^\\circ$", không biết quay quanh đâu và quay sang bên nào!',
        },
      ],
    },
    {
      id: 'so19b-ex2',
      title: 'Ví dụ 2 (Lục giác đều thực tế — Tổ ong / Gạch lát nền)',
      statement: `Một viên gạch lát nền hình lục giác đều $ABCDEF$ cạnh $a = 20\\text{ cm}$ nội tiếp đường tròn tâm $O$. Tính bán kính $R$ của đường tròn $(O)$ và diện tích của viên gạch (làm tròn đến hàng đơn vị).`,
      hint: `Lục giác đều chia thành $6$ tam giác đều bằng nhau có cạnh bằng $R = a = 20\\text{ cm}$.`,
      solution: `- Vì $ABCDEF$ là lục giác đều nên góc ở tâm $\\widehat{AOB} = \\frac{360^\\circ}{6} = 60^\\circ$.
- $\\triangle OAB$ cân tại $O$ ($OA = OB = R$) có $\\widehat{AOB} = 60^\\circ$ nên $\\triangle OAB$ là tam giác đều $\\implies R = OA = AB = 20\\text{ (cm)}$.
- Diện tích $\\triangle OAB$ đều cạnh $20\\text{ cm}$ là $S_{\\triangle OAB} = \\frac{20^2\\sqrt{3}}{4} = 100\\sqrt{3}\\text{ (cm}^2\\text{)}$.
- Diện tích viên gạch lục giác đều là $S = 6 \\cdot 100\\sqrt{3} = 600\\sqrt{3} \\approx 1039\\text{ (cm}^2\\text{)}$.`,
      whyBox: [
        {
          step: 'Tại sao lục giác đều luôn có $R = a$?',
          reason: 'Vì $360^\\circ : 6 = 60^\\circ$, tam giác cân có góc ở đỉnh $60^\\circ$ lập tức trở thành tam giác đều nên cạnh đáy $a$ bằng đúng bán kính $R$!',
        },
      ],
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Đa giác đều & Phép quay',
    subtitle: 'Kiểm tra góc ở tâm, bán kính ngoại tiếp và chiều quay',
    questions: [
      {
        id: 'so19b-q1',
        prompt: 'Cho lục giác đều $ABCDEF$ tâm $O$ có các đỉnh theo thứ tự thuận chiều kim đồng hồ. Phép quay thuận chiều $120^\\circ$ tâm $O$ biến cạnh $AB$ thành cạnh nào?',
        options: ['$BC$', '$CD$', '$DE$', '$EF$'],
        correctIndex: 1,
        explanation: 'Mỗi cạnh ứng với góc $\\frac{360^\\circ}{6} = 60^\\circ$; quay thuận chiều $120^\\circ$ là dịch tiến $2$ đỉnh ($A \\to C$, $B \\to D$), nên $AB$ biến thành $CD$.',
      },
      {
        id: 'so19b-q2',
        prompt: 'Cho ngũ giác đều $ABCDE$ tâm $O$ (thuận chiều kim đồng hồ). Phép quay **ngược chiều** $72^\\circ$ tâm $O$ biến đỉnh $A$ thành đỉnh nào?',
        options: ['$B$', '$C$', '$D$', '$E$'],
        correctIndex: 3,
        explanation: 'Góc ở tâm là $\\frac{360^\\circ}{5} = 72^\\circ$. Quay thuận chiều thì $A \\to B$, nên quay **ngược chiều** $72^\\circ$ thì $A \\to E$.',
      },
      {
        id: 'so19b-q3',
        prompt: 'Bán kính đường tròn ngoại tiếp của một tam giác đều có cạnh bằng $6\\text{ cm}$ là:',
        options: ['$3\\sqrt{3}\\text{ cm}$', '$2\\sqrt{3}\\text{ cm}$', '$6\\text{ cm}$', '$3\\sqrt{2}\\text{ cm}$'],
        correctIndex: 1,
        explanation: '$R = \\frac{a\\sqrt{3}}{3} = \\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}\\text{ cm}$.',
      },
    ],
  },
  exercises: [
    {
      id: 'so19b-bt1',
      title: 'Bài 1 (Hình vuông & Phép quay)',
      source: 'Ôn thi Sở Hà Nội GDPT 2018',
      statement: `Cho hình vuông $ABCD$ nội tiếp đường tròn tâm $O$ (các đỉnh theo thứ tự thuận chiều kim đồng hồ). Hãy chỉ ra phép quay thuận chiều và phép quay ngược chiều tâm $O$ (góc quay nhỏ hơn $360^\\circ$) biến điểm $A$ thành điểm $D$.`,
      hints: [
        'Gợi ý 1 (Hướng mở): Hình vuông chia đường tròn thành $4$ góc ở tâm, mỗi góc bằng $\\frac{360^\\circ}{4} = 90^\\circ$.',
        'Gợi ý 2 (Nút thắt): Từ $A$ đi thuận chiều qua $B, C$ tới $D$ là $3$ bước ($270^\\circ$); đi ngược chiều từ $A$ sang thẳng $D$ là $1$ bước ($90^\\circ$).',
      ],
      solution: `- Mỗi cạnh hình vuông chắn góc ở tâm $\\frac{360^\\circ}{4} = 90^\\circ$.
- Để biến $A$ thành $D$ (với các đỉnh thuận chiều $A \\to B \\to C \\to D$):
  - **Phép quay thuận chiều $270^\\circ$ tâm $O$**;
  - **Phép quay ngược chiều $90^\\circ$ tâm $O$**.`,
    },
    {
      id: 'so19b-bt2',
      title: 'Bài 2 (Ngũ giác đều)',
      source: 'Ôn thi Sở Hà Nội GDPT 2018',
      statement: `Cho ngũ giác đều $ABCDE$ nội tiếp đường tròn tâm $O$. Tính số đo mỗi góc ở đỉnh (góc trong) của ngũ giác đều này.`,
      hints: [
        'Gợi ý 1 (Hướng mở): Tổng số đo các góc trong của đa giác $n$ cạnh bằng $(n - 2) \\cdot 180^\\circ$.',
        'Gợi ý 2 (Nút thắt): Với $n = 5$, tổng 5 góc bằng $3 \\cdot 180^\\circ = 540^\\circ$; chia đều cho $5$ đỉnh.',
      ],
      solution: `- Tổng số đo $5$ góc trong của ngũ giác đều là $(5 - 2) \\cdot 180^\\circ = 540^\\circ$.
- Vì $5$ góc trong bằng nhau nên số đo mỗi góc là $\\frac{540^\\circ}{5} = 108^\\circ$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Đa giác đều & Phép quay', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Góc ở tâm & Góc trong', level: 1, x: 60, y: 140 },
      { id: 'n2', label: 'Phép quay giữ nguyên', level: 1, x: 280, y: 140 },
      { id: 'n3', label: 'Công thức R đặc biệt', level: 1, x: 500, y: 140 },
      { id: 'n1-1', label: 'α₀ = 360° / n', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: 'Tâm O, Thuận/Ngược, m·360°/n', level: 2, x: 270, y: 260 },
      { id: 'n3-1', label: 'Δ đều: a√3/3 | Vuông: a√2/2 | Lục giác: a', level: 2, x: 490, y: 260 },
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
