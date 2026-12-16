export default {
  id: 'so-8',
  title: 'Bài toán Tiền điện bậc thang, Lãi suất & Giảm giá chồng tầng',
  part: 1,
  subject: 'Toán Sở HN',
  level: 'Nền tảng',
  examWeight: '1.0 – 1.5 điểm (Câu III.1 & III.2 Đề Sở Hà Nội)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  visualDiagram: {
    type: 'tiered-tariff',
    title: 'Mô phỏng Cước tiền điện bậc thang (Đề THPT Sóc Sơn 2025)',
    subtitle: 'Kéo thanh trượt số kWh để xem cách tính ngưỡng trần từng bậc (160k và 360k)',
    caption: 'Mẹo vàng: Luôn tính sẵn tiền kịch trần Bậc 1 (160.000đ) và hết Bậc 2 (360.000đ) để quy đổi kWh tức thì!',
  },
  summary30s: {
    targetQuestion: 'Câu III.1 & III.2 (Đề Toán Sở GD&ĐT Hà Nội)',
    points: '1,0 – 1,5 điểm',
    coreIdea: 'Giảm $a\\%$ nhân $(1 - \\frac{a}{100})$; tăng $b\\%$ nhân $(1 + \\frac{b}{100})$; tiền điện bậc thang luôn tính ngưỡng trần từng bậc trước khi chia đơn giá bậc cao.',
  },
  symbolGlossary: [
    {
      symbol: 'Hệ số biến đổi $(1 \\pm r\\%)$',
      meaning: 'Hệ số nhân sau một lần tăng ($+$) hoặc giảm ($-$) theo tỉ lệ phần trăm.',
      tinyExample: 'Giảm $20\\%$ $\\implies$ còn $1 - 0,2 = 0,8$ lần giá cũ; tăng VAT $10\\%$ $\\implies$ nhân $1,1$.',
    },
    {
      symbol: 'Cước bậc thang',
      meaning: 'Cách tính tiền chia theo từng nấc sử dụng: phần nằm ở bậc 1 tính giá bậc 1, chỉ phần **vượt quá** mốc 1 mới tính giá bậc 2.',
      tinyExample: 'Dùng $120\\text{ kWh}$: $100\\text{ kWh}$ đầu tính giá Bậc 1, chỉ $20\\text{ kWh}$ dư tính giá Bậc 2.',
    },
  ],
  labPrompt: 'Kéo thanh trượt số kWh trên sơ đồ tiền điện bậc thang để thấy cách tách $480.000\\text{đ}$ thành Bậc 1 ($160.000\\text{đ}$) + Bậc 2 ($200.000\\text{đ}$) + phần dư ở Bậc 3 ($120.000\\text{đ}$).',
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1 — Giảm giá chồng tầng không cộng dồn)',
    statement: 'Một chiếc áo giá niêm yết $500.000$ đồng được giảm giá $20\\%$, sau đó người có thẻ thành viên được giảm tiếp $10\\%$ trên giá đã giảm. Hỏi khách phải trả bao nhiêu tiền?',
    steps: [
      'Bước 1: Giá sau khi giảm $20\\%$: $500.000 \\cdot (1 - 0,2) = 400.000$ đồng.',
      'Bước 2: Giảm tiếp $10\\%$ trên giá $400.000$đ: $400.000 \\cdot (1 - 0,1) = 360.000$ đồng.',
      '*(Chú ý: KHÔNG phải giảm $20\\% + 10\\% = 30\\%$ ra $350.000$đ, mà là $500.000 \\cdot 0,8 \\cdot 0,9 = 500.000 \\cdot 0,72 = 360.000$đ!)*',
    ],
  },
  mistakeCompare: [
    {
      wrong: 'Giảm $20\\%$ rồi giảm tiếp $10\\%$ $\\implies$ cộng lại thành giảm $30\\%$.',
      right: 'Nhân nối tiếp hai hệ số: $(1 - 0,2)(1 - 0,1) = 0,8 \\cdot 0,9 = 0,72$ (tức giảm $28\\%$).',
    },
    {
      wrong: 'Nhà bạn A trả $480.000\\text{đ}$, lấy luôn $480.000 : 4.000 = 120\\text{ kWh}$ ở Bậc 3.',
      right: 'Trừ hết trần Bậc 1 & Bậc 2 ($360.000\\text{đ}$ cho $200\\text{ kWh}$ đầu), phần dư $120.000\\text{đ}$ mới chia $4.000$ ra $30\\text{ kWh}$, tổng là $230\\text{ kWh}$.',
    },
    {
      wrong: 'Gửi tiết kiệm $x$ triệu đồng nhưng phương trình lại cộng với số tiền đồng ($10.000.000$).',
      right: 'Thống nhất một đơn vị (nên chọn **triệu đồng** hoặc **nghìn đồng** để số gọn, tránh thừa thiếu số $0$).',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Giảm giá chồng tầng & Cước bậc thang',
    subtitle: 'Tránh bẫy cộng dồn phần trăm và bẫy đếm sai số đơn vị mỗi bậc',
    questions: [
      {
        id: 'so8-q1',
        prompt: 'Một món hàng giá $P_0$ được giảm giá $10\\%$, sau đó tiếp tục giảm thêm $15\\%$ trên **giá đã giảm**. Giá cuối cùng bằng bao nhiêu?',
        options: [
          '$0,75\\, P_0$ (giảm tổng $25\\%$)',
          '$0,765\\, P_0$ (vì $0,9 \\cdot 0,85 = 0,765$, giảm tổng $23,5\\%$)',
          '$0,85\\, P_0$',
          '$0,95\\, P_0$',
        ],
        correctIndex: 1,
        explanation: 'Giảm chồng tầng **không được cộng dồn phần trăm**! Sau lần 1 còn $0,9 P_0$; sau lần 2 còn $0,9 P_0 \\cdot 0,85 = 0,765 P_0$ (tổng giảm $23,5\\%$).',
      },
      {
        id: 'so8-q2',
        prompt: 'Taxi tính giá mở cửa cho $1\\text{ km}$ đầu, mức 2 từ trên $1\\text{ km}$ đến $25\\text{ km}$, mức 3 từ trên $25\\text{ km}$. Nếu đi $x\\text{ km}$ ($x > 25$) thì có bao nhiêu km chịu giá mức 2?',
        options: ['$25\\text{ km}$', '$24\\text{ km}$', '$26\\text{ km}$', '$x - 25\\text{ km}$'],
        correctIndex: 1,
        explanation: 'Từ trên $1\\text{ km}$ đến $25\\text{ km}$ có đúng $25 - 1 = 24\\text{ km}$ chịu giá mức 2 (không phải $25\\text{ km}$!) và $x - 25\\text{ km}$ chịu giá mức 3.',
      },
      {
        id: 'so8-q3',
        prompt: 'Một món hàng giá $x$ đồng được tăng giá $10\\%$ rồi giảm giá $10\\%$. Giá cuối cùng bằng bao nhiêu phần trăm giá ban đầu?',
        options: ['$100\\%$', '$99\\%$', '$101\\%$', '$90\\%$'],
        correctIndex: 1,
        explanation: '$x \\cdot (1 + 0,1) \\cdot (1 - 0,1) = x \\cdot 1,1 \\cdot 0,9 = 0,99x = 99\\%$ giá ban đầu.',
      },
    ],
  },
  callouts: [
    {
      type: 'intuition',
      title: 'Hình dung đơn giản trước khi vào công thức',
      content: `- **Cước bậc thang (điện, nước, taxi):** Giống như việc rót nước qua các cốc xếp tầng: bạn phải rót đầy **cốc Bậc 1** ($100\\text{ kWh}$ đầu = $160.000\\text{đ}$), tràn sang **cốc Bậc 2** (tối đa thêm $100\\text{ kWh}$ nữa = $+200.000\\text{đ}$, tổng $360.000\\text{đ}$), phần thừa ra nữa mới rơi sang **cốc Bậc 3** ($4.000\\text{đ/kWh}$). Biết trước "ngưỡng trần" từng cốc là giải gọn ngay!
- **Giảm giá chồng tầng & Thuế VAT:** Mỗi đợt giảm giá hay cộng thuế là một **phép nhân nối tiếp**, tuyệt đối không cộng trừ trực tiếp các con số phần trăm với nhau.`,
    },
    {
      type: 'theorem',
      title: 'Khung công thức Mô hình 1 (Bậc thang) & Mô hình 2 (Lãi suất – Giảm giá – VAT)',
      content: `| Mô hình | Cách đặt ẩn & Điều kiện chuẩn | Công thức cốt lõi |
|---|---|---|
| **Mô hình 1: Cước lũy tiến / bậc thang** (tiền điện, nước, taxi, gửi xe, vé phân bậc) | Gọi lượng tiêu thụ $x$ (kWh, m³, km, vé) hoặc tiền từng hộ $x, y$ (đồng). **Luôn tính ngưỡng kịch trần từng bậc trước.** | $\\text{Tổng tiền} = (\\text{trần Bậc 1}) + (\\text{trần Bậc 2}) + (x - M_2)\\cdot p_3$. Nếu tìm lượng tối đa với ngân sách $C$: lập BPT $\\le C$ rồi lấy phần nguyên. |
| **Mô hình 2: Lãi suất, thuế VAT, giảm giá chồng tầng & lợi nhuận** | Gọi giá niêm yết hoặc vốn đầu tư $x, y$ (đồng / nghìn đồng / triệu đồng; $0 < x, y < S$). | Giảm $a\\%$ rồi giảm tiếp $b\\%$: $P_{\\text{mới}} = P_0(1 - a\\%)(1 - b\\%)$. Cộng VAT $v\\%$ sau giảm giá: $P_{\\text{trả}} = P_0(1 - a\\%)(1 + v\\%)$. Lãi đơn 1 năm: $\\text{Lãi} = V \\cdot r\\%$. |`,
    },
    {
      type: 'warning',
      title: 'Bẫy mất điểm oan ở Mô hình 1 & Mô hình 2',
      content: `- **Cộng dồn phần trăm:** Giảm $10\\%$ rồi giảm tiếp $15\\%$ không phải giảm $25\\%$, mà còn $0,9 \\cdot 0,85 = 0,765 P_0$. Thuế VAT $10\\%$ luôn nhân tiếp lên giá đã chiết khấu: $P_{\\text{trả}} = P_{\\text{đã giảm}} \\cdot 1,1$.
- **Đếm sai số đơn vị trong mỗi bậc:** Taxi giá mở cửa $1\\text{ km}$ đầu, mức 2 từ trên $1\\text{ km}$ đến $25\\text{ km}$ thì mức 2 chỉ có **$24\\text{ km}$** (không phải $25\\text{ km}$).
- **Chọn đơn vị quá lớn gây nhầm số 0:** Nên gọi ẩn theo đơn vị **nghìn đồng** hoặc **triệu đồng** để hệ số gọn, đỡ bấm nhầm số $0$.`,
    },
  ],
  examples: [
    {
      id: 'so8-ex1',
      title: 'Ví dụ 1 (Đề chính thức Sở GD&ĐT Hà Nội năm 2025 – Câu III.2 – Giảm giá khuyến mãi)',
      statement: `Nhân dịp khuyến mãi, một cửa hàng giảm giá $20\\%$ cho ba lô và giảm giá $25\\%$ cho máy tính cầm tay so với giá niêm yết. Tổng giá tiền niêm yết của một chiếc ba lô và một chiếc máy tính cầm tay là $885$ nghìn đồng, nhưng thực tế khi mua một chiếc ba lô và một chiếc máy tính cầm tay thì chỉ phải trả tổng số tiền là $682$ nghìn đồng. Tính giá niêm yết của mỗi món đồ.`,
      hint: `Gọi giá niêm yết theo đơn vị **nghìn đồng** ($0 < x, y < 885$). Giá sau giảm lần lượt là $0,8x$ và $0,75y$.`,
      solution: `- Gọi giá niêm yết của một chiếc ba lô là $x$ (nghìn đồng) và của một chiếc máy tính cầm tay là $y$ (nghìn đồng; điều kiện: $0 < x, y < 885$).
- Tổng giá niêm yết hai món đồ là $885$ nghìn đồng nên: $x + y = 885$ (1).
- Sau khi giảm giá:
  - Giá một chiếc ba lô là $(100\\% - 20\\%)x = 0,8x$ (nghìn đồng).
  - Giá một chiếc máy tính cầm tay là $(100\\% - 25\\%)y = 0,75y$ (nghìn đồng).
- Tổng số tiền thực tế phải trả là $682$ nghìn đồng nên: $0,8x + 0,75y = 682$ (2).
- Từ (1) và (2) ta có hệ phương trình:
$$\\begin{cases} x + y = 885 \\\\ 0,8x + 0,75y = 682 \\end{cases} \\iff \\begin{cases} 0,75x + 0,75y = 663,75 \\\\ 0,8x + 0,75y = 682 \\end{cases} \\iff \\begin{cases} 0,05x = 18,25 \\\\ y = 885 - x \\end{cases} \\iff \\begin{cases} x = 365 \\\\ y = 520 \\end{cases} \\text{ (thỏa mãn)}.$$
- **Kết luận:** Giá niêm yết của một chiếc ba lô là $365$ nghìn đồng và của một chiếc máy tính cầm tay là $520$ nghìn đồng.`,
    },
    {
      id: 'so8-ex2',
      title: 'Ví dụ 2 (Đề Minh họa Sở GD&ĐT Hà Nội năm 2025 – Bài III.1 – Lãi suất ngân hàng)',
      statement: `Bác Tiến chia số tiền $400$ triệu đồng của mình cho hai khoản đầu tư. Sau một năm, tổng số tiền lãi thu được là $27$ triệu đồng. Lãi suất cho khoản đầu tư thứ nhất là $6\\%$/năm và khoản đầu tư thứ hai là $8\\%$/năm. Tính số tiền bác Tiến đầu tư cho mỗi khoản.`,
      hint: `Gọi ẩn theo đơn vị **triệu đồng** ($0 < x, y < 400$). Lập hệ $x + y = 400$ và $0,06x + 0,08y = 27$.`,
      solution: `- Gọi số tiền bác Tiến đầu tư vào khoản thứ nhất và khoản thứ hai lần lượt là $x$ và $y$ (triệu đồng; điều kiện: $0 < x, y < 400$).
- Vì tổng số tiền đầu tư là $400$ triệu đồng và tổng tiền lãi sau $1$ năm là $27$ triệu đồng nên ta có hệ phương trình:
$$\\begin{cases} x + y = 400 \\\\ 0,06x + 0,08y = 27 \\end{cases} \\iff \\begin{cases} 6x + 6y = 2400 \\\\ 6x + 8y = 2700 \\end{cases} \\iff \\begin{cases} 2y = 300 \\\\ x = 400 - y \\end{cases} \\iff \\begin{cases} y = 150 \\\\ x = 250 \\end{cases} \\text{ (thỏa mãn)}.$$
- **Kết luận:** Bác Tiến đã đầu tư $250$ triệu đồng vào khoản thứ nhất và $150$ triệu đồng vào khoản thứ hai.`,
    },
    {
      id: 'so8-ex3',
      title: 'Ví dụ 3 (Đề thi thử THPT Sóc Sơn – Hà Nội năm 2025 – Tiền điện bậc thang biến động %)',
      statement: `Giả sử giá tiền điện hàng tháng được tính theo bậc thang như sau:
- Bậc 1 (từ $1$ đến $100\\text{ kWh}$): $1.600$ đồng/kWh;
- Bậc 2 (từ $101$ đến $200\\text{ kWh}$): $2.000$ đồng/kWh;
- Bậc 3 (từ $201\\text{ kWh}$ trở lên): $4.000$ đồng/kWh.

Tháng 3 năm 2025, tổng số tiền điện nhà bạn A và nhà bạn B phải trả là $840.000$ đồng. So với tháng 3, tháng 4 tiền điện nhà bạn A tăng $40\\%$, nhà bạn B tăng $30\\%$, do đó tổng số tiền điện tháng 4 của hai nhà là $1.140.000$ đồng. Tính số tiền điện và số kWh điện mỗi nhà đã tiêu thụ trong tháng 3.`,
      hint: `Chia làm 2 chặng: (1) Giải hệ tìm tiền điện tháng 3 ($x, y$); (2) Tính ngưỡng trần Bậc 1 ($160.000\\text{đ}$) và Bậc 2 ($360.000\\text{đ}$) để quy đổi chính xác số kWh.`,
      solution: `- Gọi số tiền điện nhà bạn A và nhà bạn B phải trả trong tháng 3 lần lượt là $x, y$ (đồng; điều kiện: $0 < x, y < 840000$).
- Tháng 4 tiền điện nhà bạn A là $(1 + 40\\%)x = 1,4x$ (đồng), nhà bạn B là $(1 + 30\\%)y = 1,3y$ (đồng). Theo đề bài ta có hệ phương trình:
$$\\begin{cases} x + y = 840000 \\\\ 1,4x + 1,3y = 1140000 \\end{cases} \\iff \\begin{cases} 1,3x + 1,3y = 1092000 \\\\ 1,4x + 1,3y = 1140000 \\end{cases} \\iff \\begin{cases} 0,1x = 48000 \\\\ y = 840000 - x \\end{cases} \\iff \\begin{cases} x = 480000 \\\\ y = 360000 \\end{cases} \\text{ (thỏa mãn)}.$$
- **Quy đổi sang số kWh điện tiêu thụ trong tháng 3:**
  - Hết Bậc 1 ($100\\text{ kWh}$ đầu): $100 \\cdot 1600 = 160.000$ đồng.
  - Hết Bậc 2 ($200\\text{ kWh}$ đầu): $160.000 + 100 \\cdot 2000 = 360.000$ đồng.
- **Nhà bạn B** trả đúng $360.000$ đồng nên đã tiêu thụ đúng **$200\\text{ kWh}$** điện.
- **Nhà bạn A** trả $480.000$ đồng, vượt trần Bậc 2 là $480.000 - 360.000 = 120.000$ đồng, tương ứng $\\frac{120000}{4000} = 30\\text{ kWh}$ ở Bậc 3; vậy nhà bạn A đã tiêu thụ $200 + 30 = 230\\text{ kWh}$ điện.
- **Kết luận:** Tháng 3, nhà bạn A trả $480.000$ đồng ($230\\text{ kWh}$), nhà bạn B trả $360.000$ đồng ($200\\text{ kWh}$).`,
      whyBox: [
        {
          step: 'Tại sao tính số kWh từ tiền điện phải trừ mốc trần Bậc 1 & Bậc 2?',
          reason: 'Vì $100\\text{ kWh}$ đầu tiên luôn tính giá rẻ ($1.600\\text{đ}$), $100\\text{ kWh}$ tiếp theo tính giá $2.000\\text{đ}$ (tổng cộng $360.000\\text{đ}$ cho $200\\text{ kWh}$). Chỉ số tiền **dư ra trên $360.000\\text{đ}$** mới bị tính giá cao $4.000\\text{đ/kWh}$.',
        },
        {
          step: 'Mẹo bấm Casio giải hệ phương trình nhanh',
          reason: 'Trên fx-580VN X bấm `MENU 9 -> 1 -> 2` (trên fx-880BTG bấm `HOME -> Equation -> Simul Equation -> 2 Unknowns`), nhập `1, 1, 840000` và `1.4, 1.3, 1140000` ra ngay $x = 480000, y = 360000$ trong 5 giây!',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'so8-bt1',
      title: 'Bài 1',
      source: 'Ôn thi Sở Hà Nội – Giảm giá & VAT',
      statement: `Một chiếc ti vi được cửa hàng giảm giá $10\\%$ so với giá niêm yết, sau đó khách hàng thanh toán thêm $10\\%$ thuế VAT (tính trên giá đã giảm) với tổng số tiền là $9.900.000$ đồng. Tính giá niêm yết ban đầu của chiếc ti vi.`,
      hints: [
        'Gợi ý 1 (Hướng mở): Gọi giá niêm yết là $x$ (triệu đồng; $x > 0$). Giá sau khi giảm $10\\%$ là $0,9x$.',
        'Gợi ý 2 (Nút thắt): Thuế VAT $10\\%$ tính trên giá đã giảm nên số tiền phải trả là $(0,9x) \\cdot 1,1 = 0,99x = 9,9$.',
      ],
      solution: `- Gọi giá niêm yết ban đầu là $x$ (triệu đồng; $x > 0$).
- Giá sau khi giảm $10\\%$ là $0,9x$ (triệu đồng).
- Giá sau khi cộng thêm $10\\%$ VAT là $0,9x \\cdot 1,1 = 0,99x$ (triệu đồng).
- Ta có phương trình $0,99x = 9,9 \\iff x = 10$ (TMĐK). Vậy giá niêm yết là $10.000.000$ đồng.`,
    },
    {
      id: 'so8-bt2',
      title: 'Bài 2',
      source: 'Ôn thi Sở Hà Nội – Lãi suất ngân hàng',
      statement: `Bác An gửi tiết kiệm tổng cộng $200$ triệu đồng ở hai ngân hàng A và B theo kỳ hạn $1$ năm. Lãi suất ở ngân hàng A là $5\\%/$năm, ở ngân hàng B là $6\\%/$năm. Sau $1$ năm, bác An nhận được tổng cộng $11,2$ triệu đồng tiền lãi. Hỏi bác An đã gửi bao nhiêu tiền ở mỗi ngân hàng?`,
      hints: [
        'Gợi ý 1 (Hướng mở): Gọi số tiền gửi ở ngân hàng A, B lần lượt là $x, y$ (triệu đồng; $0 < x, y < 200$).',
        'Gợi ý 2 (Nút thắt): Lập hệ $\\begin{cases} x + y = 200 \\\\ 0,05x + 0,06y = 11,2 \\end{cases}$.',
      ],
      solution: `- Gọi số tiền gửi ở ngân hàng A và B lần lượt là $x, y$ (triệu đồng; $0 < x, y < 200$).
- Ta có hệ: $\\begin{cases} x + y = 200 \\\\ 0,05x + 0,06y = 11,2 \\end{cases} \\iff \\begin{cases} x + y = 200 \\\\ 5x + 6y = 1120 \\end{cases} \\iff \\begin{cases} x = 80 \\\\ y = 120 \\end{cases}$ (TMĐK).
- Vậy bác An gửi $80$ triệu đồng ở ngân hàng A và $120$ triệu đồng ở ngân hàng B.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Tiền điện, Lãi suất & Giảm giá', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Cước bậc thang', level: 1, x: 50, y: 140 },
      { id: 'n2', label: 'Giảm giá chồng tầng & VAT', level: 1, x: 270, y: 140 },
      { id: 'n3', label: 'Lãi suất ngân hàng', level: 1, x: 500, y: 140 },
      { id: 'n1-1', label: 'Tính ngưỡng trần từng bậc trước', level: 2, x: 20, y: 260 },
      { id: 'n2-1', label: 'Nhân nối tiếp (1−a%)(1−b%)', level: 2, x: 255, y: 260 },
      { id: 'n3-1', label: 'Lãi đơn = V · r% (chọn đv triệu)', level: 2, x: 485, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'root', target: 'n3' },
      { id: 'e4', source: 'n1', target: 'n1-1' },
      { id: 'e5', source: 'n2', target: 'n2-1' },
      { id: 'e6', source: 'n3', target: 'n3-1' },
    ],
  },
};
