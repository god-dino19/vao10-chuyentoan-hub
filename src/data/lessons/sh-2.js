export default {
  id: 'sh-2',
  title: 'Đồng dư thức & Mẹo chia hết cho hợp số (30, 60)',
  part: 1,
  subject: 'Số học',
  level: 'Nền tảng',
  examWeight: '1.0 – 1.5 điểm (Câu 2.1 Vòng 1 & Vòng 2)',
  estimatedTime: '15 phút',
  isPlaceholder: false,
  visual: {
    type: 'modulo-clock',
    title: 'Đồng hồ Modulo tương tác',
    subtitle: 'Chọn modulo m và trượt số a để xem kim đồng hồ chỉ đúng số dư',
  },
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào công thức',
      content: `- **Đồng dư là gì?** Hãy nhìn chiếc đồng hồ $12$ giờ: $14$ giờ chiều hay $26$ giờ nữa thì kim giờ cũng đều chỉ đúng vào số $2$. Trong toán học, ta viết $14 \\equiv 2 \\pmod{12}$ — nghĩa là chia cho $12$ đều dư $2$. Thay vì tính với số khổng lồ (như $2^{100}$), ta chỉ cần giữ lại **phần dư** nhỏ xíu của nó để cộng, trừ, nhân cho nhẹ đầu.
- **Chia hết cho hợp số ($30, 60$):** Muốn biết một số có chia hết cho $60$ hay không, kiểm tra trực tiếp rất khó. Ta tách $60 = 3 \\cdot 4 \\cdot 5$. Vì $3, 4, 5$ không có ước chung nào lớn hơn $1$, nên chỉ cần số đó chia hết cho từng anh $3, 4, 5$ riêng lẻ là chắc chắn chia hết cho $60$.`,
    },
    {
      type: 'theorem',
      title: 'Tính chất đồng dư cần nắm',
      content: `Cho số nguyên dương $m > 0$. Ta viết $a \\equiv b \\pmod{m}$ nếu $(a - b) \\vdots m$.
- **Cộng, trừ, nhân, lũy thừa:** Nếu $a \\equiv b \\pmod{m}$ và $c \\equiv d \\pmod{m}$ thì:
  - $a \\pm c \\equiv b \\pm d \\pmod{m}$
  - $ac \\equiv bd \\pmod{m}$
  - $a^k \\equiv b^k \\pmod{m}$ với mọi $k \\in \\mathbb{Z}^+$.
- **Tách hợp số:** Nếu $m = p_1^{e_1} p_2^{e_2} \\cdots p_k^{e_k}$ (các $p_i$ nguyên tố khác nhau), muốn chứng minh $A \\vdots m$, chỉ cần chứng minh $A$ chia hết cho từng lũy thừa $p_i^{e_i}$.`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy nhiều số nguyên tố liên tiếp hoặc nằm trong khoảng hẹp** (như $p < q < r < s < p+10$): xét số dư của chúng khi chia cho $3$ và $5$ để khóa chặt vị trí của từng số.
- **Thấy lũy thừa bậc $5$ như $a^5 + b^5$ và số $30$:** Nhớ ngay tính chất $n^5 - n = n(n-1)(n+1)(n^2+1)$ luôn chia hết cho $30$ với mọi số nguyên $n$.`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Không được tùy tiện chia 2 vế đồng dư:** Từ $2a \\equiv 2b \\pmod{6}$ **không** suy ra được $a \\equiv b \\pmod{6}$ (mà chỉ là $\\pmod{3}$). Chỉ được chia cả hai vế cho $c$ khi $\\gcd(c, m) = 1$.
- **Tách hợp số sai:** Không được tách $12 = 2 \\cdot 6$ rồi chứng minh chia hết cho $2$ và $6$ (vì $\\gcd(2, 6) = 2 \\ne 1$, ví dụ số $6$ chia hết cho cả $2$ và $6$ nhưng không chia hết cho $12$). Phải tách thành $12 = 3 \\cdot 4$.`,
    },
  ],
  examples: [
    {
      id: 'sh2-ex1',
      title: 'Ví dụ (Đề kiểm tra KHTN Vòng 2 – Đợt 1 ngày 21/01/2024)',
      statement: `Với $p, q, r, s$ là những số nguyên tố thỏa mãn $5 < p < q < r < s < p + 10$. Chứng minh rằng $p + q + r + s$ chia hết cho $60$.`,
      hint: `Vì $p > 5$ nên $p, q, r, s$ đều là số lẻ và nằm gọn trong $5$ số lẻ liên tiếp $\\{p, p+2, p+4, p+6, p+8\\}$. Chỉ có đúng $1$ số bị bỏ ra khỏi bộ $5$ số này. Hãy xét $\\pmod{3}$ xem số nào bị bỏ ra!`,
      solution: `- Do $p > 5$ nên $p, q, r, s$ đều là số nguyên tố lẻ. Vì $p < q < r < s < p + 10$ nên $4$ số này nằm trong tập $5$ số lẻ liên tiếp:
$$A = \\{p,\\, p+2,\\, p+4,\\, p+6,\\, p+8\\}$$
- **Xét $\\pmod{3}$ để tìm xem số nào bị loại:** Ba số $p, p+2, p+4$ có số dư khi chia cho $3$ đôi một khác nhau. Vì $p > 3$ nên không có số nguyên tố nào trong $\\{p, q, r, s\\}$ chia hết cho $3$:
  - Nếu $p \\equiv 1 \\pmod{3}$: cả $p+2$ và $p+8$ đều chia hết cho $3$ nên bị loại, trong $A$ chỉ còn tối đa $3$ số $\\{p, p+4, p+6\\}$ — không đủ $4$ số nguyên tố (loại).
  - Nếu $p \\equiv 2 \\pmod{3}$: chỉ có duy nhất $p+4$ chia hết cho $3$. Vậy $p+4$ là số bị bỏ ra, $4$ số nguyên tố bắt buộc là:
$$p,\\quad q = p+2,\\quad r = p+6,\\quad s = p+8$$
- Cộng cả $4$ số lại:
$$p + q + r + s = p + (p+2) + (p+6) + (p+8) = 4(p+4)$$
- Tách $60 = 4 \\cdot 3 \\cdot 5$ (đôi một nguyên tố cùng nhau):
  - **Chia hết cho $4$:** Rõ ràng $4(p+4) \\vdots 4$.
  - **Chia hết cho $3$:** Vì $p \\equiv 2 \\pmod{3}$ nên $p + 4 \\equiv 0 \\pmod{3}$, suy ra $4(p+4) \\vdots 3$.
  - **Chia hết cho $5$:** Năm số lẻ liên tiếp trong $A$ có đủ cả $5$ số dư khi chia cho $5$. Vì $p, q, r, s > 5$ đều là số nguyên tố nên không số nào chia hết cho $5$. Vậy số duy nhất chia hết cho $5$ trong $A$ phải là số bị bỏ ra, tức $(p + 4) \\vdots 5$, suy ra $4(p+4) \\vdots 5$.
- Vậy $p + q + r + s$ chia hết cho $3 \\cdot 4 \\cdot 5 = 60$ (đpcm).`,
    },
  ],
  exercises: [
    {
      id: 'sh2-bt1',
      title: 'Bài 1',
      source: 'Đề kiểm tra KHTN 2023 Vòng 1 – Đợt 3',
      statement: `Với $a, b, c$ là các số nguyên thỏa mãn $a^5 + b^5 = 29c^5 + 30$, chứng minh rằng $a + b + c$ chia hết cho $30$.`,
      hint: `Chứng minh $n^5 - n = n(n-1)(n+1)(n^2+1) \\vdots 30$ bằng cách tách $30 = 2 \\cdot 3 \\cdot 5$. Sau đó cộng $c^5$ vào hai vế để có $a^5 + b^5 + c^5 = 30(c^5 + 1) \\vdots 30$.`,
      answer: `Từ $(a^5 - a) + (b^5 - b) + (c^5 - c) + (a + b + c) = 30(c^5 + 1)$ suy ra $(a + b + c) \\vdots 30$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Đồng dư & Chia hết cho hợp số', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Phép toán Đồng dư', level: 1, x: 60, y: 140 },
      { id: 'n2', label: 'Tách hợp số (60 = 3·4·5)', level: 1, x: 290, y: 140 },
      { id: 'n3', label: 'Bẫy chia 2 vế', level: 1, x: 520, y: 140 },
      { id: 'n1-1', label: 'Cộng, trừ, nhân, lũy thừa', level: 2, x: 20, y: 260 },
      { id: 'n2-1', label: 'Các thừa số phải nguyên tố cùng nhau', level: 2, x: 260, y: 260 },
      { id: 'n3-1', label: 'Chỉ chia cho c khi gcd(c, m) = 1', level: 2, x: 510, y: 260 },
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
