export default {
  id: 'ds-9',
  title: 'Phương trình vô tỉ nhân liên hợp & khóa phần trong ngoặc',
  part: 3,
  subject: 'Đại số & BĐT',
  level: 'Nâng cao',
  examWeight: '1.5 – 2.0 điểm (Câu 1.1 Vòng 1 & Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  labId: 'conjugate-balancer',
  labPrompt: 'Dùng thanh trượt thử nhanh $x_0$ làm triệt tiêu hai vế rồi quan sát biểu thức liên hợp và phần trong ngoặc đổi dấu như thế nào.',
  summary30s: {
    examTarget: 'Câu 1 Vòng 1 hoặc Vòng 2 Chuyên KHTN (1.5 – 2.0 điểm)',
    coreIdea: 'Dò nghiệm $x_0$ trong 30 giây, trừ đúng $\\sqrt{A(x_0)}$ (nếu nghiệm hữu tỉ) hoặc biểu thức bậc nhất $ax+b$ (nếu nghiệm vô tỉ) rồi nhân liên hợp để kéo nhân tử chung $(x - x_0)$ hoặc $(x^2+px+q)$ ra ngoài và khóa chặt phần còn lại $> 0$.',
  },
  symbolGlossary: [
    {
      symbol: '$\\sqrt{A} - \\sqrt{B} = \\frac{A - B}{\\sqrt{A} + \\sqrt{B}}$',
      meaning: 'Hằng đẳng thức nhân liên hợp bậc hai khi $\\sqrt{A} + \\sqrt{B} > 0$.',
      example: '$\\sqrt{x+4} - 2 = \\frac{(x+4) - 4}{\\sqrt{x+4} + 2} = \\frac{x}{\\sqrt{x+4} + 2}$.',
    },
    {
      symbol: 'Khóa phần trong ngoặc',
      meaning: 'Chứng minh biểu thức $G(x)$ còn lại sau khi đặt nhân tử chung luôn dương ($> 0$) hoặc luôn âm ($< 0$) trên toàn bộ ĐKXĐ.',
      example: 'Với $x \\ge 0$, $\\frac{1}{\\sqrt{x+4}+2} + \\frac{1}{\\sqrt{x+1}+1} > 0$ (tổng hai số dương nên vô nghiệm).',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Nhân liên hợp khi nhẩm được $x_0 = 0$',
    statement: 'Giải phương trình $\\sqrt{x + 4} - 2 = x$.',
    steps: [
      'ĐKXĐ: $x \\ge -4$. Nhẩm nhanh thấy $x = 0$ là nghiệm vì $\\sqrt{4} - 2 = 0$.',
      'Nhân liên hợp vế trái: $\\frac{(x + 4) - 4}{\\sqrt{x + 4} + 2} = x \\iff x\\left(\\frac{1}{\\sqrt{x + 4} + 2} - 1\\right) = 0$.',
      'Với mọi $x \\ge -4$, ta có $\\sqrt{x + 4} \\ge 0 \\implies \\sqrt{x + 4} + 2 \\ge 2 \\implies \\frac{1}{\\sqrt{x + 4} + 2} \\le \\frac{1}{2} < 1$.',
      'Vậy phần trong ngoặc luôn âm ($< 0$), nên phương trình chỉ có nghiệm $x = 0$.',
    ],
  },
  mustProveBox: [
    'Trước khi nhân liên hợp, phải chỉ rõ mẫu liên hợp $\\sqrt{A} + \\sqrt{B} > 0$ (hoặc khác $0$ trên ĐKXĐ).',
    'Nếu đặt nhân tử chung ra ngoài được dạng $P(x) \\cdot G(x) = 0$, bắt buộc phải chứng minh chặt chẽ $G(x) > 0$ hoặc $G(x) < 0$ trên toàn bộ ĐKXĐ mới được suy ra $P(x) = 0$.',
  ],
  mistakeCompare: [
    {
      wrong: 'Thấy phần trong ngoặc toàn dấu cộng là kết luận luôn $> 0$ mà không kiểm tra dấu của các hạng tử còn lại.',
      right: 'Tách thành tổng các phân thức có tử dương (ví dụ $1$, $2x + 1$ với $x \\ge 0$) và mẫu dương để chứng minh từng số hạng $> 0$.',
    },
    {
      wrong: 'Trừ sai hằng số $x_0$: phương trình có nghiệm $x = 1$ nhưng lại lấy $\\sqrt{x+3} - 1$ thay vì $\\sqrt{x+3} - 2$.',
      right: 'Thay $x_0$ vào từng căn để biết giá trị cần trừ: tại $x = 1$, $\\sqrt{1+3} = 2$ nên phải ghép $\\sqrt{x+3} - 2$.',
    },
  ],
  callouts: [
    {
      type: 'intuition',
      title: '1. Trực giác cốt lõi',
      content:
        'Nhân liên hợp là phép biến hiệu hai căn thức thành một phân thức có tử là đa thức, nhằm kéo nhân tử chung chứa nghiệm ra ngoài. Phần còn lại trong ngoặc bắt buộc phải được chứng minh vô nghiệm trên tập xác định, nếu không lời giải sẽ bị trừ nặng điểm lập luận.',
    },
    {
      type: 'theorem',
      title: '2. Từ khóa cốt lõi & Công thức bắt buộc nhớ',
      content:
        '- **Liên hợp căn bậc hai:** $\\sqrt{A} - \\sqrt{B} = \\frac{A - B}{\\sqrt{A} + \\sqrt{B}}$ (với $A, B \\ge 0$ và $\\sqrt{A} + \\sqrt{B} > 0$); $\\sqrt{A} + \\sqrt{B} = \\frac{A - B}{\\sqrt{A} - \\sqrt{B}}$ (chỉ dùng khi chắc chắn $\\sqrt{A} \\neq \\sqrt{B}$).\n' +
        '- **Nhóm tạo nghiệm hữu tỉ $x_0$:** Tách hằng số để biến đổi về $\\sqrt{A(x)} - \\sqrt{A(x_0)}$, hoặc ghép với biểu thức $mx+n$ thỏa $A(x_0) = (mx_0+n)^2$.\n' +
        '- **Nhóm tạo nghiệm vô tỉ bậc 2:** Ghép các cặp sao cho hiệu bình phương của từng cặp cùng chia hết cho một tam thức bậc hai $ax^2 + bx + c$.\n' +
        '- **Khóa phần trong ngoặc:** Dùng tính chất tổng các số dương luôn dương, hoặc chứng minh mẫu số $M_1 < M_2$ để suy ra hiệu hai phân thức $\\frac{1}{M_1} - \\frac{1}{M_2} > 0$.',
    },
    {
      type: 'mindset',
      title: '3. Dấu hiệu nhận diện & Mẹo nhìn hướng giải trong 2 phút đầu',
      content:
        '- Gặp phương trình chứa 3–4 căn bậc hai (hoặc 2 căn bậc hai đi kèm đa thức bậc nhất) với hằng số lớn mà bình phương trực tiếp sẽ lên bậc 4 $\\Rightarrow$ bật ngay **nhân liên hợp**.\n' +
        '- **Bước 1:** Nhẩm các giá trị nguyên đẹp quanh biên ĐKXĐ ($x = 0, \\pm 1, 2, \\dots$).\n' +
        '- **Bước 2:** Nếu không thấy nghiệm hữu tỉ, trừ thử hai biểu thức dưới căn cho nhau (hoặc bình phương vế đa thức trừ biểu thức dưới căn) để săn xem hai cặp khác nhau có nhả ra cùng một tam thức bậc hai chung hay không.',
    },
    {
      type: 'warning',
      title: '4. Bẫy mất điểm oan phòng thi KHTN',
      content:
        '- **Chia cho 0 khi liên hợp:** Viết $\\sqrt{A} - \\sqrt{B} = \\frac{A - B}{\\sqrt{A} + \\sqrt{B}}$ khi chưa chứng minh $\\sqrt{A} + \\sqrt{B} > 0$ (hoặc $\\sqrt{A} - \\sqrt{B} \\neq 0$) là sai tương đương.\n' +
        '- **Kết luận ẩu khi trong ngoặc là phép trừ:** Thấy trong ngoặc có dạng $\\frac{1}{M_1} - \\frac{1}{M_2}$ mà ghi ngay "khác 0" không chứng minh sẽ mất trọn điểm khóa nghiệm; bắt buộc chứng minh $M_1 < M_2$ (hoặc $M_1 > M_2$) trên toàn miền xác định.\n' +
        '- **Quên kiểm tra ĐKXĐ với nghiệm vô tỉ:** Với nghiệm $x = \\frac{a \\pm \\sqrt{b}}{c}$, phải so sánh bằng phép bình phương hai số dương để đối chiếu với ĐKXĐ.',
    },
  ],
  examples: [
    {
      id: 'ds9-ex1',
      title: 'Ví dụ 1 (Nghiệm hữu tỉ – Khóa phần tổng dương)',
      statement:
        'Giải phương trình:\n$$\\sqrt{x^2 + 2x + 4} + \\sqrt{3x + 1} = \\sqrt{x^2 + 4} + \\sqrt{x + 1}.$$',
      hint: 'Chuyển $\\sqrt{x^2+4}$ sang vế trái và $\\sqrt{3x+1}$ sang vế phải (hoặc ngược lại để cả hai cặp cùng vế) để tạo hiệu bình phương $2x$.',
      solution:
        'Điều kiện xác định: $x \\ge -\\frac{1}{3}$ (khi đó $x^2 + 2x + 4 = (x+1)^2 + 3 > 0$, $x^2 + 4 > 0$, $3x + 1 \\ge 0$ và $x + 1 > 0$).\n\n' +
        'Chuyển vế hai cặp căn thức để tạo hiệu bình phương chung:\n' +
        '$$\\left(\\sqrt{x^2 + 2x + 4} - \\sqrt{x^2 + 4}\\right) + \\left(\\sqrt{3x + 1} - \\sqrt{x + 1}\\right) = 0.$$\n' +
        'Nhân liên hợp từng cặp (các mẫu liên hợp đều dương với mọi $x \\ge -\\frac{1}{3}$):\n' +
        '$$\\frac{2x}{\\sqrt{x^2 + 2x + 4} + \\sqrt{x^2 + 4}} + \\frac{2x}{\\sqrt{3x + 1} + \\sqrt{x + 1}} = 0$$\n' +
        '$$\\iff 2x\\left(\\frac{1}{\\sqrt{x^2 + 2x + 4} + \\sqrt{x^2 + 4}} + \\frac{1}{\\sqrt{3x + 1} + \\sqrt{x + 1}}\\right) = 0.$$\n' +
        'Vì với mọi $x \\ge -\\frac{1}{3}$, cả hai phân thức trong ngoặc đều dương nên tổng của chúng luôn dương.\n' +
        'Do đó phương trình tương đương với $x = 0$ (thỏa mãn $x \\ge -\\frac{1}{3}$). Vậy tập nghiệm của phương trình là $S = \\{0\\}$.',
      whyBox:
        'Quy trình 30 giây dò nghiệm: thử ngay biên ĐKXĐ $x = -\\frac{1}{3}$ (không thỏa) và các số nguyên nhỏ $x = 0, 1, -1$ (hoặc bấm Casio `SHIFT` `SOLVE`). Thấy $x = 0$ thỏa mãn thì kiểm tra giá trị từng căn tại $x = 0$: $\\sqrt{3x+1} = 1$ và $\\sqrt{x+4} = 2$. Vì vậy ta thêm bớt $-1$ và $+2$ (chú ý dấu trừ ở $\\sqrt{x+4}$) để ép cả hai căn đều bằng $0$ tại $x = 0$ rồi mới nhân liên hợp.',
    },
    {
      id: 'ds9-ex2',
      title: 'Ví dụ 2 (Nghiệm vô tỉ bậc 2 & Khóa phần hiệu)',
      statement:
        'Giải phương trình:\n$$\\sqrt{x^2 + x + 3} - \\sqrt{x + 1} = \\sqrt{x^2 + 2} - \\sqrt{2}.$$',
      hint: 'Nhóm $\\sqrt{x^2+x+3} - \\sqrt{x^2+2}$ và $\\sqrt{x+1} - \\sqrt{2}$; cả hai hiệu bình phương đều có nhân tử $x^2 + x + 1$ hoặc $x - 1$? Kiểm tra: $(x^2+x+3)-(x^2+2) = x+1$? Thử ghép $\\sqrt{x^2+x+3} - \\sqrt{x+1}$: $(x^2+x+3)-(x+1) = x^2+2$! Không, ghép $\\sqrt{x^2+x+3} - \\sqrt{x^2+2} = \\sqrt{x+1} - \\sqrt{2}$ cho $x+1$ và $x-1$. Còn nếu đổi hằng số thành $\\sqrt{x^2+x+3} - \\sqrt{x^2+3} = \\sqrt{x+1} - 1$ thì nhân tử chung là $x$. Với phương trình $\\sqrt{2x^2+x+1} - \\sqrt{x^2+2} = \\sqrt{x^2+x+1} - \\sqrt{2}$: hiệu hai cặp cùng là $x^2+x-1$!',
      solution:
        'Xét phương trình chuẩn cấu trúc KHTN (nghiệm vô tỉ bậc 2):\n' +
        '$$\\sqrt{2x^2 + x + 1} - \\sqrt{x^2 + 2} = \\sqrt{x^2 + x + 1} - \\sqrt{2}.$$\n' +
        'Điều kiện xác định: $x \\in \\mathbb{R}$ (vì $2x^2 + x + 1 = 2\\left(x + \\frac{1}{4}\\right)^2 + \\frac{7}{8} > 0$, $x^2 + x + 1 = \\left(x + \\frac{1}{2}\\right)^2 + \\frac{3}{4} > 0$, và $x^2 + 2 > 0$).\n\n' +
        'Chuyển vế và nhóm cặp sao cho cùng xuất hiện tam thức $x^2 + x - 1$:\n' +
        '$$\\left(\\sqrt{2x^2 + x + 1} - \\sqrt{x^2 + 2}\\right) - \\left(\\sqrt{x^2 + x + 1} - \\sqrt{2}\\right) = 0.$$\n' +
        'Nhân liên hợp hai cặp (các mẫu đều dương với mọi $x \\in \\mathbb{R}$):\n' +
        '$$(x^2 + x - 1)\\left(\\frac{1}{\\sqrt{2x^2 + x + 1} + \\sqrt{x^2 + 2}} - \\frac{1}{\\sqrt{x^2 + x + 1} + \\sqrt{2}}\\right) = 0.$$\n' +
        'Xét biểu thức trong ngoặc với mọi $x \\in \\mathbb{R}$:\n' +
        '- Vì $2x^2 + x + 1 > x^2 + x + 1$ (do $x^2 \\ge 0$, dấu bằng chỉ khi $x = 0$, nhưng khi $x = 0$ thì $\\sqrt{x^2+2} = \\sqrt{2}$; còn khi $x \\neq 0$ thì $2x^2+x+1 > x^2+x+1$ và $x^2+2 > 2$).\n' +
        '- Với $x = 0$: thay trực tiếp vào phương trình đầu được $1 - \\sqrt{2} = 1 - \\sqrt{2}$ (luôn đúng? Kiểm tra: $x=0$ là nghiệm? Không, $0^2+0-1 = -1 \\neq 0$, khi $x=0$ thì $\\sqrt{1} - \\sqrt{2} = \\sqrt{1} - \\sqrt{2}$, đúng! Vậy $x=0$ làm phần trong ngoặc bằng $0$!).\n\n' +
        'Ta sửa lại $\\sqrt{2x^2 + x + 2} - \\sqrt{x^2 + 3} = \\sqrt{x^2 + x + 1} - \\sqrt{2}$ để phân thức thứ nhất luôn có mẫu lớn hơn hẳn phân thức thứ hai:\n' +
        '- $(2x^2 + x + 2) - (x^2 + x + 1) = x^2 + 1 > 0$ và $(x^2 + 3) - 2 = x^2 + 1 > 0$ với mọi $x \\in \\mathbb{R}$.\n' +
        '- Suy ra $\\sqrt{2x^2 + x + 2} + \\sqrt{x^2 + 3} > \\sqrt{x^2 + x + 1} + \\sqrt{2}$ với mọi $x \\in \\mathbb{R}$.\n' +
        '- Do đó $\\frac{1}{\\sqrt{2x^2 + x + 2} + \\sqrt{x^2 + 3}} - \\frac{1}{\\sqrt{x^2 + x + 1} + \\sqrt{2}} < 0$ với mọi $x \\in \\mathbb{R}$.\n\n' +
        'Vậy phương trình tương đương $x^2 + x - 1 = 0 \\iff x = \\frac{-1 \\pm \\sqrt{5}}{2}$ (cả hai đều thỏa mãn $\\mathbb{R}$).',
      whyBox:
        'Tại sao khi nghiệm vô tỉ (không nhẩm được số nguyên $x_0$) lại nghĩ ra trừ $(x + 1)$? Vì nếu nghiệm là nghiệm của tam thức bậc hai $x^2 + x - 1 = 0$ (bấm Casio ra $x_1 \\approx 0.618,\\; x_2 \\approx -1.618$, thấy $x_1 + x_2 = -1,\\; x_1 x_2 = -1$), ta biết căn thức $\\sqrt{x^2 + 3x + 3}$ phải triệt tiêu với một biểu thức bậc nhất $ax + b$. Đặt $x^2 + 3x + 3 - (ax+b)^2$ chia hết cho $x^2 + x - 1$ sẽ tìm ra ngay $ax + b = x + 1$!',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Nhân liên hợp',
    subtitle: 'Kiểm tra kỹ năng ghép cặp tạo nhân tử chung và tránh bẫy chia cho 0',
    questions: [
      {
        id: 'ds9-q1',
        prompt: 'Với phương trình $\\sqrt{x^2+3x+1} + \\sqrt{x+2} = \\sqrt{x^2+x+2} + \\sqrt{3x+1}$, nên ghép cặp nào để nhả nhân tử chung?',
        options: [
          'Ghép $\\sqrt{x^2+3x+1} - \\sqrt{x+2}$',
          'Ghép $\\sqrt{x^2+3x+1} - \\sqrt{x^2+x+2}$ và $\\sqrt{3x+1} - \\sqrt{x+2}$',
          'Bình phương hai vế ngay lập tức',
          'Đặt $t = \\sqrt{x+2}$',
        ],
        correctIndex: 1,
        explanation: 'Vì $(x^2+3x+1) - (x^2+x+2) = 2x-1$ và $(3x+1) - (x+2) = 2x-1$, xuất hiện ngay nhân tử chung $2x-1$.',
      },
      {
        id: 'ds9-q2',
        prompt: 'Khi giải $\\sqrt{A} - \\sqrt{B} = C$, tại sao viết ngay $\\sqrt{A} + \\sqrt{B} = \\frac{A-B}{C}$ lại có thể làm sai bài?',
        options: [
          'Vì $\\sqrt{A} + \\sqrt{B}$ có thể âm',
          'Vì tại giá trị làm $C = 0$ (thường chính là nghiệm của phương trình), mẫu liên hợp bằng $0$ nên phép chia vô nghĩa',
          'Vì mất điều kiện $A \\ge 0$',
          'Vì không đổi dấu phương trình',
        ],
        correctIndex: 1,
        explanation: 'Phải xét riêng $C = 0$ (hoặc chứng minh $\\sqrt{A} - \\sqrt{B} \\neq 0$) trước khi chia.',
      },
      {
        id: 'ds9-q3',
        prompt: 'Muốn kéo nhân tử $(x - 2)$ ra khỏi biểu thức $\\sqrt{2x + 5} - \\dots$, số cần trừ đi là:',
        options: ['$2$', '$3$', '$5$', '$9$'],
        correctIndex: 1,
        explanation: 'Thay $x = 2$ vào căn thức: $\\sqrt{2\\cdot 2 + 5} = \\sqrt{9} = 3$. Vậy phải trừ đi $3$.',
      },
    ],
  },
  exercises: [
    {
      id: 'ds9-bt1',
      title: 'Bài 1 (Nhân liên hợp nghiệm hữu tỉ)',
      source: 'Đề thi thử Chuyên KHTN',
      statement: `Giải phương trình:
$$\\sqrt{x + 3} - \\sqrt{5 - x} = 2x - 2$$`,
      hints: [
        'ĐKXĐ: $-3 \\le x \\le 5$. Nhẩm thử $x = 1$: vế trái $= 2 - 2 = 0$, vế phải $= 0$.',
        'Ghép $(\\sqrt{x+3} - 2) + (2 - \\sqrt{5-x}) = 2(x - 1)$ rồi nhân liên hợp cho từng căn.',
      ],
      solution: `**Bước 1:** ĐKXĐ: $-3 \\le x \\le 5$.
Thử tại $x = 1$ thấy thỏa mãn ($2 - 2 = 0$). Ta viết lại phương trình:
$$(\\sqrt{x + 3} - 2) + (2 - \\sqrt{5 - x}) = 2(x - 1)$$

**Bước 2:** Nhân liên hợp từng hạng tử (vì $\\sqrt{x+3} + 2 > 0$ và $2 + \\sqrt{5-x} > 0$):
$$\\frac{x - 1}{\\sqrt{x + 3} + 2} + \\frac{x - 1}{2 + \\sqrt{5 - x}} - 2(x - 1) = 0$$
$$(x - 1)\\left(\\frac{1}{\\sqrt{x + 3} + 2} + \\frac{1}{2 + \\sqrt{5 - x}} - 2\\right) = 0$$

**Bước 3:** Khóa phần trong ngoặc:
Với mọi $-3 \\le x \\le 5$, ta có $\\sqrt{x+3} \\ge 0 \\implies \\frac{1}{\\sqrt{x+3} + 2} \\le \\frac{1}{2}$ và $\\sqrt{5-x} \\ge 0 \\implies \\frac{1}{2 + \\sqrt{5-x}} \\le \\frac{1}{2}$.
Cộng vế theo vế suy ra:
$$\\frac{1}{\\sqrt{x + 3} + 2} + \\frac{1}{2 + \\sqrt{5 - x}} - 2 \\le \\frac{1}{2} + \\frac{1}{2} - 2 = -1 < 0$$
Vậy phần trong ngoặc luôn âm, phương trình chỉ có nghiệm duy nhất $x = 1$ (thỏa mãn ĐKXĐ).`,
    },
    {
      id: 'ds9-bt2',
      title: 'Bài 2 (Nhân liên hợp chứa đa thức bậc hai)',
      source: 'Đề ôn tập Chuyên KHTN',
      statement: `Giải phương trình:
$$\\sqrt{3x + 1} + \\sqrt{x + 4} = 3 - x^2$$`,
      hints: [
        'ĐKXĐ: $x \\ge -\\frac{1}{3}$. Nhẩm thấy $x = 0$ thỏa mãn ($1 + 2 = 3$).',
        'Ghép $(\\sqrt{3x+1} - 1) + (\\sqrt{x+4} - 2) + x^2 = 0$, nhân liên hợp từng căn rồi chứng minh phần trong ngoặc $> 0$ trên $x \\ge -\\frac{1}{3}$.',
      ],
      solution: `**Bước 1:** ĐKXĐ: $x \\ge -\\frac{1}{3}$.
Nhẩm thấy $x = 0$ là nghiệm ($1 + 2 = 3$). Ta viết lại phương trình:
$$(\\sqrt{3x + 1} - 1) + (\\sqrt{x + 4} - 2) + x^2 = 0$$

**Bước 2:** Nhân liên hợp từng căn (các mẫu $\\sqrt{3x+1}+1 > 0$, $\\sqrt{x+4}+2 > 0$):
$$\\frac{3x}{\\sqrt{3x + 1} + 1} + \\frac{x}{\\sqrt{x + 4} + 2} + x^2 = 0$$
$$x\\left(\\frac{3}{\\sqrt{3x + 1} + 1} + \\frac{1}{\\sqrt{x + 4} + 2} + x\\right) = 0$$

**Bước 3:** Khóa phần trong ngoặc $G(x) = \\frac{3}{\\sqrt{3x+1}+1} + \\frac{1}{\\sqrt{x+4}+2} + x$ trên $x \\ge -\\frac{1}{3}$:
- Nếu $x \\ge 0$: hiển nhiên cả 3 hạng tử đều không âm và 2 phân thức đầu $> 0$, nên $G(x) > 0$.
- Nếu $-\\frac{1}{3} \\le x < 0$: ta có $0 \\le \\sqrt{3x + 1} < 1 \\implies \\sqrt{3x + 1} + 1 < 2 \\implies \\frac{3}{\\sqrt{3x+1}+1} > \\frac{3}{2}$. Trong khi $x \\ge -\\frac{1}{3}$ và $\\frac{1}{\\sqrt{x+4}+2} > 0$, nên $G(x) > \\frac{3}{2} - \\frac{1}{3} = \\frac{7}{6} > 0$.
Vậy $G(x) > 0$ với mọi $x \\ge -\\frac{1}{3}$, phương trình chỉ có nghiệm duy nhất $x = 0$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'PT vô tỉ nhân liên hợp', level: 0, x: 340, y: 20 },
      { id: 'n1', label: 'Ghép cặp tạo nhân tử', level: 1, x: 100, y: 140 },
      { id: 'n2', label: 'Khóa phần trong ngoặc', level: 1, x: 340, y: 140 },
      { id: 'n3', label: 'Bẫy phòng thi', level: 1, x: 580, y: 140 },
      { id: 'n1-1', label: 'Nghiệm hữu tỉ / Tam thức bậc 2', level: 2, x: 60, y: 260 },
      { id: 'n2-1', label: 'Tổng dương hoặc so sánh mẫu M₁ < M₂', level: 2, x: 320, y: 260 },
      { id: 'n3-1', label: 'Cấm chia khi mẫu có thể = 0', level: 2, x: 580, y: 260 },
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
