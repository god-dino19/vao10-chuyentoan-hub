export type MasteryState = 'unlearned' | 'review' | 'mastered';
export type TargetMode = 'so-hn' | 'khtn-so';
export type TargetTrack = 'so_hn' | 'both' | 'khtn';

export type LabId =
  | 'parabola'
  | 'circle'
  | 'inequality'
  | 'number-theory'
  | 'radicals'
  | 'combinatorics';

export interface LabPresetMeta {
  id: string;
  label: string;
  tag: 'Cơ bản' | 'Bẫy kinh điển' | 'Đề Sở HN' | 'Đề KHTN';
  summary: string;
}

export interface LabCatalogItem {
  id: LabId;
  shortTitle: string;
  title: string;
  tagline15s: string;
  track: TargetTrack;
  presets: LabPresetMeta[];
}

export const LAB_CATALOG: LabCatalogItem[] = [
  {
    id: 'parabola',
    shortTitle: 'Parabol & Vi-ét',
    title: 'Parabol, Đường thẳng & Vi-ét Trực Quan',
    tagline15s: 'Kéo hệ số a, m, n để thấy ngay Δ đổi dấu khi nào đường thẳng cắt, tiếp xúc hay trượt khỏi Parabol — và vì sao tính Vi-ét khi Δ < 0 là bẫy mất trắng!',
    track: 'both',
    presets: [
      { id: 'co-ban', label: 'Cơ bản dễ hiểu', tag: 'Cơ bản', summary: 'y = x² cắt y = x + 2 tại 2 điểm đẹp (-1,1) và (2,4).' },
      { id: 'tiep-xuc', label: 'Tiếp xúc (Δ = 0)', tag: 'Cơ bản', summary: 'y = x² tiếp xúc y = 2x - 1 tại đúng 1 điểm kép x = 1.' },
      { id: 'bay-vo-nghiem', label: 'Bẫy Δ < 0 vẫn bấm Vi-ét', tag: 'Bẫy kinh điển', summary: 'y = x² và y = x - 2 không cắt nhau nhưng S, P hình thức vẫn tính ra số!' },
      { id: 'de-so-hn', label: 'Kiểu đề Sở HN (△OAB)', tag: 'Đề Sở HN', summary: 'y = x² cắt y = 2x + 3 tạo △OAB với giao điểm trái dấu x₁ < 0 < x₂.' },
    ],
  },
  {
    id: 'circle',
    shortTitle: 'Đường tròn & Góc',
    title: 'Phòng Thí Nghiệm Đường tròn, Góc & Tiếp tuyến',
    tagline15s: 'Cầm trực tiếp các điểm A, B, C, D, M kéo quanh đường tròn để tự thấy góc nội tiếp = ½ góc ở tâm, tổng hai góc đối chạm 180,0° đúng lúc tứ giác nội tiếp.',
    track: 'both',
    presets: [
      { id: 'goc-noi-tiep', label: 'Góc ở tâm & Góc nội tiếp', tag: 'Cơ bản', summary: 'Kéo M chạy trên cung lớn để thấy ∠AMB luôn bằng đúng ½∠AOB.' },
      { id: 'tiep-tuyen-day-cung', label: 'Tia tiếp tuyến & Dây cung', tag: 'Đề Sở HN', summary: 'Góc tạo bởi tiếp tuyến Ax và dây AB luôn bằng góc nội tiếp ∠ACB chắn cung AB.' },
      { id: 'tu-giac-noi-tiep', label: 'Tứ giác nội tiếp (180°)', tag: 'Bẫy kinh điển', summary: 'Kéo D lệch khỏi (O) để thấy ∠B + ∠D lập tức lệch khỏi 180°.' },
      { id: 'hai-tiep-tuyen-khtn', label: 'Hai tiếp tuyến & Phương tích', tag: 'Đề KHTN', summary: 'Kéo điểm M ngoài (O) kiểm chứng MA = MB, MO ⊥ AB và MA² = MC · MD.' },
    ],
  },
  {
    id: 'inequality',
    shortTitle: 'Cân BĐT & Dấu =',
    title: 'Cân Soi Bất Đẳng Thức & Dấu = (AM-GM & Bunyakovsky)',
    tagline15s: 'Nhìn hai cột Vế trái – Vế phải và phần dư bình phương (...)² co về 0 đúng lúc chạm điểm rơi — hiểu ngay vì sao tách hệ số sai là hỏng dấu "="!',
    track: 'both',
    presets: [
      { id: 'cauchy-co-ban', label: 'AM-GM cơ bản a + b ≥ 2√(ab)', tag: 'Cơ bản', summary: 'Giữ tổng a + b cố định, kéo a = b để thấy phần dư (√a - √b)² = 0.' },
      { id: 'diem-roi-bay', label: 'Bẫy điểm rơi a ≥ 2', tag: 'Bẫy kinh điển', summary: 'Tìm min của a + 1/a với a ≥ 2: tách a/4 + 1/a + 3a/4 để dấu = rơi đúng a = 2.' },
      { id: 'bunyakovsky-so-hn', label: 'Bunyakovsky 2 số (Sở HN)', tag: 'Đề Sở HN', summary: '(a² + b²)(x² + y²) ≥ (ax + by)² và phần dư (ay - bx)².' },
      { id: 'ba-bien-khtn', label: 'Ba biến a²+b²+c² ≥ ab+bc+ca', tag: 'Đề KHTN', summary: 'Quan sát tổng 3 bình phương ½[(a-b)²+(b-c)²+(c-a)²] chạm 0 khi a = b = c.' },
    ],
  },
  {
    id: 'number-theory',
    shortTitle: 'Số học & Đồng dư',
    title: 'Xưởng Số Học, Đồng dư & Nghiệm nguyên',
    tagline15s: 'Chạy từng bước cây thừa số nguyên tố, thang chia Euclid, đồng hồ đồng dư xoay vòng và bảng ước số phương trình nghiệm nguyên — không hề có đáp án hộp đen.',
    track: 'khtn',
    presets: [
      { id: 'dem-uoc-co-ban', label: 'Cây thừa số & Đếm ước', tag: 'Cơ bản', summary: 'Phân tích n = 72 = 2³·3² thành lưới chọn số mũ để hiểu công thức (e₁+1)(e₂+1).' },
      { id: 'euclid-nhanh', label: 'Thang chia Euclid tìm ƯCLN', tag: 'Cơ bản', summary: 'Rút gọn từng bước gcd(252, 105) bằng thanh độ dài thu nhỏ.' },
      { id: 'dong-ho-mod-7', label: 'Đồng hồ mod 7 (2²⁰²⁶)', tag: 'Bẫy kinh điển', summary: 'Nhìn kim đồng hồ xoay 2¹→2, 2²→4, 2³→1 theo chu kỳ ord = 3.' },
      { id: 'pt-nghiem-nguyen-khtn', label: 'PT Ước số xy + ax + by = c', tag: 'Đề KHTN', summary: 'Cộng thêm ab hai vế để tách nhân tử (x+b)(y+a) = K và lọc nghiệm ℤ vs ℕ*.' },
    ],
  },
  {
    id: 'radicals',
    shortTitle: 'Bắt bẫy Căn & ĐKXĐ',
    title: 'Máy Bắt Bẫy Căn thức, Rút gọn & ĐKXĐ',
    tagline15s: 'Thử kéo x vượt qua mốc c để thấy đồ thị đúng y = |x - c| bật chữ V lên trên, còn ai gạch phăng dấu căn thành x - c sẽ lao xuống vùng âm!',
    track: 'so_hn',
    presets: [
      { id: 'bay-can-binh-phuong', label: 'Bẫy √((x-2)²) = |x-2|', tag: 'Bẫy kinh điển', summary: 'Kéo x < 2 để thấy √((x-2)²) luôn dương còn x - 2 bị âm.' },
      { id: 'lo-hong-dkxd', label: 'Lỗ hổng ĐKXĐ mẫu = 0', tag: 'Đề Sở HN', summary: 'Rút gọn (x-1)/(√x-1) thành √x + 1 nhưng tại x = 1 biểu thức gốc vẫn bị thủng!' },
      { id: 'rut-gon-so-hn', label: 'Bẫy đổi dấu khi trừ phân thức', tag: 'Đề Sở HN', summary: 'Đối chiếu 1/(√x-2) - 1/(√x+2) bản làm đúng và bản quên đổi dấu tử số.' },
      { id: 'can-long-nhau', label: 'Căn lồng nhau √(x + 2√(x-1))', tag: 'Đề KHTN', summary: 'Tách x = (x-1) + 1 để ép hằng đẳng thức (√(x-1) + 1)² với x ≥ 1.' },
    ],
  },
  {
    id: 'combinatorics',
    shortTitle: 'Tổ hợp & Dirichlet',
    title: 'Xưởng Tổ hợp, Dirichlet & Tô màu Bàn cờ',
    tagline15s: 'Bấm rải thỏ đều nhất có thể vào lồng để thấy con thỏ cuối bắt buộc tạo ra lồng ≥ ⌈n/k⌉, rồi đặt thử quân Domino lên bàn cờ mất 2 góc để thấy bất biến Đen–Trắng.',
    track: 'khtn',
    presets: [
      { id: 'dirichlet-co-ban', label: '7 thỏ vào 3 lồng', tag: 'Cơ bản', summary: 'Rải đều 2 thỏ mỗi lồng, con thứ 7 bắt buộc phải chui vào 1 lồng có sẵn 2 con.' },
      { id: 'dirichlet-chia-het', label: 'Dirichlet số dư (6 số chia 5)', tag: 'Đề KHTN', summary: '6 số nguyên chia 5 chỉ có 5 số dư 0..4 → chắc chắn có 2 số cùng số dư (hiệu chia hết 5).' },
      { id: 'ban-co-mat-2-goc', label: 'Bàn cờ 8×8 mất 2 góc đối diện', tag: 'Bẫy kinh điển', summary: 'Cắt 2 góc cùng màu trắng → còn 32 ô Đen và 30 ô Trắng, không thể lát kín Domino!' },
      { id: 'lat-domino-5x5', label: 'Bàn cờ 5×5 bỏ 1 ô bất kỳ', tag: 'Đề KHTN', summary: 'Thử bỏ ô Đen vs bỏ ô Trắng trên lưới 5×5 (13 Đen, 12 Trắng) để thấy khi nào lát được.' },
    ],
  },
];

