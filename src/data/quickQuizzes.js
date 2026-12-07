export const QUICK_QUIZ_SETS = [
  {
    id: 'van-khtn',
    title: 'Bộ 1: Tiếng Việt & Đặc trưng thể loại',
    subtitle: 'Theo cấu trúc Phần I (Đọc hiểu) đề Ngữ văn Chuyên KHTN & GDPT 2018',
    badge: 'Ngữ văn · 6 câu',
    questions: [
      {
        id: 'vq1',
        type: 'mcq',
        prompt:
          'Trong câu thơ: *"Sóng bắt đầu từ gió / Gió bắt đầu từ đâu?"* (Xuân Quỳnh), hai biện pháp tu từ nào kết hợp nổi bật nhất?',
        options: [
          'Điệp ngữ (vòng/bắt cầu) và câu hỏi tu từ',
          'Nhân hóa và nói quá',
          'So sánh và hoán dụ',
          'Đảo ngữ và nói giảm nói tránh',
        ],
        answer: 0,
        explanation:
          'Từ "bắt đầu" được lặp lại kết hợp kiểu điệp vòng ("từ gió" – "Gió bắt đầu") cùng câu hỏi tu từ "từ đâu?" nhằm bộc lộ khát vọng cắt nghĩa cội nguồn tình yêu.',
      },
      {
        id: 'vq2',
        type: 'mcq',
        prompt:
          'Khi phân tích **ngữ liệu thơ tự do ngoài SGK**, yếu tố nào giúp xác định chính xác nhất mạch cảm xúc của bài thơ?',
        options: [
          'Số lượng chữ trong từng dòng thơ',
          'Sự vận động của hình ảnh trung tâm, giọng điệu và các từ ngữ biểu cảm qua từng khổ',
          'Tên tác giả và năm xuất bản tập thơ',
          'Cách gieo vần chân ở cuối mỗi câu',
        ],
        answer: 1,
        explanation:
          'Với thơ tự do (vốn không bị ràng buộc số chữ hay vần cố định), mạch cảm xúc được nhận diện qua sự chuyển biến của hệ thống hình ảnh, giọng điệu và từ ngữ biểu cảm.',
      },
      {
        id: 'vq3',
        type: 'mcq',
        prompt:
          'Trong câu: *"Có lẽ, mùa thu đã về thật rồi qua những vòm lá bàng ngả đỏ."*, thành phần **"Có lẽ"** thuộc thành phần biệt lập nào?',
        options: [
          'Thành phần cảm thán',
          'Thành phần gọi – đáp',
          'Thành phần tình thái',
          'Thành phần phụ chú',
        ],
        answer: 2,
        explanation:
          '"Có lẽ" thể hiện thái độ, cách nhìn nhận (độ tin cậy mang tính phỏng đoán) của người nói đối với sự việc trong câu nên là thành phần tình thái.',
      },
      {
        id: 'vq4',
        type: 'mcq',
        prompt:
          'Đặc trưng nổi bật của **truyện truyền kỳ** (Chương trình Ngữ văn 9 GDPT 2018) là gì?',
        options: [
          'Chỉ ghi chép sự thật lịch sử, tuyệt đối không hư cấu',
          'Kết hợp yếu tố kỳ ảo, hoang đường với hiện thực đời sống để gửi gắm tư tưởng nhân sinh',
          'Viết hoàn toàn bằng thơ lục bát để dễ truyền miệng',
          'Tập trung miêu tả diễn biến tâm lý nhân vật hiện đại qua dòng ý thức',
        ],
        answer: 1,
        explanation:
          'Truyện truyền kỳ dùng các yếu tố kỳ ảo (thần tiên, ma quái, biến hóa) làm phương tiện nghệ thuật phản ánh hiện thực xã hội và gửi gắm bài học đạo lý.',
      },
      {
        id: 'vq5',
        type: 'mcq',
        prompt:
          'Hai câu: *"Cơn mưa rào bất chợt đổ xuống. **Nhờ vậy**, không khí oi bức của buổi trưa hè dịu hẳn lại."* liên kết với nhau bằng phép liên kết nào?',
        options: [
          'Phép lặp từ ngữ',
          'Phép thế',
          'Phép nối',
          'Phép liên tưởng',
        ],
        answer: 2,
        explanation:
          'Cụm từ "Nhờ vậy" đứng đầu câu sau có tác dụng nối kết quan hệ nguyên nhân – kết quả giữa hai câu, thuộc phép nối.',
      },
      {
        id: 'vq6',
        type: 'mcq',
        prompt:
          'Trong đoạn văn nghị luận xã hội 200 chữ, lỗi nào khiến bài viết dễ bị trừ điểm cấu trúc nhất?',
        options: [
          'Xuống dòng tách thành nhiều đoạn nhỏ',
          'Dùng dẫn chứng thực tế ngắn gọn',
          'Có câu chủ đề ở đầu đoạn',
          'Sử dụng câu hỏi tu từ ở phần kết đoạn',
        ],
        answer: 0,
        explanation:
          'Đề thi yêu cầu viết **một đoạn văn** (thường khoảng 200 chữ), việc xuống dòng tách thành nhiều đoạn là lỗi hình thức đoạn văn.',
      },
    ],
  },
  {
    id: 'anh-dk',
    title: 'Bộ 2: Tiếng Anh Điều kiện (Chống điểm liệt)',
    subtitle: 'Ngữ âm, trọng âm & ngữ pháp cốt lõi giữ chắc ngưỡng an toàn ≥ 4.0 – 8.0+ KHTN / Sở HN',
    badge: 'Tiếng Anh · 6 câu',
    questions: [
      {
        id: 'aq1',
        type: 'mcq',
        prompt:
          'Choose the word whose underlined part is pronounced differently: A. watch**ed**  B. laugh**ed**  C. decid**ed**  D. wash**ed**',
        options: ['watched', 'laughed', 'decided', 'washed'],
        answer: 2,
        explanation:
          'Đuôi `-ed` sau âm `/d/` hoặc `/t/` được phát âm là `/ɪd/` (`decided`). Các từ còn lại (`watched`, `laughed`, `washed`) kết thúc bằng âm vô thanh nên đọc là `/t/`.',
      },
      {
        id: 'aq2',
        type: 'mcq',
        prompt:
          'Choose the word that has a different stress pattern: A. `environment`  B. `pollution`  C. `celebrate`  D. `traditional`',
        options: ['environment', 'pollution', 'celebrate', 'traditional'],
        answer: 2,
        explanation:
          '`celebrate` nhấn âm 1 (`/ˈsel.ɪ.breɪt/`), trong khi `environment`, `pollution`, `traditional` đều nhấn âm 2.',
      },
      {
        id: 'aq3',
        type: 'mcq',
        prompt:
          'If Minh ______ harder for the entrance exam, he would feel much more confident now.',
        options: ['studied', 'studies', 'had studied', 'will study'],
        answer: 0,
        explanation:
          'Mệnh đề chính dùng `would feel` (câu điều kiện loại 2 diễn tả giả định trái với hiện tại), nên mệnh đề `If` chia quá khứ đơn: `studied`.',
      },
      {
        id: 'aq4',
        type: 'mcq',
        prompt:
          'The Geometry Studio app, ______ helps students drag points dynamically, was built in React.',
        options: ['that', 'who', 'which', 'whose'],
        answer: 2,
        explanation:
          'Sau dấu phẩy (mệnh đề quan hệ không xác định) chỉ vật không được dùng `that`, phải dùng `which`.',
      },
      {
        id: 'aq5',
        type: 'mcq',
        prompt:
          'A new library ______ in our school neighborhood next month.',
        options: ['will build', 'is built', 'will be built', 'has been built'],
        answer: 2,
        explanation:
          'Chủ ngữ `A new library` chịu tác động (câu bị động) + dấu hiệu tương lai `next month` → `will be built`.',
      },
      {
        id: 'aq6',
        type: 'mcq',
        prompt:
          'Lan suggested ______ a mind map before solving difficult geometry problems.',
        options: ['to draw', 'drawing', 'draw', 'drew'],
        answer: 1,
        explanation:
          'Cấu trúc `suggest + V-ing` (gợi ý cùng làm gì) → `drawing`.',
      },
    ],
  },
  {
    id: 'toan-so',
    title: 'Bộ 3: Toán thực tế & Thống kê – Xác suất',
    subtitle: 'Theo ma trận mới Sở GD&ĐT Hà Nội (GDPT 2018) — Kết hợp trắc nghiệm & điền đáp số',
    badge: 'Toán Sở HN · 6 câu',
    questions: [
      {
        id: 'tq1',
        type: 'input',
        prompt:
          'Tung một con xúc xắc cân đối đồng chất 1 lần. Tính xác suất của biến cố *"Mặt xuất hiện có số chấm là số nguyên tố"* (nhập phân số tối giản dạng `a/b` hoặc số thập phân).',
        acceptedAnswers: ['1/2', '0.5', '0,5'],
        placeholder: 'Ví dụ: 1/2',
        explanation:
          'Không gian mẫu có $6$ kết quả $\\{1, 2, 3, 4, 5, 6\\}$. Các số nguyên tố là $\\{2, 3, 5\\}$ ($3$ kết quả). Vậy xác suất là $P = \\frac{3}{6} = \\frac{1}{2} = 0.5$.',
      },
      {
        id: 'tq2',
        type: 'input',
        prompt:
          'Một cửa hàng niêm yết giá chiếc máy tính là $600\\,000$ đồng. Nhân dịp khai trương, cửa hàng giảm giá $15\\%$ rồi giảm tiếp $10\\%$ trên giá đã giảm. Hỏi giá bán cuối cùng là bao nhiêu nghìn đồng? (Chỉ nhập số, ví dụ `459`)',
        acceptedAnswers: ['459', '459000', '459.000'],
        placeholder: 'Nhập số nghìn đồng...',
        explanation:
          'Giá sau lần giảm 1: $600 \\times (1 - 0.15) = 510$ nghìn đồng. Giá sau lần giảm 2: $510 \\times (1 - 0.10) = 459$ nghìn đồng.',
      },
      {
        id: 'tq3',
        type: 'mcq',
        prompt:
          'Bảng tần số ghép nhóm ghi lại thời gian tự học (phút/ngày) của $40$ học sinh, trong đó nhóm $[60; 90)$ có $14$ học sinh. Tần số tương đối của nhóm $[60; 90)$ là:',
        options: ['$28\\%$', '$35\\%$', '$14\\%$', '$40\\%$'],
        answer: 1,
        explanation:
          'Tần số tương đối $f = \\frac{14}{40} \\times 100\\% = 35\\%$.',
      },
      {
        id: 'tq4',
        type: 'input',
        prompt:
          'Một cái nón lá hình nón có bán kính đáy $R = 20\\text{ cm}$ và độ dài đường sinh $l = 30\\text{ cm}$. Diện tích xung quanh của chiếc nón bằng $k\\pi\\text{ cm}^2$. Tìm giá trị của $k$.',
        acceptedAnswers: ['600'],
        placeholder: 'Nhập giá trị k...',
        explanation:
          'Diện tích xung quanh hình nón là $S_{xq} = \\pi R l = \\pi \\cdot 20 \\cdot 30 = 600\\pi\\text{ cm}^2 \\implies k = 600$.',
      },
      {
        id: 'tq5',
        type: 'mcq',
        prompt:
          'Hai vòi nước cùng chảy vào một bể cạn thì sau $6$ giờ đầy bể. Nếu mở vòi thứ nhất trong $2$ giờ rồi khóa lại, mở tiếp vòi thứ hai trong $3$ giờ thì được $\\frac{2}{5}$ bể. Gọi $x, y$ (giờ) là thời gian mỗi vòi chảy riêng đầy bể ($x, y > 6$). Phương trình thứ hai của hệ là:',
        options: [
          '$\\frac{2}{x} + \\frac{3}{y} = \\frac{2}{5}$',
          '$2x + 3y = \\frac{2}{5}$',
          '$\\frac{1}{x} + \\frac{1}{y} = \\frac{2}{5}$',
          '$\\frac{3}{x} + \\frac{2}{y} = \\frac{2}{5}$',
        ],
        answer: 0,
        explanation:
          'Mỗi giờ vòi 1 chảy $\\frac{1}{x}$ bể, vòi 2 chảy $\\frac{1}{y}$ bể. Chảy lần lượt $2$ giờ và $3$ giờ được $\\frac{2}{x} + \\frac{3}{y} = \\frac{2}{5}$.',
      },
      {
        id: 'tq6',
        type: 'input',
        prompt:
          'Chọn ngẫu nhiên một số tự nhiên có $2$ chữ số. Có bao nhiêu kết quả thuận lợi cho biến cố *"Số được chọn chia hết cho cả $3$ và $5$"*?',
        acceptedAnswers: ['6'],
        placeholder: 'Nhập số kết quả...',
        explanation:
          'Số có $2$ chữ số chia hết cho cả $3$ và $5$ là bội của $15$ trong khoảng $[10; 99]$: $\\{15, 30, 45, 60, 75, 90\\}$, gồm $6$ số.',
      },
    ],
  },
];
