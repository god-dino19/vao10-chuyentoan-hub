# Báo cáo Kiểm định Chất lượng Nội dung Chuyên sâu (`vao10-chuyentoan-hub`)

- **Ngày kiểm định:** 2026-12-19
- **Phạm vi đã mở đọc & kiểm tính toán thực tế:**
  - **84/84 chuyên đề** `src/data/topicGuides/batch1..4.ts` và **84/84 file** `src/data/lessons/*.js`
  - **6/6 đề thi thử & barem** (`mockExamsToanSo.js`, `mockExamsToanKHTN.js`, `mockExamsNguVan.js`) — xác nhận **6/6 đề đều có tổng barem đúng bằng `10.00/10.00`**
  - **6/6 Lab Toán tương tác** (`src/utils/labMath.ts` + `src/components/mathLabs/*.jsx`)
  - **227 câu hỏi trắc nghiệm & phản xạ** (`quickQuizzes.js`, `quickQuizzesChuyen.js`, `quickQuizzesVan.js`, `reflex30s.js`, cùng `quickQuiz` trong từng bài học)
  - **Bảng tra cứu & hướng dẫn Casio** (`cheatSheets.js`, `tl-2.js`, `batch4.ts`)

---

## 1. Lỗi `P0` (Sai toán / Sai đáp án / Sai đề / Sai động cơ Lab) — Đã sửa 100%

