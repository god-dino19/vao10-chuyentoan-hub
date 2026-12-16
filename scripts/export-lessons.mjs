import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CURRICULUM, STAGES } from '../src/data/curriculum.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const lessons = {};
const files = fs
  .readdirSync(path.join(ROOT, 'src/data/lessons'))
  .filter((f) => f.endsWith('.js') && f !== 'index.js');

for (const f of files) {
  const mod = await import(`../src/data/lessons/${f}`);
  if (mod.default?.id) lessons[mod.default.id] = mod.default;
}

const lines = [];
lines.push('# TỔNG HỢP TOÀN BỘ 84 BÀI HỌC & 40 LAB TƯƠNG TÁC — VÀO 10 CHUYÊN TOÁN HUB V2.0');
lines.push('');
lines.push('> Tài liệu được xuất tự động từ dữ liệu V2.0 đã qua kiểm toán (`scripts/audit-v2.mjs`).');
lines.push('> Bao gồm đủ 4 Chặng học tập (84 bài), 40 Lab & Công cụ Trực quan hóa, 6 Đề thi thử bấm giờ, 20 tình huống Phản xạ 30 giây, 4 Bảng tra cứu nhanh & 8 Bổ đề ngoài SGK.');
lines.push('');

lines.push('## Mục lục 4 Chặng học tập (84 bài)');
for (const st of STAGES) {
  const count = CURRICULUM.filter((c) => c.part === st.part).length;
  lines.push(`- **${st.title}** (\`${count}\` bài): ${st.description}`);
}
lines.push('');

for (const st of STAGES) {
  lines.push(`---`);
  lines.push(`## ${st.title}`);
  lines.push('');
  const items = CURRICULUM.filter((c) => c.part === st.part);
  for (const meta of items) {
    const l = lessons[meta.id];
    if (!l) continue;
    lines.push(`### [${l.id}] ${l.title}`);
    lines.push(`- **Môn / Chuyên đề:** ${meta.subject} · **Mức độ:** ${l.level || meta.difficulty} · **Trọng số:** ${l.examWeight || '—'}`);
    if (l.summary30s) {
      lines.push(`- **Tóm tắt 30s:** ${l.summary30s.coreIdea}`);
    }
    if (l.labId || l.visual?.type || l.visualDiagram?.type || l.geometry?.type) {
      const labRef = l.labId || l.visual?.type || l.visualDiagram?.type || l.geometry?.type;
      lines.push(`- **Lab / Trực quan:** \`${labRef}\`${l.labPrompt ? ` — _${l.labPrompt}_` : ''}`);
    }
    if (l.warmupExample) {
      lines.push(`- **Ví dụ Khởi động (Level 1):** ${l.warmupExample.title || 'Có'}`);
    }
    lines.push(`- **Ví dụ đề thật:** ${l.examples?.length || 0} bài · **Trắc nghiệm phản xạ:** ${l.quickQuiz?.length || 0} câu · **Bài tập tự luyện:** ${l.exercises?.length || 0} bài`);
    lines.push('');
  }
}

lines.push('---');
lines.push('## Tổng hợp 40 Lab & Công cụ Trực quan hóa');
lines.push('1. **Số học & BĐT (10):** `euclid-bezout` (`sh-1`), `modulo-clock` (`sh-2`), `quadratic-residues` (`sh-3`), `square-squeeze` (`sh-4`), `lte-vp` (`sh-7`), `ord-cycle-wheel` (`sh-9a`), `amgm-rectangle` (`ds-3`), `reverse-amgm` (`ds-5`), `uct-tangent` (`ds-8a`), `conjugate-balancer` (`ds-9`).');
lines.push('2. **Hình học phẳng (8):** 5 mô hình động GeometryStudio (`hh-1`..`hh-5`) + `hh-6-menelaus-ceva` (`hh-9`), `hh-7-radical-axis` (`hh-10`), `hh-8-symmedian` (`hh-11a`, `hh-11b`).');
lines.push('3. **Tổ hợp (3):** `comb-chessboard` (`th-2`, `th-3`), `comb-monovariant-game` (`th-7`), `comb-convex-hull` (`th-8`).');
lines.push('4. **Toán Sở thực tế (13):** 11 sơ đồ `VisualDiagram` (`so-1`, `so-2`, `so-5`, `so-8`, `so-9`, `so-11`, `so-12`, `so-13`, `so-14`, `so-15`, `so-16`) + `trig-elevation` (`so-18`), `arc-sector-rotation` (`so-19a`, `so-19b`).');
lines.push('5. **Công cụ Ngữ văn (4):** `RhetoricMatrix` (`van-5`), `TemplateBuilder` (`van-7`), `OutlineStepper` (`van-8`), `van-2tier-builder` (`van-17`).');
lines.push('6. **Bấm giờ & Tính điểm (2):** Đồng hồ bấm giờ thi thử & Bộ tính điểm xét tuyển / Sổ tay lỗi sai (`LabTools`).');
lines.push('');

fs.writeFileSync(path.join(ROOT, 'TONG_HOP_BAI_HOC.md'), lines.join('\n'), 'utf8');
console.log(`Exported TONG_HOP_BAI_HOC.md (${lines.length} lines)`);
