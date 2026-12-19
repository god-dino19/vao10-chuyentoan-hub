import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import katex from 'katex';

const ROOT = 'C:/vao10-chuyentoan-hub';

async function loadModule(relPath) {
  const full = path.join(ROOT, relPath);
  return import(pathToFileURL(full).href);
}

// Extract math segments from a markdown/text string
function extractMathFromText(str) {
  const results = [];
  if (typeof str !== 'string' || !str) return results;

  // Check unmatched $ (ignoring escaped \$)
  const cleanStr = str.replace(/\\\$/g, '');
  // Match $$...$$ first, then $...$
  const blockRegex = /\$\$([\s\S]*?)\$\$/g;
  let remaining = cleanStr;
  let m;
  while ((m = blockRegex.exec(cleanStr)) !== null) {
    results.push({ expr: m[1].trim(), display: true, raw: m[0] });
  }
  remaining = remaining.replace(blockRegex, ' ');

  const inlineRegex = /\$([^$\n]+?)\$/g;
  while ((m = inlineRegex.exec(remaining)) !== null) {
    results.push({ expr: m[1].trim(), display: false, raw: m[0] });
  }
  const afterInline = remaining.replace(inlineRegex, ' ');

  // Check for stray unmatched $
  const strayDollar = afterInline.includes('$');
  // Check \( ... \) or \[ ... \]
  const parenRegex = /\\\(([\s\S]*?)\\\)/g;
  while ((m = parenRegex.exec(cleanStr)) !== null) {
    results.push({ expr: m[1].trim(), display: false, raw: m[0] });
  }
  const bracketRegex = /\\\[([\s\S]*?)\\\]/g;
  while ((m = bracketRegex.exec(cleanStr)) !== null) {
    results.push({ expr: m[1].trim(), display: true, raw: m[0] });
  }

  return { expressions: results, strayDollar };
}

function testKatex(expr, displayMode) {
  try {
    katex.renderToString(expr, {
      throwOnError: true,
      strict: false,
      displayMode,
    });
    return null;
  } catch (err) {
    return err.message;
  }
}

function wordCount(s) {
  if (!s) return 0;
  return s.trim().split(/\s+/).filter(Boolean).length;
}

function getFirstSentence(raw) {
  if (!raw) return '';
  const text = raw.replace(/\s+/g, ' ').trim();
  let inMath = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '$' && text[i - 1] !== '\\') {
      inMath = !inMath;
      continue;
    }
    if (!inMath && (ch === '.' || ch === '!' || ch === '?')) {
      const prev = text[i - 1] || '';
      const next = text[i + 1] || '';
      if (ch === '.' && /\d/.test(prev) && /\d/.test(next)) continue;
      if (ch === '.' && (prev === '.' || next === '.')) continue;
      return text.slice(0, i + 1).trim();
    }
  }
  return text;
}

let totalExprs = 0;
const katexErrors = [];
const strayDollars = [];
const highSchoolFlags = [];
const spellingFlags = [];
const longIntuition = [];
const longFirstSentence = [];
const longWhyFormula = [];
const longStepWhy = [];
const sentenceFreq = new Map();

const HIGH_SCHOOL_PATTERNS = [
  { name: 'đạo hàm', re: /đạo hàm/i },
  { name: "L'Hôpital", re: /l'h[oô]pital/i },
  { name: 'tích phân / nguyên hàm', re: /tích phân|nguyên hàm/i },
  { name: 'tích vô hướng / vectơ', re: /tích vô hướng|vectơ|\bvector\b/i },
  { name: 'giới hạn \\lim', re: /\\lim\b/ },
  { name: 'tích phân \\int', re: /\\int\b/ },
  { name: 'số phức', re: /số phức/i },
  { name: 'logarit', re: /\bln\(|\\ln\b|\\log\b|logarit/i },
  { name: 'ma trận toán', re: /định thức|ma trận nghịch đảo/i },
];

function checkTextField(loc, text, isRawLatex = false) {
  if (typeof text !== 'string' || !text.trim()) return;

  // Spelling check
  if (/[Tt]ỷ\s+(?:lệ|số)/.test(text)) {
    spellingFlags.push({ loc, snippet: text.slice(0, 120) });
  }

  // High school check
  for (const pat of HIGH_SCHOOL_PATTERNS) {
    if (pat.re.test(text)) {
      highSchoolFlags.push({ loc, pattern: pat.name, snippet: text.slice(0, 160) });
    }
  }

  if (isRawLatex && !text.includes('$')) {
    // Match formatLatexExpression: only treat as raw KaTeX if it has LaTeX syntax
    if (/\\[a-zA-Z]+|[_^{}]/.test(text)) {
      totalExprs++;
      const err = testKatex(text.trim(), true);
      if (err) {
        katexErrors.push({ loc, expr: text.trim(), err });
      }
    }
    return;
  }

  const { expressions, strayDollar } = extractMathFromText(text);
  if (strayDollar) {
    strayDollars.push({ loc, snippet: text.slice(0, 160) });
  }
  for (const item of expressions) {
    totalExprs++;
    const err = testKatex(item.expr, item.display);
    if (err) {
      katexErrors.push({ loc, expr: item.expr, err });
    }
  }
}

function walkObject(prefix, obj) {
  if (typeof obj === 'string') {
    checkTextField(prefix, obj, false);
  } else if (Array.isArray(obj)) {
    obj.forEach((v, i) => walkObject(`${prefix}[${i}]`, v));
  } else if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) {
      const isRawLatex =
        k === 'identityProofTex' ||
        k === 'originalTex' ||
        k === 'correctTex' ||
        k === 'wrongTex';
      if (isRawLatex && typeof v === 'string') {
        checkTextField(`${prefix}.${k}`, v, true);
      } else {
        walkObject(`${prefix}.${k}`, v);
      }
    }
  }
}

