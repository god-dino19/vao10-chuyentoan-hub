import test from 'node:test';
import assert from 'node:assert/strict';

import { CURRICULUM } from '../data/curriculum.js';
import READY_LESSONS, { getLessonById } from '../data/lessons/index.js';
import { TOPIC_GUIDES, TOPIC_GUIDE_IDS, getTopicGuide } from '../data/topicGuides/index.ts';
import { TOAN_SO_EXAMS } from '../data/mockExamsToanSo.js';
import { TOAN_KHTN_EXAMS } from '../data/mockExamsToanKHTN.js';
import { NGU_VAN_EXAMS } from '../data/mockExamsNguVan.js';
import { CHEAT_SHEET_TABS } from '../data/cheatSheets.js';
import {
  ACADEMIC_BRANCHES,
  LAB_CATALOG,
  LAB_PRESET_LOOKUP,
  MATH_MISTAKE_TAGS,
  formatLatexExpression,
  masteryToLegacyProgress,
  matchesTargetMode,
  migrateMasteryValue,
  normalizeVietnamese,
} from '../utils/studyEngine.ts';
import {
  RADICAL_EXPRESSIONS,
  analyzeBoardParity,
  analyzeModuloPowerCycle,
  analyzeParabolaLine,
  angleBetweenDeg,
  computeEuclidSteps,
  computeTwoTangentsMetrics,
  distributeDirichlet,
  evaluateInequalityForm,
  evaluateRadicalSquareTrap,
  factorizeWithSteps,
  polarPoint,
  solveDiophantineFactor,
} from '../utils/labMath.ts';

const BANNED_PHRASES = [
  'ta dễ thấy',
  'hiển nhiên',
  'biến đổi tương đương ta được',
  'chứng minh tương tự',
  'áp dụng bđt quen thuộc',
];

const PLACEHOLDER_REGEX = /\b(TODO|TBD|FIXME|lorem ipsum)\b/i;

function collectStrings(value: unknown, path: string, out: Array<{ path: string; text: string }>) {
  if (typeof value === 'string') {
    out.push({ path, text: value });
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, idx) => collectStrings(item, `${path}[${idx}]`, out));
    return;
  }
  if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      collectStrings(v, `${path}.${k}`, out);
    }
  }
}

test('Zero data loss: all 84 CURRICULUM topics, LESSONS, mock exams, and cheat sheets exist', () => {
  assert.equal(CURRICULUM.length, 84, `Expected 84 curriculum items, found ${CURRICULUM.length}`);
  assert.equal(TOPIC_GUIDE_IDS.length, 84, `Expected 84 topic guides, found ${TOPIC_GUIDE_IDS.length}`);

  const curriculumIds = new Set(CURRICULUM.map((c: { id: string }) => c.id));
  assert.equal(curriculumIds.size, 84, 'Curriculum IDs must be unique');

  for (const item of CURRICULUM as Array<{ id: string }>) {
    assert.ok(READY_LESSONS[item.id] && getLessonById(item.id), `Missing lesson module in READY_LESSONS for ${item.id}`);
    assert.ok(TOPIC_GUIDES[item.id], `Missing TopicGuide for ${item.id}`);
    assert.ok(getTopicGuide(item.id), `getTopicGuide failed for ${item.id}`);
  }

  // Verify ACADEMIC_BRANCHES partitions every single one of the 84 topics
  const matchedIds = new Set<string>();
  for (const item of CURRICULUM as Array<{ id: string; stage: number; group?: string; subject?: string }>) {
    const branch = ACADEMIC_BRANCHES.find((b) => b.match(item));
    assert.ok(branch, `Topic ${item.id} is not matched by any ACADEMIC_BRANCHES bucket`);
    matchedIds.add(item.id);
  }
  assert.equal(matchedIds.size, 84);

  // Verify mock exams & cheat sheets preserved
  assert.ok(TOAN_SO_EXAMS.length >= 2, 'TOAN_SO_EXAMS preserved');
  assert.ok(TOAN_KHTN_EXAMS.length >= 2, 'TOAN_KHTN_EXAMS preserved');
  assert.ok(NGU_VAN_EXAMS.length >= 2, 'NGU_VAN_EXAMS preserved');
  assert.ok(CHEAT_SHEET_TABS.length >= 4, 'CHEAT_SHEET_TABS preserved');
  assert.equal(LAB_CATALOG.length, 6, 'Exactly 6 interactive Math Labs');
  assert.equal(MATH_MISTAKE_TAGS.length, 6, 'Exactly 6 Math mistake tags');
});

