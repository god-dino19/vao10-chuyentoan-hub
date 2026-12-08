Dưới đây là bản tổng hợp chi tiết **Chuyên đề 1 (Số học)** và **Chuyên đề 2 (Đại số & Bất đẳng thức)** đã được đối chiếu và khôi phục đầy đủ đề bài, công thức toán học chuẩn LaTeX từ các đề thi chính thức và đề kiểm tra kiến thức của Trường THPT Chuyên KHTN (các năm 2020, 2021, 2022, 2023, 2024, 2025), kèm hệ thống bài tập tự luyện cho từng cấp độ.

---

## Chuyên đề 1: Số học (1,0–1,5 điểm/vòng)

Số học thường xuất hiện ở **Câu 2 ý 1** trong cả đề vòng 1 lẫn vòng 2, giữ vai trò câu "gỡ điểm trung bình – khá" nhưng dễ mất điểm nếu thiếu nghiệm âm hoặc bỏ sót trường hợp biên.

### Cấp độ 1: Nền tảng bắt buộc

**1. Kiến thức và định lý cốt lõi:**
* **Phép chia Euclid & Thuật toán tìm ƯCLN:** Với mọi \\(a, b \in \mathbb{Z}\\) (\\(b > 0\\)), tồn tại duy nhất \\(q, r \in \mathbb{Z}\\) sao cho \\(a = bq + r\\) (\\(0 \le r < b\\)), và \\(\gcd(a, b) = \gcd(b, r)\\).
* **Định lý Bézout:** Nếu \\(d = \gcd(a, b)\\) thì tồn tại \\(x, y \in \mathbb{Z}\\) sao cho \\(ax + by = d\\).
* **Tính chất nguyên tố cùng nhau:**
  * Nếu \\(a \mid bc\\) và \\(\gcd(a, b) = 1\\) thì \\(a \mid c\\).
  * Nếu tích hai số nguyên dương nguyên tố cùng nhau là lũy thừa bậc \\(n\\) của một số nguyên dương (\\(ab = k^n\\) với \\(\gcd(a, b) = 1\\)) thì \\(a = u^n, b = v^n\\) (\\(u, v \in \mathbb{Z}^+\\)).
* **Đồng dư thức & Số chính phương:**
  * Nếu \\(a \equiv b \pmod m\\) và \\(c \equiv d \pmod m\\) thì \\(a \pm c \equiv b \pm d \pmod m\\), \\(ac \equiv bd \pmod m\\), \\(a^k \equiv b^k \pmod m\\) (\\(k \in \mathbb{Z}^+\\)).
  * Bảng số dư chính phương hay dùng: \\(n^2 \equiv 0, 1 \pmod 3\\); \\(n^2 \equiv 0, 1 \pmod 4\\); \\(n^2 \equiv 0, 1, 4 \pmod 5\\); \\(n^2 \equiv 0, 1, 4 \pmod 8\\).
  * Số mũ của mọi ước nguyên tố \\(p\\) trong phân tích tiêu chuẩn của số chính phương luôn là số chẵn (đặc biệt: nếu \\(p \mid n^2\\) thì \\(p^2 \mid n^2\\)).

**2. Dấu hiệu nhận biết và tư duy tiếp cận:**
* **Gặp phương trình nghiệm nguyên bậc nhất theo một ẩn:** Nhân hai vế với hệ số tương ứng để đưa về dạng tích hoặc rút ẩn đó rồi tách phần nguyên, đưa về bài toán ước số.
* **Gặp bài chứng minh chia hết cho hợp số (như \\(24, 36, 60\\)):** Phân tích hợp số thành tích các thừa số nguyên tố cùng nhau từng đôi một (\\(60 = 3 \cdot 4 \cdot 5\\)) rồi xét đồng dư từng modulo riêng lẻ.
* **Gặp phương trình có giai thừa bằng số chính phương:** Thử trực tiếp các giá trị nhỏ, sau đó chọn modulo (thường là \\(3, 4, 5, 8, 9, 25\\)) để tạo mâu thuẫn số dư chính phương hoặc bậc \\(p\\) lẻ.

**3. Ví dụ thực chiến:**

* **Ví dụ 1a (Đề kiểm tra kiến thức Toán 9 Chuyên KHTN Vòng 2 – Đợt 1 ngày 21/01/2024):**
  **Đề bài:** Với $p, q, r, s$ là những số nguyên tố thỏa mãn $5 < p < q < r < s < p + 10$. Chứng minh rằng $p + q + r + s$ chia hết cho $60$.
  * **[Gợi ý hướng tư duy]:** Vì \\(p > 5\\) và \\(s < p + 10\\) nên \\(p, q, r, s\\) đều là các số nguyên tố lẻ nằm trong tập \\(5\\) số lẻ liên tiếp \\(\{p, p+2, p+4, p+6, p+8\}\\). Ta phân tích \\(60 = 4 \cdot 3 \cdot 5\\) và chứng minh tổng chia hết cho từng thừa số \\(4, 3, 5\\).
  * **[Lời giải trình bày chuẩn phòng thi]:**
    * Do \\(p > 5\\) nên \\(p, q, r, s\\) đều là các số nguyên tố lẻ. Vì \\(p < q < r < s < p + 10\\) nên \\(p, q, r, s\\) là \\(4\\) số trong \\(5\\) số lẻ liên tiếp:
      $$A = \{p,\, p+2,\, p+4,\, p+6,\, p+8\}$$
    * **Chia hết cho \\(4\\):** Trong tập \\(A\\), có hai trường hợp về số dư khi chia cho \\(4\\):
      * Nếu \\(p \equiv 1 \pmod 4\\), các số trong \\(A\\) theo \\(\pmod 4\\) lần lượt là \\(1, 3, 1, 3, 1\\). Hai số nguyên tố liên tiếp chỉ có thể có cùng số dư khi bỏ một số trong \\(A\\); nhưng nếu bỏ một số \\(1\\) thì còn lại hai số dư \\(1\\) và hai số dư \\(3\\), tổng chia hết cho \\(4\\); nếu bỏ một số \\(3\\) thì còn ba số dư \\(1\\) và một số dư \\(3\\) (tổng \\(\equiv 2 \pmod 4\\) — cần kiểm tra lại xem trường hợp này có xảy ra không!).
      * Thực tế xét kỹ hơn theo \\(\pmod 3\\) trước: Ba số \\(p, p+2, p+4\\) lập thành hệ thặng dư đầy đủ \\(\pmod 3\\). Vì \\(p > 3\\) nên không có số nguyên tố nào chia hết cho \\(3\\). Trong \\(A = \{p, p+2, p+4, p+6, p+8\}\\), vì \\(p\\) không chia hết cho \\(3\\) nên:
        * Nếu \\(p \equiv 1 \pmod 3\\): các số chia hết cho \\(3\\) trong \\(A\\) là \\(p+2\\) và \\(p+8\\). Khi đó \\(4\\) số nguyên tố bắt buộc là \\(\{p, p+4, p+6\}\\) — chỉ có \\(3\\) số, vô lý!
        * Nếu \\(p \equiv 2 \pmod 3\\): các số chia hết cho \\(3\\) trong \\(A\\) là \\(p+4\\) (không thể là \\(p\\) hay \\(p+6\\) vì \\(p\\) nguyên tố \\(> 3\\)). Vậy \\(p+4\\) bị loại, \\(4\\) số nguyên tố bắt buộc là:
          $$p,\quad q = p+2,\quad r = p+6,\quad s = p+8$$
    * Từ cấu trúc duy nhất này, ta có:
      $$p + q + r + s = p + (p+2) + (p+6) + (p+8) = 4p + 16 = 4(p+4)$$
      * Rõ ràng \\(4(p+4) \vdots 4\\).
      * Vì \\(p \equiv 2 \pmod 3\\) nên \\(p + 4 \equiv 6 \equiv 0 \pmod 3\\), suy ra \\(4(p+4) \vdots 3\\).
    * **Chia hết cho \\(5\\):** Năm số lẻ liên tiếp trong \\(A\\) lập thành hệ thặng dư đầy đủ \\(\pmod 5\\). Vì \\(p, q, r, s\\) đều là số nguyên tố lớn hơn \\(5\\) nên không số nào chia hết cho \\(5\\). Do đó số duy nhất bị loại khỏi \\(A\\) là \\(p + 4\\) bắt buộc phải chia hết cho \\(5\\), suy ra \\(4(p+4) \vdots 5\\).
    * Vì \\(3, 4, 5\\) đôi một nguyên tố cùng nhau nên \\(p + q + r + s = 4(p+4) \vdots (3 \cdot 4 \cdot 5) = 60\\) (đpcm).

