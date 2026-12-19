import { useState, useEffect, useCallback, useMemo } from 'react';
import { CURRICULUM } from '../data/curriculum';
import {
  migrateMasteryValue,
  masteryToLegacyProgress,
} from '../utils/studyEngine';

export const STORAGE_KEY = 'vao10_hub_state';
export const COMPLETED_STORAGE_KEY = 'vao10_completed_lessons';
export const ERROR_LOG_STORAGE_KEY = 'vao10_error_log';
export const EXAM_TARGET_DATE_KEY = 'vao10_exam_target_date';
export const PINNED_FORMULAS_KEY = 'vao10_pinned_formulas';
export const REFLEX_STATS_KEY = 'vao10_reflex_stats';

const VALID_STATUSES = new Set(['not_started', 'in_progress', 'completed']);
const VALID_MASTERY = new Set(['unlearned', 'review', 'mastered']);
const VALID_TARGET_MODES = new Set(['so-hn', 'khtn-so']);
const VALID_LESSON_IDS = new Set(CURRICULUM.map((item) => item.id));
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export function getLocalDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function shiftDateString(dateStr, deltaDays) {
  const [year, month, day] = dateStr.split('-').map(Number);
  const d = new Date(year, month - 1, day);
  d.setDate(d.getDate() + deltaDays);
  return getLocalDateString(d);
}

function isPlainObject(val) {
  return Boolean(val) && typeof val === 'object' && !Array.isArray(val);
}

const DEFAULT_STATE = {
  progressMap: {},
  masteryMap: {},
  targetMode: 'khtn-so',
  notesMap: {},
  quizMap: {},
  mistakes: [],
  studyDates: [],
  completedDatesMap: {},
  lastLessonId: null,
  dailyGoal: 2,
};

export function sanitizeAndMigrateState(raw, legacyCompletedIds = null, legacyErrorLog = null) {
  if (!isPlainObject(raw)) {
    raw = {};
  }

  const progressMap = {};
  if (isPlainObject(raw.progressMap)) {
    for (const [lessonId, status] of Object.entries(raw.progressMap)) {
      if (typeof lessonId === 'string' && VALID_STATUSES.has(status)) {
        progressMap[lessonId] = status;
      }
    }
  }

  // Safely merge legacy vao10_completed_lessons if present
  if (Array.isArray(legacyCompletedIds)) {
    for (const id of legacyCompletedIds) {
      if (typeof id === 'string' && VALID_LESSON_IDS.has(id) && !progressMap[id]) {
        progressMap[id] = 'completed';
      }
    }
  }

  // Safely migrate masteryMap from legacy ('red'|'yellow'|'green') + progressMap -> ('unlearned'|'review'|'mastered')
  const masteryMap = {};
  const rawMasteryMap = isPlainObject(raw.masteryMap) ? raw.masteryMap : {};
  const allSeenIds = new Set([
    ...Object.keys(progressMap),
    ...Object.keys(rawMasteryMap),
  ]);
  for (const lessonId of allSeenIds) {
    if (typeof lessonId !== 'string') continue;
    const migrated = migrateMasteryValue(rawMasteryMap[lessonId], progressMap[lessonId]);
    if (migrated !== 'unlearned') {
      masteryMap[lessonId] = migrated;
    }
    // Keep progressMap synced when only masteryMap existed
    if (!progressMap[lessonId] && migrated !== 'unlearned') {
      progressMap[lessonId] = masteryToLegacyProgress(migrated);
    }
  }

  const targetMode = VALID_TARGET_MODES.has(raw.targetMode) ? raw.targetMode : 'khtn-so';

  const notesMap = {};
  if (isPlainObject(raw.notesMap)) {
    for (const [lessonId, note] of Object.entries(raw.notesMap)) {
      if (typeof lessonId === 'string' && typeof note === 'string') {
        notesMap[lessonId] = note;
      }
    }
  }

  const quizMap = {};
  if (isPlainObject(raw.quizMap)) {
    for (const [lessonId, qAns] of Object.entries(raw.quizMap)) {
      if (typeof lessonId === 'string' && isPlainObject(qAns)) {
        quizMap[lessonId] = qAns;
      }
    }
  }

  const sourceMistakes =
    Array.isArray(raw.mistakes) && raw.mistakes.length > 0
      ? raw.mistakes
      : Array.isArray(legacyErrorLog)
        ? legacyErrorLog
        : [];

  const mistakes = sourceMistakes
    .filter((item) => isPlainObject(item))
    .map((item, idx) => ({
      ...item,
      id:
        typeof item.id === 'string' || typeof item.id === 'number'
          ? String(item.id)
          : `mistake_${Date.now()}_${idx}`,
      date:
        typeof item.date === 'string' && item.date.trim()
          ? item.date
          : getLocalDateString(),
      problemName:
        typeof item.problemName === 'string'
          ? item.problemName
          : typeof item.title === 'string'
            ? item.title
            : 'Bài tập chưa đặt tên',
      errorType:
        typeof item.errorType === 'string'
          ? item.errorType
          : typeof item.type === 'string'
            ? item.type
            : 'Sai ĐKXĐ',
      lessonLearned:
        typeof item.lessonLearned === 'string'
          ? item.lessonLearned
          : typeof item.takeaway === 'string'
            ? item.takeaway
            : typeof item.note === 'string'
              ? item.note
              : '',
    }));

  const studyDatesSet = new Set();
  if (Array.isArray(raw.studyDates)) {
    for (const d of raw.studyDates) {
      if (typeof d === 'string' && DATE_REGEX.test(d)) {
        studyDatesSet.add(d);
      }
    }
  }

  const completedDatesMap = {};
  if (isPlainObject(raw.completedDatesMap)) {
    for (const [lessonId, d] of Object.entries(raw.completedDatesMap)) {
      if (
        typeof lessonId === 'string' &&
        typeof d === 'string' &&
        DATE_REGEX.test(d) &&
        (progressMap[lessonId] === 'completed' || masteryMap[lessonId] === 'mastered')
      ) {
        completedDatesMap[lessonId] = d;
        studyDatesSet.add(d);
      }
    }
  }

  const studyDates = Array.from(studyDatesSet).sort();

  const lastLessonId =
    typeof raw.lastLessonId === 'string' && VALID_LESSON_IDS.has(raw.lastLessonId)
      ? raw.lastLessonId
      : null;

  const parsedGoal = Number(raw.dailyGoal);
  const dailyGoal = Number.isFinite(parsedGoal)
    ? Math.min(5, Math.max(1, Math.round(parsedGoal)))
    : 2;

  return {
    progressMap,
    masteryMap,
    targetMode,
    notesMap,
    quizMap,
    mistakes,
    studyDates,
    completedDatesMap,
    lastLessonId,
    dailyGoal,
  };
}

