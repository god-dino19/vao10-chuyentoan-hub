# Quy chuẩn chung dự án Vào 10 Chuyên Toán Hub

Tài liệu này định nghĩa các hợp đồng (contracts), cấu trúc dữ liệu, chuẩn LaTeX/KaTeX, chuẩn hình học SVG và sơ đồ tư duy React Flow cho toàn bộ quá trình phát triển **Vào 10 Chuyên Toán Hub** (Ôn thi vào lớp 10 Chuyên Toán KHTN & Sở GD&ĐT Hà Nội).

## 1. Trạng thái bài học (Lesson Status)
Giá trị hợp lệ duy nhất cho trạng thái của mỗi bài học:
```ts
'not_started' | 'in_progress' | 'completed'
```

## 2. Quy ước `localStorage` (Tách biệt hoàn toàn với dự án cũ)
Tất cả key lưu trữ trên trình duyệt **bắt buộc** dùng tiền tố `vao10_`:
- `vao10_hub_state`: Trạng thái tổng hợp (tiến độ, ghi chú, chuỗi ngày học, mục tiêu ngày).
- `vao10_completed_lessons`: Danh sách ID bài học đã hoàn thành.
- `vao10_error_log`: Sổ tay lỗi sai & chìa khóa mở bài.
- `vao10_exam_history`: Lịch sử tính điểm xét tuyển / thi thử KHTN & Sở Hà Nội.

## 3. Cấu trúc lộ trình (`src/data/curriculum.js`)
Tổ chức cây bài học thành **4 Học phần lớn**:
1. **Phần 1 (`part: 1`): Toán Chuyên KHTN** — Số học (`sh-1..8`), Đại số & BĐT (`ds-1..8`), Hình học phẳng (`hh-1..8`), Tổ hợp (`th-1..6`).
2. **Phần 2 (`part: 2`): Toán Công lập Sở Hà Nội (GDPT 2018)** — `so-1..17` (17 bài vi mô tích hợp 2 component tương tác `VisualDiagram`, `QuickCalcQuiz` trong `src/components/interactive/`).
3. **Phần 3 (`part: 3`): Ngữ văn GDPT 2018 (Ngữ liệu ngoài SGK)** — `van-1..14` (tích hợp 3 component tương tác `RhetoricMatrix`, `TemplateBuilder`, `OutlineStepper` trong `src/components/interactive/`).
4. **Phần 4 (`part: 4`): Tiếng Anh Điều kiện, Chiến thuật Casio & Kho Tài liệu Miễn phí** — `tl-1`, `tl-2`, `anh-1`, `tl-3`.

## 4. Cấu trúc file bài học (`src/data/lessons/<id>.js`)
Mỗi bài học là một module JS riêng tại `src/data/lessons/<id>.js` và được đăng ký tập trung trong `src/data/lessons/index.js`.
Schema chuẩn:
```js
export default {
  id: 'sh-1',
  title: 'Tên bài học',
  part: 1,
  subject: 'Số học',
  level: 'Nền tảng' | 'Nâng cao' | 'Phân loại 8–10',
  examWeight: '2.0 – 2.5 điểm (Câu 1 Vòng 2 KHTN)',
  estimatedTime: '45 phút',
  isPlaceholder: false, // true nếu bài đang cập nhật
  callouts: [
    {
      type: 'theorem' | 'mindset' | 'warning',
      title: 'Tiêu đề hộp Callout',
      content: 'Nội dung Markdown + LaTeX...',
    },
  ],
  examples: [
    {
      id: 'ex-1',
      title: 'Ví dụ 1 (Đề KHTN ...)',
      statement: 'Đề bài có $LaTeX$...',
      hint: 'Gợi ý mở khóa tư duy...',
      solution: 'Lời giải chi tiết từng bước...',
    },
  ],
  geometry: {
    // Tùy chọn cho bài Hình học
    type: 'euler-nine-point',
    title: 'Mô hình 1: Trực tâm & Đường tròn 9 điểm Euler',
    vertices: { A: [1, 4], B: [0, 0], C: [5, 0] },
    geogebraCommands: ['A = (1, 4)', 'B = (0, 0)', '...'],
  },
  mindMap: {
    nodes: [
      { id: 'root', label: 'Chủ đề trung tâm', level: 0, x: 350, y: 20 },
      { id: 'n1', label: 'Nhánh chính 1', level: 1, x: 100, y: 140 },
      { id: 'n1-1', label: 'Nhánh lá', level: 2, x: 50, y: 260 },
    ],
    edges: [
      { id: 'e-root-n1', source: 'root', target: 'n1' },
      { id: 'e-n1-n1-1', source: 'n1', target: 'n1-1' },
    ],
  },
};
```

## 5. Chuẩn LaTeX / KaTeX trong JS
- Mọi công thức toán học dùng `$...$` (inline) hoặc `$$...$$` (block) và render qua `MathMarkdown` (`react-markdown` + `remark-math` + `rehype-katex`).
- Trong chuỗi JS thông thường (dùng dấu nháy đơn/kép hoặc template literal), **bắt buộc escape `\\`** cho các lệnh LaTeX (ví dụ `\\frac{a}{b}`, `\\equiv`, `\\pmod{m}`, `\\sqrt{x}`, `\\triangle ABC`). Tránh để `\t`, `\n`, `\r`, `\f`, `\b` bị JS hiểu nhầm thành escape sequence.

## 6. Chuẩn Hình học SVG (`<GeometryDiagram />`)
- **Tuyệt đối không** ước lượng tọa độ bằng tay. Mọi điểm đặc biệt (trực tâm $H$, tâm ngoại tiếp $O$, bán kính $R$, chân đường cao $D, E, F$, trung điểm $M_a, M_b, M_c$, tâm Euler $N_9$, điểm giữa $K_a, K_b, K_c$) phải được tính toán chính xác bằng hàm hình học giải tích JS từ tọa độ đỉnh đầu vào (ví dụ $A(1,4), B(0,0), C(5,0)$) rồi mới chiếu lên hệ tọa độ SVG (`viewBox`).
- Hỗ trợ bật/tắt từng lớp dựng hình độc lập và hiển thị hộp lệnh GeoGebra kèm nút Copy 1 chạm.

## 7. Chuẩn Sơ đồ tư duy (`<MindMapViewer />`)
- Sử dụng `@xyflow/react` cho phép kéo thả node tự do, zoom/pan, nút **Fit View / Reset vị trí**.
- Phân màu theo 3 cấp: `level: 0` (Chủ đề trung tâm - Xanh đậm/Indigo), `level: 1` (Nhánh chính - Xanh ngọc/Amber/Rose), `level: 2` (Nhánh lá - Nền sáng viền rõ).