* **Ví dụ 1b (Đề kiểm tra kiến thức Toán 9 Chuyên KHTN Vòng 2 – Đợt 1 ngày 05/01/2020):**
  **Đề bài:** Tìm tất cả các cặp số nguyên dương $(m, n)$ thỏa mãn:
  $$n! + 505 = m^2$$
  * **[Gợi ý hướng tư duy]:** Thử trực tiếp các giá trị nhỏ của \\(n\\) từ \\(1\\) đến \\(9\\). Với \\(n \ge 10\\), \\(n!\\) chứa cả thừa số \\(5\\) và \\(10\\) nên \\(n! \vdots 25\\), từ đó đánh giá số dư của \\(n! + 505\\) khi chia cho \\(25\\) để dẫn tới mâu thuẫn.
  * **[Lời giải trình bày chuẩn phòng thi]:**
    * Thử trực tiếp với \\(1 \le n \le 9\\):
      * \\(n = 1 \implies m^2 = 1! + 505 = 506\\) (loại).
      * \\(n = 2 \implies m^2 = 2! + 505 = 507\\) (loại).
      * \\(n = 3 \implies m^2 = 3! + 505 = 511\\) (loại).
      * \\(n = 4 \implies m^2 = 4! + 505 = 529 = 23^2 \implies m = 23\\) (nhận \\((23; 4)\\)).
      * \\(n = 5 \implies m^2 = 5! + 505 = 625 = 25^2 \implies m = 25\\) (nhận \\((25; 5)\\)).
      * \\(n = 6 \implies m^2 = 6! + 505 = 1225 = 35^2 \implies m = 35\\) (nhận \\((35; 6)\\)).
      * \\(n = 7 \implies m^2 = 7! + 505 = 5545 = 5 \cdot 1109\\) (loại vì chia hết cho \\(5\\) nhưng không chia hết cho \\(25\\)).
      * \\(n = 8 \implies m^2 = 8! + 505 = 40825 = 25 \cdot 1633\\) (loại vì \\(1633\\) không chính phương: \\(40^2 < 1633 < 41^2\\)).
      * \\(n = 9 \implies m^2 = 9! + 505 = 363385\\) (loại vì chia hết cho \\(5\\) nhưng không chia hết cho \\(25\\)).
    * Xét \\(n \ge 10\\): Khi đó \\(n!\\) chứa thừa số \\(5\\) và \\(10\\) nên \\(n! \vdots 50\\), suy ra \\(n! \vdots 25\\). Mặt khác \\(505 = 25 \cdot 20 + 5 \equiv 5 \pmod{25}\\).
      Do đó $m^2 = n! + 505 \equiv 5 \pmod{25}$, tức là $m^2 \vdots 5$ nhưng $m^2 \not\vdots 25$ — vô lý vì số chính phương chia hết cho số nguyên tố $5$ bắt buộc phải chia hết cho $5^2 = 25$.
    * Vậy các cặp số nguyên dương \\((m, n)\\) thỏa mãn là \\((23; 4),\, (25; 5),\, (35; 6)\\).

**4. Bài tập tự luyện (Cấp độ 1):**
1. *(Đề kiểm tra KHTN 2020 Vòng 1 – Đợt 1)*: Tìm tất cả các cặp số nguyên $(x; y)$ thỏa mãn $y = \frac{x^3 + 1}{x^4 + 1}$.
   * *Gợi ý:* Từ \\(x^4 + 1 \mid x^3 + 1\\) suy ra \\(x^4 + 1 \mid (x^4 + x) - (x^4 + 1) = x - 1\\), tiếp tục \\(x^4 + 1 \mid x^3 - 1\\), kết hợp với \\(x^3 + 1\\) suy ra \\(x^4 + 1 \mid 2\\).
   * *Đáp số:* \\((0; 1),\, (1; 1),\, (-1; 0)\\).
2. *(Đề kiểm tra KHTN 2021 Vòng 1 – Đợt 1)*: Tìm tất cả các cặp số nguyên không âm $(x; y)$ thỏa mãn $(x + y)(x^3 + 1) = x^4 + 3$.
   * *Gợi ý:* Chia lấy phần nguyên: \\(x + y = x + \frac{3 - x}{x^3 + 1} \implies x^3 + 1 \mid 3 - x \implies x^3 + 1 \mid 27 - x^3 = 28 - (x^3 + 1) \implies x^3 + 1 \mid 28\\).
   * *Đáp số:* \\((0; 3),\, (1; 1),\, (3; 3)\\).
3. *(Đề kiểm tra KHTN 2023 Vòng 1 – Đợt 3)*: Với $a, b, c$ là các số nguyên thỏa mãn $a^5 + b^5 = 29c^5 + 30$, chứng minh rằng $a + b + c$ chia hết cho $30$.
   * *Gợi ý:* Chứng minh \\(n^5 - n = n(n-1)(n+1)(n^2+1) \vdots 30\\) với mọi \\(n \in \mathbb{Z}\\), sau đó biến đổi \\(a^5 + b^5 + c^5 = 30c^5 + 30 \vdots 30\\).

---

### Cấp độ 2: Nâng cao thường gặp

**1. Kiến thức và định lý cốt lõi:**
* **Nguyên lý kẹp số chính phương:** Kẹp một biểu thức nguyên dương giữa hai số chính phương liên tiếp (hoặc cách nhau \\(2\\) đơn vị) để giới hạn giá trị có thể nhận: nếu \\(A^2 < B < (A+2)^2\\) và \\(B\\) là số chính phương thì \\(B = (A+1)^2\\).
* **Phương pháp biệt thức \\(\Delta\\):** Với phương trình bậc hai, điều kiện cần để có nghiệm nguyên là \\(\Delta \ge 0\\) và \\(\Delta\\) là số chính phương. Nếu \\(\Delta\\) là tam thức bậc hai có hệ số bậc hai chính phương, ta kẹp \\(\Delta\\) giữa hai bình phương liên tiếp.
* **Nguyên lý thứ tự cho biến hoán vị vòng quanh:** Chỉ được giả sử một biến lớn nhất hoặc nhỏ nhất (ví dụ \\(a = \max(a, b, c)\\)), **tuyệt đối không** được giả sử \\(a \ge b \ge c\\) nếu bài toán không đối xứng hoàn toàn.

**2. Dấu hiệu nhận biết và tư duy tiếp cận:**
* **Gặp nhiều biểu thức hoán vị bậc 2 cùng là số chính phương (ví dụ \\(4a^2+5b\\), \\(4b^2+5c\\), \\(4c^2+5a\\)):** Giả sử \\(a = \max(a, b, c)\\), kẹp biểu thức chứa \\(a^2\\) giữa \\((2a)^2\\) và \\((2a+2)^2\\) để ép thành phương trình tuyến tính \\(5b = 4a+1\\), rồi truyền dần sang \\(b\\) và \\(c\\).
* **Gặp phương trình bậc 2 hai ẩn đưa được về hiệu hai bình phương:** Nhân thêm hệ số \\(4\\) (hoặc hằng số phù hợp) để tạo thành \\(A^2 - B^2 = C\\), sau đó phân tích ước của hằng số \\(C\\).

**3. Ví dụ thực chiến (Đề chính thức Chuyên KHTN 2020 Vòng 2 – Câu II.1):**
**Đề bài:** Tìm tất cả các số nguyên dương $a, b, c$ sao cho cả ba số $4a^2+5b$, $4b^2+5c$, $4c^2+5a$ đều là bình phương của số nguyên dương.

