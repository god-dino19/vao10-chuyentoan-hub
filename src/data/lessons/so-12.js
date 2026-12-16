export default {
  id: 'so-12',
  title: 'Hình trụ thực tế: Diện tích, Thể tích & Mực nước thay đổi',
  part: 1,
  subject: 'Toán Sở HN',
  level: 'Nền tảng',
  examWeight: '1.0 điểm (Câu IV.1 Đề Sở Hà Nội 2025 & 2026)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  visualDiagram: {
    type: 'solid-cylinder-water',
    title: 'Mô phỏng Hình trụ & Cột nước đã sử dụng (Đề Sở HN 2025)',
    subtitle: 'Kéo thanh trượt độ hạ mực nước Δh và bật/tắt khối nước đã dùng để thấy bản chất hình trụ',
    caption: 'Quy đổi vàng: 1 lít = 1 dm³ = 1.000 cm³; 1 m³ = 1.000 lít = 10⁶ cm³.',
  },
  summary30s: {
    targetQuestion: 'Câu IV.1 (Hình khối thực tế Sở GD&ĐT Hà Nội)',
    points: '1,0 điểm',
    coreIdea: 'Công thức $S_{xq} = 2\\pi Rh$, $V = \\pi R^2 h$; phân biệt cột nước đã dùng vs còn lại; $1\\text{ lít} = 1\\text{ dm}^3 = 1000\\text{ cm}^3$; giữ $\\pi$ đến bước cuối.',
  },
  symbolGlossary: [
    {
      symbol: '$R$ vs $d$ (Bán kính & Đường kính)',
      meaning: 'Bán kính $R$ chỉ bằng **một nửa** đường kính $d$: $R = \\frac{d}{2}$.',
      tinyExample: 'Đề cho đường kính $2\\text{ m} \\implies R = 1\\text{ m}$.',
    },
    {
      symbol: '$1\\text{ lít} = 1\\text{ dm}^3 = 1000\\text{ cm}^3$',
      meaning: 'Quy chuẩn đổi thể tích sang đơn vị lít: cứ $1000\\text{ cm}^3$ là $1$ lít; $1\\text{ m}^3 = 1000$ lít.',
      tinyExample: '$150\\text{ lít} = 150 \\cdot 1000 = 150.000\\text{ cm}^3$.',
    },
  ],
  labPrompt: 'Kéo thanh trượt độ hạ mực nước $\\Delta h$ trên mô hình hình trụ để thấy phần nước đã dùng chính là một hình trụ có chiều cao bằng đúng $\\Delta h$.',
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1 — Đổi đơn vị & Thể tích hình trụ)',
    statement: 'Một lon nước ngọt hình trụ có bán kính đáy $3\\text{ cm}$ và chiều cao $10\\text{ cm}$. Tính thể tích của lon nước (lấy $\\pi \\approx 3,14$).',
    steps: [
      'Bước 1: Áp dụng công thức thể tích hình trụ: $V = \\pi R^2 h$.',
      'Bước 2: Thay $R = 3\\text{ cm},\\; h = 10\\text{ cm}$: $V = \\pi \\cdot 3^2 \\cdot 10 = 90\\pi$.',
      'Bước 3: Thay $\\pi \\approx 3,14$: $V \\approx 90 \\cdot 3,14 = 282,6\\text{ (cm}^3\\text{)}$ (gần $0,283$ lít).',
    ],
  },
  mistakeCompare: [
    {
      wrong: 'Thùng cao $150\\text{ cm}$, mực nước hạ $40\\text{ cm}$ lại lấy chiều cao cột nước đã dùng là $150 - 40 = 110\\text{ cm}$.',
      right: 'Mực nước tụt bao nhiêu thì chiều cao cột nước đã dùng bằng đúng bấy nhiêu: $h\' = 40\\text{ cm}$.',
    },
    {
      wrong: 'Chia ra $16,59$ xô rồi làm tròn bình thường thành $17$ (hoặc làm tròn xuống $16$ xô).',
      right: 'Hỏi *"cần ít nhất bao nhiêu xô để ĐẦY bể"* thì luôn phải **làm tròn lên** ($17$ xô) dù kết quả là $16,1$ xô!',
    },
    {
      wrong: 'Đề cho đường kính $d = 2\\text{ m}$ nhưng thay thẳng $R = 2$ vào công thức.',
      right: 'Luôn ghi dòng đầu tiên: $R = \\frac{d}{2} = 1\\text{ m}$ trước khi tính diện tích và thể tích.',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Hình trụ & Làm tròn thực tiễn',
    subtitle: 'Tránh bẫy đọc nhầm cột nước, nhầm đường kính và làm tròn ngược ý nghĩa thực tế',
    questions: [
      {
        id: 'so12-q1',
        prompt: 'Một thùng nước hình trụ cao $150\\text{ cm}$. Sau khi dùng một lượng nước, mực nước còn lại **thấp hơn $40\\text{ cm}$** so với ban đầu. Chiều cao cột nước đã dùng bằng bao nhiêu?',
        options: ['$110\\text{ cm}$', '$40\\text{ cm}$', '$150\\text{ cm}$', '$75\\text{ cm}$'],
        correctIndex: 1,
        explanation: 'Mực nước hạ xuống $40\\text{ cm}$ nghĩa là cột nước đã lấy đi có chiều cao đúng bằng $h\' = 40\\text{ cm}$ (không phải $150 - 40 = 110\\text{ cm}$!).',
      },
      {
        id: 'so12-q2',
        prompt: 'Cần đổ đầy bể $150\\text{ lít}$ bằng xô múc mỗi lần $9043,2\\text{ cm}^3$. Chia ra thương $\\approx 16,59$. Hỏi cần múc **ít nhất** bao nhiêu xô?',
        options: ['$16$ xô', '$17$ xô', '$16,5$ xô', '$15$ xô'],
        correctIndex: 1,
        explanation: 'Nếu chỉ múc $16$ xô thì được $144.691,2\\text{ cm}^3 < 150.000\\text{ cm}^3$ (chưa đầy bể). Hỏi *"cần ít nhất bao nhiêu xô"* bắt buộc **làm tròn lên** thành $17$ xô!',
      },
      {
        id: 'so12-q3',
        prompt: 'Đổi thể tích $V = 4,5\\text{ m}^3$ sang đơn vị lít và $\\text{cm}^3$, kết quả đúng là:',
        options: [
          '$450\\text{ lít}$',
          '$4500\\text{ lít}$',
          '$45\\,000\\text{ lít}$',
          '$450\\text{ cm}^3$',
        ],
        correctIndex: 1,
        explanation: 'Vì $1\\text{ m}^3 = 1000\\text{ dm}^3 = 1000\\text{ lít}$, nên $4,5\\text{ m}^3 = 4500\\text{ lít}$.',
      },
    ],
  },
  callouts: [
    {
      type: 'intuition',
      title: 'Hình dung đơn giản trước khi vào công thức',
      content: `- **Diện tích xung quanh hình trụ ($S_{xq} = 2\\pi R h$):** Hãy tưởng tượng bạn bóc nhãn giấy quấn quanh một lon sữa bò hình trụ rồi trải phẳng ra bàn — nó trở thành một **hình chữ nhật** có chiều rộng là chiều cao $h$ của lon, còn chiều dài chính là chu vi đáy tròn $2\\pi R$!
- **Thể tích hình trụ ($V = \\pi R^2 h$):** Giống như xếp chồng nhiều chiếc đĩa tròn diện tích $\\pi R^2$ lên nhau đến độ cao $h$. Khi nước trong thùng tụt xuống $40\\text{ cm}$, phần nước bị mất đi chính là một khối trụ cao đúng $40\\text{ cm}$!`,
    },
    {
      type: 'theorem',
      title: 'Công thức Hình trụ & Quy tắc đổi đơn vị dung tích',
      content: `Với hình trụ có bán kính đáy $R$, chiều cao $h$ (đường sinh $l = h$):
- **Diện tích xung quanh:** $S_{xq} = 2\\pi R h$.
- **Diện tích toàn phần:**
  - Hình trụ kín (có $2$ đáy): $S_{tp} = 2\\pi R h + 2\\pi R^2$.
  - Thùng / xô / bể hở không nắp (chỉ có $1$ đáy): $S = 2\\pi R h + \\pi R^2$.
- **Thể tích:** $V = \\pi R^2 h$.
- **Đổi đơn vị dung tích chuẩn:**
$$1\\text{ lít} = 1\\text{ dm}^3 = 1000\\text{ cm}^3, \\qquad 1\\text{ m}^3 = 1000\\text{ lít} = 10^6\\text{ cm}^3.$$`,
    },
    {
      type: 'warning',
      title: '4 bẫy mất điểm oan ở Câu IV.1 Hình trụ',
      content: `- **Nhầm đường kính $d$ thành bán kính $R$:** Đề cho đường kính phải viết ngay dòng đầu tiên $R = \\frac{d}{2}$.
- **Thay $\\pi \\approx 3,14$ quá sớm:** Trong các phép trừ hoặc chia hai thể tích, giữ nguyên ký hiệu $\\pi$ đến bước cuối cùng rồi mới thay $\\pi \\approx 3,14$ (và nhớ dùng dấu $\\approx$, không dùng dấu "$=$"!).
- **Làm tròn ngược ý nghĩa thực tiễn:** Hỏi *"cần ít nhất bao nhiêu xô/ngày"* phải **làm tròn lên**; hỏi *"chứa được tối đa bao nhiêu hộp"* phải **làm tròn xuống**.
- **Đọc nhầm cột nước đã dùng với cột nước còn lại** (bẫy đề Sở Hà Nội 2025).`,
    },
  ],
  examples: [
    {
      id: 'so12-ex1',
      title: 'Ví dụ 1 (Đề chính thức Sở GD&ĐT Hà Nội năm 2025 – Câu IV.1, 1,0 điểm)',
      statement: `Gia đình bạn Khánh đang sử dụng một thùng đựng nước dạng hình trụ với bán kính đáy bằng $50\\text{ cm}$ và chiều cao bằng $150\\text{ cm}$. Thùng đựng nước được đặt thẳng đứng trên mặt sàn. (Lấy $\\pi \\approx 3,14$ và coi chiều dày của thùng không đáng kể).
a) Tính diện tích xung quanh của thùng đựng nước.
b) Sau một thời gian gia đình bạn Khánh sử dụng nước trong thùng thì mực nước còn lại đã thấp hơn $40\\text{ cm}$ so với mực nước ban đầu. Tính thể tích nước trong thùng mà gia đình bạn Khánh đã sử dụng trong khoảng thời gian đó.`,
      hint: `Ý a: dùng $S_{xq} = 2\\pi R h$. Ý b: phần nước đã sử dụng là hình trụ có bán kính đáy $R = 50\\text{ cm}$ và chiều cao $h' = 40\\text{ cm}$.`,
      solution: `**a) Diện tích xung quanh của thùng đựng nước hình trụ:**
$$S_{xq} = 2\\pi R h = 2\\pi \\cdot 50 \\cdot 150 = 15000\\pi \\approx 15000 \\cdot 3,14 = 47100\\text{ (cm}^2\\text{)}.$$

**b) Thể tích nước gia đình bạn Khánh đã sử dụng:**
Vì mực nước còn lại thấp hơn $40\\text{ cm}$ so với mực nước ban đầu nên phần nước gia đình bạn Khánh đã sử dụng là một khối trụ có bán kính đáy $R = 50\\text{ cm}$ và chiều cao $h' = 40\\text{ cm}$.
Thể tích nước đã sử dụng là:
$$V = \\pi R^2 h' = \\pi \\cdot 50^2 \\cdot 40 = 100000\\pi \\approx 100000 \\cdot 3,14 = 314000\\text{ (cm}^3\\text{)} \\quad (\\text{tức } 314\\text{ lít}).$$`,
      whyBox: [
        {
          step: 'Ý b: Tại sao chiều cao khối nước đã dùng là $40\\text{ cm}$ chứ không phải $150 - 40$?',
          reason: 'Mực nước hạ xuống $40\\text{ cm}$ nghĩa là lớp nước ở trên cùng dày $40\\text{ cm}$ đã được lấy đi. Đừng nhầm với cột nước còn lại ở bên dưới ($110\\text{ cm}$)!',
        },
      ],
    },
    {
      id: 'so12-ex2',
      title: 'Ví dụ 2 (Đề chính thức Sở GD&ĐT Hà Nội năm 2026 – Câu IV.1, 1,0 điểm)',
      statement: `Một xô đựng nước dạng hình trụ có chiều cao bằng $25\\text{ cm}$ và bán kính đáy bằng $12\\text{ cm}$. (Lấy $\\pi \\approx 3,14$ và coi độ dày của xô đựng nước không đáng kể).
a) Tính diện tích xung quanh của xô đựng nước đó.
b) Người ta dùng xô đựng nước trên để múc nước đổ vào một bể có thể tích $150\\text{ lít}$. Mỗi lần người ta chỉ múc lượng nước bằng $80\\%$ thể tích của xô. Lúc đầu bể không có nước, hỏi cần múc ít nhất bao nhiêu xô để đổ đầy bể? (Biết $1\\text{ lít} = 1000\\text{ cm}^3$).`,
      hint: `Đổi $150\\text{ lít} = 150000\\text{ cm}^3$, tính lượng nước mỗi lần múc ($80\\% V_{\\text{xô}}$), chia ra số thập phân rồi biện luận làm tròn lên.`,
      solution: `**a) Diện tích xung quanh của xô đựng nước:**
$$S_{xq} = 2\\pi r h \\approx 2 \\cdot 3,14 \\cdot 12 \\cdot 25 = 1884\\text{ (cm}^2\\text{)}.$$

**b) Số lần múc ít nhất để đổ đầy bể:**
- Thể tích của xô đựng nước là:
$$V_{\\text{xô}} = \\pi r^2 h \\approx 3,14 \\cdot 12^2 \\cdot 25 = 11304\\text{ (cm}^3\\text{)}.$$
- Thể tích nước múc mỗi lần là:
$$V_{\\text{nước}} = 80\\% \\cdot V_{\\text{xô}} \\approx 0,8 \\cdot 11304 = 9043,2\\text{ (cm}^3\\text{)}.$$
- Đổi thể tích bể: $V_{\\text{bể}} = 150\\text{ lít} = 150000\\text{ cm}^3$.
- Xét tỉ số:
$$\\frac{V_{\\text{bể}}}{V_{\\text{nước}}} \\approx \\frac{150000}{9043,2} \\approx 16,59.$$
- Vì số lần múc phải là số nguyên dương và $16$ xô chỉ đổ được $16 \\cdot 9043,2 = 144691,2\\text{ cm}^3 < 150000\\text{ cm}^3$ (chưa đầy bể), nên cần múc **ít nhất $17$ xô** để đổ đầy bể.`,
      whyBox: [
        {
          step: 'Tại sao phải viết câu giải thích $16$ xô chưa đầy bể rồi mới kết luận $17$ xô?',
          reason: 'Barem Sở Hà Nội chấm rất chặt câu lập luận thực tế: chia ra $16,59$ phải giải thích vì số xô nguyên dương và $16$ xô chưa đủ $150\\text{ lít}$ nên mới lấy $17$ xô.',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'so12-bt1',
      title: 'Bài 1 (Sơn bể hình trụ không nắp)',
      source: 'Ôn thi Sở Hà Nội',
      statement: `Một bể nước hình trụ không nắp có đường kính đáy $2\\text{ m}$ và chiều cao $1,5\\text{ m}$. Tính diện tích mặt ngoài cần sơn (gồm mặt xung quanh và đáy ngoài) và dung tích tối đa của bể theo đơn vị lít (lấy $\\pi \\approx 3,14$).`,
      hints: [
        'Gợi ý 1 (Hướng mở): Đổi đường kính $d = 2\\text{ m} \\implies R = 1\\text{ m}$. Bể không nắp chỉ có $1$ đáy.',
        'Gợi ý 2 (Nút thắt): $S = 2\\pi Rh + \\pi R^2$; tính $V = \\pi R^2 h$ theo $\\text{m}^3$ rồi nhân $1000$ để đổi sang lít.',
      ],
      solution: `- Bán kính đáy bể là $R = \\frac{2}{2} = 1\\text{ (m)}$.
- Diện tích cần sơn (xung quanh + 1 đáy):
$$S = 2\\pi R h + \\pi R^2 = 2\\pi \\cdot 1 \\cdot 1,5 + \\pi \\cdot 1^2 = 4\\pi \\approx 12,56\\text{ (m}^2\\text{)}.$$
- Dung tích tối đa của bể: $V = \\pi \\cdot 1^2 \\cdot 1,5 = 1,5\\pi \\approx 4,71\\text{ (m}^3\\text{)} = 4710\\text{ lít}$.`,
    },
    {
      id: 'so12-bt2',
      title: 'Bài 2 (Trục lăn sơn tường)',
      source: 'Ôn thi Sở Hà Nội',
      statement: `Một con lăn sơn tường có dạng hình trụ đường kính $8\\text{ cm}$ và chiều dài $25\\text{ cm}$. Hỏi sau khi lăn trọn $20$ vòng trên tường phẳng, con lăn phủ được diện tích bao nhiêu $\\text{m}^2$ (lấy $\\pi \\approx 3,14$)?`,
      hints: [
        'Gợi ý 1 (Hướng mở): Mỗi vòng lăn phẳng tạo ra một hình chữ nhật có diện tích đúng bằng diện tích xung quanh $S_{xq} = 2\\pi Rh$ của hình trụ.',
        'Gợi ý 2 (Nút thắt): Tính $S_{xq} \\cdot 20$ theo $\\text{cm}^2$ rồi chia $10\\,000$ để đổi sang $\\text{m}^2$.',
      ],
      solution: `- Bán kính con lăn là $R = \\frac{8}{2} = 4\\text{ (cm)}$.
- Diện tích lăn được sau $1$ vòng: $S_{xq} = 2\\pi Rh = 2\\pi \\cdot 4 \\cdot 25 = 200\\pi\\text{ (cm}^2\\text{)}$.
- Sau $20$ vòng: $S = 20 \\cdot 200\\pi = 4000\\pi \\approx 12560\\text{ (cm}^2\\text{)} = 1,256\\text{ (m}^2\\text{)}$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Hình trụ thực tế Sở HN', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Công thức Hình trụ', level: 1, x: 50, y: 140 },
      { id: 'n2', label: 'Đổi đơn vị dung tích', level: 1, x: 270, y: 140 },
      { id: 'n3', label: 'Bẫy thực tiễn', level: 1, x: 500, y: 140 },
      { id: 'n1-1', label: 'Sxq=2πRh | V=πR²h', level: 2, x: 20, y: 260 },
      { id: 'n2-1', label: '1 lít = 1000 cm³; 1 m³ = 1000 lít', level: 2, x: 250, y: 260 },
      { id: 'n3-1', label: 'Ít nhất → làm tròn lên; R = d/2', level: 2, x: 485, y: 260 },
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
