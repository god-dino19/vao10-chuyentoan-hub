export default {
  id: 'van-7',
  title: 'Bộ khung Mở bài – Kết bài đa năng lắp ghép [...] (Thơ, Truyện & NLXH)',
  part: 3,
  subject: 'Ngữ văn 2018',
  level: 'Nền tảng',
  examWeight: '6.0 điểm (Phần II Viết — Đoạn 200 chữ & Bài NLXH)',
  estimatedTime: '10 phút',
  isPlaceholder: false,
  callouts: [
    {
      type: 'intuition',
      title: 'Tư duy cốt lõi: Khởi động phòng thi không tốn 10 phút "cắn bút"',
      content: `Khi gặp ngữ liệu hoàn toàn mới trong phòng thi, trở ngại lớn nhất ở những phút đầu thường không phải thiếu ý mà là **tốn thời gian tìm câu mở đầu**.
Bộ khung lắp ghép dưới đây được thiết kế theo nguyên tắc **vào thẳng đối tượng, không rào đón vòng vo, không dùng cụm từ sáo mòn**, giúp bạn chỉ cần điền thông tin vào các ô \`[...]\` để viết trôi chảy ngay lập tức và giữ trọn dung lượng quý giá cho phần phân tích.`,
    },
    {
      type: 'warning',
      title: '3 nguyên tắc sử dụng khung lắp ghép không bị lộ "văn mẫu"',
      content: `1. **Điền đúng sắc thái riêng của văn bản:** Đừng điền chung chung — hãy nhìn xem giọng thơ là *mộc mạc*, *trầm lắng*, *hồn hậu* hay *thiết tha*; tình huống truyện là cảnh cụ thể nào.
2. **Giữ đúng dung lượng khung:** Mở đoạn 200 chữ chỉ **1 câu (25–35 chữ)**, Kết đoạn chỉ **1 câu (25–35 chữ)**. Mở bài NLXH chỉ **2–3 câu (45–65 chữ)**, Kết bài **2–3 câu (45–60 chữ)**.
3. **Kết bài NLXH phải có hành động đo lường được:** Không hô khẩu hiệu chung chung *"chúng ta cần nâng cao nhận thức"* — hãy chốt bằng 1 việc cụ thể học sinh làm được ngay tối nay.`,
    },
  ],
  templateBuilder: {
    title: 'Khung Mở bài – Kết bài Lắp ghép [...] (Chọn dạng đề & Copy 1 chạm)',
    subtitle:
      'Các ô [...] được làm nổi bật màu hổ phách. Bấm Copy khung mẫu để dán ra tập điền thử với bất kỳ đề ngoài SGK nào.',
    templates: [
      {
        id: 'tpl-tho',
        label: 'Mẫu 1: Đoạn NLVH 200 chữ (Thơ)',
        openTitle: 'Công thức Mở đoạn Thơ',
        openMeta: '1 câu, khoảng 25–35 chữ',
        openTemplate:
          'Bằng giọng thơ [đặc trưng giọng điệu: mộc mạc / trầm lắng / thiết tha] và cách chọn hình ảnh [đặc điểm hình ảnh: gần gũi từ sinh hoạt thường nhật / giàu sức gợi], [Tên tác giả] trong [đoạn thơ / bài thơ "Tên tác phẩm"] đã khắc họa sâu sắc [vấn đề nghị luận: vẻ đẹp của... / nỗi niềm của nhân vật trữ tình về...].',
        closeTitle: 'Công thức Kết đoạn Thơ',
        closeMeta: '1 câu, khoảng 25–35 chữ',
        closeTemplate:
          'Khép lại [đoạn thơ / bài thơ], sự kết hợp chặt chẽ giữa thể thơ [tên thể thơ] cùng [1–2 biện pháp nghệ thuật nổi bật] không chỉ giúp [Tên tác giả] thể hiện trọn vẹn [cảm xúc / chủ đề cốt lõi] mà còn nhắc người đọc biết [thông điệp cụ thể, gần gũi].',
        application: {
          title:
            'Ứng dụng vào đề Sở GD&ĐT Hà Nội 2026 — Bài thơ "Trăng trong rừng và những đứa trẻ" (Thanh Thảo)',
          openSample:
            'Bằng giọng thơ hồn hậu và cách chọn hình ảnh giản dị từ không gian núi rừng, Thanh Thảo trong bài thơ "Trăng trong rừng và những đứa trẻ" đã khắc họa sâu sắc vẻ đẹp ngây thơ cùng khát vọng khám phá thế giới rộng lớn của trẻ em vùng cao.',
          closeSample:
            'Khép lại bài thơ, sự kết hợp chặt chẽ giữa thể thơ tự do cùng nghệ thuật nhân hóa và câu hỏi tu từ không chỉ giúp Thanh Thảo thể hiện trọn vẹn tình yêu thương dành cho tuổi thơ thiệt thòi mà còn nhắc người đọc biết trân trọng những khát khao hồn nhiên, trong sáng của con người.',
        },
      },
      {
        id: 'tpl-truyen',
        label: 'Mẫu 2: Đoạn NLVH 200 chữ (Truyện)',
        openTitle: 'Công thức Mở đoạn Truyện',
        openMeta: '1 câu, khoảng 25–35 chữ',
        openTemplate:
          'Không cần những biến cố kịch tính, [Tên tác giả] trong đoạn trích [Tên tác phẩm] đã chọn [tình huống truyện / chi tiết trung tâm / hoàn cảnh cụ thể] làm điểm tựa để làm nổi bật [vấn đề nghị luận: vẻ đẹp phẩm chất / diễn biến tâm lý của nhân vật...].',
        closeTitle: 'Công thức Kết đoạn Truyện',
        closeMeta: '1 câu, khoảng 25–35 chữ',
        closeTemplate:
          'Với lối kể chuyện [ngôi kể thứ nhất chân thực / ngôi kể thứ ba khách quan] và nghệ thuật khắc họa nhân vật tinh tế qua [hành động / chi tiết / nội tâm], [Tên tác giả] đã để lại một thông điệp nhân sinh thấm thía về [giá trị cốt lõi của truyện].',
        application: {
          title: 'Ứng dụng vào đoạn trích truyện ngắn "Bát phở" (Phong Điệp)',
          openSample:
            'Không cần những biến cố kịch tính, Phong Điệp trong đoạn trích "Bát phở" đã chọn tình huống hai người cha đưa con lên Hà Nội thi đại học nhưng chỉ gọi hai bát phở làm điểm tựa để làm nổi bật sự hy sinh lặng lẽ và tình phụ tử sâu nặng.',
          closeSample:
            'Với lối kể chuyện ngôi thứ nhất tiết chế và nghệ thuật khắc họa nhân vật tinh tế qua những cử chỉ đời thường, Phong Điệp đã để lại một thông điệp nhân sinh thấm thía về món nợ ân tình mà mỗi đứa con mang theo suốt đời trước sự chắt chiu của cha mẹ.',
        },
      },
      {
        id: 'tpl-nlxh',
        label: 'Mẫu 3: Bài văn Nghị luận Xã hội',
        openTitle: 'Công thức Mở bài NLXH',
        openMeta: '2–3 câu, khoảng 45–65 chữ',
        openTemplate:
          '[Câu 1 – Quan sát chân thật hoặc nghịch lý gần gũi với người trẻ: Đời sống học đường hôm nay tồn tại một nghịch lý dễ thấy: ... / Có một hiện tượng quen thuộc quanh chúng ta: ...]. Thực trạng ấy đặt ra câu hỏi không thể né tránh về [tên vấn đề nghị luận]. Theo tôi, [khẳng định dứt khoát vai trò của phẩm chất / tính cấp thiết của việc tìm giải pháp cho vấn đề].',
        closeTitle: 'Công thức Kết bài NLXH',
        closeMeta: '2–3 câu, khoảng 45–60 chữ',
        closeTemplate:
          'Tóm lại, [vấn đề nghị luận] không phải là khẩu hiệu lớn lao trên trang giấy mà bắt đầu từ những lựa chọn cụ thể mỗi ngày. Với riêng tôi, thay đổi sẽ khởi đầu ngay từ [1 hành động cụ thể, đo lường được: việc đặt điện thoại sang một bên 30 phút mỗi tối để đọc sách / việc chủ động trò chuyện cùng bố mẹ trong bữa cơm tối...]. Chỉ khi tự mình bước qua thói quen cũ bằng kỷ luật nhỏ mỗi ngày, người trẻ mới thực sự tạo ra giá trị bền vững cho bản thân và cộng đồng.',
        application: {
          title:
            'Ứng dụng vào định hướng đề Sở GD&ĐT Hà Nội 2026 — Giải pháp khắc phục sự mất kết nối của người trẻ',
          openSample:
            'Đời sống học đường hôm nay tồn tại một nghịch lý dễ thấy: nhiều bạn trẻ có hàng nghìn "bạn bè" trên mạng xã hội nhưng lại lúng túng khi bắt chuyện với người ngồi cạnh, thậm chí lặng lẽ bên chính mâm cơm gia đình. Thực trạng ấy đặt ra câu hỏi không thể né tránh về sự mất kết nối của người trẻ với đời sống thực. Theo tôi, tìm kiếm những giải pháp thiết thực để khôi phục các mối quan hệ chân thành là việc mỗi bạn trẻ cần bắt tay làm ngay từ hôm nay.',
          closeSample:
            'Tóm lại, xây dựng kết nối có ý nghĩa không phải là khẩu hiệu lớn lao mà bắt đầu từ những lựa chọn cụ thể mỗi ngày. Với riêng tôi, thay đổi sẽ khởi đầu từ việc cất điện thoại khỏi bàn ăn và chủ động hỏi thăm bạn bè trực tiếp thay vì chỉ thả biểu tượng cảm xúc qua màn hình. Chỉ khi biết hiện diện trọn vẹn trong từng cuộc gặp gỡ đời thực, người trẻ mới không tự biến mình thành những ốc đảo cô đơn giữa thời đại siêu kết nối.',
        },
      },
    ],
  },
  examples: [
    {
      id: 'van7-ex1',
      title: 'Luyện tập lắp ghép nhanh trong 2 phút',
      statement: `Dùng **Mẫu 1 (Thơ)** và **Mẫu 3 (NLXH)** để lắp ghép Mở – Kết cho 2 đề sau:
1. Phân tích nỗi nhớ nhà của người con xa quê trong bài thơ tự do *"Khói bếp chiều ba mươi"* (Nguyễn Trọng Hoàn).
2. Viết bài văn NLXH bàn về ý nghĩa của **tinh thần tự học** đối với học sinh lớp 9 trong thời đại AI.`,
      hint: `Với Thơ: giọng điệu "tha thiết, trầm lắng", hình ảnh "gần gũi từ gian bếp quê ngày Tết", BPTT "điệp ngữ và hình ảnh biểu tượng". Với NLXH: mở bằng nghịch lý "tra đáp án 3 giây nhưng nhanh quên" và chốt bằng hành động "tự nháp 20 phút trước khi mở công cụ tra cứu".`,
      solution: `**1. Đề Thơ ("Khói bếp chiều ba mươi" – Nguyễn Trọng Hoàn):**
- **Mở đoạn:** Bằng giọng thơ tha thiết, trầm lắng và cách chọn hình ảnh gần gũi từ gian bếp quê ngày cuối năm, Nguyễn Trọng Hoàn trong bài thơ *"Khói bếp chiều ba mươi"* đã khắc họa sâu sắc nỗi nhớ nhà da diết và tình thương mẹ canh cánh của người con xa quê.
- **Kết đoạn:** Khép lại bài thơ, sự kết hợp chặt chẽ giữa thể thơ tự do cùng nghệ thuật điệp ngữ và hình ảnh biểu tượng không chỉ giúp Nguyễn Trọng Hoàn thể hiện trọn vẹn nỗi lòng hướng về cội nguồn mà còn nhắc người đọc biết trân trọng những bữa cơm sum họp bên gia đình khi còn có thể.

**2. Đề NLXH (Tinh thần tự học thời đại AI):**
- **Mở bài:** Đời sống học đường hôm nay tồn tại một nghịch lý dễ thấy: chỉ cần ba giây gõ lệnh, công cụ AI có thể viết xong một bài tập hoàn chỉnh, nhưng nhiều học sinh lại lúng túng ngay khi rời màn hình bước vào phòng thi. Thực trạng ấy đặt ra câu hỏi không thể né tránh về tinh thần tự học của người trẻ. Theo tôi, giữ vững năng lực tự học là nền tảng cốt lõi quyết định bản lĩnh tư duy của mỗi học sinh trong kỷ nguyên số.
- **Kết bài:** Tóm lại, tinh thần tự học không phải là khẩu hiệu lớn lao trên trang giấy mà bắt đầu từ những lựa chọn cụ thể mỗi ngày. Với riêng tôi, thay đổi sẽ khởi đầu ngay từ nguyên tắc tự đọc kỹ đề và lập dàn ý nháp trong 20 phút trước khi mở bất kỳ công cụ tra cứu nào. Chỉ khi tự mình bước qua thói quen ỷ lại bằng kỷ luật nhỏ mỗi ngày, người trẻ mới thực sự làm chủ tri thức và công nghệ.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Bộ khung Mở – Kết lắp ghép [...]', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Mẫu 1: Đoạn Thơ 200 chữ', level: 1, x: 30, y: 140 },
      { id: 'n2', label: 'Mẫu 2: Đoạn Truyện 200 chữ', level: 1, x: 290, y: 140 },
      { id: 'n3', label: 'Mẫu 3: Bài văn NLXH', level: 1, x: 560, y: 140 },
      { id: 'n1-1', label: 'Giọng thơ + Hình ảnh + Vấn đề', level: 2, x: 10, y: 260 },
      { id: 'n2-1', label: 'Tình huống / Chi tiết + Nhân vật', level: 2, x: 270, y: 260 },
      { id: 'n3-1', label: 'Nghịch lý thực tế → Lập trường', level: 2, x: 530, y: 260 },
      { id: 'n3-2', label: 'Kết = 1 hành động đo lường được', level: 2, x: 530, y: 330 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'root', target: 'n3' },
      { id: 'e4', source: 'n1', target: 'n1-1' },
      { id: 'e5', source: 'n2', target: 'n2-1' },
      { id: 'e6', source: 'n3', target: 'n3-1' },
      { id: 'e7', source: 'n3', target: 'n3-2' },
    ],
  },
};