test('All 84 TopicGuides pass strict quality, anti-boilerplate, LaTeX-escape, and Lab-link checks', () => {
  const seenIntuitions = new Set<string>();
  const seenProblems = new Set<string>();

  for (const id of TOPIC_GUIDE_IDS) {
    const guide = TOPIC_GUIDES[id];
    assert.equal(guide.topicId, id, `Mismatched topicId on ${id}`);
    assert.ok(guide.intuition15s.trim().length >= 40, `${id}: intuition15s too short`);
    assert.ok(guide.whyFormulaWorks.trim().length >= 40, `${id}: whyFormulaWorks too short`);
    assert.ok(guide.triggers.length >= 1, `${id}: needs at least 1 trigger`);
    assert.ok(guide.preconditions.length >= 1, `${id}: needs at least 1 precondition`);
    assert.ok(guide.falseTriggers.length >= 1, `${id}: needs at least 1 falseTrigger`);
    assert.ok(guide.keyLemmas.length >= 1, `${id}: needs at least 1 keyLemma`);
    assert.ok(guide.workedExample.steps.length >= 3, `${id}: workedExample needs >= 3 steps`);
    assert.ok(guide.rubricTraps.length >= 3, `${id}: rubricTraps needs >= 3 items`);
    assert.ok(guide.practiceHints.length >= 1, `${id}: practiceHints needs >= 1 item`);

    // Uniqueness checks (zero copy-paste templates across all 84 topics)
    const normIntuition = guide.intuition15s.trim();
    assert.ok(!seenIntuitions.has(normIntuition), `Duplicate intuition15s detected at ${id}`);
    seenIntuitions.add(normIntuition);

    const normProblem = guide.workedExample.problem.trim();
    assert.ok(!seenProblems.has(normProblem), `Duplicate workedExample.problem detected at ${id}`);
    seenProblems.add(normProblem);

    // Valid Lab deep-link
    if (guide.linkedLab) {
      const validPresets = LAB_PRESET_LOOKUP[guide.linkedLab.labId];
      assert.ok(validPresets, `${id}: invalid linkedLab.labId "${guide.linkedLab.labId}"`);
      assert.ok(
        validPresets.has(guide.linkedLab.presetId),
        `${id}: invalid linkedLab.presetId "${guide.linkedLab.presetId}" for lab "${guide.linkedLab.labId}"`
      );
    }

    // Scan every string in this guide for placeholders, banned step-skipping phrases, or raw control chars
    const allStrings: Array<{ path: string; text: string }> = [];
    collectStrings(guide, id, allStrings);
    for (const { path, text } of allStrings) {
      assert.ok(!PLACEHOLDER_REGEX.test(text), `Placeholder text found at ${path}`);
      const lower = text.toLowerCase();
      for (const banned of BANNED_PHRASES) {
        assert.ok(!lower.includes(banned), `Banned phrase "${banned}" found at ${path}`);
      }
      // Control chars \t, \b, \f, \r indicate accidental single-backslash LaTeX escape like \triangle, \frac, \beta, \right
      assert.ok(
        !/[\t\b\f\r]/.test(text),
        `Unescaped JS control character (likely missing double backslash in LaTeX) at ${path}: ${JSON.stringify(text.slice(0, 80))}`
      );
    }
  }
});