* **[Gợi ý hướng tư duy]:** Bài toán có tính hoán vị vòng quanh nên chỉ được giả sử \\(a = \max(a,b,c)\\). Từ \\(b \le a\\), kẹp \\(4a^2+5b\\) giữa \\((2a)^2\\) và \\((2a+2)^2\\) để ép nó bằng \\((2a+1)^2\\), rút ra liên hệ tuyến tính \\(5b = 4a+1\\), rồi thế vào biểu thức tiếp theo để kẹp tiếp.
* **[Lời giải trình bày chuẩn phòng thi]:**
  Do $a, b, c \in \mathbb{Z}^+$ và vai trò hoán vị vòng quanh, không mất tính tổng quát giả sử $a = \max(a, b, c)$. Khi đó:
  $$4a^2 < 4a^2 + 5b \le 4a^2 + 5a < 4a^2 + 8a + 4 = (2a + 2)^2$$
  Vì $4a^2 + 5b$ là số chính phương nên bắt buộc:
  $$4a^2 + 5b = (2a + 1)^2 = 4a^2 + 4a + 1 \implies 5b = 4a + 1 \implies a = \frac{5b - 1}{4}$$
  Đánh giá tương tự cho số thứ hai (với $c \le a$):
  $$4b^2 < 4b^2 + 5c \le 4b^2 + 5a = 4b^2 + \frac{25b - 5}{4} < 4b^2 + 8b + 4 = (2b + 2)^2$$
  Suy ra $5c = 4b + 1 \implies b = \frac{5c - 1}{4} \implies a = \frac{25c - 9}{16}$.
  Tiếp tục kẹp số thứ ba:
  $$4c^2 < 4c^2 + 5a = 4c^2 + \frac{125c - 45}{16} < (2c + 2)^2$$
  (do $125c - 45 < 128c + 64$ với mọi $c \in \mathbb{Z}^+$), suy ra $5a = 4c + 1$.
  Cộng cả ba đẳng thức thu được:
  $$5(a + b + c) = 4(a + b + c) + 3 \implies a + b + c = 3$$
  Vì $a, b, c \in \mathbb{Z}^+$ nên nghiệm duy nhất là $(a, b, c) = (1, 1, 1)$ (thử lại: $4\cdot 1^2 + 5\cdot 1 = 9 = 3^2$, thỏa mãn).

**4. Bài tập tự luyện (Cấp độ 2):**
1. *(Đề kiểm tra KHTN 2023 Vòng 2 – Đợt 1)*: Tìm tất cả các cặp số nguyên dương $(x; y)$ thỏa mãn $3x^2 + 8x + 29 = y(2x + y)$.
   * *Gợi ý:* Cộng \\(x^2\\) hai vế để được \\(4x^2 + 8x + 29 = (x+y)^2 = a^2\\), rồi phân tích thành \\((2x + a + 2)(2x - a + 2) = -25\\).
   * *Đáp số:* \\((x; y) = (5; 8)\\).
2. *(Đề kiểm tra KHTN 2023 Vòng 1 – Đợt 2)*: Tìm các cặp số nguyên dương $(x; y)$ thỏa mãn $x^2 y^2 + 4 = 4x^2 + y^2 + 3x + 3y$.
   * *Gợi ý:* Viết lại thành \\((xy+2)^2 = (2x+y)^2 + 3x + 3y\\) rồi kẹp giữa \\((2x+y)^2\\) và \\((2x+y+2)^2\\).
   * *Đáp số:* \\((x; y) = (2; 3)\\).
3. *(Đề kiểm tra KHTN 2023 Vòng 2 – Đợt 2)*: Tìm các số nguyên tố $p, q$ sao cho $4p + q$ và $9p + q$ là các bình phương của số tự nhiên.
   * *Gợi ý:* Đặt \\(4p + q = x^2\\), \\(9p + q = y^2\\) (\\(x, y \in \mathbb{N}\\)), suy ra \\((y - x)(y + x) = 5p\\) rồi xét ước của \\(5p\\).
   * *Đáp số:* \\((p; q) = (3; 37)\\).

---

### Cấp độ 3: Mức phân loại (lấy điểm 8–10)

**1. Kiến thức và định lý cốt lõi:**
* **Định lý Fermat nhỏ & Euler:** Nếu \\(p\\) nguyên tố và \\(p \nmid a\\) thì \\(a^{p-1} \equiv 1 \pmod p\\). Tổng quát, với \\(\gcd(a, m) = 1\\) thì \\(a^{\varphi(m)} \equiv 1 \pmod m\\).
* **Ước nguyên tố dạng \\(4k+3\\):** Nếu \\(p\\) là số nguyên tố dạng \\(4k+3\\) và \\(p \mid (a^2 + b^2)\\) thì \\(p \mid a\\) và \\(p \mid b\\). Tương tự, ước nguyên tố lẻ của \\(a^2 + ab + b^2\\) (với \\(\gcd(a, b) = 1\\)) chỉ có thể là \\(3\\) hoặc có dạng \\(3k + 1\\).
* **Cấp của số nguyên \\(\operatorname{ord}_m(a)\\):** Là số nguyên dương \\(d\\) nhỏ nhất sao cho \\(a^d \equiv 1 \pmod m\\). Mọi \\(n\\) thỏa \\(a^n \equiv 1 \pmod m\\) đều thỏa \\(d \mid n\\), và luôn có \\(d \mid \varphi(m)\\).
* **Bổ đề nâng số mũ (LTE):**
  * Với \\(p\\) nguyên tố lẻ, \\(p \mid (x - y)\\) và \\(p \nmid x, p \nmid y\\):
    $$v_p(x^n - y^n) = v_p(x - y) + v_p(n)$$
  * Với \\(p = 2\\): nếu \\(x, y\\) cùng lẻ và \\(n\\) chẵn thì:
    $$v_2(x^n - y^n) = v_2(x - y) + v_2(x + y) + v_2(n) - 1$$
* **Bước nhảy Viète (Vieta Jumping):** Chọn cặp nghiệm nguyên dương \\((a, b)\\) có tổng \\(a + b\\) nhỏ nhất rồi dùng định lý Viète tạo nghiệm mới nhỏ hơn để suy ra mâu thuẫn hoặc ép về nghiệm biên.

**2. Dấu hiệu nhận biết và tư duy tiếp cận:**
* **Gặp phương trình nghiệm nguyên có ẩn ở số mũ (\\(4^x + (1+3^y)(1+7^y) = 2^x(3^y+7^y+2)\\) hoặc \\(a^x - b^y = c^z\\)):** Chuyển vế phân tích thành tích, dùng modulo \\(3\\) và ước nguyên tố chung để chứng minh hai nhân tử nguyên tố cùng nhau, sau đó dùng modulo \\(8\\) kết hợp định giá bậc \\(2\\) (\\(v_2\\)) để chốt số mũ.
* **Gặp phương trình phân thức đối xứng nghịch đảo (\\(y + \frac{1}{y} = f(x)\\)):** Tách \\(f(x) = g(x) + \frac{1}{g(x)}\\) để đưa về phương trình tích \\(\left(y - g(x)\right)\left(1 - \frac{1}{y\cdot g(x)}\right) = 0\\), hoặc nếu không tách được thì khử mẫu trích tính chất chia hết \\(y \mid Q(x)\\).

**3. Ví dụ thực chiến:**

