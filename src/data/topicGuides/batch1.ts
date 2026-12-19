import type { TopicEasyGuide } from './types';

export const TOPIC_GUIDES_BATCH_1: Record<string, TopicEasyGuide> = {
  'so-1': {
    topicId: 'so-1',
    targetTrack: 'so_hn',
    intuition15s:
      'Hãy tưởng tượng lớp có 40 bạn làm bài kiểm tra, trong đó 10 bạn đạt nhóm điểm [8; 10). Con số 10 gọi là tần số, còn tỉ lệ 10/40 = 25% là tần số tương đối; đem 25% nhân với 360° thì được đúng góc ở tâm 90° (một phần tư chiếc bánh tròn) trên biểu đồ hình quạt.',
    whyFormulaWorks:
      'Tổng toàn bộ các phần của một mẫu số liệu cỡ $N$ luôn cộng lại bằng $100\\%$ và ứng với cả đường tròn $360^\\circ$. Vì vậy một nhóm có tần số $n_i$ chiếm tỉ lệ $f_i = \\frac{n_i}{N}$ của cả tập mẫu nên góc quạt tương ứng phải bằng đúng $f_i \\cdot 360^\\circ$.',
    triggers: [
      'Đề cho bảng ghép nhóm $[a; b)$ và hỏi tần số tương đối $f_i$ → lấy $n_i / N \\times 100\\%$.',
      'Đề cho biểu đồ hình quạt ghi sẵn phần trăm và tổng cỡ mẫu $N$ → nhân ngược để tìm tần số $n_i$.',
      'Đề hỏi góc ở tâm của một hình quạt biểu diễn nhóm $i$ → dùng $\\alpha_i = \\frac{n_i}{N} \\cdot 360^\\circ$.',
      'Đề hỏi tỉ lệ học sinh đạt từ mức $k$ trở lên → cộng dồn các nhóm từ $[k; \\dots)$ trở lên rồi mới chia $N$.',
    ],
    preconditions: [
      'Cộng kiểm tra lại tổng các tần số $n_1 + n_2 + \\dots + n_k$ xem có khớp đúng cỡ mẫu $N$ đề bài ghi hay không.',
      'Chú ý ngoặc vuông $[a$ (lấy đầu mút $a$) và ngoặc tròn $b)$ (không lấy đầu mút $b$) khi phân loại số liệu thô.',
      'Kiểm tra tổng các tần số tương đối có bằng đúng $100\\%$ và tổng góc quạt bằng đúng $360^\\circ$.',
    ],
    falseTriggers: [
      {
        cue: 'Thấy mốc $8$ nằm ở biên hai nhóm $[6; 8)$ và $[8; 10)$ rồi xếp nhầm vào $[6; 8)$',
        whyTrap: 'Kí hiệu $[6; 8)$ nghĩa là $6 \\le x < 8$, không chứa giá trị $8$.',
        doInstead: 'Mọi giá trị đúng bằng $8$ bắt buộc đưa vào nhóm có ngoặc vuông $[8; 10)$.',
      },
      {
        cue: 'Tính tần số tương đối xong quên nhân $100\\%$ hoặc làm tròn lệch tổng thành $99{,}9\\%$',
        whyTrap: 'Barem Sở HN trừ $0{,}25$ điểm nếu thiếu đơn vị $\\%$ hoặc sai làm tròn theo yêu cầu đề.',
        doInstead: 'Đọc kỹ yêu cầu làm tròn (hàng phần mười hay phần trăm) và luôn ghi ký hiệu $\\%$.',
      },
    ],
    keyLemmas: [
      'f_i = \\frac{n_i}{N} \\cdot 100\\% \\quad \\text{với } N = n_1 + n_2 + \\dots + n_k',
      '\\alpha_i = \\frac{n_i}{N} \\cdot 360^\\circ = f_i \\cdot 3{,}6^\\circ \\; (f_i \\text{ tính theo } \\%)',
      '\\sum_{i=1}^k f_i = 100\\%, \\quad \\sum_{i=1}^k \\alpha_i = 360^\\circ',
    ],
    workedExample: {
      title: 'Câu I.1 chuẩn Sở HN: Bảng ghép nhóm thời gian tự học',
      problem:
        'Khảo sát $N = 50$ học sinh lớp 9 về thời gian tự học mỗi ngày (đơn vị: phút): nhóm $[30; 60)$ có $12$ bạn, $[60; 90)$ có $20$ bạn, $[90; 120)$ có $13$ bạn, $[120; 150)$ có $5$ bạn. Tính tần số tương đối của nhóm $[60; 90)$ và số đo góc ở tâm biểu diễn nhóm học từ $90$ phút trở lên.',
      steps: [
        {
          expr: 'N = 12 + 20 + 13 + 5 = 50',
          why: 'Kiểm chứng lại tổng tần số khớp đúng cỡ mẫu $50$ trước khi chia để tránh sai dây chuyền.',
        },
        {
          expr: 'f_{[60;90)} = \\frac{20}{50} \\cdot 100\\% = 40\\%',
          why: 'Chia tần số nhóm $[60; 90)$ cho tổng $N = 50$ rồi nhân $100\\%$ để ra tần số tương đối.',
        },
        {
          expr: 'n_{\\ge 90} = 13 + 5 = 18 \\Rightarrow f_{\\ge 90} = \\frac{18}{50} \\cdot 100\\% = 36\\%',
          why: 'Học từ $90$ phút trở lên gồm hai nhóm $[90; 120)$ và $[120; 150)$ nên phải cộng gộp tần số của cả hai nhóm.',
          warn: 'Rất nhiều bạn chỉ lấy mỗi nhóm $[90; 120)$ mà quên cộng nhóm $[120; 150)$.',
        },
        {
          expr: '\\alpha = \\frac{18}{50} \\cdot 360^\\circ = 129{,}6^\\circ',
          why: 'Nhân tỉ lệ $\\frac{18}{50}$ với góc đầy của hình tròn là $360^\\circ$ để ra góc quạt chính xác.',
        },
      ],
      finalCheck:
        'Kiểm tra nhanh: nhóm $[30;60)$ là $24\\%$, $[60;90)$ là $40\\%$, $\\ge 90$ là $36\\%$. Tổng $24\\% + 40\\% + 36\\% = 100\\%$, hoàn toàn khớp.',
    },
    rubricTraps: [
      'Quên ghi ký hiệu $\\%$ ở cột tần số tương đối hoặc quên dấu độ ($^\\circ$) ở góc hình quạt (-0,25đ).',
      'Xếp nhầm dữ liệu đúng bằng đầu mút phải vào nhóm bên trái thay vì nhóm ngoặc vuông bên phải.',
      'Tính tỉ số nhưng chỉ để phân số $2/5$ mà không đổi ra $40\\%$ theo đúng định nghĩa tần số tương đối.',
      'Làm tròn số trung gian quá sớm khiến kết quả góc quạt sai lệch so với đáp án chuẩn.',
    ],
    examScaling: {
      soHaNoi:
        'Câu I.1 luôn là điểm "cho không" $0{,}75$đ: làm gọn trong 4 phút, kẻ bảng ngay ngắn và cộng ngược lại $100\\%$ để khóa chặt điểm tuyệt đối.',
      chuyenKhtn:
        'Ít xuất hiện riêng lẻ ở Vòng 2 KHTN nhưng tư duy tỉ lệ phần trăm và tổng chuẩn hóa giúp đọc nhanh dữ liệu ở bài toán tổ hợp thực tế.',
    },
    practiceHints: [
      {
        problem:
          'Một bảng khảo sát $40$ học sinh có tần số tương đối nhóm điểm $[8; 10)$ là $32{,}5\\%$. Tìm số học sinh thuộc nhóm này và góc quạt tương ứng.',
        hint1: 'Đổi $32{,}5\\%$ thành phân số $0{,}325$ rồi nhân với cỡ mẫu $N = 40$.',
        hint2: 'Góc quạt bằng $0{,}325 \\times 360^\\circ$, không cần tính lại qua tần số cũng cho cùng kết quả.',
        solution:
          'Số học sinh nhóm $[8; 10)$ là $n = 40 \\cdot 32{,}5\\% = 13$ (học sinh). Góc ở tâm hình quạt tương ứng là $\\alpha = 32{,}5\\% \\cdot 360^\\circ = 117^\\circ$.',
        level: 'Sở HN',
      },
    ],
  },

  'so-2': {
    topicId: 'so-2',
    targetTrack: 'so_hn',
    intuition15s:
      'Hãy tưởng tượng một hộp có 3 viên bi đánh số 1, 2, 3. Nếu rút 1 viên xong BỎ LẠI vào hộp (có hoàn lại) rồi rút tiếp, cặp $(1, 1)$ vẫn xảy ra được nên có $3 \\times 3 = 9$ cặp; còn nếu KHÔNG bỏ lại (không hoàn lại) thì không bao giờ có cặp trùng nhau nên chỉ còn $3 \\times 2 = 6$ cặp có thứ tự.',
    whyFormulaWorks:
      'Khi mọi kết quả trong không gian mẫu $\\Omega$ đều có khả năng xảy ra như nhau (đồng khả năng), xác suất của biến cố $A$ chỉ đơn giản là tỉ số giữa số kết quả thuận lợi $n(A)$ và tổng số kết quả có thể xảy ra $n(\\Omega)$: $P(A) = \\frac{n(A)}{n(\\Omega)}$.',
    triggers: [
      'Đề nói "rút ngẫu nhiên 1 thẻ, ghi số, trả lại hộp rồi rút tiếp" → không gian mẫu có hoàn lại $n(\\Omega) = m^2$.',
      'Đề nói "lấy đồng thời 2 thẻ" hoặc "rút lần lượt không hoàn lại" → loại bỏ đường chéo $(i, i)$.',
      'Đề hỏi xác suất để "tổng là số nguyên tố / chia hết cho 3 / tích là số chẵn" → liệt kê cặp có hệ thống theo hàng ngang hoặc bảng $m \\times m$.',
    ],
    preconditions: [
      'Xác định rõ bài toán là có thứ tự $(a, b) \\ne (b, a)$ hay không phân biệt thứ tự $\\{a, b\\}$ và dùng CÙNG một quy ước cho cả tử $n(A)$ và mẫu $n(\\Omega)$.',
      'Ghi rõ câu "Các kết quả có thể xảy ra là đồng khả năng" trước khi áp dụng công thức $P(A) = \\frac{n(A)}{n(\\Omega)}$.',
    ],
    falseTriggers: [
      {
        cue: 'Tính $n(\\Omega)$ theo kiểu KHÔNG thứ tự $\\{1, 2\\}$ nhưng lại đếm $n(A)$ theo kiểu CÓ thứ tự cả $(1, 2)$ lẫn $(2, 1)$',
        whyTrap: 'Tử bị nhân đôi so với mẫu khiến xác suất ra lớn gấp đôi, thậm chí vượt quá $1$.',
        doInstead: 'Với lớp 9, cách an toàn nhất là luôn vẽ bảng cặp có thứ tự $(a, b)$ cho cả $n(\\Omega)$ lẫn $n(A)$ (trừ khi đề lấy đồng thời thì bỏ cặp trùng và chỉ lấy nửa bảng $a < b$).',
      },
      {
        cue: 'Nhầm số $1$ là số nguyên tố khi đếm tổng hai thẻ là số nguyên tố',
        whyTrap: 'Số $1$ không phải số nguyên tố; số nguyên tố nhỏ nhất là $2$.',
        doInstead: 'Ghi nháp ngay dãy số nguyên tố nhỏ: $2, 3, 5, 7, 11, 13, 17, 19$ trước khi lọc cặp.',
      },
    ],
    keyLemmas: [
      'P(A) = \\frac{n(A)}{n(\\Omega)}, \\quad 0 \\le P(A) \\le 1',
      '\\text{Có hoàn lại (2 lần từ } m \\text{ vật): } n(\\Omega) = m^2',
      '\\text{Không hoàn lại có thứ tự: } n(\\Omega) = m(m-1) \\quad | \\quad \\text{Lấy đồng thời 2 vật: } n(\\Omega) = \\frac{m(m-1)}{2}',
    ],
    workedExample: {
      title: 'Câu I.2 Sở HN: Rút đồng thời 2 thẻ đánh số 1 đến 5',
      problem:
        'Một hộp chứa $5$ tấm thẻ giống hệt nhau ghi các số $1, 2, 3, 4, 5$. Lấy ngẫu nhiên đồng thời $2$ thẻ từ hộp. Tính xác suất của biến cố $A$: "Tổng hai số ghi trên hai thẻ là số nguyên tố".',
      steps: [
        {
          expr: '\\Omega = \\{\\{1,2\\},\\{1,3\\},\\{1,4\\},\\{1,5\\},\\{2,3\\},\\{2,4\\},\\{2,5\\},\\{3,4\\},\\{3,5\\},\\{4,5\\}\\} \\Rightarrow n(\\Omega) = 10',
          why: 'Vì lấy đồng thời $2$ thẻ nên không phân biệt thứ tự và hai thẻ phải khác nhau; ta liệt kê theo thứ tự số nhỏ trước, số lớn sau ($a < b$) để không sót và không trùng.',
        },
        {
          expr: '\\text{Tổng các cặp: } 1+2=3,\\; 1+3=4,\\; 1+4=5,\\; 1+5=6,\\; 2+3=5,\\; 2+4=6,\\; 2+5=7,\\; 3+4=7,\\; 3+5=8,\\; 4+5=9',
          why: 'Tính rõ tổng của đủ $10$ cặp để lọc chính xác các số nguyên tố ($3, 5, 7$).',
          warn: 'Không đếm nhầm $9 = 3 \\cdot 3$ là số nguyên tố.',
        },
        {
          expr: 'A = \\{\\{1,2\\}, \\{1,4\\}, \\{2,3\\}, \\{2,5\\}, \\{3,4\\}\\} \\Rightarrow n(A) = 5',
          why: 'Đếm được đúng $5$ kết quả thuận lợi có tổng thuộc $\\{3, 5, 7\\}$.',
        },
        {
          expr: 'P(A) = \\frac{n(A)}{n(\\Omega)} = \\frac{5}{10} = \\frac{1}{2}',
          why: 'Do $5$ thẻ giống hệt nhau nên $10$ cặp là đồng khả năng; rút gọn phân số đến tối giản.',
        },
      ],
      finalCheck:
        'Số cặp không thuận lợi là $\\{1,3\\},\\{1,5\\},\\{2,4\\},\\{3,5\\},\\{4,5\\}$ (tổng $4,6,6,8,9$) gồm $5$ cặp; $5 + 5 = 10$ khớp $n(\\Omega)$.',
    },
    rubricTraps: [
      'Chỉ viết mỗi số $n(\\Omega) = 10$ mà không liệt kê hoặc giải thích cách đếm khi số phần tử nhỏ (-0,25đ).',
      'Quên rút gọn phân số xác suất cuối cùng về dạng tối giản.',
      'Nhầm giữa "rút 2 lần có hoàn lại" ($25$ cặp) với "rút đồng thời 2 thẻ" ($10$ cặp).',
    ],
    examScaling: {
      soHaNoi:
        'Câu I.2 chiếm $0{,}75$đ: luôn liệt kê tường minh $\\Omega$ và $A$ khi $n(\\Omega) \\le 36$, viết câu khẳng định đồng khả năng là ăn trọn điểm.',
      chuyenKhtn:
        'Thường nâng cấp lên đếm tổ hợp với cỡ mẫu lớn kết hợp nguyên lý bù trừ hoặc chia hết.',
    },
    practiceHints: [
      {
        problem:
          'Gieo một con xúc xắc cân đối $2$ lần liên tiếp. Tính xác suất để tích hai số chấm xuất hiện là số chia hết cho $3$.',
        hint1: 'Gieo $2$ lần liên tiếp là phép thử có hoàn lại, có thứ tự nên $n(\\Omega) = 6 \\times 6 = 36$.',
        hint2: 'Dùng biến cố đối: tích KHÔNG chia hết cho $3$ khi cả $2$ lần đều rơi vào $\\{1, 2, 4, 5\\}$ (có $4 \\times 4 = 16$ cặp).',
        solution:
          'Ta có $n(\\Omega) = 36$. Số cặp có tích không chia hết cho $3$ là $4 \\cdot 4 = 16$. Suy ra $n(A) = 36 - 16 = 20$. Vậy $P(A) = \\frac{20}{36} = \\frac{5}{9}$.',
        level: 'Sở HN',
      },
    ],
    linkedLab: {
      labId: 'combinatorics',
      presetId: 'dirichlet-co-ban',
      label: 'Mở Lab Đếm & Phân bổ Tổ hợp',
    },
  },

  'so-3': {
    topicId: 'so-3',
    targetTrack: 'so_hn',
    intuition15s:
      'Rút gọn biểu thức chứa căn giống như dọn gọn một bàn học bừa bộn trước khi giải toán: mọi mẫu thức như $x - 4$ hay $x - \\sqrt{x} - 2$ thực chất chỉ là tích của hai nhân tử gọn $(\\sqrt{x}-2)(\\sqrt{x}+2)$ hoặc $(\\sqrt{x}-2)(\\sqrt{x}+1)$. Tìm ra mẫu chung chuẩn là xong $70\\%$ bài toán.',
    whyFormulaWorks:
      'Mọi phép quy đồng và triệt tiêu nhân tử chung $\\frac{A \\cdot C}{B \\cdot C} = \\frac{A}{B}$ chỉ giữ nguyên giá trị biểu thức khi $C \\ne 0$ và biểu thức dưới dấu căn không âm. Khi đổi dấu trước phân thức $-\\frac{u - v}{M} = \\frac{-u + v}{M}$, ta nhân $-1$ cho TOÀN BỘ tử thức.',
    triggers: [
      'Thấy các mẫu $\\sqrt{x} - a$, $\\sqrt{x} + a$ và $x - a^2$ → nhận ngay hằng đẳng thức $x - a^2 = (\\sqrt{x}-a)(\\sqrt{x}+a)$.',
      'Thấy mẫu $x - 3\\sqrt{x} + 2$ → tách thành $(\\sqrt{x}-1)(\\sqrt{x}-2)$.',
      'Đề yêu cầu tính $A$ khi $x = 7 - 4\\sqrt{3}$ → ép hằng đẳng thức $(2 - \\sqrt{3})^2$ để rút $\\sqrt{x} = 2 - \\sqrt{3}$.',
      'Đề yêu cầu giải bất phương trình $P < k$ → chuyển vế $P - k < 0$, quy đồng xét dấu tử và mẫu (tuyệt đối không nhân chéo khi chưa biết dấu mẫu).',
    ],
    preconditions: [
      'Ghi lại đầy đủ ĐKXĐ đề bài cho (ví dụ $x \\ge 0, x \\ne 4, x \\ne 9$) ở ngay dòng đầu mỗi ý.',
      'Khi thay $x$ vào biểu thức ở ý 1, bắt buộc ghi "Thỏa mãn ĐKXĐ" trước khi thay số.',
      'Khi gặp $\\sqrt{(A)^2}$ luôn viết $|A|$ trước rồi mới dựa vào dấu của $A$ để phá trị tuyệt đối.',
    ],
    falseTriggers: [
      {
        cue: 'Giải BPT $\\frac{\\sqrt{x}+1}{\\sqrt{x}-2} < 1$ bằng cách nhân chéo thành $\\sqrt{x}+1 < \\sqrt{x}-2$',
        whyTrap: 'Chưa biết $\\sqrt{x} - 2$ dương hay âm! Nếu $\\sqrt{x} - 2 < 0$ mà nhân chéo không đổi chiều thì mất sạch nghiệm.',
        doInstead: 'Chuyển $1$ sang vế trái: $\\frac{\\sqrt{x}+1 - (\\sqrt{x}-2)}{\\sqrt{x}-2} < 0 \\Leftrightarrow \\frac{3}{\\sqrt{x}-2} < 0 \\Leftrightarrow \\sqrt{x} - 2 < 0 \\Leftrightarrow 0 \\le x < 4$.',
      },
      {
        cue: 'Bỏ dấu ngoặc khi trừ phân thức: $-\\frac{\\sqrt{x}-2}{x-4}$ viết thành $\\frac{-\\sqrt{x}-2}{x-4}$',
        whyTrap: 'Quên đổi dấu hạng tử thứ hai $-(-2) = +2$ làm sai toàn bộ kết quả rút gọn.',
        doInstead: 'Luôn đóng ngoặc tử số đứng sau dấu trừ trước khi nhân phá.',
      },
    ],
    keyLemmas: [
      'x - a^2 = (\\sqrt{x} - a)(\\sqrt{x} + a) \\; (x \\ge 0) \\quad \\text{và} \\quad x - a = (\\sqrt{x} - \\sqrt{a})(\\sqrt{x} + \\sqrt{a}) \\; (x, a \\ge 0)',
      'x\\sqrt{x} \\pm a^3 = (\\sqrt{x} \\pm a)(x \\mp a\\sqrt{x} + a^2) \\quad (x \\ge 0)',
      '\\sqrt{A^2} = |A| = \\begin{cases} A & \\text{nếu } A \\ge 0 \\\\ -A & \\text{nếu } A < 0 \\end{cases}',
    ],
    workedExample: {
      title: 'Câu II Sở HN: Rút gọn & Giải BPT phân thức',
      problem:
        'Với $x \\ge 0, x \\ne 4$, rút gọn $B = \\frac{\\sqrt{x}}{\\sqrt{x} - 2} - \\frac{4\\sqrt{x} - 4}{x - 4}$, sau đó tìm $x$ để $B < 1$.',
      steps: [
        {
          expr: 'B = \\frac{\\sqrt{x}(\\sqrt{x} + 2) - (4\\sqrt{x} - 4)}{(\\sqrt{x} - 2)(\\sqrt{x} + 2)}',
          why: 'Phân tích $x - 4 = (\\sqrt{x}-2)(\\sqrt{x}+2)$ làm mẫu thức chung và đặt tử thứ hai trong ngoặc sau dấu trừ.',
          warn: 'Quên ngoặc quanh $(4\\sqrt{x} - 4)$ sẽ viết nhầm $-4$ thay vì $+4$.',
        },
        {
          expr: 'B = \\frac{x + 2\\sqrt{x} - 4\\sqrt{x} + 4}{(\\sqrt{x} - 2)(\\sqrt{x} + 2)} = \\frac{x - 2\\sqrt{x} + 4}{x - 4}',
          why: 'Thu gọn đồng hạng tử số ($2\\sqrt{x} - 4\\sqrt{x} = -2\\sqrt{x}$); chú ý $x - 2\\sqrt{x} + 4 = (\\sqrt{x}-1)^2 + 3 > 0$ nên không rút gọn tiếp được với mẫu.',
        },
        {
          expr: 'B - 1 < 0 \\Leftrightarrow \\frac{x - 2\\sqrt{x} + 4 - (x - 4)}{x - 4} < 0 \\Leftrightarrow \\frac{8 - 2\\sqrt{x}}{x - 4} < 0',
          why: 'Chuyển $1$ sang vế trái và quy đồng mẫu chung $x - 4$ để xét dấu tử và mẫu (không nhân chéo).',
        },
        {
          expr: '\\frac{2(4 - \\sqrt{x})}{(\\sqrt{x}-2)(\\sqrt{x}+2)} < 0 \\Leftrightarrow (4 - \\sqrt{x})(\\sqrt{x} - 2) < 0 \\Leftrightarrow \\left[\\begin{array}{l}\\sqrt{x} < 2 \\\\ \\sqrt{x} > 4\\end{array}\\right. \\Leftrightarrow 0 \\le x < 4 \\text{ hoặc } x > 16',
          why: 'Vì $2 > 0$ và $\\sqrt{x} + 2 > 0$ với mọi $x \\ge 0$, dấu phân thức phụ thuộc vào $(4-\\sqrt{x})$ và $(\\sqrt{x}-2)$; kết hợp ĐKXĐ $x \\ge 0, x \\ne 4$ để kết luận.',
          warn: 'Rất dễ quên chặn dưới $x \\ge 0$ khi viết $\\sqrt{x} < 2 \\Rightarrow x < 4$.',
        },
      ],
      finalCheck:
        'Thử $x = 1$ (thuộc $0 \\le x < 4$): $B = \\frac{1}{-1} - \\frac{0}{-3} = -1 < 1$ (đúng). Thử $x = 9$ (ngoài miền): $B = \\frac{3}{1} - \\frac{8}{5} = 1{,}4 > 1$ (đúng). Thử $x = 25$: $B = \\frac{5}{3} - \\frac{16}{21} = \\frac{19}{21} < 1$ (đúng).',
    },
    rubricTraps: [
      'Quên đối chiếu điều kiện $x \\ge 0$ khi giải bất phương trình $\\sqrt{x} < k \\Rightarrow 0 \\le x < k^2$ (-0,25đ).',
      'Nhân chéo khử mẫu trong bất phương trình khi mẫu $\\sqrt{x} - a$ chưa xác định dấu.',
      'Quên thay thử 1 giá trị $x$ bằng Casio (phím CALC) vào biểu thức gốc và biểu thức rút gọn để kiểm chứng.',
    ],
    examScaling: {
      soHaNoi:
        'Câu II.1 + II.2 chiếm $1{,}5$đ chắc chắn: luôn bấm CALC thử $x = 2{,}37$ trên Casio để kiểm tra kết quả rút gọn sai lệch bằng $0$ trước khi làm Câu II.3.',
      chuyenKhtn:
        'Kỹ thuật phân tích nhân tử chứa căn và phá $|A|$ chính xác là nền tảng cho Câu 1 PT vô tỉ Vòng 1 & Vòng 2.',
    },
    practiceHints: [
      {
        problem:
          'Cho $P = \\frac{\\sqrt{x} + 2}{\\sqrt{x} - 3}$ ($x \\ge 0, x \\ne 9$). Tìm $x$ để $P > 2$.',
        hint1: 'Chuyển $2$ sang vế trái: $P - 2 = \\frac{\\sqrt{x}+2 - 2(\\sqrt{x}-3)}{\\sqrt{x}-3} > 0$.',
        hint2: 'Tử số rút gọn thành $8 - \\sqrt{x}$. Phân thức $\\frac{8 - \\sqrt{x}}{\\sqrt{x} - 3} > 0$ khi tử và mẫu cùng dấu.',
        solution:
          'Ta có $\\frac{8 - \\sqrt{x}}{\\sqrt{x} - 3} > 0$. Vì $8 - \\sqrt{x} > 0 \\Leftrightarrow \\sqrt{x} < 8$ và $\\sqrt{x} - 3 > 0 \\Leftrightarrow \\sqrt{x} > 3$, trường hợp cùng dương cho $3 < \\sqrt{x} < 8 \\Leftrightarrow 9 < x < 64$. Trường hợp cùng âm vô nghiệm. Kết hợp ĐKXĐ: $9 < x < 64$.',
        level: 'Sở HN',
      },
    ],
    linkedLab: {
      labId: 'radicals',
      presetId: 'rut-gon-so-hn',
      label: 'Thử ngay Lab Bắt bẫy Rút gọn & ĐKXĐ',
    },
  },

  'so-4': {
    topicId: 'so-4',
    targetTrack: 'so_hn',
    intuition15s:
      'Muốn tìm $x \\in \\mathbb{Z}$ để phân số như $\\frac{2\\sqrt{x}+5}{\\sqrt{x}-1}$ ra số nguyên, ta cứ làm phép chia phần nguyên giống tiểu học: tách thành $2 + \\frac{7}{\\sqrt{x}-1}$. Vì $2$ đã nguyên sẵn, bài toán chỉ còn lại việc bắt mẫu $\\sqrt{x}-1$ phải là ước nguyên của $7$!',
    whyFormulaWorks:
      'Một biểu thức dạng $P = k + \\frac{c}{\\sqrt{x} + d}$ (với $k, c, d \\in \\mathbb{Z}$) nhận giá trị nguyên khi và chỉ khi $\\frac{c}{\\sqrt{x}+d} \\in \\mathbb{Z}$. Khi $x \\in \\mathbb{Z}$, hoặc $\\sqrt{x}$ là số vô tỉ (lúc đó $\\frac{c}{\\sqrt{x}+d}$ không thể nguyên trừ khi $c = 0$), hoặc $\\sqrt{x} \\in \\mathbb{Z}$ và khi đó $\\sqrt{x} + d$ bắt buộc phải là ước nguyên của $c$.',
    triggers: [
      'Đề hỏi "Tìm $x$ nguyên ($x \\in \\mathbb{Z}$) để $P$ nhận giá trị nguyên" → chia tử cho mẫu để tử chỉ còn hằng số.',
      'Thấy tử có hệ số bậc cao hơn mẫu (ví dụ $\\frac{x + 3}{\\sqrt{x} - 1}$) → thực hiện chia đa thức theo biến $t = \\sqrt{x}$.',
      'Thấy hệ số của $\\sqrt{x}$ ở tử không chia hết cho hệ số ở mẫu (ví dụ $\\frac{\\sqrt{x} + 1}{2\\sqrt{x} - 1}$) → nhân $2$ vào $P$ xét $2P \\in \\mathbb{Z}$, tìm $x$ rồi thử ngược lại vào $P$ gốc!',
    ],
    preconditions: [
      'Phải biện luận rõ tại sao $x \\in \\mathbb{Z}$ suy ra $\\sqrt{x} \\in \\mathbb{Z}$ (không được mặc nhiên viết $\\sqrt{x}+d \\in \\text{Ư}(c)$ khi chưa loại trường hợp $\\sqrt{x}$ vô tỉ!).',
      'Kiểm tra lại cả hai điều kiện: ĐKXĐ ban đầu VÀ điều kiện $x \\in \\mathbb{Z}$.',
    ],
    falseTriggers: [
      {
        cue: 'Quên liệt kê ước ÂM của $c$ khi mẫu có dạng $\\sqrt{x} - 3$',
        whyTrap: 'Vì $\\sqrt{x} \\ge 0$ nên $\\sqrt{x} - 3 \\ge -3$; các ước âm như $-1, -3$ vẫn cho ra nghiệm $\\sqrt{x} = 2$ hoặc $\\sqrt{x} = 0$ hợp lệ!',
        doInstead: 'Luôn đánh giá cận dưới của mẫu trước (ví dụ $\\sqrt{x} - 3 \\ge -3$), rồi lấy ĐỦ tất cả ước nguyên $\\ge -3$ kể cả âm và dương.',
      },
      {
        cue: 'Nhân $2P \\in \\mathbb{Z}$ tìm ra $x$ xong kết luận luôn mà không thay lại vào $P$',
        whyTrap: '$2P$ nguyên chỉ là điều kiện cần (vì $P = 1{,}5$ thì $2P = 3$ vẫn nguyên!).',
        doInstead: 'Thay từng giá trị $x$ vừa tìm vào $P$ gốc để loại những giá trị làm $P$ bán nguyên.',
      },
    ],
    keyLemmas: [
      '\\frac{a\\sqrt{x} + b}{\\sqrt{x} + d} = a + \\frac{b - ad}{\\sqrt{x} + d}',
      'x \\in \\mathbb{Z},\\; \\frac{c}{\\sqrt{x}+d} \\in \\mathbb{Z} \\; (c \\ne 0) \\Rightarrow \\sqrt{x} + d \\in \\text{Ư}(c)',
    ],
    workedExample: {
      title: 'Câu II.3 Sở HN: Tìm x nguyên để P nguyên (có ước âm & ĐKXĐ)',
      problem:
        'Cho $P = \\frac{3\\sqrt{x} + 2}{\\sqrt{x} - 2}$ với $x \\ge 0, x \\ne 4$. Tìm tất cả các giá trị nguyên của $x$ để $P$ nhận giá trị nguyên.',
      steps: [
        {
          expr: 'P = \\frac{3(\\sqrt{x} - 2) + 8}{\\sqrt{x} - 2} = 3 + \\frac{8}{\\sqrt{x} - 2}',
          why: 'Tách phần nguyên $3$ ra ngoài để biến $\\sqrt{x}$ chỉ còn xuất hiện đúng một lần ở mẫu số.',
        },
        {
          expr: 'P \\in \\mathbb{Z} \\Leftrightarrow \\frac{8}{\\sqrt{x} - 2} \\in \\mathbb{Z}',
          why: 'Vì $3 \\in \\mathbb{Z}$ nên $P$ nguyên khi và chỉ khi phân thức dư $\\frac{8}{\\sqrt{x}-2}$ là số nguyên.',
        },
        {
          expr: '\\text{Vì } x \\in \\mathbb{Z} \\text{ nên } \\sqrt{x} \\text{ là số nguyên hoặc số vô tỉ. Nếu } \\sqrt{x} \\text{ vô tỉ thì } \\frac{8}{\\sqrt{x}-2} \\text{ vô tỉ (loại). Vậy } \\sqrt{x} \\in \\mathbb{Z} \\Rightarrow \\sqrt{x}-2 \\in \\text{Ư}(8)',
          why: 'Biện luận chặt chẽ tại sao $\\sqrt{x} - 2$ phải là ước nguyên của $8$, tránh bị trừ điểm lập luận.',
        },
        {
          expr: '\\sqrt{x} - 2 \\ge -2 \\Rightarrow \\sqrt{x} - 2 \\in \\{-2, -1, 1, 2, 4, 8\\} \\Rightarrow \\sqrt{x} \\in \\{0, 1, 3, 4, 6, 10\\} \\Rightarrow x \\in \\{0, 1, 9, 16, 36, 100\\}',
          why: 'Chặn cận dưới $\\sqrt{x} - 2 \\ge -2$ để loại ngay $-4, -8$ nhưng giữ trọn $-2, -1$; sau đó bình phương tìm $x$.',
          warn: 'Kiểm tra từng giá trị với ĐKXĐ $x \\ge 0, x \\ne 4$: cả $6$ giá trị đều thỏa mãn.',
        },
      ],
      finalCheck:
        'Thử $x = 0$: $P = -1 \\in \\mathbb{Z}$. Thử $x = 1$: $P = -5 \\in \\mathbb{Z}$. Thử $x = 9$: $P = 11 \\in \\mathbb{Z}$. Tất cả đều nguyên và khác $4$.',
    },
    rubricTraps: [
      'Bỏ sót ước âm ($-1, -2$) của tử số khi mẫu có dấu trừ $\\sqrt{x} - a$ (-0,25đ).',
      'Quên đối chiếu ĐKXĐ nên nhận nhầm giá trị làm mẫu bằng $0$ hoặc $x < 0$.',
      'Không giải thích lý do $\\sqrt{x} \\in \\mathbb{Z}$ khi đề chỉ cho $x \\in \\mathbb{Z}$.',
    ],
    examScaling: {
      soHaNoi:
        'Là dạng quen thuộc nhất của Câu II.3 ($0{,}5$đ): kẻ bảng 3 dòng ($\\sqrt{x}-2$ / $\\sqrt{x}$ / $x$) rất gọn và dễ kiểm soát ĐKXĐ.',
      chuyenKhtn:
        'Liên kết trực tiếp với phương trình nghiệm nguyên ước số khi quy đồng thành $(y - 3)(\\sqrt{x} - 2) = 8$.',
    },
    practiceHints: [
      {
        problem:
          'Cho $Q = \\frac{\\sqrt{x} + 1}{2\\sqrt{x} - 1}$ ($x \\ge 0,\\; x \\ne \\frac{1}{4}$). Tìm $x \\in \\mathbb{Z}$ để $Q \\in \\mathbb{Z}$.',
        hint1: 'Vì hệ số tử là $1$ không chia hết cho $2$, xét $2Q = \\frac{2\\sqrt{x}+2}{2\\sqrt{x}-1} = 1 + \\frac{3}{2\\sqrt{x}-1}$.',
        hint2: 'Tìm $2\\sqrt{x} - 1 \\in \\text{Ư}(3)$ thỏa $\\ge -1$, tính $x$ rồi thay ngược vào $Q$ để lọc!',
        solution:
          'Ta có $2Q = 1 + \\frac{3}{2\\sqrt{x}-1}$. Do $2\\sqrt{x} - 1 \\ge -1$ và $2\\sqrt{x}-1 \\in \\{-1, 1, 3\\}$ nên $\\sqrt{x} \\in \\{0, 1, 2\\} \\Rightarrow x \\in \\{0, 1, 4\\}$. Thử lại vào $Q$: $x=0 \\Rightarrow Q=-1$ (nhận); $x=1 \\Rightarrow Q=2$ (nhận); $x=4 \\Rightarrow Q=1$ (nhận). Vậy $x \\in \\{0, 1, 4\\}$.',
        level: 'Sở HN',
      },
    ],
    linkedLab: {
      labId: 'radicals',
      presetId: 'lo-hong-dkxd',
      label: 'Soi lỗ hổng ĐKXĐ trong Lab Căn thức',
    },
  },

  'so-5': {
    topicId: 'so-5',
    targetTrack: 'so_hn',
    intuition15s:
      'Khác với bài $x$ nguyên, khi đề cho $x$ là SỐ THỰC bất kỳ ($x \\in \\mathbb{R}$) để $P$ nguyên, giá trị $x$ có thể là phân số xấu như $x = \\frac{9}{16}$ nên tuyệt đối không được lấy ước của tử! Thay vào đó, ta "nhốt" $P$ vào một cái lồng hẹp kiểu $0 < P \\le 3$ rồi nhặt từng số nguyên $P \\in \\{1, 2, 3\\}$ giải ngược ra $x$.',
    whyFormulaWorks:
      'Khi $x \\in \\mathbb{R}$, $\\sqrt{x}$ có thể nhận mọi giá trị thực không âm, nên mẫu thức có thể là phân số $\\frac{1}{2}$ hay $\\frac{3}{4}$ vẫn làm $P$ nguyên. Do đó con đường duy nhất vét cạn đủ nghiệm là chứng minh $m < P < M$ (hoặc $m \\le P \\le M$) để giới hạn tập số nguyên mà $P$ có thể nhận.',
    triggers: [
      'Đề ghi "Tìm $x$ (không có chữ nguyên!) để $P$ nhận giá trị nguyên" → bật ngay chế độ Kẹp khoảng giá trị.',
      'Biểu thức dạng $P = \\frac{k}{\\sqrt{x} + a}$ với $k > 0, a > 0$ → kẹp ngay $0 < P \\le \\frac{k}{a}$.',
      'Biểu thức dạng $P = \\frac{c\\sqrt{x}}{x + a\\sqrt{x} + b}$ → chia cả tử mẫu cho $\\sqrt{x}$ (xét riêng $x = 0$) rồi dùng AM-GM tìm chặn trên của $P$.',
    ],
    preconditions: [
      'Đọc cực kỹ hai chữ "$x$ nguyên" hay "$x$ thực / tìm $x$": nhầm dạng này sang dạng lấy ước sẽ mất toàn bộ điểm câu $0{,}5$đ!',
      'Kiểm tra xem $x = 0$ có nằm trong ĐKXĐ không; nếu chia tử và mẫu cho $\\sqrt{x}$ bắt buộc xét riêng $x = 0$.',
      'Sau khi giải từng phương trình $P = k$ ra $x$, luôn đối chiếu lại ĐKXĐ.',
    ],
    falseTriggers: [
      {
        cue: 'Thấy $P = \\frac{5}{\\sqrt{x} + 2}$ và đề hỏi "Tìm $x$ để $P$ nguyên" rồi viết $\\sqrt{x} + 2 \\in \\text{Ư}(5)$',
        whyTrap: 'Sẽ bỏ sót nghiệm $x = \\frac{1}{4}$ ứng với $P = 2$ (vì $\\sqrt{1/4} + 2 = 2{,}5$ không phải ước nguyên của $5$ nhưng $5 / 2{,}5 = 2$ vẫn nguyên!).',
        doInstead: 'Đánh giá $0 < P \\le \\frac{5}{2} = 2{,}5 \\Rightarrow P \\in \\{1, 2\\}$, rồi giải lần lượt $P = 1$ và $P = 2$.',
      },
      {
        cue: 'Viết $P > 0$ và $P \\le 2{,}5$ nhưng lại nhận $P = 0$ hoặc quên kiểm tra dấu "=" tại $x = 0$',
        whyTrap: 'Nếu ĐKXĐ là $x > 0$ thì $P < 2{,}5$ (dấu nhỏ hơn ngặt); nếu $x \\ge 0$ thì mới có $P \\le 2{,}5$.',
        doInstead: 'Kiểm tra chính xác dấu $<$ hay $\\le$ dựa đúng vào ĐKXĐ của đề.',
      },
    ],
    keyLemmas: [
      'x \\ge 0 \\Rightarrow \\sqrt{x} + a \\ge a > 0 \\Rightarrow 0 < \\frac{k}{\\sqrt{x} + a} \\le \\frac{k}{a} \\; (k > 0)',
      'x > 0 \\Rightarrow \\sqrt{x} + \\frac{b}{\\sqrt{x}} \\ge 2\\sqrt{b} \\Rightarrow 0 < \\frac{c\\sqrt{x}}{x + a\\sqrt{x} + b} \\le \\frac{c}{a + 2\\sqrt{b}}',
    ],
    workedExample: {
      title: 'Câu II.3 phân loại Sở HN: Kẹp khoảng bằng AM-GM tìm x thực',
      problem:
        'Cho $P = \\frac{3\\sqrt{x}}{x + \\sqrt{x} + 1}$ với $x \\ge 0$. Tìm tất cả các giá trị của $x$ để $P$ nhận giá trị nguyên.',
      steps: [
        {
          expr: 'x = 0 \\Rightarrow P = 0 \\in \\mathbb{Z} \\quad (\\text{thỏa mãn ĐKXĐ})',
          why: 'Xét riêng $x = 0$ trước để ở bước tiếp theo được phép chia cả tử và mẫu cho $\\sqrt{x} > 0$.',
          warn: 'Bỏ quên trường hợp $x = 0$ sẽ mất ngay một nghiệm và bị trừ $0{,}25$đ.',
        },
        {
          expr: 'x > 0 \\Rightarrow P = \\frac{3}{\\sqrt{x} + 1 + \\frac{1}{\\sqrt{x}}} > 0',
          why: 'Chia cả tử và mẫu cho $\\sqrt{x} > 0$ để làm xuất hiện cặp nghịch đảo $\\sqrt{x} + \\frac{1}{\\sqrt{x}}$ ở mẫu.',
        },
        {
          expr: '\\sqrt{x} + \\frac{1}{\\sqrt{x}} \\ge 2\\sqrt{\\sqrt{x} \\cdot \\frac{1}{\\sqrt{x}}} = 2 \\Rightarrow \\sqrt{x} + 1 + \\frac{1}{\\sqrt{x}} \\ge 3 \\Rightarrow 0 < P \\le \\frac{3}{3} = 1',
          why: 'Áp dụng BĐT AM-GM cho hai số dương $\\sqrt{x}$ và $\\frac{1}{\\sqrt{x}}$ để tìm chặn dưới của mẫu, từ đó suy ra chặn trên của $P$.',
        },
        {
          expr: 'P \\in \\mathbb{Z} \\text{ và } 0 < P \\le 1 \\Rightarrow P = 1 \\Leftrightarrow \\frac{3\\sqrt{x}}{x+\\sqrt{x}+1} = 1 \\Leftrightarrow x - 2\\sqrt{x} + 1 = 0 \\Leftrightarrow (\\sqrt{x}-1)^2 = 0 \\Leftrightarrow x = 1',
          why: 'Chỉ có đúng một số nguyên trong $(0; 1]$ là $P = 1$; giải phương trình $P = 1$ ra $x = 1$ thỏa mãn $x > 0$.',
        },
      ],
      finalCheck:
        'Kết hợp cả hai trường hợp: $x \\in \\{0; 1\\}$. Thay lại: $x = 0 \\Rightarrow P = 0$, $x = 1 \\Rightarrow P = 1$, không còn số nguyên nào khác vì $0 \\le P \\le 1$.',
    },
    rubricTraps: [
      'Dùng sai phương pháp ước số (chỉ đúng khi $x \\in \\mathbb{Z}$) khi đề cho $x$ thực (-0,5đ).',
      'Chia tử và mẫu cho $\\sqrt{x}$ mà quên xét riêng trường hợp $x = 0$.',
      'Quên loại nghiệm $x$ vi phạm ĐKXĐ ban đầu (ví dụ $x = 1$ nếu đề ban đầu yêu cầu $x \\ne 1$).',
    ],
    examScaling: {
      soHaNoi:
        'Dạng tủ của Câu II.3 đề Sở HN các năm gần đây ($0{,}5$đ phân loại điểm 9): nhận diện đúng câu chữ "tìm $x$" không có "nguyên" là thắng ngay từ bước đọc đề.',
      chuyenKhtn:
        'Mở rộng thành tìm tham số $m$ hoặc nghiệm thực để biểu thức bậc hai trên bậc hai nhận giá trị nguyên bằng phương pháp miền giá trị $\\Delta \\ge 0$.',
    },
    practiceHints: [
      {
        problem:
          'Cho $M = \\frac{6}{\\sqrt{x} + 2}$ ($x \\ge 0, x \\ne 4$). Tìm tất cả các giá trị của $x$ để $M$ nhận giá trị nguyên.',
        hint1: 'Với $x \\ge 0$ thì $\\sqrt{x} + 2 \\ge 2$, từ đó kẹp được $0 < M \\le 3$.',
        hint2: 'Lần lượt giải $M = 1, M = 2, M = 3$ rồi kiểm tra điều kiện $x \\ne 4$.',
        solution:
          'Vì $x \\ge 0$ nên $\\sqrt{x} + 2 \\ge 2 \\Rightarrow 0 < M \\le \\frac{6}{2} = 3$. Do $M \\in \\mathbb{Z}$ nên $M \\in \\{1, 2, 3\\}$. Giải ra: $M = 1 \\Rightarrow \\sqrt{x}=4 \\Rightarrow x=16$ (nhận); $M=2 \\Rightarrow \\sqrt{x}=1 \\Rightarrow x=1$ (nhận); $M=3 \\Rightarrow \\sqrt{x}=0 \\Rightarrow x=0$ (nhận). Vậy $x \\in \\{0; 1; 16\\}$.',
        level: 'Sở HN',
      },
    ],
    linkedLab: {
      labId: 'inequality',
      presetId: 'cauchy-co-ban',
      label: 'Xem AM-GM kẹp cận trong Lab BĐT',
    },
  },

  'so-6': {
    topicId: 'so-6',
    targetTrack: 'both',
    intuition15s:
      'Tìm GTNN/GTLN của biểu thức chứa căn cũng giống như tìm đáy hoặc đỉnh của một cái bát: nếu thấy có bậc $x$ và $\\sqrt{x}$ thì ép bình phương $(\\sqrt{x} - k)^2 + c \\ge c$; còn nếu thấy cả $\\sqrt{x}$ lẫn $\\frac{1}{\\sqrt{x}}$ thì dùng AM-GM để khử sạch biến đi!',
    whyFormulaWorks:
      'Mọi bình phương đều không âm: $(\\sqrt{x} - k)^2 \\ge 0$ (đạt $0$ khi $\\sqrt{x} = k$), và với hai số dương $u, v$, hiệu $u + v - 2\\sqrt{uv} = (\\sqrt{u} - \\sqrt{v})^2 \\ge 0$. Nếu tách khéo để phần biến triệt tiêu hoặc thành bình phương không âm, ta khóa chặt được cận cực trị cùng điểm rơi chính xác.',
    triggers: [
      'Đề cho $P = x - 4\\sqrt{x} + 7$ (bậc hai theo $\\sqrt{x}$) → thêm bớt hằng đẳng thức $(\\sqrt{x} - 2)^2 + 3$.',
      'Đề cho $P = \\sqrt{x} + \\frac{9}{\\sqrt{x} + 1}$ → thêm bớt $+1$ và $-1$ tạo cặp $(\\sqrt{x}+1) + \\frac{9}{\\sqrt{x}+1} - 1$ để dùng AM-GM.',
      'Đề cho điều kiện chặn như $x \\ge 9$ khiến điểm rơi tự do bị loại → tách hệ số điểm rơi $k(\\sqrt{x}) + \\frac{c}{\\sqrt{x}} + (1-k)\\sqrt{x}$.',
      'Đề hỏi tìm $m$ để phương trình $P(x) = m$ có nghiệm → quy về phương trình bậc hai ẩn $t = \\sqrt{x} \\ge 0$ và chú ý loại giá trị $t$ vi phạm ĐKXĐ.',
    ],
    preconditions: [
      'Đặt $t = \\sqrt{x}$ bắt buộc phải có điều kiện $t \\ge 0$ và loại các giá trị $t$ ứng với mẫu bằng $0$.',
      'Khi kết luận GTLN/GTNN bắt buộc chỉ ra ÍT NHẤT MỘT giá trị $x$ thỏa mãn ĐKXĐ làm dấu "=" xảy ra.',
    ],
    falseTriggers: [
      {
        cue: 'Đánh giá $P = \\sqrt{x} + \\frac{4}{\\sqrt{x}} \\ge 4$ khi đề cho $x \\ge 9$',
        whyTrap: 'Dấu "=" xảy ra khi $\\sqrt{x} = 2 \\Leftrightarrow x = 4$, vi phạm $x \\ge 9$!',
        doInstead: 'Tách điểm rơi tại $\\sqrt{x} = 3$: $P = \\frac{4}{9}\\sqrt{x} + \\frac{4}{\\sqrt{x}} + \\frac{5}{9}\\sqrt{x} \\ge 2\\cdot\\frac{4}{3} + \\frac{5}{3} = \\frac{13}{3}$, dấu "=" khi $x = 9$.',
      },
      {
        cue: 'Đặt $t = \\sqrt{x}$ rồi tìm $m$ để phương trình bậc hai ẩn $t$ có nghiệm bằng cách chỉ giải $\\Delta \\ge 0$',
        whyTrap: 'Phương trình ẩn $t$ có nghiệm $t = -3$ vẫn cho $\\Delta \\ge 0$ nhưng $\\sqrt{x} = -3$ vô nghiệm!',
        doInstead: 'Phải có ít nhất một nghiệm $t \\ge 0$ và khác các giá trị cấm trong ĐKXĐ.',
      },
    ],
    keyLemmas: [
      'A^2 + c \\ge c \\quad (\\text{dấu "=" khi } A = 0)',
      '(\\sqrt{x} + a) + \\frac{k}{\\sqrt{x} + a} \\ge 2\\sqrt{k} \\quad (k > 0, \\sqrt{x} + a > 0)',
    ],
    workedExample: {
      title: 'Tìm GTNN biểu thức căn bằng kỹ thuật thêm bớt mẫu cho AM-GM',
      problem:
        'Với $x > 1$, tìm giá trị nhỏ nhất của $P = \\frac{x + 8}{\\sqrt{x} - 1}$.',
      steps: [
        {
          expr: 'x + 8 = (x - 1) + 9 = (\\sqrt{x} - 1)(\\sqrt{x} + 1) + 9',
          why: 'Tách tử số theo bội của mẫu $(\\sqrt{x} - 1)$ để chia xuống xuất hiện dạng tổng thuận nghịch.',
        },
        {
          expr: 'P = \\sqrt{x} + 1 + \\frac{9}{\\sqrt{x} - 1} = (\\sqrt{x} - 1) + \\frac{9}{\\sqrt{x} - 1} + 2',
          why: 'Thêm $-1$ và $+1$ để hạng tử đầu giống hệt mẫu $\\sqrt{x} - 1$, giúp tích hai số hạng khử sạch biến $x$.',
        },
        {
          expr: '\\text{Vì } x > 1 \\Rightarrow \\sqrt{x} - 1 > 0. \\text{ Áp dụng AM-GM: } (\\sqrt{x} - 1) + \\frac{9}{\\sqrt{x} - 1} \\ge 2\\sqrt{9} = 6',
          why: 'Kiểm tra rõ hai số hạng đều dương rồi áp dụng BĐT AM-GM cho đúng điều kiện.',
          warn: 'Nếu thiếu dòng "Vì $x > 1 \\Rightarrow \\sqrt{x} - 1 > 0$", barem trừ $0{,}25$đ.',
        },
        {
          expr: 'P \\ge 6 + 2 = 8. \\text{ Dấu "=" xảy ra } \\Leftrightarrow (\\sqrt{x}-1)^2 = 9 \\Leftrightarrow \\sqrt{x} - 1 = 3 \\Leftrightarrow x = 16 \\; (\\text{thỏa } x > 1)',
          why: 'Giải điều kiện dấu "=" (nhớ lấy nghiệm dương $\\sqrt{x}-1 = 3$) và đối chiếu điều kiện $x > 1$.',
        },
      ],
      finalCheck:
        'Thử $x = 16$: $P = \\frac{16+8}{4-1} = \\frac{24}{3} = 8$. Thử $x = 4$: $P = \\frac{12}{1} = 12 > 8$. Thử $x = 25$: $P = \\frac{33}{4} = 8{,}25 > 8$.',
    },
    rubricTraps: [
      'Quên chứng minh hai số hạng dương trước khi áp dụng BĐT AM-GM (-0,25đ).',
      'Không kiểm tra dấu "=" có tồn tại trong tập ĐKXĐ hay không.',
      'Giải $(\\sqrt{x} - 1)^2 = 9$ lấy nhầm $\\sqrt{x} - 1 = -3$ dù đã có $\\sqrt{x} - 1 > 0$.',
    ],
    examScaling: {
      soHaNoi:
        'Thường xuất hiện ở Câu II.3 mức 9+ ($0{,}5$đ): nắm vững 2 bài tủ là thêm bớt mẫu cho AM-GM và ép hằng đẳng thức là ăn trọn.',
      chuyenKhtn:
        'Kết hợp với điểm rơi lệch biên và tham số $m$ trong phương trình vô tỉ đặt ẩn phụ $t = \\sqrt{x}$ ở Vòng 1.',
    },
    practiceHints: [
      {
        problem:
          'Với $x \\ge 4$, tìm giá trị nhỏ nhất của $Q = \\sqrt{x} + \\frac{1}{\\sqrt{x}}$.',
        hint1: 'Đặt $t = \\sqrt{x} \\ge 2$, dự đoán dấu "=" rơi tại biên $t = 2$.',
        hint2: 'Tách $t = \\frac{t}{4} + \\frac{3t}{4}$ sao cho tại $t = 2$ thì $\\frac{t}{4} = \\frac{1}{t} = \\frac{1}{2}$.',
        solution:
          'Đặt $t = \\sqrt{x} \\ge 2$. Ta viết $Q = \\left(\\frac{t}{4} + \\frac{1}{t}\\right) + \\frac{3}{4}t \\ge 2\\sqrt{\\frac{t}{4}\\cdot\\frac{1}{t}} + \\frac{3}{4}\\cdot 2 = 1 + \\frac{3}{2} = \\frac{5}{2}$. Dấu "=" khi $t = 2 \\Leftrightarrow x = 4$. Vậy $\\min Q = \\frac{5}{2}$ tại $x = 4$.',
        level: 'Cận Chuyên',
      },
    ],
    linkedLab: {
      labId: 'inequality',
      presetId: 'diem-roi-bay',
      label: 'Thử bẫy điểm rơi a ≥ 2 trong Lab BĐT',
    },
  },

  'so-7': {
    topicId: 'so-7',
    targetTrack: 'so_hn',
    intuition15s:
      'Mọi bài toán chuyển động hay làm chung – làm riêng đều quay quanh đúng một tam giác ba đại lượng: Tổng việc = Tốc độ × Thời gian. Chuyển động thì $S = v \\cdot t$; làm chung thì coi cả công việc là $1$ đơn vị, một giờ làm được $\\frac{1}{x}$ công việc, rồi cộng tốc độ của hai đội lại!',
    whyFormulaWorks:
      'Trong cùng một khoảng thời gian, nếu đội 1 làm được $\\frac{1}{x}$ công việc mỗi ngày và đội 2 làm được $\\frac{1}{y}$ công việc mỗi ngày thì khi làm chung không cản trở nhau, tổng phần việc hoàn thành mỗi ngày bằng đúng tổng hai năng suất: $\\frac{1}{x} + \\frac{1}{y}$.',
    triggers: [
      'Đề cho hai xe đi trên cùng quãng đường $S$, chênh lệch vận tốc và đến sớm/muộn hơn $k$ phút → lập phương trình theo hiệu thời gian $\\frac{S}{v_1} - \\frac{S}{v_2} = \\Delta t$.',
      'Đề cho ca nô xuôi dòng và ngược dòng → nhớ $v_{\\text{xuôi}} = v_{\\text{thực}} + v_{\\text{nước}}$ và $v_{\\text{ngược}} = v_{\\text{thực}} - v_{\\text{nước}}$.',
      'Đề cho "hai vòi cùng chảy đầy bể trong $a$ giờ, nếu vòi 1 chảy $m$ giờ rồi vòi 2 chảy $n$ giờ được $p$ bể" → đặt $x, y$ là thời gian chảy riêng, lập hệ tuyến tính theo $\\frac{1}{x}, \\frac{1}{y}$.',
    ],
    preconditions: [
      'Đổi TẤT CẢ thời gian về cùng một đơn vị giờ (ví dụ $20$ phút $= \\frac{1}{3}$ giờ, $1$ giờ $15$ phút $= \\frac{5}{4}$ giờ) ngay dòng đầu tiên.',
      'Đặt điều kiện chặt cho ẩn: vận tốc ngược dòng phải có $v > v_{\\text{nước}}$; thời gian làm riêng phải lớn hơn thời gian làm chung ($x > a, y > a$).',
      'Luôn ghi đầy đủ đơn vị của ẩn khi gọi ẩn và khi kết luận.',
    ],
    falseTriggers: [
      {
        cue: 'Cộng hai thời gian làm riêng rồi chia đôi khi làm chung (ví dụ đội 1 mất 4h, đội 2 mất 6h → làm chung mất 5h)',
        whyTrap: 'Càng nhiều người làm thì thời gian làm chung phải NHỎ HƠN cả người nhanh nhất ($< 4$h)!',
        doInstead: 'Chỉ cộng NĂNG SUẤT ($\\frac{1}{4} + \\frac{1}{6} = \\frac{5}{12}$ việc/giờ) rồi lấy nghịch đảo $\\frac{12}{5} = 2{,}4$ giờ.',
      },
      {
        cue: 'Nhầm $1$ giờ $30$ phút là $1{,}3$ giờ hoặc $24$ phút là $0{,}24$ giờ',
        whyTrap: 'Một giờ có $60$ phút chứ không phải $100$ phút!',
        doInstead: 'Luôn lấy số phút chia cho $60$ và để phân số tối giản ($24$ phút $= \\frac{24}{60} = \\frac{2}{5}$ giờ).',
      },
    ],
    keyLemmas: [
      't = \\frac{S}{v}, \\quad v_{\\text{xuôi}} = v_{\\text{riêng}} + v_{\\text{dòng}}, \\quad v_{\\text{ngược}} = v_{\\text{riêng}} - v_{\\text{dòng}}',
      '\\frac{1}{x} + \\frac{1}{y} = \\frac{1}{T_{\\text{chung}}} \\quad (x > T_{\\text{chung}},\\; y > T_{\\text{chung}})',
    ],
    workedExample: {
      title: 'Câu III.1 Sở HN: Chuyển động có tăng vận tốc & đổi phút sang giờ',
      problem:
        'Một ô tô đi từ A đến B dài $120\\text{ km}$. Khi đi từ B về A, ô tô tăng vận tốc thêm $10\\text{ km/h}$ nên thời gian về ít hơn thời gian đi là $24$ phút. Tính vận tốc lúc đi của ô tô.',
      steps: [
        {
          expr: '\\text{Đổi } 24\\text{ phút} = \\frac{24}{60} = \\frac{2}{5}\\text{ giờ}. \\text{ Gọi vận tốc lúc đi là } x\\text{ (km/h), } x > 0',
          why: 'Đổi đơn vị về giờ trước khi viết phương trình và đặt điều kiện dương kèm đơn vị cho ẩn.',
        },
        {
          expr: 't_{\\text{đi}} = \\frac{120}{x}, \\quad t_{\\text{về}} = \\frac{120}{x + 10} \\Rightarrow \\frac{120}{x} - \\frac{120}{x + 10} = \\frac{2}{5}',
          why: 'Lúc đi chậm hơn nên thời gian đi lớn hơn thời gian về; lấy thời gian lớn trừ thời gian nhỏ bằng $\\frac{2}{5}$ giờ.',
          warn: 'Lấy $t_{\\text{về}} - t_{\\text{đi}} = \\frac{2}{5}$ sẽ ra phương trình sai dấu hoàn toàn.',
        },
        {
          expr: '60\\left(\\frac{1}{x} - \\frac{1}{x+10}\\right) = \\frac{1}{5} \\Leftrightarrow \\frac{600}{x(x+10)} = \\frac{1}{5} \\Leftrightarrow x^2 + 10x - 3000 = 0',
          why: 'Chia cả hai vế cho $2$ trước khi quy đồng để số nhỏ gọn, tránh nhầm khi tính $\\Delta$.',
        },
        {
          expr: '\\Delta\' = 5^2 - 1\\cdot(-3000) = 3025 = 55^2 \\Rightarrow x_1 = -5 + 55 = 50\\text{ (TM)},\\; x_2 = -60\\text{ (Loại)}',
          why: 'Giải nghiệm và đối chiếu điều kiện $x > 0$ để loại nghiệm âm, rồi kết luận kèm đơn vị.',
        },
      ],
      finalCheck:
        'Thử lại vào đề: Lúc đi $50\\text{ km/h}$ mất $120/50 = 2{,}4$h; lúc về $60\\text{ km/h}$ mất $120/60 = 2$h; chênh nhau $0{,}4$h $= 24$ phút (khớp tuyệt đối).',
    },
    rubricTraps: [
      'Thiếu đơn vị hoặc thiếu điều kiện của ẩn khi gọi ẩn ($x > 0$ hoặc $x > v_{\\text{nước}}$) (-0,25đ).',
      'Quên đối chiếu từng nghiệm với điều kiện trước khi kết luận (-0,25đ).',
      'Không đổi phút sang giờ đúng chuẩn chia $60$.',
    ],
    examScaling: {
      soHaNoi:
        'Câu III.1 ($1{,}5$đ) rất hay ra chuyển động hoặc năng suất: luôn kẻ bảng nháp $3 \\times 3$ (Quãng đường / Vận tốc / Thời gian) trong 30 giây trước khi trình bày.',
      chuyenKhtn:
        'Xuất hiện ở dạng thực tế nâng cao có nhiều chặng nghỉ giữa đường hoặc đổi vận tốc giữa chừng.',
    },
    practiceHints: [
      {
        problem:
          'Hai vòi nước cùng chảy vào bể cạn thì sau $6$ giờ đầy bể. Nếu vòi 1 chảy $2$ giờ rồi khóa lại, mở vòi 2 chảy tiếp $3$ giờ thì được $\\frac{2}{5}$ bể. Hỏi mỗi vòi chảy riêng bao lâu đầy bể?',
        hint1: 'Gọi $x, y$ (giờ, $x > 6, y > 6$) là thời gian chảy riêng của vòi 1 và vòi 2.',
        hint2: 'Đặt $u = \\frac{1}{x}, v = \\frac{1}{y}$ để giải hệ $\\begin{cases} u + v = \\frac{1}{6} \\\\ 2u + 3v = \\frac{2}{5} \\end{cases}$.',
        solution:
          'Nhân PT(1) với $2$ rồi trừ vào PT(2): $v = \\frac{2}{5} - \\frac{2}{6} = \\frac{1}{15} \\Rightarrow y = 15$ giờ. Suy ra $u = \\frac{1}{6} - \\frac{1}{15} = \\frac{1}{10} \\Rightarrow x = 10$ giờ (đều thỏa mãn $> 6$).',
        level: 'Sở HN',
      },
    ],
  },

  'so-8': {
    topicId: 'so-8',
    targetTrack: 'so_hn',
    intuition15s:
      'Giảm giá $20\\%$ rồi giảm tiếp $10\\%$ KHÔNG PHẢI là giảm $30\\%$! Nếu chiếc áo giá $100$ nghìn, giảm $20\\%$ còn $80$ nghìn; giảm tiếp $10\\%$ trên $80$ nghìn chỉ bớt thêm $8$ nghìn nữa nên còn $72$ nghìn ($= 100 \\cdot 0{,}8 \\cdot 0{,}9$). Còn tiền điện bậc thang thì cứ "cắt khúc": $50$ số đầu tính giá bậc 1, số dư mới nhảy lên bậc 2.',
    whyFormulaWorks:
      'Mỗi lần tăng $r\\%$ tương đương nhân với hệ số $(1 + \\frac{r}{100})$, mỗi lần giảm $r\\%$ tương đương nhân với $(1 - \\frac{r}{100})$. Khi chồng nhiều đợt giảm/lãi kép, ta NHÂN liên tiếp các hệ số đó với nhau chứ không cộng phần trăm.',
    triggers: [
      'Đề nói "giảm giá lần 1 là $a\\%$, khách có thẻ VIP được giảm thêm $b\\%$ trên giá đã giảm" → nhân $P \\cdot (1 - a\\%)(1 - b\\%)$.',
      'Đề nói "gửi tiết kiệm kỳ hạn 1 năm, lãi nhập gốc sau 2 năm" → $T_2 = A(1 + r)^2$.',
      'Đề cho bảng giá điện/nước bậc thang và tổng tiền (có thể kèm $8\\%$ hoặc $10\\%$ VAT) → chia tiền gốc trước thuế trước, rồi xác định số điện rơi vào bậc mấy bằng cách tính trần tiền của từng bậc.',
    ],
    preconditions: [
      'Đọc kỹ xem tổng tiền hóa đơn ĐÃ BAO GỒM thuế VAT ($8\\%$ hay $10\\%$) hay CHƯA.',
      'Kiểm tra số lượng $x$ thuộc đúng khoảng bậc thang đã giả sử (ví dụ giả sử $100 < x \\le 200$ thì nghiệm $x$ tìm ra phải rơi đúng vào $(100; 200]$).',
    ],
    falseTriggers: [
      {
        cue: 'Tính tiền điện khi dùng $120\\text{ kWh}$ bằng cách nhân tất cả $120$ với đơn giá bậc 3',
        whyTrap: 'Tiền điện bậc thang tính lũy tiến từng khúc, không áp giá bậc cao nhất cho toàn bộ lượng điện!',
        doInstead: 'Tách $120 = 50\\text{ (bậc 1)} + 50\\text{ (bậc 2)} + 20\\text{ (bậc 3)}$ rồi cộng tiền từng khúc.',
      },
      {
        cue: 'Gặp "tổng hóa đơn đã gồm $10\\%$ VAT là $550\\,000$đ" rồi lấy $550\\,000 \\times 0{,}9$ để ra tiền trước thuế',
        whyTrap: 'Tiền trước thuế $T$ nhân $1{,}1$ mới ra $550\\,000$, nên $T = 550\\,000 : 1{,}1 = 500\\,000$đ, KHÔNG phải $495\\,000$đ!',
        doInstead: 'Luôn chia cho $(1 + \\text{VAT})$: $T_{\\text{trước thuế}} = \\frac{T_{\\text{sau thuế}}}{1 + \\text{VAT}}$.',
      },
    ],
    keyLemmas: [
      '\\text{Giảm chồng tầng } a\\% \\text{ rồi } b\\%: \\quad P_{\\text{cuối}} = P_0\\left(1 - \\frac{a}{100}\\right)\\left(1 - \\frac{b}{100}\\right)',
      '\\text{Lãi kép } n \\text{ kỳ: } T_n = A(1 + r)^n \\quad | \\quad T_{\\text{trước VAT}} = \\frac{T_{\\text{sau VAT}}}{1 + \\text{VAT}}',
    ],
    workedExample: {
      title: 'Câu III Sở HN: Giảm giá chồng tầng + Tìm giá niêm yết hai mặt hàng',
      problem:
        'Tổng giá niêm yết của một chiếc bàn học và một chiếc đèn là $1\\,500\\,000$ đồng. Trong đợt khuyến mãi, bàn được giảm $20\\%$, đèn giảm $10\\%$, và vì là khách hàng thân thiết nên tổng hóa đơn sau giảm lại được giảm thêm $5\\%$ nữa, số tiền phải trả là $1\\,197\\,000$ đồng. Tìm giá niêm yết mỗi món.',
      steps: [
        {
          expr: 'T_{\\text{trước giảm VIP}} = \\frac{1\\,197\\,000}{1 - 5\\%} = \\frac{1\\,197\\,000}{0{,}95} = 1\\,260\\,000\\text{ (đồng)}',
          why: 'Gỡ lớp giảm giá $5\\%$ ngoài cùng trước bằng phép chia cho $0{,}95$ để đưa về tổng tiền của hai món sau đợt giảm 1.',
          warn: 'Không nhân $1\\,197\\,000$ với $1{,}05$ — đó là sai lầm ngược phần trăm phổ biến nhất!',
        },
        {
          expr: '\\text{Gọi giá niêm yết của bàn là } x,\\text{ đèn là } y\\text{ (nghìn đồng; } 0 < x, y < 1500)',
          why: 'Đổi sang đơn vị nghìn đồng cho hệ phương trình gọn nhẹ, tránh nhầm số $0$.',
        },
        {
          expr: '\\begin{cases} x + y = 1500 \\\\ 0{,}8x + 0{,}9y = 1260 \\end{cases}',
          why: 'Bàn giảm $20\\%$ còn $80\\% = 0{,}8x$; đèn giảm $10\\%$ còn $90\\% = 0{,}9y$; tổng hai món đúng bằng $1260$ nghìn đồng.',
        },
        {
          expr: '0{,}8x + 0{,}9(1500 - x) = 1260 \\Leftrightarrow -0{,}1x = -90 \\Leftrightarrow x = 900\\text{ (TM)} \\Rightarrow y = 600\\text{ (TM)}',
          why: 'Thế $y = 1500 - x$ vào phương trình hai, giải ra $x = 900$ nghìn đồng ($900\\,000$đ) và $y = 600$ nghìn đồng ($600\\,000$đ).',
        },
      ],
      finalCheck:
        'Thử ngược: Bàn còn $900 \\cdot 0{,}8 = 720$; đèn còn $600 \\cdot 0{,}9 = 540$; tổng $1260$; giảm thêm $5\\%$ còn $1260 \\cdot 0{,}95 = 1197$ nghìn đồng (chuẩn xác!).',
    },
    rubricTraps: [
      'Cộng dồn hai lần giảm giá thành $20\\% + 5\\% = 25\\%$ thay vì nhân $0{,}8 \\cdot 0{,}95 = 0{,}76$.',
      'Quên đổi lại từ "nghìn đồng" sang "đồng" ở câu kết luận.',
      'Trong bài điện bậc thang, không kiểm tra trần tiền từng bậc nên lập phương trình ở sai bậc.',
    ],
    examScaling: {
      soHaNoi:
        'Dạng thực tế kinh tế (giảm giá, thuế VAT, tiền điện, lãi suất) xuất hiện đều đặn ở Câu III.1 ($1{,}5$đ) theo chuẩn GDPT 2018.',
      chuyenKhtn:
        'Ít hỏi trực tiếp ở Vòng 2, nhưng mô hình lãi kép và hệ tuyến tính xuất hiện trong các bài toán ứng dụng liên môn.',
    },
    practiceHints: [
      {
        problem:
          'Một người gửi $100$ triệu đồng kỳ hạn $1$ năm, lãi suất $r\\%$/năm (lãi nhập gốc). Sau $2$ năm nhận cả gốc lẫn lãi là $112{,}36$ triệu đồng. Tìm $r$.',
        hint1: 'Lập phương trình lãi kép $100(1 + \\frac{r}{100})^2 = 112{,}36$.',
        hint2: 'Chia hai vế cho $100$ rồi lấy căn bậc hai số dương (vì $r > 0$).',
        solution:
          'Ta có $(1 + \\frac{r}{100})^2 = 1{,}1236 = 1{,}06^2$. Vì $r > 0$ nên $1 + \\frac{r}{100} = 1{,}06 \\Rightarrow \\frac{r}{100} = 0{,}06 \\Rightarrow r = 6\\%$.',
        level: 'Sở HN',
      },
    ],
  },

  'so-9': {
    topicId: 'so-9',
    targetTrack: 'both',
    intuition15s:
      'Pha trộn dung dịch chỉ giữ đúng một quy tắc bảo toàn cực dễ nhớ: đổ $100\\text{g}$ nước muối $10\\%$ ($10\\text{g}$ muối) vào $200\\text{g}$ nước muối $25\\%$ ($50\\text{g}$ muối) thì thu được đúng $300\\text{g}$ dung dịch chứa $60\\text{g}$ muối! Còn mảnh vườn có lối đi rộng $x$ chạy quanh thì chỉ cần trượt gọn phần trồng rau lại thành một hình chữ nhật duy nhất.',
    whyFormulaWorks:
      'Khi pha hai dung dịch không phản ứng hóa học với nhau, cả khối lượng dung dịch ($m_{\\text{dd}} = m_1 + m_2$) lẫn khối lượng chất tan nguyên chất ($m_{\\text{ct}} = C_1 m_1 + C_2 m_2$) đều được bảo toàn tuyệt đối. Tương tự, với mảnh vườn hình chữ nhật kích thước $a \\times b$ làm lối đi bề rộng $x$ xung quanh, diện tích phần trồng cây luôn bằng $(a - 2x)(b - 2x)$.',
    triggers: [
      'Đề cho hai dung dịch nồng độ $C_1\\%$ và $C_2\\%$ pha ra dung dịch mới nồng độ $C\\%$ → viết hệ bảo toàn tổng khối lượng và bảo toàn chất tan.',
      'Đề cho mảnh vườn $a \\times b$ làm lối đi rộng $x$ xung quanh (hoặc hình chữ thập ở giữa) → trừ đúng $2x$ (nếu chạy quanh viền) hoặc trừ đúng $x$ (nếu chỉ có 1 lối đi dọc & 1 lối đi ngang).',
      'Đề cho hợp kim chứa đồng/kẽm với tỉ lệ phần trăm → dùng hệt công thức dung dịch.',
    ],
    preconditions: [
      'Với mảnh vườn có lối đi chạy quanh 4 cạnh: điều kiện chặt là $0 < 2x < \\min(a, b)$ để chiều rộng phần trồng cây vẫn dương.',
      'Phân biệt thật rõ: lối đi chạy quanh viền trừ $2x$ mỗi chiều; còn lối đi chữ thập (1 dọc, 1 ngang) chỉ trừ $x$ mỗi chiều!',
    ],
    falseTriggers: [
      {
        cue: 'Cộng trung bình cộng hai nồng độ $\\frac{C_1 + C_2}{2}$ khi khối lượng hai dung dịch khác nhau',
        whyTrap: 'Nồng độ mới chỉ là trung bình cộng nếu $m_1 = m_2$; nếu $m_1 \\ne m_2$ thì nồng độ nghiêng về phía dung dịch nhiều hơn.',
        doInstead: 'Luôn lập phương trình bảo toàn khối lượng chất tan: $C_1 m_1 + C_2 m_2 = C(m_1 + m_2)$.',
      },
      {
        cue: 'Trừ $x$ thay vì $2x$ khi lối đi bao quanh cả 4 phía mảnh vườn',
        whyTrap: 'Lối đi nằm ở CẢ hai đầu trái–phải và trên–dưới nên mỗi cạnh bị bớt đi $2x$.',
        doInstead: 'Vẽ phác hình chữ nhật trong 5 giây và đánh dấu $x$ ở cả 4 biên trước khi viết phương trình.',
      },
    ],
    keyLemmas: [
      'm_{\\text{chất tan}} = C\\% \\cdot m_{\\text{dung dịch}}, \\quad C_1 m_1 + C_2 m_2 = C(m_1 + m_2)',
      '\\text{Lối đi quanh 4 cạnh: } S_{\\text{trồng}} = (a - 2x)(b - 2x) \\quad (0 < 2x < \\min(a, b))',
      '\\text{Lối đi hình chữ thập: } S_{\\text{trồng}} = (a - x)(b - x) \\quad (0 < x < \\min(a, b))',
    ],
    workedExample: {
      title: 'Pha chế dung dịch nước muối chuẩn Câu III Sở HN',
      problem:
        'Cần trộn bao nhiêu gam dung dịch muối $10\\%$ với bao nhiêu gam dung dịch muối $25\\%$ để thu được $300\\text{g}$ dung dịch muối $15\\%$?',
      steps: [
        {
          expr: '\\text{Gọi khối lượng dung dịch } 10\\% \\text{ và } 25\\% \\text{ lần lượt là } x, y\\text{ (gam; } 0 < x, y < 300)',
          why: 'Đặt ẩn trực tiếp theo câu hỏi của đề kèm điều kiện dương và nhỏ hơn tổng $300\\text{g}$.',
        },
        {
          expr: 'x + y = 300',
          why: 'Bảo toàn tổng khối lượng dung dịch trước và sau khi pha trộn.',
        },
        {
          expr: '0{,}1x + 0{,}25y = 0{,}15 \\cdot 300 = 45',
          why: 'Bảo toàn tổng khối lượng muối nguyên chất có trong $300\\text{g}$ dung dịch $15\\%$.',
          warn: 'Quên nhân $0{,}15$ với $300$ (ghi nhầm vế phải bằng $15$) là lỗi hay gặp nhất.',
        },
        {
          expr: '0{,}1(300 - y) + 0{,}25y = 45 \\Leftrightarrow 0{,}15y = 15 \\Leftrightarrow y = 100\\text{ (TM)} \\Rightarrow x = 200\\text{ (TM)}',
          why: 'Rút $x = 300 - y$ thế vào phương trình muối, tìm được $200\\text{g}$ loại $10\\%$ và $100\\text{g}$ loại $25\\%$.',
        },
      ],
      finalCheck:
        'Kiểm tra lượng muối: $200 \\cdot 10\\% + 100 \\cdot 25\\% = 20 + 25 = 45\\text{g}$. Nồng độ sau trộn: $45 / 300 = 15\\%$ (khớp hoàn toàn).',
    },
    rubricTraps: [
      'Không kiểm tra điều kiện $2x < \\min(a, b)$ khiến nhận cả nghiệm $x$ lớn hơn chiều rộng mảnh vườn!',
      'Nhầm lẫn giữa nồng độ phần trăm ($15\\% = 0{,}15$) với khối lượng chất tan ($15\\text{g}$).',
      'Quên cộng khối lượng nước nguyên chất (nồng độ $0\\%$) vào mẫu khi đề yêu cầu pha loãng bằng nước cất.',
    ],
    examScaling: {
      soHaNoi:
        'Mô hình lối đi mảnh vườn và pha dung dịch rất dễ lập phương trình bậc hai/hệ bậc nhất, giữ chắc $1{,}5$đ Câu III.1.',
      chuyenKhtn:
        'Mở rộng sang bài toán rót qua lại nhiều bình hoặc hệ phương trình đối xứng/đồng bậc trong Vòng 1.',
    },
    practiceHints: [
      {
        problem:
          'Một mảnh vườn hình chữ nhật kích thước $20\\text{m} \\times 14\\text{m}$. Người ta làm một lối đi xung quanh vườn có bề rộng $x\\text{ (m)}$ không đổi. Biết diện tích phần đất trồng cây còn lại là $160\\text{ m}^2$. Tính $x$.',
        hint1: 'Vì lối đi bao quanh cả 4 phía nên hai kích thước phần đất trồng còn lại là $20 - 2x$ và $14 - 2x$ (điều kiện $0 < x < 7$).',
        hint2: 'Giải phương trình $(20 - 2x)(14 - 2x) = 160$, chia cả hai vế cho $4$ trước khi khai triển để số gọn.',
        solution:
          'Chia hai vế cho $4$: $(10 - x)(7 - x) = 40 \\Leftrightarrow x^2 - 17x + 30 = 0 \\Leftrightarrow (x - 2)(x - 15) = 0$. Vì $0 < x < 7$ nên nhận $x = 2\\text{ m}$ (loại $x = 15$).',
        level: 'Sở HN',
      },
    ],
  },

  'so-20': {
    topicId: 'so-20',
    targetTrack: 'so_hn',
    intuition15s:
      'Các bài toán 2 năm vượt mức %, xếp hàng ghế hay đuổi kịp trông dài dòng nhưng thực chất chỉ có một lõi cực gọn: năm sau vượt $15\\%$ tức là nhân $1{,}15$ (hoặc chỉ tính riêng phần VƯỢT $0{,}15x$ cộng lại cho nhẹ máy!); còn xếp ghế thì Tổng ghế = Số dãy × Số ghế mỗi dãy.',
    whyFormulaWorks:
      'Nếu tổng năm đầu là $x + y = S$ và năm sau tổ 1 vượt $a\\%$, tổ 2 vượt $b\\%$ làm tổng tăng thêm $\\Delta S$ thì phương trình phần chênh lệch $a\\% x + b\\% y = \\Delta S$ hoàn toàn tương đương với phương trình tổng mới $(1+a\\%)x + (1+b\\%)y = S + \\Delta S$, nhưng số liệu nhỏ hơn rất nhiều lần nên khó tính nhầm.',
    triggers: [
      'Đề cho "kế hoạch giao $S$ sản phẩm, thực tế tổ 1 vượt $12\\%$, tổ 2 vượt $15\\%$ nên cả hai tổ làm thêm được $\\Delta S$" → viết ngay hệ $x + y = S$ và $0{,}12x + 0{,}15y = \\Delta S$.',
      'Đề cho "phòng họp có $N$ ghế chia đều các dãy; nếu bớt $a$ dãy và thêm $b$ ghế mỗi dãy thì tổng tăng/giảm $c$ ghế" → lập tích $(x - a)(y + b) = xy + c$ để khử $xy$ ngay lập tức!',
      'Đề cho xe B xuất phát sau xe A một khoảng $t_0$ rồi đuổi kịp nhau → khi gặp nhau hai xe đi CÙNG quãng đường $S_A = S_B$.',
    ],
    preconditions: [
      'Với bài toán sản phẩm, số dãy ghế, số học sinh: điều kiện bắt buộc phải có $x, y \\in \\mathbb{N}^*$ và chặn trên hợp lý (ví dụ số dãy lớn hơn số dãy bớt đi).',
      'Đọc cực kỹ câu hỏi cuối cùng: đề hỏi sản lượng THEO KẾ HOẠCH ($x, y$) hay THỰC TẾ ($1{,}12x, 1{,}15y$)!',
    ],
    falseTriggers: [
      {
        cue: 'Tính xong $x, y$ theo kế hoạch rồi kết luận luôn khi đề hỏi số sản phẩm THỰC TẾ năm nay',
        whyTrap: 'Mất oan $0{,}25$đ dù giải đúng toàn bộ hệ phương trình.',
        doInstead: 'Gạch chân ngay từ khóa "theo kế hoạch" hay "thực tế" trong câu hỏi trước khi đặt bút.',
      },
      {
        cue: 'Nhầm lẫn giữa "tăng thêm $10\\%$" ($+0{,}1x$) và "giảm đi $10\\%$" ($-0{,}1x$) trong phương trình chênh lệch',
        whyTrap: 'Nếu tổ 2 hụt $10\\%$ mà vẫn viết $+0{,}1y$ thì sai dấu hoàn toàn.',
        doInstead: 'Quy ước rõ: vượt mức mang dấu $+$, hụt mức mang dấu $-$.',
      },
    ],
    keyLemmas: [
      '\\text{Hệ chênh lệch: } \\begin{cases} x + y = S \\\\ \\frac{a}{100}x \\pm \\frac{b}{100}y = \\Delta S \\end{cases}',
      '\\text{Hàng ghế: } (x - a)(y + b) = xy + c \\Leftrightarrow bx - ay = c + ab',
    ],
    workedExample: {
      title: 'Bài toán 2 năm vượt/hụt phần trăm chuẩn Sở HN GDPT 2018',
      problem:
        'Theo kế hoạch hai tổ sản xuất tổng cộng $600$ sản phẩm. Do cải tiến kỹ thuật, tổ I vượt mức $18\\%$, tổ II vượt mức $21\\%$ nên cả hai tổ đã sản xuất được $720$ sản phẩm. Tính số sản phẩm mỗi tổ làm được theo kế hoạch.',
      steps: [
        {
          expr: '\\text{Gọi số sản phẩm theo kế hoạch của tổ I, II là } x, y \\; (x, y \\in \\mathbb{N}^*,\\; x, y < 600)',
          why: 'Sản phẩm là số nguyên dương nên phải ghi rõ $x, y \\in \\mathbb{N}^*$ để đủ điểm điều kiện.',
        },
        {
          expr: 'x + y = 600',
          why: 'Tổng sản phẩm theo kế hoạch của hai tổ bằng $600$.',
        },
        {
          expr: '0{,}18x + 0{,}21y = 720 - 600 = 120',
          why: 'Tổng phần sản phẩm làm vượt mức của hai tổ bằng đúng $720 - 600 = 120$ sản phẩm (gọn hơn nhiều so với $1{,}18x + 1{,}21y = 720$).',
        },
        {
          expr: '18x + 21(600 - x) = 12000 \\Leftrightarrow -3x = -600 \\Leftrightarrow x = 200\\text{ (TM)} \\Rightarrow y = 400\\text{ (TM)}',
          why: 'Nhân $100$ hai vế khử số thập phân rồi thế $y = 600 - x$ để giải gọn ra $x = 200, y = 400$.',
        },
      ],
      finalCheck:
        'Kiểm tra thực tế: Tổ I làm $200 \\cdot 1{,}18 = 236$; tổ II làm $400 \\cdot 1{,}21 = 484$; tổng $236 + 484 = 720$ sản phẩm (chuẩn xác!).',
    },
    rubricTraps: [
      'Thiếu điều kiện $x, y \\in \\mathbb{N}^*$ cho số sản phẩm, số dãy ghế, số xe (-0,25đ).',
      'Trả lời nhầm giá trị kế hoạch thay vì giá trị thực tế mà đề bài yêu cầu.',
      'Trong bài xếp ghế, quên loại nghiệm âm hoặc nghiệm không nguyên.',
    ],
    examScaling: {
      soHaNoi:
        'Các biến thể 2 năm %, hàng ghế, đuổi kịp là dạng nâng cấp vừa sức ở Câu III.1 GDPT 2018 — dùng phương trình phần chênh lệch giúp rút ngắn thời gian còn 5 phút.',
      chuyenKhtn:
        'Tư duy viết phương trình chênh lệch và khử tích $xy$ rất hữu ích cho hệ PT thực tế hoặc bài toán số học ứng dụng.',
    },
    practiceHints: [
      {
        problem:
          'Một phòng họp có $360$ ghế xếp thành các dãy đều nhau. Nếu thêm $1$ dãy và bớt mỗi dãy $4$ ghế thì số ghế vẫn là $360$. Tính số dãy ghế ban đầu.',
        hint1: 'Gọi số dãy ban đầu là $x \\in \\mathbb{N}^*$, số ghế mỗi dãy là $\\frac{360}{x}$.',
        hint2: 'Lập phương trình $(x + 1)\\left(\\frac{360}{x} - 4\\right) = 360$, khai triển sẽ khử sạch $360$.',
        solution:
          'Khai triển: $360 - 4x + \\frac{360}{x} - 4 = 360 \\Leftrightarrow 4x^2 + 4x - 360 = 0 \\Leftrightarrow x^2 + x - 90 = 0 \\Leftrightarrow (x - 9)(x + 10) = 0$. Do $x \\in \\mathbb{N}^*$ nên $x = 9$ dãy ghế.',
        level: 'Sở HN',
      },
    ],
  },

  'so-10': {
    topicId: 'so-10',
    targetTrack: 'so_hn',
    intuition15s:
      'Định lý Vi-ét giống như "đường tắt xuyên núi": không cần giải ra hai nghiệm xấu xí có căn như $\\frac{3 \\pm \\sqrt{17}}{2}$, ta vẫn biết ngay tổng $S = x_1 + x_2 = -b/a$ và tích $P = x_1 x_2 = c/a$. Nếu đề cho biểu thức lệch vai như $x_1^2 + 3x_2$, chỉ cần hạ bậc $x_1^2$ bằng chính phương trình gốc là lập tức quay về đối xứng!',
    whyFormulaWorks:
      'Khi $ax^2 + bx + c = 0$ ($a \\ne 0$) có hai nghiệm $x_1, x_2$ (tức $\\Delta \\ge 0$), ta phân tích được $a(x - x_1)(x - x_2) = ax^2 - a(x_1+x_2)x + a x_1 x_2 = 0$. Đồng nhất hệ số hai vế cho ngay $x_1 + x_2 = -\\frac{b}{a}$ và $x_1 x_2 = \\frac{c}{a}$. Hơn nữa vì $x_1$ là nghiệm nên $a x_1^2 = -b x_1 - c$, cho phép hạ mọi lũy thừa bậc cao xuống bậc nhất.',
    triggers: [
      'Thấy biểu thức đối xứng $x_1^2 + x_2^2$, $x_1^3 + x_2^3$, $|x_1 - x_2|$, $\\frac{1}{x_1} + \\frac{1}{x_2}$ → biến đổi thẳng về $S$ và $P$.',
      'Thấy biểu thức KHÔNG đối xứng chứa $x_1^2$ và $x_2$ (ví dụ $x_1^2 + 5x_2 = 12$) → thay $x_1^2 = S x_1 - P$ (hoặc rút từ PT gốc) để hạ về bậc nhất theo $x_1, x_2$!',
      'Đề cho biểu thức chứa $\\sqrt{x_1}, \\sqrt{x_2}$ → phải thêm điều kiện hai nghiệm không âm ($S \\ge 0, P \\ge 0$) trước khi bình phương.',
    ],
    preconditions: [
      'LUÔN kiểm tra $a \\ne 0$ (nếu $a$ chứa tham số $m$) và giải điều kiện $\\Delta \\ge 0$ (hoặc $\\Delta > 0$ nếu đề ghi "phân biệt") TRƯỚC khi viết hệ thức Vi-ét!',
      'Nếu đề có mẫu $x_1, x_2$ phải kèm điều kiện $x_1 x_2 = P \\ne 0$.',
    ],
    falseTriggers: [
      {
        cue: 'Bấm máy giải $S, P$ tìm ra $m$ mà không đối chiếu lại điều kiện $\\Delta > 0$',
        whyTrap: 'Sẽ nhận nhầm giá trị $m$ làm phương trình vô nghiệm thực (hình thức $S, P$ vẫn có số nhưng chẳng có nghiệm $x_1, x_2$ nào tồn tại)!',
        doInstead: 'Đóng khung điều kiện $(*): \\Delta > 0$ ngay đầu bài và bắt buộc đối chiếu $m$ với $(*)$ ở dòng cuối.',
      },
      {
        cue: 'Thấy $|x_1 - x_2| = 4$ rồi thay $x_1 - x_2 = 4$ (bỏ mất giá trị tuyệt đối)',
        whyTrap: 'Không biết nghiệm nào là $x_1$, nghiệm nào là $x_2$; nên dùng bình phương $(x_1 - x_2)^2 = S^2 - 4P = 16$.',
        doInstead: 'Luôn dùng $(x_1 - x_2)^2 = (x_1 + x_2)^2 - 4x_1 x_2 = S^2 - 4P$.',
      },
    ],
    keyLemmas: [
      'S = x_1 + x_2 = -\\frac{b}{a}, \\quad P = x_1 x_2 = \\frac{c}{a} \\quad (a \\ne 0, \\Delta \\ge 0)',
      'x_1^2 + x_2^2 = S^2 - 2P, \\quad (x_1 - x_2)^2 = S^2 - 4P, \\quad x_1^3 + x_2^3 = S^3 - 3SP',
      '\\text{Hạ bậc: } ax_1^2 + bx_1 + c = 0 \\Rightarrow x_1^2 = -\\frac{b}{a}x_1 - \\frac{c}{a}',
    ],
    workedExample: {
      title: 'Kỹ thuật Hạ bậc biểu thức không đối xứng chuẩn Câu III.3 Sở HN',
      problem:
        'Cho phương trình $x^2 - 2mx + m - 1 = 0$. Tìm $m$ để phương trình có hai nghiệm phân biệt $x_1, x_2$ thỏa mãn $x_1^2 + 2mx_2 = 9$.',
      steps: [
        {
          expr: '\\Delta\' = (-m)^2 - (m - 1) = m^2 - m + 1 = \\left(m - \\frac{1}{2}\\right)^2 + \\frac{3}{4} > 0 \\quad \\forall m \\in \\mathbb{R}',
          why: 'Chứng minh $\\Delta\' > 0$ với mọi $m$ để khẳng định phương trình luôn có $2$ nghiệm phân biệt (mở khóa Vi-ét).',
        },
        {
          expr: '\\begin{cases} x_1 + x_2 = 2m \\\\ x_1 x_2 = m - 1 \\end{cases}',
          why: 'Áp dụng định lý Vi-ét ghi rõ tổng $S$ và tích $P$.',
        },
        {
          expr: '\\text{Vì } x_1 \\text{ là nghiệm của PT nên } x_1^2 - 2mx_1 + m - 1 = 0 \\Rightarrow x_1^2 = 2mx_1 - m + 1',
          why: 'Hạ bậc $x_1^2$ xuống bậc nhất theo $x_1$ để kết hợp với $2mx_2$ tạo thành tổng đối xứng $2m(x_1 + x_2)$.',
          warn: 'Đừng cố rút $x_1, x_2$ bằng công thức nghiệm có căn — sẽ biến bài toán thành cực kỳ rắc rối.',
        },
        {
          expr: '(2mx_1 - m + 1) + 2mx_2 = 9 \\Leftrightarrow 2m(x_1 + x_2) - m - 8 = 0 \\Leftrightarrow 4m^2 - m - 8 = 0',
          why: 'Thế $x_1 + x_2 = 2m$ vào để thu phương trình bậc hai chỉ còn ẩn $m$: $4m^2 - m - 8 = 0 \\Rightarrow m = \\frac{1 \\pm \\sqrt{129}}{8}$. Mọi giá trị đều thỏa mãn $\\Delta\' > 0$.',
        },
      ],
      finalCheck:
        'Kiểm tra cấu trúc: $x_1^2 + 2mx_2 = (2mx_1 - m + 1) + 2mx_2 = 2m(2m) - m + 1 = 4m^2 - m + 1 = 9 \\Leftrightarrow 4m^2 - m - 8 = 0$. Hai nghiệm $m = \\frac{1 \\pm \\sqrt{129}}{8}$ đều hợp lệ vì $\\Delta\' > 0\\; \\forall m$.',
    },
    rubricTraps: [
      'Quên xét $\\Delta > 0$ (hoặc $\\Delta \\ge 0$) trước khi áp dụng Vi-ét (-0,25đ).',
      'Sai dấu $S = -b/a$ (nhầm thành $b/a$) khi hệ số $b$ có sẵn dấu trừ như $-2(m-1)$.',
      'Nhầm lẫn khi hạ bậc: chuyển vế $x_1^2 - 2mx_1 + m - 1 = 0$ quên đổi dấu hạng tử tự do.',
    ],
    examScaling: {
      soHaNoi:
        'Câu III.3 ($0{,}75$đ) hầu như năm nào cũng xoay quanh Vi-ét đối xứng hoặc hạ bậc không đối xứng — làm sạch bước $\\Delta$ là ăn chắc điểm.',
      chuyenKhtn:
        'Mở rộng thành Vi-ét cho nghiệm nguyên, bất đẳng thức giữa $x_1, x_2$ hoặc kết hợp phương trình bậc ba.',
    },
    practiceHints: [
      {
        problem:
          'Cho $x^2 - 5x + 3 = 0$ có hai nghiệm $x_1, x_2$. Không giải phương trình, tính $A = x_1^2 + 5x_2 + 2x_1 x_2$.',
        hint1: 'Vì $x_1$ là nghiệm nên $x_1^2 = 5x_1 - 3$.',
        hint2: 'Thay vào $A$ sẽ gom được $5(x_1 + x_2) + 2x_1 x_2 - 3$.',
        solution:
          'Ta có $\\Delta = 25 - 12 = 13 > 0$, theo Vi-ét $x_1 + x_2 = 5, x_1 x_2 = 3$. Vì $x_1^2 = 5x_1 - 3$ nên $A = (5x_1 - 3) + 5x_2 + 2x_1 x_2 = 5(x_1 + x_2) + 2x_1 x_2 - 3 = 5\\cdot 5 + 2\\cdot 3 - 3 = 28$.',
        level: 'Sở HN',
      },
    ],
    linkedLab: {
      labId: 'parabola',
      presetId: 'bay-vo-nghiem',
      label: 'Xem bẫy Δ < 0 vẫn bấm Vi-ét trong Lab Parabol',
    },
  },

  'so-11': {
    topicId: 'so-11',
    targetTrack: 'so_hn',
    intuition15s:
      'Cho Parabol $(P): y = x^2$ và đường thẳng $(d): y = mx + n$ cắt nhau tại $A(x_1; y_1)$ và $B(x_2; y_2)$ cũng hệt như giải phương trình $x^2 - mx - n = 0$! Mỗi giao điểm trên hình ứng với một nghiệm $x$, còn diện tích $\\triangle OAB$ luôn tính cực nhanh bằng $\\frac{1}{2} OI \\cdot |x_1 - x_2|$ với $I(0; n)$ là giao điểm của $(d)$ với trục $Oy$.',
    whyFormulaWorks:
      'Điểm $M(x; y)$ vừa thuộc $(P): y = ax^2$ vừa thuộc $(d): y = mx + n$ khi và chỉ khi $ax^2 = mx + n \\Leftrightarrow ax^2 - mx - n = 0$. Khi $(d)$ cắt $Oy$ tại $I(0; n)$ và cắt $(P)$ tại $A, B$ nằm về hai phía trục $Oy$ ($x_1 < 0 < x_2$), ta tách $\\triangle OAB$ thành $\\triangle OIA$ và $\\triangle OIB$ cùng chung đáy $OI = |n|$ và tổng hai đường cao bằng $|x_1| + |x_2| = |x_1 - x_2|$.',
    triggers: [
      'Đề nói "$(d)$ cắt $(P)$ tại hai điểm phân biệt nằm về hai phía trục tung" → hai hoành độ trái dấu $x_1 x_2 < 0 \\Leftrightarrow ac < 0$ (không cần giải riêng $\\Delta > 0$ vì $ac < 0$ tự kéo theo $\\Delta > 0$!).',
      'Đề cho biểu thức dính tung độ $y_1, y_2$ → thay $y_1 = a x_1^2$ (hoặc $y_1 = mx_1 + n$ nếu muốn hạ bậc nhanh về bậc nhất!).',
      'Đề hỏi diện tích $\\triangle OAB$ hoặc khoảng cách $AB$ → dùng $S_{\\triangle OAB} = \\frac{1}{2}|n| \\cdot |x_1 - x_2|$ và $AB^2 = (x_2 - x_1)^2(1 + m^2)$.',
    ],
    preconditions: [
      'Luôn viết rõ câu "Xét phương trình hoành độ giao điểm của $(P)$ và $(d)$" trước khi biến đổi.',
      'Khi đề yêu cầu hai giao điểm nằm cùng phía trục tung bên phải ($0 < x_1 < x_2$) phải đủ 3 điều kiện: $\\Delta > 0$, $S > 0$, $P > 0$.',
      'Khi đề yêu cầu tính $S_{\\triangle OAB}$ phải kiểm tra $n \\ne 0$ (để $O, A, B$ không thẳng hàng).',
    ],
    falseTriggers: [
      {
        cue: 'Thấy $(d)$ cắt $(P)$ tại 2 điểm có hoành độ dương rồi chỉ đặt $P > 0, S > 0$ mà quên $\\Delta > 0$',
        whyTrap: 'Ví dụ $x^2 - 2x + 5 = 0$ có $S = 2 > 0, P = 5 > 0$ nhưng $\\Delta = -16 < 0$ vô nghiệm!',
        doInstead: 'Chỉ riêng điều kiện TRÁI DẤU ($P < 0$) mới tự kéo theo $\\Delta > 0$; còn CÙNG DƯƠNG hay CÙNG ÂM bắt buộc phải giải thêm $\\Delta > 0$.',
      },
      {
        cue: 'Thay $y_1 = x_1^2$ vào biểu thức $y_1 + y_2$ thì tốt, nhưng gặp $y_1 + 2x_2 = 5$ lại không nhớ thay $y_1 = mx_1 + n$',
        whyTrap: 'Thay $y_1 = x_1^2$ đẩy lên bậc hai khó gom, trong khi $y_1 = mx_1 + n$ giữ nguyên bậc nhất!',
        doInstead: 'Linh hoạt chọn $y_i = mx_i + n$ khi biểu thức đang là bậc nhất lệch vai.',
      },
    ],
    keyLemmas: [
      'ax^2 - mx - n = 0 \\quad (\\text{PT hoành độ giao điểm của } y=ax^2 \\text{ và } y=mx+n)',
      'S_{\\triangle OAB} = \\frac{1}{2}|n|\\cdot |x_1 - x_2| = \\frac{1}{2}|n|\\sqrt{S^2 - 4P}',
      'AB = \\sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2} = |x_1 - x_2|\\sqrt{1 + m^2}',
    ],
    workedExample: {
      title: 'Tương giao (P) & (d) tính diện tích △OAB chuẩn Sở HN',
      problem:
        'Cho $(P): y = x^2$ và $(d): y = 2x + m$. Tìm $m$ để $(d)$ cắt $(P)$ tại hai điểm phân biệt $A, B$ sao cho diện tích $\\triangle OAB$ bằng $6$.',
      steps: [
        {
          expr: 'x^2 - 2x - m = 0 \\quad (1)',
          why: 'Lập phương trình hoành độ giao điểm của $(P)$ và $(d)$.',
        },
        {
          expr: '\\Delta\' = 1 + m > 0 \\Leftrightarrow m > -1; \\quad \\text{để } O, A, B \\text{ lập thành tam giác cần } m \\ne 0',
          why: 'Tìm điều kiện có hai giao điểm phân biệt và loại $m = 0$ vì khi $m = 0$, đường thẳng $(d)$ đi qua gốc $O$ nên $S_{\\triangle OAB} = 0$.',
          warn: 'Quên điều kiện $m > -1$ có thể nhận nhầm nghiệm âm làm $(d)$ không cắt $(P)$.',
        },
        {
          expr: 'x_1 + x_2 = 2,\\; x_1 x_2 = -m \\Rightarrow |x_1 - x_2| = \\sqrt{(x_1+x_2)^2 - 4x_1 x_2} = \\sqrt{4 + 4m} = 2\\sqrt{m + 1}',
          why: 'Tính hiệu độ dài hai hoành độ $|x_1 - x_2|$ thông qua định lý Vi-ét.',
        },
        {
          expr: 'S_{\\triangle OAB} = \\frac{1}{2}|m|\\cdot 2\\sqrt{m+1} = 6 \\Leftrightarrow |m|\\sqrt{m+1} = 6 \\Leftrightarrow m^2(m+1) = 36 \\Leftrightarrow (m - 3)(m^2 + 4m + 12) = 0',
          why: 'Bình phương hai vế (đều không âm), nhẩm nghiệm đẹp $m = 3$ rồi chia đa thức thu $m^2 + 4m + 12 = (m+2)^2 + 8 > 0$. Vậy $m = 3$ (thỏa mãn $m > -1, m \\ne 0$).',
        },
      ],
      finalCheck:
        'Thử $m = 3$: $x^2 - 2x - 3 = 0 \\Rightarrow x_1 = -1, x_2 = 3$. Giao điểm $I(0; 3)$, $OI = 3$, $|x_1 - x_2| = 4 \\Rightarrow S_{\\triangle OAB} = \\frac{1}{2} \\cdot 3 \\cdot 4 = 6$ (chuẩn xác!).',
    },
    rubricTraps: [
      'Quên loại trường hợp đường thẳng đi qua gốc $O$ ($n = 0$) khi tính diện tích $\\triangle OAB$.',
      'Khi chứng minh công thức $S_{\\triangle OAB} = \\frac{1}{2}|n|\\cdot |x_1 - x_2|$ trong bài thi Sở HN, cần vẽ hình phác và kẻ hai đường cao $AH, BK \\perp Oy$ thay vì viết thẳng công thức không giải thích (-0,25đ).',
      'Bình phương hai vế mất dấu trị tuyệt đối $|m|$ mà quên đối chiếu điều kiện ban đầu.',
    ],
    examScaling: {
      soHaNoi:
        'Mô hình $(P)$ cắt $(d)$ tạo $\\triangle OAB$ hoặc điều kiện chứa $x_1, x_2, y_1, y_2$ rất hay xuất hiện ở Câu III.3 — hãy kiểm tra trực tiếp trên Lab Parabol để thuộc lòng hình dáng.',
      chuyenKhtn:
        'Phát triển thành tìm $m$ để $A, B$ đối xứng qua đường thẳng hoặc $OA \\perp OB$ ($x_1 x_2 + y_1 y_2 = 0$).',
    },
    practiceHints: [
      {
        problem:
          'Tìm $m$ để $(d): y = x + m$ cắt $(P): y = x^2$ tại hai điểm phân biệt $A, B$ sao cho $OA \\perp OB$ (với $A, B$ khác $O$).',
        hint1: 'Hai điểm $A(x_1; x_1^2), B(x_2; x_2^2)$ tạo $\\triangle OAB$ vuông tại $O$ khi $OA^2 + OB^2 = AB^2$.',
        hint2: 'Khai triển $OA^2 + OB^2 = AB^2$ theo định lý Pytago (chương trình lớp 9!) sẽ rút gọn cực đẹp thành $x_1 x_2 + x_1^2 x_2^2 = 0$.',
        solution:
          'PT hoành độ: $x^2 - x - m = 0$ có $\\Delta = 1 + 4m > 0 \\Leftrightarrow m > -\\frac{1}{4}$ và $m \\ne 0$ (để $A, B \\ne O$). Theo Pytago: $OA^2 + OB^2 = AB^2 \\Leftrightarrow (x_1^2 + y_1^2) + (x_2^2 + y_2^2) = (x_1 - x_2)^2 + (y_1 - y_2)^2 \\Leftrightarrow x_1 x_2 + y_1 y_2 = 0 \\Leftrightarrow x_1 x_2(1 + x_1 x_2) = 0$. Vì $m \\ne 0$ nên $x_1 x_2 = -m \\ne 0$, suy ra $1 - m = 0 \\Leftrightarrow m = 1$ (thỏa mãn).',
        level: 'Cận Chuyên',
      },
    ],
    linkedLab: {
      labId: 'parabola',
      presetId: 'de-so-hn',
      label: 'Kéo trực tiếp △OAB trong Lab Parabol',
    },
  },

  'so-18': {
    topicId: 'so-18',
    targetTrack: 'so_hn',
    intuition15s:
      'Muốn đo chiều cao một tòa nhà mà không leo lên mái, ta chỉ cần đứng cách chân tòa nhà một đoạn biết trước $d$, ngắm lên đỉnh đo góc nâng $\\alpha$: vì chiều cao là cạnh ĐỐI còn khoảng cách là cạnh KỀ nên $h = d \\cdot \\tan \\alpha$ (cộng thêm chiều cao mắt người đo nếu có!).',
    whyFormulaWorks:
      'Mọi tam giác vuông có chung một góc nhọn $\\alpha$ đều đồng dạng với nhau theo trường hợp góc – góc. Do đó tỉ số giữa các cặp cạnh $\\sin \\alpha = \\frac{\\text{đối}}{\\text{huyền}}$, $\\cos \\alpha = \\frac{\\text{kề}}{\\text{huyền}}$, $\\tan \\alpha = \\frac{\\text{đối}}{\\text{kề}}$ hoàn toàn không phụ thuộc kích thước tam giác mà chỉ phụ thuộc đúng góc $\\alpha$.',
    triggers: [
      'Đề cho chiều cao tháp, thang dựa tường, máy bay cất cánh, góc nâng / góc hạ → vẽ ngay tam giác vuông mô hình hóa thực tế.',
      'Đề cho hai vị trí đứng ngắm cùng một đỉnh tháp (góc nâng $\\alpha$ và $\\beta$, khoảng cách hai điểm đứng là $d$) → dùng $d = h(\\cot \\alpha - \\cot \\beta)$ để giải $h$ trong một dòng!',
      'Đề nói "người quan sát cao $1{,}6\\text{ m}$" hoặc "giác kế đặt cao $1{,}2\\text{ m}$" → nhớ cộng thêm chiều cao mắt vào đoạn $h$ vừa tính.',
    ],
    preconditions: [
      'Kiểm tra máy tính Casio đang ở chế độ ĐỘ (chữ **D** trên màn hình), tuyệt đối không để chế độ Radian (**R**)!',
      'Xác định rõ đề yêu cầu làm tròn đến chữ số thập phân thứ mấy (mét, dm hay cm) và KHÔNG làm tròn số trung gian quá sớm.',
    ],
    falseTriggers: [
      {
        cue: 'Thấy góc hạ từ đỉnh tháp xuống chiếc thuyền là $32^\\circ$ rồi gán nhầm góc $32^\\circ$ vào góc giữa thân tháp và tia ngắm',
        whyTrap: 'Góc hạ là góc hợp bởi tia ngắm và PHƯƠNG NẰM NGANG song song mặt đất (so le trong với góc nâng từ thuyền lên đỉnh tháp)!',
        doInstead: 'Kẻ một tia nằm ngang qua mắt người quan sát; góc hạ bằng đúng góc nâng ở chân tam giác vuông.',
      },
      {
        cue: 'Bấm $\\tan 35^\\circ \\approx 0{,}7$ rồi mới chia ở bước sau làm kết quả lệch $0{,}2\\text{ m}$',
        whyTrap: 'Làm tròn sớm gây sai số tích lũy, lệch đáp án barem Sở HN.',
        doInstead: 'Giữ nguyên biểu thức chính xác đến bước cuối cùng mới bấm Casio một lần và làm tròn.',
      },
    ],
    keyLemmas: [
      '\\sin \\alpha = \\frac{\\text{đối}}{\\text{huyền}}, \\quad \\cos \\alpha = \\frac{\\text{kề}}{\\text{huyền}}, \\quad \\tan \\alpha = \\frac{\\text{đối}}{\\text{kề}}, \\quad \\cot \\alpha = \\frac{\\text{kề}}{\\text{đối}}',
      '\\text{Hai điểm ngắm thẳng hàng cùng phía chân tháp: } AB = h(\\cot \\alpha - \\cot \\beta) \\quad (\\alpha < \\beta)',
    ],
    workedExample: {
      title: 'Bài toán 2 góc nâng đo chiều cao tháp chuẩn Sở HN',
      problem:
        'Từ hai điểm $A, B$ thẳng hàng với chân tháp $H$ (nằm cùng một phía của tháp) cách nhau $AB = 30\\text{ m}$, người ta ngắm lên đỉnh tháp $C$ thấy góc nâng lần lượt là $\\widehat{CAH} = 30^\\circ$ và $\\widehat{CBH} = 45^\\circ$. Tính chiều cao $CH$ của tháp (làm tròn đến chữ số thập phân thứ nhất).',
      steps: [
        {
          expr: '\\text{Trong } \\triangle CBH \\text{ vuông tại } H: \\quad BH = CH \\cdot \\cot 45^\\circ = CH',
          why: 'Biểu diễn khoảng cách gần $BH$ theo chiều cao chưa biết $CH$.',
        },
        {
          expr: '\\text{Trong } \\triangle CAH \\text{ vuông tại } H: \\quad AH = CH \\cdot \\cot 30^\\circ = CH\\sqrt{3}',
          why: 'Biểu diễn khoảng cách xa $AH$ theo cùng ẩn $CH$.',
        },
        {
          expr: 'AB = AH - BH = CH(\\sqrt{3} - 1) = 30',
          why: 'Vì $B$ nằm giữa $A$ và $H$ (góc nâng càng gần tháp càng lớn) nên $AB = AH - BH$.',
          warn: 'Nếu $A, B$ nằm ở hai phía khác nhau của chân tháp thì phải dùng $AB = AH + BH$.',
        },
        {
          expr: 'CH = \\frac{30}{\\sqrt{3} - 1} = 15(\\sqrt{3} + 1) \\approx 41{,}0\\text{ (m)}',
          why: 'Trục căn thức hoặc bấm Casio nguyên biểu thức rồi mới làm tròn $40{,}9807... \\approx 41{,}0\\text{ m}$.',
        },
      ],
      finalCheck:
        'Kiểm tra lại: $BH \\approx 41{,}0\\text{ m}$, $AH = BH + 30 \\approx 71{,}0\\text{ m}$, $\\tan 30^\\circ \\approx 41{,}0 / 71{,}0 \\approx 0{,}577$ (khớp $\\frac{1}{\\sqrt{3}}$).',
    },
    rubricTraps: [
      'Để máy tính ở chế độ Radian (R) thay vì Degree (D) khiến toàn bộ kết quả vô nghĩa.',
      'Quên cộng chiều cao mắt người quan sát (hoặc chiều cao giác kế) ở bước cuối cùng (-0,25đ).',
      'Xác định sai góc hạ (lấy nhầm góc phụ $90^\\circ - \\alpha$).',
    ],
    examScaling: {
      soHaNoi:
        'Là một trong hai dạng tủ của Câu IV.1 ($1{,}0$đ) theo GDPT 2018: chỉ cần vẽ đúng hình tam giác vuông, ghi rõ tên tam giác vuông tại đâu trước khi viết $\\sin/\\cos/\\tan$.',
      chuyenKhtn:
        'Xuất hiện trong tính độ dài cạnh, diện tích và bài toán cực trị khoảng cách bằng góc lượng giác.',
    },
    practiceHints: [
      {
        problem:
          'Một chiếc thang dài $5\\text{ m}$ đặt tựa vào tường sao cho góc tạo bởi thang và mặt đất là $65^\\circ$. Tính khoảng cách từ chân tường đến đỉnh thang (làm tròn đến $0{,}01\\text{ m}$).',
        hint1: 'Thang là cạnh huyền ($5\\text{ m}$), độ cao tường là cạnh đối của góc $65^\\circ$.',
        hint2: 'Dùng $\\sin 65^\\circ = \\frac{h}{5} \\Rightarrow h = 5\\sin 65^\\circ$.',
        solution:
          'Xét tam giác vuông tạo bởi thang, tường và mặt đất: độ cao đỉnh thang là $h = 5 \\cdot \\sin 65^\\circ \\approx 4{,}53\\text{ m}$.',
        level: 'Sở HN',
      },
    ],
  },

  'so-19a': {
    topicId: 'so-19a',
    targetTrack: 'so_hn',
    intuition15s:
      'Một hình quạt tròn góc $n^\\circ$ chẳng qua chỉ là một miếng bánh pizza cắt ra từ chiếc bánh tròn đầy $360^\\circ$: phần vỏ bánh cong dài đúng $\\frac{n}{360}$ chu vi đường tròn ($2\\pi R$), còn phần mặt bánh rộng đúng $\\frac{n}{360}$ diện tích cả hình tròn ($\\pi R^2$). Hình vành khuyên thì lấy đĩa lớn trừ đĩa nhỏ!',
    whyFormulaWorks:
      'Cả độ dài cung tròn lẫn diện tích hình quạt đều tỉ lệ thuận trực tiếp với số đo góc ở tâm $n^\\circ$. Do đó chia chu vi $2\\pi R$ và diện tích $\\pi R^2$ cho $360$ rồi nhân $n$ ta thu ngay hai công thức chuẩn và mối liên hệ gọn $S_{\\text{quạt}} = \\frac{l \\cdot R}{2}$ (giống hệt diện tích tam giác đáy cong $l$, chiều cao $R$!).',
    triggers: [
      'Đề cho cần gạt nước ô tô, chiếc quạt giấy, sân khấu hình quạt, kim đồng hồ quét từ giờ $a$ sang giờ $b$ → tính góc ở tâm $n^\\circ$ rồi dùng công thức cung / quạt / vành khuyên.',
      'Đề cho đường chạy hoặc khung cửa hình vành khuyên giới hạn bởi hai đường tròn đồng tâm $R > r$ → tính $S = \\pi(R^2 - r^2)$ (hoặc nhân thêm $\\frac{n}{360}$ nếu chỉ lấy một góc quạt).',
      'Đề cho diện tích viên phân (phần giữa cung tròn và dây cung) → lấy $S_{\\text{quạt}} - S_{\\triangle OAB}$.',
    ],
    preconditions: [
      'Đọc kỹ đề cho ĐƯỜNG KÍNH $d$ hay BÁN KÍNH $R$ (nhầm $d$ thành $R$ là sai gấp $4$ lần diện tích!).',
      'Xem đề quy định lấy $\\pi \\approx 3{,}14$ hay bấm phím $\\pi$ trên Casio, hay giữ nguyên kết quả theo $\\pi$.',
    ],
    falseTriggers: [
      {
        cue: 'Tính diện tích hình vành khuyên bằng công thức $\\pi(R - r)^2$',
        whyTrap: 'Sai hoàn toàn hằng đẳng thức! $\\pi R^2 - \\pi r^2 = \\pi(R^2 - r^2) = \\pi(R-r)(R+r)$, lớn hơn $\\pi(R-r)^2$ rất nhiều.',
        doInstead: 'Luôn nhớ diện tích vành khuyên là HIỆU hai hình tròn: $S = \\pi(R^2 - r^2)$.',
      },
      {
        cue: 'Tính chu vi hình quạt tròn mà chỉ tính mỗi độ dài cung cong $l$',
        whyTrap: 'Hình quạt tròn còn có thêm HAI bán kính hai bên nữa!',
        doInstead: 'Chu vi hình quạt $= l + 2R = \\frac{\\pi R n}{180} + 2R$.',
      },
    ],
    keyLemmas: [
      'l = \\frac{\\pi R n}{180}, \\quad S_{\\text{quạt}} = \\frac{\\pi R^2 n}{360} = \\frac{l \\cdot R}{2}',
      'S_{\\text{vành khuyên}} = \\pi(R^2 - r^2), \\quad S_{\\text{quạt vành khuyên}} = \\frac{\\pi(R^2 - r^2)n}{360}',
    ],
    workedExample: {
      title: 'Cần gạt nước ô tô quét hình quạt vành khuyên chuẩn GDPT 2018',
      problem:
        'Một cần gạt nước kính chắn gió dài tổng cộng $50\\text{ cm}$, trong đó phần lưỡi cao su lau kính dài $35\\text{ cm}$ gắn ở đầu ngoài. Khi hoạt động, cần gạt quét một góc $120^\\circ$. Tính diện tích phần kính được lau sạch (lấy $\\pi \\approx 3{,}14$, làm tròn đến hàng đơn vị $\\text{cm}^2$).',
      steps: [
        {
          expr: 'R = 50\\text{ cm}, \\quad r = 50 - 35 = 15\\text{ cm}',
          why: 'Phần lưỡi cao su gắn ở đầu ngoài dài $35\\text{ cm}$ nên phần cán trong không lau kính có bán kính $r = 50 - 35 = 15\\text{ cm}$.',
          warn: 'Rất dễ nhầm lấy $r = 35\\text{ cm}$ làm sai bán kính trong.',
        },
        {
          expr: 'S = \\frac{\\pi(R^2 - r^2) \\cdot n}{360} = \\frac{\\pi(50^2 - 15^2) \\cdot 120}{360}',
          why: 'Phần kính được lau là một phần hình vành khuyên ứng với góc ở tâm $n = 120^\\circ$.',
        },
        {
          expr: '50^2 - 15^2 = (50 - 15)(50 + 15) = 35 \\cdot 65 = 2275 \\Rightarrow S = \\frac{2275\\pi}{3}',
          why: 'Rút gọn $\\frac{120}{360} = \\frac{1}{3}$ và dùng hiệu hai bình phương để tính nhẩm không nhầm.',
        },
        {
          expr: 'S \\approx \\frac{2275 \\cdot 3{,}14}{3} \\approx 2381{,}17 \\approx 2381\\text{ (cm}^2\\text{)}',
          why: 'Thay $\\pi \\approx 3{,}14$ theo đúng yêu cầu đề bài và làm tròn đến hàng đơn vị.',
        },
      ],
      finalCheck:
        'Kiểm tra ước lượng: $S_{\\text{quạt lớn}} = \\frac{1}{3}\\cdot 3{,}14 \\cdot 2500 \\approx 2617$; $S_{\\text{quạt nhỏ}} = \\frac{1}{3}\\cdot 3{,}14 \\cdot 225 \\approx 236$; hiệu $2617 - 236 = 2381\\text{ cm}^2$ (khớp!).',
    },
    rubricTraps: [
      'Nhầm $\\pi(R - r)^2$ thay vì $\\pi(R^2 - r^2)$ (-0,5đ).',
      'Lấy nhầm phím $\\pi = 3{,}14159...$ khi đề yêu cầu cụ thể "lấy $\\pi \\approx 3{,}14$" làm sai chữ số cuối sau làm tròn.',
      'Tính bán kính trong $r$ nhầm bằng chiều dài lưỡi gạt thay vì $R - \\text{lưỡi gạt}$.',
    ],
    examScaling: {
      soHaNoi:
        'Chủ đề mới nổi bật của chương trình GDPT 2018 ở Câu IV.1: rất hay gắn với quạt giấy, cần gạt nước, bồn hoa vành khuyên.',
      chuyenKhtn:
        'Dùng làm công cụ tính diện tích phần giao nhau giữa các hình tròn trong bài toán hình học tổ hợp.',
    },
    practiceHints: [
      {
        problem:
          'Một chiếc đồng hồ treo tường có kim phút dài $12\\text{ cm}$. Từ $9$ giờ đúng đến $9$ giờ $25$ phút, đầu mút kim phút quét được cung dài bao nhiêu cm và quét diện tích bao nhiêu $\\text{cm}^2$ (giữ theo $\\pi$)?',
        hint1: 'Mỗi $5$ phút trên mặt đồng hồ ứng với góc $\\frac{360^\\circ}{12} = 30^\\circ$, vậy $25$ phút ứng với góc $150^\\circ$.',
        hint2: 'Thay $R = 12, n = 150$ vào $l = \\frac{\\pi R n}{180}$ và $S = \\frac{l \\cdot R}{2}$.',
        solution:
          'Góc quét là $n = \\frac{25}{60} \\cdot 360^\\circ = 150^\\circ$. Độ dài cung $l = \\frac{\\pi \\cdot 12 \\cdot 150}{180} = 10\\pi\\text{ cm}$. Diện tích quạt $S = \\frac{l \\cdot R}{2} = \\frac{10\\pi \\cdot 12}{2} = 60\\pi\\text{ cm}^2$.',
        level: 'Sở HN',
      },
    ],
    linkedLab: {
      labId: 'circle',
      presetId: 'goc-noi-tiep',
      label: 'Quan sát cung & góc ở tâm trong Lab Đường tròn',
    },
  },

  'so-19b': {
    topicId: 'so-19b',
    targetTrack: 'so_hn',
    intuition15s:
      'Một đa giác đều $n$ cạnh như hình lục giác đều ($n = 6$) hay hình vuông ($n = 4$) giống như một bánh xe cân xứng hoàn hảo quanh tâm $O$: chia $360^\\circ$ thành $n$ góc bằng nhau $\\frac{360^\\circ}{n}$. Chỉ cần xoay bánh xe đúng một bội của $\\frac{360^\\circ}{n}$ là mọi đỉnh lại khớp khít lên chính nó!',
    whyFormulaWorks:
      'Đa giác đều $n$ cạnh nội tiếp đường tròn tâm $O$ bán kính $R$ được ghép bởi $n$ tam giác cân bằng nhau có đỉnh tại $O$ và góc ở đỉnh bằng $\\frac{360^\\circ}{n}$. Vì vậy phép quay tâm $O$ góc $k \\cdot \\frac{360^\\circ}{n}$ (cùng chiều hoặc ngược chiều kim đồng hồ) biến mỗi đỉnh thành một đỉnh khác và giữ nguyên toàn bộ đa giác.',
    triggers: [
      'Đề hỏi "tìm các phép quay tâm $O$ biến đa giác đều $n$ cạnh thành chính nó" → liệt kê ngay các góc quay $k \\cdot \\frac{360^\\circ}{n}$ với $k = 1, 2, \\dots, n$ (lưu ý chiều quay đề nêu).',
      'Đề cho lục giác đều nội tiếp $(O; R)$ → nhớ ngay cạnh lục giác đều bằng ĐÚNG bán kính $a_6 = R$ (vì $6$ tam giác đều ghép lại!).',
      'Đề cho tam giác đều hoặc hình vuông nội tiếp $(O; R)$ → nhớ $a_3 = R\\sqrt{3}$ và $a_4 = R\\sqrt{2}$.',
    ],
    preconditions: [
      'Phân biệt rõ đề hỏi góc ở tâm $\\frac{360^\\circ}{n}$ hay góc trong tại một đỉnh của đa giác đều $\\frac{(n-2)\\cdot 180^\\circ}{n}$.',
      'Trong phép quay tâm $O$ góc $\\alpha$, phải ghi rõ chiều quay (thuận chiều hay ngược chiều kim đồng hồ) khi kết luận.',
    ],
    falseTriggers: [
      {
        cue: 'Nhầm phép quay biến hình chữ nhật (không phải hình vuông) thành chính nó có góc $90^\\circ$',
        whyTrap: 'Xoay hình chữ nhật $90^\\circ$ thì cạnh dài nằm dọc thành ngang, KHÔNG trùng khít! Hình chữ nhật chỉ tự khớp khi quay $180^\\circ$ hoặc $360^\\circ$.',
        doInstead: 'Công thức góc quay $\\frac{360^\\circ}{n}$ chỉ áp dụng cho ĐA GIÁC ĐỀU.',
      },
      {
        cue: 'Nhầm bán kính đường tròn nội tiếp $r$ với bán kính đường tròn ngoại tiếp $R$ của tam giác đều',
        whyTrap: 'Ở tam giác đều, $R = 2r = \\frac{a\\sqrt{3}}{3}$, còn $r = \\frac{a\\sqrt{3}}{6}$.',
        doInstead: 'Vẽ nhanh tam giác vuông tạo bởi tâm $O$, trung điểm cạnh $M$ và đỉnh $A$ với góc $\\widehat{AOM} = \\frac{180^\\circ}{n}$ để tính lại bằng $\\sin, \\cos$ không bao giờ nhầm.',
      },
    ],
    keyLemmas: [
      '\\text{Góc ở tâm đa giác đều } n \\text{ cạnh: } \\alpha = \\frac{360^\\circ}{n}, \\quad \\text{Góc trong: } \\beta = \\frac{(n-2)\\cdot 180^\\circ}{n}',
      'a_3 = R\\sqrt{3}, \\quad a_4 = R\\sqrt{2}, \\quad a_6 = R, \\quad a_n = 2R\\sin\\frac{180^\\circ}{n}',
    ],
    workedExample: {
      title: 'Phép quay & Diện tích lục giác đều nội tiếp chuẩn GDPT 2018',
      problem:
        'Cho lục giác đều $ABCDEF$ nội tiếp đường tròn $(O; 6\\text{ cm})$. (a) Kể tên các phép quay thuận chiều kim đồng hồ tâm $O$ (góc quay từ $0^\\circ$ đến $360^\\circ$) biến lục giác đều thành chính nó. (b) Tính diện tích lục giác đều $ABCDEF$.',
      steps: [
        {
          expr: '\\alpha_0 = \\frac{360^\\circ}{6} = 60^\\circ',
          why: 'Lục giác đều chia đường tròn $(O)$ thành $6$ cung bằng nhau, mỗi cung có số đo góc ở tâm là $60^\\circ$.',
        },
        {
          expr: '\\text{Các góc quay thuận chiều kim đồng hồ giữ nguyên lục giác đều: } 60^\\circ,\\; 120^\\circ,\\; 180^\\circ,\\; 240^\\circ,\\; 300^\\circ,\\; 360^\\circ',
          why: 'Mỗi lần quay thêm $60^\\circ$, đỉnh $A$ lần lượt trùng vào $B, C, D, E, F, A$ nên toàn bộ đa giác trùng khít chính nó.',
        },
        {
          expr: 'OA = OB = 6\\text{ cm},\\; \\widehat{AOB} = 60^\\circ \\Rightarrow \\triangle OAB \\text{ đều cạnh } 6\\text{ cm}',
          why: 'Tam giác cân có góc ở đỉnh bằng $60^\\circ$ là tam giác đều, suy ra cạnh lục giác đều bằng đúng bán kính $R = 6\\text{ cm}$.',
        },
        {
          expr: 'S_{ABCDEF} = 6 \\cdot S_{\\triangle OAB} = 6 \\cdot \\frac{6^2\\sqrt{3}}{4} = 54\\sqrt{3}\\text{ (cm}^2\\text{)}',
          why: 'Lục giác đều gồm $6$ tam giác đều bằng nhau, mỗi tam giác đều cạnh $a$ có diện tích $\\frac{a^2\\sqrt{3}}{4}$.',
        },
      ],
      finalCheck:
        'Kiểm tra tỉ lệ với hình tròn ngoại tiếp: $S_{\\text{tròn}} = 36\\pi \\approx 113{,}1\\text{ cm}^2$, còn $54\\sqrt{3} \\approx 93{,}5\\text{ cm}^2 < 113{,}1\\text{ cm}^2$ (hợp lý!).',
    },
    rubricTraps: [
      'Quên góc $360^\\circ$ hoặc viết sai chiều quay đề yêu cầu.',
      'Tính diện tích tam giác đều nhầm thành $\\frac{a^2\\sqrt{3}}{2}$ (quên chia $2$ khi nhân đường cao với đáy).',
      'Nhầm góc ở đỉnh lục giác đều là $60^\\circ$ (góc trong tại mỗi đỉnh phải là $120^\\circ$, còn $60^\\circ$ là góc ở tâm!).',
    ],
    examScaling: {
      soHaNoi:
        'Chủ đề mới của sách lớp 9 GDPT 2018: dễ ra ý nhỏ $0{,}5$đ–$1{,}0$đ gắn với họa tiết gạch bông, bánh răng, biển báo giao thông hình bát giác/lục giác đều.',
      chuyenKhtn:
        'Phép quay tâm $O$ góc $60^\\circ, 90^\\circ$ là công cụ hình học sơ cấp rất mạnh để chứng minh ba điểm thẳng hàng hoặc dựng tam giác đều trong Câu 3.',
    },
    practiceHints: [
      {
        problem:
          'Một chiếc bàn mặt hình ngũ giác đều nội tiếp đường tròn bán kính $R = 1\\text{ m}$. Tính độ dài một cạnh bàn (làm tròn đến cm) và góc quay nhỏ nhất biến mặt bàn thành chính nó.',
        hint1: 'Ngũ giác đều có $n = 5$ nên góc ở tâm mỗi cạnh là $\\frac{360^\\circ}{5} = 72^\\circ$.',
        hint2: 'Kẻ $OM \\perp AB$ chia $\\triangle OAB$ thành hai tam giác vuông có góc nhọn $36^\\circ \\Rightarrow AB = 2R\\sin 36^\\circ$.',
        solution:
          'Góc quay nhỏ nhất (khác $0^\\circ$) biến ngũ giác đều thành chính nó là $72^\\circ$. Độ dài một cạnh bàn là $a_5 = 2 \\cdot 1 \\cdot \\sin 36^\\circ \\approx 1{,}18\\text{ m} = 118\\text{ cm}$.',
        level: 'Sở HN',
      },
    ],
  },

  'so-12': {
    topicId: 'so-12',
    targetTrack: 'so_hn',
    intuition15s:
      'Hãy tưởng tượng bóc lớp nhãn giấy xung quanh một lon sữa hình trụ rồi trải phẳng ra bàn: nó lập tức trở thành một hình chữ nhật có chiều ngang bằng chu vi đáy ($2\\pi R$) và chiều cao là $h$! Còn thể tích thì cứ lấy diện tích đáy ($\\pi R^2$) xếp chồng lên cao $h$: $V = \\pi R^2 h$.',
    whyFormulaWorks:
      'Mặt xung quanh hình trụ khi cắt dọc theo một đường sinh và trải phẳng ra là hình chữ nhật kích thước $2\\pi R \\times h$, nên $S_{\\text{xq}} = 2\\pi Rh$. Diện tích toàn phần cộng thêm hai nắp đáy $2\\pi R^2$ (hoặc chỉ $1\\pi R^2$ nếu là cốc không nắp!). Khi thả chìm vật vào bình trụ, phần thể tích nước dâng lên có dạng hình trụ chiều cao $\\Delta h$ bằng đúng thể tích vật.',
    triggers: [
      'Đề hỏi diện tích giấy làm nhãn lon sữa (chỉ quanh thân) → dùng $S_{\\text{xq}} = 2\\pi Rh$.',
      'Đề hỏi diện tích tôn làm chiếc cốc / thùng hở miệng → chỉ cộng MỘT đáy: $S = 2\\pi Rh + \\pi R^2$.',
      'Đề hỏi thả vật chìm hẳn vào bình trụ làm mực nước dâng thêm $\\Delta h$ → dùng $V_{\\text{vật}} = \\pi R^2 \\cdot \\Delta h$.',
    ],
    preconditions: [
      'Kiểm tra đơn vị đo thống nhất (ví dụ $1\\text{ lít} = 1\\text{ dm}^3 = 1000\\text{ cm}^3$; $1\\text{ m}^3 = 1000\\text{ lít}$).',
      'Kiểm tra đề cho ĐƯỜNG KÍNH đáy $d$ (phải chia đôi ra $R = d/2$) hay BÁN KÍNH $R$.',
      'Kiểm tra đề tính cả hai đáy (đóng kín), một đáy (không nắp) hay chỉ mặt xung quanh.',
    ],
    falseTriggers: [
      {
        cue: 'Đề cho đường kính đáy $10\\text{ cm}$ rồi lắp thẳng $R = 10$ vào $V = \\pi R^2 h$',
        whyTrap: 'Kết quả thể tích bị phóng đại gấp $4$ lần!',
        doInstead: 'Ghi ngay dòng đầu: "Bán kính đáy của hình trụ là $R = \\frac{10}{2} = 5\\text{ cm}$".',
      },
      {
        cue: 'Cộng cả $2\\pi R^2$ khi đề yêu cầu làm một chiếc xô / cốc không nắp',
        whyTrap: 'Bị thừa mất nắp trên không tồn tại (-0,25đ đến -0,5đ).',
        doInstead: 'Gạch chân cụm từ "không nắp", "hở miệng" hay "kín hai đầu" ngay khi đọc đề.',
      },
    ],
    keyLemmas: [
      'S_{\\text{xq}} = 2\\pi Rh, \\quad S_{\\text{tp}} = 2\\pi Rh + 2\\pi R^2, \\quad V = \\pi R^2 h',
      'V_{\\text{dâng}} = \\pi R^2 \\cdot \\Delta h \\quad (1\\text{ lít} = 1000\\text{ cm}^3)',
    ],
    workedExample: {
      title: 'Câu IV.1 Sở HN: Lon trụ đựng nước & đổi sang lít',
      problem:
        'Một chiếc bình hình trụ (không nắp) có đường kính đáy $20\\text{ cm}$ và chiều cao $30\\text{ cm}$. (a) Tính diện tích inox cần dùng để làm bình (bỏ qua mép hàn, lấy $\\pi \\approx 3{,}14$). (b) Bình chứa được tối đa bao nhiêu lít nước (làm tròn đến chữ số thập phân thứ hai)?',
      steps: [
        {
          expr: 'R = \\frac{20}{2} = 10\\text{ (cm)}',
          why: 'Đổi từ đường kính sang bán kính ngay bước đầu để không bao giờ thay nhầm $20$.',
        },
        {
          expr: 'S = S_{\\text{xq}} + S_{\\text{đáy}} = 2\\pi R h + \\pi R^2 = 2\\pi \\cdot 10 \\cdot 30 + \\pi \\cdot 10^2 = 700\\pi',
          why: 'Vì bình KHÔNG NẮP nên chỉ cộng đúng $1$ diện tích đáy $\\pi R^2$.',
          warn: 'Nếu dùng $S_{\\text{tp}} = 2\\pi Rh + 2\\pi R^2 = 800\\pi$ sẽ bị trừ điểm vì thừa nắp.',
        },
        {
          expr: 'S \\approx 700 \\cdot 3{,}14 = 2198\\text{ (cm}^2\\text{)}',
          why: 'Thay $\\pi \\approx 3{,}14$ đúng theo giả thiết.',
        },
        {
          expr: 'V = \\pi R^2 h = \\pi \\cdot 10^2 \\cdot 30 = 3000\\pi \\approx 9420\\text{ cm}^3 = 9{,}42\\text{ lít}',
          why: 'Tính thể tích theo $\\text{cm}^3$ rồi chia $1000$ để đổi sang đơn vị lít ($1\\text{ lít} = 1000\\text{ cm}^3$).',
        },
      ],
      finalCheck:
        'Đổi ngược: $R = 1\\text{ dm}, h = 3\\text{ dm} \\Rightarrow V = \\pi \\cdot 1^2 \\cdot 3 = 3\\pi \\approx 9{,}42\\text{ dm}^3 = 9{,}42\\text{ lít}$ (khớp tuyệt đối!).',
    },
    rubricTraps: [
      'Quên chia đôi đường kính lấy bán kính (-0,5đ).',
      'Quên đổi đơn vị $\\text{cm}^3$ sang lít hoặc $\\text{mm}$ sang $\\text{cm}$ trước khi tính.',
      'Nhầm lẫn diện tích toàn phần $2$ đáy với đồ vật thực tế không nắp chỉ có $1$ đáy.',
    ],
    examScaling: {
      soHaNoi:
        'Câu IV.1 ($1{,}0$đ) hai năm gần đây liên tục kiểm tra hình trụ thực tế — cực kỳ dễ lấy trọn $1{,}0$đ nếu cẩn thận đường kính/bán kính và đơn vị.',
      chuyenKhtn:
        'Kết hợp với tối ưu hình học (tìm $R, h$ để diện tích tôn làm lon thể tích $V$ cố định đạt nhỏ nhất bằng AM-GM $3$ số).',
    },
    practiceHints: [
      {
        problem:
          'Một cốc hình trụ bán kính đáy $4\\text{ cm}$ đang chứa nước cao $10\\text{ cm}$. Thả chìm hoàn toàn một viên bi đặc thể tích $48\\pi\\text{ cm}^3$ vào cốc (nước không tràn). Hỏi mực nước trong cốc lúc này cao bao nhiêu cm?',
        hint1: 'Thể tích phần nước dâng thêm đúng bằng thể tích viên bi: $\\pi R^2 \\cdot \\Delta h = 48\\pi$.',
        hint2: 'Tính $\\Delta h$ rồi CỘNG vào mực nước ban đầu $10\\text{ cm}$!',
        solution:
          'Độ cao mực nước dâng thêm là $\\Delta h = \\frac{48\\pi}{\\pi \\cdot 4^2} = 3\\text{ cm}$. Vậy mực nước lúc này cao $10 + 3 = 13\\text{ cm}$.',
        level: 'Sở HN',
      },
    ],
  },

  'so-13': {
    topicId: 'so-13',
    targetTrack: 'so_hn',
    intuition15s:
      'So sánh ba khối có cùng bán kính $R$ và chiều cao $h$: hình nón chứa đúng $\\frac{1}{3}$ lượng nước của hình trụ cùng đáy cùng chiều cao ($V_{\\text{nón}} = \\frac{1}{3}\\pi R^2 h$), còn hình cầu đặt khít vào hình trụ chiều cao $2R$ chiếm đúng $\\frac{2}{3}$ thể tích hình trụ đó ($V_{\\text{cầu}} = \\frac{4}{3}\\pi R^3$). Ba công thức gắn chặt vào nhau không bao giờ quên!',
    whyFormulaWorks:
      'Trong hình nón, bán kính đáy $R$, chiều cao $h$ và đường sinh $l$ luôn tạo thành tam giác vuông nên $l^2 = R^2 + h^2$. Trải mặt xung quanh hình nón ra ta được một hình quạt tròn bán kính $l$ và độ dài cung đúng bằng chu vi đáy $2\\pi R$, nên $S_{\\text{xq nón}} = \\frac{1}{2} \\cdot (2\\pi R) \\cdot l = \\pi R l$.',
    triggers: [
      'Đề cho chiếc nón lá, phễu, mái chòi hình nón → kiểm tra ngay đề cho chiều cao $h$ hay đường sinh $l$, dùng Pytago $l = \\sqrt{R^2 + h^2}$.',
      'Đề cho thả $k$ viên bi hình cầu vào cốc trụ làm nước dâng hoặc tràn ra ngoài → so sánh $k \\cdot V_{\\text{cầu}}$ với thể tích phần cốc còn trống $V_{\\text{trống}} = \\pi R_{\\text{cốc}}^2 (H - h_0)$.',
      'Đề cho khối ghép (cây kem gồm 1 nón + 1 nửa cầu; bút chì gồm trụ + nón; viên thuốc con nhộng gồm trụ + 2 nửa cầu) → tách tổng thể tích từng phần, riêng diện tích bề mặt KHÔNG tính mặt ghép bên trong!',
    ],
    preconditions: [
      'Phân biệt thật rõ chiều cao $h$ (để tính $V$) với đường sinh $l$ (để tính $S_{\\text{xq}}$) của hình nón.',
      'Chú ý chữ "NỬA hình cầu" (phải chia $2$: $V_{\\text{nửa cầu}} = \\frac{2}{3}\\pi R^3$, $S_{\\text{nửa cầu}} = 2\\pi R^2$).',
    ],
    falseTriggers: [
      {
        cue: 'Dùng chiều cao $h$ thay cho đường sinh $l$ trong công thức $S_{\\text{xq nón}} = \\pi R l$',
        whyTrap: 'Đường sinh $l$ luôn là cạnh huyền dài hơn chiều cao $h$ ($l = \\sqrt{R^2 + h^2} > h$).',
        doInstead: 'Trước khi tính $S_{\\text{xq nón}}$, luôn viết 1 dòng Pytago tìm $l = \\sqrt{R^2 + h^2}$.',
      },
      {
        cue: 'Tính diện tích bề mặt cây kem (nón + nửa cầu) bằng $S_{\\text{tp nón}} + S_{\\text{nửa cầu}}$',
        whyTrap: 'Mặt tròn ở chỗ ghép giữa nón và nửa cầu nằm giấu bên trong, không lộ ra ngoài!',
        doInstead: 'Chỉ cộng các mặt lộ thiên: $S = S_{\\text{xq nón}} + S_{\\text{mặt nửa cầu}} = \\pi R l + 2\\pi R^2$.',
      },
    ],
    keyLemmas: [
      '\\text{Hình nón: } l^2 = R^2 + h^2, \\quad S_{\\text{xq}} = \\pi R l, \\quad V = \\frac{1}{3}\\pi R^2 h',
      '\\text{Hình cầu: } S = 4\\pi R^2, \\quad V = \\frac{4}{3}\\pi R^3',
      '\\text{Nước tràn: } V_{\\text{tràn}} = V_{\\text{vật chìm}} - V_{\\text{phần cốc trống}} \\quad (\\text{nếu dương})',
    ],
    workedExample: {
      title: 'Thả bi cầu vào cốc trụ tính lượng nước tràn ra ngoài',
      problem:
        'Một cốc nước hình trụ có bán kính đáy $R = 5\\text{ cm}$, chiều cao $H = 12\\text{ cm}$, đang chứa nước cao $h_0 = 10\\text{ cm}$. Người ta thả chìm hoàn toàn $6$ viên bi thủy tinh hình cầu giống nhau có bán kính $r = 2\\text{ cm}$ vào cốc. Hỏi nước có tràn ra ngoài không? Nếu có, tính thể tích nước tràn (theo $\\pi$).',
      steps: [
        {
          expr: 'V_{\\text{trống}} = \\pi R^2 (H - h_0) = \\pi \\cdot 5^2 \\cdot (12 - 10) = 50\\pi\\text{ (cm}^3\\text{)}',
          why: 'Tính thể tích khoảng trống phía trên mặt nước để biết cốc còn chứa thêm được tối đa bao nhiêu.',
        },
        {
          expr: 'V_{6\\text{ bi}} = 6 \\cdot \\frac{4}{3}\\pi r^3 = 8\\pi \\cdot 2^3 = 64\\pi\\text{ (cm}^3\\text{)}',
          why: 'Tính tổng thể tích $6$ viên bi hình cầu bằng công thức $\\frac{4}{3}\\pi r^3$ (chú ý mũ $3$, không nhầm $r^2$!).',
          warn: 'Lỗi phổ biến nhất là viết nhầm $V_{\\text{cầu}} = \\frac{4}{3}\\pi r^2$.',
        },
        {
          expr: '\\text{Vì } 64\\pi > 50\\pi \\text{ nên nước CÓ tràn ra ngoài}',
          why: 'So sánh tổng thể tích vật thả vào với thể tích khoảng trống của cốc.',
        },
        {
          expr: 'V_{\\text{tràn}} = 64\\pi - 50\\pi = 14\\pi\\text{ (cm}^3\\text{)}',
          why: 'Phần thể tích vượt quá sức chứa của phần cốc trống chính là lượng nước tràn ra ngoài.',
        },
      ],
      finalCheck:
        'Kiểm tra tổng bảo toàn: $V_{\\text{nước ban đầu}} + V_{6\\text{ bi}} = 250\\pi + 64\\pi = 314\\pi$, trong khi sức chứa tối đa của cốc là $300\\pi$, nên tràn đúng $14\\pi\\text{ cm}^3$.',
    },
    rubricTraps: [
      'Nhầm công thức thể tích hình cầu thành $\\frac{4}{3}\\pi R^2$ (thiếu mũ $3$) hoặc quên hệ số $\\frac{1}{3}$ của hình nón (-0,5đ).',
      'Tính nhầm đường sinh $l$ bằng chiều cao $h$ khi tính diện tích xung quanh hình nón.',
      'Tính thừa mặt tiếp giáp bên trong ở bài toán khối hình ghép.',
    ],
    examScaling: {
      soHaNoi:
        'Bài thả vật nước tràn và khối ghép nón–trụ–cầu là biến thể phân loại nhẹ của Câu IV.1 ($1{,}0$đ) trong các đề khảo sát Hà Nội.',
      chuyenKhtn:
        'Liên kết với cực trị hình không gian sơ cấp (nón nội tiếp mặt cầu hoặc cắt hình quạt cuộn thành phễu nón).',
    },
    practiceHints: [
      {
        problem:
          'Một chiếc nón lá hình nón có đường kính đáy $40\\text{ cm}$ và chiều cao $15\\text{ cm}$. Tính diện tích lá cần lợp mặt ngoài chiếc nón (giữ theo $\\pi$).',
        hint1: 'Tìm bán kính $R = 20\\text{ cm}$, sau đó dùng Pytago tìm đường sinh $l = \\sqrt{R^2 + h^2}$.',
        hint2: 'Diện tích mặt ngoài chiếc nón chính là $S_{\\text{xq}} = \\pi R l$ (nón hở đáy).',
        solution:
          'Bán kính đáy $R = 20\\text{ cm}$. Đường sinh $l = \\sqrt{20^2 + 15^2} = \\sqrt{625} = 25\\text{ cm}$. Diện tích lá cần dùng là $S_{\\text{xq}} = \\pi \\cdot 20 \\cdot 25 = 500\\pi\\text{ cm}^2$.',
        level: 'Sở HN',
      },
    ],
  },

  'so-14': {
    topicId: 'so-14',
    targetTrack: 'so_hn',
    intuition15s:
      'Câu Hình học phẳng Sở HN ($3{,}0$đ) luôn xây như 3 bậc cầu thang nối tiếp nhau: Ý 1 chứng minh tứ giác nội tiếp ($1{,}0$đ, hay dùng tổng $2$ góc đối $90^\\circ + 90^\\circ = 180^\\circ$), Ý 2 chứng minh đẳng thức tích $AB \\cdot AC = AD \\cdot AE$ bằng tam giác đồng dạng ($1{,}0$đ), và Ý 3 kẻ thêm đường kính phụ $AK$ để chuyển góc sang góc vuông $90^\\circ$!',
    whyFormulaWorks:
      'Khi hai góc vuông cùng nhìn một đoạn thẳng (ví dụ $\\widehat{AMB} = \\widehat{ANB} = 90^\\circ$), cả $M$ và $N$ đều cách trung điểm $I$ của $AB$ đúng bằng $\\frac{AB}{2}$ nên bốn điểm cùng nằm trên đường tròn đường kính $AB$. Từ tứ giác nội tiếp suy ra ngay các cặp góc nội tiếp bằng nhau, mở khóa hàng loạt cặp tam giác đồng dạng.',
    triggers: [
      'Thấy hai góc vuông đối diện ($\\widehat{A} + \\widehat{C} = 180^\\circ$) hoặc hai đỉnh kề cùng nhìn $BC$ dưới góc $90^\\circ$ → kết luận ngay 4 điểm cùng thuộc đường tròn đường kính cạnh huyền chung.',
      'Đề hỏi chứng minh $MA^2 = MB \\cdot MC$ hoặc $AH \\cdot AD = AE \\cdot AB$ → lập tỉ số $\\frac{MA}{MB} = \\frac{MC}{MA}$ rồi ghép 2 tam giác đồng dạng (g.g).',
      'Đề có trực tâm $H$ và tâm ngoại tiếp $O$, hỏi thẳng hàng với trung điểm $M$ của $BC$ → kẻ ngay đường kính $AK$ để tạo hình bình hành $BHCK$!',
    ],
    preconditions: [
      'Vẽ hình bằng compa và thước kẻ thật to, rõ, tránh vẽ tam giác cân/đều khi đề chỉ cho tam giác nhọn $AB < AC$.',
      'Khi trình bày tứ giác nội tiếp theo chương trình GDPT 2018: hãy chỉ rõ 4 điểm cùng thuộc đường tròn đường kính nào (chứng minh 2 tam giác vuông có chung cạnh huyền nên trung điểm cạnh huyền cách đều 4 đỉnh) để đạt điểm tuyệt đối dù trường chấm theo chuẩn mới hay cũ.',
    ],
    falseTriggers: [
      {
        cue: 'Vẽ tam giác $ABC$ gần cân ($AB \\approx AC$) khiến trên hình thấy $AO \\perp BC$ rồi ngộ nhận đó là tính chất chung',
        whyTrap: 'Ngộ nhận từ hình vẽ đặc biệt làm toàn bộ chứng minh bị sai logic.',
        doInstead: 'Luôn vẽ lệch rõ rệt ($AB < AC$, góc $A$ khoảng $60^\\circ - 70^\\circ$) để không tự đánh lừa mắt mình.',
      },
      {
        cue: 'Ký hiệu nhầm thứ tự đỉnh tam giác đồng dạng $\\triangle ABM \\sim \\triangle ANC$ khi $\\widehat{B} \\ne \\widehat{N}$',
        whyTrap: 'Suy ra sai cặp cạnh tỉ lệ và bị trừ $0{,}25$đ trình bày.',
        doInstead: 'Xếp thẳng hàng từng cặp góc bằng nhau rồi mới đọc tên hai tam giác theo đúng thứ tự đó.',
      },
    ],
    keyLemmas: [
      '\\widehat{AMB} = \\widehat{ANB} = 90^\\circ \\Rightarrow A, M, N, B \\text{ cùng thuộc đường tròn đường kính } AB',
      '\\text{Đường kính } AK \\text{ của } (O): \\quad \\widehat{ABK} = \\widehat{ACK} = 90^\\circ \\Rightarrow BHCK \\text{ là hình bình hành}',
      '\\triangle MAB \\sim \\triangle MCA \\; (\\text{g.g}) \\Rightarrow MA^2 = MB \\cdot MC',
    ],
    workedExample: {
      title: 'Mô hình Đường kính phụ AK & Hình bình hành BHCK (Sở HN)',
      problem:
        'Cho tam giác nhọn $ABC$ ($AB < AC$) nội tiếp $(O)$, hai đường cao $BE, CF$ cắt nhau tại $H$. Kẻ đường kính $AK$ của $(O)$, gọi $M$ là trung điểm của $BC$. Chứng minh: (a) $B, F, E, C$ cùng thuộc một đường tròn; (b) $H, M, K$ thẳng hàng.',
      steps: [
        {
          expr: '\\widehat{BFC} = 90^\\circ,\\; \\widehat{BEC} = 90^\\circ \\Rightarrow MF = ME = MB = MC = \\frac{BC}{2}',
          why: 'Trong hai tam giác vuông $BFC$ và $BEC$ chung cạnh huyền $BC$, đường trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền nên $4$ điểm $B, F, E, C$ cùng thuộc đường tròn $(M; BC/2)$.',
        },
        {
          expr: '\\widehat{ABK} = 90^\\circ \\text{ (góc nội tiếp chắn nửa đường tròn } AK\\text{)} \\Rightarrow BK \\perp AB',
          why: 'Khai thác đường kính phụ $AK$ để sinh ra góc vuông tại $B$.',
        },
        {
          expr: 'CH \\perp AB \\text{ và } BK \\perp AB \\Rightarrow CH \\parallel BK; \\quad \\text{tương tự } BH \\perp AC,\\; CK \\perp AC \\Rightarrow BH \\parallel CK',
          why: 'Hai đường thẳng cùng vuông góc với một cạnh thì song song với nhau, tạo thành hai cặp cạnh đối song song.',
          warn: 'Nên viết đầy đủ cả hai vế song song để chặt chẽ, không nhảy bước.',
        },
        {
          expr: 'BHCK \\text{ là hình bình hành} \\Rightarrow \\text{hai đường chéo } BC, HK \\text{ cắt nhau tại trung điểm } M \\Rightarrow H, M, K \\text{ thẳng hàng}',
          why: 'Vì $M$ là trung điểm đường chéo $BC$ nên $M$ cũng là trung điểm đường chéo $HK$, suy ra $H, M, K$ thẳng hàng và $OM = \\frac{1}{2}AH$.',
        },
      ],
      finalCheck:
        'Từ hình bình hành $BHCK$ còn suy ra ngay $OM$ là đường trung bình $\\triangle AHK \\Rightarrow OM \\parallel AH$ và $OM = \\frac{1}{2}AH$ — mở khóa luôn ý 3!',
    },
    rubricTraps: [
      'Không vẽ hình (hoặc vẽ hình sai giả thiết) sẽ không được chấm phần chứng minh liên quan.',
      'Dùng kết quả của ý 3 chưa chứng minh để chứng minh lại ý 2 (lỗi vòng tròn logic).',
      'Trong chương trình GDPT 2018, viết tắt quá mức không nêu rõ đường kính / tâm của đường tròn đi qua 4 điểm ở ý 1.',
    ],
    examScaling: {
      soHaNoi:
        'Câu IV.2 chiếm tới $3{,}0$đ (gần $1/3$ bài thi!): khóa chắc $2{,}0$đ–$2{,}5$đ ở ý 1 & ý 2 là điều kiện tiên quyết để đỗ trường top.',
      chuyenKhtn:
        'Mô hình trực tâm $H$ + đường kính $AK$ là nền tảng trực tiếp của Bài `hh-1` và Đường tròn 9 điểm Euler `hh-2`.',
    },
    practiceHints: [
      {
        problem:
          'Từ điểm $M$ ngoài $(O)$ kẻ tiếp tuyến $MA$ và cát tuyến $MBC$ ($B$ nằm giữa $M$ và $C$). Chứng minh $MA^2 = MB \\cdot MC$.',
        hint1: 'Xét hai tam giác $MAB$ và $MCA$ có chung góc $\\widehat{AMC}$.',
        hint2: 'Dùng tính chất góc tạo bởi tia tiếp tuyến và dây cung $\\widehat{MAB} = \\widehat{MCA}$ (cùng chắn cung nhỏ $AB$).',
        solution:
          'Xét $\\triangle MAB$ và $\\triangle MCA$ có: $\\widehat{AMB}$ chung và $\\widehat{MAB} = \\widehat{MCA}$ (góc tạo bởi tia tiếp tuyến – dây cung và góc nội tiếp cùng chắn cung $AB$). Suy ra $\\triangle MAB \\sim \\triangle MCA$ (g.g) $\\Rightarrow \\frac{MA}{MC} = \\frac{MB}{MA} \\Rightarrow MA^2 = MB \\cdot MC$.',
        level: 'Sở HN',
      },
    ],
    linkedLab: {
      labId: 'circle',
      presetId: 'tu-giac-noi-tiep',
      label: 'Kéo điểm kiểm chứng 180° trong Lab Đường tròn',
    },
  },

  'so-15': {
    topicId: 'so-15',
    targetTrack: 'both',
    intuition15s:
      'Trong rất nhiều bài hình khó, đề không hề nhắc đến chữ "trực tâm" — mà chỉ giấu kín bằng hai đường vuông góc cắt nhau (như $OM \\perp AB$ và tiếp tuyến vuông góc bán kính)! Khi $5$ điểm cùng nhìn một đoạn $OM$ dưới góc $90^\\circ$, cả $5$ điểm lập tức rơi cùng lúc lên đường tròn đường kính $OM$!',
    whyFormulaWorks:
      'Từ điểm $M$ ngoài $(O)$ kẻ hai tiếp tuyến $MA, MB$ và cát tuyến $MCD$ có trung điểm $I$ của dây $CD$: ta có ngay $\\widehat{MAO} = \\widehat{MBO} = \\widehat{MIO} = 90^\\circ$ (do $OI \\perp CD$). Cả ba đỉnh $A, B, I$ cùng nhìn đoạn $MO$ dưới góc $90^\\circ$ nên $5$ điểm $M, A, I, O, B$ đồng viên trên đường tròn đường kính $MO$!',
    triggers: [
      'Thấy trung điểm $I$ của một dây cung $CD$ không đi qua tâm $O$ → nối ngay $OI$ để có góc vuông $\\widehat{OIC} = 90^\\circ$ (bắt 5 điểm đồng viên!).',
      'Thấy hai đường cao trong một tam giác cắt nhau tại một điểm $K$ → nối ngay đỉnh thứ ba qua $K$ để thu thêm đường vuông góc thứ ba (trực tâm ẩn!).',
      'Đề hỏi chứng minh $MI$ là phân giác của $\\widehat{AIB}$ → khai thác ngay $5$ điểm đồng viên $M, A, I, O, B$ cùng $MA = MB \\Rightarrow \\widehat{MIA} = \\widehat{MIB}$.',
    ],
    preconditions: [
      'Khi chứng minh $5$ điểm đồng viên, phải chỉ ra tất cả $3$ đỉnh ($A, B, I$) đều nằm trên CÙNG MỘT đường tròn đường kính $MO$ (chứ không chỉ chứng minh rời rạc $2$ tứ giác nội tiếp khác nhau!).',
      'Cẩn thận vị trí đặc biệt: nếu cát tuyến $MCD$ đi qua tâm $O$ thì trung điểm $I$ trùng $O$, nên khi dùng $OI \\perp CD$ cần ghi giả thiết $CD$ không đi qua $O$.',
    ],
    falseTriggers: [
      {
        cue: 'Chứng minh $M, A, O, B$ nội tiếp đường tròn $1$ và $M, I, O, B$ nội tiếp đường tròn $2$ rồi bỏ qua bước khẳng định hai đường tròn đó TRÙNG NHAU',
        whyTrap: 'Barem yêu cầu chỉ rõ cả $5$ điểm cùng thuộc đường tròn đường kính $MO$ (vì cùng đi qua 3 điểm $M, O, B$ không thẳng hàng hoặc cùng cách trung điểm $MO$ một khoảng $MO/2$).',
        doInstead: 'Chứng minh 1 mạch: gọi $E$ là trung điểm $MO$, suy ra $EA = EB = EI = EM = EO = \\frac{MO}{2}$.',
      },
    ],
    keyLemmas: [
      '\\widehat{MAO} = \\widehat{MBO} = \\widehat{MIO} = 90^\\circ \\Rightarrow M, A, I, O, B \\text{ cùng thuộc đường tròn đường kính } MO',
      'MA = MB \\text{ trên đường tròn } (MO) \\Rightarrow \\widehat{AIM} = \\widehat{BIM} \\; (IM \\text{ là phân giác } \\widehat{AIB})',
      'OA^2 = OH \\cdot OM \\quad \\text{và} \\quad MA^2 = MH \\cdot OM = MC \\cdot MD \\quad (H = MO \\cap AB)',
    ],
    workedExample: {
      title: 'Mô hình 5 điểm đồng viên kinh điển (Sở HN & Vòng 1 KHTN)',
      problem:
        'Từ điểm $M$ nằm ngoài $(O)$ kẻ hai tiếp tuyến $MA, MB$ ($A, B$ là tiếp điểm) và cát tuyến $MCD$ không đi qua $O$ ($C$ nằm giữa $M$ và $D$). Gọi $I$ là trung điểm của $CD$. Chứng minh $5$ điểm $M, A, I, O, B$ cùng thuộc một đường tròn và $IM$ là tia phân giác của $\\widehat{AIB}$.',
      steps: [
        {
          expr: 'I \\text{ là trung điểm dây } CD \\text{ (không qua } O\\text{)} \\Rightarrow OI \\perp CD \\Rightarrow \\widehat{MIO} = 90^\\circ',
          why: 'Áp dụng tính chất đường kính đi qua trung điểm của dây không đi qua tâm thì vuông góc với dây ấy.',
        },
        {
          expr: 'MA, MB \\text{ là tiếp tuyến của } (O) \\Rightarrow \\widehat{MAO} = \\widehat{MBO} = 90^\\circ',
          why: 'Tiếp tuyến luôn vuông góc với bán kính tại tiếp điểm.',
        },
        {
          expr: '\\text{Gọi } E \\text{ là trung điểm } MO \\Rightarrow EA = EB = EI = EM = EO = \\frac{MO}{2}',
          why: 'Ba tam giác vuông $MAO, MBO, MIO$ có chung cạnh huyền $MO$ nên trung điểm $E$ của $MO$ cách đều cả $5$ điểm $M, A, I, O, B$.',
          warn: 'Cách gọi trung điểm $E$ là cách trình bày chuẩn mực nhất theo GDPT 2018, không bao giờ bị trừ điểm.',
        },
        {
          expr: 'MA = MB \\text{ (tính chất 2 tiếp tuyến cắt nhau)} \\Rightarrow \\text{cung } MA = \\text{cung } MB \\text{ trên } (E) \\Rightarrow \\widehat{AIM} = \\widehat{BIM}',
          why: 'Trên đường tròn $(E)$ đi qua $5$ điểm, hai dây bằng nhau căng hai cung bằng nhau, suy ra hai góc nội tiếp chắn hai cung đó bằng nhau!',
        },
      ],
      finalCheck:
        'Kiểm tra thêm hệ quả quen thuộc: nối $AI$ cắt $(O)$ tại $K$ thì $BK \\parallel CD$ (vì trên $(E)$ có $\\widehat{AIM} = \\widehat{ABM}$ cùng chắn cung $AM$, trên $(O)$ có $\\widehat{ABM} = \\widehat{AKB}$ cùng chắn cung $AB$, suy ra $\\widehat{AIM} = \\widehat{AKB}$ ở vị trí đồng vị/so le trong $\\Rightarrow BK \\parallel CD$!).',
    },
    rubricTraps: [
      'Quên nêu giả thiết $CD$ không đi qua $O$ khi suy ra $OI \\perp CD$ (-0,25đ).',
      'Khẳng định $5$ điểm đồng viên mà không chỉ rõ chúng nằm trên CÙNG MỘT đường tròn đường kính $MO$.',
      'Nhầm lẫn đường tròn $(O)$ ban đầu với đường tròn phụ $(E)$ đường kính $MO$ khi đọc góc nội tiếp!',
    ],
    examScaling: {
      soHaNoi:
        'Mô hình 2 tiếp tuyến + 1 cát tuyến + trung điểm dây cung là "vua của các đề thi thử Hà Nội" — thuộc nhuần nhuyễn $5$ điểm đồng viên là chạm ngay $2{,}5 - 3{,}0$đ hình.',
      chuyenKhtn:
        'Là cấu hình xuất phát của Bài `hh-3` (Phương tích & Tứ giác MCOD) và `hh-4` (Hàng điểm điều hòa).',
    },
    practiceHints: [
      {
        problem:
          'Trong mô hình trên, gọi $H = MO \\cap AB$. Chứng minh $OH \\cdot OM = OC^2$ và tứ giác $CHOD$ nội tiếp.',
        hint1: 'Tam giác vuông $MAO$ có đường cao $AH$ nên $OA^2 = OH \\cdot OM$, mà $OA = OC$.',
        hint2: 'Từ $MC \\cdot MD = MA^2 = MH \\cdot MO$ suy ra $\\triangle MHC \\sim \\triangle MDO$ (c.g.c), từ đó suy ra góc ngoài bằng góc đối trong.',
        solution:
          'Vì $MA = MB, OA = OB$ nên $MO \\perp AB$ tại $H$. Trong $\\triangle MAO$ vuông tại $A$ đường cao $AH$: $MA^2 = MH \\cdot MO$ và $OA^2 = OH \\cdot OM$. Vì $OA = OC$ nên $OH \\cdot OM = OC^2$. Mặt khác $MC \\cdot MD = MA^2 = MH \\cdot MO \\Rightarrow \\frac{MC}{MO} = \\frac{MH}{MD}$. Kết hợp $\\widehat{CMH}$ chung suy ra $\\triangle MHC \\sim \\triangle MDO$ (c.g.c) $\\Rightarrow \\widehat{MHC} = \\widehat{MDO}$, nên tứ giác $CHOD$ nội tiếp.',
        level: 'Cận Chuyên',
      },
    ],
    linkedLab: {
      labId: 'circle',
      presetId: 'hai-tiep-tuyen-khtn',
      label: 'Kéo M kiểm chứng MA² = MC·MD trong Lab Đường tròn',
    },
  },

  'so-16': {
    topicId: 'so-16',
    targetTrack: 'so_hn',
    intuition15s:
      'Câu V Sở HN hay hỏi bài toán doanh thu hoặc chi phí tối ưu gắn với thực tế. Chỉ cần lập hàm bậc hai $f(x) = -ax^2 + bx + c$ rồi ép hằng đẳng thức $-a(x - x_0)^2 + M \\le M$; nếu $x$ bắt buộc nguyên mà $x_0$ lẻ, hãy kiểm tra ngay hai số nguyên sát hai bên $x_0$.',
    whyFormulaWorks:
      'Hàm bậc hai $f(x) = -a(x - x_0)^2 + M$ với $a > 0$ có đồ thị đối xứng quanh đỉnh $x = x_0$: càng gần $x_0$ thì $(x - x_0)^2$ càng nhỏ nên $f(x)$ càng lớn! Vì vậy khi $x \\in \\mathbb{Z}$, giá trị lớn nhất chắc chắn rơi vào số nguyên gần $x_0$ nhất (tức là $\\lfloor x_0 \\rfloor$ hoặc $\\lceil x_0 \\rceil$).',
    triggers: [
      'Đề nói "giá vé $p_0$, bán được $q_0$ vé; cứ tăng giá thêm $a$ đồng thì lượng khách giảm $b$ người" → gọi $x$ là số lần tăng giá, lập doanh thu $R(x) = (p_0 + ax)(q_0 - bx)$.',
      'Đề cho chi phí sản xuất mỗi món là $c_0$ và hỏi LỢI NHUẬN lớn nhất → nhớ lấy (Giá bán $-$ Chi phí) nhân với Số lượng, ĐỪNG tính nhầm sang Doanh thu!',
      'Đề có ràng buộc biến nguyên dương ($x \\in \\mathbb{N}^*$) và đỉnh $x_0$ không nguyên → so sánh $|x - x_0|$ ở hai mốc nguyên kề $x_0$.',
    ],
    preconditions: [
      'Đọc cực kỹ phân biệt DOANH THU ($= \\text{Giá} \\times \\text{Lượng}$) với LỢI NHUẬN ($= (\\text{Giá} - \\text{Vốn}) \\times \\text{Lượng}$).',
      'Viết rõ miền chặn của biến $x$ (ví dụ lượng khách $q_0 - bx > 0$, giá bán $> \\text{vốn}$, và $x \\in \\mathbb{N}$ nếu đếm theo đợt nguyên).',
    ],
    falseTriggers: [
      {
        cue: 'Tính đỉnh parabol ra $x_0 = 6{,}5$ rồi kết luận giá trị lớn nhất đạt tại $x = 6{,}5$ khi $x$ là số lần tăng giá nguyên (hoặc số xe nguyên)',
        whyTrap: 'Không thể thuê $6{,}5$ chiếc xe! Mất ngay $0{,}25$đ cuối cùng.',
        doInstead: 'Lập luận: vì $x \\in \\mathbb{Z}$ nên $|x - 6{,}5| \\ge 0{,}5 \\Rightarrow (x - 6{,}5)^2 \\ge 0{,}25$, dấu "=" tại $x = 6$ hoặc $x = 7$.',
      },
      {
        cue: 'Gặp $x$ bị giới hạn bởi điều kiện thực tế $x \\le 5$ trong khi đỉnh parabol ở tận $x_0 = 8$',
        whyTrap: 'Đỉnh $x = 8$ nằm ngoài miền cho phép $x \\le 5$!',
        doInstead: 'Trên miền $x \\le 5 < 8$, ta có $8 - x \\ge 3 \\Rightarrow (x - 8)^2 \\ge 9$, cực đại rơi đúng tại biên $x = 5$.',
      },
    ],
    keyLemmas: [
      '-a(x - x_0)^2 + M \\le M \\quad (a > 0)',
      'x \\in \\mathbb{Z},\\; x_0 = k + \\frac{1}{2} \\Rightarrow (x - x_0)^2 \\ge \\frac{1}{4} \\; (\\text{dấu "=" tại } x = k \\text{ hoặc } x = k+1)',
    ],
    workedExample: {
      title: 'Câu V Sở HN: Tối ưu lợi nhuận rạp chiếu phim (biến nguyên)',
      problem:
        'Một cửa hàng bán mỗi chiếc ba lô giá $300$ nghìn đồng (giá nhập $180$ nghìn đồng), trung bình bán được $40$ chiếc/tuần. Nếu cứ giảm giá $10$ nghìn đồng mỗi chiếc thì lượng bán tăng thêm $5$ chiếc/tuần. Hỏi nên bán giá bao nhiêu để lợi nhuận mỗi tuần đạt lớn nhất (biết mức giảm là bội nguyên của $10$ nghìn đồng)?',
      steps: [
        {
          expr: '\\text{Gọi } x \\in \\mathbb{N} \\text{ là số lần giảm } 10\\text{ nghìn đồng } (0 \\le x < 12 \\text{ để giá bán } > 180)',
          why: 'Đặt ẩn theo số bước giảm giá giúp hai biểu thức giá và sản lượng đều là hàm bậc nhất cực gọn.',
        },
        {
          expr: '\\text{Lãi mỗi chiếc: } (300 - 10x) - 180 = 120 - 10x; \\quad \\text{Số lượng: } 40 + 5x',
          why: 'Tách rõ lãi trên 1 sản phẩm (phải trừ vốn $180$!) và tổng số lượng bán ra.',
          warn: 'Rất dễ quên trừ giá vốn $180$ nghìn đồng và tính nhầm sang doanh thu.',
        },
        {
          expr: 'L(x) = (120 - 10x)(40 + 5x) = -50x^2 + 200x + 4800 = -50(x - 2)^2 + 5000',
          why: 'Khai triển rồi gom hằng đẳng thức $-50(x - 2)^2 + 5000$ để thấy ngay đỉnh parabol tại $x = 2$.',
        },
        {
          expr: '-50(x - 2)^2 + 5000 \\le 5000. \\text{ Dấu "=" khi } x = 2 \\in \\mathbb{N} \\Rightarrow \\text{Giá bán: } 300 - 20 = 280\\text{ nghìn đồng}',
          why: 'Kiểm tra $x = 2$ thuộc miền điều kiện, tính lại giá bán thực tế $280$ nghìn đồng (không kết luận nhầm là $2$!).',
        },
      ],
      finalCheck:
        'Thử lân cận: $x=1 \\Rightarrow 110 \\cdot 45 = 4950$; $x=2 \\Rightarrow 100 \\cdot 50 = 5000$; $x=3 \\Rightarrow 90 \\cdot 55 = 4950$. Lợi nhuận tối đa đúng $5$ triệu đồng/tuần tại giá $280$ nghìn đồng.',
    },
    rubricTraps: [
      'Nhầm Doanh thu với Lợi nhuận (quên trừ giá vốn) (-0,5đ).',
      'Trả lời giá trị ẩn phụ $x = 2$ mà quên quy đổi ra giá bán thực tế $280$ nghìn đồng (-0,25đ).',
      'Khi đỉnh $x_0$ lẻ mà ẩn phải nguyên, quên chứng minh $(x - x_0)^2 \\ge d_{\\min}^2$ mà chỉ đoán mò.',
    ],
    examScaling: {
      soHaNoi:
        'Câu V ($0{,}5$đ) đề Sở HN 2025–2026 rất chuộng tối ưu kinh tế/thực tế bậc hai — thực chất dễ ăn điểm hơn nhiều so với BĐT thuần đại số nếu biết đặt ẩn gọn.',
      chuyenKhtn:
        'Kết hợp với tối ưu rời rạc trên tập số nguyên và hàm mục tiêu bậc hai trong tổ hợp.',
    },
    practiceHints: [
      {
        problem:
          'Cho $f(x) = -2x^2 + 11x + 5$ với $x \\in \\mathbb{Z}$. Tìm giá trị lớn nhất của $f(x)$.',
        hint1: 'Ép hằng đẳng thức: $f(x) = -2\\left(x - \\frac{11}{4}\\right)^2 + \\frac{161}{8}$. Đỉnh $x_0 = 2{,}75$ không nguyên.',
        hint2: 'Với $x \\in \\mathbb{Z}$, khoảng cách $|x - 2{,}75|$ nhỏ nhất bằng $0{,}25$ đạt tại $x = 3$.',
        solution:
          'Ta có $f(x) = -2(x - 2{,}75)^2 + 20{,}125$. Vì $x \\in \\mathbb{Z}$ nên hoặc $x \\le 2 \\Rightarrow |x - 2{,}75| \\ge 0{,}75$, hoặc $x \\ge 3 \\Rightarrow |x - 2{,}75| \\ge 0{,}25$. Do đó $(x - 2{,}75)^2 \\ge 0{,}25^2 = 0{,}0625 \\Rightarrow f(x) \\le -2(0{,}0625) + 20{,}125 = 20$. Dấu "=" khi $x = 3$. Vậy $\\max f(x) = 20$.',
        level: 'Sở HN',
      },
    ],
  },

  'so-17': {
    topicId: 'so-17',
    targetTrack: 'both',
    intuition15s:
      'Nếu bạn có $40\\text{ m}$ lưới rào để quây một khu vườn hình chữ nhật sát bờ tường (chỉ cần rào $3$ mặt: $2$ rộng $x$ và $1$ dài $y$, tức $2x + y = 40$), muốn diện tích $S = xy$ lớn nhất thì mẹo vàng là: chia đều $40\\text{ m}$ thành HAI nửa bằng nhau cho $2x$ và $y$ ($2x = y = 20 \\Rightarrow x = 10, y = 20$)! Mọi bài tối ưu hình học lớp 9 đều chỉ dùng AM-GM hoặc hằng đẳng thức bậc hai.',
    whyFormulaWorks:
      'Với tổng $ax + by = C$ không đổi ($a, b, x, y > 0$), ta nhân hằng số vào $S = xy$ để viết $ab \\cdot S = (ax)(by)$. Theo BĐT AM-GM, $(ax)(by) \\le \\left(\\frac{ax + by}{2}\\right)^2 = \\frac{C^2}{4}$, dấu "=" đạt được đúng lúc hai số hạng trong tổng bằng nhau ($ax = by = \\frac{C}{2}$).',
    triggers: [
      'Đề cho rào mảnh vườn sát tường ($2x + y = L$), hoặc chia thành $k$ chuồng sát nhau ($(k+1)x + y = L$) hỏi diện tích lớn nhất → áp AM-GM cho đúng hai cụm $(k+1)x$ và $y$!',
      'Đề cho tấm tôn hình chữ nhật kích thước $a \\times b$ cắt $4$ góc hình vuông cạnh $x$ gập thành hộp không nắp → thể tích $V(x) = x(a - 2x)(b - 2x)$, cân bằng trọng số dùng AM-GM $3$ số (hoặc ép $a = b$ với tấm tôn vuông).',
      'Đề cho dây thép uốn thành khung cửa gồm hình chữ nhật + nửa đường tròn phía trên → biểu diễn $y$ theo $R$ rồi ép hằng đẳng thức bậc hai ẩn $R$.',
    ],
    preconditions: [
      'Ghi rõ điều kiện dương của các kích thước ($x > 0, y > 0$ và $2x < \\min(a, b)$ nếu cắt góc).',
      'Kiểm tra xem dấu "=" tìm được có rơi đúng vào khoảng hình học hợp lệ hay không.',
    ],
    falseTriggers: [
      {
        cue: 'Thấy $2x + y = 40$ rồi kết luận diện tích lớn nhất khi hình là hình vuông ($x = y = 40/3$)',
        whyTrap: 'Chỉ khi rào ĐỦ 4 mặt ($2x + 2y = 40$) thì hình vuông mới tối ưu! Khi rào 3 mặt sát tường ($2x + y = 40$), ta có $2x = y = 20$, diện tích $200\\text{ m}^2$ lớn hơn nhiều so với hình vuông cạnh $40/3$ ($177{,}8\\text{ m}^2$).',
        doInstead: 'Luôn áp dụng AM-GM theo ĐÚNG hệ số trong tổng: $(2x) \\cdot y \\le \\left(\\frac{2x+y}{2}\\right)^2$.',
      },
    ],
    keyLemmas: [
      'ab \\le \\left(\\frac{a + b}{2}\\right)^2 \\quad (\\text{dấu "=" khi } a = b)',
      'abc \\le \\left(\\frac{a + b + c}{3}\\right)^3 \\quad (a, b, c > 0; \\text{ dấu "=" khi } a = b = c)',
    ],
    workedExample: {
      title: 'Cắt 4 góc tấm bìa vuông gấp hộp không nắp thể tích lớn nhất',
      problem:
        'Từ một tấm bìa hình vuông cạnh $12\\text{ cm}$, người ta cắt bỏ ở bốn góc bốn hình vuông bằng nhau cạnh $x\\text{ (cm)}$ rồi gấp lên thành một chiếc hộp hình hộp chữ nhật không nắp. Tìm $x$ để thể tích chiếc hộp đạt giá trị lớn nhất.',
      steps: [
        {
          expr: '\\text{Điều kiện: } 0 < x < 6. \\quad \\text{Cạnh đáy hộp: } 12 - 2x, \\quad \\text{Chiều cao: } x',
          why: 'Mỗi cạnh tấm bìa bị cắt hai đầu $x$ nên còn $12 - 2x > 0 \\Rightarrow x < 6$.',
        },
        {
          expr: 'V(x) = x(12 - 2x)^2 = \\frac{1}{4} \\cdot (4x) \\cdot (12 - 2x) \\cdot (12 - 2x)',
          why: 'Nhân $4$ vào $x$ (và chia $4$ ra ngoài) để tổng $3$ thừa số $4x + (12-2x) + (12-2x) = 24$ TRIỆT TIÊU SẠCH biến $x$!',
          warn: 'Phải chọn hệ số $4$ chứ không phải $2$ vì có HAI thừa số $(12 - 2x)$ mang tổng $-4x$.',
        },
        {
          expr: 'V(x) \\le \\frac{1}{4} \\left(\\frac{4x + (12 - 2x) + (12 - 2x)}{3}\\right)^3 = \\frac{1}{4} \\cdot 8^3 = 128\\text{ (cm}^3\\text{)}',
          why: 'Áp dụng BĐT AM-GM cho $3$ số dương $4x, 12-2x, 12-2x$.',
        },
        {
          expr: '\\text{Dấu "=" xảy ra } \\Leftrightarrow 4x = 12 - 2x \\Leftrightarrow 6x = 12 \\Leftrightarrow x = 2\\text{ cm (thỏa mãn } 0 < x < 6)',
          why: 'Tìm $x$ làm ba số hạng bằng nhau và đối chiếu điều kiện hình học.',
        },
      ],
      finalCheck:
        'Thử $x = 2$: $V = 2 \\cdot 8^2 = 128\\text{ cm}^3$. Thử $x = 1$: $V = 1 \\cdot 10^2 = 100$. Thử $x = 3$: $V = 3 \\cdot 6^2 = 108$. Đạt đỉnh tuyệt đối tại $x = 2\\text{ cm}$!',
    },
    rubricTraps: [
      'Áp dụng AM-GM 3 số mà quên chứng minh cả 3 thừa số đều dương ($0 < x < 6$) (-0,25đ).',
      'Không tìm cách cân bằng hệ số để tổng $3$ thừa số thành hằng số, dẫn đến vế phải vẫn dính biến $x$.',
      'Quên dùng 100% phương pháp sơ cấp (tuyệt đối không dùng đạo hàm cấp 3 trong bài thi vào 10!).',
    ],
    examScaling: {
      soHaNoi:
        'Kỹ thuật ghép hệ số AM-GM 2 số & 3 số là vũ khí tối thượng giải Câu V hình học thực tế trong đúng 6 dòng viết tay.',
      chuyenKhtn:
        'Là cầu nối trực tiếp sang chuyên đề `ds-6` (AM-GM cân bằng trọng số tại điểm rơi) và bài cực trị Câu 4 KHTN.',
    },
    practiceHints: [
      {
        problem:
          'Bác nông dân dùng $60\\text{ m}$ lưới rào thành $2$ chuồng hình chữ nhật bằng nhau ghép sát cạnh vào một bức tường thẳng (cần $3$ vách ngăn vuông góc tường dài $x$ và $1$ mặt song song tường dài $y$). Tìm $x, y$ để tổng diện tích hai chuồng lớn nhất.',
        hint1: 'Tổng chiều dài lưới là $3x + y = 60$, tổng diện tích là $S = xy$.',
        hint2: 'Viết $3S = (3x)\\cdot y \\le \\left(\\frac{3x+y}{2}\\right)^2 = 900$.',
        solution:
          'Với $x, y > 0$ và $3x + y = 60$, áp dụng AM-GM: $3S = (3x)y \\le \\left(\\frac{3x + y}{2}\\right)^2 = 30^2 = 900 \\Rightarrow S \\le 300\\text{ m}^2$. Dấu "=" khi $3x = y = 30 \\Leftrightarrow x = 10\\text{ m}, y = 30\\text{ m}$.',
        level: 'Sở HN',
      },
    ],
    linkedLab: {
      labId: 'inequality',
      presetId: 'cauchy-co-ban',
      label: 'Thử cân bằng tích cực đại trong Lab BĐT',
    },
  },
};