test('studyEngine pure helpers: Vietnamese search normalization, KaTeX wrapper, mastery migration, and track filtering', () => {
  assert.equal(normalizeVietnamese('Định lý Vi-ét & Tứ giác nội tiếp'), 'dinh ly vi et tu giac noi tiep');
  assert.equal(normalizeVietnamese('vi et'), normalizeVietnamese('Vi-ét'));
  assert.equal(normalizeVietnamese('am gm'), normalizeVietnamese('AM-GM'));
  assert.equal(normalizeVietnamese('ĐKXĐ Căn bậc hai'), 'dkxd can bac hai');

  assert.equal(formatLatexExpression('x^2 + 1', false), '$x^2 + 1$');
  assert.equal(formatLatexExpression('x^2 + 1', true), '$$\nx^2 + 1\n$$');
  assert.equal(formatLatexExpression('Đã có $x^2$', true), 'Đã có $x^2$');

  assert.equal(migrateMasteryValue(undefined, 'completed'), 'mastered');
  assert.equal(migrateMasteryValue(undefined, 'in_progress'), 'review');
  assert.equal(migrateMasteryValue(undefined, 'not_started'), 'unlearned');
  assert.equal(migrateMasteryValue('green'), 'mastered');
  assert.equal(migrateMasteryValue('red'), 'review');
  assert.equal(migrateMasteryValue('mastered'), 'mastered');
  assert.equal(migrateMasteryValue('review'), 'review');
  assert.equal(migrateMasteryValue(undefined), 'unlearned');

  assert.equal(masteryToLegacyProgress('mastered'), 'completed');
  assert.equal(masteryToLegacyProgress('review'), 'in_progress');
  assert.equal(masteryToLegacyProgress('unlearned'), 'not_started');

  assert.equal(matchesTargetMode('so_hn', 'so-hn'), true);
  assert.equal(matchesTargetMode('both', 'so-hn'), true);
  assert.equal(matchesTargetMode('khtn', 'so-hn'), false);
  assert.equal(matchesTargetMode('khtn', 'khtn-so'), true);
});

test('Lab 1 Engine (Parabola & Vi-ét): two intersections, tangent, negative Δ trap, and a = 0 guard', () => {
  // y = x^2 and y = x + 2 => x^2 - x - 2 = 0 => roots -1, 2; Δ = 9; S = 1, P = -2; △OAB = 0.5 * 2 * 3 = 3
  const two = analyzeParabolaLine(1, 1, 2);
  assert.equal(two.relation, 'two-intersections');
  assert.equal(two.delta, 9);
  assert.deepEqual(two.roots, [-1, 2]);
  assert.equal(two.formalS, 1);
  assert.equal(two.formalP, -2);
  assert.equal(two.triangleOAB, 3);

  // Tangent: y = x^2 and y = 2x - 1 => Δ = 0, x0 = 1
  const tan = analyzeParabolaLine(1, 2, -1);
  assert.equal(tan.relation, 'tangent');
  assert.equal(tan.delta, 0);
  assert.deepEqual(tan.roots, [1]);

  // Trap: y = x^2 and y = x - 2 => Δ = -7 < 0, no intersections, formal S/P still exist
  const trap = analyzeParabolaLine(1, 1, -2);
  assert.equal(trap.relation, 'no-intersection');
  assert.equal(trap.delta, -7);
  assert.equal(trap.roots.length, 0);
  assert.equal(trap.formalS, 1);

  // Degenerate a = 0
  const deg = analyzeParabolaLine(0, 2, 1);
  assert.equal(deg.isDegenerate, true);
  assert.equal(deg.relation, 'degenerate');
});

test('Lab 2 Engine (Circle Geometry): inscribed angle = ½ central angle & two-tangents power of a point', () => {
  const O = { x: 0, y: 0 };
  const A = polarPoint(0, 0, 100, 210);
  const B = polarPoint(0, 0, 100, 330);
  const M = polarPoint(0, 0, 100, 75);
  const central = angleBetweenDeg(A, O, B);
  const inscribed = angleBetweenDeg(A, M, B);
  assert.ok(Math.abs(central - 120) < 1e-6, `Expected central angle 120°, got ${central}`);
  assert.ok(Math.abs(inscribed - 60) < 1e-6, `Expected inscribed angle 60°, got ${inscribed}`);

  // Two tangents from M at distance 5 with R = 3 => tangent MA = 4, power = 16 = MC * MD
  const metrics = computeTwoTangentsMetrics(3, 5, 15);
  assert.ok(Math.abs(metrics.tangentLength - 4) < 1e-6);
  assert.ok(Math.abs(metrics.maSquared - 16) < 1e-6);
  assert.ok(Math.abs(metrics.powerProduct - 16) < 1e-5);
});

