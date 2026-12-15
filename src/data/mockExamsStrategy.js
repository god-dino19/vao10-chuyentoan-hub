export const KHTN_TIME_ALLOCATION = [
  {
    stage: 'Chặng 1: Đọc đề không cầm bút',
    v1Time: 'Phút 0–3',
    v1Target: 'Phân luồng 100%',
    v2Time: 'Phút 0–3',
    v2Target: 'Phân luồng 100%',
    rule: 'Đọc hết cả 4 câu, khoanh từ khóa cấu trúc, chốt thứ tự ưu tiên trước khi viết.',
  },
  {
    stage: 'Chặng 2: Khóa nền Đại số & Số học',
    v1Time: 'Phút 3–45 (42 phút)',
    v1Target: '4,5–5,0 điểm (Câu 1a, 1b, 2a)',
    v2Time: 'Phút 3–55 (52 phút)',
    v2Target: '4,5 điểm (Câu 1a, 1b, 2a)',
    rule: 'Viết sạch ngay từ đầu, không nháp lan man; giải xong câu nào thử lại nghiệm ngay câu đó.',
  },
  {
    stage: 'Chặng 3: Khóa Hình học a–b & BĐT',
    v1Time: 'Phút 45–85 (40 phút)',
    v1Target: '+2,5–3,0 điểm (Câu 3a, 3b, 2b)',
    v2Time: 'Phút 55–105 (50 phút)',
    v2Target: '+3,0–3,5 điểm (Câu 3a, 3b, 2b)',
    rule: 'Vẽ hình to bằng compa/thước thẳng (chiếm ít nhất 1/3 trang); đạt mốc an toàn 7,0–7,5 điểm ở cuối chặng.',
  },
  {
    stage: 'Chặng 4: Công phá phân loại (3c, 4)',
    v1Time: 'Phút 85–110 (25 phút)',
    v1Target: '+1,0–2,0 điểm',
    v2Time: 'Phút 105–140 (35 phút)',
    v2Target: '+1,0–2,0 điểm',
    rule: 'Nếu bế tắc Câu 3c quá 12 phút, chuyển ngay sang Câu 4 để ăn điểm phần chặn hoặc cấu hình dấu bằng.',
  },
  {
    stage: 'Chặng 5: Soát bẫy & kiểm tra',
    v1Time: 'Phút 110–120 (10 phút)',
    v1Target: 'Bảo toàn 100% điểm',
    v2Time: 'Phút 140–150 (10 phút)',
    v2Target: 'Bảo toàn 100% điểm',
    rule: 'Soát ĐKXĐ, đối chiếu nghiệm, chứng minh phụ của bổ đề, dấu bằng BĐT và các trường hợp biên.',
  },
];

export const SO_HN_TIME_ALLOCATION = [
  {
    slot: '0–5 phút',
    math: 'Đọc lướt toàn đề, gạch chân điều kiện xác định (ĐKXĐ), đơn vị đo và yêu cầu làm tròn số.',
    literature: 'Đọc kỹ ngữ liệu 2 lượt; với Đề 4 chốt nhanh 4 câu Trắc nghiệm Tiếng Việt bằng phương pháp loại trừ.',
    principle: 'Không làm vội khi chưa khoanh vùng các bẫy điều kiện và yêu cầu hình thức.',
  },
  {
    slot: '5–35 phút',
    math: 'Hoàn thành gọn Câu I (Thống kê – Xác suất), Câu II (ý 1 và ý 2) và Câu III.1 (Toán thực tế).',
    literature: 'Hoàn thành toàn bộ phần Đọc hiểu (Sở Hà Nội: 5 câu; Chuyên KHTN: 4 câu) ngắn gọn, trúng từ khóa.',
    principle: 'Giành chắc 4,0–4,5 điểm nền tảng đầu tiên với sai số bằng 0.',
  },
  {
    slot: '35–75 phút',
    math: 'Giải quyết Câu II.3 (Phân loại), Câu III.2 (Viète), Câu IV.1 (Hình khối/Lượng giác) và Câu IV.2 ý a, b.',
    literature: 'Viết đoạn văn Nghị luận văn học (khoảng 200 chữ) trong 25 phút, đảm bảo đúng 1 đoạn duy nhất, đủ 3 nhịp.',
    principle: 'Kiểm tra chéo toàn bộ kết quả đại số bằng Casio ngay sau mỗi ý.',
  },
  {
    slot: '75–105 phút',
    math: 'Tập trung xử lý Câu IV.2 ý c (Hình phẳng phân loại) và Câu V (Tối ưu hóa thực tế).',
    literature: 'Lập dàn ý khung 6 đoạn trong 5 phút, sau đó triển khai hoàn chỉnh bài văn Nghị luận xã hội.',
    principle: 'Nếu bí Câu IV.2c sau 10 phút, chuyển sang Câu V trước để tối ưu tổng điểm.',
  },
  {
    slot: '105–120 phút',
    math: 'Rà soát điều kiện đối chiếu nghiệm, kết luận bằng chữ, đơn vị đo và cách chứng minh tứ giác nội tiếp chuẩn GDPT 2018.',
    literature: 'Đọc lại toàn bài, soát lỗi chính tả, diễn đạt, kiểm tra dung lượng đoạn văn và các dấu câu tách thành phần.',
    principle: 'Gỡ lại ít nhất 0,5–0,75 điểm thường bị trừ do lỗi trình bày và sơ suất.',
  },
];

