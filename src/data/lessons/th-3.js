export default {
  id: 'th-3',
  title: 'Nguyên lý Cực hạn trên bảng ô vuông n × n',
  part: 3,
  subject: 'Tổ hợp',
  level: 'Nâng cao',
  examWeight: '1.0 điểm (Câu IV Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  labId: 'comb-chessboard',
  labPrompt: 'Trên bảng $n \\times n$, đánh dấu lần lượt $S_k = \\{1, 2, \\dots, k\\}$ và dừng ngay tại $k$ nhỏ nhất lần đầu phủ kín $1$ hàng hoặc $1$ cột để thấy $n - 1$ cặp ô kề nhau nhảy bậc.',
  summary30s: {
    examTarget: 'Câu IV Vòng 2 Chuyên KHTN (1.0 điểm)',
    coreIdea: 'Khi điền $1, 2, \\dots, n^2$ vào bảng $n \\times n$, giả sử phản chứng mọi cặp ô kề nhau chênh lệch $\\le n - 1$, rồi chọn $k$ nhỏ nhất để $S_k = \\{1..k\\}$ lần đầu phủ kín $1$ hàng (hoặc $1$ cột) — $n - 1$ cột còn lại sẽ ép ra mâu thuẫn Dirichlet.',
  },
  symbolGlossary: [
    {
      symbol: 'Nguyên lý Cực hạn',
      meaning: 'Trong một tập hữu hạn khác rỗng các số, luôn chọn được phần tử nhỏ nhất (hoặc lớn nhất) để làm điểm tựa phá vỡ bài toán.',
      example: 'Chọn chỉ số $k$ nhỏ nhất sao cho tập $S_k = \\{1, 2, \\dots, k\\}$ phủ kín một hàng hoặc một cột của bảng $10 \\times 10$.',
    },
    {
      symbol: 'Cấu hình đạt dấu bằng',
      meaning: 'Một cách điền số cụ thể vào bảng chứng minh rằng không thể đòi hỏi hiệu kề nhau lớn hơn $n$ nữa.',
      example: 'Điền theo hàng $1..n$, $n+1..2n$, ...: hiệu hai ô kề ngang là $1$, kề dọc là $n$, nên $\\max$ hiệu kề nhau đúng bằng $n$.',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Bảng $3 \\times 3$ điền số $1..9$',
    statement: 'Điền các số $1, 2, \\dots, 9$ vào bảng $3 \\times 3$. Chỉ ra một cách điền để mọi cặp ô kề nhau có hiệu $\\le 3$, và giải thích vì sao luôn có cặp hiệu $\\ge 3$.',
    steps: [
      'Cách điền đạt dấu bằng: Hàng 1 ghi $(1, 2, 3)$, Hàng 2 ghi $(4, 5, 6)$, Hàng 3 ghi $(7, 8, 9)$. Mọi cặp kề nhau chỉ chênh $1$ hoặc $3$ (nên hiệu $\\le 3$).',
      'Chứng minh luôn có cặp hiệu $\\ge 3$: giả sử phản chứng mọi cặp kề nhau có hiệu $\\le 2$.',
      'Xét $k$ nhỏ nhất để $S_k = \\{1..k\\}$ phủ kín 1 hàng hoặc 1 cột (giả sử hàng $i$, và $k$ ở cột $j$).',
      'Ở $2$ cột khác cột $j$, mỗi cột có 1 ô $\\le k-1$ và 1 ô $\\ge k+1$, nên có 2 cặp kề $(a_1, b_1), (a_2, b_2)$ với $b_t - a_t \\le 2 \\implies a_t \\ge k - 1$. Nhưng tập $\\{k-1\\}$ chỉ có $1$ số mà có tới $2$ ô $a_1, a_2$ phân biệt $\\implies$ vô lý!',
    ],
  },
  mustProveBox: [
    'Checklist 2 chiều bắt buộc của Cực trị Tổ hợp: Nếu đề hỏi "Tìm giá trị lớn nhất $k$ để luôn tồn tại hai ô kề nhau có hiệu $\\ge k$", BẮT BUỘC làm đủ 2 bước: (1) Chứng minh $k \\ge n$ luôn xảy ra với mọi cách điền, và (2) Chỉ ra một cách điền cụ thể khiến hiệu lớn nhất giữa 2 ô kề nhau chỉ bằng $n$.',
    'Khi dùng $S_k$ lần đầu phủ kín hàng $i$, phải giải thích rõ vì sao ô chứa $k$ bắt buộc nằm trên hàng $i$ (nếu không thì $S_{k-1}$ đã phủ kín hàng $i$, trái tính nhỏ nhất của $k$).',
  ],
  mistakeCompare: [
    {
      wrong: 'Tìm $k_{\\max} = n$ nhưng chỉ chứng minh luôn có cặp hiệu $\\ge n$, quên chỉ ra bảng ví dụ không có cặp nào hiệu $\\ge n+1$.',
      right: 'Viết tường minh bảng điền theo hàng $1, 2, \\dots, n$; $n+1, \\dots, 2n$; ... rồi kiểm tra hiệu ngang $= 1$, hiệu dọc $= n$.',
    },
    {
      wrong: 'Quên xét trường hợp $S_k$ phủ kín cột thay vì hàng.',
      right: 'Ghi rõ "Không mất tính tổng quát giả sử $S_k$ chứa trọn hàng $i$ (trường hợp $S_k$ chứa trọn cột làm hoàn toàn tương tự do vai trò hàng và cột như nhau)".',
    },
  ],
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
      whyBox:
        'Tại sao ở bước cuối lại chọn đúng tập $S_k$ phủ kín 1 hàng/cột đầu tiên? Vì ta cần tạo ra sự **chia tách**: có $9$ cột vừa chứa phần tử nhỏ ($\le k-1$, nằm ở hàng $i$), vừa chứa phần tử lớn ($\ge k+1$, nằm ở ngoài hàng $i$). Nhờ bước nhảy qua ranh giới $k$ này, mỗi cột phải đẻ ra 1 cặp ô kề nhau $(a_t, b_t)$ kẹp hai bên $k$, ép $9$ giá trị $a_t$ khác nhau vào chỉ $8$ số nguyên $\\{k-8, \\dots, k-1\\}$!',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh: Nguyên lý Cực hạn trên bảng $n \\times n$',
    questions: [
      {
        id: 'th3-q1',
        prompt: 'Trên bảng $8 \\times 8$ điền các số $1, 2, \\dots, 64$, giá trị lớn nhất của $k$ sao cho luôn tồn tại hai ô kề nhau có hiệu $\\ge k$ là:',
        options: ['$7$', '$8$', '$9$', '$16$'],
        correctIndex: 1,
        explanation: 'Tổng quát với bảng $n \\times n$, $k_{\\max} = n = 8$.',
      },
      {
        id: 'th3-q2',
        prompt: 'Trong chứng minh phản chứng bảng $10 \\times 10$ (giả sử mọi cặp kề hiệu $\\le 9$), vì sao ô chứa số $k$ bắt buộc phải nằm trên hàng $i$ được phủ kín lần đầu bởi $S_k$?',
        options: [
          'Vì $k$ là số lớn nhất trên bảng',
          'Vì nếu $k$ không nằm trên hàng $i$ thì toàn bộ hàng $i$ đã thuộc $S_{k-1}$, mâu thuẫn tính nhỏ nhất của $k$',
          'Vì hàng $i$ là hàng đầu tiên',
          'Vì mỗi cột chỉ có $10$ ô',
        ],
        correctIndex: 1,
        explanation: 'Tính cực hạn (nhỏ nhất) của $k$ ép phần tử cuối cùng $k$ của $S_k$ phải nằm ngay trên hàng $i$ vừa được phủ kín.',
      },
      {
        id: 'th3-q3',
        prompt: 'Nếu đề bài hỏi hiệu hai ô kề nhau trên bảng $10 \\times 10$ nhưng lại định nghĩa "kề nhau" là chung cạnh HOẶC chung đỉnh (kể cả chéo), cách điền theo hàng $1..10, 11..20, \\dots$ có hiệu lớn nhất giữa $2$ ô kề nhau bằng bao nhiêu?',
        options: ['$9$', '$10$', '$11$', '$12$'],
        correctIndex: 2,
        explanation: 'Ô $(1, 1)$ là $1$ và ô kề chéo $(2, 2)$ là $12$, hiệu là $12 - 1 = 11$ (lớn hơn $10$!).',
      },
    ],
  },
  exercises: [
    {
      id: 'th3-bt1',
      title: 'Bài 1 (KHTN 2024 Vòng 2 – Cực trị 2 chiều trên bảng $n \\times n$)',
      source: 'Đề thi Chuyên KHTN 2024 Vòng 2 – Câu IV',
      statement: `Xét bảng ô vuông $n \\times n$ ($n \\ge 3$) điền các số từ $1$ đến $n^2$. Tìm giá trị lớn nhất của $k$ sao cho luôn tồn tại hai ô kề nhau (chung cạnh) có hiệu $\\ge k$.`,
      hints: [
        'Chiều 1 (Chặn trên $k \\le n$): Chỉ ra cách điền lần lượt từ trái sang phải, từ trên xuống dưới $1, 2, \\dots, n$; $n+1, \\dots, 2n$; ... để thấy mọi cặp ô chung cạnh chỉ có hiệu $1$ hoặc $n$.',
        'Chiều 2 (Chứng minh $k = n$ luôn đúng): Giả sử phản chứng mọi cặp kề nhau hiệu $\\le n - 1$, dùng $S_k$ nhỏ nhất phủ kín $1$ hàng để tạo $n - 1$ số phân biệt $a_1, \\dots, a_{n-1} \\in \\{k-(n-2), \\dots, k-1\\}$ (chỉ có $n - 2$ giá trị!).',
      ],
      solution: `**Chiều 1 (Chứng minh $k \\le n$ bằng cấu hình mẫu):**
Điền vào ô ở hàng $r$ ($1 \\le r \\le n$), cột $c$ ($1 \\le c \\le n$) số $(r - 1)n + c$.
Khi đó:
- Hai ô chung cạnh theo chiều ngang có hiệu bằng $1 < n$.
- Hai ô chung cạnh theo chiều dọc có hiệu bằng $n$.
Do đó hiệu lớn nhất giữa hai ô chung cạnh trong bảng này là $n$, suy ra $k \\le n$.

**Chiều 2 (Chứng minh luôn tồn tại hai ô chung cạnh có hiệu $\\ge n$):**
Giả sử phản chứng mọi cặp ô chung cạnh đều có hiệu $\\le n - 1$. Chọn $k$ nhỏ nhất sao cho $S_k = \\{1, 2, \\dots, k\\}$ phủ kín một hàng hoặc một cột (giả sử hàng $i$, khi đó ô chứa $k$ nằm trên hàng $i$ tại cột $j$).
Với $n - 1$ cột khác cột $j$, mỗi cột đều có 1 ô $\\le k - 1$ (trên hàng $i$) và ít nhất 1 ô $\\ge k + 1$ (ngoài hàng $i$, do tính nhỏ nhất của $k$). Do đó trên mỗi cột này có cặp ô chung cạnh $(a_t, b_t)$ với $a_t \\le k - 1$ và $b_t \\ge k + 1$.
Theo giả thiết phản chứng, $b_t - a_t \\le n - 1 \\implies a_t \\ge b_t - (n - 1) \\ge (k + 1) - (n - 1) = k - n + 2$.
Vậy $n - 1$ số phân biệt $a_1, \\dots, a_{n-1}$ cùng nằm trong tập $\\{k - n + 2, \\dots, k - 1\\}$ chỉ gồm $n - 2$ số nguyên — vô lý theo Dirichlet!

**Kết luận:** Giá trị lớn nhất là $k = n$.`,
    },
    {
      id: 'th3-bt2',
      title: 'Bài 2 (Nguyên lý Cực hạn chọn phần tử lớn nhất trên đồ thị)',
      source: 'Bài tập rèn luyện chuẩn KHTN',
      statement: `Trong một giải đấu cờ vua có $n$ kỳ thủ ($n \\ge 2$), hai kỳ thủ bất kỳ đấu với nhau đúng $1$ ván (không có hòa). Chứng minh rằng luôn chọn được một kỳ thủ $A$ sao cho mọi kỳ thủ khác hoặc thua $A$, hoặc thua một người đã thua $A$.`,
      hints: [
        'Sử dụng nguyên lý cực hạn: chọn kỳ thủ $A$ có **số trận thắng nhiều nhất**.',
        'Giả sử phản chứng tồn tại kỳ thủ $B$ thắng $A$ và thắng tất cả những người thua $A$: khi đó số trận thắng của $B$ sẽ lớn hơn của $A$ (mâu thuẫn!).',
      ],
      solution: `**Bước 1 (Chọn phần tử cực hạn):**
Vì số kỳ thủ là hữu hạn, gọi $A$ là kỳ thủ có **số trận thắng nhiều nhất** (gọi tập các kỳ thủ thua $A$ là $W$, giả sử $|W| = m$).

**Bước 2 (Phản chứng):**
Giả sử tồn tại một kỳ thủ $B$ không thuộc $W$ (tức $B$ thắng $A$) và $B$ cũng không thua bất kỳ ai trong $W$ (tức $B$ thắng toàn bộ $m$ người trong $W$).

**Bước 3 (Chốt mâu thuẫn):**
Khi đó kỳ thủ $B$ thắng ít nhất là tất cả $m$ người trong $W$ cộng thêm chính $A$, tức số trận thắng của $B$ ít nhất là $m + 1 > m$ — mâu thuẫn với cách chọn $A$ có số trận thắng nhiều nhất!
Vậy mọi kỳ thủ $B \\neq A$ đều hoặc thua $A$, hoặc thua một người đã thua $A$ (đpcm).`,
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
