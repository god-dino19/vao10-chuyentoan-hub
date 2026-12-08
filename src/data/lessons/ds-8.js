export default {
  id: 'ds-8',
  title: 'Kỹ thuật Hạ bậc đa thức (UCT) & Cauchy-Schwarz 2 tầng',
  part: 1,
  subject: 'Đại số & BĐT',
  level: 'Phân loại 8–10',
  examWeight: '1.0 – 1.5 điểm (Câu 4 Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  visual: {
    type: 'uct-tangent',
    title: 'Đồ thị tiếp xúc Hạ bậc (UCT) tại điểm rơi (1; 3)',
    subtitle: 'Đường xanh 2x⁴ + 1 nằm hẳn dưới đường cam x¹⁴ - x⁶ + 3 và chạm khít tại x = 1',
  },
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào công thức',
      content: `- Gặp tử số bậc quá cao như $x^{14} - x^6 + 3$, không thể dùng trực tiếp AM-GM hay Cauchy-Schwarz được.
- Ý tưởng của **kỹ thuật hạ bậc (UCT)** giống như việc bạn thay một cây cầu gồ ghề bằng một mặt phẳng **chạm khít** vào điểm đáy của nó: tại điểm rơi $x = 1$, $x^{14} - x^6 + 3$ có giá trị bằng $3$. Ta tìm một biểu thức bậc thấp dễ xài hơn (như $2x^4 + 1$) cũng đi qua đúng điểm $(1; 3)$ và tiếp xúc mượt tại đó (đạo hàm bằng nhau) sao cho $x^{14} - x^6 + 3 \\ge 2x^4 + 1$ với mọi $x > 0$.
- Từ bậc $14$ hạ cái rụp xuống bậc $4$, phần còn lại chỉ việc dùng Cauchy-Schwarz hai lần liên tiếp là xong!`,
    },
    {
      type: 'theorem',
      title: 'Quy trình hạ bậc & Dồn biến',
      content: `- **Bước 1 (Nháp tìm đa thức hạ bậc):** Tại điểm rơi $x = x_0$, chọn $P(x) = mx^k + n$ sao cho $f(x_0) = P(x_0)$ và $f'(x_0) = P'(x_0)$ để hiệu $f(x) - P(x)$ chứa nhân tử $(x - x_0)^2$.
- **Bước 2 (Trình bày vào bài thi):** Biến đổi tương đương thành tích $(x^2 - 1)^2(\\dots) \\ge 0$ (tuyệt đối không viết đạo hàm vào bài thi THCS).
- **Bước 3 (Cauchy-Schwarz 2 tầng):**
  - Tầng 1: Biến $2x^4 + 1 = x^4 + x^4 + 1 \\ge \\frac{(2x^2 + 1)^2}{3}$ để tạo bình phương trên tử.
  - Tầng 2: Dùng dạng Engel cho cả $3$ phân thức rồi chặn trên mẫu số theo $t = x^2 + y^2 + z^2$.`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy BĐT 3 biến không có điều kiện ràng buộc và tử thức bậc rất cao ($x^{14} - x^6 + 3$):** Đoán điểm rơi $x = y = z = 1$, hạ bậc tử số về dạng $(ax^2 + b)^2$ rồi dùng Cauchy-Schwarz hai tầng.`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Dùng đạo hàm trực tiếp trong bài thi vào 10:** Chỉ dùng đạo hàm ở giấy nháp để tìm hệ số; trong bài làm chính thức phải phân tích nhân tử $(a^2 - 1)^2(\\dots) \\ge 0$.
- **Chặn mẫu số bị ngược chiều:** Muốn đánh giá phân số $\\ge$, phải tìm **chặn trên** cho mẫu số $\\sum Y_i$.`,
    },
  ],
  examples: [
    {
      id: 'ds8-ex1',
      title: 'Ví dụ (Đề chính thức Chuyên KHTN 2023 Vòng 2 – Câu II.2)',
      statement: `Cho $x, y, z$ là những số thực dương. Tìm giá trị nhỏ nhất của biểu thức:
$$M = \\frac{x^{14} - x^6 + 3}{x^2 y^2 + zx + zy} + \\frac{y^{14} - y^6 + 3}{y^2 z^2 + xy + xz} + \\frac{z^{14} - z^6 + 3}{z^2 x^2 + yz + yx}$$`,
      hint: `Dự đoán dấu bằng tại $x = y = z = 1$. Chứng minh $a^{14} - a^6 + 3 \\ge 2a^4 + 1$, sau đó dùng $2x^4 + 1 \\ge \\frac{(2x^2+1)^2}{3}$ và Cauchy-Schwarz dạng Engel.`,
      solution: `- **Bước 1 (Hạ bậc tử số):** Với mọi $a > 0$, ta chứng minh:
$$a^{14} - a^6 + 3 \\ge 2a^4 + 1 \\quad (*)$$
  Thật vậy, biến đổi tương đương:
$$(*) \\iff a^{14} - a^6 - 2a^4 + 2 \\ge 0 \\iff (a^2 - 1)^2(a^2 + 1)(a^8 + a^6 + 2a^4 + 2a^2 + 2) \\ge 0$$
  Bất đẳng thức cuối luôn đúng với mọi $a > 0$, dấu bằng xảy ra khi $a = 1$.
- **Bước 2 (Cauchy-Schwarz tầng 1):** Áp dụng $(*)$ và bất đẳng thức Cauchy-Schwarz $x^4 + x^4 + 1 \\ge \\frac{(x^2 + x^2 + 1)^2}{3} = \\frac{(2x^2 + 1)^2}{3}$, ta có:
$$x^{14} - x^6 + 3 \\ge 2x^4 + 1 \\ge \\frac{(2x^2 + 1)^2}{3}$$
  Thiết lập tương tự cho $y$ và $z$, suy ra:
$$M \\ge \\frac{1}{3}\\left(\\frac{(2x^2 + 1)^2}{x^2 y^2 + zx + zy} + \\frac{(2y^2 + 1)^2}{y^2 z^2 + xy + xz} + \\frac{(2z^2 + 1)^2}{z^2 x^2 + yz + yx}\\right)$$
- **Bước 3 (Cauchy-Schwarz tầng 2 – Dạng Engel):** Với các mẫu số đều dương, áp dụng bất đẳng thức Cauchy-Schwarz dạng Engel:
$$M \\ge \\frac{1}{3}\\cdot \\frac{(2x^2 + 2y^2 + 2z^2 + 3)^2}{x^2 y^2 + y^2 z^2 + z^2 x^2 + 2(xy + yz + zx)}$$
- **Bước 4 (Đánh giá mẫu số và dồn biến):** Áp dụng các bất đẳng thức quen thuộc:
$$x^2 y^2 + y^2 z^2 + z^2 x^2 \\le \\frac{(x^2 + y^2 + z^2)^2}{3} \\qquad \\text{và} \\qquad xy + yz + zx \\le x^2 + y^2 + z^2$$
  Đặt $t = x^2 + y^2 + z^2 > 0$, suy ra:
$$M \\ge \\frac{1}{3}\\cdot \\frac{(2t + 3)^2}{\\frac{t^2}{3} + 2t} = \\frac{(2t + 3)^2}{t^2 + 6t} = 3 + \\frac{t^2 - 6t + 9}{t^2 + 6t} = 3 + \\frac{(t - 3)^2}{t^2 + 6t} \\ge 3$$
- Dấu bằng xảy ra khi và chỉ khi $x = y = z = 1$.
- Vậy giá trị nhỏ nhất của $M$ là $3$, đạt được tại $x = y = z = 1$.`,
    },
  ],
  exercises: [
    {
      id: 'ds8-bt1',
      title: 'Bài 1',
      source: 'Đề kiểm tra KHTN 2023 Vòng 1 – Đợt 2, Câu IV',
      statement: `Cho các số thực dương $a, b, c$. Chứng minh rằng:
$$\\frac{a}{b+c} + \\frac{b}{c+a} + \\frac{c}{a+b} + \\frac{a+b+c}{\\sqrt{3(a^2+b^2+c^2)}} \\ge \\frac{5}{2}$$`,
      hint: `Dùng Nesbitt mở rộng $\\sum \\frac{a}{b+c} \\ge \\frac{(a+b+c)^2}{2(ab+bc+ca)} = 1 + \\frac{x}{2}$ với $x = \\frac{a^2+b^2+c^2}{ab+bc+ca} \\ge 1$, và $\\frac{a+b+c}{\\sqrt{3(a^2+b^2+c^2)}} \\ge \\frac{1}{2} + \\frac{1}{2x}$ rồi dùng AM-GM.`,
      answer: `Đẳng thức xảy ra tại $a = b = c$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Hạ bậc UCT & Cauchy-Schwarz 2 tầng', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Hạ bậc tử số (UCT)', level: 1, x: 70, y: 140 },
      { id: 'n2', label: 'Cauchy-Schwarz 2 tầng', level: 1, x: 430, y: 140 },
      { id: 'n1-1', label: 'Chứng minh (a²-1)²(...) ≥ 0', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: 'Tạo bình phương (2x²+1)² rồi dùng Engel', level: 2, x: 350, y: 260 },
      { id: 'n2-2', label: 'Dồn biến t = x² + y² + z²', level: 2, x: 530, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'n1', target: 'n1-1' },
      { id: 'e4', source: 'n2', target: 'n2-1' },
      { id: 'e5', source: 'n2', target: 'n2-2' },
    ],
  },
};
