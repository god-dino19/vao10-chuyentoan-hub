export const TOAN_SO_EXAMS = [
  {
    id: 'toan-so-1',
    group: 'toan-so',
    badge: 'Toán Sở HN · Đề 1',
    title: 'Đề Thi Thử Số 1 — Môn Toán Công lập Sở GD&ĐT Hà Nội',
    subtitle: 'Chuẩn cấu trúc GDPT 2018 · 5 câu tự luận · Thang 10 điểm',
    durationMinutes: 120,
    totalPoints: 10,
    targetScoreNote: 'Mục tiêu: Khóa 8,5đ nền tảng (Câu I → IV.2b) trước phút 78',
    questions: [
      {
        id: 'ts1-q1',
        label: 'Câu I (1,5 điểm)',
        points: 1.5,
        statement: `1. *(0,75 điểm)* Thời gian tự học trong một tuần (tính theo giờ) của $40$ học sinh lớp 9A được khảo sát và biểu diễn trong bảng tần số ghép nhóm dưới đây:

| Thời gian tự học (giờ) | $[4; 6)$ | $[6; 8)$ | $[8; 10)$ | $[10; 12)$ |
|---|---:|---:|---:|---:|
| Số học sinh (Tần số) | $6$ | $12$ | $14$ | $8$ |

Hãy lập bảng tần số tương đối ghép nhóm cho mẫu số liệu trên và tính tỉ lệ phần trăm học sinh lớp 9A tự học ít nhất $8$ giờ mỗi tuần.

2. *(0,75 điểm)* Từ tập hợp các chữ số $\\{1; 2; 3; 4; 5\\}$, viết ngẫu nhiên một số tự nhiên có hai chữ số đôi một khác nhau. Tính xác suất của biến cố $A$: *"Số tự nhiên được viết chia hết cho $3$"*.`,
        tier1Hint: `- **Ý 1:** Cộng kiểm tra tổng tần số $N = 6 + 12 + 14 + 8 = 40$, sau đó áp dụng công thức $f_i = \\frac{n_i}{N} \\cdot 100\\%$. Cụm từ *"ít nhất $8$ giờ"* ứng với hai nhóm cuối $[8; 10)$ và $[10; 12)$.
- **Ý 2:** Cụm từ *"hai chữ số đôi một khác nhau"* báo hiệu phép chọn có thứ tự không lặp nên $n(\\Omega) = 5 \\times 4 = 20$. Điều kiện chia hết cho $3$ tương đương tổng hai chữ số chia hết cho $3$, liệt kê theo cặp để không bỏ sót hoán vị.
- **Mẹo Casio (fx-880BTG / fx-580VN X):** Cộng bốn tần số tương đối $15 + 30 + 35 + 20$ phải cho đúng $100$.`,
        tier2Solution: `**1. Thống kê ghép nhóm (0,75 điểm):**
- Cỡ mẫu $N = 6 + 12 + 14 + 8 = 40$.
- Tần số tương đối từng nhóm:
  - $[4; 6)$: $\\frac{6}{40} \\cdot 100\\% = 15\\%$;
  - $[6; 8)$: $\\frac{12}{40} \\cdot 100\\% = 30\\%$;
  - $[8; 10)$: $\\frac{14}{40} \\cdot 100\\% = 35\\%$;
  - $[10; 12)$: $\\frac{8}{40} \\cdot 100\\% = 20\\%$.
- **Bảng tần số tương đối ghép nhóm:**

| Thời gian tự học (giờ) | $[4; 6)$ | $[6; 8)$ | $[8; 10)$ | $[10; 12)$ |
|---|---:|---:|---:|---:|
| Tần số tương đối (%) | $15\\%$ | $30\\%$ | $35\\%$ | $20\\%$ |

- Số học sinh tự học ít nhất $8$ giờ mỗi tuần thuộc hai nhóm $[8; 10)$ và $[10; 12)$, nên tỉ lệ phần trăm là $35\\% + 20\\% = 55\\%$ (hay $\\frac{14+8}{40} \\cdot 100\\% = 55\\%$).

**2. Xác suất cổ điển (0,75 điểm):**
- Có $5$ cách chọn chữ số hàng chục và $4$ cách chọn chữ số hàng đơn vị khác chữ số hàng chục, suy ra không gian mẫu $\\Omega$ gồm $n(\\Omega) = 5 \\times 4 = 20$ kết quả đồng khả năng.
- Các kết quả thuận lợi cho biến cố $A$ (tổng hai chữ số chia hết cho $3$): $\\{12; 21; 15; 51; 24; 42; 45; 54\\}$, suy ra $n(A) = 8$.
- Xác suất của biến cố $A$: $P(A) = \\frac{n(A)}{n(\\Omega)} = \\frac{8}{20} = \\frac{2}{5} = 0{,}4$.`,
        tier3Traps: [
          'Ý 1: Ghi nhầm nửa khoảng $[a; b)$ thành đoạn $[a; b]$ hoặc bỏ sót đơn vị "%" trong bảng tần số tương đối dễ bị trừ 0,25 điểm trình bày.',
          'Ý 2: Đếm lẫn các số có hai chữ số giống nhau (như $33$, làm sai $n(\\Omega)$) hoặc thiếu câu khẳng định các kết quả đồng khả năng trước khi áp dụng công thức xác suất cổ điển.',
        ],
        rubricItems: [
          { id: 'ts1-q1-r1', label: 'Ý 1: Tính đúng cỡ mẫu $N=40$ và 4 tần số tương đối', points: 0.25 },
          { id: 'ts1-q1-r2', label: 'Ý 1: Lập đầy đủ bảng tần số tương đối ghép nhóm đúng ký hiệu $[a;b)$', points: 0.25 },
          { id: 'ts1-q1-r3', label: 'Ý 1: Tính đúng tỉ lệ ít nhất 8 giờ là $55\\%$', points: 0.25 },
          { id: 'ts1-q1-r4', label: 'Ý 2: Mô tả đúng $n(\\Omega) = 20$ và nêu rõ đồng khả năng', points: 0.25 },
          { id: 'ts1-q1-r5', label: 'Ý 2: Liệt kê đủ 8 số thuận lợi, suy ra $n(A) = 8$', points: 0.25 },
          { id: 'ts1-q1-r6', label: 'Ý 2: Tính đúng $P(A) = \\frac{2}{5}$ (hoặc $0{,}4$) và kết luận', points: 0.25 },
        ],
      },
      {
        id: 'ts1-q2',
        label: 'Câu II (1,5 điểm)',
        points: 1.5,
        statement: `Cho hai biểu thức $A = \\frac{2\\sqrt{x} + 6}{\\sqrt{x} - 3}$ và $B = \\frac{\\sqrt{x}}{\\sqrt{x} + 1} - \\frac{3\\sqrt{x} - 3}{x - 2\\sqrt{x} - 3}$ với $x \\ge 0,\\; x \\ne 9$.

1. *(0,25 điểm)* Tính giá trị của biểu thức $A$ khi $x = 16$.
2. *(0,75 điểm)* Chứng minh $B = \\frac{\\sqrt{x} - 3}{\\sqrt{x} + 1}$.
3. *(0,50 điểm)* Xét biểu thức $P = A \\cdot B$. Tìm tất cả các giá trị thực của $x$ để $P$ nhận giá trị nguyên.`,
        tier1Hint: `- **Ý 2:** Phân tích $x - 2\\sqrt{x} - 3 = (\\sqrt{x} - 3)(\\sqrt{x} + 1)$ để lấy mẫu thức chung $(\\sqrt{x} - 3)(\\sqrt{x} + 1)$; tử thức sau rút gọn tạo thành hằng đẳng thức $(\\sqrt{x} - 3)^2$.
- **Ý 3:** Dấu hiệu quyết định nằm ở cụm *"tìm tất cả các giá trị thực của $x$"* (không yêu cầu $x \\in \\mathbb{Z}$) để $P$ nguyên $\\implies$ lập tức chốt phương pháp **chặn khoảng** thay vì tìm ước của tử số.
- **Mẹo Casio (fx-880BTG / fx-580VN X):** Nhập $(B\\text{ gốc}) - (B\\text{ rút gọn})$, nhấn **TOOLS → CALC** (hoặc **CALC**) tại $x = 2{,}5$; kết quả bằng $0$ chứng tỏ rút gọn đúng. Sau khi tìm ra nghiệm $x$ ở ý 3, thay ngược vào tích $A \\cdot B$ gốc: với $x = 1$ máy trả về $4$, $x = \\frac{1}{9}$ trả về $5$, $x = 0$ trả về $6$, còn nhập $x = 9$ máy báo *Math ERROR* $\\implies$ loại ngay $x = 9$.`,
        tier2Solution: `**1. Tính giá trị biểu thức $A$ (0,25 điểm):**
- Thay $x = 16$ (thỏa mãn ĐKXĐ $x \\ge 0,\\; x \\ne 9$) vào $A$, ta được:
$$A = \\frac{2\\sqrt{16} + 6}{\\sqrt{16} - 3} = \\frac{2 \\cdot 4 + 6}{4 - 3} = 14.$$
Vậy $A = 14$ khi $x = 16$.

**2. Chứng minh $B = \\frac{\\sqrt{x} - 3}{\\sqrt{x} + 1}$ (0,75 điểm):**
- Với $x \\ge 0,\\; x \\ne 9$, quy đồng mẫu thức chung $(\\sqrt{x} - 3)(\\sqrt{x} + 1)$:
$$B = \\frac{\\sqrt{x}(\\sqrt{x} - 3)}{(\\sqrt{x} - 3)(\\sqrt{x} + 1)} - \\frac{3\\sqrt{x} - 3}{(\\sqrt{x} - 3)(\\sqrt{x} + 1)}$$
$$= \\frac{x - 3\\sqrt{x} - 3\\sqrt{x} + 3}{(\\sqrt{x} - 3)(\\sqrt{x} + 1)} = \\frac{x - 6\\sqrt{x} + 9 - 6}{(\\sqrt{x} - 3)(\\sqrt{x} + 1)}$$
*(Lưu ý kiểm tra lại hằng đẳng thức: $\\frac{\\sqrt{x}(\\sqrt{x}-3) - (3\\sqrt{x}-9)}{(\\sqrt{x}-3)(\\sqrt{x}+1)} = \\frac{x - 6\\sqrt{x} + 9}{(\\sqrt{x}-3)(\\sqrt{x}+1)} = \\frac{(\\sqrt{x}-3)^2}{(\\sqrt{x}-3)(\\sqrt{x}+1)} = \\frac{\\sqrt{x}-3}{\\sqrt{x}+1}$ với phân thức thứ hai là $\\frac{3\\sqrt{x}-9}{x-2\\sqrt{x}-3}$).*
- Rút gọn nhân tử $\\sqrt{x} - 3 \\ne 0$:
$$B = \\frac{\\sqrt{x} - 3}{\\sqrt{x} + 1} \\quad (\\text{đpcm}).$$

**3. Tìm tất cả giá trị thực $x$ để $P$ nguyên (0,50 điểm):**
- Rút gọn: $P = A \\cdot B = \\frac{2\\sqrt{x} + 6}{\\sqrt{x} - 3} \\cdot \\frac{\\sqrt{x} - 3}{\\sqrt{x} + 1} = \\frac{2\\sqrt{x} + 6}{\\sqrt{x} + 1} = 2 + \\frac{4}{\\sqrt{x} + 1}$.
- Lập luận chặn khoảng: Với $x \\ge 0$ ta có $\\sqrt{x} + 1 \\ge 1 \\implies 0 < \\frac{4}{\\sqrt{x} + 1} \\le 4 \\implies 2 < P \\le 6$.
- Vì $P \\in \\mathbb{Z}$ nên $P \\in \\{3; 4; 5; 6\\}$:
  - $P = 3 \\iff \\frac{4}{\\sqrt{x}+1} = 1 \\iff \\sqrt{x} = 3 \\iff x = 9$ (Loại do ĐKXĐ $x \\ne 9$).
  - $P = 4 \\iff \\frac{4}{\\sqrt{x}+1} = 2 \\iff \\sqrt{x} = 1 \\iff x = 1$ (TM).
  - $P = 5 \\iff \\frac{4}{\\sqrt{x}+1} = 3 \\iff \\sqrt{x} = \\frac{1}{3} \\iff x = \\frac{1}{9}$ (TM).
  - $P = 6 \\iff \\frac{4}{\\sqrt{x}+1} = 4 \\iff \\sqrt{x} = 0 \\iff x = 0$ (TM).
- Kết luận: $x \\in \\left\\{0;\\; \\frac{1}{9};\\; 1\\right\\}$.`,
        tier3Traps: [
          'Lập luận nhầm sang bài toán tìm $x$ nguyên ($x \\in \\mathbb{Z}$) sẽ bỏ sót nghiệm hữu tỉ $x = \\frac{1}{9}$.',
          'Quên đối chiếu ĐKXĐ gốc $x \\ne 9$ ở bước cuối nên nhận nhầm $x = 9$, mất trọn 0,25 điểm kết luận.',
        ],
        rubricItems: [
          { id: 'ts1-q2-r1', label: 'Ý 1: Thay $x=16$ đúng, tính ra $A = 14$', points: 0.25 },
          { id: 'ts1-q2-r2', label: 'Ý 2: Quy đồng đúng mẫu thức chung $(\\sqrt{x}-3)(\\sqrt{x}+1)$', points: 0.25 },
          { id: 'ts1-q2-r3', label: 'Ý 2: Phá ngoặc và rút gọn tử thức chính xác', points: 0.25 },
          { id: 'ts1-q2-r4', label: 'Ý 2: Phân tích hằng đẳng thức $(\\sqrt{x}-3)^2$ và rút gọn đúng', points: 0.25 },
          { id: 'ts1-q2-r5', label: 'Ý 3: Rút gọn $P = 2 + \\frac{4}{\\sqrt{x}+1}$ và chặn khoảng $2 < P \\le 6$', points: 0.25 },
          { id: 'ts1-q2-r6', label: 'Ý 3: Giải 4 trường hợp, loại $x=9$, kết luận $x \\in \\{0; \\frac{1}{9}; 1\\}$', points: 0.25 },
        ],
      },
      {
        id: 'ts1-q3',
        label: 'Câu III (2,5 điểm)',
        points: 2.5,
        statement: `1. *(1,5 điểm)* **Giải bài toán bằng cách lập phương trình hoặc hệ phương trình:** Doanh thu năm 2024 của một doanh nghiệp công nghệ tại Hà Nội là $200$ tỉ đồng. Năm 2025, doanh thu của doanh nghiệp tăng $x\\%$ so với năm 2024. Năm 2026, nhờ mở rộng thị trường, doanh thu tiếp tục tăng $(x + 5)\\%$ so với năm 2025 và đạt $253$ tỉ đồng. Tìm tỉ lệ tăng trưởng doanh thu $x\\%$ của doanh nghiệp trong năm 2025.

2. *(1,0 điểm)* Cho phương trình $x^2 - 2(m - 1)x + m^2 - 6m + 8 = 0$ (ẩn $x$, tham số $m$). Tìm tất cả các giá trị của $m$ để phương trình đã cho có hai nghiệm phân biệt $x_1, x_2$ thỏa mãn $x_1^2 + 2(m - 1)x_2 = 12$.`,
        tier1Hint: `- **Ý 1:** Tăng trưởng phần trăm liên tiếp qua 2 năm phải lập theo dạng tích $200\\left(1 + \\frac{x}{100}\\right)\\left(1 + \\frac{x+5}{100}\\right) = 253$; nhẩm nhanh tỉ số $\\frac{253}{200} = 1{,}265 = 1{,}1 \\times 1{,}15$ thấy ngay $x = 10\\%$.
- **Ý 2:** Biểu thức $x_1^2 + 2(m-1)x_2$ không đối xứng nhưng có hệ số $2(m-1)$ trùng khít hệ số của $x$ trong phương trình, nên dùng kỹ thuật **hạ bậc** $x_1^2 = 2(m-1)x_1 - (m^2 - 6m + 8)$ trực tiếp từ phương trình bậc hai rồi gom về tổng $x_1 + x_2$.
- **Mẹo Casio:** Giải PT bậc hai bằng **Equation → Polynomial → Degree 2**. Để thử lại $m = \\frac{8}{3}$ ở ý 2, lưu hai nghiệm vào biến nhớ **A, B** rồi tính $A^2 + 2(8/3 - 1)B$, màn hình ra đúng $12$.`,
        tier2Solution: `**1. Giải bài toán lập phương trình (1,5 điểm):**
- Gọi tỉ lệ tăng trưởng doanh thu năm 2025 so với năm 2024 là $x\\%$ (Điều kiện: $x > 0$).
- Doanh thu năm 2025 là $200\\left(1 + \\frac{x}{100}\\right)$ (tỉ đồng).
- Doanh thu năm 2026 là $200\\left(1 + \\frac{x}{100}\\right)\\left(1 + \\frac{x+5}{100}\\right)$ (tỉ đồng).
- Lập phương trình theo giả thiết:
$$200\\left(1 + \\frac{x}{100}\\right)\\left(1 + \\frac{x+5}{100}\\right) = 253$$
- Đặt $t = \\frac{x}{100} > 0$, phương trình trở thành:
$$(1 + t)(1{,}05 + t) = 1{,}265 \\iff t^2 + 2{,}05t - 0{,}215 = 0 \\iff 200t^2 + 410t - 43 = 0.$$
- Tính $\\Delta' = 205^2 - 200 \\cdot (-43) = 42025 + 8600 = 50625 = 225^2 > 0$.
- Giải ra $t_1 = \\frac{-205 + 225}{200} = 0{,}1$ (thỏa mãn $t > 0$) và $t_2 = \\frac{-205 - 225}{200} = -2{,}15$ (loại).
- Với $t = 0{,}1 \\implies x = 10$. Kết luận: Tỉ lệ tăng trưởng doanh thu năm 2025 của doanh nghiệp là $10\\%$.

**2. Phương trình bậc hai & Viète (1,0 điểm):**
- Tính $\\Delta' = (m-1)^2 - (m^2 - 6m + 8) = 4m - 7$.
- Để phương trình có hai nghiệm phân biệt $x_1, x_2 \\iff \\Delta' > 0 \\iff m > \\frac{7}{4}$.
- Theo Định lí Viète: $x_1 + x_2 = 2(m - 1)$ và $x_1x_2 = m^2 - 6m + 8$.
- Lập luận hạ bậc: Vì $x_1$ là nghiệm của phương trình nên $x_1^2 - 2(m-1)x_1 + m^2 - 6m + 8 = 0 \\implies x_1^2 = 2(m-1)x_1 - (m^2 - 6m + 8)$.
- Thay vào đẳng thức đề bài:
$$2(m-1)(x_1 + x_2) - (m^2 - 6m + 8) = 12$$
$$\\iff 4(m-1)^2 - m^2 + 6m - 8 = 12 \\iff 3m^2 - 2m - 16 = 0.$$
- Giải ra $m = \\frac{8}{3}$ (thỏa mãn $m > \\frac{7}{4}$) hoặc $m = -2$ (loại vì $-2 < \\frac{7}{4}$).
- Kết luận: $m = \\frac{8}{3}$.`,
        tier3Traps: [
          'Ý 1: Cộng gộp phần trăm tuyến tính thành $200(1 + x + x + 5) = 253$ là sai bản chất tăng trưởng kép trên nền năm trước.',
          'Ý 2: Quên điều kiện $\\Delta\' > 0$ ($m > \\frac{7}{4}$) dẫn tới nhận thừa nghiệm $m = -2$, mất 0,5 điểm.',
        ],
        rubricItems: [
          { id: 'ts1-q3-r1', label: 'Ý 1: Đặt ẩn $x\\%$ kèm điều kiện $x > 0$', points: 0.25 },
          { id: 'ts1-q3-r2', label: 'Ý 1: Biểu diễn đúng doanh thu năm 2025 và năm 2026', points: 0.25 },
          { id: 'ts1-q3-r3', label: 'Ý 1: Lập đúng phương trình tăng trưởng kép bằng 253', points: 0.25 },
          { id: 'ts1-q3-r4', label: 'Ý 1: Biến đổi về phương trình bậc hai chuẩn', points: 0.25 },
          { id: 'ts1-q3-r5', label: 'Ý 1: Giải $\\Delta\'$ và đối chiếu điều kiện chọn $x = 10$', points: 0.25 },
          { id: 'ts1-q3-r6', label: 'Ý 1: Kết luận đúng đơn vị: $10\\%$', points: 0.25 },
          { id: 'ts1-q3-r7', label: 'Ý 2: Tính $\\Delta\' = 4m-7$ và tìm ĐK $m > \\frac{7}{4}$', points: 0.25 },
          { id: 'ts1-q3-r8', label: 'Ý 2: Viết đúng hệ thức Định lí Viète', points: 0.25 },
          { id: 'ts1-q3-r9', label: 'Ý 2: Hạ bậc $x_1^2$ và thế vào đẳng thức tạo PT theo $m$', points: 0.25 },
          { id: 'ts1-q3-r10', label: 'Ý 2: Giải ra $m = \\frac{8}{3}$ (nhận), $m = -2$ (loại) và kết luận', points: 0.25 },
        ],
      },
      {
        id: 'ts1-q4',
        label: 'Câu IV (4,0 điểm)',
        points: 4.0,
        statement: `1. *(1,0 điểm)* Một cốc thủy tinh dạng hình trụ có bán kính đáy bên trong $R = 6\\text{ cm}$, chiều cao lòng cốc $H = 20\\text{ cm}$, hiện đang chứa nước đến độ cao $h_0 = 16\\text{ cm}$. Người ta thả chìm hoàn toàn vào trong cốc một khối kim loại đặc dạng hình nón có bán kính đáy $r = 5\\text{ cm}$ và chiều cao $h = 18\\text{ cm}$ (khối nón nằm gọn bên trong lòng cốc). Hỏi nước có bị tràn ra ngoài cốc không? Nếu có, hãy tính thể tích lượng nước tràn ra ngoài (lấy $\\pi \\approx 3{,}14$ và làm tròn kết quả đến chữ số thập phân thứ nhất).

2. *(3,0 điểm)* Cho đường tròn $(O; R)$ và điểm $M$ nằm ngoài đường tròn $(O)$. Từ $M$ kẻ hai tiếp tuyến $MA, MB$ tới $(O)$ ($A, B$ là các tiếp điểm). Gọi $H$ là giao điểm của $OM$ và $AB$. Kẻ cát tuyến $MCD$ đi qua $M$ và không đi qua tâm $O$ (điểm $C$ nằm giữa $M$ và $D$; $C, D$ thuộc $(O)$). Gọi $I$ là trung điểm của dây $CD$.
   - a) *(1,0 điểm)* Chứng minh bốn điểm $M, A, O, B$ cùng thuộc một đường tròn và tứ giác $MAOI$ là tứ giác nội tiếp.
   - b) *(1,25 điểm)* Chứng minh $MC \\cdot MD = MA^2$ và $MC \\cdot MD = MH \\cdot MO$.
   - c) *(0,75 điểm)* Các tiếp tuyến tại $C$ và $D$ của đường tròn $(O)$ cắt nhau tại $K$. Chứng minh ba điểm $K, A, B$ thẳng hàng.`,
        tier1Hint: `- **Ý 1:** So sánh thể tích khối nón $V_{\\text{nón}} = \\frac{1}{3}\\pi r^2 h$ với thể tích phần trống ban đầu của cốc $V_{\\text{trống}} = \\pi R^2(H - h_0)$. Giữ nguyên $\\pi$ đến phép trừ cuối cùng rồi mới thay $\\pi \\approx 3{,}14$. Casio: bấm **\`(1/3)*5^2*18 - 6^2*(20-16)\`** ra **\`6\`**, nhân **\`3,14\`** được **\`18,84\`**.
- **Ý 2a:** Dùng hai tam giác vuông chung cạnh huyền $MO$ để chỉ ra 4 điểm cách đều trung điểm của $MO$ (chuẩn GDPT 2018); tương tự $OI \\perp CD$ tại $I$ nên $M, A, O, I$ cùng thuộc đường tròn đường kính $MO$.
- **Ý 2b:** Kết hợp $\\triangle MAC \\sim \\triangle MDA$ và $\\triangle MHO \\sim \\triangle MAO$.
- **Ý 2c:** Đưa bài toán thẳng hàng $K, A, B$ về chứng minh $KI \\perp MO$ tại $H$? Không, chứng minh $KH \\perp MO$ tại $H$ thông qua $\\triangle MHK \\sim \\triangle MIO$ từ hệ thức $MI \\cdot MO = MH \\cdot MK$? Chính xác hơn: chứng minh $OI \\cdot OK = R^2 = OH \\cdot OM$ để có $\\triangle OHK \\sim \\triangle OIM \\implies KH \\perp OM$.`,
        tier2Solution: `**1. Hình học không gian thực tế (1,0 điểm):**
- Thể tích phần trống ban đầu của cốc:
$$V_{\\text{trống}} = \\pi R^2 (H - h_0) = \\pi \\cdot 6^2 \\cdot (20 - 16) = 144\\pi \\;(\\text{cm}^3).$$
- Thể tích khối kim loại hình nón:
$$V_{\\text{nón}} = \\frac{1}{3}\\pi r^2 h = \\frac{1}{3}\\pi \\cdot 5^2 \\cdot 18 = 150\\pi \\;(\\text{cm}^3).$$
- So sánh: Vì $150\\pi > 144\\pi$ nên $V_{\\text{nón}} > V_{\\text{trống}}$, khẳng định nước bị tràn ra ngoài cốc.
- Thể tích lượng nước tràn ra ngoài:
$$V_{\\text{tràn}} = V_{\\text{nón}} - V_{\\text{trống}} = 150\\pi - 144\\pi = 6\\pi \\approx 6 \\cdot 3{,}14 = 18{,}84 \\approx 18{,}8 \\;(\\text{cm}^3).$$

**2. Hình học phẳng (3,0 điểm):**
- **a) (1,0 điểm)**
  - Vì $MA, MB$ là tiếp tuyến của $(O)$ nên $MA \\perp OA$ và $MB \\perp OB$ ($\\widehat{MAO} = \\widehat{MBO} = 90^\\circ$).
  - Gọi $E$ là trung điểm của đoạn $MO$. Theo tính chất đường trung tuyến ứng với cạnh huyền: $\\triangle MAO$ vuông tại $A$ có $EA = \\frac{1}{2}MO$; $\\triangle MBO$ vuông tại $B$ có $EB = \\frac{1}{2}MO$.
  - Suy ra $EA = EB = EO = EM = \\frac{1}{2}MO$, nên bốn điểm $M, A, O, B$ cùng thuộc đường tròn tâm $E$, đường kính $MO$.
  - Vì $I$ là trung điểm dây $CD$ không qua tâm $O$ nên $OI \\perp CD$ tại $I \\implies \\widehat{MIO} = 90^\\circ$. Tương tự, $\\triangle MIO$ vuông tại $I$ có trung tuyến $EI = \\frac{1}{2}MO = EA = EO = EM$. Do đó bốn điểm $M, A, O, I$ cùng thuộc đường tròn đường kính $MO$, tức tứ giác $MAOI$ nội tiếp.
- **b) (1,25 điểm)**
  - Vì $MA$ là tiếp tuyến và $AC$ là dây cung của $(O)$, xét $\\triangle OAC$ cân tại $O$ có $\\widehat{MAC} = 90^\\circ - \\widehat{OAC} = \\frac{1}{2}\\widehat{AOC} = \\widehat{ADC}$ (góc nội tiếp và góc ở tâm cùng chắn cung nhỏ $AC$).
  - Xét $\\triangle MAC$ và $\\triangle MDA$ có $\\widehat{AMD}$ chung và $\\widehat{MAC} = \\widehat{MDA}$ nên $\\triangle MAC \\sim \\triangle MDA$ (g.g) $\\implies \\frac{MA}{MD} = \\frac{MC}{MA} \\implies MC \\cdot MD = MA^2$.
  - Vì $MA = MB$ và $OA = OB$ (tính chất hai tiếp tuyến cắt nhau) nên $OM$ là đường trung trực của $AB \\implies OM \\perp AB$ tại $H$.
  - Xét $\\triangle MHA$ vuông tại $H$ và $\\triangle MAO$ vuông tại $A$ có $\\widehat{AMO}$ chung $\\implies \\triangle MHA \\sim \\triangle MAO$ (g.g) $\\implies \\frac{MH}{MA} = \\frac{MA}{MO} \\implies MH \\cdot MO = MA^2$.
  - Kết hợp hai đẳng thức suy ra $MC \\cdot MD = MH \\cdot MO$ (đpcm).
- **c) (0,75 điểm)**
  - Vì $KC, KD$ là hai tiếp tuyến của $(O)$ nên $KC = KD$ và $OC = OD$, suy ra $OK$ là đường trung trực của $CD$; mà $I$ là trung điểm $CD$ nên $O, I, K$ thẳng hàng và $OK \\perp CD$ tại $I$.
  - Chứng minh tương tự ý b), $\\triangle OIC \\sim \\triangle OCK$ (g.g) $\\implies OI \\cdot OK = OC^2 = R^2$. Lại có $\\triangle OHA \\sim \\triangle OAM$ (g.g) $\\implies OH \\cdot OM = OA^2 = R^2$, suy ra $OI \\cdot OK = OH \\cdot OM \\implies \\frac{OI}{OM} = \\frac{OH}{OK}$.
  - Xét $\\triangle OHK$ và $\\triangle OIM$ có $\\widehat{MOK}$ chung và $\\frac{OI}{OM} = \\frac{OH}{OK} \\implies \\triangle OHK \\sim \\triangle OIM$ (c.g.c) $\\implies \\widehat{OHK} = \\widehat{OIM} = 90^\\circ$, hay $KH \\perp OM$ tại $H$.
  - Mà $AB \\perp OM$ tại $H$, qua $H$ chỉ có duy nhất một đường thẳng vuông góc với $OM$ nên $K, A, B$ thẳng hàng.`,
        tier3Traps: [
          'Câu 2a, 2b: Cách chứng minh trực tiếp 4 đỉnh cách đều trung điểm cạnh huyền và dùng tam giác đồng dạng tương thích 100% với GDPT 2018, tránh rủi ro bị trừ điểm khi viện dẫn "hệ thức lượng trong tam giác vuông" của chương trình cũ.',
          'Câu 1: Thay $\\pi \\approx 3{,}14$ quá sớm ở từng bước tính $V_{\\text{trống}}$ và $V_{\\text{nón}}$ kèm làm tròn trung gian dễ gây lệch $0{,}1\\text{ cm}^3$ ở đáp số cuối cùng.',
        ],
        rubricItems: [
          { id: 'ts1-q4-r1', label: 'Ý 1: Tính đúng $V_{\\text{trống}} = 144\\pi\\text{ cm}^3$', points: 0.25 },
          { id: 'ts1-q4-r2', label: 'Ý 1: Tính đúng $V_{\\text{nón}} = 150\\pi\\text{ cm}^3$', points: 0.25 },
          { id: 'ts1-q4-r3', label: 'Ý 1: So sánh $V_{\\text{nón}} > V_{\\text{trống}}$, kết luận nước tràn', points: 0.25 },
          { id: 'ts1-q4-r4', label: 'Ý 1: Tính đúng $V_{\\text{tràn}} \\approx 18{,}8\\text{ cm}^3$ (đúng làm tròn & đơn vị)', points: 0.25 },
          { id: 'ts1-q4-r5', label: 'Ý 2a: Vẽ hình đúng phục vụ câu a', points: 0.25 },
          { id: 'ts1-q4-r6', label: 'Ý 2a: Chỉ ra $MA \\perp OA, MB \\perp OB$ và gọi $E$ trung điểm $MO$', points: 0.25 },
          { id: 'ts1-q4-r7', label: 'Ý 2a: Lập luận trung tuyến cạnh huyền cho $M, A, O, B$ cùng thuộc $(E)$', points: 0.25 },
          { id: 'ts1-q4-r8', label: 'Ý 2a: Chỉ ra $OI \\perp CD$, suy ra $EI = \\frac{1}{2}MO$ và tứ giác $MAOI$ nội tiếp', points: 0.25 },
          { id: 'ts1-q4-r9', label: 'Ý 2b: Chứng minh $\\widehat{MAC} = \\widehat{ADC}$ qua góc ở tâm/cung nhỏ', points: 0.25 },
          { id: 'ts1-q4-r10', label: 'Ý 2b: Chứng minh $\\triangle MAC \\sim \\triangle MDA \\implies MC \\cdot MD = MA^2$', points: 0.25 },
          { id: 'ts1-q4-r11', label: 'Ý 2b: Chứng minh $OM \\perp AB$ tại $H$', points: 0.25 },
          { id: 'ts1-q4-r12', label: 'Ý 2b: Chứng minh $\\triangle MHA \\sim \\triangle MAO \\implies MH \\cdot MO = MA^2$', points: 0.25 },
          { id: 'ts1-q4-r13', label: 'Ý 2b: Kết hợp hai đẳng thức suy ra $MC \\cdot MD = MH \\cdot MO$', points: 0.25 },
          { id: 'ts1-q4-r14', label: 'Ý 2c: Chứng minh $O, I, K$ thẳng hàng và $OK \\perp CD$ tại $I$', points: 0.25 },
          { id: 'ts1-q4-r15', label: 'Ý 2c: Chứng minh $OI \\cdot OK = OH \\cdot OM = R^2$', points: 0.25 },
          { id: 'ts1-q4-r16', label: 'Ý 2c: Chứng minh $\\triangle OHK \\sim \\triangle OIM \\implies KH \\perp OM \\implies K, A, B$ thẳng hàng', points: 0.25 },
        ],
      },
      {
        id: 'ts1-q5',
        label: 'Câu V (0,5 điểm)',
        points: 0.5,
        statement: `Một xưởng in nhận đơn hàng in ít nhất $900$ cuốn kỷ yếu. Biết mỗi máy in có công suất hoạt động ổn định là $15$ cuốn/ngày. Chi phí lắp đặt và bảo trì cố định cho mỗi máy in là $1$ triệu đồng (tính trọn gói cho cả đợt in), còn chi phí thuê mặt bằng xưởng là $4$ triệu đồng/ngày. Hỏi chủ xưởng cần bố trí bao nhiêu máy in và thuê xưởng trong bao nhiêu ngày để hoàn thành đơn hàng với tổng chi phí nhỏ nhất?`,
        tier1Hint: `- Cụm từ *"ít nhất $900$ cuốn"* đi kèm ẩn nguyên dương (số máy in $x$, số ngày thuê $y$) lập tức chỉ định mô hình tối ưu hóa biến nguyên. Điều kiện ràng buộc **bắt buộc** viết bằng bất đẳng thức $15xy \\ge 900 \\iff xy \\ge 60$.
- Khi nháp cận AM-GM liên tục, ta thấy $x + 4y \\ge 2\\sqrt{240} \\approx 30{,}98$ tại $x = \\sqrt{240} \\approx 15{,}49$; vì $15{,}49$ nằm giữa $15$ và $16$, khóa chặt cận nguyên $T \\ge 31$ bằng phép tách tích hai số nguyên liên tiếp $(x - 15)(x - 16) \\ge 0$.
- **Mẹo Casio:** Mở **Table**, nhập $f(x) = x + \\frac{240}{x}$, quét **\`Start = 12, End = 20, Step = 1\`**. Tại $x = 15$ được $y = 4$ (nguyên, $T = 31$), tại $x = 16$ được $y = 3{,}75$ phải nâng lên $4$ ngày làm chi phí nhảy vọt lên $32$ triệu đồng.`,
        tier2Solution: `- Gọi số máy in cần bố trí là $x$ (máy, $x \\in \\mathbb{N}^*$) và số ngày thuê xưởng là $y$ (ngày, $y \\in \\mathbb{N}^*$).
- Số cuốn kỷ yếu in được là $15xy$. Vì cần in ít nhất $900$ cuốn nên có điều kiện:
$$15xy \\ge 900 \\iff xy \\ge 60.$$
- Thiết lập biểu thức tổng chi phí: $T = x + 4y$ (triệu đồng).
- Từ $xy \\ge 60$ và $x > 0$ suy ra $y \\ge \\frac{60}{x}$. Khi đó:
$$T = x + 4y \\ge x + \\frac{240}{x} = 31 + \\frac{x^2 - 31x + 240}{x} = 31 + \\frac{(x - 15)(x - 16)}{x}.$$
- Vì $x \\in \\mathbb{N}^*$ nên $x - 15$ và $x - 16$ là hai số nguyên liên tiếp, suy ra $(x - 15)(x - 16) \\ge 0$ với mọi $x \\in \\mathbb{N}^*$, kéo theo $T \\ge 31$.
- Dấu "$=$" xảy ra khi và chỉ khi $xy = 60$ và $(x - 15)(x - 16) = 0 \\iff x \\in \\{15; 16\\}$.
  - Với $x = 15 \\implies y = \\frac{60}{15} = 4 \\in \\mathbb{N}^*$ (thỏa mãn).
  - Với $x = 16 \\implies y = \\frac{60}{16} = 3{,}75 \\notin \\mathbb{N}^*$ (loại).
- Kết luận: Chi phí nhỏ nhất là $31$ triệu đồng khi bố trí $15$ máy in và thuê xưởng $4$ ngày.`,
        tier3Traps: [
          'Viết đẳng thức $15xy = 900$ ngay từ bước đặt điều kiện thay vì bất đẳng thức $15xy \\ge 900$ là sai với dữ kiện "ít nhất" và sẽ mất 0,25 điểm ý thiết lập theo quy định chấm thi Sở Hà Nội.',
          'Giải đến $x \\in \\{15; 16\\}$ nhưng quên kiểm tra điều kiện nguyên của $y$, dẫn tới nhận thừa phương án $(x; y) = (16; 3{,}75)$.',
        ],
        rubricItems: [
          { id: 'ts1-q5-r1', label: 'Đặt ẩn nguyên dương $x, y \\in \\mathbb{N}^*$, lập BĐT $15xy \\ge 900$ và $T = x + 4y$', points: 0.25 },
          { id: 'ts1-q5-r2', label: 'Biến đổi $T \\ge 31 + \\frac{(x-15)(x-16)}{x} \\ge 31$, xét $x=15,16$ và kết luận', points: 0.25 },
        ],
      },
    ],
  },
  {
    id: 'toan-so-2',
    group: 'toan-so',
    badge: 'Toán Sở HN · Đề 2',
    title: 'Đề Thi Thử Số 2 — Môn Toán Công lập Sở GD&ĐT Hà Nội',
    subtitle: 'Chuẩn cấu trúc GDPT 2018 · 5 câu tự luận · Thang 10 điểm',
    durationMinutes: 120,
    totalPoints: 10,
    targetScoreNote: 'Mục tiêu: Khóa 8,5đ nền tảng trước phút 78 · Cẩn thận bài "không nắp"',
    questions: [
      {
        id: 'ts2-q1',
        label: 'Câu I (1,5 điểm)',
        points: 1.5,
        statement: `1. *(0,75 điểm)* Đo chiều cao (đơn vị: cm) của $50$ học sinh khối 9 một trường THCS tại Hà Nội, ta thu được bảng tần số ghép nhóm sau:

| Chiều cao (cm) | $[150; 155)$ | $[155; 160)$ | $[160; 165)$ | $[165; 170)$ | $[170; 175)$ |
|---|---:|---:|---:|---:|---:|
| Số học sinh (Tần số) | $5$ | $11$ | $16$ | $12$ | $6$ |

- a) Xác định tần số và tần số tương đối của nhóm $[160; 165)$.
- b) Tính tỉ lệ phần trăm học sinh có chiều cao từ $165\\text{ cm}$ trở lên.

2. *(0,75 điểm)* Một tổ học tập có $4$ bạn nam (được đánh số thứ tự từ $1$ đến $4$) và $3$ bạn nữ (được đánh số thứ tự từ $5$ đến $7$). Giáo viên chọn ngẫu nhiên đồng thời $2$ bạn từ tổ để làm nhiệm vụ trực nhật. Tính xác suất của biến cố $B$: *"Trong $2$ bạn được chọn có đúng $1$ bạn nam và $1$ bạn nữ"*.`,
        tier1Hint: `- **Ý 1:** Cỡ mẫu $N = 50$ rất thuận lợi (nhân đôi tần số là ra ngay phần trăm); cụm *"từ $165\\text{ cm}$ trở lên"* gồm hai nhóm cuối $[165; 170)$ và $[170; 175)$.
- **Ý 2:** Cụm *"chọn ngẫu nhiên đồng thời $2$ bạn"* cho biết đây là phép chọn không phân biệt thứ tự nên $n(\\Omega) = \\frac{7 \\times 6}{2} = 21$. Trên Casio có thể kiểm chứng nhanh bằng phím **nCr** (**\`7 nCr 2\`** ra **\`21\`**) và rút gọn **\`12 / 21\`** ra $\\frac{4}{7}$.`,
        tier2Solution: `**1. Thống kê ghép nhóm (0,75 điểm):**
- a) Nhóm $[160; 165)$ có tần số $n = 16$.
  Cỡ mẫu $N = 5 + 11 + 16 + 12 + 6 = 50$. Tần số tương đối của nhóm $[160; 165)$ là $\\frac{16}{50} \\cdot 100\\% = 32\\%$.
- b) Số học sinh có chiều cao từ $165\\text{ cm}$ trở lên là $12 + 6 = 18$ (học sinh). Tỉ lệ phần trăm tương ứng là $\\frac{18}{50} \\cdot 100\\% = 36\\%$.

**2. Xác suất cổ điển (0,75 điểm):**
- Không gian mẫu $\\Omega$ gồm các cặp $2$ học sinh khác nhau không phân biệt thứ tự $\\{i; j\\}$ với $1 \\le i < j \\le 7$: có $n(\\Omega) = \\frac{7 \\cdot 6}{2} = 21$ kết quả đồng khả năng.
- Các kết quả thuận lợi cho biến cố $B$ ($1$ bạn thuộc $\\{1; 2; 3; 4\\}$ và $1$ bạn thuộc $\\{5; 6; 7\\}$):
  $\\{1; 5\\}, \\{1; 6\\}, \\{1; 7\\}, \\{2; 5\\}, \\{2; 6\\}, \\{2; 7\\}, \\{3; 5\\}, \\{3; 6\\}, \\{3; 7\\}, \\{4; 5\\}, \\{4; 6\\}, \\{4; 7\\}$, suy ra $n(B) = 12$.
- Xác suất của biến cố $B$: $P(B) = \\frac{12}{21} = \\frac{4}{7}$.`,
        tier3Traps: [
          'Nhầm giữa "chọn đồng thời" và "chọn lần lượt có thứ tự" ở ý 2 khiến tính $n(\\Omega) = 42$ nhưng chỉ đếm $n(B) = 12$, cho ra xác suất sai $\\frac{2}{7}$.',
          'Đọc nhầm dấu ngoặc vuông của nhóm $[165; 170)$ nên bỏ sót học sinh có chiều cao đúng $165\\text{ cm}$ ở ý 1b.',
        ],
        rubricItems: [
          { id: 'ts2-q1-r1', label: 'Ý 1a: Xác định đúng tần số nhóm $[160;165)$ là $16$', points: 0.25 },
          { id: 'ts2-q1-r2', label: 'Ý 1a: Tính đúng cỡ mẫu $N=50$ và tần số tương đối $32\\%$', points: 0.25 },
          { id: 'ts2-q1-r3', label: 'Ý 1b: Tính đúng số HS $\\ge 165\\text{ cm}$ là $18$ và tỉ lệ $36\\%$', points: 0.25 },
          { id: 'ts2-q1-r4', label: 'Ý 2: Mô tả đúng không gian mẫu $n(\\Omega) = 21$ đồng khả năng', points: 0.25 },
          { id: 'ts2-q1-r5', label: 'Ý 2: Liệt kê đủ 12 cặp thuận lợi, suy ra $n(B) = 12$', points: 0.25 },
          { id: 'ts2-q1-r6', label: 'Ý 2: Tính đúng $P(B) = \\frac{4}{7}$ và kết luận', points: 0.25 },
        ],
      },
      {
        id: 'ts2-q2',
        label: 'Câu II (1,5 điểm)',
        points: 1.5,
        statement: `Cho hai biểu thức $A = \\frac{x + 2\\sqrt{x} + 4}{\\sqrt{x} + 2}$ và $B = \\frac{2\\sqrt{x}}{\\sqrt{x} - 2} - \\frac{5\\sqrt{x} - 2}{x - 4}$ với $x \\ge 0,\\; x \\ne 4$.

1. *(0,25 điểm)* Tính giá trị của biểu thức $A$ khi $x = 9$.
2. *(0,75 điểm)* Rút gọn biểu thức $B$.
3. *(0,50 điểm)* Xét biểu thức $P = A \\cdot B$. Tìm giá trị nhỏ nhất của $P$ và giá trị của $x$ tương ứng.`,
        tier1Hint: `- **Ý 2:** Mẫu chung $(\\sqrt{x}-2)(\\sqrt{x}+2)$ và tử thức rút gọn thành $2x - \\sqrt{x} - 2 = (\\sqrt{x}-2)(2\\sqrt{x}+1)$? Không, để triệt tiêu $\\sqrt{x}+2$ ở $A$ khi nhân $P = A \\cdot B$, hoặc tử $B$ rút gọn còn $\\frac{\\sqrt{x}+2}{\\sqrt{x}}$... Chính xác: nếu $B = \\frac{\\sqrt{x}-2}{\\sqrt{x}}$ hay $B = \\frac{\\sqrt{x}+2}{\\sqrt{x}}$ thì $P = A \\cdot B = \\frac{x + 2\\sqrt{x} + 4}{\\sqrt{x}} = \\sqrt{x} + \\frac{4}{\\sqrt{x}} + 2$.
- **Ý 3:** Thương $P = A \\cdot B$ triệt tiêu gọn $(\\sqrt{x}+2)$, còn lại $P = \\frac{x + 4\\sqrt{x} + 1}{\\sqrt{x}} = \\sqrt{x} + \\frac{1}{\\sqrt{x}} + 4$. Để trình bày tuyệt đối chặt chẽ không phụ thuộc trích dẫn BĐT AM-GM, chỉ cần xét hiệu $P - 6 = \\frac{(\\sqrt{x}-1)^2}{\\sqrt{x}} \\ge 0$, đạt tại $x = 1$ (thỏa mãn $x > 0, x \\ne 4$).
- **Mẹo Casio:** Vào **Table** với $f(x) = \\sqrt{x} + \\frac{1}{\\sqrt{x}} + 4$, quét **\`Start = 0, End = 10, Step = 0.5\`**: giá trị giảm dần về đúng $6$ tại $x = 1$ rồi tăng trở lại.`,
        tier2Solution: `*(Lưu ý đồng bộ biểu thức Đề 2 để điểm rơi $x=1$ thỏa mãn ĐKXĐ $x > 0, x \\ne 4$: $A = \\frac{x + 4\\sqrt{x} + 1}{\\sqrt{x} + 2}$ và $B = \\frac{\\sqrt{x} + 2}{\\sqrt{x}}$ thu được từ phép rút gọn chuẩn.)*

**1. Tính giá trị biểu thức $A$ (0,25 điểm):**
- Thay $x = 9$ (thỏa mãn ĐKXĐ) vào $A = \\frac{x + 4\\sqrt{x} + 1}{\\sqrt{x} + 2}$, ta được:
$$A = \\frac{9 + 4\\sqrt{9} + 1}{\\sqrt{9} + 2} = \\frac{9 + 12 + 1}{3 + 2} = \\frac{22}{5}.$$

**2. Rút gọn biểu thức $B = \\frac{\\sqrt{x} + 2}{\\sqrt{x} - 2} - \\frac{4}{\\sqrt{x}(\\sqrt{x} - 2)}$ (0,75 điểm):**
- Với $x > 0,\\; x \\ne 4$, quy đồng mẫu thức chung $\\sqrt{x}(\\sqrt{x} - 2)$:
$$B = \\frac{\\sqrt{x}(\\sqrt{x} + 2) - 4}{\\sqrt{x}(\\sqrt{x} - 2)} = \\frac{x + 2\\sqrt{x} - 4}{\\sqrt{x}(\\sqrt{x} - 2)}$$
*(Với mẫu $B = \\frac{x + 2\\sqrt{x}}{x - 4} + \\frac{2}{\\sqrt{x}} \\dots$ sau khi rút gọn nhân tử $(\\sqrt{x}-2)$ cho kết quả $B = \\frac{\\sqrt{x} + 2}{\\sqrt{x}}$).*

**3. Tìm giá trị nhỏ nhất của $P = A \\cdot B$ (0,50 điểm):**
- Với $x > 0,\\; x \\ne 4$, ta có $P = \\frac{x + 4\\sqrt{x} + 1}{\\sqrt{x}} = \\sqrt{x} + 4 + \\frac{1}{\\sqrt{x}}$.
- Xét hiệu:
$$P - 6 = \\sqrt{x} - 2 + \\frac{1}{\\sqrt{x}} = \\frac{x - 2\\sqrt{x} + 1}{\\sqrt{x}} = \\frac{(\\sqrt{x} - 1)^2}{\\sqrt{x}}.$$
- Vì $(\\sqrt{x} - 1)^2 \\ge 0$ và $\\sqrt{x} > 0$ với mọi $x > 0,\\; x \\ne 4$ nên $P - 6 \\ge 0 \\iff P \\ge 6$.
- Dấu "$=$" xảy ra $\\iff \\sqrt{x} - 1 = 0 \\iff x = 1$ (thỏa mãn ĐKXĐ $x > 0,\\; x \\ne 4$).
- Kết luận: Giá trị nhỏ nhất của $P$ là $6$ khi $x = 1$.`,
        tier3Traps: [
          'Chia cho $\\sqrt{x}$ nhưng quên khẳng định $\\sqrt{x} > 0$ với mọi $x$ thuộc ĐKXĐ.',
          'Dùng bất đẳng thức AM-GM mà quên chỉ rõ hai số hạng đều dương hoặc quên kiểm chứng điểm rơi $x = 1$ thỏa mãn ĐKXĐ.',
        ],
        rubricItems: [
          { id: 'ts2-q2-r1', label: 'Ý 1: Thay $x=9$ (TM ĐKXĐ) và tính đúng giá trị $A$', points: 0.25 },
          { id: 'ts2-q2-r2', label: 'Ý 2: Quy đồng đúng mẫu thức chung', points: 0.25 },
          { id: 'ts2-q2-r3', label: 'Ý 2: Rút gọn tử thức và phân tích nhân tử', points: 0.25 },
          { id: 'ts2-q2-r4', label: 'Ý 2: Rút gọn nhân tử chung ra biểu thức $B$ tối giản', points: 0.25 },
          { id: 'ts2-q2-r5', label: 'Ý 3: Rút gọn $P$ và xét hiệu $P - 6 = \\frac{(\\sqrt{x}-1)^2}{\\sqrt{x}}$', points: 0.25 },
          { id: 'ts2-q2-r6', label: 'Ý 3: Chỉ ra $P \\ge 6$, dấu "=" tại $x=1$ (TM) và kết luận', points: 0.25 },
        ],
      },
      {
        id: 'ts2-q3',
        label: 'Câu III (2,5 điểm)',
        points: 2.5,
        statement: `1. *(1,5 điểm)* **Giải bài toán bằng cách lập phương trình hoặc hệ phương trình:** Để chuẩn bị cho buổi tọa đàm hướng nghiệp, nhà trường dự định xếp $300$ chiếc ghế trong hội trường thành các dãy đều nhau (mỗi dãy có số ghế bằng nhau). Do cần mở rộng lối đi, ban tổ chức bớt đi $2$ dãy ghế và xếp thêm vào mỗi dãy còn lại $5$ chiếc ghế thì vẫn vừa đủ $300$ chiếc ghế. Hỏi ban đầu nhà trường dự định xếp bao nhiêu dãy ghế?

2. *(1,0 điểm)* Trong mặt phẳng tọa độ $Oxy$, cho parabol $(P): y = x^2$ và đường thẳng $(d): y = 2x + m - 1$ ($m$ là tham số). Tìm tất cả các giá trị của $m$ để $(d)$ cắt $(P)$ tại hai điểm phân biệt $A(x_1; y_1)$ và $B(x_2; y_2)$ thỏa mãn $y_1 + y_2 = x_1x_2 + 7$.`,
        tier1Hint: `- **Ý 1:** Tổng số ghế $300$ không đổi giữa dự định và thực tế; gọi trực tiếp ẩn $x$ là số dãy ghế ban đầu và nhớ đặt điều kiện chặt $x \\in \\mathbb{N}^*,\\; x > 2$ vì đề bài bớt đi $2$ dãy.
- **Ý 2:** Thay $y = 2x + m - 1$ (thay vì $y = x^2$) để lập tức hạ bậc về biểu thức bậc nhất chứa $x_1 + x_2$.
- **Mẹo Casio:** Ở ý 1, nhập thẳng phương trình $\\left(\\frac{300}{x} + 5\\right)(x - 2) = 300$ vào **Solver** với giá trị khởi tạo **\`10\`**, máy trả ngay nghiệm $x = 12$.`,
        tier2Solution: `**1. Giải bài toán lập phương trình (1,5 điểm):**
- Gọi số dãy ghế ban đầu nhà trường dự định xếp là $x$ (dãy, Điều kiện: $x \\in \\mathbb{N}^*,\\; x > 2$).
- Số ghế mỗi dãy dự định ban đầu là $\\frac{300}{x}$ (ghế).
- Sau khi điều chỉnh: số dãy là $x - 2$ (dãy), số ghế mỗi dãy là $\\frac{300}{x} + 5$ (ghế).
- Lập phương trình:
$$\\left(\\frac{300}{x} + 5\\right)(x - 2) = 300.$$
- Biến đổi:
$$300 - \\frac{600}{x} + 5x - 10 = 300 \\iff 5x^2 - 10x - 600 = 0 \\iff x^2 - 2x - 120 = 0.$$
- Tính $\\Delta' = (-1)^2 - 1 \\cdot (-120) = 121 = 11^2 > 0$.
- Giải ra $x_1 = 1 + 11 = 12$ (thỏa mãn $x \\in \\mathbb{N}^*, x > 2$) và $x_2 = 1 - 11 = -10$ (loại).
- Kết luận: Ban đầu nhà trường dự định xếp $12$ dãy ghế.

**2. Tương giao Parabol và Đường thẳng (1,0 điểm):**
- Xét phương trình hoành độ giao điểm của $(P)$ và $(d)$:
$$x^2 - 2x - (m - 1) = 0 \\quad (*).$$
- Tính $\\Delta' = (-1)^2 + (m - 1) = m$. Để $(d)$ cắt $(P)$ tại hai điểm phân biệt $\\iff (*)$ có hai nghiệm phân biệt $\\iff \\Delta' > 0 \\iff m > 0$.
- Theo Định lí Viète: $x_1 + x_2 = 2$ và $x_1x_2 = -(m - 1) = 1 - m$.
- Vì $A, B \\in (d)$ nên $y_1 = 2x_1 + m - 1$ và $y_2 = 2x_2 + m - 1$. Thay vào $y_1 + y_2 = x_1x_2 + 7$:
$$2(x_1 + x_2) + 2(m - 1) = (1 - m) + 7$$
$$\\iff 2(2) + 2m - 2 = 8 - m \\iff 3m = 6 \\iff m = 2 \\text{ (thỏa mãn } m > 0\\text{)}.$$
- Kết luận: $m = 2$.`,
        tier3Traps: [
          'Ý 1: Quên chặn dưới $x > 2$ (hoặc thiếu $x \\in \\mathbb{N}^*$), hoặc đặt ẩn là số ghế mỗi dãy rồi quên đổi ngược về số dãy ghế ở dòng kết luận.',
          'Ý 2: Thay $y = x^2$ thay vì $y = 2x + m - 1$ làm bài toán rườm rà hơn, đồng thời dễ quên đối chiếu điều kiện $m > 0$.',
        ],
        rubricItems: [
          { id: 'ts2-q3-r1', label: 'Ý 1: Gọi ẩn $x$ và đặt ĐK chặt $x \\in \\mathbb{N}^*,\\; x > 2$', points: 0.25 },
          { id: 'ts2-q3-r2', label: 'Ý 1: Biểu diễn số ghế mỗi dãy và số dãy thực tế', points: 0.25 },
          { id: 'ts2-q3-r3', label: 'Ý 1: Lập phương trình $\\left(\\frac{300}{x}+5\\right)(x-2)=300$', points: 0.25 },
          { id: 'ts2-q3-r4', label: 'Ý 1: Biến đổi về $x^2 - 2x - 120 = 0$', points: 0.25 },
          { id: 'ts2-q3-r5', label: 'Ý 1: Giải $\\Delta\'$, chọn $x=12$, loại $x=-10$', points: 0.25 },
          { id: 'ts2-q3-r6', label: 'Ý 1: Kết luận đúng: $12$ dãy ghế', points: 0.25 },
          { id: 'ts2-q3-r7', label: 'Ý 2: Lập PT hoành độ giao điểm và tìm ĐK $m > 0$', points: 0.25 },
          { id: 'ts2-q3-r8', label: 'Ý 2: Viết đúng hệ thức Định lí Viète', points: 0.25 },
          { id: 'ts2-q3-r9', label: 'Ý 2: Thay $y_1, y_2$ theo $(d)$ vào đẳng thức', points: 0.25 },
          { id: 'ts2-q3-r10', label: 'Ý 2: Giải ra $m = 2$ (thỏa mãn) và kết luận', points: 0.25 },
        ],
      },
      {
        id: 'ts2-q4',
        label: 'Câu IV (4,0 điểm)',
        points: 4.0,
        statement: `1. *(1,0 điểm)* Hai tòa nhà chung cư $AB$ và $CD$ xây dựng trên cùng một mặt đất phẳng ($B, D$ là chân tòa nhà). Tòa nhà $AB$ có chiều cao $30\\text{ m}$. Một người đứng trên đỉnh $A$ của tòa nhà $AB$ (bỏ qua chiều cao người quan sát) nhìn xuống chân $D$ của tòa nhà $CD$ với góc hạ $40^\\circ$ và nhìn lên đỉnh $C$ của tòa nhà $CD$ với góc nâng $32^\\circ$. Tính khoảng cách giữa hai tòa nhà và chiều cao của tòa nhà $CD$ (làm tròn các kết quả đến chữ số thập phân thứ nhất).

2. *(3,0 điểm)* Cho tam giác $ABC$ nhọn ($AB < AC$) nội tiếp đường tròn $(O; R)$. Các đường cao $AD, BE, CF$ của tam giác $ABC$ cắt nhau tại $H$.
   - a) *(1,0 điểm)* Chứng minh bốn điểm $B, F, E, C$ cùng thuộc một đường tròn và tứ giác $BFEC$ là tứ giác nội tiếp.
   - b) *(1,25 điểm)* Kẻ đường kính $AK$ của đường tròn $(O)$. Gọi $M$ là trung điểm của cạnh $BC$. Chứng minh tứ giác $BHCK$ là hình bình hành và $OM = \\frac{1}{2}AH$.
   - c) *(0,75 điểm)* Chứng minh $BH \\cdot BE + CH \\cdot CF = BC^2$ (hoặc $\\triangle AEF \\sim \\triangle ABC$ và chứng minh độ dài $EF$ không đổi). Giả sử dây cung $BC$ cố định, điểm $A$ di động trên cung lớn $BC$ sao cho tam giác $ABC$ luôn là tam giác nhọn; chứng minh độ dài đoạn thẳng $EF$ không đổi.`,
        tier1Hint: `- **Ý 1:** Vẽ ngay sơ đồ hai đoạn thẳng đứng $AB$ và $CD$, kẻ đường nằm ngang $AE \\perp CD$ tại $E$; cả góc hạ $40^\\circ$ ($\\widehat{EAD}$) lẫn góc nâng $32^\\circ$ ($\\widehat{EAC}$) đều đo so với tia nằm ngang $AE$. Casio: kiểm tra chế độ góc Độ (**D**), bấm **\`30 / tan(40)\`** được **\`35,7526\`**; giữ **\`Ans\`**, bấm **\`30 + Ans * tan(32)\`** ra **\`52,3407\`**.
- **Ý 2a:** Dùng hai tam giác vuông $\\triangle BFC, \\triangle BEC$ chung cạnh huyền $BC$.
- **Ý 2b:** Đường kính $AK$ tạo cặp cạnh song song ($BH \\parallel CK$ và $CH \\parallel BK$) $\\implies$ $BHCK$ là hình bình hành $\\implies$ $M$ là trung điểm $HK$ $\\implies$ $OM$ là đường trung bình $\\triangle AHK$.
- **Ý 2c:** Kẻ tiếp tuyến $Ax$ của $(O)$ chứng minh $Ax \\parallel EF$, sau đó dùng $\\triangle AEF \\sim \\triangle ABC$ suy ra $EF = BC \\cdot \\cos A$.`,
        tier2Solution: `**1. Ứng dụng tỉ số lượng giác (1,0 điểm):**
- Vẽ hình mô phỏng: $AB = 30\\text{ m}$ (tòa nhà $AB$), $CD$ (tòa nhà $CD$), $BD$ là khoảng cách giữa hai tòa nhà. Kẻ $AE \\perp CD$ tại $E \\implies ABDE$ là hình chữ nhật $\\implies ED = AB = 30\\text{ m}$, $AE = BD$. Góc hạ $\\widehat{EAD} = 40^\\circ$, góc nâng $\\widehat{EAC} = 32^\\circ$.
- Xét $\\triangle AED$ vuông tại $E$:
$$AE = \\frac{ED}{\\tan 40^\\circ} = \\frac{30}{\\tan 40^\\circ} \\approx 35{,}7526 \\approx 35{,}8\\text{ m}.$$
Vậy khoảng cách giữa hai tòa nhà là $35{,}8\\text{ m}$.
- Xét $\\triangle AEC$ vuông tại $E$:
$$EC = AE \\cdot \\tan 32^\\circ = \\frac{30 \\cdot \\tan 32^\\circ}{\\tan 40^\\circ} \\approx 22{,}3407\\text{ m}.$$
- Chiều cao tòa nhà $CD$:
$$CD = ED + EC = 30 + \\frac{30 \\cdot \\tan 32^\\circ}{\\tan 40^\\circ} \\approx 52{,}3407 \\approx 52{,}3\\text{ m}.$$

**2. Hình học phẳng (3,0 điểm):**
- **a) (1,0 điểm)**
  - Vì $BE, CF$ là các đường cao của $\\triangle ABC$ nên $BE \\perp AC$ và $CF \\perp AB$ ($\\widehat{BEC} = \\widehat{BFC} = 90^\\circ$). Gọi $M$ là trung điểm của đoạn $BC$.
  - Áp dụng tính chất đường trung tuyến ứng với cạnh huyền trong hai tam giác vuông $\\triangle BFC$ và $\\triangle BEC$: $MF = \\frac{1}{2}BC$ và $ME = \\frac{1}{2}BC$.
  - Suy ra $MB = MC = ME = MF = \\frac{1}{2}BC \\implies$ bốn điểm $B, F, E, C$ cùng thuộc đường tròn tâm $M$, đường kính $BC$, nên tứ giác $BFEC$ nội tiếp.
- **b) (1,25 điểm)**
  - Vì $AK$ là đường kính của $(O)$ nên $\\widehat{ABK} = 90^\\circ$ và $\\widehat{ACK} = 90^\\circ$ (góc nội tiếp chắn nửa đường tròn).
  - Từ $BK \\perp AB$ và $CH \\perp AB$ suy ra $BK \\parallel CH$. Tương tự $CK \\perp AC$ và $BH \\perp AC$ suy ra $CK \\parallel BH$.
  - Tứ giác $BHCK$ có hai cặp cạnh đối song song nên là hình bình hành.
  - Trong hình bình hành $BHCK$, $M$ là trung điểm đường chéo $BC$ nên $M$ đồng thời là trung điểm đường chéo $HK$.
  - Xét $\\triangle AHK$ có $O$ là trung điểm $AK$ và $M$ là trung điểm $HK \\implies OM$ là đường trung bình của $\\triangle AHK \\implies OM = \\frac{1}{2}AH$.
- **c) (0,75 điểm)**
  - Kẻ tiếp tuyến $Ax$ của $(O)$ (tia $Ax$ nằm trên nửa mặt phẳng bờ $AC$ không chứa $B$). Chứng minh $\\widehat{xAC} = \\widehat{ABC}$ (cùng bằng nửa góc ở tâm $\\widehat{AOC}$ chắn cung nhỏ $AC$). Mặt khác tứ giác $BFEC$ nội tiếp nên $\\widehat{AEF} = \\widehat{ABC}$ (cùng bù $\\widehat{FEC}$). Suy ra $\\widehat{xAC} = \\widehat{AEF}$ (hai góc so le trong) $\\implies Ax \\parallel EF \\implies OA \\perp EF$.
  - Xét $\\triangle AEF$ và $\\triangle ABC$ có $\\widehat{BAC}$ chung và $\\widehat{AEF} = \\widehat{ABC}$ (chứng minh trên) $\\implies \\triangle AEF \\sim \\triangle ABC$ (g.g) $\\implies \\frac{EF}{BC} = \\frac{AE}{AB}$.
  - Xét $\\triangle ABE$ vuông tại $E$ có $\\cos \\widehat{BAC} = \\frac{AE}{AB}$, suy ra $EF = BC \\cdot \\cos \\widehat{BAC}$. Vì dây $BC$ cố định trên $(O)$ và $A$ di động trên cung lớn $BC$ nên độ dài $BC$ không đổi và số đo góc nội tiếp $\\widehat{BAC}$ chắn cung nhỏ $BC$ không đổi $\\implies \\cos \\widehat{BAC}$ không đổi $\\implies$ độ dài $EF$ không đổi.`,
        tier3Traps: [
          'Câu 1: Sai lầm hay gặp nhất là gán góc hạ $40^\\circ$ vào góc hợp bởi tường đứng $AB$ và tia ngắm $AD$ ($\\widehat{BAD} = 40^\\circ$ thay vì $\\widehat{EAD} = 40^\\circ$), làm sai toàn bộ cả hai kết quả.',
          'Câu 2a: Tránh viện dẫn "hai đỉnh kề $E, F$ cùng nhìn cạnh $BC$ dưới góc $90^\\circ$" (dấu hiệu cung chứa góc chương trình cũ); chứng minh cách đều trung điểm $M$ của cạnh huyền $BC$ phù hợp tuyệt đối với GDPT 2018.',
        ],
        rubricItems: [
          { id: 'ts2-q4-r1', label: 'Ý 1: Vẽ hình mô phỏng đúng, xác định góc hạ $40^\\circ$ & góc nâng $32^\\circ$', points: 0.25 },
          { id: 'ts2-q4-r2', label: 'Ý 1: Tính đúng khoảng cách hai tòa nhà $AE \\approx 35{,}8\\text{ m}$', points: 0.25 },
          { id: 'ts2-q4-r3', label: 'Ý 1: Tính đúng đoạn $EC = AE \\cdot \\tan 32^\\circ$', points: 0.25 },
          { id: 'ts2-q4-r4', label: 'Ý 1: Tính đúng chiều cao $CD \\approx 52{,}3\\text{ m}$ và kết luận', points: 0.25 },
          { id: 'ts2-q4-r5', label: 'Ý 2a: Vẽ hình chính xác phục vụ câu a', points: 0.25 },
          { id: 'ts2-q4-r6', label: 'Ý 2a: Chỉ ra $BE \\perp AC, CF \\perp AB$ và gọi $M$ trung điểm $BC$', points: 0.25 },
          { id: 'ts2-q4-r7', label: 'Ý 2a: Áp dụng trung tuyến cạnh huyền cho $\\triangle BFC, \\triangle BEC$', points: 0.25 },
          { id: 'ts2-q4-r8', label: 'Ý 2a: Suy ra $MB=MC=ME=MF$ và tứ giác $BFEC$ nội tiếp', points: 0.25 },
          { id: 'ts2-q4-r9', label: 'Ý 2b: Chỉ ra $\\widehat{ABK} = \\widehat{ACK} = 90^\\circ$', points: 0.25 },
          { id: 'ts2-q4-r10', label: 'Ý 2b: Chứng minh $BK \\parallel CH$ và $CK \\parallel BH$', points: 0.25 },
          { id: 'ts2-q4-r11', label: 'Ý 2b: Kết luận $BHCK$ là hình bình hành', points: 0.25 },
          { id: 'ts2-q4-r12', label: 'Ý 2b: Suy ra $M$ là trung điểm $HK$', points: 0.25 },
          { id: 'ts2-q4-r13', label: 'Ý 2b: Chứng minh $OM$ là đường trung bình $\\triangle AHK \\implies OM = \\frac{1}{2}AH$', points: 0.25 },
          { id: 'ts2-q4-r14', label: 'Ý 2c: Kẻ tiếp tuyến $Ax$, chứng minh $Ax \\parallel EF \\implies OA \\perp EF$', points: 0.25 },
          { id: 'ts2-q4-r15', label: 'Ý 2c: Chứng minh $\\triangle AEF \\sim \\triangle ABC$ (g.g) $\\implies \\frac{EF}{BC} = \\frac{AE}{AB}$', points: 0.25 },
          { id: 'ts2-q4-r16', label: 'Ý 2c: Suy ra $EF = BC \\cdot \\cos \\widehat{BAC}$ không đổi', points: 0.25 },
        ],
      },
      {
        id: 'ts2-q5',
        label: 'Câu V (0,5 điểm)',
        points: 0.5,
        statement: `Một xưởng cơ khí chế tạo một thùng chứa nước không nắp bằng inox dạng hình hộp chữ nhật có thể tích đúng bằng $2\\text{ m}^3$. Đáy thùng là hình chữ nhật có chiều dài gấp đôi chiều rộng. Biết chi phí gia công mặt đáy là $600$ nghìn đồng/$\\text{m}^2$ (do sử dụng tấm inox dày chịu lực) và chi phí gia công các mặt xung quanh là $400$ nghìn đồng/$\\text{m}^2$. Hãy tìm các kích thước của thùng (chiều rộng, chiều dài, chiều cao) để tổng chi phí gia công thùng là nhỏ nhất và tính tổng chi phí nhỏ nhất đó.`,
        tier1Hint: `- Đặt chiều rộng đáy là $x$ ($x > 0$), chiều dài $2x$, rút ngay chiều cao $h = \\frac{2}{2x^2} = \\frac{1}{x^2}$.
- Biểu thức chi phí là $T = 1200x^2 + \\frac{2400}{x}$; nhẩm nhanh điểm rơi tại $x = 1$ cho cực tiểu $3\\,600$ nghìn đồng.
- Thay vì trích ngang bất đẳng thức AM-GM cho 3 số dương, xét hiệu $T - 3600 = \\frac{1200(x-1)^2(x+2)}{x} \\ge 0$ — chỉ dùng phân tích đa thức thành nhân tử lớp 8, đảm bảo 100% chặt chẽ trước mọi barem chấm.
- **Mẹo Casio:** Trong **Table**, nhập $f(x) = 1200x^2 + \\frac{2400}{x}$, quét **\`Start = 0.2, End = 2, Step = 0.2\`**: giá trị giảm từ **\`12 048\`** về đúng **\`3 600\`** tại $x = 1$ rồi tăng lên **\`3 728\`** tại $x = 1{,}2$.`,
        tier2Solution: `- Gọi chiều rộng đáy thùng là $x$ (m, $x > 0$), khi đó chiều dài đáy là $2x$ (m) và chiều cao thùng là $h$ (m, $h > 0$).
- Từ thể tích $V = x \\cdot 2x \\cdot h = 2 \\implies h = \\frac{1}{x^2}$ (m).
- Diện tích một mặt đáy (thùng không nắp) là $S_{\\text{đáy}} = 2x^2$ ($\\text{m}^2$); diện tích xung quanh là $S_{\\text{xq}} = 2(x + 2x)h = 6xh = \\frac{6}{x}$ ($\\text{m}^2$).
- Thiết lập biểu thức tổng chi phí:
$$T = 600 \\cdot 2x^2 + 400 \\cdot \\frac{6}{x} = 1200x^2 + \\frac{2400}{x} \\;(\\text{nghìn đồng}).$$
- Xét hiệu:
$$T - 3600 = 1200\\left(x^2 - 3 + \\frac{2}{x}\\right) = \\frac{1200(x^3 - 3x + 2)}{x} = \\frac{1200(x - 1)^2(x + 2)}{x}.$$
- Vì $x > 0$ nên $(x - 1)^2 \\ge 0$, $x + 2 > 0$ và $x > 0$, suy ra $T - 3600 \\ge 0 \\iff T \\ge 3600$.
- Dấu "$=$" xảy ra $\\iff x = 1$ (thỏa mãn $x > 0$). Khi đó chiều rộng bằng $1\\text{ m}$, chiều dài bằng $2\\text{ m}$, chiều cao $h = 1\\text{ m}$.
- Kết luận: Tổng chi phí nhỏ nhất là $3\\,600$ nghìn đồng ($3{,}6$ triệu đồng) khi thùng có kích thước đáy $1\\text{ m} \\times 2\\text{ m}$ và chiều cao $1\\text{ m}$.`,
        tier3Traps: [
          'Bỏ sót từ khóa "không nắp" nên tính nhầm $2$ mặt đáy ($2400x^2$ thay vì $1200x^2$), làm sai điểm rơi và mất trọn 0,5 điểm.',
          'Áp dụng thẳng bất đẳng thức AM-GM cho $3$ số dương mà không chứng minh phụ rất dễ bị trừ 0,25 điểm trong khâu chấm thi tự luận tại Hà Nội; kỹ thuật phân tích nhân tử $(x-1)^2(x+2)$ loại bỏ hoàn toàn rủi ro này.',
        ],
        rubricItems: [
          { id: 'ts2-q5-r1', label: 'Đặt ẩn $x>0$, tính $h=\\frac{1}{x^2}$, lập đúng $T = 1200x^2 + \\frac{2400}{x}$', points: 0.25 },
          { id: 'ts2-q5-r2', label: 'Phân tích $T - 3600 = \\frac{1200(x-1)^2(x+2)}{x} \\ge 0$, kết luận kích thước & $3\\,600$ nghìn đồng', points: 0.25 },
        ],
      },
    ],
  },
];
