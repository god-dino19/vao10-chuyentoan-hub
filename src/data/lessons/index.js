import { CURRICULUM } from '../curriculum';
import sh1 from './sh-1';
import hh1 from './hh-1';
import van1 from './van-1';

const READY_LESSONS = {
  'sh-1': sh1,
  'hh-1': hh1,
  'van-1': van1,
};

function createPlaceholderLesson(meta) {
  return {
    id: meta.id,
    title: meta.title,
    part: meta.stage,
    subject: meta.subject,
    level: meta.difficulty,
    examWeight: meta.examWeight,
    estimatedTime: meta.estimatedTime,
    isPlaceholder: true,
    callouts: [
      {
        type: 'mindset',
        title: 'Khung mục tiêu chuyên đề (Đang cập nhật nội dung chi tiết)',
        content: `Chuyên đề **${meta.title}** thuộc học phần **${meta.stageName}** (${meta.subject}).

- **Mức độ:** ${meta.difficulty}
- **Tỷ trọng đề thi:** ${meta.examWeight}
- **Thời gian dự kiến:** ${meta.estimatedTime}

Nội dung lý thuyết chuyên sâu, ví dụ thực chiến có chế độ Tự nghĩ và lời giải chi tiết sẽ được bổ sung vào \`src/data/lessons/${meta.id}.js\`.`,
      },
    ],
    examples: [],
    mindMap: {
      nodes: [
        { id: 'root', label: `${meta.id.toUpperCase()}: ${meta.subject}`, level: 0, x: 260, y: 20 },
        { id: 'n1', label: 'Lý thuyết & Dấu hiệu', level: 1, x: 80, y: 140 },
        { id: 'n2', label: 'Ví dụ thực chiến', level: 1, x: 280, y: 140 },
        { id: 'n3', label: 'Bẫy phòng thi', level: 1, x: 480, y: 140 },
      ],
      edges: [
        { id: 'e1', source: 'root', target: 'n1' },
        { id: 'e2', source: 'root', target: 'n2' },
        { id: 'e3', source: 'root', target: 'n3' },
      ],
    },
  };
}

export function getLessonById(id) {
  if (!id) return null;
  if (READY_LESSONS[id]) {
    return READY_LESSONS[id];
  }
  const meta = CURRICULUM.find((item) => item.id === id);
  if (!meta) return null;
  return createPlaceholderLesson(meta);
}

export default READY_LESSONS;
