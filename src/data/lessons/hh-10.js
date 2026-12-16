export default {
  id: 'hh-10',
  title: 'Mô hình Hai đường tròn cắt nhau, tiếp xúc & Trục đẳng phương sơ cấp',
  part: 3,
  subject: 'Hình học phẳng',
  level: 'Nâng cao',
  examWeight: '2.0 – 3.0 điểm (Câu Hình học Vòng 1 & Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  labId: 'hh-7-radical-axis',
  geometryPresetId: 'hh-7-radical-axis',
  labPrompt: 'Di chuyển hai tâm $O, O_1$ và điểm $P$ để thấy dây chung $AB$ luôn vuông góc với $OO_1$ và truyền góc giúp $\\triangle OBP \\sim \\triangle O_1BC$.',
  summary30s: {
    examTarget: 'Câu 3a–3b Vòng 1 hoặc Vòng 2 Chuyên KHTN (2.0 – 3.0 điểm)',
    coreIdea: 'Hai đường tròn $(O), (O_1)$ cắt nhau tại $A, B$ có $OO_1 \\perp AB$ tại trung điểm $M$ và dây chung $AB$ là cầu nối truyền góc; còn trục đẳng phương / $3$ dây chung đồng quy luôn chứng minh bằng định lý Pythagore $KO_1^2 - KO_2^2 = R_1^2 - R_2^2$.',
  },
  symbolGlossary: [
    {
      symbol: 'Dây chung $AB$',
      meaning: 'Đoạn thẳng nối hai giao điểm của hai đường tròn $(O_1)$ và $(O_2)$; luôn vuông góc với đường nối tâm $O_1O_2$ tại trung điểm $AB$.',
      example: 'Nếu $A(0; 3), B(0; -3)$ thì $O_1O_2$ nằm trên trục $Ox$ và đi qua trung điểm $(0; 0)$.',
    },
    {
      symbol: 'Trục đẳng phương sơ cấp',
      meaning: 'Đường thẳng tập hợp các điểm $M$ thỏa mãn $MO_1^2 - MO_2^2 = R_1^2 - R_2^2$ (với hai đường tròn cắt nhau thì chính là đường thẳng chứa dây chung $AB$).',
      example: 'Ba dây chung của ba đường tròn cắt nhau từng đôi một luôn đồng quy tại một điểm (tâm đẳng phương).',
    },
  ],
  drawingRules: [
    'Luôn vẽ hai đường tròn có bán kính KHÁC HẲN NHAU (ví dụ $R_1 = 3\\text{ cm}, R_2 = 4{,}5\\text{ cm}$) để không ngộ nhận $AB$ đi qua trung điểm $O_1O_2$ hoặc hai tam giác bằng nhau.',
    'Nếu đề cho $O$ nằm ngoài $(O_1)$ và $O_1$ nằm ngoài $(O)$, vẽ khoảng cách $OO_1 > \\max\\{R, R_1\\}$ rõ rệt.',
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Chứng minh $KO_1^2 - KO_2^2 = R_1^2 - R_2^2$ bằng Pythagore',
    statement: 'Cho $(O_1; R_1)$ và $(O_2; R_2)$ cắt nhau tại $A, B$. Lấy $K$ bất kỳ trên đường thẳng $AB$. Chứng minh $KO_1^2 - KO_2^2 = R_1^2 - R_2^2$.',
    steps: [
      'Gọi $M = AB \\cap O_1O_2$. Theo tính chất đường nối tâm, $O_1O_2 \\perp AB$ tại trung điểm $M$ của $AB$.',
      'Vì $K \\in AB$ nên $KM \\perp O_1O_2$. Áp dụng định lý Pythagore: $KO_1^2 = KM^2 + MO_1^2$ và $KO_2^2 = KM^2 + MO_2^2$.',
      'Trừ vế theo vế: $KO_1^2 - KO_2^2 = MO_1^2 - MO_2^2$.',
      'Tương tự, với $A \\in AB$: $R_1^2 - R_2^2 = AO_1^2 - AO_2^2 = (AM^2 + MO_1^2) - (AM^2 + MO_2^2) = MO_1^2 - MO_2^2 = KO_1^2 - KO_2^2$.',
    ],
  },
  mustProveBox: [
    'Trong bài thi THCS, KHÔNG được gọi tên "trục đẳng phương" hay "tâm đẳng phương" để suy thẳng 3 dây chung đồng quy; bắt buộc phải chứng minh bằng định lý Pythagore và hạ đường vuông góc lên $O_1O_3$ như Ví dụ 2.',
    'Khi dùng góc ở tâm $\\widehat{AOB} = 2\\widehat{APB}$, bắt buộc phải chỉ ra $P$ nằm trên cung nhỏ $AB$ (khác phía $O$ đối với $AB$) mới được lấy trực tiếp góc $2\\widehat{APB}$.',
  ],
  mistakeCompare: [
    {
      wrong: 'Thấy $P \\in (O)$ và $A, B \\in (O)$ liền viết ngay $\\widehat{BOP} = 2\\widehat{BAP}$ mà không xét $P$ nằm trên cung nhỏ hay cung lớn.',
      right: 'Chứng minh $O$ và $O_1$ khác phía đối với $AB$ và $P$ nằm về phía $O_1$ (do $O_1P < R_1$), suy ra $P$ thuộc cung nhỏ $AB$ của $(O)$ trước khi suy ra $\\widehat{BOP} = 2\\widehat{BAP}$.',
    },
    {
      wrong: 'Vẽ hai đường tròn bằng nhau rồi ngộ nhận $M$ là trung điểm $O_1O_2$.',
      right: 'Vẽ hai bán kính lệch hẳn nhau ($R_1 \\neq R_2$) và dùng trung điểm $I$ của $O_1O_3$ khi định vị chân đường vuông góc $H$.',
    },
  ],
  geogebraCommands: [
    'O = (-2, 0)',
    'O_1 = (3, 0)',
    'A = (0, 2.5)',
    'B = (0, -2.5)',
    'c1 = Circle(O, A)',
    'c2 = Circle(O_1, A)',
    'P = Intersect(c1, Ray(O, (1, 0.3)))',
    'M_AC = Intersect(Line(A, P), PerpendicularLine(O_1, Line(A, P)))',
    'C = Reflect(A, M_AC)',
    'Polygon(O, B, P)',
    'Polygon(O_1, B, C)',
    'Segment(A, B)',
  ],
  callouts: [
    {
      type: 'intuition',
      title: '1. Trực giác cốt lõi',
      content:
        'Mọi bài toán về hai đường tròn cắt nhau đều xoay quanh hai trục vuông góc là đường nối tâm $OO_1$ và dây chung $AB$, trong đó dây chung đóng vai trò cầu nối truyền góc nội tiếp từ đường tròn này sang đường tròn kia. Trục đẳng phương thực chất là quỹ tích các điểm có hiệu bình phương khoảng cách tới hai tâm không đổi ($MO_1^2 - MO_2^2 = R_1^2 - R_2^2$), khiến ba dây chung đôi một của ba đường tròn bắt buộc phải đi qua một điểm duy nhất.',
    },
    {
      type: 'theorem',
      title: '2. Từ khóa cốt lõi & Định lý bắt buộc chứng minh lại',
      content:
        '- **Được dùng luôn (SGK):** Đường nối tâm vuông góc với dây chung tại trung điểm (hoặc đi qua tiếp điểm); góc nội tiếp, góc tạo bởi tiếp tuyến và dây cung; tứ giác nội tiếp.\n' +
        '- **Định lý ngoài SGK PHẢI chứng minh lại trước khi dùng:** Khái niệm **phương tích, trục đẳng phương, tâm đẳng phương** và **bổ đề 3 dây chung đồng quy** không được gọi tên áp dụng ngay ở cấp THCS mà phải chứng minh lại bằng **định lý Pythagore**.\n' +
        '- **Cách chứng minh lại:** Từ $MO_1^2 - MO_2^2 = R_1^2 - R_2^2$, hạ $MH \\perp O_1O_2$ để rút ra $HO_1^2 - HO_2^2 = R_1^2 - R_2^2$ (với trung điểm $I$ của $O_1O_2$, $\\overline{IH} = \\text{hằng số}$ cố định $H$); để chứng minh 3 dây chung đồng quy, lấy giao điểm $K$ của hai dây đầu rồi chuyển đẳng thức $KO_1^2 - KO_3^2 = R_1^2 - R_3^2$ về chân đường vuông góc trên $O_1O_3$.',
    },
    {
      type: 'mindset',
      title: '3. Dấu hiệu nhận diện & Mẹo kẻ đường phụ',
      content:
        '- **Hai đường tròn $(O), (O_1)$ cắt nhau tại $A, B$ kèm cát tuyến qua $A$ (cắt tại $P, C$):** Lập tức nối **dây chung $AB$** và các **bán kính $OB, O_1B$** để bật cặp tam giác cân đồng dạng quanh điểm tựa $B$ (hoặc $\\triangle BPC$).\n' +
        '- **Hai đường tròn tiếp xúc nhau tại $T$:** Kẻ ngay **tiếp tuyến chung tại $T$** (vuông góc đường nối tâm $O_1O_2$).\n' +
        '- **Có 3 đường tròn cắt nhau từng đôi một** (hay ẩn dưới dạng 3 đường tròn đường kính khi có nhiều góc $90^\\circ$): Nối 3 dây chung và lấy giao điểm $K$ của 2 dây đầu nối tới 3 tâm.',
    },
    {
      type: 'warning',
      title: '4. Bẫy mất điểm oan phòng thi KHTN',
      content:
        '- **Vẽ hình hai đường tròn bằng nhau hoặc tâm này nằm trong đường tròn kia:** Nếu giả thiết cho $O$ nằm ngoài $(O_1)$ và $O_1$ nằm ngoài $(O)$ mà vẽ hình nháp sai tỉ lệ, dễ ngộ nhận thứ tự điểm trên $OO_1$.\n' +
        '- **Ngộ nhận cung lớn – cung nhỏ khi lấy góc ở tâm:** Đẳng thức $\\widehat{AOB} = 2\\widehat{APB}$ chỉ đúng khi $\\widehat{APB}$ là góc nội tiếp chắn **cung nhỏ** $AB$; bắt buộc chứng minh $P$ nằm trên cung nhỏ (hoặc khác phía $O$ so với $AB$) trước khi lấy góc ở tâm.',
    },
  ],
  examples: [
    {
      id: 'hh10-ex1',
      title: 'Ví dụ 1 (Đề thi vào 10 Vòng 1 – Toán chung Chuyên KHTN 2023, ý 1)',
      statement:
        'Cho hai đường tròn $(O)$ và $(O_1)$ cố định cắt nhau tại $A$ và $B$ sao cho $O$ nằm ngoài $(O_1)$ và $O_1$ nằm ngoài $(O)$. Trên đường tròn $(O)$ lấy điểm $P$ di chuyển sao cho $P$ nằm trong đường tròn $(O_1)$. Đường thẳng $AP$ cắt $(O_1)$ tại $C$ khác $A$. Chứng minh rằng $\\triangle OBP \\sim \\triangle O_1BC$.',
      hint: 'Chứng minh $O$ và $O_1$ nằm khác phía đối với $AB$, $P$ nằm trên cung nhỏ $AB$ của $(O)$ (về phía $O_1$), rồi so sánh góc ở đỉnh $\\widehat{BOP} = \\widehat{BO_1C}$ của hai tam giác cân.',
      solution:
        '**1. Xác định vị trí $O, O_1$ và điểm $M$:** Gọi $R, R_1$ là bán kính của $(O), (O_1)$ và $M$ là giao điểm của $OO_1$ với $AB$ (khi đó $OO_1 \\perp AB$ và $M$ là trung điểm $AB$). Vì $O$ nằm ngoài $(O_1)$ và $O_1$ nằm ngoài $(O)$ nên $OO_1 > R_1$ và $OO_1 > R$. Nếu $O$ và $O_1$ nằm cùng phía đối với $AB$ thì $OO_1 = |OM - O_1M| < \\max\\{OA, O_1A\\} = \\max\\{R, R_1\\}$, mâu thuẫn. Do đó $O$ và $O_1$ nằm về hai phía khác nhau đối với $AB$, tức $M$ nằm giữa $O$ và $O_1$.\n\n' +
        '**2. Chứng minh $P$ nằm trên cung nhỏ $AB$ của $(O)$ (về phía $O_1$):** Xét một điểm $X \\in (O)$ bất kỳ nằm trên nửa mặt phẳng đóng bờ $AB$ chứa $O$, gọi $H$ là hình chiếu của $X$ trên đường thẳng $OO_1$. Khi đó $H$ thuộc tia $MO$, nên $O_1H = O_1M + MH$ và $OH = |OM - MH|$ (hoặc $XH^2 = R^2 - OH^2$). Tính theo Pythagore:\n' +
        '$$O_1X^2 = O_1H^2 + XH^2 = (O_1M + MH)^2 + R^2 - OH^2 > O_1M^2 + R^2 - OM^2 = O_1M^2 + AM^2 = R_1^2.$$\n' +
        'Vì $P$ nằm trong $(O_1)$ nên $O_1P < R_1$, suy ra $P$ nằm hoàn toàn về phía $O_1$ đối với đường thẳng $AB$, tức $P$ thuộc cung nhỏ $AB$ của $(O)$.\n\n' +
        '**3. Chứng minh hai tam giác đồng dạng:** Do $A, C \\in (O_1)$ và $P$ nằm trong $(O_1)$, điểm $P$ nằm giữa $A$ và $C$, nên tia $AP$ trùng tia $AC$ và $C$ cũng nằm về phía $O_1$ đối với $AB$.\n' +
        'Trong $(O)$, $O$ và $O_1$ khác phía đối với $AB$, còn $P$ cùng phía với $O_1$, nên $P$ nằm trên cung nhỏ $AB$ của $(O)$ (góc nội tiếp $\\widehat{PAB}$ chắn cung nhỏ $PB$, suy ra $\\widehat{BOP} = 2\\widehat{PAB}$). Trong $(O_1)$, $C$ nằm cùng phía $O_1$ so với $AB$, nên $\\widehat{BO_1C} = 2\\widehat{CAB} = 2\\widehat{PAB}$. Vậy $\\widehat{BOP} = \\widehat{BO_1C}$.\n\n' +
        'Hai tam giác cân $\\triangle OBP$ (cân tại $O$) và $\\triangle O_1BC$ (cân tại $O_1$) có góc ở đỉnh bằng nhau ($\\widehat{BOP} = \\widehat{BO_1C}$), suy ra $\\triangle OBP \\sim \\triangle O_1BC$ (c.g.c hoặc g.g).',
      whyBox:
        'Tư duy suy ngược từ kết luận:\n- Muốn chứng minh $\\triangle OBP \\sim \\triangle O_1BC$ (hai tam giác đều đã biết là **cân tại $O$ và $O_1$** vì $OB = OP = R$, $O_1B = O_1C = R_1$), ta chỉ cần chứng minh hai góc ở đỉnh bằng nhau: $\\widehat{BOP} = \\widehat{BO_1C}$.\n- Cả hai góc ở đỉnh này đều gắn với góc nội tiếp $\\widehat{PAB} = \\widehat{CAB}$ tại dây chung $AB$ — chỉ cần khóa chặt vị trí $P$ nằm trên cung nhỏ $AB$ (về phía $O_1$) là phép nhân đôi góc ở tâm khớp hoàn toàn!',
    },
    {
      id: 'hh10-ex2',
      title: 'Ví dụ 2 (Chứng minh bổ đề 3 dây chung đồng quy – Trục đẳng phương sơ cấp)',
      statement:
        'Cho ba đường tròn $(O_1), (O_2), (O_3)$ có ba tâm không thẳng hàng, cắt nhau từng đôi một: $(O_1)$ và $(O_2)$ cắt tại $A_1, B_1$; $(O_2)$ và $(O_3)$ cắt tại $A_2, B_2$; $(O_3)$ và $(O_1)$ cắt tại $A_3, B_3$. Chứng minh $A_1B_1, A_2B_2, A_3B_3$ đồng quy.',
      hint: 'Gọi $K = A_1B_1 \\cap A_2B_2$, dùng Pythagore chứng minh $KO_1^2 - R_1^2 = KO_2^2 - R_2^2 = KO_3^2 - R_3^2$, rồi hạ $KH \\perp O_1O_3$ chứng minh $H$ trùng trung điểm $O_1O_3 \\cap A_3B_3$.',
      solution:
        'Vì $O_1, O_2, O_3$ không thẳng hàng và $A_1B_1 \\perp O_1O_2$, $A_2B_2 \\perp O_2O_3$ nên $A_1B_1$ cắt $A_2B_2$ tại một điểm $K$.\n\n' +
        'Gọi $M_1$ là giao điểm của $A_1B_1$ và $O_1O_2$ ($M_1$ là trung điểm $A_1B_1$, $KM_1 \\perp O_1O_2$). Theo định lý Pythagore:\n' +
        '$$KO_1^2 - KO_2^2 = (KM_1^2 + M_1O_1^2) - (KM_1^2 + M_1O_2^2) = M_1O_1^2 - M_1O_2^2 = (R_1^2 - M_1A_1^2) - (R_2^2 - M_1A_1^2) = R_1^2 - R_2^2.$$\n' +
        'Lập luận tương tự qua dây chung $A_2B_2$ và đường nối tâm $O_2O_3$ thu được $KO_2^2 - KO_3^2 = R_2^2 - R_3^2$. Cộng hai đẳng thức theo vế suy ra:\n' +
        '$$KO_1^2 - KO_3^2 = R_1^2 - R_3^2.$$\n' +
        'Hạ $KH \\perp O_1O_3$ tại $H$, và gọi $M_3 = A_3B_3 \\cap O_1O_3$. Theo tính chất dây chung $A_3B_3 \\perp O_1O_3$, ta có $M_3O_1^2 - M_3O_3^2 = R_1^2 - R_3^2$. Mặt khác, theo Pythagore trên $\\triangle KHO_1$ và $\\triangle KHO_3$, ta có $HO_1^2 - HO_3^2 = KO_1^2 - KO_3^2 = R_1^2 - R_3^2$.\n\n' +
        'Gọi $I$ là trung điểm $O_1O_3$. Với mọi điểm $X$ trên đường thẳng $O_1O_3$, nếu $X$ thuộc tia $IO_3$ thì $XO_1^2 - XO_3^2 = 2\\cdot O_1O_3\\cdot IX > 0$; còn nếu $X$ thuộc tia $IO_1$ thì $XO_1^2 - XO_3^2 = -2\\cdot O_1O_3\\cdot IX < 0$. Vì $H$ và $M_3$ có cùng giá trị hiệu bình phương khoảng cách tới $O_1, O_3$, chúng phải nằm cùng tia xuất phát từ $I$ và có $IH = IM_3$, tức $H \\equiv M_3$. Vậy $K$ thuộc đường thẳng qua $M_3$ vuông góc $O_1O_3$, tức $K \\in A_3B_3$. Ba đường thẳng $A_1B_1, A_2B_2, A_3B_3$ đồng quy tại $K$.',
      whyBox:
        'Tại sao trong chứng minh 3 dây chung đồng quy lại phải gọi $I$ là trung điểm $O_1O_3$? Vì $HO_1^2 - HO_3^2 = M_3O_1^2 - M_3O_3^2$ chưa đủ suy ra $H \\equiv M_3$ nếu không xét hướng tia từ $I$: viết $(HO_1 - HO_3)(HO_1 + HO_3)$ dễ bị nhầm dấu nếu điểm nằm ngoài đoạn $O_1O_3$. Lấy mốc trung điểm $I$ sẽ biểu diễn được $XO_1^2 - XO_3^2 = \\pm 2 \\cdot O_1O_3 \\cdot IX$ rất gọn và chặt chẽ tuyệt đối!',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Hai đường tròn & Trục đẳng phương',
    subtitle: 'Kiểm tra tính chất dây chung và phương tích bằng Pythagore',
    questions: [
      {
        id: 'hh10-q1',
        prompt: 'Hai đường tròn $(O_1)$ và $(O_2)$ cắt nhau tại $A, B$; tiếp tuyến chung ngoài tiếp xúc $(O_1), (O_2)$ lần lượt tại $M, N$. Giao điểm $I$ của $AB$ và $MN$ chia đoạn $MN$ theo tỉ số nào?',
        options: ['$IM = 2IN$', '$I$ là trung điểm của $MN$ ($IM = IN$)', '$IM^2 = IA\\cdot IB$', '$2IM = IN$'],
        correctIndex: 1,
        explanation: 'Chứng minh được $\\triangle IMA \\sim \\triangle IBM \\implies IM^2 = IA\\cdot IB$ và $\\triangle INA \\sim \\triangle IBN \\implies IN^2 = IA\\cdot IB$, suy ra $IM = IN$.',
      },
      {
        id: 'hh10-q2',
        prompt: 'Khi hạ $MH \\perp O_1O_2$ để chứng minh $M$ chạy trên một đường thẳng cố định từ hệ thức $MO_1^2 - MO_2^2 = R_1^2 - R_2^2$, biểu thức không đổi nào khóa chặt vị trí chân đường vuông góc $H$?',
        options: [
          '$HO_1 + HO_2$',
          '$HO_1^2 - HO_2^2 = R_1^2 - R_2^2$, từ đó xác định duy nhất điểm $H$ qua trung điểm $I$ của $O_1O_2$',
          '$HO_1 \\cdot HO_2$',
          '$\\frac{HO_1}{HO_2}$',
        ],
        correctIndex: 1,
        explanation: 'Với $I$ là trung điểm $O_1O_2$, $HO_1^2 - HO_2^2 = \\pm 2\\cdot O_1O_2\\cdot IH$ xác định duy nhất vị trí điểm $H$ trên đường thẳng $O_1O_2$.',
      },
      {
        id: 'hh10-q3',
        prompt: 'Hai đường tròn $(O_1; 4)$ và $(O_2; 3)$ tiếp xúc ngoài tại $T$. Tiếp tuyến chung tại $T$ và đường nối tâm $O_1O_2$ có quan hệ gì?',
        options: [
          'Song song với nhau',
          'Vuông góc với nhau tại $T$ ($O_1O_2 = 7$)',
          'Cắt nhau góc $45^\\circ$',
          'Không đi qua $T$',
        ],
        correctIndex: 1,
        explanation: 'Khi $(O_1)$ và $(O_2)$ tiếp xúc tại $T$, $O_1, T, O_2$ thẳng hàng và tiếp tuyến chung tại $T$ vuông góc với $O_1O_2$.',
      },
    ],
  },
  exercises: [
    {
      id: 'hh10-bt1',
      title: 'Bài 1 (Dây chung đi qua trung điểm tiếp tuyến chung)',
      source: 'Bài tập kinh điển KHTN',
      statement: `Cho hai đường tròn $(O_1)$ và $(O_2)$ cắt nhau tại $A, B$. Một tiếp tuyến chung ngoài tiếp xúc với $(O_1), (O_2)$ lần lượt tại $M, N$. Gọi $I$ là giao điểm của đường thẳng $AB$ và $MN$. Chứng minh $I$ là trung điểm của $MN$.`,
      hints: [
        'Chứng minh $\\triangle IMA \\sim \\triangle IBM$ (g.g) để suy ra $IM^2 = IA \\cdot IB$.',
        'Làm tương tự với $(O_2)$ để có $IN^2 = IA \\cdot IB$, từ đó suy ra $IM = IN$.',
      ],
      solution: `**Bước 1:** Xét $\\triangle IMA$ và $\\triangle IBM$ (với $I$ nằm ngoài đoạn $AB$, giả sử $A$ nằm giữa $I$ và $B$):
Ta có $\\widehat{MIA}$ chung, và $\\widehat{IMA} = \\widehat{IBM}$ (cùng bằng nửa số đo cung $MA$ trên $(O_1)$ — góc tạo bởi tia tiếp tuyến và dây cung và góc nội tiếp cùng chắn cung $MA$).
Suy ra $\\triangle IMA \\sim \\triangle IBM$ (g.g), do đó:
$$\\frac{IM}{IB} = \\frac{IA}{IM} \\implies IM^2 = IA \\cdot IB$$

**Bước 2:** Chứng minh hoàn toàn tương tự trên đường tròn $(O_2)$: $\\triangle INA \\sim \\triangle IBN$ (g.g) $\\implies IN^2 = IA \\cdot IB$.

**Bước 3:** Từ đó $IM^2 = IN^2 \\implies IM = IN$ (vì $IM, IN > 0$). Lại có $I \\in MN$ (nằm giữa $M, N$ vì $(O_1), (O_2)$ cắt nhau tại $A, B$ nên đường nối $AB$ nằm giữa hai tiếp điểm $M, N$). Vậy $I$ là trung điểm của $MN$.`,
    },
    {
      id: 'hh10-bt2',
      title: 'Bài 2 (3 đường tròn đường kính đồng quy 3 dây chung)',
      source: 'Đề luyện thi Chuyên KHTN',
      statement: `Cho $\\triangle ABC$ nhọn ($AB < AC$) có các đường cao $AD, BE, CF$ cắt nhau tại $H$. Gọi $M$ là trung điểm $BC$. Đường tròn đường kính $AH$ cắt $(O)$ (ngoại tiếp $\\triangle ABC$) tại $K$ ($K \\neq A$) và cắt đường tròn đường kính $BC$ tại $E, F$. Chứng minh ba đường thẳng $AK, EF, BC$ đồng quy.`,
      hints: [
        'Nhận diện $3$ đường tròn cắt nhau từng đôi một: $(O)$, đường tròn $(I)$ đường kính $AH$ và đường tròn $(M)$ đường kính $BC$.',
        'Áp dụng bổ đề 3 dây chung đồng quy cho 3 đường tròn $(O)$, $(I)$, $(M)$ (chứng minh lại bằng Pythagore nếu cần trong bài thi).',
      ],
      solution: `**Bước 1 (Xác định 3 đường tròn và 3 dây chung):**
- $(O)$ là đường tròn ngoại tiếp $\\triangle ABC$.
- $(I)$ là đường tròn đường kính $AH$ (tâm $I$ là trung điểm $AH$): đi qua $E, F$ vì $\\widehat{AEH} = \\widehat{AFH} = 90^\\circ$.
- $(M)$ là đường tròn đường kính $BC$ (tâm $M$ là trung điểm $BC$): đi qua $E, F$ vì $\\widehat{BEC} = \\widehat{BFC} = 90^\\circ$.

**Bước 2 (Tìm 3 dây chung đôi một):**
- $(O)$ và $(I)$ cắt nhau tại $A, K \\implies$ dây chung là $AK$.
- $(I)$ và $(M)$ cắt nhau tại $E, F \\implies$ dây chung là $EF$.
- $(O)$ và $(M)$ cắt nhau tại $B, C \\implies$ dây chung là $BC$.

**Bước 3 (Kết luận):**
Vì $O, I, M$ không thẳng hàng (do $IM$ không đi qua $O$ khi $AB < AC$), theo bổ đề 3 dây chung đồng quy (đã chứng minh bằng Pythagore ở Ví dụ 2), ba dây chung $AK, EF, BC$ đồng quy tại một điểm.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Hai đường tròn & Trục đẳng phương', level: 0, x: 310, y: 20 },
      { id: 'n1', label: 'Cắt nhau tại A, B', level: 1, x: 80, y: 140 },
      { id: 'n2', label: 'Tiếp xúc tại T', level: 1, x: 320, y: 140 },
      { id: 'n3', label: '3 dây chung đồng quy', level: 1, x: 560, y: 140 },
      { id: 'n1-1', label: 'OO₁ ⊥ AB tại trung điểm; truyền góc qua AB', level: 2, x: 20, y: 260 },
      { id: 'n2-1', label: 'Kẻ tiếp tuyến chung tại T ⊥ O₁O₂', level: 2, x: 300, y: 260 },
      { id: 'n3-1', label: 'Chứng minh bằng Pythagore & hạ ⊥ O₁O₃', level: 2, x: 560, y: 260 },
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
