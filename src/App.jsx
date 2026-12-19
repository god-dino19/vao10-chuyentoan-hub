import { useState, useCallback, useEffect } from 'react';
import {
  BookOpenCheck,
  FileCheck2,
  Flame,
  FlaskConical,
  LayoutDashboard,
  Map,
  Moon,
  MoreHorizontal,
  Search,
  Sun,
} from 'lucide-react';
import { useProgress } from './hooks/useProgress';
import Dashboard from './pages/Dashboard';
import Roadmap from './pages/Roadmap';
import LabHub from './pages/LabHub';
import GeometryStudio from './pages/GeometryStudio';
import Settings from './pages/Settings';
import CheatSheetHub from './pages/CheatSheetHub';
import MockExamRoom from './pages/MockExamRoom';
import LessonView from './pages/LessonView';
import GlobalSearchModal from './components/GlobalSearchModal';

const THEME_STORAGE_KEY = 'vao10_theme';

const TOP_NAV_TABS = [
  { id: 'dashboard', label: 'Tổng quan', Icon: LayoutDashboard },
  { id: 'roadmap', label: 'Lộ trình', Icon: Map },
  { id: 'mock-exams', label: 'Luyện đề', Icon: FileCheck2 },
  { id: 'lab-hub', label: 'Lab', Icon: FlaskConical },
  { id: 'cheatsheets', label: 'Tra cứu', Icon: BookOpenCheck },
];

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage error
  }
  return 'light';
}