export const LAB_PRESET_LOOKUP: Record<LabId, Set<string>> = LAB_CATALOG.reduce(
  (acc, lab) => {
    acc[lab.id] = new Set(lab.presets.map((p) => p.id));
    return acc;
  },
  {} as Record<LabId, Set<string>>
);

export const MATH_MISTAKE_TAGS = [
  'Sai ĐKXĐ',
  'Quên kết luận / đáp số',
  'Sót trường hợp / dấu "=" BĐT',
  'Thiếu trường hợp vẽ hình',
  'Hổng bổ đề',
  'Sai tính toán',
] as const;

export type MathMistakeTag = (typeof MATH_MISTAKE_TAGS)[number];

/**
 * Strips Vietnamese diacritics and normalizes text for fast accent-insensitive search.
 */
export function normalizeVietnamese(input: string): string {
  if (!input || typeof input !== 'string') return '';
  return input
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s+=/().^√|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Ensures raw LaTeX expressions (keyLemmas, workedExample step.expr) are wrapped
 * in KaTeX delimiters so MathMarkdown renders crisp math instead of raw TeX source.
 */
export function formatLatexExpression(raw: string, display = true): string {
  if (!raw || typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (trimmed.includes('$')) return trimmed;
  // Plain Vietnamese prose / structured text (no LaTeX commands or math super/subscripts)
  // should render as normal wrapping Markdown instead of unbreakable KaTeX math mode.
  const hasLatexSyntax = /\\[a-zA-Z]+|[_^{}]/.test(trimmed);
  if (!hasLatexSyntax) return trimmed;
  return display ? `$$\n${trimmed}\n$$` : `$${trimmed}$`;
}

/**
 * Extracts a single complete, crisp sentence (≤ 22 words, ending with '.') for preview cards
 * without splitting inside inline/block LaTeX ($...$) or parentheses (...).
 */
export function getCardPreviewSentence(raw: string): string {
  if (!raw || typeof raw !== 'string') return '';
  const text = raw.replace(/\s+/g, ' ').trim();
  if (!text) return '';

  const wordCount = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

  let inMath = false;
  let parenDepth = 0;
  let firstSentence = text;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '$' && text[i - 1] !== '\\') {
      inMath = !inMath;
      continue;
    }
    if (!inMath) {
      if (ch === '(') parenDepth++;
      else if (ch === ')' && parenDepth > 0) parenDepth--;
      else if (parenDepth === 0 && (ch === '.' || ch === '!' || ch === '?')) {
        const prev = text[i - 1] || '';
        const next = text[i + 1] || '';
        if (ch === '.' && /\d/.test(prev) && /\d/.test(next)) continue;
        if (ch === '.' && (prev === '.' || next === '.')) continue;
        firstSentence = text.slice(0, i + 1).trim();
        break;
      }
    }
  }

  // If the first sentence is still long (> 22 words), break cleanly at a top-level clause boundary (: ; —)
  if (wordCount(firstSentence) > 22) {
    inMath = false;
    parenDepth = 0;
    for (let i = 0; i < firstSentence.length; i++) {
      const ch = firstSentence[i];
      if (ch === '$' && firstSentence[i - 1] !== '\\') {
        inMath = !inMath;
        continue;
      }
      if (!inMath) {
        if (ch === '(') parenDepth++;
        else if (ch === ')' && parenDepth > 0) parenDepth--;
        else if (
          parenDepth === 0 &&
          ((ch === ':' && firstSentence[i + 1] === ' ') ||
            (ch === ';' && firstSentence[i + 1] === ' ') ||
            (ch === '—' && firstSentence[i - 1] === ' '))
        ) {
          const candidate = firstSentence.slice(0, i).trim().replace(/[,;:\-–—]+$/, '').trim();
          const wc = wordCount(candidate);
          if (wc >= 8 && wc <= 24) {
            firstSentence = candidate;
            break;
          }
        }
      }
    }
  }

  // Normalize ending punctuation to a clean period (or ?/! if question)
  const cleaned = firstSentence.replace(/[,;:\-–—]+$/, '').trim();
  if (/[.!?]$/.test(cleaned)) return cleaned;
  return `${cleaned}.`;
}

