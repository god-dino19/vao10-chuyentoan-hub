export default {
  id: 'hh-8',
  title: 'Điểm cố định, Đối xứng & Cực trị Hình học',
  part: 1,
  subject: 'Hình học phẳng',
  level: 'Phân loại 8–10',
  examWeight: '1.0 – 1.5 điểm (Câu 3c Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  geometryPresetId: 'hh-5',
  geogebraCommands: [
    'O = (0, 0), cO = Circle(O, 3)',
    'B = (-2.2, -2.04), C = (2.2, -2.04)',
    'A = Point(cO) // Kéo A chạy trên cung lớn BC',
    't = Polygon(A, B, C), H = TriangleCenter(A, B, C, 4)',
    'M = Midpoint(B, C), cAHM = Circle(A, H, M)',
    'K = Intersect(cAHM, cO, 2)',
  ],
  callouts: [
    {
      type: 'intuition',
      title: 'Nghĩ đơn giản trước khi vào định lý',
      content: `- Khi một điểm $A$ chạy trên đường tròn $(O)$, kéo theo hàng loạt đường thẳng khác quay theo, làm sao biết đường thẳng $d$ luôn đi qua **điểm cố định** nào?
- Mẹo cực hay là **cho $A$ chạy thử tới 2 vị trí đặc biệt**: một là lúc $A$ nằm chính giữa cung $BC$ (đối xứng hoàn toàn), hai là lúc $A$ trượt sát vào $B$ hoặc $C$. Giao điểm của đường thẳng $d$ ở 2 vị trí đặc biệt đó gần như chắc chắn chính là điểm cố định cần tìm!`,
    },
    {
      type: 'theorem',
      title: 'Chiến thuật Điểm cố định & Cực trị Hình học',
      content: `- **4 hướng chứng minh đường thẳng $d$ qua điểm cố định $K$:**
  1. Dùng Menelaus/Thalès chứng minh $d$ chia đoạn cố định theo tỉ số không đổi.
  2. Quy về cực – đối cực (hàng điểm điều hòa).
  3. Cộng góc chứng minh $\\widehat{BKC} = \\text{const}$ hoặc $K, I, J$ thẳng hàng.
  4. Chứng minh $K$ nằm trên trục đẳng phương của hai đường tròn.
- **Công cụ cực trị hình học:** Bất đẳng thức tam giác kết hợp đối xứng trục ($MA + MB \\ge AB'$), quan hệ đường vuông góc – đường xiên ($AH \\le AM$), bất đẳng thức Ptolemy ($AC \\cdot BD \\le AB \\cdot CD + AD \\cdot BC$), và đại số hóa rồi dùng AM-GM.`,
    },
    {
      type: 'mindset',
      title: 'Dấu hiệu nhận biết',
      content: `- **Thấy phân giác $AD$ và yêu cầu chứng minh hai đoạn bằng nhau trên hai cạnh ($BR = CQ$):** Nghĩ ngay đến **lấy đối xứng trục qua $AD$** (biến $B \\mapsto B' \\in AC$), kết hợp thêm đối xứng tâm qua trung điểm $A$ của $QR$ để đưa hai đoạn cần chứng minh về hai cạnh của một tam giác cân!`,
    },
    {
      type: 'warning',
      title: 'Lỗi dễ mất điểm oan',
      content: `- **Trong bài toán quỹ tích:** Quên chứng minh **phần đảo** hoặc quên giới hạn cung/đoạn quỹ tích (khi điểm di động không được trùng $B, C$).
- **Trong bài cực trị:** Quên chỉ rõ vị trí đạt dấu bằng của điểm di động.`,
    },
  ],
  examples: [
    {
      id: 'hh8-ex1',
      title: 'Ví dụ (Đề khảo sát KHTN 2025–2026 Vòng 1 Đợt 1 – Câu III)',
      statement: `Cho $\\triangle ABC$ không cân nội tiếp đường tròn $(w)$. Phân giác $\\widehat{BAC}$ cắt lại $(w)$ tại $D$. Gọi $M$ là trung điểm $BC$. Lấy $P \\in (w)$ sao cho $DP \\parallel AM$. Gọi giao điểm thứ hai của $AM$ với $(w)$ là $J$.
1) Gọi giao điểm của $AD$ với $PC$ là $Q$. Chứng minh rằng $\\triangle PAQ \\sim \\triangle JMC$.
2) Gọi giao điểm của $AD$ với $PB$ là $R$. Chứng minh rằng $A$ là trung điểm $QR$.
3) Chứng minh rằng $BR = CQ$.`,
      hint: `1) Từ $DP \\parallel AJ$ suy ra hình thang cân $ADPJ$ nội tiếp $(w)$ nên $\\text{sđ}\\overset{\\frown}{AP} = \\text{sđ}\\overset{\\frown}{DJ}$, cộng với $\\text{sđ}\\overset{\\frown}{BD} = \\text{sđ}\\overset{\\frown}{DC}$ để chuyển góc $\\widehat{AQP}$ sang $\\widehat{MCJ}$.
2) Chứng minh tương tự $\\triangle PAR \\sim \\triangle JMB$ rồi dùng $MB = MC$.
3) Lấy $B'$ đối xứng $B$ qua $AD$ ($B' \\in$ tia $AC$) và $B_1$ đối xứng $B'$ qua $A$ (tạo hình bình hành $B'QB_1R$), rồi chứng minh $\\triangle QB_1C$ cân tại $Q$!`,
      solution: `**1) Chứng minh $\\triangle PAQ \\sim \\triangle JMC$:**
- Vì $DP \\parallel AJ$ và $A, D, P, J \\in (w)$ nên $ADPJ$ là hình thang cân nội tiếp $(w)$, suy ra $\\text{sđ}\\overset{\\frown}{AP} = \\text{sđ}\\overset{\\frown}{DJ}$.
- Ta có $\\widehat{APQ} = \\widehat{APC} = \\widehat{AJC} = \\widehat{MJC}$ (hai góc nội tiếp cùng chắn cung $AC$ của $(w)$).
- Mặt khác, góc $\\widehat{AQP}$ có đỉnh $Q$ bên trong $(w)$ nên:
$$\\widehat{AQP} = \\frac{1}{2}\\left(\\text{sđ}\\overset{\\frown}{AP} + \\text{sđ}\\overset{\\frown}{DC}\\right) = \\frac{1}{2}\\left(\\text{sđ}\\overset{\\frown}{DJ} + \\text{sđ}\\overset{\\frown}{BD}\\right) = \\frac{1}{2}\\text{sđ}\\overset{\\frown}{BJ} = \\widehat{BCJ} = \\widehat{MCJ}$$
  (do $AD$ là phân giác $\\widehat{BAC}$ nên $\\text{sđ}\\overset{\\frown}{BD} = \\text{sđ}\\overset{\\frown}{DC}$).
- Vậy $\\triangle PAQ \\sim \\triangle JMC$ (g.g).

**2) Chứng minh $A$ là trung điểm $QR$:**
- Hoàn toàn tương tự ý 1, ta có $\\widehat{APR} = \\widehat{APB} = \\widehat{AJB} = \\widehat{MJB}$ và $\\widehat{ARP} = \\frac{1}{2}(\\text{sđ}\\overset{\\frown}{AP} + \\text{sđ}\\overset{\\frown}{BD}) = \\frac{1}{2}(\\text{sđ}\\overset{\\frown}{DJ} + \\text{sđ}\\overset{\\frown}{DC}) = \\frac{1}{2}\\text{sđ}\\overset{\\frown}{CJ} = \\widehat{CBJ} = \\widehat{MBJ}$.
- Suy ra $\\triangle PAR \\sim \\triangle JMB$ (g.g).
- Từ hai cặp đồng dạng trên:
$$\\frac{AQ}{PA} = \\frac{MC}{JM}, \\qquad \\frac{AR}{PA} = \\frac{MB}{JM}$$
- Vì $M$ là trung điểm $BC$ nên $MB = MC \\implies AQ = AR$. Do $B, C$ nằm khác phía đối với $AD$ nên $Q, R$ nằm khác phía đối với $A$ trên đường thẳng $AD$, tức $A$ là trung điểm $QR$.

**3) Chứng minh $BR = CQ$:**
- Gọi $B'$ là điểm đối xứng của $B$ qua đường thẳng $AD$. Vì $AD$ là phân giác $\\widehat{BAC}$ nên $B'$ thuộc tia $AC$ và $B'R = BR$ (do $R \\in AD$).
- Gọi $B_1$ là điểm đối xứng của $B'$ qua $A$ (suy ra $A$ là trung điểm $B'B_1$ và $B_1$ nằm trên tia đối của tia $AC$).
- Vì $A$ là trung điểm của cả $QR$ (theo ý 2) và $B'B_1$ nên tứ giác $B'QB_1R$ là hình bình hành, suy ra $B'R = B_1Q$ và $\\widehat{AB_1Q} = \\widehat{AB'R}$.
- Mặt khác, do tính đối xứng qua $AD$ và các góc nội tiếp cùng chắn cung $AP$ của $(w)$:
$$\\widehat{AB'R} = \\widehat{ABR} = \\widehat{ABP} = \\widehat{ACP} = \\widehat{ACQ}$$
- Suy ra $\\widehat{AB_1Q} = \\widehat{ACQ}$, hay $\\widehat{CB_1Q} = \\widehat{B_1CQ}$. Do đó $\\triangle QB_1C$ cân tại $Q$, suy ra $B_1Q = CQ$.
- Kết hợp với $BR = B'R = B_1Q$, ta kết luận $BR = CQ$ (đpcm).`,
    },
  ],
  exercises: [
    {
      id: 'hh8-bt1',
      title: 'Bài 1',
      source: 'Đề thi Chuyên KHTN 2024 Vòng 2 – Câu III',
      statement: `Cho $\\triangle ABC$ nhọn ($AB < AC$) nội tiếp $(O)$ cố định, $B, C$ cố định và $A$ di động trên cung lớn $BC$. Gọi $H$ là trực tâm $\\triangle ABC$, $M$ là trung điểm $BC$. Đường tròn ngoại tiếp $\\triangle AHM$ cắt lại $(O)$ tại $K$ ($K \\ne A$). Chứng minh $AK$ (hoặc đường thẳng liên quan $HK$) đi qua một điểm cố định.`,
      hint: `Kẻ đường kính $AA'$ của $(O)$ để có $H, M, A'$ thẳng hàng. Do $\\widehat{AKA'} = 90^\\circ$ và $K \\in (AHM)$, chứng minh $KM$ đi qua giao điểm hai tiếp tuyến tại $B, C$ của $(O)$ (điểm cố định!).`,
      answer: `Điểm cố định là giao điểm hai tiếp tuyến tại $B$ và $C$ của $(O)$.`,
    },
    {
      id: 'hh8-bt2',
      title: 'Bài 2',
      source: 'Đề kiểm tra KHTN – Cực trị hình học',
      statement: `Cho nửa đường tròn $(O; R)$ đường kính $AB$. Điểm $M$ di động trên nửa đường tròn ($M \\ne A, B$). Tiếp tuyến tại $M$ cắt tiếp tuyến tại $A, B$ lần lượt tại $C, D$. Tìm vị trí của $M$ để chu vi (hoặc diện tích) tứ giác $ACDB$ đạt giá trị nhỏ nhất.`,
      hint: `Chứng minh $AC + BD = CD$ và $\\widehat{COD} = 90^\\circ \\implies AC \\cdot BD = OM^2 = R^2$, áp dụng AM-GM: $CD = AC + BD \\ge 2\\sqrt{AC \\cdot BD} = 2R$.`,
      answer: `Chu vi nhỏ nhất bằng $6R$, diện tích nhỏ nhất bằng $2R^2$, đạt được khi $M$ là điểm chính giữa cung $AB$.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Điểm cố định, Đối xứng & Cực trị', level: 0, x: 260, y: 20 },
      { id: 'n1', label: 'Tìm điểm cố định', level: 1, x: 60, y: 140 },
      { id: 'n2', label: 'Đối xứng & Cực trị', level: 1, x: 450, y: 140 },
      { id: 'n1-1', label: 'Thử 2 vị trí đặc biệt trước', level: 2, x: 10, y: 260 },
      { id: 'n1-2', label: 'Menelaus, Đối cực, Trục đẳng phương', level: 2, x: 190, y: 260 },
      { id: 'n2-1', label: 'Lấy đối xứng trục qua phân giác + tâm', level: 2, x: 450, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'n1', target: 'n1-1' },
      { id: 'e4', source: 'n1', target: 'n1-2' },
      { id: 'e5', source: 'n2', target: 'n2-1' },
    ],
  },
};
