export default {
  id: 'th-1',
  title: 'Nguyên lý Dirichlet & Tam giác hóa đa giác',
  part: 3,
  subject: 'Tổ hợp',
  level: 'Nền tảng',
  examWeight: '1.0 điểm (Câu IV Vòng 1 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  summary30s: {
    examTarget: 'Câu IV Vòng 1 hoặc Vòng 2 Chuyên KHTN (1.0 điểm)',
    coreIdea: 'Nếu xếp $n$ đối tượng vào $k$ chuồng thì có ít nhất $1$ chuồng chứa $\\ge \\lceil n/k \\rceil$ đối tượng (hoặc tổng $S$ gồm $n$ số thì có số $\\le S/n$); khi chia đa giác $k$ đỉnh có $n$ điểm trong thành các tam giác rời nhau, hãy đếm tổng góc theo $2$ cách.',
  },
  symbolGlossary: [
    {
      symbol: '$\\lceil x \\rceil$',
      meaning: 'Hàm trần — số nguyên nhỏ nhất không bé hơn $x$.',
      example: '$\\lceil 11/10 \\rceil = 2$; xếp $25$ viên bi vào $4$ hộp thì có hộp chứa ít nhất $\\lceil 25/4 \\rceil = 7$ viên.',
    },
    {
      symbol: 'Tổng tiền tố $S_k$',
      meaning: 'Tổng của $k$ phần tử đầu tiên trong dãy: $S_k = a_1 + a_2 + \\dots + a_k$.',
      example: 'Với dãy $3, 5, 2$: $S_1 = 3,\\; S_2 = 8,\\; S_3 = 10$. Nếu $S_3 \\equiv S_1 \\pmod{7}$ thì $a_2 + a_3 = S_3 - S_1 \\vdots 7$.',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Chọn $5$ số nguyên bất kỳ',
    statement: 'Chứng minh rằng trong $5$ số nguyên bất kỳ luôn chọn được $2$ số có hiệu chia hết cho $4$.',
    steps: [
      'Khi chia một số nguyên cho $4$, có đúng $4$ số dư có thể xảy ra là $0, 1, 2, 3$ (tạo thành $4$ "chuồng").',
      'Ta có $5$ số nguyên (tương ứng $5$ "chim bồ câu") xếp vào $4$ chuồng số dư trên.',
      'Theo nguyên lý Dirichlet, chắc chắn có ít nhất $2$ số rơi vào cùng một chuồng, tức là có cùng số dư khi chia cho $4$.',
      'Hiệu của $2$ số có cùng số dư khi chia cho $4$ luôn chia hết cho $4$.',
    ],
  },
  mustProveBox: [
    'Công thức đếm số tam giác $T = 2n + k - 2$ KHÔNG có trong SGK — trong bài thi Chuyên KHTN bắt buộc phải viết 3 dòng đếm tổng góc theo hai cách ($T \\cdot 180^\\circ = n \\cdot 360^\\circ + (k - 2) \\cdot 180^\\circ$).',
    'Với bài toán hình học tổ hợp hỏi diện tích tam giác $\\le S_0$, luôn phải xét riêng trường hợp có $3$ điểm thẳng hàng (tạo tam giác suy biến diện tích $0$) trước khi tam giác hóa.',
  ],
  mistakeCompare: [
    {
      wrong: 'Viết thẳng "Áp dụng công thức tam giác hóa $T = 2n + k - 2 = 2\\cdot 100 + 5 - 2 = 203$" mà không giải thích.',
      right: 'Tính tổng số đo góc của $T$ tam giác theo 2 cách: $T \\cdot 180^\\circ = 100 \\cdot 360^\\circ + (5 - 2) \\cdot 180^\\circ \\implies T = 203$.',
    },
    {
      wrong: 'Chia đa giác ngay khi đề chưa cho giả thiết "không có $3$ điểm nào thẳng hàng".',
      right: 'Chia $2$ trường hợp: TH1 có $3$ điểm thẳng hàng ($S = 0 \\le 1$); TH2 không có $3$ điểm thẳng hàng mới tam giác hóa.',
    },
  ],
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào công thức',
      content: `- **Nguyên lý Dirichlet (Nhốt chim bồ câu):** Nếu bạn có $11$ chú chim bồ câu mà chỉ có $10$ cái chuồng, chắc chắn phải có ít nhất một chuồng nhốt từ $2$ chú trở lên. Tương tự, nếu $20$ miếng bánh có tổng khối lượng $200\\text{ g}$, chắc chắn có ít nhất $1$ miếng nặng không quá $10\\text{ g}$ (trung bình cộng).
- **Tam giác hóa đa giác:** Hãy tưởng tượng bạn cắt một chiếc bánh hình ngũ giác thành các miếng tam giác nhỏ quanh $100$ hạt đậu đặt bên trong. Quanh mỗi hạt đậu, các góc chụm lại thành một vòng tròn $360^\\circ$, còn ở $5$ góc bánh ngoài cùng thì cộng lại bằng tổng $5$ góc của ngũ giác ($540^\\circ$). Cộng tất cả góc lại rồi chia cho $180^\\circ$, bạn đếm ra ngay số miếng tam giác mà không cần vẽ hết!`,
    },
    {
      type: 'theorem',
      title: 'Kiến thức cốt lõi',
      content: `- **Nguyên lý Dirichlet:**
  - *Dạng số nguyên:* Xếp $n$ đối tượng vào $k$ hộp thì có ít nhất một hộp chứa $\\ge \\lceil n/k \\rceil$ đối tượng.
  - *Dạng trung bình:* Nếu tổng của $n$ số thực bằng $S$ thì tồn tại ít nhất một số $\\le S/n$ và ít nhất một số $\\ge S/n$.
- **Tam giác hóa đa giác lồi:** Chia đa giác lồi $k$ đỉnh có $n$ điểm bên trong (không $3$ điểm nào thẳng hàng) thành các tam giác rời nhau nhận $n + k$ điểm làm đỉnh luôn tạo ra đúng $T = 2n + k - 2$ tam giác.
  *(Chứng minh $3$ dòng bằng tổng góc: $T \\cdot 180^\\circ = n \\cdot 360^\\circ + (k - 2) \\cdot 180^\\circ \\implies T = 2n + k - 2$).*`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy câu hỏi *"chứng minh tồn tại tam giác có diện tích $\\le S_0$"*:** Xét $2$ trường hợp (có $3$ điểm thẳng hàng $\\implies S = 0$; không có $3$ điểm thẳng hàng $\\implies$ tam giác hóa đa giác để đếm số tam giác rồi lấy diện tích tổng chia cho số tam giác).
- **Thấy yêu cầu *"tồn tại một nhóm số có tổng chia hết cho $n$"*:** Lập ngay $n$ tổng tiền tố $S_1 = a_1,\\; S_2 = a_1+a_2,\\; \\dots,\\; S_n = a_1+\\dots+a_n$ rồi xét số dư $\\pmod{n}$.`,
    },
    {
      type: 'warning',
      title: 'Bẫy mất điểm oan phòng thi',
      content: `- **Áp dụng thẳng công thức $T = 2n + k - 2$ mà không chứng minh:** Đây không phải định lý trong SGK nên sẽ bị trừ điểm trình bày! Luôn viết $3$ dòng đếm tổng góc theo hai cách.
- **Quên xét trường hợp có $3$ điểm thẳng hàng** khi đề bài không cho sẵn giả thiết không có $3$ điểm nào thẳng hàng.`,
    },
  ],
  examples: [
    {
      id: 'th1-ex1',
      title: 'Ví dụ 1 (Đề kiểm tra KHTN 2023 Vòng 1 Đợt 1 – Câu IV)',
      statement: `Cho hình chữ nhật $ABCD$ kích thước $4 \\times 5\\text{ cm}^2$. Cho $9$ điểm phân biệt bên trong hình chữ nhật. Chứng minh tồn tại một tam giác có $3$ đỉnh thuộc $13$ điểm (gồm $A, B, C, D$ và $9$ điểm đã cho) có diện tích $\\le 1\\text{ cm}^2$.`,
      hint: `Xét $2$ trường hợp: có $3$ điểm thẳng hàng (tạo tam giác suy biến diện tích $0 \\le 1$) và không có $3$ điểm nào thẳng hàng (nối $AC$ được $2$ tam giác, thêm $9$ điểm bên trong làm tăng thêm $2 \\cdot 9 = 18$ tam giác $\\implies 20$ tam giác).`,
      solution: `- **Trường hợp 1:** Nếu trong $13$ điểm đã cho có $3$ điểm thẳng hàng, thì tam giác (suy biến) tạo bởi $3$ điểm đó có diện tích bằng $0 \\le 1\\text{ cm}^2$ (thỏa mãn).
- **Trường hợp 2:** Không có $3$ điểm nào trong $13$ điểm thẳng hàng. Thực hiện chia hình chữ nhật $ABCD$ thành các tam giác rời nhau có đỉnh là $13$ điểm đã cho:
  - Bắt đầu bằng đường chéo $AC$ chia $ABCD$ thành $2$ tam giác.
  - Lần lượt xét từng điểm trong $9$ điểm bên trong: khi thêm $1$ điểm nằm trong một tam giác hiện có và nối tới $3$ đỉnh của tam giác đó, số tam giác tăng thêm $3 - 1 = 2$ tam giác.
  - Sau $9$ điểm, tổng số tam giác rời nhau tạo thành là $2 + 2 \\cdot 9 = 20$ tam giác.
- Tổng diện tích của $20$ tam giác này bằng diện tích hình chữ nhật $ABCD$, tức là $4 \\times 5 = 20\\text{ cm}^2$.
- Theo nguyên lý Dirichlet dạng trung bình, tồn tại ít nhất một tam giác có diện tích không vượt quá $\\frac{20}{20} = 1\\text{ cm}^2$ (đpcm).`,
      whyBox:
        'Tại sao trong bài hình chữ nhật $4 \\times 5$ có $9$ điểm bên trong lại phải tách thành $20$ tam giác rời nhau? Vì diện tích hình chữ nhật là $20\\text{ cm}^2$: muốn nguyên lý Dirichlet dạng trung bình chốt ra $\\le 1\\text{ cm}^2$, ta cần tổng số tam giác rời nhau đúng bằng $\\frac{20}{1} = 20$! Cách nối dần từng điểm vào tam giác chứa nó (mỗi điểm tăng thêm $2$ tam giác) chứng minh cực chặt mà không cần nhắc công thức ngoài SGK.',
    },
    {
      id: 'th1-ex2',
      title: 'Ví dụ 2 (Đề chính thức Chuyên KHTN 2026 Vòng 1 – Câu IV)',
      statement: `Có $100$ điểm phân biệt trong một ngũ giác lồi, các điểm này cùng $5$ đỉnh của ngũ giác tạo thành $105$ điểm trong đó không có $3$ điểm nào thẳng hàng. Biết rằng ngũ giác được chia hoàn toàn thành những tam giác được tạo bởi các đoạn thẳng nối giữa $2$ trong $105$ điểm trên sao cho:
(i) Không có $2$ đoạn thẳng nào có điểm chung (ngoại trừ các đầu mút của chúng);
(ii) Mỗi tam giác không chứa bất kì điểm nào ở bên trong nó.
Tính số tam giác thỏa mãn những yêu cầu trên.`,
      hint: `Đừng áp dụng thuộc lòng công thức $2n + k - 2$; hãy tính tổng tất cả các góc của $T$ tam giác theo hai cách: $T \\cdot 180^\\circ$ và tổng góc quanh $100$ điểm trong + $5$ đỉnh ngũ giác.`,
      solution: `- Giả sử ngũ giác được chia thành $T$ tam giác thỏa mãn điều kiện đề bài. Tổng số đo các góc của tất cả $T$ tam giác là:
$$S = T \\cdot 180^\\circ$$
- Mặt khác, ta đếm tổng số đo các góc của $T$ tam giác theo các đỉnh của chúng:
  - Quanh mỗi điểm trong $100$ điểm bên trong ngũ giác, các góc của các tam giác kề với điểm đó ghép khít thành một góc đầy $360^\\circ$. Tổng góc tại $100$ điểm là $100 \\cdot 360^\\circ$.
  - Tại $5$ đỉnh của ngũ giác lồi, các góc của các tam giác kề với các đỉnh ghép khít thành $5$ góc trong của ngũ giác lồi, có tổng bằng $(5 - 2) \\cdot 180^\\circ = 540^\\circ$.
- Suy ra:
$$T \\cdot 180^\\circ = 100 \\cdot 360^\\circ + 540^\\circ \\implies T = 200 + 3 = 203$$
- Vậy số tam giác tạo thành là $203$ tam giác.`,
      whyBox:
        'Tại sao đề bài KHTN 2026 lại cho kỹ hai điều kiện (i) không có $2$ đoạn cắt nhau ngoài đầu mút và (ii) mỗi tam giác không chứa điểm nào bên trong? Đó chính là 2 điều kiện đảm bảo các tam giác **lát kín hoàn toàn** ngũ giác mà không chồng chéo, nhờ đó quanh mỗi điểm trong có tổng góc đúng $360^\\circ$ và tại $5$ đỉnh tổng góc đúng $540^\\circ$!',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh: Dirichlet & Tam giác hóa đa giác',
    questions: [
      {
        id: 'th1-q1',
        prompt: 'Một đa giác lồi $6$ đỉnh (lục giác) chứa $10$ điểm bên trong sao cho không có $3$ điểm nào thẳng hàng. Khi chia kín thành các tam giác rời nhau, số tam giác tạo thành là:',
        options: ['$20$', '$22$', '$24$', '$26$'],
        correctIndex: 2,
        explanation: '$T \\cdot 180^\\circ = 10 \\cdot 360^\\circ + (6 - 2) \\cdot 180^\\circ \\implies T = 20 + 4 = 24$ tam giác.',
      },
      {
        id: 'th1-q2',
        prompt: 'Để chứng minh trong dãy $a_1, a_2, \\dots, a_n$ luôn có một đoạn liên tiếp có tổng chia hết cho $n$, ta dùng Dirichlet cho tập nào?',
        options: [
          '$n$ phần tử $a_1, a_2, \\dots, a_n$',
          '$n$ tổng tiền tố $S_1, S_2, \\dots, S_n$ khi chia cho $n$',
          '$n + 1$ số tự nhiên đầu tiên',
          'Các cặp $(a_i, a_j)$',
        ],
        correctIndex: 1,
        explanation: 'Nếu không có $S_i \\vdots n$, thì $n$ tổng $S_1, \\dots, S_n$ chỉ nhận $n - 1$ số dư khác $0$, nên có $S_j - S_i \\vdots n$.',
      },
      {
        id: 'th1-q3',
        prompt: 'Cần chọn ít nhất bao nhiêu điểm từ một hình vuông cạnh $2\\text{ cm}$ để chắc chắn có $2$ điểm cách nhau không quá $\\sqrt{2}\\text{ cm}$?',
        options: ['$3$', '$4$', '$5$', '$6$'],
        correctIndex: 2,
        explanation: 'Chia hình vuông $2 \\times 2$ thành $4$ hình vuông nhỏ $1 \\times 1$ (đường chéo $\\sqrt{2}$). Theo Dirichlet, cần $4 + 1 = 5$ điểm.',
      },
    ],
  },
  exercises: [
    {
      id: 'th1-bt1',
      title: 'Bài 1 (KHTN 2025–2026 Vòng 1 Đợt 1 – Tổng tiền tố)',
      source: 'Đề khảo sát KHTN 2025–2026 Vòng 1 Đợt 1 – Câu IV',
      statement: `Cho $n \\ge 1$ nguyên dương và $a_1, a_2, \\dots, a_n$ là những số nguyên dương. Chứng minh rằng ta có thể tô xanh một số số trong dãy sao cho tổng các số được tô xanh chia hết cho $n$.`,
      hints: [
        'Lập $n$ tổng tiền tố $S_1 = a_1,\\; S_2 = a_1 + a_2,\\; \\dots,\\; S_n = a_1 + \\dots + a_n$.',
        'Xét số dư của $n$ tổng này khi chia cho $n$: nếu có $S_i \\vdots n$ thì tô xanh $a_1, \\dots, a_i$; ngược lại áp dụng Dirichlet cho $n - 1$ số dư khác $0$.',
      ],
      solution: `**Bước 1:** Xét $n$ tổng tiền tố sau:
$$S_1 = a_1, \\quad S_2 = a_1 + a_2, \\quad \\dots, \\quad S_n = a_1 + a_2 + \\dots + a_n$$

**Bước 2:** Xét hai trường hợp khi chia các tổng $S_1, S_2, \\dots, S_n$ cho $n$:
- **Trường hợp 1:** Tồn tại một tổng $S_k$ chia hết cho $n$. Khi đó chỉ cần tô xanh $k$ số đầu tiên $a_1, a_2, \\dots, a_k$ là xong.
- **Trường hợp 2:** Không có tổng nào chia hết cho $n$. Khi đó $n$ số $S_1, S_2, \\dots, S_n$ chỉ có thể nhận các số dư trong tập $\\{1, 2, \\dots, n - 1\\}$ gồm $n - 1$ giá trị. Theo nguyên lý Dirichlet, tồn tại hai chỉ số $1 \\le i < j \\le n$ sao cho $S_i$ và $S_j$ có cùng số dư khi chia cho $n$.

**Bước 3:** Khi đó hiệu $S_j - S_i = a_{i+1} + a_{i+2} + \\dots + a_j$ chia hết cho $n$. Ta chỉ cần tô xanh các số $a_{i+1}, \\dots, a_j$ (đpcm).`,
    },
    {
      id: 'th1-bt2',
      title: 'Bài 2 (Dirichlet ghép cặp nguyên tố cùng nhau)',
      source: 'Đề kiểm tra KHTN – Dirichlet ghép cặp',
      statement: `Chọn $n + 1$ số nguyên dương bất kỳ từ tập $\\{1, 2, \\dots, 2n\\}$. Chứng minh rằng trong các số đã chọn luôn tồn tại hai số nguyên tố cùng nhau.`,
      hints: [
        'Chia tập $\\{1, 2, \\dots, 2n\\}$ thành $n$ cặp số tự nhiên liên tiếp: $\\{1, 2\\}, \\{3, 4\\}, \\dots, \\{2n-1, 2n\\}$.',
        'Áp dụng nguyên lý Dirichlet cho $n + 1$ số rơi vào $n$ cặp, rồi chứng minh hai số nguyên liên tiếp luôn nguyên tố cùng nhau.',
      ],
      solution: `**Bước 1:** Chia tập $\\{1, 2, \\dots, 2n\\}$ thành $n$ nhóm (cặp) rời nhau gồm hai số nguyên liên tiếp:
$$A_1 = \\{1, 2\\}, \\quad A_2 = \\{3, 4\\}, \\quad \\dots, \\quad A_n = \\{2n - 1, 2n\\}$$

**Bước 2:** Ta chọn $n + 1$ số phân biệt từ $n$ nhóm trên. Theo nguyên lý Dirichlet, phải có ít nhất một nhóm $A_k = \\{2k - 1, 2k\\}$ bị chọn cả $2$ số.

**Bước 3:** Gọi $d = \\gcd(2k - 1, 2k)$. Khi đó $d \\mid 2k - (2k - 1) = 1 \\implies d = 1$. Vậy hai số đó nguyên tố cùng nhau (đpcm).`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Dirichlet & Tam giác hóa đa giác', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Nguyên lý Dirichlet', level: 1, x: 70, y: 140 },
      { id: 'n2', label: 'Tam giác hóa đa giác', level: 1, x: 430, y: 140 },
      { id: 'n1-1', label: 'n thỏ vào k chuồng ⇒ ⌈n/k⌉', level: 2, x: 10, y: 260 },
      { id: 'n1-2', label: 'Tổng S gồm n số ⇒ có số ≤ S/n', level: 2, x: 185, y: 260 },
      { id: 'n2-1', label: 'Đếm góc 2 cách: T = 2n + k - 2', level: 2, x: 430, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'n1', target: 'n1-1' },
      { id: 'e4', source: 'n1', target: 'n1-2' },
      { id: 'e5', source: 'n2', target: 'n2-1' },
    ],
  },
};
