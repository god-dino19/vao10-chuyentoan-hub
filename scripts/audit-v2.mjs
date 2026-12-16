import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

// Import curriculum and data files (avoid extensionless imports in lessons/index.js)
import { CURRICULUM } from '../src/data/curriculum.js';
import { GEOMETRY_PRESETS } from '../src/data/geometryPresets.js';
import { CHEAT_SHEET_TABS } from '../src/data/cheatSheets.js';
import { KHTN_EIGHT_LEMMAS } from '../src/data/mockExamsStrategy.js';
import { TOAN_SO_EXAMS } from '../src/data/mockExamsToanSo.js';
import { NGU_VAN_EXAMS } from '../src/data/mockExamsNguVan.js';
import { TOAN_KHTN_EXAMS } from '../src/data/mockExamsToanKHTN.js';
import { REFLEX_30S_ITEMS } from '../src/data/reflex30s.js';

const lessonsIndexSrc = fs.readFileSync(path.join(ROOT, 'src/data/lessons/index.js'), 'utf8');
const LESSONS_BY_ID = {};
const lessonFiles = fs
  .readdirSync(path.join(ROOT, 'src/data/lessons'))
  .filter((f) => f.endsWith('.js') && f !== 'index.js');

for (const file of lessonFiles) {
  const mod = await import(`../src/data/lessons/${file}`);
  const lesson = mod.default;
  if (lesson?.id) {
    LESSONS_BY_ID[lesson.id] = lesson;
  }
  const stem = file.replace(/\.js$/, '');
  if (!lessonsIndexSrc.includes(`./${stem}`)) {
    console.error(`[LESSONS_INDEX] File ${file} is not imported in src/data/lessons/index.js`);
    process.exit(1);
  }
}

const VALID_LAB_IDS = new Set([
  // MathVisualWidget
  'euclid-bezout',
  'modulo-clock',
  'quadratic-residues',
  'square-squeeze',
  'lte-vp',
  'amgm-rectangle',
  'reverse-amgm',
  'uct-tangent',
  // New 11 interactive labs
  'hh-6-menelaus-ceva',
  'hh-7-radical-axis',
  'hh-8-symmedian',
  'comb-chessboard',
  'comb-monovariant-game',
  'comb-convex-hull',
  'ord-cycle-wheel',
  'conjugate-balancer',
  'trig-elevation',
  'arc-sector-rotation',
  'van-2tier-builder',
  // Geometry presets
  ...GEOMETRY_PRESETS.map((p) => p.id),
]);

const errors = [];
const warnings = [];

function addError(scope, msg) {
  errors.push(`[${scope}] ${msg}`);
}

function addWarning(scope, msg) {
  warnings.push(`[${scope}] ${msg}`);
}

// 1. Check 84 lessons ID sync
const curriculumIds = CURRICULUM.map((c) => c.id);
const uniqueCurriculumIds = new Set(curriculumIds);
if (curriculumIds.length !== 84) {
  addError('CURRICULUM', `Expected 84 lessons, found ${curriculumIds.length}`);
}
if (uniqueCurriculumIds.size !== curriculumIds.length) {
  addError('CURRICULUM', `Duplicate IDs in CURRICULUM`);
}

for (const id of curriculumIds) {
  if (!LESSONS_BY_ID[id]) {
    addError('LESSONS_INDEX', `Missing lesson module for curriculum ID "${id}"`);
  }
}
for (const id of Object.keys(LESSONS_BY_ID)) {
  if (!uniqueCurriculumIds.has(id)) {
    addError('LESSONS_INDEX', `Orphan lesson ID "${id}" not in CURRICULUM`);
  }
}

// Helper to recursively inspect strings in any data object
function inspectStrings(obj, scope, pathStr = '') {
  if (typeof obj === 'string') {
    // Check control chars from bad JS escapes (\b, \f, \t)
    if (/[\x08\x0c\t]/.test(obj)) {
      addError(scope, `Control char (bad \\b/\\f/\\t escape) at ${pathStr}: ${JSON.stringify(obj.slice(0, 80))}`);
    }

    // Check unescaped single $ parity (remove $$ blocks and \$)
    const strippedDouble = obj.replace(/\\\$|\$\$/g, '');
    const singleDollars = (strippedDouble.match(/\$/g) || []).length;
    if (singleDollars % 2 !== 0) {
      addError(scope, `Unclosed $ math delimiter at ${pathStr}: ${obj.slice(0, 100)}`);
    }

    // Strip math expressions to inspect Vietnamese prose
    const prose = obj.replace(/\$\$[\s\S]*?\$\$|\$[^$]*\$/g, 'MATH');

    // Check draft leaks & forbidden subject
    if (/Gợi ý kiểm chứng/i.test(obj)) {
      addError(scope, `Draft leak "Gợi ý kiểm chứng" at ${pathStr}`);
    }
    if (/Gom khéo hơn/i.test(obj)) {
      addError(scope, `Draft leak "Gom khéo hơn" at ${pathStr}`);
    }
    if (/Tiếng Anh/i.test(obj)) {
      addError(scope, `Forbidden term "Tiếng Anh" at ${pathStr}`);
    }

    // Check footnote numbers stuck to Vietnamese words (2+ Vietnamese letters followed by 1-2 digits and punctuation/end)
    // Ignore known safe tokens like Casio fx580, fx880, V2, Level 1, Câu 1, Bước 1, Bước 2, etc.
    const fnMatches = prose.match(/[a-zàáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]{3,}[0-9]{1,2}(?=[.,;:!?)\s]|$)/gi);
    if (fnMatches) {
      const filtered = fnMatches.filter((m) => !/^(fx580|fx880|gdpt2018|covid19|v2|m1|m2|n1|n2|x1|x2)$/i.test(m));
      if (filtered.length > 0) {
        addError(scope, `Possible stuck footnote "${filtered.join(', ')}" at ${pathStr}: ${prose.slice(0, 110)}`);
      }
    }

    // Check dropped formula gaps: 2+ spaces between Vietnamese words or space before punctuation after Vietnamese word
    const gapMatch = prose.match(/[a-zàáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]{2,}[ \t]{2,}[a-zàáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]{2,}/i);
    if (gapMatch) {
      addError(scope, `Suspicious multi-space gap "${gapMatch[0]}" at ${pathStr}: ${prose.slice(0, 110)}`);
    }
    const punctGap = prose.match(/(tại|với|bằng|khi|có|nên|suy ra|là)[ \t]{2,}[.,;:!?)]/i);
    if (punctGap) {
      addError(scope, `Dropped formula before punctuation "${punctGap[0]}" at ${pathStr}`);
    }
  } else if (Array.isArray(obj)) {
    obj.forEach((item, idx) => inspectStrings(item, scope, `${pathStr}[${idx}]`));
  } else if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) {
      if (k === 'id' || k === 'geogebraCommands') continue;
      inspectStrings(v, scope, pathStr ? `${pathStr}.${k}` : k);
    }
  }
}

