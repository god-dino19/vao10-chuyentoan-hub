export default {
  id: 'so-18',
  title: 'Ứng dụng Tỉ số lượng giác vào bài toán thực tế',
  part: 2,
  subject: 'Toán Sở HN',
  level: 'Nền tảng',
  examWeight: '1.0 – 1.5 điểm (Câu IV.1 / Thực tế Sở HN GDPT 2018)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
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