/**
 * Safely migrates legacy mastery ('red'|'yellow'|'green') and progressMap ('not_started'|'in_progress'|'completed')
 * into the unified 3-state mastery model ('unlearned' | 'review' | 'mastered').
 */
export function migrateMasteryValue(
  rawMastery: unknown,
  rawProgress?: unknown
): MasteryState {
  if (rawMastery === 'unlearned' || rawMastery === 'review' || rawMastery === 'mastered') {
    return rawMastery;
  }
  if (rawMastery === 'green') return 'mastered';
  if (rawMastery === 'red' || rawMastery === 'yellow') return 'review';

  if (rawProgress === 'completed') return 'mastered';
  if (rawProgress === 'in_progress') return 'review';
  return 'unlearned';
}

export function masteryToLegacyProgress(mastery: MasteryState): 'not_started' | 'in_progress' | 'completed' {
  if (mastery === 'mastered') return 'completed';
  if (mastery === 'review') return 'in_progress';
  return 'not_started';
}

/**
 * Classifies each of the 84 real curriculum items into clean academic branches
 * for the Dashboard Branch Mastery Matrix without losing a single topic.
 */
export interface BranchDefinition {
  id: string;
  label: string;
  subtitle: string;
  track: TargetTrack;
  match: (item: { id: string; stage: number; subject: string; group?: string }) => boolean;
}

