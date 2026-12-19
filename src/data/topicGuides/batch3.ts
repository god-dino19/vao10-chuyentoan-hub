import type { TopicEasyGuide } from './types';

export const TOPIC_GUIDES_BATCH_3: Record<string, TopicEasyGuide> = {
  'sh-5': {
    topicId: 'sh-5',
    targetTrack: 'khtn',
    intuition15s:
      'Gặp phương trình nghiệm nguyên bậc hai hai ẩn kiểu $x^2 + xy + y^2 = 7$ hay $2x^2 - 2xy + y^2 - 4x + 2y = 0$, đừng đoán mò! Coi $x$ là ẩn chính, $y$ là tham số rồi tính biệt thức $\\Delta_x$: vì $x$ phải là số thực (và hữu tỉ), $\\Delta_x$ vừa phải $\\ge 0$ (để chặn $y$ vào đúng vài số nguyên!) vừa phải là số chính phương $k^2$, còn dạng $A^2 - B^2 = K$ thì tách thẳng thành tích ước số $(A - B)(A + B) = K$!',
    whyFormulaWorks:
      'Mọi tam thức bậc hai $ax^2 + bx + c = 0$ ($a \\ne 0$) có nghiệm nguyên khi và chỉ khi $x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a} \\in \\mathbb{Z}$, điều này kéo theo hai điều kiện cần cực mạnh: $\\Delta \\ge 0$ (thường chặn được $y$ trong một đoạn hữu hạn nếu hệ số bậc hai của $y$ trong $\\Delta$ mang dấu âm!) và $\\Delta = k^2$. Đồng thời mọi phương trình $ax^2 + bxy + cy^2 + \\dots = 0$ sau khi nhân $4a$ đều ép gọn được về hiệu hai bình phương.',
    triggers: [
      'Thấy phương trình bậc hai hai ẩn $x, y$ có dạng tổng bình phương dương (hệ số $y^2$ trong $\\Delta_x$ âm) → lập $\\Delta_x \\ge 0$ để chặn ngay khoảng hữu hạn của $y$!',
      'Thấy phương trình có thể gom nhóm thành $(ax + by + c)^2 - (dx + ey + f)^2 = K$ → phân tích hiệu hai bình phương và lập bảng ước của $K$ (chú ý tính cùng chẵn lẻ!).',
      'Thấy $xy + ax + by = c$ → cộng thêm $ab$ hai vế để ép thành $(x + b)(y + a) = c + ab$.',
    ],
    preconditions: [
      'Khi dùng $\\Delta_x \\ge 0$ tìm ra tập giá trị $y$ hữu hạn, BẮT BUỘC thay ngược từng giá trị $y$ vào giải $x$ và kiểm tra $x$ có thực sự NGUYÊN không (nhiều giá trị cho $\\Delta_x = k^2$ nhưng $\\frac{-b \\pm k}{2a}$ lại ra phân số!).',
      'Khi lập bảng ước của $(A - B)(A + B) = K$, luôn nhớ $A - B$ và $A + B$ phải **cùng tính chẵn lẻ** để rút bớt nửa bảng trường hợp.',
    ],
    falseTriggers: [
      {
        cue: 'Tính $\\Delta_x = 12 - 3y^2 \\ge 0 \\Rightarrow y \\in \\{-2, -1, 0, 1, 2\\}$ rồi dừng lại không giải $x$',
        whyTrap: 'Mỗi giá trị $y$ cần kiểm tra xem $\\Delta_x$ có là số chính phương và $x$ có nguyên không (ví dụ $y = 1 \\Rightarrow \\Delta_x = 9$ nhưng cần chia cho $2a$).',
        doInstead: 'Thử đủ từng giá trị $y$ và ghi rõ cặp nghiệm $(x; y)$ thỏa mãn ở bước kết luận.',
      },
    ],
    keyLemmas: [
      'ax^2 + bx + c = 0 \\text{ có nghiệm nguyên} \\Rightarrow \\Delta = b^2 - 4ac \\ge 0 \\text{ và } \\Delta = k^2 \\; (k \\in \\mathbb{N})',
      'A^2 - B^2 = K \\Leftrightarrow (A - B)(A + B) = K \\quad (A - B \\equiv A + B \\pmod 2)',
    ],
    workedExample: {
      title: 'Giải PT nghiệm nguyên bậc hai bằng biệt thức Δ_x ≥ 0 (KHTN)',
      problem:
        'Tìm tất cả các cặp số nguyên $(x; y)$ thỏa mãn $x^2 + 2y^2 + 2xy - 4x - 6y + 5 = 0$.',
      steps: [
        {
          expr: 'x^2 + 2(y - 2)x + (2y^2 - 6y + 5) = 0',
          why: 'Sắp xếp phương trình theo ẩn chính $x$, coi $y$ là tham số để tính biệt thức thu gọn $\\Delta\'_x$.',
        },
        {
          expr: '\\Delta\'_x = (y - 2)^2 - (2y^2 - 6y + 5) = (y^2 - 4y + 4) - 2y^2 + 6y - 5 = -y^2 + 2y - 1 = -(y - 1)^2',
          why: 'Khai triển tường minh từng hạng tử của $\\Delta\'_x$ để thấy dấu âm trước $y^2$ khóa chặt giá trị của $y$.',
        },
        {
          expr: '\\Delta\'_x \\ge 0 \\Leftrightarrow -(y - 1)^2 \\ge 0 \\Leftrightarrow (y - 1)^2 = 0 \\Leftrightarrow y = 1',
          why: 'Vì bình phương luôn không âm nên $-(y - 1)^2 \\ge 0$ chỉ xảy ra duy nhất khi $y = 1$.',
        },
        {
          expr: '\\text{Thay } y = 1: \\quad x^2 - 2x + 1 = 0 \\Leftrightarrow (x - 1)^2 = 0 \\Leftrightarrow x = 1',
          why: 'Thế $y = 1$ trở lại phương trình gốc để tìm giá trị nguyên duy nhất $x = 1$.',
          warn: 'Kiểm tra lại: thực chất PT gốc là $(x + y - 2)^2 + (y - 1)^2 = 0$, hoàn toàn khớp nghiệm $(1; 1)$.',
        },
      ],
      finalCheck:
        'Thử $(x; y) = (1; 1)$: $1 + 2 + 2 - 4 - 6 + 5 = 0$ (đúng tuyệt đối).',
    },
    rubricTraps: [
      'Quên kiểm tra lại điều kiện $x \\in \\mathbb{Z}$ sau khi lọc được hữu hạn giá trị $y$ từ $\\Delta_x \\ge 0$.',
      'Khi giải $A^2 - B^2 = K$ quên xét cả các cặp ước âm của $K$ nếu đề hỏi nghiệm nguyên $\\mathbb{Z}$ (-0,25đ).',
      'Sai dấu khi gom nhóm phương trình bậc hai theo ẩn $x$.',
    ],
    examScaling: {
      soHaNoi:
        'Ít gặp dạng tổng quát nhưng dạng ép nhân tử $(x+b)(y+a)=K$ đôi khi xuất hiện ở bài nâng cao.',
      chuyenKhtn:
        'Phương pháp "ăn chắc điểm" nhất cho Câu 2.1 PT nghiệm nguyên bậc hai Vòng 1 & Vòng 2 KHTN.',
    },
    practiceHints: [
      {
        problem:
          'Tìm tất cả các cặp số nguyên $(x; y)$ thỏa mãn $x^2 - y^2 + 2x - 4y = 10$.',
        hint1: 'Gom hằng đẳng thức cho riêng $x$ và riêng $y$: $(x^2 + 2x + 1) - (y^2 + 4y + 4) = 10 + 1 - 4$.',
        hint2: 'Đưa về $(x + 1)^2 - (y + 2)^2 = 7 \\Leftrightarrow (x - y - 1)(x + y + 3) = 7$.',
        solution:
          'Viết lại $(x + 1)^2 - (y + 2)^2 = 7 \\Leftrightarrow (x - y - 1)(x + y + 3) = 7$. Xét 4 cặp ước của $7$: $(1; 7) \\Rightarrow (x; y) = (3; 1)$; $(7; 1) \\Rightarrow (3; -5)$; $(-1; -7) \\Rightarrow (-5; -5)$; $(-7; -1) \\Rightarrow (-5; 1)$. Vậy có 4 nghiệm nguyên: $(3; 1), (3; -5), (-5; 1), (-5; -5)$.',
        level: 'KHTN',
      },
    ],
    linkedLab: {
      labId: 'number-theory',
      presetId: 'pt-nghiem-nguyen-khtn',
      label: 'Mở Xưởng PT Nghiệm nguyên trong Lab Số học',
    },
  },

  'sh-6': {
    topicId: 'sh-6',
    targetTrack: 'khtn',
    intuition15s:
      'Định lý Fermat nhỏ nói một điều kỳ diệu: với mọi số nguyên tố $p$ và số nguyên $a$ không chia hết cho $p$, sau đúng $p - 1$ bước nhân liên tiếp trên đồng hồ mod $p$, lũy thừa $a^{p-1}$ CHẮC CHẮN quay về đúng vạch số $1$! Từ đó suy ra một "sát chiêu" khét tiếng của đề KHTN: nếu một số nguyên tố dạng $p = 4k + 3$ chia hết cho tổng hai bình phương $a^2 + b^2$ thì $p$ BẮT BUỘC phải chia hết cho cả $a$ lẫn $b$!',
    whyFormulaWorks:
      'Với $p = 4k + 3$ nguyên tố, giả sử ngược lại $p \\nmid a$ (kéo theo $p \\nmid b$). Khi đó từ $a^2 \\equiv -b^2 \\pmod p$, ta nâng cả hai vế lên lũy thừa lẻ $2k + 1 = \\frac{p - 1}{2}$: vế trái thành $a^{p-1} \\equiv 1 \\pmod p$ (theo Fermat nhỏ), còn vế phải thành $(-1)^{2k+1} b^{p-1} \\equiv -1 \\pmod p$, suy ra $1 \\equiv -1 \\pmod p \\Rightarrow p \\mid 2$, vô lý vì $p$ lẻ!',
    triggers: [
      'Đề có tổng hai bình phương $a^2 + b^2$ chia hết cho một số $M$ mà bạn thấy $M$ có ước nguyên tố dạng $4k + 3$ (như $3, 7, 11, 19, 23, 2027$...) → gọi ngay **Bổ đề ước nguyên tố $4k + 3$** để suy ra $p \\mid a$ và $p \\mid b$!',
      'Đề cho $x^2 + 1 = y^3 - 8$ hay $x^2 + 4 = y^3 + 1$ (một vế là $x^2 + 1$ hoặc $x^2 + 4$, vế kia phân tích ra thừa số dạng $4k + 3$) → dùng bổ đề $4k+3$ chứng minh vô nghiệm nguyên trong 6 dòng!',
      'Đề yêu cầu rút gọn lũy thừa bậc lớn $a^N \\bmod p$ với $p$ nguyên tố (hoặc mod $m$ bằng định lý Euler $\\varphi(m)$) → hạ số mũ theo chu kỳ $p - 1$ (hoặc $\\varphi(m)$).',
    ],
    preconditions: [
      'Khi áp dụng định lý Fermat nhỏ $a^{p-1} \\equiv 1 \\pmod p$ BẮT BUỘC kiểm tra $p$ là số nguyên tố VÀ $\\gcd(a, p) = 1$ (nếu không phải dùng dạng $a^p \\equiv a \\pmod p$).',
      'Khi dùng bổ đề ước nguyên tố $p = 4k + 3$ trong bài thi KHTN, hãy **chứng minh lại gọn trong 4 dòng** bằng Fermat nhỏ thay vì chỉ trích tên bổ đề để không bao giờ bị trừ điểm!',
    ],
    falseTriggers: [
      {
        cue: 'Thấy $5 \\mid (a^2 + b^2)$ rồi suy ra $5 \\mid a$ và $5 \\mid b$',
        whyTrap: 'Sai hoàn toàn vì $5 = 4 \\cdot 1 + 1$ (dạng $4k+1$), không phải $4k+3$! Ví dụ $5 \\mid (1^2 + 2^2)$ nhưng $5 \\nmid 1, 5 \\nmid 2$.',
        doInstead: 'Chỉ kiểm tra tính chất "chia hết cho cả $a$ và $b$" với ước nguyên tố dạng **$p = 4k + 3$** (hoặc chứng minh bằng mod $4$ cho số có dạng $4k+3$ luôn tồn tại ít nhất 1 ước nguyên tố dạng $4k+3$).',
      },
    ],
    keyLemmas: [
      'p \\text{ nguyên tố},\\; \\gcd(a, p) = 1 \\Rightarrow a^{p-1} \\equiv 1 \\pmod p \\quad (\\text{Fermat nhỏ})',
      '\\gcd(a, m) = 1 \\Rightarrow a^{\\varphi(m)} \\equiv 1 \\pmod m \\quad (\\text{Euler})',
      'p = 4k + 3 \\text{ nguyên tố và } p \\mid (a^2 + b^2) \\Rightarrow p \\mid a \\text{ và } p \\mid b',
    ],
    workedExample: {
      title: 'Chứng minh phương trình y³ = x² + 5 vô nghiệm nguyên bằng ước nguyên tố 4k + 3',
      problem:
        'Chứng minh rằng phương trình $y^3 = x^2 + 5$ không có nghiệm nguyên $(x; y)$.',
      steps: [
        {
          expr: '\\text{Nếu } y \\text{ chẵn } \\Rightarrow y^3 \\equiv 0 \\pmod 4, \\text{ khi đó } x \\text{ lẻ } \\Rightarrow x^2 + 5 \\equiv 1 + 1 = 2 \\pmod 4 \\text{ (vô lý)}',
          why: 'Loại ngay trường hợp $y$ chẵn bằng phép xét đồng dư mod $4$, suy ra bắt buộc $y$ lẻ và $x$ chẵn.',
        },
        {
          expr: 'x \\text{ chẵn } \\Rightarrow x^2 \\equiv 0 \\pmod 4 \\Rightarrow y^3 = x^2 + 5 \\equiv 1 \\pmod 4 \\Rightarrow y \\equiv 1 \\pmod 4',
          why: 'Vì $y$ lẻ mà $y^3 \\equiv 1 \\pmod 4$, ta suy ra duy nhất $y \\equiv 1 \\pmod 4$ (vì nếu $y \\equiv 3 \\pmod 4$ thì $y^3 \\equiv 3 \\pmod 4$).',
        },
        {
          expr: 'x^2 + 4 = y^3 - 1 = (y - 1)(y^2 + y + 1)',
          why: 'Trừ $1$ ở cả hai vế của $x^2 + 5 = y^3$ để vế trái thành tổng hai bình phương $x^2 + 2^2$, còn vế phải tách nhân tử $(y - 1)(y^2 + y + 1)$.',
        },
        {
          expr: 'y \\equiv 1 \\pmod 4 \\Rightarrow y^2 + y + 1 \\equiv 1 + 1 + 1 = 3 \\pmod 4 \\Rightarrow \\exists\\, p \\text{ nguyên tố dạng } 4k + 3 \\text{ sao cho } p \\mid (y^2 + y + 1) \\mid (x^2 + 2^2)',
          why: 'Vì $y^2 + y + 1 = (y + \\frac{1}{2})^2 + \\frac{3}{4} > 0$ và chia $4$ dư $3$ nên nó phải có ít nhất một ước nguyên tố $p \\equiv 3 \\pmod 4$. Theo bổ đề $4k+3$, $p \\mid x$ và $p \\mid 2 \\Rightarrow p = 2$, vô lý vì $p$ lẻ!',
          warn: 'Luôn kiểm tra $y^2 + y + 1 > 0$ trước khi khẳng định nó có ước nguyên tố dạng $4k + 3$!',
        },
      ],
      finalCheck:
        'Mọi bước xét đồng dư mod $4$, phân tích $x^2 + 2^2 = (y-1)(y^2+y+1)$ và áp dụng bổ đề $p = 4k+3$ đều khớp chặt chẽ, chứng minh trọn vẹn phương trình vô nghiệm nguyên.',
    },
    rubricTraps: [
      'Quên chứng minh $y^2 + y + 1 > 0$ (dương) trước khi khẳng định nó có ước nguyên tố dạng $4k + 3$.',
      'Không chứng minh lại bổ đề $p = 4k+3$ chia hết $a^2 + b^2$ trong bài thi KHTN (-0,25đ).',
      'Áp dụng Fermat nhỏ quên kiểm tra điều kiện $\\gcd(a, p) = 1$.',
    ],
    examScaling: {
      soHaNoi:
        'Không nằm trong đề công lập Sở HN.',
      chuyenKhtn:
        'Là chuyên đề phân loại mạnh (mức $8{,}5 - 9{,}5$) ở Câu 2 Vòng 2 KHTN: chỉ cần cộng/trừ hằng số tạo $x^2 + c^2 = (y \\pm d)(y^2 \\mp dy + d^2)$ là phá đảo phương trình Mordell.',
    },
    practiceHints: [
      {
        problem:
          'Chứng minh phương trình $x^2 + 1 = 7y$ không có nghiệm nguyên $(x; y)$.',
        hint1: 'Vì $7 = 4 \\cdot 1 + 3$ là số nguyên tố dạng $4k + 3$ và $7 \\mid (x^2 + 1^2)$.',
        hint2: 'Dùng định lý Fermat nhỏ: nâng $x^2 \\equiv -1 \\pmod 7$ lên mũ lẻ $3$.',
        solution:
          'Giả sử tồn tại $(x; y) \\in \\mathbb{Z}^2$ sao cho $x^2 + 1 = 7y$. Suy ra $x^2 \\equiv -1 \\pmod 7$ nên $7 \\nmid x$. Theo định lý Fermat nhỏ, $x^6 \\equiv 1 \\pmod 7$. Mặt khác $x^6 = (x^2)^3 \\equiv (-1)^3 = -1 \\pmod 7$. Từ đó $1 \\equiv -1 \\pmod 7 \\Rightarrow 7 \\mid 2$ (vô lý). Vậy phương trình vô nghiệm nguyên.',
        level: 'KHTN',
      },
    ],
    linkedLab: {
      labId: 'number-theory',
      presetId: 'dong-ho-mod-7',
      label: 'Kiểm chứng Fermat nhỏ trên Đồng hồ mod 7',
    },
  },

  'sh-7': {
    topicId: 'sh-7',
    targetTrack: 'khtn',
    intuition15s:
      'Ký hiệu $v_p(n)$ đơn giản chỉ là "đếm xem số $n$ chứa bao nhiêu thừa số nguyên tố $p$" (ví dụ $v_2(24) = 3$ vì $24 = 2^3 \\cdot 3$). Bổ đề nâng số mũ (LTE) là chiếc kính hiển vi siêu tốc cho biết ngay số mũ của $p$ trong hiệu hai lũy thừa $a^n - b^n$: với $p$ lẻ và $p \\mid (a - b)$, ta chỉ việc CỘNG hai số mũ lại: $v_p(a^n - b^n) = v_p(a - b) + v_p(n)$!',
    whyFormulaWorks:
      'Viết $a^n - b^n = (a - b)(a^{n-1} + a^{n-2}b + \\dots + b^{n-1})$. Khi $a \\equiv b \\pmod p$ và $p \\nmid a$, từng số hạng trong ngoặc thứ hai đều đồng dư với $a^{n-1} \\pmod p$, nên tổng $n$ số hạng đó đồng dư với $n \\cdot a^{n-1} \\pmod p$. Bằng quy nạp theo bậc của $p$ trong $n$, ta chứng minh được chính xác lượng thừa số $p$ phát sinh thêm đúng bằng $v_p(n)$ (riêng $p = 2$ cần cẩn thận khi $n$ chẵn vì xuất hiện thêm $v_2(a + b) - 1$)!',
    triggers: [
      'Đề cho $p^k \\mid (a^n - b^n)$ hoặc hỏi tìm số mũ lớn nhất của $2$ chia hết cho $3^{2^k} - 1$ → gọi ngay **Bổ đề LTE** (hoặc tự khai triển hiệu hai bình phương liên tiếp với $p = 2$).',
      'Đề cho phương trình mũ $x^n - y^n = p^k$ hoặc $2^n \\mid (3^m - 1)$ → lấy $v_p$ hai vế để chuyển phương trình mũ thành phương trình cộng số mũ cực nhẹ!',
      'Đề hỏi số chữ số $0$ tận cùng của $n!$ hoặc bậc $v_p(n!)$ → dùng công thức Legendre $v_p(n!) = \\lfloor n/p \\rfloor + \\lfloor n/p^2 \\rfloor + \\dots$.',
    ],
    preconditions: [
      'LUÔN kiểm tra ĐỦ 3 điều kiện trước khi bấm LTE: (1) $p$ nguyên tố; (2) $p \\mid (a - b)$; (3) $p \\nmid a$ và $p \\nmid b$!',
      'Với $p = 2$: công thức chuẩn là $v_2(a^n - b^n) = v_2(a - b) + v_2(a + b) + v_2(n) - 1$ khi $n$ chẵn (còn nếu $4 \\mid (a - b)$ thì vẫn dùng công thức đơn giản $v_2(a - b) + v_2(n)$).',
      'Với tổng $a^n + b^n$: chỉ dùng LTE khi **$n$ LẺ** (lúc đó viết $a^n - (-b)^n$ với $p \\mid (a + b)$)!',
    ],
    falseTriggers: [
      {
        cue: 'Áp dụng công thức $v_2(a^n - b^n) = v_2(a - b) + v_2(n)$ cho $a = 3, b = 1, n = 2$',
        whyTrap: '$v_2(3^2 - 1^2) = v_2(8) = 3$, nhưng công thức sai trên chỉ cho $v_2(2) + v_2(2) = 1 + 1 = 2$ (thiếu mất $1$ vì $3 - 1 = 2$ chưa chia hết cho $4$)!',
        doInstead: 'Với $p = 2$ và $n$ chẵn, luôn dùng $v_2(a^n - b^n) = v_2(a - b) + v_2(a + b) + v_2(n) - 1$, hoặc phân tích trực tiếp $(a - b)(a + b)\\dots$!',
      },
    ],
    keyLemmas: [
      'p \\text{ nguyên tố lẻ},\\; p \\mid (a-b),\\; p \\nmid ab \\Rightarrow v_p(a^n - b^n) = v_p(a - b) + v_p(n)',
      'a, b \\text{ lẻ},\\; n \\text{ chẵn} \\Rightarrow v_2(a^n - b^n) = v_2(a - b) + v_2(a + b) + v_2(n) - 1',
      'v_p(n!) = \\sum_{k \\ge 1} \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor \\quad (\\text{Công thức Legendre})',
    ],
    workedExample: {
      title: 'Đếm bậc v₂ của 3^(2^k) − 1 không nhảy bước (KHTN Vòng 2)',
      problem:
        'Với mọi số nguyên dương $k$, hãy tìm số mũ lớn nhất của $2$ chia hết cho $A_k = 3^{2^k} - 1$ (tức tính $v_2(3^{2^k} - 1)$) bằng hai cách: phân tích sơ cấp và đối chiếu bằng LTE.',
      steps: [
        {
          expr: 'A_k = 3^{2^k} - 1 = (3 - 1)(3 + 1)(3^2 + 1)(3^4 + 1)\\cdots(3^{2^{k-1}} + 1)',
          why: 'Áp dụng liên tiếp hằng đẳng thức hiệu hai bình phương $x^2 - 1 = (x - 1)(x + 1)$ để tách hết các thừa số.',
        },
        {
          expr: 'v_2(3 - 1) = v_2(2) = 1; \\quad v_2(3 + 1) = v_2(4) = 2',
          why: 'Đếm trực tiếp số thừa số $2$ trong hai nhân tử đầu tiên.',
        },
        {
          expr: '\\text{Với mọi } j \\ge 1: \\; 3^{2^j} = (3^{2^{j-1}})^2 \\equiv 1 \\pmod 4 \\Rightarrow 3^{2^j} + 1 \\equiv 2 \\pmod 4 \\Rightarrow v_2(3^{2^j} + 1) = 1',
          why: 'Mọi bình phương số lẻ đều chia $4$ dư $1$, nên cộng thêm $1$ chỉ chia hết cho $2$ mà không chia hết cho $4$ — mỗi nhân tử từ $(3^2+1)$ đến $(3^{2^{k-1}}+1)$ đóng góp ĐÚNG một thừa số $2$!',
          warn: 'Có đúng $k - 1$ nhân tử dạng $(3^{2^j} + 1)$ (từ $j = 1$ đến $j = k - 1$).',
        },
        {
          expr: 'v_2(A_k) = 1 + 2 + (k - 1) \\cdot 1 = k + 2',
          why: 'Cộng toàn bộ số mũ của $2$ lại thu $k + 2$. Đối chiếu LTE: $v_2(3-1) + v_2(3+1) + v_2(2^k) - 1 = 1 + 2 + k - 1 = k + 2$ (khớp hoàn toàn!).',
        },
      ],
      finalCheck:
        'Thử $k = 1$: $3^2 - 1 = 8 = 2^3 \\Rightarrow v_2 = 3 = 1 + 2$. Thử $k = 2$: $3^4 - 1 = 80 = 2^4 \\cdot 5 \\Rightarrow v_2 = 4 = 2 + 2$. Chuẩn xác!',
    },
    rubricTraps: [
      'Dùng công thức LTE trong phòng thi KHTN mà không chứng minh lại (nên trình bày kèm bước phân tích nhân tử hoặc quy nạp ngắn nếu dùng cho $p = 2$).',
      'Quên trừ $1$ trong công thức $v_2(a^n - b^n)$ khi $n$ chẵn (-0,5đ).',
      'Áp dụng LTE cho $a^n + b^n$ khi $n$ CHẴN (khi $n$ chẵn, $p \\mid (a+b)$ không áp dụng được LTE!).',
    ],
    examScaling: {
      soHaNoi:
        'Không thi trong đề công lập Sở HN.',
      chuyenKhtn:
        'Vũ khí hạng nặng của Câu 2 phân loại Vòng 2 KHTN: giúp giải gọn các bài chia hết lũy thừa kiểu $2^n \\mid (a^m - 1)$ hay $p^k \\mid (a^n - b^n)$.',
    },
    practiceHints: [
      {
        problem:
          'Tìm số nguyên dương $n$ nhỏ nhất sao cho $3^n - 1$ chia hết cho $2^{10}$.',
        hint1: 'Nếu $n$ lẻ thì $3^n - 1 \\equiv 3 - 1 = 2 \\pmod 4$, không thể chia hết cho $4$. Vậy $n$ phải chẵn.',
        hint2: 'Áp dụng $v_2(3^n - 1) = v_2(3-1) + v_2(3+1) + v_2(n) - 1 = v_2(n) + 2 \\ge 10$.',
        solution:
          'Vì $3^n - 1 \\;\\vdots\\; 2^{10} \\Rightarrow n$ phải chẵn (nếu $n$ lẻ thì $3^n - 1 \\equiv 2 \\pmod 4$). Khi $n$ chẵn, theo công thức LTE cho $p = 2$: $v_2(3^n - 1) = v_2(3 - 1) + v_2(3 + 1) + v_2(n) - 1 = 1 + 2 + v_2(n) - 1 = v_2(n) + 2$. Yêu cầu bài toán tương đương $v_2(n) + 2 \\ge 10 \\Leftrightarrow v_2(n) \\ge 8 \\Leftrightarrow 2^8 \\mid n$. Vậy $n$ nhỏ nhất là $2^8 = 256$.',
        level: 'KHTN',
      },
    ],
    linkedLab: {
      labId: 'number-theory',
      presetId: 'dem-uoc-co-ban',
      label: 'Xem phân tích thừa số nguyên tố trong Lab Số học',
    },
  },

  'sh-8': {
    topicId: 'sh-8',
    targetTrack: 'khtn',
    intuition15s:
      'Với phương trình phân thức đối xứng như $\\frac{1}{x} + \\frac{1}{y} + \\frac{1}{z} = 1$, chỉ cần sắp thứ tự $1 \\le x \\le y \\le z$ để chặn biến nhỏ nhất. Còn với $a^2 + b^2 + 1 = kab$ (**Vieta Jumping**), chọn nghiệm $(a, b)$ có $a + b$ nhỏ nhất rồi thay $a$ bởi nghiệm thứ hai $a\' = kb - a$ để kéo tổng giảm xuống tìm mâu thuẫn hoặc giá trị $k$.',
    whyFormulaWorks:
      'Trong phương trình đối xứng theo $a$ và $b$ có dạng bậc hai theo $a$: $a^2 - (kb)a + (b^2 + c) = 0$. Nếu $(a, b)$ là nghiệm nguyên dương với $a \\ge b$, theo định lý Vi-ét nghiệm thứ hai $a\'$ thỏa đồng thời $a\' = kb - a \\in \\mathbb{Z}$ và $a\' = \\frac{b^2 + c}{a} > 0$ (nếu $c \\ge 0$). Nếu $a\' < a$ thì $(a\', b)$ là nghiệm mới có tổng nhỏ hơn — trái với giả sử chọn $(a, b)$ nhỏ nhất!',
    triggers: [
      'Đề cho $\\frac{1}{x} + \\frac{1}{y} + \\frac{1}{z} = \\frac{p}{q}$ với $x, y, z \\in \\mathbb{N}^*$ → giả sử $x \\le y \\le z$, chặn ngay $\\frac{p}{q} \\le \\frac{3}{x}$!',
      'Đề cho $ab \\mid (a^2 + b^2 + c)$ hoặc $(ab + 1) \\mid (a^2 + b^2)$ với $a, b \\in \\mathbb{N}^*$ và yêu cầu chứng minh thương $k$ là số chính phương (hoặc tìm $k$) → bật ngay **Bước nhảy Vi-ét (Vieta Jumping)**!',
    ],
    preconditions: [
      'Trong Bước nhảy Vi-ét, BẮT BUỘC kiểm tra hai điều về nghiệm nhảy $a\'$: (1) $a\'$ là SỐ NGUYÊN (dùng công thức tổng $a\' = kb - a$); (2) $a\'$ DƯƠNG hay $\\ge 0$ (dùng công thức tích $a\' = \\frac{b^2 + c}{a}$ hoặc đánh giá giá trị tam thức $f(a)$ tại $a = 0, b$)!',
      'Khi sắp thứ tự $x \\le y \\le z$ cho phương trình đối xứng, sau khi giải xong phải **hoán vị lại đủ các bộ $(x; y; z)$** ở dòng kết luận!',
    ],
    falseTriggers: [
      {
        cue: 'Trong Bước nhảy Vi-ét chỉ chỉ ra $a\' < a$ mà quên chứng minh $a\' > 0$ (nếu $a\' = 0$ thì bộ $(0, b)$ không thuộc $\\mathbb{N}^*$ hoặc cho thẳng $k$!)',
        whyTrap: 'Chính tại $a\' = 0$ là nơi phát sinh ra $k = b^2$ (số chính phương) trong bài toán IMO 1988 kinh điển $(ab+1) \\mid (a^2+b^2)$!',
        doInstead: 'Xét đủ $3$ khả năng của $a\'$: $a\' < 0$ (loại bằng dấu tam thức $f(a\')$), $a\' = 0$ (chốt ngay $k$), và $a\' > 0$ (so sánh $a\' < a$ gây mâu thuẫn với tính nhỏ nhất của $a + b$).',
      },
    ],
    keyLemmas: [
      'x \\le y \\le z \\; (\\text{dương}) \\Rightarrow \\frac{1}{x} + \\frac{1}{y} + \\frac{1}{z} \\le \\frac{3}{x}',
      '\\text{Vieta Jumping cho } a^2 - kba + b^2 - k = 0: \\quad a + a\' = kb \\in \\mathbb{Z},\\; a \\cdot a\' = b^2 - k',
    ],
    workedExample: {
      title: 'Bước nhảy Vi-ét chứng minh thương k = 3 cho bài toán chia hết (KHTN)',
      problem:
        'Cho hai số nguyên dương $a, b$ thỏa mãn $k = \\frac{a^2 + b^2 + 1}{ab}$ là một số nguyên dương. Chứng minh $k = 3$.',
      steps: [
        {
          expr: 'a^2 - kab + b^2 + 1 = 0',
          why: 'Quy đồng đưa về phương trình bậc hai đối xứng theo hai biến $a, b$.',
        },
        {
          expr: '\\text{Cố định } k, \\text{ chọn cặp nghiệm nguyên dương } (a, b) \\text{ có tổng } a + b \\text{ NHỎ NHẤT. Do đối xứng, giả sử } a \\ge b \\ge 1',
          why: 'Áp dụng nguyên lý cực hạn (mọi tập khác rỗng các số nguyên dương đều có phần tử nhỏ nhất).',
        },
        {
          expr: '\\text{Coi đây là PT bậc hai ẩn } t: \\; t^2 - (kb)t + (b^2 + 1) = 0. \\text{ Gọi nghiệm thứ hai là } a\': \\; a\' = kb - a \\in \\mathbb{Z}, \\; a\' = \\frac{b^2 + 1}{a} > 0',
          why: 'Nhờ Vi-ét, $a\'$ vừa nguyên vừa dương nên $(a\', b)$ cũng là một cặp nghiệm nguyên dương thỏa mãn cùng giá trị $k$!',
        },
        {
          expr: '\\text{Vì } a + b \\text{ nhỏ nhất nên } a\' \\ge a \\Rightarrow \\frac{b^2 + 1}{a} \\ge a \\Rightarrow b^2 + 1 \\ge a^2',
          why: 'Khởi động bất đẳng thức khóa cứng $a$ và $b$: vì $a \\ge b$ nên $a^2 \\ge b^2$, kết hợp $a^2 \\le b^2 + 1$ chỉ có thể $a = b$ (vì $b^2 + 1$ không thể là số chính phương khác $b^2$ khi $b \\ge 1$)!',
          warn: 'Chú ý kiểm tra: khi $b \\ge 1$ thì $b^2 < b^2 + 1 < (b + 1)^2$, nên $a^2 \\le b^2 + 1$ ép buộc $a = b$!',
        },
        {
          expr: 'a = b \\Rightarrow k = \\frac{2b^2 + 1}{b^2} = 2 + \\frac{1}{b^2} \\in \\mathbb{Z} \\Rightarrow b = 1 \\Rightarrow k = 3',
          why: 'Thay $a = b$ vào công thức $k$ để chốt duy nhất $b = 1$ và $k = 3$.',
        },
      ],
      finalCheck:
        'Thử $(a, b) = (1, 1) \\Rightarrow k = 3$; $(2, 1) \\Rightarrow k = (4+1+1)/2 = 3$; $(5, 2) \\Rightarrow k = (25+4+1)/10 = 3$. Mọi nghiệm đều cho đúng $k = 3$!',
    },
    rubricTraps: [
      'Quên chứng minh $a\' > 0$ (phải dùng tích $a\\cdot a\'$ chứ không chỉ nói $a\' \\in \\mathbb{Z}$) (-0,25đ).',
      'Khi giải phương trình phân thức đối xứng $\\frac{1}{x} + \\frac{1}{y} + \\frac{1}{z} = 1$, quên liệt kê các hoán vị sau khi đã giả sử $x \\le y \\le z$.',
      'Không chứng minh tại sao $a^2 \\le b^2 + 1$ với $a \\ge b \\ge 1$ suy ra $a = b$.',
    ],
    examScaling: {
      soHaNoi:
        'Không nằm trong đề công lập Sở HN.',
      chuyenKhtn:
        'Kỹ thuật biểu tượng của vòng 2 KHTN và đề thi HSG Quốc gia — gặp dạng $ab \\mid (a^2 + b^2 + c)$ là nhớ ngay Bước nhảy Vi-ét.',
    },
    practiceHints: [
      {
        problem:
          'Tìm tất cả các bộ số nguyên dương $(x; y; z)$ thỏa mãn $\\frac{1}{x} + \\frac{1}{y} + \\frac{1}{z} = 1$.',
        hint1: 'Giả sử $1 \\le x \\le y \\le z$, khi đó $1 = \\frac{1}{x} + \\frac{1}{y} + \\frac{1}{z} \\le \\frac{3}{x} \\Rightarrow x \\in \\{2; 3\\}$ (vì $x = 1$ loại).',
        hint2: 'Với $x = 2$, chặn tiếp $\\frac{1}{2} = \\frac{1}{y} + \\frac{1}{z} \\le \\frac{2}{y} \\Rightarrow y \\in \\{3; 4\\}$.',
        solution:
          'Không mất tổng quát giả sử $1 \\le x \\le y \\le z$. Ta có $x \\ge 2$ và $1 \\le \\frac{3}{x} \\Rightarrow x \\in \\{2; 3\\}$.\n- Nếu $x = 3$: $\\frac{1}{y} + \\frac{1}{z} = \\frac{2}{3} \\le \\frac{2}{y} \\Rightarrow y \\le 3$, mà $y \\ge 3$ nên $y = 3, z = 3$.\n- Nếu $x = 2$: $\\frac{1}{y} + \\frac{1}{z} = \\frac{1}{2} \\le \\frac{2}{y} \\Rightarrow y \\in \\{3; 4\\}$. Với $y = 3 \\Rightarrow z = 6$; với $y = 4 \\Rightarrow z = 4$.\nKết luận: $(x; y; z)$ là các hoán vị của $(3; 3; 3), (2; 4; 4), (2; 3; 6)$.',
        level: 'KHTN',
      },
    ],
    linkedLab: {
      labId: 'number-theory',
      presetId: 'pt-nghiem-nguyen-khtn',
      label: 'Luyện kỹ thuật nghiệm nguyên trong Lab Số học',
    },
  },

  'sh-9a': {
    topicId: 'sh-9a',
    targetTrack: 'khtn',
    intuition15s:
      'Cấp số nguyên $\\text{ord}_m(a)$ chỉ đơn giản là **độ dài một vòng quay đầu tiên** để lũy thừa $a^k$ trên đồng hồ mod $m$ chạm về số $1$! Ví dụ trên đồng hồ mod $7$, $2^1 = 2, 2^2 = 4, 2^3 = 1$, nên $\\text{ord}_7(2) = 3$. Và quy tắc vàng chỉ có một dòng: mọi số mũ $n$ làm $a^n \\equiv 1 \\pmod m$ BẮT BUỘC phải là **bội của cấp $d = \\text{ord}_m(a)$**!',
    whyFormulaWorks:
      'Đặt $d = \\text{ord}_m(a)$ là số nguyên dương nhỏ nhất sao cho $a^d \\equiv 1 \\pmod m$. Nếu $a^n \\equiv 1 \\pmod m$, chia có dư $n = dq + r$ ($0 \\le r < d$). Khi đó $1 \\equiv a^n = (a^d)^q \\cdot a^r \\equiv a^r \\pmod m$. Nếu $r > 0$ sẽ mâu thuẫn với tính nhỏ nhất của $d$! Vậy bắt buộc $r = 0$, tức $d \\mid n$. Đặc biệt từ Fermat nhỏ $a^{p-1} \\equiv 1 \\pmod p$ suy ra ngay $\\text{ord}_p(a) \\mid (p - 1)$!',
    triggers: [
      'Đề cho ước nguyên tố $p$ chia hết cho $a^n - 1$ (đặc biệt $p \\mid (2^q - 1)$ với $q$ nguyên tố, hay $p \\mid (a^{2^k} + 1)$) → gọi $d = \\text{ord}_p(a)$ để chứng minh $d = q$ (hoặc $d = 2^{k+1}$), rồi dùng $d \\mid (p - 1)$ suy ra dạng của $p$!',
      'Đề chứng minh mọi ước nguyên tố của số Fermat $F_k = 2^{2^k} + 1$ có dạng $2^{k+1}m + 1$ → gọi $d = \\text{ord}_p(2)$!',
      'Đề chứng minh $n \\mid \\varphi(a^n - 1)$ → dùng tính chất $\\text{ord}_{a^n - 1}(a) = n$!',
    ],
    preconditions: [
      'Chỉ tồn tại $\\text{ord}_m(a)$ khi $\\gcd(a, m) = 1$ (bắt buộc kiểm tra $p \\nmid a$ trước khi định nghĩa $\\text{ord}_p(a)$!).',
      'Khi dùng tính chất $d \\mid n$ từ $a^n \\equiv 1 \\pmod m$ ở kỳ thi KHTN, chỉ cần viết 3 dòng phép chia có dư $n = dq + r$ để lời giải tự khép kín $100\\%$.',
    ],
    falseTriggers: [
      {
        cue: 'Từ $a^n \\equiv -1 \\pmod p$ suy ra ngay $\\text{ord}_p(a) = 2n$',
        whyTrap: 'Chưa chắc! $a^{2n} \\equiv 1 \\pmod p$ chỉ cho biết $d \\mid 2n$ VÀ $d \\nmid n$ (chứ không nhất thiết $d = 2n$, ví dụ nếu $n = 6$ thì $d$ có thể là $4$ hoặc $12$)!',
        doInstead: 'Chỉ khi $n = 2^k$ (lũy thừa của $2$) thì $d \\mid 2^{k+1}$ và $d \\nmid 2^k$ mới ép duy nhất $d = 2^{k+1}$!',
      },
    ],
    keyLemmas: [
      'd = \\text{ord}_m(a) \\text{ và } a^n \\equiv 1 \\pmod m \\Leftrightarrow d \\mid n',
      'd = \\text{ord}_p(a) \\Rightarrow d \\mid (p - 1) \\quad (p \\text{ nguyên tố},\\; p \\nmid a)',
      'p \\mid (a^{2^k} + 1) \\; (p \\text{ lẻ}) \\Rightarrow \\text{ord}_p(a) = 2^{k+1} \\Rightarrow 2^{k+1} \\mid (p - 1)',
    ],
    workedExample: {
      title: 'Dùng ord_p(2) chứng minh dạng ước nguyên tố của số Mersenne & Fermat',
      problem:
        'Cho $q$ là số nguyên tố lẻ và $p$ là một ước nguyên tố bất kỳ của $2^q - 1$. Chứng minh rằng $p \\equiv 1 \\pmod{2q}$.',
      steps: [
        {
          expr: 'p \\mid (2^q - 1) \\Rightarrow 2^q \\equiv 1 \\pmod p \\text{ và } p \\text{ là số nguyên tố lẻ } (\\text{vì } 2^q - 1 \\text{ lẻ})',
          why: 'Khẳng định $\\gcd(2, p) = 1$ để cấp $d = \\text{ord}_p(2)$ tồn tại.',
        },
        {
          expr: '\\text{Đặt } d = \\text{ord}_p(2). \\text{ Vì } 2^q \\equiv 1 \\pmod p \\text{ nên } d \\mid q',
          why: 'Áp dụng tính chất cơ bản nhất của cấp số nguyên: mọi số mũ đưa về $1$ đều chia hết cho $d$.',
        },
        {
          expr: '\\text{Vì } q \\text{ nguyên tố nên } d \\in \\{1; q\\}. \\text{ Nếu } d = 1 \\Rightarrow 2^1 \\equiv 1 \\pmod p \\Rightarrow p \\mid 1 \\text{ (vô lý)}. \\text{ Vậy } d = q',
          why: 'Loại $d = 1$ để khóa cứng $\\text{ord}_p(2) = q$.',
        },
        {
          expr: '\\text{Theo Fermat nhỏ: } 2^{p-1} \\equiv 1 \\pmod p \\Rightarrow d \\mid (p - 1) \\Rightarrow q \\mid (p - 1). \\text{ Mà } p - 1 \\text{ chẵn và } \\gcd(2, q) = 1 \\Rightarrow 2q \\mid (p - 1)',
          why: 'Kết hợp tính chẵn của $p - 1$ với $q \\mid (p - 1)$ (do $q$ nguyên tố lẻ nên $\\gcd(2, q) = 1$) để chốt $p \\equiv 1 \\pmod{2q}$.',
          warn: 'Rất hay quên bước kết hợp $\\gcd(2, q) = 1$ để nâng từ $q \\mid (p - 1)$ lên $2q \\mid (p - 1)$!',
        },
      ],
      finalCheck:
        'Thử $q = 11$: $2^{11} - 1 = 2047 = 23 \\cdot 89$. Cả $23 = 22\\cdot 1 + 1$ lẫn $89 = 22\\cdot 4 + 1$ đều $\\equiv 1 \\pmod{22}$ (đúng tuyệt đối!).',
    },
    rubricTraps: [
      'Quên kiểm tra $p \\nmid a$ trước khi gọi $d = \\text{ord}_p(a)$.',
      'Từ $a^n \\equiv -1 \\pmod p$ suy vội $d = 2n$ khi $n$ không phải lũy thừa của $2$ (-0,5đ).',
      'Quên loại trường hợp $d = 1$ khi $d \\mid q$.',
    ],
    examScaling: {
      soHaNoi:
        'Không xuất hiện trong đề công lập Sở HN.',
      chuyenKhtn:
        'Là một trong những công cụ phân loại sắc bén nhất Câu 2 Vòng 2 KHTN: gần như mọi bài về ước nguyên tố của $a^n \\pm 1$ đều mở khóa bằng $\\text{ord}_p(a)$.',
    },
    practiceHints: [
      {
        problem:
          'Chứng minh rằng mọi ước nguyên tố $p$ của $2^{16} + 1$ đều chia $32$ dư $1$.',
        hint1: 'Từ $p \\mid (2^{16} + 1)$ có $2^{16} \\equiv -1 \\pmod p$, bình phương lên thu $2^{32} \\equiv 1 \\pmod p$.',
        hint2: 'Gọi $d = \\text{ord}_p(2)$: ta có $d \\mid 32$ nhưng $d \\nmid 16$, nên $d$ duy nhất bằng $32$.',
        solution:
          'Vì $2^{16} + 1$ lẻ nên $p$ là số nguyên tố lẻ, suy ra $\\gcd(2, p) = 1$. Đặt $d = \\text{ord}_p(2)$. Ta có $2^{16} \\equiv -1 \\pmod p \\Rightarrow 2^{32} \\equiv 1 \\pmod p$, nên $d \\mid 32 = 2^5$. Nếu $d \\mid 16$ thì $2^{16} \\equiv 1 \\pmod p$, mâu thuẫn với $2^{16} \\equiv -1 \\pmod p$ (vì $p$ lẻ nên $1 \\not\\equiv -1 \\pmod p$). Do đó $d = 32$. Theo Fermat nhỏ $2^{p-1} \\equiv 1 \\pmod p$ suy ra $32 = d \\mid (p - 1)$, tức $p \\equiv 1 \\pmod{32}$.',
        level: 'KHTN',
      },
    ],
    linkedLab: {
      labId: 'number-theory',
      presetId: 'dong-ho-mod-7',
      label: 'Xem trực quan chu kỳ ord trên Đồng hồ đồng dư',
    },
  },

  'sh-9b': {
    topicId: 'sh-9b',
    targetTrack: 'khtn',
    intuition15s:
      '**Định lý Thặng dư Trung Hoa (CRT)** cho phép dựng một số nguyên $x$ thỏa đồng thời nhiều điều kiện số dư theo các modulo đôi một nguyên tố cùng nhau. Còn **Lùi vô hạn Fermat** chứng minh vô nghiệm bằng cách chỉ ra từ một nghiệm nguyên dương $(x, y, z)$ ta luôn chia xuống được nghiệm nhỏ hơn $(x/p, y/p, z/p)$ mãi mãi — vô lý.',
    whyFormulaWorks:
      'Với hai mô-đun nguyên tố cùng nhau $\\gcd(m, n) = 1$, theo Bézout tồn tại $u, v \\in \\mathbb{Z}$ sao cho $mu + nv = 1$; khi đó $x = a \\cdot nv + b \\cdot mu$ tự động thỏa $x \\equiv a \\pmod m$ và $x \\equiv b \\pmod n$. Còn nguyên lý Lùi vô hạn dựa trực tiếp vào tính chất cơ bản của $\\mathbb{N}^*$: mọi tập khác rỗng các số nguyên dương đều có phần tử nhỏ nhất (không thể có dãy giảm ngặt vô hạn $x_1 > x_2 > x_3 > \\dots > 0$).',
    triggers: [
      'Đề yêu cầu chứng minh tồn tại $k$ số nguyên liên tiếp mà mỗi số đều chia hết cho bình phương một số nguyên tố (hoặc là hợp số đặc biệt) → dựng hệ đồng dư với các bình phương số nguyên tố phân biệt $p_1^2, p_2^2, \\dots, p_k^2$ rồi áp **CRT**!',
      'Đề cho phương trình thuần nhất bậc hai/bậc ba dạng $x^2 + y^2 = 3z^2$ hay $x^3 + 2y^3 + 4z^3 = 0$ hỏi nghiệm nguyên → chứng minh $3 \\mid x, y, z$ (hoặc $2 \\mid x, y, z$) rồi dùng **Lùi vô hạn Fermat** suy ra nghiệm duy nhất $(0, 0, 0)$!',
    ],
    preconditions: [
      'Trong CRT, kiểm tra kỹ các mô-đun $m_1, m_2, \\dots, m_k$ phải **đôi một nguyên tố cùng nhau** ($\\gcd(m_i, m_j) = 1$ với mọi $i \\ne j$).',
      'Trong Lùi vô hạn Fermat, PHẢI xét riêng nghiệm tầm thường $(0; 0; 0)$ trước rồi mới giả sử tồn tại nghiệm khác $(0; 0; 0)$ và chọn nghiệm có $|x| + |y| + |z|$ NHỎ NHẤT dương!',
    ],
    falseTriggers: [
      {
        cue: 'Áp dụng Lùi vô hạn Fermat cho $x^2 + y^2 = 3z^2$ rồi kết luận "phương trình vô nghiệm nguyên"',
        whyTrap: 'Bỏ quên mất nghiệm tầm thường $(x; y; z) = (0; 0; 0)$ vẫn thỏa mãn phương trình!',
        doInstead: 'Kết luận chính xác: phương trình có **nghiệm nguyên duy nhất** $(x; y; z) = (0; 0; 0)$.',
      },
    ],
    keyLemmas: [
      '\\text{CRT: } \\gcd(m_i, m_j) = 1 \\; (i \\ne j) \\Rightarrow \\text{hệ } x \\equiv a_i \\pmod{m_i} \\text{ luôn có nghiệm duy nhất mod } \\prod m_i',
      '\\text{Lùi vô hạn: Chọn nghiệm } (x_0, y_0, z_0) \\ne (0,0,0) \\text{ có } |x_0|+|y_0|+|z_0| \\text{ nhỏ nhất } \\rightarrow \\text{ tạo nghiệm nhỏ hơn } \\Rightarrow \\text{mâu thuẫn!}',
    ],
    workedExample: {
      title: 'Lùi vô hạn Fermat giải phương trình x³ + 2y³ + 4z³ = 0 (KHTN Vòng 2)',
      problem:
        'Tìm tất cả các bộ số nguyên $(x; y; z)$ thỏa mãn $x^3 + 2y^3 + 4z^3 = 0$.',
      steps: [
        {
          expr: '(x; y; z) = (0; 0; 0) \\text{ là một nghiệm của phương trình}',
          why: 'Chỉ ra trước nghiệm tầm thường để không bỏ sót khi phản chứng.',
        },
        {
          expr: '\\text{Giả sử tồn tại nghiệm nguyên khác } (0;0;0). \\text{ Chọn bộ nghiệm } (x_0; y_0; z_0) \\text{ có tổng } S = |x_0| + |y_0| + |z_0| > 0 \\text{ NHỎ NHẤT}',
          why: 'Khởi động nguyên lý cực hạn (dạng trình bày chuẩn, sạch và ngắn gọn nhất của Lùi vô hạn Fermat).',
        },
        {
          expr: 'x_0^3 = -2(y_0^3 + 2z_0^3) \\Rightarrow 2 \\mid x_0^3 \\Rightarrow 2 \\mid x_0 \\Rightarrow \\text{đặt } x_0 = 2x_1 \\; (x_1 \\in \\mathbb{Z})',
          why: 'Vì $2$ nguyên tố nên $2 \\mid x_0^3$ kéo theo $2 \\mid x_0$.',
        },
        {
          expr: '8x_1^3 + 2y_0^3 + 4z_0^3 = 0 \\Leftrightarrow 4x_1^3 + y_0^3 + 2z_0^3 = 0 \\Rightarrow 2 \\mid y_0 \\Rightarrow y_0 = 2y_1 \\Rightarrow 2x_1^3 + 4y_1^3 + z_0^3 = 0 \\Rightarrow z_0 = 2z_1',
          why: 'Lặp lại y hệt lập luận chia hết cho $2$ hai lần nữa để chứng minh cả $y_0$ và $z_0$ đều chẵn.',
        },
        {
          expr: 'x_1^3 + 2y_1^3 + 4z_1^3 = 0 \\text{ và } |x_1|+|y_1|+|z_1| = \\frac{S}{2} < S \\text{ (mâu thuẫn tính nhỏ nhất của } S\\text{!)}',
          why: 'Thu được nghiệm nguyên mới $(x_1; y_1; z_1)$ vẫn khác $(0; 0; 0)$ nhưng có tổng trị tuyệt đối giảm đi một nửa! Vậy nghiệm duy nhất là $(0; 0; 0)$.',
        },
      ],
      finalCheck:
        'Mọi bước chia cho $2$ đều minh bạch, có xét riêng nghiệm $(0;0;0)$ và dùng đúng nguyên lý cực hạn của số nguyên dương.',
    },
    rubricTraps: [
      'Quên nghiệm tầm thường $(0; 0; 0)$ (-0,25đ).',
      'Khi dùng CRT xây dựng $k$ số liên tiếp chia hết cho $p_i^2$, quên chọn các số nguyên tố $p_1, \\dots, p_k$ ĐÔI MỘT KHÁC NHAU để $\\gcd(p_i^2, p_j^2) = 1$.',
      'Quên giải thích vì sao $p \\mid x^3 \\Rightarrow p \\mid x$ (chỉ đúng khi $p$ là số nguyên tố!).',
    ],
    examScaling: {
      soHaNoi:
        'Không nằm trong đề công lập Sở HN.',
      chuyenKhtn:
        'Là bộ đôi kỹ thuật cao cấp chốt hạ những câu Số học khó nhất Vòng 2 KHTN (mức $9{,}5 - 10$).',
    },
    practiceHints: [
      {
        problem:
          'Tìm số nguyên dương $x$ nhỏ nhất sao cho $x$ chia $3$ dư $2$, chia $5$ dư $3$ và chia $7$ dư $2$.',
        hint1: 'Gộp trước hai điều kiện cùng số dư: $x \\equiv 2 \\pmod 3$ và $x \\equiv 2 \\pmod 7 \\Rightarrow x \\equiv 2 \\pmod{21}$.',
        hint2: 'Thử lần lượt các số $21k + 2$ ($k = 0, 1, 2, \\dots$) để tìm số đầu tiên chia $5$ dư $3$.',
        solution:
          'Vì $\\gcd(3, 7) = 1$ và $x - 2$ chia hết cho cả $3$ và $7$ nên $x = 21k + 2$ ($k \\in \\mathbb{N}$). Yêu cầu $21k + 2 \\equiv 3 \\pmod 5 \\Leftrightarrow k \\equiv 1 \\pmod 5$. Chọn $k = 1$ nhỏ nhất thu $x = 21\\cdot 1 + 2 = 23$. Kiểm tra: $23 = 3\\cdot 7 + 2 = 5\\cdot 4 + 3 = 7\\cdot 3 + 2$ (đúng!).',
        level: 'KHTN',
      },
    ],
    linkedLab: {
      labId: 'number-theory',
      presetId: 'euclid-nhanh',
      label: 'Kiểm chứng nguyên tố cùng nhau trong Lab Số học',
    },
  },

  'ds-1': {
    topicId: 'ds-1',
    targetTrack: 'khtn',
    intuition15s:
      'Gặp phương trình vô tỉ có $2$ cái căn khác nhau như $\\sqrt{x + 1}, \\sqrt{2x - 3}$ cùng một phần đa thức bên ngoài, đừng bình phương hai vế ngay (sẽ vọt lên bậc $4$ cực rối)! Hãy gọi $u = \\sqrt{A} \\ge 0, v = \\sqrt{B} \\ge 0$, rồi khử $x$ để biến phương trình ban đầu thành một phương trình đẳng cấp hoặc phân tích được nhân tử $(u - kv)(u - mv) = 0$ cực đẹp!',
    whyFormulaWorks:
      'Nếu đa thức ngoài căn là tổ hợp tuyến tính $mA + nB + c$ của hai biểu thức dưới dấu căn $A$ và $B$, thì khi đặt $u = \\sqrt{A}, v = \\sqrt{B}$, mọi hạng tử $x$ biến mất hoàn toàn, thay bằng $u^2, v^2$ và tích $uv = \\sqrt{AB}$! Biểu thức bậc hai hai ẩn theo $(u, v)$ dễ dàng tách nhân tử hơn rất nhiều lần so với nâng lũy thừa trực tiếp.',
    triggers: [
      'Thấy phương trình có cả $\\sqrt{A}, \\sqrt{B}$ và tích $\\sqrt{AB}$ → đặt $u = \\sqrt{A} \\ge 0, v = \\sqrt{B} \\ge 0$ để lộ ngay cấu trúc bậc hai theo $u, v$ (hoặc đặt $t = \\sqrt{A} + \\sqrt{B}$ khi $A + B$ là hằng số!).',
      'Thấy đa thức ngoài căn bậc $1$ theo $x$ kết hợp $\\sqrt{ax + b}$ và $\\sqrt{cx + d}$ → biểu diễn phần ngoài căn thành $m(ax + b) + n(cx + d)$ bằng phương pháp hệ số bất định!',
    ],
    preconditions: [
      'Đặt ĐKXĐ cho TẤT CẢ các biểu thức dưới dấu căn ($A \\ge 0, B \\ge 0$) ngay dòng đầu tiên.',
      'Đặt điều kiện không âm $u \\ge 0, v \\ge 0$ cho ẩn phụ, và khi giải ra $x$ phải thử lại vào ĐKXĐ (thậm chí thay trực tiếp vào PT gốc nếu có bình phương khử căn!).',
    ],
    falseTriggers: [
      {
        cue: 'Thấy $\\sqrt{x + 3} + \\sqrt{6 - x} = 3 + \\sqrt{(x+3)(6-x)}$ rồi bình phương thẳng hai vế',
        whyTrap: 'Cả hai vế đều chứa căn nên bình phương làm phát sinh tích phức tạp và dễ sai dấu.',
        doInstead: 'Đặt $t = \\sqrt{x+3} + \\sqrt{6-x} \\ge 0 \\Rightarrow t^2 = 9 + 2\\sqrt{(x+3)(6-x)}$, thế vào thu ngay phương trình bậc hai cực gọn $\\frac{t^2 - 9}{2} + 3 = t$!',
      },
    ],
    keyLemmas: [
      'u = \\sqrt{A} \\ge 0,\\; v = \\sqrt{B} \\ge 0 \\Rightarrow A = u^2,\\; B = v^2,\\; \\sqrt{AB} = uv',
      't = \\sqrt{A} + \\sqrt{B} \\Rightarrow \\sqrt{AB} = \\frac{t^2 - (A + B)}{2} \\quad (\\text{khi } A + B = \\text{hằng số})',
    ],
    workedExample: {
      title: 'Đặt 2 ẩn phụ (u, v) tách nhân tử phương trình vô tỉ (KHTN Vòng 1)',
      problem:
        'Giải phương trình $2(x^2 + 2) = 5\\sqrt{x^3 + 1}$.',
      steps: [
        {
          expr: '\\text{ĐKXĐ: } x^3 + 1 \\ge 0 \\Leftrightarrow x \\ge -1. \\quad \\text{Phân tích: } x^3 + 1 = (x + 1)(x^2 - x + 1)',
          why: 'Tách $x^3 + 1$ thành tích hai nhân tử đều không âm (vì $x^2 - x + 1 = (x - \\frac{1}{2})^2 + \\frac{3}{4} > 0$ và $x + 1 \\ge 0$).',
        },
        {
          expr: '\\text{Đặt } u = \\sqrt{x + 1} \\ge 0,\\; v = \\sqrt{x^2 - x + 1} > 0 \\Rightarrow u^2 + v^2 = x^2 + 2',
          why: 'Nhận diện phép cộng kỳ diệu $(x + 1) + (x^2 - x + 1) = x^2 + 2$ khớp ĐÚNG vế trái của phương trình!',
        },
        {
          expr: '2(u^2 + v^2) = 5uv \\Leftrightarrow 2u^2 - 5uv + 2v^2 = 0 \\Leftrightarrow (2u - v)(u - 2v) = 0',
          why: 'Phương trình trở thành đẳng cấp bậc hai theo $u, v$, tách gọn hai nhân tử $(2u - v)$ và $(u - 2v)$.',
        },
        {
          expr: '\\left[\\begin{array}{l} 2u = v \\Rightarrow 4(x + 1) = x^2 - x + 1 \\Leftrightarrow x^2 - 5x - 3 = 0 \\Rightarrow x = \\frac{5 \\pm \\sqrt{37}}{2} \\\\ u = 2v \\Rightarrow x + 1 = 4(x^2 - x + 1) \\Leftrightarrow 4x^2 - 5x + 3 = 0 \\; (\\Delta = -23 < 0,\\text{ VN}) \\end{array}\\right.',
          why: 'Bình phương hai vế (đều không âm vì $u \\ge 0, v > 0$), giải từng trường hợp và đối chiếu $x \\ge -1$: cả hai nghiệm $\\frac{5 \\pm \\sqrt{37}}{2}$ đều $> -1$ (nhận!).',
          warn: 'Kiểm tra $\\frac{5 - \\sqrt{37}}{2} \\approx -0{,}54 > -1$ nên KHÔNG loại nhầm nghiệm này!',
        },
      ],
      finalCheck:
        'Cả hai nghiệm $\\frac{5 \\pm \\sqrt{37}}{2}$ đều thỏa mãn $x^2 - 5x - 3 = 0$ và $x \\ge -1$, cho $2(x^2+2) = 5\\sqrt{x^3+1}$ chính xác.',
    },
    rubricTraps: [
      'Quên tách $x^3 + 1 = (x+1)(x^2 - x + 1)$ và quên chỉ ra $x^2 - x + 1 > 0$ trước khi tách $\\sqrt{AB} = \\sqrt{A}\\sqrt{B}$ (-0,25đ).',
      'Loại nhầm nghiệm âm $\\frac{5 - \\sqrt{37}}{2} \\approx -0{,}54$ dù nó vẫn lớn hơn $-1$!',
      'Đặt $u, v$ mà quên điều kiện $u \\ge 0, v \\ge 0$.',
    ],
    examScaling: {
      soHaNoi:
        'Ít gặp ở công lập Sở HN (thường chỉ gặp 1 ẩn phụ đơn giản).',
      chuyenKhtn:
        'Đây là dạng tủ số 1 của Câu 1a Vòng 1 & Vòng 2 KHTN: gặp $\\sqrt{x^3 \\pm 1}$, $\\sqrt{x^4 + x^2 + 1}$ hay $\\sqrt{A}, \\sqrt{B}, \\sqrt{AB}$ là nghĩ ngay đặt 2 ẩn phụ $(u, v)$.',
    },
    practiceHints: [
      {
        problem:
          'Giải phương trình $\\sqrt{x + 3} + \\sqrt{6 - x} = 3 + \\sqrt{(x + 3)(6 - x)}$.',
        hint1: 'ĐKXĐ: $-3 \\le x \\le 6$. Đặt $t = \\sqrt{x+3} + \\sqrt{6-x} \\ge 0$, chú ý $t^2 = 9 + 2\\sqrt{(x+3)(6-x)}$.',
        hint2: 'Thay $\\sqrt{(x+3)(6-x)} = \\frac{t^2 - 9}{2}$ vào PT tìm $t$, rồi giải ra $x$.',
        solution:
          'ĐKXĐ: $-3 \\le x \\le 6$. Đặt $t = \\sqrt{x+3} + \\sqrt{6-x} \\ge 0 \\Rightarrow \\sqrt{(x+3)(6-x)} = \\frac{t^2 - 9}{2}$. Phương trình thành $t = 3 + \\frac{t^2 - 9}{2} \\Leftrightarrow t^2 - 2t - 3 = 0 \\Leftrightarrow (t - 3)(t + 1) = 0$. Do $t \\ge 0$ nên $t = 3 \\Rightarrow \\sqrt{(x+3)(6-x)} = 0 \\Leftrightarrow x = -3$ hoặc $x = 6$ (đều thỏa ĐKXĐ).',
        level: 'KHTN',
      },
    ],
    linkedLab: {
      labId: 'radicals',
      presetId: 'can-long-nhau',
      label: 'Luyện xử lý căn thức trong Lab Bắt bẫy Căn',
    },
  },

  'ds-2': {
    topicId: 'ds-2',
    targetTrack: 'khtn',
    intuition15s:
      'Gặp hệ phương trình trông cồng kềnh bậc $3$ như $x^3 + y^3$ đi kèm $x^2 y + xy^2$, đừng vội thế $y$ theo $x$ sẽ ra bậc $9$! Hãy **nhân một phương trình với hằng số $k$ (như $3$ hay $8$) rồi cộng/trừ vào phương trình kia** để ghép khít hằng đẳng thức lập phương $(ax + by)^3 = C$, hạ cái rụp từ bậc $3$ xuống phương trình bậc $1$!',
    whyFormulaWorks:
      'Hằng đẳng thức lập phương $(A \\pm B)^3 = A^3 \\pm 3A^2B + 3AB^2 \\pm B^3$ có các hệ số $1 - 3 - 3 - 1$. Trong đề KHTN, tác giả thường cố tình tách $A^3 + B^3$ vào PT(1) và $A^2B + AB^2$ vào PT(2), nên chỉ cần lấy $\\text{PT(1)} \\pm 3\\cdot\\text{PT(2)}$ (hoặc nhân hệ số cân đối $2^3 = 8$) là lập tức gom trọn thành một lập phương duy nhất!',
    triggers: [
      'Thấy hệ có $x^3, y^3$ ở PT(1) và $x^2y, xy^2$ (hoặc $xy(x+y)$) ở PT(2) → cộng/trừ $3\\cdot\\text{PT(2)}$ để ép ngay $(x \\pm y)^3$!',
      'Thấy hệ có cụm lặp lại giống nhau như $(x + y)$ và $(x - y)$, hoặc $(x^2 + y)$ và $(x + y^2)$ → đặt ẩn phụ gom cụm $(u, v)$ cho hai phương trình trở nên cực gọn.',
      'Thấy hệ có dạng $x^3 - y^3 = a(x - y)$ hoặc $x^3 + 3x^2 + 3x = y^3$ → thêm $+1$ hai vế để gom thành $(x + 1)^3 = y^3 + 1$!',
    ],
    preconditions: [
      'Phép lấy căn bậc ba $A^3 = B^3 \\Leftrightarrow A = B$ tương đương $100\\%$ trên $\\mathbb{R}$ mà KHÔNG cần điều kiện dấu (khác hẳn căn bậc hai!).',
      'Khi thay phương trình tổ hợp $m\\cdot(1) + n\\cdot(2)$ vào hệ, luôn giữ lại MỘT trong hai phương trình gốc để giải nốt ẩn còn lại (tránh mất tương đương).',
    ],
    falseTriggers: [
      {
        cue: 'Gặp $x^3 - 8y^3$ và $xy(x - 2y)$ nhưng cộng nhầm $3\\cdot\\text{PT(2)}$ thay vì $6\\cdot\\text{PT(2)}$',
        whyTrap: 'Khai triển $(x - 2y)^3 = x^3 - 6x^2y + 12xy^2 - 8y^3 = x^3 - 8y^3 - 6xy(x - 2y)$ — hệ số giữa là $6$, không phải $3$!',
        doInstead: 'Nháp nhanh $(ax + by)^3 = a^3 x^3 + b^3 y^3 + 3ab \\cdot xy(ax + by)$ để chọn đúng hệ số nhân $3ab$.',
      },
    ],
    keyLemmas: [
      '(a \\pm b)^3 = a^3 \\pm b^3 \\pm 3ab(a \\pm b)',
      'a^3 + b^3 + c^3 - 3abc = (a + b + c)\\cdot\\frac{1}{2}\\left[(a-b)^2+(b-c)^2+(c-a)^2\\right]',
    ],
    workedExample: {
      title: 'Gom cụm hằng đẳng thức lập phương giải HPT (KHTN Vòng 1)',
      problem:
        'Giải hệ phương trình $\\begin{cases} x^3 - 8y^3 = 7 \\\\ x^2 y - 2xy^2 = 1 \\end{cases}$.',
      steps: [
        {
          expr: '(x - 2y)^3 = x^3 - 8y^3 - 6xy(x - 2y) = x^3 - 8y^3 - 6(x^2 y - 2xy^2)',
          why: 'Nhận diện cấu trúc lập phương với $a = x, b = -2y$, xác định đúng hệ số nhân là $-6$.',
        },
        {
          expr: '\\text{Lấy PT(1)} - 6\\cdot\\text{PT(2)}: \\quad (x - 2y)^3 = 7 - 6\\cdot 1 = 1 \\Leftrightarrow x - 2y = 1 \\Leftrightarrow x = 2y + 1',
          why: 'Tổ hợp tuyến tính hai phương trình ép thẳng về lập phương bằng $1$, lấy căn bậc ba ra ngay quan hệ bậc nhất $x = 2y + 1$!',
        },
        {
          expr: '\\text{Thay } x = 2y + 1 \\text{ vào PT(2): } xy(x - 2y) = 1 \\Leftrightarrow (2y + 1)y \\cdot 1 = 1 \\Leftrightarrow 2y^2 + y - 1 = 0',
          why: 'Dùng lại PT(2) đã nhóm sẵn $xy(x - 2y) = 1$ (nhẹ hơn nhiều so với thay vào PT(1) bậc $3$!).',
          warn: 'Luôn chọn phương trình bậc thấp hơn hoặc có nhân tử chung $(x - 2y)$ để thế ngược.',
        },
        {
          expr: '(2y - 1)(y + 1) = 0 \\Leftrightarrow \\left[\\begin{array}{l} y = \\frac{1}{2} \\Rightarrow x = 2 \\\\ y = -1 \\Rightarrow x = -1 \\end{array}\\right.',
          why: 'Giải phương trình bậc hai gọn gàng và tính $x = 2y + 1$ tương ứng.',
        },
      ],
      finalCheck:
        'Thử $(2; 1/2)$: $8 - 1 = 7$ và $2 - 1 = 1$ (đúng). Thử $(-1; -1)$: $-1 + 8 = 7$ và $-1 + 2 = 1$ (đúng).',
    },
    rubricTraps: [
      'Tính nhầm hệ số $3ab$ khi gom $(ax + by)^3$ khiến hằng đẳng thức không khớp.',
      'Thế quan hệ bậc nhất vào PT bậc $3$ phức tạp gây sai số tính toán thay vì thế vào PT tích gọn hơn.',
      'Quên viết cặp nghiệm theo đúng thứ tự $(x; y)$ ở câu kết luận.',
    ],
    examScaling: {
      soHaNoi:
        'Không thi hệ bậc 3 ở Sở HN nhưng kỹ thuật đặt ẩn phụ gom cụm dùng tốt cho hệ bậc nhất chứa phân thức/căn.',
      chuyenKhtn:
        'Là dạng quen thuộc ở Câu 1b Vòng 1 & Vòng 2 KHTN: chỉ cần soi tỉ số hệ số của $x^3$ và $y^3$ là nhìn ra ngay hằng đẳng thức ẩn.',
    },
    practiceHints: [
      {
        problem:
          'Giải hệ phương trình $\\begin{cases} x^3 + y^3 = 9 \\\\ x^2 y + xy^2 = 6 \\end{cases}$.',
        hint1: 'Lấy $\\text{PT(1)} + 3\\cdot\\text{PT(2)}$ để ghép thành $(x + y)^3$.',
        hint2: 'Sau khi có $x + y = 3$, thay vào PT(2) dạng $xy(x + y) = 6$ tìm ngay tích $xy$ rồi dùng Vi-ét đảo!',
        solution:
          'Cộng PT(1) với $3$ lần PT(2): $(x + y)^3 = 9 + 18 = 27 \\Leftrightarrow x + y = 3$. Thay vào PT(2): $xy(x + y) = 6 \\Rightarrow 3xy = 6 \\Rightarrow xy = 2$. Khi đó $x, y$ là hai nghiệm của $t^2 - 3t + 2 = 0 \\Leftrightarrow t \\in \\{1; 2\\}$. Vậy hệ có $2$ nghiệm $(1; 2)$ và $(2; 1)$.',
        level: 'KHTN',
      },
    ],
  },

  'ds-9': {
    topicId: 'ds-9',
    targetTrack: 'khtn',
    intuition15s:
      'Khi gặp phương trình vô tỉ xấu không đặt ẩn phụ được nhưng bấm Casio (hoặc nhẩm nhanh) thấy có nghiệm đẹp $x = x_0$ (ví dụ $x_0 = 2$), hãy dùng chiêu **Trừ giá trị tại nghiệm + Nhân liên hợp**! Thay vì trừ bừa, ta ghép mỗi căn $\\sqrt{A(x)}$ với đúng giá trị của nó tại $x_0$ là $\\sqrt{A(x_0)}$ để đồng loạt xuất hiện nhân tử chung $(x - x_0)$, rồi chứng minh phần trong ngoặc còn lại LUÔN DƯƠNG (vô nghiệm)!',
    whyFormulaWorks:
      'Mọi biểu thức $\\sqrt{A(x)} - c$ (với $c = \\sqrt{A(x_0)} > 0$) sau khi nhân liên hợp đều trở thành $\\frac{A(x) - c^2}{\\sqrt{A(x)} + c}$, mà $A(x_0) - c^2 = 0$ nên tử thức CHẮC CHẮN chia hết cho $(x - x_0)$, còn mẫu $\\sqrt{A(x)} + c > 0$ hoàn toàn xác định và dương! Nếu các căn nằm cùng chiều tăng (hoặc chuyển sang vế sao cho toàn bộ hệ số trong ngoặc cùng dấu $+$), ta khóa cứng phần trong ngoặc $> 0$!',
    triggers: [
      'Nhẩm được $1$ nghiệm đẹp $x = x_0$ của phương trình vô tỉ (như $\\sqrt{x+2} + \\sqrt{3x-2} = x^2 + 2$) → thay $x_0$ vào từng căn để thêm bớt đúng hằng số ghép cặp liên hợp!',
      'Nhẩm được $2$ nghiệm đẹp $x_1, x_2$ (ví dụ $x = 1, x = 2$) → ghép căn với nhị thức bậc nhất $ax + b$ đi qua hai điểm $(x_1, \\sqrt{A(x_1)})$ và $(x_2, \\sqrt{A(x_2)})$ để lôi nguyên nhân tử $(x - x_1)(x - x_2)$ ra ngoài!',
    ],
    preconditions: [
      'BẮT BUỘC kiểm tra biểu thức liên hợp ở mẫu **KHÁC 0** (thường $> 0$) trước khi nhân chia liên hợp! Ví dụ nếu nhân liên hợp với $\\sqrt{A} - c$ thì phải cẩn thận trường hợp $\\sqrt{A} = c$; còn với $\\sqrt{A} + c$ ($c > 0$) thì luôn dương $100\\%$ an toàn!',
      'Không được viết qua loa "phần trong ngoặc vô nghiệm" — phải chứng minh chặt chẽ phần ngoặc $> 0$ (hoặc $< 0$) dựa trên ĐKXĐ của bài!',
    ],
    falseTriggers: [
      {
        cue: 'Nhân liên hợp rút ra $(x - 2)\\left(\\frac{1}{\\sqrt{x+2}+2} - \\frac{1}{\\sqrt{3x-2}+2}\\right) = 0$ rồi thấy trong ngoặc có dấu TRỪ nên bí không khóa dấu được',
        whyTrap: 'Hai phân thức trái dấu không thể cộng lại lớn hơn $0$ ngay được!',
        doInstead: 'Hãy chuyển vế sao cho các căn ĐỒNG BIẾN nằm cùng một phía, hoặc thu gọn đánh giá miền ĐKXĐ (ví dụ đánh giá $x$ từ phương trình gốc để chặn dấu phần ngoặc)!',
      },
    ],
    keyLemmas: [
      '\\sqrt{A} - \\sqrt{B} = \\frac{A - B}{\\sqrt{A} + \\sqrt{B}} \\quad (\\sqrt{A} + \\sqrt{B} > 0)',
      '\\sqrt[3]{A} - c = \\frac{A - c^3}{\\sqrt[3]{A^2} + c\\sqrt[3]{A} + c^2} \\quad (\\text{mẫu luôn } > 0 \\text{ khi } c \\ne 0)',
    ],
    workedExample: {
      title: 'Nhân liên hợp & khóa chặt dấu phần trong ngoặc (KHTN Vòng 1–2)',
      problem:
        'Giải phương trình $\\sqrt{3x + 1} + \\sqrt{x + 3} = 2x + 2$.',
      steps: [
        {
          expr: '\\text{ĐKXĐ: } x \\ge -\\frac{1}{3}. \\quad \\text{Nhẩm nghiệm đẹp } x = 1: \\; \\sqrt{4} + \\sqrt{4} = 4 = 2\\cdot 1 + 2',
          why: 'Xác định ĐKXĐ chặt cho cả hai căn ($3x + 1 \\ge 0$ và $x + 3 \\ge 0 \\Leftrightarrow x \\ge -\\frac{1}{3}$) và phát hiện nghiệm đẹp $x = 1$ để tách cặp liên hợp.',
        },
        {
          expr: '(\\sqrt{3x + 1} - 2) + (\\sqrt{x + 3} - 2) = 2x - 2 \\quad (\\text{ĐKXĐ: } x \\ge -\\frac{1}{3})',
          why: 'Tại $x = 1$, cả hai căn đều bằng $2$, nên trừ $2$ ở từng căn và trừ $4$ ở vế phải để lộ đồng loạt nhân tử $(x - 1)$.',
        },
        {
          expr: '\\frac{3(x - 1)}{\\sqrt{3x + 1} + 2} + \\frac{x - 1}{\\sqrt{x + 3} + 2} - 2(x - 1) = 0 \\Leftrightarrow (x - 1)\\left(\\frac{3}{\\sqrt{3x+1}+2} + \\frac{1}{\\sqrt{x+3}+2} - 2\\right) = 0',
          why: 'Nhân liên hợp hai căn (cả hai mẫu đều $\\ge 2 > 0$ nên hoàn toàn tương đương) rồi rút nhân tử chung $(x - 1)$.',
        },
        {
          expr: '\\text{Với mọi } x \\ge -\\frac{1}{3}: \\quad \\frac{3}{\\sqrt{3x+1}+2} \\le \\frac{3}{2} \\text{ và } \\frac{1}{\\sqrt{x+3}+2} < \\frac{1}{2} \\Rightarrow \\frac{3}{\\sqrt{3x+1}+2} + \\frac{1}{\\sqrt{x+3}+2} - 2 < \\frac{3}{2} + \\frac{1}{2} - 2 = 0',
          why: 'Khóa chặt phần trong ngoặc LUÔN ÂM trên toàn bộ ĐKXĐ $x \\ge -\\frac{1}{3}$ (vì $\\sqrt{3x+1} \\ge 0$ và $\\sqrt{x+3} \\ge \\sqrt{8/3} > 0$)! Vậy nghiệm duy nhất là $x = 1$.',
          warn: 'Chú ý dấu bất đẳng thức ngặt $<$ ở hạng tử thứ hai (vì $\\sqrt{x+3} > 0$ với $x \\ge -1/3$) giúp tổng nhỏ hơn $0$ tuyệt đối!',
        },
      ],
      finalCheck:
        'Thử $x = 1$ vào $\\sqrt{3x+1} + \\sqrt{x+3} = 2x + 2$: VT $= 2 + 2 = 4$, VP $= 4$ (khớp hoàn toàn!).',
    },
    rubricTraps: [
      'Nhân liên hợp với biểu thức có thể bằng $0$ (dấu trừ giữa hai căn) mà quên xét trường hợp biểu thức liên hợp bằng $0$ (-0,25đ).',
      'Khẳng định phần trong ngoặc vô nghiệm mà không chứng minh được dấu chặt chẽ.',
      'Quên kiểm tra ĐKXĐ của căn thức trước khi đánh giá cận của mẫu liên hợp.',
    ],
    examScaling: {
      soHaNoi:
        'Ít xuất hiện ở đề Sở HN nhưng là kỹ thuật rút gọn hữu ích ở câu nâng cao.',
      chuyenKhtn:
        'Chiêu "phá đảo" Câu 1.1 Vòng 1 & Vòng 2 KHTN khi phương trình vô tỉ có nghiệm hữu tỉ đẹp mà không đặt ẩn phụ được.',
    },
    practiceHints: [
      {
        problem:
          'Giải phương trình $\\sqrt{x + 3} + \\sqrt{2x + 2} = 3x + 1$.',
        hint1: 'ĐKXĐ: $x \\ge -1$. Nhẩm ngay nghiệm đẹp $x = 1$ (VT $= 2 + 2 = 4$, VP $= 4$).',
        hint2: 'Tách $(\\sqrt{x+3} - 2) + (\\sqrt{2x+2} - 2) = 3(x - 1)$ rồi nhân liên hợp và khóa dấu phần ngoặc với $x \\ge -1$.',
        solution:
          'ĐKXĐ: $x \\ge -1$. Viết lại $(\\sqrt{x+3}-2) + (\\sqrt{2x+2}-2) - 3(x-1) = 0 \\Leftrightarrow (x-1)\\left(\\frac{1}{\\sqrt{x+3}+2} + \\frac{2}{\\sqrt{2x+2}+2} - 3\\right) = 0$. Với $x \\ge -1$, ta có $\\frac{1}{\\sqrt{x+3}+2} < \\frac{1}{2}$ và $\\frac{2}{\\sqrt{2x+2}+2} \\le 1$, nên trong ngoặc $< \\frac{1}{2} + 1 - 3 = -\\frac{3}{2} < 0$. Vậy $x = 1$ là nghiệm duy nhất.',
        level: 'KHTN',
      },
    ],
    linkedLab: {
      labId: 'radicals',
      presetId: 'lo-hong-dkxd',
      label: 'Kiểm tra ĐKXĐ chặt chẽ trong Lab Căn thức',
    },
  },

  'ds-10': {
    topicId: 'ds-10',
    targetTrack: 'khtn',
    intuition15s:
      'Nếu Vế trái của một phương trình luôn $\\le 4$, còn Vế phải luôn $\\ge 4$, thì hai vế chỉ có đúng MỘT cơ hội chạm nhau: cả hai cùng đồng thời bằng đúng $4$! Kỹ thuật "kẹp hai vế" biến một phương trình vô tỉ hay hệ phương trình trông đáng sợ thành hệ điều kiện dấu "=" cực kỳ ngắn gọn!',
    whyFormulaWorks:
      'Nếu trên toàn bộ miền xác định $D$, ta chứng minh được $f(x) \\le M$ và $g(x) \\ge M$ (với $M$ là cùng một hằng số), thì phương trình $f(x) = g(x)$ tương đương tuyệt đối với hệ $\\begin{cases} f(x) = M \\\\ g(x) = M \\end{cases}$. Công cụ đánh giá quen thuộc nhất ở lớp 9 là AM-GM, Bunyakovsky (Cauchy-Schwarz) và bình phương không âm $(A)^2 \\ge 0$.',
    triggers: [
      'Thấy Vế trái là tổng hai căn dạng $\\sqrt{x - a} + \\sqrt{b - x}$ (tổng hai biểu thức trong căn là HẰNG SỐ $b - a$!), còn Vế phải là đa thức bậc hai có đỉnh đúng tại $x_0 = \\frac{a + b}{2}$ → dùng ngay **Bunyakovsky** chặn trên VT và hằng đẳng thức chặn dưới VP!',
      'Thấy hệ phương trình có tổng các bình phương và căn bậc hai mà khi thay thử nghiệm cân đối thấy dấu "=" xảy ra cùng lúc ở mọi BĐT → đánh giá từng vế chạm cùng một hằng số $M$!',
    ],
    preconditions: [
      'Cả hai bất đẳng thức $VT \\le M$ và $VP \\ge M$ phải được chứng minh đúng trên TOÀN BỘ ĐKXĐ và kiểm tra xem hai điều kiện dấu "=" có **đồng thời xảy ra tại cùng một $x$** hay không (nếu không đồng thời thì kết luận VÔ NGHIỆM!).',
      'Khi dùng Bunyakovsky $(1\\cdot\\sqrt{A} + 1\\cdot\\sqrt{B})^2 \\le 2(A + B)$, nhớ ghi rõ $VT > 0$ trước khi lấy căn hai vế.',
    ],
    falseTriggers: [
      {
        cue: 'Thấy $VT \\le 4$ và $VP \\ge 4$, giải $VP = 4$ tìm ra $x = 2$ rồi kết luận luôn mà quên kiểm tra $VT$ tại $x = 2$ có bằng $4$ hay không!',
        whyTrap: 'Nếu tại $x = 2$ mà $VT = 3{,}5 < 4$ thì phương trình VÔ NGHIỆM chứ không có nghiệm $x = 2$!',
        doInstead: 'Bắt buộc giải ĐỒNG THỜI hệ $\\begin{cases} VT = M \\\\ VP = M \\end{cases}$ và thay thử nghiệm vào PT gốc.',
      },
    ],
    keyLemmas: [
      'VT \\le M \\text{ và } VP \\ge M \\Rightarrow \\left(VT = VP \\Leftrightarrow \\begin{cases} VT = M \\\\ VP = M \\end{cases}\\right)',
      '\\sqrt{A} + \\sqrt{B} \\le \\sqrt{2(A + B)} \\quad (A, B \\ge 0;\\text{ dấu "=" khi } A = B)',
    ],
    workedExample: {
      title: 'Giải phương trình vô tỉ bằng kẹp Bunyakovsky & Hằng đẳng thức',
      problem:
        'Giải phương trình $\\sqrt{x - 1} + \\sqrt{3 - x} = x^2 - 4x + 6$.',
      steps: [
        {
          expr: '\\text{ĐKXĐ: } 1 \\le x \\le 3',
          why: 'Tìm miền xác định để cả hai căn bậc hai đều có nghĩa.',
        },
        {
          expr: 'VT^2 = (1\\cdot\\sqrt{x-1} + 1\\cdot\\sqrt{3-x})^2 \\le (1^2 + 1^2)\\big[(x - 1) + (3 - x)\\big] = 2 \\cdot 2 = 4 \\Rightarrow VT \\le 2',
          why: 'Áp dụng BĐT Bunyakovsky cho vế trái để khử sạch biến $x$, thu cận trên hằng số $2$ (do $VT \\ge 0$).',
        },
        {
          expr: 'VP = x^2 - 4x + 6 = (x - 2)^2 + 2 \\ge 2',
          why: 'Gom hằng đẳng thức cho vế phải thu cận dưới đúng bằng hằng số $2$!',
        },
        {
          expr: 'VT = VP \\Leftrightarrow \\begin{cases} VT = 2 \\\\ VP = 2 \\end{cases} \\Leftrightarrow \\begin{cases} x - 1 = 3 - x \\\\ x - 2 = 0 \\end{cases} \\Leftrightarrow x = 2 \\; (\\text{TM } 1 \\le x \\le 3)',
          why: 'Cả hai điều kiện dấu "=" đều hội tụ đúng về $x = 2$, khóa nghiệm duy nhất trong 4 dòng!',
          warn: 'Luôn viết đầy đủ cả hai phương trình của hệ dấu "=" thay vì chỉ giải mỗi $x - 2 = 0$.',
        },
      ],
      finalCheck:
        'Thử $x = 2$: VT $= \\sqrt{1} + \\sqrt{1} = 2$; VP $= 4 - 8 + 6 = 2$ (khớp hoàn toàn!).',
    },
    rubricTraps: [
      'Chỉ kiểm tra dấu "=" của một vế mà bỏ qua vế còn lại (-0,25đ).',
      'Áp dụng AM-GM cho hai biểu thức chưa chứng minh không âm.',
      'Quên đối chiếu ĐKXĐ của căn thức.',
    ],
    examScaling: {
      soHaNoi:
        'Đôi khi xuất hiện ở ý phân loại nhẹ hoặc đề thi thử trường chuyên/cận chuyên.',
      chuyenKhtn:
        'Rất hay xuất hiện ở Câu 1 Vòng 1 & Vòng 2 KHTN: chỉ cần thấy tổng trong hai căn là hằng số và vế kia là tam thức bậc hai là nghĩ ngay đánh giá hai vế!',
    },
    practiceHints: [
      {
        problem:
          'Giải phương trình $\\sqrt{x - 2} + \\sqrt{4 - x} = x^2 - 6x + 11$.',
        hint1: 'ĐKXĐ: $2 \\le x \\le 4$. Tổng hai biểu thức trong căn là $(x - 2) + (4 - x) = 2$ (hằng số!).',
        hint2: 'Dùng Bunyakovsky chặn trên $VT \\le \\sqrt{2\\big[(x-2)+(4-x)\\big]} = 2$, đồng thời gom $VP = (x - 3)^2 + 2 \\ge 2$!',
        solution:
          'ĐKXĐ: $2 \\le x \\le 4$. Theo BĐT Bunyakovsky ta có $VT^2 = (1\\cdot\\sqrt{x-2} + 1\\cdot\\sqrt{4-x})^2 \\le (1^2 + 1^2)\\big[(x-2) + (4-x)\\big] = 4 \\Rightarrow VT \\le 2$. Mặt khác $VP = (x - 3)^2 + 2 \\ge 2$. Do đó $VT = VP \\Leftrightarrow \\begin{cases} x - 2 = 4 - x \\\\ x - 3 = 0 \\end{cases} \\Leftrightarrow x = 3$ (thỏa mãn ĐKXĐ). Vậy $x = 3$ là nghiệm duy nhất.',
        level: 'KHTN',
      },
    ],
    linkedLab: {
      labId: 'inequality',
      presetId: 'bunyakovsky-so-hn',
      label: 'Kiểm chứng dấu "=" Bunyakovsky trong Lab BĐT',
    },
  },

  'ds-11': {
    topicId: 'ds-11',
    targetTrack: 'khtn',
    intuition15s:
      'Gặp hệ phương trình mà vế trái toàn bậc $2$ ($x^2, xy, y^2$) còn vế phải là hai hằng số $c_1, c_2$ (Hệ đẳng cấp!), hãy **nhân chéo hai hằng số rồi trừ nhau** để triệt tiêu sạch vế phải thành $0$ — lập tức phân tích ra tỉ số $x = ky$! Còn nếu hệ đối xứng loại II (đổi $x \\leftrightarrow y$ thì PT(1) biến thành PT(2)), hãy **trừ hai phương trình cho nhau** để lôi ngay nhân tử $(x - y)$ ra ngoài!',
    whyFormulaWorks:
      'Với hệ đẳng cấp $\\begin{cases} a_1 x^2 + b_1 xy + c_1 y^2 = d_1 \\\\ a_2 x^2 + b_2 xy + c_2 y^2 = d_2 \\end{cases}$, lấy $d_2\\cdot(1) - d_1\\cdot(2)$ cho phương trình thuần nhất bậc hai $Ax^2 + Bxy + Cy^2 = 0$; sau khi xét riêng $y = 0$, chia cho $y^2$ thu phương trình bậc hai theo tỉ số $t = \\frac{x}{y}$. Với kỹ thuật **Đồng bậc hóa**, nếu PT(1) bậc $3$ và PT(2) bậc $1$ (kiểu $x + y = 2$), ta thay hằng số $1$ bằng $\\frac{x+y}{2}$ để nâng mọi hạng tử lên cùng bậc $3$!',
    triggers: [
      'Đổi vai trò $x \\leftrightarrow y$ mà từng phương trình KHÔNG đổi → **Hệ đối xứng loại I** $\\Rightarrow$ đặt $S = x + y, P = xy$ (nhớ điều kiện $S^2 \\ge 4P$!).',
      'Đổi vai trò $x \\leftrightarrow y$ mà PT(1) biến thành PT(2) → **Hệ đối xứng loại II** $\\Rightarrow$ trừ hai phương trình cho nhau rút nhân tử $(x - y)$!',
      'Cả hai phương trình chỉ gồm các số hạng bậc $2$ và hằng số tự do → **Hệ đẳng cấp** $\\Rightarrow$ khử hằng số tự do đưa về $Ax^2 + Bxy + Cy^2 = 0$.',
      'Một phương trình có bậc lệch (ví dụ bậc $3$ và hằng số, đi kèm $x^2 + y^2 = 5$) → nhân chéo/thay thế hằng số để **đồng bậc hóa** toàn bộ về bậc $3$!',
    ],
    preconditions: [
      'Khi đặt $S = x + y, P = xy$ ở Hệ đối xứng loại I: BẮT BUỘC kiểm tra $S^2 \\ge 4P$ để tồn tại nghiệm thực $(x, y)$!',
      'Khi chia hai vế phương trình đẳng cấp cho $y^2$: BẮT BUỘC xét riêng trường hợp $y = 0$ trước!',
    ],
    falseTriggers: [
      {
        cue: 'Trong hệ đối xứng loại II, trừ hai phương trình thu $(x - y)(x + y + 1) = 0$ rồi quên xét nhánh $x + y + 1 = 0$',
        whyTrap: 'Nhánh thứ hai $x + y + 1 = 0$ vẫn hoàn toàn có thể cho nghiệm thật (không chỉ mỗi nhánh $x = y$)!',
        doInstead: 'Giải tách bạch cả hai nhánh ($x = y$ và nhánh ngoặc còn lại) rồi thay vào PT gốc.',
      },
    ],
    keyLemmas: [
      '\\text{Đối xứng loại I: } S = x + y,\\; P = xy \\quad (\\text{điều kiện có nghiệm thực: } S^2 \\ge 4P)',
      '\\text{Đối xứng loại II: Trừ } (1) - (2) \\text{ rút nhân tử } (x - y)',
      '\\text{Đẳng cấp: } d_2\\cdot\\text{PT(1)} - d_1\\cdot\\text{PT(2)} \\Rightarrow Ax^2 + Bxy + Cy^2 = 0',
    ],
    workedExample: {
      title: 'Khử hằng số tự do giải Hệ phương trình đẳng cấp bậc 2 (KHTN)',
      problem:
        'Giải hệ phương trình $\\begin{cases} 2x^2 + 3xy + y^2 = 12 \\\\ x^2 - xy + 3y^2 = 11 \\end{cases}$.',
      steps: [
        {
          expr: '11(2x^2 + 3xy + y^2) - 12(x^2 - xy + 3y^2) = 0',
          why: 'Nhân PT(1) với $11$, PT(2) với $12$ rồi trừ nhau để khử hoàn toàn vế phải về $0$.',
        },
        {
          expr: '10x^2 + 45xy - 25y^2 = 0 \\Leftrightarrow 2x^2 + 9xy - 5y^2 = 0 \\Leftrightarrow (2x - y)(x + 5y) = 0',
          why: 'Rút gọn cho $5$ rồi phân tích tam thức đẳng cấp thành tích hai nhân tử bậc nhất cực đẹp.',
        },
        {
          expr: '\\text{TH1: } y = 2x \\text{ thay vào PT(1): } 2x^2 + 6x^2 + 4x^2 = 12 \\Leftrightarrow 12x^2 = 12 \\Leftrightarrow x = \\pm 1 \\Rightarrow (1; 2),\\; (-1; -2)',
          why: 'Giải nhanh trường hợp $y = 2x$ bằng cách thay vào PT(1).',
        },
        {
          expr: '\\text{TH2: } x = -5y \\text{ thay vào PT(1): } 50y^2 - 15y^2 + y^2 = 12 \\Leftrightarrow 36y^2 = 12 \\Leftrightarrow y = \\pm \\frac{\\sqrt{3}}{3} \\Rightarrow x = \\mp \\frac{5\\sqrt{3}}{3}',
          why: 'Giải trường hợp thứ hai $x = -5y$ tìm nốt $2$ cặp nghiệm vô tỉ (chú ý dấu $\\mp$ ngược dấu với $y$!).',
          warn: 'Cẩn thận khi ghép dấu: $y = +\\frac{\\sqrt{3}}{3}$ đi với $x = -\\frac{5\\sqrt{3}}{3}$, không viết nhầm thành cùng dấu!',
        },
      ],
      finalCheck:
        'Thử $(1; 2)$: $2+6+4=12$ và $1-2+12=11$. Thử $(-5/\\sqrt{3}; 1/\\sqrt{3})$: $(50-15+1)/3 = 12$ và $(25+5+3)/3 = 11$. Cả $4$ nghiệm chuẩn xác!',
    },
    rubricTraps: [
      'Đặt $S, P$ quên kiểm tra $S^2 \\ge 4P$ nên ghi thừa nghiệm ảo (-0,25đ).',
      'Chia cho $y^2$ mà quên xét riêng trường hợp $y = 0$.',
      'Ghép sai dấu giữa $x$ và $y$ khi $x = -5y$ ($\\pm$ và $\\mp$).',
    ],
    examScaling: {
      soHaNoi:
        'Không thi dạng đẳng cấp bậc hai ở đề công lập Sở HN.',
      chuyenKhtn:
        'Nền tảng bắt buộc của Câu 1.2 Vòng 1 & Vòng 2 KHTN — đặc biệt mạnh khi kết hợp kỹ thuật Đồng bậc hóa.',
    },
    practiceHints: [
      {
        problem:
          'Giải hệ phương trình đối xứng loại II: $\\begin{cases} x^2 = 2y + 3 \\\\ y^2 = 2x + 3 \\end{cases}$.',
        hint1: 'Trừ hai phương trình theo vế: $x^2 - y^2 = 2(y - x) \\Leftrightarrow (x - y)(x + y + 2) = 0$.',
        hint2: 'Giải đủ 2 trường hợp $x = y$ và $y = -x - 2$ rồi thế lại vào PT(1).',
        solution:
          'Trừ hai phương trình: $(x - y)(x + y + 2) = 0$.\n- TH1: $x = y \\Rightarrow x^2 - 2x - 3 = 0 \\Leftrightarrow x \\in \\{-1; 3\\} \\Rightarrow (-1; -1), (3; 3)$.\n- TH2: $y = -x - 2 \\Rightarrow x^2 = 2(-x - 2) + 3 \\Leftrightarrow x^2 + 2x + 1 = 0 \\Leftrightarrow x = -1 \\Rightarrow y = -1$ (trùng nghiệm trên).\nVậy hệ có $2$ nghiệm $(-1; -1)$ và $(3; 3)$.',
        level: 'KHTN',
      },
    ],
  },

  'ds-4': {
    topicId: 'ds-4',
    targetTrack: 'khtn',
    intuition15s:
      'Hệ phương trình "ẩn cấu trúc" của đề Vòng 2 KHTN cố tình giấu kín nhân tử chung bên dưới những biểu thức trông hoàn toàn không đối xứng. Bí kíp phá khóa là: **tìm một mối liên hệ bậc nhất $y = ax + b$ từ 1 trong 2 phương trình (bằng cách coi PT đó là bậc hai theo $x$, tính $\\Delta$ là số chính phương!)**, rồi khi tách nhân tử $(A)(B) = 0$, ta chặn chứng minh nhân tử phức tạp $B > 0$ (hoặc $\\Delta < 0$) để loại sạch trường hợp khó!',
    whyFormulaWorks:
      'Một đa thức hai biến $f(x, y) = 0$ tách được nhân tử bậc nhất $(x - py - q)$ khi và chỉ khi biệt thức $\\Delta_x(y)$ là bình phương đúng của một nhị thức theo $y$. Khi đã tách được tích $(x - py - q) \\cdot Q(x, y) = 0$, việc đánh giá $Q(x, y) > 0$ (thông qua gom tổng bình phương hoặc dùng điều kiện từ phương trình còn lại trong hệ) giúp bài toán hạ cánh cực kỳ thanh thoát.',
    triggers: [
      'Thấy một phương trình trong hệ toàn bậc hai $ax^2 + bxy + cy^2 + dx + ey + f = 0$ → tính ngay $\\Delta_x(y)$ kiểm tra xem có ra bình phương đúng $(my + n)^2$ không!',
      'Thấy phương trình sau khi rút nhân tử còn lại một ngoặc $Q(x, y) = 0$ khá xấu → kiểm tra xem từ phương trình kia ta có chặn dấu (ví dụ $x > 0, y > 0$ hoặc $x^2 + y^2 \\ge 2$) khiến $Q(x, y)$ luôn dương (vô nghiệm) hay không!',
    ],
    preconditions: [
      'Khi chứng minh nhân tử $Q(x, y) = 0$ vô nghiệm, TUYỆT ĐỐI không được nói suông "ta thấy vô nghiệm" — bắt buộc chỉ rõ tổng bình phương dương (như $(x + \\frac{y}{2})^2 + \\frac{3}{4}y^2 + 1 > 0$) hoặc mâu thuẫn với miền giá trị từ phương trình còn lại!',
    ],
    falseTriggers: [
      {
        cue: 'Cố nhân chéo tổ hợp hai phương trình phức tạp trong khi ngay riêng PT(1) đã tự phân tích nhân tử được rồi',
        whyTrap: 'Làm rối tung phương trình và đánh mất nhân tử bậc nhất sẵn có.',
        doInstead: 'Bước đầu tiên trước mọi HPT Vòng 2: luôn quét riêng từng phương trình xem PT nào có $\\Delta$ là bình phương đúng!',
      },
    ],
    keyLemmas: [
      'ax^2 + bxy + cy^2 + dx + ey + f = 0 \\text{ tách được 2 nhân tử bậc nhất} \\Leftrightarrow \\Delta_x(y) = (my + n)^2',
      'x^2 + xy + y^2 = \\left(x + \\frac{y}{2}\\right)^2 + \\frac{3}{4}y^2 \\ge 0 \\quad (\\text{bằng } 0 \\Leftrightarrow x = y = 0)',
    ],
    workedExample: {
      title: 'Phân tích PT ẩn cấu trúc & chứng minh nhân tử thứ hai vô nghiệm (KHTN)',
      problem:
        'Giải hệ phương trình $\\begin{cases} x^2 - 3xy + 2y^2 + x - y = 0 \\\\ x^2 + y^2 - 2x = 3 \\end{cases}$.',
      steps: [
        {
          expr: '\\text{PT(1): } (x - y)(x - 2y) + (x - y) = 0 \\Leftrightarrow (x - y)(x - 2y + 1) = 0',
          why: 'Tách nhanh $x^2 - 3xy + 2y^2 = (x - y)(x - 2y)$ để làm lộ ngay nhân tử chung $(x - y)$ ẩn trong PT(1)!',
        },
        {
          expr: '\\text{TH1: } y = x \\text{ thay vào PT(2): } 2x^2 - 2x - 3 = 0 \\Rightarrow x = y = \\frac{1 \\pm \\sqrt{7}}{2}',
          why: 'Thế quan hệ bậc nhất $y = x$ vào PT(2) giải gọn ra $2$ nghiệm.',
        },
        {
          expr: '\\text{TH2: } x = 2y - 1 \\text{ thay vào PT(2): } (2y - 1)^2 + y^2 - 2(2y - 1) - 3 = 0 \\Leftrightarrow 5y^2 - 8y = 0',
          why: 'Thay tiếp nhánh thứ hai $x = 2y - 1$ vào PT(2), khai triển cẩn thận từng hạng tử ($4y^2 - 4y + 1 + y^2 - 4y + 2 - 3 = 5y^2 - 8y$).',
        },
        {
          expr: 'y(5y - 8) = 0 \\Leftrightarrow \\left[\\begin{array}{l} y = 0 \\Rightarrow x = -1 \\\\ y = \\frac{8}{5} \\Rightarrow x = \\frac{11}{5} \\end{array}\\right.',
          why: 'Thu thêm $2$ cặp nghiệm hữu tỉ đẹp $(-1; 0)$ và $(\\frac{11}{5}; \\frac{8}{5})$.',
        },
      ],
      finalCheck:
        'Thử $(-1; 0)$: PT(1) $= 1 - 1 = 0$, PT(2) $= 1 + 0 + 2 = 3$ (đúng). Thử $(11/5; 8/5)$: $x - 2y + 1 = 0$ và $(121 + 64 - 110)/25 = 75/25 = 3$ (đúng!).',
    },
    rubricTraps: [
      'Khai triển sai dấu khi thế $x = 2y - 1$ vào phương trình bậc hai (-0,25đ).',
      'Bỏ sót nhánh nghiệm hoặc chứng minh nhân tử vô nghiệm thiếu chặt chẽ.',
      'Quên kiểm tra lại điều kiện xác định nếu hệ phương trình có chứa mẫu hoặc căn.',
    ],
    examScaling: {
      soHaNoi:
        'Không thi trong đề công lập Sở HN.',
      chuyenKhtn:
        'Đặc sản của Câu I.2 Vòng 2 KHTN: rèn thói quen kiểm tra $\\Delta_x(y)$ và đánh giá tổng bình phương cho nhân tử còn lại.',
    },
    practiceHints: [
      {
        problem:
          'Giải hệ $\\begin{cases} x^3 - y^3 = 7(x - y) \\\\ x^2 + y^2 + xy = 5 \\end{cases}$.',
        hint1: 'PT(1) phân tích thành $(x - y)(x^2 + xy + y^2 - 7) = 0$.',
        hint2: 'Thay PT(2) vào nhân tử thứ hai: $x^2 + xy + y^2 - 7 = 5 - 7 = -2 \\ne 0$ (khóa chết nhân tử thứ hai vô nghiệm ngay lập tức!).',
        solution:
          'Viết lại PT(1): $(x - y)(x^2 + xy + y^2 - 7) = 0$. Từ PT(2) ta có $x^2 + xy + y^2 = 5$, nên nhân tử thứ hai bằng $5 - 7 = -2 \\ne 0$. Do đó bắt buộc $x = y$. Thay $y = x$ vào PT(2): $3x^2 = 5 \\Leftrightarrow x = y = \\pm \\sqrt{\\frac{5}{3}}$.',
        level: 'KHTN',
      },
    ],
  },

  'ds-12': {
    topicId: 'ds-12',
    targetTrack: 'khtn',
    intuition15s:
      'Đa thức hệ số nguyên $P(x) \\in \\mathbb{Z}[x]$ có một "tính chất bất biến vàng" mà đề KHTN dùng đi dùng lại mãi không chán: với MỌI cặp số nguyên $a \\ne b$, hiệu giá trị $P(a) - P(b)$ LUÔN chia hết cho hiệu $(a - b)$! Nhờ đúng một dòng này, biết $P(1) = 3$ và $P(5) = 10$ là bạn loại ngay lập tức vì $10 - 3 = 7$ không chia hết cho $5 - 1 = 4$!',
    whyFormulaWorks:
      'Viết $P(x) = c_n x^n + \\dots + c_1 x + c_0$ ($c_i \\in \\mathbb{Z}$). Khi trừ $P(a) - P(b) = \\sum_{k=1}^n c_k (a^k - b^k)$, mọi hiệu lũy thừa $a^k - b^k$ đều chứa nhân tử $(a - b)$ với thương nguyên, nên chắc chắn $(a - b) \\mid [P(a) - P(b)]$. Kết hợp định lý Bézout về nghiệm ($P(r) = 0 \\Leftrightarrow P(x) = (x - r)Q(x)$) ta giải quyết gọn mọi bài đa thức nguyên!',
    triggers: [
      'Đề cho $P(x) \\in \\mathbb{Z}[x]$ thỏa $P(a) = u, P(b) = v$ và hỏi tồn tại nghiệm nguyên $P(c) = 0$ không → dùng ngay $(c - a) \\mid (0 - u)$ và $(c - b) \\mid (0 - v)$, đặc biệt xét **tính chẵn lẻ** ($P(0), P(1)$ cùng lẻ thì $P(x)$ không bao giờ có nghiệm nguyên!).',
      'Đề cho $P(x) \\in \\mathbb{Z}[x]$ nhận cùng giá trị $k$ tại $3$ hoặc $4$ điểm nguyên phân biệt $a, b, c, d$ → đặt $P(x) - k = (x - a)(x - b)(x - c)(x - d)Q(x)$!',
      'Đề cho đa thức hệ số nguyên tìm nghiệm hữu tỉ $\\frac{p}{q}$ tối giản → dùng định lý nghiệm hữu tỉ: $p \\mid c_0$ và $q \\mid c_n$.',
    ],
    preconditions: [
      'Tính chất $(a - b) \\mid [P(a) - P(b)]$ CHỈ ĐÚNG khi $P(x)$ có **toàn bộ hệ số là số nguyên** ($P \\in \\mathbb{Z}[x]$) và $a, b \\in \\mathbb{Z}$!',
      'Khi viết $P(x) - k = (x - a)(x - b)Q(x)$, phải khẳng định $Q(x)$ cũng là đa thức hệ số nguyên (vì chia cho đa thức monic $(x - a)$ có hệ số bậc cao bằng $1$!).',
    ],
    falseTriggers: [
      {
        cue: 'Áp dụng $(a - b) \\mid [P(a) - P(b)]$ cho đa thức chỉ có hệ số HỮU TỈ như $P(x) = \\frac{1}{2}x^2 + \\frac{1}{2}x$',
        whyTrap: 'Dù $P(n)$ nhận giá trị nguyên với mọi $n \\in \\mathbb{Z}$, nhưng $P(2) - P(0) = 3 - 0 = 3$ KHÔNG chia hết cho $2 - 0 = 2$!',
        doInstead: 'Kiểm tra kỹ giả thiết "đa thức với hệ số nguyên" trước khi dùng tính chất chia hết này.',
      },
    ],
    keyLemmas: [
      'P(x) \\in \\mathbb{Z}[x],\\; a, b \\in \\mathbb{Z} \\Rightarrow (a - b) \\mid \\big(P(a) - P(b)\\big)',
      'P(x) \\in \\mathbb{Z}[x] \\text{ có } P(0) \\text{ và } P(1) \\text{ cùng lẻ} \\Rightarrow P(x) = 0 \\text{ không có nghiệm nguyên}',
      'P(x) = c_n x^n + \\dots + c_0 \\in \\mathbb{Z}[x] \\text{ có nghiệm hữu tỉ } \\frac{p}{q} \\; (\\gcd(p,q)=1) \\Rightarrow p \\mid c_0,\\; q \\mid c_n',
    ],
    workedExample: {
      title: 'Dùng tính chất (a − b) | (P(a) − P(b)) chặn nghiệm nguyên đa thức (KHTN)',
      problem:
        'Cho đa thức $P(x)$ với hệ số nguyên thỏa mãn $P(1) = P(2) = P(3) = 5$. Chứng minh không tồn tại số nguyên $n$ sao cho $P(n) = 12$.',
      steps: [
        {
          expr: '\\text{Giả sử tồn tại } n \\in \\mathbb{Z} \\text{ sao cho } P(n) = 12',
          why: 'Bắt đầu chứng minh bằng phản chứng để dùng tính chất chia hết tại $3$ mốc $1, 2, 3$.',
        },
        {
          expr: '\\text{Vì } P(x) \\in \\mathbb{Z}[x] \\text{ nên } (n - 1) \\mid \\big(P(n) - P(1)\\big) = 7,\\quad (n - 2) \\mid 7,\\quad (n - 3) \\mid 7',
          why: 'Áp dụng tính chất $(a - b) \\mid [P(a) - P(b)]$ liên tiếp với $a = n$ và $b \\in \\{1; 2; 3\\}$, thu được $3$ số nguyên liên tiếp đều là ước của số nguyên tố $7$!',
        },
        {
          expr: '\\text{Các ước nguyên của } 7 \\text{ là } \\{-7, -1, 1, 7\\}',
          why: 'Liệt kê toàn bộ tập ước nguyên của $7$ (chỉ có $4$ số!).',
        },
        {
          expr: '\\text{Ba số } (n - 3),\\; (n - 2),\\; (n - 1) \\text{ là 3 số nguyên liên tiếp nhưng trong tập } \\{-7, -1, 1, 7\\} \\text{ không tồn tại 3 số nguyên liên tiếp nào } \\Rightarrow \\text{vô lý!}',
          why: 'Hiệu hai số bất kỳ trong tập $\\{-7, -1, 1, 7\\}$ đều chẵn ($\\ge 2$), không thể có $3$ số cách nhau đúng $1$ đơn vị!',
        },
      ],
      finalCheck:
        'Thậm chí tổng quát: $P(x) - 5 = (x-1)(x-2)(x-3)Q(x)$ luôn chia hết cho $6$ với mọi $x \\in \\mathbb{Z}$ (tích $3$ số liên tiếp!), mà $12 - 5 = 7$ không chia hết cho $6$ — hai cách đều xác nhận $100\\%$ vô nghiệm!',
    },
    rubricTraps: [
      'Quên khẳng định thương $Q(x)$ có hệ số nguyên khi phân tích $P(x) - k = (x - a)(x - b)Q(x)$.',
      'Quên ước âm khi liệt kê ước nguyên của $P(n) - P(a)$ (-0,25đ).',
      'Dùng sai cho đa thức không phải hệ số nguyên.',
    ],
    examScaling: {
      soHaNoi:
        'Không thi trong đề công lập Sở HN.',
      chuyenKhtn:
        'Rất được ưa chuộng trong các bài Số học – Đại số lai (Câu 2 hoặc Câu 4 Vòng 2 KHTN) vì chỉ cần $1$ bổ đề cốt lõi nhưng biến hóa cực kỳ thông minh.',
    },
    practiceHints: [
      {
        problem:
          'Cho $P(x) \\in \\mathbb{Z}[x]$ thỏa mãn $P(0)$ và $P(1)$ đều là số lẻ. Chứng minh phương trình $P(x) = 0$ không có nghiệm nguyên.',
        hint1: 'Giả sử $n \\in \\mathbb{Z}$ là nghiệm ($P(n) = 0$), xét $2$ trường hợp $n$ chẵn và $n$ lẻ.',
        hint2: 'Nếu $n$ chẵn thì $2 \\mid (n - 0) \\mid [P(n) - P(0)] = -P(0)$ (vô lý vì $P(0)$ lẻ!).',
        solution:
          'Giả sử tồn tại $n \\in \\mathbb{Z}$ sao cho $P(n) = 0$.\n- Nếu $n$ chẵn: $2 \\mid (n - 0)$, mà $(n - 0) \\mid [P(n) - P(0)] = -P(0)$ nên $2 \\mid P(0)$ (vô lý vì $P(0)$ lẻ).\n- Nếu $n$ lẻ: $2 \\mid (n - 1)$, mà $(n - 1) \\mid [P(n) - P(1)] = -P(1)$ nên $2 \\mid P(1)$ (vô lý vì $P(1)$ lẻ).\nVậy $P(x) = 0$ không có nghiệm nguyên.',
        level: 'KHTN',
      },
    ],
  },

  'ds-3': {
    topicId: 'ds-3',
    targetTrack: 'both',
    intuition15s:
      'AM-GM (Cô-si) là chiếc cân chuyển từ **Tổng sang Tích** ($a + b \\ge 2\\sqrt{ab}$), còn Cauchy-Schwarz dạng phân thức (Engel / cộng mẫu) là "phép gộp phân số siêu tốc": $\\frac{x^2}{a} + \\frac{y^2}{b} \\ge \\frac{(x+y)^2}{a+b}$ — chỉ cần tử là bình phương, mẫu dương là gộp thẳng tất cả mẫu số lại với nhau!',
    whyFormulaWorks:
      'Với hai số dương $a, b$, $a + b - 2\\sqrt{ab} = (\\sqrt{a} - \\sqrt{b})^2 \\ge 0$. Còn dạng cộng mẫu Engel $\\frac{x^2}{a} + \\frac{y^2}{b} \\ge \\frac{(x+y)^2}{a+b}$ (với $a, b > 0$) xuất phát trực tiếp từ BĐT Bunyakovsky $(a + b)\\left(\\frac{x^2}{a} + \\frac{y^2}{b}\\right) \\ge \\left(\\sqrt{a}\\cdot\\frac{x}{\\sqrt{a}} + \\sqrt{b}\\cdot\\frac{y}{\\sqrt{b}}\\right)^2 = (x + y)^2$, hay quy đồng hiệu trực tiếp ra $\\frac{(bx - ay)^2}{ab(a+b)} \\ge 0$!',
    triggers: [
      'Thấy tổng các phân thức có mẫu dương và tử là bình phương (hoặc có thể nhân thêm biến vào cả tử và mẫu để tử thành bình phương như $\\frac{a}{b+c} = \\frac{a^2}{ab+ac}$) → bật ngay **Cauchy-Schwarz dạng Engel**!',
      'Thấy tích các biến cố định ($abc = 1$ hoặc $ab = 4$) mà hỏi GTNN của tổng → dùng **AM-GM** để hạ tổng về tích!',
      'Thấy $\\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c}$ với tổng $a + b + c$ biết trước → áp ngay hệ quả Engel $\\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c} \\ge \\frac{9}{a+b+c}$!',
    ],
    preconditions: [
      'AM-GM bắt buộc mọi số hạng phải **không âm** ($a, b, c \\ge 0$).',
      'Cauchy-Schwarz dạng Engel bắt buộc **MỌI MẪU SỐ PHẢI DƯƠNG** ($a, b, c > 0$); tử số thì bất kỳ (âm hay dương đều được)!',
      'Trong phòng thi Sở HN / KHTN, nếu dùng dạng Engel 3 phân thức, nên chứng minh lại gọn trong 2 dòng bằng Bunyakovsky $(a+b+c)(\\frac{x^2}{a}+\\frac{y^2}{b}+\\frac{z^2}{c}) \\ge (x+y+z)^2$.',
    ],
    falseTriggers: [
      {
        cue: 'Gặp $\\frac{a}{b+c} + \\frac{b}{c+a} + \\frac{c}{a+b}$ rồi dùng Engel thẳng thành $\\frac{(a+b+c)^2}{2(a+b+c)}$',
        whyTrap: 'Sai công thức! Tử là $a$ (KHÔNG phải $a^2$!), nếu muốn gộp mẫu thì tử phải lấy $\\sqrt{a}$ hoặc nhân thêm $a$ vào cả tử lẫn mẫu thành $\\frac{a^2}{ab+ac}$!',
        doInstead: 'Nhân cả tử và mẫu với $a, b, c$ tương ứng: $\\sum \\frac{a^2}{ab+ac} \\ge \\frac{(a+b+c)^2}{2(ab+bc+ca)} \\ge \\frac{3(ab+bc+ca)}{2(ab+bc+ca)} = \\frac{3}{2}$ (BĐT Nesbitt trong 2 dòng!).',
      },
    ],
    keyLemmas: [
      'a + b \\ge 2\\sqrt{ab} \\quad (a, b \\ge 0); \\qquad a + b + c \\ge 3\\sqrt[3]{abc} \\quad (a, b, c \\ge 0)',
      '\\frac{x^2}{a} + \\frac{y^2}{b} + \\frac{z^2}{c} \\ge \\frac{(x + y + z)^2}{a + b + c} \\quad (a, b, c > 0;\\text{ dấu "=" khi } \\frac{x}{a}=\\frac{y}{b}=\\frac{z}{c})',
      '(a + b + c)^2 \\ge 3(ab + bc + ca)',
    ],
    workedExample: {
      title: 'Chứng minh BĐT Nesbitt trong 3 bước bằng Cauchy-Schwarz dạng Engel',
      problem:
        'Cho $a, b, c > 0$. Chứng minh rằng $P = \\frac{a}{b + c} + \\frac{b}{c + a} + \\frac{c}{a + b} \\ge \\frac{3}{2}$.',
      steps: [
        {
          expr: 'P = \\frac{a^2}{ab + ac} + \\frac{b^2}{bc + ba} + \\frac{c^2}{ca + cb}',
          why: 'Nhân cả tử và mẫu từng phân thức với $a, b, c > 0$ tương ứng để tử trở thành bình phương $a^2, b^2, c^2$ chuẩn bị cho Engel.',
        },
        {
          expr: 'P \\ge \\frac{(a + b + c)^2}{(ab + ac) + (bc + ba) + (ca + cb)} = \\frac{(a + b + c)^2}{2(ab + bc + ca)}',
          why: 'Áp dụng BĐT Cauchy-Schwarz dạng cộng mẫu (vì các mẫu đều dương) gộp gọn mẫu thành $2(ab + bc + ca)$.',
        },
        {
          expr: '(a + b + c)^2 - 3(ab + bc + ca) = \\frac{1}{2}\\big[(a-b)^2 + (b-c)^2 + (c-a)^2\\big] \\ge 0 \\Rightarrow (a+b+c)^2 \\ge 3(ab+bc+ca)',
          why: 'Chứng minh bổ đề quen thuộc $(a+b+c)^2 \\ge 3(ab+bc+ca)$ bằng tổng $3$ bình phương không âm để thay vào tử số.',
        },
        {
          expr: 'P \\ge \\frac{3(ab + bc + ca)}{2(ab + bc + ca)} = \\frac{3}{2}. \\text{ Dấu "=" xảy ra } \\Leftrightarrow a = b = c',
          why: 'Rút gọn $(ab + bc + ca) > 0$ và chỉ rõ điều kiện dấu "=" đạt khi $a = b = c$.',
        },
      ],
      finalCheck:
        'Thử $a = b = c = 1$: $P = \\frac{1}{2} + \\frac{1}{2} + \\frac{1}{2} = \\frac{3}{2}$. Thử $a = 2, b = c = 1$: $P = 1 + \\frac{1}{3} + \\frac{1}{3} = \\frac{5}{3} > \\frac{3}{2}$.',
    },
    rubricTraps: [
      'Quên kiểm tra mẫu số dương trước khi dùng Cauchy-Schwarz dạng phân thức (-0,25đ).',
      'Nhầm tử $a$ thành $a^2$ khi gộp cộng mẫu Engel.',
      'Quên chỉ ra trường hợp dấu "=" xảy ra khi tìm GTLN/GTNN.',
    ],
    examScaling: {
      soHaNoi:
        'Dạng AM-GM 2–3 số và $\\frac{1}{a} + \\frac{1}{b} \\ge \\frac{4}{a+b}$ đủ sức giải ngon lành Câu V Sở HN.',
      chuyenKhtn:
        'Là bộ công cụ nền tảng bậc nhất cho toàn bộ chuyên đề Bất đẳng thức Câu 2.2 & Câu 4 KHTN.',
    },
    practiceHints: [
      {
        problem:
          'Cho $a, b, c > 0$ thỏa mãn $a + b + c = 3$. Chứng minh $\\frac{a^2}{b + 2} + \\frac{b^2}{c + 2} + \\frac{c^2}{a + 2} \\ge 1$.',
        hint1: 'Tử đã là bình phương $a^2, b^2, c^2$ và các mẫu $b+2, c+2, a+2$ đều dương!',
        hint2: 'Gộp trực tiếp bằng Engel: tổng mẫu bằng $(a+b+c) + 6 = 9$, còn tử là $(a+b+c)^2 = 9$.',
        solution:
          'Áp dụng BĐT Cauchy-Schwarz dạng Engel với các mẫu dương: $\\frac{a^2}{b+2} + \\frac{b^2}{c+2} + \\frac{c^2}{a+2} \\ge \\frac{(a+b+c)^2}{(b+2)+(c+2)+(a+2)} = \\frac{3^2}{3+6} = 1$. Dấu "=" xảy ra khi $a = b = c = 1$.',
        level: 'KHTN',
      },
    ],
    linkedLab: {
      labId: 'inequality',
      presetId: 'ba-bien-khtn',
      label: 'Soi cân BĐT & phần dư trong Lab Bất đẳng thức',
    },
  },

  'ds-5': {
    topicId: 'ds-5',
    targetTrack: 'khtn',
    intuition15s:
      'Tại sao gọi là **AM-GM ngược dấu**? Khi bạn cần chứng minh $\\frac{a}{1 + b^2} \\ge \\dots$ (tức dấu $\\ge$), nếu đánh giá thẳng mẫu $1 + b^2 \\ge 2b$ thì phân số sẽ bị $\\le$ (NGƯỢC CHIỀU cần chứng minh!). Mẹo cực thông minh là tách phần nguyên trước dấu trừ: $\\frac{a}{1 + b^2} = a - \\frac{ab^2}{1 + b^2}$! Vì có dấu TRỪ đằng trước, bây giờ đánh giá mẫu $1 + b^2 \\ge 2b$ lại đảo thành $\\ge$ ĐÚNG CHIỀU!',
    whyFormulaWorks:
      'Với $a, b > 0$, ta luôn có hằng đẳng thức tách ngược dấu: $\\frac{a}{1 + b^2} = \\frac{a(1 + b^2) - ab^2}{1 + b^2} = a - \\frac{ab^2}{1 + b^2}$. Vì $1 + b^2 \\ge 2b$ nên $\\frac{ab^2}{1 + b^2} \\le \\frac{ab^2}{2b} = \\frac{ab}{2}$, nhân dấu trừ đảo chiều thành $-\\frac{ab^2}{1 + b^2} \\ge -\\frac{ab}{2}$, giúp khử mẫu cồng kềnh mà vẫn giữ nguyên bậc đẹp!',
    triggers: [
      'Thấy tổng phân thức mẫu có bậc cao hơn (như $\\sum \\frac{a}{1 + b^2}$, $\\sum \\frac{a^3}{a^2 + b^2}$, $\\sum \\frac{a}{a + 2b^2}$) cần chứng minh $\\ge$ → bật ngay **AM-GM ngược dấu**!',
      'Dấu hiệu nhận diện chắc chắn: tại điểm rơi (ví dụ $a = b = c = 1$), hai hạng tử dưới mẫu bằng nhau ($1 = b^2$, $a^2 = b^2$) nên AM-GM ở mẫu đạt đúng dấu "="!',
    ],
    preconditions: [
      'Kiểm tra tại điểm rơi dự đoán xem hai hạng tử ở mẫu có BẰNG NHAU không: nếu mẫu là $1 + 2b^2$ với điểm rơi $b = 1$, không được dùng $1 + 2b^2 \\ge 2\\sqrt{2}b$ (sai điểm rơi!) mà phải tách thành $1 + b^2 + b^2 \\ge 3\\sqrt[3]{b^4}$!',
      'Kiểm tra xem phần dư sau dấu trừ (như $-\\frac{ab}{2}$) khi cộng vòng $3$ biến có đánh giá tiếp được theo giả thiết $a + b + c = 3$ hay không ($ab + bc + ca \\le \\frac{(a+b+c)^2}{3} = 3$)!',
    ],
    falseTriggers: [
      {
        cue: 'Gặp mẫu $1 + b^3$ (điểm rơi $b = 1$) rồi chỉ dùng AM-GM 2 số $1 + b^3 \\ge 2\\sqrt{b^3}$',
        whyTrap: 'Còn sót căn $\\sqrt{b^3}$ khó cộng với biến $a$ ở trên tử!',
        doInstead: 'Mẫu là $1 + b^3$ thì tách $1 + b^3$ không đủ 3 số bằng nhau; nếu mẫu là $1 + 2b^3$ hay $a^2 + b^2 + b^2$ mới tách AM-GM 3 số, còn $1 + b^3 = (1+b)(1 - b + b^2)$ hoặc dùng $1 + b^3 + b^3$ không khớp $1 + b^3$ — hãy kiểm tra số hạng ở mẫu khớp bậc tử!',
      },
    ],
    keyLemmas: [
      '\\frac{a}{1 + b^2} = a - \\frac{ab^2}{1 + b^2} \\ge a - \\frac{ab^2}{2b} = a - \\frac{ab}{2}',
      '\\frac{a^3}{a^2 + b^2} = a - \\frac{ab^2}{a^2 + b^2} \\ge a - \\frac{ab^2}{2ab} = a - \\frac{b}{2}',
      'ab + bc + ca \\le \\frac{(a + b + c)^2}{3}',
    ],
    workedExample: {
      title: 'Kỹ thuật AM-GM ngược dấu kinh điển (KHTN Vòng 1 & Vòng 2)',
      problem:
        'Cho $a, b, c > 0$ thỏa mãn $a + b + c = 3$. Chứng minh rằng $\\frac{a}{1 + b^2} + \\frac{b}{1 + c^2} + \\frac{c}{1 + a^2} \\ge \\frac{3}{2}$.',
      steps: [
        {
          expr: '\\frac{a}{1 + b^2} = \\frac{a(1 + b^2) - ab^2}{1 + b^2} = a - \\frac{ab^2}{1 + b^2}',
          why: 'Tách phân thức thành phần nguyên trừ phân thức dư để chuẩn bị đảo chiều AM-GM ở mẫu.',
        },
        {
          expr: '1 + b^2 \\ge 2b \\; (\\text{AM-GM}) \\Rightarrow \\frac{ab^2}{1 + b^2} \\le \\frac{ab^2}{2b} = \\frac{ab}{2} \\Rightarrow \\frac{a}{1 + b^2} \\ge a - \\frac{ab}{2}',
          why: 'Áp dụng AM-GM cho mẫu dương $1 + b^2 \\ge 2b$, dấu trừ giúp xoay thành chiều $\\ge$ mong muốn và rút gọn đẹp $b^2/b = b$!',
        },
        {
          expr: '\\text{Viết đánh giá tương tự cho 2 phân thức còn lại rồi cộng vế với vế: } VT \\ge (a + b + c) - \\frac{ab + bc + ca}{2}',
          why: 'Cộng theo chu kỳ $a \\to b \\to c \\to a$ thu gọn tổng phụ thuộc đúng vào $a+b+c$ và $ab+bc+ca$.',
        },
        {
          expr: 'ab + bc + ca \\le \\frac{(a + b + c)^2}{3} = 3 \\Rightarrow VT \\ge 3 - \\frac{3}{2} = \\frac{3}{2}. \\text{ Dấu "=" khi } a = b = c = 1',
          why: 'Dùng bổ đề $3(ab+bc+ca) \\le (a+b+c)^2$ để chặn trên $ab+bc+ca \\le 3$, hoàn tất chứng minh cực đẹp!',
        },
      ],
      finalCheck:
        'Tại $a = b = c = 1$: cả $3$ dấu AM-GM ($1 = b^2$) và bổ đề $ab+bc+ca = 3$ đều đồng thời chạm dấu "=", cho $VT = \\frac{3}{2}$.',
    },
    rubricTraps: [
      'Quên đổi chiều bất đẳng thức khi nhân với dấu trừ (-0,5đ).',
      'Áp dụng AM-GM ở mẫu sai điểm rơi khiến dấu "=" không xảy ra tại $a = b = c = 1$.',
      'Viết $ab + bc + ca \\le 3$ mà không chứng minh lại 1 dòng $(a-b)^2+(b-c)^2+(c-a)^2 \\ge 0$.',
    ],
    examScaling: {
      soHaNoi:
        'Không thi dạng 3 biến ở đề công lập Sở HN.',
      chuyenKhtn:
        'Một trong 3 kỹ thuật "tủ" có tần suất cao nhất ở Câu 2.2 & Câu 4 KHTN: gặp tổng phân thức có mẫu cộng bình phương cần chứng minh $\\ge$ là thử ngược dấu ngay!',
    },
    practiceHints: [
      {
        problem:
          'Cho $a, b, c > 0$. Chứng minh $\\frac{a^3}{a^2 + b^2} + \\frac{b^3}{b^2 + c^2} + \\frac{c^3}{c^2 + a^2} \\ge \\frac{a + b + c}{2}$.',
        hint1: 'Tách ngược dấu $\\frac{a^3}{a^2 + b^2} = a - \\frac{ab^2}{a^2 + b^2}$.',
        hint2: 'Dùng $a^2 + b^2 \\ge 2ab$ ở mẫu để hạ $\\frac{ab^2}{a^2 + b^2} \\le \\frac{b}{2}$, rồi cộng vòng 3 biến!',
        solution:
          'Ta có $\\frac{a^3}{a^2 + b^2} = a - \\frac{ab^2}{a^2 + b^2} \\ge a - \\frac{ab^2}{2ab} = a - \\frac{b}{2}$ (do $a^2 + b^2 \\ge 2ab > 0$). Lập hai đánh giá hoán vị cho $b, c$ rồi cộng vế theo vế: $VT \\ge (a + b + c) - \\frac{a + b + c}{2} = \\frac{a + b + c}{2}$. Dấu "=" khi $a = b = c$.',
        level: 'KHTN',
      },
    ],
    linkedLab: {
      labId: 'inequality',
      presetId: 'cauchy-co-ban',
      label: 'Soi cân AM-GM & dấu "=" trong Lab Bất đẳng thức',
    },
  },

  'ds-6': {
    topicId: 'ds-6',
    targetTrack: 'khtn',
    intuition15s:
      '**Kỹ thuật chọn điểm rơi** giúp tránh lỗi ghép AM-GM làm dấu "=" rơi ngoài miền điều kiện (như $a \\ge 2$). Hãy dự đoán điểm rơi $a = a_0$, rồi tách $k\\cdot a + \\frac{1}{a}$ sao cho tại $a_0$ hai số hạng bằng nhau ($k = \\frac{1}{a_0^2}$); còn **BĐT Hölder** mở rộng Cauchy-Schwarz cho 3 ngoặc bậc ba.',
    whyFormulaWorks:
      'Trong AM-GM cho $k\\cdot A + m\\cdot B$, dấu "=" chỉ xảy ra khi $kA = mB$. Nếu biết trước điểm rơi $(a_0, b_0)$, ta cố tình chọn tỉ số hệ số $\\frac{k}{m} = \\frac{B(a_0, b_0)}{A(a_0, b_0)}$ để khớp chính xác điểm rơi, phần dư còn lại luôn dương theo ràng buộc đề bài! Còn BĐT Hölder dạng 3 dãy dương: $(a_1+a_2+a_3)(b_1+b_2+b_3)(c_1+c_2+c_3) \\ge (\\sqrt[3]{a_1b_1c_1} + \\sqrt[3]{a_2b_2c_2} + \\sqrt[3]{a_3b_3c_3})^3$ chứng minh gọn chỉ bằng AM-GM $3$ số sau khi chuẩn hóa tổng từng ngoặc bằng $1$!',
    triggers: [
      'Đề cho điều kiện lệch tâm ($a \\ge 2$, $x + y \\ge 3$, $ab + bc + ca = 1$ với các hệ số không đối xứng như $a + 2b + 3c$) → tìm **điểm rơi** trước rồi mới tách trọng số AM-GM!',
      'Đề cho tổng phân thức bậc $3$ kiểu $\\sum \\frac{a^3}{b + c}$ hoặc có căn bậc $3$ → nghĩ ngay tới **BĐT Hölder** (nhân thêm $2$ ngoặc phụ sao cho tích $3$ số hạng trong căn bậc $3$ khử sạch mẫu)!',
    ],
    preconditions: [
      'Sau khi chọn xong hệ số tách điểm rơi, BẮT BUỘC kiểm tra xem phần còn dư (ví dụ $+\\frac{3}{4}a$) có đúng chiều đánh giá từ giả thiết ($a \\ge 2 \\Rightarrow \\frac{3}{4}a \\ge \\frac{3}{2}$) hay không!',
      'Nếu dùng BĐT Hölder trong phòng thi lớp 9, hãy tự chứng minh lại trong $4$ dòng bằng cách đặt $A = \\sum a_i, B = \\sum b_i, C = \\sum c_i$ và áp AM-GM 3 số cho $\\frac{a_i}{A} + \\frac{b_i}{B} + \\frac{c_i}{C} \\ge 3\\sqrt[3]{\\frac{a_i b_i c_i}{ABC}}$ rồi cộng lại!',
    ],
    falseTriggers: [
      {
        cue: 'Thấy $x \\ge 2, y \\ge 3$ rồi tách $P = x + \\frac{1}{x} + y + \\frac{1}{y}$ bằng AM-GM thẳng $2 + 2 = 4$',
        whyTrap: 'Dấu "=" cần $x = 1, y = 1$ vi phạm cả hai điều kiện $x \\ge 2, y \\ge 3$!',
        doInstead: 'Tách từng biến theo đúng điểm rơi biên: $\\left(\\frac{x}{4} + \\frac{1}{x}\\right) + \\frac{3}{4}x$ (rơi tại $x = 2$) và $\\left(\\frac{y}{9} + \\frac{1}{y}\\right) + \\frac{8}{9}y$ (rơi tại $y = 3$).',
      },
    ],
    keyLemmas: [
      '\\text{Cân bằng điểm rơi } a = a_0: \\quad \\frac{1}{a_0^2}a + \\frac{1}{a} \\ge \\frac{2}{a_0} \\quad (\\text{dấu "=" tại } a = a_0)',
      '\\text{Hölder: } \\left(\\sum a_i\\right)\\left(\\sum b_i\\right)\\left(\\sum c_i\\right) \\ge \\left(\\sum \\sqrt[3]{a_i b_i c_i}\\right)^3 \\quad (a_i, b_i, c_i > 0)',
    ],
    workedExample: {
      title: 'Cân bằng trọng số điểm rơi lệch tâm (KHTN Vòng 1 & Vòng 2)',
      problem:
        'Cho $x, y > 0$ thỏa mãn $x + y \\ge 3$. Tìm giá trị nhỏ nhất của $P = x + y + \\frac{1}{2x} + \\frac{2}{y}$.',
      steps: [
        {
          expr: '\\text{Dự đoán điểm rơi: vì } \\frac{1}{2x} \\text{ và } \\frac{2}{y} \\text{ có tỉ lệ tử } 1 : 4, \\text{ thử } y = 2x \\text{ kết hợp } x + y = 3 \\Rightarrow x = 1,\\; y = 2',
          why: 'Khi $x = 1$ thì $\\frac{1}{2x} = \\frac{1}{2}$; khi $y = 2$ thì $\\frac{2}{y} = 1$ — thử chọn hệ số ghép $\\alpha x = \\frac{1}{2x}$ tại $x=1$ và $\\beta y = \\frac{2}{y}$ tại $y=2$ để phần còn lại có hệ số bằng nhau!',
        },
        {
          expr: '\\text{Tại } x = 1: \\; \\alpha \\cdot 1 = \\frac{1}{2} \\Rightarrow \\alpha = \\frac{1}{2}. \\quad \\text{Tại } y = 2: \\; \\beta \\cdot 2 = 1 \\Rightarrow \\beta = \\frac{1}{2}',
          why: 'Cả hai hệ số tách đều đẹp tuyệt đối bằng $\\frac{1}{2}$ nên phần dư còn lại là $\\frac{1}{2}(x + y)$ — khớp chính xác giả thiết $x + y \\ge 3$!',
          warn: 'Kiểm tra ngay: $1 - \\alpha = 1 - \\beta = \\frac{1}{2}$ bằng nhau mới ghép gọn được thành $(x + y)$!',
        },
        {
          expr: 'P = \\left(\\frac{x}{2} + \\frac{1}{2x}\\right) + \\left(\\frac{y}{2} + \\frac{2}{y}\\right) + \\frac{1}{2}(x + y)',
          why: 'Tách đúng theo hai hệ số vừa tính.',
        },
        {
          expr: 'P \\ge 2\\sqrt{\\frac{x}{2}\\cdot\\frac{1}{2x}} + 2\\sqrt{\\frac{y}{2}\\cdot\\frac{2}{y}} + \\frac{1}{2}\\cdot 3 = 1 + 2 + \\frac{3}{2} = \\frac{9}{2}. \\text{ Dấu "=" khi } x = 1,\\; y = 2',
          why: 'Áp dụng AM-GM cho hai cặp dương và thay $x + y \\ge 3$: cả $3$ bất đẳng thức đều đồng thời chạm dấu "=" tại $(x; y) = (1; 2)$.',
        },
      ],
      finalCheck:
        'Thử $(1; 2)$: $P = 1 + 2 + 0{,}5 + 1 = 4{,}5 = \\frac{9}{2}$. Thử $(1{,}5; 1{,}5)$: $P = 3 + 1/3 + 4/3 = 4{,}67 > 4{,}5$. Chuẩn xác!',
    },
    rubricTraps: [
      'Tách hệ số khiến phần dư là $0{,}4x + 0{,}6y$ không áp được giả thiết $x + y \\ge 3$ (-0,5đ).',
      'Dùng BĐT Hölder mà không chứng minh lại 3 dòng bằng AM-GM khi đề không cho dùng trực tiếp.',
      'Quên kiểm tra đồng thời mọi điều kiện dấu "=".',
    ],
    examScaling: {
      soHaNoi:
        'Dạng tách điểm rơi 1 biến ($a \\ge 2$) rất hay dùng cho Câu II.3 & Câu V Sở HN.',
      chuyenKhtn:
        'Bí quyết sống còn cho BĐT 2–3 biến không đối xứng ở Câu 2.2 & Câu 4 KHTN.',
    },
    practiceHints: [
      {
        problem:
          'Cho $a, b, c > 0$. Dùng BĐT Hölder (hoặc chứng minh trực tiếp) chứng minh $(a^3 + b^3 + c^3)(1 + 1 + 1)(1 + 1 + 1) \\ge (a + b + c)^3$.',
        hint1: 'Áp dụng Hölder cho $3$ bộ $(a^3, b^3, c^3)$, $(1, 1, 1)$ và $(1, 1, 1)$.',
        hint2: 'Nếu muốn chứng minh sơ cấp bằng AM-GM $3$ số, chuẩn hóa $a + b + c = 3$ rồi dùng $a^3 + 1 + 1 \\ge 3a$ cộng $3$ biến lại!',
        solution:
          'Đặt $S = a + b + c > 0$. Áp dụng BĐT AM-GM cho $3$ số dương: $\\left(\\frac{3a}{S}\\right)^3 + 1 + 1 \\ge 3\\cdot\\frac{3a}{S} = \\frac{9a}{S}$. Cộng $3$ bất đẳng thức tương tự cho $a, b, c$: $\\frac{27(a^3 + b^3 + c^3)}{S^3} + 6 \\ge \\frac{9(a+b+c)}{S} = 9 \\Rightarrow \\frac{27(a^3+b^3+c^3)}{S^3} \\ge 3 \\Leftrightarrow 9(a^3 + b^3 + c^3) \\ge (a + b + c)^3$. Dấu "=" khi $a = b = c$.',
        level: 'KHTN',
      },
    ],
    linkedLab: {
      labId: 'inequality',
      presetId: 'diem-roi-bay',
      label: 'Thử tách điểm rơi a ≥ 2 trong Lab Bất đẳng thức',
    },
  },

  'ds-13': {
    topicId: 'ds-13',
    targetTrack: 'khtn',
    intuition15s:
      'Với bất đẳng thức thuần nhất (nhân $a, b, c$ với $k > 0$ không đổi), bạn được quyền **chuẩn hóa** $a + b + c = 3$ hoặc $abc = 1$ để rút gọn bài toán. Nếu điều kiện $a, b, c \\ge 0$ mà tại $a = b = c$ không đạt dấu "=", hãy kiểm tra ngay **điểm rơi biên** $(0; 1; 1)$ hoặc $(0; 0; 3)$.',
    whyFormulaWorks:
      'Nếu $f(ka, kb, kc) = f(a, b, c)$ với mọi $k > 0$, chọn $k = \\frac{3}{a+b+c}$ biến bộ $(a, b, c)$ về bộ mới có tổng bằng $3$ mà không làm thay đổi giá trị biểu thức. Với các bất đẳng thức đạt dấu "=" tại biên $c = 0, a = b$, kỹ thuật hiệu quả nhất là dùng $c \\ge 0$ để gạt bớt hạng tử dương chứa $c$ hoặc đặt ẩn phụ $t = a + b$ rồi hạ về bất đẳng thức 1 biến theo $c$!',
    triggers: [
      'Thấy BĐT thuần nhất bậc $0$ như $\\sum \\frac{a^2}{b^2 + c^2}$ hay $\\frac{a^3+b^3+c^3}{abc}$ → kiểm tra tính thuần nhất rồi **chuẩn hóa** $a + b + c = 3$ hoặc $ab + bc + ca = 3$!',
      'Thấy giả thiết cho $a, b, c \\ge 0$ (có dấu bằng $0$!) và đề hỏi $P \\le M$ hay $P \\ge m$ mà thay $a = b = c$ không khớp cận → thử ngay bộ biên $(a, b, c) = (t, t, 0)$ và $(t, 0, 0)$!',
      'Thấy giả thiết $abc = 1$ với phân thức phức tạp → đổi biến kinh điển $a = \\frac{x}{y}, b = \\frac{y}{z}, c = \\frac{z}{x}$ (hoặc $a = \\frac{yz}{x^2}$) để khử hoàn toàn ràng buộc $abc = 1$ thành BĐT thuần nhất!',
    ],
    preconditions: [
      'CHỈ ĐƯỢC chuẩn hóa ($a+b+c=3$ hay $abc=1$) khi bất đẳng thức là **thuần nhất** (mọi hạng tử hai vế có cùng bậc tổng khi thay $(a, b, c) \\to (ka, kb, kc)$)!',
      'Khi có dấu "=" tại biên (như $a = b = 1, c = 0$), tuyệt đối không chia cho $c$ hay áp dụng đánh giá làm mất dấu "=" tại $c = 0$ (ví dụ đánh giá $c^2 + 1 \\ge 2c$ sẽ HỎNG dấu "=" tại $c = 0$!).',
    ],
    falseTriggers: [
      {
        cue: 'Gặp bài $a, b, c \\ge 0$ có $a + b + c = 2$, tìm Max của $ab + bc + ca - 2abc$ rồi đoán dấu "=" tại $a = b = c = 2/3$',
        whyTrap: 'Tại tâm $(2/3, 2/3, 2/3)$ biểu thức chỉ bằng $\\frac{20}{27} \\approx 0{,}74$, nhưng tại biên $(1, 1, 0)$ lại đạt hẳn $1 > \\frac{20}{27}$!',
        doInstead: 'Luôn bấm nhẩm $3$ bộ thử chuẩn trên mọi bài $a, b, c \\ge 0$: tâm $(t, t, t)$, biên hai số $(u, v, 0)$ và biên một số $(S, 0, 0)$ trước khi chọn hướng giải!',
      },
    ],
    keyLemmas: [
      '\\text{Đổi biến khử } abc = 1: \\quad a = \\frac{x}{y},\\; b = \\frac{y}{z},\\; c = \\frac{z}{x} \\quad (x, y, z > 0)',
      '\\text{Bổ đề hoán vị kinh điển (dấu "=" biên): } a^2 b + b^2 c + c^2 a + abc \\le \\frac{4}{27}(a + b + c)^3 \\quad (a, b, c \\ge 0)',
    ],
    workedExample: {
      title: 'Chứng minh BĐT có dấu "=" tại biên bằng sắp thứ tự biến (KHTN Vòng 2)',
      problem:
        'Cho $a, b, c \\ge 0$ thỏa mãn $a + b + c = 3$. Chứng minh $P = a^2 b + b^2 c + c^2 a + abc \\le 4$ và chỉ ra dấu "=".',
      steps: [
        {
          expr: '\\text{Không mất tính tổng quát (vì } P \\text{ hoán vị vòng), giả sử } b \\text{ nằm giữa } a \\text{ và } c: \\; (b - a)(b - c) \\le 0',
          why: 'Trong $3$ số thực bất kỳ luôn có $1$ số nằm giữa hai số kia; vì biểu thức đối xứng vòng quanh $(a,b,c)$ nên ta được chọn số nằm giữa là $b$!',
          warn: 'KHÔNG ĐƯỢC giả sử $a \\ge b \\ge c$ vì $a^2b + b^2c + c^2a$ chỉ hoán vị vòng, KHÔNG đối xứng hoàn toàn!',
        },
        {
          expr: 'c(b - a)(b - c) \\le 0 \\Leftrightarrow c(b^2 - ab - bc + ac) \\le 0 \\Leftrightarrow b^2 c + c^2 a \\le abc + bc^2',
          why: 'Nhân hai vế bất đẳng thức $(b - a)(b - c) \\le 0$ với $c \\ge 0$ để làm xuất hiện đúng cặp hạng tử hoán vị $b^2 c + c^2 a$ của biểu thức $P$!',
        },
        {
          expr: 'P - b(a + c)^2 = a^2 b + b^2 c + c^2 a + abc - (a^2 b + 2abc + bc^2) = c(b^2 - ab - bc + ac) = c(b - a)(b - c) \\le 0',
          why: 'Phép trừ thần kỳ này thu gọn toàn bộ $4$ hạng tử thành đúng $c(b - a)(b - c) \\le 0$, suy ra ngay $P \\le b(a + c)^2$!',
        },
        {
          expr: 'b(a + c)^2 = \\frac{1}{2}\\cdot (2b) \\cdot (a + c) \\cdot (a + c) \\le \\frac{1}{2}\\left(\\frac{2b + (a + c) + (a + c)}{3}\\right)^3 = \\frac{1}{2}\\left(\\frac{2(a+b+c)}{3}\\right)^3 = \\frac{1}{2}\\cdot 2^3 = 4',
          why: 'Áp dụng AM-GM 3 số cân bằng hệ số $2b = a + c$ để khử sạch biến về $a + b + c = 3$. Dấu "=" xảy ra khi $a = b = c = 1$ HOẶC tại biên $c = 0, a = 2, b = 1$ (và các hoán vị vòng)!',
        },
      ],
      finalCheck:
        'Thử tại tâm $(1, 1, 1)$: $P = 1+1+1+1 = 4$. Thử tại biên $(2, 1, 0)$: $P = 4\\cdot 1 + 0 + 0 + 0 = 4$. Cả hai điểm rơi đều chạm chính xác $4$!',
    },
    rubricTraps: [
      'Giả sử sai $a \\ge b \\ge c$ cho bất đẳng thức chỉ đối xứng hoán vị vòng (không đối xứng hoàn toàn) (-0,5đ đến -1,0đ!).',
      'Chuẩn hóa $a + b + c = 3$ cho một bất đẳng thức KHÔNG thuần nhất.',
      'Chỉ ghi dấu "=" tại tâm $(1, 1, 1)$ mà bỏ sót dấu "=" tại biên $(2, 1, 0)$ khi đề yêu cầu tìm tất cả các trường hợp dấu "=".',
    ],
    examScaling: {
      soHaNoi:
        'Không thi dạng 3 biến ở Sở HN.',
      chuyenKhtn:
        'Đây là bài toán mẫu mực kinh điển nhất của Câu 4 Vòng 2 KHTN: nắm vững mẹo "giả sử $b$ nằm giữa $a$ và $c$" là mở khóa hàng chục bài BĐT hoán vị vòng có dấu "=" biên!',
    },
    practiceHints: [
      {
        problem:
          'Cho $a, b, c > 0$ thỏa $abc = 1$. Chứng minh $\\frac{1}{a^3(b+c)} + \\frac{1}{b^3(c+a)} + \\frac{1}{c^3(a+b)} \\ge \\frac{3}{2}$.',
        hint1: 'Đổi biến nghịch đảo $x = \\frac{1}{a}, y = \\frac{1}{b}, z = \\frac{1}{c} \\Rightarrow xyz = 1$.',
        hint2: 'Khi đó $\\frac{1}{a^3(b+c)} = \\frac{x^3}{\\frac{1}{y} + \\frac{1}{z}} = \\frac{x^3 yz}{y + z} = \\frac{x^2}{y + z}$ rồi dùng Cauchy-Schwarz Engel!',
        solution:
          'Đặt $x = \\frac{1}{a}, y = \\frac{1}{b}, z = \\frac{1}{c} > 0 \\Rightarrow xyz = 1$. Khi đó $VT = \\sum \\frac{x^3 yz}{y + z} = \\sum \\frac{x^2}{y + z} \\ge \\frac{(x + y + z)^2}{2(x + y + z)} = \\frac{x + y + z}{2} \\ge \\frac{3\\sqrt[3]{xyz}}{2} = \\frac{3}{2}$. Dấu "=" khi $a = b = c = 1$.',
        level: 'KHTN',
      },
    ],
    linkedLab: {
      labId: 'inequality',
      presetId: 'ba-bien-khtn',
      label: 'Thử nghiệm 3 biến trong Lab Bất đẳng thức',
    },
  },

  'ds-7': {
    topicId: 'ds-7',
    targetTrack: 'khtn',
    intuition15s:
      'Bất đẳng thức **Schur bậc 3** ($a(a-b)(a-c) + b(b-c)(b-a) + c(c-a)(c-b) \\ge 0$) thực chất là cầu nối bí mật giữa **tổng, tổng tích đôi và tích ba biến ($p, q, r$)**! Nhờ nó, ta có công thức hạ bậc thần thánh cho $abc$: $abc \\ge \\frac{4pq - p^3}{9}$ (với $p = a+b+c, q = ab+bc+ca, r = abc$) — giữ được cả hai điểm rơi tâm $(1,1,1)$ lẫn biên $(1,1,0)$! Còn **Khai triển Abel** là chiêu tách tổng tích $\\sum a_i b_i$ theo hiệu $(a_i - a_{i+1})$ để chứng minh nhanh khi dãy đơn điệu.',
    whyFormulaWorks:
      'Giả sử $a \\ge b \\ge c \\ge 0$. Nhóm hai số hạng đầu của Schur: $a(a-b)(a-c) + b(b-c)(b-a) = (a - b)\\big[a(a - c) - b(b - c)\\big] = (a - b)^2(a + b - c) \\ge 0$ (vì $a \\ge c$ và $b \\ge 0$). Số hạng thứ ba $c(c - a)(c - b) \\ge 0$ (vì $c - a \\le 0$ và $c - b \\le 0$). Cộng lại $\\ge 0$ chỉ trong đúng 3 dòng sơ cấp! Khai triển ra thu ngay $a^3 + b^3 + c^3 + 3abc \\ge \\sum_{\\text{sym}} a^2 b$, hay dạng $p, q, r$: $r \\ge \\frac{4pq - p^3}{9}$.',
    triggers: [
      'Thấy bất đẳng thức đối xứng $3$ biến không âm liên hệ giữa $p = a+b+c$, $q = ab+bc+ca$, $r = abc$ (ví dụ $a^2 + b^2 + c^2 + 2abc + 1 \\ge 2(ab+bc+ca)$ hay $\\sum \\frac{1}{a+b} + \\dots$) → đổi sang $(p, q, r)$ và tung ngay **Schur bậc 3** $r \\ge \\max\\left(0, \\frac{4pq - p^3}{9}\\right)$!',
      'Thấy tổng tích $a_1 b_1 + a_2 b_2 + \\dots + a_n b_n$ với $a_1 \\ge a_2 \\ge \\dots \\ge a_n$ và các tổng riêng $B_k = b_1 + \\dots + b_k \\ge 0$ → dùng **Khai triển Abel** $\\sum a_i b_i = \\sum (a_i - a_{i+1})B_i + a_n B_n \\ge 0$!',
    ],
    preconditions: [
      'BĐT Schur chỉ áp dụng cho $3$ số **không âm** ($a, b, c \\ge 0$).',
      'Khi sử dụng Schur trong phòng thi KHTN, hãy chứng minh nhanh lại trong 3 dòng bằng giả sử $a \\ge b \\ge c \\ge 0$ để bài làm chặt chẽ tuyệt đối!',
    ],
    falseTriggers: [
      {
        cue: 'Thay $abc \\ge \\frac{4pq - p^3}{9}$ vào chiều bị ngược ($abc$ mang dấu TRỪ) hoặc khi $4pq - p^3 < 0$',
        whyTrap: 'Nếu cần chặn TRÊN của $abc$, phải dùng $abc \\le \\frac{p^3}{27}$ hoặc $abc \\le \\frac{pq}{9}$; còn Schur cho chặn DƯỚI của $abc$!',
        doInstead: 'Nhớ chiều cố định của Schur: **Chặn DƯỚI** cho $r = abc$: $9r \\ge 4pq - p^3$.',
      },
    ],
    keyLemmas: [
      '\\text{Schur bậc 3: } a^3 + b^3 + c^3 + 3abc \\ge ab(a+b) + bc(b+c) + ca(c+a) \\quad (a, b, c \\ge 0)',
      '\\text{Dạng } p, q, r: \\quad 9r \\ge 4pq - p^3 \\quad (p = a+b+c,\\; q = ab+bc+ca,\\; r = abc)',
      '\\text{Khai triển Abel: } \\sum_{k=1}^n a_k b_k = \\sum_{k=1}^{n-1} (a_k - a_{k+1})S_k + a_n S_n \\quad (S_k = b_1 + \\dots + b_k)',
    ],
    workedExample: {
      title: 'Dùng Schur dạng p, q, r giải gọn BĐT đề thi KHTN',
      problem:
        'Cho $a, b, c \\ge 0$ thỏa mãn $a + b + c = 3$. Chứng minh rằng $a^2 + b^2 + c^2 + abc \\ge 4$.',
      steps: [
        {
          expr: '\\text{Đặt } p = a + b + c = 3,\\; q = ab + bc + ca,\\; r = abc',
          why: 'Chuyển biểu thức đối xứng về bộ ba biến chuẩn $(p, q, r)$ để kích hoạt BĐT Schur.',
        },
        {
          expr: 'a^2 + b^2 + c^2 + abc = p^2 - 2q + r = 9 - 2q + r',
          why: 'Biểu diễn vế trái theo $q$ và $r$, thấy ngay $r$ mang dấu $+$ nên cần chặn dưới cho $r$!',
        },
        {
          expr: '\\text{Theo BĐT Schur bậc 3: } r \\ge \\frac{4pq - p^3}{9} = \\frac{12q - 27}{9} = \\frac{4}{3}q - 3',
          why: 'Áp dụng Schur (chứng minh lại $3$ dòng từ $(a-b)^2(a+b-c) + c(a-c)(b-c) \\ge 0$) để hạ bậc $r$ về tuyến tính theo $q$.',
        },
        {
          expr: 'VT = 9 - 2q + r \\ge 9 - 2q + \\frac{4}{3}q - 3 = 6 - \\frac{2}{3}q \\ge 6 - \\frac{2}{3}\\cdot 3 = 4',
          why: 'Vì $q = ab + bc + ca \\le \\frac{p^2}{3} = 3$ nên $-\\frac{2}{3}q \\ge -2$, chốt gọn $VT \\ge 4$! Dấu "=" khi $a = b = c = 1$.',
        },
      ],
      finalCheck:
        'Thử $(1,1,1)$: $3 + 1 = 4$. Thử biên $(1{,}5, 1{,}5, 0)$: $2{,}25 + 2{,}25 + 0 = 4{,}5 > 4$. Thử $(3, 0, 0)$: $9 > 4$. Hoàn toàn chính xác!',
    },
    rubricTraps: [
      'Dùng hệ quả $9r \\ge 4pq - p^3$ mà không chứng minh lại Schur 3 dòng (-0,25đ).',
      'Nhầm hệ số khai triển $p^3 - 3pq + 3r = a^3 + b^3 + c^3$ (quên hệ số $3$ trước $pq$ hoặc $r$).',
      'Dùng sai chiều đánh giá $q \\le \\frac{p^2}{3}$.',
    ],
    examScaling: {
      soHaNoi:
        'Không thi trong đề công lập Sở HN.',
      chuyenKhtn:
        'Vũ khí hạng nặng của Câu 4 Vòng 2 KHTN: cực mạnh cho mọi BĐT đối xứng $3$ biến chứa $abc$ đi kèm $a+b+c$ và $ab+bc+ca$.',
    },
    practiceHints: [
      {
        problem:
          'Cho $a, b, c \\ge 0$ thỏa mãn $a + b + c = 3$. Chứng minh $4(ab + bc + ca) \\le 9 + 3abc$.',
        hint1: 'Đặt $p = 3, q = ab+bc+ca, r = abc$: bất đẳng thức cần chứng minh chính là $4q \\le 9 + 3r$.',
        hint2: 'Nhân $3$ hai vế thành $12q \\le 27 + 9r \\Leftrightarrow 9r \\ge 12q - 27 = 4pq - p^3$ — khớp ĐÚNG BĐT Schur!',
        solution:
          'Viết lại $4pq - p^3 = 12q - 27$. Theo BĐT Schur bậc $3$ cho $a, b, c \\ge 0$, ta có $9r \\ge 4pq - p^3 = 12q - 27$. Chia cả hai vế cho $3$ thu ngay $3r \\ge 4q - 9 \\Leftrightarrow 4(ab + bc + ca) \\le 9 + 3abc$. Dấu "=" xảy ra khi $a = b = c = 1$ hoặc $(a, b, c)$ là hoán vị của $(\\frac{3}{2}, \\frac{3}{2}, 0)$.',
        level: 'KHTN',
      },
    ],
  },

  'ds-8a': {
    topicId: 'ds-8a',
    targetTrack: 'khtn',
    intuition15s:
      'Khi đề bắt chứng minh tổng ba hàm $1$ biến giống hệt nhau $f(a) + f(b) + f(c) \\ge 3f(1)$ với điều kiện $a + b + c = 3$, **Kỹ thuật UCT (Hệ số bất định — Tiếp tuyến sơ cấp)** tìm một đường thẳng $y = k(x - 1) + f(1)$ nằm sát dưới đồ thị $f(x)$ sao cho $f(x) \\ge k(x - 1) + f(1)$! Cộng $3$ biến lại, phần $k[(a-1)+(b-1)+(c-1)] = 0$ tự triệt tiêu sạch sẽ — KHÔNG HỀ CẦN ĐẠO HÀM!',
    whyFormulaWorks:
      'Để bất đẳng thức phụ $f(x) - f(1) - k(x - 1) \\ge 0$ đúng xung quanh điểm rơi $x = 1$, đa thức (hoặc tử số sau quy đồng) BẮT BUỘC phải chứa **nhân tử kép $(x - 1)^2$** (nhờ đó giữ nguyên dấu không đổi khi $x$ vượt qua $1$)! Ta chỉ cần chia đa thức cho $(x - 1)$ lần $1$, rồi chọn hệ số $k$ sao cho thương vẫn nhận $x = 1$ làm nghiệm — hoàn toàn 100% đại số lớp 8–9!',
    triggers: [
      'Thấy BĐT tách biến hoàn toàn dạng $f(a) + f(b) + f(c) \\ge C$ (hoặc $\\le C$) đi kèm giả thiết tổng cố định $a + b + c = S$ (hay $a^2 + b^2 + c^2 = S$) → nghĩ ngay tới **UCT (hạ bậc tuyến tính)**!',
      'Dấu hiệu kiểm tra nhanh UCT có hoạt động hay không: sau khi tìm $k$ để xuất hiện $(x - 1)^2$, phần nhân tử còn lại $g(x)$ phải không âm trên toàn bộ miền biến (ví dụ $0 < x < 3$)!',
    ],
    preconditions: [
      'Tuyệt đối KHÔNG dùng đạo hàm $f\'(1)$ trong bài thi vào 10! Hãy tìm $k$ ngoài nháp bằng phép chia nhân tử $(x - 1)^2$ (nhóm sao cho hệ số của $(x - 1)$ bằng $0$), còn vào bài thi chỉ cần viết thẳng: "Ta chứng minh bất đẳng thức phụ $f(x) \\ge k(x - 1) + f(1)$" rồi quy đồng rút ra $(x - 1)^2 \\cdot g(x) \\ge 0$!',
      'Kiểm tra xem $g(x) \\ge 0$ có đúng với MỌI $x \\in (0; 3)$ không! Nếu $g(x)$ bị âm gần $x = 3$ (ví dụ với $x > 2{,}5$), hãy tách riêng trường hợp có 1 biến $> 2{,}5$ để xử lý bằng cách chặn trực tiếp!',
    ],
    falseTriggers: [
      {
        cue: 'Viết BĐT phụ $f(x) \\ge k(x - 1) + f(1)$ chỉ thử đúng tại $x = 1$ mà quên kiểm tra $x \\in (0; 3)$ gần biên $x = 3$',
        whyTrap: 'Nhiều hàm cong đổi dấu ở gần biên (ví dụ nhân tử phụ là $(2 - x)$ sẽ bị âm khi $x > 2$)!',
        doInstead: 'Luôn kiểm tra dấu nhân tử phụ $g(x)$ trên toàn miền $(0; S)$ trước khi cộng 3 biến.',
      },
    ],
    keyLemmas: [
      '\\text{UCT cơ bản (khi } a + b + c = 3\\text{): Tìm } k \\text{ sao cho } f(x) - f(1) - k(x - 1) = (x - 1)^2 \\cdot Q(x) \\ge 0',
      '\\text{Cộng 3 biến: } \\sum f(a) \\ge 3f(1) + k(a + b + c - 3) = 3f(1)',
    ],
    workedExample: {
      title: 'Kỹ thuật UCT sơ cấp (tìm k bằng nhân tử kép (x − 1)²) cho BĐT KHTN',
      problem:
        'Cho $a, b, c > 0$ thỏa mãn $a + b + c = 3$. Chứng minh rằng $\\frac{1}{a^2 + 1} + \\frac{1}{b^2 + 1} + \\frac{1}{c^2 + 1} \\ge \\frac{3}{2}$.',
      steps: [
        {
          expr: '\\text{Xét BĐT phụ: } \\frac{1}{x^2 + 1} \\ge \\frac{1}{2} + k(x - 1) \\quad (\\text{với } x > 0)',
          why: 'Tại $x = 1$ thì $\\frac{1}{1^2 + 1} = \\frac{1}{2}$; cần tìm $k$ để vế trái trừ vế phải có nhân tử kép $(x - 1)^2$.',
        },
        {
          expr: '\\frac{1}{x^2+1} - \\frac{1}{2} - k(x-1) = \\frac{1 - x^2 - 2k(x-1)(x^2+1)}{2(x^2+1)} = \\frac{-(x-1)\\big[x + 1 + 2k(x^2+1)\\big]}{2(x^2+1)}',
          why: 'Rút nhân tử $(x - 1)$ lần thứ nhất; để biểu thức trong ngoặc vuông tiếp tục chứa $(x - 1)$, ta cho $x = 1$ vào ngoặc vuông phải bằng $0$: $1 + 1 + 2k(2) = 0 \\Leftrightarrow k = -\\frac{1}{2}$!',
          warn: 'Hoàn toàn $100\\%$ đại số THCS, không hề dùng đạo hàm mà vẫn tìm ra chính xác tuyệt đối $k = -\\frac{1}{2}$!',
        },
        {
          expr: '\\text{Thay } k = -\\frac{1}{2}: \\quad \\frac{1}{x^2 + 1} - \\left(1 - \\frac{x}{2}\\right) = \\frac{2 - (2 - x)(x^2 + 1)}{2(x^2 + 1)} = \\frac{x(x^2 - 2x + 1)}{2(x^2 + 1)} = \\frac{x(x - 1)^2}{2(x^2 + 1)} \\ge 0 \\quad \\forall x > 0',
          why: 'Kiểm chứng phép biến đổi tương đương tuyệt đẹp: với mọi $x > 0$, cả tử $x(x-1)^2 \\ge 0$ lẫn mẫu $2(x^2+1) > 0$, nên $\\frac{1}{x^2 + 1} \\ge 1 - \\frac{x}{2}$ ĐÚNG VỚI MỌI $x > 0$!',
        },
        {
          expr: '\\text{Cộng 3 biến } a, b, c: \\quad VT \\ge \\left(1 - \\frac{a}{2}\\right) + \\left(1 - \\frac{b}{2}\\right) + \\left(1 - \\frac{c}{2}\\right) = 3 - \\frac{a + b + c}{2} = 3 - \\frac{3}{2} = \\frac{3}{2}',
          why: 'Tổng $a + b + c = 3$ đóng khít chứng minh! Dấu "=" khi $a = b = c = 1$.',
        },
      ],
      finalCheck:
        'Thử $x = 2$: $\\frac{1}{5} = 0{,}2 \\ge 1 - 1 = 0$ (đúng). Thử $x = 0{,}5$: $\\frac{1}{1{,}25} = 0{,}8 \\ge 0{,}75$ (đúng). Mọi $x > 0$ đều thỏa!',
    },
    rubricTraps: [
      'Dùng công thức đạo hàm $k = f\'(1)$ trong bài thi vào lớp 10 (vi phạm phạm vi chương trình THCS!).',
      'Quên kiểm tra dấu nhân tử phụ $Q(x)$ trên toàn bộ miền của biến $x$.',
      'Sai dấu khi quy đồng phân thức chứng minh BĐT phụ.',
    ],
    examScaling: {
      soHaNoi:
        'Đôi khi có thể dùng nhẹ cho bài cực trị 1–2 biến, nhưng chủ yếu là sân chơi Chuyên.',
      chuyenKhtn:
        'Siêu vũ khí giải cực nhanh các bài BĐT tách biến Câu 4 Vòng 2 KHTN chỉ trong 10 dòng siêu sạch.',
    },
    practiceHints: [
      {
        problem:
          'Cho $a, b, c > 0$ thỏa mãn $a + b + c = 3$. Chứng minh $\\frac{a}{a + 1} + \\frac{b}{b + 1} + \\frac{c}{c + 1} \\le \\frac{3}{2}$.',
        hint1: 'Xét BĐT phụ $\\frac{x}{x + 1} \\le \\frac{1}{2} + k(x - 1)$.',
        hint2: 'Biến đổi $\\frac{1}{2} + k(x-1) - \\frac{x}{x+1} = \\frac{(x-1)(2kx + 2k - 1)}{2(x+1)}$, chọn $k$ sao cho $2k(1) + 2k - 1 = 0 \\Rightarrow k = \\frac{1}{4}$!',
        solution:
          'Với mọi $x > 0$, ta xét hiệu: $\\left(\\frac{1}{4}x + \\frac{1}{4}\\right) - \\frac{x}{x + 1} = \\frac{(x+1)^2 - 4x}{4(x+1)} = \\frac{(x - 1)^2}{4(x + 1)} \\ge 0$. Do đó $\\frac{x}{x + 1} \\le \\frac{x + 1}{4}$. Cộng ba bất đẳng thức cho $a, b, c > 0$: $VT \\le \\frac{(a + b + c) + 3}{4} = \\frac{6}{4} = \\frac{3}{2}$. Dấu "=" khi $a = b = c = 1$.',
        level: 'KHTN',
      },
    ],
  },

  'ds-8b': {
    topicId: 'ds-8b',
    targetTrack: 'khtn',
    intuition15s:
      '**Cauchy-Schwarz 2 tầng** gài nhân tử phụ $t_i$ để gom căn thức hoặc phân thức qua hai nhịp cộng mẫu liên tiếp. Còn **Dồn biến** kéo hai biến $(b, c)$ về trung bình $t = \\frac{b+c}{2}$ (hoặc $\\sqrt{bc}$), thu gọn bài toán $3$ biến về $1$ biến $f(a, t, t)$ giải gọn bằng hằng đẳng thức.',
    whyFormulaWorks:
      'Với bài toán chứng minh $f(a, b, c) \\ge C$ dưới ràng buộc $a + b + c = S$, nếu chứng minh được $f(a, b, c) \\ge f\\left(a, \\frac{b+c}{2}, \\frac{b+c}{2}\\right)$ (khi chọn $a$ là biến nhỏ nhất hoặc lớn nhất), thì việc kiểm chứng $f(a, t, t) \\ge C$ với $a = S - 2t$ trở thành một bất đẳng thức **1 biến duy nhất** theo $t$!',
    triggers: [
      'Thấy BĐT đối xứng $3$ biến dạng tổng căn bậc hai (như $\\sqrt{a^2 + bc} + \\dots$) hoặc phân thức phức tạp không dùng được UCT → thử **Cauchy-Schwarz chọn điểm rơi khéo** (tạo mẫu trùng nhau) hoặc **Dồn biến** về $(a, t, t)$!',
      'Thấy đề cho $a + b + c = 3$ và biểu thức đối xứng $3$ biến khó hạ bậc → viết hiệu $f(a, b, c) - f(a, t, t)$ để lôi ngay nhân tử $(b - c)^2$ ra ngoài!',
    ],
    preconditions: [
      'Trong Dồn biến, trước khi viết $f(a, b, c) \\ge f(a, t, t)$, phải chọn đúng biến giữ nguyên $a$ (ví dụ giả sử $a = \\min(a, b, c)$ hoặc $a = \\max(a, b, c)$) sao cho hệ số đứng trước $(b - c)^2$ chắc chắn không âm!',
      'Phải chứng minh ĐẦY ĐỦ cả 2 bước: Bước 1 $f(a, b, c) \\ge f(a, t, t)$ và Bước 2 $f(a, t, t) \\ge C$ (kiểm tra rõ miền của $t$)!',
    ],
    falseTriggers: [
      {
        cue: 'Dồn biến về $f(a, t, t)$ rồi chứng minh $f(a, b, c) \\ge f(a, t, t)$ cho mọi $a$, nhưng thực tế hệ số của $(b - c)^2$ chỉ dương khi $a \\le 1$ (tức $a = \\min$)',
        whyTrap: 'Nếu không sắp thứ tự chọn $a = \\min(a, b, c) \\le 1$ thì bước dồn biến bị sai khi $a > 1$!',
        doInstead: 'Vì biểu thức đối xứng, luôn chủ động chọn $a = \\min(a, b, c)$ hoặc $a = \\max(a, b, c)$ để khóa dấu hệ số của $(b - c)^2$.',
      },
    ],
    keyLemmas: [
      '\\text{Dồn biến trung bình cộng } t = \\frac{b+c}{2}: \\quad b^2 + c^2 - 2t^2 = \\frac{(b-c)^2}{2},\\quad t^2 - bc = \\frac{(b-c)^2}{4}',
      '\\text{Cauchy-Schwarz gài tham số: } \\sqrt{a^2 + x} \\text{ ghép với } \\sqrt{k + y} \\text{ sao cho tỉ số tại điểm rơi bằng nhau}',
    ],
    workedExample: {
      title: 'Kỹ thuật Dồn biến trung bình cộng rút 3 biến về 1 biến (KHTN Vòng 2)',
      problem:
        'Cho $a, b, c > 0$ thỏa mãn $a + b + c = 3$. Chứng minh $f(a, b, c) = a^2 + b^2 + c^2 + abc \\ge 4$ bằng kỹ thuật Dồn biến.',
      steps: [
        {
          expr: '\\text{Không mất tính tổng quát, giả sử } a = \\min(a, b, c) \\Rightarrow 0 < a \\le 1 \\text{ (vì } 3a \\le a + b + c = 3)',
          why: 'Chọn biến giữ nguyên là số nhỏ nhất $a \\le 1$ để bước dồn biến có hệ số dương tuyệt đối.',
        },
        {
          expr: '\\text{Đặt } t = \\frac{b + c}{2} = \\frac{3 - a}{2} > 0. \\text{ Xét hiệu: } f(a, b, c) - f(a, t, t) = (b^2 + c^2 - 2t^2) + a(bc - t^2)',
          why: 'Thay cặp $(b, c)$ bằng cặp $(t, t)$ giữ nguyên tổng $a + t + t = 3$ để so sánh giá trị hàm.',
        },
        {
          expr: 'f(a, b, c) - f(a, t, t) = \\frac{(b - c)^2}{2} - a\\cdot\\frac{(b - c)^2}{4} = \\frac{(2 - a)(b - c)^2}{4} \\ge 0',
          why: 'Vì $a \\le 1 < 2$ nên $2 - a > 0$, suy ra hiệu luôn không âm! Bài toán $3$ biến lập tức thu gọn về chứng minh $f(a, t, t) \\ge 4$!',
          warn: 'Để ý thấy nhờ bước chọn $a \\le 1$ ở đầu bài mà ta có ngay $2 - a > 0$!',
        },
        {
          expr: 'f(a, t, t) - 4 = a^2 + 2t^2 + at^2 - 4 = (3 - 2t)^2 + 2t^2 + (3 - 2t)t^2 - 4 = -2t^3 + 9t^2 - 12t + 5 = (t - 1)^2(5 - 2t) \\ge 0',
          why: 'Thế $a = 3 - 2t$ thu đa thức 1 biến theo $t$: vì $t = \\frac{3 - a}{2} < \\frac{3}{2} < \\frac{5}{2}$ nên $5 - 2t > 0$! Do đó $f(a, t, t) \\ge 4$. Dấu "=" khi $t = 1, b = c \\Leftrightarrow a = b = c = 1$.',
        },
      ],
      finalCheck:
        'Kiểm tra khai triển $(t - 1)^2(5 - 2t) = (t^2 - 2t + 1)(5 - 2t) = -2t^3 + 9t^2 - 12t + 5$ — khớp từng hệ số với $(9 - 12t + 4t^2) + 2t^2 + 3t^2 - 2t^3 - 4$!',
    },
    rubricTraps: [
      'Không chỉ ra khoảng chặn của biến mới $t$ (ví dụ $0 < t < \\frac{3}{2}$) để chứng minh nhân tử $(5 - 2t) > 0$ (-0,25đ).',
      'Quên sắp thứ tự chọn $a = \\min(a, b, c)$ khiến bước kiểm tra dấu $(2 - a)$ bị hở.',
      'Tính sai hằng đẳng thức $b^2 + c^2 - 2t^2 = \\frac{(b-c)^2}{2}$ (hay nhầm thành $(b-c)^2$).',
    ],
    examScaling: {
      soHaNoi:
        'Không thi trong đề công lập Sở HN.',
      chuyenKhtn:
        'Chiêu cuối cực mạnh cho Câu 4 Vòng 2 KHTN khi các bất đẳng thức cổ điển gặp khó — biến bài $3$ biến thành đa thức $1$ biến có nhân tử kép $(t - 1)^2$.',
    },
    practiceHints: [
      {
        problem:
          'Cho $a, b, c > 0$. Chứng minh $\\left(\\frac{a^2}{b} + \\frac{b^2}{c} + \\frac{c^2}{a}\\right)(a^2 b + b^2 c + c^2 a) \\ge (a^2 + b^2 + c^2)^2$.',
        hint1: 'Áp dụng trực tiếp Bunyakovsky cho 2 bộ số $\\left(\\frac{a}{\\sqrt{b}}, \\frac{b}{\\sqrt{c}}, \\frac{c}{\\sqrt{a}}\\right)$ và $(a\\sqrt{b}, b\\sqrt{c}, c\\sqrt{a})$.',
        hint2: 'Tích từng cặp hạng tử tương ứng là $a^2, b^2, c^2$!',
        solution:
          'Áp dụng BĐT Bunyakovsky cho $3$ cặp số dương: $\\left(\\frac{a^2}{b} + \\frac{b^2}{c} + \\frac{c^2}{a}\\right)(a^2 b + b^2 c + c^2 a) \\ge \\left(\\frac{a}{\\sqrt{b}}\\cdot a\\sqrt{b} + \\frac{b}{\\sqrt{c}}\\cdot b\\sqrt{c} + \\frac{c}{\\sqrt{a}}\\cdot c\\sqrt{a}\\right)^2 = (a^2 + b^2 + c^2)^2$. Dấu "=" xảy ra khi $a = b = c$.',
        level: 'KHTN',
      },
    ],
  },

  'hh-1': {
    topicId: 'hh-1',
    targetTrack: 'both',
    intuition15s:
      'Trong tam giác nhọn $ABC$ có $3$ đường cao $AD, BE, CF$ cắt nhau tại trực tâm $H$, chỉ riêng một hình vẽ này đã giấu sẵn **đúng 6 tứ giác nội tiếp** (3 tứ giác tổng góc đối $90^\\circ + 90^\\circ$: $AEHF, BDHF, CDHE$ và 3 tứ giác cùng nhìn 1 cạnh dưới góc $90^\\circ$: $BFEC, AFDC, ABDE$)! Cộng thêm **đường kính $AA\'$** tạo hình bình hành $BHCA\'$ là bạn nắm trong tay chìa khóa của $80\\%$ bài hình học thi vào 10!',
    whyFormulaWorks:
      'Mỗi cặp chân đường cao tạo ra các góc vuông $90^\\circ$ liên tiếp, từ đó sinh ra đồng loạt các cặp góc nội tiếp bằng nhau: (1) $\\triangle AEF \\sim \\triangle ABC$ (vì $\\widehat{AEF} = \\widehat{ABC}$ do tứ giác $BFEC$ nội tiếp); (2) $HA \\cdot HD = HB \\cdot HE = HC \\cdot HF$; (3) Các đường cao $AD, BE, CF$ chính là các đường phân giác trong của tam giác bàn đạp $\\triangle DEF$; và (4) Điểm đối xứng của $H$ qua $BC$ và qua trung điểm $M$ của $BC$ đều rơi ĐÚNG lên đường tròn $(O)$!',
    triggers: [
      'Thấy tam giác nhọn $ABC$ có $3$ đường cao $AD, BE, CF$ đồng quy tại $H$ → gọi ngay kho báu: $6$ tứ giác nội tiếp + $OA \\perp EF$ + $H$ là tâm nội tiếp $\\triangle DEF$ + đối xứng của $H$ qua $BC$ thuộc $(O)$!',
      'Đề hỏi chứng minh $OA \\perp EF$ → kẻ tiếp tuyến $Ax$ của $(O)$ để dùng $\\widehat{xAB} = \\widehat{ACB} = \\widehat{AFE}$ (so le trong $\\Rightarrow Ax \\parallel EF$, mà $OA \\perp Ax \\Rightarrow OA \\perp EF$)!',
      'Đề hỏi chứng minh $AD$ là phân giác $\\widehat{EDF}$ → lần hai góc bằng nhau cùng bằng $90^\\circ - \\widehat{C}$ qua hai tứ giác nội tiếp $BDHF$ và $CDHE$!',
    ],
    preconditions: [
      'Ghi nhớ giả thiết **tam giác nhọn**: nếu $\\triangle ABC$ tù thì trực tâm $H$ nằm NGOÀI tam giác và thứ tự góc bù/góc bằng thay đổi (lúc đó $H$ là tâm bàng tiếp của $\\triangle DEF$, không phải tâm nội tiếp!).',
      'Khi dùng tính chất $OA \\perp EF$ hay $H\' \\in (O)$ trong phòng thi, phải chứng minh lại ngắn gọn ($3 - 4$ dòng) chứ không được mặc nhiên công nhận.',
    ],
    falseTriggers: [
      {
        cue: 'Thấy $BFEC$ nội tiếp rồi đọc nhầm $\\widehat{AEF} = \\widehat{ACB}$ thay vì $\\widehat{AEF} = \\widehat{ABC}$',
        whyTrap: 'Trong tứ giác nội tiếp $BFEC$, góc ngoài tại đỉnh $E$ ($\\widehat{AEF}$) bằng góc đối trong tại đỉnh **$B$** ($\\widehat{FBC} = \\widehat{ABC}$), KHÔNG phải góc $C$!',
        doInstead: 'Nhớ nhanh quy tắc "đảo cạnh": $\\triangle AEF \\sim \\triangle ABC$ theo đúng thứ tự $E \\leftrightarrow B$, $F \\leftrightarrow C$!',
      },
    ],
    keyLemmas: [
      '\\text{6 tứ giác nội tiếp: } AEHF,\\; BDHF,\\; CDHE \\text{ (góc đối } 90^\\circ+90^\\circ) \\;\\&\\; BFEC,\\; AFDC,\\; ABDE \\text{ (góc kề } 90^\\circ)',
      'OA \\perp EF, \\quad OB \\perp FD, \\quad OC \\perp DE \\quad | \\quad HA\\cdot HD = HB\\cdot HE = HC\\cdot HF',
      '\\text{Đường kính } AA\': \\quad BHCA\' \\text{ là hình bình hành} \\Rightarrow H, M, A\' \\text{ thẳng hàng và } AH = 2OM',
    ],
    workedExample: {
      title: 'Chứng minh OA ⊥ EF và H là tâm nội tiếp △DEF (Nền tảng Vòng 1–2 KHTN)',
      problem:
        'Cho tam giác nhọn $ABC$ nội tiếp $(O)$ với ba đường cao $AD, BE, CF$ cắt nhau tại $H$. Chứng minh: (a) $OA \\perp EF$; (b) $H$ là tâm đường tròn nội tiếp $\\triangle DEF$.',
      steps: [
        {
          expr: '\\text{Kẻ tiếp tuyến } Ax \\text{ của } (O) \\text{ (tia } Ax \\text{ và } C \\text{ ở hai phía của } AB) \\Rightarrow \\widehat{xAB} = \\widehat{ACB}',
          why: 'Góc tạo bởi tia tiếp tuyến $Ax$ và dây cung $AB$ bằng góc nội tiếp $\\widehat{ACB}$ cùng chắn cung nhỏ $AB$.',
        },
        {
          expr: '\\widehat{BFC} = \\widehat{BEC} = 90^\\circ \\Rightarrow BFEC \\text{ nội tiếp} \\Rightarrow \\widehat{AFE} = \\widehat{ACB} = \\widehat{xAB}',
          why: 'Góc ngoài tại đỉnh $F$ của tứ giác nội tiếp $BFEC$ bằng góc đối trong tại đỉnh $C$, tạo ra cặp góc so le trong bằng nhau $\\widehat{AFE} = \\widehat{xAF}$!',
        },
        {
          expr: '\\Rightarrow Ax \\parallel EF. \\text{ Mà } OA \\perp Ax \\; (\\text{tiếp tuyến}) \\Rightarrow OA \\perp EF',
          why: 'Đường thẳng vuông góc với một trong hai đường thẳng song song thì vuông góc với đường còn lại.',
        },
        {
          expr: 'BDHF \\text{ nội tiếp} \\Rightarrow \\widehat{HDF} = \\widehat{HBF} = 90^\\circ - \\widehat{BAC}; \\quad CDHE \\text{ nội tiếp} \\Rightarrow \\widehat{HDE} = \\widehat{HCE} = 90^\\circ - \\widehat{BAC}',
          why: 'Cả hai góc $\\widehat{HDF}$ và $\\widehat{HDE}$ đều phụ với $\\widehat{BAC}$ nên bằng nhau $\\Rightarrow DH$ là phân giác $\\widehat{EDF}$. Làm tương tự cho $EH$, suy ra $H$ là giao điểm hai đường phân giác trong nên là tâm nội tiếp $\\triangle DEF$!',
          warn: 'Kiểm tra rõ tam giác $ABC$ nhọn nên $H$ nằm trong $\\triangle DEF$ và các tia $DH, EH$ nằm giữa hai cạnh của góc tương ứng.',
        },
      ],
      finalCheck:
        'Kỹ thuật kẻ tiếp tuyến phụ $Ax$ chứng minh $OA \\perp EF$ chỉ mất đúng $4$ dòng, dùng lại được trong hầu hết mọi bài hình KHTN và Sở HN.',
    },
    rubricTraps: [
      'Nhầm đỉnh tương ứng $\\widehat{AEF} = \\widehat{ACB}$ (đúng phải là $\\widehat{AEF} = \\widehat{ABC}$) (-0,5đ).',
      'Quên nêu tia tiếp tuyến $Ax$ nằm về phía nào so với $AB$ khi lập cặp góc so le trong.',
      'Không chứng minh tứ giác $BDHF, CDHE$ nội tiếp trước khi suy ra cặp góc nội tiếp bằng nhau.',
    ],
    examScaling: {
      soHaNoi:
        'Trực tiếp giải quyết ý 2 và ý 3 Câu IV.2 Sở HN ($3{,}0$đ) trong các đề có 3 đường cao.',
      chuyenKhtn:
        'Cấu hình nền móng quan trọng nhất của Hình học KHTN — dẫn trực tiếp sang Đường tròn Euler `hh-2` và Hàng điểm điều hòa `hh-4`.',
    },
    practiceHints: [
      {
        problem:
          'Trong tam giác nhọn $ABC$ nội tiếp $(O)$ với trực tâm $H$ và đường cao $AD$, gọi $H_1$ là giao điểm thứ hai của $AD$ với $(O)$. Chứng minh $D$ là trung điểm $HH_1$ (tức $H_1$ đối xứng với $H$ qua $BC$).',
        hint1: 'Chứng minh $\\triangle BHH_1$ cân tại $B$ bằng cách chỉ ra $BD$ vừa là đường cao vừa là phân giác $\\widehat{HBH_1}$.',
        hint2: 'So sánh $\\widehat{CBH}$ ($= 90^\\circ - \\widehat{C}$) với $\\widehat{CBH_1}$ ($= \\widehat{CAH_1} = 90^\\circ - \\widehat{C}$).',
        solution:
          'Ta có $\\widehat{CBH} = 90^\\circ - \\widehat{ACB}$ (trong $\\triangle BCE$ vuông tại $E$). Mặt khác trên $(O)$, $\\widehat{CBH_1} = \\widehat{CAH_1} = \\widehat{CAD} = 90^\\circ - \\widehat{ACB}$ (cùng chắn cung $CH_1$). Suy ra $\\widehat{CBH} = \\widehat{CBH_1}$, nên $BD$ vừa là đường cao vừa là phân giác của $\\triangle BHH_1 \\Rightarrow \\triangle BHH_1$ cân tại $B \\Rightarrow DH = DH_1$.',
        level: 'Cận Chuyên',
      },
    ],
    linkedLab: {
      labId: 'circle',
      presetId: 'tiep-tuyen-day-cung',
      label: 'Xem góc tiếp tuyến & dây cung trong Lab Đường tròn',
    },
  },
};