* **Ví dụ 3a (Đề chính thức Chuyên KHTN 2025 Vòng 1 – Câu 2a):**
  **Đề bài:** Tìm tất cả các cặp số nguyên $(x; y)$ thỏa mãn:
  $$y + \frac{1}{y} = \frac{x^4 + 6x^2 + 1}{2x(x^2 + 1)}$$
  * **[Gợi ý hướng tư duy]:** Đặt điều kiện \\(x, y \ne 0\\). Nhận thấy vế phải có dạng \\(\frac{(x^2+1)^2 + (2x)^2}{2x(x^2+1)} = \frac{x^2+1}{2x} + \frac{2x}{x^2+1}\\), ta chuyển vế đưa ngay về phương trình tích để giải cực gọn!
  * **[Lời giải trình bày chuẩn phòng thi]:**
    * Điều kiện xác định: \\(x \ne 0,\; y \ne 0\\) (\\(x, y \in \mathbb{Z}\\)).
    * Biến đổi vế phải:
      $$\frac{x^4 + 6x^2 + 1}{2x(x^2 + 1)} = \frac{(x^2 + 1)^2 + 4x^2}{2x(x^2 + 1)} = \frac{x^2 + 1}{2x} + \frac{2x}{x^2 + 1}$$
    * Phương trình đã cho trở thành:
      $$\left(y - \frac{x^2 + 1}{2x}\right) + \left(\frac{1}{y} - \frac{2x}{x^2 + 1}\right) = 0 \iff \left(y - \frac{x^2 + 1}{2x}\right)\left(1 - \frac{2x}{y(x^2 + 1)}\right) = 0$$
    * **Trường hợp 1:** \\(y = \frac{x^2 + 1}{2x}\\).
      Vì $y \in \mathbb{Z}$ nên $2x \mid (x^2 + 1)$, suy ra $x \mid (x^2 + 1) \implies x \mid 1$.
      Do $x \in \mathbb{Z}$ nên $x \in \{1; -1\}$:
      * Với \\(x = 1 \implies y = 1\\) (thỏa mãn).
      * Với \\(x = -1 \implies y = -1\\) (thỏa mãn).
    * **Trường hợp 2:** \\(1 - \frac{2x}{y(x^2 + 1)} = 0 \iff y = \frac{2x}{x^2 + 1}\\).
      Do $|2x| \le x^2 + 1$ với mọi $x \in \mathbb{Z}$ nên $|y| = \left|\frac{2x}{x^2 + 1}\right| \le 1$.
      Vì $y \in \mathbb{Z}$ và $y \ne 0$ nên $y \in \{1; -1\}$:
      * Với \\(y = 1 \implies \frac{2x}{x^2 + 1} = 1 \iff (x - 1)^2 = 0 \iff x = 1\\).
      * Với \\(y = -1 \implies \frac{2x}{x^2 + 1} = -1 \iff (x + 1)^2 = 0 \iff x = -1\\).
    * Thử lại thấy cả hai cặp đều thỏa mãn. Vậy nghiệm nguyên của phương trình là \\((x; y) \in \{(1; 1),\; (-1; -1)\}\\).

* **Ví dụ 3b (Đề chính thức Chuyên KHTN 2023 Vòng 2 – Câu II.1):**
  **Đề bài:** Tìm tất cả các cặp số nguyên dương $(x; y)$ thỏa mãn:
  $$4^x + (1 + 3^y)(1 + 7^y) = 2^x(3^y + 7^y + 2)$$
  * **[Gợi ý hướng tư duy]:** Chuyển toàn bộ về một vế để phân tích thành tích \\((2^x - 1)(3^y + 7^y + 1 - 2^x) = 3^y \cdot 7^y\\). Xét tính chẵn lẻ của \\(x\\) để xác định số dư \\(\pmod 3\\), từ đó chứng minh hai thừa số ở vế trái nguyên tố cùng nhau, rồi dùng \\(\pmod 8\\) và định giá bậc \\(2\\) (\\(v_2\\)) để tìm nghiệm.
  * **[Lời giải trình bày chuẩn phòng thi]:**
    * Phương trình tương đương với:
      $$4^x - 2^x(3^y + 7^y + 2) + 3^y + 7^y + 1 + 3^y \cdot 7^y = 0 \iff (2^x - 1)(3^y + 7^y + 1 - 2^x) = 3^y \cdot 7^y$$
    * Vì \\(x, y \in \mathbb{Z}^+\\) nên \\(2^x - 1 > 0\\) và \\(3^y \cdot 7^y > 0\\), suy ra \\(3^y + 7^y + 1 - 2^x > 0\\).
    * Đặt \\(d = \gcd(2^x - 1,\; 3^y + 7^y + 1 - 2^x)\\). Ta có \\(d \mid 3^y \cdot 7^y\\), nên ước nguyên tố của \\(d\\) chỉ có thể là \\(3\\) hoặc \\(7\\):
      * Nếu \\(7 \mid d\\): khi đó \\(2^x \equiv 1 \pmod 7\\) và \\(3^y + 7^y + 1 - 2^x \equiv 0 \pmod 7 \implies 3^y \equiv 0 \pmod 7\\) (vô lý). Vậy \\(7 \nmid d\\).
      * Nếu \\(3 \mid d\\): khi đó \\(2^x \equiv 1 \pmod 3\\) và \\(3^y + 7^y + 1 - 2^x \equiv 0 \pmod 3 \implies 1^y + 1 - 1 \equiv 1 \equiv 0 \pmod 3\\) (vô lý). Vậy \\(3 \nmid d\\).
    * Suy ra \\(d = 1\\), tức là \\(2^x - 1\\) và \\(3^y + 7^y + 1 - 2^x\\) nguyên tố cùng nhau. Hơn nữa \\(2^x - 1 \ge 1\\) và \\(2^x - 1\\) không chia hết cho \\(3\\) khi \\(x\\) lẻ, chia hết cho \\(3\\) khi \\(x\\) chẵn. Xét hai trường hợp:
      * **Trường hợp 1:** \\(x\\) chẵn (\\(x \ge 2\\)). Khi đó \\(3 \mid (2^x - 1)\\), mà \\(\gcd(2^x - 1, 3^y + 7^y + 1 - 2^x) = 1\\) và \\(2^x - 1 \mid 3^y \cdot 7^y\\), đồng thời nếu \\(2^x - 1 = 3^y \cdot 7^y\\) thì \\(3^y + 7^y + 1 - 2^x = 1 \implies 2^x = 3^y + 7^y\\) (vô lý vì \\(3^y + 7^y \equiv (-1)^y + (-1)^y \equiv \pm 2 \pmod 4\\) trong khi \\(4 \mid 2^x\\)).
        Do đó bắt buộc:
        $$\begin{cases} 2^x - 1 = 3^y \\ 3^y + 7^y + 1 - 2^x = 7^y \end{cases} \implies 2^x = 3^y + 1$$
        * Với \\(x = 2\\): \\(3^y = 3 \implies y = 1\\) (thử lại thỏa mãn).
        * Với \\(x \ge 4\\) (\\(x\\) chẵn): \\(2^x \equiv 0 \pmod 8\\), trong khi \\(3^y + 1 \equiv 2 \text{ hoặc } 4 \pmod 8\\) (vô lý).
      * **Trường hợp 2:** \\(x\\) lẻ. Khi đó \\(2^x - 1 \equiv 1 \pmod 3\\), nên \\(3 \nmid (2^x - 1)\\), suy ra \\(2^x - 1 \mid 7^y\\). Nếu \\(2^x - 1 = 1 \implies x = 1\\), thay vào: \\(3^y + 7^y - 1 = 3^y \cdot 7^y \iff (3^y - 1)(7^y - 1) = 0\\) (vô lý vì \\(y \ge 1\\)).
        Do đó bắt buộc:
        $$\begin{cases} 2^x - 1 = 7^y \\ 3^y + 7^y + 1 - 2^x = 3^y \end{cases} \implies 2^x = 7^y + 1$$
        * Với \\(y = 1\\): \\(2^x = 8 \implies x = 3\\) (thử lại thỏa mãn).
        * Với \\(y \ge 2\\): Vì \\(7^y + 1 \ge 50\\) nên \\(x \ge 6\\), suy ra \\(8 \mid 2^x\\). Mặt khác \\(7^y + 1 \equiv (-1)^y + 1 \pmod 8\\), nên \\(y\\) bắt buộc lẻ.
          Khi $y$ lẻ (\\(y \ge 3\\)), khai triển:
          $$7^y + 1 = (7 + 1)(7^{y-1} - 7^{y-2} + \dots - 7 + 1) = 8M$$
          Trong ngoặc là tổng đại số của $y$ số lẻ nên $M$ là số lẻ, suy ra $v_2(7^y + 1) = 3 \implies x = 3 \implies 7^y + 1 = 8 \implies y = 1$ (mâu thuẫn với $y \ge 2$).
    * Vậy tất cả các cặp số nguyên dương \\((x; y)\\) thỏa mãn là \\((2; 1)\\) và \\((3; 1)\\).