export const ACADEMIC_BRANCHES: BranchDefinition[] = [
  {
    id: 'so-dai-so',
    label: 'Đại số, Căn thức & Thực tế Sở HN',
    subtitle: 'Thống kê – Xác suất, Rút gọn căn, Lập PT/HPT & Parabol – Vi-ét',
    track: 'so_hn',
    match: (item) =>
      item.stage === 1 &&
      ['so-1', 'so-2', 'so-3', 'so-4', 'so-5', 'so-6', 'so-7', 'so-8', 'so-9', 'so-20', 'so-10', 'so-11'].includes(
        item.id
      ),
  },
  {
    id: 'so-hinh-toi-uu',
    label: 'Hình học thực tế, Đường tròn & Tối ưu Sở HN',
    subtitle: 'Lượng giác, Cung – Quạt, Hình trụ/nón/cầu, Tứ giác nội tiếp & Câu V',
    track: 'so_hn',
    match: (item) =>
      item.stage === 1 &&
      ['so-18', 'so-19a', 'so-19b', 'so-12', 'so-13', 'so-14', 'so-15', 'so-16', 'so-17'].includes(
        item.id
      ),
  },
  {
    id: 'khtn-so-hoc',
    label: 'Số học Chuyên KHTN',
    subtitle: 'Chia hết, Đồng dư, Chính phương, Fermat/Euler, LTE, ord & CRT',
    track: 'khtn',
    match: (item) => item.id.startsWith('sh-'),
  },
  {
    id: 'khtn-dai-so-bdt',
    label: 'Đại số PT/HPT & Bất đẳng thức KHTN',
    subtitle: 'PT vô tỉ, HPT ẩn cấu trúc, Đa thức, AM-GM, Cauchy-Schwarz, Schur & UCT',
    track: 'khtn',
    match: (item) => item.id.startsWith('ds-'),
  },
  {
    id: 'khtn-hinh-to-hop',
    label: 'Hình học phẳng & Tổ hợp Chuyên KHTN',
    subtitle: 'Euler, Phương tích, Điều hòa, Menelaus, Dirichlet, Bất biến & Đồ thị',
    track: 'khtn',
    match: (item) => item.id.startsWith('hh-') || item.id.startsWith('th-'),
  },
  {
    id: 'van-chien-thuat',
    label: 'Ngữ văn 2018 & Chiến thuật – Casio',
    subtitle: 'Đọc hiểu ngoài SGK, Đoạn 200 chữ, NLXH, Bấm giờ 120p & Casio thực chiến',
    track: 'both',
    match: (item) => item.stage === 2 || item.stage === 4,
  },
];