function loadInitialState() {
  if (typeof window === 'undefined') {
    return { ...DEFAULT_STATE };
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    const savedCompleted = window.localStorage.getItem(COMPLETED_STORAGE_KEY);
    const savedErrors = window.localStorage.getItem(ERROR_LOG_STORAGE_KEY);

    const parsedMain = saved ? JSON.parse(saved) : {};
    const parsedCompleted = savedCompleted ? JSON.parse(savedCompleted) : null;
    const parsedErrors = savedErrors ? JSON.parse(savedErrors) : null;

    return sanitizeAndMigrateState(parsedMain, parsedCompleted, parsedErrors);
  } catch {
    return { ...DEFAULT_STATE };
  }
}

function loadExamTargetDate() {
  if (typeof window === 'undefined') return '';
  try {
    const saved = window.localStorage.getItem(EXAM_TARGET_DATE_KEY);
    if (saved && DATE_REGEX.test(saved)) return saved;
  } catch {
    // ignore
  }
  return '';
}

function loadPinnedFormulas() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(PINNED_FORMULAS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function calculateStreak(studyDates) {
  if (!Array.isArray(studyDates) || studyDates.length === 0) return 0;
  const dateSet = new Set(studyDates);
  const today = getLocalDateString();
  const yesterday = shiftDateString(today, -1);

  let cursor = null;
  if (dateSet.has(today)) {
    cursor = today;
  } else if (dateSet.has(yesterday)) {
    cursor = yesterday;
  } else {
    return 0;
  }

  let count = 0;
  while (dateSet.has(cursor)) {
    count += 1;
    cursor = shiftDateString(cursor, -1);
  }
  return count;
}

function validateBackupPayload(parsed) {
  if (!isPlainObject(parsed)) {
    throw new Error('File JSON không đúng định dạng đối tượng dữ liệu Vào 10 Toán.');
  }

  const recognizedKeys = [
    'progressMap',
    'masteryMap',
    'notesMap',
    'mistakes',
    'studyDates',
    'lastLessonId',
    'dailyGoal',
  ];
  const hasAnyKey = recognizedKeys.some((key) => key in parsed);
  if (!hasAnyKey) {
    throw new Error('File JSON không chứa dữ liệu tiến độ hợp lệ của Vào 10 Toán.');
  }

  return sanitizeAndMigrateState(parsed);
}

export function useProgress() {
  const [state, setState] = useState(loadInitialState);
  const [examTargetDate, setExamTargetDateState] = useState(loadExamTargetDate);
  const [pinnedFormulas, setPinnedFormulas] = useState(loadPinnedFormulas);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      const completedIds = Object.entries(state.progressMap)
        .filter(([, st]) => st === 'completed')
        .map(([id]) => id);
      window.localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(completedIds));
      window.localStorage.setItem(ERROR_LOG_STORAGE_KEY, JSON.stringify(state.mistakes));
    } catch {
      // Ignore quota / private-mode write errors gracefully
    }
  }, [state]);

  useEffect(() => {
    try {
      if (examTargetDate) {
        window.localStorage.setItem(EXAM_TARGET_DATE_KEY, examTargetDate);
      } else {
        window.localStorage.removeItem(EXAM_TARGET_DATE_KEY);
      }
    } catch {
      // ignore
    }
  }, [examTargetDate]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PINNED_FORMULAS_KEY, JSON.stringify(pinnedFormulas));
    } catch {
      // ignore
    }
  }, [pinnedFormulas]);

  const setExamTargetDate = useCallback((dateStr) => {
    if (!dateStr) {
      setExamTargetDateState('');
      return;
    }
    if (DATE_REGEX.test(dateStr)) {
      setExamTargetDateState(dateStr);
    }
  }, []);

  const togglePinFormula = useCallback((topicId, formula) => {
    if (!topicId || !formula) return;
    setPinnedFormulas((prev) => {
      const exists = prev.some((p) => p.topicId === topicId && p.formula === formula);
      if (exists) {
        return prev.filter((p) => !(p.topicId === topicId && p.formula === formula));
      }
      return [{ id: `${topicId}_${Date.now()}`, topicId, formula }, ...prev].slice(0, 40);
    });
  }, []);

  const setStatus = useCallback((lessonId, status) => {
    if (!lessonId || !VALID_STATUSES.has(status)) return;

    setState((prev) => {
      const today = getLocalDateString();
      const prevStatus = prev.progressMap[lessonId] || 'not_started';
      const nextProgressMap = {
        ...prev.progressMap,
        [lessonId]: status,
      };
      const nextMasteryMap = { ...prev.masteryMap };
      if (status === 'completed') nextMasteryMap[lessonId] = 'mastered';
      else if (status === 'in_progress' && !nextMasteryMap[lessonId]) nextMasteryMap[lessonId] = 'review';
      else if (status === 'not_started') delete nextMasteryMap[lessonId];

      const nextCompletedDatesMap = { ...prev.completedDatesMap };
      const nextStudyDatesSet = new Set(prev.studyDates);

      if (status === 'completed') {
        if (prevStatus !== 'completed' || !nextCompletedDatesMap[lessonId]) {
          nextCompletedDatesMap[lessonId] = today;
        }
        nextStudyDatesSet.add(today);
      } else {
        if (status === 'in_progress') {
          nextStudyDatesSet.add(today);
        }
        const wasCompletedToday = nextCompletedDatesMap[lessonId] === today;
        delete nextCompletedDatesMap[lessonId];
        if (wasCompletedToday && status === 'not_started') {
          const stillHasTodayCompletion = Object.values(nextCompletedDatesMap).some(
            (d) => d === today
          );
          if (!stillHasTodayCompletion) {
            nextStudyDatesSet.delete(today);
          }
        }
      }

      return {
        ...prev,
        progressMap: nextProgressMap,
        masteryMap: nextMasteryMap,
        completedDatesMap: nextCompletedDatesMap,
        studyDates: Array.from(nextStudyDatesSet).sort(),
        lastLessonId: VALID_LESSON_IDS.has(lessonId) ? lessonId : prev.lastLessonId,
      };
    });
  }, []);

  const setMastery = useCallback((lessonId, level) => {
    if (!lessonId) return;
    const normalized = migrateMasteryValue(level);
    if (!VALID_MASTERY.has(normalized)) return;

    const today = getLocalDateString();
    setState((prev) => {
      const nextMasteryMap = { ...prev.masteryMap };
      if (normalized === 'unlearned') {
        delete nextMasteryMap[lessonId];
      } else {
        nextMasteryMap[lessonId] = normalized;
      }

      const syncedProgress = masteryToLegacyProgress(normalized);
      const nextProgressMap = {
        ...prev.progressMap,
        [lessonId]: syncedProgress,
      };

      const nextCompletedDatesMap = { ...prev.completedDatesMap };
      const nextStudyDatesSet = new Set(prev.studyDates);

      if (normalized === 'mastered') {
        nextCompletedDatesMap[lessonId] = nextCompletedDatesMap[lessonId] || today;
        nextStudyDatesSet.add(today);
      } else if (normalized === 'review') {
        delete nextCompletedDatesMap[lessonId];
        nextStudyDatesSet.add(today);
      } else {
        delete nextCompletedDatesMap[lessonId];
      }

      return {
        ...prev,
        masteryMap: nextMasteryMap,
        progressMap: nextProgressMap,
        completedDatesMap: nextCompletedDatesMap,
        studyDates: Array.from(nextStudyDatesSet).sort(),
        lastLessonId: VALID_LESSON_IDS.has(lessonId) ? lessonId : prev.lastLessonId,
      };
    });
  }, []);

  const saveQuizAnswers = useCallback((lessonId, answers) => {
    if (!lessonId) return;
    const today = getLocalDateString();
    setState((prev) => ({
      ...prev,
      quizMap: {
        ...prev.quizMap,
        [lessonId]: isPlainObject(answers) ? answers : {},
      },
      studyDates: Array.from(new Set([...prev.studyDates, today])).sort(),
      lastLessonId: VALID_LESSON_IDS.has(lessonId) ? lessonId : prev.lastLessonId,
    }));
  }, []);

  const saveNote = useCallback((lessonId, text) => {
    if (!lessonId) return;
    const safeText = typeof text === 'string' ? text : String(text ?? '');

    setState((prev) => ({
      ...prev,
      notesMap: {
        ...prev.notesMap,
        [lessonId]: safeText,
      },
      lastLessonId: VALID_LESSON_IDS.has(lessonId) ? lessonId : prev.lastLessonId,
    }));
  }, []);

  const addMistake = useCallback((item) => {
    if (!item || typeof item !== 'object') return;

    const generatedId =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `m_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

    const newMistake = {
      ...item,
      id: item.id ? String(item.id) : generatedId,
      date:
        typeof item.date === 'string' && item.date.trim()
          ? item.date
          : getLocalDateString(),
      createdAt: item.createdAt || new Date().toISOString(),
      problemName:
        typeof item.problemName === 'string' && item.problemName.trim()
          ? item.problemName.trim()
          : typeof item.title === 'string' && item.title.trim()
            ? item.title.trim()
            : 'Bài tập chưa đặt tên',
      errorType:
        typeof item.errorType === 'string' && item.errorType.trim()
          ? item.errorType.trim()
          : typeof item.type === 'string' && item.type.trim()
            ? item.type.trim()
            : 'Sai ĐKXĐ',
      lessonLearned:
        typeof item.lessonLearned === 'string' && item.lessonLearned.trim()
          ? item.lessonLearned.trim()
          : typeof item.takeaway === 'string' && item.takeaway.trim()
            ? item.takeaway.trim()
            : typeof item.note === 'string'
              ? item.note.trim()
              : '',
    };

    setState((prev) => ({
      ...prev,
      mistakes: [newMistake, ...prev.mistakes],
    }));
  }, []);

  const deleteMistake = useCallback((id) => {
    const targetId = String(id);
    setState((prev) => ({
      ...prev,
      mistakes: prev.mistakes.filter((m) => String(m.id) !== targetId),
    }));
  }, []);

  const setLastLessonId = useCallback((lessonId) => {
    if (!lessonId || !VALID_LESSON_IDS.has(lessonId)) return;
    setState((prev) =>
      prev.lastLessonId === lessonId ? prev : { ...prev, lastLessonId: lessonId }
    );
  }, []);

  const setDailyGoal = useCallback((goal) => {
    const numeric = Number(goal);
    if (!Number.isFinite(numeric)) return;
    const clamped = Math.min(5, Math.max(1, Math.round(numeric)));
    setState((prev) => ({
      ...prev,
      dailyGoal: clamped,
    }));
  }, []);

  const setTargetMode = useCallback((mode) => {
    if (!VALID_TARGET_MODES.has(mode)) return;
    setState((prev) => ({
      ...prev,
      targetMode: mode,
    }));
  }, []);

  const exportData = useCallback(() => {
    const today = getLocalDateString();
    const payload = {
      app: 'Vào 10 Chuyên Toán Hub',
      version: 2,
      exportedAt: new Date().toISOString(),
      progressMap: state.progressMap,
      masteryMap: state.masteryMap,
      targetMode: state.targetMode,
      notesMap: state.notesMap,
      mistakes: state.mistakes,
      studyDates: state.studyDates,
      completedDatesMap: state.completedDatesMap,
      lastLessonId: state.lastLessonId,
      dailyGoal: state.dailyGoal,
      examTargetDate,
      pinnedFormulas,
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `vao10-hub-backup-${today}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [state, examTargetDate, pinnedFormulas]);

  const importData = useCallback(async (fileOrData) => {
    if (!fileOrData) {
      throw new Error('Vui lòng chọn một file JSON để nhập dữ liệu.');
    }

    let parsed;
    if (typeof fileOrData === 'string') {
      try {
        parsed = JSON.parse(fileOrData);
      } catch {
        throw new Error('Nội dung file không phải định dạng JSON hợp lệ.');
      }
    } else if (typeof Blob !== 'undefined' && fileOrData instanceof Blob) {
      const text = await fileOrData.text();
      try {
        parsed = JSON.parse(text);
      } catch {
        throw new Error('File đã chọn bị lỗi cú pháp JSON hoặc không đọc được.');
      }
    } else if (isPlainObject(fileOrData)) {
      parsed = fileOrData;
    } else {
      throw new Error('Định dạng đầu vào không được hỗ trợ.');
    }

    const nextState = validateBackupPayload(parsed);
    setState(nextState);
    if (typeof parsed.examTargetDate === 'string' && DATE_REGEX.test(parsed.examTargetDate)) {
      setExamTargetDateState(parsed.examTargetDate);
    }
    if (Array.isArray(parsed.pinnedFormulas)) {
      setPinnedFormulas(parsed.pinnedFormulas);
    }
    return nextState;
  }, []);

  const resetData = useCallback(() => {
    const fresh = { ...DEFAULT_STATE };
    setState(fresh);
    setPinnedFormulas([]);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
      window.localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify([]));
      window.localStorage.setItem(ERROR_LOG_STORAGE_KEY, JSON.stringify([]));
      window.localStorage.setItem(PINNED_FORMULAS_KEY, JSON.stringify([]));
    } catch {
      // Ignore storage error
    }
  }, []);

  const todayCount = useMemo(() => {
    const today = getLocalDateString();
    let count = 0;
    for (const [lessonId, completedDate] of Object.entries(state.completedDatesMap)) {
      if (completedDate === today && state.progressMap[lessonId] === 'completed') {
        count += 1;
      }
    }
    return count;
  }, [state.completedDatesMap, state.progressMap]);

  const streak = useMemo(() => calculateStreak(state.studyDates), [state.studyDates]);

  return {
    progressMap: state.progressMap,
    masteryMap: state.masteryMap,
    targetMode: state.targetMode,
    notesMap: state.notesMap,
    quizMap: state.quizMap,
    mistakes: state.mistakes,
    studyDates: state.studyDates,
    lastLessonId: state.lastLessonId,
    dailyGoal: state.dailyGoal,
    examTargetDate,
    pinnedFormulas,
    streak,
    todayCount,
    setStatus,
    setMastery,
    setTargetMode,
    saveNote,
    saveQuizAnswers,
    addMistake,
    deleteMistake,
    setLastLessonId,
    setDailyGoal,
    setExamTargetDate,
    togglePinFormula,
    exportData,
    importData,
    resetData,
  };
}

export default useProgress;