**4. Bài tập tự luyện (Cấp độ 3):**
1. *(Đề kiểm tra KHTN 2023 Vòng 2 – Đợt 3)*: Tìm tất cả các cặp số nguyên dương $(x; y)$ thỏa mãn $9^x - 7^x = 2^y$.
   * *Gợi ý:* Xét \\(\pmod 3\\) suy ra \\(y\\) lẻ. Nếu \\(x\\) chẵn, đặt \\(x = 2k\\) và phân tích \\((3^k - 7^k)(3^k + 7^k) = 2^y\\) (chú ý \\(\gcd\\) bằng \\(2\\)); nếu \\(x\\) lẻ, tính \\(v_2(9^x - 7^x) = v_2(9 - 7) = 1 \implies y = 1\\).
   * *Đáp số:* \\((1; 1)\\) và \\((2; 5)\\).
2. *(Đề kiểm tra KHTN 2021 Vòng 2 – Đợt 1)*: Tìm tất cả các bộ ba số nguyên dương $(x; y; z)$ thỏa mãn $x + y + 1 = xyz$.
   * *Gợi ý:* Giả sử \\(1 \le x \le y\\). Nếu \\(x = y \implies y^2 \mid 2y + 1\\); nếu \\(x < y \implies 2y \ge xyz \implies xz \le 2\\).
   * *Đáp số:* \\((1; 1; 3),\, (1; 2; 2),\, (2; 1; 2),\, (2; 3; 1),\, (3; 2; 1)\\).
3. *(Đề thi Chuyên KHTN 2022 Vòng 1 – Câu 2a)*: Tìm tất cả các cặp số nguyên $(x; y)$ thỏa mãn $25y^2 + 354x + 60 = 36x^2 + 305y + (5y - 6x)^{2022}$.
   * *Gợi ý:* Đặt \\(t = 5y - 6x \in \mathbb{Z}\\), rút ra \\(t(5y + 6x - 61) + 60 = t^{2022} - 60\dots\\) (biến đổi thành \\((5y - 6x)(5y + 6x - 61) - (5y - 6x)^{2022} = 6x - 60 \dots\\) rồi xét \\(t = 0\\), \\(t = \pm 1\\), và \\(|t| \ge 2\\) bằng chặn bất đẳng thức).
## Chuyên đề 2: Đại số & Bất đẳng thức (4,5–5,0 điểm/vòng)

Đây là chuyên đề có **tỷ trọng điểm lớn nhất trong toàn đề thi Chuyên KHTN**: Câu 1 (Phương trình & Hệ phương trình) thường chiếm 3,5 điểm, cộng với Câu 2 ý 2 (Bất đẳng thức & Cực trị đại số) khoảng 1,0–1,5 điểm.

### Cấp độ 1: Nền tảng bắt buộc

**1. Kiến thức và định lý cốt lõi:**
* **Phương trình & Hệ phương trình cơ bản:** Đặt \\(1\\)–\\(2\\) ẩn phụ đưa về phương trình tích; hệ bậc \\(2\\) đối xứng loại \\(1\\)–\\(2\\) (\\(S = x+y, P = xy\\)); hệ đẳng cấp bậc \\(2\\); nhân liên hợp trục căn thức.
* **Hằng đẳng thức mở rộng trọng tâm:**
  $$(a + b + c)^3 = a^3 + b^3 + c^3 + 3(a + b)(b + c)(c + a)$$
  $$a^3 + b^3 + c^3 - 3abc = (a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca)$$
* **Bất đẳng thức AM-GM (Cô-si):** Với \\(a_1, \dots, a_n \ge 0\\): \\(\frac{a_1 + \dots + a_n}{n} \ge \sqrt[n]{a_1 \dots a_n}\\).
* **Bất đẳng thức Cauchy-Schwarz (Bunhiacopxki) & Dạng Engel (Titu):**
  $$\left(\sum_{i=1}^n a_i^2\right)\left(\sum_{i=1}^n b_i^2\right) \ge \left(\sum_{i=1}^n a_i b_i\right)^2; \qquad \sum_{i=1}^n \frac{x_i^2}{a_i} \ge \frac{\left(\sum_{i=1}^n x_i\right)^2}{\sum_{i=1}^n a_i} \quad (a_i > 0)$$

**2. Dấu hiệu nhận biết và tư duy tiếp cận:**
* **Phương trình vô tỉ chứa hai căn cùng tích \\(\sqrt{A}, \sqrt{B}, \sqrt{AB}\\):** Đặt ngay \\(a = \sqrt{A} \ge 0\\), \\(b = \sqrt{B} \ge 0\\), biểu diễn phần đa thức còn lại theo \\(a\\) hoặc \\(b\\) để đưa về phương trình tích.
* **Hệ phương trình có một phương trình dễ phân tích tích hoặc bậc hai theo một cụm đối xứng:** Rút quan hệ tuyến tính giữa hai ẩn hoặc thế cụm \\((x+y), (x+1)(y+1)\\) vào phương trình còn lại.

**3. Ví dụ thực chiến:**

* **Ví dụ 1a (Đề chính thức Chuyên KHTN 2025 Vòng 1 – Câu 1a):**
  **Đề bài:** Giải phương trình:
  $$x + 2\sqrt{(x + 1)(x + 6)} + 2\sqrt{x + 1} = 2 + 2\sqrt{x + 6}$$
  * **[Gợi ý hướng tư duy]:** Đặt ĐKXĐ \\(x \ge -1\\). Quan sát thấy hai căn thức là \\(\sqrt{x+1}\\), \\(\sqrt{x+6}\\) và tích của chúng \\(\sqrt{(x+1)(x+6)}\\), ta đặt ngay \\(a = \sqrt{x+1} \ge 0\\), \\(b = \sqrt{x+6} > 0\\), thế \\(x = a^2 - 1\\) để đưa về phương trình tích.
  * **[Lời giải trình bày chuẩn phòng thi]:**
    * Điều kiện xác định: \\(x \ge -1\\).
    * Đặt \\(a = \sqrt{x + 1} \ge 0\\) và \\(b = \sqrt{x + 6} \ge \sqrt{5} > 0\\), suy ra \\(x = a^2 - 1\\).
    * Thay vào phương trình ta được:
      $$(a^2 - 1) + 2ab + 2a = 2 + 2b \iff (a^2 + 2a - 3) + 2b(a - 1) = 0$$
      $$\iff (a - 1)(a + 3) + 2b(a - 1) = 0 \iff (a - 1)(a + 2b + 3) = 0$$
    * Vì \\(a \ge 0\\) và \\(b > 0\\) nên \\(a + 2b + 3 > 0\\). Do đó:
      $$a - 1 = 0 \iff \sqrt{x + 1} = 1 \iff x + 1 = 1 \iff x = 0 \quad (\text{thỏa mãn ĐKXĐ})$$
    * Vậy phương trình có nghiệm duy nhất \\(x = 0\\).