export function matchesTargetMode(track: TargetTrack, mode: TargetMode): boolean {
  if (mode === 'khtn-so') return true;
  return track === 'so_hn' || track === 'both';
}

export function getDefaultTrackForLesson(lesson: { id: string; stage: number }): TargetTrack {
  if (lesson.stage === 1) return 'so_hn';
  if (lesson.stage === 3) return 'khtn';
  return 'both';
}

export interface StudyPartFilter {
  id: string;
  label: string;
  shortLabel: string;
  groupMatch: string;
  soHnBridgeIds?: string[];
}

export interface StudySubjectFilter {
  id: string;
  label: string;
  shortLabel: string;
  track: TargetTrack;
  match: (item: { id: string; stage: number; subject: string; group?: string }) => boolean;
  parts: StudyPartFilter[];
}

export const STUDY_SUBJECTS: StudySubjectFilter[] = [
  {
    id: 'toan-so',
    label: 'Toán Công lập Sở HN',
    shortLabel: 'Toán Sở HN',
    track: 'so_hn',
    match: (item) => item.stage === 1,
    parts: [
      { id: 'cau-1', label: 'Câu I: Thống kê & Xác suất', shortLabel: 'Câu I: Thống kê–XS', groupMatch: 'Câu I: Thống kê & Xác suất' },
      { id: 'cau-2', label: 'Câu II: Biểu thức căn', shortLabel: 'Câu II: Căn thức', groupMatch: 'Câu II: Biểu thức căn' },
      { id: 'cau-3', label: 'Câu III: Lập PT/HPT & Vi-ét', shortLabel: 'Câu III: PT & Vi-ét', groupMatch: 'Câu III: Lập PT/HPT & Viète' },
      { id: 'cau-4', label: 'Câu IV: Hình học & Thực tế', shortLabel: 'Câu IV: Hình học', groupMatch: 'Câu IV: Hình học & Thực tế', soHnBridgeIds: ['hh-1'] },
      { id: 'cau-5', label: 'Câu V: Tối ưu & Cực trị', shortLabel: 'Câu V: Tối ưu', groupMatch: 'Câu V: Tối ưu & Cực trị', soHnBridgeIds: ['ds-3'] },
    ],
  },
  {
    id: 'ngu-van',
    label: 'Ngữ văn 2018',
    shortLabel: 'Ngữ văn 2018',
    track: 'both',
    match: (item) => item.stage === 2,
    parts: [
      { id: 'doc-hieu', label: 'Phần Đọc hiểu & Tiếng Việt', shortLabel: 'Đọc hiểu & TV', groupMatch: 'Đọc hiểu & Tiếng Việt' },
      { id: 'viet-van', label: 'Phần Viết NLVH & NLXH', shortLabel: 'Viết 200 chữ & NLXH', groupMatch: 'Viết NLVH & NLXH' },
      { id: 'chot-van', label: 'Chốt phòng thi 120p Văn', shortLabel: 'Chốt phòng thi', groupMatch: 'Chốt phòng thi' },
    ],
  },
  {
    id: 'toan-khtn',
    label: 'Toán Chuyên KHTN',
    shortLabel: 'Chuyên KHTN',
    track: 'khtn',
    match: (item) => item.stage === 3,
    parts: [
      { id: 'khtn-sh', label: 'Số học Chuyên', shortLabel: 'Số học', groupMatch: 'Số học (10 bài)' },
      { id: 'khtn-pt', label: 'Đại số PT & HPT', shortLabel: 'PT & HPT', groupMatch: 'Đại số PT & HPT (7 bài)' },
      { id: 'khtn-bdt', label: 'Bất đẳng thức', shortLabel: 'Bất đẳng thức', groupMatch: 'Bất đẳng thức (7 bài)' },
      { id: 'khtn-hh', label: 'Hình học phẳng', shortLabel: 'Hình học phẳng', groupMatch: 'Hình học phẳng (12 bài)' },
      { id: 'khtn-th', label: 'Tổ hợp', shortLabel: 'Tổ hợp', groupMatch: 'Tổ hợp (8 bài)' },
    ],
  },
  {
    id: 'chien-thuat',
    label: 'Chiến thuật & Casio',
    shortLabel: 'Chiến thuật & Casio',
    track: 'both',
    match: (item) => item.stage === 4,
    parts: [
      { id: 'casio-tl', label: 'Bấm giờ 120p & Casio', shortLabel: '120p & Casio', groupMatch: 'Chiến thuật & Casio' },
    ],
  },
];

