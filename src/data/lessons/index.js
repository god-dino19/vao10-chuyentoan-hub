import { CURRICULUM } from '../curriculum';
import { QUICK_QUIZZES_CHUYEN } from '../quickQuizzesChuyen';
import { QUICK_QUIZZES_VAN } from '../quickQuizzesVan';
import sh1 from './sh-1';
import sh2 from './sh-2';
import sh3 from './sh-3';
import sh4 from './sh-4';
import sh5 from './sh-5';
import sh6 from './sh-6';
import sh7 from './sh-7';
import sh8 from './sh-8';
import sh9a from './sh-9a';
import sh9b from './sh-9b';
import ds1 from './ds-1';
import ds2 from './ds-2';
import ds3 from './ds-3';
import ds4 from './ds-4';
import ds5 from './ds-5';
import ds6 from './ds-6';
import ds7 from './ds-7';
import ds8a from './ds-8a';
import ds8b from './ds-8b';
import ds9 from './ds-9';
import ds10 from './ds-10';
import ds11 from './ds-11';
import ds12 from './ds-12';
import ds13 from './ds-13';
import hh1 from './hh-1';
import hh2 from './hh-2';
import hh3 from './hh-3';
import hh4 from './hh-4';
import hh5 from './hh-5';
import hh6 from './hh-6';
import hh7 from './hh-7';
import hh8 from './hh-8';
import hh9 from './hh-9';
import hh10 from './hh-10';
import hh11a from './hh-11a';
import hh11b from './hh-11b';
import th1 from './th-1';
import th2 from './th-2';
import th3 from './th-3';
import th4 from './th-4';
import th5 from './th-5';
import th6 from './th-6';
import th7 from './th-7';
import th8 from './th-8';
import so1 from './so-1';
import so2 from './so-2';
import so3 from './so-3';
import so4 from './so-4';
import so5 from './so-5';
import so6 from './so-6';
import so7 from './so-7';
import so8 from './so-8';
import so9 from './so-9';
import so10 from './so-10';
import so11 from './so-11';
import so12 from './so-12';
import so13 from './so-13';
import so14 from './so-14';
import so15 from './so-15';
import so16 from './so-16';
import so17 from './so-17';
import so18 from './so-18';
import so19a from './so-19a';
import so19b from './so-19b';
import so20 from './so-20';
import van1 from './van-1';
import van2 from './van-2';
import van3 from './van-3';
import van4 from './van-4';
import van5 from './van-5';
import van6 from './van-6';
import van7 from './van-7';
import van8 from './van-8';
import van9 from './van-9';
import van10 from './van-10';
import van11 from './van-11';
import van12 from './van-12';
import van13 from './van-13';
import van14 from './van-14';
import van15 from './van-15';
import van16 from './van-16';
import van17 from './van-17';
import tl1 from './tl-1';
import tl2 from './tl-2';

const READY_LESSONS = {
  'sh-1': sh1,
  'sh-2': sh2,
  'sh-3': sh3,
  'sh-4': sh4,
  'sh-5': sh5,
  'sh-6': sh6,
  'sh-7': sh7,
  'sh-8': sh8,
  'ds-1': ds1,
  'ds-2': ds2,
  'ds-3': ds3,
  'ds-4': ds4,
  'ds-5': ds5,
  'ds-6': ds6,
  'ds-7': ds7,
  'ds-9': ds9,
  'ds-10': ds10,
  'ds-11': ds11,
  'ds-12': ds12,
  'ds-13': ds13,
  'hh-1': hh1,
  'hh-2': hh2,
  'hh-3': hh3,
  'hh-4': hh4,
  'hh-5': hh5,
  'hh-6': hh6,
  'hh-7': hh7,
  'hh-8': hh8,
  'hh-9': hh9,
  'hh-10': hh10,
  'th-1': th1,
  'th-2': th2,
  'th-3': th3,
  'th-4': th4,
  'th-5': th5,
  'th-6': th6,
  'th-7': th7,
  'th-8': th8,
  'so-1': so1,
  'so-2': so2,
  'so-3': so3,
  'so-4': so4,
  'so-5': so5,
  'so-6': so6,
  'so-7': so7,
  'so-8': so8,
  'so-9': so9,
  'so-10': so10,
  'so-11': so11,
  'so-12': so12,
  'so-13': so13,
  'so-14': so14,
  'so-15': so15,
  'so-16': so16,
  'so-17': so17,
  'so-18': so18,
  'so-19a': so19a,
  'so-19b': so19b,
  'sh-9a': sh9a,
  'sh-9b': sh9b,
  'ds-8a': ds8a,
  'ds-8b': ds8b,
  'hh-11a': hh11a,
  'hh-11b': hh11b,
  'so-20': so20,
  'van-1': van1,
  'van-2': van2,
  'van-3': van3,
  'van-4': van4,
  'van-5': van5,
  'van-6': van6,
  'van-7': van7,
  'van-8': van8,
  'van-9': van9,
  'van-10': van10,
  'van-11': van11,
  'van-12': van12,
  'van-13': van13,
  'van-14': van14,
  'van-15': van15,
  'van-16': van16,
  'van-17': van17,
  'tl-1': tl1,
  'tl-2': tl2,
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
    const lesson = READY_LESSONS[id];
    const extraQuiz = QUICK_QUIZZES_CHUYEN[id] || QUICK_QUIZZES_VAN[id];
    if (!lesson.quickQuiz && extraQuiz) {
      return { ...lesson, quickQuiz: extraQuiz };
    }
    return lesson;
  }
  const meta = CURRICULUM.find((item) => item.id === id);
  if (!meta) return null;
  return createPlaceholderLesson(meta);
}

export default READY_LESSONS;
