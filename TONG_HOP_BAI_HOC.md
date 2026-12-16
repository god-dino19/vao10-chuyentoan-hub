# TỔNG HỢP TOÀN BỘ 84 BÀI HỌC & 40 LAB TƯƠNG TÁC — VÀO 10 CHUYÊN TOÁN HUB V2.0

> Tài liệu được xuất tự động từ dữ liệu V2.0 đã qua kiểm toán (`scripts/audit-v2.mjs`).
> Bao gồm đủ 4 Chặng học tập (84 bài), 40 Lab & Công cụ Trực quan hóa, 6 Đề thi thử bấm giờ, 20 tình huống Phản xạ 30 giây, 4 Bảng tra cứu nhanh & 8 Bổ đề ngoài SGK.

## Mục lục 4 Chặng học tập (84 bài)
- **undefined** (`84` bài): 21 bài vi mô theo đúng cấu trúc Câu I → Câu V: Thống kê – Xác suất, Rút gọn căn, Lập PT/HPT, Parabol – Viète, Hình khối, Hình phẳng & Tối ưu.
- **undefined** (`84` bài): 17 bài vi mô: Đọc hiểu & Tiếng Việt → Viết NLVH & NLXH → Chốt chiến thuật 120 phút.
- **undefined** (`84` bài): 44 bài nâng cao & phân loại: Số học → Đại số PT/HPT → Bất đẳng thức → Hình học phẳng → Tổ hợp.
- **undefined** (`84` bài): Chiến thuật 120 phút, Trạm khóa điểm 8,5–9,5, Checklist 12 lỗi oan & Cẩm nang Casio fx-580VN X / fx-880BTG.

---
## undefined

