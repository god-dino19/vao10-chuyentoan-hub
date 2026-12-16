# Quy chuẩn nâng cấp bài học V2.0 — "Gia sư 1-kèm-1" (`UPGRADE_STANDARDS.md`)

Tài liệu này là **quy chuẩn bất biến** cho toàn bộ quá trình viết lại và nâng cấp nội dung bài học trong dự án **Vào 10 Chuyên Toán Hub**. Mọi bài học thuộc các Sprint nâng cấp đều phải tuân thủ đầy đủ 6 nguyên tắc dưới đây.

> **Quy tắc tuyệt đối về phạm vi môn học:** Dự án chỉ phục vụ **Toán Chuyên KHTN**, **Toán Công lập Sở GD&ĐT Hà Nội (GDPT 2018)**, **Ngữ văn GDPT 2018** và **Chiến thuật Phòng thi & Casio**. **TUYỆT ĐỐI KHÔNG** nhắc tới môn Tiếng Anh dưới bất kỳ hình thức nào.

---

## 1. Không giả định học sinh đã biết (`symbolGlossary`)
- Mọi ký hiệu, thuật ngữ hoặc khái niệm nằm ngoài kiến thức cơ bản lớp 9 phổ thông (ví dụ: $v_p(n)$, $\\operatorname{ord}_p(a)$, $\\equiv$, $p \\mid a$, $\\sum$, đường đối trung, hàng điểm điều hòa, điểm Miquel, bao lồi, cái tôi trữ tình, yếu tố kì ảo...) **bắt buộc** phải có mục `symbolGlossary`.
- Mỗi mục trong `symbolGlossary` gồm:
  - `symbol`: Ký hiệu hoặc thuật ngữ.
  - `meaning`: Giải thích bằng ngôn ngữ bình dân, trực quan (không dùng định nghĩa hàn lâm để giải thích cho một khái niệm hàn lâm khác).
  - `tinyExample`: **1 ví dụ số cực nhỏ** (hoặc câu văn/hình vẽ 1 dòng) để học sinh hiểu ngay trong 5 giây.

## 2. Bắt buộc có Cầu nối Level 1 (`warmupExample`)
- Mọi bài Toán (cả Toán Sở HN lẫn Toán Chuyên KHTN) đều phải có **1 Ví dụ Khởi động siêu dễ** (`warmupExample`) dài khoảng **3–5 dòng**, dùng số nhỏ ($n=2, 3, 5$ hoặc tam giác/phương trình đơn giản) trước khi bước vào đề thi thật.
- Cấu trúc `warmupExample`:
  - `title`: Tên ví dụ khởi động.
  - `statement`: Đề bài ngắn gọn, số nhỏ.
  - `steps`: Các bước giải từng dòng, chỉ rõ "nhìn thấy gì → làm gì".

## 3. Giải thích động cơ tư duy (`whyBox`)
- Trong mọi **Ví dụ đề thật**, tại các bước mấu chốt (chọn mod nào, tại sao thêm bớt lượng đó, tại sao tách điểm rơi như vậy, tại sao đặt ẩn phụ, tại sao kẻ đường phụ đó), bắt buộc phải có hộp **`whyBox`** (*"Gia sư giải thích: Tại sao lại nghĩ ra bước này?"*).
- Tách bạch rõ 2 phần:
  1. **Phần nháp suy nghĩ (`whyBox`):** Giải thích động cơ, dấu hiệu nhận biết từ đề bài dẫn đến ý tưởng.
  2. **Phần trình bày sạch:** Lời giải chuẩn mực để chép vào giấy thi.

## 4. Cấm nhảy bước & Cấm sót nháp/lỗi hiển thị
- **Không nhảy bước đại số:** Mọi phép biến đổi quan trọng (quy đồng, phân tích nhân tử, đồng dư, biến đổi tỉ lệ thức) phải viết đủ bước trung gian.
- **Sạch dữ liệu:** Tuyệt đối không dính số chú thích nguồn/tài liệu tham khảo (`7`, `9`, `14`, `31`...), không bị mất hoặc vỡ công thức inline.
- **Chuẩn LaTeX/KaTeX trong JS:** Mọi công thức dùng `$...$` (inline) hoặc `$$...$$` (block). Trong chuỗi JS phải escape `\\\\` đúng chuẩn (`\\\\frac`, `\\\\sqrt`, `\\\\le`, `\\\\ge`, `\\\\implies`, `\\\\equiv`, `\\\\pmod{m}`), tránh để `\\t`, `\\n`, `\\r`, `\\f`, `\\b` bị JS hiểu nhầm thành ký tự điều khiển.

