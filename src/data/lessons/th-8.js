export default {
  id: 'th-8',
  title: 'Hình học Tổ hợp (Bao lồi, Phủ hình, Cắt ghép & Điểm lưới)',
  part: 3,
  subject: 'Tổ hợp',
  level: 'Phân loại 8–10',
  examWeight: '1.5 – 2.0 điểm (Câu IV Vòng 1 & Câu cuối Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  labId: 'comb-convex-hull',
  labPrompt: 'Kéo các điểm đỏ và xanh trên mặt phẳng để quan sát bao lồi $\\mathcal{H}$ tự động bọc quanh tập điểm và đường thẳng dịch khoảng $\\frac{d_{\\min}}{2}$ tách điểm biên.',
  summary30s: {
    examTarget: 'Câu IV Vòng 1 hoặc Câu cuối Vòng 2 Chuyên KHTN (1.5 – 2.0 điểm)',
    coreIdea: 'Bao lồi $\\mathcal{H}$ (như sợi dây chun bọc quanh các cây đinh) giúp tách riêng điểm/cạnh ngoài cùng bằng đường thẳng dịch một khoảng an toàn $\\frac{d_{\\min}}{2} > 0$; còn bài toán phủ hình hay điểm lưới dùng chia lưới hình vuông nhỏ + Dirichlet.',
  },
  symbolGlossary: [
    {
      symbol: 'Bao lồi $\\mathcal{H}$',
      meaning: 'Đa giác lồi nhỏ nhất chứa toàn bộ tập điểm đã cho (tưởng tượng như kéo một sợi dây chun căng ra rồi thả cho ôm sát các cây đinh đóng trên bảng gỗ).',
      example: 'Mọi điểm nằm ngoài bao lồi đều nằm về cùng một phía của mỗi cạnh bao lồi.',
    },
    {
      symbol: 'Khoảng cách an toàn $d_{\\min}$',
      meaning: 'Khoảng cách nhỏ nhất từ các điểm còn lại tới đường thẳng $d$ đang xét; nhờ không có $3$ điểm thẳng hàng nên $d_{\\min} > 0$ hẳn.',
      example: 'Dịch đường thẳng $d$ một khoảng $\\frac{d_{\\min}}{2}$ sẽ cắt tách riêng các điểm trên $d$ mà không chạm vào bất kỳ điểm nào khác.',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Kéo dây chun Bao lồi tách $2$ đỏ và $3$ xanh',
    statement: 'Cho $2$ điểm đỏ và $3$ điểm xanh không có $3$ điểm nào thẳng hàng. Giải thích vì sao chỉ cần tối đa $2$ đường thẳng để tách riêng hoàn toàn hai màu.',
    steps: [
      'Căng sợi dây chun quanh $5$ điểm để tạo bao lồi $\\mathcal{H}$.',
      'Kẻ đường thẳng $d$ đi qua $2$ điểm đỏ và đặt $d_{\\min} > 0$ là khoảng cách nhỏ nhất từ $3$ điểm xanh tới $d$ (do không có $3$ điểm thẳng hàng).',
      'Vẽ $2$ đường thẳng song song với $d$ về hai phía, cách $d$ khoảng $\\frac{d_{\\min}}{2}$.',
      'Hai đường thẳng này nhốt trọn $2$ điểm đỏ vào dải mở ở giữa, tách hoàn toàn khỏi $3$ điểm xanh ở hai bên!',
    ],
  },
  mustProveBox: [
    'Checklist 2 chiều bắt buộc cho bài tìm $\\min k$ (KHTN 2025): (1) Chỉ ra cấu hình $199$ điểm trên đường tròn chứng minh $k \\ge 99$, và (2) Xét đủ 2 trường hợp của bao lồi $\\mathcal{H}$ để chứng minh $k = 99$ luôn thực hiện được.',
    'Tuyệt đối KHÔNG viết chung chung "dịch song song một đoạn đủ nhỏ"; bắt buộc phải định nghĩa $d_{\\min} = \\min d(X, d) > 0$ (nhờ không có $3$ điểm thẳng hàng) rồi dịch đúng khoảng $\\frac{d_{\\min}}{2}$.',
  ],
  mistakeCompare: [
    {
      wrong: 'Trong bài bao lồi KHTN 2025, chỉ xét trường hợp bao lồi có đỉnh màu đỏ, bỏ quên trường hợp bao lồi toàn đỉnh xanh.',
      right: 'Chia đủ 2 trường hợp: TH1 $\\mathcal{H}$ có ít nhất 1 đỉnh đỏ (tách 1 đỉnh đỏ); TH2 $\\mathcal{H}$ toàn đỉnh xanh (tách 2 đỉnh xanh kề nhau trên cạnh $\\mathcal{H}$).',
    },
    {
      wrong: 'Viết "dịch đường thẳng $d$ ra một chút để tách $R$" mà không chứng minh tồn tại khoảng hở dương.',
      right: 'Ghi rõ nhờ giả thiết không có $3$ điểm thẳng hàng, $d_{\\min} = \\min_{X \\neq R} d(X, d) > 0$, nên dịch khoảng $\\frac{d_{\\min}}{2}$ không chạm điểm nào.',
    },
  ],
  callouts: [
    {
      type: 'intuition',
      title: '1. Trực giác cốt lõi',
      content:
        'Hình học tổ hợp biến các bài toán điểm – miền rời rạc thành bài toán đo khoảng cách, diện tích hoặc phân loại tọa độ. Với tập điểm rời rạc trên mặt phẳng, bao lồi khóa lớp vỏ ngoài cùng để tách điểm biên mà không đụng chạm phần lõi; với bài toán phủ hình hay ghép bảng ô vuông, chia lưới theo nguyên lý Dirichlet và tô màu bàn cờ vạch ra ranh giới bất khả thi ngay lập tức.',
    },
    {
      type: 'theorem',
      title: '2. Từ khóa cốt lõi & Lập luận bắt buộc chặt chẽ',
      content:
        '- **Từ khóa:** Bao lồi (đa giác lồi nhỏ nhất chứa tập điểm), không $3$ điểm thẳng hàng, đường thẳng song song đủ gần ($\\varepsilon = \\frac{d_{\\min}}{2}$), lưới nguyên $\\mathbb{Z}^2$, phủ hình tròn/hình vuông nhỏ, tô màu bất biến.\n' +
        '- **Lập luận bắt buộc:** Không dùng cảm tính *"hai điểm gần nhau"* hay *"kẻ sát cạnh"*; mọi đánh giá bán kính phủ phải chứng minh bằng **Pythagore** hoặc bất đẳng thức tam giác, và mọi phép kẻ đường thẳng tách đỉnh/cạnh bao lồi phải định nghĩa rõ khoảng cách an toàn $d_{\\min} > 0$ dựa trên giả thiết không có $3$ điểm thẳng hàng.',
    },
    {
      type: 'mindset',
      title: '3. Dấu hiệu nhận diện & Mẹo chọn đại lượng',
      content:
        '- **Tập điểm không $3$ điểm thẳng hàng + vẽ đường thẳng tách miền:** Lấy ngay **bao lồi** của tập điểm rồi xét khoảng cách cực tiểu $d_{\\min}$ từ các điểm còn lại tới cạnh bao lồi.\n' +
        '- **Chứng minh tồn tại nhóm điểm nằm trong hình tròn bán kính $r$:** Chia hình lớn thành lưới các hình vuông nhỏ (hoặc tam giác đều) có bán kính đường tròn ngoại tiếp $\\le r$ rồi dùng **Dirichlet**.\n' +
        '- **Lát bảng ô vuông hoặc trung điểm nguyên:** Phân loại theo tính chẵn–lẻ $(x \\bmod 2, y \\bmod 2)$ hoặc tô màu bàn cờ theo chu kỳ $\\bmod\\ k$.',
    },
    {
      type: 'warning',
      title: '4. Bẫy mất điểm oan phòng thi KHTN',
      content:
        '- **Vẽ đường thẳng "sát" cạnh bao lồi mà không định nghĩa khoảng hở:** Viết chung chung *"dịch song song một đoạn đủ nhỏ"* thiếu con số $d_{\\min}$ và khoảng dịch $\\frac{d_{\\min}}{2}$ dễ bị trừ điểm chặt chẽ.\n' +
        '- **Bỏ sót trường hợp màu trên bao lồi:** Trong bài toán tô hai màu xanh – đỏ, nếu bao lồi chỉ gồm toàn điểm xanh mà không xử lý riêng trường hợp tách $2$ đỉnh xanh kề nhau trên bao lồi, sẽ mất nửa số điểm phần dựng hình.',
    },
  ],
  examples: [
    {
      id: 'th8-ex1',
      title: 'Ví dụ 1 (Câu IV – Đề chính thức Vòng 1 Chuyên KHTN 2025)',
      statement:
        'Tìm số nguyên dương $k$ nhỏ nhất sao cho với mọi cách sắp xếp $99$ điểm màu đỏ và $100$ điểm màu xanh trên mặt phẳng (không có $3$ điểm nào thẳng hàng), ta luôn vẽ được $k$ đường thẳng; mỗi đường thẳng không đi qua điểm nào trong các điểm trên và các đường thẳng đó chia mặt phẳng thành các miền mà trong mỗi miền không có $2$ điểm khác màu.',
      hint: 'Đáp số $k = 99$. Bước 1: Đặt $199$ điểm trên đường tròn sao cho có $198$ cạnh nối 2 điểm khác màu ($1$ đường thẳng cắt tối đa $2$ cạnh $\\implies 2k \\ge 198$). Bước 2: Dùng bao lồi tách $1$ điểm đỏ hoặc $2$ điểm xanh, còn lại $98$ điểm cùng màu chia $49$ cặp kẹp bởi $98$ đường thẳng.',
      solution:
        '**Đáp số:** $k = 99$.\n\n' +
        '**Bước 1: Chứng minh $k \\ge 99$ (Chỉ ra cấu hình ép cần ít nhất 99 đường thẳng):**\n' +
        'Xét đường tròn $(O)$ và đặt toàn bộ $199$ điểm lên $(O)$ (không có $3$ điểm thẳng hàng). Đánh số $99$ điểm đỏ theo chiều kim đồng hồ là $R_1, R_2, \\dots, R_{99}$. Trên mỗi cung $R_i R_{i+1}$ ($i = 1..98$) đặt đúng $1$ điểm xanh $B_i$; trên cung $R_{99}R_1$ đặt $2$ điểm xanh $B_{99}, B_{100}$. Khi đó $199$ điểm tạo thành đa giác lồi $199$ cạnh, trong đó có đúng $198$ cạnh nối hai điểm khác màu (chỉ trừ cạnh $B_{99}B_{100}$). Mỗi đường thẳng không đi qua đỉnh chỉ cắt biên đa giác tại tối đa $2$ cạnh. Để không có $2$ điểm khác màu cùng miền, mỗi cạnh khác màu phải bị ít nhất $1$ đường thẳng cắt qua, suy ra $2k \\ge 198 \\implies k \\ge 99$.\n\n' +
        '**Bước 2: Chứng minh $k = 99$ luôn thực hiện được:**\n' +
        'Gọi $\\mathcal{H}$ là bao lồi của $199$ điểm. Vì không có $3$ điểm thẳng hàng, trên phần trong mỗi cạnh của $\\mathcal{H}$ không có điểm nào trong $199$ điểm.\n' +
        '- *Trường hợp 1 ($\\mathcal{H}$ có ít nhất một đỉnh đỏ $R$):* Gọi $U, V$ là hai đỉnh kề $R$ trên $\\mathcal{H}$. Vì $\\widehat{URV} < 180^\\circ$, kẻ đường thẳng $d$ qua $R$ vuông góc với phân giác trong $\\widehat{URV}$ thì $198$ điểm còn lại nằm hẳn về cùng một nửa mặt phẳng mở bờ $d$. Đặt $d_{\\min} = \\min_{X \\neq R} d(X, d) > 0$. Vẽ đường thẳng $\\ell_1$ song song $d$, về phía $198$ điểm và cách $d$ khoảng $\\frac{d_{\\min}}{2}$. Khi đó $\\ell_1$ tách riêng $R$; gọi $S$ là tập $98$ điểm đỏ còn lại.\n' +
        '- *Trường hợp 2 (Tất cả đỉnh của $\\mathcal{H}$ đều màu xanh):* Chọn một cạnh $B_1B_2$ của $\\mathcal{H}$. Toàn bộ $197$ điểm còn lại nằm cùng một nửa mặt phẳng mở bờ $B_1B_2$. Đặt $d_{\\min} = \\min_{X \\neq B_1, B_2} d(X, B_1B_2) > 0$ và vẽ $\\ell_1$ song song $B_1B_2$, cách $B_1B_2$ khoảng $\\frac{d_{\\min}}{2}$ về phía $197$ điểm. Khi đó $\\ell_1$ tách riêng $2$ điểm xanh $B_1, B_2$; gọi $S$ là tập $98$ điểm xanh còn lại.\n\n' +
        '*Tách tập $S$ bằng $98$ đường thẳng còn lại:* Chia $S$ thành $49$ cặp rời nhau $\\{P_i, Q_i\\}$. Với mỗi $i$, trên $P_iQ_i$ không có điểm nào trong $197$ điểm còn lại, đặt $\\delta_i = \\min_{X \\notin \\{P_i, Q_i\\}} d(X, P_iQ_i) > 0$. Vẽ $2$ đường thẳng song song với $P_iQ_i$ về hai phía, cách $P_iQ_i$ khoảng trong $\\left(0; \\frac{\\delta_i}{2}\\right)$ (chọn khác nhau để $99$ đường phân biệt). Khi đó mỗi cặp $\\{P_i, Q_i\\}$ bị nhốt trong một dải song song mở không chứa bất kỳ điểm nào khác màu. Vậy $99$ đường thẳng luôn thỏa mãn.',
      whyBox:
        'Tại sao ở Bước 2 lại phải chia 2 trường hợp theo màu của bao lồi $\\mathcal{H}$? Vì mục tiêu sau bước đầu tiên là giảm số điểm của **một trong hai màu** xuống còn số chẵn **$98$** (để ghép $49$ cặp, mỗi cặp dùng $2$ đường song song nhốt riêng = $98$ đường, cộng $1$ đường đầu = $99$)! Nếu $\\mathcal{H}$ có đỉnh đỏ thì tách $1$ đỏ (còn $98$ đỏ); nếu $\\mathcal{H}$ toàn xanh thì tách $2$ xanh kề nhau (còn $98$ xanh)!',
    },
    {
      id: 'th8-ex2',
      title: 'Ví dụ 2 (Điểm lưới & Phủ hình chuẩn THCS)',
      statement:
        'a) Chứng minh rằng trong $5$ điểm nguyên bất kỳ trên mặt phẳng tọa độ $Oxy$, luôn tồn tại hai điểm có trung điểm cũng là điểm nguyên.\n' +
        'b) Cho một hình vuông cạnh $1\\text{ cm}$ và $51$ điểm tùy ý nằm trong hoặc trên biên hình vuông đó. Chứng minh luôn tồn tại ít nhất $3$ điểm trong $51$ điểm đã cho có thể được phủ bởi một hình tròn bán kính $\\frac{1}{7}\\text{ cm}$.',
      hint: 'a) Phân loại $4$ lớp tính chẵn–lẻ $(x \\bmod 2, y \\bmod 2)$. b) Chia hình vuông thành $5 \\times 5 = 25$ hình vuông nhỏ cạnh $\\frac{1}{5}\\text{ cm}$, tính bán kính ngoại tiếp $\\frac{\\sqrt{2}}{10}$ và so sánh với $\\frac{1}{7}$.',
      solution:
        '**a)** Xét tính chẵn–lẻ của cặp tọa độ $(x; y)$ của mỗi điểm nguyên. Có tất cả $2 \\times 2 = 4$ lớp trạng thái: `(chẵn, chẵn)`, `(chẵn, lẻ)`, `(lẻ, chẵn)`, `(lẻ, lẻ)`. Với $5$ điểm nguyên phân vào $4$ lớp, theo nguyên lý Dirichlet luôn tồn tại hai điểm $A(x_1; y_1)$ và $B(x_2; y_2)$ thuộc cùng một lớp ($x_1 \\equiv x_2 \\pmod 2$ và $y_1 \\equiv y_2 \\pmod 2$). Khi đó $x_1 + x_2$ và $y_1 + y_2$ đều chẵn, nên trung điểm $M\\left(\\frac{x_1+x_2}{2}; \\frac{y_1+y_2}{2}\\right)$ là điểm nguyên.\n\n' +
        '**b)** Chia hình vuông cạnh $1\\text{ cm}$ thành $5 \\times 5 = 25$ hình vuông nhỏ bằng nhau, mỗi hình vuông nhỏ có cạnh bằng $\\frac{1}{5}\\text{ cm}$ (điểm trên biên chung gán vào đúng một hình vuông nhỏ). Vì $51 = 2 \\cdot 25 + 1$, theo nguyên lý Dirichlet luôn tồn tại một hình vuông nhỏ $V$ chứa ít nhất $3$ điểm.\n\n' +
        'Gọi $O$ là tâm của hình vuông nhỏ $V$. Theo định lý Pythagore, bán kính đường tròn ngoại tiếp $V$ là:\n' +
        '$$R = \\frac{1}{2}\\sqrt{\\left(\\frac{1}{5}\\right)^2 + \\left(\\frac{1}{5}\\right)^2} = \\frac{\\sqrt{2}}{10}.$$\n' +
        'So sánh: $\\left(\\frac{\\sqrt{2}}{10}\\right)^2 = \\frac{2}{100} = \\frac{1}{50} < \\frac{1}{49} = \\left(\\frac{1}{7}\\right)^2 \\implies R < \\frac{1}{7}$. Vậy hình tròn tâm $O$ bán kính $\\frac{1}{7}\\text{ cm}$ chứa trọn hình vuông $V$, phủ được ít nhất $3$ điểm đã cho.',
      whyBox:
        'Tại sao ở câu b lại chọn chia hình vuông cạnh $1$ thành lưới $5 \\times 5 = 25$ hình vuông nhỏ? Vì có $51$ điểm cần chứng minh có $3$ điểm trong $1$ ô: theo Dirichlet, $51 = 2 \\cdot 25 + 1$, nên số ô tối đa có thể dùng là $25 = 5^2$. Sau đó dùng Pythagore kiểm tra bán kính ngoại tiếp $\\frac{\\sqrt{2}}{10} < \\frac{1}{7}$ vừa khít!',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Hình học Tổ hợp',
    subtitle: 'Kiểm tra bẫy tô màu bàn cờ 4×5 và vai trò giả thiết không 3 điểm thẳng hàng',
    questions: [
      {
        id: 'th8-q1',
        prompt: 'Một bảng chữ nhật $4 \\times 5$ ($20$ ô vuông đơn vị) bị cắt bỏ $2$ ô ở hai góc đối diện theo đường chéo, phần còn lại có lát kín được bằng các quân domino $1 \\times 2$ không?',
        options: [
          'Không, vì hai góc đối diện luôn cùng màu',
          'Có thể lát ĐƯỢC, vì trên bảng $4 \\times 5$ hai góc đối diện $(1; 1)$ và $(4; 5)$ có $1+1=2$ (chẵn) và $4+5=9$ (lẻ) nên KHÁC màu ($9$ trắng, $9$ đen)',
          'Không, vì tổng số ô chia hết cho $4$',
          'Chỉ lát được nếu cắt ở giữa',
        ],
        correctIndex: 1,
        explanation: 'Chỉ bảng có hai cạnh cùng tính chẵn–lẻ (như $8 \\times 8$) thì hai góc đối diện mới cùng màu! Trên bảng $4 \\times 5$, hai góc đối diện khác màu nên số ô trắng và đen còn lại bằng nhau.',
      },
      {
        id: 'th8-q2',
        prompt: 'Khi vẽ đường thẳng song song với cạnh $B_1B_2$ của bao lồi để tách riêng $B_1, B_2$, giả thiết *"không có $3$ điểm nào thẳng hàng"* đảm bảo trực tiếp cho bước tính nào?',
        options: [
          'Bao lồi là tam giác đều',
          'Trên đường thẳng $B_1B_2$ không có điểm thứ ba nào, nên khoảng cách nhỏ nhất $d_{\\min}$ lớn hơn $0$ hẳn',
          'Các đường thẳng không cắt nhau',
          'Số điểm chia hết cho $2$',
        ],
        correctIndex: 1,
        explanation: 'Nhờ $d_{\\min} > 0$, ta mới chọn được khoảng dịch $\\frac{d_{\\min}}{2} > 0$ mà không đi qua điểm nào.',
      },
      {
        id: 'th8-q3',
        prompt: 'Trên mặt phẳng tọa độ $Oxy$, cần chọn tối thiểu bao nhiêu điểm nguyên (không có $3$ điểm nào thẳng hàng) để chắc chắn tồn tại $3$ điểm tạo thành tam giác có trọng tâm cũng là điểm nguyên?',
        options: ['$5$', '$7$', '$9$', '$10$'],
        correctIndex: 2,
        explanation: 'Xét $9$ lớp số dư $(x \\bmod 3, y \\bmod 3)$: hoặc có $3$ điểm cùng lớp (tổng tọa độ chia hết $3$), hoặc đủ $3$ lớp khác nhau có tổng chia hết $3$; đáp án kinh điển là $9$ điểm (chứng minh bằng Dirichlet 2 tầng trên $\\bmod 3$).',
      },
    ],
  },
  exercises: [
    {
      id: 'th8-bt1',
      title: 'Bài 1 (Tách điểm bằng đường thẳng qua bao lồi)',
      source: 'Bài tập chuẩn KHTN',
      statement: `Cho $5$ điểm màu đỏ và $6$ điểm màu xanh trên mặt phẳng sao cho không có $3$ điểm nào thẳng hàng. Chứng minh luôn vẽ được $5$ đường thẳng không đi qua điểm nào đã cho, chia mặt phẳng thành các miền sao cho không có miền nào chứa $2$ điểm khác màu.`,
      hints: [
        'Áp dụng đúng thuật toán của Ví dụ 1 với $n = 5$ đỏ, $n+1 = 6$ xanh.',
        'Xét bao lồi $\\mathcal{H}$ của $11$ điểm: nếu có đỉnh đỏ tách $1$ đỏ còn $4$ đỏ; nếu toàn đỉnh xanh tách $2$ xanh còn $4$ xanh, rồi nhốt $2$ cặp bằng $4$ đường song song.',
      ],
      solution: `**Bước 1 (Xét bao lồi $\\mathcal{H}$ của $11$ điểm):**
Vì không có $3$ điểm thẳng hàng, phần trong mỗi cạnh của $\\mathcal{H}$ không chứa điểm nào khác.
- **Trường hợp 1 ($\\mathcal{H}$ có ít nhất 1 đỉnh đỏ $R$):** Kẻ đường thẳng $d$ qua $R$ vuông góc với phân giác trong của góc tại đỉnh $R$ của $\\mathcal{H}$. Đặt $d_{\\min} = \\min_{X \\neq R} d(X, d) > 0$. Vẽ $\\ell_1$ song song $d$ về phía $10$ điểm còn lại, cách $d$ khoảng $\\frac{d_{\\min}}{2}$. Khi đó $\\ell_1$ tách riêng $R$, còn lại $S$ gồm $4$ điểm đỏ.
- **Trường hợp 2 ($\\mathcal{H}$ toàn đỉnh xanh):** Chọn cạnh $B_1B_2$ của $\\mathcal{H}$, đặt $d_{\\min} = \\min_{X \\neq B_1, B_2} d(X, B_1B_2) > 0$. Vẽ $\\ell_1$ song song $B_1B_2$ về phía $9$ điểm còn lại, cách $B_1B_2$ khoảng $\\frac{d_{\\min}}{2}$ để tách riêng $B_1, B_2$, còn lại $S$ gồm $4$ điểm xanh.

**Bước 2 (Tách tập $S$ gồm $4$ điểm cùng màu):**
Chia $S$ thành $2$ cặp $\\{P_1, Q_1\\}$ và $\\{P_2, Q_2\\}$. Với mỗi cặp, đặt $\\delta_i = \\min_{X \\notin \\{P_i, Q_i\\}} d(X, P_iQ_i) > 0$ và vẽ $2$ đường thẳng song song $P_iQ_i$ về hai phía, cách khoảng trong $(0; \\frac{\\delta_i}{2})$.
Tổng cộng dùng $1 + 2 \\cdot 2 = 5$ đường thẳng (đpcm).`,
    },
    {
      id: 'th8-bt2',
      title: 'Bài 2 (Phủ hình tròn bằng chia lưới hình vuông)',
      source: 'Đề luyện thi Chuyên KHTN',
      statement: `Cho một hình vuông cạnh $1\\text{ m}$ và $19$ điểm bất kỳ nằm bên trong hoặc trên cạnh của hình vuông đó. Chứng minh rằng luôn có ít nhất $3$ điểm trong $19$ điểm đã cho cùng nằm trong một hình tròn có bán kính $\\frac{1}{4}\\text{ m}$.`,
      hints: [
        'Chia hình vuông lớn thành $3 \\times 3 = 9$ hình vuông nhỏ bằng nhau cạnh $\\frac{1}{3}\\text{ m}$.',
        'Vì $19 = 2 \\cdot 9 + 1$, theo Dirichlet có ít nhất $1$ ô nhỏ chứa $\\ge 3$ điểm; tính bán kính đường tròn ngoại tiếp ô nhỏ $\\frac{\\sqrt{2}}{6}$ và so sánh với $\\frac{1}{4}$.',
      ],
      solution: `**Bước 1 (Chia lưới và áp dụng Dirichlet):**
Chia hình vuông cạnh $1\\text{ m}$ thành $3 \\times 3 = 9$ hình vuông nhỏ bằng nhau, mỗi hình vuông nhỏ có cạnh $\\frac{1}{3}\\text{ m}$ (các điểm trên biên chung quy ước thuộc về đúng một hình vuông nhỏ).
Vì $19 = 2 \\cdot 9 + 1$, theo nguyên lý Dirichlet tồn tại ít nhất một hình vuông nhỏ $V$ chứa ít nhất $3$ điểm trong $19$ điểm đã cho.

**Bước 2 (Kiểm tra bán kính phủ):**
Gọi $O$ là tâm của hình vuông nhỏ $V$. Theo định lý Pythagore, bán kính đường tròn ngoại tiếp $V$ là:
$$R = \\frac{1}{2}\\sqrt{\\left(\\frac{1}{3}\\right)^2 + \\left(\\frac{1}{3}\\right)^2} = \\frac{\\sqrt{2}}{6}$$
Ta có:
$$R^2 = \\frac{2}{36} = \\frac{1}{18} < \\frac{1}{16} = \\left(\\frac{1}{4}\\right)^2 \\implies R < \\frac{1}{4}$$

**Bước 3 (Kết luận):**
Do đó hình tròn tâm $O$ bán kính $\\frac{1}{4}\\text{ m}$ chứa trọn hình vuông nhỏ $V$, tức chứa ít nhất $3$ điểm đã cho (đpcm).`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Hình học Tổ hợp', level: 0, x: 320, y: 20 },
      { id: 'n1', label: 'Bao lồi & Tách miền', level: 1, x: 80, y: 140 },
      { id: 'n2', label: 'Phủ hình (Dirichlet)', level: 1, x: 320, y: 140 },
      { id: 'n3', label: 'Điểm lưới & Cắt ghép', level: 1, x: 560, y: 140 },
      { id: 'n1-1', label: 'd_min > 0; xét đủ 2 TH màu bao lồi', level: 2, x: 20, y: 260 },
      { id: 'n2-1', label: 'Chia lưới vuông nhỏ có R_ngoại ≤ r', level: 2, x: 300, y: 260 },
      { id: 'n3-1', label: 'Phân lớp mod 2 & Tô màu bàn cờ', level: 2, x: 560, y: 260 },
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
