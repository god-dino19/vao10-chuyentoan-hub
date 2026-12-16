export default {
  id: 'so-18',
  title: 'Ứng dụng Tỉ số lượng giác vào bài toán thực tế',
  part: 1,
  subject: 'Toán Sở HN',
  level: 'Nền tảng',
  examWeight: '1.0 – 1.5 điểm (Câu IV.1 / Thực tế Sở HN GDPT 2018)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  labId: 'trig-elevation',
  labPrompt: 'Kéo thanh trượt góc nâng α, góc hạ β và bật cảnh báo bẫy nhầm góc kề tường đứng để thấy cả hai đều đo so với tia nằm ngang.',
  summary30s: {
    targetQuestion: 'Câu IV.1 (Hình học thực tế Sở GD&ĐT Hà Nội GDPT 2018)',
    points: '1,0 – 1,5 điểm',
    coreIdea: 'Cả góc nâng và góc hạ đều đo so với **tia nằm ngang**; giữ nguyên căn/phân số đến bước cuối mới làm tròn và luôn kiểm tra máy tính ở chế độ chữ **D** (Degree).',
  },
  symbolGlossary: [
    {
      symbol: 'Góc nâng vs Góc hạ',
      meaning: '**Góc nâng** là góc từ tia nhìn **nằm ngang** ngước lên đỉnh vật; **góc hạ** là góc từ tia nhìn **nằm ngang** cúi xuống đáy/tàu (cả hai đều đo so với **phương ngang**, KHÔNG đo với tường đứng!).',
      tinyExample: 'Đứng trên đỉnh hải đăng nhìn tàu với góc hạ $30^\\circ$ $\\implies$ góc ở mặt biển (so le trong) cũng bằng $30^\\circ$.',
    },
    {
      symbol: 'Chế độ **D** & Đổi độ–phút ($^\\circ\\;\'$)',
      meaning: 'Trên Casio, màn hình phải hiện chữ **D** (Degree). 1 độ $= 60$ phút ($1^\\circ = 60\'$); làm tròn đến độ thì $\\ge 30\'$ làm tròn lên.',
      tinyExample: '$37{,}65^\\circ = 37^\\circ + 0{,}65 \\cdot 60\' = 37^\\circ 39\' \\approx 38^\\circ$.',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1 — Bóng cột cờ & Góc nâng)',
    statement: 'Khi tia nắng tạo với mặt đất nằm ngang một góc $35^\\circ$, bóng một cây cột trên mặt đất dài $10\\text{ m}$. Tính chiều cao cây cột (làm tròn đến hàng phần mười).',
    steps: [
      'Bước 1: Mô hình hóa thành $\\triangle ABC$ vuông tại chân cột $B$, bóng $BC = 10\\text{ m}$ (cạnh kề), góc nâng $\\widehat{C} = 35^\\circ$.',
      'Bước 2: Chiều cao $AB$ là cạnh đối diện góc $35^\\circ$, dùng $\\tan$: $AB = BC \\cdot \\tan 35^\\circ = 10 \\cdot \\tan 35^\\circ$.',
      'Bước 3: Bấm Casio (chế độ D): $10 \\times \\tan(35) \\approx 7{,}002\\text{ m} \\approx 7{,}0\\text{ m}$.',
    ],
  },
  mistakeCompare: [
    {
      wrong: 'Đo góc hạ $30^\\circ$ kẹp vào **cạnh đứng** của ngọn hải đăng (góc $\\widehat{BAC} = 30^\\circ$).',
      right: 'Kẻ tia nằm ngang $Ax \\parallel BC$: góc hạ là $\\widehat{xAC} = 30^\\circ \\implies$ so le trong $\\widehat{ACB} = 30^\\circ$.',
    },
    {
      wrong: 'Làm tròn giữa chừng: $\\tan 30^\\circ \\approx 0{,}58$ rồi lấy $65 : 0{,}58 = 112{,}07\\text{ m}$ (lệch đáp số!).',
      right: 'Giữ nguyên biểu thức chính xác $BC = \\frac{65}{\\tan 30^\\circ} = 65\\sqrt{3} \\approx 112{,}58\\text{ m} \\approx 113\\text{ m}$.',
    },
    {
      wrong: 'Quên cộng chiều cao mắt người quan sát (ví dụ $1{,}5\\text{ m}$) khi tính chiều cao tòa nhà.',
      right: 'Kiểm tra kỹ đề có câu *"mắt cách mặt đất..."* hay không; nếu có thì cộng thêm vào kết quả cuối.',
    },
  ],
  callouts: [
    {
      type: 'intuition',
      title: '1. Trực giác cốt lõi',
      content:
        'Mọi vật thể đứng thẳng tạo với mặt đất nằm ngang (hoặc tia nhìn nằm ngang) một tam giác vuông, trong đó tỉ số lượng giác đóng vai trò "cây cầu" biến góc đo bằng thước ngắm thành độ cao hoặc khoảng cách mà không cần trèo lên đo trực tiếp. Nếu có hai điểm ngắm thẳng hàng hoặc nhìn cả ngọn lẫn gốc vật thể, ta chỉ việc tách hoặc ghép hai tam giác vuông chung một cạnh góc vuông rồi cộng hoặc trừ hai đoạn vừa tính.',
    },
    {
      type: 'theorem',
      title: '2. Công thức & Từ khóa bắt buộc ghi',
      content:
        'Trong $\\triangle ABC$ vuông tại $A$ với góc nhọn $\\alpha = \\widehat{B}$:\n' +
        '- $\\sin\\alpha = \\frac{\\text{đối}}{\\text{huyền}}$, $\\cos\\alpha = \\frac{\\text{kề}}{\\text{huyền}}$, $\\tan\\alpha = \\frac{\\text{đối}}{\\text{kề}}$, $\\cot\\alpha = \\frac{\\text{kề}}{\\text{đối}}$.\n' +
        '- Hệ thức cạnh và góc: $b = a\\sin B = a\\cos C$ và $b = c\\tan B = c\\cot C$.\n\n' +
        '**Từ khóa bắt buộc ghi theo barem:**\n' +
        '- *"Mô hình hóa bài toán bằng $\\triangle ABC$ vuông tại $A$..."* (nêu rõ cạnh nào là chiều cao vật, cạnh nào là phương ngang).\n' +
        '- Với **góc hạ**: *"Vì phương nằm ngang song song với mặt đất (mặt biển) nên góc tạo bởi tia nhìn và mặt đất bằng góc hạ $\\alpha$ (hai góc so le trong)."*\n' +
        '- *"Xét $\\triangle ABC$ vuông tại $A$, ta có..."* trước khi áp dụng $\\sin, \\cos, \\tan$ hoặc định lí Pythagore.',
    },
    {
      type: 'mindset',
      title: '3. Dấu hiệu nhận diện & Mẹo giải nhanh',
      content:
        '- **Dấu hiệu:** Cụm từ *"góc nâng"*, *"góc hạ"*, *"tia nắng tạo với mặt đất"*, *"bóng đổ"*, *"thang tựa tường"*, *"tàu/máy bay cách chân hải đăng"*.\n' +
        '- **Nhìn cả đỉnh lẫn gốc từ mắt $M$:** Kẻ tia ngang $MH \\perp AB$ tách thành hai tam giác vuông chung cạnh $MH = d$, thu ngay công thức chiều cao $AB = d(\\tan\\alpha + \\tan\\beta)$.\n' +
        '- **Hai điểm $C, D$ thẳng hàng với chân tháp $H$** ($D$ gần hơn, góc $\\beta > \\alpha$): Dùng ngay $CD = CH - DH = h(\\cot\\alpha - \\cot\\beta)$.\n' +
        '- **Bóng đổ:** Góc tia nắng hợp với mặt đất nằm ngay tại đầu bóng (đối diện chiều cao vật), dùng trực tiếp $h = \\text{bóng} \\cdot \\tan\\alpha$.',
    },
    {
      type: 'warning',
      title: '4. Bẫy mất điểm oan phòng thi',
      content:
        '- **Đặt nhầm góc hạ & quên cộng chiều cao mắt:** Góc hạ là góc giữa tia nhìn và **phương ngang** (không phải góc kề cạnh thẳng đứng tại đỉnh tháp). Nếu đề cho *"mắt cách mặt đất $1{,}5\\text{ m}$"*, nhớ cộng thêm $1{,}5\\text{ m}$ vào kết quả cuối.\n' +
        '- **Sai chế độ góc Casio & đổi độ–phút:** Luôn kiểm tra chữ **D** (Degree) trên màn hình. Trên Casio fx-880BTG, bấm `SHIFT` rồi phím `° \' "` để đổi sang độ–phút–giây; làm tròn đến độ thì $\\ge 30\'$ làm tròn lên $1^\\circ$.\n' +
        '- **Làm tròn giữa chừng & lệch đơn vị:** Giữ nguyên căn thức/phân số ở bước trung gian, chỉ làm tròn ở đáp số cuối; đổi đồng nhất đơn vị (km $\\to$ m) trước khi tính.',
    },
  ],
  examples: [
    {
      id: 'so18-ex1',
      title: 'Ví dụ 1 (Đề kiểm tra giữa kì I Toán 9 – THCS Lê Quý Đôn, Cầu Giấy, Hà Nội)',
      statement:
        'Từ đỉnh ngọn hải đăng cao $65\\text{ m}$, người quan sát nhìn thấy một chiếc tàu ở xa với góc hạ $30^\\circ$. Hỏi khoảng cách từ tàu đến chân hải đăng là bao nhiêu (làm tròn đến mét)?',
      hint: 'Kẻ tia nằm ngang $Ax$ qua đỉnh hải đăng $A$; góc giữa tia nhìn $AC$ và mặt biển bằng góc hạ $\\widehat{xAC} = 30^\\circ$ do so le trong.',
      solution:
        'Mô hình hóa: Gọi $A$ là vị trí người quan sát trên đỉnh hải đăng, $B$ là chân hải đăng ($AB = 65\\text{ m}$), $C$ là vị trí chiếc tàu trên mặt biển, tia $Ax$ là phương nằm ngang qua $A$ sao cho $Ax \\parallel BC$ và $AB \\perp BC$. Khi đó góc hạ là $\\widehat{xAC} = 30^\\circ$.\n\n' +
        'Vì $Ax \\parallel BC$ nên $\\widehat{ACB} = \\widehat{xAC} = 30^\\circ$ (hai góc so le trong).\n\n' +
        'Xét $\\triangle ABC$ vuông tại $B$, ta có:\n' +
        '$$\\tan\\widehat{ACB} = \\frac{AB}{BC} \\implies BC = \\frac{AB}{\\tan 30^\\circ} = \\frac{65}{\\frac{1}{\\sqrt{3}}} = 65\\sqrt{3} \\approx 112{,}58\\text{ (m)}.$$\n' +
        'Làm tròn đến mét: $BC \\approx 113\\text{ m}$.\n\n' +
        '**Kết luận:** Khoảng cách từ chiếc tàu đến chân hải đăng xấp xỉ $113\\text{ m}$.',
      whyBox: [
        {
          step: 'Tại sao phải kẻ thêm tia nằm ngang $Ax$?',
          reason: 'Góc hạ được đo giữa tia nhìn $AC$ và **tia nằm ngang $Ax$** (không phải thành đứng $AB$ của hải đăng). Nhờ $Ax \\parallel BC$, ta suy ra ngay $\\widehat{ACB} = \\widehat{xAC} = 30^\\circ$ theo tính chất so le trong.',
        },
        {
          step: 'Kiểm tra nhanh trên Casio',
          reason: 'Nhìn góc trên màn hình phải là chữ `D` (nếu là `R` hay `G` phải đổi ngay về `D`: fx-580VN X bấm `SHIFT MENU 2 1`, fx-880BTG vào `SETTINGS -> Angle Unit -> Degree`).',
        },
      ],
    },
    {
      id: 'so18-ex2',
      title: 'Ví dụ 2 (Khảo sát chất lượng Toán 9 Hà Nội 2025–2026)',
      statement:
        'Một chiếc thang dài $4\\text{ m}$ đặt tựa vào bức tường thẳng đứng, biết chân thang cách chân tường $1{,}5\\text{ m}$. Tính góc $\\alpha$ tạo bởi thang và mặt đất (làm tròn đến độ) và khoảng cách từ đầu thang chạm tường đến mặt đất (làm tròn đến chữ số thập phân thứ hai).',
      hint: 'Tam giác tạo bởi tường, mặt đất và thang vuông tại chân tường $H$; dùng $\\cos\\alpha = \\frac{\\text{kề}}{\\text{huyền}}$ và định lí Pythagore.',
      solution:
        'Mô hình hóa: Gọi đoạn thang là $AB = 4\\text{ m}$, đầu thang chạm tường là $A$, chân tường là $H$, chân thang trên mặt đất là $B$ ($HB = 1{,}5\\text{ m}$). Vì tường vuông góc với mặt đất nên $\\triangle AHB$ vuông tại $H$ và góc giữa thang với mặt đất là $\\alpha = \\widehat{ABH}$.\n\n' +
        'Xét $\\triangle AHB$ vuông tại $H$, ta có:\n' +
        '$$\\cos\\alpha = \\frac{HB}{AB} = \\frac{1{,}5}{4} = 0{,}375.$$\n' +
        'Bấm máy tính (chế độ góc D): $\\alpha \\approx 67{,}98^\\circ$ (tức $67^\\circ 59\'$). Làm tròn đến độ được $\\alpha \\approx 68^\\circ$.\n\n' +
        'Áp dụng định lí Pythagore trong $\\triangle AHB$ vuông tại $H$:\n' +
        '$$AH = \\sqrt{AB^2 - HB^2} = \\sqrt{4^2 - 1{,}5^2} = \\sqrt{13{,}75} \\approx 3{,}71\\text{ (m)}.$$\n' +
        '**Kết luận:** Góc tạo bởi thang và mặt đất khoảng $68^\\circ$; đầu thang cách mặt đất khoảng $3{,}71\\text{ m}$.',
      whyBox: [
        {
          step: 'Tại sao dùng $\\cos\\alpha$ mà không dùng $\\sin\\alpha$?',
          reason: 'Góc $\\alpha = \\widehat{ABH}$ kề với cạnh $HB = 1{,}5\\text{ m}$ và có cạnh huyền là chiếc thang $AB = 4\\text{ m}$. Có **kề** và **huyền** $\\implies$ dùng ngay $\\cos\\alpha = \\frac{\\text{kề}}{\\text{huyền}}$.',
        },
        {
          step: 'Quy tắc đổi độ–phút & làm tròn chuẩn',
          reason: 'Bấm `SHIFT cos(0.375) =` rồi bấm phím `° ′ ″` ra `67°58′32″`. Vì $59\' \\ge 30\'$ nên làm tròn lên $68^\\circ$.',
        },
      ],
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Tỉ số lượng giác thực tế',
    subtitle: 'Kiểm tra nhận diện cạnh đối/kề, góc hạ và quy tắc đổi độ–phút',
    questions: [
      {
        id: 'so18-q1',
        prompt: 'Khi tia nắng tạo với mặt đất một góc $60^\\circ$, bóng một cột điện trên mặt đất dài $6\\text{ m}$. Chiều cao cột điện là:',
        options: ['$3\\text{ m}$', '$6\\sqrt{3}\\text{ m}$', '$2\\sqrt{3}\\text{ m}$', '$12\\text{ m}$'],
        correctIndex: 1,
        explanation: 'Cạnh cao cột điện đối diện góc $60^\\circ$, bóng là cạnh kề nên $h = 6\\cdot\\tan 60^\\circ = 6\\sqrt{3}\\text{ m}$.',
      },
      {
        id: 'so18-q2',
        prompt: 'Từ ban công cao $15\\text{ m}$ nhìn xuống một chiếc xe ở xa với góc hạ $\\alpha$ thỏa mãn $\\tan\\alpha = \\frac{3}{4}$. Khoảng cách từ chân tòa nhà đến chiếc xe là:',
        options: ['$20\\text{ m}$', '$11{,}25\\text{ m}$', '$12\\text{ m}$', '$25\\text{ m}$'],
        correctIndex: 0,
        explanation: 'Góc tại xe bằng góc hạ $\\alpha$ (so le trong), nên $d = \\frac{15}{\\tan\\alpha} = \\frac{15}{3/4} = 20\\text{ m}$.',
      },
      {
        id: 'so18-q3',
        prompt: 'Máy tính hiển thị kết quả góc nâng là $37{,}65^\\circ$. Khi đổi chính xác sang độ – phút và làm tròn góc này đến độ, cặp kết quả đúng là:',
        options: ["$37^\\circ 39'$ và $37^\\circ$", "$37^\\circ 39'$ và $38^\\circ$", "$37^\\circ 65'$ và $38^\\circ$", "$37^\\circ 40'$ và $38^\\circ$"],
        correctIndex: 1,
        explanation: "Lấy phần thập phân $0{,}65 \\times 60 = 39'$ nên góc là $37^\\circ 39'$; vì $39' \\ge 30'$ nên làm tròn đến độ thành $38^\\circ$.",
      },
    ],
  },
  exercises: [
    {
      id: 'so18-bt1',
      title: 'Bài 1 (Góc nâng & Chiều cao mắt)',
      source: 'Ôn thi Sở Hà Nội GDPT 2018',
      statement: `Một bạn học sinh có tầm mắt cao $1{,}5\\text{ m}$ so với mặt đất, đứng cách chân một cột cờ $20\\text{ m}$ và nhìn lên đỉnh cột cờ với góc nâng $32^\\circ$. Tính chiều cao của cột cờ (làm tròn đến chữ số thập phân thứ nhất).`,
      hints: [
        'Gợi ý 1 (Hướng mở): Vẽ tia nằm ngang từ mắt học sinh đến cột cờ, tạo thành tam giác vuông có cạnh kề $20\\text{ m}$ và góc đối diện phần thân trên là $32^\\circ$.',
        'Gợi ý 2 (Nút thắt): Chiều cao phần trên mắt là $20 \\cdot \\tan 32^\\circ$; đừng quên cộng thêm chiều cao tầm mắt $1{,}5\\text{ m}$!',
      ],
      solution: `- Gọi chiều cao phần cột cờ tính từ tầm mắt trở lên là $h_1$. Xét tam giác vuông tạo bởi tia nằm ngang từ mắt ($20\\text{ m}$) và tia nhìn đỉnh cột cờ:
$$h_1 = 20 \\cdot \\tan 32^\\circ \\approx 12{,}497\\text{ (m)}.$$
- Chiều cao thực tế của cột cờ là:
$$h = h_1 + 1{,}5 \\approx 12{,}497 + 1{,}5 = 13{,}997 \\approx 14{,}0\\text{ (m)}.$$`,
    },
    {
      id: 'so18-bt2',
      title: 'Bài 2 (Hai điểm ngắm thẳng hàng)',
      source: 'Ôn thi Sở Hà Nội GDPT 2018',
      statement: `Từ hai điểm $C$ và $D$ thẳng hàng với chân tháp $H$ (cùng nằm về một phía so với $H$, $D$ nằm giữa $C$ và $H$), người ta đo được góc nâng lên đỉnh tháp $A$ lần lượt là $30^\\circ$ tại $C$ và $45^\\circ$ tại $D$. Biết khoảng cách $CD = 20\\text{ m}$, tính chiều cao $AH$ của tháp (làm tròn đến mét).`,
      hints: [
        'Gợi ý 1 (Hướng mở): Gọi chiều cao tháp là $AH = h$ (m; $h > 0$). Trong $\\triangle AHD$ vuông tại $H$ có $\\widehat{D} = 45^\\circ \\implies DH = h$.',
        'Gợi ý 2 (Nút thắt): Trong $\\triangle AHC$ vuông tại $H$ có $CH = h\\cot 30^\\circ = h\\sqrt{3}$. Thay vào $CH - DH = CD = 20$.',
      ],
      solution: `- Gọi chiều cao tháp là $AH = h$ (m; $h > 0$).
- Vì $\\triangle AHD$ vuông tại $H$ có $\\widehat{ADH} = 45^\\circ$ nên $DH = AH = h$.
- Trong $\\triangle AHC$ vuông tại $H$ có $\\widehat{ACH} = 30^\\circ$ nên $CH = \\frac{AH}{\\tan 30^\\circ} = h\\sqrt{3}$.
- Theo đề bài: $CH - DH = CD \\iff h(\\sqrt{3} - 1) = 20 \\implies h = \\frac{20}{\\sqrt{3} - 1} = 10(\\sqrt{3} + 1) \\approx 27{,}32 \\approx 27\\text{ (m)}$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Tỉ số lượng giác thực tế', level: 0, x: 340, y: 20 },
      { id: 'n1', label: 'Mô hình tam giác vuông', level: 1, x: 100, y: 140 },
      { id: 'n2', label: 'Góc nâng & Góc hạ', level: 1, x: 340, y: 140 },
      { id: 'n3', label: 'Bẫy Casio & Làm tròn', level: 1, x: 580, y: 140 },
      { id: 'n1-1', label: 'sin / cos / tan / cot & Pythagore', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: 'So le trong với phương ngang', level: 2, x: 280, y: 260 },
      { id: 'n2-2', label: 'Cộng thêm chiều cao mắt nếu có', level: 2, x: 420, y: 260 },
      { id: 'n3-1', label: 'Chế độ D & phím ° \' "', level: 2, x: 580, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'root', target: 'n3' },
      { id: 'e4', source: 'n1', target: 'n1-1' },
      { id: 'e5', source: 'n2', target: 'n2-1' },
      { id: 'e6', source: 'n2', target: 'n2-2' },
      { id: 'e7', source: 'n3', target: 'n3-1' },
    ],
  },
};