// 1. Load CURRICULUM & TOPIC_GUIDES (load batch1..4 directly for Node ESM)
const { CURRICULUM } = await loadModule('src/data/curriculum.js');
const b1 = await loadModule('src/data/topicGuides/batch1.ts');
const b2 = await loadModule('src/data/topicGuides/batch2.ts');
const b3 = await loadModule('src/data/topicGuides/batch3.ts');
const b4 = await loadModule('src/data/topicGuides/batch4.ts');
const TOPIC_GUIDES = {
  ...Object.values(b1).find((v) => v && typeof v === 'object'),
  ...Object.values(b2).find((v) => v && typeof v === 'object'),
  ...Object.values(b3).find((v) => v && typeof v === 'object'),
  ...Object.values(b4).find((v) => v && typeof v === 'object'),
};

console.log(`CURRICULUM count: ${CURRICULUM.length}`);
console.log(`TOPIC_GUIDES count: ${Object.keys(TOPIC_GUIDES).length}`);

for (const [id, guide] of Object.entries(TOPIC_GUIDES)) {
  checkTextField(`topicGuides.${id}.intuition15s`, guide.intuition15s, false);
  checkTextField(`topicGuides.${id}.whyFormulaWorks`, guide.whyFormulaWorks, false);
  (guide.keyLemmas || []).forEach((l, i) =>
    checkTextField(`topicGuides.${id}.keyLemmas[${i}]`, l, true)
  );
  (guide.triggers || []).forEach((t, i) =>
    checkTextField(`topicGuides.${id}.triggers[${i}]`, t, false)
  );
  (guide.commonTraps || []).forEach((t, i) => {
    checkTextField(`topicGuides.${id}.commonTraps[${i}].wrong`, t.wrong, false);
    checkTextField(`topicGuides.${id}.commonTraps[${i}].whyWrong`, t.whyWrong, false);
    checkTextField(`topicGuides.${id}.commonTraps[${i}].fix`, t.fix, false);
  });
  if (guide.workedExample) {
    checkTextField(`topicGuides.${id}.workedExample.problem`, guide.workedExample.problem, false);
    (guide.workedExample.steps || []).forEach((st, i) => {
      checkTextField(`topicGuides.${id}.workedExample.steps[${i}].expr`, st.expr, true);
      checkTextField(`topicGuides.${id}.workedExample.steps[${i}].why`, st.why, false);
      const wc = wordCount(st.why);
      if (wc > 32) longStepWhy.push({ id, step: i, wc, text: st.why });
    });
    checkTextField(`topicGuides.${id}.workedExample.answer`, guide.workedExample.answer, false);
  }
  (guide.selfCheck || []).forEach((sc, i) => {
    checkTextField(`topicGuides.${id}.selfCheck[${i}].q`, sc.q, false);
    (sc.options || []).forEach((opt, j) =>
      checkTextField(`topicGuides.${id}.selfCheck[${i}].options[${j}]`, opt, false)
    );
    checkTextField(`topicGuides.${id}.selfCheck[${i}].explain`, sc.explain, false);
  });

  // Conciseness metrics
  const iwc = wordCount(guide.intuition15s);
  if (iwc > 75) longIntuition.push({ id, wc: iwc });
  const firstS = getFirstSentence(guide.intuition15s);
  const fwc = wordCount(firstS);
  if (fwc > 24) longFirstSentence.push({ id, wc: fwc, firstS });

  const wwc = wordCount(guide.whyFormulaWorks);
  if (wwc > 85) longWhyFormula.push({ id, wc: wwc });

  // Boilerplate detection across topics
  const textsToSplit = [guide.intuition15s, guide.whyFormulaWorks, ...(guide.workedExample?.steps || []).map((s) => s.why)];
  for (const txt of textsToSplit) {
    if (!txt) continue;
    const sents = txt.split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter((s) => s.length >= 25);
    const seenInTopic = new Set();
    for (const s of sents) {
      if (seenInTopic.has(s)) continue;
      seenInTopic.add(s);
      if (!sentenceFreq.has(s)) sentenceFreq.set(s, []);
      sentenceFreq.get(s).push(id);
    }
  }
}

