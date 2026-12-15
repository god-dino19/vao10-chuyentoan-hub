export const QUICK_QUIZZES_CHUYEN = {
  'sh-1': {
    title: 'Phản xạ nhanh 1-chạm: Chia có dư & Bézout',
    subtitle: 'Kiểm tra tính chất ƯCLN và biến đổi Euclid',
    questions: [
      {
        id: 'sh1-q1',
        prompt: 'Với mọi số nguyên $n$, $\\gcd(2n + 1, 3n + 1)$ bằng bao nhiêu?',
        options: ['$1$', '$2$', '$3$', 'Phụ thuộc vào $n$'],
        correctIndex: 0,
        explanation: 'Dùng tổ hợp tuyến tính: $3(2n + 1) - 2(3n + 1) = 1$, nên ước chung lớn nhất luôn là $1$.',
      },
      {
        id: 'sh1-q2',
        prompt: 'Số dư của $a^2$ khi chia cho $4$ chỉ có thể thuộc tập nào?',
        options: ['$\\{0, 1, 2\\}$', '$\\{0, 1\\}$', '$\\{0, 1, 3\\}$', '$\\{1, 3\\}$'],
        correctIndex: 1,
        explanation: 'Số chẵn bình phương chia hết cho $4$ (dư $0$); số lẻ $(2k+1)^2 = 4k(k+1) + 1 \\equiv 1 \\pmod 4$.',
      },
    ],
  },
  'sh-2': {
    title: 'Phản xạ nhanh 1-chạm: Đồng dư & Hợp số',
    subtitle: 'Kiểm tra tách mô-đun nguyên tố cùng nhau',
    questions: [
      {
        id: 'sh2-q1',
        prompt: 'Để chứng minh một biểu thức nguyên $A$ chia hết cho $30$, cần chứng minh $A$ chia hết cho bộ ba số nào?',
        options: ['$2, 3, 5$', '$5$ và $6$', '$3$ và $10$', 'Cả A, B, C đều đúng vì các cặp đều nguyên tố cùng nhau'],
        correctIndex: 3,
        explanation: '$\\gcd(2,3,5)=1$, $\\gcd(5,6)=1$, $\\gcd(3,10)=1$ nên cách tách nào cũng suy ra chia hết cho $30$.',
      },
      {
        id: 'sh2-q2',
        prompt: 'Số dư của $2^{2026}$ khi chia cho $7$ là:',
        options: ['$1$', '$2$', '$4$', '$6$'],
        correctIndex: 1,
        explanation: 'Ta có $2^3 = 8 \\equiv 1 \\pmod 7$ và $2026 = 3 \\cdot 675 + 1$, nên $2^{2026} \\equiv 2^1 = 2 \\pmod 7$.',
      },
    ],
  },
  'sh-3': {
    title: 'Phản xạ nhanh 1-chạm: Số chính phương & Giai thừa',
    subtitle: 'Kiểm tra mod 3, 4, 8 và tận cùng giai thừa',
    questions: [
      {
        id: 'sh3-q1',
        prompt: 'Với $n \\ge 5$, chữ số tận cùng của $1! + 2! + \\dots + n!$ luôn bằng:',
        options: ['$0$', '$3$', '$5$', '$8$'],
        correctIndex: 1,
        explanation: 'Từ $5! = 120$ trở đi đều chia hết cho $10$, nên tận cùng bằng tận cùng của $1! + 2! + 3! + 4! = 1 + 2 + 6 + 24 = 33$, tức là $3$.',
      },
      {
        id: 'sh3-q2',
        prompt: 'Một số chính phương lẻ khi chia cho $8$ luôn có số dư là:',
        options: ['$1$', '$1$ hoặc $5$', '$1$ hoặc $3$', '$5$'],
        correctIndex: 0,
        explanation: '$(2k+1)^2 = 4k(k+1) + 1$; vì $k(k+1)$ chẵn nên $4k(k+1) \\vdots 8$, suy ra $(2k+1)^2 \\equiv 1 \\pmod 8$.',
      },
    ],
  },
  'sh-4': {
    title: 'Phản xạ nhanh 1-chạm: Kẹp số chính phương',
    subtitle: 'Kiểm tra kỹ thuật kẹp giữa hai bình phương liên tiếp',
    questions: [
      {
        id: 'sh4-q1',
        prompt: 'Nếu chứng minh được $n^2 < A < (n + 2)^2$ với $A$ là số chính phương và $n \\in \\mathbb{Z}$, kết luận ngay được điều gì?',
        options: ['$A$ vô nghiệm', '$A = (n + 1)^2$', '$A = n^2 + 1$', '$n = 0$'],
        correctIndex: 1,
        explanation: 'Giữa $n^2$ và $(n+2)^2$ chỉ có duy nhất một số chính phương là $(n+1)^2$.',
      },
      {
        id: 'sh4-q2',
        prompt: 'Khi kẹp $A$ giữa $n^2$ và $(n+1)^2$, cần đặc biệt kiểm tra điều kiện gì ở bước giải phương trình?',
        options: [
          'Chỉ cần $n$ chẵn',
          'Kiểm tra các giá trị $n$ nhỏ làm phép đánh giá $n^2 < A < (n+1)^2$ bị sai hoặc xảy ra dấu $=$',
          'Không cần kiểm tra gì thêm',
          'Đặt $n > 100$',
        ],
        correctIndex: 1,
        explanation: 'Các nghiệm thật của bài toán thường rơi đúng vào những giá trị $n$ nhỏ khiến bất đẳng thức kẹp bị đảo chiều hoặc chạm dấu bằng.',
      },
    ],
  },
  'sh-5': {
    title: 'Phản xạ nhanh 1-chạm: Biệt thức Δ & Hiệu hai bình phương',
    subtitle: 'Kiểm tra điều kiện Δ chính phương và liệt kê ước',
    questions: [
      {
        id: 'sh5-q1',
        prompt: 'Khi giải phương trình $A \\cdot B = 6$ với $A, B \\in \\mathbb{Z}$, cần liệt kê bao nhiêu cặp $(A; B)$?',
        options: ['$4$ cặp dương', '$8$ cặp (cả ước âm và ước dương)', '$2$ cặp', '$6$ cặp'],
        correctIndex: 1,
        explanation: 'Số $6$ có $4$ ước dương ($1, 2, 3, 6$) và $4$ ước âm ($-1, -2, -3, -6$); quên ước âm là mất nửa số nghiệm.',
      },
      {
        id: 'sh5-q2',
        prompt: 'Nếu $x - y$ và $x + y$ là hai thừa số nguyên phân tích từ $(x - y)(x + y) = k$, tính chất nào giúp lọc nhanh $1/2$ số cặp ước?',
        options: [
          '$x - y$ luôn dương',
          '$x - y$ và $x + y$ luôn **cùng tính chẵn–lẻ**',
          '$x + y$ luôn chia hết cho $3$',
          '$x - y$ luôn lẻ',
        ],
        correctIndex: 1,
        explanation: 'Vì $(x + y) - (x - y) = 2y$ chẵn nên $x + y$ và $x - y$ luôn cùng chẵn hoặc cùng lẻ.',
      },
    ],
  },
  'sh-6': {
    title: 'Phản xạ nhanh 1-chạm: Fermat nhỏ & Ước 4k+3',
    subtitle: 'Kiểm tra điều kiện nguyên tố cùng nhau và bổ đề p = 4k+3',
    questions: [
      {
        id: 'sh6-q1',
        prompt: 'Nếu số nguyên tố $p = 4k + 3$ chia hết $a^2 + b^2$ thì kết luận chắc chắn là:',
        options: ['$a = b$', '$p \\mid a$ và $p \\mid b$', '$p \\mid (a + b)$', '$a^2 + b^2 = p$'],
        correctIndex: 1,
        explanation: 'Nếu $p \\nmid a$ thì $p \\nmid b$, theo Fermat nhỏ $a^{4k+2} + b^{4k+2} \\equiv 1 + 1 = 2 \\not\\equiv 0 \\pmod p$, nhưng $a^2 \\equiv -b^2 \\implies a^{4k+2} \\equiv -b^{4k+2}$ (mâu thuẫn).',
      },
      {
        id: 'sh6-q2',
        prompt: 'Định lý Fermat nhỏ $a^{p-1} \\equiv 1 \\pmod p$ chỉ đúng khi có điều kiện nào?',
        options: ['$a > p$', '$p$ nguyên tố và $p \\nmid a$', '$a$ là số lẻ', '$p > 2$'],
        correctIndex: 1,
        explanation: 'Nếu $p \\mid a$ thì $a^{p-1} \\equiv 0 \\pmod p$, không phải $1$.',
      },
    ],
  },
  'sh-7': {
    title: 'Phản xạ nhanh 1-chạm: Bổ đề LTE & Đếm bậc v_p',
    subtitle: 'Kiểm tra công thức Legendre và điều kiện LTE',
    questions: [
      {
        id: 'sh7-q1',
        prompt: 'Số mũ lớn nhất của $2$ chia hết $10!$ (tức $v_2(10!)$) bằng:',
        options: ['$5$', '$7$', '$8$', '$9$'],
        correctIndex: 2,
        explanation: 'Theo công thức Legendre: $\\lfloor 10/2 \\rfloor + \\lfloor 10/4 \\rfloor + \\lfloor 10/8 \\rfloor = 5 + 2 + 1 = 8$.',
      },
      {
        id: 'sh7-q2',
        prompt: 'Trong phòng thi KHTN, khi gặp $v_p(a^n - b^n)$ với $p$ lẻ, $p \\mid a - b$, $p \\nmid a$, có nên dùng thẳng công thức LTE không chứng minh?',
        options: [
          'Nên dùng thẳng',
          'Nên chứng minh lại bằng quy nạp/khai triển nhị thức hoặc viết tường minh biến đổi $(a-b)(a^{n-1}+\\dots)$ để tránh trừ điểm vượt cấp',
          'Chỉ dùng cho $p = 2$',
          'Không cần xét $p \\mid a - b$',
        ],
        correctIndex: 1,
        explanation: 'LTE không nằm trong SGK THCS; viết tường minh bước phân tích hoặc chứng minh bổ đề giúp bảo toàn điểm tuyệt đối.',
      },
    ],
  },
  'sh-8': {
    title: 'Phản xạ nhanh 1-chạm: Bước nhảy Viète',
    subtitle: 'Kiểm tra kỹ thuật sinh nghiệm nhỏ hơn từ phương trình bậc 2',
    questions: [
      {
        id: 'sh8-q1',
        prompt: 'Trong kỹ thuật Bước nhảy Viète cho $x^2 - kxy + y^2 = 1$, nếu chọn $(x_0; y_0)$ với $x_0 \\ge y_0$ và $x_0 + y_0$ nhỏ nhất, nghiệm thứ hai $x_1$ của PT bậc 2 ẩn $x$ thỏa mãn:',
        options: ['$x_1 + x_0 = ky_0$ và $x_1 x_0 = y_0^2 - 1$', '$x_1 + x_0 = y_0$', '$x_1 x_0 = 1$', '$x_1 = 0$ luôn vô nghiệm'],
        correctIndex: 0,
        explanation: 'Áp dụng định lý Viète cho phương trình bậc hai $x^2 - (ky_0)x + (y_0^2 - 1) = 0$.',
      },
      {
        id: 'sh8-q2',
        prompt: 'Sau khi dùng $x_1 = ky_0 - x_0 = \\frac{y_0^2 - 1}{x_0}$ để chứng minh $x_1 < x_0$, bước bắt buộc phải kiểm tra là:',
        options: [
          '$x_1$ có là số nguyên dương không (xét riêng trường hợp $x_1 = 0$ hoặc $x_1 < 0$ để tìm nghiệm gốc)',
          '$x_0$ có chẵn không',
          '$k > 10$',
          'Không cần kiểm tra gì',
        ],
        correctIndex: 0,
        explanation: 'Nghiệm mới $x_1$ có thể bằng $0$ hoặc âm — đó chính là điểm dừng tạo ra nghiệm cơ sở ban đầu.',
      },
    ],
  },
  'ds-1': {
    title: 'Phản xạ nhanh 1-chạm: Đặt 2 ẩn phụ √A, √B',
    subtitle: 'Kiểm tra điều kiện không âm và ghép hằng đẳng thức',
    questions: [
      {
        id: 'ds1-q1',
        prompt: 'Khi đặt $u = \\sqrt{x+1} \\ge 0$ và $v = \\sqrt{1-x} \\ge 0$, mối liên hệ cố định giữa $u^2$ và $v^2$ là:',
        options: ['$u^2 - v^2 = 2$', '$u^2 + v^2 = 2$', '$u^2 v^2 = 1$', '$u + v = 2$'],
        correctIndex: 1,
        explanation: 'Cộng trực tiếp: $u^2 + v^2 = (x + 1) + (1 - x) = 2$.',
      },
      {
        id: 'ds1-q2',
        prompt: 'Tại sao đặt $u = \\sqrt{A}, v = \\sqrt{B}$ bắt buộc phải ghi $u \\ge 0, v \\ge 0$?',
        options: [
          'Để biểu thức đẹp hơn',
          'Để loại ngay các nghiệm $u < 0$ hoặc $v < 0$ khi giải phương trình hệ quả',
          'Vì $\\sqrt{A}$ luôn khác $0$',
          'Để $u + v = 0$',
        ],
        correctIndex: 1,
        explanation: 'Căn bậc hai số học luôn không âm; thiếu $u, v \\ge 0$ dễ nhận nhầm nghiệm ngoại lai.',
      },
    ],
  },
  'ds-2': {
    title: 'Phản xạ nhanh 1-chạm: Hệ PT gom cụm & Bậc 3',
    subtitle: 'Kiểm tra hằng đẳng thức bậc 3 và phân tích nhân tử',
    questions: [
      {
        id: 'ds2-q1',
        prompt: 'Khi gặp $x^3 + y^3 + 3xy = 1$, phân tích nhân tử nào xuất hiện ngay nhân tử $x + y - 1$?',
        options: [
          '$(x+y-1)(x^2 - xy + y^2 + x + y + 1) = 0$',
          '$(x+y-1)(x^2 + y^2) = 0$',
          '$(x-y)(x^2+xy+y^2) = 1$',
          '$(x+y)^3 = 1$',
        ],
        correctIndex: 0,
        explanation: 'Nhớ nhanh: $a^3 + b^3 + c^3 - 3abc = (a+b+c)(a^2+b^2+c^2-ab-bc-ca)$ với $c = -1$.',
      },
      {
        id: 'ds2-q2',
        prompt: 'Khi thấy cụm $(x + y)^2$ và $xy$ cùng xuất hiện ở cả hai phương trình, hướng nhanh nhất là:',
        options: [
          'Rút $y$ theo $x$ từ phương trình bậc 2',
          'Đặt $S = x + y, P = xy$ (kèm $S^2 \\ge 4P$)',
          'Bình phương hai phương trình',
          'Cộng hai phương trình',
        ],
        correctIndex: 1,
        explanation: 'Đặt ẩn phụ tổng–tích $(S; P)$ giúp hạ bậc hệ đối xứng xuống bậc 1 hoặc bậc 2.',
      },
    ],
  },
  'ds-3': {
    title: 'Phản xạ nhanh 1-chạm: AM-GM & Cauchy-Schwarz Engel',
    subtitle: 'Kiểm tra điều kiện áp dụng Engel và ghép hằng số',
    questions: [
      {
        id: 'ds3-q1',
        prompt: 'Với $a, b, c > 0$, áp dụng Cauchy-Schwarz dạng Engel cho $\\frac{a^2}{b+c} + \\frac{b^2}{c+a} + \\frac{c^2}{a+b}$ ta được cận dưới là:',
        options: ['$\\frac{a+b+c}{2}$', '$\\frac{(a+b+c)^2}{2}$', '$\\frac{a+b+c}{3}$', '$a+b+c$'],
        correctIndex: 0,
        explanation: 'Engel cho $\\frac{(a+b+c)^2}{(b+c)+(c+a)+(a+b)} = \\frac{(a+b+c)^2}{2(a+b+c)} = \\frac{a+b+c}{2}$.',
      },
      {
        id: 'ds3-q2',
        prompt: 'Điều kiện bắt buộc phải kiểm tra trước khi viết $\\frac{x_1^2}{a_1} + \\frac{x_2^2}{a_2} \\ge \\frac{(x_1+x_2)^2}{a_1+a_2}$ là:',
        options: ['$x_1, x_2 > 0$', '$a_1, a_2 > 0$ (các mẫu thức phải dương)', '$x_1 = x_2$', '$a_1 + a_2 = 1$'],
        correctIndex: 1,
        explanation: 'Tử số $x_i$ có thể nhận mọi giá trị thực, nhưng các mẫu $a_i$ bắt buộc phải dương.',
      },
    ],
  },
  'ds-4': {
    title: 'Phản xạ nhanh 1-chạm: Hệ ẩn cấu trúc & Nhân tử vô nghiệm',
    subtitle: 'Kiểm tra kỹ thuật đánh giá tam thức vô nghiệm',
    questions: [
      {
        id: 'ds4-q1',
        prompt: 'Để chứng minh $x^2 + xy + y^2 + 1 > 0$ với mọi $x, y \\in \\mathbb{R}$, cách viết chuẩn nhất là:',
        options: [
          'Thử $x = y = 0$ thấy $> 0$',
          '$\\left(x + \\frac{y}{2}\\right)^2 + \\frac{3y^2}{4} + 1 \\ge 1 > 0$',
          'Lấy $\\Delta = y^2 - 4$',
          'Chia hai vế cho $xy$',
        ],
        correctIndex: 1,
        explanation: 'Đưa về tổng các bình phương cộng số dương luôn cho lời giải chặt chẽ tuyệt đối.',
      },
      {
        id: 'ds4-q2',
        prompt: 'Khi nhân tử thứ hai sau khi phân tích là $A(x, y) = 0$ mà không có nghiệm thực, ta cần:',
        options: [
          'Bỏ qua không cần giải thích',
          'Chứng minh rõ $A(x, y) > 0$ (hoặc $< 0$) với mọi $(x; y)$ thỏa ĐKXĐ',
          'Kết luận hệ có vô số nghiệm',
          'Thay $x = 0$ để thử',
        ],
        correctIndex: 1,
        explanation: 'Nếu không chứng minh phần nhân tử còn lại vô nghiệm, bài làm sẽ bị trừ điểm lập luận.',
      },
    ],
  },
  'ds-5': {
    title: 'Phản xạ nhanh 1-chạm: AM-GM ngược dấu',
    subtitle: 'Kiểm tra kỹ thuật tách phần nguyên đảo chiều bất đẳng thức',
    questions: [
      {
        id: 'ds5-q1',
        prompt: 'Vì sao với $\\frac{a^3}{a^2 + b^2}$ ($a, b > 0$) không thể thay thẳng $a^2 + b^2 \\ge 2ab$ vào mẫu?',
        options: [
          'Vì $2ab$ có thể bằng $0$',
          'Vì khi mẫu tăng lên thì phân thức giảm xuống, làm bất đẳng thức đổi chiều thành $\\le$ (ngược chiều cần chứng minh $\\ge$)',
          'Vì $a^3$ không dương',
          'Vì dấu bằng không xảy ra',
        ],
        correctIndex: 1,
        explanation: 'Phải tách $\\frac{a^3}{a^2+b^2} = a - \\frac{ab^2}{a^2+b^2}$, khi đó dấu trừ biến chiều $\\le$ của $\\frac{ab^2}{a^2+b^2} \\le \\frac{ab^2}{2ab} = \\frac{b}{2}$ thành chiều $\\ge$.',
      },
      {
        id: 'ds5-q2',
        prompt: 'Sau khi tách $\\frac{a^3}{a^2+b^2} = a - \\frac{ab^2}{a^2+b^2}$ và dùng $a^2+b^2 \\ge 2ab$, kết quả thu được là:',
        options: ['$\\ge a - \\frac{b}{2}$', '$\\le a - \\frac{b}{2}$', '$\\ge \\frac{a}{2}$', '$\\ge b - \\frac{a}{2}$'],
        correctIndex: 0,
        explanation: 'Cộng vòng quanh $3$ biến sẽ cho $\\sum \\frac{a^3}{a^2+b^2} \\ge \\frac{a+b+c}{2}$.',
      },
    ],
  },
  'ds-6': {
    title: 'Phản xạ nhanh 1-chạm: Cân bằng trọng số điểm rơi',
    subtitle: 'Kiểm tra cách chọn hằng số cho AM-GM nhiều số',
    questions: [
      {
        id: 'ds6-q1',
        prompt: 'Muốn đánh giá $\\sqrt{a} \\le \\dots$ đạt dấu bằng tại $a = \\frac{1}{4}$ bằng AM-GM $2$ số, ta viết:',
        options: [
          '$\\sqrt{a \\cdot 1} \\le \\frac{a + 1}{2}$',
          '$\\sqrt{a \\cdot \\frac{1}{4}} \\le \\frac{a + \\frac{1}{4}}{2} \\iff \\sqrt{a} \\le 2a + \\frac{1}{2}$? (Chính xác: $\\frac{1}{2}\\sqrt{a} \\le \\frac{a+1/4}{2} \\implies \\sqrt{a} \\le a + \\frac{1}{4}$)',
          '$\\sqrt{a \\cdot 4} \\le \\frac{a + 4}{2}$',
          '$\\sqrt{a} \\le a$',
        ],
        correctIndex: 1,
        explanation: 'Tại $a = \\frac{1}{4}$, hai số $a$ và $\\frac{1}{4}$ bằng nhau nên dấu bằng xảy ra đúng tại $a = \\frac{1}{4}$.',
      },
      {
        id: 'ds6-q2',
        prompt: 'Trong Hölder 3 dãy $\\left(\\sum a_i^3\\right)\\left(\\sum b_i^3\\right)\\left(\\sum c_i^3\\right) \\ge \\left(\\sum a_i b_i c_i\\right)^3$, dấu bằng xảy ra khi:',
        options: [
          '$a_i = b_i = c_i$ với mọi $i$',
          'Ba dãy $(a_i), (b_i), (c_i)$ tỉ lệ với nhau từng đôi một',
          '$\\sum a_i = 1$',
          '$a_1 = a_2 = \\dots = a_n$',
        ],
        correctIndex: 1,
        explanation: 'Dấu bằng Hölder xảy ra khi $(a_1:\\dots:a_n) = (b_1:\\dots:b_n) = (c_1:\\dots:c_n)$.',
      },
    ],
  },
  'ds-7': {
    title: 'Phản xạ nhanh 1-chạm: Abel & BĐT Schur',
    subtitle: 'Kiểm tra dạng bậc 3 của Schur và biến đổi p, q, r',
    questions: [
      {
        id: 'ds7-q1',
        prompt: 'Với $a, b, c \\ge 0$, BĐT Schur bậc 3 phát biểu rằng $a^3 + b^3 + c^3 + 3abc$ luôn:',
        options: [
          '$\\le ab(a+b) + bc(b+c) + ca(c+a)$',
          '$\\ge ab(a+b) + bc(b+c) + ca(c+a)$',
          '$\\ge 6abc$',
          '$= (a+b+c)^3$',
        ],
        correctIndex: 1,
        explanation: 'Schur bậc 3: $\\sum a(a-b)(a-c) \\ge 0 \\iff a^3+b^3+c^3+3abc \\ge \\sum_{sym} a^2b$.',
      },
      {
        id: 'ds7-q2',
        prompt: 'Dấu bằng của BĐT Schur bậc 3 ($a, b, c \\ge 0$) xảy ra khi nào?',
        options: [
          'Chỉ khi $a = b = c$',
          'Khi $a = b = c$ HOẶC một biến bằng $0$ và hai biến còn lại bằng nhau (ví dụ $a = 0, b = c$)',
          'Khi $a + b + c = 0$',
          'Không bao giờ xảy ra dấu bằng',
        ],
        correctIndex: 1,
        explanation: 'Nhờ có dấu bằng ở biên $(0; t; t)$, Schur xử lý rất mạnh các BĐT cực trị biên.',
      },
    ],
  },
  'ds-8': {
    title: 'Phản xạ nhanh 1-chạm: Hạ bậc UCT & CS 2 tầng',
    subtitle: 'Kiểm tra phương pháp tiếp tuyến tại điểm rơi',
    questions: [
      {
        id: 'ds8-q1',
        prompt: 'Khi muốn chứng minh $f(a) + f(b) + f(c) \\ge 3f(1)$ với $a + b + c = 3$, phương pháp UCT tìm hằng số $m$ sao cho:',
        options: [
          '$f(x) - f(1) \\ge m(x - 1)$ với mọi $x$ thuộc miền xét',
          '$f(x) = mx$',
          '$f(1) = 0$',
          '$m = 0$',
        ],
        correctIndex: 0,
        explanation: 'Cộng 3 bất đẳng thức lại sẽ triệt tiêu $m[(a-1)+(b-1)+(c-1)] = 0$.',
      },
      {
        id: 'ds8-q2',
        prompt: 'Trong bài thi vào 10 THCS, có được dùng đạo hàm $f\'(x_0)$ trong bài làm chính thức để tìm $m$ không?',
        options: [
          'Được dùng thoải mái',
          'Không; chỉ dùng đạo hàm ở giấy nháp để tìm $m$, còn trong bài làm phải phân tích thành $(x - x_0)^2 \\cdot g(x) \\ge 0$',
          'Chỉ dùng khi $x_0 = 0$',
          'Phải chứng minh bằng tích phân',
        ],
        correctIndex: 1,
        explanation: 'Toán THCS không có đạo hàm nên bài làm chính thức bắt buộc phân tích nhân tử $(x - x_0)^2(\\dots) \\ge 0$.',
      },
    ],
  },
  'hh-1': {
    title: 'Phản xạ nhanh 1-chạm: Trực tâm H & Đường kính AA\'',
    subtitle: 'Kiểm tra hình bình hành BHCA\' và đối xứng của H',
    questions: [
      {
        id: 'hh1-q1',
        prompt: 'Cho $\\triangle ABC$ nhọn nội tiếp $(O)$, trực tâm $H$, đường kính $AA\'$. Tứ giác $BHCA\'$ là hình gì?',
        options: ['Hình thang cân', 'Hình bình hành', 'Hình thoi', 'Hình chữ nhật'],
        correctIndex: 1,
        explanation: 'Vì $BH \\parallel A\'C$ (cùng $\\perp AC$) và $CH \\parallel A\'B$ (cùng $\\perp AB$) nên $BHCA\'$ là hình bình hành.',
      },
      {
        id: 'hh1-q2',
        prompt: 'Điểm đối xứng của trực tâm $H$ qua cạnh $BC$ và qua trung điểm $M$ của $BC$ đều nằm trên:',
        options: ['Đường tròn nội tiếp $(I)$', 'Đường tròn ngoại tiếp $(O)$', 'Đường trung trực $BC$', 'Đường cao $AD$'],
        correctIndex: 1,
        explanation: 'Đối xứng $H$ qua $BC$ là giao $AD \\cap (O)$; đối xứng $H$ qua $M$ chính là $A\' \\in (O)$.',
      },
    ],
  },
  'hh-2': {
    title: 'Phản xạ nhanh 1-chạm: Đường tròn 9 điểm Euler',
    subtitle: 'Kiểm tra vị trí tâm N₉, bán kính R/2 và tỉ lệ Euler',
    questions: [
      {
        id: 'hh2-q1',
        prompt: 'Trên đường thẳng Euler ($O, G, N_9, H$), đẳng thức vectơ nào đúng?',
        options: [
          '$\\overrightarrow{OH} = 2\\overrightarrow{OG}$',
          '$\\overrightarrow{OH} = 3\\overrightarrow{OG} = 2\\overrightarrow{ON_9}$',
          '$\\overrightarrow{OG} = 3\\overrightarrow{OH}$',
          '$N_9$ trùng $G$',
        ],
        correctIndex: 1,
        explanation: '$N_9$ là trung điểm $OH$ và $G$ chia $OH$ theo tỉ số $OG = \\frac{1}{3}OH$.',
      },
      {
        id: 'hh2-q2',
        prompt: 'Bán kính đường tròn 9 điểm Euler $(N_9)$ của tam giác có bán kính ngoại tiếp $R$ bằng:',
        options: ['$R$', '$\\frac{R}{2}$', '$\\frac{R}{3}$', '$2R$'],
        correctIndex: 1,
        explanation: 'Phép vị tự tâm $H$ tỉ số $\\frac{1}{2}$ biến $(O; R)$ thành $(N_9; \\frac{R}{2})$.',
      },
    ],
  },
  'hh-3': {
    title: 'Phản xạ nhanh 1-chạm: Tiếp tuyến – Cát tuyến & MCOD',
    subtitle: 'Kiểm tra tính chất MCOD nội tiếp và góc bằng nhau',
    questions: [
      {
        id: 'hh3-q1',
        prompt: 'Từ $M$ ngoài $(O)$ kẻ tiếp tuyến $MA, MB$ và cát tuyến $MCD$ ($C$ giữa $M, D$). Đẳng thức nào đúng?',
        options: ['$MA^2 = MC \\cdot MD$', '$MA^2 = MC \\cdot CD$', '$MO^2 = MC \\cdot MD$', '$MA = MC + CD$'],
        correctIndex: 0,
        explanation: 'Từ $\\triangle MAC \\sim \\triangle MDA$ (g.g) suy ra $MA^2 = MC \\cdot MD$.',
      },
      {
        id: 'hh3-q2',
        prompt: 'Gọi $H = AB \\cap MO$. Tứ giác nào sau đây chắc chắn nội tiếp?',
        options: ['$CHOD$', '$MAOB$ và $CHOD$', '$ACBD$', '$MHCD$'],
        correctIndex: 1,
        explanation: 'Từ $MH \\cdot MO = MA^2 = MC \\cdot MD$ suy ra $\\triangle MHC \\sim \\triangle MDO$, nên $CHOD$ nội tiếp.',
      },
    ],
  },
  'hh-4': {
    title: 'Phản xạ nhanh 1-chạm: Hàng điểm điều hòa sơ cấp',
    subtitle: 'Kiểm tra hệ thức Newton và Maclaurin',
    questions: [
      {
        id: 'hh4-q1',
        prompt: 'Khi $(A, B; C, D) = -1$ với $I$ là trung điểm $AB$, hệ thức Newton khẳng định:',
        options: ['$IA^2 = IC \\cdot ID$', '$IC^2 = IA \\cdot IB$', '$CA = CB$', '$DA = DB$'],
        correctIndex: 0,
        explanation: 'Từ $\\frac{CA}{CB} = \\frac{DA}{DB}$ biến đổi qua trung điểm $I$ của $AB$ thu được $IA^2 = IC \\cdot ID$.',
      },
      {
        id: 'hh4-q2',
        prompt: 'Trong bài thi THCS, khi gặp hàng điểm điều hòa từ hai tiếp tuyến $SA, SB$ và cát tuyến $SCD$ ($I = AB \\cap CD$), cần trình bày thế nào?',
        options: [
          'Viết tắt "theo hàng điều hòa suy ra..."',
          'Chứng minh trực tiếp $\\frac{IC}{ID} = \\frac{SC}{SD}$ qua tỉ số diện tích / đồng dạng, tránh dùng ký hiệu $(A,B;C,D)=-1$ không chứng minh',
          'Dùng định lý Desargues',
          'Đo trực tiếp trên hình',
        ],
        correctIndex: 1,
        explanation: 'Chứng minh bằng tam giác đồng dạng và tỉ số đoạn thẳng bảo đảm chuẩn SGK THCS.',
      },
    ],
  },
  'hh-5': {
    title: 'Phản xạ nhanh 1-chạm: Đường tròn Nội tiếp (I)',
    subtitle: 'Kiểm tra độ dài tiếp tuyến p - a và góc vuông EF',
    questions: [
      {
        id: 'hh5-q1',
        prompt: 'Đường tròn nội tiếp $(I)$ của $\\triangle ABC$ tiếp xúc $BC, CA, AB$ tại $D, E, F$. Độ dài đoạn $AE = AF$ bằng:',
        options: ['$p - a$', '$p - b$', '$p - c$', '$\\frac{b + c}{2}$'],
        correctIndex: 0,
        explanation: 'Với $p = \\frac{a+b+c}{2}$, ta có $AE = AF = p - a$, $BD = BF = p - b$, $CD = CE = p - c$.',
      },
      {
        id: 'hh5-q2',
        prompt: 'Số đo góc $\\widehat{BIC}$ trong $\\triangle ABC$ bằng:',
        options: ['$90^\\circ - \\frac{\\widehat{A}}{2}$', '$90^\\circ + \\frac{\\widehat{A}}{2}$', '$180^\\circ - \\widehat{A}$', '$2\\widehat{A}$'],
        correctIndex: 1,
        explanation: '$\\widehat{BIC} = 180^\\circ - \\frac{\\widehat{B} + \\widehat{C}}{2} = 90^\\circ + \\frac{\\widehat{A}}{2}$.',
      },
    ],
  },
  'hh-6': {
    title: 'Phản xạ nhanh 1-chạm: Bàng tiếp & Định lý Đinh ba',
    subtitle: 'Kiểm tra tâm đường tròn (B, I, C, I_a) và hệ thức Euler',
    questions: [
      {
        id: 'hh6-q1',
        prompt: 'Gọi $L$ là giao điểm thứ hai của tia phân giác $AI$ với $(O)$. Bốn điểm $B, I, C, I_a$ cùng thuộc đường tròn tâm nào?',
        options: ['Tâm $O$', 'Tâm $L$ bán kính $LB = LC = LI = LI_a$', 'Tâm $I$', 'Trung điểm $BC$'],
        correctIndex: 1,
        explanation: 'Theo Định lý Đinh ba, $LB = LC = LI = LI_a$ và $\\widehat{IBI_a} = \\widehat{ICI_a} = 90^\\circ$.',
      },
      {
        id: 'hh6-q2',
        prompt: 'Hệ thức Euler liên hệ khoảng cách $OI$ theo $R, r$ là:',
        options: ['$OI^2 = R^2 - Rr$', '$OI^2 = R^2 - 2Rr$', '$OI^2 = R^2 + 2Rr$', '$OI = R - r$'],
        correctIndex: 1,
        explanation: '$OI^2 = R^2 - IA \\cdot IL = R^2 - 2Rr$ (chứng minh qua $\\triangle IAF \\sim \\triangle L\'BL$).',
      },
    ],
  },
  'hh-7': {
    title: 'Phản xạ nhanh 1-chạm: Điểm Miquel & Đường thẳng Simson',
    subtitle: 'Kiểm tra 3 hình chiếu thẳng hàng và điểm Miquel của 4 đường',
    questions: [
      {
        id: 'hh7-q1',
        prompt: 'Cho $M$ là một điểm bất kỳ trên đường tròn ngoại tiếp $(O)$ của $\\triangle ABC$. Chân ba đường vuông góc hạ từ $M$ xuống $BC, CA, AB$ có tính chất gì?',
        options: [
          'Tạo thành tam giác đều',
          'Thẳng hàng (đường thẳng Simson)',
          'Đồng quy tại $O$',
          'Nằm trên đường tròn nội tiếp',
        ],
        correctIndex: 1,
        explanation: 'Đó là định lý về đường thẳng Simson (chứng minh bằng cộng góc hai tứ giác nội tiếp).',
      },
      {
        id: 'hh7-q2',
        prompt: 'Điểm Miquel $K$ của $\\triangle ABC$ với $D \\in AC, E \\in AB, M \\in BC$ là giao điểm của:',
        options: ['Ba đường cao', 'Ba đường tròn $(ABM), (ACM), (ADE)$', 'Ba trung tuyến', 'Ba phân giác'],
        correctIndex: 1,
        explanation: 'Giao điểm thứ hai của hai đường tròn bất kỳ trong bộ ba đường tròn cũng nằm trên đường tròn thứ ba.',
      },
    ],
  },
  'hh-8': {
    title: 'Phản xạ nhanh 1-chạm: Điểm cố định & Cực trị Hình học',
    subtitle: 'Kiểm tra dấu hiệu đường kính và đường thẳng qua tâm',
    questions: [
      {
        id: 'hh8-q1',
        prompt: 'Khi cần tìm giá trị lớn nhất của tổng $MA + MB$ với $M$ chạy trên đường thẳng $d$ hoặc đường tròn $(O)$, công cụ hay dùng nhất là:',
        options: [
          'Lấy đối xứng một điểm qua $d$ rồi dùng BĐT tam giác',
          'Tính tọa độ $M$',
          'Dùng định lý Ceva',
          'Đo bằng thước',
        ],
        correctIndex: 0,
        explanation: 'Phép đối xứng biến $MA + MB$ thành $MA\' + MB \\ge A\'B$ (với $M$ là giao $A\'B \\cap d$).',
      },
      {
        id: 'hh8-q2',
        prompt: 'Để chứng minh một đường thẳng di động luôn đi qua điểm cố định (hoặc một đường tròn đi qua điểm cố định), hướng chuẩn nhất là:',
        options: [
          'Vẽ 3 vị trí bất kỳ và đoán giao điểm rồi chứng minh giao điểm đó thỏa mãn với mọi vị trí',
          'Chỉ thử 1 vị trí đặc biệt',
          'Dùng phép quay $360^\\circ$',
          'Lấy trung điểm mọi đoạn thẳng',
        ],
        correctIndex: 0,
        explanation: 'Thử 2 vị trí đặc biệt để tìm ứng viên điểm cố định, sau đó chứng minh tổng quát.',
      },
    ],
  },
  'th-1': {
    title: 'Phản xạ nhanh 1-chạm: Dirichlet & Tam giác hóa',
    subtitle: 'Kiểm tra công thức Dirichlet tổng quát và chia lồng',
    questions: [
      {
        id: 'th1-q1',
        prompt: 'Phân $25$ viên bi vào $4$ hộp bất kỳ. Theo nguyên lý Dirichlet, chắc chắn có ít nhất một hộp chứa ít nhất bao nhiêu viên bi?',
        options: ['$6$', '$7$', '$8$', '$5$'],
        correctIndex: 1,
        explanation: 'Vì $25 = 4 \\cdot 6 + 1$ nên tồn tại hộp có ít nhất $6 + 1 = 7$ viên bi.',
      },
      {
        id: 'th1-q2',
        prompt: 'Một đa giác lồi $n$ đỉnh được chia thành các tam giác không giao nhau bởi các đường chéo không cắt nhau. Số tam giác tạo thành luôn bằng:',
        options: ['$n$', '$n - 1$', '$n - 2$', '$n - 3$'],
        correctIndex: 2,
        explanation: 'Mọi phép tam giác hóa đa giác lồi $n$ đỉnh đều tạo ra đúng $n - 2$ tam giác.',
      },
    ],
  },
  'th-2': {
    title: 'Phản xạ nhanh 1-chạm: Bất biến & Tô màu',
    subtitle: 'Kiểm tra bất biến chẵn lẻ và tô màu bàn cờ',
    questions: [
      {
        id: 'th2-q1',
        prompt: 'Trên bảng viết các số $1, 2, 3, \\dots, 2025$. Mỗi bước xóa $2$ số $a, b$ và viết lại $|a - b|$. Số cuối cùng còn lại trên bảng chắc chắn có tính chất gì?',
        options: ['Là số chẵn', 'Là số lẻ', 'Bằng $0$', 'Chia hết cho $5$'],
        correctIndex: 1,
        explanation: 'Tổng các số thay đổi một lượng $2\\min(a,b)$ (chẵn), nên tính chẵn–lẻ của tổng là bất biến. Tổng đầu $\\frac{2025 \\cdot 2026}{2}$ lẻ nên số cuối cùng phải lẻ.',
      },
      {
        id: 'th2-q2',
        prompt: 'Bàn cờ $8 \\times 8$ bỏ đi $2$ ô ở hai góc đối diện (cùng màu). Có lát kín được bằng các quân domino $1 \\times 2$ không?',
        options: [
          'Có, vì $62$ chẵn',
          'Không, vì mỗi quân domino phủ $1$ ô trắng và $1$ ô đen, nhưng số ô trắng và đen còn lại lệch nhau $2$ ô',
          'Có, nếu xoay dọc quân domino',
          'Tùy vị trí đặt quân đầu tiên',
        ],
        correctIndex: 1,
        explanation: 'Mỗi quân $1 \\times 2$ phủ đúng $1$ trắng $+ 1$ đen; hai góc đối diện của bảng $8 \\times 8$ cùng màu nên còn $32$ ô màu này và $30$ ô màu kia.',
      },
    ],
  },
  'th-3': {
    title: 'Phản xạ nhanh 1-chạm: Nguyên lý Cực hạn',
    subtitle: 'Kiểm tra cách chọn phần tử lớn nhất/nhỏ nhất',
    questions: [
      {
        id: 'th3-q1',
        prompt: 'Điều kiện bắt buộc để áp dụng Nguyên lý Cực hạn cho một tập hợp số thực là:',
        options: [
          'Tập hợp phải vô hạn',
          'Tập hợp phải **hữu hạn và khác rỗng** (hoặc là tập số tự nhiên khác rỗng nếu tìm min)',
          'Các phần tử phải nguyên tố',
          'Các phần tử phải dương',
        ],
        correctIndex: 1,
        explanation: 'Tập vô hạn số thực không nhất thiết có phần tử lớn nhất hoặc nhỏ nhất.',
      },
      {
        id: 'th3-q2',
        prompt: 'Trên bảng $n \\times n$ điền các số sao cho mỗi số bằng trung bình cộng $4$ số kề cạnh. Nếu xét số lớn nhất $M$, ta suy ra:',
        options: [
          'Các số kề $M$ đều nhỏ hơn $M$',
          'Cả $4$ số kề $M$ đều phải bằng $M$, lan ra toàn bảng bằng nhau',
          '$M = 0$',
          'Bảng có tổng bằng $0$',
        ],
        correctIndex: 1,
        explanation: 'Vì mọi số đều $\\le M$, trung bình cộng của chúng bằng $M$ khi và chỉ khi tất cả đều bằng $M$.',
      },
    ],
  },
  'th-4': {
    title: 'Phản xạ nhanh 1-chạm: Đếm hai cách & Chia miền',
    subtitle: 'Kiểm tra công thức bắt tay đồ thị và chặn 2 chiều',
    questions: [
      {
        id: 'th4-q1',
        prompt: 'Trong một phòng có $11$ người, có thể xảy ra trường hợp mỗi người bắt tay với đúng $3$ người khác không?',
        options: [
          'Có thể',
          'Không, vì tổng số bậc $11 \\times 3 = 33$ là số lẻ, trái với tổng bậc bằng $2 \\times \\text{số cái bắt tay}$ (luôn chẵn)',
          'Có nếu mọi người đứng thành vòng tròn',
          'Không đủ dữ kiện',
        ],
        correctIndex: 1,
        explanation: 'Tổng số lượt bắt tay luôn bằng $2$ lần số cặp bắt tay nên phải là số chẵn.',
      },
      {
        id: 'th4-q2',
        prompt: 'Khi giải bài toán *"Tìm $k$ nhỏ nhất sao cho mọi cấu hình đều..."*, nếu chỉ chỉ ra cách dựng với $k = 99$ mà chưa chỉ ra cấu hình xấu nhất cần $\\ge 99$, bài làm sẽ bị:',
        options: [
          'Trọn điểm',
          'Mất khoảng nửa số điểm (thiếu chiều chặn dưới)',
          'Không bị trừ điểm',
          '0 điểm toàn bài',
        ],
        correctIndex: 1,
        explanation: 'Bài toán cực trị tổ hợp luôn bắt buộc làm đủ 2 chiều: chặn dưới ($k \\ge 99$) và chỉ ra cách đạt ($k = 99$).',
      },
    ],
  },
  'th-5': {
    title: 'Phản xạ nhanh 1-chạm: Đồ thị & Ramsey R(3,3) = 6',
    subtitle: 'Kiểm tra bài toán 6 người quen/lạ nhau',
    questions: [
      {
        id: 'th5-q1',
        prompt: 'Trong $6$ người bất kỳ, mỗi cặp hoặc quen nhau hoặc lạ nhau. Theo định lý Ramsey $R(3, 3) = 6$, ta luôn tìm được:',
        options: [
          '$4$ người đôi một quen nhau',
          '$3$ người đôi một quen nhau hoặc $3$ người đôi một lạ nhau',
          '$6$ người quen nhau',
          'Không thể khẳng định',
        ],
        correctIndex: 1,
        explanation: 'Xét $1$ người $A$ nối với $5$ người kia: theo Dirichlet có ít nhất $3$ cạnh cùng màu (ví dụ đỏ); xét $3$ đầu mút đó nếu có cạnh đỏ $\\to \\triangle$ đỏ, không có $\\to \\triangle$ xanh.',
      },
      {
        id: 'th5-q2',
        prompt: 'Với $5$ người thì kết luận *"luôn có $3$ người đôi một quen nhau hoặc $3$ người đôi một lạ nhau"* còn đúng không?',
        options: [
          'Vẫn đúng',
          'Sai! Xếp $5$ người thành ngũ giác đều: các cạnh nối $5$ vòng ngoài tô đỏ (quen), $5$ đường chéo bên trong tô xanh (lạ) thì không có tam giác nào cùng màu',
          'Chỉ đúng nếu có $2$ người quen tất cả',
          'Đúng với mọi $n \\ge 4$',
        ],
        correctIndex: 1,
        explanation: 'Ngũ giác $C_5$ chứng minh $R(3, 3) > 5$, tức $6$ là số nhỏ nhất.',
      },
    ],
  },
  'th-6': {
    title: 'Phản xạ nhanh 1-chạm: Cực trị phân hoạch lớp đồng dư',
    subtitle: 'Kiểm tra kỹ thuật đếm phần tử theo mod m',
    questions: [
      {
        id: 'th6-q1',
        prompt: 'Trong tập $\\{1, 2, \\dots, 100\\}$, muốn chọn nhiều phần tử nhất sao cho không có hai số nào có tổng chia hết cho $3$, ta chọn tối đa bao nhiêu số?',
        options: ['$34$', '$35$', '$67$', '$50$'],
        correctIndex: 1,
        explanation: 'Chia làm 3 lớp mod $3$: dư $0$ ($33$ số), dư $1$ ($34$ số), dư $2$ ($33$ số). Chọn hết lớp dư $1$ ($34$ số) và tối đa $1$ số ở lớp dư $0$ $\\implies 34 + 1 = 35$ số!',
      },
      {
        id: 'th6-q2',
        prompt: 'Khi chứng minh giá trị lớn nhất của tập con thỏa mãn điều kiện, ngoài việc chỉ ra một tập đạt cận trên, ta cần làm gì?',
        options: [
          'Không cần làm thêm gì',
          'Chứng minh mọi tập có nhiều hơn số đó phần tử đều vi phạm (bằng ghép cặp xung đột / Dirichlet)',
          'Liệt kê hết các tập con',
          'Tính trung bình cộng',
        ],
        correctIndex: 1,
        explanation: 'Luôn phải chứng minh đủ 2 chiều: chỉ ra tập mẫu đạt $M$ và chứng minh $|S| \\le M$.',
      },
    ],
  },
};
