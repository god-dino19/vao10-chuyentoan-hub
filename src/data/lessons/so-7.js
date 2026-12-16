export default {
  id: 'so-7',
  title: 'Bài toán Chuyển động & Năng suất – Làm chung, làm riêng',
  part: 1,
  subject: 'Toán Sở HN',
  level: 'Nền tảng',
  examWeight: '1.0 – 2.0 điểm (Câu III.1 & III.2 Đề Sở Hà Nội)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  summary30s: {
    targetQuestion: 'Câu III.1 & III.2 (Đề Toán Sở GD&ĐT Hà Nội)',
    points: '1,0 – 1,5 điểm',
    coreIdea: 'Kẻ bảng 3 cột $S = v \\cdot t$ (hoặc $A = N \\cdot t$), luôn quy đổi phút ra giờ, đặt điều kiện chặt ($v > v_{\\text{nước}}$ hoặc $x, y > T_{\\text{chung}}$).',
  },
  symbolGlossary: [
    {
      symbol: '$v_{\\text{xuôi}},\\; v_{\\text{ngược}}$',
      meaning: 'Vận tốc thực của ca nô khi đi xuôi dòng ($v_{\\text{riêng}} + v_{\\text{nước}}$) và ngược dòng ($v_{\\text{riêng}} - v_{\\text{nước}}$).',
      tinyExample: 'Ca nô $20\\text{ km/h}$, nước $4\\text{ km/h} \\implies v_{\\text{xuôi}} = 24$, $v_{\\text{ngược}} = 16$.',
    },
    {
      symbol: '$\\frac{1}{x} + \\frac{1}{y} = \\frac{1}{T}$',
      meaning: 'Năng suất làm chung trong 1 đơn vị thời gian bằng tổng năng suất riêng của từng đội ($x, y > T$).',
      tinyExample: 'Hai đội làm chung $24$ ngày xong $\\implies$ 1 ngày cả hai làm $\\frac{1}{24}$ công việc.',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1 — Đổi phút & lập phương trình)',
    statement: 'Một xe máy đi quãng đường $60\\text{ km}$ với vận tốc $x\\text{ km/h}$ ($x > 0$). Nếu tăng vận tốc thêm $10\\text{ km/h}$ thì thời gian đi giảm đi $30$ phút. Lập phương trình tìm $x$.',
    steps: [
      'Bước 1: Đổi đơn vị thời gian: $30\\text{ phút} = \\frac{1}{2}\\text{ giờ}$.',
      'Bước 2: Thời gian dự định là $\\frac{60}{x}$ (giờ); thời gian thực tế là $\\frac{60}{x+10}$ (giờ).',
      'Bước 3: Vì thực tế ít hơn dự định $\\frac{1}{2}$ giờ nên: $\\frac{60}{x} - \\frac{60}{x+10} = \\frac{1}{2} \\implies x^2 + 10x - 1200 = 0 \\implies x = 30\\text{ km/h}$.',
    ],
  },
  mistakeCompare: [
    {
      wrong: 'Đổi $1\\text{ giờ } 20\\text{ phút} = 1,2\\text{ giờ}$ hoặc lấy $1,33\\text{ giờ}$.',
      right: 'Đổi chính xác sang phân số: $1\\text{ giờ } 20\\text{ phút} = 1 + \\frac{20}{60} = \\frac{4}{3}\\text{ giờ}$.',
    },
    {
      wrong: 'Đặt điều kiện thời gian làm riêng là $x > 0$ khi hai đội làm chung $24$ ngày xong.',
      right: 'Thời gian làm riêng luôn lâu hơn làm chung: phải đặt $x, y > 24$.',
    },
    {
      wrong: 'Quên điều kiện $v_{\\text{ca nô}} > v_{\\text{nước}}$ dẫn đến nhận nghiệm âm hoặc đứng yên.',
      right: 'Ghi rõ $x > 4$ (với $v_{\\text{nước}} = 4\\text{ km/h}$) và đối chiếu nghiệm sau khi giải.',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Chuyển động & Năng suất',
    subtitle: 'Kiểm tra điều kiện đặt ẩn và cách lập phương trình không sai đơn vị',
    questions: [
      {
        id: 'so7-q1',
        prompt: 'Hai đội công nhân cùng làm chung một công việc thì sau $24$ ngày xong. Gọi thời gian đội I và đội II làm một mình xong việc lần lượt là $x, y$ (ngày). Điều kiện **chặt** của $x, y$ là gì?',
        options: ['$x > 0, y > 0$', '$x > 24, y > 24$', '$x, y \\in \\mathbb{N}^*$', '$0 < x, y < 24$'],
        correctIndex: 1,
        explanation: 'Hai đội làm chung đã mất $24$ ngày nên làm một mình chắc chắn phải lâu hơn $24$ ngày ($x > 24, y > 24$). Đặt điều kiện lỏng chỉ ghi $x, y > 0$ rất dễ bị trừ $0,25$ điểm!',
      },
      {
        id: 'so7-q2',
        prompt: 'Một ca nô đi xuôi dòng rồi ngược dòng với vận tốc dòng nước là $3\\text{ km/h}$. Gọi vận tốc riêng của ca nô là $x$ (km/h). Điều kiện đúng của $x$ là gì?',
        options: ['$x > 0$', '$x \\ge 3$', '$x > 3$', '$x \\in \\mathbb{N}^*$'],
        correctIndex: 2,
        explanation: 'Để ca nô đi được ngược dòng thì vận tốc ngược dòng $x - 3$ phải dương, tức $x > 3$.',
      },
      {
        id: 'so7-q3',
        prompt: 'Đổi $40$ phút sang giờ để đưa vào phương trình chuyển động, giá trị nào chuẩn xác nhất?',
        options: ['$0,4\\text{ giờ}$', '$0,67\\text{ giờ}$', '$\\frac{2}{3}\\text{ giờ}$', '$\\frac{4}{10}\\text{ giờ}$'],
        correctIndex: 2,
        explanation: 'Luôn lấy số phút chia $60$ rồi rút gọn phân số: $\\frac{40}{60} = \\frac{2}{3}\\text{ giờ}$, tuyệt đối không làm tròn $0,67$.',
      },
    ],
  },
  callouts: [
    {
      type: 'intuition',
      title: 'Hình dung đơn giản trước khi vào công thức',
      content: `- **Chuyển động** và **Năng suất** thực ra là **cùng một bộ khung 3 đại lượng**:
  - Chuyển động: $\\text{Quãng đường } (S) = \\text{Vận tốc } (v) \\times \\text{Thời gian } (t)$.
  - Năng suất: $\\text{Khối lượng } (A) = \\text{Năng suất } (N) \\times \\text{Thời gian } (t)$.
- Với bài **làm chung – làm riêng**, đừng coi công việc là một con số bí ẩn: hãy coi cả công việc là **$1$ chiếc bánh**. Nếu bạn ăn hết cái bánh trong $x$ ngày, thì mỗi ngày bạn ăn được $\\frac{1}{x}$ cái bánh. Hai người cùng ăn thì mỗi ngày ăn được $\\frac{1}{x} + \\frac{1}{y}$ cái bánh!`,
    },
    {
      type: 'theorem',
      title: 'Khung lập bảng Mô hình 3 (Năng suất) & Mô hình 4 (Chuyển động)',
      content: `| Mô hình | Cách đặt ẩn & Điều kiện đơn vị chuẩn | Cấu trúc phương trình cốt lõi |
|---|---|---|
| **Mô hình 3: Năng suất – Làm chung / làm riêng** | Một tổ: gọi năng suất kế hoạch $x$ (sản phẩm/ngày, $x \\in \\mathbb{N}^*$). Hai đội làm chung: gọi thời gian làm riêng $x, y$ (ngày/giờ, $x, y > T_{\\text{chung}}$). | Quan hệ $A = N \\cdot t$. Làm chung: $\\frac{1}{x} + \\frac{1}{y} = \\frac{1}{T_{\\text{chung}}}$; làm từng chặng: $\\frac{t_1}{x} + \\frac{t_2}{y} = k\\%$ công việc. |
| **Mô hình 4: Chuyển động (cùng/ngược chiều, dòng nước, đổi vận tốc)** | Gọi vận tốc $v$ (km/h, $v > 0$; dòng nước: $v_{\\text{thuyền}} > v_{\\text{nước}} > 0$) hoặc quãng đường $S$ (km, $S > 0$). **Đổi toàn bộ phút sang giờ.** | $S = v \\cdot t$. Ngược chiều gặp nhau: $S_1 + S_2 = AB$. Cùng chiều đuổi kịp: $S_{\\text{nhanh}} - S_{\\text{chậm}} = d_0$. Dòng nước: $v_{\\text{xuôi}} = v_t + v_n$, $v_{\\text{ngược}} = v_t - v_n$. |`,
    },
    {
      type: 'warning',
      title: 'Bẫy mất điểm oan khi gọi ẩn & đặt điều kiện',
      content: `- **Thiếu đơn vị hoặc đặt điều kiện lỏng:** Hướng dẫn chấm Sở Hà Nội trừ điểm ngay nếu gọi ẩn không ghi đơn vị, thiếu $x \\in \\mathbb{N}^*$ với đại lượng đếm (sản phẩm, chiếc áo, xe, người), thiếu $x > v_{\\text{nước}}$ ở bài ca nô hoặc thiếu $x, y > T_{\\text{chung}}$ ở bài làm chung.
- **Quên đổi phút sang giờ:** Ví dụ $30$ phút $= \\frac{1}{2}$ giờ, $15$ phút $= \\frac{1}{4}$ giờ, $40$ phút $= \\frac{2}{3}$ giờ.
- **Viết ngược hiệu thời gian:** Vận tốc chậm hơn $\\implies$ thời gian lớn hơn, nên lấy $t_{\\text{chậm}} - t_{\\text{nhanh}} = \\Delta t$.`,
    },
  ],
  examples: [
    {
      id: 'so7-ex1',
      title: 'Ví dụ 1 (Đề chính thức Sở GD&ĐT Hà Nội năm 2025 – Câu III.1)',
      statement: `Một ô tô đi từ Hà Nội đến Hải Phòng với vận tốc trung bình $60\\text{ km/h}$. Khi từ Hải Phòng về Hà Nội trên cùng quãng đường đó, do điều kiện thời tiết xấu nên ô tô đi với vận tốc trung bình $40\\text{ km/h}$. Biết thời gian ô tô đi từ Hà Nội đến Hải Phòng ít hơn thời gian ô tô đi từ Hải Phòng về Hà Nội là $1$ giờ, tính độ dài quãng đường ô tô đã đi từ Hà Nội đến Hải Phòng.`,
      hint: `Gọi trực tiếp quãng đường là $x$ (km; $x > 0$). Vì vận tốc về ($40$) nhỏ hơn vận tốc đi ($60$) nên thời gian về lớn hơn thời gian đi: $\\frac{x}{40} - \\frac{x}{60} = 1$.`,
      solution: `- Gọi độ dài quãng đường từ Hà Nội đến Hải Phòng là $x$ (km; điều kiện: $x > 0$).
- Thời gian ô tô đi từ Hà Nội đến Hải Phòng là $\\frac{x}{60}$ (giờ).
- Thời gian ô tô về từ Hải Phòng đến Hà Nội là $\\frac{x}{40}$ (giờ).
- Vì thời gian đi ít hơn thời gian về là $1$ giờ nên ta có phương trình:
$$\\frac{x}{40} - \\frac{x}{60} = 1 \\iff \\frac{3x - 2x}{120} = 1 \\iff \\frac{x}{120} = 1 \\iff x = 120 \\text{ (thỏa mãn điều kiện)}.$$
- **Kết luận:** Độ dài quãng đường ô tô đã đi từ Hà Nội đến Hải Phòng là $120\\text{ km}$.`,
    },
    {
      id: 'so7-ex2',
      title: 'Ví dụ 2 (Đề Minh họa Sở GD&ĐT Hà Nội năm 2025 – Bài III.2)',
      statement: `Một tổ sản xuất có kế hoạch làm $300$ sản phẩm cùng loại trong một số ngày quy định. Thực tế, mỗi ngày tổ đã làm được nhiều hơn $10$ sản phẩm so với số sản phẩm dự định làm trong một ngày theo kế hoạch. Vì thế tổ đã hoàn thành công việc sớm hơn kế hoạch $1$ ngày. Hỏi theo kế hoạch, mỗi ngày tổ sản xuất phải làm bao nhiêu sản phẩm?`,
      hint: `Lập bảng Kế hoạch – Thực tế với 3 cột: Tổng sản phẩm ($300$), Năng suất ($x$ và $x+10$), Thời gian ($\\frac{300}{x}$ và $\\frac{300}{x+10}$). Giải phương trình bậc hai và loại nghiệm âm.`,
      solution: `- Gọi số sản phẩm tổ sản xuất dự định làm mỗi ngày theo kế hoạch là $x$ (sản phẩm; điều kiện: $x \\in \\mathbb{N}^*$).

| Trạng thái | Tổng sản phẩm | Năng suất (sản phẩm/ngày) | Thời gian (ngày) |
|---|---:|---:|---:|
| **Kế hoạch** | $300$ | $x$ | $\\frac{300}{x}$ |
| **Thực tế** | $300$ | $x + 10$ | $\\frac{300}{x+10}$ |

- Vì tổ hoàn thành công việc sớm hơn kế hoạch $1$ ngày nên ta có phương trình:
$$\\frac{300}{x} - \\frac{300}{x+10} = 1 \\iff 300(x + 10) - 300x = x(x + 10) \\iff x^2 + 10x - 3000 = 0.$$
- Ta có $\\Delta' = 5^2 - 1 \\cdot (-3000) = 3025 = 55^2 > 0$, nên phương trình có hai nghiệm phân biệt:
$$x_1 = -5 + 55 = 50 \\text{ (thỏa mãn)}, \\qquad x_2 = -5 - 55 = -60 \\text{ (loại)}.$$
- **Kết luận:** Theo kế hoạch, mỗi ngày tổ sản xuất phải làm $50$ sản phẩm.`,
    },
    {
      id: 'so7-ex3',
      title: 'Ví dụ 3 (Đề KSCL THCS Cầu Giấy A – Hà Nội năm 2026–2027 – Làm chung, làm riêng)',
      statement: `Hai đội công nhân cùng làm chung một đoạn đường thì sau $24$ ngày hoàn thành. Nếu đội I làm trong $10$ ngày và đội II làm trong $15$ ngày thì hoàn thành được $50\\%$ đoạn đường. Hỏi nếu làm một mình thì mỗi đội hoàn thành đoạn đường đó trong bao nhiêu ngày?`,
      hint: `Đặt $x, y > 24$ là thời gian làm riêng (ngày), rồi đặt ẩn phụ $u = \\frac{1}{x}, v = \\frac{1}{y}$ ($u, v > 0$) để giải hệ phương trình bậc nhất.`,
      solution: `- Gọi thời gian đội I và đội II làm một mình xong đoạn đường lần lượt là $x$ và $y$ (ngày; điều kiện: $x > 24, y > 24$).
- Trong $1$ ngày, đội I làm được $\\frac{1}{x}$ đoạn đường, đội II làm được $\\frac{1}{y}$ đoạn đường.
- Hai đội làm chung sau $24$ ngày xong nên trong $1$ ngày cả hai đội làm được $\\frac{1}{24}$ đoạn đường. Đội I làm $10$ ngày và đội II làm $15$ ngày xong $50\\% = \\frac{1}{2}$ đoạn đường. Ta có hệ phương trình:
$$\\begin{cases} \\frac{1}{x} + \\frac{1}{y} = \\frac{1}{24} \\\\ \\frac{10}{x} + \\frac{15}{y} = \\frac{1}{2}. \\end{cases}$$
- Đặt $u = \\frac{1}{x}, v = \\frac{1}{y}$ ($u, v > 0$), hệ trở thành:
$$\\begin{cases} u + v = \\frac{1}{24} \\\\ 10u + 15v = \\frac{1}{2} \\end{cases} \\iff \\begin{cases} 10u + 10v = \\frac{5}{12} \\\\ 10u + 15v = \\frac{1}{2} \\end{cases} \\iff \\begin{cases} 5v = \\frac{1}{12} \\\\ u = \\frac{1}{24} - v \\end{cases} \\iff \\begin{cases} v = \\frac{1}{60} \\\\ u = \\frac{1}{40}. \\end{cases}$$
- Suy ra $x = 40$ và $y = 60$ (thỏa mãn điều kiện $x, y > 24$).
- **Kết luận:** Nếu làm một mình, đội I hoàn thành trong $40$ ngày và đội II hoàn thành trong $60$ ngày.`,
    },
    {
      id: 'so7-ex4',
      title: 'Ví dụ 4 (Đề chính thức Sở GD&ĐT Hà Nội năm 2026 – Câu III.1 – Năng suất đổi giữa chừng)',
      statement: `Một tổ sản xuất lập kế hoạch may áo với số lượng áo mỗi ngày may được là như nhau. Trong $3$ ngày đầu, mỗi ngày tổ đã may theo đúng kế hoạch. Trong $7$ ngày tiếp theo, nhờ cải tiến kỹ thuật nên mỗi ngày tổ đã may được nhiều hơn $5$ chiếc áo so với kế hoạch. Vì vậy sau $10$ ngày, tổ đã may được tổng số $335$ chiếc áo. Hỏi theo kế hoạch, mỗi ngày tổ sản xuất may bao nhiêu chiếc áo?`,
      hint: `Tách rõ $2$ chặng: $3$ ngày đầu may $3x$ chiếc, $7$ ngày sau may $7(x + 5)$ chiếc, cộng lại bằng $335$.`,
      solution: `- Gọi số chiếc áo tổ sản xuất dự định may mỗi ngày theo kế hoạch là $x$ (chiếc; điều kiện: $x \\in \\mathbb{N}^*$).
- Số áo may được trong $3$ ngày đầu là $3x$ (chiếc).
- Trong $7$ ngày tiếp theo, mỗi ngày tổ may được $x + 5$ (chiếc) nên tổng số áo may được là $7(x + 5)$ (chiếc).
- Vì sau $10$ ngày tổ may được $335$ chiếc áo nên ta có phương trình:
$$3x + 7(x + 5) = 335 \\iff 10x + 35 = 335 \\iff 10x = 300 \\iff x = 30 \\text{ (thỏa mãn)}.$$
- **Kết luận:** Theo kế hoạch, mỗi ngày tổ sản xuất may $30$ chiếc áo.`,
      whyBox: [
        {
          step: 'Tại sao bài năm 2026 lại dễ nhầm thành $10(x+5) = 335$?',
          reason: 'Vì đề chia làm **2 chặng rõ rệt**: $3$ ngày đầu vẫn may đúng kế hoạch ($3x$), chỉ $7$ ngày sau mới tăng năng suất ($7(x+5)$). Cộng cả 2 chặng mới bằng $335$. Bấm Casio kiểm tra: $3 \\cdot 30 + 7 \\cdot 35 = 90 + 245 = 335$!',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'so7-bt1',
      title: 'Bài 1',
      source: 'Ôn thi Sở Hà Nội – Chuyển động dòng nước',
      statement: `Một ca nô chạy xuôi dòng từ $A$ đến $B$ cách nhau $48\\text{ km}$, rồi chạy ngược dòng từ $B$ về $A$. Biết vận tốc dòng nước là $4\\text{ km/h}$ và thời gian ngược dòng nhiều hơn thời gian xuôi dòng là $1$ giờ. Tính vận tốc riêng của ca nô.`,
      hints: [
        'Gợi ý 1 (Hướng mở): Gọi vận tốc riêng của ca nô là $x$ (km/h; $x > 4$). Khi đó $v_{\\text{xuôi}} = x + 4$, $v_{\\text{ngược}} = x - 4$.',
        'Gợi ý 2 (Nút thắt): Thời gian ngược nhiều hơn xuôi $1$ giờ $\\implies \\frac{48}{x-4} - \\frac{48}{x+4} = 1$. Quy đồng khử mẫu đưa về $x^2 - 16 = 384$.',
      ],
      solution: `- Gọi vận tốc riêng của ca nô là $x$ (km/h; $x > 4$).
- Thời gian xuôi dòng là $\\frac{48}{x+4}$ (giờ), thời gian ngược dòng là $\\frac{48}{x-4}$ (giờ).
- Theo đề bài: $\\frac{48}{x-4} - \\frac{48}{x+4} = 1 \\iff 48(x+4) - 48(x-4) = x^2 - 16 \\iff 384 = x^2 - 16 \\iff x^2 = 400$.
- Vì $x > 4$ nên $x = 20$ (TMĐK). Vậy vận tốc riêng của ca nô là $20\\text{ km/h}$.`,
    },
    {
      id: 'so7-bt2',
      title: 'Bài 2',
      source: 'Ôn thi Sở Hà Nội – Làm chung, làm riêng',
      statement: `Hai vòi nước cùng chảy vào một bể không có nước thì sau $6$ giờ đầy bể. Nếu mở vòi I chảy một mình trong $2$ giờ rồi khóa lại, mở tiếp vòi II chảy một mình trong $3$ giờ thì được $\\frac{2}{5}$ bể. Hỏi mỗi vòi chảy một mình thì sau bao lâu đầy bể?`,
      hints: [
        'Gợi ý 1 (Hướng mở): Gọi thời gian mỗi vòi chảy một mình đầy bể là $x, y$ (giờ; $x, y > 6$).',
        'Gợi ý 2 (Nút thắt): Đặt $u = \\frac{1}{x}, v = \\frac{1}{y}$ lập hệ $\\begin{cases} u + v = \\frac{1}{6} \\\\ 2u + 3v = \\frac{2}{5} \\end{cases}$.',
      ],
      solution: `- Gọi thời gian vòi I, II chảy một mình đầy bể lần lượt là $x, y$ (giờ; $x, y > 6$).
- Đặt $u = \\frac{1}{x}, v = \\frac{1}{y}$ ($u, v > 0$), ta có hệ:
$$\\begin{cases} u + v = \\frac{1}{6} \\\\ 2u + 3v = \\frac{2}{5} \\end{cases} \\iff \\begin{cases} 2u + 2v = \\frac{1}{3} \\\\ 2u + 3v = \\frac{2}{5} \\end{cases} \\iff \\begin{cases} v = \\frac{1}{15} \\\\ u = \\frac{1}{10} \\end{cases}$$
- Suy ra $x = 10$ và $y = 15$ (TMĐK). Vậy vòi I chảy $10$ giờ, vòi II chảy $15$ giờ.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Chuyển động & Năng suất', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Chuyển động (S = v·t)', level: 1, x: 50, y: 140 },
      { id: 'n2', label: 'Năng suất (A = N·t)', level: 1, x: 270, y: 140 },
      { id: 'n3', label: 'Làm chung / làm riêng', level: 1, x: 495, y: 140 },
      { id: 'n1-1', label: 'Đổi phút → giờ; v_ca nô > v_nước', level: 2, x: 20, y: 260 },
      { id: 'n2-1', label: 'Kế hoạch – Thực tế & Đổi chặng', level: 2, x: 255, y: 260 },
      { id: 'n3-1', label: '1/x + 1/y = 1/T (x, y > T)', level: 2, x: 490, y: 260 },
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
