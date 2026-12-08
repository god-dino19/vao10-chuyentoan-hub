export default {
  id: 'th-6',
  title: 'Cực trị Tổ hợp phân hoạch lớp đồng dư',
  part: 1,
  subject: 'Tổ hợp',
  level: 'Phân loại 8–10',
  examWeight: '1.0 điểm (Câu 5 Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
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
    },
  ],
  exercises: [
    {
      id: 'th6-bt1',
      title: 'Bài 1',
      source: 'Đề thi Chuyên KHTN 2021 Vòng 2 – Câu IV',
      statement: `Cho bảng ô vuông $2021 \\times 2021$. Tìm số nguyên dương $k$ lớn nhất sao cho có thể tô màu $k$ ô vuông đơn vị trên bảng sao cho trong mọi hình chữ nhật kích thước $1 \\times 3$ hoặc $3 \\times 1$ đều có nhiều nhất $2$ ô được tô màu (không có $3$ ô liên tiếp cùng màu).`,
      hint: `Chia mỗi hàng thành các dải $1 \\times 3$ và đếm số ô tô màu tối đa trên mỗi hàng (chú ý $2021 = 3 \\cdot 673 + 2$, mỗi dải $1\\times 3$ có $\\le 2$ ô, $2$ ô dư có $\\le 2$ ô). Sau đó xây dựng cách tô màu không tô các ô $(i, j)$ thỏa $i + j \\equiv 0 \\pmod{3}$ (hoặc $i - j \\equiv 0 \\pmod{3}$).`,
      answer: `Kiểm tra phần dư $2021 \\equiv 2 \\pmod{3}$ để chặn trên và tô màu theo đường chéo $\\pmod{3}$.`,
    },
    {
      id: 'th6-bt2',
      title: 'Bài 2',
      source: 'Đề kiểm tra KHTN 2024 Vòng 2 – Đợt 1',
      statement: `Có các học sinh thuộc hai trường $A$ và $B$ tham dự buổi liên hoan ($a + b \\le 80$). Biết mỗi học sinh trường $A$ quen đúng $4$ học sinh trường $B$, mỗi học sinh trường $B$ quen đúng $3$ học sinh trường $A$ và $a \\vdots 6$. Tìm số học sinh lớn nhất có thể tham dự.`,
      hint: `Đếm số cặp quen nhau theo hai cách: $4a = 3b \\implies a + b = \\frac{7}{3}a \\le 80 \\implies a \\le 34$. Kết hợp $a \\vdots 6$ để tìm $a_{\\max} = 30, b_{\\max} = 40$ và dựng đồ thị hai phía tương ứng.`,
      answer: `$a_{\\max} = 30,\\; b_{\\max} = 40 \\implies$ tổng tối đa $70$ học sinh.`,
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