### [so-1] Thống kê ghép nhóm, Tần số tương đối & Biểu đồ hình quạt tròn
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 0.75 điểm (Câu I.1 Đề Sở Hà Nội)
- **Tóm tắt 30s:** Lấy tần số nhóm chia cỡ mẫu nhân 100% để ra $f_i$; nửa khoảng $[a; b)$ nhận đầu trái $a$, loại đầu phải $b$.
- **Lab / Trực quan:** `stats-pie` — _Kéo thanh trượt tỉ lệ % trong sơ đồ quạt tròn trên để thấy góc ở tâm đổi theo quy tắc $1\% = 3,6^\circ$ và thử đặt giá trị ngay biên $50$ vào hai nhóm._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Siêu dễ)
- **Ví dụ đề thật:** 3 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-2] Xác suất 1 bước & 2 bước: Có hoàn lại vs Không hoàn lại
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 0.75 điểm (Câu I.2 Đề Sở Hà Nội)
- **Tóm tắt 30s:** Luôn khẳng định **đồng khả năng**, tách rõ tập $\Omega$ và số $n(\Omega)$, phân biệt 3 kiểu bốc (hoàn lại / lần lượt / đồng thời).
- **Lab / Trực quan:** `prob-grid` — _Chuyển qua lại 3 nút chế độ trong bảng hai chiều phía trên để thấy đường chéo $(a; a)$ bị gạch bỏ khi không hoàn lại và nửa dưới bị bỏ khi lấy đồng thời._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Siêu dễ)
- **Ví dụ đề thật:** 3 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-3] Quy trình 4 bước rút gọn căn, Tính giá trị & Giải BPT phân thức
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 1.5 điểm (Câu II Đề Sở Hà Nội)
- **Tóm tắt 30s:** Giữ ĐKXĐ, đổi dấu mẫu $a - x \to -(x-a)$, bọc ngoặc khi trừ tử, và giải BPT phân thức bằng chuyển vế $0$ (CẤM nhân chéo).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Rút gọn & Giải BPT không nhân chéo)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-4] Tìm x nguyên (x ∈ ℤ) để biểu thức P nhận giá trị nguyên
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 0.5 điểm (Câu II.3 Đề Sở Hà Nội – Dạng 4)
- **Tóm tắt 30s:** Chỉ khi đề ghi rõ **$x \in \mathbb{Z}$** mới tách phần nguyên rồi lập luận $\sqrt{x} \in \mathbb{N}$ để cho mẫu là **ước của tử**.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — So sánh trực tiếp với Bài so-5)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-5] Kỹ thuật Kẹp khoảng giá trị tìm x thực (x ∈ ℝ) để P nguyên
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Phân loại 8–10 · **Trọng số:** 0.5 điểm (Câu II.3 Đề chính thức Sở HN 2026 – Dạng 5)
- **Tóm tắt 30s:** Đề hỏi **"tìm $x$"** (không có chữ nguyên) $\implies$ chặn hai đầu $m < P < n$, liệt kê số nguyên trong khoảng rồi giải tìm $x \in \mathbb{R}$.
- **Lab / Trực quan:** `interval-clamp` — _Di chuyển thanh trượt $x$ trên trục số ở sơ đồ kẹp khoảng để thấy dù $x$ tiến tới vô cùng, $P$ luôn nằm kẹp giữa $-\frac{4}{3}$ và $1$, và đi qua đúng $2$ vạch nguyên $-1, 0$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Đối chiếu trực tiếp với Bài so-4)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-6] GTLN/GTNN biểu thức căn, Tham số m & Cầu nối PT vô tỉ KHTN
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Phân loại 8–10 · **Trọng số:** 0.5 điểm (Câu II.3 Sở HN) & 1.5–2.0 điểm (Câu I.1 Vòng 1 KHTN)
- **Tóm tắt 30s:** Min/Max tách $a\sqrt{x} + \frac{b}{\sqrt{x}}$ dùng AM-GM; Tham số $m$ cô lập $\sqrt{x} = f(m)$ và ép đủ điều kiện ($\ge 0$ và $\neq t_0$).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Chia tử cho mẫu dùng AM-GM)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-7] Bài toán Chuyển động & Năng suất – Làm chung, làm riêng
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 1.0 – 2.0 điểm (Câu III.1 & III.2 Đề Sở Hà Nội)
- **Tóm tắt 30s:** Kẻ bảng 3 cột $S = v \cdot t$ (hoặc $A = N \cdot t$), luôn quy đổi phút ra giờ, đặt điều kiện chặt ($v > v_{\text{nước}}$ hoặc $x, y > T_{\text{chung}}$).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Đổi phút & lập phương trình)
- **Ví dụ đề thật:** 4 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-8] Bài toán Tiền điện bậc thang, Lãi suất & Giảm giá chồng tầng
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 1.0 – 1.5 điểm (Câu III.1 & III.2 Đề Sở Hà Nội)
- **Tóm tắt 30s:** Giảm $a\%$ nhân $(1 - \frac{a}{100})$; tăng $b\%$ nhân $(1 + \frac{b}{100})$; tiền điện bậc thang luôn tính ngưỡng trần từng bậc trước khi chia đơn giá bậc cao.
- **Lab / Trực quan:** `tiered-tariff` — _Kéo thanh trượt số kWh trên sơ đồ tiền điện bậc thang để thấy cách tách $480.000\text{đ}$ thành Bậc 1 ($160.000\text{đ}$) + Bậc 2 ($200.000\text{đ}$) + phần dư ở Bậc 3 ($120.000\text{đ}$)._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Giảm giá chồng tầng không cộng dồn)
- **Ví dụ đề thật:** 3 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-9] Pha chế dung dịch, Mảnh vườn có lối đi & Cầu nối HPT Chuyên KHTN
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nâng cao · **Trọng số:** 1.0 điểm (Câu III Sở HN) & 1.5–2.0 điểm (Câu I.2 Vòng 1 KHTN)
- **Tóm tắt 30s:** Pha chế bảo toàn tổng khối lượng & chất tan; Mảnh vườn phân biệt lối đi bao quanh $(x-2d)(y-2d)$ với chữ thập $(x-d)(y-d)$.
- **Lab / Trực quan:** `garden-path` — _Chuyển giữa 2 chế độ trên sơ đồ mảnh vườn để nhìn thấy phần đất trồng hoa còn lại $(x - 2d)(y - 2d)$ và $(x - d)(y - d)$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Pha chế dung dịch)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-20] Lập PT/HPT thực tế nâng cao (2 năm %, Hàng ghế, Đuổi kịp)
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nâng cao · **Trọng số:** 1.5 điểm (Câu III.1 Sở HN GDPT 2018)
- **Tóm tắt 30s:** Tăng 2 năm dùng lũy thừa $(1+r)^2$; bài hàng ghế đặt điều kiện $x, y \in \mathbb{N}^*$ và khử tích $xy$; bài đuổi kịp cộng thời gian vào đúng giờ xuất phát.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Tăng trưởng 2 năm)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-10] Định lý Viète: Biểu thức đối xứng & Kỹ thuật Hạ bậc không đối xứng
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nâng cao · **Trọng số:** 0.5 – 0.75 điểm (Câu III.3 Đề Sở Hà Nội)
- **Tóm tắt 30s:** Luôn kiểm tra $\Delta > 0$ (hoặc $ac < 0$) trước khi dùng Viète; gặp biểu thức lệch $x_1^2$ thì hạ bậc $x_1^2 = sx_1 - p$, gặp $x_1x_2 = 1$ thì đổi $\frac{1}{x_1} = x_2$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Hạ bậc $x_1^2 = sx_1 - p$ bằng số cụ thể)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-11] Tương giao Parabol (P) – Đường thẳng (d) & Viète có điều kiện ràng buộc
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Phân loại 8–10 · **Trọng số:** 0.5 – 0.75 điểm (Câu III.3 Khảo sát các quận Hà Nội)
- **Tóm tắt 30s:** Hoành độ giao điểm là nghiệm PT bậc hai; hai phía $Oy \iff ac < 0$; cùng bên phải $Oy \iff \Delta > 0, S > 0, P > 0$; trị tuyệt đối thì bình phương rồi chia dấu $P$.
- **Lab / Trực quan:** `parabola-line` — _Chuyển qua lại 2 chế độ trên đồ thị $(P)$ và $(d)$ để quan sát hoành độ $x_1, x_2$ nằm cùng bên phải trục $Oy$ hay nằm hai phía trục $Oy$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Hạ bậc $x_1^2 = sx_1 - p$ trong bài Parabol)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-18] Ứng dụng Tỉ số lượng giác vào bài toán thực tế
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 1.0 – 1.5 điểm (Câu IV.1 / Thực tế Sở HN GDPT 2018)
- **Tóm tắt 30s:** Cả góc nâng và góc hạ đều đo so với **tia nằm ngang**; giữ nguyên căn/phân số đến bước cuối mới làm tròn và luôn kiểm tra máy tính ở chế độ chữ **D** (Degree).
- **Lab / Trực quan:** `trig-elevation` — _Kéo thanh trượt góc nâng α, góc hạ β và bật cảnh báo bẫy nhầm góc kề tường đứng để thấy cả hai đều đo so với tia nằm ngang._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Bóng cột cờ & Góc nâng)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-19a] Độ dài cung tròn, Hình quạt tròn & Hình vành khuyên
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 1.0 – 1.5 điểm (Câu IV.1 / Hình học thực tế Sở HN GDPT 2018)
- **Tóm tắt 30s:** Cung tròn & Hình quạt tròn chỉ là **tỉ lệ $\frac{n}{360}$ của cả hình tròn**; Hình vành khuyên là lấy diện tích tròn lớn trừ tròn nhỏ $\pi(R^2 - r^2)$.
- **Lab / Trực quan:** `arc-sector-rotation` — _Kéo bán kính ngoài R, bán kính trong r và góc quét n° ở tab Cần gạt nước để so sánh công thức đúng π(R² − r²) với bẫy sai π(R − r)²._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Tỉ lệ % của $360^\circ$)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-19b] Đa giác đều & Phép quay
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 0.5 – 1.0 điểm (Nội dung mới GDPT 2018 – Sở Hà Nội)
- **Tóm tắt 30s:** Đa giác đều $n$ cạnh nội tiếp $(O)$ chia vòng tròn $360^\circ$ thành $n$ góc ở tâm bằng nhau $\frac{360^\circ}{n}$; phải nêu đủ **3 yếu tố** của phép quay: tâm, chiều, góc quay.
- **Lab / Trực quan:** `arc-sector-rotation` — _Chọn tab "Phép quay Đa giác đều", đổi số cạnh n và kéo góc quay 0° → 360° để thấy đa giác tự khớp lên chính nó tại bội của 360°/n._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Góc quay cơ bản của 4 đa giác quen thuộc)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-12] Hình trụ thực tế: Diện tích, Thể tích & Mực nước thay đổi
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 1.0 điểm (Câu IV.1 Đề Sở Hà Nội 2025 & 2026)
- **Tóm tắt 30s:** Công thức $S_{xq} = 2\pi Rh$, $V = \pi R^2 h$; phân biệt cột nước đã dùng vs còn lại; $1\text{ lít} = 1\text{ dm}^3 = 1000\text{ cm}^3$; giữ $\pi$ đến bước cuối.
- **Lab / Trực quan:** `solid-cylinder-water` — _Kéo thanh trượt độ hạ mực nước $\Delta h$ trên mô hình hình trụ để thấy phần nước đã dùng chính là một hình trụ có chiều cao bằng đúng $\Delta h$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Đổi đơn vị & Thể tích hình trụ)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-13] Hình nón, Hình cầu, Thả vật nước tràn & Khối hình ghép
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nâng cao · **Trọng số:** 1.0 điểm (Câu IV.1 Khảo sát các quận Hà Nội)
- **Tóm tắt 30s:** Hình nón nhớ $l^2 = h^2 + R^2$; Hình cầu nhớ $V = \frac{4}{3}\pi R^3$; Thả vật chìm áp dụng định luật Archimedes: $V_{\text{nước dâng}} + V_{\text{tràn}} = V_{\text{vật}}$.
- **Lab / Trực quan:** `solid-cone-sphere` — _Chuyển qua lại 2 mô hình trên sơ đồ khối nón–cầu và bật lớp đường phụ $(R, h, l)$ để thấy tam giác vuông Pythagore bên trong hình nón._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Đường sinh & Thể tích hình nón)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-14] Tứ giác nội tiếp, Đẳng thức tích & Kẻ đường kính phụ (Mô hình HN 2025)
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nâng cao · **Trọng số:** 3.0 điểm (Câu IV.2 Đề Sở Hà Nội 2025)
- **Tóm tắt 30s:** Ý a chứng minh 4 điểm cách đều trung điểm cạnh huyền (chuẩn GDPT 2018); Ý b kẻ đường kính phụ $AP$ để tạo góc vuông $90^\circ$; Ý c nối kết quả Ý b sang đồng dạng c.g.c.
- **Lab / Trực quan:** `plane-hn2025` — _Bật/tắt từng lớp dựng hình trên sơ đồ Đề Hà Nội 2025 để thấy đường kính phụ $AP$ (màu cam) mở khóa cặp tam giác đồng dạng ở Ý b._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Chứng minh 4 điểm đồng viên chuẩn GDPT 2018)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-15] Trực tâm ẩn, 5 điểm đồng viên & Cầu nối Hình học Vòng 1 KHTN (Mô hình HN 2026)
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Phân loại 8–10 · **Trọng số:** 3.0 điểm (Câu IV.2 Sở HN 2026 & Câu III Vòng 1 KHTN 2025)
- **Tóm tắt 30s:** Phát hiện **trực tâm ẩn** từ 2 đường cao vuông góc để chứng minh 3 điểm thẳng hàng; dùng kỹ thuật **5 điểm đồng viên** suy ra góc vuông $90^\circ$; chứng minh trùng tâm ngoại tiếp.
- **Lab / Trực quan:** `plane-hn2026` — _Bật lớp Trực tâm ẩn và lớp 5 điểm đồng viên $(EH)$ trên hình vẽ chuẩn tọa độ Đề Sở HN 2026 để thấy rõ $E, F, B$ thẳng hàng và $E, M, F, H, A$ cùng nằm trên một đường tròn._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Phát hiện trực tâm ẩn & 3 điểm thẳng hàng)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-16] Tối ưu biến nguyên dương & Ràng buộc bất đẳng thức thực tế (Câu V HN 2025–2026)
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Phân loại 8–10 · **Trọng số:** 0.5 điểm (Câu V Đề chính thức Sở HN 2025 & 2026)
- **Tóm tắt 30s:** Khác với $x \in \mathbb{R}$, biến nguyên $x \in \mathbb{N}^*$ nếu đỉnh parabol rơi vào số lẻ ($7,5$) thì phải kiểm tra **2 số nguyên kề hai bên** ($7$ và $8$) bằng $(x-k)(x-k-1) \ge 0$; bài đơn hàng bắt buộc viết dấu $\ge$.
- **Lab / Trực quan:** `discrete-opt` — _Quan sát 2 điểm nguyên $x = 7$ và $x = 8$ nằm hai bên đỉnh $x = 7,5$ trên đồ thị parabol để thấy chúng đạt cùng độ cao cực đại $36,12$ triệu._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — So sánh cực trị $x \in \mathbb{R}$ và $x \in \mathbb{N}^*$)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-17] Tối ưu hình học thực tế (AM-GM, Hằng đẳng thức) & Cầu nối BĐT Vòng 1 KHTN
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Phân loại 8–10 · **Trọng số:** 0.5 điểm (Câu V Sở HN) & 1.0 điểm (Câu II.2 Vòng 1 KHTN)
- **Tóm tắt 30s:** Không cần đạo hàm: dùng **AM-GM 2 số** khi tổng/tích không đổi, hoặc **xét hiệu tách nhân tử lớp 8** $S - S_0 = \frac{p(x-x_0)^2(x+2x_0)}{x} \ge 0$ sau khi soi điểm rơi bằng Casio `TABLE`.
- **Lab / Trực quan:** `solid-prism-tent` — _Bật đường cao $MH = \frac{\sqrt{36-x^2}}{2}$ trên mô hình chiếc lều lăng trụ để thấy cạnh đáy $x$ bị chặn trong $0 < x < 6$ và cách tối ưu $x^2(36 - x^2)$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Xét hiệu tách nhân tử thay cho AM-GM 3 số)
- **Ví dụ đề thật:** 3 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-1] Bản đồ đề Văn 2018 (Sở HN vs KHTN) & Lọc ngôn ngữ sáo rỗng
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nền tảng · **Trọng số:** Toàn đề 10.0 điểm (Sở HN & Chuyên KHTN)
- **Tóm tắt 30s:** Đề Văn GDPT 2018 dùng 100% ngữ liệu ngoài SGK và chấm 3 năng lực thực chất: Đọc hiểu tín hiệu văn bản, Phân tích chặt ~200 chữ và NLXH có căn cứ — học sinh tự nhiên thắng nhờ viết trực diện, bỏ văn mẫu sáo rỗng.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Cắt bỏ cụm từ sáo rỗng trong 15 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-2] Đọc hiểu Thơ: Nhận diện 5 thể thơ, Vần/Nhịp & Mạch cảm xúc
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nền tảng · **Trọng số:** 4.0 điểm (Phần I Đọc hiểu — Thể loại Thơ)
- **Tóm tắt 30s:** Đọc thơ lạ bằng tín hiệu kỹ thuật: đếm tiếng từng dòng trong 15 giây để chốt 5 thể thơ (0,5đ), sau đó bóc tách 6 lớp Vần – Nhịp – Nhân vật trữ tình – Mạch cảm xúc – Cảm hứng chủ đạo – Biểu tượng 2 tầng.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Nhận diện thể thơ & dấu hiệu trong 15 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-3] Đọc hiểu Truyện: Ngôi kể, Điểm nhìn, Tình huống & Chi tiết đắt giá
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nền tảng · **Trọng số:** 4.0 điểm (Phần I Đọc hiểu — Thể loại Truyện)
- **Tóm tắt 30s:** Đọc truyện không tóm tắt cốt truyện mà bắt đúng 7 tín hiệu tự sự: Ngôi kể (lời người kể chứ không phải lời thoại), Điểm nhìn (toàn tri/hạn tri), Tình huống truyện, Chi tiết đắt giá và 2 lớp tâm lý nhân vật.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Tránh bẫy Ngôi kể trong 15 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-4] Đọc hiểu Kí, Văn bản Nghị luận & Văn bản Thông tin (Đa phương thức)
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nền tảng · **Trọng số:** 4.0 điểm (Phần I Đọc hiểu — 3 thể loại còn lại)
- **Tóm tắt 30s:** Văn bản Thông tin thắng ở trục Nhan đề → Sa-pô → Đề mục → Số liệu/Biểu đồ; Văn bản Nghị luận thắng ở việc phân biệt rõ Luận đề – Luận điểm – Lí lẽ (vì sao?) – Bằng chứng (số liệu/sự kiện thật).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Phân biệt Lí lẽ và Bằng chứng trong 15 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-15] Đọc hiểu & Đoạn NLVH 200 chữ: Kí, Tản văn, Tùy bút ngoài SGK
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nâng cao · **Trọng số:** 3.0 – 5.0 điểm (Đọc hiểu + NLVH Sở HN & KHTN)
- **Tóm tắt 30s:** Kí/Tản văn/Tùy bút là văn xuôi phi hư cấu lấy "cái tôi trữ tình" trực diện làm trục nối; viết đoạn 200 chữ theo khung "Bình 3 nhịp" (Hiện thực xác thực 20% → Chữ nghĩa đa giác quan 50% → Cái tôi & Chất trữ tình 30%).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Khoanh nhanh cái tôi trữ tình trong 20 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-16] Đọc hiểu chuyên sâu: Truyện truyền kì, Trinh thám & VB Thông tin đa phương thức
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nâng cao · **Trọng số:** 3.0 – 4.0 điểm (Phần Đọc hiểu GDPT 2018)
- **Tóm tắt 30s:** Truyền kì luôn chấm đủ 2 vế (Kì ảo = nghệ thuật, Hiện thực = nội dung); Trinh thám bám trục Vụ án → Manh mối → Suy luận nhân–quả; VB Thông tin bám trục Sa-pô + Nguồn tin xác thực + Trực quan hóa phi ngôn ngữ.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Trả lời câu hỏi Yếu tố kì ảo trong 20 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-5] Công thức 3 bước phân tích Biện pháp tu từ & 11+3 BPTT trọng tâm
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nền tảng · **Trọng số:** 1.0 điểm (Câu 3 Đọc hiểu Sở HN & Trắc nghiệm KHTN)
- **Tóm tắt 30s:** Mọi câu phân tích Biện pháp tu từ đều chấm theo 3 hộp điểm độc lập: (1) Gọi tên & trích dẫn nguyên văn (0,25đ) → (2) Tác dụng hình thức gắn đúng bản chất BPTT (0,25đ) → (3) Tác dụng nội dung + thái độ tác giả (0,50đ).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Phân biệt nhanh Ẩn dụ vs Hoán dụ
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-6] Hệ thống Tiếng Việt trọng tâm & 15 câu Trắc nghiệm chuẩn Chuyên KHTN
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nâng cao · **Trọng số:** 1.0 điểm Trắc nghiệm (KHTN) & Câu Nhận biết (Sở HN)
- **Tóm tắt 30s:** Đừng chọn trắc nghiệm Tiếng Việt theo cảm tính; dùng phép thử ngữ pháp: đếm cụm C–V (đơn vs ghép), đặt làm vị ngữ (thành ngữ vs tục ngữ), kiểm tra từ "hãy/đừng/chớ" trước dấu (!) và kiểm tra 2 câu khác nhau cho phép liên kết.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Tránh bẫy dấu (!) trong 10 giây
- **Ví dụ đề thật:** 3 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-17] Ngân hàng Từ khóa & Công thức lắp ghép 2 tầng Câu Vận dụng / Liên hệ (1,0 điểm)
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nền tảng · **Trọng số:** 1.0 điểm (Câu 4–5 Đọc hiểu Sở HN & KHTN)
- **Tóm tắt 30s:** Tuyệt đối không trả lời kiểu hô khẩu hiệu 1 tầng; lắp ghép đúng 3 khớp nối (5–7 dòng): Chốt trực diện & Neo ngữ liệu (0,25đ) → Tầng Nhận thức 2 lí lẽ nhân–quả (0,50đ) → Tầng Hành động cụ thể tuổi 15 (0,25đ).
- **Lab / Trực quan:** `van-2tier-builder` — _Chọn chủ đề (Công nghệ, Gia đình, Tri thức, Môi trường) rồi lắp ghép 3 khớp nối: Chốt & Neo → Tầng Nhận thức → Tầng Hành động để tạo câu trả lời Vận dụng 1,0 điểm chuẩn barem._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Nâng cấp câu trả lời 1 tầng thành 2 tầng
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-7] Bộ khung Mở bài – Kết bài đa năng lắp ghép [...] (Thơ, Truyện & NLXH)
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nền tảng · **Trọng số:** 6.0 điểm (Phần II Viết — Đoạn 200 chữ & Bài NLXH)
- **Tóm tắt 30s:** Không tốn 10 phút "cắn bút" nghĩ câu mở đầu: dùng bộ khung lắp ghép [...] đi thẳng vào giọng điệu/tình huống (NLVH) hoặc nghịch lý thực tế (NLXH), kiểm soát chặt dung lượng Mở/Kết (25–35 chữ cho đoạn, 45–65 chữ cho bài).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Điền 3 ô [...] cho Mở đoạn Thơ trong 20 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-8] Kỹ thuật "Bình 3 nhịp" & 5 lỗi mất điểm Đoạn NLVH 200 chữ
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nâng cao · **Trọng số:** 2.0 điểm (Phần II Câu 1 — Sở HN & KHTN)
- **Tóm tắt 30s:** Muốn nhảy từ đoạn 1,0đ lên 1,75–2,0đ trong 25 phút, ghép 2 công cụ: bố cục Tổng – Phân – Hợp 8–10 câu liền mạch (tuyệt đối không xuống dòng) và kỹ thuật "Bình 3 nhịp" (Trích 5–8 chữ → Gọi tên tín hiệu NT → Giải mã ý nghĩa).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Biến câu kể lể thành câu "Bình 3 nhịp"
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-9] Thực chiến Đoạn NLVH 200 chữ phân tích Thơ ngoài SGK
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nâng cao · **Trọng số:** 2.0 điểm (Phần II Câu 1 — Thơ tự do & Thơ lục bát)
- **Tóm tắt 30s:** Mỗi đoạn mẫu 200 chữ chỉ chọn đúng 4 tín hiệu nghệ thuật đắt nhất (không chép cả dòng thơ dài), giải mã theo "Bình 3 nhịp" và khóa chặt bố cục 8 câu Tổng – Phân – Hợp (~220 chữ).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Viết 1 câu "Bình 3 nhịp" từ 1 cụm từ 4 chữ
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-10] Thực chiến Đoạn NLVH 200 chữ phân tích Truyện ngoài SGK
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nâng cao · **Trọng số:** 2.0 điểm (Phần II Câu 1 — Nhân vật & Tình huống truyện)
- **Tóm tắt 30s:** Đoạn trích truyện dài không được tóm tắt; chỉ chọn đúng 4 chi tiết "đinh" (2 chi tiết ngoại hình/hành động + 2 chi tiết nội tâm/lời nói) để giải mã theo "Bình 3 nhịp" gắn với ngôi kể và điểm nhìn.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chọn 2 chi tiết "đinh" từ 1 đoạn văn dài
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-11] Bài văn NLXH: Dạng 1 (Tư tưởng đạo lý) & Dạng 2 (Vấn đề đời sống – Giải pháp)
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nâng cao · **Trọng số:** 4.0 điểm (40% tổng điểm — Khu vực phân hóa mạnh nhất)
- **Tóm tắt 30s:** Phân biệt đúng Dạng 1 (Tư tưởng đạo lý — trọng tâm Bàn luận 2 tầng) với Dạng 2 (Vấn đề thực tế & Giải pháp — trọng tâm Giải pháp theo công thức [Chủ thể + Hành động + Cơ chế]), kết hợp đoạn Phản đề đặt ranh giới phân biệt.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Nâng cấp Giải pháp chung chung thành Giải pháp 3 thành phần
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-12] Kỹ thuật co giãn NLXH (400 chữ ↔ 1,5–2 trang) & 2 Bài văn mẫu
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Phân loại 8–10 · **Trọng số:** 4.0 điểm (Phần II Câu 2 — Sở HN & Chuyên KHTN)
- **Tóm tắt 30s:** Không kéo dài bài bằng cách lặp ý; giữ nguyên bộ khung 6 đoạn và chỉ bật 3 đòn bẩy: Tầng lập luận (1 → 2 tầng sâu), Dẫn chứng (1 gọn → 2 đối sánh), Phản biện (phản đề ngắn → phản biện biện chứng).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Mở rộng 1 luận điểm từ 1 tầng lên 2 tầng
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-13] Ngân hàng 12 Dẫn chứng thực tế xác thực (2023–2026) theo công thức 3 câu
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nâng cao · **Trọng số:** 0.75 – 1.0 điểm (Bằng chứng trong bài NLXH)
- **Tóm tắt 30s:** Thay dẫn chứng cũ mòn (Edison, Nick Vujicic...) bằng 12 dẫn chứng xác thực giai đoạn 2023–2026 theo đúng công thức 3 câu: Nhân vật/Sự kiện → Việc làm/Số liệu biết nói → Bình luận nối thẳng vào luận điểm.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Nén tiểu sử dài thành đúng 3 câu
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-14] Chiến thuật 120 phút phòng thi Văn, Nháp dàn ý 3 phút & Checklist tránh mất điểm oan
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nền tảng · **Trọng số:** Bảo toàn 1.0 – 1.5 điểm kỹ thuật phòng thi
- **Tóm tắt 30s:** Chia đồng hồ cứng theo 3 trạm khóa: 0–30p xong Phần I (4,0đ) → 30–55p xong Đoạn 200 chữ (2,0đ) → 55–112p viết Bài NLXH (4,0đ) → 112–120p rà soát 6 lỗi mất điểm oan; luôn dành 3 phút nháp trục từ khóa trước khi viết.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Gạch nháp 3 dòng trong 60 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-1] Phép chia có dư, ƯCLN & Định lý Bézout
- **Môn / Chuyên đề:** Số học · **Mức độ:** Nền tảng · **Trọng số:** 1.0 – 1.5 điểm (Câu 2.1 Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Muốn tìm nghiệm nguyên của phân thức $\frac{P(x)}{Q(x)}$, ta nhân thêm đa thức và lấy hiệu để **khử sạch ẩn $x$ trên tử**, ép mẫu $Q(x)$ thành ước của một hằng số nhỏ!
- **Lab / Trực quan:** `euclid-bezout` — _Trượt $a$ và $b$ trên thanh chia khối Euclid để thấy số dư $r$ luôn nhỏ hơn $b$ và cách thuật toán tìm ra cặp số Bézout $(x, y)$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Khử ẩn để tìm ước)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-2] Đồng dư thức & Mẹo chia hết cho hợp số (30, 60)
- **Môn / Chuyên đề:** Số học · **Mức độ:** Nền tảng · **Trọng số:** 1.0 – 1.5 điểm (Câu 2.1 Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Đồng dư $a \equiv b \pmod m$ nghĩa là $a - b$ chia hết cho $m$ (dư giống nhau khi chia $m$); muốn chứng minh chia hết cho hợp số $60$, tách thành $3 \cdot 4 \cdot 5$ **đôi một nguyên tố cùng nhau**.
- **Lab / Trực quan:** `modulo-clock` — _Chọn mô-đun $m = 5$ hoặc $m = 7$ trên đồng hồ đồng dư rồi kéo thanh $a$ để thấy mọi số rơi vào cùng một vạch kim đều cộng/trừ/nhân giống hệt nhau._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Dùng số dư âm để nâng lũy thừa)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-3] Số dư của số chính phương & Bài toán giai thừa
- **Môn / Chuyên đề:** Số học · **Mức độ:** Nền tảng · **Trọng số:** 1.0 – 1.5 điểm (Câu 2.1 Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Số chính phương chia $3, 4$ chỉ dư $0, 1$; chia $8$ chỉ dư $0, 1, 4$. Nếu $p \mid n^2$ ($p$ nguyên tố) thì $p^2 \mid n^2$; gặp $n!$ lớn hơn mốc thì dùng $\pmod{25}$ hoặc $\pmod{9}$ khóa cứng!
- **Lab / Trực quan:** `quadratic-residues` — _Chọn $m = 8$ trên bảng số dư chính phương để thấy $x^2 + y^2 \pmod 8$ chỉ nhận tối đa $\{0, 1, 2, 4, 5\}$, hoàn toàn loại trừ được $3, 6, 7$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Chứng minh vô nghiệm bằng mod 4)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-4] Nguyên lý Kẹp số chính phương
- **Môn / Chuyên đề:** Số học · **Mức độ:** Nâng cao · **Trọng số:** 1.0 – 1.5 điểm (Câu 2.1 Vòng 2 KHTN)
- **Tóm tắt 30s:** Kẹp số chính phương $B$ vào giữa hai bình phương liên tiếp $A^2 < B < (A+1)^2$ để suy ra vô nghiệm, hoặc giữa $A^2 < B < (A+2)^2$ để ép cứng $B = (A+1)^2$!
- **Lab / Trực quan:** `square-squeeze` — _Trượt $B$ giữa $A^2$ và $(A+2)^2$ trên trục số kẹp chính phương để thấy chỉ có duy nhất một vạch chính phương $(A+1)^2$ lọt vào giữa._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Chứng minh $n^2 + n + 1$ không là số chính phương)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-5] Phương pháp Biệt thức Δ & Hiệu hai bình phương
- **Môn / Chuyên đề:** Số học · **Mức độ:** Nâng cao · **Trọng số:** 1.0 – 1.5 điểm (Câu 2.1 Vòng 2 KHTN)
- **Tóm tắt 30s:** Coi PT bậc 2 theo 1 ẩn rồi ép $\Delta$ là **số chính phương** ($\Delta = k^2$), hoặc nhân $4$ để biến về **hiệu hai bình phương** $A^2 - B^2 = C$ rồi xét ước cùng tính chẵn lẻ.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Hiệu hai bình phương)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-6] Định lý Fermat nhỏ, Euler & Ước nguyên tố 4k+3
- **Môn / Chuyên đề:** Số học · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 điểm (Câu phân loại Vòng 2)
- **Tóm tắt 30s:** Fermat nhỏ $a^{p-1} \equiv 1 \pmod p$ ($p \nmid a$); ước nguyên tố dạng $4k+3$ không bao giờ chia hết $a^2+b^2$ trừ khi cùng chia hết $a$ và $b$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Dùng Fermat nhỏ hạ số mũ lớn)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-7] Bổ đề nâng số mũ (LTE) & Đếm bậc v₂
- **Môn / Chuyên đề:** Số học · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 – 2.0 điểm (Câu phân loại Vòng 2)
- **Tóm tắt 30s:** $v_p(N)$ là số mũ của $p$ trong phân tích thừa số nguyên tố của $N$; luôn kiểm tra điều kiện $p \mid (x-y)$ và $p \nmid x, y$ trước khi dùng LTE; trong phòng thi nên viết thẳng khai triển $(7+1)(\dots)$ cho $p=2, n$ lẻ.
- **Lab / Trực quan:** `lte-vp` — _Trượt số mũ lẻ $y$ trên mô hình $v_2(7^y + 1)$ để thấy dù $y$ tăng tới đâu thì bậc của $2$ vẫn luôn bị khóa cứng ở $3$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Tính tay $v_2(24)$ và $v_3(5^9 - 2^9)$)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-8] Phương trình phân thức đối xứng & Bước nhảy Viète
- **Môn / Chuyên đề:** Số học · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 điểm (Câu 2a Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Gặp $y + \frac{1}{y} = \frac{A^2+B^2}{AB}$ thì tách thành $\frac{A}{B} + \frac{B}{A}$ để rẽ 2 nhánh; gặp $\frac{a^2+b^2+c}{ab+d}=k$ thì dùng **Bước nhảy Viète** tạo nghiệm nhỏ hơn từ $a_2 = kb - a_1$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Trực giác Bước nhảy Viète với số cụ thể)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-9a] Cấp số nguyên ord_p(a) & Ứng dụng giải PT nghiệm nguyên mũ
- **Môn / Chuyên đề:** Số học · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 – 2.0 điểm (Câu phân loại Vòng 2 KHTN)
- **Tóm tắt 30s:** $\operatorname{ord}_p(a)$ là **chu kỳ ngắn nhất** để $a^d$ quay về $1 \pmod p$; mọi số mũ $n$ khác muốn $a^n \equiv 1 \pmod p$ bắt buộc phải chia hết cho $d$, và luôn có $d \mid (p - 1)$.
- **Lab / Trực quan:** `ord-cycle-wheel` — _Xoay vòng lặp lũy thừa $a^k \pmod p$ trên bánh xe chu kỳ để quan sát thời điểm đầu tiên số dư quay về $1$ — đó chính là cấp $\operatorname{ord}_p(a)$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Tính tay chu kỳ và tìm $\operatorname{ord}_7(2)$)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-9b] Định lý Thặng dư Trung Hoa (CRT) sơ cấp & Lùi vô hạn Fermat
- **Môn / Chuyên đề:** Số học · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 – 2.0 điểm (Câu phân loại Vòng 2 KHTN)
- **Tóm tắt 30s:** **CRT** giải hệ đồng dư khi các mô-đun **đôi một nguyên tố cùng nhau** (như bài toán đếm quân Hàn Tín); **Lùi vô hạn** chọn nghiệm nguyên dương có tổng nhỏ nhất rồi tạo ra bộ nghiệm nhỏ hơn để gây mâu thuẫn!
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Bài toán đếm quân Hàn Tín số nhỏ)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-1] Phương trình vô tỉ đặt 2 ẩn phụ (√A, √B, √AB)
- **Môn / Chuyên đề:** Đại số PT & HPT · **Mức độ:** Nền tảng · **Trọng số:** 1.5 – 2.0 điểm (Câu 1a Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Khi phương trình chứa 2 căn thức có tổng hoặc hiệu bên trong đơn giản, đặt $a = \sqrt{A},\; b = \sqrt{B} \ge 0$ để biến phương trình vô tỉ thành hệ hoặc phương trình đa thức bậc 2–3 theo $a, b$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Đặt 2 ẩn phụ cơ bản
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-2] Hệ phương trình gom cụm & Hằng đẳng thức bậc 3
- **Môn / Chuyên đề:** Đại số PT & HPT · **Mức độ:** Nền tảng · **Trọng số:** 1.5 – 2.0 điểm (Câu 1b Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Nhận diện cấu trúc $(a+b)^3 = a^3 + b^3 + 3ab(a+b)$ hoặc $(a+1)(b+1)$ để rút gọn toàn bộ hệ phương trình bậc cao về một phương trình ẩn phụ duy nhất.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Gom cụm lập phương một tổng
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-9] Phương trình vô tỉ nhân liên hợp & khóa phần trong ngoặc
- **Môn / Chuyên đề:** Đại số PT & HPT · **Mức độ:** Nâng cao · **Trọng số:** 1.5 – 2.0 điểm (Câu 1.1 Vòng 1 & Vòng 2 KHTN)
- **Tóm tắt 30s:** Dò nghiệm $x_0$ trong 30 giây, trừ đúng $\sqrt{A(x_0)}$ (nếu nghiệm hữu tỉ) hoặc biểu thức bậc nhất $ax+b$ (nếu nghiệm vô tỉ) rồi nhân liên hợp để kéo nhân tử chung $(x - x_0)$ hoặc $(x^2+px+q)$ ra ngoài và khóa chặt phần còn lại $> 0$.
- **Lab / Trực quan:** `conjugate-balancer` — _Dùng thanh trượt thử nhanh $x_0$ làm triệt tiêu hai vế rồi quan sát biểu thức liên hợp và phần trong ngoặc đổi dấu như thế nào._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Nhân liên hợp khi nhẩm được $x_0 = 0$
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-10] Giải PT & HPT bằng đánh giá Bất đẳng thức hai vế
- **Môn / Chuyên đề:** Đại số PT & HPT · **Mức độ:** Nâng cao · **Trọng số:** 1.5 – 2.0 điểm (Câu 1 Vòng 1 & Vòng 2 KHTN)
- **Tóm tắt 30s:** Kẹp một vế $\le c$ và vế còn lại $\ge c$ bằng AM-GM hoặc Bunyakovsky (Cauchy-Schwarz). Phương trình chỉ có nghiệm khi cả hai vế cùng đạt dấu bằng tại cùng một giá trị $x$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Kẹp qua hằng số $c = 2$
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-11] Hệ PT đẳng cấp, đối xứng loại I–II & Kỹ thuật Đồng bậc hóa
- **Môn / Chuyên đề:** Đại số PT & HPT · **Mức độ:** Nâng cao · **Trọng số:** 1.5 – 2.0 điểm (Câu 1.2 Vòng 1 & Vòng 2 KHTN)
- **Tóm tắt 30s:** Khi hệ lệch bậc chẵn–lẻ (PT bậc 2 bằng hằng số $c \neq 0$, PT còn lại có bậc 3 và bậc 1), lấy hằng số từ PT bậc 2 thế vào phần bậc 1 để đồng bậc thành bậc 3, xét $y = 0$ rồi chia cho $y^3$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Đồng bậc hóa siêu gọn
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-4] Hệ PT ẩn cấu trúc & Chứng minh nhân tử vô nghiệm
- **Môn / Chuyên đề:** Đại số PT & HPT · **Mức độ:** Nâng cao · **Trọng số:** 1.5 – 2.0 điểm (Câu I.2 Vòng 2 KHTN)
- **Tóm tắt 30s:** Khi gặp hệ không đối xứng hoặc hệ hoán vị vòng quanh có dạng $f(x) = f(y)$, tuyệt đối KHÔNG dùng đạo hàm — hãy tách nhân tử $(x - y)$ rồi chứng minh phần ngoặc còn lại luôn dương bằng tổng các bình phương hoặc 2 tam thức $\Delta < 0$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Tách bình phương thay thế đạo hàm
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-12] Đa thức hệ số nguyên & Phương trình nghiệm nguyên chứa đa thức
- **Môn / Chuyên đề:** Đại số PT & HPT · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 – 2.0 điểm (Câu phân loại Vòng 2 KHTN)
- **Tóm tắt 30s:** Hai vũ khí tối thượng của đa thức hệ số nguyên $\mathbb{Z}[x]$: (1) $(a - b) \mid (P(a) - P(b))$ giúp chặn ước khi không biết bậc; (2) Định lý Bézout giúp tách $(x - a_i)$ ra ngoài khi biết các điểm trùng.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Tại sao $a - b \mid P(a) - P(b)$?
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-3] BĐT AM-GM (Cô-si) & Cauchy-Schwarz (Dạng Engel)
- **Môn / Chuyên đề:** Bất đẳng thức · **Mức độ:** Nền tảng · **Trọng số:** 1.0 – 1.5 điểm (Câu 2.2 Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** AM-GM chuyển đổi giữa tổng và tích ($a + b \ge 2\sqrt{ab}$), còn Cauchy-Schwarz dạng Engel gộp tổng các phân số có tử là bình phương thành một phân số duy nhất $\sum \frac{x_i^2}{a_i} \ge \frac{(\sum x_i)^2}{\sum a_i}$.
- **Lab / Trực quan:** `amgm-rectangle` — _Kéo thanh trượt đổi cạnh $a$ của hình chữ nhật có chu vi $20$ để quan sát diện tích $a(10-a)$ đạt cực đại đúng lúc hình chữ nhật trở thành hình vuông $a = b = 5$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Gộp phân số bằng dạng Engel
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-5] Kỹ thuật AM-GM ngược dấu
- **Môn / Chuyên đề:** Bất đẳng thức · **Mức độ:** Nâng cao · **Trọng số:** 1.0 – 1.5 điểm (Câu 2.2 Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Mẫu số đứng dưới làm bất đẳng thức đổi chiều $\implies$ tách phân thức thành $A - \frac{\text{dương}}{\text{mẫu}}$ để biến dấu cộng thành dấu trừ, rồi đánh giá mẫu tăng lên bằng AM-GM.
- **Lab / Trực quan:** `reverse-amgm` — _Thay đổi giá trị $a, b$ để quan sát vì sao đánh giá thẳng mẫu $a^2+b^2 \ge 2ab$ làm ngược chiều $\le$, còn tách thành $a - \frac{ab^2}{a^2+b^2}$ lại xoay đúng chiều $\ge$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Tách $\frac{x}{x+y} = 1 - \frac{y}{x+y}$
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-6] BĐT Hölder & AM-GM cân bằng trọng số tại điểm rơi
- **Môn / Chuyên đề:** Bất đẳng thức · **Mức độ:** Nâng cao · **Trọng số:** 1.0 – 1.5 điểm (Câu 2.2 Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Khi biểu thức chứa tích nhiều nhân tử lệch bậc tại điểm rơi $a = k$, nhân thêm hằng số và lặp lại số lần thích hợp sao cho tại $a = k$ mọi số hạng đều bằng nhau và khi cộng lại biến $a$ tự triệt tiêu thành hằng số.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chọn hệ số tại điểm rơi $a = 4$
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-13] Bất đẳng thức đổi biến chuẩn hóa & Dấu bằng tại biên
- **Môn / Chuyên đề:** Bất đẳng thức · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 – 2.0 điểm (Câu 4 Vòng 1 & Vòng 2 KHTN)
- **Tóm tắt 30s:** Khi có $abc = 1$, đặt $a = \frac{x}{y},\; b = \frac{y}{z},\; c = \frac{z}{x}$ để biến giả thiết tích thành biểu thức đồng bậc tự do; khi đề cho $a, b, c \ge 0$ và giá trị tại biên $(0; u; u)$ tốt hơn tại tâm $(t; t; t)$, hãy sắp thứ tự $0 \le a \le b \le c$ và dồn $a$ về $0$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Tại sao $abc = 1$ lại đặt $a = \frac{x}{y}, b = \frac{y}{z}, c = \frac{z}{x}$?
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-7] Khai triển Abel & Bất đẳng thức Schur
- **Môn / Chuyên đề:** Bất đẳng thức · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.0 – 1.5 điểm (Câu 4 Vòng 2 KHTN)
- **Tóm tắt 30s:** Khai triển Abel gom tổng $\sum a_k b_k$ theo hiệu $(b_k - b_{k+1})$ để tận dụng giả thiết chặn tổng cộng dồn $S_k$; còn BĐT Schur bậc 3 xử lý các biểu thức đối xứng chứa $abc$ ở chiều ngược AM-GM.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Gom nhóm Abel cho 3 số & Chứng minh Schur 4 dòng
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-8a] Kỹ thuật Hạ bậc đa thức (UCT / Tiếp tuyến sơ cấp)
- **Môn / Chuyên đề:** Bất đẳng thức · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.0 – 1.5 điểm (Câu 4 Vòng 2 KHTN)
- **Tóm tắt 30s:** Khi gặp tổng các biểu thức 1 biến tách rời $\sum f(x_i)$ với bậc quá cao hoặc phân thức phức tạp, hạ bậc bằng bất đẳng thức tiếp xúc $f(x) \ge k x^m + n$ sao cho hiệu $f(x) - (kx^m+n)$ chứa nhân tử bình phương $(x - x_0)^2$.
- **Lab / Trực quan:** `uct-tangent` — _Quan sát đồ thị tiếp xúc tại điểm rơi $(1; 3)$: đường xanh $2x^4 + 1$ nằm hẳn dưới đường cam $x^{14} - x^6 + 3$ và chạm khít tại $x = 1$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Hạ bậc $x^3 + 2 \ge 3x$ tại $x_0 = 1$
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-8b] Cauchy-Schwarz 2 tầng & Kỹ thuật Dồn biến cơ bản
- **Môn / Chuyên đề:** Bất đẳng thức · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.0 – 1.5 điểm (Câu 4 Vòng 2 KHTN)
- **Tóm tắt 30s:** Dùng Cauchy-Schwarz tầng 1 để biến tổng bậc cao trên tử thành bình phương $(A)^2$ đồng bậc, dùng Engel tầng 2 để gộp $3$ phân số thành $1$ phân số, rồi dồn biến về $1$ biến $t$ hoặc $2$ biến bằng nhau $f(a,b,c) \ge f(a,t,t)$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Dồn biến 3 biến về $f(a, t, t)$
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-1] Trực tâm H, 6 tứ giác nội tiếp & Đường kính AA'
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Nền tảng · **Trọng số:** 1.5 – 2.0 điểm (Câu 3a–3b Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Khi có trực tâm $H$, lập tức khai thác $6$ tứ giác nội tiếp cơ bản ($AEHF, BCEF\dots$) để chuyển góc và kẻ đường kính $AA'$ tạo hình bình hành $BHCA'$ để nối $H$ với trung điểm $M_a$ của $BC$.
- **Lab / Trực quan:** `hh-1` — _Bật/tắt lớp Đường kính $AA'$ và Đối xứng của $H$ để thấy hình bình hành $BHCA'$ và $H, M_a, A'$ thẳng hàng._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Kẻ đường kính $AA'$ tạo hình bình hành $BHCA'$
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-2] Đường tròn 9 điểm Euler & Đường thẳng Euler
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Nền tảng · **Trọng số:** 1.5 – 2.0 điểm (Câu 3a–3b Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Đường tròn 9 điểm có tâm $N_9$ là trung điểm $OH$, bán kính $\frac{R}{2}$, đi qua $3$ chân đường cao, $3$ trung điểm cạnh và $3$ trung điểm $HA, HB, HC$; đồng thời $O, G, N_9, H$ thẳng hàng với $HG = 2GO$.
- **Lab / Trực quan:** `hh-1` — _Bật lớp Đường tròn 9 điểm Euler ($N_9$) và Đường thẳng Euler để thấy 9 điểm đặc biệt cùng nằm trên $(N_9; R/2)$ và $O, G, N_9, H$ thẳng hàng._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chứng minh $O, G, H$ thẳng hàng và $HG = 2GO$
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-3] Phương tích Tiếp tuyến – Cát tuyến & Tứ giác MCOD
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Nâng cao · **Trọng số:** 1.5 – 2.0 điểm (Câu 3a–3b Vòng 2 KHTN)
- **Tóm tắt 30s:** Từ tiếp tuyến $SA, SB$ ($M = SO \cap AB$) và cát tuyến $SCD$, luôn có bộ ba tích bằng nhau $SA^2 = SM \cdot SO = SC \cdot SD$, kéo theo $\triangle SMC \sim \triangle SDO$ và tứ giác $MCOD$ nội tiếp.
- **Lab / Trực quan:** `hh-2` — _Kéo điểm $S$ hoặc xoay cát tuyến $SCD$ để quan sát tích $SC \cdot SD = SM \cdot SO = SA^2$ và $4$ điểm $M, C, O, D$ luôn đồng viên._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chứng minh $MCOD$ nội tiếp trong 4 dòng
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-4] Hàng điểm điều hòa & Đường đối cực sơ cấp
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Nâng cao · **Trọng số:** 1.5 – 2.0 điểm (Câu 3b–3c Vòng 2 KHTN)
- **Tóm tắt 30s:** Khi thấy hai tiếp tuyến tại $C, D$ cắt nhau tại $K$, chứng minh $K \in AB$ bằng cách hạ $KH \perp SO$ và dùng $OH \cdot OS = ON \cdot OK = R^2 = OM \cdot OS$; còn hàng điểm điều hòa $(S,I;C,D)=-1$ chứng minh qua phân giác trong/ngoài tại $M$.
- **Lab / Trực quan:** `hh-2` — _Xoay cát tuyến $SCD$ và quan sát giao điểm $K$ của hai tiếp tuyến tại $C, D$ luôn trượt đúng trên đường thẳng $AB$, còn $(S, I; C, D)$ giữ tỉ lệ điều hòa._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Tính chất phân giác tạo hàng điểm điều hòa
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-5] Đường tròn Nội tiếp (I) & Bổ đề góc vuông EF
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Nâng cao · **Trọng số:** 1.5 – 2.0 điểm (Câu 3a–3b Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Khai thác hai tiếp tuyến bằng nhau từ mỗi đỉnh ($AE=AF=p-a$), góc tại tâm nội tiếp $\widehat{BIC} = 90^\circ + \frac{\widehat{A}}{2}$ và bổ đề góc vuông khi nối $BI, CI$ cắt $EF$.
- **Lab / Trực quan:** `hh-3` — _Kéo đỉnh $A$ để quan sát $I$ luôn là giao của $3$ đường phân giác và $\widehat{BMC} = \widehat{BNC} = 90^\circ$ không đổi._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Tính góc $\widehat{BIC}$ khi $\widehat{A} = 90^\circ$
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-6] Đường tròn Bàng tiếp (Iₐ), Định lý Đinh ba & Hệ thức Euler
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Nâng cao · **Trọng số:** 1.5 – 2.0 điểm (Câu 3b–3c Vòng 2 KHTN)
- **Tóm tắt 30s:** Điểm chính giữa $L$ của cung $BC$ không chứa $A$ là tâm đường tròn đi qua $4$ điểm $B, I, C, I_a$ ($LB = LC = LI = LI_a$); còn khi một đường tròn tiếp xúc $AB, AC$ và một đoạn $EF$, nó chính là đường tròn bàng tiếp góc $A$ của $\triangle AEF$.
- **Lab / Trực quan:** `hh-3` — _Quan sát mô hình đường tròn nội tiếp $(I)$ và đường tròn bàng tiếp $(I_a)$ cùng đối xứng qua điểm chính giữa cung $BC$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chứng minh Định lý Đinh ba $LB = LC = LI = LI_a$
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-10] Mô hình Hai đường tròn cắt nhau, tiếp xúc & Trục đẳng phương sơ cấp
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Nâng cao · **Trọng số:** 2.0 – 3.0 điểm (Câu Hình học Vòng 1 & Vòng 2 KHTN)
- **Tóm tắt 30s:** Hai đường tròn $(O), (O_1)$ cắt nhau tại $A, B$ có $OO_1 \perp AB$ tại trung điểm $M$ và dây chung $AB$ là cầu nối truyền góc; còn trục đẳng phương / $3$ dây chung đồng quy luôn chứng minh bằng định lý Pythagore $KO_1^2 - KO_2^2 = R_1^2 - R_2^2$.
- **Lab / Trực quan:** `hh-7-radical-axis` — _Di chuyển hai tâm $O, O_1$ và điểm $P$ để thấy dây chung $AB$ luôn vuông góc với $OO_1$ và truyền góc giúp $\triangle OBP \sim \triangle O_1BC$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chứng minh $KO_1^2 - KO_2^2 = R_1^2 - R_2^2$ bằng Pythagore
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-9] Định lý Menelaus, Định lý Ceva & Kỹ thuật tỉ số diện tích
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Phân loại 8–10 · **Trọng số:** 2.5 – 3.0 điểm (Câu III Vòng 1 & Vòng 2 KHTN)
- **Tóm tắt 30s:** Quy tỉ số đoạn thẳng về tích bằng $1$ (Menelaus / Ceva) hoặc quy về tỉ số diện tích các tam giác chung đáy / chung chiều cao; luôn chứng minh lại Menelaus, Ceva bằng đường song song (Thales) hoặc diện tích trước khi dùng.
- **Lab / Trực quan:** `hh-6-menelaus-ceva` — _Kéo điểm $P$ trên cung $QR$ để quan sát trực tâm $H, K$, hình bình hành $OHGK$ và hai đường $AX, PD$ luôn song song._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chứng minh Menelaus thuận trong 4 dòng
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-7] Điểm Miquel, Phép vị tự quay & Đường thẳng Simson
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 điểm (Câu 3c Vòng 2 KHTN)
- **Tóm tắt 30s:** Điểm Miquel $M$ là giao điểm của hai đường tròn $(PAD)$ và $(PBC)$, đóng vai trò tâm vị tự quay biến cặp cạnh đối này thành cặp cạnh đối kia ($\triangle MAB \sim \triangle MDC$); còn $3$ hình chiếu vuông góc từ $M \in (O)$ lên $3$ cạnh $\triangle ABC$ luôn thẳng hàng (đường thẳng Simson).
- **Lab / Trực quan:** `hh-4` — _Kéo điểm $P$ hoặc các đỉnh tứ giác để quan sát tâm vị tự quay $M$ (điểm Miquel) và cặp tam giác đồng dạng $\triangle MAB \sim \triangle MDC$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chứng minh Đường thẳng Simson trong 4 dòng
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-11a] Đường đối trung (Symmedian) & Cặp đường đẳng giác
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Phân loại 8–10 · **Trọng số:** 2.0 – 2.5 điểm (Câu 3 Vòng 1 & Vòng 2 KHTN)
- **Tóm tắt 30s:** Hai tia đẳng giác trong $\widehat{BAC}$ giống như tia tới – tia phản xạ qua gương phẳng là tia phân giác $At$; đường đối trung (đẳng giác với trung tuyến $AM$) luôn đi qua giao điểm $T$ của hai tiếp tuyến tại $B, C$ của $(O)$ và chia $BC$ theo tỉ số $\frac{DB}{DC} = \frac{AB^2}{AC^2}$.
- **Lab / Trực quan:** `hh-8-symmedian` — _Kéo đỉnh $A$ để quan sát cặp tia đẳng giác đối xứng qua tia phân giác góc $A$, phép đối xứng qua $EF$ ($AE=AF$) và đường thẳng $A, K, T$ thẳng hàng._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chứng minh $AH$ và $AO$ là cặp tia đẳng giác
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-11b] Định lý & Bất đẳng thức Ptolemy (Ứng dụng Câu 3b–3c)
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 – 2.0 điểm (Câu 3b–3c Vòng 2 KHTN)
- **Tóm tắt 30s:** Với mọi tứ giác lồi $ABCD$, tổng hai tích cạnh đối luôn $\ge$ tích hai đường chéo ($AB \cdot CD + AD \cdot BC \ge AC \cdot BD$), và dấu bằng xảy ra khi và chỉ khi $ABCD$ nội tiếp.
- **Lab / Trực quan:** `hh-8-symmedian` — _Quan sát mô hình hình học và kiểm nghiệm mối liên hệ tích các cạnh đối với tích hai đường chéo của tứ giác nội tiếp._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Hình chữ nhật — Ptolemy biến thành Pythagore
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-8] Điểm cố định, Đối xứng & Cực trị Hình học
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.0 – 1.5 điểm (Câu 3c Vòng 2 KHTN)
- **Tóm tắt 30s:** Để tìm điểm cố định khi $A$ chạy trên $(O)$, thử $A$ tại $2$ vị trí đặc biệt rồi chứng minh bằng tỉ số không đổi / trục đẳng phương / cộng góc; còn với bài đối xứng qua phân giác, lấy đối xứng trục qua $AD$ kết hợp đối xứng tâm qua trung điểm $A$ của $QR$.
- **Lab / Trực quan:** `hh-5` — _Kéo điểm $A$ di chuyển trên cung lớn $BC$ của $(O)$ để quan sát đường tròn $(AHM)$ luôn cắt $(O)$ tại $K$ và $KM$ đi qua điểm cố định._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Dùng đối xứng trục tìm đường đi ngắn nhất
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [th-1] Nguyên lý Dirichlet & Tam giác hóa đa giác
- **Môn / Chuyên đề:** Tổ hợp · **Mức độ:** Nền tảng · **Trọng số:** 1.0 điểm (Câu IV Vòng 1 KHTN)
- **Tóm tắt 30s:** Nếu xếp $n$ đối tượng vào $k$ chuồng thì có ít nhất $1$ chuồng chứa $\ge \lceil n/k \rceil$ đối tượng (hoặc tổng $S$ gồm $n$ số thì có số $\le S/n$); khi chia đa giác $k$ đỉnh có $n$ điểm trong thành các tam giác rời nhau, hãy đếm tổng góc theo $2$ cách.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chọn $5$ số nguyên bất kỳ
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [th-2] Bất biến chẵn lẻ & Tô màu bàn cờ
- **Môn / Chuyên đề:** Tổ hợp · **Mức độ:** Nền tảng · **Trọng số:** 1.0 điểm (Câu IV Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Khi lặp lại một thao tác biến đổi bảng số hoặc lát gạch, hãy tìm đại lượng bất biến (chẵn lẻ, đồng dư, tổng trọng số các ô tô màu) để chứng minh "không thể" — nhưng luôn kiểm tra xem có chia khít bảng để dựng được hay không trước khi phản chứng.
- **Lab / Trực quan:** `comb-chessboard` — _Thử tô màu bàn cờ xen kẽ đen–trắng hoặc gán trọng số $\{1, -1, 0\}$ để quan sát tổng trọng số mỗi quân phủ không đổi sau từng bước._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): 5 công tắc đèn (Bất biến chẵn lẻ)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [th-3] Nguyên lý Cực hạn trên bảng ô vuông n × n
- **Môn / Chuyên đề:** Tổ hợp · **Mức độ:** Nâng cao · **Trọng số:** 1.0 điểm (Câu IV Vòng 2 KHTN)
- **Tóm tắt 30s:** Khi điền $1, 2, \dots, n^2$ vào bảng $n \times n$, giả sử phản chứng mọi cặp ô kề nhau chênh lệch $\le n - 1$, rồi chọn $k$ nhỏ nhất để $S_k = \{1..k\}$ lần đầu phủ kín $1$ hàng (hoặc $1$ cột) — $n - 1$ cột còn lại sẽ ép ra mâu thuẫn Dirichlet.
- **Lab / Trực quan:** `comb-chessboard` — _Trên bảng $n \times n$, đánh dấu lần lượt $S_k = \{1, 2, \dots, k\}$ và dừng ngay tại $k$ nhỏ nhất lần đầu phủ kín $1$ hàng hoặc $1$ cột để thấy $n - 1$ cặp ô kề nhau nhảy bậc._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Bảng $3 \times 3$ điền số $1..9$
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [th-4] Đếm bằng hai cách & Chia miền bằng đường thẳng
- **Môn / Chuyên đề:** Tổ hợp · **Mức độ:** Nâng cao · **Trọng số:** 1.0 điểm (Câu IV Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Đếm một tập hợp cặp $(x, y)$ theo 2 cách (theo hàng và theo cột) rồi so sánh cận trên với $\binom{n}{2}$; với bài toán tìm số đường thẳng ít nhất tách các điểm trên đường tròn, luôn chặn dưới bằng số cung đổi màu chia $2$ và chỉ ra cách vẽ cụ thể.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Bắt tay 2 chiều ($\sum \deg = 2|E|$)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [th-7] Đơn biến (Monovariant) & Chiến thuật Trò chơi hai người
- **Môn / Chuyên đề:** Tổ hợp · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 – 2.0 điểm (Câu IV Vòng 1 & Câu cuối Vòng 2 KHTN)
- **Tóm tắt 30s:** Đơn biến là đại lượng thay đổi MỘT CHIỀU NGHIÊM NGẶT trên tập hữu hạn trạng thái khiến quá trình bắt buộc dừng lại; còn trong trò chơi hai người, hãy dùng chiến thuật đối xứng tâm/trục hoặc ghép cặp để luôn có nước đáp trả hợp lệ cho mọi nước đi của đối thủ.
- **Lab / Trực quan:** `comb-monovariant-game` — _Đặt đồng xu đầu tiên vào tâm $O$, sau đó chọn vị trí $M$ bất kỳ cho người chơi thứ hai để kiểm nghiệm nước đáp trả đối xứng $M'$ luôn hợp lệ ($MM' \ge 2r$)._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Trò chơi bốc sỏi $10$ viên
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [th-5] Mô hình hóa Đồ thị & Định lý Ramsey R(3,3) = 6
- **Môn / Chuyên đề:** Tổ hợp · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.0 điểm (Câu IV Vòng 2 KHTN)
- **Tóm tắt 30s:** Biến bài toán quan hệ giữa các cặp phần tử thành đồ thị tô $2$ màu Đỏ/Xanh; luôn có tam giác đơn sắc từ $6$ đỉnh ($R(3,3)=6$), và nếu không có tam giác đơn sắc với $5$ đỉnh thì mỗi đỉnh có đúng $2$ Đỏ, $2$ Xanh tạo thành chu trình $C_5$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Bài toán $6$ người bạn ($R(3,3)=6$)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [th-6] Cực trị Tổ hợp phân hoạch lớp đồng dư
- **Môn / Chuyên đề:** Tổ hợp · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.0 điểm (Câu 5 Vòng 2 KHTN)
- **Tóm tắt 30s:** Khi đếm bộ $3$ phần tử liên tiếp có ràng buộc thứ tự $i < j < k$, hãy tạm bỏ ràng buộc thứ tự để chặn trên bằng $\sum c_v c_{v+1} c_{v+2} \le S_0 S_1 S_2 \le (N/3)^3$, sau đó xếp dãy dấu bằng sao cho thứ tự $i < j < k$ tự động đúng.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Thử với dãy ngắn $N = 6$ phần tử
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [th-8] Hình học Tổ hợp (Bao lồi, Phủ hình, Cắt ghép & Điểm lưới)
- **Môn / Chuyên đề:** Tổ hợp · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 – 2.0 điểm (Câu IV Vòng 1 & Câu cuối Vòng 2 KHTN)
- **Tóm tắt 30s:** Bao lồi $\mathcal{H}$ (như sợi dây chun bọc quanh các cây đinh) giúp tách riêng điểm/cạnh ngoài cùng bằng đường thẳng dịch một khoảng an toàn $\frac{d_{\min}}{2} > 0$; còn bài toán phủ hình hay điểm lưới dùng chia lưới hình vuông nhỏ + Dirichlet.
- **Lab / Trực quan:** `comb-convex-hull` — _Kéo các điểm đỏ và xanh trên mặt phẳng để quan sát bao lồi $\mathcal{H}$ tự động bọc quanh tập điểm và đường thẳng dịch khoảng $\frac{d_{\min}}{2}$ tách điểm biên._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Kéo dây chun Bao lồi tách $2$ đỏ và $3$ xanh
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [tl-1] Chiến thuật phòng thi 120 phút, Trạm khóa điểm 8,5–9,5 & Checklist 12 lỗi mất điểm oan
- **Môn / Chuyên đề:** Chiến thuật & Casio · **Mức độ:** Nền tảng · **Trọng số:** Bảo toàn 8.5 – 9.5+ điểm toàn bài thi Toán Sở HN
- **Tóm tắt 30s:** Chia 120 phút thành 2 vòng ngăn bởi Trạm khóa điểm phút 78–85 (soát chặt 8,5 điểm nền từ Câu I đến IV.2b rồi mới chiến Câu V & IV.2c); với Chuyên KHTN (120p Vòng 1 / 150p Vòng 2), ưu tiên khóa 5,5–6,0đ từ Câu 1, 2a, 3a trước khi dồn lực câu phân loại.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): 3 phút đọc đề không cầm bút bắt bẫy
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [tl-2] Cẩm nang Bấm máy tính Casio thực chiến (fx-580VN X & fx-880BTG)
- **Môn / Chuyên đề:** Chiến thuật & Casio · **Mức độ:** Nền tảng · **Trọng số:** Kiểm chứng tức thì Câu II, Câu III & Soi điểm rơi Câu V
- **Tóm tắt 30s:** Dùng Casio làm "giám khảo chấm nháp": CALC tại $x = 2,345$ bắt lỗi rút gọn căn trong 10 giây; TABLE chỉ $f(x)$ (45 hàng trên 880BTG) soi điểm rơi Câu V và nghiệm nguyên; SOLVE dò nghiệm vô tỉ để nhân liên hợp.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Bắt lỗi sai dấu rút gọn căn trong 10 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