export function matchesStudyPart(
  subj: StudySubjectFilter,
  part: StudyPartFilter,
  lesson: { id: string; stage: number; subject: string; group?: string },
  mode: TargetMode = 'khtn-so'
): boolean {
  if (subj.match(lesson) && lesson.group === part.groupMatch) return true;
  if (mode === 'so-hn' && part.soHnBridgeIds?.includes(lesson.id)) return true;
  return false;
}

export function matchesStudySubject(
  subj: StudySubjectFilter,
  lesson: { id: string; stage: number; subject: string; group?: string },
  mode: TargetMode = 'khtn-so'
): boolean {
  if (subj.match(lesson)) return true;
  if (mode === 'so-hn') {
    return subj.parts.some((p) => p.soHnBridgeIds?.includes(lesson.id));
  }
  return false;
}

export interface LessonBadgeMeta {
  subjectLabel: string;
  partLabel: string;
  tierLabel: string;
  tierTone: 'core' | 'target' | 'advanced' | 'khtn';
}

export function getLessonBadgeMeta(lesson: {
  id: string;
  stage: number;
  subject: string;
  group?: string;
  difficulty?: string;
}): LessonBadgeMeta {
  const subjectObj = STUDY_SUBJECTS.find((s) => s.match(lesson));
  const partObj = subjectObj?.parts.find((p) => p.groupMatch === lesson.group);
  const cleanGroup = (lesson.group || lesson.subject || '').replace(/\s*\(\d+\s*bài\)\s*$/i, '');

  let tierLabel = 'Bắt buộc lấy 8đ';
  let tierTone: LessonBadgeMeta['tierTone'] = 'core';
  if (lesson.stage === 3) {
    tierLabel = 'Chuyên KHTN';
    tierTone = 'khtn';
  } else if (lesson.difficulty === 'Phân loại 8–10') {
    tierLabel = 'Lấy 9–10đ';
    tierTone = 'advanced';
  } else if (lesson.difficulty === 'Nâng cao') {
    tierLabel = 'Chắc mốc 8,5–9đ';
    tierTone = 'target';
  }

  return {
    subjectLabel: subjectObj?.shortLabel || lesson.subject || '',
    partLabel: partObj?.shortLabel || cleanGroup,
    tierLabel,
    tierTone,
  };
}
