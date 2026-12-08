export default {
  id: 'tl-1',
  title: 'Chiến thuật phòng thi 120 phút, Trạm khóa điểm 8,5–9,5 & Checklist 12 lỗi mất điểm oan',
  part: 4,
  subject: 'Chiến thuật & Casio',
  level: 'Nền tảng',
  examWeight: 'Bảo toàn 8.5 – 9.5+ điểm toàn bài thi Toán Sở HN',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Chiến thuật phòng thi 120 phút',
    subtitle: 'Kiểm tra nguyên tắc Trạm khóa điểm 8,5 và các lỗi trừ điểm oan kinh điển',
    questions: [
      {
        id: 'tl1-q1',
        prompt: 'Tại **phút 78** trong phòng thi 120 phút Sở Hà Nội (khi vừa xong Câu I đến Câu IV.2b), việc quan trọng nhất bạn nên làm là gì?',
        options: [
          'Lao ngay vào cày Câu IV.2c dù chưa soát lại bài',
          'Dừng lại $7$ phút tại **Trạm khóa điểm an toàn**: soát lại toàn bộ Câu I đến IV.2b (đề, điều kiện, kết luận, đơn vị) để khóa chặt $8,5$ điểm trước khi chiến Câu V & IV.2c',
          'Nộp bài sớm',
          'Chép lại toàn bộ bài làm cho đẹp hơn',
        ],
        correctIndex: 1,
        explanation: 'Thí sinh mất điểm nặng nhất khi sa lầy sớm vào Câu IV.2c mà để sót lỗi ngớ ngẩn ở 8,5 điểm nền. Khóa chặt 8,5 điểm ở phút 78–85 rồi mới dùng 30 phút cuối chinh phục Câu V & IV.2c là chiến thuật tối ưu!',
      },
      {
        id: 'tl1-q2',
        prompt: 'Trong phòng thi, nếu viết nhầm một dòng lời giải, cách sửa bài chuẩn nhất để không bị mất điểm hoặc phạm quy là gì?',
        options: [
          'Dùng bút xóa trắng xóa đè lên',
          'Tô đen kín hoặc viết đè chữ mới lên chữ cũ',
          'Gạch chéo một nét dứt khoát phần viết nhầm rồi viết lại sạch sẽ bên cạnh/bên dưới',
          'Xé tờ giấy thi xin tờ mới ngay lập tức',
        ],
        correctIndex: 2,
        explanation: 'Tuyệt đối không tô đè lên chữ cũ (rất dễ khiến giám khảo đọc nhầm số); chỉ cần gạch chéo một nét dứt khoát rồi viết lại sạch sẽ.',
      },
    ],
  },
  callouts: [
    {
      type: 'intuition',
      title: 'Hình dung đơn giản: Vì sao nhiều bạn học giỏi vẫn mất điểm oan?',
      content: `- Bài thi Toán Sở Hà Nội GDPT 2018 (không còn nhân hệ số 2) dành tới **$7,0$ điểm** cho mô hình hóa thực tiễn và chỉ **$3,0$ điểm** tư duy thuần túy. Phổ điểm tập trung quanh $6,5–7,5$ và mốc $9,0+$ rất hiếm không phải vì học sinh không biết làm, mà vì **sa lầy quá lâu ở Câu IV.2b rồi bỏ lỡ Câu IV.2c & Câu V**, hoặc mất điểm lẻ tẻ vì quên điều kiện, nhầm $x \\in \\mathbb{Z}$ với $x \\in \\mathbb{R}$, viết dấu "$=$" thay vì "$\\ge$" ở Câu V!
- Hãy chia $120$ phút thi thành **2 vòng ngăn cách bởi Trạm khóa điểm phút 78**: Vòng 1 khóa chặt $8,5$ điểm chắc chắn; Vòng 2 dồn toàn lực lấy $9,0–10,0$ mà tâm lý hoàn toàn vững vàng!`,
    },
    {
      type: 'theorem',
      title: 'Lịch trình phân bổ 120 phút & Trạm khóa điểm an toàn 8,5–9,5',
      content: `| Khung thời gian | Nhiệm vụ phòng thi | Quỹ thời gian | Điểm tích lũy | Quy tắc kiểm tra chéo ngay sau mỗi câu |
|---|---|---:|---:|---|
| **Phút 0 – 2** | Đọc lướt toàn đề, gạch chân từ khóa bẫy | $2$ phút | $0$ | Gạch chân: *"tất cả giá trị $x$"* hay *"$x$ nguyên"*, *"làm tròn"*, *"đường kính"*, *"không nắp"*, *"không hoàn lại"*. |
| **Phút 2 – 12** | **Câu I** (Thống kê và Xác suất) | $10$ phút | $1,5$ | Cộng kiểm tra tổng tần số $= N$, rà câu *"đồng khả năng"*, rút gọn phân số xác suất. |
| **Phút 12 – 27** | **Câu II** (Biểu thức căn & Câu hỏi phụ) | $15$ phút | $3,0$ | Bấm **CALC** hiệu **(Đề) − (Rút gọn)** tại $x = 2,345$; đối chiếu mọi nghiệm ý 3 với ĐKXĐ. |
| **Phút 27 – 50** | **Câu III** (2 bài lập PT/HPT & Viète) | $23$ phút | $5,5$ | Bấm máy kiểm tra nghiệm PT/HPT; thử trực tiếp nghiệm vào lời văn đề bài; kiểm tra $\\Delta > 0$ và đối chiếu $m$. |
| **Phút 50 – 78** | **Câu IV.1** (Hình khối) & **Câu IV.2a, 2b** | $28$ phút | $8,5$ | Kiểm tra đơn vị ($\\text{cm}^2, \\text{cm}^3$, lít), hướng làm tròn thực tế; rà thứ tự đỉnh tam giác đồng dạng & luận cứ ngoặc. |
| **Phút 78 – 85** | **TRẠM KHÓA ĐIỂM AN TOÀN** | $7$ phút | **Khóa chặt $8,5$** | Tạm dừng câu khó, soát lại toàn bộ Câu I đến IV.2b xem có chép sai đề, thiếu điều kiện hay thiếu kết luận không. |
| **Phút 85 – 115** | **Câu V** (Tối ưu $0,5$đ) & **Câu IV.2c** (Hình $0,5$đ) | $30$ phút | $9,0 – 10,0$ | Nếu Câu V là tối ưu thực tế quen mô hình (như 2025, 2026), **ưu tiên làm Câu V trước IV.2c** vì dễ lấy điểm nhanh hơn; dùng TABLE soi điểm rơi trước khi giải. |
| **Phút 115 – 120** | Rà soát tổng thể cuối giờ theo **Checklist 12 lỗi** | $5$ phút | Bảo toàn điểm | Soát số báo danh, số tờ; sửa sai bằng gạch chéo một nét rồi viết lại bên cạnh, không tô đè. |`,
    },
    {
      type: 'warning',
      title: 'Checklist 12 lỗi mất điểm oan kinh điển tại phòng thi Sở GD&ĐT Hà Nội',
      content: `Trong $5$ phút cuối trước khi nộp bài, rà soát toàn bộ bài làm theo đúng $12$ điểm kiểm tra sau:
1. **Chép nhầm đề bài vào giấy thi:** Soát lại số mũ, dấu cộng – trừ và hệ số ở dòng đầu tiên của từng câu trước khi tính tiếp.
2. **Thiếu câu lập luận "đồng khả năng"** hoặc viết sai ký hiệu $n(\\Omega) = \\{\\dots\\}$ trong bài Xác suất Câu I.2.
3. **Làm tròn sai yêu cầu đề bài** hoặc viết nhầm dấu "$=$" thay cho "$\\approx$" khi thay $\\pi \\approx 3,14$ hay tính tần số tương đối thập phân vô hạn.
4. **Quên ghi lại ĐKXĐ trước khi rút gọn** và quên ghi rõ *"thỏa mãn điều kiện"* / *"loại"* khi đối chiếu nghiệm ở Câu II.
5. **Nhầm dạng $x \\in \\mathbb{Z}$ với $x \\in \\mathbb{R}$** ở Câu II.3 (bỏ sót nghiệm phân số như $x = \\frac{1}{4}$ ở đề Hà Nội 2026) hoặc **nhân chéo** làm đảo chiều sai bất phương trình.
6. **Gọi ẩn thiếu đơn vị, thiếu điều kiện chặt** ($x \\in \\mathbb{N}^*$, $x > T_{\\text{chung}}$, $x > v_{\\text{nước}}$) hoặc quên đổi đơn vị phút sang giờ, lít sang $\\text{cm}^3$ ở Câu III và IV.1.
7. **Dùng Định lý Viète khi chưa chứng minh $\\Delta > 0$** (hoặc $ac < 0$), hoặc quên điều kiện $x_1, x_2 \\neq 0$ khi nghiệm ở mẫu và $x_1, x_2 \\ge 0$ khi nghiệm trong căn.
8. **Nhầm đường kính với bán kính, có nắp với không nắp**, hoặc làm tròn ngược thực tế (chia ra $16,59$ xô nhưng kết luận $16$ xô thay vì ít nhất $17$ xô) ở Câu IV.1.
9. **Viết lệch thứ tự đỉnh tương ứng** của hai tam giác đồng dạng hoặc thiếu giải thích luận cứ hình học trong ngoặc ở Câu IV.2.
10. **Ngộ nhận tính chất hình học chưa chứng minh** (nhìn hình vẽ đoán thẳng hàng hay bằng nhau rồi dùng luôn) hoặc dùng điều cần chứng minh làm giả thiết.
11. **Viết sai dấu "$=$" thay vì dấu "$\\ge$"** ở ràng buộc thực tế Câu V (bài học bị trừ $0,25$ điểm tại Hà Nội 2026) hoặc quên chỉ ra dấu "$=$" xảy ra khi nào ở bài cực trị.
12. **Kết luận sai ký hiệu tập nghiệm hoặc tô đè lên chữ cũ:** Khi có nhiều cặp nghiệm phải viết rõ *"$(x; y) = (1; 0)$ hoặc $(x; y) = (0; \\frac{2}{3})$"* thay vì nối bằng dấu phẩy dễ hiểu nhầm; nếu viết nhầm, gạch chéo một nét dứt khoát rồi viết lại sạch sẽ bên cạnh.`,
    },
  ],
  examples: [],
  exercises: [],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Chiến thuật 120 phút Sở HN', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Vòng 1: Phút 0–78', level: 1, x: 50, y: 140 },
      { id: 'n2', label: 'Trạm khóa điểm 78–85', level: 1, x: 270, y: 140 },
      { id: 'n3', label: 'Vòng 2: Phút 85–120', level: 1, x: 500, y: 140 },
      { id: 'n1-1', label: 'Câu I → IV.2b (8,5 điểm nền)', level: 2, x: 20, y: 260 },
      { id: 'n2-1', label: 'Soát ĐKXĐ, đơn vị, kết luận', level: 2, x: 255, y: 260 },
      { id: 'n3-1', label: 'Ưu tiên Câu V → IV.2c & 12 lỗi', level: 2, x: 485, y: 260 },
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