---
## undefined

### [so-1] Thống kê ghép nhóm, Tần số tương đối & Biểu đồ hình quạt tròn
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 0.75 điểm (Câu I.1 Đề Sở Hà Nội)
- **Tóm tắt 30s:** Lấy tần số nhóm chia cỡ mẫu nhân 100% để ra $f_i$; nửa khoảng $[a; b)$ nhận đầu trái $a$, loại đầu phải $b$.
- **Lab / Trực quan:** `stats-pie` — _Kéo thanh trượt tỉ lệ % trong sơ đồ quạt tròn trên để thấy góc ở tâm đổi theo quy tắc $1\% = 3,6^\circ$ và thử đặt giá trị ngay biên $50$ vào hai nhóm._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Siêu dễ)
- **Ví dụ đề thật:** 3 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-2] Xác suất 1 bước & 2 bước: Có hoàn lại vs Không hoàn lại
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 0.75 điểm (Câu I.2 Đề Sở Hà Nội)
- **Tóm tắt 30s:** Luôn khẳng định **đồng khả năng**, tách rõ tập $\Omega$ và số $n(\Omega)$, phân biệt 3 kiểu bốc (hoàn lại / lần lượt / đồng thời).
- **Lab / Trực quan:** `prob-grid` — _Chuyển qua lại 3 nút chế độ trong bảng hai chiều phía trên để thấy đường chéo $(a; a)$ bị gạch bỏ khi không hoàn lại và nửa dưới bị bỏ khi lấy đồng thời._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Siêu dễ)
- **Ví dụ đề thật:** 3 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-3] Quy trình 4 bước rút gọn căn, Tính giá trị & Giải BPT phân thức
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 1.5 điểm (Câu II Đề Sở Hà Nội)
- **Tóm tắt 30s:** Giữ ĐKXĐ, đổi dấu mẫu $a - x \to -(x-a)$, bọc ngoặc khi trừ tử, và giải BPT phân thức bằng chuyển vế $0$ (CẤM nhân chéo).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Rút gọn & Giải BPT không nhân chéo)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-4] Tìm x nguyên (x ∈ ℤ) để biểu thức P nhận giá trị nguyên
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 0.5 điểm (Câu II.3 Đề Sở Hà Nội – Dạng 4)
- **Tóm tắt 30s:** Chỉ khi đề ghi rõ **$x \in \mathbb{Z}$** mới tách phần nguyên rồi lập luận $\sqrt{x} \in \mathbb{N}$ để cho mẫu là **ước của tử**.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — So sánh trực tiếp với Bài so-5)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-5] Kỹ thuật Kẹp khoảng giá trị tìm x thực (x ∈ ℝ) để P nguyên
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Phân loại 8–10 · **Trọng số:** 0.5 điểm (Câu II.3 Đề chính thức Sở HN 2026 – Dạng 5)
- **Tóm tắt 30s:** Đề hỏi **"tìm $x$"** (không có chữ nguyên) $\implies$ chặn hai đầu $m < P < n$, liệt kê số nguyên trong khoảng rồi giải tìm $x \in \mathbb{R}$.
- **Lab / Trực quan:** `interval-clamp` — _Di chuyển thanh trượt $x$ trên trục số ở sơ đồ kẹp khoảng để thấy dù $x$ tiến tới vô cùng, $P$ luôn nằm kẹp giữa $-\frac{4}{3}$ và $1$, và đi qua đúng $2$ vạch nguyên $-1, 0$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Đối chiếu trực tiếp với Bài so-4)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-6] GTLN/GTNN biểu thức căn, Tham số m & Cầu nối PT vô tỉ KHTN
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Phân loại 8–10 · **Trọng số:** 0.5 điểm (Câu II.3 Sở HN) & 1.5–2.0 điểm (Câu I.1 Vòng 1 KHTN)
- **Tóm tắt 30s:** Min/Max tách $a\sqrt{x} + \frac{b}{\sqrt{x}}$ dùng AM-GM; Tham số $m$ cô lập $\sqrt{x} = f(m)$ và ép đủ điều kiện ($\ge 0$ và $\neq t_0$).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Chia tử cho mẫu dùng AM-GM)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-7] Bài toán Chuyển động & Năng suất – Làm chung, làm riêng
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 1.0 – 2.0 điểm (Câu III.1 & III.2 Đề Sở Hà Nội)
- **Tóm tắt 30s:** Kẻ bảng 3 cột $S = v \cdot t$ (hoặc $A = N \cdot t$), luôn quy đổi phút ra giờ, đặt điều kiện chặt ($v > v_{\text{nước}}$ hoặc $x, y > T_{\text{chung}}$).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Đổi phút & lập phương trình)
- **Ví dụ đề thật:** 4 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-8] Bài toán Tiền điện bậc thang, Lãi suất & Giảm giá chồng tầng
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 1.0 – 1.5 điểm (Câu III.1 & III.2 Đề Sở Hà Nội)
- **Tóm tắt 30s:** Giảm $a\%$ nhân $(1 - \frac{a}{100})$; tăng $b\%$ nhân $(1 + \frac{b}{100})$; tiền điện bậc thang luôn tính ngưỡng trần từng bậc trước khi chia đơn giá bậc cao.
- **Lab / Trực quan:** `tiered-tariff` — _Kéo thanh trượt số kWh trên sơ đồ tiền điện bậc thang để thấy cách tách $480.000\text{đ}$ thành Bậc 1 ($160.000\text{đ}$) + Bậc 2 ($200.000\text{đ}$) + phần dư ở Bậc 3 ($120.000\text{đ}$)._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Giảm giá chồng tầng không cộng dồn)
- **Ví dụ đề thật:** 3 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-9] Pha chế dung dịch, Mảnh vườn có lối đi & Cầu nối HPT Chuyên KHTN
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nâng cao · **Trọng số:** 1.0 điểm (Câu III Sở HN) & 1.5–2.0 điểm (Câu I.2 Vòng 1 KHTN)
- **Tóm tắt 30s:** Pha chế bảo toàn tổng khối lượng & chất tan; Mảnh vườn phân biệt lối đi bao quanh $(x-2d)(y-2d)$ với chữ thập $(x-d)(y-d)$.
- **Lab / Trực quan:** `garden-path` — _Chuyển giữa 2 chế độ trên sơ đồ mảnh vườn để nhìn thấy phần đất trồng hoa còn lại $(x - 2d)(y - 2d)$ và $(x - d)(y - d)$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Pha chế dung dịch)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-20] Lập PT/HPT thực tế nâng cao (2 năm %, Hàng ghế, Đuổi kịp)
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nâng cao · **Trọng số:** 1.5 điểm (Câu III.1 Sở HN GDPT 2018)
- **Tóm tắt 30s:** Tăng 2 năm dùng lũy thừa $(1+r)^2$; bài hàng ghế đặt điều kiện $x, y \in \mathbb{N}^*$ và khử tích $xy$; bài đuổi kịp cộng thời gian vào đúng giờ xuất phát.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Tăng trưởng 2 năm)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-10] Định lý Viète: Biểu thức đối xứng & Kỹ thuật Hạ bậc không đối xứng
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nâng cao · **Trọng số:** 0.5 – 0.75 điểm (Câu III.3 Đề Sở Hà Nội)
- **Tóm tắt 30s:** Luôn kiểm tra $\Delta > 0$ (hoặc $ac < 0$) trước khi dùng Viète; gặp biểu thức lệch $x_1^2$ thì hạ bậc $x_1^2 = sx_1 - p$, gặp $x_1x_2 = 1$ thì đổi $\frac{1}{x_1} = x_2$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Hạ bậc $x_1^2 = sx_1 - p$ bằng số cụ thể)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-11] Tương giao Parabol (P) – Đường thẳng (d) & Viète có điều kiện ràng buộc
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Phân loại 8–10 · **Trọng số:** 0.5 – 0.75 điểm (Câu III.3 Khảo sát các quận Hà Nội)
- **Tóm tắt 30s:** Hoành độ giao điểm là nghiệm PT bậc hai; hai phía $Oy \iff ac < 0$; cùng bên phải $Oy \iff \Delta > 0, S > 0, P > 0$; trị tuyệt đối thì bình phương rồi chia dấu $P$.
- **Lab / Trực quan:** `parabola-line` — _Chuyển qua lại 2 chế độ trên đồ thị $(P)$ và $(d)$ để quan sát hoành độ $x_1, x_2$ nằm cùng bên phải trục $Oy$ hay nằm hai phía trục $Oy$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Hạ bậc $x_1^2 = sx_1 - p$ trong bài Parabol)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-18] Ứng dụng Tỉ số lượng giác vào bài toán thực tế
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 1.0 – 1.5 điểm (Câu IV.1 / Thực tế Sở HN GDPT 2018)
- **Tóm tắt 30s:** Cả góc nâng và góc hạ đều đo so với **tia nằm ngang**; giữ nguyên căn/phân số đến bước cuối mới làm tròn và luôn kiểm tra máy tính ở chế độ chữ **D** (Degree).
- **Lab / Trực quan:** `trig-elevation` — _Kéo thanh trượt góc nâng α, góc hạ β và bật cảnh báo bẫy nhầm góc kề tường đứng để thấy cả hai đều đo so với tia nằm ngang._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Bóng cột cờ & Góc nâng)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-19a] Độ dài cung tròn, Hình quạt tròn & Hình vành khuyên
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 1.0 – 1.5 điểm (Câu IV.1 / Hình học thực tế Sở HN GDPT 2018)
- **Tóm tắt 30s:** Cung tròn & Hình quạt tròn chỉ là **tỉ lệ $\frac{n}{360}$ của cả hình tròn**; Hình vành khuyên là lấy diện tích tròn lớn trừ tròn nhỏ $\pi(R^2 - r^2)$.
- **Lab / Trực quan:** `arc-sector-rotation` — _Kéo bán kính ngoài R, bán kính trong r và góc quét n° ở tab Cần gạt nước để so sánh công thức đúng π(R² − r²) với bẫy sai π(R − r)²._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Tỉ lệ % của $360^\circ$)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-19b] Đa giác đều & Phép quay
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 0.5 – 1.0 điểm (Nội dung mới GDPT 2018 – Sở Hà Nội)
- **Tóm tắt 30s:** Đa giác đều $n$ cạnh nội tiếp $(O)$ chia vòng tròn $360^\circ$ thành $n$ góc ở tâm bằng nhau $\frac{360^\circ}{n}$; phải nêu đủ **3 yếu tố** của phép quay: tâm, chiều, góc quay.
- **Lab / Trực quan:** `arc-sector-rotation` — _Chọn tab "Phép quay Đa giác đều", đổi số cạnh n và kéo góc quay 0° → 360° để thấy đa giác tự khớp lên chính nó tại bội của 360°/n._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Góc quay cơ bản của 4 đa giác quen thuộc)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-12] Hình trụ thực tế: Diện tích, Thể tích & Mực nước thay đổi
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 1.0 điểm (Câu IV.1 Đề Sở Hà Nội 2025 & 2026)
- **Tóm tắt 30s:** Công thức $S_{xq} = 2\pi Rh$, $V = \pi R^2 h$; phân biệt cột nước đã dùng vs còn lại; $1\text{ lít} = 1\text{ dm}^3 = 1000\text{ cm}^3$; giữ $\pi$ đến bước cuối.
- **Lab / Trực quan:** `solid-cylinder-water` — _Kéo thanh trượt độ hạ mực nước $\Delta h$ trên mô hình hình trụ để thấy phần nước đã dùng chính là một hình trụ có chiều cao bằng đúng $\Delta h$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Đổi đơn vị & Thể tích hình trụ)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-13] Hình nón, Hình cầu, Thả vật nước tràn & Khối hình ghép
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nâng cao · **Trọng số:** 1.0 điểm (Câu IV.1 Khảo sát các quận Hà Nội)
- **Tóm tắt 30s:** Hình nón nhớ $l^2 = h^2 + R^2$; Hình cầu nhớ $V = \frac{4}{3}\pi R^3$; Thả vật chìm áp dụng định luật Archimedes: $V_{\text{nước dâng}} + V_{\text{tràn}} = V_{\text{vật}}$.
- **Lab / Trực quan:** `solid-cone-sphere` — _Chuyển qua lại 2 mô hình trên sơ đồ khối nón–cầu và bật lớp đường phụ $(R, h, l)$ để thấy tam giác vuông Pythagore bên trong hình nón._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Đường sinh & Thể tích hình nón)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-14] Tứ giác nội tiếp, Đẳng thức tích & Kẻ đường kính phụ (Mô hình HN 2025)
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nâng cao · **Trọng số:** 3.0 điểm (Câu IV.2 Đề Sở Hà Nội 2025)
- **Tóm tắt 30s:** Ý a chứng minh 4 điểm cách đều trung điểm cạnh huyền (chuẩn GDPT 2018); Ý b kẻ đường kính phụ $AP$ để tạo góc vuông $90^\circ$; Ý c nối kết quả Ý b sang đồng dạng c.g.c.
- **Lab / Trực quan:** `plane-hn2025` — _Bật/tắt từng lớp dựng hình trên sơ đồ Đề Hà Nội 2025 để thấy đường kính phụ $AP$ (màu cam) mở khóa cặp tam giác đồng dạng ở Ý b._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Chứng minh 4 điểm đồng viên chuẩn GDPT 2018)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-15] Trực tâm ẩn, 5 điểm đồng viên & Cầu nối Hình học Vòng 1 KHTN (Mô hình HN 2026)
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Phân loại 8–10 · **Trọng số:** 3.0 điểm (Câu IV.2 Sở HN 2026 & Câu III Vòng 1 KHTN 2025)
- **Tóm tắt 30s:** Phát hiện **trực tâm ẩn** từ 2 đường cao vuông góc để chứng minh 3 điểm thẳng hàng; dùng kỹ thuật **5 điểm đồng viên** suy ra góc vuông $90^\circ$; chứng minh trùng tâm ngoại tiếp.
- **Lab / Trực quan:** `plane-hn2026` — _Bật lớp Trực tâm ẩn và lớp 5 điểm đồng viên $(EH)$ trên hình vẽ chuẩn tọa độ Đề Sở HN 2026 để thấy rõ $E, F, B$ thẳng hàng và $E, M, F, H, A$ cùng nằm trên một đường tròn._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Phát hiện trực tâm ẩn & 3 điểm thẳng hàng)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-16] Tối ưu biến nguyên dương & Ràng buộc bất đẳng thức thực tế (Câu V HN 2025–2026)
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Phân loại 8–10 · **Trọng số:** 0.5 điểm (Câu V Đề chính thức Sở HN 2025 & 2026)
- **Tóm tắt 30s:** Khác với $x \in \mathbb{R}$, biến nguyên $x \in \mathbb{N}^*$ nếu đỉnh parabol rơi vào số lẻ ($7,5$) thì phải kiểm tra **2 số nguyên kề hai bên** ($7$ và $8$) bằng $(x-k)(x-k-1) \ge 0$; bài đơn hàng bắt buộc viết dấu $\ge$.
- **Lab / Trực quan:** `discrete-opt` — _Quan sát 2 điểm nguyên $x = 7$ và $x = 8$ nằm hai bên đỉnh $x = 7,5$ trên đồ thị parabol để thấy chúng đạt cùng độ cao cực đại $36,12$ triệu._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — So sánh cực trị $x \in \mathbb{R}$ và $x \in \mathbb{N}^*$)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-17] Tối ưu hình học thực tế (AM-GM, Hằng đẳng thức) & Cầu nối BĐT Vòng 1 KHTN
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Phân loại 8–10 · **Trọng số:** 0.5 điểm (Câu V Sở HN) & 1.0 điểm (Câu II.2 Vòng 1 KHTN)
- **Tóm tắt 30s:** Không cần đạo hàm: dùng **AM-GM 2 số** khi tổng/tích không đổi, hoặc **xét hiệu tách nhân tử lớp 8** $S - S_0 = \frac{p(x-x_0)^2(x+2x_0)}{x} \ge 0$ sau khi soi điểm rơi bằng Casio `TABLE`.
- **Lab / Trực quan:** `solid-prism-tent` — _Bật đường cao $MH = \frac{\sqrt{36-x^2}}{2}$ trên mô hình chiếc lều lăng trụ để thấy cạnh đáy $x$ bị chặn trong $0 < x < 6$ và cách tối ưu $x^2(36 - x^2)$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Xét hiệu tách nhân tử thay cho AM-GM 3 số)
- **Ví dụ đề thật:** 3 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-1] Bản đồ đề Văn 2018 (Sở HN vs KHTN) & Lọc ngôn ngữ sáo rỗng
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nền tảng · **Trọng số:** Toàn đề 10.0 điểm (Sở HN & Chuyên KHTN)
- **Tóm tắt 30s:** Đề Văn GDPT 2018 dùng 100% ngữ liệu ngoài SGK và chấm 3 năng lực thực chất: Đọc hiểu tín hiệu văn bản, Phân tích chặt ~200 chữ và NLXH có căn cứ — học sinh tự nhiên thắng nhờ viết trực diện, bỏ văn mẫu sáo rỗng.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Cắt bỏ cụm từ sáo rỗng trong 15 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-2] Đọc hiểu Thơ: Nhận diện 5 thể thơ, Vần/Nhịp & Mạch cảm xúc
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nền tảng · **Trọng số:** 4.0 điểm (Phần I Đọc hiểu — Thể loại Thơ)
- **Tóm tắt 30s:** Đọc thơ lạ bằng tín hiệu kỹ thuật: đếm tiếng từng dòng trong 15 giây để chốt 5 thể thơ (0,5đ), sau đó bóc tách 6 lớp Vần – Nhịp – Nhân vật trữ tình – Mạch cảm xúc – Cảm hứng chủ đạo – Biểu tượng 2 tầng.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Nhận diện thể thơ & dấu hiệu trong 15 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-3] Đọc hiểu Truyện: Ngôi kể, Điểm nhìn, Tình huống & Chi tiết đắt giá
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nền tảng · **Trọng số:** 4.0 điểm (Phần I Đọc hiểu — Thể loại Truyện)
- **Tóm tắt 30s:** Đọc truyện không tóm tắt cốt truyện mà bắt đúng 7 tín hiệu tự sự: Ngôi kể (lời người kể chứ không phải lời thoại), Điểm nhìn (toàn tri/hạn tri), Tình huống truyện, Chi tiết đắt giá và 2 lớp tâm lý nhân vật.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Tránh bẫy Ngôi kể trong 15 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-4] Đọc hiểu Kí, Văn bản Nghị luận & Văn bản Thông tin (Đa phương thức)
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nền tảng · **Trọng số:** 4.0 điểm (Phần I Đọc hiểu — 3 thể loại còn lại)
- **Tóm tắt 30s:** Văn bản Thông tin thắng ở trục Nhan đề → Sa-pô → Đề mục → Số liệu/Biểu đồ; Văn bản Nghị luận thắng ở việc phân biệt rõ Luận đề – Luận điểm – Lí lẽ (vì sao?) – Bằng chứng (số liệu/sự kiện thật).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Phân biệt Lí lẽ và Bằng chứng trong 15 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-15] Đọc hiểu & Đoạn NLVH 200 chữ: Kí, Tản văn, Tùy bút ngoài SGK
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nâng cao · **Trọng số:** 3.0 – 5.0 điểm (Đọc hiểu + NLVH Sở HN & KHTN)
- **Tóm tắt 30s:** Kí/Tản văn/Tùy bút là văn xuôi phi hư cấu lấy "cái tôi trữ tình" trực diện làm trục nối; viết đoạn 200 chữ theo khung "Bình 3 nhịp" (Hiện thực xác thực 20% → Chữ nghĩa đa giác quan 50% → Cái tôi & Chất trữ tình 30%).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Khoanh nhanh cái tôi trữ tình trong 20 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-16] Đọc hiểu chuyên sâu: Truyện truyền kì, Trinh thám & VB Thông tin đa phương thức
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nâng cao · **Trọng số:** 3.0 – 4.0 điểm (Phần Đọc hiểu GDPT 2018)
- **Tóm tắt 30s:** Truyền kì luôn chấm đủ 2 vế (Kì ảo = nghệ thuật, Hiện thực = nội dung); Trinh thám bám trục Vụ án → Manh mối → Suy luận nhân–quả; VB Thông tin bám trục Sa-pô + Nguồn tin xác thực + Trực quan hóa phi ngôn ngữ.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Trả lời câu hỏi Yếu tố kì ảo trong 20 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-5] Công thức 3 bước phân tích Biện pháp tu từ & 11+3 BPTT trọng tâm
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nền tảng · **Trọng số:** 1.0 điểm (Câu 3 Đọc hiểu Sở HN & Trắc nghiệm KHTN)
- **Tóm tắt 30s:** Mọi câu phân tích Biện pháp tu từ đều chấm theo 3 hộp điểm độc lập: (1) Gọi tên & trích dẫn nguyên văn (0,25đ) → (2) Tác dụng hình thức gắn đúng bản chất BPTT (0,25đ) → (3) Tác dụng nội dung + thái độ tác giả (0,50đ).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Phân biệt nhanh Ẩn dụ vs Hoán dụ
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-6] Hệ thống Tiếng Việt trọng tâm & 15 câu Trắc nghiệm chuẩn Chuyên KHTN
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nâng cao · **Trọng số:** 1.0 điểm Trắc nghiệm (KHTN) & Câu Nhận biết (Sở HN)
- **Tóm tắt 30s:** Đừng chọn trắc nghiệm Tiếng Việt theo cảm tính; dùng phép thử ngữ pháp: đếm cụm C–V (đơn vs ghép), đặt làm vị ngữ (thành ngữ vs tục ngữ), kiểm tra từ "hãy/đừng/chớ" trước dấu (!) và kiểm tra 2 câu khác nhau cho phép liên kết.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Tránh bẫy dấu (!) trong 10 giây
- **Ví dụ đề thật:** 3 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-17] Ngân hàng Từ khóa & Công thức lắp ghép 2 tầng Câu Vận dụng / Liên hệ (1,0 điểm)
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nền tảng · **Trọng số:** 1.0 điểm (Câu 4–5 Đọc hiểu Sở HN & KHTN)
- **Tóm tắt 30s:** Tuyệt đối không trả lời kiểu hô khẩu hiệu 1 tầng; lắp ghép đúng 3 khớp nối (5–7 dòng): Chốt trực diện & Neo ngữ liệu (0,25đ) → Tầng Nhận thức 2 lí lẽ nhân–quả (0,50đ) → Tầng Hành động cụ thể tuổi 15 (0,25đ).
- **Lab / Trực quan:** `van-2tier-builder` — _Chọn chủ đề (Công nghệ, Gia đình, Tri thức, Môi trường) rồi lắp ghép 3 khớp nối: Chốt & Neo → Tầng Nhận thức → Tầng Hành động để tạo câu trả lời Vận dụng 1,0 điểm chuẩn barem._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Nâng cấp câu trả lời 1 tầng thành 2 tầng
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-7] Bộ khung Mở bài – Kết bài đa năng lắp ghép [...] (Thơ, Truyện & NLXH)
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nền tảng · **Trọng số:** 6.0 điểm (Phần II Viết — Đoạn 200 chữ & Bài NLXH)
- **Tóm tắt 30s:** Không tốn 10 phút "cắn bút" nghĩ câu mở đầu: dùng bộ khung lắp ghép [...] đi thẳng vào giọng điệu/tình huống (NLVH) hoặc nghịch lý thực tế (NLXH), kiểm soát chặt dung lượng Mở/Kết (25–35 chữ cho đoạn, 45–65 chữ cho bài).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Điền 3 ô [...] cho Mở đoạn Thơ trong 20 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-8] Kỹ thuật "Bình 3 nhịp" & 5 lỗi mất điểm Đoạn NLVH 200 chữ
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nâng cao · **Trọng số:** 2.0 điểm (Phần II Câu 1 — Sở HN & KHTN)
- **Tóm tắt 30s:** Muốn nhảy từ đoạn 1,0đ lên 1,75–2,0đ trong 25 phút, ghép 2 công cụ: bố cục Tổng – Phân – Hợp 8–10 câu liền mạch (tuyệt đối không xuống dòng) và kỹ thuật "Bình 3 nhịp" (Trích 5–8 chữ → Gọi tên tín hiệu NT → Giải mã ý nghĩa).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Biến câu kể lể thành câu "Bình 3 nhịp"
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-9] Thực chiến Đoạn NLVH 200 chữ phân tích Thơ ngoài SGK
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nâng cao · **Trọng số:** 2.0 điểm (Phần II Câu 1 — Thơ tự do & Thơ lục bát)
- **Tóm tắt 30s:** Mỗi đoạn mẫu 200 chữ chỉ chọn đúng 4 tín hiệu nghệ thuật đắt nhất (không chép cả dòng thơ dài), giải mã theo "Bình 3 nhịp" và khóa chặt bố cục 8 câu Tổng – Phân – Hợp (~220 chữ).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Viết 1 câu "Bình 3 nhịp" từ 1 cụm từ 4 chữ
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-10] Thực chiến Đoạn NLVH 200 chữ phân tích Truyện ngoài SGK
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nâng cao · **Trọng số:** 2.0 điểm (Phần II Câu 1 — Nhân vật & Tình huống truyện)
- **Tóm tắt 30s:** Đoạn trích truyện dài không được tóm tắt; chỉ chọn đúng 4 chi tiết "đinh" (2 chi tiết ngoại hình/hành động + 2 chi tiết nội tâm/lời nói) để giải mã theo "Bình 3 nhịp" gắn với ngôi kể và điểm nhìn.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chọn 2 chi tiết "đinh" từ 1 đoạn văn dài
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-11] Bài văn NLXH: Dạng 1 (Tư tưởng đạo lý) & Dạng 2 (Vấn đề đời sống – Giải pháp)
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nâng cao · **Trọng số:** 4.0 điểm (40% tổng điểm — Khu vực phân hóa mạnh nhất)
- **Tóm tắt 30s:** Phân biệt đúng Dạng 1 (Tư tưởng đạo lý — trọng tâm Bàn luận 2 tầng) với Dạng 2 (Vấn đề thực tế & Giải pháp — trọng tâm Giải pháp theo công thức [Chủ thể + Hành động + Cơ chế]), kết hợp đoạn Phản đề đặt ranh giới phân biệt.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Nâng cấp Giải pháp chung chung thành Giải pháp 3 thành phần
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-12] Kỹ thuật co giãn NLXH (400 chữ ↔ 1,5–2 trang) & 2 Bài văn mẫu
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Phân loại 8–10 · **Trọng số:** 4.0 điểm (Phần II Câu 2 — Sở HN & Chuyên KHTN)
- **Tóm tắt 30s:** Không kéo dài bài bằng cách lặp ý; giữ nguyên bộ khung 6 đoạn và chỉ bật 3 đòn bẩy: Tầng lập luận (1 → 2 tầng sâu), Dẫn chứng (1 gọn → 2 đối sánh), Phản biện (phản đề ngắn → phản biện biện chứng).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Mở rộng 1 luận điểm từ 1 tầng lên 2 tầng
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-13] Ngân hàng 12 Dẫn chứng thực tế xác thực (2023–2026) theo công thức 3 câu
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nâng cao · **Trọng số:** 0.75 – 1.0 điểm (Bằng chứng trong bài NLXH)
- **Tóm tắt 30s:** Thay dẫn chứng cũ mòn (Edison, Nick Vujicic...) bằng 12 dẫn chứng xác thực giai đoạn 2023–2026 theo đúng công thức 3 câu: Nhân vật/Sự kiện → Việc làm/Số liệu biết nói → Bình luận nối thẳng vào luận điểm.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Nén tiểu sử dài thành đúng 3 câu
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-14] Chiến thuật 120 phút phòng thi Văn, Nháp dàn ý 3 phút & Checklist tránh mất điểm oan
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nền tảng · **Trọng số:** Bảo toàn 1.0 – 1.5 điểm kỹ thuật phòng thi
- **Tóm tắt 30s:** Chia đồng hồ cứng theo 3 trạm khóa: 0–30p xong Phần I (4,0đ) → 30–55p xong Đoạn 200 chữ (2,0đ) → 55–112p viết Bài NLXH (4,0đ) → 112–120p rà soát 6 lỗi mất điểm oan; luôn dành 3 phút nháp trục từ khóa trước khi viết.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Gạch nháp 3 dòng trong 60 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-1] Phép chia có dư, ƯCLN & Định lý Bézout
- **Môn / Chuyên đề:** Số học · **Mức độ:** Nền tảng · **Trọng số:** 1.0 – 1.5 điểm (Câu 2.1 Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Muốn tìm nghiệm nguyên của phân thức $\frac{P(x)}{Q(x)}$, ta nhân thêm đa thức và lấy hiệu để **khử sạch ẩn $x$ trên tử**, ép mẫu $Q(x)$ thành ước của một hằng số nhỏ!
- **Lab / Trực quan:** `euclid-bezout` — _Trượt $a$ và $b$ trên thanh chia khối Euclid để thấy số dư $r$ luôn nhỏ hơn $b$ và cách thuật toán tìm ra cặp số Bézout $(x, y)$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Khử ẩn để tìm ước)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-2] Đồng dư thức & Mẹo chia hết cho hợp số (30, 60)
- **Môn / Chuyên đề:** Số học · **Mức độ:** Nền tảng · **Trọng số:** 1.0 – 1.5 điểm (Câu 2.1 Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Đồng dư $a \equiv b \pmod m$ nghĩa là $a - b$ chia hết cho $m$ (dư giống nhau khi chia $m$); muốn chứng minh chia hết cho hợp số $60$, tách thành $3 \cdot 4 \cdot 5$ **đôi một nguyên tố cùng nhau**.
- **Lab / Trực quan:** `modulo-clock` — _Chọn mô-đun $m = 5$ hoặc $m = 7$ trên đồng hồ đồng dư rồi kéo thanh $a$ để thấy mọi số rơi vào cùng một vạch kim đều cộng/trừ/nhân giống hệt nhau._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Dùng số dư âm để nâng lũy thừa)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-3] Số dư của số chính phương & Bài toán giai thừa
- **Môn / Chuyên đề:** Số học · **Mức độ:** Nền tảng · **Trọng số:** 1.0 – 1.5 điểm (Câu 2.1 Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Số chính phương chia $3, 4$ chỉ dư $0, 1$; chia $8$ chỉ dư $0, 1, 4$. Nếu $p \mid n^2$ ($p$ nguyên tố) thì $p^2 \mid n^2$; gặp $n!$ lớn hơn mốc thì dùng $\pmod{25}$ hoặc $\pmod{9}$ khóa cứng!
- **Lab / Trực quan:** `quadratic-residues` — _Chọn $m = 8$ trên bảng số dư chính phương để thấy $x^2 + y^2 \pmod 8$ chỉ nhận tối đa $\{0, 1, 2, 4, 5\}$, hoàn toàn loại trừ được $3, 6, 7$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Chứng minh vô nghiệm bằng mod 4)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-4] Nguyên lý Kẹp số chính phương
- **Môn / Chuyên đề:** Số học · **Mức độ:** Nâng cao · **Trọng số:** 1.0 – 1.5 điểm (Câu 2.1 Vòng 2 KHTN)
- **Tóm tắt 30s:** Kẹp số chính phương $B$ vào giữa hai bình phương liên tiếp $A^2 < B < (A+1)^2$ để suy ra vô nghiệm, hoặc giữa $A^2 < B < (A+2)^2$ để ép cứng $B = (A+1)^2$!
- **Lab / Trực quan:** `square-squeeze` — _Trượt $B$ giữa $A^2$ và $(A+2)^2$ trên trục số kẹp chính phương để thấy chỉ có duy nhất một vạch chính phương $(A+1)^2$ lọt vào giữa._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Chứng minh $n^2 + n + 1$ không là số chính phương)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-5] Phương pháp Biệt thức Δ & Hiệu hai bình phương
- **Môn / Chuyên đề:** Số học · **Mức độ:** Nâng cao · **Trọng số:** 1.0 – 1.5 điểm (Câu 2.1 Vòng 2 KHTN)
- **Tóm tắt 30s:** Coi PT bậc 2 theo 1 ẩn rồi ép $\Delta$ là **số chính phương** ($\Delta = k^2$), hoặc nhân $4$ để biến về **hiệu hai bình phương** $A^2 - B^2 = C$ rồi xét ước cùng tính chẵn lẻ.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Hiệu hai bình phương)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-6] Định lý Fermat nhỏ, Euler & Ước nguyên tố 4k+3
- **Môn / Chuyên đề:** Số học · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 điểm (Câu phân loại Vòng 2)
- **Tóm tắt 30s:** Fermat nhỏ $a^{p-1} \equiv 1 \pmod p$ ($p \nmid a$); ước nguyên tố dạng $4k+3$ không bao giờ chia hết $a^2+b^2$ trừ khi cùng chia hết $a$ và $b$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Dùng Fermat nhỏ hạ số mũ lớn)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-7] Bổ đề nâng số mũ (LTE) & Đếm bậc v₂
- **Môn / Chuyên đề:** Số học · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 – 2.0 điểm (Câu phân loại Vòng 2)
- **Tóm tắt 30s:** $v_p(N)$ là số mũ của $p$ trong phân tích thừa số nguyên tố của $N$; luôn kiểm tra điều kiện $p \mid (x-y)$ và $p \nmid x, y$ trước khi dùng LTE; trong phòng thi nên viết thẳng khai triển $(7+1)(\dots)$ cho $p=2, n$ lẻ.
- **Lab / Trực quan:** `lte-vp` — _Trượt số mũ lẻ $y$ trên mô hình $v_2(7^y + 1)$ để thấy dù $y$ tăng tới đâu thì bậc của $2$ vẫn luôn bị khóa cứng ở $3$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Tính tay $v_2(24)$ và $v_3(5^9 - 2^9)$)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-8] Phương trình phân thức đối xứng & Bước nhảy Viète
- **Môn / Chuyên đề:** Số học · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 điểm (Câu 2a Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Gặp $y + \frac{1}{y} = \frac{A^2+B^2}{AB}$ thì tách thành $\frac{A}{B} + \frac{B}{A}$ để rẽ 2 nhánh; gặp $\frac{a^2+b^2+c}{ab+d}=k$ thì dùng **Bước nhảy Viète** tạo nghiệm nhỏ hơn từ $a_2 = kb - a_1$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Trực giác Bước nhảy Viète với số cụ thể)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-9a] Cấp số nguyên ord_p(a) & Ứng dụng giải PT nghiệm nguyên mũ
- **Môn / Chuyên đề:** Số học · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 – 2.0 điểm (Câu phân loại Vòng 2 KHTN)
- **Tóm tắt 30s:** $\operatorname{ord}_p(a)$ là **chu kỳ ngắn nhất** để $a^d$ quay về $1 \pmod p$; mọi số mũ $n$ khác muốn $a^n \equiv 1 \pmod p$ bắt buộc phải chia hết cho $d$, và luôn có $d \mid (p - 1)$.
- **Lab / Trực quan:** `ord-cycle-wheel` — _Xoay vòng lặp lũy thừa $a^k \pmod p$ trên bánh xe chu kỳ để quan sát thời điểm đầu tiên số dư quay về $1$ — đó chính là cấp $\operatorname{ord}_p(a)$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Tính tay chu kỳ và tìm $\operatorname{ord}_7(2)$)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-9b] Định lý Thặng dư Trung Hoa (CRT) sơ cấp & Lùi vô hạn Fermat
- **Môn / Chuyên đề:** Số học · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 – 2.0 điểm (Câu phân loại Vòng 2 KHTN)
- **Tóm tắt 30s:** **CRT** giải hệ đồng dư khi các mô-đun **đôi một nguyên tố cùng nhau** (như bài toán đếm quân Hàn Tín); **Lùi vô hạn** chọn nghiệm nguyên dương có tổng nhỏ nhất rồi tạo ra bộ nghiệm nhỏ hơn để gây mâu thuẫn!
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Bài toán đếm quân Hàn Tín số nhỏ)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-1] Phương trình vô tỉ đặt 2 ẩn phụ (√A, √B, √AB)
- **Môn / Chuyên đề:** Đại số PT & HPT · **Mức độ:** Nền tảng · **Trọng số:** 1.5 – 2.0 điểm (Câu 1a Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Khi phương trình chứa 2 căn thức có tổng hoặc hiệu bên trong đơn giản, đặt $a = \sqrt{A},\; b = \sqrt{B} \ge 0$ để biến phương trình vô tỉ thành hệ hoặc phương trình đa thức bậc 2–3 theo $a, b$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Đặt 2 ẩn phụ cơ bản
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-2] Hệ phương trình gom cụm & Hằng đẳng thức bậc 3
- **Môn / Chuyên đề:** Đại số PT & HPT · **Mức độ:** Nền tảng · **Trọng số:** 1.5 – 2.0 điểm (Câu 1b Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Nhận diện cấu trúc $(a+b)^3 = a^3 + b^3 + 3ab(a+b)$ hoặc $(a+1)(b+1)$ để rút gọn toàn bộ hệ phương trình bậc cao về một phương trình ẩn phụ duy nhất.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Gom cụm lập phương một tổng
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-9] Phương trình vô tỉ nhân liên hợp & khóa phần trong ngoặc
- **Môn / Chuyên đề:** Đại số PT & HPT · **Mức độ:** Nâng cao · **Trọng số:** 1.5 – 2.0 điểm (Câu 1.1 Vòng 1 & Vòng 2 KHTN)
- **Tóm tắt 30s:** Dò nghiệm $x_0$ trong 30 giây, trừ đúng $\sqrt{A(x_0)}$ (nếu nghiệm hữu tỉ) hoặc biểu thức bậc nhất $ax+b$ (nếu nghiệm vô tỉ) rồi nhân liên hợp để kéo nhân tử chung $(x - x_0)$ hoặc $(x^2+px+q)$ ra ngoài và khóa chặt phần còn lại $> 0$.
- **Lab / Trực quan:** `conjugate-balancer` — _Dùng thanh trượt thử nhanh $x_0$ làm triệt tiêu hai vế rồi quan sát biểu thức liên hợp và phần trong ngoặc đổi dấu như thế nào._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Nhân liên hợp khi nhẩm được $x_0 = 0$
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-10] Giải PT & HPT bằng đánh giá Bất đẳng thức hai vế
- **Môn / Chuyên đề:** Đại số PT & HPT · **Mức độ:** Nâng cao · **Trọng số:** 1.5 – 2.0 điểm (Câu 1 Vòng 1 & Vòng 2 KHTN)
- **Tóm tắt 30s:** Kẹp một vế $\le c$ và vế còn lại $\ge c$ bằng AM-GM hoặc Bunyakovsky (Cauchy-Schwarz). Phương trình chỉ có nghiệm khi cả hai vế cùng đạt dấu bằng tại cùng một giá trị $x$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Kẹp qua hằng số $c = 2$
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-11] Hệ PT đẳng cấp, đối xứng loại I–II & Kỹ thuật Đồng bậc hóa
- **Môn / Chuyên đề:** Đại số PT & HPT · **Mức độ:** Nâng cao · **Trọng số:** 1.5 – 2.0 điểm (Câu 1.2 Vòng 1 & Vòng 2 KHTN)
- **Tóm tắt 30s:** Khi hệ lệch bậc chẵn–lẻ (PT bậc 2 bằng hằng số $c \neq 0$, PT còn lại có bậc 3 và bậc 1), lấy hằng số từ PT bậc 2 thế vào phần bậc 1 để đồng bậc thành bậc 3, xét $y = 0$ rồi chia cho $y^3$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Đồng bậc hóa siêu gọn
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-4] Hệ PT ẩn cấu trúc & Chứng minh nhân tử vô nghiệm
- **Môn / Chuyên đề:** Đại số PT & HPT · **Mức độ:** Nâng cao · **Trọng số:** 1.5 – 2.0 điểm (Câu I.2 Vòng 2 KHTN)
- **Tóm tắt 30s:** Khi gặp hệ không đối xứng hoặc hệ hoán vị vòng quanh có dạng $f(x) = f(y)$, tuyệt đối KHÔNG dùng đạo hàm — hãy tách nhân tử $(x - y)$ rồi chứng minh phần ngoặc còn lại luôn dương bằng tổng các bình phương hoặc 2 tam thức $\Delta < 0$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Tách bình phương thay thế đạo hàm
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-12] Đa thức hệ số nguyên & Phương trình nghiệm nguyên chứa đa thức
- **Môn / Chuyên đề:** Đại số PT & HPT · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 – 2.0 điểm (Câu phân loại Vòng 2 KHTN)
- **Tóm tắt 30s:** Hai vũ khí tối thượng của đa thức hệ số nguyên $\mathbb{Z}[x]$: (1) $(a - b) \mid (P(a) - P(b))$ giúp chặn ước khi không biết bậc; (2) Định lý Bézout giúp tách $(x - a_i)$ ra ngoài khi biết các điểm trùng.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Tại sao $a - b \mid P(a) - P(b)$?
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-3] BĐT AM-GM (Cô-si) & Cauchy-Schwarz (Dạng Engel)
- **Môn / Chuyên đề:** Bất đẳng thức · **Mức độ:** Nền tảng · **Trọng số:** 1.0 – 1.5 điểm (Câu 2.2 Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** AM-GM chuyển đổi giữa tổng và tích ($a + b \ge 2\sqrt{ab}$), còn Cauchy-Schwarz dạng Engel gộp tổng các phân số có tử là bình phương thành một phân số duy nhất $\sum \frac{x_i^2}{a_i} \ge \frac{(\sum x_i)^2}{\sum a_i}$.
- **Lab / Trực quan:** `amgm-rectangle` — _Kéo thanh trượt đổi cạnh $a$ của hình chữ nhật có chu vi $20$ để quan sát diện tích $a(10-a)$ đạt cực đại đúng lúc hình chữ nhật trở thành hình vuông $a = b = 5$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Gộp phân số bằng dạng Engel
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-5] Kỹ thuật AM-GM ngược dấu
- **Môn / Chuyên đề:** Bất đẳng thức · **Mức độ:** Nâng cao · **Trọng số:** 1.0 – 1.5 điểm (Câu 2.2 Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Mẫu số đứng dưới làm bất đẳng thức đổi chiều $\implies$ tách phân thức thành $A - \frac{\text{dương}}{\text{mẫu}}$ để biến dấu cộng thành dấu trừ, rồi đánh giá mẫu tăng lên bằng AM-GM.
- **Lab / Trực quan:** `reverse-amgm` — _Thay đổi giá trị $a, b$ để quan sát vì sao đánh giá thẳng mẫu $a^2+b^2 \ge 2ab$ làm ngược chiều $\le$, còn tách thành $a - \frac{ab^2}{a^2+b^2}$ lại xoay đúng chiều $\ge$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Tách $\frac{x}{x+y} = 1 - \frac{y}{x+y}$
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-6] BĐT Hölder & AM-GM cân bằng trọng số tại điểm rơi
- **Môn / Chuyên đề:** Bất đẳng thức · **Mức độ:** Nâng cao · **Trọng số:** 1.0 – 1.5 điểm (Câu 2.2 Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Khi biểu thức chứa tích nhiều nhân tử lệch bậc tại điểm rơi $a = k$, nhân thêm hằng số và lặp lại số lần thích hợp sao cho tại $a = k$ mọi số hạng đều bằng nhau và khi cộng lại biến $a$ tự triệt tiêu thành hằng số.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chọn hệ số tại điểm rơi $a = 4$
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-13] Bất đẳng thức đổi biến chuẩn hóa & Dấu bằng tại biên
- **Môn / Chuyên đề:** Bất đẳng thức · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 – 2.0 điểm (Câu 4 Vòng 1 & Vòng 2 KHTN)
- **Tóm tắt 30s:** Khi có $abc = 1$, đặt $a = \frac{x}{y},\; b = \frac{y}{z},\; c = \frac{z}{x}$ để biến giả thiết tích thành biểu thức đồng bậc tự do; khi đề cho $a, b, c \ge 0$ và giá trị tại biên $(0; u; u)$ tốt hơn tại tâm $(t; t; t)$, hãy sắp thứ tự $0 \le a \le b \le c$ và dồn $a$ về $0$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Tại sao $abc = 1$ lại đặt $a = \frac{x}{y}, b = \frac{y}{z}, c = \frac{z}{x}$?
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-7] Khai triển Abel & Bất đẳng thức Schur
- **Môn / Chuyên đề:** Bất đẳng thức · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.0 – 1.5 điểm (Câu 4 Vòng 2 KHTN)
- **Tóm tắt 30s:** Khai triển Abel gom tổng $\sum a_k b_k$ theo hiệu $(b_k - b_{k+1})$ để tận dụng giả thiết chặn tổng cộng dồn $S_k$; còn BĐT Schur bậc 3 xử lý các biểu thức đối xứng chứa $abc$ ở chiều ngược AM-GM.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Gom nhóm Abel cho 3 số & Chứng minh Schur 4 dòng
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-8a] Kỹ thuật Hạ bậc đa thức (UCT / Tiếp tuyến sơ cấp)
- **Môn / Chuyên đề:** Bất đẳng thức · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.0 – 1.5 điểm (Câu 4 Vòng 2 KHTN)
- **Tóm tắt 30s:** Khi gặp tổng các biểu thức 1 biến tách rời $\sum f(x_i)$ với bậc quá cao hoặc phân thức phức tạp, hạ bậc bằng bất đẳng thức tiếp xúc $f(x) \ge k x^m + n$ sao cho hiệu $f(x) - (kx^m+n)$ chứa nhân tử bình phương $(x - x_0)^2$.
- **Lab / Trực quan:** `uct-tangent` — _Quan sát đồ thị tiếp xúc tại điểm rơi $(1; 3)$: đường xanh $2x^4 + 1$ nằm hẳn dưới đường cam $x^{14} - x^6 + 3$ và chạm khít tại $x = 1$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Hạ bậc $x^3 + 2 \ge 3x$ tại $x_0 = 1$
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-8b] Cauchy-Schwarz 2 tầng & Kỹ thuật Dồn biến cơ bản
- **Môn / Chuyên đề:** Bất đẳng thức · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.0 – 1.5 điểm (Câu 4 Vòng 2 KHTN)
- **Tóm tắt 30s:** Dùng Cauchy-Schwarz tầng 1 để biến tổng bậc cao trên tử thành bình phương $(A)^2$ đồng bậc, dùng Engel tầng 2 để gộp $3$ phân số thành $1$ phân số, rồi dồn biến về $1$ biến $t$ hoặc $2$ biến bằng nhau $f(a,b,c) \ge f(a,t,t)$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Dồn biến 3 biến về $f(a, t, t)$
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-1] Trực tâm H, 6 tứ giác nội tiếp & Đường kính AA'
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Nền tảng · **Trọng số:** 1.5 – 2.0 điểm (Câu 3a–3b Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Khi có trực tâm $H$, lập tức khai thác $6$ tứ giác nội tiếp cơ bản ($AEHF, BCEF\dots$) để chuyển góc và kẻ đường kính $AA'$ tạo hình bình hành $BHCA'$ để nối $H$ với trung điểm $M_a$ của $BC$.
- **Lab / Trực quan:** `hh-1` — _Bật/tắt lớp Đường kính $AA'$ và Đối xứng của $H$ để thấy hình bình hành $BHCA'$ và $H, M_a, A'$ thẳng hàng._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Kẻ đường kính $AA'$ tạo hình bình hành $BHCA'$
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-2] Đường tròn 9 điểm Euler & Đường thẳng Euler
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Nền tảng · **Trọng số:** 1.5 – 2.0 điểm (Câu 3a–3b Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Đường tròn 9 điểm có tâm $N_9$ là trung điểm $OH$, bán kính $\frac{R}{2}$, đi qua $3$ chân đường cao, $3$ trung điểm cạnh và $3$ trung điểm $HA, HB, HC$; đồng thời $O, G, N_9, H$ thẳng hàng với $HG = 2GO$.
- **Lab / Trực quan:** `hh-1` — _Bật lớp Đường tròn 9 điểm Euler ($N_9$) và Đường thẳng Euler để thấy 9 điểm đặc biệt cùng nằm trên $(N_9; R/2)$ và $O, G, N_9, H$ thẳng hàng._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chứng minh $O, G, H$ thẳng hàng và $HG = 2GO$
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-3] Phương tích Tiếp tuyến – Cát tuyến & Tứ giác MCOD
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Nâng cao · **Trọng số:** 1.5 – 2.0 điểm (Câu 3a–3b Vòng 2 KHTN)
- **Tóm tắt 30s:** Từ tiếp tuyến $SA, SB$ ($M = SO \cap AB$) và cát tuyến $SCD$, luôn có bộ ba tích bằng nhau $SA^2 = SM \cdot SO = SC \cdot SD$, kéo theo $\triangle SMC \sim \triangle SDO$ và tứ giác $MCOD$ nội tiếp.
- **Lab / Trực quan:** `hh-2` — _Kéo điểm $S$ hoặc xoay cát tuyến $SCD$ để quan sát tích $SC \cdot SD = SM \cdot SO = SA^2$ và $4$ điểm $M, C, O, D$ luôn đồng viên._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chứng minh $MCOD$ nội tiếp trong 4 dòng
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-4] Hàng điểm điều hòa & Đường đối cực sơ cấp
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Nâng cao · **Trọng số:** 1.5 – 2.0 điểm (Câu 3b–3c Vòng 2 KHTN)
- **Tóm tắt 30s:** Khi thấy hai tiếp tuyến tại $C, D$ cắt nhau tại $K$, chứng minh $K \in AB$ bằng cách hạ $KH \perp SO$ và dùng $OH \cdot OS = ON \cdot OK = R^2 = OM \cdot OS$; còn hàng điểm điều hòa $(S,I;C,D)=-1$ chứng minh qua phân giác trong/ngoài tại $M$.
- **Lab / Trực quan:** `hh-2` — _Xoay cát tuyến $SCD$ và quan sát giao điểm $K$ của hai tiếp tuyến tại $C, D$ luôn trượt đúng trên đường thẳng $AB$, còn $(S, I; C, D)$ giữ tỉ lệ điều hòa._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Tính chất phân giác tạo hàng điểm điều hòa
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-5] Đường tròn Nội tiếp (I) & Bổ đề góc vuông EF
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Nâng cao · **Trọng số:** 1.5 – 2.0 điểm (Câu 3a–3b Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Khai thác hai tiếp tuyến bằng nhau từ mỗi đỉnh ($AE=AF=p-a$), góc tại tâm nội tiếp $\widehat{BIC} = 90^\circ + \frac{\widehat{A}}{2}$ và bổ đề góc vuông khi nối $BI, CI$ cắt $EF$.
- **Lab / Trực quan:** `hh-3` — _Kéo đỉnh $A$ để quan sát $I$ luôn là giao của $3$ đường phân giác và $\widehat{BMC} = \widehat{BNC} = 90^\circ$ không đổi._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Tính góc $\widehat{BIC}$ khi $\widehat{A} = 90^\circ$
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-6] Đường tròn Bàng tiếp (Iₐ), Định lý Đinh ba & Hệ thức Euler
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Nâng cao · **Trọng số:** 1.5 – 2.0 điểm (Câu 3b–3c Vòng 2 KHTN)
- **Tóm tắt 30s:** Điểm chính giữa $L$ của cung $BC$ không chứa $A$ là tâm đường tròn đi qua $4$ điểm $B, I, C, I_a$ ($LB = LC = LI = LI_a$); còn khi một đường tròn tiếp xúc $AB, AC$ và một đoạn $EF$, nó chính là đường tròn bàng tiếp góc $A$ của $\triangle AEF$.
- **Lab / Trực quan:** `hh-3` — _Quan sát mô hình đường tròn nội tiếp $(I)$ và đường tròn bàng tiếp $(I_a)$ cùng đối xứng qua điểm chính giữa cung $BC$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chứng minh Định lý Đinh ba $LB = LC = LI = LI_a$
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-10] Mô hình Hai đường tròn cắt nhau, tiếp xúc & Trục đẳng phương sơ cấp
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Nâng cao · **Trọng số:** 2.0 – 3.0 điểm (Câu Hình học Vòng 1 & Vòng 2 KHTN)
- **Tóm tắt 30s:** Hai đường tròn $(O), (O_1)$ cắt nhau tại $A, B$ có $OO_1 \perp AB$ tại trung điểm $M$ và dây chung $AB$ là cầu nối truyền góc; còn trục đẳng phương / $3$ dây chung đồng quy luôn chứng minh bằng định lý Pythagore $KO_1^2 - KO_2^2 = R_1^2 - R_2^2$.
- **Lab / Trực quan:** `hh-7-radical-axis` — _Di chuyển hai tâm $O, O_1$ và điểm $P$ để thấy dây chung $AB$ luôn vuông góc với $OO_1$ và truyền góc giúp $\triangle OBP \sim \triangle O_1BC$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chứng minh $KO_1^2 - KO_2^2 = R_1^2 - R_2^2$ bằng Pythagore
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-9] Định lý Menelaus, Định lý Ceva & Kỹ thuật tỉ số diện tích
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Phân loại 8–10 · **Trọng số:** 2.5 – 3.0 điểm (Câu III Vòng 1 & Vòng 2 KHTN)
- **Tóm tắt 30s:** Quy tỉ số đoạn thẳng về tích bằng $1$ (Menelaus / Ceva) hoặc quy về tỉ số diện tích các tam giác chung đáy / chung chiều cao; luôn chứng minh lại Menelaus, Ceva bằng đường song song (Thales) hoặc diện tích trước khi dùng.
- **Lab / Trực quan:** `hh-6-menelaus-ceva` — _Kéo điểm $P$ trên cung $QR$ để quan sát trực tâm $H, K$, hình bình hành $OHGK$ và hai đường $AX, PD$ luôn song song._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chứng minh Menelaus thuận trong 4 dòng
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-7] Điểm Miquel, Phép vị tự quay & Đường thẳng Simson
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 điểm (Câu 3c Vòng 2 KHTN)
- **Tóm tắt 30s:** Điểm Miquel $M$ là giao điểm của hai đường tròn $(PAD)$ và $(PBC)$, đóng vai trò tâm vị tự quay biến cặp cạnh đối này thành cặp cạnh đối kia ($\triangle MAB \sim \triangle MDC$); còn $3$ hình chiếu vuông góc từ $M \in (O)$ lên $3$ cạnh $\triangle ABC$ luôn thẳng hàng (đường thẳng Simson).
- **Lab / Trực quan:** `hh-4` — _Kéo điểm $P$ hoặc các đỉnh tứ giác để quan sát tâm vị tự quay $M$ (điểm Miquel) và cặp tam giác đồng dạng $\triangle MAB \sim \triangle MDC$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chứng minh Đường thẳng Simson trong 4 dòng
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-11a] Đường đối trung (Symmedian) & Cặp đường đẳng giác
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Phân loại 8–10 · **Trọng số:** 2.0 – 2.5 điểm (Câu 3 Vòng 1 & Vòng 2 KHTN)
- **Tóm tắt 30s:** Hai tia đẳng giác trong $\widehat{BAC}$ giống như tia tới – tia phản xạ qua gương phẳng là tia phân giác $At$; đường đối trung (đẳng giác với trung tuyến $AM$) luôn đi qua giao điểm $T$ của hai tiếp tuyến tại $B, C$ của $(O)$ và chia $BC$ theo tỉ số $\frac{DB}{DC} = \frac{AB^2}{AC^2}$.
- **Lab / Trực quan:** `hh-8-symmedian` — _Kéo đỉnh $A$ để quan sát cặp tia đẳng giác đối xứng qua tia phân giác góc $A$, phép đối xứng qua $EF$ ($AE=AF$) và đường thẳng $A, K, T$ thẳng hàng._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chứng minh $AH$ và $AO$ là cặp tia đẳng giác
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-11b] Định lý & Bất đẳng thức Ptolemy (Ứng dụng Câu 3b–3c)
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 – 2.0 điểm (Câu 3b–3c Vòng 2 KHTN)
- **Tóm tắt 30s:** Với mọi tứ giác lồi $ABCD$, tổng hai tích cạnh đối luôn $\ge$ tích hai đường chéo ($AB \cdot CD + AD \cdot BC \ge AC \cdot BD$), và dấu bằng xảy ra khi và chỉ khi $ABCD$ nội tiếp.
- **Lab / Trực quan:** `hh-8-symmedian` — _Quan sát mô hình hình học và kiểm nghiệm mối liên hệ tích các cạnh đối với tích hai đường chéo của tứ giác nội tiếp._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Hình chữ nhật — Ptolemy biến thành Pythagore
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-8] Điểm cố định, Đối xứng & Cực trị Hình học
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.0 – 1.5 điểm (Câu 3c Vòng 2 KHTN)
- **Tóm tắt 30s:** Để tìm điểm cố định khi $A$ chạy trên $(O)$, thử $A$ tại $2$ vị trí đặc biệt rồi chứng minh bằng tỉ số không đổi / trục đẳng phương / cộng góc; còn với bài đối xứng qua phân giác, lấy đối xứng trục qua $AD$ kết hợp đối xứng tâm qua trung điểm $A$ của $QR$.
- **Lab / Trực quan:** `hh-5` — _Kéo điểm $A$ di chuyển trên cung lớn $BC$ của $(O)$ để quan sát đường tròn $(AHM)$ luôn cắt $(O)$ tại $K$ và $KM$ đi qua điểm cố định._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Dùng đối xứng trục tìm đường đi ngắn nhất
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [th-1] Nguyên lý Dirichlet & Tam giác hóa đa giác
- **Môn / Chuyên đề:** Tổ hợp · **Mức độ:** Nền tảng · **Trọng số:** 1.0 điểm (Câu IV Vòng 1 KHTN)
- **Tóm tắt 30s:** Nếu xếp $n$ đối tượng vào $k$ chuồng thì có ít nhất $1$ chuồng chứa $\ge \lceil n/k \rceil$ đối tượng (hoặc tổng $S$ gồm $n$ số thì có số $\le S/n$); khi chia đa giác $k$ đỉnh có $n$ điểm trong thành các tam giác rời nhau, hãy đếm tổng góc theo $2$ cách.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chọn $5$ số nguyên bất kỳ
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [th-2] Bất biến chẵn lẻ & Tô màu bàn cờ
- **Môn / Chuyên đề:** Tổ hợp · **Mức độ:** Nền tảng · **Trọng số:** 1.0 điểm (Câu IV Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Khi lặp lại một thao tác biến đổi bảng số hoặc lát gạch, hãy tìm đại lượng bất biến (chẵn lẻ, đồng dư, tổng trọng số các ô tô màu) để chứng minh "không thể" — nhưng luôn kiểm tra xem có chia khít bảng để dựng được hay không trước khi phản chứng.
- **Lab / Trực quan:** `comb-chessboard` — _Thử tô màu bàn cờ xen kẽ đen–trắng hoặc gán trọng số $\{1, -1, 0\}$ để quan sát tổng trọng số mỗi quân phủ không đổi sau từng bước._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): 5 công tắc đèn (Bất biến chẵn lẻ)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [th-3] Nguyên lý Cực hạn trên bảng ô vuông n × n
- **Môn / Chuyên đề:** Tổ hợp · **Mức độ:** Nâng cao · **Trọng số:** 1.0 điểm (Câu IV Vòng 2 KHTN)
- **Tóm tắt 30s:** Khi điền $1, 2, \dots, n^2$ vào bảng $n \times n$, giả sử phản chứng mọi cặp ô kề nhau chênh lệch $\le n - 1$, rồi chọn $k$ nhỏ nhất để $S_k = \{1..k\}$ lần đầu phủ kín $1$ hàng (hoặc $1$ cột) — $n - 1$ cột còn lại sẽ ép ra mâu thuẫn Dirichlet.
- **Lab / Trực quan:** `comb-chessboard` — _Trên bảng $n \times n$, đánh dấu lần lượt $S_k = \{1, 2, \dots, k\}$ và dừng ngay tại $k$ nhỏ nhất lần đầu phủ kín $1$ hàng hoặc $1$ cột để thấy $n - 1$ cặp ô kề nhau nhảy bậc._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Bảng $3 \times 3$ điền số $1..9$
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [th-4] Đếm bằng hai cách & Chia miền bằng đường thẳng
- **Môn / Chuyên đề:** Tổ hợp · **Mức độ:** Nâng cao · **Trọng số:** 1.0 điểm (Câu IV Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Đếm một tập hợp cặp $(x, y)$ theo 2 cách (theo hàng và theo cột) rồi so sánh cận trên với $\binom{n}{2}$; với bài toán tìm số đường thẳng ít nhất tách các điểm trên đường tròn, luôn chặn dưới bằng số cung đổi màu chia $2$ và chỉ ra cách vẽ cụ thể.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Bắt tay 2 chiều ($\sum \deg = 2|E|$)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [th-7] Đơn biến (Monovariant) & Chiến thuật Trò chơi hai người
- **Môn / Chuyên đề:** Tổ hợp · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 – 2.0 điểm (Câu IV Vòng 1 & Câu cuối Vòng 2 KHTN)
- **Tóm tắt 30s:** Đơn biến là đại lượng thay đổi MỘT CHIỀU NGHIÊM NGẶT trên tập hữu hạn trạng thái khiến quá trình bắt buộc dừng lại; còn trong trò chơi hai người, hãy dùng chiến thuật đối xứng tâm/trục hoặc ghép cặp để luôn có nước đáp trả hợp lệ cho mọi nước đi của đối thủ.
- **Lab / Trực quan:** `comb-monovariant-game` — _Đặt đồng xu đầu tiên vào tâm $O$, sau đó chọn vị trí $M$ bất kỳ cho người chơi thứ hai để kiểm nghiệm nước đáp trả đối xứng $M'$ luôn hợp lệ ($MM' \ge 2r$)._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Trò chơi bốc sỏi $10$ viên
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [th-5] Mô hình hóa Đồ thị & Định lý Ramsey R(3,3) = 6
- **Môn / Chuyên đề:** Tổ hợp · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.0 điểm (Câu IV Vòng 2 KHTN)
- **Tóm tắt 30s:** Biến bài toán quan hệ giữa các cặp phần tử thành đồ thị tô $2$ màu Đỏ/Xanh; luôn có tam giác đơn sắc từ $6$ đỉnh ($R(3,3)=6$), và nếu không có tam giác đơn sắc với $5$ đỉnh thì mỗi đỉnh có đúng $2$ Đỏ, $2$ Xanh tạo thành chu trình $C_5$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Bài toán $6$ người bạn ($R(3,3)=6$)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [th-6] Cực trị Tổ hợp phân hoạch lớp đồng dư
- **Môn / Chuyên đề:** Tổ hợp · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.0 điểm (Câu 5 Vòng 2 KHTN)
- **Tóm tắt 30s:** Khi đếm bộ $3$ phần tử liên tiếp có ràng buộc thứ tự $i < j < k$, hãy tạm bỏ ràng buộc thứ tự để chặn trên bằng $\sum c_v c_{v+1} c_{v+2} \le S_0 S_1 S_2 \le (N/3)^3$, sau đó xếp dãy dấu bằng sao cho thứ tự $i < j < k$ tự động đúng.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Thử với dãy ngắn $N = 6$ phần tử
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [th-8] Hình học Tổ hợp (Bao lồi, Phủ hình, Cắt ghép & Điểm lưới)
- **Môn / Chuyên đề:** Tổ hợp · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 – 2.0 điểm (Câu IV Vòng 1 & Câu cuối Vòng 2 KHTN)
- **Tóm tắt 30s:** Bao lồi $\mathcal{H}$ (như sợi dây chun bọc quanh các cây đinh) giúp tách riêng điểm/cạnh ngoài cùng bằng đường thẳng dịch một khoảng an toàn $\frac{d_{\min}}{2} > 0$; còn bài toán phủ hình hay điểm lưới dùng chia lưới hình vuông nhỏ + Dirichlet.
- **Lab / Trực quan:** `comb-convex-hull` — _Kéo các điểm đỏ và xanh trên mặt phẳng để quan sát bao lồi $\mathcal{H}$ tự động bọc quanh tập điểm và đường thẳng dịch khoảng $\frac{d_{\min}}{2}$ tách điểm biên._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Kéo dây chun Bao lồi tách $2$ đỏ và $3$ xanh
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [tl-1] Chiến thuật phòng thi 120 phút, Trạm khóa điểm 8,5–9,5 & Checklist 12 lỗi mất điểm oan
- **Môn / Chuyên đề:** Chiến thuật & Casio · **Mức độ:** Nền tảng · **Trọng số:** Bảo toàn 8.5 – 9.5+ điểm toàn bài thi Toán Sở HN
- **Tóm tắt 30s:** Chia 120 phút thành 2 vòng ngăn bởi Trạm khóa điểm phút 78–85 (soát chặt 8,5 điểm nền từ Câu I đến IV.2b rồi mới chiến Câu V & IV.2c); với Chuyên KHTN (120p Vòng 1 / 150p Vòng 2), ưu tiên khóa 5,5–6,0đ từ Câu 1, 2a, 3a trước khi dồn lực câu phân loại.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): 3 phút đọc đề không cầm bút bắt bẫy
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [tl-2] Cẩm nang Bấm máy tính Casio thực chiến (fx-580VN X & fx-880BTG)
- **Môn / Chuyên đề:** Chiến thuật & Casio · **Mức độ:** Nền tảng · **Trọng số:** Kiểm chứng tức thì Câu II, Câu III & Soi điểm rơi Câu V
- **Tóm tắt 30s:** Dùng Casio làm "giám khảo chấm nháp": CALC tại $x = 2,345$ bắt lỗi rút gọn căn trong 10 giây; TABLE chỉ $f(x)$ (45 hàng trên 880BTG) soi điểm rơi Câu V và nghiệm nguyên; SOLVE dò nghiệm vô tỉ để nhân liên hợp.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Bắt lỗi sai dấu rút gọn căn trong 10 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

