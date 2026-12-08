export default {
  id: 'th-4',
  title: 'Đếm bằng hai cách & Chia miền bằng đường thẳng',
  part: 1,
  subject: 'Tổ hợp',
  level: 'Nâng cao',
  examWeight: '1.0 điểm (Câu IV Vòng 1 & Vòng 2)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào công thức',
      content: `- **Đếm bằng hai cách:** Nếu bạn đếm tổng số cái bắt tay trong lớp bằng cách cộng số cái bắt tay của từng bạn nam, rồi đếm lại bằng cách cộng số cái bắt tay của từng bạn nữ, hai con số đó **chắc chắn bằng nhau**! Trong bài thi, ta thường lập bảng $0$–$1$ rồi so sánh tổng theo hàng với tổng theo cột để tìm ra bất đẳng thức bị chặn.
- **Chia miền bằng đường thẳng:** Khi bài toán hỏi *"cần ít nhất $k$ đường thẳng để luôn tách được mọi cấu hình"*, ta phải làm hai việc như hai mặt của đồng xu: một là tạo ra một cấu hình "khó chịu nhất" (thường xếp xen kẽ trên đường tròn) để chứng minh không thể ít hơn $k_0$; hai là chỉ ra cách vẽ $k_0$ đường thẳng cho mọi trường hợp.`,
    },
    {
      type: 'theorem',
      title: 'Kỹ thuật cốt lõi',
      content: `- **Đếm bằng hai cách:** Lập bảng liên thuộc $0$–$1$ (hoặc đếm số cặp $(x, y)$ thỏa mãn một tính chất), cân bằng $\\sum_{\\text{hàng}} = \\sum_{\\text{cột}}$ để suy ra cận trên/cận dưới.
- **Quy trình hai bước cho bài tìm $\\min k$ (hoặc $\\max k$):**
  1. **Chặn dưới ($k \\ge k_0$):** Chỉ ra một cấu hình cụ thể buộc phải dùng ít nhất $k_0$ đường thẳng (ví dụ xếp các điểm xen kẽ trên một đường tròn; mỗi đường thẳng cắt đường tròn tối đa $2$ lần nên tách được tối đa $2$ đoạn đổi màu).
  2. **Chứng minh $k = k_0$ luôn đủ:** Chỉ ra thuật toán dựng $k_0$ đường thẳng (thường bằng quy nạp, tách đỉnh bao lồi hoặc phân hoạch theo phương).`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy bài toán có $20$ học sinh và $6$ câu hỏi, mỗi câu có $\\ge 12$ học sinh làm được:** Lập tức đếm số cặp *(cặp 2 học sinh, câu hỏi)* mà cả $2$ học sinh đều **không** làm được câu đó! Mỗi câu có tối đa $8$ bạn không làm được $\\implies$ tổng số cặp xấu $\\le 6 \\cdot \\binom{8}{2} = 168 < \\binom{20}{2} = 190$, suy ra có cặp học sinh "bù trừ" làm hết cả $6$ câu!`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Chỉ làm 1 chiều:** Nếu tìm $\\min k$ mà chỉ chỉ ra cấu hình xấu nhất để nói $k \\ge 99$ (quên chứng minh $99$ đường thẳng luôn đủ cho mọi cấu hình), hoặc ngược lại, sẽ mất ngay nửa số điểm ($0,5/1,0$).`,
    },
  ],
  examples: [
    {
      id: 'th4-ex1',
      title: 'Ví dụ 1 (Đếm bằng hai cách – Đề thi Chuyên KHTN)',
      statement: `Có $20$ học sinh tham gia kỳ thi, mỗi bài thi có $6$ câu hỏi. Biết rằng mỗi câu hỏi có ít nhất $12$ học sinh giải được. Chứng minh tồn tại $2$ học sinh sao cho mọi câu hỏi đều được ít nhất một trong hai học sinh đó giải được.`,
      hint: `Gọi một cặp $2$ học sinh là "chưa đạt" tại câu $i$ nếu cả hai đều không giải được câu $i$. Hãy đếm tổng số bộ *(cặp 2 học sinh, câu hỏi)* chưa đạt theo từng câu hỏi và so sánh với tổng số cặp $2$ học sinh là $\\binom{20}{2} = 190$.`,
      solution: `- Tổng số cặp $2$ học sinh có thể chọn từ $20$ học sinh là:
$$\\binom{20}{2} = \\frac{20 \\cdot 19}{2} = 190 \\text{ (cặp)}$$
- Với mỗi câu hỏi $i \\in \\{1, 2, \\dots, 6\\}$, vì có ít nhất $12$ học sinh giải được nên có tối đa $20 - 12 = 8$ học sinh **không** giải được câu $i$.
- Do đó, số cặp $2$ học sinh mà cả hai cùng không giải được câu $i$ tối đa là:
$$\\binom{8}{2} = \\frac{8 \\cdot 7}{2} = 28 \\text{ (cặp)}$$
- Cộng trên cả $6$ câu hỏi, tổng số cặp $2$ học sinh cùng không giải được ít nhất một câu hỏi nào đó tối đa là:
$$6 \\times 28 = 168 \\text{ (cặp)}$$
- Vì $168 < 190$, theo nguyên lý Dirichlet tồn tại ít nhất $190 - 168 = 22$ cặp học sinh không rơi vào trường hợp "cùng không giải được" ở bất kỳ câu nào — tức là với mọi câu hỏi, ít nhất một trong hai học sinh của cặp đó giải được (đpcm).`,
    },
    {
      id: 'th4-ex2',
      title: 'Ví dụ 2 (Đề chính thức Chuyên KHTN 2025 Vòng 1 – Câu IV)',
      statement: `Tìm số nguyên dương $k$ nhỏ nhất sao cho với mọi cách sắp xếp $99$ điểm màu đỏ và $100$ điểm màu xanh trên mặt phẳng (không có $3$ điểm nào thẳng hàng), ta luôn vẽ được $k$ đường thẳng, mỗi đường thẳng không đi qua điểm nào trong các điểm trên và các đường thẳng đó chia mặt phẳng thành các miền mà trong mỗi miền không có $2$ điểm khác màu.`,
      hint: `Đáp số $k_{\\min} = 99$. Để chứng minh $k \\ge 99$, hãy xếp $198$ điểm ($99$ đỏ, $99$ xanh) xen kẽ nhau trên một đường tròn, điểm xanh thứ $100$ đặt bên trong đường tròn; mỗi đường thẳng chỉ cắt đường tròn tại tối đa $2$ điểm nên tách được tối đa $2$ cặp kề nhau khác màu trên đường tròn.`,
      solution: `- **Bước 1 (Chứng minh $k \\ge 99$):**
  - Xét cấu hình gồm $198$ điểm ($99$ điểm đỏ và $99$ điểm xanh) nằm xen kẽ nhau trên một đường tròn $(C)$, và điểm xanh thứ $100$ đặt bên trong đường tròn $(C)$ sao cho không có $3$ điểm nào thẳng hàng.
  - Trên đường tròn $(C)$ có đúng $198$ cung nối $2$ điểm kề nhau (tất cả $198$ cung này đều có hai đầu mút khác màu).
  - Để không có miền nào chứa $2$ điểm khác màu, mỗi cung trong $198$ cung này bắt buộc phải bị ít nhất một đường thẳng cắt qua.
  - Mặt khác, mỗi đường thẳng cắt đường tròn $(C)$ tại tối đa $2$ điểm, nên chỉ cắt được tối đa $2$ cung trong $198$ cung nói trên.
  - Suy ra số đường thẳng cần vẽ ít nhất phải là $\\frac{198}{2} = 99$, tức là $k \\ge 99$.
- **Bước 2 (Hướng dựng $99$ đường thẳng cho mọi cấu hình):**
  - Ta chứng minh với $99$ điểm đỏ và $100$ điểm xanh ở vị trí tổng quát (không $3$ điểm nào thẳng hàng), luôn tồn tại cách vẽ $99$ đường thẳng thỏa mãn bằng cách quy nạp/tách dần: sử dụng tính chất bao lồi kết hợp chia cặp điểm đỏ hoặc cắt góc nhọn tách từng miền chỉ chứa điểm cùng màu sao cho mỗi bước giảm số điểm đỏ (hoặc cặp miền) tương ứng, bảo đảm tổng số đường thẳng không vượt quá $99$.
- Vậy giá trị nhỏ nhất của $k$ là $99$.`,
    },
  ],
  exercises: [
    {
      id: 'th4-bt1',
      title: 'Bài 1',
      source: 'Luyện tập Đếm bằng hai cách',
      statement: `Trong một buổi giao lưu có $10$ học sinh, mỗi học sinh quen đúng $k$ học sinh khác. Biết tổng số cặp học sinh quen nhau là $15$, tìm $k$ và kiểm tra xem có thể xảy ra trường hợp $11$ học sinh mà mỗi người quen đúng $3$ người không?`,
      hint: `Tổng bậc của đồ thị bằng $2 \\times \\text{số cạnh}$ luôn là số chẵn!`,
      answer: `$10k = 2 \\cdot 15 = 30 \\implies k = 3$. Không thể có $11$ người mỗi người quen $3$ người vì $11 \\times 3 = 33$ lẻ.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Đếm 2 cách & Chia miền đường thẳng', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Đếm bằng hai cách', level: 1, x: 70, y: 140 },
      { id: 'n2', label: 'Tìm min k đường thẳng', level: 1, x: 430, y: 140 },
      { id: 'n1-1', label: 'So sánh tổng cặp xấu < C(n, 2)', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: 'Chặn dưới: xếp xen kẽ trên đường tròn', level: 2, x: 350, y: 260 },
      { id: 'n2-2', label: 'Chặn trên: chỉ ra cách vẽ k₀ đường', level: 2, x: 530, y: 260 },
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
