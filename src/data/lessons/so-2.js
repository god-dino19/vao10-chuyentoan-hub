export default {
  id: 'so-2',
  title: 'Xác suất 1 bước & 2 bước: Có hoàn lại vs Không hoàn lại',
  part: 2,
  subject: 'Toán Sở HN',
  level: 'Nền tảng',
  examWeight: '0.75 điểm (Câu I.2 Đề Sở Hà Nội)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  visualDiagram: {
    type: 'prob-grid',
    title: 'Bảng hai chiều Không gian mẫu (4 viên bi đánh số 1, 2, 3, 4)',
    subtitle: 'Bấm chuyển giữa 3 chế độ rút bi để thấy sự khác biệt giữa có hoàn lại, lần lượt và đồng thời',
    caption: 'Lưu ý: Ở hai chế độ không hoàn lại, xác suất P(N) cùng bằng 2/3 nhưng mô tả không gian mẫu Ω khác nhau hoàn toàn!',
  },
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Xác suất thực tế',
    subtitle: 'Kiểm tra kỹ năng đếm không gian mẫu n(Ω) và nhận diện lỗi ký hiệu phòng thi',
    questions: [
      {
        id: 'so2-q1',
        prompt: 'Một túi có $5$ viên bi đánh số $1, 2, 3, 4, 5$. Lấy **đồng thời** $2$ viên bi từ túi. Số phần tử $n(\\Omega)$ bằng bao nhiêu?',
        options: ['$25$', '$20$', '$10$', '$5$'],
        correctIndex: 2,
        explanation: 'Lấy đồng thời $2$ vật (không phân biệt thứ tự, không hoàn lại) tạo thành các cặp $\\{a; b\\}$ với $a < b$, nên $n(\\Omega) = \\frac{n(n-1)}{2} = \\frac{5 \\cdot 4}{2} = 10$.',
      },
      {
        id: 'so2-q2',
        prompt: 'Cách viết nào sau đây bị **trừ điểm ký hiệu nghiêm trọng** trong bài thi Sở Hà Nội?',
        options: [
          '$\\Omega = \\{1; 2; 3; 4; 5; 6\\}$ và $n(\\Omega) = 6$',
          '$n(\\Omega) = \\{1; 2; 3; 4; 5; 6\\}$',
          '$P(A) = \\frac{n(A)}{n(\\Omega)} = \\frac{1}{2}$',
          '$P(\\overline{A}) = 1 - P(A)$',
        ],
        correctIndex: 1,
        explanation: '$n(\\Omega)$ là **số phần tử** (một số tự nhiên), không phải là tập hợp! Phải tách rõ hai dòng: $\\Omega = \\{1; 2; 3; 4; 5; 6\\}$ và $n(\\Omega) = 6$.',
      },
      {
        id: 'so2-q3',
        prompt: 'Khi gặp biến cố $A$: *"Tích hai số ghi trên hai thẻ là số chẵn"*, cách đếm nào nhanh và ít sót nhất?',
        options: [
          'Đếm trực tiếp tất cả các cặp có ít nhất một số chẵn',
          'Đếm biến cố đối $\\overline{A}$: *"Cả hai số đều là số lẻ"* rồi lấy $n(A) = n(\\Omega) - n(\\overline{A})$',
          'Chia đôi $n(\\Omega)$',
          'Nhân xác suất hai lần rồi trừ $1$',
        ],
        correctIndex: 1,
        explanation: 'Với biến cố dạng *"ít nhất một..."* hay *"tích là số chẵn"*, đếm phần bù $\\overline{A}$ (*"không có..."* hoặc *"cả hai đều lẻ"*) luôn gọn và tránh đếm sót.',
      },
    ],
  },
  callouts: [
    {
      type: 'intuition',
      title: 'Hình dung đơn giản trước khi vào công thức',
      content: `- Xác suất giống như việc dự đoán **tỉ lệ may mắn** khi mọi lựa chọn đều công bằng như nhau (các thẻ/bi cùng kích thước, khối lượng nên không sờ phân biệt được). Nếu trong hộp có $8$ chiếc thẻ và có $2$ thẻ trúng thưởng, cơ hội trúng của bạn là $\\frac{2}{8} = \\frac{1}{4}$.
- Khi bốc $2$ lượt, hãy hình dung **3 tình huống đời thực**:
  1. *Bốc xong bỏ lại vào hộp rồi bốc tiếp (có hoàn lại):* Lượt 2 vẫn đủ $n$ lựa chọn như lượt 1 (có thể bốc trúng lại đúng số cũ) $\\implies n \\cdot n$.
  2. *Bốc lần lượt, không bỏ lại:* Lượt 2 bớt đi đúng vật vừa bốc (gạch bỏ đường chéo $(a; a)$) $\\implies n(n - 1)$.
  3. *Thò tay nắm một lúc $2$ viên (đồng thời):* Cầm cặp $\\{1; 2\\}$ hay $\\{2; 1\\}$ là một, nên số trường hợp giảm một nửa $\\implies \\frac{n(n - 1)}{2}$.`,
    },
    {
      type: 'theorem',
      title: 'Công thức Xác suất cổ điển & Bảng nhận diện 4 tình huống đếm',
      content: `Với phép thử ngẫu nhiên có không gian mẫu $\\Omega$ gồm hữu hạn kết quả **đồng khả năng**:
$$P(A) = \\frac{n(A)}{n(\\Omega)}, \\qquad 0 \\le P(A) \\le 1, \\qquad P(\\overline{A}) = 1 - P(A).$$

| Dạng bài & Dấu hiệu nhận diện | Công cụ xử lý chuẩn chấm điểm | Bản chất đếm $n(\\Omega)$ |
|---|---|---|
| **Xác suất 1 bước:** Rút 1 thẻ, lấy 1 bóng, quay đĩa 1 lần, chọn 1 người | Liệt kê tập $\\Omega$, khẳng định **đồng khả năng**, liệt kê kết quả thuận lợi của $A$ | $n(\\Omega) = k$, $P(A) = \\frac{n(A)}{k}$ |
| **2 bước – Có hoàn lại:** Gieo 2 lần; rút 1 thẻ, ghi số rồi trả lại hộp; mỗi hộp lấy 1 vật | Kẻ bảng hai chiều $m \\times n$ (hoặc sơ đồ cây $m$ nhánh gốc $\\times n$ nhánh con), giữ nguyên đường chéo $(a; a)$ | $n(\\Omega) = m \\cdot n$ (có thứ tự, được phép lặp) |
| **2 bước – Không hoàn lại (lần lượt):** Lấy lần lượt 2 bi/thẻ, vật đầu không trả lại | Kẻ bảng $n \\times n$ rồi **gạch bỏ đường chéo chính** $(a; a)$, hoặc sơ đồ cây $n \\times (n-1)$ nhánh | $n(\\Omega) = n(n - 1)$ (có thứ tự, $a \\neq b$) |
| **2 bước – Không hoàn lại (đồng thời):** Lấy đồng thời 2 bi, bốc cùng lúc 2 thẻ, chọn 2 bạn | Liệt kê cặp **không thứ tự** $\\{a; b\\}$ theo quy ước $a < b$ (chỉ lấy nửa tam giác trên bảng hai chiều) | $n(\\Omega) = \\frac{n(n - 1)}{2}$ (không phân biệt thứ tự) |`,
    },
    {
      type: 'warning',
      title: 'Bẫy mất điểm oan trong bài Xác suất Sở Hà Nội',
      content: `- **Quên câu lập luận đồng khả năng:** Trước khi viết $P(A) = \\frac{n(A)}{n(\\Omega)}$, **bắt buộc** ghi rõ một câu: *"Vì các thẻ/quả bóng cùng loại (cùng kích thước, khối lượng) và rút ngẫu nhiên nên các kết quả xảy ra là đồng khả năng."*
- **Nhầm ký hiệu $\\Omega$ và $n(\\Omega)$:** Tuyệt đối không viết $n(\\Omega) = \\{1; 2; 3; 4; 5; 6\\}$.
- **Nhầm thứ tự rút lần lượt với lấy đồng thời:** Khi đề yêu cầu *mô tả không gian mẫu $\\Omega$*, nếu đề ghi *"lấy đồng thời 2 thẻ"* hay *"chọn 2 bạn"* thì bắt buộc liệt kê cặp không thứ tự $\\{a; b\\}$ ($a < b$) với $n(\\Omega) = \\frac{n(n-1)}{2}$.
- **Quên rút gọn phân số:** Để $\\frac{2}{8}$ thay vì $\\frac{1}{4}$ có thể bị trừ $0,25$ điểm ở bước kết luận.`,
    },
  ],
  examples: [
    {
      id: 'so2-ex1',
      title: 'Ví dụ 1 (Đề chính thức Sở GD&ĐT Hà Nội năm 2025 – Câu I.2)',
      statement: `Một hộp có $8$ chiếc thẻ cùng loại, mỗi thẻ được ghi một trong các số $1, 2, 3, 4, 5, 6, 7, 8$; hai thẻ khác nhau được ghi hai số khác nhau. Rút ngẫu nhiên một thẻ trong hộp. Tính xác suất của biến cố $A$: *"Số ghi trên thẻ rút được là một số chia hết cho $3$"*.`,
      hint: `Viết câu khẳng định đồng khả năng, liệt kê tập $\\Omega$ và $n(\\Omega) = 8$, tìm các số chia hết cho $3$ trong $\\{1;\\dots;8\\}$ rồi rút gọn phân số tối giản.`,
      solution: `- Vì $8$ chiếc thẻ cùng loại và rút ngẫu nhiên một thẻ trong hộp nên các kết quả có thể xảy ra của phép thử là **đồng khả năng**.
- Không gian mẫu của phép thử là:
$$\\Omega = \\{1; 2; 3; 4; 5; 6; 7; 8\\} \\implies n(\\Omega) = 8.$$
- Các kết quả thuận lợi cho biến cố $A$ là $3$ và $6$, suy ra $n(A) = 2$.
- Vậy xác suất của biến cố $A$ là:
$$P(A) = \\frac{n(A)}{n(\\Omega)} = \\frac{2}{8} = \\frac{1}{4}.$$`,
    },
    {
      id: 'so2-ex2',
      title: 'Ví dụ 2 (Đề chính thức Sở GD&ĐT Hà Nội năm 2026 – Câu I.2)',
      statement: `Một hộp đựng $6$ quả bóng cùng loại, mỗi quả bóng ghi một trong các số $1, 2, 3, 4, 5, 6$; hai quả bóng khác nhau được ghi hai số khác nhau. Lấy ngẫu nhiên một quả bóng trong hộp. Tính xác suất của biến cố $A$: *"Số ghi trên quả bóng lấy được là số chẵn"*.`,
      hint: `Tách rõ $\\Omega$ và $n(\\Omega) = 6$, liệt kê các số chẵn thuận lợi cho $A$ rồi tính $P(A)$.`,
      solution: `- Vì $6$ quả bóng cùng loại và lấy ngẫu nhiên một quả bóng nên các kết quả xảy ra là **đồng khả năng**.
- Không gian mẫu là $\\Omega = \\{1; 2; 3; 4; 5; 6\\}$, suy ra $n(\\Omega) = 6$.
- Các kết quả thuận lợi cho biến cố $A$ là $2, 4, 6$, suy ra $n(A) = 3$.
- Vậy xác suất của biến cố $A$ là:
$$P(A) = \\frac{n(A)}{n(\\Omega)} = \\frac{3}{6} = \\frac{1}{2}.$$`,
    },
    {
      id: 'so2-ex3',
      title: 'Ví dụ 3 (Bộ đề ôn thi vào 10 Hà Nội 2025–2026 – Xác suất 2 bước có hoàn lại & không hoàn lại)',
      statement: `a) *(Có hoàn lại / độc lập)* Bạn Khôi gieo một con xúc xắc cân đối, đồng chất hai lần liên tiếp và ghi lại kết quả dưới dạng cặp số $(x; y)$ với $x, y$ lần lượt là số chấm xuất hiện ở lần gieo thứ nhất và thứ hai. Tính xác suất của biến cố $M$: *"Tổng số chấm xuất hiện sau hai lần gieo bằng $7$"*.
b) *(Không hoàn lại – lần lượt)* Một túi đựng $4$ viên bi cùng khối lượng và kích thước, được đánh số $1, 2, 3, 4$. Lấy ngẫu nhiên lần lượt $2$ viên bi từ túi đó, viên bi lấy ra lần đầu không trả lại vào túi. Mô tả không gian mẫu của phép thử và tính xác suất của biến cố $N$: *"Tổng hai số ghi trên hai viên bi lấy ra là số lẻ"*.`,
      hint: `Ý a: hai lần gieo độc lập nên bảng $6 \\times 6$ giữ nguyên đường chéo chính, $n(\\Omega_1) = 36$. Ý b: kẻ bảng $4 \\times 4$ gạch đường chéo chính $a = b$ được $12$ kết quả; tổng lẻ khi gồm 1 số chẵn và 1 số lẻ.`,
      solution: `**a) Gieo xúc xắc 2 lần liên tiếp:**
- Vì con xúc xắc cân đối, đồng chất nên các kết quả của phép thử gieo $2$ lần liên tiếp là đồng khả năng.
- Không gian mẫu gồm các cặp $(x; y)$ với $x, y \\in \\{1; 2; 3; 4; 5; 6\\}$, nên $n(\\Omega_1) = 6 \\cdot 6 = 36$.
- Các kết quả thuận lợi cho biến cố $M$ (tổng bằng $7$) là:
$$(1; 6),\\; (2; 5),\\; (3; 4),\\; (4; 3),\\; (5; 2),\\; (6; 1) \\implies n(M) = 6.$$
- Vậy xác suất của biến cố $M$ là:
$$P(M) = \\frac{6}{36} = \\frac{1}{6}.$$

**b) Lấy lần lượt 2 viên bi không hoàn lại:**
- Vì $4$ viên bi có cùng khối lượng, kích thước và lấy ngẫu nhiên lần lượt không hoàn lại nên các kết quả xảy ra là đồng khả năng.
- Ký hiệu kết quả phép thử là cặp $(a; b)$ với $a, b$ lần lượt là số trên viên bi lấy lần thứ nhất và lần thứ hai ($a \\neq b$). Lập bảng hai chiều (loại đường chéo chính $a = b$):

| Lần 1 \\ Lần 2 | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|
| **$1$** | $\\times$ | $(1; 2)$ | $(1; 3)$ | $(1; 4)$ |
| **$2$** | $(2; 1)$ | $\\times$ | $(2; 3)$ | $(2; 4)$ |
| **$3$** | $(3; 1)$ | $(3; 2)$ | $\\times$ | $(3; 4)$ |
| **$4$** | $(4; 1)$ | $(4; 2)$ | $(4; 3)$ | $\\times$ |

- Không gian mẫu của phép thử là:
$$\\Omega_2 = \\{(1; 2), (1; 3), (1; 4), (2; 1), (2; 3), (2; 4), (3; 1), (3; 2), (3; 4), (4; 1), (4; 2), (4; 3)\\}.$$
Suy ra $n(\\Omega_2) = 12$.
- Các kết quả thuận lợi cho biến cố $N$ (tổng hai số là số lẻ) là $(1; 2), (1; 4), (2; 1), (2; 3), (3; 2), (3; 4), (4; 1), (4; 3)$, suy ra $n(N) = 8$.
- Vậy xác suất của biến cố $N$ là:
$$P(N) = \\frac{8}{12} = \\frac{2}{3}.$$`,
    },
  ],
  exercises: [
    {
      id: 'so2-bt1',
      title: 'Bài 1',
      source: 'Biến thể Ví dụ 3 – Lấy đồng thời',
      statement: `Một túi đựng $4$ viên bi cùng khối lượng và kích thước, được đánh số $1, 2, 3, 4$. Lấy ngẫu nhiên **đồng thời** $2$ viên bi từ túi đó. Mô tả không gian mẫu $\\Omega$ và tính xác suất của biến cố $K$: *"Tích hai số ghi trên hai viên bi là số chẵn"*.`,
      hint: `Vì lấy đồng thời nên liệt kê cặp không thứ tự $\\{a; b\\}$ ($a < b$) được $6$ kết quả. Dùng biến cố đối $\\overline{K}$: *"Cả hai số đều lẻ"* chỉ có đúng $1$ cặp $\\{1; 3\\}$.`,
      answer: `$\\Omega = \\{\\{1;2\\}, \\{1;3\\}, \\{1;4\\}, \\{2;3\\}, \\{2;4\\}, \\{3;4\\}\\}$, $n(\\Omega) = 6$; $n(\\overline{K}) = 1 \\implies P(K) = 1 - \\frac{1}{6} = \\frac{5}{6}$.`,
    },
    {
      id: 'so2-bt2',
      title: 'Bài 2',
      source: 'Ôn thi vào 10 Sở Hà Nội',
      statement: `Gieo một con xúc xắc cân đối, đồng chất hai lần liên tiếp. Tính xác suất của biến cố $B$: *"Có ít nhất một lần xuất hiện mặt $6$ chấm"*.`,
      hint: `Đếm biến cố đối $\\overline{B}$: *"Cả hai lần đều không xuất hiện mặt $6$ chấm"*, mỗi lần có $5$ cách nên $n(\\overline{B}) = 5 \\cdot 5 = 25$.`,
      answer: `$n(\\Omega) = 36$, $n(\\overline{B}) = 25 \\implies n(B) = 36 - 25 = 11 \\implies P(B) = \\frac{11}{36}$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Xác suất thực tế Sở HN', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Kỷ luật trình bày', level: 1, x: 40, y: 140 },
      { id: 'n2', label: 'Đếm 2 bước', level: 1, x: 270, y: 140 },
      { id: 'n3', label: 'Biến cố đối', level: 1, x: 500, y: 140 },
      { id: 'n1-1', label: 'Khẳng định đồng khả năng', level: 2, x: 10, y: 260 },
      { id: 'n1-2', label: 'Tách rõ Ω và n(Ω)', level: 2, x: 165, y: 260 },
      { id: 'n2-1', label: 'Hoàn lại: m·n | Lần lượt: n(n-1)', level: 2, x: 300, y: 260 },
      { id: 'n2-2', label: 'Đồng thời: n(n-1)/2 (a < b)', level: 2, x: 455, y: 260 },
      { id: 'n3-1', label: 'P(A) = 1 − P(Ā)', level: 2, x: 580, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'root', target: 'n3' },
      { id: 'e4', source: 'n1', target: 'n1-1' },
      { id: 'e5', source: 'n1', target: 'n1-2' },
      { id: 'e6', source: 'n2', target: 'n2-1' },
      { id: 'e7', source: 'n2', target: 'n2-2' },
      { id: 'e8', source: 'n3', target: 'n3-1' },
    ],
  },
};