export default function App() {
  const {
    progressMap,
    masteryMap,
    targetMode,
    notesMap,
    quizMap,
    mistakes,
    studyDates,
    lastLessonId,
    dailyGoal,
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
  } = useProgress();

  const [theme, setTheme] = useState(getInitialTheme);
  const [activeTab, setActiveTab] = useState(() => {
    if (typeof window !== 'undefined' && window.location.pathname === '/geometry-studio') {
      return 'geometry-studio';
    }
    return 'dashboard';
  });
  const [activeLessonId, setActiveLessonId] = useState(null);
  const [roadmapStageFilter, setRoadmapStageFilter] = useState('all');
  const [roadmapBranchFilter, setRoadmapBranchFilter] = useState('all');
  const [roadmapSubjectFilter, setRoadmapSubjectFilter] = useState('all');
  const [roadmapPartFilter, setRoadmapPartFilter] = useState('all');
  const [studioPresetId, setStudioPresetId] = useState('hh-1');
  const [activeLabTarget, setActiveLabTarget] = useState({ labId: 'parabola', presetId: 'co-ban' });
  const [lookupSubtab, setLookupSubtab] = useState('formulas'); // 'formulas' | 'mistakes' | 'reflex45s' | 'settings'
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage error
    }
  }, [theme]);

  // Global Ctrl+K / Cmd+K Search shortcut
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onPopState = () => {
      if (window.location.pathname === '/geometry-studio') {
        setActiveTab('geometry-studio');
        setActiveLessonId(null);
      } else if (activeTab === 'geometry-studio') {
        setActiveTab('dashboard');
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [activeTab]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleSelectTab = useCallback((tabId, subtab = null) => {
    if (tabId === 'mistakes') {
      setActiveTab('cheatsheets');
      setLookupSubtab('mistakes');
    } else if (tabId === 'reflex45s') {
      setActiveTab('cheatsheets');
      setLookupSubtab('reflex45s');
    } else if (tabId === 'settings') {
      setActiveTab('cheatsheets');
      setLookupSubtab('settings');
    } else {
      setActiveTab(tabId);
      if (tabId === 'cheatsheets' && subtab) {
        setLookupSubtab(subtab);
      }
    }
    setActiveLessonId(null);
    if (tabId === 'roadmap') {
      setRoadmapStageFilter('all');
      setRoadmapBranchFilter('all');
      setRoadmapSubjectFilter('all');
      setRoadmapPartFilter('all');
    }
    if (typeof window !== 'undefined') {
      const targetPath = tabId === 'geometry-studio' ? '/geometry-studio' : '/';
      if (window.location.pathname !== targetPath) {
        window.history.pushState(null, '', targetPath);
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenLab = useCallback((labId = 'parabola', presetId = null) => {
    setActiveLabTarget({ labId, presetId });
    setActiveTab('lab-hub');
    setActiveLessonId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenGeometryStudio = useCallback((presetId = 'hh-1') => {
    if (presetId) setStudioPresetId(presetId);
    setActiveTab('geometry-studio');
    setActiveLessonId(null);
    if (typeof window !== 'undefined' && window.location.pathname !== '/geometry-studio') {
      window.history.pushState(null, '', '/geometry-studio');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenBranchRoadmap = useCallback((branchId) => {
    setRoadmapBranchFilter(branchId || 'all');
    setRoadmapStageFilter('all');
    if (branchId === 'so-dai-so' || branchId === 'so-hinh-toi-uu') {
      setRoadmapSubjectFilter('toan-so');
      setRoadmapPartFilter('all');
    } else if (branchId === 'khtn-so-hoc') {
      setRoadmapSubjectFilter('toan-khtn');
      setRoadmapPartFilter('khtn-sh');
    } else if (branchId === 'khtn-dai-so-bdt') {
      setRoadmapSubjectFilter('toan-khtn');
      setRoadmapPartFilter('all');
    } else if (branchId === 'khtn-hinh-to-hop') {
      setRoadmapSubjectFilter('toan-khtn');
      setRoadmapPartFilter('all');
    } else if (branchId === 'van-chien-thuat') {
      setRoadmapSubjectFilter('ngu-van');
      setRoadmapPartFilter('all');
    } else {
      setRoadmapSubjectFilter('all');
      setRoadmapPartFilter('all');
    }
    setActiveTab('roadmap');
    setActiveLessonId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenStudyPart = useCallback((subjectId = 'all', partId = 'all') => {
    setRoadmapBranchFilter('all');
    setRoadmapStageFilter('all');
    setRoadmapSubjectFilter(subjectId || 'all');
    setRoadmapPartFilter(partId || 'all');
    setActiveTab('roadmap');
    setActiveLessonId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenLesson = useCallback(
    (lessonId) => {
      if (!lessonId) return;
      setLastLessonId(lessonId);
      if (!progressMap[lessonId] || progressMap[lessonId] === 'not_started') {
        setStatus(lessonId, 'in_progress');
      }
      setActiveLessonId(lessonId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [progressMap, setLastLessonId, setStatus]
  );

  const handleBackFromLesson = useCallback(() => {
    setActiveLessonId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleLessonSaveNote = useCallback(
    (arg1, arg2) => {
      if (arg2 !== undefined) {
        saveNote(arg1, arg2);
      } else if (activeLessonId) {
        saveNote(activeLessonId, arg1);
      }
    },
    [activeLessonId, saveNote]
  );

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] font-sans flex flex-col">
      {/* Desktop & Mobile Single-Row Sticky Header (56px) */}
      <header className="sticky top-0 z-40 h-14 border-b-[1.5px] border-[var(--border-ink)] bg-[var(--bg-surface)]">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-2 sm:gap-3 px-3 sm:px-6">
          {/* Left: Tactile Monogram 10 + Vào 10 Toán */}
          <button
            type="button"
            onClick={() => handleSelectTab('dashboard')}
            className="flex items-center gap-2 sm:gap-2.5 whitespace-nowrap shrink-0 text-left group"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border-[1.5px] border-[#111110] bg-[#111110] font-mono text-sm font-extrabold text-[#C8F135] shadow-[0_2px_0_#C8F135] dark:border-[#C8F135] dark:bg-[#C8F135] dark:text-[#111110] dark:shadow-[0_2px_0_#000000] shrink-0 transition-transform group-hover:-translate-y-0.5">
              10
            </span>
            <span className="font-display text-[14px] sm:text-[15.5px] font-extrabold tracking-[-0.03em] text-[var(--text-primary)] whitespace-nowrap">
              Vào 10 Toán
            </span>
          </button>

          {/* Center: 5 Concise Single-Row Desktop Nav Tabs */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden lg:flex items-center gap-1.5 shrink-0"
          >
            {TOP_NAV_TABS.map((tab) => {
              const isCurrent = !activeLessonId && activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() =>
                    handleSelectTab(tab.id, tab.id === 'cheatsheets' ? 'formulas' : null)
                  }
                  className={`inline-flex h-9 items-center rounded-lg px-3.5 text-[13px] whitespace-nowrap shrink-0 transition-all ${
                    isCurrent
                      ? 'bg-[var(--volt)] text-[#111110] font-bold border-[1.5px] border-[#111110] shadow-[0_2px_0_#111110] dark:shadow-[0_2px_0_#000000]'
                      : 'font-semibold text-[var(--text-secondary)] border-[1.5px] border-transparent hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: Goal Switcher + Ctrl+K Search + Streak + Theme Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Segmented Goal Switcher */}
            <div
              role="group"
              aria-label="Chọn mục tiêu ôn thi"
              className="inline-flex items-center gap-0.5 rounded-lg border-[1.5px] border-[var(--border)] bg-[var(--bg-subtle)] p-1 shrink-0"
            >
              <button
                type="button"
                onClick={() => setTargetMode('so-hn')}
                className={`rounded-md px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-bold whitespace-nowrap transition-colors ${
                  targetMode === 'so-hn'
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-ink)] shadow-[0_1px_0_#111110] dark:shadow-none'
                    : 'border border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                Sở HN
              </button>
              <button
                type="button"
                onClick={() => setTargetMode('khtn-so')}
                className={`rounded-md px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-bold whitespace-nowrap transition-colors ${
                  targetMode === 'khtn-so'
                    ? 'bg-[var(--khtn-bg)] text-[var(--khtn-text)] border border-[var(--khtn-border)]'
                    : 'border border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                KHTN+Sở
              </button>
            </div>

            {/* Ctrl+K Search Button (icon-only on narrow mobile, full pill on sm+) */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Tìm kiếm nhanh (Ctrl+K)"
              className="inline-flex h-8 w-8 sm:w-auto items-center justify-center sm:justify-start gap-1.5 rounded-lg border-[1.5px] border-[var(--border)] bg-[var(--bg-surface)] sm:px-2.5 text-xs font-semibold text-[var(--text-secondary)] hover:border-[var(--border-ink)] hover:text-[var(--text-primary)] whitespace-nowrap shrink-0 transition-colors"
            >
              <Search className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden xl:inline">Tìm nhanh</span>
              <kbd className="hidden sm:inline rounded bg-[var(--bg-subtle)] px-1 py-0.5 font-mono text-[10px] font-bold text-[var(--text-primary)]">
                Ctrl+K
              </kbd>
            </button>

            {/* Streak pill (desktop/tablet) */}
            <div
              title={`Chuỗi ngày học liên tiếp: ${streak} ngày`}
              className="hidden sm:inline-flex h-8 items-center gap-1 rounded-lg border-[1.5px] border-[var(--border-ink)] bg-[var(--volt-soft)] px-2.5 text-xs font-bold text-[#111110] dark:border-[#4E6310] dark:bg-[#22290F] dark:text-[#C8F135] whitespace-nowrap shrink-0 tabular-nums"
            >
              <Flame className="h-3.5 w-3.5 shrink-0" />
              <span className="font-mono">{streak}</span>
              <span className="hidden md:inline font-sans font-semibold opacity-80">
                ngày
              </span>
            </div>

            {/* Dark/Light Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Chuyển sang chế độ Sáng' : 'Chuyển sang chế độ Tối'}
              aria-label="Chuyển đổi giao diện Sáng / Tối"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border-[1.5px] border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-ink)] hover:bg-[var(--volt-soft)] dark:hover:text-[#C8F135] shrink-0 transition-colors"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main
        className={`flex-1 w-full mx-auto pb-20 lg:pb-12 ${
          !activeLessonId && activeTab === 'geometry-studio'
            ? 'max-w-[1440px] px-3 sm:px-6 pt-4'
            : 'max-w-6xl px-4 sm:px-6 pt-6'
        }`}
      >
        {activeLessonId ? (
          <LessonView
            key={activeLessonId}
            lessonId={activeLessonId}
            onBack={handleBackFromLesson}
            onSelectLesson={handleOpenLesson}
            onOpenLab={handleOpenLab}
            onOpenGeometryStudio={handleOpenGeometryStudio}
            mastery={masteryMap[activeLessonId] || 'unlearned'}
            onChangeMastery={(level) => setMastery(activeLessonId, level)}
            note={notesMap[activeLessonId] || ''}
            onSaveNote={handleLessonSaveNote}
            savedQuiz={quizMap[activeLessonId]}
            onSaveQuiz={(ans) => saveQuizAnswers(activeLessonId, ans)}
            onAddMistake={addMistake}
            pinnedFormulas={pinnedFormulas}
            onTogglePinFormula={togglePinFormula}
          />
        ) : activeTab === 'dashboard' ? (
          <Dashboard
            masteryMap={masteryMap}
            targetMode={targetMode}
            mistakes={mistakes}
            studyDates={studyDates}
            streak={streak}
            todayCount={todayCount}
            dailyGoal={dailyGoal}
            lastLessonId={lastLessonId}
            examTargetDate={examTargetDate}
            onChangeExamTargetDate={setExamTargetDate}
            onOpenLesson={handleOpenLesson}
            onOpenBranch={handleOpenBranchRoadmap}
            onOpenStudyPart={handleOpenStudyPart}
            onNavigateTab={handleSelectTab}
            onOpenLab={handleOpenLab}
          />
        ) : activeTab === 'roadmap' ? (
          <Roadmap
            masteryMap={masteryMap}
            targetMode={targetMode}
            notesMap={notesMap}
            initialStage={roadmapStageFilter}
            initialBranch={roadmapBranchFilter}
            initialSubject={roadmapSubjectFilter}
            initialPart={roadmapPartFilter}
            onOpenLesson={handleOpenLesson}
          />
        ) : activeTab === 'lab-hub' || activeTab === 'lab' ? (
          <LabHub
            initialLabId={activeLabTarget.labId}
            initialPresetId={activeLabTarget.presetId}
            onOpenLesson={handleOpenLesson}
            onOpenGeometryStudio={handleOpenGeometryStudio}
          />
        ) : activeTab === 'mock-exams' ? (
          <MockExamRoom
            onOpenLesson={handleOpenLesson}
            onAddMistake={addMistake}
            onOpenMistakes={() => handleSelectTab('cheatsheets', 'mistakes')}
          />
        ) : activeTab === 'cheatsheets' ? (
          <CheatSheetHub
            initialSubtab={lookupSubtab}
            mistakes={mistakes}
            onAddMistake={addMistake}
            onDeleteMistake={deleteMistake}
            onOpenLesson={handleOpenLesson}
            settingsProps={{
              dailyGoal,
              onChangeDailyGoal: setDailyGoal,
              progressMap,
              notesMap,
              mistakes,
              streak,
              onExportData: exportData,
              onImportData: importData,
              onResetData: resetData,
            }}
          />
        ) : activeTab === 'geometry-studio' ? (
          <GeometryStudio key={studioPresetId} initialPresetId={studioPresetId} />
        ) : (
          <Settings
            dailyGoal={dailyGoal}
            onChangeDailyGoal={setDailyGoal}
            progressMap={progressMap}
            notesMap={notesMap}
            mistakes={mistakes}
            streak={streak}
            onExportData={exportData}
            onImportData={importData}
            onResetData={resetData}
          />
        )}
      </main>

      {/* Mobile Fixed 5-Item Bottom Navigation Dock (< 1024px) */}
      <nav
        aria-label="Điều hướng di động"
        className="lg:hidden fixed inset-x-0 bottom-0 z-40 border-t-[1.5px] border-[var(--border-ink)] bg-[var(--bg-surface)]"
      >
        <div className="mx-auto grid h-[60px] max-w-lg grid-cols-5 px-1.5 py-1.5 gap-1">
          {[
            { id: 'dashboard', label: 'Tổng quan', Icon: LayoutDashboard },
            { id: 'roadmap', label: 'Lộ trình', Icon: Map },
            { id: 'mock-exams', label: 'Luyện đề', Icon: FileCheck2 },
            { id: 'lab-hub', label: 'Lab', Icon: FlaskConical },
            { id: 'cheatsheets', label: 'Thêm', Icon: MoreHorizontal },
          ].map((item) => {
            const Icon = item.Icon;
            const isCurrent = !activeLessonId && activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectTab(item.id)}
                className={`flex flex-col items-center justify-center gap-0.5 rounded-lg text-[10.5px] transition-colors ${
                  isCurrent
                    ? 'bg-[var(--volt)] text-[#111110] font-bold border-[1.5px] border-[#111110] shadow-[0_2px_0_#111110] dark:shadow-[0_2px_0_#000000]'
                    : 'font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="whitespace-nowrap leading-none">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Global Ctrl+K Search Modal */}
      <GlobalSearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        mistakes={mistakes}
        onOpenLesson={handleOpenLesson}
        onOpenLab={handleOpenLab}
        onOpenMistakes={() => handleSelectTab('cheatsheets', 'mistakes')}
      />
    </div>
  );
}
