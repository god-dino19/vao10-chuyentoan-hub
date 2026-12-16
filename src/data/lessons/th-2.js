export default {
  id: 'th-2',
  title: 'Bất biến chẵn lẻ & Tô màu bàn cờ',
  part: 3,
  subject: 'Tổ hợp',
  level: 'Nền tảng',
  examWeight: '1.0 điểm (Câu IV Vòng 1 & Vòng 2)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  labId: 'comb-chessboard',
  labPrompt: 'Thử tô màu bàn cờ xen kẽ đen–trắng hoặc gán trọng số $\\{1, -1, 0\\}$ để quan sát tổng trọng số mỗi quân phủ không đổi sau từng bước.',
  summary30s: {
    examTarget: 'Câu IV Vòng 1 hoặc Vòng 2 Chuyên KHTN (1.0 điểm)',
    coreIdea: 'Khi lặp lại một thao tác biến đổi bảng số hoặc lát gạch, hãy tìm đại lượng bất biến (chẵn lẻ, đồng dư, tổng trọng số các ô tô màu) để chứng minh "không thể" — nhưng luôn kiểm tra xem có chia khít bảng để dựng được hay không trước khi phản chứng.',
  },
  symbolGlossary: [
    {
      symbol: 'Bất biến (Invariant)',
      meaning: 'Một giá trị hoặc tính chất (như tính chẵn lẻ, số dư khi chia cho $3$) luôn GIỮ NGUYÊN sau mọi phép biến đổi hợp lệ.',
      example: 'Mỗi lần đổi trạng thái đúng $2$ bóng đèn thì số bóng đèn bật thay đổi $\\pm 2$ hoặc $0$, nên tính chẵn lẻ của nó là bất biến.',
    },
    {
      symbol: 'Tô màu trọng số',
      meaning: 'Gán các số (hoặc màu) cho từng ô của bàn cờ sao cho mọi quân lát đều phủ tổng trọng số bằng $0$ hoặc chia hết cho $m$.',
      example: 'Tô bàn cờ $8 \\times 8$ xen kẽ $32$ ô đen, $32$ ô trắng: mỗi quân domino $1 \\times 2$ luôn phủ đúng $1$ ô đen và $1$ ô trắng.',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): 5 công tắc đèn (Bất biến chẵn lẻ)',
    statement: 'Có $5$ bóng đèn ban đầu đều đang tắt. Mỗi lần được phép nhấn đổi trạng thái đúng $2$ bóng đèn bất kỳ. Hỏi có thể làm cả $5$ bóng đèn cùng bật sáng được không?',
    steps: [
      'Gọi $S$ là số bóng đèn đang bật sáng tại mỗi thời điểm. Ban đầu $S = 0$ (số chẵn).',
      'Mỗi lần nhấn đúng $2$ công tắc, có $3$ khả năng: cả $2$ tắt thành bật ($S$ tăng $2$), cả $2$ bật thành tắt ($S$ giảm $2$), hoặc $1$ bật $1$ tắt ($S$ không đổi).',
      'Trong mọi trường hợp, tính chẵn lẻ của $S$ không thay đổi, tức $S$ luôn là số chẵn.',
      'Vì $5$ là số lẻ nên KHÔNG THỂ đạt được trạng thái cả $5$ bóng đèn cùng bật.',
    ],
  },
  mustProveBox: [
    'Nếu kết luận "Không thể", bắt buộc phải chỉ ra rõ ràng đại lượng bất biến và chứng minh nó giữ nguyên ở MỌI bước biến đổi có thể xảy ra.',
    'Nếu kết luận "Có thể", bắt buộc phải chỉ ra một cách làm / chia bảng cụ thể và đếm kiểm chứng đạt đúng trạng thái đích.',
  ],
  mistakeCompare: [
    {
      wrong: 'Thấy bài tăng hình vuông $3 \\times 3$ và $4 \\times 4$ trên bảng $8 \\times 8$ liền vội tìm bất biến chứng minh "không thể".',
      right: 'Kiểm tra phép chia kích thước trước: $8 = 4 + 4$, nên bảng $8 \\times 8$ chia khít thành $4$ hình vuông $4 \\times 4$ rời nhau $\\implies$ LÀM ĐƯỢC!',
    },
    {
      wrong: 'Tô màu bàn cờ để chứng minh không lát được nhưng quên đếm số ô đen và số ô trắng sau khi bỏ ô góc.',
      right: 'Đếm chính xác số lượng từng màu còn lại trên bảng so với tỉ lệ mà mỗi quân lát phủ lên.',
    },
  ],
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào công thức',
      content: `- Hãy tưởng tượng trong phòng có $5$ cái công tắc đèn đang **tắt**. Mỗi lần bước vào, bạn bắt buộc phải gạt đúng $2$ công tắc cùng lúc (tắt thành bật, hoặc bật thành tắt). Hỏi có khi nào cả $5$ bóng đèn cùng **bật** lên được không?
- Câu trả lời là **không bao giờ**! Vì mỗi lần gạt $2$ công tắc, số bóng đèn đang bật chỉ có thể tăng thêm $2$, giảm đi $2$, hoặc giữ nguyên — tức là tính **chẵn** của số bóng đèn bật không bao giờ đổi được sang số lẻ ($5$). Đại lượng không đổi đó chính là **bất biến**!`,
    },
    {
      type: 'theorem',
      title: 'Nguyên lý Bất biến & Tô màu trọng số',
      content: `- **Bất biến:** Nếu một đại lượng $I$ (như tính chẵn lẻ, số dư $\\pmod{m}$, hay tổng trọng số các ô được tô màu) **không đổi** (hoặc không đổi lớp đồng dư $\\pmod{m}$) sau mỗi phép biến đổi hợp lệ, thì từ trạng thái đầu không thể đi tới trạng thái đích có giá trị $I$ khác lớp đồng dư.
- **Tô màu / Gán trọng số trên bảng ô vuông:**
  - Nếu mỗi bước phủ quân $3 \\times 3$ hoặc $4 \\times 4$ tăng tất cả ô lên $1$ đơn vị, hãy tìm cách gán trọng số $\\{1, -1, 0\\}$ cho các ô sao cho tổng trọng số trên mọi quân $3 \\times 3$ và $4 \\times 4$ đều bằng $0$ (hoặc chia hết cho $m$), trong khi tổng trọng số toàn bảng khác $0$ (hoặc không chia hết cho $m$).`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy bài toán lặp lại một thao tác nhiều lần và hỏi *"có thể đạt được trạng thái X không?"*:** Nghĩ ngay đến chứng minh **"Không thể"** bằng cách tìm một đại lượng bất biến (chẵn lẻ, $\\pmod{3}$, hoặc tô màu xen kẽ) — nhưng trước hết luôn kiểm tra xem có thể chia nhỏ bảng để dựng trực tiếp được không!`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Vội kết luận "Không thể" khi chưa thử chia nhỏ bảng:** Với bảng $8 \\times 8$ và phép tăng hình vuông $4 \\times 4$, vì $8 = 4 + 4$ nên bảng chia khít thành $4$ hình vuông $4 \\times 4$ rời nhau — tức là **dựng được** rất dễ dàng!`,
    },
  ],
  examples: [
    {
      id: 'th2-ex1',
      title: 'Ví dụ (Đề kiểm tra KHTN 2023 Vòng 2 – Đợt 2)',
      statement: `Cho bảng ô vuông $8 \\times 8$. Ban đầu tất cả các ô đều ghi số $0$. Mỗi bước cho phép chọn một hình vuông $3 \\times 3$ hoặc $4 \\times 4$ và tăng tất cả các số trong đó lên $1$ đơn vị. Hỏi có thể thu được bảng mà mọi ô đều ghi cùng một số $2023$ hay không?`,
      hint: `Để ý kích thước bảng là $8 \\times 8$, mà $8 = 4 + 4$, tức là cả bảng chia khít được thành $4$ hình vuông $4 \\times 4$ rời nhau!`,
      solution: `- **Câu trả lời:** **Có thể** thu được bảng mà mọi ô đều ghi cùng một số $2023$.
- **Cách thực hiện:**
  - Vì $8 = 4 + 4$, ta chia bảng ô vuông $8 \\times 8$ thành $4$ hình vuông kích thước $4 \\times 4$ rời nhau (gồm góc trên-trái, góc trên-phải, góc dưới-trái và góc dưới-phải).
  - Trên mỗi hình vuông $4 \\times 4$ đó, ta thực hiện thao tác tăng tất cả các số trong hình vuông lên $1$ đơn vị đúng $2023$ lần.
  - Vì $4$ hình vuông này rời nhau và phủ kín toàn bộ $64$ ô của bảng, sau tổng cộng $4 \\times 2023 = 8092$ bước, mọi ô trên bảng đều ghi đúng số $2023$.`,
      whyBox:
        'Tại sao trong bài KHTN 2023 này lại trả lời "Có thể" thay vì đi tìm bất biến? Mẹo kiểm tra 10 giây: nhìn vào phép toán được phép dùng là hình vuông $3 \\times 3$ **HOẶC** $4 \\times 4$, trong khi kích thước bảng là $8 \\times 8$. Vì $8$ chia hết cho $4$, ta bỏ qua hoàn toàn quân $3 \\times 3$ và chỉ dùng $4$ hình vuông $4 \\times 4$ rời nhau phủ kín bảng!',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh: Bất biến & Tô màu bàn cờ',
    questions: [
      {
        id: 'th2-q1',
        prompt: 'Trên bảng $8 \\times 8$ bỏ đi $2$ ô ở hai góc đối diện (cùng nằm trên một đường chéo chính). Có lát kín phần còn lại ($62$ ô) bằng $31$ quân domino $1 \\times 2$ được không?',
        options: [
          'Được, vì $62$ chia hết cho $2$',
          'Không được, vì $2$ ô góc đối diện có cùng màu đen (hoặc trắng), nên số ô đen và ô trắng còn lại lệch nhau $2$ ô',
          'Chỉ lát được nếu xoay dọc quân domino',
          'Chưa đủ dữ kiện',
        ],
        correctIndex: 1,
        explanation: 'Hai ô góc đối diện trên bàn cờ $8 \\times 8$ cùng màu, nên sau khi bỏ đi còn $32$ ô màu này và $30$ ô màu kia, trong khi mỗi domino phủ $1$ đen + $1$ trắng.',
      },
      {
        id: 'th2-q2',
        prompt: 'Trên bảng viết các số $1, 2, 3, 4, 5, 6$. Mỗi bước xóa $2$ số $a, b$ và viết lại $|a - b|$. Số cuối cùng còn lại trên bảng chắc chắn là:',
        options: ['Số chẵn', 'Số lẻ', 'Số $0$', 'Số $3$'],
        correctIndex: 1,
        explanation: 'Tổng ban đầu $1+2+3+4+5+6 = 21$ (lẻ). Thay $a, b$ bởi $|a-b|$ làm tổng giảm $a + b - |a-b| = 2\\min(a,b)$ (số chẵn), nên tính chẵn lẻ của tổng là bất biến — số cuối cùng phải lẻ.',
      },
      {
        id: 'th2-q3',
        prompt: 'Nếu bảng kích thước $7 \\times 7$ được phép tăng từng hình vuông $3 \\times 3$ hoặc $4 \\times 4$ lên $1$ đơn vị, vì sao cần kiểm tra bất biến thay vì chia khít bảng?',
        options: [
          'Vì $7$ là số nguyên tố',
          'Vì $49$ không chia hết cho $9$ và không chia hết cho $16$, không thể lát rời bằng các hình vuông $3 \\times 3$ hay $4 \\times 4$',
          'Vì $7$ là số lẻ',
          'Vì không có $2023$ bước',
        ],
        correctIndex: 1,
        explanation: 'Khi không chia khít được bằng các quân rời nhau, ta nghĩ ngay tới việc gán trọng số các ô để tạo bất biến.',
      },
    ],
  },
  exercises: [
    {
      id: 'th2-bt1',
      title: 'Bài 1 (KHTN 2025 Chuyên Tin – Lát bảng bằng L-tromino & $2 \\times 2$)',
      source: 'Đề thi Chuyên Tin KHTN 2025 – Câu IV',
      statement: `Cho bảng ô vuông $6 \\times 6$. Hỏi có thể lát kín bảng bằng các quân L-tromino ($3$ ô vuông đơn vị) và đúng $1$ hình vuông $2 \\times 2$ hay không?`,
      hints: [
        'Tô màu xen kẽ theo hàng: hàng $1, 3, 5$ tô màu đen, hàng $2, 4, 6$ để màu trắng (hoặc kiểm tra tổng diện tích chia cho $3$).',
        'Kiểm tra số dư của tổng diện tích $36$ khi chia cho $3$: mỗi quân L-tromino có diện tích $3$, còn $1$ hình vuông $2 \\times 2$ có diện tích $4$!',
      ],
      solution: `**Bước 1 (Kiểm tra bất biến diện tích theo $\\pmod{3}$):**
- Bảng $6 \\times 6$ có tổng diện tích là $6 \\times 6 = 36$ ô vuông đơn vị, chia hết cho $3$ ($36 \\equiv 0 \\pmod{3}$).
- Giả sử lát kín được bảng bằng $k$ quân L-tromino (mỗi quân gồm $3$ ô) và đúng $1$ hình vuông $2 \\times 2$ (gồm $4$ ô).

**Bước 2 (Tìm mâu thuẫn):**
Tổng số ô được phủ phải bằng:
$$3k + 4 = 36 \\implies 3k = 32$$
Điều này vô lý vì $32$ không chia hết cho $3$.

**Bước 3 (Kết luận):**
Vậy KHÔNG THỂ lát kín bảng $6 \\times 6$ theo yêu cầu đề bài.`,
    },
    {
      id: 'th2-bt2',
      title: 'Bài 2 (Bất biến hiệu hai số trên bảng)',
      source: 'Bài tập rèn luyện chuẩn KHTN',
      statement: `Trên bảng ban đầu viết $2025$ số tự nhiên từ $1$ đến $2025$. Mỗi bước, chọn hai số $a, b$ bất kỳ trên bảng, xóa chúng đi và viết thêm số $|a - b|$. Hỏi số cuối cùng còn lại trên bảng là số chẵn hay số lẻ?`,
      hints: [
        'Xét tính chẵn lẻ của tổng tất cả các số hiện có trên bảng sau mỗi bước biến đổi.',
        'Tính $(a + b) - |a - b| = 2\\min\\{a, b\\}$ (luôn là số chẵn), suy ra tính chẵn lẻ của tổng là bất biến.',
      ],
      solution: `**Bước 1:** Gọi $S$ là tổng tất cả các số trên bảng tại mỗi bước.
Ban đầu:
$$S_0 = 1 + 2 + \\dots + 2025 = \\frac{2025 \\cdot 2026}{2} = 2025 \\cdot 1013$$
Vì $2025$ và $1013$ đều lẻ nên $S_0$ là một số **lẻ**.

**Bước 2:** Sau mỗi bước xóa $a, b$ và viết lại $|a - b|$, tổng $S$ thay đổi một lượng:
$$S_{\\text{mới}} - S_{\\text{cũ}} = |a - b| - (a + b) = -2\\min\\{a, b\\}$$
Vì $2\\min\\{a, b\\}$ luôn là số chẵn, nên $S_{\\text{mới}}$ và $S_{\\text{cũ}}$ luôn có **cùng tính chẵn lẻ**.

**Bước 3:** Sau $2024$ bước, trên bảng chỉ còn lại đúng $1$ số duy nhất $x$. Khi đó tổng các số trên bảng chính là $x$, và vì tính chẵn lẻ của tổng là bất biến nên $x$ phải là một số **lẻ**.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Bất biến & Tô màu bàn cờ', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Tìm đại lượng bất biến', level: 1, x: 70, y: 140 },
      { id: 'n2', label: 'Kiểm tra khả năng dựng', level: 1, x: 430, y: 140 },
      { id: 'n1-1', label: 'Chẵn lẻ, mod m, trọng số ô', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: 'Luôn thử chia nhỏ bảng (8 = 4 + 4)', level: 2, x: 430, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'n1', target: 'n1-1' },
      { id: 'e4', source: 'n2', target: 'n2-1' },
    ],
  },
};
