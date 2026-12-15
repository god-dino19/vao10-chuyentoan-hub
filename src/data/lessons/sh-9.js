export default {
  id: 'sh-9',
  title: 'Cấp số nguyên ord_p(a), Định lý Thặng dư Trung Hoa (CRT) & Lùi vô hạn',
  part: 1,
  subject: 'Số học',
  level: 'Phân loại 8–10',
  examWeight: '1.5 – 2.0 điểm (Câu phân loại Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  callouts: [
    {
      type: 'intuition',
      title: '1. Trực giác cốt lõi',
      content:
        'Cấp số nguyên $\\operatorname{ord}_m(a)$ đo chu kỳ lặp nhỏ nhất của lũy thừa $a^k$ khi chia cho $m$, biến một phương trình mũ vô tận thành bài toán chia hết hữu hạn của số mũ. Trong khi đó, Định lý Thặng dư Trung Hoa (CRT) ghép nhiều điều kiện chia dư độc lập thành một số nguyên duy nhất, còn phương pháp Lùi vô hạn chứng minh phương trình chỉ có nghiệm tầm thường $(0; 0; 0)$ bằng cách chỉ ra mọi nghiệm khác $0$ đều đẻ ra một nghiệm nhỏ hơn mãi mãi.',
    },
    {
      type: 'theorem',
      title: '2. Từ khóa cốt lõi & Công thức bắt buộc nhớ',
      content:
        '- **Cấp số nguyên (bậc modulo):** Với $\\gcd(a, m) = 1$, $\\operatorname{ord}_m(a)$ là số nguyên dương $d$ nhỏ nhất sao cho $a^d \\equiv 1 \\pmod m$.\n' +
        '- **Tính chất chu kỳ:** $a^k \\equiv 1 \\pmod m \\iff \\operatorname{ord}_m(a) \\mid k$ (chứng minh bằng phép chia có dư $k = qd + r$). Nếu $p$ nguyên tố và $p \\nmid a$, theo Định lý Fermat nhỏ $a^{p-1} \\equiv 1 \\pmod p$ nên $\\operatorname{ord}_p(a) \\mid (p - 1)$.\n' +
        '- **CRT sơ cấp 2 mô-đun:** Nếu $\\gcd(m_1, m_2) = 1$ thì hệ $\\begin{cases} x \\equiv r_1 \\pmod{m_1} \\\\ x \\equiv r_2 \\pmod{m_2} \\end{cases}$ luôn có nghiệm duy nhất theo modulo $m_1 m_2$ (viết $x = m_1 k + r_1$ rồi thế vào phương trình còn lại).\n' +
        '- **Lùi vô hạn (Fermat) / Cực hạn:** Giả sử PT có nghiệm khác $(0; 0; 0)$, chọn bộ nghiệm $(x_0; y_0; z_0)$ có $|x_0| + |y_0| + |z_0|$ nhỏ nhất rồi chứng minh các biến cùng chia hết cho số nguyên tố $p$ để tạo ra bộ nghiệm mới nhỏ hơn thực sự.',
    },
    {
      type: 'mindset',
      title: '3. Dấu hiệu nhận diện & Mẹo nhìn hướng giải trong 2 phút đầu',
      content:
        '- **PT nghiệm nguyên dạng mũ** ($3^x - 2^y = 29$): Thử ngay các số mũ nhỏ ($x = 1, 2$ hoặc $y = 1, 2$), lấy mod $3, 4, 8$ để khóa tính chẵn lẻ của ẩn mũ; sau đó lấy mod theo lũy thừa bậc cao ($9$ hoặc $8$) để ép chu kỳ số mũ, rồi chọn số nguyên tố $p$ (như $7$ vì $2^3 \\equiv 1 \\pmod 7$) truyền mâu thuẫn ngược về tính chẵn lẻ.\n' +
        '- **PT đồng bậc dạng $ax^3 + by^3 + cz^3 = dxyz$:** Bật ngay **Lùi vô hạn** theo ước nguyên tố $p$.\n' +
        '- **Chứng minh tồn tại $n$ số nguyên liên tiếp đều là hợp số / chia hết cho $p_i^2$:** Dựng hệ đồng dư **CRT**.',
    },
    {
      type: 'warning',
      title: '4. Bẫy mất điểm oan phòng thi KHTN',
      content:
        '- **Dùng ký hiệu $\\operatorname{ord}$ không chứng minh lại:** Trong bài thi THCS, nên viết tường minh các số dư $r = k - qd$ và câu *"vì $d$ nhỏ nhất nên $r = 0$"* để tránh bị trừ điểm vượt cấp.\n' +
        '- **Quên xét số mũ nhỏ trước khi mod lũy thừa cao:** $2^y \\equiv 0 \\pmod 8$ chỉ đúng khi $y \\ge 3$; nếu nhảy thẳng vào mod $8$ sẽ bỏ sót nghiệm $y = 1, 2$.\n' +
        '- **Dùng CRT khi các mô-đun chưa nguyên tố cùng nhau:** CRT chỉ bảo đảm nghiệm duy nhất theo tích các mô-đun khi $\\gcd(m_i, m_j) = 1$ đôi một; nếu chưa nguyên tố cùng nhau phải kiểm tra điều kiện tương thích số dư.',
    },
  ],
  examples: [
    {
      id: 'sh9-ex1',
      title: 'Ví dụ 1 (Đề thi vào 10 Chuyên KHTN – Vòng 2)',
      statement:
        'Tìm tất cả các cặp số nguyên dương $(x; y)$ thỏa mãn:\n$$3^x + 29 = 2^y.$$',
      hint: 'Thử $y \\le 5$, xét mod $3$ khóa $y$ chẵn/lẻ, sau đó xét mod $9$ (với $x \\ge 2$) và mod $7$ để tạo mâu thuẫn.',
      solution:
        'Xét các giá trị nhỏ của số mũ:\n' +
        '- Nếu $y \\le 5$ thì $2^y \\le 32$. Thử $y \\in \\{1, 2, 3, 4, 5\\}$ thấy không có $3^x = 2^y - 29 > 0$ nào thỏa mãn (vì $2^5 - 29 = 3 = 3^1$, tức $y = 5, x = 1$ thỏa mãn!).\n' +
        '*(Kiểm tra kỹ: $y=5 \\implies 2^5 - 29 = 3 \\implies x = 1$, vậy $(1; 5)$ là nghiệm!)*\n' +
        '- Xét $x = 1$: $2^y = 32 \\implies y = 5$ (thỏa mãn).\n' +
        '- Với mọi $x \\ge 1$: lấy mod $3$ có $2^y = 3^x + 29 \\equiv 2 \\pmod 3 \\implies (-1)^y \\equiv -1 \\pmod 3 \\implies y$ **lẻ**.\n\n' +
        'Xét $x \\ge 2$: khi đó $9 \\mid 3^x$, nên $2^y \\equiv 29 \\equiv 2 \\pmod 9$.\n' +
        'Kiểm tra chu kỳ số dư của $2^k$ khi chia cho $9$: $2^1 \\equiv 2$, $2^2 \\equiv 4$, $2^3 \\equiv 8$, $2^4 \\equiv 7$, $2^5 \\equiv 5$, $2^6 \\equiv 1 \\pmod 9$.\n' +
        'Viết $y = 6k + r$ ($0 \\le r < 6$), ta có $2^y \\equiv 2^r \\equiv 2 \\pmod 9 \\implies r = 1$, tức là $y = 6k + 1$ ($k \\ge 1$ vì $y > 5$).\n\n' +
        'Nhận thấy $2^3 = 8 \\equiv 1 \\pmod 7$, nên với $y = 6k + 1$ ta có:\n' +
        '$$2^y = 2 \\cdot (2^3)^{2k} \\equiv 2 \\cdot 1^{2k} = 2 \\pmod 7.$$\n' +
        'Thay vào phương trình ban đầu và lưu ý $29 \\equiv 1 \\pmod 7$:\n' +
        '$$3^x = 2^y - 29 \\equiv 2 - 1 = 1 \\pmod 7.$$\n' +
        'Kiểm tra chu kỳ của $3^x \\pmod 7$: $3^1 \\equiv 3, 3^2 \\equiv 2, 3^3 \\equiv 6, 3^4 \\equiv 4, 3^5 \\equiv 5, 3^6 \\equiv 1 \\pmod 7 \\implies 6 \\mid x$, suy ra $x$ là **số chẵn** ($x = 2m$).\n\n' +
        'Nhưng khi $x = 2m$ chẵn thì $3^x = 9^m \\equiv 1 \\pmod 4$, còn $29 \\equiv 1 \\pmod 4 \\implies 2^y = 3^x + 29 \\equiv 2 \\pmod 4$, suy ra $y = 1$ (vô lý vì $y > 5$).\n\n' +
        'Vậy cặp số nguyên dương duy nhất thỏa mãn phương trình là $(x; y) = (1; 5)$.',
    },
    {
      id: 'sh9-ex2',
      title: 'Ví dụ 2 (Lùi vô hạn Fermat)',
      statement:
        'Tìm tất cả các bộ ba số nguyên $(x; y; z)$ thỏa mãn:\n$$x^3 + 3y^3 + 9z^3 = 9xyz.$$',
      hint: 'Chọn bộ nghiệm $(x_0; y_0; z_0)$ khác $(0;0;0)$ có $|x_0| + |y_0| + |z_0|$ nhỏ nhất; chứng minh lần lượt $3 \\mid x_0$, $3 \\mid y_0$, $3 \\mid z_0$.',
      solution:
        'Dễ thấy $(0; 0; 0)$ là một nghiệm. Giả sử phương trình có nghiệm nguyên khác $(0; 0; 0)$. Trong tất cả các bộ nghiệm nguyên $(x; y; z) \\neq (0; 0; 0)$, chọn bộ nghiệm $(x_0; y_0; z_0)$ có tổng giá trị tuyệt đối $|x_0| + |y_0| + |z_0|$ nhỏ nhất (khi đó $|x_0| + |y_0| + |z_0| > 0$).\n\n' +
        'Từ $x_0^3 = 9x_0y_0z_0 - 3y_0^3 - 9z_0^3$, suy ra $x_0^3$ chia hết cho $3$. Vì $3$ là số nguyên tố nên $3 \\mid x_0$. Đặt $x_0 = 3x_1$ ($x_1 \\in \\mathbb{Z}$), thay vào phương trình:\n' +
        '$$27x_1^3 + 3y_0^3 + 9z_0^3 = 27x_1y_0z_0 \\iff 9x_1^3 + y_0^3 + 3z_0^3 = 9x_1y_0z_0.$$\n' +
        'Suy ra $3 \\mid y_0^3 \\implies 3 \\mid y_0$. Đặt $y_0 = 3y_1$ ($y_1 \\in \\mathbb{Z}$), thay tiếp vào phương trình trên:\n' +
        '$$9x_1^3 + 27y_1^3 + 3z_0^3 = 27x_1y_1z_0 \\iff 3x_1^3 + 9y_1^3 + z_0^3 = 9x_1y_1z_0.$$\n' +
        'Suy ra $3 \\mid z_0^3 \\implies 3 \\mid z_0$. Đặt $z_0 = 3z_1$ ($z_1 \\in \\mathbb{Z}$), thay vào rồi chia hai vế cho $3$:\n' +
        '$$x_1^3 + 3y_1^3 + 9z_1^3 = 9x_1y_1z_1.$$\n' +
        'Vậy $(x_1; y_1; z_1)$ cũng là một nghiệm nguyên khác $(0; 0; 0)$ và có:\n' +
        '$$|x_1| + |y_1| + |z_1| = \\frac{|x_0| + |y_0| + |z_0|}{3} < |x_0| + |y_0| + |z_0|,$$\n' +
        'mâu thuẫn với cách chọn cực tiểu. Vậy phương trình có nghiệm nguyên duy nhất là $(0; 0; 0)$.',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Cấp số nguyên & CRT',
    subtitle: 'Kiểm tra ước của φ(p) và điều kiện tương thích CRT',
    questions: [
      {
        id: 'sh9-q1',
        prompt: 'Để tìm $\\operatorname{ord}_{13}(2)$, cần kiểm tra tối đa những số mũ nào?',
        options: [
          'Mọi số từ $1$ đến $13$',
          'Các ước của $12$: $\\{1, 2, 3, 4, 6, 12\\}$',
          'Chỉ $2$ và $12$',
          'Các số nguyên tố nhỏ hơn $13$',
        ],
        correctIndex: 1,
        explanation: 'Vì $13$ là số nguyên tố nên theo Fermat nhỏ $\\operatorname{ord}_{13}(2)$ là ước của $13 - 1 = 12$. Thử nhanh: $2^1=2, 2^2=4, 2^3=8, 2^4\\equiv 3, 2^6\\equiv 12 \\equiv -1 \\implies \\operatorname{ord}_{13}(2) = 12$.',
      },
      {
        id: 'sh9-q2',
        prompt: 'Hệ đồng dư $\\begin{cases} x \\equiv 3 \\pmod 4 \\\\ x \\equiv 5 \\pmod 6 \\end{cases}$ có áp dụng trực tiếp CRT được không và hệ có nghiệm hay vô nghiệm?',
        options: [
          'Áp dụng trực tiếp CRT, nghiệm duy nhất mod $24$',
          'Không áp dụng trực tiếp CRT vì $\\gcd(4, 6) = 2 > 1$, nhưng hệ vẫn có nghiệm duy nhất theo mod $12$ là $x \\equiv 11 \\pmod{12}$',
          'Hệ vô nghiệm vì $\\gcd(4, 6) = 2$',
          'Hệ có nghiệm $x \\equiv 7 \\pmod{12}$',
        ],
        correctIndex: 1,
        explanation: 'Cả hai phương trình đều cho $x \\equiv 1 \\pmod 2$ (tương thích mod $2$), giải ra $x = 4k+3 \\equiv 5 \\pmod 6 \\implies 4k \\equiv 2 \\pmod 6 \\implies k \\equiv 2 \\pmod 3 \\implies x \\equiv 11 \\pmod{12}$.',
      },
    ],
  },
  mindMap: {
    nodes: [
      { id: 'root', label: 'ord_p(a), CRT & Lùi vô hạn', level: 0, x: 320, y: 20 },
      { id: 'n1', label: 'Cấp số nguyên ord', level: 1, x: 80, y: 140 },
      { id: 'n2', label: 'CRT sơ cấp', level: 1, x: 320, y: 140 },
      { id: 'n3', label: 'Lùi vô hạn Fermat', level: 1, x: 560, y: 140 },
      { id: 'n1-1', label: 'a^k ≡ 1 ⇔ ord | k; ord | (p−1)', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: 'gcd(m₁, m₂) = 1 ⇒ duy nhất mod m₁m₂', level: 2, x: 300, y: 260 },
      { id: 'n3-1', label: 'Chọn cực tiểu |x₀|+|y₀|+|z₀| rồi chia p', level: 2, x: 560, y: 260 },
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
