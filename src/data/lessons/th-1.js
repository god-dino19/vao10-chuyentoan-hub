export default {
  id: 'th-1',
  title: 'Nguyên lý Dirichlet & Tam giác hóa đa giác',
  part: 1,
  subject: 'Tổ hợp',
  level: 'Nền tảng',
  examWeight: '1.0 điểm (Câu IV Vòng 1 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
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
    },
  ],
  exercises: [
    {
      id: 'th1-bt1',
      title: 'Bài 1',
      source: 'Đề khảo sát KHTN 2025–2026 Vòng 1 Đợt 1 – Câu IV',
      statement: `Cho $n \\ge 1$ nguyên dương và $a_1, a_2, \\dots, a_n$ là những số nguyên dương. Chứng minh rằng ta có thể tô xanh một số số trong dãy sao cho tổng các số được tô xanh chia hết cho $n$.`,
      hint: `Xét $n$ tổng tiền tố $S_1 = a_1,\\; S_2 = a_1 + a_2,\\; \\dots,\\; S_n = a_1 + \\dots + a_n$ khi chia cho $n$. Nếu có $S_i \\vdots n$ thì xong; ngược lại, $n$ tổng nhận tối đa $n - 1$ số dư khác $0$, nên theo Dirichlet có $S_i \\equiv S_j \\pmod{n}$ ($i < j$), khi đó $S_j - S_i = a_{i+1} + \\dots + a_j \\vdots n$.`,
      answer: `Tồn tại đoạn liên tiếp $a_{i+1} + \\dots + a_j$ (hoặc $S_i$) chia hết cho $n$.`,
    },
    {
      id: 'th1-bt2',
      title: 'Bài 2',
      source: 'Đề kiểm tra KHTN – Dirichlet ghép cặp',
      statement: `Chọn $n + 1$ số nguyên dương bất kỳ từ tập $\\{1, 2, \\dots, 2n\\}$. Chứng minh rằng trong các số đã chọn luôn tồn tại hai số nguyên tố cùng nhau (hoặc có tổng bằng $2n + 1$).`,
      hint: `Chia tập $\\{1, 2, \\dots, 2n\\}$ thành $n$ cặp liên tiếp $\\{1, 2\\}, \\{3, 4\\}, \\dots, \\{2n-1, 2n\\}$ (để được $2$ số nguyên tố cùng nhau) hoặc $n$ cặp đối xứng $\\{1, 2n\\}, \\{2, 2n-1\\}, \\dots, \\{n, n+1\\}$ (để được tổng $2n+1$).`,
      answer: `Có $n + 1$ số rơi vào $n$ cặp nên theo Dirichlet có ít nhất $2$ số cùng cặp.`,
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