export const THREE_MIN_KEYWORD_MAP = [
  {
    id: 'kw-1',
    topic: 'Phương trình vô tỉ',
    signals: 'Tổng/hiệu 2–3 căn bậc hai đi kèm đa thức bậc 1–2.',
    flowA: 'Nhân liên hợp: Nhẩm nghiệm hữu tỉ hoặc nghiệm bậc hai (cặp liên hợp $a \\pm \\sqrt{b}$); trừ biểu thức tuyến tính thích hợp để rút nhân tử chung bậc 1 hoặc bậc 2.',
    flowB: 'Đánh giá hai vế (AM-GM / Cauchy–Schwarz): Khi cấu trúc đối xứng hoặc thử số cho thấy nghiệm kép duy nhất làm hai vế cùng chạm một hằng số hay tổng bình phương.',
  },
  {
    id: 'kw-2',
    topic: 'Hệ phương trình',
    signals: 'Một PT bậc 2 bằng hằng số, PT kia bậc 3 + bậc 1; hoặc 3 ẩn vòng quanh.',
    flowA: 'Đồng bậc hóa: Thế hằng số từ PT bậc 2 vào PT bậc 3 + bậc 1 để đưa về PT thuần nhất bậc 3 theo $x, y$, phân tích nhân tử tìm tỉ số $x/y$.',
    flowB: 'Đặt ẩn phụ đối xứng / Tính đơn điệu đại số: Khi xuất hiện cụm lặp $x+y, xy$ hoặc hệ hoán vị vòng quanh $f(x)=y, f(y)=z, f(z)=x$ (chứng minh $f(a)-f(b)$ cùng dấu $a-b$ bằng tách bình phương, không dùng đạo hàm).',
  },
  {
    id: 'kw-3',
    topic: 'Bất đẳng thức / Cực trị',
    signals: '3 biến dương hoặc không âm, ràng buộc tổng hoặc tổng bình phương.',
    flowA: 'Biến đổi tương đương / Engel – AM-GM: Kiểm tra giá trị tại tâm $a=b=c$ và tại biên $a=b, c=0$ hoặc $a=1, b=c=0$. Nếu cực trị tại tâm, dùng Engel (cân nhắc nhân thêm bậc tử–mẫu) hoặc Cô-si ngược dấu.',
    flowB: 'Dồn biến biên / Đổi biến $p, q, r$ + Schur: Khi giá trị tại biên tối ưu hơn tâm. Chia trường hợp theo $q$ và kẹp $abc$ bằng bổ đề Schur bậc 3.',
  },
  {
    id: 'kw-4',
    topic: 'Hình học phẳng',
    signals: 'Đường tròn ngoại tiếp, tiếp tuyến chung, trung điểm, đường cao.',
    flowA: 'Trục đẳng phương – Phương tích: Thấy 3 đường tròn cắt nhau từng đôi hoặc chứng minh đồng quy/đồng viên qua giao hai dây cung $\\implies$ chứng minh $PA \\cdot PB = PC \\cdot PD$ bằng tam giác đồng dạng.',
    flowB: 'Đường đối trung – Tứ giác điều hòa – Menelaus/Ptolemy: Thấy tiếp tuyến tại $B, C$ cắt nhau tại $T$, trung điểm $M$ của $BC$, tích độ dài $AB \\cdot CD + AD \\cdot BC$ hoặc điểm cố định $\\implies$ dựng điểm phụ/dây song song.',
  },
  {
    id: 'kw-5',
    topic: 'Toán Tổ hợp',
    signals: 'Quá trình lặp hữu hạn, trò chơi 2 người, cực trị bảng hoặc tập hợp.',
    flowA: 'Đơn biến / Bất biến: Có thao tác lặp và hỏi tính dừng hữu hạn hoặc trạng thái cuối $\\implies$ xây hàm thế năng tăng/giảm ngặt và chứng minh bị chặn.',
    flowB: 'Ghép cặp đối xứng / Đếm bằng hai cách / Bao lồi: Trò chơi trên bảng $m \\times n$ $\\implies$ phủ domino ghép cặp; ràng buộc cặp phần tử chung $\\implies$ đếm bộ ba hai cách + Cauchy–Schwarz + tập hiệu.',
  },
];