* **Ví dụ 1b (Đề chính thức Chuyên KHTN 2022 Vòng 2 – Câu I.2):**
  **Đề bài:** Giải hệ phương trình:
  $$\begin{cases} (x + y)(x + 1) = 4, \\ (y^2 + xy + x + y + 5)(x^3 + y^3 + 12y + 13) = 243. \end{cases}$$
  * **[Gợi ý hướng tư duy]:** Từ phương trình (1) suy ra \\(x + 1 \ne 0\\) và \\(x + y = \frac{4}{x+1}\\). Đặt \\(t = x + 1 \ne 0\\) để biểu diễn \\(x = t - 1\\) và \\(y = \frac{4}{t} - t + 1\\), khi thế vào phương trình (2) hai nhân tử sẽ gom gọn bất ngờ thành \\(\left(1 + \frac{4}{t}\right)^2\\) và \\(\left(1 + \frac{4}{t}\right)^3\\).
  * **[Lời giải trình bày chuẩn phòng thi]:**
    * Từ phương trình thứ nhất, suy ra \\(x + 1 \ne 0\\). Đặt \\(t = x + 1 \ne 0\\), ta có:
      $$x = t - 1, \qquad x + y = \frac{4}{t} \implies y = \frac{4}{t} - t + 1$$
    * Biến đổi hai thừa số của phương trình thứ hai theo \\(t\\):
      * Thừa số thứ nhất:
        $$y^2 + xy + x + y + 5 = (x + y)(y + 1) + 5 = \frac{4}{t}\left(\frac{4}{t} - t + 2\right) + 5 = \frac{16}{t^2} + \frac{8}{t} + 1 = \left(1 + \frac{4}{t}\right)^2$$
      * Thừa số thứ hai:
        $$x^3 + y^3 + 12y + 13 = (t - 1)^3 + \left(\frac{4}{t} - t + 1\right)^3 + 12\left(\frac{4}{t} - t + 1\right) + 13$$
        Khai triển và rút gọn (chú ý $a^3 + b^3 = (a+b)^3 - 3ab(a+b)$ với $a = t - 1$, $b = \frac{4}{t} - t + 1$, $a + b = \frac{4}{t}$):
        $$x^3 + y^3 + 12y + 13 = \frac{64}{t^3} - \frac{12}{t}(t - 1)\left(\frac{4}{t} - t + 1\right) + \frac{48}{t} - 12t + 25 = \frac{64}{t^3} + \frac{48}{t^2} + \frac{12}{t} + 1 = \left(1 + \frac{4}{t}\right)^3$$
    * Thay vào phương trình thứ hai ta được:
      $$\left(1 + \frac{4}{t}\right)^2 \cdot \left(1 + \frac{4}{t}\right)^3 = 243 \iff \left(1 + \frac{4}{t}\right)^5 = 3^5 \iff 1 + \frac{4}{t} = 3 \iff \frac{4}{t} = 2 \iff t = 2$$
    * Với \\(t = 2\\), ta tìm được \\(x = 2 - 1 = 1\\) và \\(y = \frac{4}{2} - 2 + 1 = 1\\).
    * Thử lại thấy \\((x; y) = (1; 1)\\) thỏa mãn hệ phương trình. Vậy hệ có nghiệm duy nhất \\((x; y) = (1; 1)\\).

**4. Bài tập tự luyện (Cấp độ 1):**
1. *(Đề kiểm tra KHTN 2020 Vòng 2 – Đợt 1)*: Giải phương trình $3 + 2\sqrt{1 - x^2} + 2\sqrt{1 - x} = x + 5 + 2\sqrt{x + 1}$.
   * *Gợi ý:* ĐKXĐ \\(-1 \le x \le 1\\); cộng \\(2\sqrt{x+1}\\) vào hai vế để ghép hằng đẳng thức \\(\left(\sqrt{1-x} + \sqrt{x+1} + 1\right)^2 = \left(\sqrt{x+1} + 2\right)^2\\).
   * *Đáp số:* \\(x = 0\\).
2. *(Đề kiểm tra KHTN 2023 Vòng 1 – Đợt 1)*: Giải hệ phương trình $\begin{cases} x + y + xy = 3, \\ x^3 + y^3 + 12(x + y) = 26. \end{cases}$
   * *Gợi ý:* Từ (1) suy ra \\((x+1)(y+1) = 4\\), thay \\(12 = 3(x+1)(y+1)\\) vào (2) để đưa về \\((x+y+1)^3 = 27\\).
   * *Đáp số:* \\((x; y) = (1; 1)\\).
3. *(Đề thi Chuyên KHTN 2022 Vòng 1 – Câu 1b)*: Giải phương trình $(\sqrt{x + 6} + \sqrt{3 - x})\left(2 + 3\sqrt{(x + 6)(3 - x)}\right) = 24$.
   * *Gợi ý:* Đặt \\(a = \sqrt{x+6},\, b = \sqrt{3-x} \implies a^3 + b^3 = 9\\), đặt \\(S = a + b\\) thu được \\(S^3 + 2S = 33 \implies S = 3\\).
   * *Đáp số:* $x \in \{-5;\; 2\}$.

---

### Cấp độ 2: Nâng cao thường gặp

**1. Kiến thức và định lý cốt lõi:**
* **Bất đẳng thức Hölder 3 dãy:** Với $a_i, b_i, c_i > 0$:
  $$\left(\sum_{i=1}^n a_i^3\right)\left(\sum_{i=1}^n b_i^3\right)\left(\sum_{i=1}^n c_i^3\right) \ge \left(\sum_{i=1}^n a_i b_i c_i\right)^3$$
* **Kỹ thuật AM-GM cân bằng trọng số & Ngược dấu:**
  * Dùng AM-GM $3$ số với các hằng số cân bằng tại điểm rơi để khử căn bậc ba hoặc đưa tích mẫu thức về tổng tuyến tính.
  * AM-GM ngược dấu: $\frac{a^3}{a^2 + b^2} = a - \frac{ab^2}{a^2 + b^2} \ge a - \frac{ab^2}{2ab} = a - \frac{b}{2}$.
* **Hệ phương trình ẩn cấu trúc:** Dùng phương trình gọn hơn để khử cụm đối xứng phức tạp trong phương trình còn lại, hoặc thế một ẩn qua ẩn kia đưa về phương trình đa thức bậc cao rồi tách nhân tử có nghiệm đẹp, chứng minh nhân tử còn lại vô nghiệm bằng tổng các tam thức bậc hai có $\Delta < 0$.

**2. Dấu hiệu nhận biết và tư duy tiếp cận:**
* **Hệ phương trình có dạng $x + y + xy = 3$ kèm phương trình bậc $3$ không đối xứng:** Rút $x = \frac{3 - y}{y + 1}$ (với $y \ne -1$) hoặc dùng $3 - xy = x + y$, thế vào phương trình bậc $3$ rồi phân tích nhân tử $(y - 1)$.
* **Bất đẳng thức có $\sqrt{a}$ trên tử và tích $3$ nhân tử tuyến tính dưới mẫu:** Dùng AM-GM $3$ số cho $\sqrt{a^2}$ để hạ căn về bậc nhất, tiếp tục dùng AM-GM $3$ số cho tích $3$ nhân tử dưới mẫu sao cho biến tự triệt tiêu khi cộng, rồi kết thúc bằng Cauchy-Schwarz dạng Engel.

**3. Ví dụ thực chiến:**

* **Ví dụ 2a (Đề chính thức Chuyên KHTN 2025 Vòng 2 – Câu I.2):**
  **Đề bài:** Giải hệ phương trình:
  $$\begin{cases} x + y + xy = 3, \\ 1 + 12(x + y) = 7y^3 + 6xy(y + 3 - xy). \end{cases}$$
  * **[Gợi ý hướng tư duy]:** Từ phương trình (1) rút $3 - xy = x + y$ thế vào phương trình (2), sau đó rút $x = \frac{3 - y}{y + 1}$ (kiểm tra $y = -1$ không thỏa mãn) thay vào phương trình (2), quy đồng khử mẫu sẽ thu được phương trình bậc $5$ có nghiệm $y = 1$, nhân tử bậc $4$ còn lại tách được thành tổng hai tam thức bậc hai có $\Delta < 0$.
  * **[Lời giải trình bày chuẩn phòng thi]:**
    * Từ phương trình thứ nhất, ta có $x + y = 3 - xy$ và $(x + 1)(y + 1) = 4$. Suy ra $y + 1 \ne 0$ (vì nếu $y = -1$ thì $0 = 4$, vô lý) và:
      $$x = \frac{3 - y}{y + 1}$$
    * Thay $y + 3 - xy = y + (x + y) = x + 2y$ vào phương trình thứ hai:
      $$1 + 12(x + y) = 7y^3 + 6xy(x + 2y)$$
    * Thay $x = \frac{3 - y}{y + 1}$ vào phương trình trên và quy đồng mẫu dương $(y + 1)^2 > 0$:
      $$(y + 1)^2 + 12(y + 1)(3 - y + y^2 + y) = 7y^3(y + 1)^2 + 6y(3 - y)(3 - y + 2y^2 + 2y)$$
    * Khai triển và chuyển hết sang một vế:
      $$7y^5 + 2y^4 + 25y^3 - 13y^2 + 16y - 37 = 0$$
      $$\iff (y - 1)\left(7y^4 + 9y^3 + 34y^2 + 21y + 37\right) = 0$$
    * Xét biểu thức bậc $4$:
      $$7y^4 + 9y^3 + 34y^2 + 21y + 37 = y^2(7y^2 + 9y + 4) + (30y^2 + 21y + 37)$$
      Ta có:
      * $7y^2 + 9y + 4 = 7\left(y + \frac{9}{14}\right)^2 + \frac{31}{28} > 0,\; \forall y \in \mathbb{R}$ (vì $\Delta_1 = 9^2 - 4\cdot 7\cdot 4 = -31 < 0$).
      * $30y^2 + 21y + 37 = 30\left(y + \frac{7}{20}\right)^2 + \frac{1333}{40} > 0,\; \forall y \in \mathbb{R}$ (vì $\Delta_2 = 21^2 - 4\cdot 30\cdot 37 = -3999 < 0$).
      Suy ra $7y^4 + 9y^3 + 34y^2 + 21y + 37 > 0,\; \forall y \in \mathbb{R}$.
    * Do đó $y - 1 = 0 \iff y = 1 \implies x = \frac{3 - 1}{1 + 1} = 1$.
    * Thử lại thấy $(x; y) = (1; 1)$ thỏa mãn. Vậy hệ có nghiệm duy nhất $(x; y) = (1; 1)$.

