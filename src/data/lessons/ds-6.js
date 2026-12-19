export default {
  id: 'ds-6',
  title: 'BĐT Hölder & AM-GM cân bằng trọng số tại điểm rơi',
  part: 3,
  subject: 'Đại số & BĐT',
  level: 'Nâng cao',
  examWeight: '1.0 – 1.5 điểm (Câu 2.2 Vòng 1 & Vòng 2)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  summary30s: {
    examTarget: 'Câu 2.2 Vòng 1 hoặc Vòng 2 Chuyên KHTN (1.0 – 1.5 điểm)',
    coreIdea: 'Khi biểu thức chứa tích nhiều nhân tử lệch bậc tại điểm rơi $a = k$, nhân thêm hằng số và lặp lại số lần thích hợp sao cho tại $a = k$ mọi số hạng đều bằng nhau và khi cộng lại biến $a$ tự triệt tiêu thành hằng số.',
  },
  symbolGlossary: [
    {
      symbol: 'Điểm rơi $a = k$',
      meaning: 'Giá trị của biến làm các biểu thức đối xứng bằng nhau (ví dụ $a+b+c=\\frac{3}{2} \\implies$ điểm rơi $a=b=c=\\frac{1}{2}$).',
      example: 'Với $\\sqrt{a}$, muốn đánh giá $\\sqrt{a} \\le \\dots$ đạt dấu bằng tại $a = \\frac{1}{2}$, ta ghép $\\sqrt{a \\cdot \\frac{1}{2}} \\le \\frac{a + 1/2}{2}$.',
    },
    {
      symbol: 'Cân bằng trọng số',
      meaning: 'Chọn hệ số nhân và số lần lặp của từng thừa số trong AM-GM để vừa bằng nhau tại điểm rơi, vừa triệt tiêu biến khi lấy tổng.',
      example: '$12a$, bốn số $4(2-a)$ và hai số $(2a+5)$ có tổng hệ số của $a$ là $12 - 16 + 4 = 0$, nên tổng của chúng là hằng số.',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Chọn hệ số tại điểm rơi $a = 4$',
    statement: 'Cho $a > 0$. Chặn trên $\\sqrt{a}$ bằng biểu thức bậc nhất theo $a$ sao cho dấu bằng xảy ra đúng tại $a = 4$.',
    steps: [
      'Để AM-GM 2 số $a$ và $k$ đạt dấu bằng tại $a = 4$, bắt buộc chọn $k = 4$.',
      'Áp dụng AM-GM: $\\sqrt{4a} \\le \\frac{a + 4}{2} \\implies 2\\sqrt{a} \\le \\frac{a + 4}{2}$.',
      'Chia cả hai vế cho $2$: $\\sqrt{a} \\le \\frac{a + 4}{4}$.',
      'Kiểm tra tại $a = 4$: $VT = \\sqrt{4} = 2$, $VP = \\frac{4 + 4}{4} = 2$ (khớp!).',
    ],
  },
  mustProveBox: [
    'Trong bài thi Chuyên KHTN, nếu dùng AM-GM cho $4$ số hay $8$ số dương, phải viết 3–4 dòng chứng minh quy nạp từ AM-GM $2$ số ($x_1 x_2 \\le (\\frac{x_1+x_2}{2})^2$).',
    'Trước khi áp dụng AM-GM cho biểu thức chứa hiệu như $(2 - a)$, bắt buộc phải chứng minh $2 - a > 0$ từ giả thiết (ví dụ $a + b + c = \\frac{3}{2}$ và $a,b,c > 0 \\implies a < \\frac{3}{2} < 2$).',
  ],
  mistakeCompare: [
    {
      wrong: 'Quên cân bằng tại điểm rơi: thay $a = \\frac{1}{2}$ vào thấy $12a = 6$, $2(2-a) = 3$ (không bằng nhau!) mà vẫn đem đi AM-GM.',
      right: 'Tính giá trị tại $a = \\frac{1}{2}$ trước: $2 - a = \\frac{3}{2}$ và $2a + 5 = 6$, nên phải nhân $4(2 - a) = 6$ và $12a = 6$ để tất cả đều bằng $6$.',
    },
    {
      wrong: 'Nhảy bước thiếu căn hoặc biến đổi sai $\\frac{\\sqrt{a}}{(2-a)^2(2a+5)} \\ge \\dots$ thành hằng số không phụ thuộc $a$.',
      right: 'Nhân thêm $1$ thừa số $a$ (để tạo $a$ dưới tử $\\frac{a}{\\sqrt{a}(2-a)^2(2a+5)}$), chặn trên $\\sqrt{a}(2-a)^2(2a+5) \\le C$, rồi nghịch đảo thành $\\ge \\frac{a}{C}$.',
    },
  ],
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào công thức',
      content: `- Bất đẳng thức AM-GM chỉ đạt dấu bằng khi các số đem đi trung bình cộng **phải bằng nhau**.
- Giả sử bài toán đạt giá trị nhỏ nhất tại $a = \\frac{1}{2}$, nhưng trong biểu thức lại có $\\sqrt{a}$ hay $(a + 1)(2 - a)^4(2a + 5)^2$. Nếu thay $a = \\frac{1}{2}$ vào, ta thấy $6 = 12a = 4(2 - a) = 2a + 5 = 6$ — **vừa khít bằng $6$**!
- Bí quyết của kỹ thuật "cân bằng trọng số" là: **nhẩm trước điểm rơi** $a = \\frac{1}{2}$, rồi ghép thêm đúng hằng số sao cho các thừa số bằng nhau tại đúng điểm rơi đó.`,
    },
    {
      type: 'theorem',
      title: 'BĐT Hölder 3 dãy & Cách ghép điểm rơi',
      content: `- **Bất đẳng thức Hölder 3 dãy:** Với các số thực dương $a_i, b_i, c_i$:
$$\\left(\\sum_{i=1}^n a_i^3\\right)\\left(\\sum_{i=1}^n b_i^3\\right)\\left(\\sum_{i=1}^n c_i^3\\right) \\ge \\left(\\sum_{i=1}^n a_i b_i c_i\\right)^3$$
- **AM-GM $3$ số tại điểm rơi $a = k$:**
  - Để khử $\\sqrt[3]{a^2}$ (với $a, k > 0$): viết $\\sqrt[3]{a^2} = \\frac{1}{\\sqrt[3]{k}} \\sqrt[3]{a \\cdot a \\cdot k} \\le \\frac{1}{\\sqrt[3]{k}} \\cdot \\frac{2a + k}{3}$.
  - Để chặn trên $(2a + k)(M - a)^2$: nhân hệ số cho biến $a$ ở hai thừa số triệt tiêu nhau khi cộng (ví dụ $(4a+1) + (4-2a) + (4-2a) = 9$, hằng số!).`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy phân thức có $\\sqrt{a}$ trên tử và tích $(2-a)^2(2a+5)$ dưới mẫu:** Dùng AM-GM $8$ số tại điểm rơi $a = \\frac{1}{2}$ (chọn trọng số sao cho $6 = 12a = 4(2-a) = 2a+5$) để chặn trên $\\sqrt{a}(2-a)^2(2a+5)$, rồi chốt bằng Cauchy-Schwarz dạng Engel.`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Quên chứng minh $2 - a > 0$:** Trước khi dùng AM-GM cho $(4 - 2a)$, phải chỉ rõ từ $a, b, c > 0$ và $a + b + c = \\frac{3}{2}$ suy ra $a < \\frac{3}{2} < 2$, nên $2 - a > 0$.`,
    },
  ],
  examples: [
    {
      id: 'ds6-ex1',
      title: 'Ví dụ (Đề chính thức Chuyên KHTN 2025 Vòng 1 – Câu 2b)',
      statement: `Xét các số thực dương $a, b, c$ thỏa mãn $a + b + c = \\frac{3}{2}$. Tìm giá trị nhỏ nhất của biểu thức:
$$P = \\frac{\\sqrt{a}}{(2 - a)^2(2a + 5)} + \\frac{\\sqrt{b}}{(2 - b)^2(2b + 5)} + \\frac{\\sqrt{c}}{(2 - c)^2(2c + 5)} + \\frac{1}{a + b + \\frac{1}{2}} + \\frac{1}{b + c + \\frac{1}{2}} + \\frac{1}{c + a + \\frac{1}{2}}$$`,
      hint: `Dự đoán dấu bằng tại $a = b = c = \\frac{1}{2}$. Chứng minh bổ đề Cô-si $8$ số từ Cô-si $2$ số, áp dụng cho bộ $8$ số: $6$, $12a$, bốn số $4(2-a)$ và hai số $(2a+5)$ để chặn dưới $\\frac{\\sqrt{a}}{(2-a)^2(2a+5)} \\ge \\frac{2\\sqrt{2}}{27}a$, rồi dùng Engel cho phần còn lại.`,
      solution: `- **Bước 1 (Chứng minh bổ đề Cô-si $8$ số dương từ Cô-si $2$ số):**
  Với $x_1, x_2 > 0$, từ $(\\sqrt{x_1} - \\sqrt{x_2})^2 \\ge 0$ ta có $x_1 x_2 \\le \\left(\\frac{x_1 + x_2}{2}\\right)^2$. Áp dụng liên tiếp cho $4$ số dương:
  $$x_1 x_2 x_3 x_4 \\le \\left(\\frac{x_1 + x_2}{2}\\right)^2\\left(\\frac{x_3 + x_4}{2}\\right)^2 \\le \\left(\\frac{x_1 + x_2 + x_3 + x_4}{4}\\right)^4.$$
  Tương tự, gom $8$ số dương thành hai nhóm $4$ số: $x_1 x_2 \\cdots x_8 \\le \\left(\\frac{x_1 + \\dots + x_8}{8}\\right)^8$. Dấu bằng khi $x_1 = \\dots = x_8$.
- **Bước 2 (Đánh giá tách biến tại điểm rơi $a = \\frac{1}{2}$):**
  Vì $a, b, c > 0$ và $a + b + c = \\frac{3}{2}$ nên $0 < a < \\frac{3}{2} < 2 \\implies 2 - a > 0$. Áp dụng Cô-si $8$ số cho bộ gồm: một số $6$, một số $12a$, bốn số $4(2 - a)$ và hai số $(2a + 5)$:
  $$6 \\cdot 12a \\cdot \\big[4(2 - a)\\big]^4 \\cdot (2a + 5)^2 \\le \\left(\\frac{6 + 12a + 4\\cdot 4(2 - a) + 2(2a + 5)}{8}\\right)^8 = \\left(\\frac{48}{8}\\right)^8 = 6^8.$$
  Suy ra $6\\cdot 12\\cdot 256\\cdot a(2-a)^4(2a+5)^2 \\le 6^8 \\implies a(2-a)^4(2a+5)^2 \\le \\frac{6^7}{12\\cdot 256} = \\frac{6^6}{2\\cdot 256} = \\frac{729}{8}$.
  Lấy căn bậc hai hai vế dương (vì $2-a > 0$):
  $$\\sqrt{a}(2 - a)^2(2a + 5) \\le \\frac{27}{2\\sqrt{2}}.$$
  Viết lại $\\frac{\\sqrt{a}}{(2 - a)^2(2a + 5)} = \\frac{a}{\\sqrt{a}(2 - a)^2(2a + 5)}$ rồi thay đánh giá trên (vì $a > 0$):
  $$\\frac{\\sqrt{a}}{(2 - a)^2(2a + 5)} \\ge \\frac{2\\sqrt{2}}{27}a.$$
  Làm tương tự cho $b, c$ rồi cộng theo vế (với $a + b + c = \\frac{3}{2}$):
  $$\\sum \\frac{\\sqrt{a}}{(2 - a)^2(2a + 5)} \\ge \\frac{2\\sqrt{2}}{27}(a + b + c) = \\frac{2\\sqrt{2}}{27} \\cdot \\frac{3}{2} = \\frac{\\sqrt{2}}{9}.$$
- **Bước 3 (Chứng minh và áp dụng BĐT cộng mẫu Engel cho $3$ số):**
  Với các số dương $y_1, y_2, y_3$, theo Bunyakovsky: $\\left(\\frac{1}{y_1} + \\frac{1}{y_2} + \\frac{1}{y_3}\\right)(y_1 + y_2 + y_3) \\ge (1+1+1)^2 = 9 \\implies \\frac{1}{y_1} + \\frac{1}{y_2} + \\frac{1}{y_3} \\ge \\frac{9}{y_1 + y_2 + y_3}$.
  Áp dụng cho $\\sum \\frac{1}{a + b + \\frac{1}{2}}$:
  $$\\frac{1}{a + b + \\frac{1}{2}} + \\frac{1}{b + c + \\frac{1}{2}} + \\frac{1}{c + a + \\frac{1}{2}} \\ge \\frac{9}{2(a + b + c) + \\frac{3}{2}} = \\frac{9}{3 + \\frac{3}{2}} = 2.$$
- **Bước 4 (Kết luận):**
  Cộng hai đánh giá ta có $P \\ge 2 + \\frac{\\sqrt{2}}{9}$. Dấu bằng xảy ra khi và chỉ khi $a = b = c = \\frac{1}{2}$. Vậy $P_{\\min} = 2 + \\frac{\\sqrt{2}}{9}$.`,
      whyBox:
        'Cách nháp tìm bộ hệ số $6$, $12a$, bốn số $4(2-a)$ và hai số $(2a+5)$ không hề phải học vẹt! Trong mẫu có $\\sqrt{a}(2-a)^2(2a+5)$, ta bình phương lên thành $a(2-a)^4(2a+5)^2$ (bậc $1 + 4 + 2 = 7$ theo $a$, nên cần thêm $1$ hằng số nữa để tròn $8$ số cho dễ chứng minh Cô-si $8 = 2^3$). Tại điểm rơi $a = \\frac{1}{2}$, giá trị của $(2a+5)$ là $6$, nên ta nhân hệ số để mọi thừa số đều bằng $6$: $12a = 6$ và $4(2-a) = 6$. Kiểm tra tổng hệ số của $a$: $12 + 4(-4) + 2(2) = 12 - 16 + 4 = 0$ — biến $a$ tự triệt tiêu hoàn toàn!',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh: Cân bằng trọng số & Điểm rơi',
    questions: [
      {
        id: 'ds6-q1',
        prompt: 'Để đánh giá $\\sqrt{x} \\le \\frac{x + k}{m}$ đạt dấu bằng tại $x = 9$, ta phải chọn cặp số $(k; m)$ nào?',
        options: ['$(9; 6)$', '$(9; 3)$', '$(3; 6)$', '$(9; 2)$'],
        correctIndex: 0,
        explanation: 'Viết $\\sqrt{9x} \\le \\frac{x + 9}{2} \\implies 3\\sqrt{x} \\le \\frac{x + 9}{2} \\implies \\sqrt{x} \\le \\frac{x + 9}{6}$.',
      },
      {
        id: 'ds6-q2',
        prompt: 'Tại điểm rơi $a = \\frac{1}{2}$, muốn bộ $2$ số $k_1 a$ và $(2 - a)$ có giá trị bằng nhau thì $k_1$ phải bằng:',
        options: ['$2$', '$3$', '$4$', '$6$'],
        correctIndex: 1,
        explanation: 'Tại $a = \\frac{1}{2}$, $2 - a = \\frac{3}{2}$, nên $k_1 \\cdot \\frac{1}{2} = \\frac{3}{2} \\iff k_1 = 3$.',
      },
      {
        id: 'ds6-q3',
        prompt: 'Trong đề KHTN 2025, vì sao ta có quyền dùng Cô-si cho $4(2 - a)$?',
        options: [
          'Vì $a > 0$ nên $2 - a$ luôn dương',
          'Vì $a, b, c > 0$ và $a + b + c = \\frac{3}{2}$ suy ra $a < \\frac{3}{2} < 2$, nên $2 - a > 0$',
          'Vì $(2 - a)^2 \\ge 0$',
          'Vì giả sử $a = \\frac{1}{2}$',
        ],
        correctIndex: 1,
        explanation: 'Phải dùng giả thiết $a + b + c = \\frac{3}{2}$ và $b, c > 0$ để chứng minh $0 < a < \\frac{3}{2} < 2 \\implies 2 - a > 0$.',
      },
    ],
  },
  exercises: [
    {
      id: 'ds6-bt1',
      title: 'Bài 1 (Cân bằng trọng số căn bậc hai & bậc ba)',
      source: 'Luyện tập AM-GM cân bằng trọng số',
      statement: `Cho $a > 0$. Chứng minh rằng $\\sqrt{a} \\le \\frac{a + 1}{2}$ và tìm $k$ để $\\sqrt[3]{a} \\le \\frac{a + 2k}{3\\sqrt[3]{k^2}}$ đạt dấu bằng tại $a = 8$.`,
      hints: [
        'Áp dụng AM-GM 2 số cho $a$ và $1$ để có $\\sqrt{a} \\le \\frac{a + 1}{2}$.',
        'Với căn bậc ba, viết $\\sqrt[3]{a} = \\frac{1}{\\sqrt[3]{k^2}}\\sqrt[3]{a \\cdot k \\cdot k}$ và chọn $k = 8$ để ba số $a, k, k$ bằng nhau tại $a = 8$.',
      ],
      solution: `**Bước 1:** Với $a > 0$, theo AM-GM $2$ số: $a + 1 \\ge 2\\sqrt{a} \\implies \\sqrt{a} \\le \\frac{a + 1}{2}$, dấu bằng tại $a = 1$.

**Bước 2:** Để bất đẳng thức căn bậc ba đạt dấu bằng tại $a = 8$, ta chọn $k = 8$:
$$\\sqrt[3]{a} = \\frac{1}{\\sqrt[3]{8 \\cdot 8}}\\sqrt[3]{a \\cdot 8 \\cdot 8} = \\frac{1}{4}\\sqrt[3]{a \\cdot 8 \\cdot 8}$$
Áp dụng AM-GM cho $3$ số dương $a, 8, 8$:
$$\\sqrt[3]{a \\cdot 8 \\cdot 8} \\le \\frac{a + 8 + 8}{3} = \\frac{a + 16}{3}$$
Suy ra $\\sqrt[3]{a} \\le \\frac{a + 16}{12}$. Dấu bằng xảy ra khi $a = 8$.`,
    },
    {
      id: 'ds6-bt2',
      title: 'Bài 2 (Cân bằng trọng số từ bài toán chặn tích)',
      source: 'Đề luyện thi Chuyên KHTN',
      statement: `Cho $a, b, c > 0$ thỏa mãn $a + b + c = 3$. Chứng minh rằng:
$$\\frac{a}{\\sqrt{b + 3}} + \\frac{b}{\\sqrt{c + 3}} + \\frac{c}{\\sqrt{a + 3}} \\ge \\frac{3}{2}$$`,
      hints: [
        'Điểm rơi là $a = b = c = 1$. Khi đó $b + 3 = 4$, nên $\\sqrt{b+3} = 2$.',
        'Dùng AM-GM chặn trên $\\sqrt{b + 3} = \\frac{1}{2}\\sqrt{4(b + 3)} \\le \\frac{b + 7}{4}$, hoặc dùng BĐT Engel trực tiếp cho $\\sum \\frac{a^2}{a\\sqrt{b+3}}$.',
      ],
      solution: `**Bước 1:** Tại điểm rơi $a = b = c = 1$, ta có $b + 3 = 4$. Áp dụng AM-GM cho hai số dương $4$ và $b + 3$:
$$\\sqrt{4(b + 3)} \\le \\frac{4 + (b + 3)}{2} = \\frac{b + 7}{2} \\implies \\sqrt{b + 3} \\le \\frac{b + 7}{4}$$

**Bước 2:** Vì $a > 0$ nên:
$$\\frac{a}{\\sqrt{b + 3}} \\ge \\frac{4a}{b + 7} = \\frac{4a^2}{ab + 7a}$$
Làm tương tự cho hai phân thức còn lại rồi áp dụng BĐT Engel:
$$VT \\ge \\frac{4a^2}{ab + 7a} + \\frac{4b^2}{bc + 7b} + \\frac{4c^2}{ca + 7c} \\ge \\frac{4(a + b + c)^2}{(ab + bc + ca) + 7(a + b + c)}$$

**Bước 3:** Thay $a + b + c = 3$ và dùng $ab + bc + ca \\le \\frac{(a+b+c)^2}{3} = 3$:
$$VT \\ge \\frac{4 \\cdot 9}{3 + 7 \\cdot 3} = \\frac{36}{24} = \\frac{3}{2}$$
Dấu bằng xảy ra khi và chỉ khi $a = b = c = 1$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Hölder & Cân bằng trọng số', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'BĐT Hölder 3 dãy', level: 1, x: 70, y: 140 },
      { id: 'n2', label: 'AM-GM tại điểm rơi', level: 1, x: 430, y: 140 },
      { id: 'n1-1', label: '(∑a³)(∑b³)(∑c³) ≥ (∑abc)³', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: 'Chọn hằng số để các số bằng nhau', level: 2, x: 350, y: 260 },
      { id: 'n2-2', label: 'Triệt tiêu biến trong tổng 3 số', level: 2, x: 530, y: 260 },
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
