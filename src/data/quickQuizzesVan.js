export const QUICK_QUIZZES_VAN = {
  'van-1': {
    title: 'Phản xạ nhanh 1-chạm: Bản đồ đề Văn 2018',
    subtitle: 'Kiểm tra cấu trúc đề Sở HN vs KHTN và lỗi ngôn ngữ sáo rỗng',
    questions: [
      {
        id: 'van1-q1',
        prompt: 'Điểm khác biệt lớn nhất của đề Ngữ văn GDPT 2018 so với chương trình cũ là gì?',
        options: [
          'Chỉ thi học thuộc lòng văn bản trong SGK',
          'Sử dụng **100% ngữ liệu ngoài SGK** để đánh giá năng lực đọc hiểu và viết thực chất',
          'Bỏ phần Nghị luận xã hội',
          'Không kiểm tra kiến thức Tiếng Việt',
        ],
        correctIndex: 1,
        explanation: 'Đề thi GDPT 2018 dùng ngữ liệu mới ngoài SGK, đòi hỏi nắm vững đặc trưng thể loại và từ khóa barem thay vì học thuộc văn mẫu.',
      },
      {
        id: 'van1-q2',
        prompt: 'Trong đề thi Chuyên KHTN, môn Ngữ văn có vai trò gì trong xét tuyển?',
        options: [
          'Nhân hệ số 2',
          'Là **môn điều kiện** (không cộng vào tổng điểm xét tuyển, chỉ cần đạt mức điểm sàn quy định)',
          'Cộng hệ số 1 với Toán chuyên',
          'Không phải thi',
        ],
        correctIndex: 1,
        explanation: 'Tại KHTN, điểm xét tuyển là Toán V1 (hs 1) + Toán chuyên (hs 2); Ngữ văn là môn điều kiện.',
      },
    ],
  },
  'van-2': {
    title: 'Phản xạ nhanh 1-chạm: Đọc hiểu Thơ 2018',
    subtitle: 'Kiểm tra nhận diện thể thơ, vần nhịp và mạch cảm xúc',
    questions: [
      {
        id: 'van2-q1',
        prompt: 'Khi đề hỏi *"Xác định mạch cảm xúc của bài thơ"*, câu trả lời chuẩn barem cần chỉ ra:',
        options: [
          'Số chữ trong mỗi dòng thơ',
          'Sự vận động tâm trạng của nhân vật trữ tình từ đầu đến cuối bài (từ cảm xúc A chuyển sang B)',
          'Tên nhà xuất bản',
          'Chép lại khổ thơ cuối',
        ],
        correctIndex: 1,
        explanation: 'Mạch cảm xúc là dòng chảy biến chuyển tâm trạng của nhân vật trữ tình qua các khổ thơ.',
      },
      {
        id: 'van2-q2',
        prompt: 'Thể thơ song thất lục bát có quy luật số chữ mỗi khổ 4 dòng là:',
        options: ['$7 - 7 - 6 - 8$', '$8 - 8 - 8 - 8$', '$5 - 5 - 5 - 5$', '$6 - 8 - 6 - 8$'],
        correctIndex: 0,
        explanation: 'Song thất lục bát gồm 2 câu 7 chữ (song thất) xen 1 cặp lục bát (6–8 chữ).',
      },
    ],
  },
  'van-3': {
    title: 'Phản xạ nhanh 1-chạm: Đọc hiểu Truyện hiện đại',
    subtitle: 'Kiểm tra ngôi kể, điểm nhìn và tình huống truyện',
    questions: [
      {
        id: 'van3-q1',
        prompt: 'Điểm khác nhau giữa *"ngôi kể"* và *"điểm nhìn trần thuật"* là:',
        options: [
          'Hai khái niệm giống hệt nhau',
          'Ngôi kể là vị trí người kể (ngôi 1 hoặc ngôi 3); điểm nhìn là góc độ quan sát, cảm nhận sự việc (có thể dịch chuyển qua các nhân vật)',
          'Điểm nhìn chỉ có ở thơ',
          'Ngôi 3 không có điểm nhìn',
        ],
        correctIndex: 1,
        explanation: 'Truyện ngôi thứ ba vẫn có thể đặt điểm nhìn bên trong tâm lý một nhân vật cụ thể.',
      },
      {
        id: 'van3-q2',
        prompt: 'Khi phân tích *"tình huống truyện"*, học sinh cần làm rõ điều gì?',
        options: [
          'Độ dài của truyện',
          'Hoàn cảnh đặc biệt chứa đựng mâu thuẫn giúp nhân vật bộc lộ phẩm chất và làm sáng rõ chủ đề',
          'Tên các nhân vật phụ',
          'Số lần xuất hiện lời thoại',
        ],
        correctIndex: 1,
        explanation: 'Tình huống truyện là "lát cắt" thử thách làm bộc lộ bản chất nhân vật và tư tưởng tác phẩm.',
      },
    ],
  },
  'van-4': {
    title: 'Phản xạ nhanh 1-chạm: Đọc hiểu Văn bản Nghị luận',
    subtitle: 'Kiểm tra phân biệt luận đề, luận điểm, lí lẽ và bằng chứng',
    questions: [
      {
        id: 'van4-q1',
        prompt: 'Phân biệt nhanh *"luận đề"* và *"luận điểm"* trong văn bản nghị luận:',
        options: [
          'Luận đề là vấn đề trung tâm bao trùm toàn văn bản; luận điểm là các ý chính triển khai ở từng đoạn để làm sáng tỏ luận đề',
          'Luận điểm lớn hơn luận đề',
          'Luận đề chỉ nằm ở kết bài',
          'Cả hai đều là dẫn chứng',
        ],
        correctIndex: 0,
        explanation: 'Một văn bản nghị luận có $1$ luận đề bao trùm và nhiều luận điểm bộ phận.',
      },
      {
        id: 'van4-q2',
        prompt: 'Vai trò của *"bằng chứng (dẫn chứng) xác thực"* trong văn bản nghị luận là:',
        options: [
          'Làm văn bản dài hơn',
          'Tăng tính khách quan, sức thuyết phục và độ tin cậy cho lí lẽ',
          'Thay thế hoàn toàn luận điểm',
          'Tạo yếu tố kì ảo',
        ],
        correctIndex: 1,
        explanation: 'Lí lẽ phải đi kèm bằng chứng xác thực mới tạo nên sức thuyết phục.',
      },
    ],
  },
  'van-5': {
    title: 'Phản xạ nhanh 1-chạm: 14 Biện pháp tu từ',
    subtitle: 'Kiểm tra quy trình 3 bước ăn trọn điểm câu tu từ',
    questions: [
      {
        id: 'van5-q1',
        prompt: 'Khi trả lời câu hỏi *"Chỉ ra và nêu tác dụng của biện pháp tu từ"*, công thức 3 bước chuẩn barem gồm:',
        options: [
          'Gọi tên BPTT + Trích dẫn từ ngữ thể hiện + Nêu đủ 2 tác dụng (Nghệ thuật & Nội dung/Tình cảm)',
          'Chỉ gọi tên BPTT',
          'Chép lại cả đoạn văn',
          'Chỉ nêu cảm xúc chung chung',
        ],
        correctIndex: 0,
        explanation: 'Thiếu trích dẫn hoặc thiếu một trong hai vế tác dụng (nghệ thuật / nội dung) đều bị trừ 0,25 điểm.',
      },
      {
        id: 'van5-q2',
        prompt: 'Điểm khác nhau cốt lõi giữa *ẩn dụ* và *hoán dụ* là gì?',
        options: [
          'Ẩn dụ dựa trên quan hệ **tương đồng** (giống nhau); Hoán dụ dựa trên quan hệ **tương cận** (gần gũi, đi liền nhau)',
          'Ẩn dụ luôn có từ "như"',
          'Hoán dụ chỉ dùng cho con vật',
          'Không có gì khác nhau',
        ],
        correctIndex: 0,
        explanation: 'Ẩn dụ = giống nhau (Mặt trời của mẹ = con); Hoán dụ = gần gũi/bộ phận–toàn thể (Áo nâu = người nông dân).',
      },
    ],
  },
  'van-6': {
    title: 'Phản xạ nhanh 1-chạm: Tiếng Việt & Thành phần câu',
    subtitle: 'Kiểm tra phép liên kết, thành phần biệt lập và câu đơn/ghép',
    questions: [
      {
        id: 'van6-q1',
        prompt: 'Trong câu *"Huế — cố đô trầm mặc bên dòng Hương — luôn để lại ấn tượng khó phai"*, phần nằm giữa hai dấu gạch ngang là thành phần gì?',
        options: ['Trạng ngữ', 'Thành phần phụ chú (biệt lập)', 'Thành phần tình thái', 'Chủ ngữ'],
        correctIndex: 1,
        explanation: 'Thành phần phụ chú dùng để giải thích, bổ sung chi tiết cho đối tượng đứng trước (thường đặt sau dấu gạch ngang hoặc trong ngoặc đơn).',
      },
      {
        id: 'van6-q2',
        prompt: 'Lỗi nào hay gặp nhất khi xác định **phép lặp liên kết**?',
        options: [
          'Nhầm lẫn lặp từ trong nội bộ **một câu** (biện pháp điệp ngữ) với lặp từ giữa **hai câu liền kề** (phép lặp liên kết)',
          'Quên đếm số từ',
          'Tìm sai dấu câu',
          'Không đọc câu cuối',
        ],
        correctIndex: 0,
        explanation: 'Phép liên kết bắt buộc phải xét mối quan hệ giữa $2$ câu (hoặc $2$ đoạn) trở lên.',
      },
    ],
  },
  'van-7': {
    title: 'Phản xạ nhanh 1-chạm: Khung Mở – Kết lắp ghép',
    subtitle: 'Kiểm tra kỹ thuật mở bài trực diện và kết bài nâng tầm',
    questions: [
      {
        id: 'van7-q1',
        prompt: 'Mở đoạn NLVH 200 chữ đạt chuẩn thời gian nên viết trong khoảng:',
        options: ['5–6 câu dài', '1–2 câu (~25–35 chữ), chốt thẳng tên tác giả/tác phẩm và vấn đề nghị luận', 'Nửa trang giấy', 'Chỉ cần viết tên tác giả'],
        correctIndex: 1,
        explanation: 'Đoạn 200 chữ cần mở bài cực gọn để dành dung lượng cho phần phân tích nghệ thuật–nội dung.',
      },
      {
        id: 'van7-q2',
        prompt: 'Câu kết đoạn NLVH 200 chữ cần làm nhiệm vụ gì?',
        options: [
          'Kể tiếp cốt truyện',
          'Khái quát giá trị tư tưởng/thông điệp nhân văn của tác phẩm',
          'Đặt câu hỏi mở sang bài khác',
          'Lặp lại nguyên văn câu mở đoạn',
        ],
        correctIndex: 1,
        explanation: 'Kết đoạn phải chốt lại chiều sâu tư tưởng và dư âm thẩm mĩ.',
      },
    ],
  },
  'van-8': {
    title: 'Phản xạ nhanh 1-chạm: Đoạn NLVH Thơ (200 chữ)',
    subtitle: 'Kiểm tra lỗi diễn xuôi thơ và cách trích dẫn',
    questions: [
      {
        id: 'van8-q1',
        prompt: 'Lỗi nặng nhất khiến đoạn NLVH phân tích thơ bị mất nửa số điểm là:',
        options: [
          'Viết 210 chữ',
          '**Diễn xuôi ý thơ** (kể lại nội dung từng câu thơ mà không phân tích từ ngữ, hình ảnh, vần nhịp, BPTT)',
          'Trích dẫn cụm từ ngắn trong ngoặc kép',
          'Phân tích 2 biện pháp tu từ',
        ],
        correctIndex: 1,
        explanation: 'Phân tích thơ bắt buộc gắn với tín hiệu nghệ thuật (từ khóa, hình ảnh, BPTT, nhịp điệu).',
      },
      {
        id: 'van8-q2',
        prompt: 'Khi trích dẫn thơ vào đoạn văn 200 chữ, cách nào giúp câu văn mượt mà và tiết kiệm chữ nhất?',
        options: [
          'Chép nguyên cả 2 khổ thơ dài',
          'Trích lồng ghép cụm từ/câu thơ đắt giá nối ngay với động từ phân tích (*"qua hình ảnh..., tác giả gợi..."*)',
          'Không trích dẫn từ nào',
          'Viết thành từng dòng thơ xuống hàng',
        ],
        correctIndex: 1,
        explanation: 'Đoạn văn tuyệt đối không xuống dòng tách khổ thơ; trích ngắn lồng vào câu văn.',
      },
    ],
  },
  'van-9': {
    title: 'Phản xạ nhanh 1-chạm: Đoạn NLVH Truyện (200 chữ)',
    subtitle: 'Kiểm tra phân tích nhân vật và nghệ thuật tự sự',
    questions: [
      {
        id: 'van9-q1',
        prompt: 'Khi phân tích một nhân vật truyện trong đoạn 200 chữ, 3 trục không thể thiếu là:',
        options: [
          'Tình huống + Chi tiết hành động/tâm lí + Nghệ thuật khắc họa (ngôi kể, đối thoại/độc thoại nội tâm)',
          'Tên cha mẹ nhân vật + Quê quán + Tuổi',
          'Tóm tắt từ đầu đến cuối truyện',
          'Bàn luận sang vấn đề xã hội',
        ],
        correctIndex: 0,
        explanation: 'Bám sát chi tiết nghệ thuật và diễn biến tâm lí giúp bài viết sâu sắc thay vì tóm tắt cốt truyện.',
      },
      {
        id: 'van9-q2',
        prompt: 'Đoạn văn 200 chữ chỉ được phép lùi đầu dòng mấy lần?',
        options: ['3 lần (Mở – Thân – Kết)', 'Đúng **1 lần duy nhất** ở đầu đoạn', 'Tùy ý mỗi luận điểm', 'Không cần lùi đầu dòng'],
        correctIndex: 1,
        explanation: 'Quy tắc hình thức đoạn văn: viết liền mạch thành 1 đoạn duy nhất, lùi đầu dòng 1 lần.',
      },
    ],
  },
  'van-10': {
    title: 'Phản xạ nhanh 1-chạm: NLVH Phân tích 2 yếu tố & Kịch bản',
    subtitle: 'Kiểm tra kỹ năng đối chiếu và phân bổ dung lượng',
    questions: [
      {
        id: 'van10-q1',
        prompt: 'Khi đề yêu cầu *"Phân tích sự chuyển biến tâm trạng của nhân vật A"*, bố cục thân đoạn hợp lí nhất là:',
        options: [
          'Chỉ phân tích đoạn cuối',
          'Chia thành 2 chặng rõ rệt (Trước bước ngoặt $\\to$ Sau bước ngoặt) và chỉ ra nguyên nhân chuyển biến',
          'Phân tích tác giả',
          'Chép lại lời thoại',
        ],
        correctIndex: 1,
        explanation: 'Làm rõ 2 trạng thái đối chiếu và tác nhân gây chuyển biến giúp ăn trọn điểm.',
      },
      {
        id: 'van10-q2',
        prompt: 'Nếu đoạn NLVH 200 chữ yêu cầu phân tích cả nội dung lẫn nghệ thuật, nên phân bổ thế nào?',
        options: [
          'Tách thành 2 đoạn riêng',
          'Lồng ghép nghệ thuật ngay trong quá trình phân tích nội dung, hoặc dành 1 câu chốt nghệ thuật đặc sắc cuối thân đoạn',
          'Chỉ viết nội dung',
          'Chỉ liệt kê tên BPTT',
        ],
        correctIndex: 1,
        explanation: 'Kết hợp phân tích nghệ thuật song hành cùng nội dung giúp đoạn văn chặt chẽ và tự nhiên.',
      },
    ],
  },
  'van-11': {
    title: 'Phản xạ nhanh 1-chạm: Bài NLXH 6 đoạn chuẩn barem',
    subtitle: 'Kiểm tra cấu trúc 6 đoạn và phản đề sắc bén',
    questions: [
      {
        id: 'van11-q1',
        prompt: 'Trong bài NLXH 400 chữ (Sở HN) hoặc 1,5–2 trang (KHTN), đoạn **Phản đề** có tác dụng gì?',
        options: [
          'Bác bỏ hoàn toàn luận điểm mình vừa viết',
          'Lật ngược vấn đề, phê phán biểu hiện lệch lạc hoặc phân biệt ranh giới đúng–sai để lập luận đa chiều, chặt chẽ',
          'Kể lại câu chuyện cổ tích',
          'Thay thế kết bài',
        ],
        correctIndex: 1,
        explanation: 'Phản đề giúp bài nghị luận có chiều sâu tư duy phản biện thay vì một chiều.',
      },
      {
        id: 'van11-q2',
        prompt: 'Công thức viết đoạn **Giải pháp** trong NLXH đạt điểm tối đa gồm 3 thành phần nào?',
        options: [
          'Chủ thể + Hành động cụ thể + Cơ chế tác động (giải quyết nguyên nhân nào)',
          'Chủ thể + Khẩu hiệu',
          'Dẫn chứng + Mở bài',
          'Chỉ nêu mong muốn chung chung',
        ],
        correctIndex: 0,
        explanation: 'Phải chỉ rõ ai làm, làm việc gì đo được và việc đó tạo chuyển biến nhân–quả ra sao.',
      },
    ],
  },
  'van-12': {
    title: 'Phản xạ nhanh 1-chạm: Kho 12 Dẫn chứng NLXH',
    subtitle: 'Kiểm tra cách đưa dẫn chứng ngắn gọn, đúng ngữ cảnh',
    questions: [
      {
        id: 'van12-q1',
        prompt: 'Một dẫn chứng NLXH chuẩn mực cần có độ dài khoảng bao nhiêu trong bài 400 chữ?',
        options: ['Nửa trang giấy kể tiểu sử', '3–5 dòng: nêu tên nhân vật/sự kiện xác thực + hành động tiêu biểu + ý nghĩa gắn với luận điểm', 'Chỉ ghi tên người không giải thích', 'Dùng nhân vật hư cấu trong truyện cổ tích'],
        correctIndex: 1,
        explanation: 'Dẫn chứng phải có thật, ngắn gọn, có phân tích kết nối với luận điểm.',
      },
      {
        id: 'van12-q2',
        prompt: 'Lỗi thường gặp nhất khi dùng dẫn chứng trong bài NLXH là:',
        options: [
          'Dẫn chứng xác thực',
          'Sa vào **kể lể tiểu sử** dài dòng hoặc dùng dẫn chứng không ăn nhập với luận điểm đang bàn',
          'Phân tích ý nghĩa dẫn chứng',
          'Dùng 1–2 dẫn chứng tiêu biểu',
        ],
        correctIndex: 1,
        explanation: 'Dẫn chứng chỉ là điểm tựa cho lí lẽ, không phải bài kể chuyện.',
      },
    ],
  },
  'van-13': {
    title: 'Phản xạ nhanh 1-chạm: So sánh – Liên hệ & Ngữ liệu đôi',
    subtitle: 'Kiểm tra cấu trúc bài so sánh hai văn bản',
    questions: [
      {
        id: 'van13-q1',
        prompt: 'Khi đề yêu cầu so sánh hai đoạn thơ hoặc hai nhân vật, trình tự lập luận mạch lạc nhất là:',
        options: [
          'Chỉ phân tích đoạn 1',
          'Điểm tương đồng $\\to$ Điểm khác biệt (về nội dung và nghệ thuật) $\\to$ Lí giải nguyên nhân (phong cách tác giả, bối cảnh)',
          'Chép song song hai đoạn',
          'Chỉ nêu điểm khác biệt',
        ],
        correctIndex: 1,
        explanation: 'Đủ 3 bước Tương đồng – Khác biệt – Lí giải là barem chuẩn của dạng đề so sánh.',
      },
      {
        id: 'van13-q2',
        prompt: 'Từ khóa bắt buộc khi lí giải sự khác biệt giữa hai tác phẩm cùng đề tài là:',
        options: ['Dấu ấn phong cách cá nhân của tác giả và hoàn cảnh sáng tác', 'Số câu chữ khác nhau', 'Tên nhân vật khác nhau', 'Thời tiết khác nhau'],
        correctIndex: 0,
        explanation: 'Mọi sự khác biệt nghệ thuật đều bắt nguồn từ cá tính sáng tạo và bối cảnh lịch sử–văn hóa.',
      },
    ],
  },
  'van-14': {
    title: 'Phản xạ nhanh 1-chạm: Chiến thuật 120 phút môn Văn',
    subtitle: 'Kiểm tra phân bổ thời gian và nháp 3 phút',
    questions: [
      {
        id: 'van14-q1',
        prompt: 'Trong đề Văn 120 phút, thời gian tối ưu dành cho phần Đọc hiểu (4,0đ) và Đoạn NLVH 200 chữ (2,0đ) là:',
        options: [
          '90 phút Đọc hiểu + 30 phút Viết',
          '~30 phút Đọc hiểu + ~25 phút Đoạn NLVH (còn ~55–60 phút cho Bài NLXH và rà soát)',
          '10 phút Đọc hiểu + 110 phút NLXH',
          'Không cần canh giờ',
        ],
        correctIndex: 1,
        explanation: 'Khóa mốc phút 30 (xong Đọc hiểu) và phút 55 (xong NLVH) để không bị thiếu giờ ở bài NLXH 4,0 điểm.',
      },
      {
        id: 'van14-q2',
        prompt: 'Ở phút 115 khi làm bài NLXH mà vẫn chưa kịp viết xong phần Giải pháp và Kết bài, xử lý thế nào?',
        options: [
          'Bỏ luôn Kết bài',
          'Co gọn Giải pháp thành 1 câu ghép 2 vế (cá nhân + cộng đồng) và viết Kết bài 2 dòng chốt lại vấn đề',
          'Viết tiếp phần Thân bài thật dài',
          'Xóa bài làm lại',
        ],
        correctIndex: 1,
        explanation: 'Giữ đủ cấu trúc mở–thân–kết giúp bảo toàn điểm hình thức và trọn vẹn bố cục.',
      },
    ],
  },
};