* **Ví dụ 2b (Đề chính thức Chuyên KHTN 2025 Vòng 1 – Câu 2b):**
  **Đề bài:** Xét các số thực dương $a, b, c$ thỏa mãn $a + b + c = \frac{3}{2}$. Tìm giá trị nhỏ nhất của biểu thức:
  $$M = \frac{\sqrt{a}}{(2 - a)^2(a + 2b)} + \frac{\sqrt{b}}{(2 - b)^2(b + 2c)} + \frac{\sqrt{c}}{(2 - c)^2(c + 2a)}$$
  * **[Gợi ý hướng tư duy]:** Dự đoán dấu bằng tại điểm rơi đối xứng $a = b = c = \frac{1}{2}$. Đưa $\sqrt{a} = \frac{a}{\sqrt{a^2}}$, dùng AM-GM $3$ số tại điểm rơi $a = \frac{1}{2}$ để chặn trên $\sqrt{a^2} = \sqrt{2}\cdot\sqrt{a \cdot a \cdot \frac{1}{2}} \le \frac{\sqrt{2}}{6}(4a+1)$. Tiếp tục ghép $(4a+1)$ với $(4-2a)^2$ bằng AM-GM $3$ số để khử hoàn toàn biến $a$, đưa $M$ về dạng $\sum \frac{a}{a + 2b}$ rồi chốt bằng Cauchy-Schwarz dạng Engel.
  * **[Lời giải trình bày chuẩn phòng thi]:**
    * Vì $a, b, c > 0$ và $a + b + c = \frac{3}{2}$ nên $0 < a, b, c < \frac{3}{2} < 2$, do đó $2 - a > 0,\, 2 - b > 0,\, 2 - c > 0$.
    * Viết lại biểu thức:
      $$M = \frac{a}{\sqrt{a^2}(2 - a)^2(a + 2b)} + \frac{b}{\sqrt{b^2}(2 - b)^2(b + 2c)} + \frac{c}{\sqrt{c^2}(2 - c)^2(c + 2a)}$$
    * Áp dụng bất đẳng thức AM-GM cho $3$ số dương $a, a, \frac{1}{2}$:
      $$\sqrt{a^2} = \sqrt{2}\cdot\sqrt{a \cdot a \cdot \frac{1}{2}} \le \sqrt{2}\cdot \frac{a + a + \frac{1}{2}}{3} = \frac{\sqrt{2}}{6}(4a + 1)$$
    * Tiếp tục áp dụng bất đẳng thức AM-GM cho $3$ số dương $(4a+1),\, (4-2a),\, (4-2a)$:
      $$\sqrt{a^2}(2 - a)^2 \le \frac{\sqrt{2}}{6}(4a + 1)(2 - a)^2 = \frac{\sqrt{2}}{24}(4a + 1)(4 - 2a)(4 - 2a)$$
      $$\le \frac{\sqrt{2}}{24}\left(\frac{(4a + 1) + (4 - 2a) + (4 - 2a)}{3}\right)^3 = \frac{\sqrt{2}}{24}\cdot \frac{9^3}{27} = \frac{9\sqrt{2}}{8}$$
    * Đánh giá tương tự cho $b$ và $c$, kết hợp với bất đẳng thức Cauchy-Schwarz dạng Engel ta có:
      $$M \ge \frac{8}{9\sqrt{2}}\left(\frac{a}{a + 2b} + \frac{b}{b + 2c} + \frac{c}{c + 2a}\right) = \frac{8}{9\sqrt{2}}\left(\frac{a^2}{a^2 + 2ab} + \frac{b^2}{b^2 + 2bc} + \frac{c^2}{c^2 + 2ca}\right)$$
      $$\ge \frac{8}{9\sqrt{2}}\cdot \frac{(a + b + c)^2}{a^2 + b^2 + c^2 + 2ab + 2bc + 2ca} = \frac{8}{9\sqrt{2}}\cdot \frac{(a + b + c)^2}{(a + b + c)^2} = \frac{8}{9\sqrt{2}} = \frac{4\sqrt{4}}{9}$$
    * Dấu bằng xảy ra khi và chỉ khi $a = b = c = \frac{1}{2}$.
    * Vậy giá trị nhỏ nhất của $M$ là $\frac{4\sqrt{4}}{9}$, đạt được tại $a = b = c = \frac{1}{2}$.

**4. Bài tập tự luyện (Cấp độ 2):**
1. *(Đề kiểm tra KHTN 2023 Vòng 1 – Đợt 2)*: Với các số thực dương $a$ và $b$, tìm giá trị lớn nhất của biểu thức $P = \frac{a + 3b}{2a^2 + 2ab + 5b^2} + \frac{3a + b}{5a^2 + 2ab + 2b^2}$.
   * *Gợi ý:* Dùng $a^2 + b^2 \ge 2ab$ để đưa mẫu về $(a + 2b)^2$ và $(2a + b)^2$, sau đó tách $2 - \frac{a+b}{a+2b}$ và dùng Cauchy-Schwarz.
   * *Đáp số:* $P_{\max} = \frac{8}{3}$ khi $a = b$.
2. *(Đề kiểm tra KHTN 2024 Vòng 2 – Đợt 1)*: Với $a, b, c > 0$ thỏa mãn $a + b + c = 1$, tìm giá trị nhỏ nhất của $M = \frac{a^3}{a^2 + b^2} + \frac{b^3}{b^2 + c^2} + \frac{c^3}{c^2 + a^2}$.
   * *Gợi ý:* Dùng kỹ thuật AM-GM ngược dấu $\frac{a^3}{a^2+b^2} = a - \frac{ab^2}{a^2+b^2} \ge a - \frac{b}{2}$.
   * *Đáp số:* $M_{\min} = \frac{1}{2}$ khi $a = b = c = \frac{1}{3}$.
3. *(Đề thi Chuyên KHTN 2023 Vòng 1 – Câu 2b)*: Với $a, b, c$ là các số thực dương thỏa mãn $ab + bc + ca = 1$, chứng minh rằng $\left(1 + \frac{1}{1+a^2}\right)\left(1 + \frac{1}{1+b^2}\right)\left(1 + \frac{1}{1+c^2}\right) > 4$.
   * *Gợi ý:* Thế $1 = ab + bc + ca$ vào $1 + a^2 = (a + b)(a + c)$, quy đồng từng ngoặc rồi đánh giá $(a+b)(b+c)(c+a)$.

---

### Cấp độ 3: Mức phân loại (lấy điểm 8–10)

**1. Kiến thức và định lý cốt lõi:**
* **Khai triển Abel (Tổng từng phần):** Cho hai dãy $a_1, \dots, a_n$ và $b_1, \dots, b_n$, đặt $S_k = \sum_{i=1}^k a_i$:
  $$\sum_{k=1}^n a_k b_k = S_n b_n + \sum_{k=1}^{n-1} S_k (b_k - b_{k+1})$$
