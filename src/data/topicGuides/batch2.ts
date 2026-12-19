import type { TopicEasyGuide } from './types';

export const TOPIC_GUIDES_BATCH_2: Record<string, TopicEasyGuide> = {
  'van-1': {
    topicId: 'van-1',
    targetTrack: 'both',
    intuition15s:
      'Đề Ngữ văn 2018 không còn "học tủ tác phẩm trong SGK" nữa mà chấm theo năng lực xử lý một văn bản hoàn toàn mới: Phần Đọc hiểu ($4{,}0$đ) chấm theo từng gạch đầu dòng từ khóa như chấm toán, còn Phần Viết ($6{,}0$đ) chấm chặt kết cấu Mở–Thân–Kết, bằng chứng trực tiếp trong đề và bỏ sạch kiểu viết sáo rỗng, hoa mỹ suông.',
    whyFormulaWorks:
      'Giám khảo chấm hàng trăm bài thi theo bảng điểm chi tiết từng $0{,}25$đ một ý. Bài viết ngắn gọn, gọi đúng tên thể loại/biện pháp, trích đúng từ khóa trong ngữ liệu và nêu rõ 2 tầng nội dung + nghệ thuật luôn đạt điểm cao hơn bài viết dài lan man nhưng thiếu ý barem.',
    triggers: [
      'Đề Sở HN: Đọc hiểu $4{,}0$đ (5 câu nhỏ) + Đoạn NLVH $200$ chữ ($2{,}0$đ) + Bài văn NLXH ($4{,}0$đ).',
      'Đề Ngữ văn điều kiện KHTN: Thường kết hợp câu trắc nghiệm Tiếng Việt + Đọc hiểu ngắn + Đoạn NLVH + Bài NLXH sâu về tư duy.',
      'Thấy câu viết bị dài mà không trích dẫn chữ nào từ đề → cảnh báo ngay lỗi "nói suông / sáo rỗng".',
    ],
    preconditions: [
      'Đọc ĐỀ CÂU HỎI trước khi đọc ngữ liệu để biết mình cần gạch chân chi tiết nào ngay lần đọc đầu tiên.',
      'Kiểm tra yêu cầu hình thức của Phần II: "Đoạn văn khoảng $200$ chữ" (tuyệt đối KHÔNG xuống dòng) hay "Bài văn" (bắt buộc tách đoạn Mở–Thân–Kết).',
    ],
    falseTriggers: [
      {
        cue: 'Mở bài bằng câu khuôn mẫu "Từ xưa đến nay, văn học luôn là tấm gương phản chiếu tâm hồn con người..."',
        whyTrap: 'Mất thời gian, gây nhàm chán và không vào thẳng trọng tâm yêu cầu đề.',
        doInstead: 'Mở trực tiếp từ tác giả, tác phẩm/ngữ liệu và vấn đề nghị luận trong đúng $2$ câu ngắn gọn.',
      },
      {
        cue: 'Viết Phần Đọc hiểu thành cả trang văn dài không phân ý',
        whyTrap: 'Giám khảo khó nhặt ý chấm điểm; dễ tốn $50$ phút khiến thiếu giờ viết bài NLXH $4{,}0$đ.',
        doInstead: 'Trả lời Phần Đọc hiểu bằng các gạch đầu dòng rõ ràng, ngắn gọn, trúng từ khóa trong $25-30$ phút.',
      },
    ],
    keyLemmas: [
      'Sở HN (120 phút): Đọc hiểu 4{,}0đ (28p) + Đoạn 200 chữ 2{,}0đ (25p) + Bài NLXH 4{,}0đ (60p) + Rà soát (7p)',
      'Nguyên tắc 3 KHÔNG: Không chép lại ngữ liệu dài — Không bịa dẫn chứng — Không bỏ sót câu hỏi phụ',
    ],
    workedExample: {
      title: 'Sửa câu văn sáo rỗng thành câu ăn trọn barem 2018',
      problem:
        'Chuyển câu nhận xét mơ hồ: "Tác giả đã miêu tả hình ảnh người mẹ thật hay, thật cảm động khiến người đọc vô cùng xúc động" thành câu phân tích đạt điểm barem cho hai câu thơ: "Lưng mẹ còng rồi / Cau thì vẫn thẳng".',
      steps: [
        {
          expr: 'Bước 1 (Gọi tên tín hiệu nghệ thuật): Phép tương phản "lưng mẹ còng" ≤ftrightarrow "cau vẫn thẳng"',
          why: 'Barem yêu cầu chỉ đích danh từ ngữ và biện pháp nghệ thuật trong ngữ liệu thay vì khen chung chung "thật hay".',
        },
        {
          expr: 'Bước 2 (Phân tích nghĩa đen → nghĩa biểu tượng): Sự đối lập giữa thời gian bào mòn dáng mẹ với sức sống thẳng đứng của cây cau',
          why: 'Gắn trực tiếp chi tiết nghệ thuật với hình ảnh đời thực để làm nổi bật sự già nua, tảo tần của mẹ.',
        },
        {
          expr: 'Bước 3 (Chốt cảm xúc & thông điệp): Bộc lộ nỗi xót xa, lòng biết ơn thầm lặng của người con trước sự hi sinh cả đời của mẹ',
          why: 'Chốt đúng mạch cảm xúc của chủ thể trữ tình, tránh lặp từ "cảm động – xúc động".',
        },
      ],
      finalCheck:
        'Câu sau chỉnh sửa dài chỉ 2 dòng nhưng đủ cả 3 lớp điểm: tên biện pháp + trích dẫn chuẩn + ý nghĩa biểu tượng/cảm xúc.',
    },
    rubricTraps: [
      'Sa vào kể lại nội dung truyện hoặc diễn xuôi lại câu thơ mà không phân tích nghệ thuật (-0,5đ đến -1,0đ).',
      'Tách đoạn trong bài yêu cầu viết ĐOẠN VĂN $200$ chữ (mất ngay $0{,}25$đ–$0{,}5$đ hình thức).',
      'Phân bổ sai thời gian, viết quá dài phần Đọc hiểu làm bài NLXH $4{,}0$đ bị cụt Kết bài.',
    ],
    examScaling: {
      soHaNoi:
        'Nắm chắc cấu trúc $4 - 2 - 4$ và tư duy gạch ý theo barem giúp học sinh khối Toán vẫn dễ dàng cán mốc $8{,}0 - 8{,}75$đ Văn Sở HN.',
      chuyenKhtn:
        'Văn KHTN chấm rất chuộng lập luận sắc bén, mạch lạc, không vòng vo — rất hợp với tư duy logic của học sinh chuyên Toán.',
    },
    practiceHints: [
      {
        problem:
          'Lập bảng phân bổ thời gian chuẩn $120$ phút cho đề thi Ngữ văn Sở HN gồm $5$ câu Đọc hiểu ($4$đ), $1$ đoạn NLVH ($2$đ), $1$ bài NLXH ($4$đ).',
        hint1: 'Mỗi $1{,}0$ điểm tương ứng khoảng $11 - 12$ phút, nhưng Đọc hiểu làm nhanh hơn để nhường thời gian cho Bài NLXH.',
        hint2: 'Bắt buộc chừa ít nhất $5 - 7$ phút cuối kiểm tra chính tả, số dòng đoạn $200$ chữ và câu kết bài.',
        solution:
          'Khung chuẩn: $3$ phút đọc đề & gạch từ khóa; $25$ phút hoàn thành $5$ câu Đọc hiểu; $25$ phút viết đoạn NLVH $200$ chữ (khoảng $20$ dòng); $60$ phút lập dàn ý và viết bài NLXH ($1{,}5 - 2$ trang giấy thi); $7$ phút đọc soát lỗi chính tả và đánh số câu.',
        level: 'Sở HN',
      },
    ],
  },

  'van-2': {
    topicId: 'van-2',
    targetTrack: 'both',
    intuition15s:
      'Gặp một bài thơ lạ ngoài SGK, đừng hoảng! Hãy làm đúng 3 việc trong 30 giây như kiểm tra tọa độ: (1) Đếm số chữ từng dòng để chốt thể thơ (lục bát, song thất lục bát, 5 chữ, 7 chữ, 8 chữ hay tự do); (2) Soi cách gieo vần và nhịp ngắt để nghe nhạc điệu; (3) Tìm xem nhân vật trữ tình đang "đi từ cảm xúc nào đến cảm xúc nào".',
    whyFormulaWorks:
      'Thơ khác văn xuôi ở chỗ cảm xúc được nén vào âm thanh (vần, nhịp, thanh điệu) và hình ảnh cô đọng. Gọi đúng thể thơ, chỉ đúng vần/nhịp và lần theo mạch cảm xúc theo từng khổ là cách bám sát nhất vào đáp án Đọc hiểu Thơ GDPT 2018.',
    triggers: [
      'Đề hỏi "Xác định thể thơ của đoạn trích" → đếm số tiếng ở TẤT CẢ các dòng (chỉ cần 1–2 dòng lệch chữ dài ngắn xen kẽ bất quy tắc là Thơ tự do!).',
      'Đề hỏi "Chỉ ra cách gieo vần và ngắt nhịp" → gạch chân chữ cuối câu (vần chân) hoặc chữ giữa câu (vần lưng), đọc khẽ để tách nhịp chẵn/lẻ (2/3, 3/2, 4/3...).',
      'Đề hỏi "Nêu mạch cảm xúc hoặc cảm hứng chủ đạo" → tóm tắt cảm xúc từng khổ theo mũi tên: Khổ 1 (bối cảnh/hoài niệm) $\\rightarrow$ Khổ 2 (xúc động/suy tư) $\\rightarrow$ Khổ cuối (khát vọng/lời nhắn).',
    ],
    preconditions: [
      'Bắt buộc đếm số tiếng của ĐỦ mọi dòng thơ trước khi kết luận thể thơ, tránh nhìn 2 dòng đầu tưởng thơ 5 chữ mà dòng 5 có 7 chữ!',
      'Phân biệt rõ "Nhân vật trữ tình" (người bộc lộ cảm xúc: xưng "tôi", "con", "anh" hoặc ẩn danh) với "Đối tượng trữ tình" (người/vật được nhắc tới).',
    ],
    falseTriggers: [
      {
        cue: 'Thấy bài thơ có $4$ dòng mỗi khổ đều $7$ chữ rồi vội gọi là "Thất ngôn tứ tuyệt Đường luật"',
        whyTrap: 'Thơ Đường luật đòi hỏi chặt chẽ niêm, luật bằng trắc, vần độc vận; đa số thơ hiện đại 4 dòng 7 chữ chỉ gọi là "Thơ bảy chữ"!',
        doInstead: 'Nếu là thơ hiện đại nhiều khổ 7 chữ, gọi chính xác là "Thể thơ bảy chữ" để ăn trọn điểm.',
      },
      {
        cue: 'Ghi nhầm "Lục bát" khi 2 dòng đầu có $7$ tiếng, 2 dòng sau mới là $6 - 8$',
        whyTrap: 'Đó là thể **Song thất lục bát** (7–7–6–8), khác hẳn Lục bát (6–8)!',
        doInstead: 'Kiểm tra chu kỳ $4$ dòng: nếu lặp $7-7-6-8$ thì ghi chính xác là Song thất lục bát.',
      },
    ],
    keyLemmas: [
      '5 thể thơ cốt lõi: Lục bát (6-8) | Song thất lục bát (7-7-6-8) | 5/7/8 chữ | Đường luật | Tự do',
      'Tác dụng vần & nhịp: Tạo nhạc điệu (êm ái / dồn dập / sâu lắng) + nhấn mạnh hình ảnh trung tâm',
    ],
    workedExample: {
      title: 'Đọc hiểu nhanh 4 dòng thơ ngoài SGK (Thể thơ – Nhịp – Mạch cảm xúc)',
      problem:
        'Cho khổ thơ: "Mùa xuân người cầm súng / Lộc giắt đầy trên lưng / Mùa xuân người ra đồng / Lộc trải dài nương mạ" (Thanh Hải). Xác định thể thơ, cách ngắt nhịp chủ yếu và ý nghĩa từ "lộc" lặp lại ở đầu dòng 2 và 4.',
      steps: [
        {
          expr: 'Đếm tiếng: 5 - 5 - 5 - 5 → Thể thơ: Năm chữ (ngũ ngôn hiện đại)',
          why: 'Cả 4 dòng đều có đúng 5 tiếng và nằm trong mạch thơ hiện đại nhiều khổ nên gọi chuẩn là thể thơ năm chữ.',
        },
        {
          expr: 'Ngắt nhịp chủ yếu: 2/3 ("Mùa xuân / người cầm súng", "Mùa xuân / người ra đồng")',
          why: 'Đọc lên thấy cụm "Mùa xuân" tách rõ làm nền thời gian, còn 3 tiếng sau nêu hình ảnh con người lao động và chiến đấu.',
        },
        {
          expr: 'Phân tích từ "lộc": Nghĩa gốc (chồi non mùa xuân) + Nghĩa chuyển (sức sống, niềm tin, thành quả theo bước chân người lính & người nông dân)',
          why: 'Nêu đủ hai tầng nghĩa đen và nghĩa biểu tượng kết hợp điệp ngữ đầu dòng tạo cấu trúc song hành vững chãi.',
        },
      ],
      finalCheck:
        'Đủ 3 yêu cầu câu hỏi, mỗi ý tách gạch đầu dòng rõ ràng, ngắn gọn dưới 8 dòng giấy thi.',
    },
    rubricTraps: [
      'Gọi sai thể thơ (mất thẳng $0{,}5$đ câu nhận biết dễ nhất đề!).',
      'Trả lời cảm hứng chủ đạo quá chung chung như "ca ngợi cuộc sống" mà không gắn với hình tượng cụ thể trong bài thơ.',
      'Nhầm vần chân (chữ cuối dòng) với vần lưng (chữ ở giữa dòng như chữ thứ 6 câu bát trong thơ lục bát).',
    ],
    examScaling: {
      soHaNoi:
        'Khoảng $50\\%$ đề thi thử Sở HN chọn ngữ liệu Thơ ngoài SGK cho Phần Đọc hiểu ($4{,}0$đ) và Đoạn $200$ chữ ($2{,}0$đ).',
      chuyenKhtn:
        'Thường hỏi sâu hơn về sự vận động của mạch cảm xúc và tác dụng của cấu trúc đối lập/tương phản giữa hai khổ thơ.',
    },
    practiceHints: [
      {
        problem:
          'Nếu một bài thơ có 3 khổ, khổ 1 gồm các dòng $6 - 8 - 6 - 8$, nhưng khổ 2 có dòng $5$ chữ và $9$ chữ, ta kết luận thể thơ nào?',
        hint1: 'Kiểm tra tính đồng nhất về số tiếng trên TOÀN BỘ văn bản trích dẫn.',
        hint2: 'Chỉ khi toàn văn bản tuân theo quy luật $6-8$ mới là Lục bát.',
        solution:
          'Kết luận là **Thơ tự do** (vì số tiếng trong các dòng không tuân theo quy luật cố định của thể thơ cách luật nào xuyên suốt bài).',
        level: 'Sở HN',
      },
    ],
  },

  'van-3': {
    topicId: 'van-3',
    targetTrack: 'both',
    intuition15s:
      'Đọc một truyện ngắn ngoài SGK giống như xem một bộ phim quay chậm: bạn chỉ cần soi 4 ống kính là giải mã được toàn bộ câu chuyện — (1) Ai đang cầm máy quay kể chuyện (ngôi thứ nhất "tôi" hay ngôi thứ ba giấu mặt)? (2) Câu chuyện bùng nổ ở tình huống éo le nào? (3) Chi tiết nhỏ nào đắt giá nhất khiến nhân vật bộc lộ bản chất? (4) Tác giả gửi thông điệp nhân sinh gì?',
    whyFormulaWorks:
      'Trong truyện ngắn hiện đại, tính cách nhân vật không được tác giả giảng đạo trực tiếp mà hiện lên qua lời nói, hành động, diễn biến tâm lý trước một tình huống thử thách. Gọi đúng ngôi kể, điểm nhìn và bám vào chi tiết nghệ thuật đắt giá là chìa khóa ăn điểm tuyệt đối Phần Đọc hiểu Truyện.',
    triggers: [
      'Đề hỏi "Xác định ngôi kể và tác dụng" → xem người kể có xưng "tôi/em/con" không (Ngôi thứ nhất: chân thực, dễ bộc lộ nội tâm) hay gọi tên nhân vật "hắn/ông/chị" (Ngôi thứ ba: khách quan, bao quát nhiều nhân vật).',
      'Đề hỏi "Chi tiết X có ý nghĩa gì?" → trả lời theo 2 mũi nhọn: (a) Làm rõ phẩm chất/tâm trạng nhân vật + (b) Thúc đẩy cốt truyện và gửi gắm chủ đề tư tưởng.',
      'Đề hỏi "Nhận xét tính cách nhân vật" → gom $2 - 3$ tính từ sắc nét kèm dẫn chứng hành động/lời thoại cụ thể ngay trong đoạn trích.',
    ],
    preconditions: [
      'Phân biệt rạch ròi NGÔI KỂ (ngôi thứ nhất hay ngôi thứ ba) với ĐIỂM NHÌN (kể theo cảm nhận, suy nghĩ của nhân vật nào — ví dụ ngôi thứ ba nhưng đặt điểm nhìn bên trong nhân vật người cha).',
      'Trích dẫn lời thoại hoặc hành động nhân vật phải đặt trong dấu ngoặc kép và ngắn gọn (chỉ lấy cụm từ khóa).',
    ],
    falseTriggers: [
      {
        cue: 'Thấy trong đoạn hội thoại nhân vật có xưng "tôi" rồi vội kết luận truyện kể theo ngôi thứ nhất',
        whyTrap: 'Lời thoại trong ngoặc kép là lời nhân vật nói với nhau, KHÔNG phải lời người kể chuyện!',
        doInstead: 'Chỉ nhìn vào lời DẪN CHUYỆN nằm ngoài dấu ngoặc kép/gạch đầu dòng để xác định ngôi kể.',
      },
    ],
    keyLemmas: [
      'Ngôi 1 ("tôi"): Tăng độ chân thực, trực tiếp giãi bày cảm xúc | Ngôi 3: Khách quan, linh hoạt không gian – thời gian',
      'Ý nghĩa chi tiết đắt giá = Khắc họa nhân vật + Tạo nút thắt/mở cốt truyện + Khơi gợi chủ đề nhân văn',
    ],
    workedExample: {
      title: 'Phân tích nhanh Ngôi kể & Chi tiết nghệ thuật trong truyện ngắn',
      problem:
        'Trong một truyện ngắn kể theo ngôi thứ ba, người cha nghèo cất kỹ chiếc đồng hồ cũ hỏng đã ngừng chạy suốt 10 năm nhưng mỗi tối vẫn lau sạch rồi đặt cạnh ảnh người vợ quá cố. Xác định ngôi kể và nêu ý nghĩa chi tiết "chiếc đồng hồ ngừng chạy vẫn được lau sạch mỗi tối".',
      steps: [
        {
          expr: 'Ngôi kể: Ngôi thứ ba (người kể chuyện giấu mặt, gọi nhân vật là "người cha")',
          why: 'Dựa vào lời dẫn chuyện khách quan không xưng "tôi" để xác định đúng ngôi kể.',
        },
        {
          expr: 'Tầng nghĩa 1 (Tâm lý & phẩm chất nhân vật): Thể hiện tình yêu thủy chung, nỗi nhớ khôn nguôi và sự trân trọng kỷ vật gia đình của người cha',
          why: 'Gắn hành động lặp lại "mỗi tối vẫn lau sạch" với thế giới nội tâm lặng lẽ của nhân vật.',
        },
        {
          expr: 'Tầng nghĩa 2 (Nghệ thuật & chủ đề): Tạo điểm nhấn giàu sức gợi (thời gian trên đồng hồ ngừng lại như ký ức vẹn nguyên), gợi lòng trắc ẩn và bài học trân quý tình thân',
          why: 'Nâng cấp từ nghĩa tả thực lên giá trị biểu tượng và thông điệp nhân văn để ăn trọn $1{,}0$đ câu thông hiểu.',
        },
      ],
      finalCheck:
        'Đáp án phân tách rõ 2 ý nhận biết & thông hiểu, không sa vào tóm tắt dài dòng.',
    },
    rubricTraps: [
      'Nhìn nhầm đại từ "tôi" trong lời thoại nhân vật thành ngôi kể thứ nhất (-0,5đ).',
      'Khi phân tích chi tiết chỉ kể lại sự việc mà không rút ra nét tính cách hay thông điệp tác giả.',
      'Dùng quá nhiều tính từ mơ hồ ("rất tốt bụng, rất đáng thương") mà không có dẫn chứng hành động cụ thể.',
    ],
    examScaling: {
      soHaNoi:
        'Truyện ngắn gia đình/tuổi học trò rất dễ xuất hiện ở Đọc hiểu và Đoạn $200$ chữ cảm nhận nhân vật hoặc chi tiết nghệ thuật.',
      chuyenKhtn:
        'Thường hỏi về tác dụng của sự dịch chuyển điểm nhìn trần thuật hoặc tính đa nghĩa của nhan đề/chi tiết kết thúc mở.',
    },
    practiceHints: [
      {
        problem:
          'Nếu câu chuyện mở đầu bằng: "Hắn bước chậm qua con hẻm vắng, lòng thầm nhủ: Tôi nhất định sẽ không bỏ cuộc", truyện sử dụng ngôi kể nào?',
        hint1: 'Tách riêng phần lời dẫn chuyện bên ngoài và phần độc thoại nội tâm trong ngoặc kép.',
        hint2: 'Lời dẫn chuyện gọi nhân vật là "Hắn" (không xưng "tôi").',
        solution:
          'Truyện sử dụng **ngôi kể thứ ba** (vì người kể chuyện giấu mình, gọi nhân vật là "hắn"); chữ "Tôi" chỉ nằm trong lời độc thoại nội tâm của nhân vật.',
        level: 'Sở HN',
      },
    ],
  },

  'van-4': {
    topicId: 'van-4',
    targetTrack: 'both',
    intuition15s:
      'Ba thể loại phi hư cấu trong chương trình mới rất dễ phân biệt bằng mục đích viết: **Kí** kể chuyện thật đậm chất trữ tình của tác giả; **Văn bản Nghị luận** dùng lý lẽ + bằng chứng để thuyết phục bạn tin một quan điểm; còn **Văn bản Thông tin** trình bày dữ liệu khách quan (thường kèm sa-pô, đề mục, biểu đồ, hình ảnh) để cung cấp kiến thức!',
    whyFormulaWorks:
      'Mỗi kiểu văn bản có bộ câu hỏi nhận biết riêng biệt: Văn bản Nghị luận xoay quanh Luận đề – Luận điểm – Lý lẽ – Bằng chứng; Văn bản Thông tin xoay quanh Cách trình bày thông tin (thời gian, nhân quả, so sánh, phân loại) và tác dụng của Phương tiện phi ngôn ngữ (bảng biểu, sơ đồ, hình ảnh).',
    triggers: [
      'Thấy văn bản có tiêu đề đậm, đoạn sa-pô (in nghiêng dưới tiêu đề), đề mục số 1–2–3, bảng số liệu/ảnh minh họa → nhận diện ngay **Văn bản thông tin đa phương thức**.',
      'Đề hỏi "Tác dụng của biểu đồ / số liệu / hình ảnh (phương tiện phi ngôn ngữ)" → trả lời bộ 3 ý chuẩn: trực quan sinh động + tăng độ tin cậy, chính xác + giúp người đọc dễ nắm bắt thông tin cốt lõi.',
      'Đề hỏi "Mối quan hệ giữa luận đề, luận điểm, lý lẽ, bằng chứng" → vẽ sơ đồ xương cá trong đầu: Luận đề là gốc, luận điểm là nhánh, lý lẽ + bằng chứng là lá chứng minh cho nhánh.',
    ],
    preconditions: [
      'Đọc kỹ cả phần nhan đề, sa-pô và chú thích nguồn cuối văn bản — rất nhiều câu hỏi nhận biết lấy đáp án trực tiếp từ đó!',
      'Phân biệt rõ "Bằng chứng khách quan" (số liệu, sự kiện lịch sử, nghiên cứu khoa học) với "Ý kiến chủ quan" (nhận định, đánh giá của người viết).',
    ],
    falseTriggers: [
      {
        cue: 'Gặp Văn bản Thông tin có đưa ra lời khuyên bảo vệ môi trường rồi gọi nhầm là Văn bản Nghị luận',
        whyTrap: 'Mục đích chính của VB Thông tin vẫn là cung cấp tri thức/quy trình/số liệu khách quan; phần khuyến nghị chỉ đi kèm ở cuối.',
        doInstead: 'Nhìn vào tỉ trọng dữ liệu khách quan, đề mục, sa-pô và phương tiện phi ngôn ngữ để phân biệt chính xác.',
      },
    ],
    keyLemmas: [
      'VB Nghị luận: Luận đề (vấn đề bao trùm) → Luận điểm → Lý lẽ + Bằng chứng',
      'VB Thông tin: Nhan đề + Sa-pô + Đề mục + Cách triển khai (nhân quả / thời gian / phân loại) + Phương tiện phi ngôn ngữ',
    ],
    workedExample: {
      title: 'Xử lý nhanh câu hỏi tác dụng Phương tiện phi ngôn ngữ & Lý lẽ',
      problem:
        'Một văn bản thông tin về rác thải nhựa có kèm biểu đồ cột so sánh lượng rác nhựa tái chế giữa các năm 2020–2025 và dẫn câu nói của chuyên gia môi trường. Nêu tác dụng của việc kết hợp biểu đồ số liệu với ý kiến chuyên gia trong văn bản.',
      steps: [
        {
          expr: 'Ý 1 (Tác dụng trực quan): Biểu đồ cột giúp người đọc hình dung trực quan, nhanh chóng xu hướng thay đổi lượng rác thải qua từng năm',
          why: 'Barem câu hỏi về phương tiện phi ngôn ngữ luôn có điểm cho từ khóa "trực quan, sinh động, dễ theo dõi".',
        },
        {
          expr: 'Ý 2 (Tính thuyết phục & khoa học): Số liệu cụ thể kết hợp nhận định chuyên gia làm tăng độ tin cậy, tính khách quan và sức thuyết phục cho thông tin',
          why: 'Nêu rõ giá trị xác thực của bằng chứng số liệu và nguồn chuyên môn.',
        },
        {
          expr: 'Ý 3 (Tác động nhận thức): Nhấn mạnh mức độ cấp bách của vấn đề rác thải nhựa, từ đó thúc đẩy ý thức hành động xanh của người đọc',
          why: 'Liên kết hình thức trình bày với mục đích giao tiếp cuối cùng của văn bản.',
        },
      ],
      finalCheck:
        'Cả 3 ý ngắn gọn, không trùng lặp, phủ trọn khung chấm $1{,}0$đ của Sở GD&ĐT Hà Nội.',
    },
    rubricTraps: [
      'Chép nguyên cả đoạn văn dài khi đề chỉ yêu cầu "chỉ ra một bằng chứng" hoặc "xác định luận đề".',
      'Nhầm luận đề (vấn đề trung tâm của cả bài, thường viết gọn thành 1 cụm danh từ) với luận điểm (ý triển khai ở một đoạn).',
      'Bỏ sót phần chú thích nguồn ở cuối văn bản khi tìm thông tin xuất xứ.',
    ],
    examScaling: {
      soHaNoi:
        'GDPT 2018 mở rộng mạnh sang Văn bản Nghị luận và Văn bản Thông tin (giới thiệu di tích, khoa học, công nghệ) — nắm bộ từ khóa chuẩn là ăn trọn $4{,}0$đ Đọc hiểu.',
      chuyenKhtn:
        'Thường dùng văn bản nghị luận xã hội/văn học để kiểm tra khả năng phát hiện thao tác lập luận và đánh giá tính thuyết phục của lý lẽ.',
    },
    practiceHints: [
      {
        problem:
          'Phân biệt nhanh: "Mỗi năm Việt Nam thải ra khoảng 1,8 triệu tấn rác thải nhựa" và "Hành động giảm túi nilon là trách nhiệm đạo đức của thế hệ trẻ" — câu nào là thông tin khách quan, câu nào là ý kiến chủ quan?',
        hint1: 'Thông tin khách quan có thể kiểm chứng bằng đo đếm/số liệu thực tế.',
        hint2: 'Ý kiến chủ quan chứa đánh giá, quan điểm, giá trị đạo đức của người nói.',
        solution:
          'Câu 1 là **thông tin khách quan** (dữ liệu định lượng $1{,}8$ triệu tấn có thể kiểm chứng). Câu 2 là **ý kiến chủ quan** (quan điểm đánh giá của người viết về trách nhiệm đạo đức).',
        level: 'Sở HN',
      },
    ],
  },

  'van-15': {
    topicId: 'van-15',
    targetTrack: 'both',
    intuition15s:
      'Kí, Tản văn và Tùy bút ngoài SGK là "mỏ vàng cảm xúc" rất được đề mới ưa chuộng: điểm đặc trưng nhất là **cái "tôi" trữ tình** của tác giả hiện ra trực tiếp, vừa ghi chép cảnh vật/con người có thật (tính xác thực), vừa liên tưởng bay bổng đầy chất thơ (tính trữ tình).',
    whyFormulaWorks:
      'Khác truyện ngắn (xoay quanh cốt truyện và xung đột nhân vật), Tản văn và Tùy bút xoay quanh dòng cảm xúc – suy ngẫm của cái "tôi" tác giả trước một món ăn, một mùa Hà Nội hay một ký ức quê hương. Bám đúng 2 trục "Chất thực + Chất trữ tình của cái tôi" giúp đoạn văn $200$ chữ sâu sắc ngay lập tức.',
    triggers: [
      'Thấy văn bản kể chuyện một buổi sáng mùa thu, một gánh cốm, một con phố cũ với giọng văn giàu hình ảnh, giàu liên tưởng và xưng "tôi" → nhận diện ngay **Tản văn / Tùy bút**.',
      'Đề yêu cầu viết đoạn $200$ chữ phân tích nét đặc sắc của cái "tôi" tác giả trong đoạn tùy bút → phân tích theo 3 góc: tinh tế trong quan sát giác quan, giàu vốn văn hóa/ký ức, và tha thiết yêu quê hương/đời sống.',
    ],
    preconditions: [
      'Không tìm "cốt truyện cao trào" ở tản văn/tùy bút vì thể loại này thiên về dòng liên tưởng tự do và cảm xúc tinh tế.',
      'Chú ý các câu văn giàu nhịp điệu, từ láy gợi hình/gợi thanh, phép so sánh – nhân hóa trong ngữ liệu để trích phân tích nghệ thuật.',
    ],
    falseTriggers: [
      {
        cue: 'Phân tích đoạn tản văn như truyện ngắn bằng cách đi tìm "tình huống truyện éo le"',
        whyTrap: 'Tản văn/tùy bút không có cốt truyện kịch tính; gượng ép sẽ bị lạc đề đặc trưng thể loại.',
        doInstead: 'Tập trung vào **cái tôi trữ tình**, các **chi tiết miêu tả đa giác quan** (thị giác, khứu giác, thính giác) và **chất thơ của ngôn từ**.',
      },
    ],
    keyLemmas: [
      'Đặc trưng Tản văn / Tùy bút = Tính xác thực (sự việc, cảnh vật thật) + Cái "tôi" trữ tình giàu liên tưởng + Ngôn ngữ giàu chất thơ',
      'Đoạn 200 chữ Tản văn: Mở (chốt cái tôi) → Thân (2 chi tiết giác quan + 1 biện pháp ngôn từ) → Kết (giá trị thẩm mỹ)',
    ],
    workedExample: {
      title: 'Dàn khung 3 bước viết đoạn NLVH 200 chữ về Tản văn mùa thu Hà Nội',
      problem:
        'Giả sử ngữ liệu là đoạn tản văn miêu tả mùi hoa sữa và tiếng chổi tre sáng sớm mùa thu Hà Nội. Lập quy trình 3 bước viết đoạn văn $200$ chữ làm nổi bật vẻ đẹp cái "tôi" tác giả.',
      steps: [
        {
          expr: 'Bước 1 (Câu chủ đề — 2 dòng): Giới thiệu tác giả, đoạn tản văn và khẳng định cái "tôi" tinh tế, nặng tình với Hà Nội',
          why: 'Mở thẳng vào yêu cầu đề (cái "tôi" trong tản văn) để định hướng toàn đoạn văn.',
        },
        {
          expr: 'Bước 2 (Phân tích đa giác quan — 12 dòng): Trích cụm từ khứu giác ("hương hoa sữa thoang thoảng") + thính giác ("tiếng chổi tre xào xạc") + nghệ thuật từ láy, câu văn giàu nhịp điệu',
          why: 'Bình 3 nhịp trên đúng từ khóa ngữ liệu, chỉ ra sự giao hòa giữa cảnh vật bình dị và chiều sâu tâm hồn tác giả.',
        },
        {
          expr: 'Bước 3 (Câu chốt — 3 dòng): Khẳng định chất trữ tình hòa quyện chất thực, khơi gợi tình yêu những điều giản dị quanh ta',
          why: 'Khép đoạn gọn gàng, bảo đảm tổng dung lượng khoảng $18 - 22$ dòng (đúng chuẩn $200$ chữ không xuống dòng).',
        },
      ],
      finalCheck:
        'Kiểm tra nhanh: đủ cả nội dung (tình yêu Hà Nội) lẫn nghệ thuật đặc trưng thể loại kí/tản văn (cái tôi, giác quan, chất thơ).',
    },
    rubricTraps: [
      'Chỉ chép lại cảm nhận về cảnh vật mà quên nhắc đến **cái "tôi" trữ tình** của tác giả.',
      'Nhầm lẫn phân biệt giữa Tùy bút (giàu liên tưởng bay bổng, đậm chất trữ tình) và Phóng sự/Bút kí (thiên về ghi chép sự kiện, điều tra).',
      'Viết quá $300$ chữ hoặc xuống dòng tách đoạn trong câu $200$ chữ (-0,25đ).',
    ],
    examScaling: {
      soHaNoi:
        'Tản văn về ẩm thực, phố phường Hà Nội hay ký ức tuổi thơ cực kỳ phù hợp chất văn thanh lịch của đề Sở HN.',
      chuyenKhtn:
        'Yêu cầu cảm thụ tinh tế hơn về giọng điệu (vừa trang trọng vừa dí dỏm, vừa hoài niệm vừa suy tư triết lý).',
    },
    practiceHints: [
      {
        problem:
          'Khi đọc một đoạn tùy bút miêu tả cảnh sông nước miền Tây, đâu là 2 yếu tố đặc trưng thể loại bạn cần gọi tên đầu tiên trong bài phân tích?',
        hint1: 'Nghĩ về vai trò của chủ thể quan sát xưng "tôi".',
        hint2: 'Nghĩ về sự kết hợp giữa ghi chép hiện thực và liên tưởng cảm xúc.',
        solution:
          'Hai yếu tố cốt lõi là: (1) **Cái "tôi" trữ tình** tài hoa, nhạy cảm trực tiếp bộc lộ cảm xúc và suy ngẫm; (2) Sự hòa quyện giữa **chất hiện thực** (cảnh sắc, đời sống có thật) với **ngôn ngữ giàu chất thơ, giàu sức liên tưởng**.',
        level: 'Sở HN',
      },
    ],
  },

  'van-16': {
    topicId: 'van-16',
    targetTrack: 'both',
    intuition15s:
      'Ba thể loại đặc thù của lớp 9 GDPT 2018 có ba "dấu vân tay" cực dễ nhận: **Truyện truyền kì** luôn có yếu tố kì ảo (ma quỷ, thần tiên, cõi âm) nhưng dùng để phản ánh hiện thực trần gian; **Truyện trinh thám** xoay quanh vụ án bí ẩn, manh mối và lập luận suy diễn logic của thám tử; **VB Thông tin đa phương thức** kết hợp chữ viết với sơ đồ/ảnh/bảng số liệu.',
    whyFormulaWorks:
      'Mỗi thể loại có chức năng nghệ thuật riêng cho yếu tố đặc thù: trong truyện truyền kì, yếu tố kì ảo KHÔNG phải để hù dọa mà để phơi bày bất công, gửi gắm ước mơ công lý; trong truyện trinh thám, chi tiết manh mối dùng để tạo kịch tính và tôn vinh trí tuệ suy luận sắc bén.',
    triggers: [
      'Đề hỏi "Tác dụng của yếu tố kì ảo trong truyện truyền kì" → trả lời trọn 3 ý: tăng sức hấp dẫn ly kì + làm nổi bật phẩm chất/số phận nhân vật + thể hiện thái độ phê phán/ước mơ công lý của tác giả.',
      'Đề hỏi "Đặc điểm của truyện trinh thám qua đoạn trích" → chỉ ra: không gian/thời gian bí ẩn, hệ thống manh mối (chứng cứ), và quá trình suy luận logic đi tìm sự thật.',
      'Đề cho bài báo khoa học kèm infographic/bảng biểu → nhận diện cấu trúc VB thông tin và phân tích sự bổ trợ giữa kênh chữ và kênh hình.',
    ],
    preconditions: [
      'Phân biệt yếu tố **kì ảo** (siêu nhiên, không có thật ngoài đời) với yếu tố **hiện thực** (địa danh thật, triều đại thật, số phận con người thật) đan xen trong truyện truyền kì.',
      'Trong truyện trinh thám, chú ý phân biệt manh mối thật (dẫn tới thủ phạm) với chi tiết đánh lạc hướng (tạo hồi hộp).',
    ],
    falseTriggers: [
      {
        cue: 'Nói tác dụng của yếu tố kì ảo trong truyện truyền kì chỉ là "làm câu chuyện thêm sinh động, thú vị"',
        whyTrap: 'Thiếu hẳn tầng ý nghĩa tư tưởng (gửi gắm khát vọng công lý, an ủi số phận bất hạnh, phê phán xã hội) nên chỉ được nửa điểm.',
        doInstead: 'Luôn gắn yếu tố kì ảo với hiện thực đời sống mà tác giả muốn phản ánh.',
      },
    ],
    keyLemmas: [
      'Truyện truyền kì: Kì ảo (hình thức nghệ thuật) → (phản ánh) → Hiện thực & Ước mơ công lý',
      'Truyện trinh thám: Vụ án bí ẩn → Thu thập manh mối → Suy luận logic → Phá án',
    ],
    workedExample: {
      title: 'Phân tích tác dụng yếu tố kì ảo & chi tiết suy luận trinh thám',
      problem:
        'Trong một truyện truyền kì, linh hồn người lính hi sinh oan ức hiện về trong giấc mơ vị quan thanh liêm để chỉ nơi chôn bằng chứng minh oan. Nêu 2 tác dụng chính của chi tiết kì ảo này.',
      steps: [
        {
          expr: 'Tác dụng 1 (Nghệ thuật trần thuật): Tạo không khí huyền bí, tăng sức hấp dẫn và mở nút thắt giúp cốt truyện phát triển đến kết cục sáng tỏ',
          why: 'Chốt giá trị nghệ thuật và vai trò cấu trúc của yếu tố siêu nhiên trong mạch truyện.',
        },
        {
          expr: 'Tác dụng 2 (Giá trị nhân văn & tư tưởng): Thể hiện niềm tin vào công lý ("ác giả ác báo", người ngay được minh oan) và tấm lòng nhân đạo của tác giả',
          why: 'Nêu tầng ý nghĩa nhân sinh phía sau vỏ bọc kì ảo để lấy trọn điểm câu thông hiểu.',
        },
        {
          expr: 'Tác dụng 3 (Gắn kết hiện thực): Tố cáo gián tiếp nỗi oan khuất có thật trong xã hội phong kiến xưa',
          why: 'Làm rõ mối quan hệ không tách rời giữa yếu tố kì ảo và hiện thực đời sống.',
        },
      ],
      finalCheck:
        'Ba tầng ý rõ ràng, bám sát đặc trưng thể loại truyện truyền kì lớp 9 GDPT 2018.',
    },
    rubricTraps: [
      'Nhầm truyện truyền kì (văn học viết, có tác giả, gắn địa danh/triều đại cụ thể) với truyện cổ tích (văn học dân gian khuyết danh).',
      'Phân tích truyện trinh thám mà không nhắc tới yếu tố **manh mối** và **suy luận logic**.',
      'Bỏ qua kênh hình/bảng số liệu khi đọc hiểu văn bản thông tin đa phương thức.',
    ],
    examScaling: {
      soHaNoi:
        'Truyện truyền kì và Truyện trinh thám là hai thể loại mới lần đầu xuất hiện trong SGK Ngữ văn 9 GDPT 2018, khả năng cao ra ở Phần Đọc hiểu.',
      chuyenKhtn:
        'Rất chuộng hỏi so sánh chức năng chi tiết kì ảo giữa hai ngữ liệu hoặc đánh giá lập luận logic trong văn bản thông tin/trinh thám.',
    },
    practiceHints: [
      {
        problem:
          'Nêu 3 dấu hiệu nhận biết nhanh một đoạn trích thuộc thể loại Truyện trinh thám.',
        hint1: 'Nhìn vào sự việc trung tâm (vụ án/bí ẩn), nhân vật trung tâm (thám tử/người điều tra) và cách giải quyết.',
        hint2: 'Chú ý tới hệ thống chứng cứ/manh mối và không khí căng thẳng, hồi hộp.',
        solution:
          '3 dấu hiệu nhận biết: (1) Xoay quanh một **vụ án hoặc bí ẩn** cần làm sáng tỏ; (2) Có nhân vật **thám tử/người điều tra** tiến hành thu thập **manh mối, chứng cứ**; (3) Diễn biến tạo sự hồi hộp và giải mã bằng **suy luận logic chặt chẽ**.',
        level: 'Sở HN',
      },
    ],
  },

  'van-5': {
    topicId: 'van-5',
    targetTrack: 'both',
    intuition15s:
      'Câu phân tích Biện pháp tu từ ($1{,}0$đ) trong đề Đọc hiểu có công thức ăn trọn điểm cực kỷ luật giống như giải toán: **3 Bước Cứng** — (1) Gọi ĐÚNG tên + trích đúng cụm từ chứa BPTT ($0{,}25$đ); (2) Nêu tác dụng NGHỆ THUẬT về hình ảnh/nhạc điệu ($0{,}25$đ); (3) Nêu tác dụng NỘI DUNG & tình cảm tác giả ($0{,}5$đ). Thiếu bước nào mất đúng phần điểm bước đó!',
    whyFormulaWorks:
      'Barem Sở GD&ĐT Hà Nội tách bạch điểm thành 3 cột cố định: Nhận diện – Giá trị biểu đạt (nghệ thuật) – Giá trị biểu cảm/nội dung. Đặc biệt, mỗi nhóm BPTT có từ khóa nghệ thuật riêng (Điệp ngữ tạo nhịp điệu dồn dập/nhấn mạnh; So sánh/Ẩn dụ tạo hình ảnh sinh động, hàm súc; Nhân hóa làm vật trở nên gần gũi, có hồn).',
    triggers: [
      'Thấy từ "như, tựa, là, giống" nối hai sự vật → **So sánh**.',
      'Thấy gọi sự vật A bằng tên sự vật B nhờ nét tương đồng mà KHÔNG có từ "như" (ví dụ "mặt trời của mẹ em nằm trên lưng") → **Ẩn dụ**.',
      'Thấy lấy bộ phận chỉ toàn thể hoặc đặc điểm gắn liền (ví dụ "áo nâu liền với áo xanh" chỉ nông dân và công nhân) → **Hoán dụ**.',
      'Thấy lặp từ/cấu trúc câu có chủ đích → **Điệp ngữ / Điệp cấu trúc**.',
    ],
    preconditions: [
      'Phải TRÍCH DẪN chính xác từ ngữ mang biện pháp tu từ trong dấu ngoặc kép (gọi tên mà không chỉ rõ ở chữ nào sẽ bị trừ $0{,}25$đ!).',
      'Phân biệt rạch ròi **Ẩn dụ** (quan hệ tương đồng — giống nhau) với **Hoán dụ** (quan hệ tương cận — gần gũi, đi liền nhau).',
    ],
    falseTriggers: [
      {
        cue: 'Gặp câu "Áo chàm đưa buổi phân li" rồi gọi nhầm là Ẩn dụ',
        whyTrap: 'Chiếc áo chàm là trang phục người Việt Bắc mặc (quan hệ vật gắn liền với người = tương cận), không phải so sánh giống nhau!',
        doInstead: 'Gọi đúng là **Hoán dụ** (lấy dấu hiệu/trang phục để chỉ con người Việt Bắc).',
      },
      {
        cue: 'Gặp phép Điệp ngữ nhưng viết tác dụng nghệ thuật là "làm câu văn sinh động, gợi hình"',
        whyTrap: 'Điệp ngữ tác động chủ yếu vào **nhịp điệu, âm hưởng và sự nhấn mạnh**, không phải tạo hình ảnh như so sánh/ẩn dụ.',
        doInstead: 'Gắn đúng cặp: Điệp $\\rightarrow$ tạo nhịp điệu, nhấn mạnh; Nhân hóa $\\rightarrow$ gần gũi, có hồn; So sánh/Ẩn dụ $\\rightarrow$ tăng sức gợi hình, hàm súc.',
      },
    ],
    keyLemmas: [
      'Công thức 3 bước: (1) Gọi tên + Trích dẫn (0{,}25đ) → (2) Nghệ thuật (0{,}25đ) → (3) Nội dung + Tình cảm (0{,}5đ)',
      'Ẩn dụ (tương đồng — giống nhau) \\neq Hoán dụ (tương cận — gần gũi/bộ phận)',
    ],
    workedExample: {
      title: 'Phân tích trọn 1,0đ câu Biện pháp tu từ theo công thức 3 bước',
      problem:
        'Chỉ ra và nêu tác dụng của biện pháp tu từ nổi bật trong hai câu thơ: "Quê hương là chùm khế ngọt / Cho con trèo hái mỗi ngày" (Đỗ Trung Quân).',
      steps: [
        {
          expr: 'Bước 1 (Gọi tên & trích dẫn): Biện pháp tu từ so sánh "Quê hương là chùm khế ngọt"',
          why: 'Gọi đúng tên biện pháp và trích đúng cụm từ có từ so sánh "là" để ăn chắc $0{,}25$đ đầu tiên.',
        },
        {
          expr: 'Bước 2 (Tác dụng nghệ thuật): Làm cho cách diễn đạt thêm sinh động, gợi hình, gợi cảm, cụ thể hóa khái niệm trừu tượng "quê hương" thành hình ảnh gần gũi',
          why: 'Chốt giá trị biểu đạt đặc trưng của phép so sánh ($0{,}25$đ).',
        },
        {
          expr: 'Bước 3 (Tác dụng nội dung & tình cảm): Nhấn mạnh quê hương gắn bó mật thiết với những ký ức tuổi thơ ngọt ngào, bình dị; qua đó bộc lộ tình yêu quê hương sâu nặng của tác giả',
          why: 'Đào sâu đúng ý nghĩa hình ảnh "chùm khế ngọt" và thái độ tình cảm của người viết ($0{,}5$đ).',
        },
      ],
      finalCheck:
        'Gọn trong 5 dòng, tách rõ 3 dấu cộng/gạch đầu dòng tương ứng 3 mốc barem.',
    },
    rubricTraps: [
      'Chỉ nêu tên biện pháp mà quên trích dẫn từ ngữ chứa biện pháp trong ngữ liệu (-0,25đ).',
      'Nhầm lẫn giữa Ẩn dụ và Hoán dụ hoặc giữa Liệt kê và Điệp ngữ.',
      'Viết phần tác dụng nội dung quá chung chung, không bám vào chính sự vật trong câu thơ/câu văn.',
    ],
    examScaling: {
      soHaNoi:
        'Câu 3 Đọc hiểu ($1{,}0$đ) gần như chắc chắn hỏi về Biện pháp tu từ — thuộc công thức 3 bước là mặc định lấy $1{,}0/1{,}0$đ.',
      chuyenKhtn:
        'Hay hỏi kết hợp 2 biện pháp tu từ cùng lúc trong một câu (ví dụ Điệp cấu trúc + Tương phản) hoặc câu hỏi trắc nghiệm phân biệt sắc thái.',
    },
    practiceHints: [
      {
        problem:
          'Phân tích tác dụng của phép nhân hóa trong câu: "Sông được lúc dềnh dàng / Chim bắt đầu vội vã" (Hữu Thỉnh).',
        hint1: 'Chỉ ra các từ ngữ nhân hóa: "dềnh dàng" (gắn với sông), "vội vã" (gắn với chim), kèm thế đối lập giữa hai dòng.',
        hint2: 'Tách 3 bước: gọi tên + trích từ $\\rightarrow$ nghệ thuật (gần gũi, có hồn, sinh động) $\\rightarrow$ nội dung (bước chuyển nhẹ nhàng của thiên nhiên sang thu và sự cảm nhận tinh tế của nhà thơ).',
        solution:
          '- **Biện pháp**: Nhân hóa ("sông... dềnh dàng", "chim... vội vã") kết hợp phép đối.\n- **Nghệ thuật**: Làm cho cảnh vật thiên nhiên hiện lên sinh động, có hồn, gần gũi như trạng thái tâm lý con người.\n- **Nội dung**: Diễn tả bước chuyển mình tinh tế của đất trời lúc giao mùa hạ – thu (dòng sông êm ả trôi chậm, đàn chim khẩn trương bay về phương Nam tránh rét), thể hiện tâm hồn nhạy cảm, yêu thiên nhiên của tác giả.',
        level: 'Sở HN',
      },
    ],
  },

  'van-6': {
    topicId: 'van-6',
    targetTrack: 'both',
    intuition15s:
      'Phần Tiếng Việt lớp 9 GDPT 2018 (và $1{,}0$đ Trắc nghiệm Văn KHTN) chỉ xoay quanh 6 nhóm kiến thức cực rõ ràng: Thành phần biệt lập (tình thái, cảm thán, gọi-đáp, phụ chú), Phép liên kết câu (lặp, thế, nối, liên tưởng), Nghĩa tường minh & hàm ý, Cách dẫn trực tiếp/gián tiếp, Câu rút gọn/đặc biệt, và Từ Hán Việt – Điển cố!',
    whyFormulaWorks:
      'Tiếng Việt thực chất có cấu trúc quy tắc chặt chẽ như ngữ pháp lập trình: nhận đúng dấu hiệu hình thức (dấu ngoặc đơn/gạch ngang cho phụ chú; từ "hình như, có lẽ, chắc hẳn" cho tình thái; dấu hai chấm + ngoặc kép cho lời dẫn trực tiếp) là chọn đáp án chính xác $100\\%$ không cần đoán cảm tính.',
    triggers: [
      'Thấy các từ "có lẽ, hình như, chắc hẳn, dường như" → **Thành phần tình thái** (độ tin cậy của người nói).',
      'Thấy cụm từ nằm giữa hai dấu gạch ngang hoặc trong ngoặc đơn để giải thích thêm → **Thành phần phụ chú**.',
      'Thấy đại từ "nó, họ, ấy, đó, như vậy" ở câu sau thay cho danh từ câu trước → **Phép thế**; thấy "tuy nhiên, vì vậy, hơn nữa" ở đầu câu → **Phép nối**.',
      'Thấy câu nói có nghĩa ẩn sau bề mặt chữ (ví dụ "Trời sắp mưa to rồi đấy!" nhằm nhắc mang áo mưa/rút quần áo) → **Hàm ý**.',
    ],
    preconditions: [
      'Khi chuyển lời dẫn trực tiếp sang gián tiếp: BỎ dấu ngoặc kép, đổi ngôi xưng hô cho khớp người kể và lược bỏ các từ cảm thán ("ôi, trời ơi").',
      'Phân biệt **Câu rút gọn** (lược bớt chủ ngữ/vị ngữ nhưng vẫn khôi phục được từ ngữ cảnh) với **Câu đặc biệt** (không thể phân định đâu là chủ ngữ, đâu là vị ngữ — ví dụ "Mưa!", "Một đêm mùa đông.").',
    ],
    falseTriggers: [
      {
        cue: 'Gặp từ "chao ôi, trời ơi" rồi nhầm thành thành phần gọi – đáp',
        whyTrap: '"Chao ôi, trời ơi" dùng để bộc lộ cảm xúc (thành phần **cảm thán**), còn "này, thưa ông, vâng, dạ" mới dùng để thiết lập giao tiếp (thành phần **gọi – đáp**).',
        doInstead: 'Hỏi ngay: từ này gọi ai / đáp ai không? Nếu chỉ kêu lên bộc lộ cảm xúc thì là **cảm thán**.',
      },
      {
        cue: 'Nhầm phép lặp từ vựng (liên kết giữa 2 câu khác nhau) với điệp ngữ (tu từ trong câu)',
        whyTrap: 'Khi đề hỏi "phép liên kết câu" giữa câu (1) và câu (2), phải gọi chuẩn là **Phép lặp từ ngữ** và chỉ ra đúng từ được lặp ở cả hai câu.',
        doInstead: 'Đọc kỹ đề hỏi "biện pháp tu từ" hay "phép liên kết" để dùng đúng thuật ngữ.',
      },
    ],
    keyLemmas: [
      '4 Thành phần biệt lập: Tình thái (độ tin cậy) | Cảm thán (cảm xúc) | Gọi–đáp (giao tiếp) | Phụ chú (giải thích thêm)',
      '4 Phép liên kết hình thức: Phép lặp | Phép thế | Phép nối | Phép đồng nghĩa / trái nghĩa / liên tưởng',
    ],
    workedExample: {
      title: 'Nhận diện chuẩn Thành phần biệt lập & Chuyển lời dẫn gián tiếp',
      problem:
        'Cho câu văn: "Có lẽ, mảnh vườn nhỏ — nơi lưu giữ cả tuổi thơ tôi — sẽ mãi xanh trong ký ức." (a) Gọi tên hai thành phần biệt lập trong câu. (b) Chuyển câu nói trực tiếp sau sang gián tiếp: Mẹ dặn tôi: "Con nhớ mang áo ấm kẻo chiều nay gió lạnh."',
      steps: [
        {
          expr: '"Có lẽ": Thành phần tình thái (thể hiện cách nhìn, độ tin cậy phỏng đoán của người nói)',
          why: 'Dấu hiệu từ chỉ mức độ chắc chắn/phỏng đoán đứng độc lập trước nòng cốt câu.',
        },
        {
          expr: '"nơi lưu giữ cả tuổi thơ tôi": Thành phần phụ chú (đặt giữa hai dấu gạch ngang để giải thích rõ hơn cho "mảnh vườn nhỏ")',
          why: 'Nằm giữa hai dấu gạch ngang và bổ sung thông tin giải thích cho cụm danh từ đứng trước.',
        },
        {
          expr: 'Lời dẫn gián tiếp: Mẹ dặn tôi nhớ mang áo ấm kẻo chiều hôm ấy gió lạnh.',
          why: 'Bỏ dấu hai chấm và ngoặc kép, đổi ngôi "Con" thành "tôi" (hoặc ẩn gọn sau "dặn tôi") và đổi chỉ từ thời gian "nay" thành "hôm ấy".',
          warn: 'Quên đổi đại từ xưng hô hoặc giữ nguyên dấu ngoặc kép sẽ bị mất điểm.',
        },
      ],
      finalCheck:
        'Cả hai thành phần biệt lập đều được trích đúng cụm từ và giải thích gọn chức năng.',
    },
    rubricTraps: [
      'Gọi đúng tên phép liên kết nhưng quên chỉ rõ TỪ NGỮ nào thực hiện phép liên kết đó (-0,25đ).',
      'Nhầm thành phần khởi ngữ ("Về chuyện học hành, nó rất chăm chỉ") với thành phần biệt lập.',
      'Chuyển lời dẫn trực tiếp sang gián tiếp quên đổi đại từ xưng hô ("tôi" $\\leftrightarrow$ "anh ấy/cô ấy").',
    ],
    examScaling: {
      soHaNoi:
        'Xuất hiện đều ở Câu 1 hoặc Câu 2 Đọc hiểu ($0{,}5 - 1{,}0$đ) — ôn kỹ 6 bảng dấu hiệu nhận biết là không bao giờ sai.',
      chuyenKhtn:
        'Là trọng tâm trực tiếp của phần Trắc nghiệm Tiếng Việt $1{,}0$đ trong đề Văn điều kiện KHTN.',
    },
    practiceHints: [
      {
        problem:
          'Xác định phép liên kết giữa hai câu: "Sách mở ra trước mắt chúng ta những chân trời mới. Tuy nhiên, không phải ai cũng biết chọn sách hay để đọc."',
        hint1: 'Soi từ đầu câu (2) nối quan hệ tương phản và từ khóa lặp lại ở cả hai câu.',
        hint2: 'Có cả phép nối ("Tuy nhiên") và phép lặp từ ngữ ("sách").',
        solution:
          'Hai câu liên kết bằng **phép nối** (quan hệ từ chuyển tiếp *"Tuy nhiên"* đứng đầu câu 2) và **phép lặp từ ngữ** (lặp từ *"sách"* ở câu 1 và câu 2).',
        level: 'Sở HN',
      },
    ],
  },

  'van-17': {
    topicId: 'van-17',
    targetTrack: 'both',
    intuition15s:
      'Câu cuối phần Đọc hiểu ($1{,}0$đ — hay hỏi "Em có đồng tình không? Vì sao?" hoặc "Rút ra bài học/thông điệp sâu sắc nhất") là nơi nhiều bạn bị trừ $0{,}5$đ vì viết quá cụt hoặc sáo rỗng. Bí kíp là **Công thức 2 tầng**: Tầng 1 chốt thái độ/thông điệp thật rõ (1 câu) + Tầng 2 giải thích 2–3 lý do cụ thể gắn với đời sống học sinh (nhận thức $\\rightarrow$ hành động)!',
    whyFormulaWorks:
      'Barem câu Vận dụng $1{,}0$đ luôn chia đôi: $0{,}25$đ cho việc nêu đúng quan điểm/thông điệp phù hợp chuẩn mực đạo đức, và $0{,}75$đ cho phần lý giải thuyết phục (đủ ít nhất $2-3$ lý lẽ rõ ràng, không trùng lặp và có liên hệ hành động thiết thực).',
    triggers: [
      'Đề hỏi "Em có đồng tình với ý kiến X không? Vì sao?" → chọn phương án an toàn và sắc sảo nhất (Đồng tình / Đồng tình một phần), rồi liệt kê 3 gạch đầu dòng "Thứ nhất... Thứ hai... Thứ ba...".',
      'Đề hỏi "Thông điệp có ý nghĩa nhất với em là gì?" → nêu đúng 1 thông điệp cụ thể (bắt đầu bằng động từ: "Hãy biết...", "Cần trân trọng..."), rồi lý giải 2 ý: giúp ích gì cho bản thân + tạo giá trị gì cho cộng đồng.',
      'Đề hỏi "Em cần làm gì để...?" → trình bày đủ 2 tầng: (1) Nhận thức đúng + (2) 2–3 hành động cụ thể vừa sức học sinh lớp 9.',
    ],
    preconditions: [
      'Nêu ĐÚNG 1 thông điệp sâu sắc nhất khi đề hỏi "thông điệp có ý nghĩa NHẤT" (tránh tham lam liệt kê 4–5 thông điệp rồi chẳng giải thích kỹ cái nào!).',
      'Lập luận phải có tính thuyết phục thực tế, tránh khẩu hiệu sáo kiểu "xây dựng đất nước giàu đẹp" mà không có bước hành động gần gũi.',
    ],
    falseTriggers: [
      {
        cue: 'Chỉ viết "Em hoàn toàn đồng tình vì ý kiến đó rất đúng và có ý nghĩa với cuộc sống"',
        whyTrap: 'Lý giải vòng vo đồng nghĩa ("đúng vì nó đúng"), chỉ được tối đa $0{,}25/1{,}0$đ!',
        doInstead: 'Tách rõ 2–3 lý do cụ thể: (1) Tác động tới bản thân; (2) Nếu làm ngược lại sẽ gây hậu quả gì; (3) Gợi ra hành động cụ thể nào.',
      },
    ],
    keyLemmas: [
      'Tầng 1 (0,25đ): Chốt thẳng quan điểm / 1 thông điệp cụ thể',
      'Tầng 2 (0,75đ): Lý giải 3 ý (Lợi ích nhận thức + Lợi ích hành động/kết nối + Phản đề nhẹ nếu thiếu nó)',
    ],
    workedExample: {
      title: 'Lắp ghép 2 tầng ăn trọn 1,0đ câu Vận dụng "Em có đồng tình không?"',
      problem:
        'Em có đồng tình với quan điểm: "Thất bại không phải là điểm kết thúc mà là bản nháp cần thiết của thành công" không? Vì sao? (Trình bày khoảng 5–7 dòng).',
      steps: [
        {
          expr: 'Tầng 1 (Chốt quan điểm): Em hoàn toàn đồng tình với quan điểm trên.',
          why: 'Khẳng định rõ ràng lập trường ngay câu đầu để ăn trọn $0{,}25$đ.',
        },
        {
          expr: 'Tầng 2 — Ý 1 (Giá trị soi lỗi): Mỗi lần thất bại giúp ta nhìn thẳng vào lỗ hổng kiến thức, phương pháp làm việc sai lệch để kịp thời điều chỉnh',
          why: 'Nêu lợi ích thực chất đầu tiên gắn với trải nghiệm học tập, không nói chung chung.',
        },
        {
          expr: 'Tầng 2 — Ý 2 (Rèn bản lĩnh): Vấp ngã tôi luyện sự kiên trì, bản lĩnh bình tĩnh trước áp lực — điều không cuốn sách lý thuyết nào dạy trọn vẹn',
          why: 'Mở rộng sang giá trị trưởng thành về tâm lý và nhân cách.',
        },
        {
          expr: 'Tầng 2 — Ý 3 (Điều kiện bổ sung): Tuy nhiên, thất bại chỉ thành "bản nháp" giá trị khi ta biết rút kinh nghiệm và sửa sai, chứ không lặp lại lỗi cũ một cách thụ động',
          why: 'Một ý mở rộng sắc sảo giúp bài chạm trọn $1{,}0/1{,}0$đ và gây ấn tượng mạnh với giám khảo.',
        },
      ],
      finalCheck:
        'Dài đúng 6 dòng, đủ chốt quan điểm + 3 tầng lý lẽ logic, không có từ sáo rỗng.',
    },
    rubricTraps: [
      'Lý giải chỉ có 1 ý duy nhất hoặc lặp ý bằng từ đồng nghĩa (-0,5đ).',
      'Đề hỏi "thông điệp ý nghĩa nhất" nhưng kể 3 thông điệp khác nhau mà không giải thích sâu thông điệp nào.',
      'Viết quá dài nửa trang giấy cho câu $1{,}0$đ làm cháy thời gian cho bài NLXH.',
    ],
    examScaling: {
      soHaNoi:
        'Câu 4–5 Đọc hiểu ($1{,}0$đ) là trạm chốt hạ giúp điểm Đọc hiểu vọt từ $3{,}0$ lên $3{,}75 - 4{,}0$đ trong đúng $6$ phút.',
      chuyenKhtn:
        'Rất chuộng câu hỏi phản biện nhẹ (đồng tình một phần — nhìn nhận cả mặt tích cực lẫn giới hạn của quan điểm).',
    },
    practiceHints: [
      {
        problem:
          'Nếu đề hỏi: "Từ ngữ liệu về lòng biết ơn, em hãy nêu 2 việc làm cụ thể của bản thân để bày tỏ sự tri ân với cha mẹ", viết câu trả lời đạt $1{,}0$đ trong 5 dòng.',
        hint1: 'Chọn 2 hành động nhỏ, chân thật, làm được ngay hôm nay (tránh hứa hẹn viển vông).',
        hint2: 'Mỗi việc làm nêu kèm 1 vế giải thích ngắn ý nghĩa của nó.',
        solution:
          'Từ ngữ liệu, em rút ra hai việc làm cụ thể và thiết thực để tri ân cha mẹ:\n- **Thứ nhất**, chủ động tự giác học tập, chia sẻ việc nhà hằng ngày để giảm bớt gánh nặng lo toan trên vai cha mẹ.\n- **Thứ hai**, dành thời gian lắng nghe, trò chuyện và nói lời cảm ơn, xin lỗi chân thành thay vì chỉ im lặng trước màn hình điện thoại — bởi sự quan tâm hiện diện mỗi ngày là món quà quý nhất với đấng sinh thành.',
        level: 'Sở HN',
      },
    ],
  },

  'van-7': {
    topicId: 'van-7',
    targetTrack: 'both',
    intuition15s:
      'Đi thi đừng mất $10$ phút cắn bút nghĩ Mở bài! Hãy chuẩn bị sẵn $3$ bộ khung lắp ghép thông minh có chỗ trống `[...]` cho Thơ, Truyện và NLXH: chỉ cần điền đúng tên tác giả, tác phẩm/vấn đề và $1$ nhận định tinh tế là có ngay Mở bài sắc nét trong $90$ giây, vừa mượt mà vừa không sáo rỗng!',
    whyFormulaWorks:
      'Mở bài tốt chỉ cần làm tròn 2 nhiệm vụ: **Dẫn dắt tự nhiên** vào chủ đề (1–2 câu) và **Đặt chính xác vấn đề nghị luận** của đề (1 câu). Kết bài tốt cũng có đúng 2 nhiệm vụ: **Khẳng định lại giá trị/vấn đề** và **Mở ra dư âm suy ngẫm / hành động**.',
    triggers: [
      'Viết Đoạn NLVH $200$ chữ → Mở đoạn chỉ gọn trong **1–2 câu** (câu chủ đề chứa luôn tên tác phẩm + tác giả + vấn đề cần phân tích).',
      'Viết Bài văn NLXH $4{,}0$đ → Mở bài gồm 3 câu: Dẫn từ thực tiễn/câu hỏi gợi mở $\\rightarrow$ Nêu thẳng vấn đề nghị luận $\\rightarrow$ Chuyển mạch sang Thân bài.',
      'Viết Kết bài → quay lại hô ứng với hình ảnh ở Mở bài (kết cấu đầu cuối tương ứng) để bài viết tròn trịa như một vòng tròn hoàn chỉnh.',
    ],
    preconditions: [
      'Điền CHÍNH XÁC tên tác giả và nhan đề tác phẩm ghi trong đề bài (tuyệt đối không tự sửa tên tác phẩm hay nhầm tên tác giả!).',
      'Ở đoạn văn $200$ chữ, không viết Mở đoạn dài $5 - 6$ dòng sẽ chiếm hết đất của phần phân tích.',
    ],
    falseTriggers: [
      {
        cue: 'Học thuộc một Mở bài "vạn năng" quá dài và hoa mỹ không ăn nhập với chủ đề cụ thể của đề',
        whyTrap: 'Giám khảo nhận ra ngay văn mẫu gượng ép và phần dẫn bị lệch tông với đề bài.',
        doInstead: 'Dùng khung ngắn $2-3$ câu có vị trí điền trực tiếp từ khóa chủ đề của đề bài.',
      },
    ],
    keyLemmas: [
      'Khung Mở đoạn Thơ/Truyện: "Bằng giọng điệu [A] và những hình ảnh/chi tiết giàu sức gợi, [Tác giả] trong [Tác phẩm] đã khắc họa sâu sắc [Vấn đề đề hỏi]."',
      'Khung Mở bài NLXH: "[Bối cảnh đời sống ngắn gọn]. Giữa dòng chảy ấy, [Vấn đề nghị luận] trở thành câu hỏi/giá trị thiết yếu mà mỗi người trẻ cần suy ngẫm nghiêm túc."',
    ],
    workedExample: {
      title: 'Lắp ghép Mở bài & Kết bài tương ứng cho đề NLXH về "Tự học trong kỷ nguyên AI"',
      problem:
        'Dùng bộ khung lắp ghép viết Mở bài (3 câu) và Kết bài (3 câu) cho đề: "Suy nghĩ của em về vai trò của năng lực tự học đối với học sinh trong thời đại trí tuệ nhân tạo".',
      steps: [
        {
          expr: 'Mở bài (Dẫn thực tiễn): Chỉ bằng một cú chạm màn hình, trí tuệ nhân tạo hôm nay có thể giải đáp hàng nghìn câu hỏi trong vài giây.',
          why: 'Vào thẳng bối cảnh thời đại gần gũi, tạo sự tương phản ngầm để dẫn sang vai trò con người.',
        },
        {
          expr: 'Mở bài (Chốt vấn đề): Thế nhưng, công cụ càng thông minh thì năng lực tự học của mỗi học sinh càng trở thành chiếc la bàn không thể thay thế để làm chủ tri thức và tương lai.',
          why: 'Đặt chính xác từ khóa "năng lực tự học của học sinh trong thời đại trí tuệ nhân tạo" vào câu cuối Mở bài.',
        },
        {
          expr: 'Kết bài (Hô ứng & hành động): Trí tuệ nhân tạo có thể cung cấp đáp án nhanh, nhưng chỉ năng lực tự học mới kiến tạo nên bản lĩnh tư duy thực thụ. Rèn thói quen tự đặt câu hỏi và tự tìm tòi từ hôm nay chính là cách thế hệ trẻ bước vào kỷ nguyên số với tư thế người làm chủ.',
          why: 'Gọi lại hình ảnh "công cụ – người làm chủ" từ Mở bài (đầu cuối tương ứng) và chốt bằng thông điệp hành động gọn, sâu.',
        },
      ],
      finalCheck:
        'Mở bài 3 dòng, Kết bài 3 dòng, không dùng một từ sáo rỗng nào mà vẫn đạt chuẩn mạch lạc cao nhất.',
    },
    rubricTraps: [
      'Mở bài không nêu rõ vấn đề nghị luận khiến giám khảo phải đi tìm trong Thân bài (-0,25đ).',
      'Viết Mở đoạn $200$ chữ quá dài dòng làm thiếu dung lượng cho dẫn chứng và nghệ thuật.',
      'Hết giờ nên bỏ trống Kết bài (mất ngay $0{,}5$đ kết cấu và ấn tượng cuối bài).',
    ],
    examScaling: {
      soHaNoi:
        'Thuộc 3 khung lắp ghép giúp tiết kiệm ngay $8-10$ phút đầu giờ và đảm bảo bố cục Mở–Thân–Kết không bao giờ bị cụt.',
      chuyenKhtn:
        'Có thể nâng cấp Mở bài bằng một nghịch lý ngắn (paradox) hoặc một câu hỏi phản tư sắc bén.',
    },
    practiceHints: [
      {
        problem:
          'Áp dụng khung Mở đoạn $200$ chữ viết đúng $1$ câu chủ đề cho đề: "Phân tích tình cảm của người con dành cho mẹ qua $8$ dòng thơ trong bài *Mẹ* của tác giả X".',
        hint1: 'Cấu trúc 1 câu: Nghệ thuật nổi bật + tên tác giả/tác phẩm + nội dung đề yêu cầu.',
        hint2: 'Giữ gọn trong $25-35$ chữ để dành toàn bộ $150$ chữ sau cho phân tích.',
        solution:
          'Bằng thể thơ bình dị cùng những hình ảnh giàu sức gợi, nhà thơ X trong tám dòng thơ trích từ bài *Mẹ* đã khắc họa sâu lắng tình yêu thương, nỗi xót xa và lòng biết ơn vô bờ của người con dành cho mẹ.',
        level: 'Sở HN',
      },
    ],
  },

  'van-8': {
    topicId: 'van-8',
    targetTrack: 'both',
    intuition15s:
      'Đoạn văn NLVH $200$ chữ ($2{,}0$đ) chỉ dài khoảng $18 - 22$ dòng giấy thi nên KHÔNG ĐƯỢC kể lể dài dòng! Bí kíp là kỹ thuật **"Bình 3 nhịp"** cho mỗi chi tiết/câu thơ: Nhịp 1 **Gọi & Trích** cụm từ đắt giá $\\rightarrow$ Nhịp 2 **Soi nghệ thuật** (từ láy, ẩn dụ, nhịp thơ, hành động) $\\rightarrow$ Nhịp 3 **Bật ý nghĩa cảm xúc/nhân sinh**. Lặp $2-3$ lần là đẹp như in!',
    whyFormulaWorks:
      'Lỗi mất điểm nặng nhất của học sinh khi viết đoạn NLVH là "diễn xuôi" (chỉ kể lại thơ/truyện nói gì mà không phân tích nghệ thuật). "Bình 3 nhịp" ép câu văn nào cũng gắn chặt tín hiệu nghệ thuật với giá trị nội dung — đúng chuẩn $100\\%$ barem chấm điểm $2{,}0$đ.',
    triggers: [
      'Đề yêu cầu: "Viết đoạn văn (khoảng $200$ chữ) phân tích vẻ đẹp nhân vật / tâm trạng chủ thể trữ tình / đặc sắc nghệ thuật trong đoạn trích..." → bật ngay công thức **Tổng – Phân – Hợp** + **Bình 3 nhịp**.',
      'Thấy bài viết vượt quá $25$ dòng hoặc chưa đủ $14$ dòng → chỉnh ngay độ dài về khoảng $200 \\pm 30$ chữ.',
    ],
    preconditions: [
      'TUYỆT ĐỐI viết trong **MỘT ĐOẠN VĂN DUY NHẤT** (lùi đầu dòng 1 lần duy nhất ở chữ đầu tiên, chấm hết ở chữ cuối cùng, không xuống dòng giữa chừng!).',
      'Kiểm tra xem đề có kèm yêu cầu Tiếng Việt ẩn không (ví dụ "có sử dụng một phép thế / một thành phần phụ chú và gạch chân chú thích") — quên là mất ngay $0{,}25$đ–$0{,}5$đ!',
    ],
    falseTriggers: [
      {
        cue: 'Trích nguyên cả khổ thơ 4 dòng xuống dòng thụt lề vào giữa đoạn văn $200$ chữ',
        whyTrap: 'Xuống dòng trích thơ dễ bị chấm lỗi tách đoạn và tốn rất nhiều dung lượng!',
        doInstead: 'Trích liền mạch trong dòng văn, dùng dấu ngoặc kép và gạch chéo `/` giữa các dòng thơ (ví dụ: *"Lưng mẹ còng rồi / Cau thì vẫn thẳng"*).',
      },
      {
        cue: 'Phân tích xong nội dung mới chèn một câu "Nghệ thuật đặc sắc của đoạn trích là..." cụt lủn ở cuối',
        whyTrap: 'Tách rời nội dung và nghệ thuật làm bài cứng nhắc, thiếu chiều sâu.',
        doInstead: 'Hòa quyện ngay trong từng nhịp bình: chỉ ra biện pháp/từ ngữ đến đâu, bật ý nghĩa nội dung ngay đến đó.',
      },
    ],
    keyLemmas: [
      'Kết cấu 200 chữ: Câu mở đoạn (2 dòng) → Thân đoạn: 2–3 cụm "Bình 3 nhịp" (14 dòng) → Câu chốt (3 dòng)',
      'Bình 3 nhịp: [Trích từ khóa] → [Gọi tên tín hiệu nghệ thuật] → [Chốt cảm xúc / thông điệp]',
    ],
    workedExample: {
      title: 'Thực hành "Bình 3 nhịp" tránh lỗi diễn xuôi trên 2 dòng thơ',
      problem:
        'Áp dụng kỹ thuật Bình 3 nhịp để phân tích hình ảnh "Con dù lớn vẫn là con của mẹ / Đi hết đời lòng mẹ vẫn theo con" (Chế Lan Viên) trong 4–5 câu văn thuộc Thân đoạn $200$ chữ.',
      steps: [
        {
          expr: 'Nhịp 1 (Trích từ khóa chọn lọc): Chữ "dù... vẫn" lặp lại ở cả hai dòng thơ cùng cụm thời gian "đi hết đời"',
          why: 'Chọn đúng cặp quan hệ từ nhượng bộ và từ chỉ thời gian đắt nhất thay vì kể lại câu thơ.',
        },
        {
          expr: 'Nhịp 2 (Phân tích nghệ thuật): Điệp từ "vẫn" và cấu trúc sóng đôi nhấn mạnh tính bất biến, trường tồn vượt qua mọi khoảng cách tuổi tác và không gian',
          why: 'Gọi đúng tên biện pháp nghệ thuật và nêu hiệu quả biểu đạt trực tiếp.',
        },
        {
          expr: 'Nhịp 3 (Bật ý nghĩa nhân sinh): Khẳng định tình mẫu tử là điểm tựa vĩnh hằng — dù trưởng thành đến đâu, mỗi người con vẫn luôn bé nhỏ trong vòng tay yêu thương và sự dõi theo lặng thầm của mẹ',
          why: 'Đẩy hình ảnh thơ lên chiều sâu cảm xúc và quy luật nhân sinh ấm áp.',
        },
      ],
      finalCheck:
        'Ba nhịp ghép lại thành một mạch văn mượt mà khoảng $75$ chữ, không hề diễn xuôi mà đậm chất phân tích văn học.',
    },
    rubricTraps: [
      'Xuống dòng tách đoạn trong bài yêu cầu viết ĐOẠN VĂN (-0,25đ đến -0,5đ).',
      'Viết quá dài ($400$ chữ) hoặc quá ngắn ($100$ chữ), phá vỡ yêu cầu "khoảng $200$ chữ".',
      'Diễn xuôi lại ý thơ / kể lại cốt truyện mà thiếu hẳn phân tích nghệ thuật (-0,5đ).',
      'Quên gạch chân và chú thích yêu cầu Tiếng Việt phụ (nếu đề có).',
    ],
    examScaling: {
      soHaNoi:
        'Phần II Câu 1 ($2{,}0$đ) của đề Sở HN luôn là Đoạn NLVH $200$ chữ về chính ngữ liệu Phần Đọc hiểu — nắm chắc Bình 3 nhịp là dễ dàng chạm $1{,}75/2{,}0$đ.',
      chuyenKhtn:
        'Chấm chặt độ tinh tế của cảm thụ ngôn từ và khả năng liên hệ nhẹ mở rộng chiều sâu thẩm mỹ.',
    },
    practiceHints: [
      {
        problem:
          'Kiểm tra lỗi: Một học sinh viết đoạn $200$ chữ nhưng thụt lề xuống dòng ở câu trích thơ và viết dài $38$ dòng giấy thi. Học sinh này mắc mấy lỗi hình thức?',
        hint1: 'Đếm số đoạn văn bị tách ra và ước lượng số chữ của $38$ dòng giấy thi (mỗi dòng khoảng $10-12$ chữ).',
        hint2: 'So với chuẩn $200$ chữ ($18-22$ dòng, $1$ đoạn duy nhất).',
        solution:
          'Mắc **2 lỗi hình thức lớn**: (1) Xuống dòng tách đoạn khi trích thơ (phá vỡ hình thức đoạn văn duy nhất); (2) Quá dung lượng gấp đôi (khoảng $380-450$ chữ so với chuẩn khoảng $200$ chữ), vừa bị trừ điểm hình thức vừa mất thời gian làm bài NLXH.',
        level: 'Sở HN',
      },
    ],
  },

  'van-9': {
    topicId: 'van-9',
    targetTrack: 'both',
    intuition15s:
      'Phân tích một đoạn thơ lạ $200$ chữ không hề khó nếu bạn đi theo **trục dọc 2 chặng**: chia đoạn thơ ra 2 phần nhỏ (ví dụ 2 câu đầu + 2 câu sau, hoặc Cảnh + Tình), mỗi phần chọn đúng $2$ từ ngữ/hình ảnh sáng nhất để "Bình 3 nhịp", rồi chốt một câu đánh giá thể thơ, vần nhịp và giọng điệu chung!',
    whyFormulaWorks:
      'Cách bổ dọc theo bố cục bài thơ đảm bảo không bỏ sót câu thơ quan trọng nào của ngữ liệu, đồng thời giữ mạch phân tích đi đúng theo sự vận động tự nhiên của cảm xúc nhà thơ.',
    triggers: [
      'Đề cho $1-2$ khổ thơ ngoài SGK và yêu cầu viết đoạn $200$ chữ phân tích nội dung/cảm xúc hoặc vẻ đẹp hình ảnh → tách 2 luận điểm nhỏ theo mạch thơ + 1 câu tổng hợp nghệ thuật.',
      'Thấy đoạn thơ có động từ mạnh, từ láy, hình ảnh ẩn dụ hoặc đối lập màu sắc → gạch chân ngay để làm hạt nhân phân tích.',
    ],
    preconditions: [
      'Chỉ phân tích ĐÚNG phạm vi khổ thơ/dòng thơ mà đề yêu cầu (nếu đề hỏi khổ 2 và 3 thì không lan man phân tích khổ 1!).',
      'Trích thơ ngắn gọn ngay trong dòng văn bằng dấu ngoặc kép và gạch chéo `/`.',
    ],
    falseTriggers: [
      {
        cue: 'Chỉ nhặt từng biện pháp tu từ rời rạc mà bỏ quên mạch cảm xúc xuyên suốt của đoạn thơ',
        whyTrap: 'Bài phân tích trở nên vụn vặt như bảng liệt kê Tiếng Việt thay vì đoạn văn cảm thụ văn học.',
        doInstead: 'Lấy **mạch cảm xúc** làm sợi dây dẫn dắt, còn biện pháp tu từ và từ ngữ là bằng chứng làm sáng tỏ mạch cảm xúc đó.',
      },
    ],
    keyLemmas: [
      'Lộ trình 200 chữ Thơ: Mở đoạn (2 dòng) → Chặng 1 (6 dòng) → Chặng 2 (7 dòng) → Nghệ thuật chung & Kết (4 dòng)',
      '4 điểm sáng hay có trong thơ: Từ láy gợi hình/thanh | Động từ/Tính từ lạ | Ẩn dụ/Nhân hóa | Nhịp thơ & Giọng điệu',
    ],
    workedExample: {
      title: 'Dàn ý chi tiết 4 bước đoạn 200 chữ phân tích khổ thơ ngoài SGK',
      problem:
        'Lập khung triển khai đoạn văn $200$ chữ phân tích tình cảm với quê hương trong $4$ dòng thơ: "Tôi lớn lên từ rơm rạ đồng chiêm / Từ giọt mồ hôi mặn mòi lưng áo mẹ / Tiếng dế gáy trưa hè ru giấc ngủ / Đưa tôi đi qua năm tháng nhọc nhằn".',
      steps: [
        {
          expr: 'Bước 1 (Mở đoạn — 1 câu): Khẳng định bốn dòng thơ đã khắc họa sâu lắng cội nguồn tuổi thơ bình dị và lòng biết ơn quê hương, mẹ hiền của nhân vật trữ tình.',
          why: 'Chốt ngay chủ đề và phạm vi $4$ dòng thơ theo đúng yêu cầu đề.',
        },
        {
          expr: 'Bước 2 (2 dòng đầu — Bình 3 nhịp): Điệp từ "từ" kết hợp hình ảnh giản dị "rơm rạ đồng chiêm", "giọt mồ hôi mặn mòi lưng áo mẹ" → nhấn mạnh quê hương và sự tảo tần của mẹ chính là điểm tựa nuôi dưỡng tâm hồn.',
          why: 'Bám sát từ láy "mặn mòi" và phép điệp để làm rõ chiều sâu công lao và gốc rễ quê hương.',
        },
        {
          expr: 'Bước 3 (2 dòng sau — Bình 3 nhịp): Âm thanh thân thuộc "tiếng dế gáy trưa hè" được nhân hóa như lời ru nâng đỡ con bước qua "năm tháng nhọc nhằn"',
          why: 'Chuyển mạch từ sự nuôi dưỡng vật chất/tảo tần sang điểm tựa tinh thần vững bền theo năm tháng.',
        },
        {
          expr: 'Bước 4 (Nghệ thuật chung & Kết — 2 câu): Thể thơ tự do linh hoạt, giọng điệu thiết tha sâu lắng; khơi dậy trong người đọc niềm trân trọng cội nguồn và gia đình.',
          why: 'Đánh giá khái quát nghệ thuật thơ và chốt thông điệp thẩm mỹ trọn vẹn.',
        },
      ],
      finalCheck:
        'Khi triển khai thành văn liền mạch đạt đúng $\\approx 200$ chữ ($19$ dòng), đủ cả 4 câu thơ và không bỏ sót nghệ thuật.',
    },
    rubricTraps: [
      'Phân tích lệch khổ thơ đề yêu cầu hoặc chỉ phân tích 2 câu đầu rồi hết dung lượng bỏ lửng 2 câu cuối.',
      'Khen chung chung "lời thơ hay, giàu nhạc điệu" mà không chỉ ra đó là thể thơ gì, nhịp gì hay từ ngữ nào.',
      'Xuống dòng khi trích câu thơ vào giữa đoạn văn (-0,25đ).',
    ],
    examScaling: {
      soHaNoi:
        'Dạng bài kinh điển của Câu 1 Phần II ($2{,}0$đ) — chỉ cần gạch chân sẵn $4$ từ khóa đắt nhất trong khổ thơ là viết một mạch $20$ phút cực mượt.',
      chuyenKhtn:
        'Chú trọng phát hiện độ "nén" của ngôn từ (một chữ gợi nhiều tầng nghĩa) và giọng điệu riêng của bài thơ.',
    },
    practiceHints: [
      {
        problem:
          'Khi gặp câu thơ có từ láy "chênh vênh", "xao xác" hoặc "lặng lẽ", cần khai thác mấy lớp nghĩa để không bị nông?',
        hint1: 'Lớp 1: Miêu tả trạng thái bên ngoài của cảnh vật/âm thanh.',
        hint2: 'Lớp 2: Phản chiếu tâm trạng bên trong của nhân vật trữ tình (tả cảnh ngụ tình).',
        solution:
          'Luôn khai thác **2 lớp nghĩa**: (1) Lớp tả thực: gợi hình ảnh/âm thanh sinh động của cảnh vật; (2) Lớp tâm trạng: bộc lộ cảm xúc sâu kín (bâng khuâng, lắng đọng hay xót xa) của chủ thể trữ tình.',
        level: 'Sở HN',
      },
    ],
  },

  'van-10': {
    topicId: 'van-10',
    targetTrack: 'both',
    intuition15s:
      'Viết đoạn $200$ chữ phân tích nhân vật trong một truyện ngắn lạ rất dễ bị rơi vào bẫy "kể lại câu chuyện". Cách chữa triệt để là chia nhân vật thành **2 nét phẩm chất/tâm trạng rõ rệt** (mỗi nét chọn 1 hành động + 1 lời thoại/chi tiết nhỏ đắt nhất để bình), rồi chốt bằng **nghệ thuật xây dựng nhân vật** (ngôi kể, miêu tả tâm lý, tình huống truyện)!',
    whyFormulaWorks:
      'Barem NLVH Truyện chấm điểm vào: (1) Gọi tên chính xác các nét tính cách/diễn biến tâm lý nhân vật; (2) Chọn lọc chi tiết tiêu biểu để phân tích (không tóm tắt tràn lan); (3) Chỉ ra đặc sắc nghệ thuật xây dựng nhân vật và thông điệp tác giả gửi gắm.',
    triggers: [
      'Đề hỏi "Phân tích vẻ đẹp nhân vật A trong đoạn trích" → gom ngay $2$ nét phẩm chất cốt lõi (ví dụ: giàu tình thương + giàu lòng tự trọng) kèm dẫn chứng hành động/lời nói.',
      'Đề hỏi "Phân tích diễn biến tâm trạng nhân vật A" → đi theo trục thời gian: Trước biến cố $\\rightarrow$ Khi gặp thử thách $\\rightarrow$ Sau khi nhận ra bài học.',
      'Đề hỏi "Phân tích ý nghĩa nhan đề / chi tiết kết thúc" → phân tích nghĩa đen $\\rightarrow$ nghĩa biểu tượng $\\rightarrow$ vai trò làm nổi bật nhân vật và chủ đề.',
    ],
    preconditions: [
      'Tuyệt đối KHÔNG dành quá $2$ câu để tóm tắt hoàn cảnh truyện; toàn bộ phần thân phải tập trung bình giá phẩm chất và nghệ thuật.',
      'Luôn có ít nhất $1$ câu đánh giá nghệ thuật tự sự (tình huống truyện, ngôi kể, cách khắc họa tâm lý qua cử chỉ/lời thoại, ngôn ngữ mộc mạc).',
    ],
    falseTriggers: [
      {
        cue: 'Kể lại toàn bộ diễn biến truyện từ đầu đến cuối rồi thêm đúng 1 câu "Qua đó thấy nhân vật rất tốt bụng"',
        whyTrap: 'Mắc lỗi nặng "kể thay phân tích", thường chỉ đạt tối đa $0{,}75 - 1{,}0/2{,}0$đ.',
        doInstead: 'Nêu thẳng luận điểm tính cách TRƯỚC, rồi mới lồng chi tiết hành động làm bằng chứng minh họa.',
      },
    ],
    keyLemmas: [
      'Công thức 200 chữ Nhân vật: Mở đoạn (giới thiệu) → Phẩm chất 1 + Chi tiết → Phẩm chất 2 + Chi tiết → Nghệ thuật xây dựng nhân vật & Thông điệp',
      'Bộ từ khóa nghệ thuật truyện: Tình huống truyện tự nhiên | Ngôi kể phù hợp | Miêu tả tâm lý tinh tế qua cử chỉ, lời thoại | Chi tiết đắt giá',
    ],
    workedExample: {
      title: 'Tách 2 nét phẩm chất + nghệ thuật tự sự cho đoạn 200 chữ về Truyện',
      problem:
        'Giả sử trong một truyện ngắn, cậu bé An nhặt được chiếc ví trên đường đi học về, dù nhà nghèo và đang rất muốn mua đôi giày mới nhưng cậu vẫn đứng chờ dưới mưa gần một tiếng để trả lại cho cô lao công. Lập dàn ý 4 bước viết đoạn $200$ chữ phân tích vẻ đẹp nhân vật An.',
      steps: [
        {
          expr: 'Bước 1 (Mở đoạn): Giới thiệu tác giả, truyện ngắn và khẳng định An là hình ảnh đẹp về sự trung thực và tấm lòng nhân hậu.',
          why: 'Chốt đúng $2$ nét phẩm chất trọng tâm làm xương sống cho toàn đoạn.',
        },
        {
          expr: 'Bước 2 (Phẩm chất 1 — Trung thực, vượt qua cám dỗ): Phân tích sự giằng co tâm lý giữa ước mơ "đôi giày mới" của cậu bé nghèo với quyết định kiên quyết trả lại chiếc ví',
          why: 'Làm nổi bật thử thách càng lớn (đang thiếu thốn) thì sự trung thực càng sáng giá — không kể lại đơn thuần.',
        },
        {
          expr: 'Bước 3 (Phẩm chất 2 — Nhân hậu, giàu lòng trắc ẩn): Bình chi tiết đắt giá "đứng chờ dưới mưa gần một tiếng" khi nghĩ đến nỗi lo mất tiền của cô lao công',
          why: 'Gắn hành động cụ thể với vẻ đẹp biết đặt mình vào nỗi vất vả của người khác.',
        },
        {
          expr: 'Bước 4 (Nghệ thuật & Kết): Tình huống thử thách đời thường, cách khắc họa tâm lý tinh tế qua hành động giàu sức gợi; gửi gắm bài học sống tử tế từ những điều nhỏ nhất.',
          why: 'Khóa trọn điểm nghệ thuật xây dựng nhân vật và giá trị nhân văn của truyện.',
        },
      ],
      finalCheck:
        'Bố cục chặt chẽ, không kể lể, mỗi nét tính cách gắn đúng một chi tiết nghệ thuật đắt giá.',
    },
    rubricTraps: [
      'Kể lại cốt truyện dài dòng chiếm quá nửa đoạn văn (-0,75đ).',
      'Quên nhận xét về nghệ thuật xây dựng nhân vật (ngôi kể, tình huống, ngôn ngữ đối thoại) (-0,25đ).',
      'Suy diễn phẩm chất không có trong đoạn trích ngữ liệu.',
    ],
    examScaling: {
      soHaNoi:
        'Nếu đề Sở HN chọn ngữ liệu Truyện ngắn ở Phần Đọc hiểu thì Câu 1 Phần II ($2{,}0$đ) gần như chắc chắn hỏi phân tích nhân vật hoặc chi tiết.',
      chuyenKhtn:
        'Chú trọng khả năng đọc vị diễn biến tâm lý phức tạp và ý nghĩa biểu tượng của chi tiết nghệ thuật.',
    },
    practiceHints: [
      {
        problem:
          'Viết $1$ câu đánh giá nghệ thuật xây dựng nhân vật đạt điểm tối đa cho một truyện ngắn gia đình kể theo ngôi thứ nhất.',
        hint1: 'Kết hợp 3 yếu tố: ngôi kể thứ nhất + tình huống đời thường + miêu tả nội tâm qua cử chỉ nhỏ.',
        hint2: 'Gắn nghệ thuật đó với hiệu quả tác động tới người đọc.',
        solution:
          'Thành công của đoạn trích đến từ việc lựa chọn ngôi kể thứ nhất chân thực, đặt nhân vật vào tình huống đời thường gần gũi và khắc họa tinh tế diễn biến nội tâm qua những cử chỉ, lời thoại mộc mạc mà giàu sức ám ảnh.',
        level: 'Sở HN',
      },
    ],
  },

  'van-11': {
    topicId: 'van-11',
    targetTrack: 'both',
    intuition15s:
      'Bài văn Nghị luận Xã hội ($4{,}0$đ — khoảng $400 - 600$ chữ) theo chương trình 2018 chỉ rơi vào đúng 2 dạng lớn: **Dạng 1 (Tư tưởng đạo lý / Phẩm chất)** hỏi "Tại sao cần X?" (cốt lõi là Giải thích $\\rightarrow$ Bàn luận/Biểu hiện/Ý nghĩa $\\rightarrow$ Phản đề $\\rightarrow$ Bài học); và **Dạng 2 (Vấn đề đời sống – Giải pháp)** hỏi "Làm sao khắc phục Y?" (cốt lõi là Thực trạng $\\rightarrow$ Nguyên nhân $\\rightarrow$ Hậu quả $\\rightarrow$ **Hệ thống 3 Giải pháp khả thi**)!',
    whyFormulaWorks:
      'Rất nhiều học sinh mất $1{,}0 - 1{,}5$đ ở bài NLXH $4{,}0$đ vì viết Dạng 2 (Vấn đề – Giải pháp, ví dụ nghiện mạng xã hội, áp lực đồng trang lứa, ô nhiễm) nhưng lại loay hoay kể hậu quả quá dài mà phần **Giải pháp** chỉ viết hời hợt 3 dòng! Chia đúng tỉ trọng dung lượng theo từng dạng là bí quyết chạm $3{,}5/4{,}0$đ.',
    triggers: [
      'Đề hỏi về phẩm chất, giá trị sống (lòng kiên trì, sự tử tế, lắng nghe, bản lĩnh vượt thất bại) → dùng khung **Dạng 1 (Tư tưởng đạo lý)**.',
      'Đề hỏi "Viết bài văn trình bày giải pháp cho vấn đề..." hoặc về một hiện tượng cần khắc phục (bạo lực học đường, trì hoãn, lệ thuộc AI, rác thải nhựa) → dùng khung **Dạng 2 (Vấn đề – Giải pháp)**, dành ít nhất **40–50% thân bài cho hệ thống Giải pháp**!',
    ],
    preconditions: [
      'Bắt buộc trình bày dưới dạng **BÀI VĂN HOÀN CHỈNH** (tách đoạn rõ ràng: Mở bài, từng luận điểm Thân bài, Kết bài — mỗi ý lớn xuống dòng lùi đầu dòng rõ nét).',
      'Dạng 2 phải có **ít nhất 3 giải pháp cụ thể, phân tầng rõ chủ thể** (Bản thân học sinh $\\rightarrow$ Gia đình/Nhà trường $\\rightarrow$ Cộng đồng/Xã hội) và nêu rõ cách làm + công cụ/bước thực hiện!',
    ],
    falseTriggers: [
      {
        cue: 'Gặp đề "Giải pháp khắc phục thói quen trì hoãn ở học sinh" nhưng viết giải pháp chung chung: "Học sinh cần chăm chỉ hơn, cố gắng không trì hoãn nữa"',
        whyTrap: 'Đó là khẩu hiệu vòng tròn, không phải giải pháp khả thi! Giám khảo chấm rất thấp.',
        doInstead: 'Nêu giải pháp có tên phương pháp cụ thể: chia nhỏ mục tiêu lớn thành chặng $25$ phút (Pomodoro), tắt thông báo điện thoại khi học, viết danh sách 3 việc ưu tiên mỗi tối.',
      },
    ],
    keyLemmas: [
      'Dạng 1 (Tư tưởng đạo lý): Giải thích → Biểu hiện & Vai trò (2–3 luận điểm) → Bằng chứng → Phản đề → Bài học',
      'Dạng 2 (Vấn đề – Giải pháp): Thực trạng & Nguyên nhân/Hậu quả (gọn) → Phản bác quan điểm sai → 3 Giải pháp phân tầng (Cá nhân / Gia đình–Nhà trường / Xã hội)',
    ],
    workedExample: {
      title: 'Khung 3 Giải pháp phân tầng chuẩn GDPT 2018 cho đề "Khắc phục thói quen trì hoãn"',
      problem:
        'Xây dựng phần trọng tâm (Giải pháp) cho bài văn NLXH $4{,}0$đ với đề bài: "Trình bày suy nghĩ và giải pháp giúp học sinh lớp 9 vượt qua thói quen trì hoãn trong học tập".',
      steps: [
        {
          expr: 'Giải pháp 1 — Từ bản thân học sinh (Cốt lõi): Áp dụng quy tắc "5 phút khởi động" & chia nhỏ bài tập lớn thành từng mục tiêu 25 phút không chạm điện thoại',
          why: 'Giải pháp cá nhân phải trực tiếp đánh trúng nguyên nhân (ngại việc khó + sao nhãng thiết bị) và học sinh làm được ngay.',
        },
        {
          expr: 'Giải pháp 2 — Từ bạn bè & môi trường học: Lập nhóm học 2–3 bạn cùng kiểm tra tiến độ cuối ngày (trách nhiệm đồng hành) và dọn gọn góc học tập',
          why: 'Tạo cơ chế kỷ luật tích cực từ môi trường xung quanh thay vì chỉ dựa vào ý chí nhất thời.',
        },
        {
          expr: 'Giải pháp 3 — Từ gia đình & nhà trường: Cha mẹ, thầy cô đồng hành đặt lộ trình vừa sức và ghi nhận tiến bộ nhỏ thay vì chỉ tạo áp lực điểm số',
          why: 'Gỡ nút thắt tâm lý "sợ thất bại nên trì hoãn" từ phía người lớn, hoàn thiện bức tranh giải pháp đa chiều.',
        },
      ],
      finalCheck:
        'Ba giải pháp phân rõ 3 cấp độ, có cách làm cụ thể và lý giải vì sao giải pháp đó hiệu quả — ăn trọn phần điểm giải pháp của Dạng 2.',
    },
    rubricTraps: [
      'Không tách đoạn rõ ràng, viết dồn toàn bộ bài văn thành 1 khối chữ đặc (-0,5đ bố cục).',
      'Thiếu phần **Phản đề / Đối thoại với ý kiến trái chiều** (ví dụ phân biệt giữa "trì hoãn" với "nghỉ ngơi hợp lý để tái tạo sức") (-0,5đ).',
      'Ở Dạng 2, viết Thực trạng – Hậu quả dài $1$ trang mà Giải pháp chỉ viết vỏn vẹn $5$ dòng.',
    ],
    examScaling: {
      soHaNoi:
        'Bài văn NLXH chiếm tới **$4{,}0/10$ điểm** — đây là "trận đánh quyết định" phân loại điểm $8{,}5+$ của đề Ngữ văn Sở HN 2018!',
      chuyenKhtn:
        'Rất chuộng các vấn đề tư duy sâu (đối thoại 2 chiều, góc nhìn phản biện, chiều sâu trải nghiệm cá nhân).',
    },
    practiceHints: [
      {
        problem:
          'Với đề NLXH về "Lòng dũng cảm", hãy viết 2 câu **Phản đề** sắc sảo để bài không bị một chiều.',
        hint1: 'Phê phán thái độ trái ngược (hèn nhát, thờ ơ trước cái xấu).',
        hint2: 'Đồng thời phân biệt ranh giới giữa "dũng cảm" với "liều lĩnh, bất chấp lý trí".',
        solution:
          'Tuy nhiên, bên cạnh những tấm gương dũng cảm, vẫn còn không ít người sống thu mình, thờ ơ hoặc né tránh trách nhiệm trước cái sai. Đồng thời, cần phân biệt rạch ròi giữa lòng dũng cảm có lý trí với sự liều lĩnh, bốc đồng bất chấp an toàn bản thân và cộng đồng.',
        level: 'Sở HN',
      },
    ],
  },

  'van-12': {
    topicId: 'van-12',
    targetTrack: 'both',
    intuition15s:
      'Một bài văn NLXH có thể co giãn linh hoạt từ **$400$ chữ** (khoảng $1$ mặt giấy thi, khi đề Sở HN quy định giới hạn) đến **$600-700$ chữ** ($1{,}5-2$ mặt giấy, khi viết sâu cho điểm $9+$) bằng cách điều chỉnh đúng 3 van: số lượng luận điểm Thân bài ($2$ hay $3$), độ sâu của phần Bằng chứng (1 hay 2 dẫn chứng), và độ rộng của phần Phản biện!',
    whyFormulaWorks:
      'Học sinh hay bị hai cực đoan: hoặc viết quá dài ($3$ trang) khiến cháy giờ, hoặc viết cụt lủn ($250$ chữ) thiếu sức nặng. Biết rõ "bản đồ số dòng" cho từng đoạn giúp bạn kiểm soát chuẩn xác đồng hồ và tốc độ viết tay trong $60$ phút.',
    triggers: [
      'Đề ghi rõ "khoảng $400$ chữ" → giữ chuẩn $40 - 48$ dòng giấy thi (tương đương $1{,}2 - 1{,}5$ trang giấy thi chuẩn, khoảng $420 - 500$ chữ).',
      'Đề ghi "viết bài văn nghị luận xã hội" (không chốt cứng số chữ) → triển khai đầy đặn $1{,}5 - 2$ trang giấy thi với $6$ đoạn rõ ràng.',
    ],
    preconditions: [
      'Mỗi đoạn Thân bài BẮT BUỘC mở đầu bằng một **câu chủ đề (luận điểm)** rõ ràng (ví dụ: *"Trước hết, ..."*, *"Không dừng lại ở đó, ..."*, *"Tuy nhiên, ..."*) để giám khảo quét mắt $10$ giây thấy ngay toàn bộ cấu trúc bài!',
      'Đảm bảo đúng tỉ lệ vàng: Mở bài ($8\\%$) – Giải thích/Thực trạng ($15\\%$) – Bàn luận/Giải pháp + Bằng chứng ($55\\%$) – Phản đề & Bài học ($14\\%$) – Kết bài ($8\\%$).',
    ],
    falseTriggers: [
      {
        cue: 'Cố kéo dài bài văn bằng cách lặp đi lặp lại cùng một ý bằng nhiều từ đồng nghĩa',
        whyTrap: 'Làm loãng mạch lập luận và khiến người chấm thấy bài thiếu chiều sâu.',
        doInstead: 'Muốn mở rộng dung lượng đúng chất, hãy thêm **câu phân tích cơ chế ("Tại sao lại như vậy?")** và **1 góc nhìn phản biện đối thoại**.',
      },
    ],
    keyLemmas: [
      'Bản đồ 6 đoạn chuẩn (450–600 chữ): Mở (4 dòng) | Giải thích (6 dòng) | Luận điểm 1+2 (16 dòng) | Bằng chứng (8 dòng) | Phản đề & Bài học (10 dòng) | Kết (4 dòng)',
      'Công thức 1 đoạn Thân bài chặt: Câu luận điểm → Lý giải "Vì sao?" → Ví dụ ngắn → Câu chốt đoạn',
    ],
    workedExample: {
      title: 'Kỹ thuật co giãn 1 luận điểm từ bản 400 chữ lên bản 600 chữ',
      problem:
        'Mở rộng luận điểm: "Biết lắng nghe giúp gắn kết các mối quan hệ" thành một đoạn Thân bài chuẩn điểm $9+$ gồm 4 bước logic.',
      steps: [
        {
          expr: 'Bước 1 (Câu luận điểm): Trước hết, biết lắng nghe chân thành là cây cầu bền vững nhất nối gần khoảng cách giữa con người với con người.',
          why: 'Đặt câu chủ đề ngắn, sáng rõ ở đầu đoạn để giám khảo chấm ngay ý luận điểm.',
        },
        {
          expr: 'Bước 2 (Lý giải cơ chế "Vì sao?"): Khi ta tạm gác cái tôi để nghe trọn vẹn câu chuyện của cha mẹ hay bạn bè, người đối diện cảm nhận được sự tôn trọng và thấu hiểu, từ đó cởi bỏ rào cản phòng vệ.',
          why: 'Giải thích cơ chế tâm lý đứng sau nhận định — đây là bước tạo chiều sâu khác biệt giữa bài $7$đ và bài $9$đ.',
        },
        {
          expr: 'Bước 3 (Phản chiếu đời sống thực): Ngược lại, trong nhiều gia đình hiện nay, khoảng cách thế hệ nảy sinh không phải vì thiếu tình thương mà bởi ai cũng chỉ muốn nói phần đúng của mình mà quên dừng lại nghe nhau.',
          why: 'Đặt vào tình huống đời thực ai cũng từng trải qua để tăng sức thuyết phục tự nhiên.',
        },
        {
          expr: 'Bước 4 (Chốt chuyển mạch): Bởi vậy, sự im lặng lắng nghe đôi khi còn mang sức mạnh chữa lành lớn hơn hàng trăm lời khuyên vội vã.',
          why: 'Chốt đoạn bằng một câu giàu dư âm, tạo đà sang luận điểm tiếp theo.',
        },
      ],
      finalCheck:
        'Đoạn văn dài khoảng $110$ chữ ($10$ dòng), đủ cả 4 nhịp logic mà không một chữ thừa.',
    },
    rubricTraps: [
      'Đầu các đoạn Thân bài không có từ chuyển ý hoặc câu chủ đề rõ ràng khiến bài rời rạc.',
      'Phần Giải thích khái niệm viết quá dài ($15$ dòng) trong khi phần Bàn luận/Giải pháp lại ngắn cụt.',
      'Không có dẫn chứng thực tế tiêu biểu minh họa cho luận điểm (-0,5đ đến -0,75đ).',
    ],
    examScaling: {
      soHaNoi:
        'Kỹ thuật bản đồ 6 đoạn giúp kiểm soát chắc tay trong $60$ phút để đạt $3{,}25 - 3{,}75/4{,}0$đ bài NLXH.',
      chuyenKhtn:
        'Thêm một đoạn nhỏ đối thoại trực tiếp với quan điểm trái chiều giúp bài văn đạt độ sắc sảo nổi bật.',
    },
    practiceHints: [
      {
        problem:
          'Nếu còn đúng $15$ phút mà bạn mới viết xong phần Bàn luận + Bằng chứng của bài NLXH, bạn nên xử lý phần còn lại thế nào để không bị mất điểm nặng?',
        hint1: 'Bắt buộc phải còn đủ 3 phần: Phản đề gọn, Bài học hành động và Kết bài.',
        hint2: 'Co mỗi phần lại thành 1 đoạn ngắn $4 - 5$ dòng nhưng vẫn đủ từ khóa barem.',
        solution:
          'Dành $5$ phút viết gọn đoạn Phản đề + mở rộng (4–5 dòng), $5$ phút viết đoạn Bài học nhận thức & hành động (4–5 dòng), $3$ phút viết Kết bài chốt vấn đề (3–4 dòng), và $2$ phút đọc soát toàn bài. Tuyệt đối không bỏ Kết bài!',
        level: 'Sở HN',
      },
    ],
  },

  'van-13': {
    topicId: 'van-13',
    targetTrack: 'both',
    intuition15s:
      'Một dẫn chứng NLXH "đắt giá" không cần kể tiểu sử dài nửa trang! Hãy dùng **Công thức 3 câu**: Câu 1 **Gọi đúng tên nhân vật/sự kiện thật** + bối cảnh; Câu 2 **Nêu đúng 1 hành động/thành quả tiêu biểu nhất** khớp với chủ đề; Câu 3 **Bình ngược lại vấn đề nghị luận** ("Tấm gương ấy cho thấy..."). Chỉ 5 dòng mà ăn trọn $0{,}75 - 1{,}0$đ bằng chứng!',
    whyFormulaWorks:
      'Barem chấm bằng chứng NLXH yêu cầu 3 tiêu chí: **Xác thực** (nhân vật/sự kiện có thật, mới mẻ, không bịa), **Tiêu biểu** (đúng trọng tâm chủ đề), và **Có phân tích gắn kết** (chứ không kể xong để đó). Công thức 3 câu đáp ứng gọn cả 3 tiêu chí trong đúng 60–80 chữ.',
    triggers: [
      'Đề về **Nghị lực vượt nghịch cảnh / Tự học / Khát vọng vươn lên** → dùng dẫn chứng thực tế học sinh vùng cao vượt khó đỗ thủ khoa, vận động viên Paralympic Lê Văn Công, hay nhà giáo Nguyễn Ngọc Ký.',
      'Đề về **Trách nhiệm cộng đồng / Lòng nhân ái / Bảo vệ môi trường** → dùng các chiến dịch tình nguyện xanh (Sài Gòn Xanh, Hà Nội Xanh), hay cộng đồng hiến máu/cứu trợ đồng bào vùng bão lũ 2024.',
      'Đề về **Khoa học – Sáng tạo – Bản lĩnh thời đại số** → dùng các đội tuyển Olympic Toán/Tin học Việt Nam giành HCV quốc tế, hoặc nhà khoa học trẻ Việt Nam nghiên cứu AI/y sinh.',
    ],
    preconditions: [
      'CHỈ dùng dẫn chứng bạn nhớ chính xác tên người, tên sự kiện và bối cảnh (nếu quên chính xác năm/con số lẻ thì viết khái quát đúng sự thật như "trong những năm gần đây", tuyệt đối KHÔNG bịa số liệu!).',
      'Tránh lạm dụng quá nhiều nhân vật xa lạ không liên quan; chỉ cần $1 - 2$ dẫn chứng thật sắc và phân tích kỹ.',
    ],
    falseTriggers: [
      {
        cue: 'Kể lể cả tiểu sử Nick Vujicic hay Thomas Edison dài $15$ dòng nhưng không có câu chốt gắn vào đề bài',
        whyTrap: 'Dẫn chứng quá cũ kỹ dễ gây nhàm và kể dài dòng không phân tích làm mất cân đối toàn bài.',
        doInstead: 'Ưu tiên $1$ dẫn chứng đương đại gần gũi (Việt Nam 2023–2026) trình bày đúng $3$ câu: Nêu tên $\\rightarrow$ Hành động $\\rightarrow$ Bình luận.',
      },
    ],
    keyLemmas: [
      'Công thức 3 câu Bằng chứng: [Ai / Sự kiện nào] → [Đã làm hành động cụ thể gì] → [Chứng minh điều gì cho luận điểm]',
      '3 tiêu chí bằng chứng 1,0đ: Xác thực + Mới mẻ, gần gũi + Được phân tích gắn với luận điểm',
    ],
    workedExample: {
      title: 'Viết bằng chứng chuẩn 3 câu cho đề "Trách nhiệm của người trẻ với môi trường"',
      problem:
        'Áp dụng công thức 3 câu đưa dẫn chứng nhóm tình nguyện "Hà Nội Xanh / Sài Gòn Xanh" vào bài văn NLXH về trách nhiệm cộng đồng của thế hệ trẻ.',
      steps: [
        {
          expr: 'Câu 1 (Gọi tên & bối cảnh): Một minh chứng sống động cho tinh thần dấn thân của người trẻ hôm nay là hành trình của các nhóm tình nguyện "Sài Gòn Xanh" và "Hà Nội Xanh".',
          why: 'Nêu thẳng tên tổ chức thật, đương đại và gắn ngay với từ khóa chủ đề "tinh thần dấn thân".',
        },
        {
          expr: 'Câu 2 (Hành động cụ thể): Không ngại bùn lầy hay mùi hôi nồng nặc, hàng trăm bạn trẻ đã trực tiếp lội xuống những con kênh đen kịt rác thải để vớt sạch hàng tấn rác nhựa, trả lại dòng chảy trong lành cho phố phường.',
          why: 'Chọn đúng chi tiết hành động giàu sức lay động thay vì liệt kê lan man.',
        },
        {
          expr: 'Câu 3 (Bình gắn luận điểm): Hành động bền bỉ ấy chứng minh rằng trách nhiệm cộng đồng không nằm ở những lời kêu gọi trên mạng xã hội, mà bắt đầu từ đôi tay sẵn sàng xắn áo hành động vì cuộc sống chung.',
          why: 'Rút ra ý nghĩa khái quát móc nối trực tiếp vào luận điểm của bài văn.',
        },
      ],
      finalCheck:
        'Đúng 3 câu ($\\approx 85$ chữ), chân thực, giàu cảm xúc và khớp $100\\%$ với yêu cầu phân tích bằng chứng.',
    },
    rubricTraps: [
      'Nhầm tên nhân vật, nhầm sự kiện hoặc bịa đặt số liệu dẫn chứng (-0,5đ).',
      'Kể tên hàng loạt nhân vật kiểu liệt kê ("như Bác Hồ, Edison, Bill Gates...") mà không phân tích sâu một trường hợp nào.',
      'Dùng dẫn chứng văn học (nhân vật hư cấu trong truyện) thay thế hoàn toàn cho dẫn chứng đời sống thực trong bài NLXH.',
    ],
    examScaling: {
      soHaNoi:
        'Sở hữu ngân hàng $6 - 8$ dẫn chứng "đa năng" xoay quanh 4 trục (Nghị lực – Nhân ái – Tri thức/Sáng tạo – Môi trường/Cộng đồng) là bạn ứng biến được $95\\%$ mọi đề NLXH.',
      chuyenKhtn:
        'Rất khuyến khích dẫn chứng về khoa học, lịch sử tư tưởng hoặc những câu chuyện đời sống tinh tế có góc nhìn sâu.',
    },
    practiceHints: [
      {
        problem:
          'Viết $3$ câu bằng chứng về tinh thần kiên trì theo đuổi đam mê toán học/khoa học của một nhân vật có thật mà em biết.',
        hint1: 'Có thể chọn GS. Ngô Bảo Châu hoặc tấm gương học sinh Việt Nam chinh phục IMO.',
        hint2: 'Đảm bảo đủ 3 câu: Giới thiệu tên + Hành động bền bỉ vượt khó + Câu bình nối về chủ đề kiên trì.',
        solution:
          'Nhắc đến bản lĩnh kiên trì chinh phục tri thức, không thể không kể tới Giáo sư Ngô Bảo Châu — người Việt Nam đầu tiên giành Huy chương Fields danh giá. Để chứng minh thành công Bổ đề cơ bản vốn làm đau đầu giới toán học thế giới suốt nhiều thập kỷ, ông đã âm thầm theo đuổi nghiên cứu bền bỉ qua nhiều năm tháng đầy thử thách và những lúc tưởng chừng bế tắc. Thành quả ấy khẳng định rằng tài năng chỉ thực sự tỏa sáng khi được nuôi dưỡng bằng sự bền bỉ và niềm đam mê không bỏ cuộc.',
        level: 'Sở HN',
      },
    ],
  },

  'van-14': {
    topicId: 'van-14',
    targetTrack: 'both',
    intuition15s:
      'Trong phòng thi $120$ phút Ngữ văn, $1{,}0 - 1{,}5$ điểm thường rơi vãi không phải vì bạn không biết làm, mà vì **cháy giờ ở bài NLXH**, **nháp dàn ý không kỹ nên viết lặp ý**, hoặc **mắc lỗi hình thức ngớ ngẩn** (tách đoạn câu $200$ chữ, quên câu chốt Kết bài, sai chính tả tên tác giả). Chỉ cần dành đúng **3 phút nháp dàn ý khung xương** và bám chặt $4$ mốc đồng hồ là bảo toàn trọn điểm!',
    whyFormulaWorks:
      'Viết ngay không lập dàn ý khiến não vừa phải nghĩ ý vừa phải chọn từ, rất dễ lạc đề hoặc bỏ sót ý barem (như Phản đề hay Nghệ thuật). Dành $3$ phút gạch $5$ từ khóa khung xương ra nháp thực chất giúp bạn viết nhanh hơn $15$ phút và bài văn mạch lạc hơn hẳn.',
    triggers: [
      'Vừa nhận đề (Phút 0–3) → đọc kỹ TOÀN BỘ đề (đọc câu hỏi trước, ngữ liệu sau), gạch chân mọi yêu cầu phụ (số chữ, đoạn văn/bài văn, yêu cầu Tiếng Việt).',
      'Phút 3–30 → dứt điểm trọn vẹn $5$ câu Đọc hiểu (không dây dưa quá phút 32!).',
      'Phút 30–55 → hoàn thành Đoạn NLVH $200$ chữ (kiểm tra đúng 1 đoạn duy nhất).',
      'Phút 55–113 → nháp dàn ý $3$ phút + viết trọn vẹn Bài NLXH $4{,}0$đ.',
      'Phút 113–120 → rà soát 6 lỗi oan trong checklist trước khi nộp bài.',
    ],
    preconditions: [
      'Mang đồng hồ đeo tay kim/số thông thường (đúng quy chế) để chủ động canh $4$ mốc thời gian trên bàn thi.',
      'Chữ viết sạch sẽ, rõ nét, không tẩy xóa lem nhem (nếu viết sai chỉ gạch ngang 1 nét mảnh bằng thước).',
    ],
    falseTriggers: [
      {
        cue: 'Thấy câu Đọc hiểu dễ nên viết thật dài cho chắc ăn, tới phút 50 mới xong Phần I',
        whyTrap: 'Còn lại $70$ phút cho $6{,}0$ điểm Viết — chắc chắn phải viết vội bài NLXH $4{,}0$đ và mất sạch chiều sâu!',
        doInstead: 'Khóa trần thời gian Đọc hiểu tối đa $30$ phút; câu nào ngắn trả lời thẳng vào từ khóa.',
      },
    ],
    keyLemmas: [
      '4 mốc đồng hồ 120p: Phút 30 (Xong Đọc hiểu) → Phút 55 (Xong 200 chữ) → Phút 113 (Xong NLXH) → Phút 120 (Rà soát)',
      'Checklist 5 lỗi oan cuối giờ: Tên tác giả/tác phẩm | 1 đoạn 200 chữ | Yêu cầu Tiếng Việt | Đủ Kết bài | Chính tả & dấu câu',
    ],
    workedExample: {
      title: 'Quy trình nháp dàn ý 3 phút chuẩn cho Bài NLXH 4,0 điểm',
      problem:
        'Trình bày tờ giấy nháp mẫu đúng $3$ phút cho đề NLXH: "Ý nghĩa của việc giữ gìn sự trung thực trong học tập".',
      steps: [
        {
          expr: 'Phút 1 (Giải thích & Luận điểm): Trung thực = làm thật, học thật, không gian lận. 2 ý: (1) Tạo nền tảng kiến thức thật; (2) Xây dựng lòng tự trọng & niềm tin xã hội',
          why: 'Chốt sẵn 2 mũi nhọn bàn luận để lúc viết không bị trùng ý.',
        },
        {
          expr: 'Phút 2 (Bằng chứng & Phản đề): Dẫn chứng tấm gương tự học/thi cử nghiêm túc + Phản đề (bệnh thành tích, chép bài, lạm dụng AI giải hộ)',
          why: 'Chuẩn bị sẵn dẫn chứng và góc nhìn phản biện thực tế sát đời sống học sinh.',
        },
        {
          expr: 'Phút 3 (Bài học & Chốt): Học sinh rèn thói quen tự làm bài, chấp nhận điểm thật để tiến bộ thật → Kết hô ứng "giá trị thật tạo tương lai bền vững"',
          why: 'Khóa sẵn câu kết bài trước khi viết để dù còn $5$ phút cuối vẫn hạ cánh an toàn, tròn trịa.',
        },
      ],
      finalCheck:
        'Toàn bộ bản nháp chỉ khoảng $8$ dòng từ khóa nhưng bao phủ $100\\%$ mọi ô điểm của barem $4{,}0$đ.',
    },
    rubricTraps: [
      'Viết sai chính tả các từ quen thuộc (d/gi/r, s/x, hỏi/ngã) và tên riêng tác giả (-0,25đ đến -0,5đ).',
      'Bỏ trống hoặc viết Kết bài $1$ dòng cụt lủn do hết giờ.',
      'Quên đánh số câu rõ ràng (Câu 1, Câu 2...) ở Phần Đọc hiểu.',
    ],
    examScaling: {
      soHaNoi:
        'Kỷ luật thời gian và checklist $7$ phút cuối là vũ khí thầm lặng giúp giữ chắc $0{,}5 - 1{,}0$đ phòng thi mà không cần học thêm chữ nào.',
      chuyenKhtn:
        'Giúp cân bằng thời gian giữa phần Trắc nghiệm Tiếng Việt, Đọc hiểu và bài Nghị luận chuyên sâu.',
    },
    practiceHints: [
      {
        problem:
          'Nếu ở phút 115 khi đọc rà soát, bạn phát hiện mình đã lỡ tách đoạn trong bài viết ĐOẠN VĂN $200$ chữ ở dòng thứ 10, bạn nên xử lý thế nào?',
        hint1: 'Không được xóa cả nửa bài viết lại vì không kịp giờ.',
        hint2: 'Dùng ký hiệu nối đoạn chuẩn hoặc mũi tên ghi chú gọn để giữ nguyên toàn bộ nội dung mà sửa lỗi hình thức, hoặc quan trọng hơn là phòng ngừa tuyệt đối từ lúc viết!',
        solution:
          'Tuyệt đối không gạch xóa cả đoạn cuối. Nếu lỡ xuống dòng ở giữa mà dòng trên còn khoảng trống nhỏ, hãy giữ sạch giấy thi và rút kinh nghiệm phòng ngừa ngay từ đầu bằng cách ghi chữ **"1 ĐOẠN"** thật to trên đầu tờ nháp trước khi viết Câu 1 Phần II.',
        level: 'Sở HN',
      },
    ],
  },

  'sh-1': {
    topicId: 'sh-1',
    targetTrack: 'khtn',
    intuition15s:
      'Thuật toán Euclid tìm $\\gcd(a, b)$ giống như cắt dần miếng gỗ lớn theo chiều dài miếng gỗ nhỏ: vì mọi ước chung của $a$ và $b$ cũng là ước chung của $b$ và số dư $r = a - bq$, ta cứ thay $(a, b) \\to (b, r)$ cho đến khi số dư về $0$! Và định lý Bézout khẳng định mọi tổ hợp $ax + by$ nhỏ nhất dương chính bằng đúng $d = \\gcd(a, b)$.',
    whyFormulaWorks:
      'Nếu $d \\mid a$ và $d \\mid b$ thì $d \\mid (a - bq) = r$; ngược lại nếu $d \\mid b$ và $d \\mid r$ thì $d \\mid (bq + r) = a$. Vậy tập ước chung của $(a, b)$ trùng khít với tập ước chung của $(b, r)$, nên $\\gcd(a, b) = \\gcd(b, r)$. Truy ngược các phép chia Euclid ta biểu diễn được $d = ax + by$ ($x, y \\in \\mathbb{Z}$), từ đó suy ra bổ đề Gauss: nếu $a \\mid bc$ và $\\gcd(a, b) = 1$ thì $a \\mid c$.',
    triggers: [
      'Đề hỏi chứng minh phân số $\\frac{2n+1}{3n+2}$ tối giản hoặc tìm $\\gcd(2n+1, 5n+3)$ → đặt $d = \\gcd$, khử biến $n$ bằng tổ hợp tuyến tính $aA + bB$ chia hết cho $d$!',
      'Đề cho $a, b$ thỏa mãn đẳng thức tích $ab = c^2$ kèm $\\gcd(a, b) = 1$ → kết luận ngay cả $a$ và $b$ đều là số chính phương (hệ quả vàng của nguyên tố cùng nhau)!',
      'Đề cho $p \\mid ab$ với $p$ nguyên tố → bắt buộc $p \\mid a$ hoặc $p \\mid b$ (chú ý chỉ đúng khi $p$ NGUYÊN TỐ!).',
    ],
    preconditions: [
      'Khi đặt $d = \\gcd(A, B)$ phải ghi rõ $d \\in \\mathbb{N}^*$ và sau khi tìm ra $d \\mid k$ phải kiểm tra từng ước dương của $k$ xem có thực sự xảy ra với $n$ tương ứng hay không!',
      'Khi suy ra $a \\mid c$ từ $a \\mid bc$, BẮT BUỘC phải chứng minh thêm $\\gcd(a, b) = 1$ trước!',
    ],
    falseTriggers: [
      {
        cue: 'Từ $6 \\mid ab$ suy ra ngay $6 \\mid a$ hoặc $6 \\mid b$',
        whyTrap: 'Sai hoàn toàn vì $6$ là hợp số! Ví dụ $a = 2, b = 3$ có $6 \\mid 6$ nhưng $6$ không chia hết $2$ lẫn $3$.',
        doInstead: 'Phân tích $6 = 2 \\cdot 3$ rồi chỉ áp dụng tính chất trên cho từng ước NGUYÊN TỐ $2$ và $3$, hoặc chứng minh $\\gcd(6, a) = 1 \\Rightarrow 6 \\mid b$.',
      },
      {
        cue: 'Từ $d \\mid 2n+1$ và $d \\mid 3n+1$ nhân chéo ra $d \\mid 1$ rồi kết luận xong, nhưng ở bài ra $d \\mid 5$ lại quên kiểm tra xem $d = 5$ có thật sự tồn tại $n$ thỏa mãn không',
        whyTrap: 'Khử $n$ bằng cách nhân hệ số $3$ và $2$ có thể tạo thêm ước giả nếu $3$ và $2$ không nguyên tố cùng nhau hoặc nếu $n$ bị ràng buộc.',
        doInstead: 'Nếu đề hỏi "Tìm $n$ để phân số không tối giản", phải giải $2n + 1 \\equiv 0 \\pmod{5}$ để chỉ rõ giá trị $n$ cụ thể.',
      },
    ],
    keyLemmas: [
      '\\gcd(a, b) = \\gcd(b, a - bq) \\quad (\\text{Thuật toán Euclid})',
      '\\exists\\, x, y \\in \\mathbb{Z}: ax + by = \\gcd(a, b) \\quad (\\text{Định lý Bézout})',
      'a \\mid bc,\\; \\gcd(a, b) = 1 \\Rightarrow a \\mid c \\quad | \\quad ab = c^2,\\; \\gcd(a, b) = 1,\\; a, b \\in \\mathbb{N}^* \\Rightarrow a = u^2,\\; b = v^2',
    ],
    workedExample: {
      title: 'Khử biến tìm ƯCLN và chứng minh chính phương (KHTN)',
      problem:
        'Tìm tất cả số nguyên dương $n$ sao cho $A = 2n + 3$ và $B = 5n + 4$ có ước chung lớn nhất bằng $7$.',
      steps: [
        {
          expr: '\\text{Đặt } d = \\gcd(2n + 3, 5n + 4)\\; (d \\in \\mathbb{N}^*) \\Rightarrow d \\mid (2n + 3) \\text{ và } d \\mid (5n + 4)',
          why: 'Gọi tên ước chung lớn nhất kèm điều kiện nguyên dương để dùng phép biến đổi chia hết.',
        },
        {
          expr: 'd \\mid \\big[5(2n + 3) - 2(5n + 4)\\big] \\Rightarrow d \\mid (10n + 15 - 10n - 8) \\Rightarrow d \\mid 7',
          why: 'Nhân biểu thức đầu với $5$, biểu thức sau với $2$ rồi trừ nhau để triệt tiêu hoàn toàn biến $n$.',
        },
        {
          expr: 'd \\in \\{1; 7\\}. \\text{ Do đó } \\gcd(2n+3, 5n+4) = 7 \\Leftrightarrow 7 \\mid (2n + 3)',
          why: 'Vì $d$ chỉ có thể là $1$ hoặc $7$, nên $d = 7$ khi và chỉ khi cả hai số chia hết cho $7$; hơn nữa nếu $7 \\mid (2n+3)$ thì từ $5(2n+3) - 2(5n+4) = 7$ ta có $7 \\mid 2(5n+4)$, mà $\\gcd(2, 7) = 1$ nên tự động $7 \\mid (5n+4)$!',
          warn: 'Bước kiểm tra chiều ngược (chứng minh $7 \\mid (2n+3)$ tự kéo theo $7 \\mid (5n+4)$) là chỗ barem KHTN chấm rất chặt.',
        },
        {
          expr: '2n + 3 \\equiv 0 \\pmod{7} \\Leftrightarrow 2n \\equiv 4 \\pmod{7} \\Leftrightarrow n \\equiv 2 \\pmod{7} \\Leftrightarrow n = 7k + 2 \\; (k \\in \\mathbb{N})',
          why: 'Chia hai vế đồng dư cho $2$ (được phép vì $\\gcd(2, 7) = 1$) để ra công thức tổng quát của $n$.',
        },
      ],
      finalCheck:
        'Thử $k = 0 \\Rightarrow n = 2$: $A = 7, B = 14 \\Rightarrow \\gcd(7, 14) = 7$. Thử $k = 1 \\Rightarrow n = 9$: $A = 21, B = 49 \\Rightarrow \\gcd(21, 49) = 7$. Đúng tuyệt đối!',
    },
    rubricTraps: [
      'Không chứng minh chiều ngược lại (khi $d \\mid 7$, quên kiểm tra $7 \\mid A$ có kéo theo $7 \\mid B$ không) (-0,25đ).',
      'Chia hai vế của đồng dư $2n \\equiv 4 \\pmod{m}$ cho $2$ mà quên kiểm tra $\\gcd(2, m) = 1$.',
      'Áp dụng $a \\mid bc \\Rightarrow a \\mid c$ mà quên chứng minh $\\gcd(a, b) = 1$.',
    ],
    examScaling: {
      soHaNoi:
        'Xuất hiện ở mức nhẹ trong bài rút gọn phân số tối giản và các bài chia hết cơ bản.',
      chuyenKhtn:
        'Là viên gạch nền móng số 1 của Số học KHTN: xuất hiện liên tục trong chứng minh nguyên tố cùng nhau để tách bình phương ở Câu 2 Vòng 1 & Vòng 2.',
    },
    practiceHints: [
      {
        problem:
          'Cho hai số nguyên dương $a, b$ thỏa mãn $a^2 + b^2 \\;\\vdots\\; ab$. Chứng minh $a = b$.',
        hint1: 'Đặt $d = \\gcd(a, b) \\Rightarrow a = dx, b = dy$ với $\\gcd(x, y) = 1$.',
        hint2: 'Thay vào giả thiết được $x^2 + y^2 \\;\\vdots\\; xy$, suy ra $x \\mid y^2$ mà $\\gcd(x, y) = 1$.',
        solution:
          'Đặt $d = \\gcd(a, b)$, viết $a = dx, b = dy$ với $x, y \\in \\mathbb{N}^*, \\gcd(x, y) = 1$. Giả thiết trở thành $d^2(x^2 + y^2) \\;\\vdots\\; d^2 xy \\Leftrightarrow (x^2 + y^2) \\;\\vdots\\; xy$. Suy ra $x \\mid (x^2 + y^2) \\Rightarrow x \\mid y^2$. Vì $\\gcd(x, y) = 1$ nên $\\gcd(x, y^2) = 1$, do đó $x \\mid 1 \\Rightarrow x = 1$. Tương tự $y = 1$. Vậy $a = b = d$.',
        level: 'KHTN',
      },
    ],
    linkedLab: {
      labId: 'number-theory',
      presetId: 'euclid-nhanh',
      label: 'Chạy từng bước Thang Euclid trong Lab Số học',
    },
  },

  'sh-2': {
    topicId: 'sh-2',
    targetTrack: 'khtn',
    intuition15s:
      'Đồng dư thức giống hệt như chiếc đồng hồ $m$ giờ: trên đồng hồ $7$ giờ thì $9$ giờ trùng $2$ giờ ($9 \\equiv 2 \\pmod 7$) và $6$ giờ giống $-1$ giờ ($6 \\equiv -1 \\pmod 7$). Dùng số dư âm $-1$ biến bài tính $6^{2026} \\bmod 7$ thành $(-1)^{2026} = 1$ chỉ trong đúng 1 giây! Còn muốn chứng minh chia hết cho hợp số như $30$ hay $60$, chỉ cần chẻ nó thành các thừa số **nguyên tố cùng nhau đôi một** ($30 = 2 \\cdot 3 \\cdot 5$; $60 = 4 \\cdot 3 \\cdot 5$).',
    whyFormulaWorks:
      'Nếu $a \\equiv b \\pmod m$ và $c \\equiv d \\pmod m$ thì ta viết $a = b + km, c = d + lm$, nhân hay cộng lại mọi hạng tử có $m$ đều chia hết cho $m$ nên phép cộng, trừ, nhân, nâng lũy thừa đều bảo toàn đồng dư. Với hợp số $M = m_1 m_2$ mà $\\gcd(m_1, m_2) = 1$, một số chia hết đồng thời cho $m_1$ và $m_2$ chắc chắn chia hết cho tích $m_1 m_2$.',
    triggers: [
      'Đề yêu cầu chứng minh $n^5 - n \\;\\vdots\\; 30$ hoặc $A \\;\\vdots\\; 60$ → chẻ ngay $30 = 2 \\cdot 3 \\cdot 5$ (hoặc $60 = 3 \\cdot 4 \\cdot 5$) và chứng minh chia hết cho từng thừa số nguyên tố cùng nhau đôi một!',
      'Đề hỏi số dư của lũy thừa lớn $a^N \\bmod m$ → tìm số mũ nhỏ nhất $k$ sao cho $a^k \\equiv \\pm 1 \\pmod m$ rồi tách $N = kq + r$.',
      'Thấy tích của $k$ số nguyên liên tiếp → luôn chia hết cho $k!$ (ví dụ tích $3$ số liên tiếp luôn chia hết cho $6$, tích $5$ số liên tiếp chia hết cho $120$).',
    ],
    preconditions: [
      'Khi tách hợp số $M = m_1 m_2 \\dots m_k$, BẮT BUỘC phải ghi câu "Vì các số $m_1, \\dots, m_k$ đôi một nguyên tố cùng nhau"!',
      'Phép chia trong đồng dư KHÔNG tự do: từ $ac \\equiv bc \\pmod m$ chỉ suy ra $a \\equiv b \\pmod m$ khi $\\gcd(c, m) = 1$ (nếu không phải chia cả $m$ cho $\\gcd(c, m)$).',
    ],
    falseTriggers: [
      {
        cue: 'Chứng minh $A \\;\\vdots\\; 4$ và $A \\;\\vdots\\; 6$ rồi kết luận $A \\;\\vdots\\; 24$',
        whyTrap: 'Sai hoàn toàn vì $\\gcd(4, 6) = 2 \\ne 1$! Số $12$ chia hết cho cả $4$ lẫn $6$ nhưng không chia hết cho $24$.',
        doInstead: 'Muốn chứng minh chia hết cho $24$, phải tách thành $24 = 3 \\cdot 8$ vì $\\gcd(3, 8) = 1$.',
      },
      {
        cue: 'Từ $a \\equiv b \\pmod m$ suy ra $2^a \\equiv 2^b \\pmod m$',
        whyTrap: 'Đồng dư KHÔNG được thay trực tiếp trên SỐ MŨ theo cùng mô-đun $m$! Ví dụ $1 \\equiv 4 \\pmod 3$ nhưng $2^1 = 2 \\not\\equiv 2^4 = 16 \\equiv 1 \\pmod 3$.',
        doInstead: 'Trên số mũ phải lấy đồng dư theo CHU KỲ $\\text{ord}_m(2)$ (hoặc $\\varphi(m)$), không phải theo $m$!',
      },
    ],
    keyLemmas: [
      'a \\equiv b \\pmod m \\Rightarrow a^k \\equiv b^k \\pmod m \\quad (\\forall k \\in \\mathbb{N}^*)',
      'm_1 \\mid A,\\; m_2 \\mid A,\\; \\gcd(m_1, m_2) = 1 \\Rightarrow (m_1 m_2) \\mid A',
      '\\text{Tích } k \\text{ số nguyên liên tiếp luôn chia hết cho } k! \\quad (3! = 6,\\; 4! = 24,\\; 5! = 120)',
    ],
    workedExample: {
      title: 'Chứng minh n⁵ − n chia hết cho 30 bằng phân tích nhân tử & tách hợp số',
      problem:
        'Chứng minh rằng với mọi số nguyên $n$, biểu thức $A = n^5 - n$ luôn chia hết cho $30$.',
      steps: [
        {
          expr: 'A = n(n^4 - 1) = n(n^2 - 1)(n^2 + 1) = (n - 1)n(n + 1)(n^2 + 1)',
          why: 'Phân tích thành nhân tử để làm lộ tích $3$ số nguyên liên tiếp $(n-1)n(n+1)$.',
        },
        {
          expr: '(n - 1)n(n + 1) \\text{ là tích 3 số nguyên liên tiếp} \\Rightarrow A \\;\\vdots\\; 2 \\text{ và } A \\;\\vdots\\; 3 \\Rightarrow A \\;\\vdots\\; 6',
          why: 'Trong $3$ số liên tiếp luôn có ít nhất $1$ số chẵn và $1$ bội của $3$, mà $\\gcd(2, 3) = 1$ nên $A \\;\\vdots\\; 6$.',
        },
        {
          expr: 'n^2 + 1 = (n^2 - 4) + 5 = (n - 2)(n + 2) + 5 \\Rightarrow A = (n-2)(n-1)n(n+1)(n+2) + 5(n-1)n(n+1)',
          why: 'Tách $n^2 + 1 = (n-2)(n+2) + 5$ để tạo tích $5$ số nguyên liên tiếp chia hết cho $5$ (nhanh hơn xét $5$ trường hợp số dư!).',
          warn: 'Tách thành tích $5$ số liên tiếp gọn và không lo sót trường hợp số dư.',
        },
        {
          expr: 'A \\;\\vdots\\; 5 \\text{ và } A \\;\\vdots\\; 6,\\; \\gcd(5, 6) = 1 \\Rightarrow A \\;\\vdots\\; (5 \\cdot 6) = 30',
          why: 'Kết hợp hai phép chia hết có mô-đun nguyên tố cùng nhau để kết luận trọn vẹn.',
        },
      ],
      finalCheck:
        'Thử $n = 2$: $2^5 - 2 = 30 \\;\\vdots\\; 30$. Thử $n = 3$: $3^5 - 3 = 240 \\;\\vdots\\; 30$. Chuẩn xác!',
    },
    rubricTraps: [
      'Tách hợp số thành hai thừa số KHÔNG nguyên tố cùng nhau (như $60 = 6 \\cdot 10$ thay vì $3 \\cdot 4 \\cdot 5$) (-0,5đ).',
      'Quên nêu rõ $\\gcd(m_1, m_2) = 1$ khi gộp phép chia hết.',
      'Thay đồng dư trực tiếp lên số mũ theo mô-đun $m$.',
    ],
    examScaling: {
      soHaNoi:
        'Ít hỏi sâu ở Sở HN nhưng giúp kiểm tra nhanh tính chia hết trong các câu tìm $x$ nguyên.',
      chuyenKhtn:
        'Kỹ năng xương sống ở Câu 2 Số học KHTN — kết hợp cực mạnh với đồng hồ đồng dư và định lý Fermat nhỏ.',
    },
    practiceHints: [
      {
        problem:
          'Tìm số dư khi chia $2^{2026} + 3^{2026}$ cho $7$.',
        hint1: 'Soi chu kỳ mod $7$: $2^3 = 8 \\equiv 1 \\pmod 7$, còn $3^3 = 27 \\equiv -1 \\pmod 7$.',
        hint2: 'Viết $2026 = 3 \\cdot 675 + 1$ rồi thay vào từng lũy thừa.',
        solution:
          'Ta có $2026 = 3 \\cdot 675 + 1$. Vì $2^3 = 8 \\equiv 1 \\pmod 7$ nên $2^{2026} = (2^3)^{675} \\cdot 2 \\equiv 1^{675} \\cdot 2 = 2 \\pmod 7$. Vì $3^3 = 27 \\equiv -1 \\pmod 7$ nên $3^{2026} = (3^3)^{675} \\cdot 3 \\equiv (-1)^{675} \\cdot 3 = -3 \\equiv 4 \\pmod 7$. Cộng lại: $2^{2026} + 3^{2026} \\equiv 2 + 4 = 6 \\pmod 7$. Vậy số dư là $6$.',
        level: 'KHTN',
      },
    ],
    linkedLab: {
      labId: 'number-theory',
      presetId: 'dong-ho-mod-7',
      label: 'Quay kim Đồng hồ mod 7 (2^2026) trong Lab Số học',
    },
  },

  'sh-3': {
    topicId: 'sh-3',
    targetTrack: 'khtn',
    intuition15s:
      'Số chính phương $n^2$ cực kỳ "kén chọn" số dư: chia $3$ chỉ dư $0, 1$ (không bao giờ dư $2$!); chia $4$ chỉ dư $0, 1$ (không bao giờ dư $2, 3$!); chia $8$ với số lẻ thì CHẮC CHẮN dư $1$; còn giai thừa $n!$ từ $5!$ trở đi luôn tận cùng bằng chữ số $0$ (chia hết cho $10$) nên bài toán giai thừa chỉ cần xét vài số nhỏ $n \\le 4$ là chặn xong toàn bộ!',
    whyFormulaWorks:
      'Với mọi $n \\in \\mathbb{Z}$: nếu $n = 2k$ thì $n^2 = 4k^2 \\equiv 0 \\pmod 4$; nếu $n = 2k+1$ thì $n^2 = 4k(k+1) + 1 \\equiv 1 \\pmod 8$ (vì $k(k+1)$ chẵn!). Tương tự, mọi $n \\ge 5$ thì $n!$ đều chứa cả thừa số $2$ lẫn $5$ nên chia hết cho $10$ (và từ $n \\ge 4$ chia hết cho $4, 8$...), làm cho tổng giai thừa bị đóng băng số dư ngay sau vài số hạng đầu!',
    triggers: [
      'Đề yêu cầu chứng minh phương trình $x^2 + y^2 = 4k + 3$ hay $a^2 + 3b^2 = 1002$ vô nghiệm nguyên → xét ngay **mod 3, mod 4 hoặc mod 8** để thấy hai vế lệch số dư!',
      'Đề có $n!$ kết hợp với số chính phương $y^2$ (ví dụ $1! + 2! + \\dots + n! = y^2$) → xét ngay $n \\ge 5$ theo **mod 10** (hoặc mod 5) vì từ $5!$ trở đi đều tận cùng là $0$, chỉ còn tổng $1!+2!+3!+4! = 33$ tận cùng bằng $3$ (không thể là chính phương!).',
      'Thấy số chính phương có tận cùng là $2, 3, 7, 8$ hoặc chia $5$ dư $2, 3$ → loại ngay lập tức!',
    ],
    preconditions: [
      'Khi lập bảng số dư số chính phương theo mod $m$, phải xét ĐỦ tất cả các lớp số dư từ $0$ đến $m - 1$ (hoặc $\\pm 1, \\pm 2$) trước khi kết luận.',
      'Trong bài toán giai thừa $n!$, nhớ quy ước $0! = 1$ (nếu đề cho $n \\in \\mathbb{N}$) và kiểm tra cẩn thận từng trường hợp nhỏ $n = 1, 2, 3, 4$.',
    ],
    falseTriggers: [
      {
        cue: 'Thấy $x^2 + y^2 \\equiv 2 \\pmod 4$ rồi vội kết luận vô nghiệm',
        whyTrap: '$x^2 \\equiv 1 \\pmod 4$ và $y^2 \\equiv 1 \\pmod 4$ cộng lại bằng $2 \\pmod 4$ VẪN CÓ NGHIỆM (ví dụ $1^2 + 1^2 = 2$)!',
        doInstead: 'Tổng hai số chính phương chia $4$ chỉ loại được số dư $3$ (không loại $0, 1, 2$). Muốn chặn sâu hơn cho số chẵn/lẻ hãy nâng lên **mod 8**!',
      },
    ],
    keyLemmas: [
      'n^2 \\equiv 0, 1 \\pmod 3 \\quad | \\quad n^2 \\equiv 0, 1 \\pmod 4 \\quad | \\quad n^2 \\equiv 0, 1, 4 \\pmod 8',
      'n^2 \\equiv 0, 1, 4 \\pmod 5 \\quad | \\quad \\text{Chữ số tận cùng của } n^2 \\in \\{0, 1, 4, 5, 6, 9\\}',
      'n \\ge 5 \\Rightarrow 10 \\mid n! \\quad | \\quad n \\ge 4 \\Rightarrow 8 \\mid n!',
    ],
    workedExample: {
      title: 'Tìm số nguyên dương n để tổng giai thừa là số chính phương',
      problem:
        'Tìm tất cả các số nguyên dương $n$ sao cho $S_n = 1! + 2! + 3! + \\dots + n!$ là một số chính phương.',
      steps: [
        {
          expr: 'n = 1 \\Rightarrow S_1 = 1 = 1^2 \\; (\\text{nhận}); \\quad n = 2 \\Rightarrow S_2 = 1 + 2 = 3 \\; (\\text{loại})',
          why: 'Kiểm tra trực tiếp các giá trị nhỏ đầu tiên để không bỏ sót nghiệm biên.',
        },
        {
          expr: 'n = 3 \\Rightarrow S_3 = 1 + 2 + 6 = 9 = 3^2 \\; (\\text{nhận}); \\quad n = 4 \\Rightarrow S_4 = 9 + 24 = 33 \\; (\\text{loại})',
          why: 'Tiếp tục thử đến $n = 4$, tìm thêm nghiệm đẹp $n = 3$.',
        },
        {
          expr: '\\text{Với mọi } n \\ge 5: \\; k! \\;\\vdots\\; 10 \\; (\\forall k \\ge 5) \\Rightarrow S_n \\equiv S_4 = 33 \\equiv 3 \\pmod{10}',
          why: 'Mọi số hạng từ $5!$ trở đi đều chứa thừa số $2 \\cdot 5 = 10$ nên chữ số tận cùng của $S_n$ bị khóa cứng ở chữ số $3$.',
          warn: 'Có thể dùng mod $5$ thay mod $10$: $S_n \\equiv 3 \\pmod 5$ cũng loại ngay lập tức vì $m^2 \\equiv 0, 1, 4 \\pmod 5$.',
        },
        {
          expr: '\\text{Mọi số chính phương chỉ có chữ số tận cùng thuộc } \\{0, 1, 4, 5, 6, 9\\} \\Rightarrow S_n \\text{ không thể là số chính phương với } n \\ge 5',
          why: 'Đối chiếu tính chất chữ số tận cùng của số chính phương để chặn hoàn toàn $n \\ge 5$. Vậy $n \\in \\{1; 3\\}$.',
        },
      ],
      finalCheck:
        'Thử lại: $n=1 \\Rightarrow 1 = 1^2$; $n=3 \\Rightarrow 1+2+6=9=3^2$; $n=5 \\Rightarrow 33+120=153$ (tận cùng $3$). Khớp tuyệt đối!',
    },
    rubricTraps: [
      'Quên thử trường hợp nhỏ $n = 1$ (hoặc $n = 0$ nếu đề cho $n \\in \\mathbb{N}$) khiến sót nghiệm (-0,25đ).',
      'Khẳng định $n^2$ không chia $8$ dư $2, 3, 5, 6, 7$ mà không viết 1 dòng chứng minh bằng cách xét $n = 4k, 4k\\pm 1, 4k+2$.',
      'Quên kiểm tra chữ số tận cùng của số chính phương khi dùng mod $10$.',
    ],
    examScaling: {
      soHaNoi:
        'Giúp loại nhanh nghiệm trong bài tìm số nguyên Câu II.3 hoặc câu thực tế số nguyên.',
      chuyenKhtn:
        'Vũ khí "sát thủ" ở Câu 2 Số học Vòng 1 & Vòng 2: gặp phương trình nghiệm nguyên có bình phương + giai thừa/lũy thừa là quét ngay mod $3, 4, 5, 8, 9$.',
    },
    practiceHints: [
      {
        problem:
          'Chứng minh phương trình $x^2 - 3y^2 = 17$ không có nghiệm nguyên $(x, y)$.',
        hint1: 'Lấy đồng dư hai vế theo mô-đun $3$ để triệt tiêu ngay $-3y^2$.',
        hint2: 'So sánh số dư của $x^2$ khi chia cho $3$ với $17 \\bmod 3$.',
        solution:
          'Xét đồng dư hai vế theo mô-đun $3$: vế trái $x^2 - 3y^2 \\equiv x^2 \\pmod 3$, còn vế phải $17 = 3 \\cdot 5 + 2 \\equiv 2 \\pmod 3$. Tuy nhiên với mọi $x \\in \\mathbb{Z}$ ta chỉ có $x^2 \\equiv 0$ hoặc $1 \\pmod 3$ (không bao giờ dư $2$). Vậy phương trình vô nghiệm nguyên.',
        level: 'KHTN',
      },
    ],
    linkedLab: {
      labId: 'number-theory',
      presetId: 'dong-ho-mod-7',
      label: 'Soi số dư tuần hoàn trong Lab Đồng hồ đồng dư',
    },
  },

  'sh-4': {
    topicId: 'sh-4',
    targetTrack: 'khtn',
    intuition15s:
      'Giữa $7^2 = 49$ và $8^2 = 64$ KHÔNG HỀ có một số chính phương nào khác! Vì vậy, nếu bạn kẹp được biểu thức $A(n)$ nằm lọt thỏm giữa hai bình phương liên tiếp $k^2 < A(n) < (k+1)^2$ thì $A(n)$ chắc chắn không thể chính phương; còn nếu kẹp được $k^2 < A(n) < (k+2)^2$ thì $A(n)$ BẮT BUỘC phải bằng đúng $(k+1)^2$ — giải ra ngay giá trị $n$!',
    whyFormulaWorks:
      'Hàm $f(m) = m^2$ tăng ngặt trên tập số nguyên không âm. Do đó giữa $k^2$ và $(k+1)^2$ không tồn tại số nguyên $m$ nào có $k^2 < m^2 < (k+1)^2$. Khi đa thức bậc chẵn $A(n)$ (như $n^4 + 2n^3 + 2n^2 + n + 3$) gần bằng bình phương của $(n^2 + n + c)^2$, phần dư bậc thấp sẽ bị kẹp chặt khi $|n|$ đủ lớn, chỉ còn lại hữu hạn giá trị $n$ nhỏ để thử!',
    triggers: [
      'Đề cho đa thức bậc $2$ hoặc bậc $4$ theo $n$ (như $n^4 + n^3 + 1 = y^2$ hay $n^2 + n + 6 = y^2$) yêu cầu tìm $n \\in \\mathbb{Z}$ để là số chính phương → nghĩ ngay tới **Nguyên lý Kẹp số chính phương**!',
      'Thấy hệ số bậc cao nhất là số chính phương ($1n^4, 4n^4, 1n^2$) → khai triển thử $(n^2 + an + b)^2$ để khử sạch hai bậc cao nhất ($n^4$ và $n^3$), phần còn lại tự hiện khoảng kẹp!',
      'Nếu hệ số bậc cao nhất hoặc hệ số chẵn/lẻ bị phân số (như $n^2 + n + 1$) → nhân $4$ vào cả hai vế ($4y^2 = (2n+1)^2 + 3$) để tránh phân số $\\frac{1}{2}$!',
    ],
    preconditions: [
      'Bất đẳng thức kẹp $(k)^2 < A(n) < (k+1)^2$ chỉ có hiệu lực cho miền $n$ thỏa mãn CẢ HAI vế bất đẳng thức (ví dụ $n \\ge 3$ hoặc $n \\le -5$); BẮT BUỘC phải thử tay ĐỦ tất cả các số nguyên nằm trong khoảng còn lại!',
      'Chú ý dấu của $k$: luôn đảm bảo $k \\ge 0$ (hoặc dùng trị tuyệt đối $|k|$) khi viết $k^2 < y^2 < (k+1)^2$ để tránh lỗi chiều với số âm (ví dụ $(-3)^2 > (-2)^2$)!',
    ],
    falseTriggers: [
      {
        cue: 'Kẹp $k^2 < A(n) < (k+1)^2$ đúng với $n > 2$ rồi kết luận vô nghiệm mà quên thử $n \\in \\{-2, -1, 0, 1, 2\\}$',
        whyTrap: 'Phần lớn các nghiệm đẹp của đề KHTN lại rơi đúng vào vùng số nhỏ $n = 0, 1, 2$ hoặc số âm!',
        doInstead: 'Liệt kê rõ miền $n$ bị chặn bởi BĐT và kiểm tra tường minh từng số nguyên nằm ngoài miền đó.',
      },
      {
        cue: 'Thấy $A(n) = n^2 + 3n + 5$ rồi viết $(n+1)^2 < A(n) < (n+2)^2$ cho mọi $n \\in \\mathbb{Z}$',
        whyTrap: 'Kiểm tra lại hiệu: $A(n) - (n+1)^2 = n + 4$ (âm nếu $n < -4$!), và $(n+2)^2 - A(n) = n - 1$ (chỉ dương khi $n > 1$!). Không hề đúng với mọi $n$!',
        doInstead: 'Luôn trừ trực tiếp hai vế để tìm CHÍNH XÁC điều kiện của $n$ cho cả cận dưới lẫn cận trên.',
      },
    ],
    keyLemmas: [
      'k \\in \\mathbb{N},\\; k^2 < y^2 < (k+1)^2 \\Rightarrow \\text{vô nghiệm nguyên } y',
      'k \\in \\mathbb{N},\\; k^2 < y^2 < (k+2)^2 \\Rightarrow y^2 = (k+1)^2',
      '\\text{Mẹo tránh phân số: } y^2 = n^2 + n + c \\Leftrightarrow (2y)^2 = (2n+1)^2 + (4c - 1)',
    ],
    workedExample: {
      title: 'Kẹp số chính phương bậc 4 chuẩn Câu 2 Vòng 2 KHTN',
      problem:
        'Tìm tất cả số nguyên dương $n$ sao cho $A = n^4 + 2n^3 + 2n^2 + 2n + 1$ là một số chính phương.',
      steps: [
        {
          expr: '(n^2 + n)^2 = n^4 + 2n^3 + n^2; \\quad (n^2 + n + 1)^2 = n^4 + 2n^3 + 3n^2 + 2n + 1',
          why: 'Chọn biểu thức tâm $n^2 + n$ để khử sạch hai hạng tử bậc cao $n^4 + 2n^3$, rồi khai triển cả hai cận liên tiếp $(n^2+n)^2$ và $(n^2+n+1)^2$.',
        },
        {
          expr: 'A - (n^2 + n)^2 = n^2 + 2n + 1 = (n + 1)^2 > 0 \\quad (\\forall n \\in \\mathbb{N}^*)',
          why: 'Chứng minh chặt chẽ cận dưới $A > (n^2 + n)^2$ với mọi $n$ nguyên dương.',
        },
        {
          expr: '(n^2 + n + 1)^2 - A = n^2 > 0 \\quad (\\forall n \\in \\mathbb{N}^*)',
          why: 'Chứng minh chặt chẽ cận trên $A < (n^2 + n + 1)^2$ với mọi $n$ nguyên dương.',
          warn: 'Lưu ý nếu đề cho $n \\in \\mathbb{Z}$ thì tại $n = 0$ ta có $n^2 = 0$, dấu "=" xảy ra nên $n = 0$ là nghiệm!',
        },
        {
          expr: '(n^2 + n)^2 < A < (n^2 + n + 1)^2 \\; (\\forall n \\in \\mathbb{N}^*) \\Rightarrow \\text{Không tồn tại } n \\in \\mathbb{N}^* \\text{ thỏa mãn}',
          why: 'Vì $n^2 + n$ và $n^2 + n + 1$ là hai số nguyên dương liên tiếp nên không tồn tại số chính phương nào nằm giữa bình phương của chúng.',
        },
      ],
      finalCheck:
        'Thử $n = 1$: $A = 1 + 2 + 2 + 2 + 1 = 8$, nằm giữa $2^2 = 4$ và $3^2 = 9$ (khớp!). Thử $n = 2$: $A = 16+16+8+4+1 = 45$, nằm giữa $6^2 = 36$ và $7^2 = 49$ (khớp!).',
    },
    rubricTraps: [
      'Quên xét các giá trị $n$ nguyên làm cận dưới hoặc cận trên đổi dấu (vùng $n$ nhỏ / $n$ âm) (-0,5đ).',
      'Viết kẹp bình phương mà quên chỉ ra cơ số $k \\ge 0$ (nếu $k < 0$ thì $(k+1)^2 < k^2$, bị đảo ngược chiều!).',
      'Không thử lại nghiệm tìm được sau khi giải phương trình $A(n) = (k+1)^2$.',
    ],
    examScaling: {
      soHaNoi:
        'Đôi khi xuất hiện ở các bài nâng cao trường điểm/cận chuyên để tìm $n$ nguyên.',
      chuyenKhtn:
        'Top 3 phương pháp xuất hiện dày đặc nhất trong đề Số học Vòng 1 & Vòng 2 KHTN — đặc biệt mạnh với đa thức bậc 4 và phương trình $y^2 = f(x)$ bậc chẵn.',
    },
    practiceHints: [
      {
        problem:
          'Tìm tất cả số nguyên $n$ sao cho $n^4 + n^3 + n^2 + n + 1$ là số chính phương.',
        hint1: 'Vì hệ số $n^3$ là $1$ (lẻ), nhân $4$ cả hai vế: $4y^2 = 4n^4 + 4n^3 + 4n^2 + 4n + 4$.',
        hint2: 'Kẹp $4y^2$ giữa $(2n^2 + n)^2$ và $(2n^2 + n + 2)^2$, chú ý khi $n$ đủ lớn thì $4y^2$ phải bằng đúng $(2n^2 + n + 1)^2$!',
        solution:
          'Đặt $4y^2 = 4n^4 + 4n^3 + 4n^2 + 4n + 4$. Ta có $4y^2 - (2n^2 + n)^2 = 3n^2 + 4n + 4 = 3(n + \\frac{2}{3})^2 + \\frac{8}{3} > 0 \\; \\forall n$. Mặt khác $(2n^2 + n + 2)^2 - 4y^2 = 5n^2 > 0$ với mọi $n \\ne 0$. Suy ra nếu $n \\ne 0$ thì $(2n^2 + n)^2 < (2y)^2 < (2n^2 + n + 2)^2 \\Rightarrow (2y)^2 = (2n^2 + n + 1)^2$. Rút gọn: $4n^4 + 4n^3 + 4n^2 + 4n + 4 = 4n^4 + 4n^3 + 5n^2 + 2n + 1 \\Leftrightarrow n^2 - 2n - 3 = 0 \\Leftrightarrow n = -1$ hoặc $n = 3$. Kết hợp $n = 0$ (cho $1 = 1^2$): vậy $n \\in \\{-1; 0; 3\\}$.',
        level: 'KHTN',
      },
    ],
    linkedLab: {
      labId: 'number-theory',
      presetId: 'pt-nghiem-nguyen-khtn',
      label: 'Thử phân tích nghiệm nguyên trong Lab Số học',
    },
  },
};
