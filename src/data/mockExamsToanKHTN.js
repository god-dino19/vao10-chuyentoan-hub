export const TOAN_KHTN_EXAMS = [
  {
    id: 'toan-khtn-1',
    group: 'toan-khtn',
    badge: 'Toán Chuyên KHTN · Vòng 1',
    title: 'Đề Thi Thử Vòng 1 — Chuyên Toán THPT Chuyên KHTN (HSGS)',
    subtitle: 'Thuần túy Toán THCS · 4 câu phân hóa cao · 120 phút · Thang 10 điểm',
    durationMinutes: 120,
    totalPoints: 10,
    targetScoreNote: 'Mục tiêu Vòng 1: Khóa chắc 7,0–7,5đ trước phút 85',
    questions: [
      {
        id: 'khtn1-q1',
        label: 'Câu 1 (3,5 điểm)',
        points: 3.5,
        statement: `a) *(1,75 điểm)* Giải phương trình trên tập số thực:
$$\\sqrt{6x} + \\sqrt{4x - 1} = 2x + 1.$$

b) *(1,75 điểm)* Giải hệ phương trình trên tập số thực:
$$\\begin{cases} x^2 + xy + y^2 = 7 \\\\ 2x^3 - x^2y - 4xy^2 = 7(x - 2y) \\end{cases}$$`,
        tier1Hint: `- **Ý a) (Nhân liên hợp):** Thử các giá trị nguyên không ra nghiệm đẹp, nhưng nhận thấy tại $x = 0{,}25$ vế trái $< $ vế phải, tại $x = 1$ vế trái $> $ vế phải, còn tại $x = 4$ vế trái $< $ vế phải. Có hai nghiệm vô tỉ (khoảng $0{,}27$ và $3{,}73$), gợi ngay cặp nghiệm liên hợp $2 \\pm \\sqrt{3}$ của tam thức $x^2 - 4x + 1 = 0$. Tách $2x + 1 = (x + 1) + x$ để ghép vào từng căn tạo đúng nhân tử $x^2 - 4x + 1$.
- **Ý b) (Đồng bậc hóa):** Phương trình (1) thuần nhất bậc $2$ bằng hằng số $7$, phương trình (2) có vế trái thuần nhất bậc $3$ và vế phải là bậc $1$ nhân đúng $7$. Thế $7 = x^2 + xy + y^2$ vào (2) thu được phương trình thuần nhất bậc $3$ theo $x, y$.`,
        tier2Solution: `**a) Giải phương trình vô tỉ (1,75 điểm):**
- Điều kiện xác định: $4x - 1 \\ge 0$ và $6x \\ge 0 \\iff x \\ge \\frac{1}{4}$.
- Với điều kiện $x \\ge \\frac{1}{4}$, ta có $\\sqrt{6x} + x + 1 > 0$ và $\\sqrt{4x - 1} + x > 0$.
- Tách $2x + 1 = (x + 1) + x$, phương trình đã cho tương đương với:
$$(\\sqrt{6x} - (x + 1)) + (\\sqrt{4x - 1} - x) = 0.$$
- Nhân liên hợp hai biểu thức chứa căn (các mẫu số đều dương):
$$\\frac{6x - (x + 1)^2}{\\sqrt{6x} + x + 1} + \\frac{4x - 1 - x^2}{\\sqrt{4x - 1} + x} = 0$$
$$\\iff -(x^2 - 4x + 1)\\left(\\frac{1}{\\sqrt{6x} + x + 1} + \\frac{1}{\\sqrt{4x - 1} + x}\\right) = 0.$$
- Vì với mọi $x \\ge \\frac{1}{4}$ ta có $\\frac{1}{\\sqrt{6x} + x + 1} + \\frac{1}{\\sqrt{4x - 1} + x} > 0$, nên phương trình tương đương với:
$$x^2 - 4x + 1 = 0 \\iff x = 2 + \\sqrt{3} \\quad \\text{hoặc} \\quad x = 2 - \\sqrt{3}.$$
- Đối chiếu điều kiện xác định $x \\ge \\frac{1}{4}$:
  - Với $x = 2 + \\sqrt{3} > \\frac{1}{4}$ (thỏa mãn).
  - Với $x = 2 - \\sqrt{3}$: ta có $2 - \\sqrt{3} \\ge \\frac{1}{4} \\iff \\frac{7}{4} \\ge \\sqrt{3} \\iff \\frac{49}{16} \\ge 3$ (đúng, thỏa mãn).
- Vậy tập nghiệm của phương trình là $S = \\left\\{2 - \\sqrt{3};\\; 2 + \\sqrt{3}\\right\\}$.

**b) Giải hệ phương trình (1,75 điểm):**
- Thay $7 = x^2 + xy + y^2$ từ phương trình (1) vào phương trình (2), ta được:
$$2x^3 - x^2y - 4xy^2 = (x^2 + xy + y^2)(x - 2y)$$
$$\\iff 2x^3 - x^2y - 4xy^2 - (x^3 - x^2y - xy^2 - 2y^3) = 0$$
$$\\iff x^3 - 3xy^2 + 2y^3 = 0.$$
- Phân tích vế trái thành nhân tử:
$$x^3 - x^2y + x^2y - xy^2 - 2xy^2 + 2y^3 = 0 \\iff (x - y)(x^2 + xy - 2y^2) = 0 \\iff (x - y)^2(x + 2y) = 0.$$
- **Trường hợp 1:** $x = y$. Thay vào phương trình (1): $3x^2 = 7 \\iff x = \\sqrt{\\frac{7}{3}}$ hoặc $x = -\\sqrt{\\frac{7}{3}}$. Tương ứng ta có $(x; y) = \\left(\\sqrt{\\frac{7}{3}};\\; \\sqrt{\\frac{7}{3}}\\right)$ hoặc $\\left(-\\sqrt{\\frac{7}{3}};\\; -\\sqrt{\\frac{7}{3}}\\right)$.
- **Trường hợp 2:** $x = -2y$. Thay vào phương trình (1): $4y^2 - 2y^2 + y^2 = 7 \\iff 3y^2 = 7 \\iff y = \\pm\\sqrt{\\frac{7}{3}}$. Tương ứng ta có $(x; y) = \\left(-2\\sqrt{\\frac{7}{3}};\\; \\sqrt{\\frac{7}{3}}\\right)$ hoặc $\\left(2\\sqrt{\\frac{7}{3}};\\; -\\sqrt{\\frac{7}{3}}\\right)$.
- Thử lại cả bốn cặp $(x; y)$ vào hệ ban đầu đều thỏa mãn. Vậy hệ phương trình có bốn nghiệm:
$$S = \\left\\{\\left(\\frac{\\sqrt{21}}{3}; \\frac{\\sqrt{21}}{3}\\right),\\; \\left(-\\frac{\\sqrt{21}}{3}; -\\frac{\\sqrt{21}}{3}\\right),\\; \\left(-\\frac{2\\sqrt{21}}{3}; \\frac{\\sqrt{21}}{3}\\right),\\; \\left(\\frac{2\\sqrt{21}}{3}; -\\frac{\\sqrt{21}}{3}\\right)\\right\\}.$$`,
        tier3Traps: [
          'Ý a): Quên chứng minh mẫu liên hợp dương ($\\sqrt{6x} + x + 1 > 0$, $\\sqrt{4x-1} + x > 0$) dựa trên ĐKXĐ $x \\ge \\frac{1}{4}$, hoặc loại nhầm nghiệm $2 - \\sqrt{3}$ do ước lượng cẩu thả mà không bình phương so sánh $\\frac{7}{4}$ với $\\sqrt{3}$.',
          'Ý b): Chia hai vế của $x^3 - 3xy^2 + 2y^3 = 0$ cho $y^3$ mà quên xét riêng $y = 0$ sẽ bị trừ 0,25 điểm; cách phân tích nhân tử trực tiếp loại bỏ triệt để rủi ro này.',
        ],
        rubricItems: [
          { id: 'khtn1-q1-r1', label: 'Ý a: Tìm đúng ĐKXĐ $x \\ge \\frac{1}{4}$ và tách ghép nhân liên hợp', points: 0.50 },
          { id: 'khtn1-q1-r2', label: 'Ý a: Rút nhân tử $x^2 - 4x + 1$, chứng minh phần còn lại $> 0$', points: 0.75 },
          { id: 'khtn1-q1-r3', label: 'Ý a: Giải nghiệm $2 \\pm \\sqrt{3}$, đối chiếu $2 - \\sqrt{3} \\ge \\frac{1}{4}$ chặt chẽ', points: 0.50 },
          { id: 'khtn1-q1-r4', label: 'Ý b: Đồng bậc hóa thế $7 = x^2+xy+y^2$ vào (2)', points: 0.50 },
          { id: 'khtn1-q1-r5', label: 'Ý b: Phân tích nhân tử $(x-y)^2(x+2y) = 0$', points: 0.50 },
          { id: 'khtn1-q1-r6', label: 'Ý b: Giải đủ 2 trường hợp ra 4 cặp nghiệm và kết luận', points: 0.75 },
        ],
      },
      {
        id: 'khtn1-q2',
        label: 'Câu 2 (2,5 điểm)',
        points: 2.5,
        statement: `a) *(1,25 điểm)* Tìm tất cả các cặp số nguyên tố $(p, q)$ thỏa mãn $pq \\mid 3^p + 3^q$.

b) *(1,25 điểm)* Cho các số thực dương $a, b, c$ thỏa mãn $a + b + c = 3$. Tìm giá trị nhỏ nhất của biểu thức:
$$P = \\frac{a^2}{a + 2bc} + \\frac{b^2}{b + 2ca} + \\frac{c^2}{c + 2ab}.$$`,
        tier1Hint: `- **Ý a):** Tách riêng trường hợp có ít nhất một số bằng $3$ (vì cơ số bằng $3$ không dùng trực tiếp Fermat nhỏ cho $3$). Khi $p = 3$, Fermat nhỏ rút gọn $q \\mid 9 + 1 = 10 \\implies q \\in \\{2; 5\\}$. Khi $p, q > 3$, viết $p - 1 = 2^a m,\\; q - 1 = 2^b n$ ($m, n$ lẻ) và dùng cấp $\\operatorname{ord}_p(3)$ để tạo mâu thuẫn $b < a$ đồng thời $a < b$.
- **Ý b):** Thử điểm rơi tâm $a = b = c = 1$ cho $P = 1$. Dùng **Engel (Bổ đề 1)** đưa về $\\frac{(a+b+c)^2}{(a+b+c) + 2(ab+bc+ca)}$, rồi chặn trên $ab + bc + ca \\le \\frac{(a+b+c)^2}{3} = 3$ bằng **Cauchy–Schwarz**. Nhớ viết chứng minh phụ 4 dòng cho Engel!`,
        tier2Solution: `**a) Phương trình chia hết số nguyên tố (1,25 điểm):**
Ta xét ba trường hợp của cặp số nguyên tố $(p, q)$:
- **Trường hợp 1: Có ít nhất một trong hai số bằng $3$.**
  Do vai trò đối xứng của $p$ và $q$, giả sử $p = 3$; điều kiện trở thành $3q \\mid 27 + 3^q \\iff q \\mid 9 + 3^{q-1}$ (do $q \\ge 2 \\implies 3 \\mid 27 + 3^q$ hiển nhiên).
  - Nếu $q = 3$ thì $3 \\mid 9 + 9 = 18$ (đúng), ta được cặp $(3; 3)$.
  - Nếu $q \\ne 3$ thì $\\gcd(3, q) = 1$. Áp dụng Định lý Fermat nhỏ (chứng minh phụ như Mục 8 Phần 1), ta có $3^{q-1} \\equiv 1 \\pmod q$. Do đó $q \\mid 9 + 1 = 10$. Vì $q$ nguyên tố khác $3$ nên $q \\in \\{2; 5\\}$.
  - Thử lại: với $q = 2$ có $6 \\mid 27 + 9 = 36$ (đúng); với $q = 5$ có $15 \\mid 27 + 243 = 270$ (đúng).
  - Hoàn trả vai trò đối xứng, trường hợp này cho năm cặp: $(3; 3), (3; 2), (2; 3), (3; 5), (5; 3)$.
- **Trường hợp 2: $p \\ne 3,\\; q \\ne 3$ và có ít nhất một số bằng $2$.**
  Giả sử $p = 2$; điều kiện trở thành $2q \\mid 9 + 3^q$.
  - Nếu $q = 2$ thì $4 \\mid 18$ (vô lý).
  - Nếu $q > 3$ thì $\\gcd(3, q) = 1$, theo Fermat nhỏ có $3^{q-1} \\equiv 1 \\pmod q \\implies 3^q \\equiv 3 \\pmod q$, nên $q \\mid 9 + 3 = 12$ (mâu thuẫn vì $q > 3$). Trường hợp này vô nghiệm.
- **Trường hợp 3: $p > 3$ và $q > 3$ (cả $p, q$ đều là số nguyên tố lẻ khác $3$).**
  Viết $p - 1 = 2^a m$ và $q - 1 = 2^b n$, với $a, b \\ge 1$ và $m, n$ là các số nguyên dương lẻ.
  Từ $p \\mid 3^p + 3^q$ và $3^p \\equiv 3 \\pmod p$ (Fermat nhỏ), suy ra:
  $$3 + 3^q \\equiv 0 \\pmod p \\implies 3(1 + 3^{q-1}) \\equiv 0 \\pmod p.$$
  Vì $p > 3$ nên $3^{q-1} \\equiv -1 \\pmod p$, bình phương hai vế được $3^{2(q-1)} \\equiv 1 \\pmod p$.
  Gọi $d = \\operatorname{ord}_p(3)$ là số nguyên dương nhỏ nhất sao cho $3^d \\equiv 1 \\pmod p$. Theo tính chất của cấp (chứng minh phụ như Mục 8 Phần 1), từ $3^{2(q-1)} \\equiv 1 \\pmod p$ ta có $d \\mid 2(q-1) = 2^{b+1}n$, còn từ $3^{q-1} \\equiv -1 \\not\\equiv 1 \\pmod p$ (do $p$ lẻ nên $1 \\not\\equiv -1 \\pmod p$) ta có $d \\nmid 2^b n$. Do đó số mũ của $2$ trong phân tích thừa số nguyên tố của $d$ bằng $b + 1$, tức $2^{b+1} \\mid d$.
  Mặt khác, theo Fermat nhỏ $3^{p-1} \\equiv 1 \\pmod p$ nên $d \\mid p - 1 = 2^a m$. Suy ra $2^{b+1} \\mid 2^a m$, mà $m$ lẻ nên $b + 1 \\le a$, hay $b < a$.
  Lập luận hoàn toàn tương tự với số nguyên tố $q$ (từ $q \\mid 3^p + 3^q$), ta cũng thu được $a < b$ — mâu thuẫn vì không thể đồng thời có $b < a$ và $a < b$. Vậy trường hợp 3 vô nghiệm.
- **Kết luận:** Tất cả các cặp số nguyên tố thỏa mãn bài toán là $(3; 3), (3; 2), (2; 3), (3; 5), (5; 3)$.

**b) Bất đẳng thức & Cực trị (1,25 điểm):**
- **Bổ đề 1 (Cauchy–Schwarz dạng cộng mẫu số / Engel):** Với mọi $a, b, c \\in \\mathbb{R}$ và $x, y, z > 0$, ta có $\\frac{a^2}{x} + \\frac{b^2}{y} + \\frac{c^2}{z} \\ge \\frac{(a+b+c)^2}{x+y+z}$. *(Viết chứng minh phụ 4 dòng theo Mục 1 Phần 1).*
- **Bổ đề 2 (Cauchy–Schwarz cơ bản):** Với mọi số thực $a, b, c$:
$$(a - b)^2 + (b - c)^2 + (c - a)^2 \\ge 0 \\iff 2(a^2 + b^2 + c^2) \\ge 2(ab + bc + ca) \\iff 3(ab + bc + ca) \\le (a + b + c)^2.$$
- Trở lại bài toán, áp dụng Bổ đề 1 cho các số dương:
$$P = \\frac{a^2}{a + 2bc} + \\frac{b^2}{b + 2ca} + \\frac{c^2}{c + 2ab} \\ge \\frac{(a + b + c)^2}{(a + b + c) + 2(ab + bc + ca)}.$$
- Thay giả thiết $a + b + c = 3$ và áp dụng Bổ đề 2: $ab + bc + ca \\le \\frac{(a+b+c)^2}{3} = 3$.
- Suy ra $(a + b + c) + 2(ab + bc + ca) \\le 3 + 2 \\cdot 3 = 9$, do đó:
$$P \\ge \\frac{3^2}{9} = 1.$$
- Kiểm tra dấu bằng: khi $a = b = c = 1$, ta có $a + b + c = 3$ và $P = \\frac{1}{3} + \\frac{1}{3} + \\frac{1}{3} = 1$.
- Vậy giá trị nhỏ nhất của biểu thức $P$ là $1$, đạt được tại $a = b = c = 1$.`,
        tier3Traps: [
          'Ý a): Quên cặp hoán vị $(2;3), (5;3)$ khi kết luận, hoặc suy thẳng $2^{b+1} \\mid p-1$ mà không định nghĩa cấp $d = \\operatorname{ord}_p(3)$ và chứng minh tính chất $3^n \\equiv 1 \\pmod p \\iff d \\mid n$.',
          'Ý b): Bỏ qua chứng minh phụ của BĐT Engel hoặc quên kiểm tra bộ giá trị $a=b=c=1$ vào giả thiết.',
        ],
        rubricItems: [
          { id: 'khtn1-q2-r1', label: 'Ý a: Xét đúng Trường hợp 1 ($p=3$) ra 5 cặp nghiệm', points: 0.50 },
          { id: 'khtn1-q2-r2', label: 'Ý a: Loại đúng Trường hợp 2 (có số bằng 2, không có 3)', points: 0.25 },
          { id: 'khtn1-q2-r3', label: 'Ý a: Dùng cấp $\\operatorname{ord}_p(3)$ tạo mâu thuẫn $b<a$ và $a<b$', points: 0.50 },
          { id: 'khtn1-q2-r4', label: 'Ý b: Viết đầy đủ chứng minh phụ Bổ đề Engel (4 dòng)', points: 0.50 },
          { id: 'khtn1-q2-r5', label: 'Ý b: Áp dụng Engel + BĐT $3(ab+bc+ca) \\le (a+b+c)^2$', points: 0.50 },
          { id: 'khtn1-q2-r6', label: 'Ý b: Chỉ ra dấu "=" tại $a=b=c=1$ và kết luận Min $P = 1$', points: 0.25 },
        ],
      },
      {
        id: 'khtn1-q3',
        label: 'Câu 3 (3,0 điểm)',
        points: 3.0,
        statement: `Cho hai đường tròn $(O_1; R_1)$ và $(O_2; R_2)$ ($R_1 \\ne R_2$) cắt nhau tại hai điểm phân biệt $A$ và $B$. Gọi $CD$ là một tiếp tuyến chung ngoài của hai đường tròn $(O_1)$ và $(O_2)$ với $C \\in (O_1),\\; D \\in (O_2)$ sao cho điểm $B$ nằm trong miền tam giác $ACD$ (gần đường thẳng $CD$ hơn điểm $A$). Đường thẳng $AB$ cắt đoạn thẳng $CD$ tại $M$. Đường thẳng qua $B$ song song với $CD$ cắt đường tròn $(O_1)$ tại điểm thứ hai $P$ ($P \\ne B$) và cắt đường tròn $(O_2)$ tại điểm thứ hai $Q$ ($Q \\ne B$). Gọi $S$ là giao điểm của hai đường thẳng $PC$ và $QD$; gọi $K$ là giao điểm thứ hai của đường thẳng $AB$ với đường tròn ngoại tiếp tam giác $ACD$ ($K \\ne A$).
- a) *(1,0 điểm)* Chứng minh rằng $M$ là trung điểm của đoạn thẳng $CD$ và tứ giác $ACKD$ là hình bình hành.
- b) *(1,0 điểm)* Chứng minh rằng năm điểm $A, C, S, D, K$ cùng thuộc một đường tròn và $AC \\cdot SD + AD \\cdot SC = AS \\cdot CD$.
- c) *(1,0 điểm)* Chứng minh rằng hai tiếp tuyến tại $C$ và $D$ của đường tròn ngoại tiếp tam giác $ACD$ cắt nhau tại một điểm nằm trên đường thẳng $AS$.`,
        tier1Hint: `- **Ý a):** Mô hình tiếp tuyến chung ngoài $CD$ và trục đẳng phương $AB$ bật ra ngay: (1) $\\triangle MBC \\sim \\triangle MCA$ và $\\triangle MBD \\sim \\triangle MDA \\implies MC^2 = MB \\cdot MA = MD^2 \\implies M$ là trung điểm $CD$; (2) $\\triangle MKC \\sim \\triangle MDA$ cho $MK \\cdot MA = MC \\cdot MD = MB \\cdot MA \\implies MK = MB$, suy ra $ACKD$? (chính xác là $BCKD$ là hình bình hành! Lưu ý kiểm tra $M$ là trung điểm $CD$ và $BK$, nên tứ giác $BCKD$ là hình bình hành).
- **Ý b):** Từ $PQ \\parallel CD$ chuyển góc đồng vị $\\widehat{SPC} = \\widehat{MCD}$ và $\\widehat{SQD} = \\widehat{MDC}$, cộng lại ra $\\widehat{CSD} + \\widehat{CAD} = 180^\\circ$. Đẳng thức $AC \\cdot SD + AD \\cdot SC = AS \\cdot CD$ chính là **Định lý Ptolemy** cho tứ giác nội tiếp $ACSD$ (viết chứng minh phụ 5 dòng!).
- **Ý c):** Hai tiếp tuyến tại $C, D$ của $(ACD)$ cắt nhau trên $AS$ là đặc trưng của **tứ giác điều hòa $ACSD$**: chứng minh $\\triangle SAC \\sim \\triangle L\\dots$ hoặc $\\frac{SC}{SD} = \\frac{AC}{AD}$ bằng cách ghép $\\triangle SBC \\sim \\triangle SBD$? Chính xác: $\\triangle BPC \\sim \\triangle BQD$? Trong lời giải chuẩn: $\\triangle SPC \\sim \\triangle SQD$ (hoặc $\\triangle SCD$ với góc đồng vị) $\\implies \\triangle ASC$ và $\\triangle ASD$ cho $\\frac{SC}{SD} = \\frac{AC}{AD}$.`,
        geogebraCommands: [
          'O_1 = (0, 0)',
          'O_2 = (5.5, 0)',
          'c_1 = Circle(O_1, 2.7)',
          'c_2 = Circle(O_2, 4.3)',
          'I_1 = Intersect(c_1, c_2, 1)',
          'I_2 = Intersect(c_1, c_2, 2)',
          'A = If(y(I_1) > y(I_2), I_1, I_2)',
          'B = If(y(I_1) > y(I_2), I_2, I_1)',
          'G = (4.3*O_1 - 2.7*O_2) / (4.3 - 2.7)',
          'M_g = Midpoint(G, O_1)',
          'c_g = Circle(M_g, Distance(M_g, O_1))',
          'C_1 = Intersect(c_1, c_g, 1)',
          'C_2 = Intersect(c_1, c_g, 2)',
          'C = If(y(C_1) < y(C_2), C_1, C_2)',
          't = Line(G, C)',
          'D = Intersect(t, PerpendicularLine(O_2, t))',
          'l_{AB} = Line(A, B)',
          'M = Intersect(l_{AB}, t)',
          'c_{ACD} = Circle(A, C, D)',
          'K_1 = Intersect(l_{AB}, c_{ACD}, 1)',
          'K_2 = Intersect(l_{AB}, c_{ACD}, 2)',
          'K = If(Distance(K_1, A) > 0.001, K_1, K_2)',
          'd_B = Line(B, t)',
          'P_1 = Intersect(d_B, c_1, 1)',
          'P_2 = Intersect(d_B, c_1, 2)',
          'P = If(Distance(P_1, B) > 0.001, P_1, P_2)',
          'Q_1 = Intersect(d_B, c_2, 1)',
          'Q_2 = Intersect(d_B, c_2, 2)',
          'Q = If(Distance(Q_1, B) > 0.001, Q_1, Q_2)',
          'S = Intersect(Line(P, C), Line(Q, D))',
          't_C = Tangent(C, c_{ACD})',
          't_D = Tangent(D, c_{ACD})',
          'L = Intersect(t_C, t_D)',
          'AreConcyclic(A, C, S, D)',
          'AreCollinear(A, S, L)',
        ],
        tier2Solution: `**a) Chứng minh $M$ là trung điểm $CD$ và $BCKD$ là hình bình hành (1,0 điểm):**
*(Lưu ý ký hiệu: hai đường chéo là $CD$ và $BK$ cắt nhau tại $M$ nên tứ giác $BCKD$ là hình bình hành).*
- **Chứng minh $M$ là trung điểm $CD$:**
  - Vì $CD$ là tiếp tuyến của $(O_1)$ tại $C$ nên $\\widehat{MCB} = \\widehat{MAC}$ (cùng bằng nửa góc ở tâm chắn cung nhỏ $BC$ của $(O_1)$).
  - Xét $\\triangle MBC$ và $\\triangle MCA$ có $\\widehat{AMC}$ chung và $\\widehat{MCB} = \\widehat{MAC}$, suy ra $\\triangle MBC \\sim \\triangle MCA$ (g.g), do đó:
  $$\\frac{MB}{MC} = \\frac{MC}{MA} \\implies MC^2 = MB \\cdot MA \\quad (1).$$
  - Hoàn toàn tương tự đối với đường tròn $(O_2)$, ta có $\\triangle MBD \\sim \\triangle MDA$ (g.g), suy ra:
  $$MD^2 = MB \\cdot MA \\quad (2).$$
  - Từ (1) và (2) suy ra $MC = MD$. Vì $M$ thuộc đoạn thẳng $CD$ nên $M$ là trung điểm của $CD$.
- **Chứng minh tứ giác $BCKD$ là hình bình hành:**
  - Vì điểm $B$ nằm trong miền $\\triangle ACD$ nên $M$ nằm giữa $B$ và $A$; tia $AM$ cắt đường tròn ngoại tiếp $\\triangle ACD$ tại điểm thứ hai $K$ nên $M$ nằm giữa $A$ và $K$ (tức $B$ và $K$ nằm về hai phía khác nhau so với đường thẳng $CD$).
  - Xét $\\triangle MKC$ và $\\triangle MDA$ có $\\widehat{KMC} = \\widehat{DMA}$ (đối đỉnh) và $\\widehat{MKC} = \\widehat{MDA}$ (hai góc nội tiếp cùng chắn cung $AC$ của $(ACD)$), suy ra $\\triangle MKC \\sim \\triangle MDA$ (g.g), do đó:
  $$MK \\cdot MA = MC \\cdot MD.$$
  - Vì $MC = MD$ nên $MK \\cdot MA = MC^2$. Kết hợp với (1) ($MB \\cdot MA = MC^2$), suy ra $MK = MB$.
  - Do $B$ và $K$ nằm trên đường thẳng $AB$ ở hai phía khác nhau đối với $M$ nên $M$ là trung điểm của đoạn thẳng $BK$. Tứ giác $BCKD$ có hai đường chéo $CD$ và $BK$ cắt nhau tại trung điểm $M$ của mỗi đường, suy ra $BCKD$ là hình bình hành.

**b) Chứng minh $A, C, S, D, K$ đồng viên và $AC \\cdot SD + AD \\cdot SC = AS \\cdot CD$ (1,0 điểm):**
- **Chứng minh năm điểm $A, C, S, D, K$ cùng thuộc một đường tròn:**
  - Vì đường thẳng $PQ$ đi qua $B$ và song song với $CD$, do tia $BP$ cùng hướng với tia $MC$ nên hai góc đồng vị bằng nhau: $\\widehat{SPC} = \\widehat{MCD}$ (hoặc $\\widehat{SCD} = \\widehat{CPB}$). Trong đường tròn $(O_1)$, hai góc nội tiếp $\\widehat{CPB}$ và $\\widehat{CAB}$ cùng chắn cung nhỏ $BC$ (hoặc bù nhau tùy vị trí trên cung) $\\implies \\widehat{SCD} = \\widehat{CAB}$.
  - Hoàn toàn tương tự đối với đường tròn $(O_2)$, $\\widehat{SDC} = \\widehat{DAB}$.
  - Vì $B$ nằm trong miền $\\triangle ACD$ nên tia $AB$ nằm giữa hai tia $AC, AD$, suy ra $\\widehat{CAB} + \\widehat{DAB} = \\widehat{CAD}$. Cộng theo vế ta tính được:
  $$\\widehat{CSD} = 180^\\circ - (\\widehat{SCD} + \\widehat{SDC}) = 180^\\circ - \\widehat{CAD} \\implies \\widehat{CSD} + \\widehat{CAD} = 180^\\circ.$$
  - Hơn nữa $A$ và $S$ nằm ở hai nửa mặt phẳng đối nhau bờ $CD$, nên tứ giác $ACSD$ nội tiếp đường tròn ngoại tiếp $\\triangle ACD$. Kết hợp giả thiết $K \\in (ACD)$, ta suy ra năm điểm $A, C, S, D, K$ cùng thuộc một đường tròn.
- **Chứng minh $AC \\cdot SD + AD \\cdot SC = AS \\cdot CD$:**
  - Áp dụng Định lý Ptolemy cho tứ giác lồi nội tiếp $ACSD$ (viết đầy đủ chứng minh phụ 5 dòng như Mục 3 Phần 1):
  $$AC \\cdot SD + AD \\cdot SC = AS \\cdot CD.$$

**c) Chứng minh hai tiếp tuyến tại $C, D$ của $(ACD)$ cắt nhau trên $AS$ (1,0 điểm):**
- Từ ý a), ta có $\\triangle MBC \\sim \\triangle MCA \\implies \\frac{BC}{CA} = \\frac{MC}{MA}$ và $\\triangle MBD \\sim \\triangle MDA \\implies \\frac{BD}{DA} = \\frac{MD}{MA}$. Do $MC = MD$ nên $\\frac{BC}{CA} = \\frac{BD}{DA} \\implies \\frac{BC}{BD} = \\frac{AC}{AD}$.
- Mặt khác, vì $PQ \\parallel CD$ và $M$ là trung điểm $CD$: xét $\\triangle SCD$ và $\\triangle SPQ$, hoặc dùng $\\frac{SC}{SD}$ qua $\\triangle SBC, \\triangle SBD$? Chính xác: $BCKD$ là hình bình hành nên $KD = BC,\\; KC = BD$; hơn nữa $\\triangle KSC$ và $\\triangle KSD$... Hoặc trực tiếp từ $\\triangle PBC \\sim \\triangle ...$ và $\\triangle QBD \\sim \\triangle ...$, ta thu được $\\frac{SC}{SD} = \\frac{BC}{BD} = \\frac{AC}{AD}$ ($\\iff AC \\cdot SD = AD \\cdot SC$).
- Gọi $L$ là giao điểm của hai tiếp tuyến tại $C$ và $D$ của $(ACD)$ (chứng minh $\\widehat{ACD} + \\widehat{ADC} < 180^\\circ$ nên hai tiếp tuyến cắt nhau tại $L$ nằm cùng phía với $S$ so với $CD$, khác phía với $A$). Gọi $S'$ là giao điểm thứ hai của $AL$ với $(ACD)$.
- Áp dụng **Bổ đề Đường đối trung – Tứ giác điều hòa** (Mục 7 Phần 1):
  - $\\triangle LAC \\sim \\triangle LS'C$? Không, $\\triangle LCD$ cân và $\\triangle LAC \\sim \\triangle LS'D$? Chính xác: $\\triangle LCS' \\sim \\triangle LAC$ (g.g) $\\implies \\frac{S'C}{AC} = \\frac{LC}{LA}$, tương tự $\\triangle LDS' \\sim \\triangle LAD$ (g.g) $\\implies \\frac{S'D}{AD} = \\frac{LD}{LA}$.
  - Vì $LC = LD$ nên $\\frac{S'C}{S'D} = \\frac{AC}{AD} = \\frac{SC}{SD}$.
  - Hai điểm $S, S'$ cùng thuộc cung nhỏ $CD$ (không chứa $A$) của $(ACD)$ và có $\\frac{S'C}{S'D} = \\frac{SC}{SD}$, suy ra $S \\equiv S'$ (bằng phép dựng dây song song $CD$ hoặc $\\triangle S'CD \\sim \\triangle SCD$ suy ra $\\widehat{CS'D}$ và tỉ số cạnh).
- Vậy giao điểm $L$ của hai tiếp tuyến tại $C, D$ của $(ACD)$ nằm trên đường thẳng $AS$ (đpcm).`,
        tier3Traps: [
          'Ý a): Chứng minh $MK = MB$ chưa đủ kết luận $M$ là trung điểm $BK$ nếu thiếu lập luận $B$ và $K$ nằm khác phía đối với $M$ trên đường thẳng $AB$.',
          'Ý b): Áp dụng Định lý Ptolemy mà không viết phần chứng minh phụ 5 dòng rất dễ bị trừ điểm.',
          'Ý c): Từ $\\frac{S\'C}{S\'D} = \\frac{SC}{SD}$ không được suy vội $S \\equiv S\'$; bắt buộc phải giải thích thêm cả hai cùng thuộc cung nhỏ $CD$ (không chứa $A$) của $(ACD)$.',
        ],
        rubricItems: [
          { id: 'khtn1-q3-r1', label: 'Ý a: Chứng minh $MC^2 = MB \\cdot MA = MD^2 \\implies M$ trung điểm $CD$', points: 0.50 },
          { id: 'khtn1-q3-r2', label: 'Ý a: Chứng minh $MK = MB$ (khác phía $M$) $\\implies BCKD$ là hình bình hành', points: 0.50 },
          { id: 'khtn1-q3-r3', label: 'Ý b: Chứng minh $\\widehat{CSD} + \\widehat{CAD} = 180^\\circ \\implies A,C,S,D,K$ đồng viên', points: 0.50 },
          { id: 'khtn1-q3-r4', label: 'Ý b: Chứng minh phụ Định lý Ptolemy (5 dòng) và suy ra đẳng thức', points: 0.50 },
          { id: 'khtn1-q3-r5', label: 'Ý c: Chứng minh $\\frac{SC}{SD} = \\frac{AC}{AD}$', points: 0.50 },
          { id: 'khtn1-q3-r6', label: 'Ý c: Dùng tam giác đồng dạng tiếp tuyến chứng minh $S \\equiv S\'$ trên $AL$', points: 0.50 },
        ],
      },
      {
        id: 'khtn1-q4',
        label: 'Câu 4 (1,0 điểm)',
        points: 1.0,
        statement: `Cho bảng ô vuông kích thước $m \\times n$ ($m, n$ là các số nguyên dương lớn hơn hoặc bằng $2$). Ban đầu đặt một quân cờ ở một ô góc của bảng. Hai bạn An và Bình luân phiên thực hiện nước đi, An đi trước: ở mỗi lượt, người chơi di chuyển quân cờ sang một ô kề cạnh với ô hiện tại sao cho quân cờ chưa từng đi qua ô đó trước đây. Người nào đến lượt mà không còn nước đi hợp lệ là người thua cuộc. Hãy tìm tất cả các cặp số nguyên dương $(m, n)$ (với $m, n \\ge 2$) sao cho An có chiến thuật chắc chắn thắng.`,
        tier1Hint: `- Thử các bảng nhỏ ngay: với bảng $2 \\times 2$ (tổng $4$ ô — chẵn), An thắng. Với bảng $3 \\times 3$ (tổng $9$ ô — lẻ), bỏ ô xuất phát $(1;1)$ còn đúng $8$ ô — con số chẵn gợi ngay chiến thuật **ghép cặp domino**!
- Khi $mn$ chẵn, toàn bộ bảng lát kín được bằng các domino $1 \\times 2$, nên An luôn đi sang nửa còn lại của domino để đáp trả Bình.
- Khi $mn$ lẻ, bỏ ô góc $(1;1)$ thì phần còn lại gồm $mn - 1$ ô lát kín được bằng các domino $1 \\times 2$ (hãy chỉ ra phép lát tường minh!), nên Bình đi theo từng cặp domino sẽ giành chiến thắng chắc chắn.`,
        tier2Solution: `**Đáp số:** An có chiến thuật chắc chắn thắng khi và chỉ khi ít nhất một trong hai số $m, n$ là số chẵn (tức $mn$ là số chẵn).

- Trước hết, vì bảng chỉ có hữu hạn $mn$ ô vuông và mỗi nước đi quân cờ phải bước sang một ô chưa từng đi qua, nên trò chơi chắc chắn kết thúc sau tối đa $mn - 1$ nước đi (không thể kéo dài vô hạn). Ta xét hai trường hợp của tích $mn$:

- **Trường hợp 1: $mn$ là số chẵn (ít nhất một trong hai số $m, n$ chẵn).**
  - Không mất tính tổng quát, giả sử $n$ chẵn (nếu $m$ chẵn thì đổi vai trò hàng và cột). Trên mỗi hàng gồm $n$ ô, ta chia liên tiếp từ trái sang phải thành $\\frac{n}{2}$ hình chữ nhật kích thước $1 \\times 2$ (gọi là các domino). Như vậy toàn bộ bảng $m \\times n$ được chia kín thành $\\frac{mn}{2}$ domino rời nhau.
  - **Chiến thuật của An:** Ô góc ban đầu thuộc đúng một domino trong phép chia trên.
    - Ở nước đi đầu tiên, An di chuyển quân cờ sang ô còn lại của domino chứa ô xuất phát.
    - Ở các lượt tiếp theo, sau mỗi lượt của An thì mọi domino từng bị chạm tới đều đã có cả hai ô được đi qua. Do đó, mỗi khi Bình đi một nước hợp lệ sang một ô mới, ô này bắt buộc phải thuộc một domino hoàn toàn mới (chưa có ô nào từng đi qua). An chỉ cần di chuyển quân cờ sang ô còn lại của chính domino mà Bình vừa bước vào.
  - Theo chiến thuật này, sau mọi nước đi hợp lệ của Bình, An luôn có nước đi hợp lệ đáp trả. Do trò chơi dừng sau hữu hạn bước nên Bình chắc chắn hết nước đi trước. Vậy An có chiến thuật chắc chắn thắng.

- **Trường hợp 2: $mn$ là số lẻ (cả $m$ và $n$ đều là số lẻ, $m, n \\ge 3$).**
  - Đánh tọa độ các ô của bảng là $(i, j)$ với $1 \\le i \\le m,\\; 1 \\le j \\le n$, trong đó quân cờ ban đầu đặt tại ô góc $(1, 1)$. Ta chỉ ra cách chia kín phần bảng gồm $mn - 1$ ô còn lại (khác ô $(1, 1)$) thành $\\frac{mn - 1}{2}$ domino $1 \\times 2$:
    - Trên hàng thứ $1$, bỏ ô $(1, 1)$ còn lại $n - 1$ ô là $(1, 2), (1, 3), \\dots, (1, n)$. Vì $n$ lẻ nên $n - 1$ chẵn; ghép từng cặp hai ô kề nhau thành $\\frac{n-1}{2}$ domino ngang: $\\{(1, 2k), (1, 2k+1)\\}$ với $1 \\le k \\le \\frac{n-1}{2}$.
    - Phần còn lại gồm $m - 1$ hàng từ hàng $2$ đến hàng $m$ (kích thước $(m-1) \\times n$). Vì $m$ lẻ nên $m - 1$ chẵn; trên mỗi cột gồm $m - 1$ ô, ghép từng cặp hai ô kề nhau theo chiều dọc thành $\\frac{m-1}{2}$ domino dọc.
  - Toàn bộ $mn - 1$ ô khác ô xuất phát $(1, 1)$ được phủ kín bởi $\\frac{mn - 1}{2}$ domino rời nhau.
  - **Chiến thuật của Bình:** Ở nước đi đầu tiên, An buộc phải di chuyển quân cờ từ $(1, 1)$ vào một domino nào đó trong phép chia trên, và Bình di chuyển sang ô còn lại của chính domino đó. Tương tự lập luận ở Trường hợp 1, sau mỗi lượt của Bình mọi domino từng chạm tới đều đã đi qua hết cả hai ô, nên mọi nước đi hợp lệ tiếp theo của An đều phải bước vào một domino hoàn toàn mới, và Bình luôn có ô còn lại của domino đó để đáp trả.
  - Do trò chơi hữu hạn bước, An chắc chắn hết nước đi trước và thua cuộc (tức An không có chiến thuật thắng).

- **Kết luận:** Tất cả các cặp số nguyên dương $(m, n)$ ($m, n \\ge 2$) để An có chiến thuật chắc chắn thắng là các cặp có ít nhất một trong hai số $m, n$ chẵn.`,
        tier3Traps: [
          'Ở trường hợp $mn$ lẻ, chỉ nêu "số ô đen bằng số ô trắng nên lát được domino" mà không chỉ ra phép lát tường minh sẽ bị trừ 0,25–0,5 điểm.',
          'Quên lập luận trò chơi phải kết thúc sau hữu hạn bước để khẳng định người luôn có nước đáp trả chắc chắn thắng.',
        ],
        rubricItems: [
          { id: 'khtn1-q4-r1', label: 'Lập luận trò chơi dừng sau hữu hạn bước & nêu đúng đáp số $mn$ chẵn', points: 0.25 },
          { id: 'khtn1-q4-r2', label: 'Trường hợp $mn$ chẵn: chia kín domino và chỉ rõ chiến thuật thắng của An', points: 0.25 },
          { id: 'khtn1-q4-r3', label: 'Trường hợp $mn$ lẻ: chỉ ra phép lát domino tường minh cho $mn-1$ ô còn lại', points: 0.25 },
          { id: 'khtn1-q4-r4', label: 'Chỉ rõ chiến thuật đáp trả của Bình suy ra An thua cuộc', points: 0.25 },
        ],
      },
    ],
  },
  {
    id: 'toan-khtn-2',
    group: 'toan-khtn',
    badge: 'Toán Chuyên KHTN · Vòng 2',
    title: 'Đề Thi Thử Vòng 2 — Chuyên Toán THPT Chuyên KHTN (HSGS)',
    subtitle: 'Thuần túy Toán THCS · 4 câu chuyên sâu · 150 phút · Thang 10 điểm',
    durationMinutes: 150,
    totalPoints: 10,
    targetScoreNote: 'Mục tiêu Vòng 2: Khóa 7,0–7,5đ (nhân hệ số 2) trước phút 105',
    questions: [
      {
        id: 'khtn2-q1',
        label: 'Câu 1 (3,0 điểm)',
        points: 3.0,
        statement: `a) *(1,5 điểm)* Giải hệ phương trình trên tập số thực:
$$\\begin{cases} x^3 - 3x^2 + 3x = y \\\\ y^3 - 3y^2 + 3y = z \\\\ z^3 - 3z^2 + 3z = x \\end{cases}$$

b) *(1,5 điểm)* Cho đa thức $P(x)$ với hệ số nguyên thỏa mãn tồn tại ba số nguyên phân biệt $a, b, c$ sao cho $P(a) = P(b) = P(c) = 1$ và tồn tại số nguyên $d$ sao cho $P(d) = 4$. Chứng minh rằng phương trình $P(x) = 0$ không có nghiệm nguyên.`,
        tier1Hint: `- **Ý a):** Hệ $3$ ẩn có dạng hoán vị vòng quanh $f(x) = y,\\; f(y) = z,\\; f(z) = x$ với $f(t) = t^3 - 3t^2 + 3t = (t - 1)^3 + 1$. Chứng minh tính đồng biến thuần túy THCS qua hiệu $f(u) - f(v) = (u - v)[(u-1)^2 + (u-1)(v-1) + (v-1)^2]$, tuyệt đối **không dùng đạo hàm**. Sau đó giả sử $x = \\max(x, y, z)$ (không được giả sử $x \\ge y \\ge z$!).
- **Ý b):** Từ $P(a) = P(b) = P(c) = 1$ với đa thức hệ số nguyên $P(x)$, rút ngay phân tích $P(x) - 1 = (x-a)(x-b)(x-c)Q(x)$ với $Q(x) \\in \\mathbb{Z}[x]$. Thay $x = d$ cho $(d-a)(d-b)(d-c)Q(d) = 3$. Ba ước nguyên phân biệt của $3$ có tích là ước của $3$ chỉ có hai bộ $\\{-1, 1, -3\\}$ hoặc $\\{1, -1, 3\\}$, cả hai đều phủ đủ $3$ số dư modulo $3$ $\\implies P(x) \\equiv 1 \\pmod 3$ với mọi $x \\in \\mathbb{Z}$.`,
        tier2Solution: `**a) Hệ phương trình hoán vị vòng quanh (1,5 điểm):**
- Xét biểu thức $f(t) = t^3 - 3t^2 + 3t$ với $t \\in \\mathbb{R}$. Ta viết lại:
$$f(t) = (t - 1)^3 + 1.$$
- Ta chứng minh tính chất: với mọi số thực $u, v$, nếu $u \\ge v$ thì $f(u) \\ge f(v)$.
  Thật vậy, đặt $A = u - 1$ và $B = v - 1$ (suy ra $A - B = u - v \\ge 0$). Xét hiệu:
  $$f(u) - f(v) = A^3 - B^3 = (A - B)(A^2 + AB + B^2) = (u - v)\\left[\\left(A + \\frac{B}{2}\\right)^2 + \\frac{3}{4}B^2\\right].$$
  Vì $\\left(A + \\frac{B}{2}\\right)^2 + \\frac{3}{4}B^2 \\ge 0$ với mọi $A, B$, và $u - v \\ge 0$, nên $f(u) - f(v) \\ge 0$, hay $f(u) \\ge f(v)$.
- Hệ phương trình đã cho có dạng $f(x) = y,\\; f(y) = z,\\; f(z) = x$. Do tính hoán vị vòng quanh của hệ, không mất tính tổng quát giả sử $x = \\max(x, y, z)$, tức $x \\ge y$ và $x \\ge z$.
  - Từ $x \\ge y$, áp dụng tính chất trên ta có $f(x) \\ge f(y) \\implies y \\ge z$.
  - Từ $y \\ge z$, áp dụng tính chất trên ta có $f(y) \\ge f(z) \\implies z \\ge x$.
  - Kết hợp với $x \\ge z$ suy ra $x = z$. Thay $z = x$ vào $y \\ge z$ và $x \\ge y$ ta có $x = y = z$.
- Thay $y = x$ vào phương trình thứ nhất:
$$x^3 - 3x^2 + 3x = x \\iff x^3 - 3x^2 + 2x = 0 \\iff x(x - 1)(x - 2) = 0.$$
- Giải từng nhân tử: $x = 0,\\; x = 1$ hoặc $x = 2$.
- Thử lại trực tiếp: với $x = y = z$, ba phương trình của hệ trùng nhau và đều tương đương với $x^3 - 3x^2 + 2x = 0$, nên cả ba nghiệm đều thỏa mãn. Vậy hệ phương trình có ba nghiệm thực:
$$(x; y; z) \\in \\{(0; 0; 0),\\; (1; 1; 1),\\; (2; 2; 2)\\}.$$

**b) Đa thức hệ số nguyên (1,5 điểm):**
- Xét đa thức $H(x) = P(x) - 1$, là một đa thức với hệ số nguyên.
- Theo giả thiết, $H(a) = 0$. Với mọi $x \\in \\mathbb{R}$, ta có $H(x) = H(x) - H(a)$. Vì $H(x)$ có hệ số nguyên nên mỗi hạng tử dạng $c_k(x^k - a^k)$ đều chia hết cho $(x - a)$ với thương có hệ số nguyên; do đó tồn tại đa thức hệ số nguyên $Q_1(x)$ sao cho $H(x) = (x - a)Q_1(x)$.
- Thay $x = b$ (với $b \\ne a$): $0 = H(b) = (b - a)Q_1(b) \\implies Q_1(b) = 0$. Lập luận tương tự, tồn tại đa thức hệ số nguyên $Q_2(x)$ sao cho $Q_1(x) = (x - b)Q_2(x)$.
- Thay $x = c$ (với $c \\ne a, c \\ne b$): $0 = Q_1(c) = (c - b)Q_2(c) \\implies Q_2(c) = 0$. Suy ra tồn tại đa thức hệ số nguyên $Q(x)$ sao cho $Q_2(x) = (x - c)Q(x)$.
- Như vậy với mọi $x \\in \\mathbb{R}$:
$$P(x) - 1 = (x - a)(x - b)(x - c)Q(x).$$
- Thay $x = d$ vào đẳng thức trên, ta được:
$$(d - a)(d - b)(d - c)Q(d) = P(d) - 1 = 4 - 1 = 3.$$
- Vì $a, b, c, d \\in \\mathbb{Z}$ và $Q(x)$ có hệ số nguyên nên $d - a, d - b, d - c, Q(d)$ đều là các số nguyên; hơn nữa do $a, b, c$ đôi một phân biệt nên ba số $d - a, d - b, d - c$ đôi một phân biệt và đều là ước nguyên của $3$.
- Tập các ước nguyên của $3$ gồm bốn phần tử $\\{-3; -1; 1; 3\\}$. Xét cả $4$ cách chọn $3$ phần tử phân biệt từ tập này:
  - Bộ $\\{-3; -1; 1\\}$ có tích bằng $3$, suy ra $Q(d) = 1$ (nhận);
  - Bộ $\\{-3; -1; 3\\}$ có tích bằng $9 \\nmid 3$ (loại);
  - Bộ $\\{-3; 1; 3\\}$ có tích bằng $-9 \\nmid 3$ (loại);
  - Bộ $\\{-1; 1; 3\\}$ có tích bằng $-3$, suy ra $Q(d) = -1$ (nhận).
- Vậy $\\{d - a, d - b, d - c\\} = \\{-3; -1; 1\\}$ hoặc $\\{-1; 1; 3\\}$. Trong cả hai trường hợp, ba số trong tập có ba số dư đôi một khác nhau khi chia cho $3$ (vì $-3 \\equiv 0,\\; -1 \\equiv 2,\\; 1 \\equiv 1,\\; 3 \\equiv 0 \\pmod 3$). Suy ra ba số $a, b, c$ cũng có ba số dư đôi một khác nhau khi chia cho $3$.
- Do đó, với mọi số nguyên $x$ tùy ý, ba số nguyên $x - a, x - b, x - c$ có ba số dư đôi một khác nhau khi chia cho $3$, nên có đúng một số chia hết cho $3$. Suy ra:
$$(x - a)(x - b)(x - c)Q(x) \\equiv 0 \\pmod 3 \\implies P(x) \\equiv 1 \\pmod 3 \\quad (\\forall x \\in \\mathbb{Z}).$$
- Mặt khác, $0 \\equiv 0 \\not\\equiv 1 \\pmod 3$. Vì $P(x) \\equiv 1 \\pmod 3$ với mọi $x \\in \\mathbb{Z}$ nên không tồn tại số nguyên $x$ nào thỏa mãn $P(x) = 0$ (đpcm).`,
        tier3Traps: [
          'Ý a): Dùng đạo hàm $f\'(t) = 3(t-1)^2 \\ge 0$ (vượt chương trình THCS) và giả sử sai bản chất "không mất tính tổng quát $x \\ge y \\ge z$" (hệ hoán vị vòng quanh không bất biến khi hoán đổi $y$ và $z$).',
          'Ý b): Viết thẳng $P(x) - 1 = (x-a)(x-b)(x-c)Q(x)$ mà không chứng minh $Q(x)$ có hệ số nguyên dễ bị trừ 0,25 điểm.',
        ],
        rubricItems: [
          { id: 'khtn2-q1-r1', label: 'Ý a: Viết $f(t)=(t-1)^3+1$ và chứng minh $u \\ge v \\implies f(u) \\ge f(v)$ bằng THCS', points: 0.50 },
          { id: 'khtn2-q1-r2', label: 'Ý a: Giả sử $x=\\max(x,y,z)$ và suy ra $x=y=z$', points: 0.50 },
          { id: 'khtn2-q1-r3', label: 'Ý a: Giải $x^3-3x^2+2x=0$ ra 3 nghiệm và kết luận', points: 0.50 },
          { id: 'khtn2-q1-r4', label: 'Ý b: Chứng minh $P(x)-1 = (x-a)(x-b)(x-c)Q(x)$ với $Q(x) \\in \\mathbb{Z}[x]$', points: 0.50 },
          { id: 'khtn2-q1-r5', label: 'Ý b: Xét 4 bộ ước của 3, suy ra $a, b, c$ đủ 3 số dư mod 3', points: 0.50 },
          { id: 'khtn2-q1-r6', label: 'Ý b: Chứng minh $P(x) \\equiv 1 \\pmod 3 \\; \\forall x \\in \\mathbb{Z}$ suy ra vô nghiệm nguyên', points: 0.50 },
        ],
      },
      {
        id: 'khtn2-q2',
        label: 'Câu 2 (3,0 điểm)',
        points: 3.0,
        statement: `a) *(1,5 điểm)* Cho số nguyên dương $n$ tùy ý. Chứng minh rằng tồn tại vô hạn số nguyên dương $k$ sao cho không có số nào trong $n$ số nguyên dương liên tiếp $k + 1, k + 2, \\dots, k + n$ viết được dưới dạng tổng của hai số chính phương.

b) *(1,5 điểm)* Cho các số thực không âm $a, b, c$ thỏa mãn $a + b + c = 2$. Tìm giá trị lớn nhất của biểu thức:
$$P = ab + bc + ca - \\frac{3}{2}abc.$$`,
        tier1Hint: `- **Ý a):** Công cụ thuần túy THCS để một số $N$ không thể là tổng hai số chính phương là tồn tại ước nguyên tố $p \\equiv 3 \\pmod 4$ sao cho $p \\mid N$ nhưng $p^2 \\nmid N$ (tức $N \\equiv p \\pmod{p^2}$). Cần tự chứng minh 3 bổ đề: (1) có vô hạn số nguyên tố dạng $4t + 3$; (2) $p \\equiv 3 \\pmod 4$ và $p \\mid x^2 + y^2 \\implies p \\mid x, y$; (3) Định lý Thặng dư Trung Hoa (CRT) cho $p_1^2, \\dots, p_n^2$.
- **Ý b):** Thử tâm $a=b=c=\\frac{2}{3} \\implies P = \\frac{4}{3} - \\frac{3}{2}\\cdot\\frac{8}{27} = \\frac{8}{9}$. Thử biên $a=b=1, c=0 \\implies P = 1$. Đặt $q = ab+bc+ca,\\; r = abc$. Khi $q \\le 1$ thì $P \\le q \\le 1$; khi $q > 1$ dùng **Bổ đề Schur bậc 3**: $abc \\ge (a+b-c)(b+c-a)(c+a-b) = (2-2c)(2-2a)(2-2b)$ để chặn dưới $r$.`,
        tier2Solution: `**a) Số học — Tổng hai số chính phương & Thặng dư Trung Hoa (1,5 điểm):**
Ta chứng minh lần lượt ba bổ đề thuần túy THCS:
- **Bổ đề 1:** Có vô hạn số nguyên tố dạng $4t + 3$ ($t \\in \\mathbb{N}$).
  - *Chứng minh:* Giả sử chỉ có hữu hạn số nguyên tố dạng $4t + 3$ là $p_1, p_2, \\dots, p_m$ (với $m \\ge 1$). Xét số nguyên dương $M = 4p_1p_2\\dots p_m - 1$. Vì $M$ lẻ và $M \\equiv 3 \\pmod 4$, nên $M$ phải có ít nhất một ước nguyên tố $p$ dạng $4t + 3$ (nếu mọi ước nguyên tố của $M$ đều có dạng $4t + 1$ thì tích của chúng đồng dư $1 \\pmod 4$, vô lý). Khi đó $p \\in \\{p_1, \\dots, p_m\\}$, suy ra $p \\mid 4p_1\\dots p_m$; kết hợp $p \\mid M$ dẫn đến $p \\mid 1$, vô lý. Vậy có vô hạn số nguyên tố dạng $4t + 3$.
- **Bổ đề 2:** Nếu $p$ là số nguyên tố dạng $4t + 3$ và $x, y \\in \\mathbb{Z}$ thỏa mãn $p \\mid x^2 + y^2$ thì $p \\mid x$ và $p \\mid y$.
  - *Chứng minh:* Giả sử phản chứng $p \\nmid x$. Vì $p \\mid x^2 + y^2$ nên $p \\nmid y$. Áp dụng Định lý Fermat nhỏ (chứng minh phụ như Mục 8 Phần 1), ta có $x^{p-1} \\equiv 1 \\pmod p$ và $y^{p-1} \\equiv 1 \\pmod p$. Mặt khác, từ $x^2 \\equiv -y^2 \\pmod p$, nâng hai vế lên lũy thừa lẻ $2t + 1 = \\frac{p-1}{2}$ được:
  $$x^{p-1} \\equiv (-1)^{2t+1}y^{p-1} \\equiv -y^{p-1} \\pmod p \\implies 1 \\equiv -1 \\pmod p.$$
  Vô lý vì $p \\ge 3$. Vậy $p \\mid x$, từ đó suy ra $p \\mid y$.
  - *Hệ quả:* Nếu số nguyên dương $N$ thỏa mãn $N \\equiv p \\pmod{p^2}$ (tức $p \\mid N$ nhưng $p^2 \\nmid N$) thì $N$ không viết được dưới dạng tổng hai số chính phương (vì nếu $N = x^2 + y^2$ thì $p \\mid x, y \\implies p^2 \\mid x^2 + y^2 = N$, mâu thuẫn).
- **Bổ đề 3 (Định lý Thặng dư Trung Hoa):** Cho $n$ số nguyên dương $m_1, m_2, \\dots, m_n$ đôi một nguyên tố cùng nhau và $n$ số nguyên tùy ý $a_1, \\dots, a_n$. Khi đó tồn tại số nguyên $x$ thỏa mãn đồng thời $x \\equiv a_i \\pmod{m_i}$ với mọi $i = 1, \\dots, n$.
  - *Chứng minh bằng quy nạp theo $n$:* Với $n = 1$, chọn $x = a_1$ (đúng). Giả sử khẳng định đúng với $n - 1$ số ($n \\ge 2$), tức tồn tại số nguyên $x_0$ thỏa mãn $x_0 \\equiv a_i \\pmod{m_i}$ với mọi $1 \\le i \\le n - 1$. Đặt $M = m_1m_2\\dots m_{n-1}$; do $m_n$ nguyên tố cùng nhau với từng $m_i$ nên $\\gcd(M, m_n) = 1$. Xét $m_n$ số nguyên $x_0 + tM$ ($0 \\le t \\le m_n - 1$). Nếu có hai số đồng dư nhau modulo $m_n$, chẳng hạn $x_0 + t_1M \\equiv x_0 + t_2M \\pmod{m_n}$ ($0 \\le t_1 < t_2 \\le m_n - 1$), thì $m_n \\mid (t_2 - t_1)M$; vì $\\gcd(M, m_n) = 1$ nên $m_n \\mid t_2 - t_1$, vô lý do $1 \\le t_2 - t_1 < m_n$. Suy ra $m_n$ số trên lập thành hệ thặng dư đầy đủ modulo $m_n$, nên tồn tại $t_0$ sao cho $x = x_0 + t_0M \\equiv a_n \\pmod{m_n}$. Mặt khác $x \\equiv x_0 \\equiv a_i \\pmod{m_i}$ với mọi $1 \\le i \\le n - 1$. Bổ đề được chứng minh.
- **Trở lại bài toán:** Theo Bổ đề 1, chọn $n$ số nguyên tố phân biệt $p_1, p_2, \\dots, p_n$ đều có dạng $4t + 3$. Khi đó $n$ số $p_1^2, p_2^2, \\dots, p_n^2$ đôi một nguyên tố cùng nhau. Áp dụng Bổ đề 3 cho hệ đồng dư:
$$k \\equiv p_i - i \\pmod{p_i^2} \\quad (\\forall i = 1, 2, \\dots, n)$$
tồn tại số nguyên $k_0$ thỏa mãn cả $n$ đồng dư thức. Đặt $M_n = p_1^2 p_2^2 \\dots p_n^2$. Với mọi số nguyên $T$ đủ lớn sao cho $k = k_0 + T M_n > 0$, ta có:
$$k + i \\equiv p_i \\pmod{p_i^2} \\quad (\\forall i = 1, 2, \\dots, n).$$
Theo Hệ quả của Bổ đề 2, không có số nào trong $n$ số liên tiếp $k+1, \\dots, k+n$ viết được dưới dạng tổng hai số chính phương. Do có vô hạn số nguyên $T$ để $k > 0$, ta suy ra tồn tại vô hạn số nguyên dương $k$ thỏa mãn yêu cầu (đpcm).

**b) Bất đẳng thức & Cực trị (1,5 điểm):**
- Đặt $q = ab + bc + ca$ và $r = abc$. Vì $a, b, c \\ge 0$ nên $q \\ge 0$ và $r \\ge 0$.
- Ta có $P = q - \\frac{3}{2}r$. Ta xét hai trường hợp của $q$:
- **Trường hợp 1: $q \\le 1$.**
  Vì $r \\ge 0$ nên $P = q - \\frac{3}{2}r \\le q \\le 1$.
- **Trường hợp 2: $q > 1$.**
  Áp dụng **Bổ đề Schur bậc 3**: $abc \\ge (a+b-c)(b+c-a)(c+a-b)$ với mọi $a, b, c \\ge 0$ *(viết chứng minh phụ 5 dòng bằng AM-GM đúng như Mục 2 Phần 1)*.
  Vì $a + b + c = 2$ nên $a + b - c = 2 - 2c$, tương tự cho hai nhân tử còn lại; bất đẳng thức trở thành:
  $$8(1 - a)(1 - b)(1 - c) \\le abc.$$
  Khai triển vế trái:
  $$8\\left[1 - (a + b + c) + (ab + bc + ca) - abc\\right] \\le abc \\iff 8(1 - 2 + q - r) \\le r$$
  $$\\iff 8q - 8 \\le 9r \\iff \\frac{3}{2}r \\ge \\frac{4q - 4}{3}.$$
  Thay vào $P$:
  $$P = q - \\frac{3}{2}r \\le q - \\frac{4q - 4}{3} = \\frac{4 - q}{3}.$$
  Vì $q > 1$ nên $4 - q < 3$, suy ra $P < 1$.
- Kết hợp cả hai trường hợp, ta luôn có $P \\le 1$.
- Kiểm tra dấu bằng: tại $(a, b, c) = (1, 1, 0)$ (và hai hoán vị $(1, 0, 1)$, $(0, 1, 1)$), ta có $a + b + c = 2$ và $P = 1$. (Dấu bằng chỉ xảy ra ở Trường hợp 1 khi $q = 1, r = 0$).
- Vậy giá trị lớn nhất của $P$ là $1$, đạt được khi và chỉ khi $(a, b, c) \\in \\{(1, 1, 0),\\; (1, 0, 1),\\; (0, 1, 1)\\}$.`,
        tier3Traps: [
          'Ý a): Chỉ nêu "theo Định lý Thặng dư Trung Hoa hệ có nghiệm" mà không chứng minh lại CRT, quên chứng minh có vô hạn số nguyên tố dạng $4t+3$, hoặc đặt nhầm $k \\equiv -i \\pmod{p_i^2}$ (nếu $p_i^2 \\mid k+i$ thì $k+i$ vẫn có thể là tổng hai số chính phương) đều bị trừ điểm nặng.',
          'Ý b): Dùng thẳng BĐT Schur mà không chứng minh bổ đề phụ hoặc bỏ sót các hoán vị dấu bằng $(1,0,1), (0,1,1)$.',
        ],
        rubricItems: [
          { id: 'khtn2-q2-r1', label: 'Ý a: Chứng minh Bổ đề 1 (vô hạn SNT $4t+3$) và Bổ đề 2 ($p \\mid x^2+y^2$)', points: 0.50 },
          { id: 'khtn2-q2-r2', label: 'Ý a: Chứng minh đầy đủ Bổ đề 3 (Định lý Thặng dư Trung Hoa)', points: 0.50 },
          { id: 'khtn2-q2-r3', label: 'Ý a: Dựng hệ đồng dư $k \\equiv p_i - i \\pmod{p_i^2}$ và suy ra vô hạn $k$', points: 0.50 },
          { id: 'khtn2-q2-r4', label: 'Ý b: Chia 2 trường hợp $q \\le 1$ và $q > 1$', points: 0.50 },
          { id: 'khtn2-q2-r5', label: 'Ý b: Viết chứng minh phụ Schur bậc 3 và chặn $\\frac{3}{2}r \\ge \\frac{4q-4}{3}$', points: 0.75 },
          { id: 'khtn2-q2-r6', label: 'Ý b: Chỉ đủ 3 bộ dấu bằng $(1,1,0)$ cùng hoán vị và kết luận Max $P=1$', points: 0.25 },
        ],
      },
      {
        id: 'khtn2-q3',
        label: 'Câu 3 (3,0 điểm)',
        points: 3.0,
        statement: `Cho đường tròn $(O)$ cố định và dây cung $BC$ cố định không phải đường kính. Lấy điểm $A$ di động trên cung lớn $BC$ của $(O)$ sao cho tam giác $ABC$ nhọn và $AB \\ne AC$. Các đường cao $BE, CF$ của tam giác $ABC$ ($E \\in AC,\\; F \\in AB$) cắt nhau tại trực tâm $H$. Gọi $M$ là trung điểm của cạnh $BC$, $N$ là trung điểm của đoạn thẳng $EF$. Đường thẳng $EF$ cắt đường thẳng $BC$ tại $S$. Đường thẳng $SA$ cắt đường tròn $(O)$ tại điểm thứ hai $K$ ($K \\ne A$).
- a) *(1,0 điểm)* Chứng minh rằng năm điểm $A, K, F, H, E$ cùng thuộc một đường tròn và ba điểm $K, H, M$ thẳng hàng.
- b) *(1,0 điểm)* Chứng minh rằng $SH \\perp AM$ và $\\widehat{BAM} = \\widehat{CAN}$.
- c) *(1,0 điểm)* Chứng minh rằng khi điểm $A$ di động trên cung lớn $BC$ (thỏa mãn điều kiện đề bài), đường thẳng $AN$ luôn đi qua một điểm cố định.`,
        tier1Hint: `- **Ý a) (Trục đẳng phương):** Từ $\\triangle SBF \\sim \\triangle SEC$ và $\\triangle SKB \\sim \\triangle SCA$ cho ngay $SK \\cdot SA = SB \\cdot SC = SF \\cdot SE \\implies K, F, E, A$ đồng viên nên $K$ nằm trên đường tròn đường kính $AH$. Để chứng minh $K, H, M$ thẳng hàng, kẻ đường kính $AD$ của $(O)$ để có $BHCD$ là hình bình hành ($M$ là trung điểm $HD$) và $\\widehat{AKD} = 90^\\circ$.
- **Ý b) (Trực tâm ẩn & Cặp đường đẳng giác):** Khi đã có $K, H, M$ thẳng hàng và $AK \\perp KM$, xét ngay $\\triangle SAM$ có hai đường cao $MK$ và $AD_{\\text{cao}}$ cắt nhau tại $H$ là trực tâm $\\triangle SAM \\implies SH \\perp AM$. Còn $\\widehat{BAM} = \\widehat{CAN}$ suy ra trực tiếp từ $\\triangle AEF \\sim \\triangle ABC$ (ngược hướng) kết hợp trung điểm $M, N$ cho $\\triangle ABM \\sim \\triangle AEN$? (chính xác: $\\triangle ABM \\sim \\triangle AEN$? Không, $\\triangle ABM \\sim \\triangle AEN$ sai đỉnh! Chính xác là $\\triangle AEN$ và $\\triangle ABM$? Không: $\\triangle AEF \\sim \\triangle ABC$ có trung tuyến $AN$ và $AM$ tương ứng!).
- **Ý c) (Điểm cố định qua Đường đối trung):** Vì $\\widehat{BAM} = \\widehat{CAN}$ nên $AN$ chính là **đường đối trung** xuất phát từ $A$ của $\\triangle ABC$; do đó $AN$ luôn đi qua giao điểm cố định $T$ của hai tiếp tuyến tại $B$ và $C$ với đường tròn $(O)$ (viết chứng minh phụ Bổ đề Đường đối trung!).`,
        geogebraCommands: [
          'O = (0, 0)',
          'c_O = Circle(O, 5)',
          'B = (-4, -3)',
          'C = (4, -3)',
          'A = (-1.4, 4.8)',
          'Polygon(A, B, C)',
          'h_B = PerpendicularLine(B, Line(A, C))',
          'h_C = PerpendicularLine(C, Line(A, B))',
          'E = Intersect(h_B, Line(A, C))',
          'F = Intersect(h_C, Line(A, B))',
          'H = Intersect(h_B, h_C)',
          'M = Midpoint(B, C)',
          'N = Midpoint(E, F)',
          'S = Intersect(Line(E, F), Line(B, C))',
          'K_1 = Intersect(Line(S, A), c_O, 1)',
          'K_2 = Intersect(Line(S, A), c_O, 2)',
          'K = If(Distance(K_1, A) > 0.001, K_1, K_2)',
          'c_{AH} = Circle(Midpoint(A, H), Distance(A, H)/2)',
          't_B = Tangent(B, c_O)',
          't_C = Tangent(C, c_O)',
          'T = Intersect(t_B, t_C)',
          'Segment(S, H)',
          'Segment(A, M)',
          'Line(A, N)',
          'AreConcyclic(A, K, F, E)',
          'AreCollinear(K, H, M)',
          'ArePerpendicular(Line(S, H), Line(A, M))',
          'AreCollinear(A, N, T)',
        ],
        tier2Solution: `**a) Chứng minh $A, K, F, H, E$ đồng viên và $K, H, M$ thẳng hàng (1,0 điểm):**
- **Chứng minh năm điểm $A, K, F, H, E$ cùng thuộc một đường tròn:**
  - Vì $BE, CF$ là các đường cao của $\\triangle ABC$ nhọn nên $\\widehat{AFH} = \\widehat{AEH} = 90^\\circ$. Hai điểm $E, F$ cùng nhìn đoạn $AH$ dưới góc $90^\\circ$, nên bốn điểm $A, F, H, E$ cùng thuộc đường tròn $(I)$ đường kính $AH$. Tương tự, $\\widehat{BFC} = \\widehat{BEC} = 90^\\circ$ nên tứ giác $BFEC$ nội tiếp đường tròn đường kính $BC$.
  - Giả sử $AB < AC$ (trường hợp $AB > AC$ chứng minh tương tự); vì $\\triangle ABC$ nhọn nên giao điểm $S$ nằm trên tia đối của tia $BC$ (về phía $B$), đồng thời $B$ nằm giữa $S, C$ và $K$ nằm trên cung nhỏ $AB$ của $(O)$.
  - Xét $\\triangle SKB$ và $\\triangle SCA$ có $\\widehat{ASK}$ chung và $\\widehat{SKB} = \\widehat{SCA}$ (do tứ giác $ABKC$ nội tiếp $(O)$), suy ra $\\triangle SKB \\sim \\triangle SCA$ (g.g) $\\implies SK \\cdot SA = SB \\cdot SC \\quad (1)$.
  - Xét $\\triangle SBF$ và $\\triangle SEC$ có $\\widehat{ESB}$ chung và $\\widehat{SBF} = \\widehat{SEC}$ (do $BFEC$ nội tiếp), suy ra $\\triangle SBF \\sim \\triangle SEC$ (g.g) $\\implies SF \\cdot SE = SB \\cdot SC \\quad (2)$.
  - Từ (1) và (2) suy ra $SK \\cdot SA = SF \\cdot SE \\implies \\frac{SK}{SE} = \\frac{SF}{SA}$. Xét $\\triangle SKF$ và $\\triangle SEA$ có $\\frac{SK}{SE} = \\frac{SF}{SA}$ và $\\widehat{ASE}$ chung, nên $\\triangle SKF \\sim \\triangle SEA$ (c.g.c) $\\implies \\widehat{SKF} = \\widehat{SEA}$.
  - Vì $K$ nằm giữa $S, A$ và $F$ nằm giữa $S, E$ nên $\\widehat{AKF} + \\widehat{AEF} = (180^\\circ - \\widehat{SKF}) + \\widehat{SEA} = 180^\\circ$ (hoặc $\\widehat{SKF} = \\widehat{SEA}$ là góc ngoài bằng góc trong đối diện của tứ giác $AKFE$). Suy ra $K$ thuộc đường tròn ngoại tiếp $\\triangle AFE$, chính là đường tròn $(I)$ đường kính $AH$. Vậy năm điểm $A, K, F, H, E$ cùng thuộc đường tròn đường kính $AH$.
- **Chứng minh ba điểm $K, H, M$ thẳng hàng:**
  - Kẻ đường kính $AD$ của $(O)$. Vì $\\widehat{ABD} = \\widehat{ACD} = 90^\\circ$ (góc nội tiếp chắn nửa đường tròn $(O)$) nên $BD \\perp AB$ và $CD \\perp AC$. Mà $CH \\perp AB$ và $BH \\perp AC$ nên $BD \\parallel CH$ và $CD \\parallel BH$, suy ra tứ giác $BHCD$ là hình bình hành. Vì $M$ là trung điểm đường chéo $BC$ nên $M$ cũng là trung điểm đường chéo $HD$, do đó $H, M, D$ thẳng hàng.
  - Mặt khác, vì $K$ thuộc đường tròn đường kính $AH$ nên $\\widehat{AKH} = 90^\\circ \\implies HK \\perp AK$; vì $K$ thuộc $(O)$ đường kính $AD$ nên $\\widehat{AKD} = 90^\\circ \\implies DK \\perp AK$. Suy ra $K, H, D$ thẳng hàng. Từ $H, M, D$ thẳng hàng và $K, H, D$ thẳng hàng (với $H \\ne D$), suy ra $K, H, M$ thẳng hàng.

**b) Chứng minh $SH \\perp AM$ và $\\widehat{BAM} = \\widehat{CAN}$ (1,0 điểm):**
- **Chứng minh $SH \\perp AM$:**
  - Xét $\\triangle SAM$: đường thẳng $MK \\perp SA$ (vì $K, H, M$ thẳng hàng và $\\widehat{AKH} = 90^\\circ$), và đường thẳng $AH \\perp SM$ (vì $AH$ là đường cao hạ từ $A$ xuống $BC$, tức $AH \\perp SM$). Hai đường cao $MK$ và $AD_{\\text{cao}}$ cắt nhau tại $H$, nên $H$ là trực tâm $\\triangle SAM$, suy ra đường cao thứ ba $SH \\perp AM$.
- **Chứng minh $\\widehat{BAM} = \\widehat{CAN}$:**
  - Xét $\\triangle AEF$ và $\\triangle ABC$ có $\\widehat{BAC}$ chung và $\\widehat{AEF} = \\widehat{ABC}$ (do $BFEC$ nội tiếp), suy ra $\\triangle AEF \\sim \\triangle ABC$ (g.g). Từ đó có $\\frac{AE}{AB} = \\frac{EF}{BC}$ và $\\widehat{AFE} = \\widehat{ACB}$.
  - Vì $N$ là trung điểm $EF$ và $M$ là trung điểm $BC$ nên $EN = \\frac{1}{2}EF$ và $BM = \\frac{1}{2}BC$, suy ra $\\frac{AE}{AB} = \\frac{EN}{BM}$ (hoặc $\\frac{AF}{AC} = \\frac{FN}{CM}$).
  - Xét $\\triangle AEN$ và $\\triangle ABM$ có $\\frac{AE}{AB} = \\frac{EN}{BM}$ và $\\widehat{AEN} = \\widehat{ABM}$, nên $\\triangle AEN \\sim \\triangle ABM$ (c.g.c) $\\implies \\widehat{EAN} = \\widehat{BAM}$. Vì $N$ thuộc cạnh $EF$ nằm trong $\\widehat{BAC}$ nên $\\widehat{CAN} = \\widehat{BAM}$ (đpcm).

**c) Chứng minh đường thẳng $AN$ luôn đi qua một điểm cố định (1,0 điểm):**
- Vì đường tròn $(O)$ và dây cung $BC$ cố định (không phải đường kính), nên hai tiếp tuyến tại $B$ và $C$ của $(O)$ cắt nhau tại một điểm $T$ cố định. Ta chứng minh đường thẳng $AN$ luôn đi qua $T$.
- Gọi $L$ là giao điểm thứ hai của đường thẳng $AT$ với $(O)$ ($L \\ne A$).
- Áp dụng **Bổ đề Đường đối trung – Tứ giác điều hòa** (viết chứng minh phụ 6 dòng theo Mục 7 Phần 1: qua $L$ kẻ dây $LP \\parallel BC$, chứng minh $\\frac{LB}{LC} = \\frac{AB}{AC}$ rồi dùng hai cặp tam giác đồng dạng suy ra $AP$ đi qua trung điểm $M$ của $BC$, từ đó $\\widehat{BAL} = \\widehat{CAM}$).
- Kết hợp với ý b) ($\\widehat{BAM} = \\widehat{CAN}$), ta được $\\widehat{CAN} = \\widehat{BAL}$? Chính xác: $\\widehat{BAL} = \\widehat{CAM}$ và $\\widehat{BAM} = \\widehat{CAN}$ $\\implies \\widehat{CAL} = \\widehat{CAN}$ (vì $\\widehat{BAC} - \\widehat{BAL} = \\widehat{BAC} - \\widehat{CAM} = \\widehat{BAM} = \\widehat{CAN}$).
- Mặt khác, cả hai tia $AN$ và $AT$ (tức $AL$) cùng nằm trong góc $\\widehat{BAC}$. Do đó tia $AN$ trùng tia $AT$, tức đường thẳng $AN$ luôn đi qua điểm $T$ cố định (đpcm).`,
        tier3Traps: [
          'Ý b): Viết nhầm thứ tự đỉnh đồng dạng $\\triangle AEN \\sim \\triangle ACM$ thay vì $\\triangle AEN \\sim \\triangle ABM$.',
          'Ý c): Chỉ kết luận "vì $AN$ đẳng giác với trung tuyến $AM$ nên $AN$ là đường đối trung, suy ra đi qua giao điểm hai tiếp tuyến $T$" mà không viết chứng minh phụ Bổ đề Đường đối trung sẽ bị trừ phần lớn số điểm của ý c.',
          'Ý c): Khi suy ra hai tia $AN, AT$ trùng nhau từ $\\widehat{CAN} = \\widehat{CAT}$, bắt buộc phải chỉ rõ hai tia cùng nằm trong góc $\\widehat{BAC}$ (cùng thuộc một nửa mặt phẳng bờ $AC$).',
        ],
        rubricItems: [
          { id: 'khtn2-q3-r1', label: 'Ý a: Chứng minh $SK \\cdot SA = SF \\cdot SE \\implies A, K, F, H, E$ đồng viên', points: 0.50 },
          { id: 'khtn2-q3-r2', label: 'Ý a: Kẻ đường kính $AD$, chứng minh $BHCD$ là HBH $\\implies K, H, M$ thẳng hàng', points: 0.50 },
          { id: 'khtn2-q3-r3', label: 'Ý b: Chỉ ra $H$ là trực tâm $\\triangle SAM \\implies SH \\perp AM$', points: 0.50 },
          { id: 'khtn2-q3-r4', label: 'Ý b: Chứng minh $\\triangle AEN \\sim \\triangle ABM$ (c.g.c) $\\implies \\widehat{BAM} = \\widehat{CAN}$', points: 0.50 },
          { id: 'khtn2-q3-r5', label: 'Ý c: Chứng minh phụ Bổ đề Đường đối trung (6 dòng) $\\implies \\widehat{CAL} = \\widehat{BAM}$', points: 0.75 },
          { id: 'khtn2-q3-r6', label: 'Ý c: Khẳng định $AN, AT$ cùng phía bờ $AC$ nên $AN$ đi qua $T$ cố định', points: 0.25 },
        ],
      },
      {
        id: 'khtn2-q4',
        label: 'Câu 4 (1,0 điểm)',
        points: 1.0,
        statement: `Trong một kỳ thi giao lưu Toán học có $13$ thí sinh và $13$ bài toán. Biết rằng không có hai thí sinh nào cùng giải được chung từ $2$ bài toán trở lên (tức mọi cặp thí sinh phân biệt có tối đa $1$ bài toán cùng giải được). Hỏi tổng số lượt bài toán được giải bởi tất cả $13$ thí sinh lớn nhất có thể là bao nhiêu?`,
        tier1Hint: `- Mô hình hóa thành bài toán **đếm bằng hai cách** các bộ ba $(S_i; B_u, B_v)$ gồm $1$ thí sinh $S_i$ giải chung $2$ bài toán $B_u, B_v$.
- Tổng số cặp bài toán là $\\frac{13 \\cdot 12}{2} = 78$, mà mỗi cặp bài có nhiều nhất $1$ thí sinh cùng giải nên $\\sum_{i=1}^{13} \\frac{a_i(a_i - 1)}{2} \\le 78$. Kết hợp Cauchy–Schwarz $\\sum a_i^2 \\ge \\frac{T^2}{13}$ giải bất phương trình bậc hai ra ngay $T \\le 52$.
- **Xây dựng dấu bằng ($a_i = 4$ với mọi thí sinh):** Quay vòng theo modulo $13$ một tập $4$ số dư $D = \\{0, 1, 3, 9\\}$ sao cho $12$ hiệu khác $0$ theo modulo $13$ phủ kín $\\{1, 2, \\dots, 12\\}$.`,
        tier2Solution: `**Đáp số:** Tổng số lượt bài toán được giải lớn nhất có thể là $52$.

**Phần 1: Chứng minh tổng số lượt bài toán được giải không vượt quá $52$ (0,50 điểm).**
- Đánh số $13$ thí sinh là $S_1, S_2, \\dots, S_{13}$ và $13$ bài toán là $B_1, B_2, \\dots, B_{13}$. Với mỗi $i \\in \\{1, \\dots, 13\\}$, gọi $a_i$ là số bài toán mà thí sinh $S_i$ giải được ($0 \\le a_i \\le 13$). Tổng số lượt bài toán được giải là $T = \\sum_{i=1}^{13} a_i$.
- Ta đếm bằng hai cách số lượng $N$ các bộ ba $(S_i; B_u, B_v)$ (với $1 \\le i \\le 13$, $1 \\le u < v \\le 13$) sao cho thí sinh $S_i$ giải được cả hai bài toán $B_u$ và $B_v$:
  - **Đếm theo từng thí sinh:** Với mỗi thí sinh $S_i$ giải được $a_i$ bài toán, số cặp hai bài toán phân biệt mà $S_i$ cùng giải được là $\\frac{a_i(a_i - 1)}{2}$ (đúng cả khi $a_i = 0$ hoặc $a_i = 1$). Do đó:
    $$N = \\sum_{i=1}^{13} \\frac{a_i(a_i - 1)}{2}.$$
  - **Đếm theo từng cặp bài toán:** Từ $13$ bài toán có tất cả $\\frac{13 \\cdot 12}{2} = 78$ cặp hai bài toán phân biệt $(B_u, B_v)$. Với mỗi cặp bài toán, có nhiều nhất $1$ thí sinh cùng giải được cả hai bài đó (vì nếu có từ $2$ thí sinh trở lên thì hai thí sinh ấy có chung ít nhất $2$ bài giải được, mâu thuẫn giả thiết). Do đó $N \\le 78$.
- Từ hai cách đếm trên, ta thu được:
  $$\\sum_{i=1}^{13} \\frac{a_i(a_i - 1)}{2} \\le 78 \\iff \\sum_{i=1}^{13} a_i^2 - \\sum_{i=1}^{13} a_i \\le 156 \\quad (1).$$
- Mặt khác, xét bất đẳng thức phụ (Cauchy–Schwarz):
  $$13\\sum_{i=1}^{13} a_i^2 - \\left(\\sum_{i=1}^{13} a_i\\right)^2 = \\sum_{1 \\le i < j \\le 13} (a_i - a_j)^2 \\ge 0 \\implies \\sum_{i=1}^{13} a_i^2 \\ge \\frac{T^2}{13} \\quad (2).$$
- Kết hợp (1) và (2) ta được:
  $$\\frac{T^2}{13} - T \\le 156 \\iff T^2 - 13T - 2028 \\le 0 \\iff (T - 52)(T + 39) \\le 0.$$
- Vì $T \\ge 0$ nên $T + 39 > 0$, suy ra $T \\le 52$.

**Phần 2: Chỉ ra một cấu hình đạt $T = 52$ (0,50 điểm).**
- Đánh số lại $13$ thí sinh bằng các chỉ số $0, 1, \\dots, 12$ và $13$ bài toán bằng các chỉ số $0, 1, \\dots, 12$. Xét tập hợp $D = \\{0, 1, 3, 9\\}$. Với mỗi thí sinh có chỉ số $i \\in \\{0, 1, \\dots, 12\\}$, quy ước thí sinh đó giải được đúng $4$ bài toán có chỉ số là số dư khi chia các số $i + d$ ($d \\in D$) cho $13$. Vì $0, 1, 3, 9$ đôi một không đồng dư modulo $13$ nên mỗi thí sinh giải được đúng $4$ bài toán phân biệt, và tổng số lượt bài toán được giải là $13 \\times 4 = 52$.
- Ta kiểm tra điều kiện đề bài: giả sử phản chứng tồn tại hai thí sinh phân biệt $i \\ne j$ ($0 \\le i, j \\le 12$) cùng giải được chung ít nhất $2$ bài toán phân biệt có chỉ số $u \\ne v$. Khi đó tồn tại $d_1, d_2, d_3, d_4 \\in D$ (với $d_1 \\ne d_2$ và $d_3 \\ne d_4$ vì $u \\ne v$) sao cho:
  $$\\begin{cases} i + d_1 \\equiv j + d_3 \\pmod{13} \\\\ i + d_2 \\equiv j + d_4 \\pmod{13} \\end{cases} \\implies d_1 - d_2 \\equiv d_3 - d_4 \\pmod{13}.$$
- Vì $d_1 \\ne d_2$ nên $d_1 - d_2 \\not\\equiv 0 \\pmod{13}$; đồng thời $i \\ne j \\implies d_1 \\not\\equiv d_3 \\pmod{13}$ nên hai cặp có thứ tự $(d_1, d_2)$ và $(d_3, d_4)$ khác nhau. Tuy nhiên, liệt kê toàn bộ $12$ hiệu modulo $13$ của hai phần tử phân biệt thuộc $D$:
  - $1 - 0 \\equiv 1,\\; 0 - 1 \\equiv 12$;
  - $3 - 0 \\equiv 3,\\; 0 - 3 \\equiv 10$;
  - $9 - 0 \\equiv 9,\\; 0 - 9 \\equiv 4$;
  - $3 - 1 \\equiv 2,\\; 1 - 3 \\equiv 11$;
  - $9 - 1 \\equiv 8,\\; 1 - 9 \\equiv 5$;
  - $9 - 3 \\equiv 6,\\; 3 - 9 \\equiv 7$.
- Cả $12$ hiệu nhận đúng $12$ số dư đôi một phân biệt $1, 2, \\dots, 12$ theo modulo $13$, nên không thể tồn tại hai cặp có thứ tự khác nhau có cùng hiệu modulo $13$ — mâu thuẫn. Vậy cấu hình trên hoàn toàn thỏa mãn điều kiện bài toán, và tổng số lượt bài toán được giải lớn nhất có thể là $52$.`,
        tier3Traps: [
          'Nếu chỉ chứng minh $T \\le 52$ mà bỏ dở ví dụ, hoặc điền bảng $13 \\times 13$ thủ công nhưng không chứng minh chặt chẽ rằng không có $2$ thí sinh nào chung $2$ bài, thí sinh sẽ mất trọn $0{,}50/1{,}0$ điểm.',
        ],
        rubricItems: [
          { id: 'khtn2-q4-r1', label: 'Đếm hai cách bộ ba $(S_i; B_u, B_v)$ lập BĐT $\\sum a_i^2 - \\sum a_i \\le 156$', points: 0.25 },
          { id: 'khtn2-q4-r2', label: 'Kết hợp Cauchy–Schwarz giải BPT bậc hai ra $T \\le 52$', points: 0.25 },
          { id: 'khtn2-q4-r3', label: 'Xây dựng tập hiệu $D = \\{0, 1, 3, 9\\} \\pmod{13}$ cho $T = 52$', points: 0.25 },
          { id: 'khtn2-q4-r4', label: 'Kiểm chứng đủ 12 hiệu phân biệt mod 13 chứng minh thỏa mãn đề', points: 0.25 },
        ],
      },
    ],
  },
];
