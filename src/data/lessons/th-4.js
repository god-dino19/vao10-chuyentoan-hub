export default {
  id: 'th-4',
  title: 'Đếm bằng hai cách & Chia miền bằng đường thẳng',
  part: 3,
  subject: 'Tổ hợp',
  level: 'Nâng cao',
  examWeight: '1.0 điểm (Câu IV Vòng 1 & Vòng 2)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  summary30s: {
    examTarget: 'Câu IV Vòng 1 hoặc Vòng 2 Chuyên KHTN (1.0 điểm)',
    coreIdea: 'Đếm một tập hợp cặp $(x, y)$ theo 2 cách (theo hàng và theo cột) rồi so sánh cận trên với $\\binom{n}{2}$; với bài toán tìm số đường thẳng ít nhất tách các điểm trên đường tròn, luôn chặn dưới bằng số cung đổi màu chia $2$ và chỉ ra cách vẽ cụ thể.',
  },
  symbolGlossary: [
    {
      symbol: '$\\binom{n}{2} = \\frac{n(n-1)}{2}$',
      meaning: 'Số cách chọn $2$ phần tử không phân biệt thứ tự từ $n$ phần tử.',
      example: 'Lớp có $20$ bạn thì số cặp $2$ bạn là $\\binom{20}{2} = \\frac{20 \\cdot 19}{2} = 190$ cặp.',
    },
    {
      symbol: 'Đếm bằng hai cách',
      meaning: 'Đếm cùng một tập các cặp $(x, y)$ theo hai chiều khác nhau (theo $x$ và theo $y$) để suy ra đẳng thức hoặc bất đẳng thức.',
      example: 'Tổng số cái bắt tay của $n$ người luôn bằng $2$ lần số cặp bắt tay (nên luôn là số chẵn).',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Bắt tay 2 chiều ($\\sum \\deg = 2|E|$)',
    statement: 'Trong một buổi họp có $11$ người. Chứng minh không thể xảy ra chuyện mỗi người bắt tay với đúng $3$ người khác.',
    steps: [
      'Đếm số lượt bắt tay theo từng người: mỗi người bắt tay $3$ lần, nên tổng cộng có $11 \\times 3 = 33$ lượt bắt tay.',
      'Mặt khác, mỗi lần bắt tay giữa $2$ người được tính thành $2$ lượt (mỗi người $1$ lượt), nên tổng số lượt bắt tay luôn bằng $2$ lần số cuộc bắt tay (phải là số chẵn).',
      'Vì $33$ là số lẻ (mâu thuẫn), nên không thể xảy ra trường hợp trên.',
    ],
  },
  mustProveBox: [
    'Checklist 2 chiều bắt buộc của Cực trị Tổ hợp: Khi tìm giá trị nhỏ nhất $k$ (như số đường thẳng ít nhất), bắt buộc đủ 2 bước: (1) Chỉ ra một cấu hình khó nhất chứng minh $k \\ge k_0$, và (2) Chứng minh với mọi cấu hình đều vẽ được $k_0$ đường thẳng.',
    'Khi đếm cặp xấu *(cặp 2 học sinh cùng không giải được câu $i$)*, phải chỉ rõ mối liên hệ $< \\binom{20}{2}$ mới suy ra được tồn tại cặp tốt.',
  ],
  mistakeCompare: [
    {
      wrong: 'Tìm $\\min k$ chỉ nêu cấu hình xen kẽ trên đường tròn để suy ra $k \\ge k_0$ rồi kết luận luôn $k = k_0$.',
      right: 'Phải chứng minh cả 2 chiều: $k \\ge k_0$ (cấu hình xấu nhất) VÀ chỉ ra thuật toán dựng $k_0$ đường thẳng cho mọi cấu hình bất kỳ.',
    },
    {
      wrong: 'Quên tính số người KHÔNG làm được câu $i$ ($20 - 12 = 8$) mà lấy nhầm $\\binom{12}{2}$ khi đếm cặp cùng không làm được.',
      right: 'Đọc kỹ: ít nhất $12$ người làm được $\\implies$ tối đa $20 - 12 = 8$ người không làm được $\\implies$ tối đa $\\binom{8}{2} = 28$ cặp xấu.',
    },
  ],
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
      whyBox:
        'Tại sao bài toán hỏi "tồn tại 2 học sinh giải hết cả 6 câu" mà ta lại đi đếm số cặp **cùng không giải được**? Vì nếu đếm trực tiếp số cặp giải hết thì rất khó kiểm soát sự chồng chéo giữa các câu hỏi! Ngược lại, một cặp học sinh **thất bại** nếu tồn tại ít nhất $1$ câu mà cả hai cùng không giải được — đếm phần bù bằng tổng số cặp xấu trên $6$ câu $\\le 6 \\cdot \\binom{8}{2} = 168 < 190$ giải quyết bài toán chỉ trong 4 dòng!',
    },
    {
      id: 'th4-ex2',
      title: 'Ví dụ 2 (Chia miền mặt phẳng bằng $n$ đường thẳng tổng quát)',
      statement: `Cho $n$ đường thẳng trên mặt phẳng ở vị trí tổng quát (không có $2$ đường nào song song, không có $3$ đường nào đồng quy). Hỏi $n$ đường thẳng đó chia mặt phẳng thành bao nhiêu miền?`,
      hint: `Gọi $R_n$ là số miền tạo bởi $n$ đường thẳng. Khi vẽ thêm đường thẳng thứ $n$, nó cắt $n - 1$ đường thẳng trước tại $n - 1$ điểm phân biệt, chia đường thẳng thứ $n$ thành $n$ đoạn/tia — mỗi đoạn/tia lại xẻ đôi $1$ miền cũ thành $2$ miền.`,
      solution: `- Với $n = 0$: chưa có đường thẳng nào, mặt phẳng có $R_0 = 1$ miền.
- Với $n = 1$: $1$ đường thẳng chia mặt phẳng thành $R_1 = 2$ miền.
- Giả sử đã vẽ $k - 1$ đường thẳng ($k \\ge 1$) tạo thành $R_{k-1}$ miền. Khi vẽ thêm đường thẳng thứ $k$:
  - Vì không có $2$ đường thẳng nào song song và không có $3$ đường thẳng nào đồng quy, đường thẳng thứ $k$ cắt $k - 1$ đường thẳng đã có tại đúng $k - 1$ giao điểm phân biệt.
  - $k - 1$ giao điểm này chia đường thẳng thứ $k$ thành $k$ phần (gồm $2$ tia ở hai đầu và $k - 2$ đoạn thẳng ở giữa).
  - Mỗi phần này đi xuyên qua đúng một miền có sẵn và chia đôi miền đó thành $2$ miền mới, làm số miền tăng thêm đúng $k$ miền.
- Suy ra công thức truy hồi: $R_k = R_{k-1} + k$.
- Cộng dồn từ $k = 1$ đến $n$:
$$R_n = R_0 + (1 + 2 + \\dots + n) = 1 + \\frac{n(n + 1)}{2}$$`,
      whyBox:
        'Tư duy đếm gia tăng từng bước: đừng cố vẽ cả $n$ đường thẳng cùng lúc rồi đếm miền! Hãy hỏi *"Nếu đã có $k-1$ đường thẳng rồi vẽ thêm đường thứ $k$, số miền tăng thêm bao nhiêu?"*. Chỉ cần đếm số đoạn/tia bị cắt trên đường thẳng thứ $k$ ($k$ phần) là ra ngay công thức $R_k - R_{k-1} = k$. *(Mở rộng sang bài tách điểm bằng bao lồi sẽ được học sâu ở bài `th-8`)*',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh: Đếm bằng hai cách & Chia miền',
    questions: [
      {
        id: 'th4-q1',
        prompt: 'Cho $4$ đường thẳng trên mặt phẳng sao cho đôi một cắt nhau và không có $3$ đường nào đồng quy. Số miền mặt phẳng tạo thành là:',
        options: ['$10$', '$11$', '$12$', '$16$'],
        correctIndex: 1,
        explanation: '$R_4 = 1 + \\frac{4 \\cdot 5}{2} = 11$ miền.',
      },
      {
        id: 'th4-q2',
        prompt: 'Trong một lớp học có $15$ học sinh. Hỏi có thể xảy ra trường hợp mỗi học sinh quen đúng $5$ bạn khác trong lớp không?',
        options: [
          'Có thể',
          'Không thể, vì $15 \\times 5 = 75$ là số lẻ, trái với tổng bậc luôn chẵn',
          'Chỉ xảy ra nếu có bạn quen chính mình',
          'Có thể nếu chia thành $3$ nhóm',
        ],
        correctIndex: 1,
        explanation: 'Tổng số người quen của tất cả mọi người bằng $2$ lần số cặp quen nhau nên luôn là số chẵn; $15 \\times 5 = 75$ lẻ nên vô lý.',
      },
      {
        id: 'th4-q3',
        prompt: 'Trên một đường tròn đặt $10$ điểm đỏ và $10$ điểm xanh xen kẽ nhau. Số đường thẳng ít nhất cần vẽ để không có miền nào chứa $2$ điểm khác màu là:',
        options: ['$5$', '$10$', '$19$', '$20$'],
        correctIndex: 1,
        explanation: 'Có $20$ cung đổi màu liên tiếp trên đường tròn; mỗi đường thẳng cắt đường tròn tại tối đa $2$ điểm nên cần ít nhất $\\frac{20}{2} = 10$ đường thẳng.',
      },
    ],
  },
  exercises: [
    {
      id: 'th4-bt1',
      title: 'Bài 1 (Đếm bằng hai cách — Giao lưu bắt tay)',
      source: 'Luyện tập Đếm bằng hai cách',
      statement: `Trong một buổi giao lưu có $10$ học sinh, mỗi học sinh quen đúng $k$ học sinh khác. Biết tổng số cặp học sinh quen nhau là $15$. Tìm $k$ và kiểm tra xem có thể xảy ra trường hợp $11$ học sinh mà mỗi người quen đúng $3$ người không?`,
      hints: [
        'Đếm số lượt quen nhau theo $2$ cách: tổng số người quen của $10$ học sinh ($10k$) bằng $2$ lần số cặp quen nhau ($2 \\cdot 15$).',
        'Áp dụng công thức $\\sum \\deg = 2|E|$ cho trường hợp $11$ học sinh, mỗi người quen $3$ người.',
      ],
      solution: `**Bước 1:** Gọi mỗi học sinh là một đỉnh và mỗi cặp quen nhau là một cạnh nối $2$ đỉnh.
Đếm tổng số đầu mút của các cạnh theo $2$ cách:
- Theo từng học sinh: $10 \\cdot k$.
- Theo từng cặp quen nhau (mỗi cặp có $2$ người): $2 \\cdot 15 = 30$.
Suy ra $10k = 30 \\implies k = 3$.

**Bước 2:** Xét trường hợp $11$ học sinh mà mỗi người quen đúng $3$ người:
Tổng số lượt quen là $11 \\times 3 = 33$ (số lẻ), không thể bằng $2$ lần số cặp quen nhau (luôn chẵn). Vậy không thể xảy ra.`,
    },
    {
      id: 'th4-bt2',
      title: 'Bài 2 (Đếm bằng hai cách trên bảng câu hỏi)',
      source: 'Đề luyện thi Chuyên KHTN',
      statement: `Một kỳ thi có $15$ thí sinh làm $5$ bài toán. Biết rằng mỗi bài toán có ít nhất $10$ thí sinh giải được. Chứng minh tồn tại $2$ thí sinh sao cho mọi bài toán đều được ít nhất một trong hai thí sinh đó giải được.`,
      hints: [
        'Tính tổng số cặp $2$ thí sinh là $\\binom{15}{2} = 105$.',
        'Ở mỗi bài toán có tối đa $15 - 10 = 5$ thí sinh không giải được, nên có tối đa $\\binom{5}{2} = 10$ cặp cùng không giải được bài đó.',
      ],
      solution: `**Bước 1:** Tổng số cặp $2$ thí sinh chọn từ $15$ thí sinh là:
$$\\binom{15}{2} = \\frac{15 \\cdot 14}{2} = 105 \\text{ (cặp)}$$

**Bước 2:** Với mỗi bài toán $i \\in \\{1, 2, 3, 4, 5\\}$, vì có ít nhất $10$ thí sinh giải được nên có tối đa $15 - 10 = 5$ thí sinh không giải được.
Do đó số cặp $2$ thí sinh mà cả hai cùng không giải được bài $i$ tối đa là:
$$\\binom{5}{2} = \\frac{5 \\cdot 4}{2} = 10 \\text{ (cặp)}$$

**Bước 3:** Cộng trên cả $5$ bài toán, số cặp thí sinh cùng bỏ sót ít nhất một bài toán tối đa là $5 \\times 10 = 50$ cặp.
Vì $50 < 105$, tồn tại ít nhất $105 - 50 = 55$ cặp thí sinh sao cho không có bài toán nào mà cả hai cùng không giải được (đpcm).`,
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