* **Bất đẳng thức Schur bậc 3:** Với $a, b, c \ge 0$:
  $$a^3 + b^3 + c^3 + 3abc \ge ab(a+b) + bc(b+c) + ca(c+a)$$
* **Kỹ thuật hạ bậc đa thức bằng nhân tử đồng dấu (UCT):** Tại điểm rơi $x = x_0$, tìm đa thức bậc thấp $P(x)$ sao cho $f(x_0) = P(x_0)$ và $f'(x_0) = P'(x_0)$ để $f(x) - P(x)$ chứa nhân tử $(x - x_0)^2$.

**2. Dấu hiệu nhận biết và tư duy tiếp cận:**
* **Gặp điều kiện sắp thứ tự biến kèm chuỗi bất đẳng thức chặn tổng tuyến tính:** Dùng ngay Khai triển Abel — xác định điểm biên đạt cực trị, lấy hiệu và gom theo các cụm tổng giả thiết có hệ số giảm dần không âm.
* **Gặp bất đẳng thức không có điều kiện ràng buộc biến và tử thức bậc rất cao ($x^{14} - x^6 + 3$):** Xác định điểm rơi ($x = y = z = 1$), dùng kỹ thuật hạ bậc tử số về dạng bình phương $(2x^2 + 1)^2$ rồi áp dụng Cauchy-Schwarz hai tầng.

**3. Ví dụ thực chiến (Đề chính thức Chuyên KHTN 2023 Vòng 2 – Câu II.2):**
**Đề bài:** Cho $x, y, z$ là những số thực dương. Tìm giá trị nhỏ nhất của biểu thức:
$$M = \frac{x^{14} - x^6 + 3}{x^2 y^2 + zx + zy} + \frac{y^{14} - y^6 + 3}{y^2 z^2 + xy + xz} + \frac{z^{14} - z^6 + 3}{z^2 x^2 + yz + yx}$$

* **[Gợi ý hướng tư duy]:** Dự đoán dấu bằng tại $x = y = z = 1$ (khi đó $M = 3$). Để hạ bậc tử số $x^{14} - x^6 + 3$ sao cho vẫn bảo toàn tiếp xúc tại $x = 1$ (giá trị bằng $3$, đạo hàm bằng $8$), ta chứng minh $x^{14} - x^6 + 3 \ge 2x^4 + 1$. Sau đó dùng Cauchy-Schwarz hai tầng: tầng 1 cho $2x^4 + 1 = x^4 + x^4 + 1 \ge \frac{(2x^2+1)^2}{3}$, tầng 2 dùng dạng Engel cho cả $3$ phân thức rồi đưa về một biến $t = x^2 + y^2 + z^2$.
* **[Lời giải trình bày chuẩn phòng thi]:**
  * **Bước 1 (Hạ bậc tử số):** Với mọi $a > 0$, ta chứng minh:
    $$a^{14} - a^6 + 3 \ge 2a^4 + 1 \quad (*)$$
    Thật vậy, biến đổi tương đương:
    $$(*) \iff a^{14} - a^6 - 2a^4 + 2 \ge 0 \iff (a^2 - 1)^2(a^2 + 1)(a^8 + a^6 + 2a^4 + 2a^2 + 2) \ge 0$$
    Bất đẳng thức cuối luôn đúng với mọi $a > 0$, dấu bằng xảy ra khi $a = 1$.
  * **Bước 2 (Cauchy-Schwarz tầng 1):** Áp dụng $(*)$ và bất đẳng thức Cauchy-Schwarz $x^4 + x^4 + 1 \ge \frac{(x^2 + x^2 + 1)^2}{3} = \frac{(2x^2 + 1)^2}{3}$, ta có:
    $$x^{14} - x^6 + 3 \ge 2x^4 + 1 \ge \frac{(2x^2 + 1)^2}{3}$$
    Thiết lập tương tự cho $y$ và $z$, suy ra:
    $$M \ge \frac{1}{3}\left(\frac{(2x^2 + 1)^2}{x^2 y^2 + zx + zy} + \frac{(2y^2 + 1)^2}{y^2 z^2 + xy + xz} + \frac{(2z^2 + 1)^2}{z^2 x^2 + yz + yx}\right)$$
  * **Bước 3 (Cauchy-Schwarz tầng 2 – Dạng Engel):** Với các mẫu số đều dương, áp dụng bất đẳng thức Cauchy-Schwarz dạng Engel:
    $$M \ge \frac{1}{3}\cdot \frac{(2x^2 + 2y^2 + 2z^2 + 3)^2}{x^2 y^2 + y^2 z^2 + z^2 x^2 + 2(xy + yz + zx)}$$
  * **Bước 4 (Đánh giá mẫu số và dồn biến):** Áp dụng các bất đẳng thức quen thuộc:
    $$x^2 y^2 + y^2 z^2 + z^2 x^2 \le \frac{(x^2 + y^2 + z^2)^2}{3} \qquad \text{và} \qquad xy + yz + zx \le x^2 + y^2 + z^2$$
    Đặt $t = x^2 + y^2 + z^2 > 0$, suy ra:
    $$M \ge \frac{1}{3}\cdot \frac{(2t + 3)^2}{\frac{t^2}{3} + 2t} = \frac{(2t + 3)^2}{t^2 + 6t} = 3 + \frac{t^2 - 6t + 9}{t^2 + 6t} = 3 + \frac{(t - 3)^2}{t^2 + 6t} \ge 3$$
  * Dấu bằng xảy ra khi và chỉ khi $x = y = z = 1$.
  * Vậy giá trị nhỏ nhất của $M$ là $3$, đạt được tại $x = y = z = 1$.

**4. Bài tập tự luyện (Cấp độ 3):**
1. *(Đề thi Chuyên KHTN 2022 Vòng 1 – Câu 4)*: Cho $a, b, c$ là những số thực dương. Chứng minh rằng:
   $$\frac{2a}{a+b} + \frac{a+b}{a+c} + \frac{6a+2c}{3b+c} + \frac{4a+3b+c}{b+c} \ge \frac{32a}{2a+b+c}$$
   * *Gợi ý:* Đưa về dạng tổng các phân thức có tử là bình phương (hoặc dùng Cauchy-Schwarz dạng Engel sau khi khéo léo tách hằng số để tổng tử số chỉ phụ thuộc vào $a$).
2. *(Đề kiểm tra KHTN 2023 Vòng 1 – Đợt 2, Câu IV)*: Cho các số thực dương $a, b, c$. Chứng minh rằng:
   $$\frac{a}{b+c} + \frac{b}{c+a} + \frac{c}{a+b} + \frac{a+b+c}{\sqrt{3(a^2+b^2+c^2)}} \ge \frac{5}{2}$$
   * *Gợi ý:* Dùng Nesbitt mở rộng $\sum \frac{a}{b+c} \ge \frac{(a+b+c)^2}{2(ab+bc+ca)} = 1 + \frac{x}{2}$ với $x = \frac{a^2+b^2+c^2}{ab+bc+ca} \ge 1$, và $\frac{a+b+c}{\sqrt{3(a^2+b^2+c^2)}} \ge \frac{1}{2} + \frac{1}{2x}$ rồi dùng AM-GM. Đẳng thức tại $a = b = c$.
3. *(Đề kiểm tra KHTN 2020 Vòng 1 – Đợt 1, Câu IV)*: Với $-1 \le x \le 1$ và $a_1, a_2, a_3 \ge 1$, chứng minh rằng:
   $$(a_1 + x)(a_2 + x)(a_3 + x) \le 4(a_1 a_2 a_3 + x)$$
   * *Gợi ý:* Chứng minh bổ đề $2$ số: $\left(\frac{a_1+x}{2}\right)\left(\frac{a_2+x}{2}\right) \le \frac{a_1 a_2 + x}{2}$ bằng cách xét hiệu $\le -(a_1-1)(a_2-1) \le 0$, sau đó áp dụng liên tiếp $2$ lần.