// 2. Check all 84 lessons completeness & labId validity
for (const meta of CURRICULUM) {
  const lesson = LESSONS_BY_ID[meta.id];
  if (!lesson) continue;
  const scope = `LESSON:${meta.id}`;
  const isMath = meta.part === 1 || meta.part === 3;
  const isStrategy = meta.part === 4;

  if (!lesson.summary30s || !lesson.summary30s.coreIdea) {
    addError(scope, 'Missing summary30s');
  }
  if (isMath && !lesson.warmupExample) {
    addError(scope, 'Missing warmupExample (required for Math lessons)');
  }
  if (!lesson.mistakeCompare || lesson.mistakeCompare.length === 0) {
    addError(scope, 'Missing mistakeCompare');
  }
  if (!lesson.quickQuiz || lesson.quickQuiz.length < 2) {
    addError(scope, `quickQuiz has ${lesson.quickQuiz?.length || 0} items (< 2)`);
  }
  if (!lesson.exercises || lesson.exercises.length < 2) {
    addError(scope, `exercises has ${lesson.exercises?.length || 0} items (< 2)`);
  } else {
    lesson.exercises.forEach((ex, i) => {
      if (!ex.hints || ex.hints.length < 2) {
        addError(scope, `Exercise #${i + 1} missing 2-tier hints`);
      }
      if (!ex.solution) {
        addError(scope, `Exercise #${i + 1} missing solution`);
      }
    });
  }

  // Check whyBox presence in examples (for Math/Van)
  if (!isStrategy && lesson.examples && lesson.examples.length > 0) {
    const hasWhyBox = lesson.examples.some(
      (ex) => Boolean(ex.whyBox) || (Array.isArray(ex.parts) && ex.parts.some((p) => Boolean(p.whyBox)))
    );
    if (!hasWhyBox) {
      addWarning(scope, 'No whyBox found in examples');
    }
  }

  // Check labId validity
  if (lesson.labId && !VALID_LAB_IDS.has(lesson.labId)) {
    addError(scope, `Invalid labId "${lesson.labId}"`);
  }

  inspectStrings(lesson, scope);
}

// 3. Check Cheat Sheets, 8 Lemmas, and 6 Mock Exams
inspectStrings(CHEAT_SHEET_TABS, 'CHEAT_SHEETS');
inspectStrings(KHTN_EIGHT_LEMMAS, 'EIGHT_LEMMAS');
inspectStrings(TOAN_SO_EXAMS, 'MOCK_TOAN_SO');
inspectStrings(NGU_VAN_EXAMS, 'MOCK_NGU_VAN');
inspectStrings(TOAN_KHTN_EXAMS, 'MOCK_TOAN_KHTN');
inspectStrings(REFLEX_30S_ITEMS, 'REFLEX_30S');

if (REFLEX_30S_ITEMS.length !== 20) {
  addError('REFLEX_30S', `Expected 20 items, found ${REFLEX_30S_ITEMS.length}`);
}

// Report
console.log('=== AUDIT V2.0 SUMMARY ===');
console.log(`Curriculum lessons: ${curriculumIds.length}`);
console.log(`Loaded lessons: ${Object.keys(LESSONS_BY_ID).length}`);
console.log(`Cheat sheet tables: ${CHEAT_SHEET_TABS.length}`);
console.log(`KHTN 8 lemmas: ${KHTN_EIGHT_LEMMAS.length}`);
console.log(`Mock exams: ${TOAN_SO_EXAMS.length + NGU_VAN_EXAMS.length + TOAN_KHTN_EXAMS.length}`);
console.log(`Errors: ${errors.length}`);
console.log(`Warnings: ${warnings.length}`);

if (warnings.length > 0) {
  console.log('\n--- WARNINGS ---');
  warnings.forEach((w) => console.log('⚠ ' + w));
}

if (errors.length > 0) {
  console.log('\n--- ERRORS ---');
  errors.forEach((e) => console.log('✖ ' + e));
  process.exit(1);
} else {
  console.log('\n✅ 100% PASS — 0 errors found!');
}