## 5. Chốt barem & Tuân thủ GDPT 2018
- **Toán Chuyên KHTN (`mustProveBox`):** Ghi rõ những định lý/bổ đề nào **ngoài SGK** bắt buộc phải chứng minh phụ lại trong bài thi (ví dụ: Menelaus, Ceva, đường tròn 9 điểm Euler, hàng điểm điều hòa, BĐT Schur, LTE dạng khai triển trực tiếp...), tránh mất điểm oan vì "công nhận kết quả không chứng minh".
- **Toán Công lập Sở GD&ĐT Hà Nội (GDPT 2018):**
  - Không dùng khái niệm cũ **"cung chứa góc"** để chứng minh tứ giác nội tiếp (dùng tổng hai góc đối bằng $180^\\circ$ hoặc các đỉnh cùng cách đều một điểm).
  - Khi dùng **góc tạo bởi tia tiếp tuyến và dây cung**, phải giải thích/chứng minh thông qua **góc ở tâm** hoặc tam giác cân/vuông góc với bán kính tiếp điểm theo đúng chương trình GDPT 2018.
- **Hình học (`drawingRules`):** Bắt buộc có hộp quy tắc vẽ hình đúng tỉ lệ để tránh ngộ nhận trực quan (không vẽ tam giác cân/vuông khi đề cho tam giác nhọn thường, vẽ đường tròn trước hay tam giác trước...).

## 6. Đồng bộ thực hành 100% (`quickQuiz` & `exercises`)
- **Trắc nghiệm phản xạ nhanh (`quickQuiz`):** Mọi bài học đều phải có tối thiểu **2–3 câu** hỏi 1-chạm, có chấm ngay và giải thích ngắn gọn *vì sao đáp án đúng đúng / đáp án sai sai*.
- **Bài tập tự luyện (`exercises`):** Mọi bài học đều phải có tối thiểu **2 bài tập tự luyện phân bậc**, mỗi bài bắt buộc có:
  - `hints`: Mảng gồm **2 tầng gợi ý** (`[h1, h2]`) — Tầng 1: *Hướng mở tư duy*; Tầng 2: *Nút thắt kỹ thuật*.
  - `solution`: Lời giải chi tiết đầy đủ (giữ tương thích với trường `answer` cũ nếu cần).

---

## Hợp đồng Schema Bài học V2.0 (`src/data/lessons/<id>.js`)

```js
export default {
  id: 'sh-7',
  title: 'Tên bài học',
  part: 3, // Chặng 1: Toán Sở | Chặng 2: Ngữ văn | Chặng 3: Toán Chuyên | Chặng 4: Chiến thuật
  subject: 'Số học',
  level: 'Nền tảng' | 'Nâng cao' | 'Phân loại 8–10',
  examWeight: '1.5 – 2.0 điểm',
  estimatedTime: '20 phút',
  isPlaceholder: false,

  // Tab 1: Hiểu Bản Chất
  summary30s: {
    targetQuestion: 'Giải câu nào trong đề thi',
    points: '1.5 – 2.0 điểm',
    coreIdea: '1 câu chốt bản chất cốt lõi nhất của bài',
  },
  symbolGlossary: [
    {
      symbol: '$v_p(n)$',
      meaning: 'Số mũ cao nhất của số nguyên tố $p$ trong phân tích thừa số nguyên tố của $n$.',
      tinyExample: '$24 = 2^3 \\cdot 3 \\implies v_2(24) = 3$.',
    },
  ],
  labPrompt: 'Gợi ý 1 dòng để học sinh tự kéo thả/thao tác Lab bên trên.',
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1)',
    statement: 'Đề bài siêu ngắn, số nhỏ...',
    steps: ['Bước 1: ...', 'Bước 2: ...'],
  },

  // Tab 2: Công Thức & Bẫy Thi
  mustProveBox: [
    'Tên bổ đề/định lý ngoài SGK bắt buộc chứng minh lại + hướng chứng minh 3–5 dòng.',
  ],
  drawingRules: [
    'Quy tắc vẽ hình cho bài Hình học để tránh ngộ nhận.',
  ],
  mistakeCompare: [
    {
      wrong: 'Cách viết hay sai ❌',
      right: 'Cách viết ăn trọn điểm ✅',
    },
  ],

  // Giữ nguyên các trường V1 để tương thích ngược
  callouts: [/* intuition, theorem, mindset, warning */],
  examples: [
    {
      id: 'ex-1',
      title: 'Ví dụ đề thật',
      statement: '...',
      hint: '...',
      whyBox: [
        {
          step: 'Bước 1: Chọn $\\pmod{8}$',
          reason: 'Tại sao lại nghĩ ra bước này? ...',
        },
      ],
      parts: [ // Tùy chọn: tách từng ý a -> b -> c để mở dần
        { label: 'Ý a)', statement: '...', solution: '...' },
      ],
      solution: 'Lời giải sạch chuẩn giấy thi...',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm',
    questions: [/* tối thiểu 2–3 câu */],
  },
  exercises: [
    {
      id: 'bt-1',
      title: 'Bài 1 (Cơ bản / Nâng cao)',
      statement: '...',
      hints: ['Gợi ý 1 (Hướng mở): ...', 'Gợi ý 2 (Nút thắt): ...'],
      solution: 'Lời giải chi tiết...',
    },
  ],
  mindMap: { nodes: [], edges: [] },
};
```