| # | Mã bài / File | Lỗi phát hiện | Cách đã sửa | Trạng thái |
|---|---|---|---|---|
| 1 | `so-15` (`batch1.ts`) | `keyLemmas[2]` viết sai `OA² = OH·OM = MC·MD` (thực tế `MC·MD = MA² = MH·OM ≠ OA²`). | Tách đúng thành `OA² = OH·OM` và `MA² = MH·OM = MC·MD`. | Đã sửa |
| 2 | `so-15` (`batch1.ts`) | `workedExample.finalCheck` ghi sai đẳng thức góc `∠ABK = ∠AIM` chắn cung `MA`. | Sửa phép chuyển góc đúng qua `(E)` và `(O)`: `∠AIM = ∠ABM = ∠AKB ⇒ BK ∥ CD`. | Đã sửa |
| 3 | `rx-8` (`reflex30s.js`) | Đáy 300k, thành 200k cho `T(x) = 300x² + 3200/x` đạt min tại `x ≈ 1,747`, nhưng gợi ý khẳng định sai điểm rơi `x₀ = 2`. | Đổi chi phí đáy thành `200` nghìn/m² (`T(x) = 200x² + 3200/x`) để `T(x) - T(2) = 200(x-2)²(x+4)/x ≥ 0` chuẩn xác. | Đã sửa |
| 4 | `toan-so-1 / ts1-q2` (`mockExamsToanSo.js`) | Đề cho `B = √x/(√x+1) - (3√x-3)/(x-2√x-3)` nhưng yêu cầu chứng minh `B = (√x-3)/(√x+1)` (sai tại `x=0`: `-1 ≠ -3`), kèm ghi chú nháp lọt vào lời giải. | Đồng bộ đề & lời giải thành phân thức đúng `(3√x-9)/(x-2√x-3)` và xóa ghi chú nháp. | Đã sửa |
| 5 | `toan-so-2 / ts2-q2` (`mockExamsToanSo.js`) | Đề, gợi ý và lời giải dùng 3 biểu thức `A, B` khác nhau; `B` trong lời giải vẫn không rút gọn ra `(√x+2)/√x` và còn chỗ trống `...`. | Đồng bộ chuẩn ĐKXĐ `x > 0, x ≠ 4`: `A = (x+4√x+1)/(√x+2)`, `B = √x/(√x-2) - 4/(x-2√x) = (√x+2)/√x`, `min P = 6` tại `x = 1`. | Đã sửa |
| 6 | `toan-khtn-1 / khtn1-q3` (`mockExamsToanKHTN.js`) | Ý a) yêu cầu chứng minh `ACKD` là hình bình hành (vô lý vì `R₁ ≠ R₂`), trong khi lời giải chứng minh `BCKD`. | Sửa đề ý a) thành `BCKD là hình bình hành` và xóa dòng chú thích tự sửa. | Đã sửa |
| 7 | `Lab 4` (`labMath.ts`, `NumberTheoryLab.jsx`) | `solveDiophantineFactor` khi `rhsK = 0` trả về `0 nghiệm nguyên` thay vì **vô số nghiệm nguyên**. | Thêm cờ `isInfinite` và hiển thị họ nghiệm vô số (`x = -b, ∀y ∈ ℤ` hoặc `y = -a, ∀x ∈ ℤ`). | Đã sửa |
| 8 | `Lab 4` (`labMath.ts`, `NumberTheoryLab.jsx`) | Nút preset `n = 2025` bị chặn `Math.min(2000, n)` nên tự biến thành `2000 = 2⁴·5³`. | Nâng trần lên `9999` để `n = 2025` phân tích đúng `3⁴·5²`. | Đã sửa |
| 9 | `hh-4` (`batch4.ts`) | Hệ thức Maclaurin viết sai `AC·AD = AB·AI` với `I` là trung điểm `AB`. | Sửa thành hệ thức chuẩn `CA·CB = CD·CI` (với `I` là trung điểm `AB`). | Đã sửa |
| 10 | `hh7-q2` (`quickQuizzesChuyen.js`) | Đáp án đúng ghi điểm Miquel là giao của `(ABM), (ACM), (ADE)` (sai vì 2 đường tròn đầu cắt nhau tại `A, M`). | Sửa thành `(ADE), (BEM), (CDM)`. | Đã sửa |
| 11 | `hh8-q1` (`quickQuizzesChuyen.js`) | Đề hỏi "giá trị **lớn nhất** của `MA + MB`" trong khi đáp án và lời giải tìm **nhỏ nhất** (`≥ A'B`). | Sửa đề thành `giá trị nhỏ nhất` trên đường thẳng `d`. | Đã sửa |
| 12 | `hh-1` (`hh-1.js`, `hh1-bt2`) | Đề yêu cầu chứng minh mệnh đề sai `∠HK'A = 90°` kèm nháp tự sửa ở cuối lời giải. | Sửa đề & lời giải chứng minh `AK'` là đường kính và `AH = 2OM`. | Đã sửa |
| 13 | `hh-3` (`hh-3.js`, `hh3-bt2`) | Đề yêu cầu chứng minh mệnh đề sai `∠MIA = ∠MIB` trong khi lời giải chứng minh `AB` là phân giác `∠CMD`. | Sửa đề khớp lời giải: `AB là tia phân giác của ∠CMD`. | Đã sửa |
| 14 | `sh-4` (`sh-4.js`, `sh4-bt1`) | Phân tích sai `xy + 2 = 2x + y + 1 ⇔ (x-1)(y-1) = 0` kèm đoạn nháp lộn xộn. | Sửa đúng `(x-1)(y-2) = 1 ⇒ (x; y) = (2; 3)` và kiểm thử lại. | Đã sửa |
| 15 | `sh-5` (`sh-5.js`) | Thiếu hệ số `2` trong điều kiện nghiệm nguyên: ghi `a ∣ (-b ± √Δ)` thay vì `2a ∣ (-b ± √Δ)`. | Sửa thành `2a ∣ (-b ± √Δ)`. | Đã sửa |
| 16 | `sh-8` (`sh-8.js`) | Ví dụ Bước nhảy Viète dùng PT `y² - 3xy + x² = 0` nhưng `(1, 2)` và `(1, 1)` đều không phải nghiệm. | Sửa PT thành `y² - 3xy + x² + 1 = 0`. | Đã sửa |
| 17 | `ds-6` (`ds-6.js`) | Dùng căn bậc hai thay vì căn bậc ba trong công thức AM-GM 3 số (`√(a²) ≤ ...` sai khi `a = k = 9`). | Sửa đúng thành căn bậc ba `∛(a²) = (1/∛k)·∛(a·a·k) ≤ (1/∛k)·(2a+k)/3`. | Đã sửa |
| 18 | `ds-6` (`ds-6.js`, `ds6-ex1`) | Viết sai BĐT Bunyakovsky thành `(1+1+1)(y₁+y₂+y₃) ≥ (1+1+1)²`. | Sửa thành `(1/y₁ + 1/y₂ + 1/y₃)(y₁+y₂+y₃) ≥ (1+1+1)² = 9`. | Đã sửa |
| 19 | `ds-7` (`ds-7.js`, `ds7-ex1`) | Hằng đẳng thức hiệu sai dấu (`+ x²` thay vì `2x - x²`) và thiếu kiểm tra `(a₃+x)/2 ≥ 0`. | Sửa đúng `= (a₁-1)(a₂-1) + (1-x)(a₁+a₂-2) + (1-x²) ≥ 0` và bổ sung `(a₃+x)/2 ≥ 0`. | Đã sửa |
| 20 | `ds-9` (`ds-9.js`, `ds9-ex2`) | Đề, gợi ý, lời giải và `whyBox` nói về 4 phương trình khác nhau kèm đoạn tự sửa nháp. | Đồng bộ toàn bộ theo PT đúng `√(2x²+x+2) - √(x²+3) = √(x²+x+1) - √2`, nghiệm `(-1 ± √5)/2`. | Đã sửa |

---

## 2. Lỗi `P1` (Thiếu điều kiện / Tràn `\text{...}` mobile / Lệch số liệu / Edge-case Lab) — Đã sửa