// 2. Load all 84 lessons
const lessonsDir = path.join(ROOT, 'src/data/lessons');
const lessonFiles = fs.readdirSync(lessonsDir).filter((f) => f.endsWith('.js') && f !== 'index.js');
console.log(`Lesson files count: ${lessonFiles.length}`);
for (const file of lessonFiles) {
  const mod = await loadModule(`src/data/lessons/${file}`);
  walkObject(`lessons.${file.replace('.js', '')}`, mod.default || mod);
}

// 3. Load cheatSheets, mockExams, quickQuizzes, reflex30s, labMath
const dataModules = [
  'src/data/cheatSheets.js',
  'src/data/mockExamsToanSo.js',
  'src/data/mockExamsToanKHTN.js',
  'src/data/mockExamsNguVan.js',
  'src/data/mockExamsStrategy.js',
  'src/data/quickQuizzes.js',
  'src/data/quickQuizzesChuyen.js',
  'src/data/quickQuizzesVan.js',
  'src/data/reflex30s.js',
  'src/utils/labMath.ts',
];

for (const dm of dataModules) {
  const mod = await loadModule(dm);
  walkObject(dm, mod);
}

// Check Lab 3 (inequality) evaluateInequalityForm identityProofTex for all forms
const labMath = await loadModule('src/utils/labMath.ts');
for (const formId of ['amgm2', 'amgm-trap', 'bunyakovsky2', 'sq3', 'amgm3', 'schwarz-frac']) {
  const res = labMath.evaluateInequalityForm(formId, { a: 2, b: 2, c: 2, x: 2, y: 2 }, true);
  checkTextField(`labMath.inequality.${formId}.identityProofTex`, res.identityProofTex, true);
}

// Check raw carets in mathLabs JSX
const mathLabsDir = path.join(ROOT, 'src/components/mathLabs');
const labFiles = fs.readdirSync(mathLabsDir).filter((f) => f.endsWith('.jsx'));
const labCarets = [];
for (const lf of labFiles) {
  const content = fs.readFileSync(path.join(mathLabsDir, lf), 'utf8');
  const lines = content.split(/\r?\n/);
  lines.forEach((line, idx) => {
    // Look for raw ^ outside of LaTeX strings/regex
    if (/[0-9a-zA-Z)]\^[0-9a-zA-Z{]/.test(line) && !line.includes('MathMarkdown') && !line.includes('Tex')) {
      labCarets.push({ file: lf, line: idx + 1, text: line.trim() });
    }
  });
}

// Repeated sentences >= 3 topics
const repeatedSentences = Array.from(sentenceFreq.entries())
  .filter(([, ids]) => ids.length >= 3)
  .map(([sentence, ids]) => ({ count: ids.length, ids, sentence }));

console.log('\n================ AUDIT SUMMARY ================');
console.log(`Total KaTeX expressions parsed: ${totalExprs}`);
console.log(`KaTeX parse errors: ${katexErrors.length}`);
katexErrors.forEach((e) => console.log('  [KATEX ERR]', e.loc, '=>', e.err, '\n    EXPR:', e.expr));

console.log(`Stray unmatched $: ${strayDollars.length}`);
strayDollars.forEach((e) => console.log('  [STRAY $]', e.loc, '=>', e.snippet));

console.log(`High school (10-12) flags: ${highSchoolFlags.length}`);
highSchoolFlags.forEach((e) => console.log('  [HS FLAG]', e.loc, `(${e.pattern}) =>`, e.snippet));

console.log(`Remaining tỷ lệ/tỷ số flags: ${spellingFlags.length}`);
spellingFlags.forEach((e) => console.log('  [SPELL]', e.loc, '=>', e.snippet));

console.log(`Lab raw carets: ${labCarets.length}`);
labCarets.forEach((e) => console.log('  [LAB CARET]', `${e.file}:${e.line}`, '=>', e.text));

console.log(`Long intuition15s (>75 words): ${longIntuition.length}`, longIntuition);
console.log(`Long preview first sentence (>24 words): ${longFirstSentence.length}`);
longFirstSentence.forEach((e) => console.log('  [LONG 1ST]', e.id, `(${e.wc}w):`, e.firstS));

console.log(`Long whyFormulaWorks (>85 words): ${longWhyFormula.length}`, longWhyFormula);
console.log(`Long workedExample step.why (>32 words): ${longStepWhy.length}`);
longStepWhy.forEach((e) => console.log('  [LONG WHY]', `${e.id}[${e.step}]`, `(${e.wc}w):`, e.text));

console.log(`Repeated boilerplate sentences (>=3 topics): ${repeatedSentences.length}`);
repeatedSentences.forEach((e) => console.log('  [REPEAT]', `(${e.count}x: ${e.ids.join(',')})`, e.sentence));
