export default {
  id: 'so-20',
  title: 'Lập PT/HPT thực tế nâng cao (2 năm %, Hàng ghế, Đuổi kịp)',
  part: 2,
  subject: 'Toán Sở HN',
  level: 'Nâng cao',
  examWeight: '1.5 điểm (Câu III.1 Sở HN GDPT 2018)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  callouts: [
    {
      type: 'intuition',
      title: '1. Trực giác cốt lõi',
      content:
        'Dù đề bài thay đổi bối cảnh thành tăng trưởng dân số 2 năm, xếp thêm hàng ghế hay hai xe đuổi kịp nhau trên đường, bản chất vẫn là chuyển dữ kiện lời văn thành phương trình đẳng thức theo quy tắc cố định: lãi kép $A(1 \\pm x)^2$, tích số hàng – số ghế $xy = S$, hoặc quãng đường bằng nhau $v_1 t_1 = v_2 t_2$. Chỉ cần chọn đúng cặp ẩn gốc và viết chặt điều kiện nguyên/dương ngay từ dòng đầu tiên, hệ phương trình sẽ tự triệt tiêu gọn ghẽ.',
    },
    {
      type: 'theorem',
      title: '2. Công thức & Từ khóa bắt buộc ghi',
      content:
        '- **Phần trăm tăng/giảm qua 2 năm:** Tăng $x\\%$ mỗi năm: $A\\left(1 + \\frac{x}{100}\\right)^2 = B$ ($x > 0$); Giảm $x\\%$ mỗi năm: $A\\left(1 - \\frac{x}{100}\\right)^2 = B$ ($0 < x < 100$).\n' +
        '- **Chia đều / Thêm bớt người – xe – hàng ghế:** Tổng ban đầu $x\\cdot y = S$; biến đổi $(x \\pm a)(y \\pm b) = S \\pm c$. Điều kiện $x, y \\in \\mathbb{N}^*$; nếu bớt $a$ hàng/xe phải có $x > a$.\n' +
        '- **Chuyển động gặp nhau / Đuổi kịp:** Ngược chiều gặp nhau: $v_1 t_1 + v_2 t_2 = S_{AB}$. Cùng chiều đuổi kịp (cùng điểm): $v_1 t_1 = v_2 t_2$ ($v_2 > v_1$; nếu cách nhau $d$ ban đầu thì $v_2 t - v_1 t = d$).\n\n' +
        '**Từ khóa bắt buộc ghi:** *"Gọi ... là ... (đơn vị: ..., điều kiện: ...)"* đủ cả đơn vị lẫn tập điều kiện ($\\mathbb{N}^*$ hay $> 0$); diễn giải rõ đại lượng sau biến động; trước kết luận ghi *"So sánh với điều kiện ta thấy ... thỏa mãn, ... loại"*.',
    },
    {
      type: 'mindset',
      title: '3. Dấu hiệu nhận diện & Mẹo giải nhanh',
      content:
        '- **Tăng/giảm 2 năm:** Thấy *"tăng đều hằng năm với cùng một tỉ lệ"*, đừng vội khai triển hằng đẳng thức nếu $\\frac{B}{A}$ rút gọn thành số chính phương — lấy căn bậc hai hai vế (vì $1 + \\frac{x}{100} > 0$) là ra ngay $x$.\n' +
        '- **Thêm bớt hàng ghế / xe:** Đặt $x$ là số hàng và $y$ là số ghế mỗi hàng, nhân phá ngoặc $(x \\pm a)(y \\pm b) = xy \\pm c$ rồi gạch bỏ ngay $xy$ ở hai vế để thu về phương trình bậc nhất $\\pm bx \\pm ay + ab = \\pm c$.\n' +
        '- **Đuổi kịp:** Vẽ nhanh đoạn thẳng đánh dấu giờ xuất phát; nếu xe trước đi sớm hơn xe sau $\\Delta t$ giờ rồi xe sau đi $t$ giờ mới đuổi kịp, lập tức ghi $t_{\\text{trước}} = t + \\Delta t$.',
    },
    {
      type: 'warning',
      title: '4. Bẫy mất điểm oan phòng thi',
      content:
        '- **Bẫy "lãi đơn" thay cho "lãi kép":** Viết $A\\left(1 + \\frac{2x}{100}\\right) = B$ là sai hoàn toàn; mức tăng năm thứ hai phải nhân trên giá trị sau năm thứ nhất.\n' +
        '- **Thiếu điều kiện $\\mathbb{N}^*$ và điều kiện bị bớt:** Quên $x, y \\in \\mathbb{N}^*$ hoặc quên $x > a$ khi *"bớt đi $a$ hàng/xe"* sẽ không loại được nghiệm thập phân hoặc nghiệm không thực tế.\n' +
        '- **Nhầm thời gian di chuyển với "mấy giờ gặp nhau":** Giải ra $t = 2$ giờ mà quên cộng vào giờ xuất phát của xe đi sau; đồng thời đổi chuẩn phút sang giờ ($1\\text{ giờ }30\\text{ phút} = 1{,}5\\text{ giờ}$, $45\\text{ phút} = 0{,}75\\text{ giờ}$).',
    },
  ],
  examples: [
    {
      id: 'so20-ex1',
      title: 'Ví dụ 1 (Dạng thêm bớt hàng ghế – chuẩn hóa trên nền Đề khảo sát lần 9 THCS Đống Đa, Hà Nội)',
      statement:
        'Lúc đầu trong phòng họp có $520$ ghế được xếp thành các hàng đều nhau và số hàng ghế nhiều hơn số ghế mỗi hàng. Nếu kê thêm $1$ hàng và mỗi hàng kê thêm $2$ ghế thì tổng số ghế trong phòng họp đó tăng thêm $74$ ghế so với ban đầu. Tính số hàng ghế và số ghế mỗi hàng lúc ban đầu.',
      hint: 'Đặt số hàng là $x$ và số ghế mỗi hàng là $y$ ($x, y \\in \\mathbb{N}^*$, $x > y$). Khai triển $(x+1)(y+2) = xy + 74$ để khử $xy$.',
      solution:
        'Gọi số hàng ghế lúc ban đầu trong phòng họp là $x$ (hàng, $x \\in \\mathbb{N}^*$) và số ghế ở mỗi hàng lúc ban đầu là $y$ (ghế, $y \\in \\mathbb{N}^*$, $x > y$).\n\n' +
        'Vì tổng số ghế ban đầu là $520$ ghế nên ta có phương trình:\n' +
        '$$xy = 520 \\quad (1)$$\n' +
        'Nếu kê thêm $1$ hàng thì số hàng là $x + 1$ (hàng); mỗi hàng kê thêm $2$ ghế thì mỗi hàng có $y + 2$ (ghế). Tổng số ghế mới tăng thêm $74$ ghế so với ban đầu nên:\n' +
        '$$(x + 1)(y + 2) = xy + 74 \\iff xy + 2x + y + 2 = xy + 74 \\iff 2x + y = 72 \\quad (2)$$\n' +
        'Từ (2) rút $y = 72 - 2x$, thế vào (1):\n' +
        '$$x(72 - 2x) = 520 \\iff 2x^2 - 72x + 520 = 0 \\iff x^2 - 36x + 260 = 0.$$\n' +
        'Tính $\\Delta\' = (-18)^2 - 1 \\cdot 260 = 324 - 260 = 64 > 0$, $\\sqrt{\\Delta\'} = 8$.\n\n' +
        'Phương trình có hai nghiệm phân biệt: $x_1 = 18 + 8 = 26$ (suy ra $y_1 = 20$, thỏa mãn $x > y$) và $x_2 = 18 - 8 = 10$ (suy ra $y_2 = 52$, loại vì $x > y$).\n\n' +
        '**Kết luận:** Lúc ban đầu phòng họp có $26$ hàng ghế, mỗi hàng có $20$ ghế.',
    },
    {
      id: 'so20-ex2',
      title: 'Ví dụ 2 (Dạng chuyển động đuổi kịp – chuẩn hóa trên nền Đề khảo sát THCS & THPT Newton, Hà Nội)',
      statement:
        'Lúc $7$ giờ sáng, một xe máy xuất phát từ bến xe Mỹ Đình đến bến xe Sơn La. Sau đó $1$ giờ, một ô tô cũng xuất phát từ bến xe Mỹ Đình đến bến xe Sơn La trên cùng một tuyến đường với xe máy. Biết ô tô đi được $4$ giờ thì đuổi kịp xe máy và vận tốc ô tô lớn hơn vận tốc xe máy là $12\\text{ km/h}$. Tính vận tốc của xe máy và vận tốc của ô tô.',
      hint: 'Thời gian xe máy đã đi đến lúc bị đuổi kịp là $4 + 1 = 5$ giờ; cho hai quãng đường bằng nhau $5x = 4y$.',
      solution:
        'Gọi vận tốc của xe máy là $x$ (km/h, $x > 0$) và vận tốc của ô tô là $y$ (km/h, $y > x > 0$).\n\n' +
        'Ô tô xuất phát sau xe máy $1$ giờ và đi được $4$ giờ thì đuổi kịp, nên thời gian xe máy đã đi đến lúc gặp nhau là $4 + 1 = 5$ (giờ), còn thời gian ô tô đi là $4$ (giờ).\n\n' +
        'Vì hai xe xuất phát cùng một điểm và đuổi kịp nhau nên quãng đường đi được của hai xe bằng nhau:\n' +
        '$$5x = 4y \\quad (1)$$\n' +
        'Theo giả thiết vận tốc ô tô lớn hơn vận tốc xe máy $12\\text{ km/h}$, ta có phương trình:\n' +
        '$$y - x = 12 \\quad (2)$$\n' +
        'Từ (2) suy ra $y = x + 12$, thế vào (1):\n' +
        '$$5x = 4(x + 12) \\iff 5x = 4x + 48 \\iff x = 48 \\text{ (thỏa mãn } x > 0\\text{)}.$$\n' +
        'Thay vào (2) được $y = 48 + 12 = 60$ (thỏa mãn $y > x > 0$).\n\n' +
        '**Kết luận:** Vận tốc xe máy là $48\\text{ km/h}$, vận tốc ô tô là $60\\text{ km/h}$ (hai xe gặp nhau lúc $7 + 1 + 4 = 12$ giờ trưa).',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Tăng trưởng 2 năm, Hàng ghế & Đuổi kịp',
    subtitle: 'Kiểm tra công thức lãi kép, khử tích xy và tính giờ gặp nhau',
    questions: [
      {
        id: 'so20-q1',
        prompt: 'Sản lượng nông sản của một hợp tác xã tăng đều qua 2 năm với tỉ lệ $x\\%$ mỗi năm, từ $100$ tấn lên $121$ tấn. Giá trị của $x$ bằng:',
        options: ['$10{,}5$', '$10$', '$21$', '$11$'],
        correctIndex: 1,
        explanation: '$100\\left(1 + \\frac{x}{100}\\right)^2 = 121 \\implies \\left(1 + \\frac{x}{100}\\right)^2 = 1{,}21 \\implies 1 + \\frac{x}{100} = 1{,}1 \\implies x = 10$.',
      },
      {
        id: 'so20-q2',
        prompt: 'Một hội trường có $x$ hàng ghế, mỗi hàng có $y$ ghế. Nếu bớt đi $2$ hàng ghế và mỗi hàng còn lại xếp thêm $3$ ghế thì tổng số ghế không đổi. Phương trình đúng biểu diễn quan hệ này là:',
        options: ['$3x - 2y = 6$', '$3x + 2y = 6$', '$2x - 3y = 6$', '$3x - 2y = -6$'],
        correctIndex: 0,
        explanation: 'Từ $(x - 2)(y + 3) = xy \\iff xy + 3x - 2y - 6 = xy \\iff 3x - 2y = 6$.',
      },
      {
        id: 'so20-q3',
        prompt: 'Lúc 6 giờ 30 phút sáng, xe tải đi từ A với vận tốc $40\\text{ km/h}$. Lúc 7 giờ 15 phút sáng, ô tô con đuổi theo từ A với vận tốc $55\\text{ km/h}$. Thời điểm ô tô con đuổi kịp xe tải là:',
        options: ['2 giờ', '8 giờ 30 phút', '9 giờ 15 phút', '9 giờ 45 phút'],
        correctIndex: 2,
        explanation: 'Xe tải đi trước $45\\text{ phút} = 0{,}75\\text{ giờ}$ nên cách $40 \\cdot 0{,}75 = 30\\text{ km}$. Thời gian đuổi kịp là $\\frac{30}{55 - 40} = 2\\text{ giờ}$; cộng vào 7 giờ 15 phút được 9 giờ 15 phút.',
      },
    ],
  },
  mindMap: {
    nodes: [
      { id: 'root', label: 'Lập PT/HPT thực tế nâng cao', level: 0, x: 330, y: 20 },
      { id: 'n1', label: 'Tăng / Giảm % 2 năm', level: 1, x: 80, y: 140 },
      { id: 'n2', label: 'Hàng ghế / Xe / Người', level: 1, x: 330, y: 140 },
      { id: 'n3', label: 'Gặp nhau / Đuổi kịp', level: 1, x: 580, y: 140 },
      { id: 'n1-1', label: 'A(1 ± x/100)² = B (Lãi kép)', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: 'xy = S; khử xy khi phá ngoặc', level: 2, x: 320, y: 260 },
      { id: 'n3-1', label: 'v₁t₁ = v₂t₂; cộng giờ xuất phát', level: 2, x: 580, y: 260 },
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