- **Di chuyển 114 khối văn xuôi `\text{...}` ra khỏi KaTeX** trong `van-1..van-17` (`batch2.ts`, 103 khối) và `tl-1`, `tl-2` (`batch4.ts`, 11 khối) + nâng cấp `formatLatexExpression` trong `studyEngine.ts` để tự nhận diện văn bản Markdown thuần, giúp ngắt dòng chuẩn trên màn hình `390px` và không cần hack `\&`.
- **Hoàn thiện chứng minh bị khuyết / bỏ dấu `...`:** `khtn1-q3` ý c) (`mockExamsToanKHTN.js`), `ts2-q4` ý c) (`mockExamsToanSo.js`), `sh-9b` (`sh9b-ex2` sửa phép lùi vô hạn bằng quy nạp `2^n ∣ x, y, z`).
- **Sửa mâu thuẫn số liệu OECD PISA 2025:** Thay `69%` → `95,9%` học sinh 15 tuổi Việt Nam dùng chatbot AI trên 4 bài `van-4.js`, `van-11.js`, `van-12.js`, `van-13.js` để khớp với đề thi `mockExamsNguVan.js` và báo cáo OECD thực tế.
- **Bổ sung điều kiện toán học bị thiếu:** `so-4` (`x ≠ 1/4`), `sh-1` (`a, b ∈ ℕ*`), `sh2-q1` (`2, 3, 5` đôi một nguyên tố cùng nhau), `hh-2.js` (`nội tiếp (O; R)` và `N₉O = N₉H`), `hh-3.js` (`khác phía` đối với `PB`), `hh-7` (`batch4.ts` đồng bộ dấu góc), `th-8.js` (`không có 3 điểm nào thẳng hàng`).
- **Xóa nháp tự sửa lọt vào đề / gợi ý:** `ds6-q1` (`quickQuizzesChuyen.js`), `ds-13` / `ds-8a` / `ds-8b` (`batch3.ts`), `sh-7.js` (`sh7-bt2`), `hh-11a.js` (`hh11a-bt2`), `so-10` (`batch1.ts`), và 4 gợi ý trong `mockExamsToanSo.js` & `mockExamsToanKHTN.js`.
- **Sửa 4 lỗi edge-case của 6 Lab:**
  - `InequalityLab` (`labMath.ts`): cho phép `a, b, c = 0` ở AM-GM 2 & 3 số (`< 0` thay vì `<= 0`), và không bật nhãn xanh "Chạm đúng dấu =" khi `a = 1 < 2` ở bài bẫy điểm rơi `a ≥ 2`.
  - `CircleLab.jsx`: bổ sung thông báo bù nhau (`180°`) khi kéo `C` sang cung nhỏ `AB` ở chế độ tiếp tuyến – dây cung.
  - `CombinatoricsLab.jsx`: sửa nhãn nút preset bàn cờ `8×8` mất 2 góc đối diện từ `(32 Đen, 30 Trắng)` → `(30 Đen, 32 Trắng)` khớp với bàn cờ thực tế.
  - `RadicalsLab.jsx`: sửa preset `rut-gon-so-hn` trỏ đúng `so-hn-classic` (lỗ hổng `x = 9`).
  - `NumberTheoryLab.jsx` + `labMath.ts`: định dạng sạch `xy + ax + by = c` khi `a = 0` / `b = 0`, bỏ giới hạn cắt 16 dòng bảng ước, xử lý `targetExp < cycleStartExp` ở đồng hồ đồng dư.

---

## 3. Các mục `P2` nhỏ ghi nhận để tinh chỉnh thêm (nếu muốn)

1. **Bổ sung phím tắt song song cho `fx-880BTG` trong `batch4.ts` (`tl-2`):** Trong `tl-2.js` và `cheatSheets.js` đã có đủ cả hai máy (`fx-580VN X` và `fx-880BTG`), riêng phần `topicGuides['tl-2']` mới nêu phím `fx-580VN X` (`Menu 8`, `Menu 9`, `SHIFT CALC`).
2. **Dọn nháp / đồng bộ `whyBox` phụ ở một vài bài KHTN chuyên sâu:** `ds-1.js` (`ds1-ex1` line 98), `ds-2.js` (`ds2-ex1` line 95), `ds-9.js` (`ds9-ex1` line 102), `ds-10.js` (`ds10-ex2` line 122), `sh-5.js` (`sh5-bt1` & line 94), `hh-7.js` (`warmupExample` & `hh7-bt1`), `hh-9.js` (`hh9-ex1` ý c).
3. **Cảnh báo `oxlint` có sẵn (0 lỗi):** Còn 25 cảnh báo nhẹ có sẵn từ trước (ví dụ khóa `isPlaceholder` lặp trong `sh-5.js`, `sh-6.js`, `sh-8.js` và `setState` trong `useEffect` khi đổi preset Lab).
4. **Khóa `quickQuizzesChuyen.js`:** Hiện gom `ds-8a`/`ds-8b` dưới khóa `'ds-8'` và chưa có mục riêng cho `sh-9a/b`, `ds-9..13` (các bài này đã có `quickQuiz` nhúng trực tiếp trong từng file `lessons/*.js`).
