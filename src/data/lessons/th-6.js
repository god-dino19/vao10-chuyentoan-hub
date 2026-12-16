export default {
  id: 'th-6',
  title: 'Cực trị Tổ hợp phân hoạch lớp đồng dư',
  part: 3,
  subject: 'Tổ hợp',
  level: 'Phân loại 8–10',
  examWeight: '1.0 điểm (Câu 5 Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  summary30s: {
    examTarget: 'Câu 5 Vòng 2 Chuyên KHTN (1.0 điểm)',
    coreIdea: 'Khi đếm bộ $3$ phần tử liên tiếp có ràng buộc thứ tự $i < j < k$, hãy tạm bỏ ràng buộc thứ tự để chặn trên bằng $\\sum c_v c_{v+1} c_{v+2} \\le S_0 S_1 S_2 \\le (N/3)^3$, sau đó xếp dãy dấu bằng sao cho thứ tự $i < j < k$ tự động đúng.',
  },
  symbolGlossary: [
    {
      symbol: 'Tần suất $c_v$',
      meaning: 'Số lần giá trị $v$ xuất hiện trong dãy $a_1, a_2, \\dots, a_N$.',
      example: 'Trong dãy $(1, 1, 2, 2, 3, 3)$ thì $c_1 = 2,\\; c_2 = 2,\\; c_3 = 2$ và $c_1 + c_2 + c_3 = 6$.',
    },
    {
      symbol: 'Phân hoạch lớp đồng dư $\\pmod{3}$',
      meaning: 'Chia tất cả các giá trị $v$ thành $3$ nhóm theo số dư khi chia cho $3$: chia hết cho $3$ ($S_0$), dư $1$ ($S_1$) và dư $2$ ($S_2$).',
      example: 'Mọi bộ $3$ số liên tiếp $(v, v+1, v+2)$ luôn có đúng $1$ số thuộc mỗi nhóm $S_0, S_1, S_2$.',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Thử với dãy ngắn $N = 6$ phần tử',
    statement: 'Với dãy $6$ số nguyên dương $a_1, \\dots, a_6$, tìm giá trị lớn nhất của số bộ $(i, j, k)$ ($1 \\le i < j < k \\le 6$) sao cho $a_j = a_i + 1$ và $a_k = a_j + 1$.',
    steps: [
      'Gọi $c_v$ là số lần xuất hiện của $v$ ($\\sum c_v = 6$). Bỏ điều kiện $i < j < k$, số bộ $(v, v+1, v+2)$ tối đa là $\\sum c_v c_{v+1} c_{v+2}$.',
      'Gom $c_v$ thành $S_0, S_1, S_2$ theo số dư $v \\pmod{3}$ ($S_0 + S_1 + S_2 = 6$). Mỗi tích $c_v c_{v+1} c_{v+2}$ đều nằm trong khai triển của $S_0 S_1 S_2$.',
      'Theo AM-GM $3$ số: $S_0 S_1 S_2 \\le \\left(\\frac{6}{3}\\right)^3 = 2^3 = 8$.',
      'Dãy đạt dấu bằng: $(1, 1, 2, 2, 3, 3)$ — mọi vị trí $1$ đều đứng trước $2$, mọi vị trí $2$ đều đứng trước $3$, tạo đúng $2 \\cdot 2 \\cdot 2 = 8$ bộ!',
    ],
  },
  mustProveBox: [
    'Checklist 2 chiều bắt buộc của Cực trị Tổ hợp: (1) Chứng minh $m \\le 8\\,000\\,000$ bằng AM-GM $3$ số (nhớ viết lại chứng minh phụ AM-GM 3 số nếu bài yêu cầu chặt), và (2) Chỉ ra dãy cụ thể đạt dấu bằng kèm giải thích vì sao $i < j < k$ tự động thỏa mãn.',
    'Phải giải thích rõ vì sao $\\sum c_v c_{v+1} c_{v+2} \\le S_0 S_1 S_2$: vì mỗi bộ $(v, v+1, v+2)$ ứng với đúng $1$ hạng tử phân biệt trong khai triển tích $S_0 S_1 S_2$ và các $c_v \\ge 0$.',
  ],
  mistakeCompare: [
    {
      wrong: 'Chỉ chứng minh $m \\le 200^3 = 8\\,000\\,000$ rồi kết luận ngay $m_{\\max} = 8\\,000\\,000$.',
      right: 'Phải viết dãy $200$ số $1$, rồi $200$ số $2$, rồi $200$ số $3$ và giải thích $i < j < k$ tự động đúng.',
    },
    {
      wrong: 'Xếp dãy dấu bằng lộn xộn kiểu $1, 2, 3, 1, 2, 3, \\dots$',
      right: 'Nếu xếp xen kẽ $1, 2, 3, 1, 2, 3$, các số $1$ ở cuối không ghép được với số $2, 3$ ở đầu, làm mất rất nhiều bộ!',
    },
  ],
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào công thức',
      content: `- Bài toán yêu cầu chọn vị trí $i < j < k$ sao cho $a_i, a_j, a_k$ là $3$ số nguyên liên tiếp ($v, v+1, v+2$). Cái khó nằm ở điều kiện thứ tự $i < j < k$.
- Mẹo cực thông minh là **tạm quên điều kiện $i < j < k$ đi** để chặn trên bằng tích số lần xuất hiện $c_v c_{v+1} c_{v+2}$. Vì ba số liên tiếp $(v, v+1, v+2)$ lúc nào cũng có $1$ số chia hết cho $3$, $1$ số chia $3$ dư $1$, $1$ số chia $3$ dư $2$, nên tổng $\\sum c_v c_{v+1} c_{v+2}$ nằm gọn trong tích $S_0 S_1 S_2$!
- Cuối cùng dùng AM-GM $S_0 S_1 S_2 \\le 200^3$, rồi chỉ cần xếp toàn bộ $200$ số $1$ lên đầu, $200$ số $2$ ở giữa, $200$ số $3$ ở cuối là điều kiện $i < j < k$ **tự động đúng hết**!`,
    },
    {
      type: 'theorem',
      title: 'Quy trình 2 bước cho Cực trị Tổ hợp',
      content: `- **Bước 1 (Chặn trên bằng phân hoạch $\\pmod{3}$ & AM-GM):**
  - Bỏ ràng buộc thứ tự $i < j < k$ để có $m \\le \\sum_{v \\ge 1} c_v c_{v+1} c_{v+2}$.
  - Chia các $c_v$ thành $3$ nhóm $S_0, S_1, S_2$ theo số dư của $v \\pmod{3}$ ($S_0 + S_1 + S_2 = N$).
  - Đánh giá $\\sum c_v c_{v+1} c_{v+2} \\le S_0 S_1 S_2 \\le \\left(\\frac{N}{3}\\right)^3$.
- **Bước 2 (Xây dựng cấu hình đạt dấu bằng):**
  - Xếp các giá trị đạt dấu bằng sao cho điều kiện thứ tự $i < j < k$ tự động thỏa mãn.`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy bài toán đếm bộ $3$ số liên tiếp $a_j = a_i + 1,\\; a_k = a_j + 1$ trong dãy độ dài $N$:** Dùng ngay tần suất $c_v$, phân hoạch theo $\\pmod{3}$ và áp dụng AM-GM $3$ số.`,
    },
    {
      type: 'warning',
      title: 'Bẫy mất điểm oan bắt buộc tránh',
      content: `- **Chỉ chứng minh chặn trên mà quên xếp dãy dấu bằng:** Mất ngay $0,5/1,0$ điểm!
- **Ngộ nhận tính thứ tự $i < j < k$:** Phải giải thích rõ tại sao dãy $\\underbrace{1,\\dots,1}_{200},\\; \\underbrace{2,\\dots,2}_{200},\\; \\underbrace{3,\\dots,3}_{200}$ tự động đảm bảo mọi cách chọn $(1, 2, 3)$ đều có $i < j < k$.`,
    },
  ],
  examples: [
    {
      id: 'th6-ex1',
      title: 'Ví dụ (Đề chính thức Chuyên KHTN 2026 Vòng 2 – Câu 5)',
      statement: `Với mỗi dãy số $a_1, a_2, \\dots, a_{600}$ gồm $600$ số nguyên dương, ký hiệu $m$ là số bộ $(a_i, a_j, a_k)$ với $1 \\le i < j < k \\le 600$ thỏa mãn $a_j = a_i + 1$ và $a_k = a_j + 1$. Xét tất cả các dãy số như trên, hãy tìm giá trị lớn nhất có thể của $m$.`,
      hint: `Gọi $c_v$ là số lần xuất hiện của giá trị $v$ trong dãy ($\\sum c_v = 600$). Bỏ điều kiện $i < j < k$ để có $m \\le \\sum c_v c_{v+1} c_{v+2} \\le S_0 S_1 S_2$ rồi dùng AM-GM $3$ số.`,
      solution: `- Với mỗi số nguyên dương $v$, gọi $c_v \\ge 0$ là số lần xuất hiện của giá trị $v$ trong dãy $a_1, a_2, \\dots, a_{600}$. Ta có $\\sum_{v=1}^{\\infty} c_v = 600$.
- Mỗi bộ $(i, j, k)$ thỏa $1 \\le i < j < k \\le 600$ và $a_i = v,\\; a_j = v + 1,\\; a_k = v + 2$ là một cách chọn vị trí mang giá trị $v$, $v+1$ và $v+2$. Khi bỏ điều kiện thứ tự $i < j < k$, số bộ như vậy ứng với giá trị $v$ không vượt quá $c_v c_{v+1} c_{v+2}$. Suy ra:
$$m \\le \\sum_{v=1}^{\\infty} c_v c_{v+1} c_{v+2}$$
- Phân hoạch các số $c_v$ theo số dư của $v$ khi chia cho $3$, đặt:
$$S_0 = \\sum_{k \\ge 1} c_{3k}, \\qquad S_1 = \\sum_{k \\ge 0} c_{3k+1}, \\qquad S_2 = \\sum_{k \\ge 0} c_{3k+2}$$
  Khi đó $S_0 + S_1 + S_2 = 600$ và $S_0, S_1, S_2 \\ge 0$.
- Vì mọi bộ ba số liên tiếp $(v, v+1, v+2)$ đều chứa đúng một số chia hết cho $3$, một số chia $3$ dư $1$ và một số chia $3$ dư $2$, nên mọi số hạng $c_v c_{v+1} c_{v+2}$ (đôi một khác nhau) đều xuất hiện trong khai triển của tích $S_0 S_1 S_2$. Do $c_v \\ge 0$, ta có:
$$\\sum_{v=1}^{\\infty} c_v c_{v+1} c_{v+2} \\le S_0 S_1 S_2$$
- Áp dụng bất đẳng thức AM-GM cho $3$ số không âm $S_0, S_1, S_2$:
$$m \\le S_0 S_1 S_2 \\le \\left(\\frac{S_0 + S_1 + S_2}{3}\\right)^3 = \\left(\\frac{600}{3}\\right)^3 = 200^3 = 8\\,000\\,000$$
- **Chỉ ra cấu hình dấu bằng:** Xét dãy gồm $200$ số $1$ đứng đầu, tiếp theo là $200$ số $2$, và cuối cùng là $200$ số $3$:
$$\\underbrace{1, 1, \\dots, 1}_{200},\\; \\underbrace{2, 2, \\dots, 2}_{200},\\; \\underbrace{3, 3, \\dots, 3}_{200}$$
  Khi đó mọi cách chọn $1$ vị trí $i$ chứa số $1$, $1$ vị trí $j$ chứa số $2$ và $1$ vị trí $k$ chứa số $3$ đều tự động thỏa mãn $1 \\le i < j < k \\le 600$, tạo ra đúng $200 \\times 200 \\times 200 = 8\\,000\\,000$ bộ.
- Vậy giá trị lớn nhất có thể của $m$ là $8\\,000\\,000$.`,
      whyBox:
        'Tại sao trong bài KHTN 2026 Câu 5 ta lại dám **bỏ qua điều kiện $i < j < k$** khi đánh giá chặn trên? Vì khi bỏ điều kiện thứ tự, ta chỉ làm số bộ tăng thêm (hoặc giữ nguyên), nên dấu $\\le$ vẫn đúng! Sau đó, chính cấu hình tối ưu $(\\underbrace{1..1}_{200}, \\underbrace{2..2}_{200}, \\underbrace{3..3}_{200})$ lại làm cho dấu bằng ở cả 3 bước (bỏ thứ tự, $\\sum \\le S_0 S_1 S_2$, và AM-GM) xảy ra đồng thời — tuyệt đối hoàn hảo!',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh: Cực trị Tổ hợp & Lớp đồng dư',
    questions: [
      {
        id: 'th6-q1',
        prompt: 'Với dãy $300$ số nguyên dương, giá trị lớn nhất của số bộ $(i, j, k)$ ($i < j < k$) thỏa $a_j = a_i + 1,\\; a_k = a_j + 1$ bằng:',
        options: ['$100^2 = 10\\,000$', '$100^3 = 1\\,000\\,000$', '$300^3$', '$300$'],
        correctIndex: 1,
        explanation: '$S_0 S_1 S_2 \\le \\left(\\frac{300}{3}\\right)^3 = 100^3 = 1\\,000\\,000$, đạt được tại $100$ số $1$, $100$ số $2$, $100$ số $3$.',
      },
      {
        id: 'th6-q2',
        prompt: 'Vì sao mọi tích $c_v c_{v+1} c_{v+2}$ đều xuất hiện trong khai triển của $S_0 S_1 S_2$?',
        options: [
          'Vì $c_v$ luôn dương',
          'Vì trong $3$ số nguyên liên tiếp $v, v+1, v+2$ luôn có đúng $1$ số chia hết cho $3$, $1$ số chia $3$ dư $1$, $1$ số chia $3$ dư $2$',
          'Vì $S_0 = S_1 = S_2$',
          'Vì $600$ chia hết cho $3$',
        ],
        correctIndex: 1,
        explanation: 'Mỗi bộ ba $(v, v+1, v+2)$ cho đúng một hạng tử thuộc $S_0 \\cdot S_1 \\cdot S_2$ và các bộ ba ứng với $v$ khác nhau thì tạo các hạng tử khác nhau.',
      },
      {
        id: 'th6-q3',
        prompt: 'Nếu muốn dãy $6$ số gồm hai số $1$, hai số $2$, hai số $3$ đạt tối đa $8$ bộ $(1, 2, 3)$ với $i < j < k$, cách xếp nào sau đây ĐÚNG?',
        options: [
          '$(1, 2, 3, 1, 2, 3)$',
          '$(3, 3, 2, 2, 1, 1)$',
          '$(1, 1, 2, 2, 3, 3)$',
          '$(1, 2, 1, 3, 2, 3)$',
        ],
        correctIndex: 2,
        explanation: 'Chỉ $(1, 1, 2, 2, 3, 3)$ mới đảm bảo mọi vị trí $1$ đứng trước mọi vị trí $2$ và mọi vị trí $2$ đứng trước mọi vị trí $3$.',
      },
    ],
  },
  exercises: [
    {
      id: 'th6-bt1',
      title: 'Bài 1 (Tô màu bảng $2022 \\times 2022$ theo lớp đồng dư $\\pmod{3}$)',
      source: 'Đề luyện tập theo mẫu KHTN Vòng 2',
      statement: `Cho bảng ô vuông $2022 \\times 2022$. Tìm số nguyên dương $k$ lớn nhất sao cho có thể tô màu $k$ ô vuông đơn vị trên bảng sao cho trong mọi hình chữ nhật kích thước $1 \\times 3$ hoặc $3 \\times 1$ đều có nhiều nhất $2$ ô được tô màu.`,
      hints: [
        'Chiều 1 (Chặn trên): Chia mỗi hàng $2022$ ô thành $674$ dải $1 \\times 3$ rời nhau ($2022 = 3 \\cdot 674$). Mỗi dải $1 \\times 3$ chứa tối đa $2$ ô tô màu.',
        'Chiều 2 (Chỉ ra cách tô): Tô tất cả các ô $(i, j)$ thỏa $i + j \\not\\equiv 0 \\pmod{3}$ và kiểm tra tổng số ô được tô bằng đúng $\\frac{2}{3} \\cdot 2022^2$.',
      ],
      solution: `**Chiều 1 (Chứng minh $k \\le 2\\,725\\,656$):**
Vì $2022 = 3 \\cdot 674$, ta chia mỗi hàng $2022$ ô thành $674$ hình chữ nhật $1 \\times 3$ rời nhau.
Theo giả thiết, mỗi hình chữ nhật $1 \\times 3$ chứa tối đa $2$ ô được tô màu, nên mỗi hàng chứa nhiều nhất $674 \\cdot 2 = 1348$ ô được tô màu.
Nhân cho $2022$ hàng, ta có:
$$k \\le 2022 \\cdot 1348 = 2\\,725\\,656$$

**Chiều 2 (Chỉ ra cách tô đạt đúng $2\\,725\\,656$ ô):**
Đánh số các hàng $i$ và cột $j$ từ $1$ đến $2022$. Ta tô màu tất cả các ô $(i, j)$ thỏa mãn $i + j \\not\\equiv 0 \\pmod{3}$ (chỉ để trắng các ô $i + j \\equiv 0 \\pmod{3}$).
- Trong mọi dải $1 \\times 3$ hay $3 \\times 1$ bất kỳ, $3$ giá trị $i + j$ là $3$ số nguyên liên tiếp nên có đúng $1$ ô chia hết cho $3$ (được để trắng), suy ra có đúng $2$ ô được tô màu (thỏa mãn đề bài).
- Trên mỗi hàng $i$, tập $i + 1, \\dots, i + 2022$ gồm $2022$ số nguyên liên tiếp nên có đúng $674$ số chia hết cho $3$ (để trắng) và $1348$ số không chia hết cho $3$ (được tô).
Vậy tổng số ô được tô trên cả bảng là $2022 \\cdot 1348 = 2\\,725\\,656$. Đáp số $k_{\\max} = 2\\,725\\,656$.`,
    },
    {
      id: 'th6-bt2',
      title: 'Bài 2 (KHTN 2024 Vòng 2 – Cực trị đếm cặp quen nhau)',
      source: 'Đề kiểm tra KHTN 2024 Vòng 2 – Đợt 1',
      statement: `Có các học sinh thuộc hai trường $A$ và $B$ tham dự buổi liên hoan ($a + b \\le 80$, với $a, b$ là số học sinh trường $A, B$). Biết mỗi học sinh trường $A$ quen đúng $4$ học sinh trường $B$, mỗi học sinh trường $B$ quen đúng $3$ học sinh trường $A$ và $a \\vdots 6$. Tìm số học sinh lớn nhất có thể tham dự.`,
      hints: [
        'Đếm số cặp học sinh quen nhau giữa hai trường theo $2$ cách: $4a = 3b$.',
        'Thay $b = \\frac{4}{3}a$ vào $a + b \\le 80$ để tìm $a \\le 34$, kết hợp $a \\vdots 6$ suy ra $a_{\\max} = 30,\\; b_{\\max} = 40$, và kiểm tra có dựng được đồ thị hai phía tương ứng không.',
      ],
      solution: `**Bước 1 (Chặn trên số học sinh):**
Đếm số cặp học sinh $(x, y)$ ($x$ thuộc trường $A$, $y$ thuộc trường $B$) quen nhau theo $2$ cách:
- Theo trường $A$: $4a$ cặp.
- Theo trường $B$: $3b$ cặp.
Suy ra $4a = 3b \\implies b = \\frac{4}{3}a$.
Thay vào điều kiện $a + b \\le 80$:
$$a + \\frac{4}{3}a \\le 80 \\iff \\frac{7}{3}a \\le 80 \\iff a \\le \\frac{240}{7} \\approx 34{,}28$$
Vì $a \\in \\mathbb{N}^*$ và $a \\vdots 6$ nên giá trị lớn nhất có thể của $a$ là $a = 30$. Khi đó $b = \\frac{4}{3} \\cdot 30 = 40$, tổng $a + b = 70$.

**Bước 2 (Chỉ ra cấu hình đạt dấu bằng $a = 30, b = 40$):**
Chia $30$ học sinh trường $A$ thành $10$ nhóm, mỗi nhóm $3$ học sinh; chia $40$ học sinh trường $B$ thành $10$ nhóm, mỗi nhóm $4$ học sinh.
Cho mỗi học sinh ở nhóm thứ $i$ của trường $A$ quen với cả $4$ học sinh ở nhóm thứ $i$ của trường $B$ ($i = 1, \\dots, 10$). Khi đó mỗi học sinh trường $A$ quen đúng $4$ bạn trường $B$, mỗi học sinh trường $B$ quen đúng $3$ bạn trường $A$.

Vậy số học sinh lớn nhất có thể tham dự là $70$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Cực trị Tổ hợp & Lớp đồng dư', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Chặn trên bằng AM-GM', level: 1, x: 70, y: 140 },
      { id: 'n2', label: 'Xây dựng cấu hình dấu bằng', level: 1, x: 430, y: 140 },
      { id: 'n1-1', label: 'Bỏ thứ tự i<j<k, phân hoạch mod 3', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: 'Xếp 200 số 1, 200 số 2, 200 số 3', level: 2, x: 430, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'n1', target: 'n1-1' },
      { id: 'e4', source: 'n2', target: 'n2-1' },
    ],
  },
};
