export default {
  id: 'th-3',
  title: 'Nguyên lý Cực hạn trên bảng ô vuông n × n',
  part: 1,
  subject: 'Tổ hợp',
  level: 'Nâng cao',
  examWeight: '1.0 điểm (Câu IV Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào công thức',
      content: `- Giả sử bạn điền $100$ số $1, 2, \\dots, 100$ vào bảng $10 \\times 10$. Làm sao chứng minh luôn có hai ô đứng cạnh nhau chênh lệch ít nhất $10$?
- Hãy tưởng tượng bạn tô màu từng ô theo thứ tự từ bé đến lớn: tô ô số $1$, ô số $2$, ô số $3$... Dừng lại **ngay tại thời điểm đầu tiên** có một hàng (hoặc một cột) vừa được tô kín! Lúc đó $9$ cột còn lại đều vừa có ô đã tô (nằm trên hàng vừa kín), vừa có ô chưa tô — và sự chênh lệch khi nhảy từ ô đã tô sang ô chưa tô ở $9$ cột này sẽ tạo ra mâu thuẫn Dirichlet ngay!`,
    },
    {
      type: 'theorem',
      title: 'Nguyên lý Cực hạn & Kỹ thuật $S_k$',
      content: `- **Nguyên lý cực hạn:** Trong tập hữu hạn khác rỗng các số thực luôn có phần tử lớn nhất và phần tử nhỏ nhất.
- **Kỹ thuật chọn $k$ nhỏ nhất trên bảng $n \\times n$:** Đặt $S_k = \\{1, 2, \\dots, k\\}$. Chọn **chỉ số $k$ nhỏ nhất** sao cho $S_k$ lần đầu tiên phủ kín một hàng (hoặc một cột) của bảng.
  - Khi đó ở $n - 1$ cột còn lại, mỗi cột đều có ít nhất $1$ ô $\\le k - 1$ và ít nhất $1$ ô $\\ge k + 1$, tạo ra $n - 1$ cặp ô kề nhau chuyển từ $\\le k - 1$ sang $\\ge k + 1$.`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy bảng vuông $n \\times n$ điền $1, 2, \\dots, n^2$ và hỏi hiệu hai ô kề nhau $\\ge n$:** Dùng ngay phản chứng (giả sử mọi cặp ô kề nhau có hiệu $\\le n - 1$), kết hợp chọn $k$ nhỏ nhất để $S_k$ phủ kín $1$ hàng/cột, rồi chốt bằng Dirichlet trên $n - 1$ cột còn lại (chỉ có $n - 2$ giá trị khả dĩ!).`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Quên chỉ ra cấu hình dấu bằng (khi đề hỏi tìm $\\max k$):** Với bảng $n \\times n$, để chứng minh hiệu lớn nhất bắt buộc có luôn là $n$ (không thể đòi $\\ge n+1$), phải chỉ ra cách điền lần lượt từng hàng $1..n$, $n+1..2n$, ... khiến mọi cặp ô kề nhau chỉ có hiệu bằng $1$ hoặc $n$.`,
    },
  ],
  examples: [
    {
      id: 'th3-ex1',
      title: 'Ví dụ (Đề chính thức Chuyên KHTN 2023 Vòng 2 – Câu IV)',
      statement: `Viết $100$ số nguyên dương đầu tiên $1; 2; \\dots; 100$ vào một bảng ô vuông kích thước $10 \\times 10$ một cách tùy ý sao cho mỗi ô vuông được viết đúng một số. Chứng minh rằng tồn tại hai ô kề nhau (hai ô có cạnh chung) mà hai số được viết ở hai ô này có hiệu lớn hơn hoặc bằng $10$.`,
      hint: `Giả sử phản chứng mọi cặp ô kề nhau có hiệu $\\le 9$. Xét $S_k = \\{1, 2, \\dots, k\\}$ và chọn $k$ nhỏ nhất sao cho $S_k$ chứa trọn một hàng hoặc một cột. Xét $9$ cột còn lại để dùng Dirichlet với $8$ giá trị $\\{k-8, \\dots, k-1\\}$.`,
      solution: `- Giả sử phản chứng rằng mọi cặp ô kề nhau trên bảng đều có hiệu nhỏ hơn hoặc bằng $9$ (tức $|a - b| \\le 9$ với hai số $a, b$ ở hai ô kề nhau).
- Với mỗi $k \\in \\{1, 2, \\dots, 100\\}$, đặt $S_k = \\{1, 2, \\dots, k\\}$. Gọi $k$ là số nguyên dương nhỏ nhất sao cho $S_k$ chứa trọn một hàng hoặc một cột của bảng (chắc chắn tồn tại vì $S_{100}$ chứa cả bảng).
- Không mất tính tổng quát, giả sử $S_k$ chứa trọn hàng $i$ (trường hợp cột làm tương tự).
- Do tính nhỏ nhất của $k$, ô chứa số $k$ phải nằm trên hàng $i$ (giả sử ở cột $j$). Khi đó với $9$ cột khác cột $j$, không có cột nào nằm trọn trong $S_k$ (vì nếu có thì cột đó đã nằm trọn trong $S_{k-1}$, trái tính nhỏ nhất của $k$).
- Xét $9$ cột khác cột $j$:
  - Mỗi cột đều có ô giao với hàng $i$ mang giá trị thuộc $S_{k-1}$, tức là $\\le k - 1$ (do $k$ nằm ở cột $j$).
  - Đồng thời mỗi cột đều có ít nhất một ô không thuộc $S_k$, tức mang giá trị $\\ge k + 1$.
- Do đó, khi đi dọc theo mỗi cột trong $9$ cột này, phải tồn tại ít nhất một cặp ô kề nhau $(a_t, b_t)$ sao cho $a_t \\le k - 1$ và $b_t \\ge k + 1$ ($t = 1, 2, \\dots, 9$).
- Theo giả thiết phản chứng, $b_t - a_t \\le 9$, suy ra:
$$k + 1 \\le b_t \\le a_t + 9 \\implies a_t \\ge k - 8$$
- Như vậy, $9$ ô chứa $a_1, a_2, \\dots, a_9$ nằm ở $9$ cột khác nhau (nên đôi một phân biệt) cùng nhận giá trị trong tập $\\{k - 8, k - 7, \\dots, k - 1\\}$ chỉ gồm $8$ số nguyên — mâu thuẫn theo nguyên lý Dirichlet!
- Vậy giả thiết phản chứng sai, tức tồn tại hai ô kề nhau có hiệu $\\ge 10$.`,
    },
  ],
  exercises: [
    {
      id: 'th3-bt1',
      title: 'Bài 1',
      source: 'Đề thi Chuyên KHTN 2024 Vòng 2 – Câu IV',
      statement: `Xét bảng ô vuông $n \\times n$ ($n \\ge 3$) điền các số từ $1$ đến $n^2$. Tìm giá trị lớn nhất của $k$ sao cho luôn tồn tại hai ô kề nhau có hiệu $\\ge k$.`,
      hint: `Mở rộng trực tiếp Ví dụ trên từ $10 \\times 10$ sang $n \\times n$ để chứng minh hiệu $\\ge n$. Sau đó chỉ ra cách điền lần lượt từng hàng từ $1$ đến $n^2$ để mọi cặp kề nhau chỉ có hiệu là $1$ hoặc $n$.`,
      answer: `$k_{\\max} = n$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Nguyên lý Cực hạn trên bảng n × n', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Chọn k nhỏ nhất', level: 1, x: 70, y: 140 },
      { id: 'n2', label: 'Chốt mâu thuẫn Dirichlet', level: 1, x: 430, y: 140 },
      { id: 'n1-1', label: 'S_k = {1..k} lần đầu phủ kín 1 hàng', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: 'n-1 cột có cặp (a_t, b_t) ⇒ n-1 số vào n-2 giá trị', level: 2, x: 430, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'n1', target: 'n1-1' },
      { id: 'e4', source: 'n2', target: 'n2-1' },
    ],
  },
};