---
## undefined

### [so-1] Thống kê ghép nhóm, Tần số tương đối & Biểu đồ hình quạt tròn
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 0.75 điểm (Câu I.1 Đề Sở Hà Nội)
- **Tóm tắt 30s:** Lấy tần số nhóm chia cỡ mẫu nhân 100% để ra $f_i$; nửa khoảng $[a; b)$ nhận đầu trái $a$, loại đầu phải $b$.
- **Lab / Trực quan:** `stats-pie` — _Kéo thanh trượt tỉ lệ % trong sơ đồ quạt tròn trên để thấy góc ở tâm đổi theo quy tắc $1\% = 3,6^\circ$ và thử đặt giá trị ngay biên $50$ vào hai nhóm._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Siêu dễ)
- **Ví dụ đề thật:** 3 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-2] Xác suất 1 bước & 2 bước: Có hoàn lại vs Không hoàn lại
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 0.75 điểm (Câu I.2 Đề Sở Hà Nội)
- **Tóm tắt 30s:** Luôn khẳng định **đồng khả năng**, tách rõ tập $\Omega$ và số $n(\Omega)$, phân biệt 3 kiểu bốc (hoàn lại / lần lượt / đồng thời).
- **Lab / Trực quan:** `prob-grid` — _Chuyển qua lại 3 nút chế độ trong bảng hai chiều phía trên để thấy đường chéo $(a; a)$ bị gạch bỏ khi không hoàn lại và nửa dưới bị bỏ khi lấy đồng thời._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Siêu dễ)
- **Ví dụ đề thật:** 3 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-3] Quy trình 4 bước rút gọn căn, Tính giá trị & Giải BPT phân thức
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 1.5 điểm (Câu II Đề Sở Hà Nội)
- **Tóm tắt 30s:** Giữ ĐKXĐ, đổi dấu mẫu $a - x \to -(x-a)$, bọc ngoặc khi trừ tử, và giải BPT phân thức bằng chuyển vế $0$ (CẤM nhân chéo).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Rút gọn & Giải BPT không nhân chéo)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-4] Tìm x nguyên (x ∈ ℤ) để biểu thức P nhận giá trị nguyên
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 0.5 điểm (Câu II.3 Đề Sở Hà Nội – Dạng 4)
- **Tóm tắt 30s:** Chỉ khi đề ghi rõ **$x \in \mathbb{Z}$** mới tách phần nguyên rồi lập luận $\sqrt{x} \in \mathbb{N}$ để cho mẫu là **ước của tử**.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — So sánh trực tiếp với Bài so-5)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-5] Kỹ thuật Kẹp khoảng giá trị tìm x thực (x ∈ ℝ) để P nguyên
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Phân loại 8–10 · **Trọng số:** 0.5 điểm (Câu II.3 Đề chính thức Sở HN 2026 – Dạng 5)
- **Tóm tắt 30s:** Đề hỏi **"tìm $x$"** (không có chữ nguyên) $\implies$ chặn hai đầu $m < P < n$, liệt kê số nguyên trong khoảng rồi giải tìm $x \in \mathbb{R}$.
- **Lab / Trực quan:** `interval-clamp` — _Di chuyển thanh trượt $x$ trên trục số ở sơ đồ kẹp khoảng để thấy dù $x$ tiến tới vô cùng, $P$ luôn nằm kẹp giữa $-\frac{4}{3}$ và $1$, và đi qua đúng $2$ vạch nguyên $-1, 0$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Đối chiếu trực tiếp với Bài so-4)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-6] GTLN/GTNN biểu thức căn, Tham số m & Cầu nối PT vô tỉ KHTN
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Phân loại 8–10 · **Trọng số:** 0.5 điểm (Câu II.3 Sở HN) & 1.5–2.0 điểm (Câu I.1 Vòng 1 KHTN)
- **Tóm tắt 30s:** Min/Max tách $a\sqrt{x} + \frac{b}{\sqrt{x}}$ dùng AM-GM; Tham số $m$ cô lập $\sqrt{x} = f(m)$ và ép đủ điều kiện ($\ge 0$ và $\neq t_0$).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Chia tử cho mẫu dùng AM-GM)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-7] Bài toán Chuyển động & Năng suất – Làm chung, làm riêng
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 1.0 – 2.0 điểm (Câu III.1 & III.2 Đề Sở Hà Nội)
- **Tóm tắt 30s:** Kẻ bảng 3 cột $S = v \cdot t$ (hoặc $A = N \cdot t$), luôn quy đổi phút ra giờ, đặt điều kiện chặt ($v > v_{\text{nước}}$ hoặc $x, y > T_{\text{chung}}$).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Đổi phút & lập phương trình)
- **Ví dụ đề thật:** 4 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-8] Bài toán Tiền điện bậc thang, Lãi suất & Giảm giá chồng tầng
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 1.0 – 1.5 điểm (Câu III.1 & III.2 Đề Sở Hà Nội)
- **Tóm tắt 30s:** Giảm $a\%$ nhân $(1 - \frac{a}{100})$; tăng $b\%$ nhân $(1 + \frac{b}{100})$; tiền điện bậc thang luôn tính ngưỡng trần từng bậc trước khi chia đơn giá bậc cao.
- **Lab / Trực quan:** `tiered-tariff` — _Kéo thanh trượt số kWh trên sơ đồ tiền điện bậc thang để thấy cách tách $480.000\text{đ}$ thành Bậc 1 ($160.000\text{đ}$) + Bậc 2 ($200.000\text{đ}$) + phần dư ở Bậc 3 ($120.000\text{đ}$)._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Giảm giá chồng tầng không cộng dồn)
- **Ví dụ đề thật:** 3 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-9] Pha chế dung dịch, Mảnh vườn có lối đi & Cầu nối HPT Chuyên KHTN
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nâng cao · **Trọng số:** 1.0 điểm (Câu III Sở HN) & 1.5–2.0 điểm (Câu I.2 Vòng 1 KHTN)
- **Tóm tắt 30s:** Pha chế bảo toàn tổng khối lượng & chất tan; Mảnh vườn phân biệt lối đi bao quanh $(x-2d)(y-2d)$ với chữ thập $(x-d)(y-d)$.
- **Lab / Trực quan:** `garden-path` — _Chuyển giữa 2 chế độ trên sơ đồ mảnh vườn để nhìn thấy phần đất trồng hoa còn lại $(x - 2d)(y - 2d)$ và $(x - d)(y - d)$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Pha chế dung dịch)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-20] Lập PT/HPT thực tế nâng cao (2 năm %, Hàng ghế, Đuổi kịp)
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nâng cao · **Trọng số:** 1.5 điểm (Câu III.1 Sở HN GDPT 2018)
- **Tóm tắt 30s:** Tăng 2 năm dùng lũy thừa $(1+r)^2$; bài hàng ghế đặt điều kiện $x, y \in \mathbb{N}^*$ và khử tích $xy$; bài đuổi kịp cộng thời gian vào đúng giờ xuất phát.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Tăng trưởng 2 năm)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-10] Định lý Viète: Biểu thức đối xứng & Kỹ thuật Hạ bậc không đối xứng
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nâng cao · **Trọng số:** 0.5 – 0.75 điểm (Câu III.3 Đề Sở Hà Nội)
- **Tóm tắt 30s:** Luôn kiểm tra $\Delta > 0$ (hoặc $ac < 0$) trước khi dùng Viète; gặp biểu thức lệch $x_1^2$ thì hạ bậc $x_1^2 = sx_1 - p$, gặp $x_1x_2 = 1$ thì đổi $\frac{1}{x_1} = x_2$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Hạ bậc $x_1^2 = sx_1 - p$ bằng số cụ thể)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-11] Tương giao Parabol (P) – Đường thẳng (d) & Viète có điều kiện ràng buộc
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Phân loại 8–10 · **Trọng số:** 0.5 – 0.75 điểm (Câu III.3 Khảo sát các quận Hà Nội)
- **Tóm tắt 30s:** Hoành độ giao điểm là nghiệm PT bậc hai; hai phía $Oy \iff ac < 0$; cùng bên phải $Oy \iff \Delta > 0, S > 0, P > 0$; trị tuyệt đối thì bình phương rồi chia dấu $P$.
- **Lab / Trực quan:** `parabola-line` — _Chuyển qua lại 2 chế độ trên đồ thị $(P)$ và $(d)$ để quan sát hoành độ $x_1, x_2$ nằm cùng bên phải trục $Oy$ hay nằm hai phía trục $Oy$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Hạ bậc $x_1^2 = sx_1 - p$ trong bài Parabol)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-18] Ứng dụng Tỉ số lượng giác vào bài toán thực tế
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 1.0 – 1.5 điểm (Câu IV.1 / Thực tế Sở HN GDPT 2018)
- **Tóm tắt 30s:** Cả góc nâng và góc hạ đều đo so với **tia nằm ngang**; giữ nguyên căn/phân số đến bước cuối mới làm tròn và luôn kiểm tra máy tính ở chế độ chữ **D** (Degree).
- **Lab / Trực quan:** `trig-elevation` — _Kéo thanh trượt góc nâng α, góc hạ β và bật cảnh báo bẫy nhầm góc kề tường đứng để thấy cả hai đều đo so với tia nằm ngang._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Bóng cột cờ & Góc nâng)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-19a] Độ dài cung tròn, Hình quạt tròn & Hình vành khuyên
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 1.0 – 1.5 điểm (Câu IV.1 / Hình học thực tế Sở HN GDPT 2018)
- **Tóm tắt 30s:** Cung tròn & Hình quạt tròn chỉ là **tỉ lệ $\frac{n}{360}$ của cả hình tròn**; Hình vành khuyên là lấy diện tích tròn lớn trừ tròn nhỏ $\pi(R^2 - r^2)$.
- **Lab / Trực quan:** `arc-sector-rotation` — _Kéo bán kính ngoài R, bán kính trong r và góc quét n° ở tab Cần gạt nước để so sánh công thức đúng π(R² − r²) với bẫy sai π(R − r)²._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Tỉ lệ % của $360^\circ$)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-19b] Đa giác đều & Phép quay
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 0.5 – 1.0 điểm (Nội dung mới GDPT 2018 – Sở Hà Nội)
- **Tóm tắt 30s:** Đa giác đều $n$ cạnh nội tiếp $(O)$ chia vòng tròn $360^\circ$ thành $n$ góc ở tâm bằng nhau $\frac{360^\circ}{n}$; phải nêu đủ **3 yếu tố** của phép quay: tâm, chiều, góc quay.
- **Lab / Trực quan:** `arc-sector-rotation` — _Chọn tab "Phép quay Đa giác đều", đổi số cạnh n và kéo góc quay 0° → 360° để thấy đa giác tự khớp lên chính nó tại bội của 360°/n._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Góc quay cơ bản của 4 đa giác quen thuộc)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-12] Hình trụ thực tế: Diện tích, Thể tích & Mực nước thay đổi
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 1.0 điểm (Câu IV.1 Đề Sở Hà Nội 2025 & 2026)
- **Tóm tắt 30s:** Công thức $S_{xq} = 2\pi Rh$, $V = \pi R^2 h$; phân biệt cột nước đã dùng vs còn lại; $1\text{ lít} = 1\text{ dm}^3 = 1000\text{ cm}^3$; giữ $\pi$ đến bước cuối.
- **Lab / Trực quan:** `solid-cylinder-water` — _Kéo thanh trượt độ hạ mực nước $\Delta h$ trên mô hình hình trụ để thấy phần nước đã dùng chính là một hình trụ có chiều cao bằng đúng $\Delta h$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Đổi đơn vị & Thể tích hình trụ)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-13] Hình nón, Hình cầu, Thả vật nước tràn & Khối hình ghép
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nâng cao · **Trọng số:** 1.0 điểm (Câu IV.1 Khảo sát các quận Hà Nội)
- **Tóm tắt 30s:** Hình nón nhớ $l^2 = h^2 + R^2$; Hình cầu nhớ $V = \frac{4}{3}\pi R^3$; Thả vật chìm áp dụng định luật Archimedes: $V_{\text{nước dâng}} + V_{\text{tràn}} = V_{\text{vật}}$.
- **Lab / Trực quan:** `solid-cone-sphere` — _Chuyển qua lại 2 mô hình trên sơ đồ khối nón–cầu và bật lớp đường phụ $(R, h, l)$ để thấy tam giác vuông Pythagore bên trong hình nón._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Đường sinh & Thể tích hình nón)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-14] Tứ giác nội tiếp, Đẳng thức tích & Kẻ đường kính phụ (Mô hình HN 2025)
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nâng cao · **Trọng số:** 3.0 điểm (Câu IV.2 Đề Sở Hà Nội 2025)
- **Tóm tắt 30s:** Ý a chứng minh 4 điểm cách đều trung điểm cạnh huyền (chuẩn GDPT 2018); Ý b kẻ đường kính phụ $AP$ để tạo góc vuông $90^\circ$; Ý c nối kết quả Ý b sang đồng dạng c.g.c.
- **Lab / Trực quan:** `plane-hn2025` — _Bật/tắt từng lớp dựng hình trên sơ đồ Đề Hà Nội 2025 để thấy đường kính phụ $AP$ (màu cam) mở khóa cặp tam giác đồng dạng ở Ý b._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Chứng minh 4 điểm đồng viên chuẩn GDPT 2018)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-15] Trực tâm ẩn, 5 điểm đồng viên & Cầu nối Hình học Vòng 1 KHTN (Mô hình HN 2026)
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Phân loại 8–10 · **Trọng số:** 3.0 điểm (Câu IV.2 Sở HN 2026 & Câu III Vòng 1 KHTN 2025)
- **Tóm tắt 30s:** Phát hiện **trực tâm ẩn** từ 2 đường cao vuông góc để chứng minh 3 điểm thẳng hàng; dùng kỹ thuật **5 điểm đồng viên** suy ra góc vuông $90^\circ$; chứng minh trùng tâm ngoại tiếp.
- **Lab / Trực quan:** `plane-hn2026` — _Bật lớp Trực tâm ẩn và lớp 5 điểm đồng viên $(EH)$ trên hình vẽ chuẩn tọa độ Đề Sở HN 2026 để thấy rõ $E, F, B$ thẳng hàng và $E, M, F, H, A$ cùng nằm trên một đường tròn._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Phát hiện trực tâm ẩn & 3 điểm thẳng hàng)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-16] Tối ưu biến nguyên dương & Ràng buộc bất đẳng thức thực tế (Câu V HN 2025–2026)
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Phân loại 8–10 · **Trọng số:** 0.5 điểm (Câu V Đề chính thức Sở HN 2025 & 2026)
- **Tóm tắt 30s:** Khác với $x \in \mathbb{R}$, biến nguyên $x \in \mathbb{N}^*$ nếu đỉnh parabol rơi vào số lẻ ($7,5$) thì phải kiểm tra **2 số nguyên kề hai bên** ($7$ và $8$) bằng $(x-k)(x-k-1) \ge 0$; bài đơn hàng bắt buộc viết dấu $\ge$.
- **Lab / Trực quan:** `discrete-opt` — _Quan sát 2 điểm nguyên $x = 7$ và $x = 8$ nằm hai bên đỉnh $x = 7,5$ trên đồ thị parabol để thấy chúng đạt cùng độ cao cực đại $36,12$ triệu._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — So sánh cực trị $x \in \mathbb{R}$ và $x \in \mathbb{N}^*$)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-17] Tối ưu hình học thực tế (AM-GM, Hằng đẳng thức) & Cầu nối BĐT Vòng 1 KHTN
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Phân loại 8–10 · **Trọng số:** 0.5 điểm (Câu V Sở HN) & 1.0 điểm (Câu II.2 Vòng 1 KHTN)
- **Tóm tắt 30s:** Không cần đạo hàm: dùng **AM-GM 2 số** khi tổng/tích không đổi, hoặc **xét hiệu tách nhân tử lớp 8** $S - S_0 = \frac{p(x-x_0)^2(x+2x_0)}{x} \ge 0$ sau khi soi điểm rơi bằng Casio `TABLE`.
- **Lab / Trực quan:** `solid-prism-tent` — _Bật đường cao $MH = \frac{\sqrt{36-x^2}}{2}$ trên mô hình chiếc lều lăng trụ để thấy cạnh đáy $x$ bị chặn trong $0 < x < 6$ và cách tối ưu $x^2(36 - x^2)$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Xét hiệu tách nhân tử thay cho AM-GM 3 số)
- **Ví dụ đề thật:** 3 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-1] Bản đồ đề Văn 2018 (Sở HN vs KHTN) & Lọc ngôn ngữ sáo rỗng
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nền tảng · **Trọng số:** Toàn đề 10.0 điểm (Sở HN & Chuyên KHTN)
- **Tóm tắt 30s:** Đề Văn GDPT 2018 dùng 100% ngữ liệu ngoài SGK và chấm 3 năng lực thực chất: Đọc hiểu tín hiệu văn bản, Phân tích chặt ~200 chữ và NLXH có căn cứ — học sinh tự nhiên thắng nhờ viết trực diện, bỏ văn mẫu sáo rỗng.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Cắt bỏ cụm từ sáo rỗng trong 15 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-2] Đọc hiểu Thơ: Nhận diện 5 thể thơ, Vần/Nhịp & Mạch cảm xúc
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nền tảng · **Trọng số:** 4.0 điểm (Phần I Đọc hiểu — Thể loại Thơ)
- **Tóm tắt 30s:** Đọc thơ lạ bằng tín hiệu kỹ thuật: đếm tiếng từng dòng trong 15 giây để chốt 5 thể thơ (0,5đ), sau đó bóc tách 6 lớp Vần – Nhịp – Nhân vật trữ tình – Mạch cảm xúc – Cảm hứng chủ đạo – Biểu tượng 2 tầng.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Nhận diện thể thơ & dấu hiệu trong 15 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-3] Đọc hiểu Truyện: Ngôi kể, Điểm nhìn, Tình huống & Chi tiết đắt giá
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nền tảng · **Trọng số:** 4.0 điểm (Phần I Đọc hiểu — Thể loại Truyện)
- **Tóm tắt 30s:** Đọc truyện không tóm tắt cốt truyện mà bắt đúng 7 tín hiệu tự sự: Ngôi kể (lời người kể chứ không phải lời thoại), Điểm nhìn (toàn tri/hạn tri), Tình huống truyện, Chi tiết đắt giá và 2 lớp tâm lý nhân vật.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Tránh bẫy Ngôi kể trong 15 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-4] Đọc hiểu Kí, Văn bản Nghị luận & Văn bản Thông tin (Đa phương thức)
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nền tảng · **Trọng số:** 4.0 điểm (Phần I Đọc hiểu — 3 thể loại còn lại)
- **Tóm tắt 30s:** Văn bản Thông tin thắng ở trục Nhan đề → Sa-pô → Đề mục → Số liệu/Biểu đồ; Văn bản Nghị luận thắng ở việc phân biệt rõ Luận đề – Luận điểm – Lí lẽ (vì sao?) – Bằng chứng (số liệu/sự kiện thật).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Phân biệt Lí lẽ và Bằng chứng trong 15 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-15] Đọc hiểu & Đoạn NLVH 200 chữ: Kí, Tản văn, Tùy bút ngoài SGK
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nâng cao · **Trọng số:** 3.0 – 5.0 điểm (Đọc hiểu + NLVH Sở HN & KHTN)
- **Tóm tắt 30s:** Kí/Tản văn/Tùy bút là văn xuôi phi hư cấu lấy "cái tôi trữ tình" trực diện làm trục nối; viết đoạn 200 chữ theo khung "Bình 3 nhịp" (Hiện thực xác thực 20% → Chữ nghĩa đa giác quan 50% → Cái tôi & Chất trữ tình 30%).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Khoanh nhanh cái tôi trữ tình trong 20 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-16] Đọc hiểu chuyên sâu: Truyện truyền kì, Trinh thám & VB Thông tin đa phương thức
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nâng cao · **Trọng số:** 3.0 – 4.0 điểm (Phần Đọc hiểu GDPT 2018)
- **Tóm tắt 30s:** Truyền kì luôn chấm đủ 2 vế (Kì ảo = nghệ thuật, Hiện thực = nội dung); Trinh thám bám trục Vụ án → Manh mối → Suy luận nhân–quả; VB Thông tin bám trục Sa-pô + Nguồn tin xác thực + Trực quan hóa phi ngôn ngữ.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Trả lời câu hỏi Yếu tố kì ảo trong 20 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-5] Công thức 3 bước phân tích Biện pháp tu từ & 11+3 BPTT trọng tâm
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nền tảng · **Trọng số:** 1.0 điểm (Câu 3 Đọc hiểu Sở HN & Trắc nghiệm KHTN)
- **Tóm tắt 30s:** Mọi câu phân tích Biện pháp tu từ đều chấm theo 3 hộp điểm độc lập: (1) Gọi tên & trích dẫn nguyên văn (0,25đ) → (2) Tác dụng hình thức gắn đúng bản chất BPTT (0,25đ) → (3) Tác dụng nội dung + thái độ tác giả (0,50đ).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Phân biệt nhanh Ẩn dụ vs Hoán dụ
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-6] Hệ thống Tiếng Việt trọng tâm & 15 câu Trắc nghiệm chuẩn Chuyên KHTN
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nâng cao · **Trọng số:** 1.0 điểm Trắc nghiệm (KHTN) & Câu Nhận biết (Sở HN)
- **Tóm tắt 30s:** Đừng chọn trắc nghiệm Tiếng Việt theo cảm tính; dùng phép thử ngữ pháp: đếm cụm C–V (đơn vs ghép), đặt làm vị ngữ (thành ngữ vs tục ngữ), kiểm tra từ "hãy/đừng/chớ" trước dấu (!) và kiểm tra 2 câu khác nhau cho phép liên kết.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Tránh bẫy dấu (!) trong 10 giây
- **Ví dụ đề thật:** 3 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-17] Ngân hàng Từ khóa & Công thức lắp ghép 2 tầng Câu Vận dụng / Liên hệ (1,0 điểm)
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nền tảng · **Trọng số:** 1.0 điểm (Câu 4–5 Đọc hiểu Sở HN & KHTN)
- **Tóm tắt 30s:** Tuyệt đối không trả lời kiểu hô khẩu hiệu 1 tầng; lắp ghép đúng 3 khớp nối (5–7 dòng): Chốt trực diện & Neo ngữ liệu (0,25đ) → Tầng Nhận thức 2 lí lẽ nhân–quả (0,50đ) → Tầng Hành động cụ thể tuổi 15 (0,25đ).
- **Lab / Trực quan:** `van-2tier-builder` — _Chọn chủ đề (Công nghệ, Gia đình, Tri thức, Môi trường) rồi lắp ghép 3 khớp nối: Chốt & Neo → Tầng Nhận thức → Tầng Hành động để tạo câu trả lời Vận dụng 1,0 điểm chuẩn barem._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Nâng cấp câu trả lời 1 tầng thành 2 tầng
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-7] Bộ khung Mở bài – Kết bài đa năng lắp ghép [...] (Thơ, Truyện & NLXH)
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nền tảng · **Trọng số:** 6.0 điểm (Phần II Viết — Đoạn 200 chữ & Bài NLXH)
- **Tóm tắt 30s:** Không tốn 10 phút "cắn bút" nghĩ câu mở đầu: dùng bộ khung lắp ghép [...] đi thẳng vào giọng điệu/tình huống (NLVH) hoặc nghịch lý thực tế (NLXH), kiểm soát chặt dung lượng Mở/Kết (25–35 chữ cho đoạn, 45–65 chữ cho bài).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Điền 3 ô [...] cho Mở đoạn Thơ trong 20 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-8] Kỹ thuật "Bình 3 nhịp" & 5 lỗi mất điểm Đoạn NLVH 200 chữ
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nâng cao · **Trọng số:** 2.0 điểm (Phần II Câu 1 — Sở HN & KHTN)
- **Tóm tắt 30s:** Muốn nhảy từ đoạn 1,0đ lên 1,75–2,0đ trong 25 phút, ghép 2 công cụ: bố cục Tổng – Phân – Hợp 8–10 câu liền mạch (tuyệt đối không xuống dòng) và kỹ thuật "Bình 3 nhịp" (Trích 5–8 chữ → Gọi tên tín hiệu NT → Giải mã ý nghĩa).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Biến câu kể lể thành câu "Bình 3 nhịp"
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-9] Thực chiến Đoạn NLVH 200 chữ phân tích Thơ ngoài SGK
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nâng cao · **Trọng số:** 2.0 điểm (Phần II Câu 1 — Thơ tự do & Thơ lục bát)
- **Tóm tắt 30s:** Mỗi đoạn mẫu 200 chữ chỉ chọn đúng 4 tín hiệu nghệ thuật đắt nhất (không chép cả dòng thơ dài), giải mã theo "Bình 3 nhịp" và khóa chặt bố cục 8 câu Tổng – Phân – Hợp (~220 chữ).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Viết 1 câu "Bình 3 nhịp" từ 1 cụm từ 4 chữ
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-10] Thực chiến Đoạn NLVH 200 chữ phân tích Truyện ngoài SGK
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nâng cao · **Trọng số:** 2.0 điểm (Phần II Câu 1 — Nhân vật & Tình huống truyện)
- **Tóm tắt 30s:** Đoạn trích truyện dài không được tóm tắt; chỉ chọn đúng 4 chi tiết "đinh" (2 chi tiết ngoại hình/hành động + 2 chi tiết nội tâm/lời nói) để giải mã theo "Bình 3 nhịp" gắn với ngôi kể và điểm nhìn.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chọn 2 chi tiết "đinh" từ 1 đoạn văn dài
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-11] Bài văn NLXH: Dạng 1 (Tư tưởng đạo lý) & Dạng 2 (Vấn đề đời sống – Giải pháp)
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nâng cao · **Trọng số:** 4.0 điểm (40% tổng điểm — Khu vực phân hóa mạnh nhất)
- **Tóm tắt 30s:** Phân biệt đúng Dạng 1 (Tư tưởng đạo lý — trọng tâm Bàn luận 2 tầng) với Dạng 2 (Vấn đề thực tế & Giải pháp — trọng tâm Giải pháp theo công thức [Chủ thể + Hành động + Cơ chế]), kết hợp đoạn Phản đề đặt ranh giới phân biệt.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Nâng cấp Giải pháp chung chung thành Giải pháp 3 thành phần
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-12] Kỹ thuật co giãn NLXH (400 chữ ↔ 1,5–2 trang) & 2 Bài văn mẫu
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Phân loại 8–10 · **Trọng số:** 4.0 điểm (Phần II Câu 2 — Sở HN & Chuyên KHTN)
- **Tóm tắt 30s:** Không kéo dài bài bằng cách lặp ý; giữ nguyên bộ khung 6 đoạn và chỉ bật 3 đòn bẩy: Tầng lập luận (1 → 2 tầng sâu), Dẫn chứng (1 gọn → 2 đối sánh), Phản biện (phản đề ngắn → phản biện biện chứng).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Mở rộng 1 luận điểm từ 1 tầng lên 2 tầng
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-13] Ngân hàng 12 Dẫn chứng thực tế xác thực (2023–2026) theo công thức 3 câu
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nâng cao · **Trọng số:** 0.75 – 1.0 điểm (Bằng chứng trong bài NLXH)
- **Tóm tắt 30s:** Thay dẫn chứng cũ mòn (Edison, Nick Vujicic...) bằng 12 dẫn chứng xác thực giai đoạn 2023–2026 theo đúng công thức 3 câu: Nhân vật/Sự kiện → Việc làm/Số liệu biết nói → Bình luận nối thẳng vào luận điểm.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Nén tiểu sử dài thành đúng 3 câu
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-14] Chiến thuật 120 phút phòng thi Văn, Nháp dàn ý 3 phút & Checklist tránh mất điểm oan
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nền tảng · **Trọng số:** Bảo toàn 1.0 – 1.5 điểm kỹ thuật phòng thi
- **Tóm tắt 30s:** Chia đồng hồ cứng theo 3 trạm khóa: 0–30p xong Phần I (4,0đ) → 30–55p xong Đoạn 200 chữ (2,0đ) → 55–112p viết Bài NLXH (4,0đ) → 112–120p rà soát 6 lỗi mất điểm oan; luôn dành 3 phút nháp trục từ khóa trước khi viết.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Gạch nháp 3 dòng trong 60 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-1] Phép chia có dư, ƯCLN & Định lý Bézout
- **Môn / Chuyên đề:** Số học · **Mức độ:** Nền tảng · **Trọng số:** 1.0 – 1.5 điểm (Câu 2.1 Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Muốn tìm nghiệm nguyên của phân thức $\frac{P(x)}{Q(x)}$, ta nhân thêm đa thức và lấy hiệu để **khử sạch ẩn $x$ trên tử**, ép mẫu $Q(x)$ thành ước của một hằng số nhỏ!
- **Lab / Trực quan:** `euclid-bezout` — _Trượt $a$ và $b$ trên thanh chia khối Euclid để thấy số dư $r$ luôn nhỏ hơn $b$ và cách thuật toán tìm ra cặp số Bézout $(x, y)$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Khử ẩn để tìm ước)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-2] Đồng dư thức & Mẹo chia hết cho hợp số (30, 60)
- **Môn / Chuyên đề:** Số học · **Mức độ:** Nền tảng · **Trọng số:** 1.0 – 1.5 điểm (Câu 2.1 Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Đồng dư $a \equiv b \pmod m$ nghĩa là $a - b$ chia hết cho $m$ (dư giống nhau khi chia $m$); muốn chứng minh chia hết cho hợp số $60$, tách thành $3 \cdot 4 \cdot 5$ **đôi một nguyên tố cùng nhau**.
- **Lab / Trực quan:** `modulo-clock` — _Chọn mô-đun $m = 5$ hoặc $m = 7$ trên đồng hồ đồng dư rồi kéo thanh $a$ để thấy mọi số rơi vào cùng một vạch kim đều cộng/trừ/nhân giống hệt nhau._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Dùng số dư âm để nâng lũy thừa)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-3] Số dư của số chính phương & Bài toán giai thừa
- **Môn / Chuyên đề:** Số học · **Mức độ:** Nền tảng · **Trọng số:** 1.0 – 1.5 điểm (Câu 2.1 Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Số chính phương chia $3, 4$ chỉ dư $0, 1$; chia $8$ chỉ dư $0, 1, 4$. Nếu $p \mid n^2$ ($p$ nguyên tố) thì $p^2 \mid n^2$; gặp $n!$ lớn hơn mốc thì dùng $\pmod{25}$ hoặc $\pmod{9}$ khóa cứng!
- **Lab / Trực quan:** `quadratic-residues` — _Chọn $m = 8$ trên bảng số dư chính phương để thấy $x^2 + y^2 \pmod 8$ chỉ nhận tối đa $\{0, 1, 2, 4, 5\}$, hoàn toàn loại trừ được $3, 6, 7$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Chứng minh vô nghiệm bằng mod 4)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-4] Nguyên lý Kẹp số chính phương
- **Môn / Chuyên đề:** Số học · **Mức độ:** Nâng cao · **Trọng số:** 1.0 – 1.5 điểm (Câu 2.1 Vòng 2 KHTN)
- **Tóm tắt 30s:** Kẹp số chính phương $B$ vào giữa hai bình phương liên tiếp $A^2 < B < (A+1)^2$ để suy ra vô nghiệm, hoặc giữa $A^2 < B < (A+2)^2$ để ép cứng $B = (A+1)^2$!
- **Lab / Trực quan:** `square-squeeze` — _Trượt $B$ giữa $A^2$ và $(A+2)^2$ trên trục số kẹp chính phương để thấy chỉ có duy nhất một vạch chính phương $(A+1)^2$ lọt vào giữa._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Chứng minh $n^2 + n + 1$ không là số chính phương)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-5] Phương pháp Biệt thức Δ & Hiệu hai bình phương
- **Môn / Chuyên đề:** Số học · **Mức độ:** Nâng cao · **Trọng số:** 1.0 – 1.5 điểm (Câu 2.1 Vòng 2 KHTN)
- **Tóm tắt 30s:** Coi PT bậc 2 theo 1 ẩn rồi ép $\Delta$ là **số chính phương** ($\Delta = k^2$), hoặc nhân $4$ để biến về **hiệu hai bình phương** $A^2 - B^2 = C$ rồi xét ước cùng tính chẵn lẻ.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Hiệu hai bình phương)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-6] Định lý Fermat nhỏ, Euler & Ước nguyên tố 4k+3
- **Môn / Chuyên đề:** Số học · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 điểm (Câu phân loại Vòng 2)
- **Tóm tắt 30s:** Fermat nhỏ $a^{p-1} \equiv 1 \pmod p$ ($p \nmid a$); ước nguyên tố dạng $4k+3$ không bao giờ chia hết $a^2+b^2$ trừ khi cùng chia hết $a$ và $b$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Dùng Fermat nhỏ hạ số mũ lớn)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-7] Bổ đề nâng số mũ (LTE) & Đếm bậc v₂
- **Môn / Chuyên đề:** Số học · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 – 2.0 điểm (Câu phân loại Vòng 2)
- **Tóm tắt 30s:** $v_p(N)$ là số mũ của $p$ trong phân tích thừa số nguyên tố của $N$; luôn kiểm tra điều kiện $p \mid (x-y)$ và $p \nmid x, y$ trước khi dùng LTE; trong phòng thi nên viết thẳng khai triển $(7+1)(\dots)$ cho $p=2, n$ lẻ.
- **Lab / Trực quan:** `lte-vp` — _Trượt số mũ lẻ $y$ trên mô hình $v_2(7^y + 1)$ để thấy dù $y$ tăng tới đâu thì bậc của $2$ vẫn luôn bị khóa cứng ở $3$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Tính tay $v_2(24)$ và $v_3(5^9 - 2^9)$)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-8] Phương trình phân thức đối xứng & Bước nhảy Viète
- **Môn / Chuyên đề:** Số học · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 điểm (Câu 2a Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Gặp $y + \frac{1}{y} = \frac{A^2+B^2}{AB}$ thì tách thành $\frac{A}{B} + \frac{B}{A}$ để rẽ 2 nhánh; gặp $\frac{a^2+b^2+c}{ab+d}=k$ thì dùng **Bước nhảy Viète** tạo nghiệm nhỏ hơn từ $a_2 = kb - a_1$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Trực giác Bước nhảy Viète với số cụ thể)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-9a] Cấp số nguyên ord_p(a) & Ứng dụng giải PT nghiệm nguyên mũ
- **Môn / Chuyên đề:** Số học · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 – 2.0 điểm (Câu phân loại Vòng 2 KHTN)
- **Tóm tắt 30s:** $\operatorname{ord}_p(a)$ là **chu kỳ ngắn nhất** để $a^d$ quay về $1 \pmod p$; mọi số mũ $n$ khác muốn $a^n \equiv 1 \pmod p$ bắt buộc phải chia hết cho $d$, và luôn có $d \mid (p - 1)$.
- **Lab / Trực quan:** `ord-cycle-wheel` — _Xoay vòng lặp lũy thừa $a^k \pmod p$ trên bánh xe chu kỳ để quan sát thời điểm đầu tiên số dư quay về $1$ — đó chính là cấp $\operatorname{ord}_p(a)$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Tính tay chu kỳ và tìm $\operatorname{ord}_7(2)$)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-9b] Định lý Thặng dư Trung Hoa (CRT) sơ cấp & Lùi vô hạn Fermat
- **Môn / Chuyên đề:** Số học · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 – 2.0 điểm (Câu phân loại Vòng 2 KHTN)
- **Tóm tắt 30s:** **CRT** giải hệ đồng dư khi các mô-đun **đôi một nguyên tố cùng nhau** (như bài toán đếm quân Hàn Tín); **Lùi vô hạn** chọn nghiệm nguyên dương có tổng nhỏ nhất rồi tạo ra bộ nghiệm nhỏ hơn để gây mâu thuẫn!
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Bài toán đếm quân Hàn Tín số nhỏ)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-1] Phương trình vô tỉ đặt 2 ẩn phụ (√A, √B, √AB)
- **Môn / Chuyên đề:** Đại số PT & HPT · **Mức độ:** Nền tảng · **Trọng số:** 1.5 – 2.0 điểm (Câu 1a Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Khi phương trình chứa 2 căn thức có tổng hoặc hiệu bên trong đơn giản, đặt $a = \sqrt{A},\; b = \sqrt{B} \ge 0$ để biến phương trình vô tỉ thành hệ hoặc phương trình đa thức bậc 2–3 theo $a, b$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Đặt 2 ẩn phụ cơ bản
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-2] Hệ phương trình gom cụm & Hằng đẳng thức bậc 3
- **Môn / Chuyên đề:** Đại số PT & HPT · **Mức độ:** Nền tảng · **Trọng số:** 1.5 – 2.0 điểm (Câu 1b Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Nhận diện cấu trúc $(a+b)^3 = a^3 + b^3 + 3ab(a+b)$ hoặc $(a+1)(b+1)$ để rút gọn toàn bộ hệ phương trình bậc cao về một phương trình ẩn phụ duy nhất.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Gom cụm lập phương một tổng
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-9] Phương trình vô tỉ nhân liên hợp & khóa phần trong ngoặc
- **Môn / Chuyên đề:** Đại số PT & HPT · **Mức độ:** Nâng cao · **Trọng số:** 1.5 – 2.0 điểm (Câu 1.1 Vòng 1 & Vòng 2 KHTN)
- **Tóm tắt 30s:** Dò nghiệm $x_0$ trong 30 giây, trừ đúng $\sqrt{A(x_0)}$ (nếu nghiệm hữu tỉ) hoặc biểu thức bậc nhất $ax+b$ (nếu nghiệm vô tỉ) rồi nhân liên hợp để kéo nhân tử chung $(x - x_0)$ hoặc $(x^2+px+q)$ ra ngoài và khóa chặt phần còn lại $> 0$.
- **Lab / Trực quan:** `conjugate-balancer` — _Dùng thanh trượt thử nhanh $x_0$ làm triệt tiêu hai vế rồi quan sát biểu thức liên hợp và phần trong ngoặc đổi dấu như thế nào._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Nhân liên hợp khi nhẩm được $x_0 = 0$
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-10] Giải PT & HPT bằng đánh giá Bất đẳng thức hai vế
- **Môn / Chuyên đề:** Đại số PT & HPT · **Mức độ:** Nâng cao · **Trọng số:** 1.5 – 2.0 điểm (Câu 1 Vòng 1 & Vòng 2 KHTN)
- **Tóm tắt 30s:** Kẹp một vế $\le c$ và vế còn lại $\ge c$ bằng AM-GM hoặc Bunyakovsky (Cauchy-Schwarz). Phương trình chỉ có nghiệm khi cả hai vế cùng đạt dấu bằng tại cùng một giá trị $x$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Kẹp qua hằng số $c = 2$
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-11] Hệ PT đẳng cấp, đối xứng loại I–II & Kỹ thuật Đồng bậc hóa
- **Môn / Chuyên đề:** Đại số PT & HPT · **Mức độ:** Nâng cao · **Trọng số:** 1.5 – 2.0 điểm (Câu 1.2 Vòng 1 & Vòng 2 KHTN)
- **Tóm tắt 30s:** Khi hệ lệch bậc chẵn–lẻ (PT bậc 2 bằng hằng số $c \neq 0$, PT còn lại có bậc 3 và bậc 1), lấy hằng số từ PT bậc 2 thế vào phần bậc 1 để đồng bậc thành bậc 3, xét $y = 0$ rồi chia cho $y^3$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Đồng bậc hóa siêu gọn
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-4] Hệ PT ẩn cấu trúc & Chứng minh nhân tử vô nghiệm
- **Môn / Chuyên đề:** Đại số PT & HPT · **Mức độ:** Nâng cao · **Trọng số:** 1.5 – 2.0 điểm (Câu I.2 Vòng 2 KHTN)
- **Tóm tắt 30s:** Khi gặp hệ không đối xứng hoặc hệ hoán vị vòng quanh có dạng $f(x) = f(y)$, tuyệt đối KHÔNG dùng đạo hàm — hãy tách nhân tử $(x - y)$ rồi chứng minh phần ngoặc còn lại luôn dương bằng tổng các bình phương hoặc 2 tam thức $\Delta < 0$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Tách bình phương thay thế đạo hàm
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-12] Đa thức hệ số nguyên & Phương trình nghiệm nguyên chứa đa thức
- **Môn / Chuyên đề:** Đại số PT & HPT · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 – 2.0 điểm (Câu phân loại Vòng 2 KHTN)
- **Tóm tắt 30s:** Hai vũ khí tối thượng của đa thức hệ số nguyên $\mathbb{Z}[x]$: (1) $(a - b) \mid (P(a) - P(b))$ giúp chặn ước khi không biết bậc; (2) Định lý Bézout giúp tách $(x - a_i)$ ra ngoài khi biết các điểm trùng.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Tại sao $a - b \mid P(a) - P(b)$?
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-3] BĐT AM-GM (Cô-si) & Cauchy-Schwarz (Dạng Engel)
- **Môn / Chuyên đề:** Bất đẳng thức · **Mức độ:** Nền tảng · **Trọng số:** 1.0 – 1.5 điểm (Câu 2.2 Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** AM-GM chuyển đổi giữa tổng và tích ($a + b \ge 2\sqrt{ab}$), còn Cauchy-Schwarz dạng Engel gộp tổng các phân số có tử là bình phương thành một phân số duy nhất $\sum \frac{x_i^2}{a_i} \ge \frac{(\sum x_i)^2}{\sum a_i}$.
- **Lab / Trực quan:** `amgm-rectangle` — _Kéo thanh trượt đổi cạnh $a$ của hình chữ nhật có chu vi $20$ để quan sát diện tích $a(10-a)$ đạt cực đại đúng lúc hình chữ nhật trở thành hình vuông $a = b = 5$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Gộp phân số bằng dạng Engel
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-5] Kỹ thuật AM-GM ngược dấu
- **Môn / Chuyên đề:** Bất đẳng thức · **Mức độ:** Nâng cao · **Trọng số:** 1.0 – 1.5 điểm (Câu 2.2 Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Mẫu số đứng dưới làm bất đẳng thức đổi chiều $\implies$ tách phân thức thành $A - \frac{\text{dương}}{\text{mẫu}}$ để biến dấu cộng thành dấu trừ, rồi đánh giá mẫu tăng lên bằng AM-GM.
- **Lab / Trực quan:** `reverse-amgm` — _Thay đổi giá trị $a, b$ để quan sát vì sao đánh giá thẳng mẫu $a^2+b^2 \ge 2ab$ làm ngược chiều $\le$, còn tách thành $a - \frac{ab^2}{a^2+b^2}$ lại xoay đúng chiều $\ge$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Tách $\frac{x}{x+y} = 1 - \frac{y}{x+y}$
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-6] BĐT Hölder & AM-GM cân bằng trọng số tại điểm rơi
- **Môn / Chuyên đề:** Bất đẳng thức · **Mức độ:** Nâng cao · **Trọng số:** 1.0 – 1.5 điểm (Câu 2.2 Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Khi biểu thức chứa tích nhiều nhân tử lệch bậc tại điểm rơi $a = k$, nhân thêm hằng số và lặp lại số lần thích hợp sao cho tại $a = k$ mọi số hạng đều bằng nhau và khi cộng lại biến $a$ tự triệt tiêu thành hằng số.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chọn hệ số tại điểm rơi $a = 4$
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-13] Bất đẳng thức đổi biến chuẩn hóa & Dấu bằng tại biên
- **Môn / Chuyên đề:** Bất đẳng thức · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 – 2.0 điểm (Câu 4 Vòng 1 & Vòng 2 KHTN)
- **Tóm tắt 30s:** Khi có $abc = 1$, đặt $a = \frac{x}{y},\; b = \frac{y}{z},\; c = \frac{z}{x}$ để biến giả thiết tích thành biểu thức đồng bậc tự do; khi đề cho $a, b, c \ge 0$ và giá trị tại biên $(0; u; u)$ tốt hơn tại tâm $(t; t; t)$, hãy sắp thứ tự $0 \le a \le b \le c$ và dồn $a$ về $0$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Tại sao $abc = 1$ lại đặt $a = \frac{x}{y}, b = \frac{y}{z}, c = \frac{z}{x}$?
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-7] Khai triển Abel & Bất đẳng thức Schur
- **Môn / Chuyên đề:** Bất đẳng thức · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.0 – 1.5 điểm (Câu 4 Vòng 2 KHTN)
- **Tóm tắt 30s:** Khai triển Abel gom tổng $\sum a_k b_k$ theo hiệu $(b_k - b_{k+1})$ để tận dụng giả thiết chặn tổng cộng dồn $S_k$; còn BĐT Schur bậc 3 xử lý các biểu thức đối xứng chứa $abc$ ở chiều ngược AM-GM.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Gom nhóm Abel cho 3 số & Chứng minh Schur 4 dòng
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-8a] Kỹ thuật Hạ bậc đa thức (UCT / Tiếp tuyến sơ cấp)
- **Môn / Chuyên đề:** Bất đẳng thức · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.0 – 1.5 điểm (Câu 4 Vòng 2 KHTN)
- **Tóm tắt 30s:** Khi gặp tổng các biểu thức 1 biến tách rời $\sum f(x_i)$ với bậc quá cao hoặc phân thức phức tạp, hạ bậc bằng bất đẳng thức tiếp xúc $f(x) \ge k x^m + n$ sao cho hiệu $f(x) - (kx^m+n)$ chứa nhân tử bình phương $(x - x_0)^2$.
- **Lab / Trực quan:** `uct-tangent` — _Quan sát đồ thị tiếp xúc tại điểm rơi $(1; 3)$: đường xanh $2x^4 + 1$ nằm hẳn dưới đường cam $x^{14} - x^6 + 3$ và chạm khít tại $x = 1$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Hạ bậc $x^3 + 2 \ge 3x$ tại $x_0 = 1$
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-8b] Cauchy-Schwarz 2 tầng & Kỹ thuật Dồn biến cơ bản
- **Môn / Chuyên đề:** Bất đẳng thức · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.0 – 1.5 điểm (Câu 4 Vòng 2 KHTN)
- **Tóm tắt 30s:** Dùng Cauchy-Schwarz tầng 1 để biến tổng bậc cao trên tử thành bình phương $(A)^2$ đồng bậc, dùng Engel tầng 2 để gộp $3$ phân số thành $1$ phân số, rồi dồn biến về $1$ biến $t$ hoặc $2$ biến bằng nhau $f(a,b,c) \ge f(a,t,t)$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Dồn biến 3 biến về $f(a, t, t)$
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-1] Trực tâm H, 6 tứ giác nội tiếp & Đường kính AA'
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Nền tảng · **Trọng số:** 1.5 – 2.0 điểm (Câu 3a–3b Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Khi có trực tâm $H$, lập tức khai thác $6$ tứ giác nội tiếp cơ bản ($AEHF, BCEF\dots$) để chuyển góc và kẻ đường kính $AA'$ tạo hình bình hành $BHCA'$ để nối $H$ với trung điểm $M_a$ của $BC$.
- **Lab / Trực quan:** `hh-1` — _Bật/tắt lớp Đường kính $AA'$ và Đối xứng của $H$ để thấy hình bình hành $BHCA'$ và $H, M_a, A'$ thẳng hàng._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Kẻ đường kính $AA'$ tạo hình bình hành $BHCA'$
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-2] Đường tròn 9 điểm Euler & Đường thẳng Euler
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Nền tảng · **Trọng số:** 1.5 – 2.0 điểm (Câu 3a–3b Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Đường tròn 9 điểm có tâm $N_9$ là trung điểm $OH$, bán kính $\frac{R}{2}$, đi qua $3$ chân đường cao, $3$ trung điểm cạnh và $3$ trung điểm $HA, HB, HC$; đồng thời $O, G, N_9, H$ thẳng hàng với $HG = 2GO$.
- **Lab / Trực quan:** `hh-1` — _Bật lớp Đường tròn 9 điểm Euler ($N_9$) và Đường thẳng Euler để thấy 9 điểm đặc biệt cùng nằm trên $(N_9; R/2)$ và $O, G, N_9, H$ thẳng hàng._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chứng minh $O, G, H$ thẳng hàng và $HG = 2GO$
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-3] Phương tích Tiếp tuyến – Cát tuyến & Tứ giác MCOD
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Nâng cao · **Trọng số:** 1.5 – 2.0 điểm (Câu 3a–3b Vòng 2 KHTN)
- **Tóm tắt 30s:** Từ tiếp tuyến $SA, SB$ ($M = SO \cap AB$) và cát tuyến $SCD$, luôn có bộ ba tích bằng nhau $SA^2 = SM \cdot SO = SC \cdot SD$, kéo theo $\triangle SMC \sim \triangle SDO$ và tứ giác $MCOD$ nội tiếp.
- **Lab / Trực quan:** `hh-2` — _Kéo điểm $S$ hoặc xoay cát tuyến $SCD$ để quan sát tích $SC \cdot SD = SM \cdot SO = SA^2$ và $4$ điểm $M, C, O, D$ luôn đồng viên._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chứng minh $MCOD$ nội tiếp trong 4 dòng
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-4] Hàng điểm điều hòa & Đường đối cực sơ cấp
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Nâng cao · **Trọng số:** 1.5 – 2.0 điểm (Câu 3b–3c Vòng 2 KHTN)
- **Tóm tắt 30s:** Khi thấy hai tiếp tuyến tại $C, D$ cắt nhau tại $K$, chứng minh $K \in AB$ bằng cách hạ $KH \perp SO$ và dùng $OH \cdot OS = ON \cdot OK = R^2 = OM \cdot OS$; còn hàng điểm điều hòa $(S,I;C,D)=-1$ chứng minh qua phân giác trong/ngoài tại $M$.
- **Lab / Trực quan:** `hh-2` — _Xoay cát tuyến $SCD$ và quan sát giao điểm $K$ của hai tiếp tuyến tại $C, D$ luôn trượt đúng trên đường thẳng $AB$, còn $(S, I; C, D)$ giữ tỉ lệ điều hòa._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Tính chất phân giác tạo hàng điểm điều hòa
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-5] Đường tròn Nội tiếp (I) & Bổ đề góc vuông EF
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Nâng cao · **Trọng số:** 1.5 – 2.0 điểm (Câu 3a–3b Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Khai thác hai tiếp tuyến bằng nhau từ mỗi đỉnh ($AE=AF=p-a$), góc tại tâm nội tiếp $\widehat{BIC} = 90^\circ + \frac{\widehat{A}}{2}$ và bổ đề góc vuông khi nối $BI, CI$ cắt $EF$.
- **Lab / Trực quan:** `hh-3` — _Kéo đỉnh $A$ để quan sát $I$ luôn là giao của $3$ đường phân giác và $\widehat{BMC} = \widehat{BNC} = 90^\circ$ không đổi._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Tính góc $\widehat{BIC}$ khi $\widehat{A} = 90^\circ$
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-6] Đường tròn Bàng tiếp (Iₐ), Định lý Đinh ba & Hệ thức Euler
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Nâng cao · **Trọng số:** 1.5 – 2.0 điểm (Câu 3b–3c Vòng 2 KHTN)
- **Tóm tắt 30s:** Điểm chính giữa $L$ của cung $BC$ không chứa $A$ là tâm đường tròn đi qua $4$ điểm $B, I, C, I_a$ ($LB = LC = LI = LI_a$); còn khi một đường tròn tiếp xúc $AB, AC$ và một đoạn $EF$, nó chính là đường tròn bàng tiếp góc $A$ của $\triangle AEF$.
- **Lab / Trực quan:** `hh-3` — _Quan sát mô hình đường tròn nội tiếp $(I)$ và đường tròn bàng tiếp $(I_a)$ cùng đối xứng qua điểm chính giữa cung $BC$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chứng minh Định lý Đinh ba $LB = LC = LI = LI_a$
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-10] Mô hình Hai đường tròn cắt nhau, tiếp xúc & Trục đẳng phương sơ cấp
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Nâng cao · **Trọng số:** 2.0 – 3.0 điểm (Câu Hình học Vòng 1 & Vòng 2 KHTN)
- **Tóm tắt 30s:** Hai đường tròn $(O), (O_1)$ cắt nhau tại $A, B$ có $OO_1 \perp AB$ tại trung điểm $M$ và dây chung $AB$ là cầu nối truyền góc; còn trục đẳng phương / $3$ dây chung đồng quy luôn chứng minh bằng định lý Pythagore $KO_1^2 - KO_2^2 = R_1^2 - R_2^2$.
- **Lab / Trực quan:** `hh-7-radical-axis` — _Di chuyển hai tâm $O, O_1$ và điểm $P$ để thấy dây chung $AB$ luôn vuông góc với $OO_1$ và truyền góc giúp $\triangle OBP \sim \triangle O_1BC$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chứng minh $KO_1^2 - KO_2^2 = R_1^2 - R_2^2$ bằng Pythagore
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-9] Định lý Menelaus, Định lý Ceva & Kỹ thuật tỉ số diện tích
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Phân loại 8–10 · **Trọng số:** 2.5 – 3.0 điểm (Câu III Vòng 1 & Vòng 2 KHTN)
- **Tóm tắt 30s:** Quy tỉ số đoạn thẳng về tích bằng $1$ (Menelaus / Ceva) hoặc quy về tỉ số diện tích các tam giác chung đáy / chung chiều cao; luôn chứng minh lại Menelaus, Ceva bằng đường song song (Thales) hoặc diện tích trước khi dùng.
- **Lab / Trực quan:** `hh-6-menelaus-ceva` — _Kéo điểm $P$ trên cung $QR$ để quan sát trực tâm $H, K$, hình bình hành $OHGK$ và hai đường $AX, PD$ luôn song song._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chứng minh Menelaus thuận trong 4 dòng
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-7] Điểm Miquel, Phép vị tự quay & Đường thẳng Simson
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 điểm (Câu 3c Vòng 2 KHTN)
- **Tóm tắt 30s:** Điểm Miquel $M$ là giao điểm của hai đường tròn $(PAD)$ và $(PBC)$, đóng vai trò tâm vị tự quay biến cặp cạnh đối này thành cặp cạnh đối kia ($\triangle MAB \sim \triangle MDC$); còn $3$ hình chiếu vuông góc từ $M \in (O)$ lên $3$ cạnh $\triangle ABC$ luôn thẳng hàng (đường thẳng Simson).
- **Lab / Trực quan:** `hh-4` — _Kéo điểm $P$ hoặc các đỉnh tứ giác để quan sát tâm vị tự quay $M$ (điểm Miquel) và cặp tam giác đồng dạng $\triangle MAB \sim \triangle MDC$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chứng minh Đường thẳng Simson trong 4 dòng
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-11a] Đường đối trung (Symmedian) & Cặp đường đẳng giác
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Phân loại 8–10 · **Trọng số:** 2.0 – 2.5 điểm (Câu 3 Vòng 1 & Vòng 2 KHTN)
- **Tóm tắt 30s:** Hai tia đẳng giác trong $\widehat{BAC}$ giống như tia tới – tia phản xạ qua gương phẳng là tia phân giác $At$; đường đối trung (đẳng giác với trung tuyến $AM$) luôn đi qua giao điểm $T$ của hai tiếp tuyến tại $B, C$ của $(O)$ và chia $BC$ theo tỉ số $\frac{DB}{DC} = \frac{AB^2}{AC^2}$.
- **Lab / Trực quan:** `hh-8-symmedian` — _Kéo đỉnh $A$ để quan sát cặp tia đẳng giác đối xứng qua tia phân giác góc $A$, phép đối xứng qua $EF$ ($AE=AF$) và đường thẳng $A, K, T$ thẳng hàng._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chứng minh $AH$ và $AO$ là cặp tia đẳng giác
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-11b] Định lý & Bất đẳng thức Ptolemy (Ứng dụng Câu 3b–3c)
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 – 2.0 điểm (Câu 3b–3c Vòng 2 KHTN)
- **Tóm tắt 30s:** Với mọi tứ giác lồi $ABCD$, tổng hai tích cạnh đối luôn $\ge$ tích hai đường chéo ($AB \cdot CD + AD \cdot BC \ge AC \cdot BD$), và dấu bằng xảy ra khi và chỉ khi $ABCD$ nội tiếp.
- **Lab / Trực quan:** `hh-8-symmedian` — _Quan sát mô hình hình học và kiểm nghiệm mối liên hệ tích các cạnh đối với tích hai đường chéo của tứ giác nội tiếp._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Hình chữ nhật — Ptolemy biến thành Pythagore
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-8] Điểm cố định, Đối xứng & Cực trị Hình học
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.0 – 1.5 điểm (Câu 3c Vòng 2 KHTN)
- **Tóm tắt 30s:** Để tìm điểm cố định khi $A$ chạy trên $(O)$, thử $A$ tại $2$ vị trí đặc biệt rồi chứng minh bằng tỉ số không đổi / trục đẳng phương / cộng góc; còn với bài đối xứng qua phân giác, lấy đối xứng trục qua $AD$ kết hợp đối xứng tâm qua trung điểm $A$ của $QR$.
- **Lab / Trực quan:** `hh-5` — _Kéo điểm $A$ di chuyển trên cung lớn $BC$ của $(O)$ để quan sát đường tròn $(AHM)$ luôn cắt $(O)$ tại $K$ và $KM$ đi qua điểm cố định._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Dùng đối xứng trục tìm đường đi ngắn nhất
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [th-1] Nguyên lý Dirichlet & Tam giác hóa đa giác
- **Môn / Chuyên đề:** Tổ hợp · **Mức độ:** Nền tảng · **Trọng số:** 1.0 điểm (Câu IV Vòng 1 KHTN)
- **Tóm tắt 30s:** Nếu xếp $n$ đối tượng vào $k$ chuồng thì có ít nhất $1$ chuồng chứa $\ge \lceil n/k \rceil$ đối tượng (hoặc tổng $S$ gồm $n$ số thì có số $\le S/n$); khi chia đa giác $k$ đỉnh có $n$ điểm trong thành các tam giác rời nhau, hãy đếm tổng góc theo $2$ cách.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chọn $5$ số nguyên bất kỳ
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [th-2] Bất biến chẵn lẻ & Tô màu bàn cờ
- **Môn / Chuyên đề:** Tổ hợp · **Mức độ:** Nền tảng · **Trọng số:** 1.0 điểm (Câu IV Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Khi lặp lại một thao tác biến đổi bảng số hoặc lát gạch, hãy tìm đại lượng bất biến (chẵn lẻ, đồng dư, tổng trọng số các ô tô màu) để chứng minh "không thể" — nhưng luôn kiểm tra xem có chia khít bảng để dựng được hay không trước khi phản chứng.
- **Lab / Trực quan:** `comb-chessboard` — _Thử tô màu bàn cờ xen kẽ đen–trắng hoặc gán trọng số $\{1, -1, 0\}$ để quan sát tổng trọng số mỗi quân phủ không đổi sau từng bước._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): 5 công tắc đèn (Bất biến chẵn lẻ)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [th-3] Nguyên lý Cực hạn trên bảng ô vuông n × n
- **Môn / Chuyên đề:** Tổ hợp · **Mức độ:** Nâng cao · **Trọng số:** 1.0 điểm (Câu IV Vòng 2 KHTN)
- **Tóm tắt 30s:** Khi điền $1, 2, \dots, n^2$ vào bảng $n \times n$, giả sử phản chứng mọi cặp ô kề nhau chênh lệch $\le n - 1$, rồi chọn $k$ nhỏ nhất để $S_k = \{1..k\}$ lần đầu phủ kín $1$ hàng (hoặc $1$ cột) — $n - 1$ cột còn lại sẽ ép ra mâu thuẫn Dirichlet.
- **Lab / Trực quan:** `comb-chessboard` — _Trên bảng $n \times n$, đánh dấu lần lượt $S_k = \{1, 2, \dots, k\}$ và dừng ngay tại $k$ nhỏ nhất lần đầu phủ kín $1$ hàng hoặc $1$ cột để thấy $n - 1$ cặp ô kề nhau nhảy bậc._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Bảng $3 \times 3$ điền số $1..9$
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [th-4] Đếm bằng hai cách & Chia miền bằng đường thẳng
- **Môn / Chuyên đề:** Tổ hợp · **Mức độ:** Nâng cao · **Trọng số:** 1.0 điểm (Câu IV Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Đếm một tập hợp cặp $(x, y)$ theo 2 cách (theo hàng và theo cột) rồi so sánh cận trên với $\binom{n}{2}$; với bài toán tìm số đường thẳng ít nhất tách các điểm trên đường tròn, luôn chặn dưới bằng số cung đổi màu chia $2$ và chỉ ra cách vẽ cụ thể.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Bắt tay 2 chiều ($\sum \deg = 2|E|$)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [th-7] Đơn biến (Monovariant) & Chiến thuật Trò chơi hai người
- **Môn / Chuyên đề:** Tổ hợp · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 – 2.0 điểm (Câu IV Vòng 1 & Câu cuối Vòng 2 KHTN)
- **Tóm tắt 30s:** Đơn biến là đại lượng thay đổi MỘT CHIỀU NGHIÊM NGẶT trên tập hữu hạn trạng thái khiến quá trình bắt buộc dừng lại; còn trong trò chơi hai người, hãy dùng chiến thuật đối xứng tâm/trục hoặc ghép cặp để luôn có nước đáp trả hợp lệ cho mọi nước đi của đối thủ.
- **Lab / Trực quan:** `comb-monovariant-game` — _Đặt đồng xu đầu tiên vào tâm $O$, sau đó chọn vị trí $M$ bất kỳ cho người chơi thứ hai để kiểm nghiệm nước đáp trả đối xứng $M'$ luôn hợp lệ ($MM' \ge 2r$)._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Trò chơi bốc sỏi $10$ viên
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [th-5] Mô hình hóa Đồ thị & Định lý Ramsey R(3,3) = 6
- **Môn / Chuyên đề:** Tổ hợp · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.0 điểm (Câu IV Vòng 2 KHTN)
- **Tóm tắt 30s:** Biến bài toán quan hệ giữa các cặp phần tử thành đồ thị tô $2$ màu Đỏ/Xanh; luôn có tam giác đơn sắc từ $6$ đỉnh ($R(3,3)=6$), và nếu không có tam giác đơn sắc với $5$ đỉnh thì mỗi đỉnh có đúng $2$ Đỏ, $2$ Xanh tạo thành chu trình $C_5$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Bài toán $6$ người bạn ($R(3,3)=6$)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [th-6] Cực trị Tổ hợp phân hoạch lớp đồng dư
- **Môn / Chuyên đề:** Tổ hợp · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.0 điểm (Câu 5 Vòng 2 KHTN)
- **Tóm tắt 30s:** Khi đếm bộ $3$ phần tử liên tiếp có ràng buộc thứ tự $i < j < k$, hãy tạm bỏ ràng buộc thứ tự để chặn trên bằng $\sum c_v c_{v+1} c_{v+2} \le S_0 S_1 S_2 \le (N/3)^3$, sau đó xếp dãy dấu bằng sao cho thứ tự $i < j < k$ tự động đúng.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Thử với dãy ngắn $N = 6$ phần tử
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [th-8] Hình học Tổ hợp (Bao lồi, Phủ hình, Cắt ghép & Điểm lưới)
- **Môn / Chuyên đề:** Tổ hợp · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 – 2.0 điểm (Câu IV Vòng 1 & Câu cuối Vòng 2 KHTN)
- **Tóm tắt 30s:** Bao lồi $\mathcal{H}$ (như sợi dây chun bọc quanh các cây đinh) giúp tách riêng điểm/cạnh ngoài cùng bằng đường thẳng dịch một khoảng an toàn $\frac{d_{\min}}{2} > 0$; còn bài toán phủ hình hay điểm lưới dùng chia lưới hình vuông nhỏ + Dirichlet.
- **Lab / Trực quan:** `comb-convex-hull` — _Kéo các điểm đỏ và xanh trên mặt phẳng để quan sát bao lồi $\mathcal{H}$ tự động bọc quanh tập điểm và đường thẳng dịch khoảng $\frac{d_{\min}}{2}$ tách điểm biên._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Kéo dây chun Bao lồi tách $2$ đỏ và $3$ xanh
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [tl-1] Chiến thuật phòng thi 120 phút, Trạm khóa điểm 8,5–9,5 & Checklist 12 lỗi mất điểm oan
- **Môn / Chuyên đề:** Chiến thuật & Casio · **Mức độ:** Nền tảng · **Trọng số:** Bảo toàn 8.5 – 9.5+ điểm toàn bài thi Toán Sở HN
- **Tóm tắt 30s:** Chia 120 phút thành 2 vòng ngăn bởi Trạm khóa điểm phút 78–85 (soát chặt 8,5 điểm nền từ Câu I đến IV.2b rồi mới chiến Câu V & IV.2c); với Chuyên KHTN (120p Vòng 1 / 150p Vòng 2), ưu tiên khóa 5,5–6,0đ từ Câu 1, 2a, 3a trước khi dồn lực câu phân loại.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): 3 phút đọc đề không cầm bút bắt bẫy
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [tl-2] Cẩm nang Bấm máy tính Casio thực chiến (fx-580VN X & fx-880BTG)
- **Môn / Chuyên đề:** Chiến thuật & Casio · **Mức độ:** Nền tảng · **Trọng số:** Kiểm chứng tức thì Câu II, Câu III & Soi điểm rơi Câu V
- **Tóm tắt 30s:** Dùng Casio làm "giám khảo chấm nháp": CALC tại $x = 2,345$ bắt lỗi rút gọn căn trong 10 giây; TABLE chỉ $f(x)$ (45 hàng trên 880BTG) soi điểm rơi Câu V và nghiệm nguyên; SOLVE dò nghiệm vô tỉ để nhân liên hợp.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Bắt lỗi sai dấu rút gọn căn trong 10 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

