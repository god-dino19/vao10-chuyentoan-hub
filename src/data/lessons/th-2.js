export default {
  id: 'th-2',
  title: 'Bất biến chẵn lẻ & Tô màu bàn cờ',
  part: 1,
  subject: 'Tổ hợp',
  level: 'Nền tảng',
  examWeight: '1.0 điểm (Câu IV Vòng 1 & Vòng 2)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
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
    },
  ],
  exercises: [
    {
      id: 'th2-bt1',
      title: 'Bài 1',
      source: 'Đề thi Chuyên Tin KHTN 2025 – Câu IV',
      statement: `Xét bảng ô vuông kích thước $n \\times n$ ($n \\in \\mathbb{Z}^+$). Biết rằng bảng ô vuông đó có thể được phủ kín bởi các quân L-tromino (gồm $3$ ô vuông đơn vị) và các hình vuông $2 \\times 2$. Chứng minh điều kiện cần của diện tích hoặc kiểm tra tính bất biến khi tô màu bảng.`,
      hint: `Kiểm tra diện tích $n^2$ theo $\\pmod{3}$ nếu chỉ dùng L-tromino, hoặc tô màu các hàng/cột xen kẽ với trọng số $1, -1, 0$ để chặn số lượng mỗi loại quân.`,
      answer: `Dùng bất biến tô màu theo hàng/cột để chặn số quân $2\\times 2$ và L-tromino.`,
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