test('Lab 3 Engine (Inequality & Equality): AM-GM equality, negative trap, and drop-point split', () => {
  const eq = evaluateInequalityForm('amgm2', { a: 4, b: 4, c: 1, x: 1, y: 1 });
  assert.equal(eq.validDomain, true);
  assert.equal(eq.isEquality, true);
  assert.ok(Math.abs(eq.diff) < 1e-9);

  const neg = evaluateInequalityForm('amgm2', { a: -2, b: 4, c: 1, x: 1, y: 1 });
  assert.equal(neg.validDomain, false, 'AM-GM must flag negative input as invalid domain');
  assert.ok(Boolean(neg.domainWarning));

  const drop = evaluateInequalityForm('amgm-trap', { a: 2, b: 1, c: 1, x: 1, y: 1 }, true);
  assert.equal(drop.validDomain, true);
  assert.equal(drop.isEquality, true);
  assert.ok(Math.abs(drop.lhs - 2.5) < 1e-9);
  assert.ok(Math.abs(drop.rhs - 2.5) < 1e-9);
});

test('Lab 4 Engine (Number Theory): factorization, Euclid GCD, modulo clock 2^2026 mod 7 = 2, Diophantine', () => {
  const fac72 = factorizeWithSteps(72);
  assert.equal(fac72.divisorCount, 12); // (3+1)*(2+1) = 12
  assert.equal(fac72.factors.length, 2);

  const euc = computeEuclidSteps(252, 105);
  assert.equal(euc.gcd, 21);
  assert.ok(euc.steps.length >= 2);

  const mod7 = analyzeModuloPowerCycle(2, 7, 2026);
  assert.equal(mod7.cycleLength, 3);
  assert.equal(mod7.finalRemainder, 2); // 2026 = 3*675 + 1 => 2^1 mod 7 = 2

  // xy - 2x - 3y = 1 => (x - 3)(y - 2) = 7 => rhsK = 7 => 4 integer pairs
  const dio = solveDiophantineFactor('xy', -2, -3, 1);
  assert.equal(dio.rhsK, 7);
  assert.equal(dio.integerSolutions.length, 4);
  assert.ok(dio.naturalSolutions.length >= 1);
});

test('Lab 5 Engine (Radicals & ĐKXĐ): √((x-2)²) sign flip for x < 2 & ĐKXĐ hole detection', () => {
  const negSide = evaluateRadicalSquareTrap(2, -1);
  assert.equal(negSide.trueVal, 3);
  assert.equal(negSide.wrongVal, -3);
  assert.equal(negSide.isWrongTrapTriggered, true);

  const posSide = evaluateRadicalSquareTrap(2, 5);
  assert.equal(posSide.trueVal, 3);
  assert.equal(posSide.wrongVal, 3);
  assert.equal(posSide.isWrongTrapTriggered, false);

  assert.ok(RADICAL_EXPRESSIONS.length >= 4);
  const holeExpr = RADICAL_EXPRESSIONS.find((r) => r.holes.includes(1));
  assert.ok(holeExpr, 'Must include an expression with a ĐKXĐ hole at x = 1');
  assert.equal(holeExpr.evalOriginal(1), null, 'Original expression must be undefined at hole x = 1');
  assert.notEqual(holeExpr.evalOriginal(4), null);
});

test('Lab 6 Engine (Combinatorics): Dirichlet distribution & Checkerboard Domino parity', () => {
  const dir = distributeDirichlet(7, 3);
  assert.equal(dir.guaranteedMin, 3);
  assert.equal(dir.maxCount, 3);
  assert.equal(dir.counts.reduce((s, c) => s + c, 0), 7);

  // 8x8 missing two opposite corners (0,0) and (7,7) — both same color => impossible
  const board8 = analyzeBoardParity(8, new Set(['0,0', '7,7']), []);
  assert.equal(board8.totalAvailable, 62);
  assert.equal(board8.parityImpossible, true);
  assert.equal(Math.abs(board8.blackTotal - board8.whiteTotal), 2);

  // 5x5 missing center black cell (2,2) => 12 black, 12 white => parity possible
  const board5 = analyzeBoardParity(5, new Set(['2,2']), []);
  assert.equal(board5.blackTotal, 12);
  assert.equal(board5.whiteTotal, 12);
  assert.equal(board5.parityImpossible, false);
});