---
## undefined

### [so-1] Thống kê ghép nhóm, Tần số tương đối & Biểu đồ hình quạt tròn
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 0.75 điểm (Câu I.1 Đề Sở Hà Nội)
- **Tóm tắt 30s:** Lấy tần số nhóm chia cỡ mẫu nhân 100% để ra $f_i$; nửa khoảng $[a; b)$ nhận đầu trái $a$, loại đầu phải $b$.
- **Lab / Trực quan:** `stats-pie` — _Kéo thanh trượt tỉ lệ % trong sơ đồ quạt tròn trên để thấy góc ở tâm đổi theo quy tắc $1\% = 3,6^\circ$ và thử đặt giá trị ngay biên $50$ vào hai nhóm._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Siêu dễ)
- **Ví dụ đề thật:** 3 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-2] Xác suất 1 bước & 2 bước: Có hoàn lại vs Không hoàn lại
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 0.75 điểm (Câu I.2 Đề Sở Hà Nội)
- **Tóm tắt 30s:** Luôn khẳng định **đồng khả năng**, tách rõ tập $\Omega$ và số $n(\Omega)$, phân biệt 3 kiểu bốc (hoàn lại / lần lượt / đồng thời).
- **Lab / Trực quan:** `prob-grid` — _Chuyển qua lại 3 nút chế độ trong bảng hai chiều phía trên để thấy đường chéo $(a; a)$ bị gạch bỏ khi không hoàn lại và nửa dưới bị bỏ khi lấy đồng thời._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Siêu dễ)
- **Ví dụ đề thật:** 3 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-3] Quy trình 4 bước rút gọn căn, Tính giá trị & Giải BPT phân thức
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 1.5 điểm (Câu II Đề Sở Hà Nội)
- **Tóm tắt 30s:** Giữ ĐKXĐ, đổi dấu mẫu $a - x \to -(x-a)$, bọc ngoặc khi trừ tử, và giải BPT phân thức bằng chuyển vế $0$ (CẤM nhân chéo).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Rút gọn & Giải BPT không nhân chéo)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-4] Tìm x nguyên (x ∈ ℤ) để biểu thức P nhận giá trị nguyên
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 0.5 điểm (Câu II.3 Đề Sở Hà Nội – Dạng 4)
- **Tóm tắt 30s:** Chỉ khi đề ghi rõ **$x \in \mathbb{Z}$** mới tách phần nguyên rồi lập luận $\sqrt{x} \in \mathbb{N}$ để cho mẫu là **ước của tử**.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — So sánh trực tiếp với Bài so-5)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-5] Kỹ thuật Kẹp khoảng giá trị tìm x thực (x ∈ ℝ) để P nguyên
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Phân loại 8–10 · **Trọng số:** 0.5 điểm (Câu II.3 Đề chính thức Sở HN 2026 – Dạng 5)
- **Tóm tắt 30s:** Đề hỏi **"tìm $x$"** (không có chữ nguyên) $\implies$ chặn hai đầu $m < P < n$, liệt kê số nguyên trong khoảng rồi giải tìm $x \in \mathbb{R}$.
- **Lab / Trực quan:** `interval-clamp` — _Di chuyển thanh trượt $x$ trên trục số ở sơ đồ kẹp khoảng để thấy dù $x$ tiến tới vô cùng, $P$ luôn nằm kẹp giữa $-\frac{4}{3}$ và $1$, và đi qua đúng $2$ vạch nguyên $-1, 0$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Đối chiếu trực tiếp với Bài so-4)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-6] GTLN/GTNN biểu thức căn, Tham số m & Cầu nối PT vô tỉ KHTN
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Phân loại 8–10 · **Trọng số:** 0.5 điểm (Câu II.3 Sở HN) & 1.5–2.0 điểm (Câu I.1 Vòng 1 KHTN)
- **Tóm tắt 30s:** Min/Max tách $a\sqrt{x} + \frac{b}{\sqrt{x}}$ dùng AM-GM; Tham số $m$ cô lập $\sqrt{x} = f(m)$ và ép đủ điều kiện ($\ge 0$ và $\neq t_0$).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Chia tử cho mẫu dùng AM-GM)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-7] Bài toán Chuyển động & Năng suất – Làm chung, làm riêng
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 1.0 – 2.0 điểm (Câu III.1 & III.2 Đề Sở Hà Nội)
- **Tóm tắt 30s:** Kẻ bảng 3 cột $S = v \cdot t$ (hoặc $A = N \cdot t$), luôn quy đổi phút ra giờ, đặt điều kiện chặt ($v > v_{\text{nước}}$ hoặc $x, y > T_{\text{chung}}$).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Đổi phút & lập phương trình)
- **Ví dụ đề thật:** 4 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-8] Bài toán Tiền điện bậc thang, Lãi suất & Giảm giá chồng tầng
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 1.0 – 1.5 điểm (Câu III.1 & III.2 Đề Sở Hà Nội)
- **Tóm tắt 30s:** Giảm $a\%$ nhân $(1 - \frac{a}{100})$; tăng $b\%$ nhân $(1 + \frac{b}{100})$; tiền điện bậc thang luôn tính ngưỡng trần từng bậc trước khi chia đơn giá bậc cao.
- **Lab / Trực quan:** `tiered-tariff` — _Kéo thanh trượt số kWh trên sơ đồ tiền điện bậc thang để thấy cách tách $480.000\text{đ}$ thành Bậc 1 ($160.000\text{đ}$) + Bậc 2 ($200.000\text{đ}$) + phần dư ở Bậc 3 ($120.000\text{đ}$)._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Giảm giá chồng tầng không cộng dồn)
- **Ví dụ đề thật:** 3 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-9] Pha chế dung dịch, Mảnh vườn có lối đi & Cầu nối HPT Chuyên KHTN
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nâng cao · **Trọng số:** 1.0 điểm (Câu III Sở HN) & 1.5–2.0 điểm (Câu I.2 Vòng 1 KHTN)
- **Tóm tắt 30s:** Pha chế bảo toàn tổng khối lượng & chất tan; Mảnh vườn phân biệt lối đi bao quanh $(x-2d)(y-2d)$ với chữ thập $(x-d)(y-d)$.
- **Lab / Trực quan:** `garden-path` — _Chuyển giữa 2 chế độ trên sơ đồ mảnh vườn để nhìn thấy phần đất trồng hoa còn lại $(x - 2d)(y - 2d)$ và $(x - d)(y - d)$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Pha chế dung dịch)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-20] Lập PT/HPT thực tế nâng cao (2 năm %, Hàng ghế, Đuổi kịp)
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nâng cao · **Trọng số:** 1.5 điểm (Câu III.1 Sở HN GDPT 2018)
- **Tóm tắt 30s:** Tăng 2 năm dùng lũy thừa $(1+r)^2$; bài hàng ghế đặt điều kiện $x, y \in \mathbb{N}^*$ và khử tích $xy$; bài đuổi kịp cộng thời gian vào đúng giờ xuất phát.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Tăng trưởng 2 năm)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-10] Định lý Viète: Biểu thức đối xứng & Kỹ thuật Hạ bậc không đối xứng
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nâng cao · **Trọng số:** 0.5 – 0.75 điểm (Câu III.3 Đề Sở Hà Nội)
- **Tóm tắt 30s:** Luôn kiểm tra $\Delta > 0$ (hoặc $ac < 0$) trước khi dùng Viète; gặp biểu thức lệch $x_1^2$ thì hạ bậc $x_1^2 = sx_1 - p$, gặp $x_1x_2 = 1$ thì đổi $\frac{1}{x_1} = x_2$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Hạ bậc $x_1^2 = sx_1 - p$ bằng số cụ thể)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-11] Tương giao Parabol (P) – Đường thẳng (d) & Viète có điều kiện ràng buộc
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Phân loại 8–10 · **Trọng số:** 0.5 – 0.75 điểm (Câu III.3 Khảo sát các quận Hà Nội)
- **Tóm tắt 30s:** Hoành độ giao điểm là nghiệm PT bậc hai; hai phía $Oy \iff ac < 0$; cùng bên phải $Oy \iff \Delta > 0, S > 0, P > 0$; trị tuyệt đối thì bình phương rồi chia dấu $P$.
- **Lab / Trực quan:** `parabola-line` — _Chuyển qua lại 2 chế độ trên đồ thị $(P)$ và $(d)$ để quan sát hoành độ $x_1, x_2$ nằm cùng bên phải trục $Oy$ hay nằm hai phía trục $Oy$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Hạ bậc $x_1^2 = sx_1 - p$ trong bài Parabol)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-18] Ứng dụng Tỉ số lượng giác vào bài toán thực tế
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 1.0 – 1.5 điểm (Câu IV.1 / Thực tế Sở HN GDPT 2018)
- **Tóm tắt 30s:** Cả góc nâng và góc hạ đều đo so với **tia nằm ngang**; giữ nguyên căn/phân số đến bước cuối mới làm tròn và luôn kiểm tra máy tính ở chế độ chữ **D** (Degree).
- **Lab / Trực quan:** `trig-elevation` — _Kéo thanh trượt góc nâng α, góc hạ β và bật cảnh báo bẫy nhầm góc kề tường đứng để thấy cả hai đều đo so với tia nằm ngang._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Bóng cột cờ & Góc nâng)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-19a] Độ dài cung tròn, Hình quạt tròn & Hình vành khuyên
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 1.0 – 1.5 điểm (Câu IV.1 / Hình học thực tế Sở HN GDPT 2018)
- **Tóm tắt 30s:** Cung tròn & Hình quạt tròn chỉ là **tỉ lệ $\frac{n}{360}$ của cả hình tròn**; Hình vành khuyên là lấy diện tích tròn lớn trừ tròn nhỏ $\pi(R^2 - r^2)$.
- **Lab / Trực quan:** `arc-sector-rotation` — _Kéo bán kính ngoài R, bán kính trong r và góc quét n° ở tab Cần gạt nước để so sánh công thức đúng π(R² − r²) với bẫy sai π(R − r)²._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Tỉ lệ % của $360^\circ$)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-19b] Đa giác đều & Phép quay
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 0.5 – 1.0 điểm (Nội dung mới GDPT 2018 – Sở Hà Nội)
- **Tóm tắt 30s:** Đa giác đều $n$ cạnh nội tiếp $(O)$ chia vòng tròn $360^\circ$ thành $n$ góc ở tâm bằng nhau $\frac{360^\circ}{n}$; phải nêu đủ **3 yếu tố** của phép quay: tâm, chiều, góc quay.
- **Lab / Trực quan:** `arc-sector-rotation` — _Chọn tab "Phép quay Đa giác đều", đổi số cạnh n và kéo góc quay 0° → 360° để thấy đa giác tự khớp lên chính nó tại bội của 360°/n._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Góc quay cơ bản của 4 đa giác quen thuộc)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-12] Hình trụ thực tế: Diện tích, Thể tích & Mực nước thay đổi
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nền tảng · **Trọng số:** 1.0 điểm (Câu IV.1 Đề Sở Hà Nội 2025 & 2026)
- **Tóm tắt 30s:** Công thức $S_{xq} = 2\pi Rh$, $V = \pi R^2 h$; phân biệt cột nước đã dùng vs còn lại; $1\text{ lít} = 1\text{ dm}^3 = 1000\text{ cm}^3$; giữ $\pi$ đến bước cuối.
- **Lab / Trực quan:** `solid-cylinder-water` — _Kéo thanh trượt độ hạ mực nước $\Delta h$ trên mô hình hình trụ để thấy phần nước đã dùng chính là một hình trụ có chiều cao bằng đúng $\Delta h$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Đổi đơn vị & Thể tích hình trụ)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-13] Hình nón, Hình cầu, Thả vật nước tràn & Khối hình ghép
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nâng cao · **Trọng số:** 1.0 điểm (Câu IV.1 Khảo sát các quận Hà Nội)
- **Tóm tắt 30s:** Hình nón nhớ $l^2 = h^2 + R^2$; Hình cầu nhớ $V = \frac{4}{3}\pi R^3$; Thả vật chìm áp dụng định luật Archimedes: $V_{\text{nước dâng}} + V_{\text{tràn}} = V_{\text{vật}}$.
- **Lab / Trực quan:** `solid-cone-sphere` — _Chuyển qua lại 2 mô hình trên sơ đồ khối nón–cầu và bật lớp đường phụ $(R, h, l)$ để thấy tam giác vuông Pythagore bên trong hình nón._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Đường sinh & Thể tích hình nón)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-14] Tứ giác nội tiếp, Đẳng thức tích & Kẻ đường kính phụ (Mô hình HN 2025)
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Nâng cao · **Trọng số:** 3.0 điểm (Câu IV.2 Đề Sở Hà Nội 2025)
- **Tóm tắt 30s:** Ý a chứng minh 4 điểm cách đều trung điểm cạnh huyền (chuẩn GDPT 2018); Ý b kẻ đường kính phụ $AP$ để tạo góc vuông $90^\circ$; Ý c nối kết quả Ý b sang đồng dạng c.g.c.
- **Lab / Trực quan:** `plane-hn2025` — _Bật/tắt từng lớp dựng hình trên sơ đồ Đề Hà Nội 2025 để thấy đường kính phụ $AP$ (màu cam) mở khóa cặp tam giác đồng dạng ở Ý b._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Chứng minh 4 điểm đồng viên chuẩn GDPT 2018)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-15] Trực tâm ẩn, 5 điểm đồng viên & Cầu nối Hình học Vòng 1 KHTN (Mô hình HN 2026)
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Phân loại 8–10 · **Trọng số:** 3.0 điểm (Câu IV.2 Sở HN 2026 & Câu III Vòng 1 KHTN 2025)
- **Tóm tắt 30s:** Phát hiện **trực tâm ẩn** từ 2 đường cao vuông góc để chứng minh 3 điểm thẳng hàng; dùng kỹ thuật **5 điểm đồng viên** suy ra góc vuông $90^\circ$; chứng minh trùng tâm ngoại tiếp.
- **Lab / Trực quan:** `plane-hn2026` — _Bật lớp Trực tâm ẩn và lớp 5 điểm đồng viên $(EH)$ trên hình vẽ chuẩn tọa độ Đề Sở HN 2026 để thấy rõ $E, F, B$ thẳng hàng và $E, M, F, H, A$ cùng nằm trên một đường tròn._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Phát hiện trực tâm ẩn & 3 điểm thẳng hàng)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-16] Tối ưu biến nguyên dương & Ràng buộc bất đẳng thức thực tế (Câu V HN 2025–2026)
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Phân loại 8–10 · **Trọng số:** 0.5 điểm (Câu V Đề chính thức Sở HN 2025 & 2026)
- **Tóm tắt 30s:** Khác với $x \in \mathbb{R}$, biến nguyên $x \in \mathbb{N}^*$ nếu đỉnh parabol rơi vào số lẻ ($7,5$) thì phải kiểm tra **2 số nguyên kề hai bên** ($7$ và $8$) bằng $(x-k)(x-k-1) \ge 0$; bài đơn hàng bắt buộc viết dấu $\ge$.
- **Lab / Trực quan:** `discrete-opt` — _Quan sát 2 điểm nguyên $x = 7$ và $x = 8$ nằm hai bên đỉnh $x = 7,5$ trên đồ thị parabol để thấy chúng đạt cùng độ cao cực đại $36,12$ triệu._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — So sánh cực trị $x \in \mathbb{R}$ và $x \in \mathbb{N}^*$)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [so-17] Tối ưu hình học thực tế (AM-GM, Hằng đẳng thức) & Cầu nối BĐT Vòng 1 KHTN
- **Môn / Chuyên đề:** Toán Sở HN · **Mức độ:** Phân loại 8–10 · **Trọng số:** 0.5 điểm (Câu V Sở HN) & 1.0 điểm (Câu II.2 Vòng 1 KHTN)
- **Tóm tắt 30s:** Không cần đạo hàm: dùng **AM-GM 2 số** khi tổng/tích không đổi, hoặc **xét hiệu tách nhân tử lớp 8** $S - S_0 = \frac{p(x-x_0)^2(x+2x_0)}{x} \ge 0$ sau khi soi điểm rơi bằng Casio `TABLE`.
- **Lab / Trực quan:** `solid-prism-tent` — _Bật đường cao $MH = \frac{\sqrt{36-x^2}}{2}$ trên mô hình chiếc lều lăng trụ để thấy cạnh đáy $x$ bị chặn trong $0 < x < 6$ và cách tối ưu $x^2(36 - x^2)$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Xét hiệu tách nhân tử thay cho AM-GM 3 số)
- **Ví dụ đề thật:** 3 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-1] Bản đồ đề Văn 2018 (Sở HN vs KHTN) & Lọc ngôn ngữ sáo rỗng
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nền tảng · **Trọng số:** Toàn đề 10.0 điểm (Sở HN & Chuyên KHTN)
- **Tóm tắt 30s:** Đề Văn GDPT 2018 dùng 100% ngữ liệu ngoài SGK và chấm 3 năng lực thực chất: Đọc hiểu tín hiệu văn bản, Phân tích chặt ~200 chữ và NLXH có căn cứ — học sinh tự nhiên thắng nhờ viết trực diện, bỏ văn mẫu sáo rỗng.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Cắt bỏ cụm từ sáo rỗng trong 15 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-2] Đọc hiểu Thơ: Nhận diện 5 thể thơ, Vần/Nhịp & Mạch cảm xúc
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nền tảng · **Trọng số:** 4.0 điểm (Phần I Đọc hiểu — Thể loại Thơ)
- **Tóm tắt 30s:** Đọc thơ lạ bằng tín hiệu kỹ thuật: đếm tiếng từng dòng trong 15 giây để chốt 5 thể thơ (0,5đ), sau đó bóc tách 6 lớp Vần – Nhịp – Nhân vật trữ tình – Mạch cảm xúc – Cảm hứng chủ đạo – Biểu tượng 2 tầng.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Nhận diện thể thơ & dấu hiệu trong 15 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-3] Đọc hiểu Truyện: Ngôi kể, Điểm nhìn, Tình huống & Chi tiết đắt giá
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nền tảng · **Trọng số:** 4.0 điểm (Phần I Đọc hiểu — Thể loại Truyện)
- **Tóm tắt 30s:** Đọc truyện không tóm tắt cốt truyện mà bắt đúng 7 tín hiệu tự sự: Ngôi kể (lời người kể chứ không phải lời thoại), Điểm nhìn (toàn tri/hạn tri), Tình huống truyện, Chi tiết đắt giá và 2 lớp tâm lý nhân vật.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Tránh bẫy Ngôi kể trong 15 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-4] Đọc hiểu Kí, Văn bản Nghị luận & Văn bản Thông tin (Đa phương thức)
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nền tảng · **Trọng số:** 4.0 điểm (Phần I Đọc hiểu — 3 thể loại còn lại)
- **Tóm tắt 30s:** Văn bản Thông tin thắng ở trục Nhan đề → Sa-pô → Đề mục → Số liệu/Biểu đồ; Văn bản Nghị luận thắng ở việc phân biệt rõ Luận đề – Luận điểm – Lí lẽ (vì sao?) – Bằng chứng (số liệu/sự kiện thật).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Phân biệt Lí lẽ và Bằng chứng trong 15 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-15] Đọc hiểu & Đoạn NLVH 200 chữ: Kí, Tản văn, Tùy bút ngoài SGK
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nâng cao · **Trọng số:** 3.0 – 5.0 điểm (Đọc hiểu + NLVH Sở HN & KHTN)
- **Tóm tắt 30s:** Kí/Tản văn/Tùy bút là văn xuôi phi hư cấu lấy "cái tôi trữ tình" trực diện làm trục nối; viết đoạn 200 chữ theo khung "Bình 3 nhịp" (Hiện thực xác thực 20% → Chữ nghĩa đa giác quan 50% → Cái tôi & Chất trữ tình 30%).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Khoanh nhanh cái tôi trữ tình trong 20 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-16] Đọc hiểu chuyên sâu: Truyện truyền kì, Trinh thám & VB Thông tin đa phương thức
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nâng cao · **Trọng số:** 3.0 – 4.0 điểm (Phần Đọc hiểu GDPT 2018)
- **Tóm tắt 30s:** Truyền kì luôn chấm đủ 2 vế (Kì ảo = nghệ thuật, Hiện thực = nội dung); Trinh thám bám trục Vụ án → Manh mối → Suy luận nhân–quả; VB Thông tin bám trục Sa-pô + Nguồn tin xác thực + Trực quan hóa phi ngôn ngữ.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Trả lời câu hỏi Yếu tố kì ảo trong 20 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-5] Công thức 3 bước phân tích Biện pháp tu từ & 11+3 BPTT trọng tâm
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nền tảng · **Trọng số:** 1.0 điểm (Câu 3 Đọc hiểu Sở HN & Trắc nghiệm KHTN)
- **Tóm tắt 30s:** Mọi câu phân tích Biện pháp tu từ đều chấm theo 3 hộp điểm độc lập: (1) Gọi tên & trích dẫn nguyên văn (0,25đ) → (2) Tác dụng hình thức gắn đúng bản chất BPTT (0,25đ) → (3) Tác dụng nội dung + thái độ tác giả (0,50đ).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Phân biệt nhanh Ẩn dụ vs Hoán dụ
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-6] Hệ thống Tiếng Việt trọng tâm & 15 câu Trắc nghiệm chuẩn Chuyên KHTN
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nâng cao · **Trọng số:** 1.0 điểm Trắc nghiệm (KHTN) & Câu Nhận biết (Sở HN)
- **Tóm tắt 30s:** Đừng chọn trắc nghiệm Tiếng Việt theo cảm tính; dùng phép thử ngữ pháp: đếm cụm C–V (đơn vs ghép), đặt làm vị ngữ (thành ngữ vs tục ngữ), kiểm tra từ "hãy/đừng/chớ" trước dấu (!) và kiểm tra 2 câu khác nhau cho phép liên kết.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Tránh bẫy dấu (!) trong 10 giây
- **Ví dụ đề thật:** 3 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-17] Ngân hàng Từ khóa & Công thức lắp ghép 2 tầng Câu Vận dụng / Liên hệ (1,0 điểm)
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nền tảng · **Trọng số:** 1.0 điểm (Câu 4–5 Đọc hiểu Sở HN & KHTN)
- **Tóm tắt 30s:** Tuyệt đối không trả lời kiểu hô khẩu hiệu 1 tầng; lắp ghép đúng 3 khớp nối (5–7 dòng): Chốt trực diện & Neo ngữ liệu (0,25đ) → Tầng Nhận thức 2 lí lẽ nhân–quả (0,50đ) → Tầng Hành động cụ thể tuổi 15 (0,25đ).
- **Lab / Trực quan:** `van-2tier-builder` — _Chọn chủ đề (Công nghệ, Gia đình, Tri thức, Môi trường) rồi lắp ghép 3 khớp nối: Chốt & Neo → Tầng Nhận thức → Tầng Hành động để tạo câu trả lời Vận dụng 1,0 điểm chuẩn barem._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Nâng cấp câu trả lời 1 tầng thành 2 tầng
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-7] Bộ khung Mở bài – Kết bài đa năng lắp ghép [...] (Thơ, Truyện & NLXH)
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nền tảng · **Trọng số:** 6.0 điểm (Phần II Viết — Đoạn 200 chữ & Bài NLXH)
- **Tóm tắt 30s:** Không tốn 10 phút "cắn bút" nghĩ câu mở đầu: dùng bộ khung lắp ghép [...] đi thẳng vào giọng điệu/tình huống (NLVH) hoặc nghịch lý thực tế (NLXH), kiểm soát chặt dung lượng Mở/Kết (25–35 chữ cho đoạn, 45–65 chữ cho bài).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Điền 3 ô [...] cho Mở đoạn Thơ trong 20 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-8] Kỹ thuật "Bình 3 nhịp" & 5 lỗi mất điểm Đoạn NLVH 200 chữ
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nâng cao · **Trọng số:** 2.0 điểm (Phần II Câu 1 — Sở HN & KHTN)
- **Tóm tắt 30s:** Muốn nhảy từ đoạn 1,0đ lên 1,75–2,0đ trong 25 phút, ghép 2 công cụ: bố cục Tổng – Phân – Hợp 8–10 câu liền mạch (tuyệt đối không xuống dòng) và kỹ thuật "Bình 3 nhịp" (Trích 5–8 chữ → Gọi tên tín hiệu NT → Giải mã ý nghĩa).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Biến câu kể lể thành câu "Bình 3 nhịp"
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-9] Thực chiến Đoạn NLVH 200 chữ phân tích Thơ ngoài SGK
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nâng cao · **Trọng số:** 2.0 điểm (Phần II Câu 1 — Thơ tự do & Thơ lục bát)
- **Tóm tắt 30s:** Mỗi đoạn mẫu 200 chữ chỉ chọn đúng 4 tín hiệu nghệ thuật đắt nhất (không chép cả dòng thơ dài), giải mã theo "Bình 3 nhịp" và khóa chặt bố cục 8 câu Tổng – Phân – Hợp (~220 chữ).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Viết 1 câu "Bình 3 nhịp" từ 1 cụm từ 4 chữ
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-10] Thực chiến Đoạn NLVH 200 chữ phân tích Truyện ngoài SGK
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nâng cao · **Trọng số:** 2.0 điểm (Phần II Câu 1 — Nhân vật & Tình huống truyện)
- **Tóm tắt 30s:** Đoạn trích truyện dài không được tóm tắt; chỉ chọn đúng 4 chi tiết "đinh" (2 chi tiết ngoại hình/hành động + 2 chi tiết nội tâm/lời nói) để giải mã theo "Bình 3 nhịp" gắn với ngôi kể và điểm nhìn.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chọn 2 chi tiết "đinh" từ 1 đoạn văn dài
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-11] Bài văn NLXH: Dạng 1 (Tư tưởng đạo lý) & Dạng 2 (Vấn đề đời sống – Giải pháp)
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nâng cao · **Trọng số:** 4.0 điểm (40% tổng điểm — Khu vực phân hóa mạnh nhất)
- **Tóm tắt 30s:** Phân biệt đúng Dạng 1 (Tư tưởng đạo lý — trọng tâm Bàn luận 2 tầng) với Dạng 2 (Vấn đề thực tế & Giải pháp — trọng tâm Giải pháp theo công thức [Chủ thể + Hành động + Cơ chế]), kết hợp đoạn Phản đề đặt ranh giới phân biệt.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Nâng cấp Giải pháp chung chung thành Giải pháp 3 thành phần
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-12] Kỹ thuật co giãn NLXH (400 chữ ↔ 1,5–2 trang) & 2 Bài văn mẫu
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Phân loại 8–10 · **Trọng số:** 4.0 điểm (Phần II Câu 2 — Sở HN & Chuyên KHTN)
- **Tóm tắt 30s:** Không kéo dài bài bằng cách lặp ý; giữ nguyên bộ khung 6 đoạn và chỉ bật 3 đòn bẩy: Tầng lập luận (1 → 2 tầng sâu), Dẫn chứng (1 gọn → 2 đối sánh), Phản biện (phản đề ngắn → phản biện biện chứng).
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Mở rộng 1 luận điểm từ 1 tầng lên 2 tầng
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-13] Ngân hàng 12 Dẫn chứng thực tế xác thực (2023–2026) theo công thức 3 câu
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nâng cao · **Trọng số:** 0.75 – 1.0 điểm (Bằng chứng trong bài NLXH)
- **Tóm tắt 30s:** Thay dẫn chứng cũ mòn (Edison, Nick Vujicic...) bằng 12 dẫn chứng xác thực giai đoạn 2023–2026 theo đúng công thức 3 câu: Nhân vật/Sự kiện → Việc làm/Số liệu biết nói → Bình luận nối thẳng vào luận điểm.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Nén tiểu sử dài thành đúng 3 câu
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [van-14] Chiến thuật 120 phút phòng thi Văn, Nháp dàn ý 3 phút & Checklist tránh mất điểm oan
- **Môn / Chuyên đề:** Ngữ văn 2018 · **Mức độ:** Nền tảng · **Trọng số:** Bảo toàn 1.0 – 1.5 điểm kỹ thuật phòng thi
- **Tóm tắt 30s:** Chia đồng hồ cứng theo 3 trạm khóa: 0–30p xong Phần I (4,0đ) → 30–55p xong Đoạn 200 chữ (2,0đ) → 55–112p viết Bài NLXH (4,0đ) → 112–120p rà soát 6 lỗi mất điểm oan; luôn dành 3 phút nháp trục từ khóa trước khi viết.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Gạch nháp 3 dòng trong 60 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-1] Phép chia có dư, ƯCLN & Định lý Bézout
- **Môn / Chuyên đề:** Số học · **Mức độ:** Nền tảng · **Trọng số:** 1.0 – 1.5 điểm (Câu 2.1 Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Muốn tìm nghiệm nguyên của phân thức $\frac{P(x)}{Q(x)}$, ta nhân thêm đa thức và lấy hiệu để **khử sạch ẩn $x$ trên tử**, ép mẫu $Q(x)$ thành ước của một hằng số nhỏ!
- **Lab / Trực quan:** `euclid-bezout` — _Trượt $a$ và $b$ trên thanh chia khối Euclid để thấy số dư $r$ luôn nhỏ hơn $b$ và cách thuật toán tìm ra cặp số Bézout $(x, y)$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Khử ẩn để tìm ước)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-2] Đồng dư thức & Mẹo chia hết cho hợp số (30, 60)
- **Môn / Chuyên đề:** Số học · **Mức độ:** Nền tảng · **Trọng số:** 1.0 – 1.5 điểm (Câu 2.1 Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Đồng dư $a \equiv b \pmod m$ nghĩa là $a - b$ chia hết cho $m$ (dư giống nhau khi chia $m$); muốn chứng minh chia hết cho hợp số $60$, tách thành $3 \cdot 4 \cdot 5$ **đôi một nguyên tố cùng nhau**.
- **Lab / Trực quan:** `modulo-clock` — _Chọn mô-đun $m = 5$ hoặc $m = 7$ trên đồng hồ đồng dư rồi kéo thanh $a$ để thấy mọi số rơi vào cùng một vạch kim đều cộng/trừ/nhân giống hệt nhau._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Dùng số dư âm để nâng lũy thừa)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-3] Số dư của số chính phương & Bài toán giai thừa
- **Môn / Chuyên đề:** Số học · **Mức độ:** Nền tảng · **Trọng số:** 1.0 – 1.5 điểm (Câu 2.1 Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Số chính phương chia $3, 4$ chỉ dư $0, 1$; chia $8$ chỉ dư $0, 1, 4$. Nếu $p \mid n^2$ ($p$ nguyên tố) thì $p^2 \mid n^2$; gặp $n!$ lớn hơn mốc thì dùng $\pmod{25}$ hoặc $\pmod{9}$ khóa cứng!
- **Lab / Trực quan:** `quadratic-residues` — _Chọn $m = 8$ trên bảng số dư chính phương để thấy $x^2 + y^2 \pmod 8$ chỉ nhận tối đa $\{0, 1, 2, 4, 5\}$, hoàn toàn loại trừ được $3, 6, 7$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Chứng minh vô nghiệm bằng mod 4)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-4] Nguyên lý Kẹp số chính phương
- **Môn / Chuyên đề:** Số học · **Mức độ:** Nâng cao · **Trọng số:** 1.0 – 1.5 điểm (Câu 2.1 Vòng 2 KHTN)
- **Tóm tắt 30s:** Kẹp số chính phương $B$ vào giữa hai bình phương liên tiếp $A^2 < B < (A+1)^2$ để suy ra vô nghiệm, hoặc giữa $A^2 < B < (A+2)^2$ để ép cứng $B = (A+1)^2$!
- **Lab / Trực quan:** `square-squeeze` — _Trượt $B$ giữa $A^2$ và $(A+2)^2$ trên trục số kẹp chính phương để thấy chỉ có duy nhất một vạch chính phương $(A+1)^2$ lọt vào giữa._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Chứng minh $n^2 + n + 1$ không là số chính phương)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-5] Phương pháp Biệt thức Δ & Hiệu hai bình phương
- **Môn / Chuyên đề:** Số học · **Mức độ:** Nâng cao · **Trọng số:** 1.0 – 1.5 điểm (Câu 2.1 Vòng 2 KHTN)
- **Tóm tắt 30s:** Coi PT bậc 2 theo 1 ẩn rồi ép $\Delta$ là **số chính phương** ($\Delta = k^2$), hoặc nhân $4$ để biến về **hiệu hai bình phương** $A^2 - B^2 = C$ rồi xét ước cùng tính chẵn lẻ.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Hiệu hai bình phương)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-6] Định lý Fermat nhỏ, Euler & Ước nguyên tố 4k+3
- **Môn / Chuyên đề:** Số học · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 điểm (Câu phân loại Vòng 2)
- **Tóm tắt 30s:** Fermat nhỏ $a^{p-1} \equiv 1 \pmod p$ ($p \nmid a$); ước nguyên tố dạng $4k+3$ không bao giờ chia hết $a^2+b^2$ trừ khi cùng chia hết $a$ và $b$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Dùng Fermat nhỏ hạ số mũ lớn)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-7] Bổ đề nâng số mũ (LTE) & Đếm bậc v₂
- **Môn / Chuyên đề:** Số học · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 – 2.0 điểm (Câu phân loại Vòng 2)
- **Tóm tắt 30s:** $v_p(N)$ là số mũ của $p$ trong phân tích thừa số nguyên tố của $N$; luôn kiểm tra điều kiện $p \mid (x-y)$ và $p \nmid x, y$ trước khi dùng LTE; trong phòng thi nên viết thẳng khai triển $(7+1)(\dots)$ cho $p=2, n$ lẻ.
- **Lab / Trực quan:** `lte-vp` — _Trượt số mũ lẻ $y$ trên mô hình $v_2(7^y + 1)$ để thấy dù $y$ tăng tới đâu thì bậc của $2$ vẫn luôn bị khóa cứng ở $3$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Tính tay $v_2(24)$ và $v_3(5^9 - 2^9)$)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-8] Phương trình phân thức đối xứng & Bước nhảy Viète
- **Môn / Chuyên đề:** Số học · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 điểm (Câu 2a Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Gặp $y + \frac{1}{y} = \frac{A^2+B^2}{AB}$ thì tách thành $\frac{A}{B} + \frac{B}{A}$ để rẽ 2 nhánh; gặp $\frac{a^2+b^2+c}{ab+d}=k$ thì dùng **Bước nhảy Viète** tạo nghiệm nhỏ hơn từ $a_2 = kb - a_1$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Trực giác Bước nhảy Viète với số cụ thể)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-9a] Cấp số nguyên ord_p(a) & Ứng dụng giải PT nghiệm nguyên mũ
- **Môn / Chuyên đề:** Số học · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 – 2.0 điểm (Câu phân loại Vòng 2 KHTN)
- **Tóm tắt 30s:** $\operatorname{ord}_p(a)$ là **chu kỳ ngắn nhất** để $a^d$ quay về $1 \pmod p$; mọi số mũ $n$ khác muốn $a^n \equiv 1 \pmod p$ bắt buộc phải chia hết cho $d$, và luôn có $d \mid (p - 1)$.
- **Lab / Trực quan:** `ord-cycle-wheel` — _Xoay vòng lặp lũy thừa $a^k \pmod p$ trên bánh xe chu kỳ để quan sát thời điểm đầu tiên số dư quay về $1$ — đó chính là cấp $\operatorname{ord}_p(a)$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Tính tay chu kỳ và tìm $\operatorname{ord}_7(2)$)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [sh-9b] Định lý Thặng dư Trung Hoa (CRT) sơ cấp & Lùi vô hạn Fermat
- **Môn / Chuyên đề:** Số học · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 – 2.0 điểm (Câu phân loại Vòng 2 KHTN)
- **Tóm tắt 30s:** **CRT** giải hệ đồng dư khi các mô-đun **đôi một nguyên tố cùng nhau** (như bài toán đếm quân Hàn Tín); **Lùi vô hạn** chọn nghiệm nguyên dương có tổng nhỏ nhất rồi tạo ra bộ nghiệm nhỏ hơn để gây mâu thuẫn!
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1 — Bài toán đếm quân Hàn Tín số nhỏ)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-1] Phương trình vô tỉ đặt 2 ẩn phụ (√A, √B, √AB)
- **Môn / Chuyên đề:** Đại số PT & HPT · **Mức độ:** Nền tảng · **Trọng số:** 1.5 – 2.0 điểm (Câu 1a Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Khi phương trình chứa 2 căn thức có tổng hoặc hiệu bên trong đơn giản, đặt $a = \sqrt{A},\; b = \sqrt{B} \ge 0$ để biến phương trình vô tỉ thành hệ hoặc phương trình đa thức bậc 2–3 theo $a, b$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Đặt 2 ẩn phụ cơ bản
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-2] Hệ phương trình gom cụm & Hằng đẳng thức bậc 3
- **Môn / Chuyên đề:** Đại số PT & HPT · **Mức độ:** Nền tảng · **Trọng số:** 1.5 – 2.0 điểm (Câu 1b Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Nhận diện cấu trúc $(a+b)^3 = a^3 + b^3 + 3ab(a+b)$ hoặc $(a+1)(b+1)$ để rút gọn toàn bộ hệ phương trình bậc cao về một phương trình ẩn phụ duy nhất.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Gom cụm lập phương một tổng
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-9] Phương trình vô tỉ nhân liên hợp & khóa phần trong ngoặc
- **Môn / Chuyên đề:** Đại số PT & HPT · **Mức độ:** Nâng cao · **Trọng số:** 1.5 – 2.0 điểm (Câu 1.1 Vòng 1 & Vòng 2 KHTN)
- **Tóm tắt 30s:** Dò nghiệm $x_0$ trong 30 giây, trừ đúng $\sqrt{A(x_0)}$ (nếu nghiệm hữu tỉ) hoặc biểu thức bậc nhất $ax+b$ (nếu nghiệm vô tỉ) rồi nhân liên hợp để kéo nhân tử chung $(x - x_0)$ hoặc $(x^2+px+q)$ ra ngoài và khóa chặt phần còn lại $> 0$.
- **Lab / Trực quan:** `conjugate-balancer` — _Dùng thanh trượt thử nhanh $x_0$ làm triệt tiêu hai vế rồi quan sát biểu thức liên hợp và phần trong ngoặc đổi dấu như thế nào._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Nhân liên hợp khi nhẩm được $x_0 = 0$
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-10] Giải PT & HPT bằng đánh giá Bất đẳng thức hai vế
- **Môn / Chuyên đề:** Đại số PT & HPT · **Mức độ:** Nâng cao · **Trọng số:** 1.5 – 2.0 điểm (Câu 1 Vòng 1 & Vòng 2 KHTN)
- **Tóm tắt 30s:** Kẹp một vế $\le c$ và vế còn lại $\ge c$ bằng AM-GM hoặc Bunyakovsky (Cauchy-Schwarz). Phương trình chỉ có nghiệm khi cả hai vế cùng đạt dấu bằng tại cùng một giá trị $x$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Kẹp qua hằng số $c = 2$
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-11] Hệ PT đẳng cấp, đối xứng loại I–II & Kỹ thuật Đồng bậc hóa
- **Môn / Chuyên đề:** Đại số PT & HPT · **Mức độ:** Nâng cao · **Trọng số:** 1.5 – 2.0 điểm (Câu 1.2 Vòng 1 & Vòng 2 KHTN)
- **Tóm tắt 30s:** Khi hệ lệch bậc chẵn–lẻ (PT bậc 2 bằng hằng số $c \neq 0$, PT còn lại có bậc 3 và bậc 1), lấy hằng số từ PT bậc 2 thế vào phần bậc 1 để đồng bậc thành bậc 3, xét $y = 0$ rồi chia cho $y^3$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Đồng bậc hóa siêu gọn
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-4] Hệ PT ẩn cấu trúc & Chứng minh nhân tử vô nghiệm
- **Môn / Chuyên đề:** Đại số PT & HPT · **Mức độ:** Nâng cao · **Trọng số:** 1.5 – 2.0 điểm (Câu I.2 Vòng 2 KHTN)
- **Tóm tắt 30s:** Khi gặp hệ không đối xứng hoặc hệ hoán vị vòng quanh có dạng $f(x) = f(y)$, tuyệt đối KHÔNG dùng đạo hàm — hãy tách nhân tử $(x - y)$ rồi chứng minh phần ngoặc còn lại luôn dương bằng tổng các bình phương hoặc 2 tam thức $\Delta < 0$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Tách bình phương thay thế đạo hàm
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-12] Đa thức hệ số nguyên & Phương trình nghiệm nguyên chứa đa thức
- **Môn / Chuyên đề:** Đại số PT & HPT · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 – 2.0 điểm (Câu phân loại Vòng 2 KHTN)
- **Tóm tắt 30s:** Hai vũ khí tối thượng của đa thức hệ số nguyên $\mathbb{Z}[x]$: (1) $(a - b) \mid (P(a) - P(b))$ giúp chặn ước khi không biết bậc; (2) Định lý Bézout giúp tách $(x - a_i)$ ra ngoài khi biết các điểm trùng.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Tại sao $a - b \mid P(a) - P(b)$?
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-3] BĐT AM-GM (Cô-si) & Cauchy-Schwarz (Dạng Engel)
- **Môn / Chuyên đề:** Bất đẳng thức · **Mức độ:** Nền tảng · **Trọng số:** 1.0 – 1.5 điểm (Câu 2.2 Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** AM-GM chuyển đổi giữa tổng và tích ($a + b \ge 2\sqrt{ab}$), còn Cauchy-Schwarz dạng Engel gộp tổng các phân số có tử là bình phương thành một phân số duy nhất $\sum \frac{x_i^2}{a_i} \ge \frac{(\sum x_i)^2}{\sum a_i}$.
- **Lab / Trực quan:** `amgm-rectangle` — _Kéo thanh trượt đổi cạnh $a$ của hình chữ nhật có chu vi $20$ để quan sát diện tích $a(10-a)$ đạt cực đại đúng lúc hình chữ nhật trở thành hình vuông $a = b = 5$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Gộp phân số bằng dạng Engel
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-5] Kỹ thuật AM-GM ngược dấu
- **Môn / Chuyên đề:** Bất đẳng thức · **Mức độ:** Nâng cao · **Trọng số:** 1.0 – 1.5 điểm (Câu 2.2 Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Mẫu số đứng dưới làm bất đẳng thức đổi chiều $\implies$ tách phân thức thành $A - \frac{\text{dương}}{\text{mẫu}}$ để biến dấu cộng thành dấu trừ, rồi đánh giá mẫu tăng lên bằng AM-GM.
- **Lab / Trực quan:** `reverse-amgm` — _Thay đổi giá trị $a, b$ để quan sát vì sao đánh giá thẳng mẫu $a^2+b^2 \ge 2ab$ làm ngược chiều $\le$, còn tách thành $a - \frac{ab^2}{a^2+b^2}$ lại xoay đúng chiều $\ge$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Tách $\frac{x}{x+y} = 1 - \frac{y}{x+y}$
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-6] BĐT Hölder & AM-GM cân bằng trọng số tại điểm rơi
- **Môn / Chuyên đề:** Bất đẳng thức · **Mức độ:** Nâng cao · **Trọng số:** 1.0 – 1.5 điểm (Câu 2.2 Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Khi biểu thức chứa tích nhiều nhân tử lệch bậc tại điểm rơi $a = k$, nhân thêm hằng số và lặp lại số lần thích hợp sao cho tại $a = k$ mọi số hạng đều bằng nhau và khi cộng lại biến $a$ tự triệt tiêu thành hằng số.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chọn hệ số tại điểm rơi $a = 4$
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-13] Bất đẳng thức đổi biến chuẩn hóa & Dấu bằng tại biên
- **Môn / Chuyên đề:** Bất đẳng thức · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 – 2.0 điểm (Câu 4 Vòng 1 & Vòng 2 KHTN)
- **Tóm tắt 30s:** Khi có $abc = 1$, đặt $a = \frac{x}{y},\; b = \frac{y}{z},\; c = \frac{z}{x}$ để biến giả thiết tích thành biểu thức đồng bậc tự do; khi đề cho $a, b, c \ge 0$ và giá trị tại biên $(0; u; u)$ tốt hơn tại tâm $(t; t; t)$, hãy sắp thứ tự $0 \le a \le b \le c$ và dồn $a$ về $0$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Tại sao $abc = 1$ lại đặt $a = \frac{x}{y}, b = \frac{y}{z}, c = \frac{z}{x}$?
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-7] Khai triển Abel & Bất đẳng thức Schur
- **Môn / Chuyên đề:** Bất đẳng thức · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.0 – 1.5 điểm (Câu 4 Vòng 2 KHTN)
- **Tóm tắt 30s:** Khai triển Abel gom tổng $\sum a_k b_k$ theo hiệu $(b_k - b_{k+1})$ để tận dụng giả thiết chặn tổng cộng dồn $S_k$; còn BĐT Schur bậc 3 xử lý các biểu thức đối xứng chứa $abc$ ở chiều ngược AM-GM.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Gom nhóm Abel cho 3 số & Chứng minh Schur 4 dòng
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-8a] Kỹ thuật Hạ bậc đa thức (UCT / Tiếp tuyến sơ cấp)
- **Môn / Chuyên đề:** Bất đẳng thức · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.0 – 1.5 điểm (Câu 4 Vòng 2 KHTN)
- **Tóm tắt 30s:** Khi gặp tổng các biểu thức 1 biến tách rời $\sum f(x_i)$ với bậc quá cao hoặc phân thức phức tạp, hạ bậc bằng bất đẳng thức tiếp xúc $f(x) \ge k x^m + n$ sao cho hiệu $f(x) - (kx^m+n)$ chứa nhân tử bình phương $(x - x_0)^2$.
- **Lab / Trực quan:** `uct-tangent` — _Quan sát đồ thị tiếp xúc tại điểm rơi $(1; 3)$: đường xanh $2x^4 + 1$ nằm hẳn dưới đường cam $x^{14} - x^6 + 3$ và chạm khít tại $x = 1$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Hạ bậc $x^3 + 2 \ge 3x$ tại $x_0 = 1$
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [ds-8b] Cauchy-Schwarz 2 tầng & Kỹ thuật Dồn biến cơ bản
- **Môn / Chuyên đề:** Bất đẳng thức · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.0 – 1.5 điểm (Câu 4 Vòng 2 KHTN)
- **Tóm tắt 30s:** Dùng Cauchy-Schwarz tầng 1 để biến tổng bậc cao trên tử thành bình phương $(A)^2$ đồng bậc, dùng Engel tầng 2 để gộp $3$ phân số thành $1$ phân số, rồi dồn biến về $1$ biến $t$ hoặc $2$ biến bằng nhau $f(a,b,c) \ge f(a,t,t)$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Dồn biến 3 biến về $f(a, t, t)$
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-1] Trực tâm H, 6 tứ giác nội tiếp & Đường kính AA'
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Nền tảng · **Trọng số:** 1.5 – 2.0 điểm (Câu 3a–3b Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Khi có trực tâm $H$, lập tức khai thác $6$ tứ giác nội tiếp cơ bản ($AEHF, BCEF\dots$) để chuyển góc và kẻ đường kính $AA'$ tạo hình bình hành $BHCA'$ để nối $H$ với trung điểm $M_a$ của $BC$.
- **Lab / Trực quan:** `hh-1` — _Bật/tắt lớp Đường kính $AA'$ và Đối xứng của $H$ để thấy hình bình hành $BHCA'$ và $H, M_a, A'$ thẳng hàng._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Kẻ đường kính $AA'$ tạo hình bình hành $BHCA'$
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-2] Đường tròn 9 điểm Euler & Đường thẳng Euler
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Nền tảng · **Trọng số:** 1.5 – 2.0 điểm (Câu 3a–3b Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Đường tròn 9 điểm có tâm $N_9$ là trung điểm $OH$, bán kính $\frac{R}{2}$, đi qua $3$ chân đường cao, $3$ trung điểm cạnh và $3$ trung điểm $HA, HB, HC$; đồng thời $O, G, N_9, H$ thẳng hàng với $HG = 2GO$.
- **Lab / Trực quan:** `hh-1` — _Bật lớp Đường tròn 9 điểm Euler ($N_9$) và Đường thẳng Euler để thấy 9 điểm đặc biệt cùng nằm trên $(N_9; R/2)$ và $O, G, N_9, H$ thẳng hàng._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chứng minh $O, G, H$ thẳng hàng và $HG = 2GO$
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-3] Phương tích Tiếp tuyến – Cát tuyến & Tứ giác MCOD
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Nâng cao · **Trọng số:** 1.5 – 2.0 điểm (Câu 3a–3b Vòng 2 KHTN)
- **Tóm tắt 30s:** Từ tiếp tuyến $SA, SB$ ($M = SO \cap AB$) và cát tuyến $SCD$, luôn có bộ ba tích bằng nhau $SA^2 = SM \cdot SO = SC \cdot SD$, kéo theo $\triangle SMC \sim \triangle SDO$ và tứ giác $MCOD$ nội tiếp.
- **Lab / Trực quan:** `hh-2` — _Kéo điểm $S$ hoặc xoay cát tuyến $SCD$ để quan sát tích $SC \cdot SD = SM \cdot SO = SA^2$ và $4$ điểm $M, C, O, D$ luôn đồng viên._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chứng minh $MCOD$ nội tiếp trong 4 dòng
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-4] Hàng điểm điều hòa & Đường đối cực sơ cấp
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Nâng cao · **Trọng số:** 1.5 – 2.0 điểm (Câu 3b–3c Vòng 2 KHTN)
- **Tóm tắt 30s:** Khi thấy hai tiếp tuyến tại $C, D$ cắt nhau tại $K$, chứng minh $K \in AB$ bằng cách hạ $KH \perp SO$ và dùng $OH \cdot OS = ON \cdot OK = R^2 = OM \cdot OS$; còn hàng điểm điều hòa $(S,I;C,D)=-1$ chứng minh qua phân giác trong/ngoài tại $M$.
- **Lab / Trực quan:** `hh-2` — _Xoay cát tuyến $SCD$ và quan sát giao điểm $K$ của hai tiếp tuyến tại $C, D$ luôn trượt đúng trên đường thẳng $AB$, còn $(S, I; C, D)$ giữ tỉ lệ điều hòa._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Tính chất phân giác tạo hàng điểm điều hòa
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-5] Đường tròn Nội tiếp (I) & Bổ đề góc vuông EF
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Nâng cao · **Trọng số:** 1.5 – 2.0 điểm (Câu 3a–3b Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Khai thác hai tiếp tuyến bằng nhau từ mỗi đỉnh ($AE=AF=p-a$), góc tại tâm nội tiếp $\widehat{BIC} = 90^\circ + \frac{\widehat{A}}{2}$ và bổ đề góc vuông khi nối $BI, CI$ cắt $EF$.
- **Lab / Trực quan:** `hh-3` — _Kéo đỉnh $A$ để quan sát $I$ luôn là giao của $3$ đường phân giác và $\widehat{BMC} = \widehat{BNC} = 90^\circ$ không đổi._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Tính góc $\widehat{BIC}$ khi $\widehat{A} = 90^\circ$
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-6] Đường tròn Bàng tiếp (Iₐ), Định lý Đinh ba & Hệ thức Euler
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Nâng cao · **Trọng số:** 1.5 – 2.0 điểm (Câu 3b–3c Vòng 2 KHTN)
- **Tóm tắt 30s:** Điểm chính giữa $L$ của cung $BC$ không chứa $A$ là tâm đường tròn đi qua $4$ điểm $B, I, C, I_a$ ($LB = LC = LI = LI_a$); còn khi một đường tròn tiếp xúc $AB, AC$ và một đoạn $EF$, nó chính là đường tròn bàng tiếp góc $A$ của $\triangle AEF$.
- **Lab / Trực quan:** `hh-3` — _Quan sát mô hình đường tròn nội tiếp $(I)$ và đường tròn bàng tiếp $(I_a)$ cùng đối xứng qua điểm chính giữa cung $BC$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chứng minh Định lý Đinh ba $LB = LC = LI = LI_a$
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-10] Mô hình Hai đường tròn cắt nhau, tiếp xúc & Trục đẳng phương sơ cấp
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Nâng cao · **Trọng số:** 2.0 – 3.0 điểm (Câu Hình học Vòng 1 & Vòng 2 KHTN)
- **Tóm tắt 30s:** Hai đường tròn $(O), (O_1)$ cắt nhau tại $A, B$ có $OO_1 \perp AB$ tại trung điểm $M$ và dây chung $AB$ là cầu nối truyền góc; còn trục đẳng phương / $3$ dây chung đồng quy luôn chứng minh bằng định lý Pythagore $KO_1^2 - KO_2^2 = R_1^2 - R_2^2$.
- **Lab / Trực quan:** `hh-7-radical-axis` — _Di chuyển hai tâm $O, O_1$ và điểm $P$ để thấy dây chung $AB$ luôn vuông góc với $OO_1$ và truyền góc giúp $\triangle OBP \sim \triangle O_1BC$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chứng minh $KO_1^2 - KO_2^2 = R_1^2 - R_2^2$ bằng Pythagore
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-9] Định lý Menelaus, Định lý Ceva & Kỹ thuật tỉ số diện tích
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Phân loại 8–10 · **Trọng số:** 2.5 – 3.0 điểm (Câu III Vòng 1 & Vòng 2 KHTN)
- **Tóm tắt 30s:** Quy tỉ số đoạn thẳng về tích bằng $1$ (Menelaus / Ceva) hoặc quy về tỉ số diện tích các tam giác chung đáy / chung chiều cao; luôn chứng minh lại Menelaus, Ceva bằng đường song song (Thales) hoặc diện tích trước khi dùng.
- **Lab / Trực quan:** `hh-6-menelaus-ceva` — _Kéo điểm $P$ trên cung $QR$ để quan sát trực tâm $H, K$, hình bình hành $OHGK$ và hai đường $AX, PD$ luôn song song._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chứng minh Menelaus thuận trong 4 dòng
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-7] Điểm Miquel, Phép vị tự quay & Đường thẳng Simson
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 điểm (Câu 3c Vòng 2 KHTN)
- **Tóm tắt 30s:** Điểm Miquel $M$ là giao điểm của hai đường tròn $(PAD)$ và $(PBC)$, đóng vai trò tâm vị tự quay biến cặp cạnh đối này thành cặp cạnh đối kia ($\triangle MAB \sim \triangle MDC$); còn $3$ hình chiếu vuông góc từ $M \in (O)$ lên $3$ cạnh $\triangle ABC$ luôn thẳng hàng (đường thẳng Simson).
- **Lab / Trực quan:** `hh-4` — _Kéo điểm $P$ hoặc các đỉnh tứ giác để quan sát tâm vị tự quay $M$ (điểm Miquel) và cặp tam giác đồng dạng $\triangle MAB \sim \triangle MDC$._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chứng minh Đường thẳng Simson trong 4 dòng
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-11a] Đường đối trung (Symmedian) & Cặp đường đẳng giác
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Phân loại 8–10 · **Trọng số:** 2.0 – 2.5 điểm (Câu 3 Vòng 1 & Vòng 2 KHTN)
- **Tóm tắt 30s:** Hai tia đẳng giác trong $\widehat{BAC}$ giống như tia tới – tia phản xạ qua gương phẳng là tia phân giác $At$; đường đối trung (đẳng giác với trung tuyến $AM$) luôn đi qua giao điểm $T$ của hai tiếp tuyến tại $B, C$ của $(O)$ và chia $BC$ theo tỉ số $\frac{DB}{DC} = \frac{AB^2}{AC^2}$.
- **Lab / Trực quan:** `hh-8-symmedian` — _Kéo đỉnh $A$ để quan sát cặp tia đẳng giác đối xứng qua tia phân giác góc $A$, phép đối xứng qua $EF$ ($AE=AF$) và đường thẳng $A, K, T$ thẳng hàng._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chứng minh $AH$ và $AO$ là cặp tia đẳng giác
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-11b] Định lý & Bất đẳng thức Ptolemy (Ứng dụng Câu 3b–3c)
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 – 2.0 điểm (Câu 3b–3c Vòng 2 KHTN)
- **Tóm tắt 30s:** Với mọi tứ giác lồi $ABCD$, tổng hai tích cạnh đối luôn $\ge$ tích hai đường chéo ($AB \cdot CD + AD \cdot BC \ge AC \cdot BD$), và dấu bằng xảy ra khi và chỉ khi $ABCD$ nội tiếp.
- **Lab / Trực quan:** `hh-8-symmedian` — _Quan sát mô hình hình học và kiểm nghiệm mối liên hệ tích các cạnh đối với tích hai đường chéo của tứ giác nội tiếp._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Hình chữ nhật — Ptolemy biến thành Pythagore
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [hh-8] Điểm cố định, Đối xứng & Cực trị Hình học
- **Môn / Chuyên đề:** Hình học phẳng · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.0 – 1.5 điểm (Câu 3c Vòng 2 KHTN)
- **Tóm tắt 30s:** Để tìm điểm cố định khi $A$ chạy trên $(O)$, thử $A$ tại $2$ vị trí đặc biệt rồi chứng minh bằng tỉ số không đổi / trục đẳng phương / cộng góc; còn với bài đối xứng qua phân giác, lấy đối xứng trục qua $AD$ kết hợp đối xứng tâm qua trung điểm $A$ của $QR$.
- **Lab / Trực quan:** `hh-5` — _Kéo điểm $A$ di chuyển trên cung lớn $BC$ của $(O)$ để quan sát đường tròn $(AHM)$ luôn cắt $(O)$ tại $K$ và $KM$ đi qua điểm cố định._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Dùng đối xứng trục tìm đường đi ngắn nhất
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [th-1] Nguyên lý Dirichlet & Tam giác hóa đa giác
- **Môn / Chuyên đề:** Tổ hợp · **Mức độ:** Nền tảng · **Trọng số:** 1.0 điểm (Câu IV Vòng 1 KHTN)
- **Tóm tắt 30s:** Nếu xếp $n$ đối tượng vào $k$ chuồng thì có ít nhất $1$ chuồng chứa $\ge \lceil n/k \rceil$ đối tượng (hoặc tổng $S$ gồm $n$ số thì có số $\le S/n$); khi chia đa giác $k$ đỉnh có $n$ điểm trong thành các tam giác rời nhau, hãy đếm tổng góc theo $2$ cách.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Chọn $5$ số nguyên bất kỳ
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [th-2] Bất biến chẵn lẻ & Tô màu bàn cờ
- **Môn / Chuyên đề:** Tổ hợp · **Mức độ:** Nền tảng · **Trọng số:** 1.0 điểm (Câu IV Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Khi lặp lại một thao tác biến đổi bảng số hoặc lát gạch, hãy tìm đại lượng bất biến (chẵn lẻ, đồng dư, tổng trọng số các ô tô màu) để chứng minh "không thể" — nhưng luôn kiểm tra xem có chia khít bảng để dựng được hay không trước khi phản chứng.
- **Lab / Trực quan:** `comb-chessboard` — _Thử tô màu bàn cờ xen kẽ đen–trắng hoặc gán trọng số $\{1, -1, 0\}$ để quan sát tổng trọng số mỗi quân phủ không đổi sau từng bước._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): 5 công tắc đèn (Bất biến chẵn lẻ)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [th-3] Nguyên lý Cực hạn trên bảng ô vuông n × n
- **Môn / Chuyên đề:** Tổ hợp · **Mức độ:** Nâng cao · **Trọng số:** 1.0 điểm (Câu IV Vòng 2 KHTN)
- **Tóm tắt 30s:** Khi điền $1, 2, \dots, n^2$ vào bảng $n \times n$, giả sử phản chứng mọi cặp ô kề nhau chênh lệch $\le n - 1$, rồi chọn $k$ nhỏ nhất để $S_k = \{1..k\}$ lần đầu phủ kín $1$ hàng (hoặc $1$ cột) — $n - 1$ cột còn lại sẽ ép ra mâu thuẫn Dirichlet.
- **Lab / Trực quan:** `comb-chessboard` — _Trên bảng $n \times n$, đánh dấu lần lượt $S_k = \{1, 2, \dots, k\}$ và dừng ngay tại $k$ nhỏ nhất lần đầu phủ kín $1$ hàng hoặc $1$ cột để thấy $n - 1$ cặp ô kề nhau nhảy bậc._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Bảng $3 \times 3$ điền số $1..9$
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [th-4] Đếm bằng hai cách & Chia miền bằng đường thẳng
- **Môn / Chuyên đề:** Tổ hợp · **Mức độ:** Nâng cao · **Trọng số:** 1.0 điểm (Câu IV Vòng 1 & Vòng 2)
- **Tóm tắt 30s:** Đếm một tập hợp cặp $(x, y)$ theo 2 cách (theo hàng và theo cột) rồi so sánh cận trên với $\binom{n}{2}$; với bài toán tìm số đường thẳng ít nhất tách các điểm trên đường tròn, luôn chặn dưới bằng số cung đổi màu chia $2$ và chỉ ra cách vẽ cụ thể.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Bắt tay 2 chiều ($\sum \deg = 2|E|$)
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [th-7] Đơn biến (Monovariant) & Chiến thuật Trò chơi hai người
- **Môn / Chuyên đề:** Tổ hợp · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 – 2.0 điểm (Câu IV Vòng 1 & Câu cuối Vòng 2 KHTN)
- **Tóm tắt 30s:** Đơn biến là đại lượng thay đổi MỘT CHIỀU NGHIÊM NGẶT trên tập hữu hạn trạng thái khiến quá trình bắt buộc dừng lại; còn trong trò chơi hai người, hãy dùng chiến thuật đối xứng tâm/trục hoặc ghép cặp để luôn có nước đáp trả hợp lệ cho mọi nước đi của đối thủ.
- **Lab / Trực quan:** `comb-monovariant-game` — _Đặt đồng xu đầu tiên vào tâm $O$, sau đó chọn vị trí $M$ bất kỳ cho người chơi thứ hai để kiểm nghiệm nước đáp trả đối xứng $M'$ luôn hợp lệ ($MM' \ge 2r$)._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Trò chơi bốc sỏi $10$ viên
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [th-5] Mô hình hóa Đồ thị & Định lý Ramsey R(3,3) = 6
- **Môn / Chuyên đề:** Tổ hợp · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.0 điểm (Câu IV Vòng 2 KHTN)
- **Tóm tắt 30s:** Biến bài toán quan hệ giữa các cặp phần tử thành đồ thị tô $2$ màu Đỏ/Xanh; luôn có tam giác đơn sắc từ $6$ đỉnh ($R(3,3)=6$), và nếu không có tam giác đơn sắc với $5$ đỉnh thì mỗi đỉnh có đúng $2$ Đỏ, $2$ Xanh tạo thành chu trình $C_5$.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Bài toán $6$ người bạn ($R(3,3)=6$)
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [th-6] Cực trị Tổ hợp phân hoạch lớp đồng dư
- **Môn / Chuyên đề:** Tổ hợp · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.0 điểm (Câu 5 Vòng 2 KHTN)
- **Tóm tắt 30s:** Khi đếm bộ $3$ phần tử liên tiếp có ràng buộc thứ tự $i < j < k$, hãy tạm bỏ ràng buộc thứ tự để chặn trên bằng $\sum c_v c_{v+1} c_{v+2} \le S_0 S_1 S_2 \le (N/3)^3$, sau đó xếp dãy dấu bằng sao cho thứ tự $i < j < k$ tự động đúng.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Thử với dãy ngắn $N = 6$ phần tử
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [th-8] Hình học Tổ hợp (Bao lồi, Phủ hình, Cắt ghép & Điểm lưới)
- **Môn / Chuyên đề:** Tổ hợp · **Mức độ:** Phân loại 8–10 · **Trọng số:** 1.5 – 2.0 điểm (Câu IV Vòng 1 & Câu cuối Vòng 2 KHTN)
- **Tóm tắt 30s:** Bao lồi $\mathcal{H}$ (như sợi dây chun bọc quanh các cây đinh) giúp tách riêng điểm/cạnh ngoài cùng bằng đường thẳng dịch một khoảng an toàn $\frac{d_{\min}}{2} > 0$; còn bài toán phủ hình hay điểm lưới dùng chia lưới hình vuông nhỏ + Dirichlet.
- **Lab / Trực quan:** `comb-convex-hull` — _Kéo các điểm đỏ và xanh trên mặt phẳng để quan sát bao lồi $\mathcal{H}$ tự động bọc quanh tập điểm và đường thẳng dịch khoảng $\frac{d_{\min}}{2}$ tách điểm biên._
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Kéo dây chun Bao lồi tách $2$ đỏ và $3$ xanh
- **Ví dụ đề thật:** 2 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [tl-1] Chiến thuật phòng thi 120 phút, Trạm khóa điểm 8,5–9,5 & Checklist 12 lỗi mất điểm oan
- **Môn / Chuyên đề:** Chiến thuật & Casio · **Mức độ:** Nền tảng · **Trọng số:** Bảo toàn 8.5 – 9.5+ điểm toàn bài thi Toán Sở HN
- **Tóm tắt 30s:** Chia 120 phút thành 2 vòng ngăn bởi Trạm khóa điểm phút 78–85 (soát chặt 8,5 điểm nền từ Câu I đến IV.2b rồi mới chiến Câu V & IV.2c); với Chuyên KHTN (120p Vòng 1 / 150p Vòng 2), ưu tiên khóa 5,5–6,0đ từ Câu 1, 2a, 3a trước khi dồn lực câu phân loại.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): 3 phút đọc đề không cầm bút bắt bẫy
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