export const KHTN_EIGHT_LEMMAS = [
  {
    id: 'lemma-1',
    title: '1. Bất đẳng thức Cauchy–Schwarz dạng cộng mẫu số (Engel) cho 3 số dương',
    statement: 'Với mọi $a, b, c \\in \\mathbb{R}$ và $x, y, z > 0$: $$\\frac{a^2}{x} + \\frac{b^2}{y} + \\frac{c^2}{z} \\ge \\frac{(a+b+c)^2}{x+y+z}.$$',
    proof: `**Chứng minh mẫu (4 dòng):**
Trước hết với $x, y > 0$, xét hiệu:
$$\\frac{a^2}{x} + \\frac{b^2}{y} - \\frac{(a+b)^2}{x+y} = \\frac{a^2y(x+y) + b^2x(x+y) - (a+b)^2xy}{xy(x+y)} = \\frac{(ay - bx)^2}{xy(x+y)} \\ge 0,$$
suy ra $\\frac{a^2}{x} + \\frac{b^2}{y} \\ge \\frac{(a+b)^2}{x+y}$. Áp dụng liên tiếp hai lần bất đẳng thức vừa chứng minh:
$$\\frac{a^2}{x} + \\frac{b^2}{y} + \\frac{c^2}{z} \\ge \\frac{(a+b)^2}{x+y} + \\frac{c^2}{z} \\ge \\frac{(a+b+c)^2}{x+y+z}.$$
Dấu bằng xảy ra khi và chỉ khi $\\frac{a}{x} = \\frac{b}{y} = \\frac{c}{z}$.`,
  },
  {
    id: 'lemma-2',
    title: '2. Bất đẳng thức Schur bậc 3 dạng tương đương',
    statement: 'Với mọi $a, b, c \\ge 0$: $$a(a-b)(a-c) + b(b-c)(b-a) + c(c-a)(c-b) \\ge 0$$ (tương đương $abc \\ge (a+b-c)(b+c-a)(c+a-b)$).',
    proof: `**Chứng minh mẫu (5 dòng):**
Trong ba số $x = a+b-c,\\; y = b+c-a,\\; z = c+a-b$, tổng hai số bất kỳ đều không âm (như $x+y = 2b \\ge 0$) nên có nhiều nhất một số âm.
- Nếu có một số $\\le 0$ thì vế phải $(a+b-c)(b+c-a)(c+a-b) \\le 0 \\le abc$.
- Nếu cả ba số $x, y, z > 0$, theo AM-GM cho hai số dương ta có $\\sqrt{xy} \\le \\frac{x+y}{2} = b$; tương tự $\\sqrt{yz} \\le c$, $\\sqrt{zx} \\le a$. Nhân theo vế ba bất đẳng thức dương thu được $xyz \\le abc$, tức $(a+b-c)(b+c-a)(c+a-b) \\le abc$.`,
  },
  {
    id: 'lemma-3',
    title: '3. Định lý Ptolemy cho tứ giác nội tiếp',
    statement: 'Tứ giác lồi $ABCD$ nội tiếp đường tròn thì $$AB \\cdot CD + AD \\cdot BC = AC \\cdot BD.$$',
    proof: `**Chứng minh mẫu (5 dòng):**
Vì $ABCD$ là tứ giác lồi nên tia $CA$ nằm trong góc $\\widehat{BCD}$, suy ra $\\widehat{ACD} < \\widehat{BCD}$. Do đó trên đoạn chéo $BD$ tồn tại điểm $E$ sao cho $\\widehat{BAE} = \\widehat{CAD}$.
Xét $\\triangle ABE$ và $\\triangle ACD$ có $\\widehat{BAE} = \\widehat{CAD}$ và $\\widehat{ABE} = \\widehat{ACD}$ (cùng chắn cung $AD$), nên $\\triangle ABE \\sim \\triangle ACD$ (g.g) $\\implies \\frac{AB}{AC} = \\frac{BE}{CD} \\implies AB \\cdot CD = AC \\cdot BE$.
Lại có $\\widehat{DAE} = \\widehat{CAB}$ và $\\widehat{ADE} = \\widehat{ACB}$ (cùng chắn cung $AB$), nên $\\triangle ADE \\sim \\triangle ACB$ (g.g) $\\implies \\frac{AD}{AC} = \\frac{DE}{BC} \\implies AD \\cdot BC = AC \\cdot DE$.
Cộng hai đẳng thức theo vế được $AB \\cdot CD + AD \\cdot BC = AC(BE + DE) = AC \\cdot BD$.`,
  },
  {
    id: 'lemma-4',
    title: '4. Định lý Menelaus (dạng hình học THCS)',
    statement: 'Cho $\\triangle ABC$ và đường thẳng $d$ không đi qua các đỉnh, cắt các đường thẳng $BC, CA, AB$ lần lượt tại $D, E, F$. Khi đó $$\\frac{DB}{DC} \\cdot \\frac{EC}{EA} \\cdot \\frac{FA}{FB} = 1.$$',
    proof: `**Chứng minh mẫu (4 dòng):**
Qua $C$ kẻ đường thẳng song song với $AB$ cắt đường thẳng $DF$ tại $K$. Theo hệ quả định lý Thalès (vì $CK \\parallel AB$), ta có:
$$\\frac{DB}{DC} = \\frac{FB}{KC} \\quad \\text{và} \\quad \\frac{EC}{EA} = \\frac{KC}{FA}.$$
Nhân hai đẳng thức theo vế thu được $\\frac{DB}{DC} \\cdot \\frac{EC}{EA} = \\frac{FB}{FA}$, suy ra $\\frac{DB}{DC} \\cdot \\frac{EC}{EA} \\cdot \\frac{FA}{FB} = 1$.
*(Chiều đảo: gọi $F' = DE \\cap AB$, áp dụng chiều thuận suy ra $\\frac{F'A}{F'B} = \\frac{FA}{FB}$, kết hợp vị trí cùng nằm trong hoặc cùng nằm ngoài đoạn $AB$ suy ra $F \\equiv F'$).*`,
  },
  {
    id: 'lemma-5',
    title: '5. Định lý Ceva (dạng hình học THCS)',
    statement: 'Cho $\\triangle ABC$ và ba điểm $D, E, F$ lần lượt thuộc các cạnh $BC, CA, AB$ sao cho $AD, BE, CF$ đồng quy tại $O$. Khi đó $$\\frac{DB}{DC} \\cdot \\frac{EC}{EA} \\cdot \\frac{FA}{FB} = 1.$$',
    proof: `**Chứng minh mẫu (4 dòng):**
Qua $A$ kẻ đường thẳng song song với $BC$ cắt các tia $CF, BE$ lần lượt tại $M, N$. Theo hệ quả định lý Thalès với $AM \\parallel BC$ và $AN \\parallel BC$, ta có:
$$\\frac{FA}{FB} = \\frac{AM}{BC}, \\quad \\frac{EC}{EA} = \\frac{BC}{AN}, \\quad \\text{đồng thời} \\quad \\frac{DB}{DC} = \\frac{AN}{AM}$$
(do $\\frac{DB}{AN} = \\frac{OD}{OA} = \\frac{DC}{AM}$). Nhân ba đẳng thức theo vế thu được $\\frac{DB}{DC} \\cdot \\frac{EC}{EA} \\cdot \\frac{FA}{FB} = \\frac{AN}{AM} \\cdot \\frac{BC}{AN} \\cdot \\frac{AM}{BC} = 1$.`,
  },
  {
    id: 'lemma-6',
    title: '6. Bổ đề Phương tích – Trục đẳng phương (dạng giao điểm dây cung)',
    statement: 'Cho hai đường tròn cắt nhau tại $A, B$ và một điểm $P$ nằm ngoài đoạn $AB$ trên đường thẳng $AB$. Từ $P$ kẻ hai cát tuyến $PCD$ đến đường tròn thứ nhất và $PEF$ đến đường tròn thứ hai; khi đó bốn điểm $C, D, E, F$ cùng thuộc một đường tròn.',
    proof: `**Chứng minh mẫu (4 dòng):**
Trong đường tròn thứ nhất, $\\triangle PAC \\sim \\triangle PDB$ (g.g, vì $\\widehat{P}$ chung và $\\widehat{PCA} = \\widehat{PBD}$ do tứ giác $ABDC$ nội tiếp) $\\implies PA \\cdot PB = PC \\cdot PD$.
Tương tự trong đường tròn thứ hai, $\\triangle PAE \\sim \\triangle PFB$ (g.g) $\\implies PA \\cdot PB = PE \\cdot PF$.
Suy ra $PC \\cdot PD = PE \\cdot PF$, kết hợp $\\widehat{P}$ chung cho $\\triangle PCE \\sim \\triangle PFD$ (c.g.c) $\\implies \\widehat{PEC} = \\widehat{PDF}$, tức góc ngoài tại $E$ bằng góc trong đỉnh đối $D$ của tứ giác $CDFE$, suy ra tứ giác $CDFE$ nội tiếp.`,
  },
  {
    id: 'lemma-7',
    title: '7. Bổ đề Đường đối trung – Tứ giác điều hòa',
    statement: 'Cho $\\triangle ABC$ nội tiếp $(O)$ với $M$ là trung điểm $BC$. Hai tiếp tuyến tại $B, C$ của $(O)$ cắt nhau tại $T$; đường thẳng $AT$ cắt $(O)$ tại điểm thứ hai $D$. Khi đó $\\frac{DB}{DC} = \\frac{AB}{AC}$ và $\\widehat{BAD} = \\widehat{CAM}$.',
    proof: `**Chứng minh mẫu (6 dòng):**
Ta có $\\triangle TAB \\sim \\triangle TBD$ (g.g) $\\implies \\frac{AB}{BD} = \\frac{TA}{TB}$; tương tự $\\triangle TAC \\sim \\triangle TCD$ (g.g) $\\implies \\frac{AC}{CD} = \\frac{TA}{TC}$. Do $TB = TC$ suy ra $\\frac{AB}{BD} = \\frac{AC}{CD} \\implies \\frac{DB}{DC} = \\frac{AB}{AC}$.
Qua $D$ kẻ dây $DE \\parallel BC$ ($E \\in (O)$), thì $BCED$ là hình thang cân nên $BD = CE$, $BE = CD$ và $\\widehat{BAE} = \\widehat{CAD}$.
Gọi $N = AE \\cap BC$, ta có $\\triangle NBE \\sim \\triangle NAC$ (g.g) $\\implies \\frac{NB}{NA} = \\frac{BE}{AC}$ và $\\triangle NCE \\sim \\triangle NAB$ (g.g) $\\implies \\frac{NC}{NA} = \\frac{CE}{AB}$.
Chia hai đẳng thức theo vế: $\\frac{NB}{NC} = \\frac{BE \\cdot AB}{CE \\cdot AC} = \\frac{CD \\cdot AB}{BD \\cdot AC} = 1$, nên $N \\equiv M$, suy ra $\\widehat{BAD} = \\widehat{CAM}$.`,
  },
  {
    id: 'lemma-8',
    title: '8. Định lý Fermat nhỏ và tính chất cấp $\\operatorname{ord}_p(a)$',
    statement: 'Với $p$ là số nguyên tố và $\\gcd(a, p) = 1$, ta có $a^{p-1} \\equiv 1 \\pmod p$. Hơn nữa, nếu $d$ là số nguyên dương nhỏ nhất sao cho $a^d \\equiv 1 \\pmod p$ thì với mọi $n \\in \\mathbb{N}^*$: $a^n \\equiv 1 \\pmod p \\iff d \\mid n$.',
    proof: `**Chứng minh mẫu (5 dòng):**
*(Fermat nhỏ)* Xét $p-1$ số $a, 2a, \\dots, (p-1)a$; chúng không chia hết cho $p$ và đôi một không đồng dư modulo $p$, nên lập thành một hoán vị của $1, 2, \\dots, p-1$ theo modulo $p$. Nhân lại: $a^{p-1}(p-1)! \\equiv (p-1)! \\pmod p$, mà $\\gcd((p-1)!, p) = 1$ nên $a^{p-1} \\equiv 1 \\pmod p$.
*(Tính chất cấp)* Nếu $a^n \\equiv 1 \\pmod p$, viết $n = qd + r$ ($0 \\le r < d$) thì $1 \\equiv a^n = (a^d)^q \\cdot a^r \\equiv a^r \\pmod p$. Do tính nhỏ nhất của $d$ nên $r = 0$, tức $d \\mid n$.`,
  },
];