### [tl-2] Cẩm nang Bấm máy tính Casio thực chiến (fx-580VN X & fx-880BTG)
- **Môn / Chuyên đề:** Chiến thuật & Casio · **Mức độ:** Nền tảng · **Trọng số:** Kiểm chứng tức thì Câu II, Câu III & Soi điểm rơi Câu V
- **Tóm tắt 30s:** Dùng Casio làm "giám khảo chấm nháp": CALC tại $x = 2,345$ bắt lỗi rút gọn căn trong 10 giây; TABLE chỉ $f(x)$ (45 hàng trên 880BTG) soi điểm rơi Câu V và nghiệm nguyên; SOLVE dò nghiệm vô tỉ để nhân liên hợp.
- **Ví dụ Khởi động (Level 1):** Ví dụ Khởi động (Level 1): Bắt lỗi sai dấu rút gọn căn trong 10 giây
- **Ví dụ đề thật:** 1 bài · **Trắc nghiệm phản xạ:** 0 câu · **Bài tập tự luyện:** 2 bài

---
## Tổng hợp 40 Lab & Công cụ Trực quan hóa
1. **Số học & BĐT (10):** `euclid-bezout` (`sh-1`), `modulo-clock` (`sh-2`), `quadratic-residues` (`sh-3`), `square-squeeze` (`sh-4`), `lte-vp` (`sh-7`), `ord-cycle-wheel` (`sh-9a`), `amgm-rectangle` (`ds-3`), `reverse-amgm` (`ds-5`), `uct-tangent` (`ds-8a`), `conjugate-balancer` (`ds-9`).
2. **Hình học phẳng (8):** 5 mô hình động GeometryStudio (`hh-1`..`hh-5`) + `hh-6-menelaus-ceva` (`hh-9`), `hh-7-radical-axis` (`hh-10`), `hh-8-symmedian` (`hh-11a`, `hh-11b`).
3. **Tổ hợp (3):** `comb-chessboard` (`th-2`, `th-3`), `comb-monovariant-game` (`th-7`), `comb-convex-hull` (`th-8`).
4. **Toán Sở thực tế (13):** 11 sơ đồ `VisualDiagram` (`so-1`, `so-2`, `so-5`, `so-8`, `so-9`, `so-11`, `so-12`, `so-13`, `so-14`, `so-15`, `so-16`) + `trig-elevation` (`so-18`), `arc-sector-rotation` (`so-19a`, `so-19b`).
5. **Công cụ Ngữ văn (4):** `RhetoricMatrix` (`van-5`), `TemplateBuilder` (`van-7`), `OutlineStepper` (`van-8`), `van-2tier-builder` (`van-17`).
6. **Bấm giờ & Tính điểm (2):** Đồng hồ bấm giờ thi thử & Bộ tính điểm xét tuyển / Sổ tay lỗi sai (`LabTools`).
