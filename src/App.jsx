import { useState, useCallback, useEffect } from 'react';
import {
  LayoutDashboard,
  Map,
  BookMarked,
  BookOpenCheck,
  FlaskConical,
  FileCheck2,
  Compass,
  Settings as SettingsIcon,
  Flame,
  GraduationCap,
  Sun,
  Moon,
} from 'lucide-react';
import { useProgress } from './hooks/useProgress';
import Dashboard from './pages/Dashboard';
import Roadmap from './pages/Roadmap';
import MistakeLog from './pages/MistakeLog';
import LabHub from './pages/LabHub';
import GeometryStudio from './pages/GeometryStudio';
import Settings from './pages/Settings';
import CheatSheetHub from './pages/CheatSheetHub';
import MockExamRoom from './pages/MockExamRoom';
import LessonView from './pages/LessonView';

const THEME_STORAGE_KEY = 'vao10_theme';

const NAV_TABS = [
  { id: 'dashboard', label: 'Bảng điều khiển', Icon: LayoutDashboard },
  { id: 'roadmap', label: 'Lộ trình Bài học', Icon: Map },
  { id: 'lab-hub', label: 'Xưởng Lab & Trực quan', Icon: FlaskConical },
  { id: 'cheatsheets', label: 'Sổ tay Tra cứu', Icon: BookOpenCheck },
  { id: 'mock-exams', label: 'Phòng Luyện Đề', Icon: FileCheck2 },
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
  const [studioPresetId, setStudioPresetId] = useState('hh-1');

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
    return () => {};
  }, [theme]);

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

  const handleSelectTab = useCallback((tabId) => {
    setActiveTab(tabId);
    setActiveLessonId(null);
    if (tabId === 'roadmap') {
      setRoadmapStageFilter('all');
    }
    if (typeof window !== 'undefined') {
      const targetPath = tabId === 'geometry-studio' ? '/geometry-studio' : '/';
      if (window.location.pathname !== targetPath) {
        window.history.pushState(null, '', targetPath);
      }
    }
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

  const handleOpenPartRoadmap = useCallback((partId) => {
    setRoadmapStageFilter(partId);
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

  const handleLessonStatusChange = useCallback(
    (arg1, arg2) => {
      if (arg2 !== undefined) {
        setStatus(arg1, arg2);
      } else if (activeLessonId) {
        setStatus(activeLessonId, arg1);
      }
    },
    [activeLessonId, setStatus]
  );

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
    <div className="min-h-screen bg-[#F6F7F4] dark:bg-[#0B1311] text-slate-800 dark:text-slate-100 font-sans flex flex-col transition-colors duration-200">
      {/* Thanh Header cố định */}
      <header className="sticky top-0 z-40 bg-white/85 dark:bg-[#111C19]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-[#1E322C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-16 flex items-center justify-between gap-4">
            {/* Góc trái: Logo Vào 10 Chuyên Toán Hub */}
            <button
              type="button"
              onClick={() => handleSelectTab('dashboard')}
              className="flex items-center gap-3 text-left group cursor-pointer shrink-0"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#065F46] to-[#0F766E] text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div className="leading-tight">
                <div className="text-[15px] font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5">
                  <span>Vào 10 Chuyên Toán</span>
                  <span className="font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/70 text-[#065F46] dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800">
                    Hub
                  </span>
                </div>
                <div className="hidden sm:block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  KHTN &amp; Sở GD&amp;ĐT Hà Nội
                </div>
              </div>
            </button>

            {/* Ở giữa: Clean Academic Nav Tabs (Desktop) */}
            <nav
              aria-label="Điều hướng chính"
              className="hidden lg:flex items-center gap-1 min-w-0 overflow-x-auto"
            >
              {NAV_TABS.map((tab) => {
                const NavIcon = tab.Icon;
                const isCurrent = !activeLessonId && activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleSelectTab(tab.id)}
                    className={`relative inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-[13px] whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                      isCurrent
                        ? 'bg-emerald-50/90 dark:bg-emerald-950/60 text-[#065F46] dark:text-emerald-300 font-semibold ring-1 ring-inset ring-emerald-200/80 dark:ring-emerald-800/70'
                        : 'font-medium text-slate-600 dark:text-slate-400 hover:text-[#065F46] dark:hover:text-emerald-300 hover:bg-slate-100/80 dark:hover:bg-white/5'
                    }`}
                  >
                    <NavIcon className="w-4 h-4 shrink-0" />
                    <span>{tab.label}</span>
                    {tab.id === 'mistakes' && mistakes.length > 0 && (
                      <span
                        className={`font-mono text-[11px] px-1.5 py-0.2 rounded-full tabular-nums ${
                          isCurrent
                            ? 'bg-[#065F46] text-white dark:bg-emerald-500 dark:text-slate-950'
                            : 'bg-amber-100 dark:bg-amber-950/60 text-[#D97706] dark:text-amber-300'
                        }`}
                      >
                        {mistakes.length}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Góc phải: Sổ tay lỗi sai + Cài đặt + Theme Toggle + Streak */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleSelectTab('mistakes')}
                title="Sổ tay lỗi sai"
                aria-label="Mở Sổ tay lỗi sai"
                className={`relative w-9 h-9 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                  !activeLessonId && activeTab === 'mistakes'
                    ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 text-[#D97706]'
                    : 'border-slate-200/90 dark:border-[#1E322C] bg-white dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 hover:border-slate-300'
                }`}
              >
                <BookMarked className="w-4 h-4" />
                {mistakes.length > 0 && (
                  <span className="absolute -top-1 -right-1 font-mono text-[10px] font-bold px-1 rounded-full bg-rose-600 text-white leading-tight">
                    {mistakes.length}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleSelectTab('settings')}
                title="Cài đặt & Sao lưu"
                aria-label="Mở Cài đặt"
                className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                  !activeLessonId && activeTab === 'settings'
                    ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 text-[#065F46]'
                    : 'border-slate-200/90 dark:border-[#1E322C] bg-white dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 hover:border-slate-300'
                }`}
              >
                <SettingsIcon className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                title={theme === 'dark' ? 'Chuyển sang Chế độ Sáng' : 'Chuyển sang Chế độ Tối'}
                aria-label="Chuyển đổi giao diện Sáng / Tối"
                className="w-9 h-9 rounded-xl border border-slate-200/90 dark:border-[#1E322C] bg-white dark:bg-[#0B1311] text-slate-600 dark:text-amber-300 hover:border-slate-300 hover:bg-slate-50 dark:hover:border-emerald-700 flex items-center justify-center transition-colors cursor-pointer"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <div
                title={`Chuỗi ngày học liên tiếp: ${streak} ngày`}
                className="inline-flex items-center gap-1.5 rounded-full bg-amber-50/90 dark:bg-amber-950/40 border border-amber-200/90 dark:border-amber-800/70 px-3 py-1.5"
              >
                <Flame className="w-4 h-4 text-[#D97706] dark:text-amber-400 fill-amber-400/25" />
                <span className="font-mono tabular-nums text-xs sm:text-sm font-bold text-[#D97706] dark:text-amber-300">
                  {streak}
                </span>
                <span className="hidden sm:inline text-xs font-semibold text-amber-900/80 dark:text-amber-200/80">
                  ngày
                </span>
              </div>
            </div>
          </div>

          {/* Thanh Tab trên màn hình nhỏ & nửa màn hình (Mobile / Tablet) */}
          <nav
            aria-label="Điều hướng di động"
            className="lg:hidden flex items-center gap-1.5 overflow-x-auto pb-2.5 pt-0.5"
          >
            {NAV_TABS.map((tab) => {
              const NavIcon = tab.Icon;
              const isCurrent = !activeLessonId && activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectTab(tab.id)}
                  className={`flex-1 min-w-fit inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all cursor-pointer ${
                    isCurrent
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 text-[#065F46] dark:text-emerald-300 font-semibold ring-1 ring-inset ring-emerald-200 dark:ring-emerald-800'
                      : 'font-medium bg-slate-100/80 dark:bg-[#0B1311] text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <NavIcon className="w-3.5 h-3.5 shrink-0" />
                  <span className="whitespace-nowrap">{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Nội dung trang chính / LessonView */}
      <main
        className={`flex-1 w-full mx-auto ${
          !activeLessonId && activeTab === 'geometry-studio'
            ? 'max-w-[1600px] px-2 sm:px-4 pt-3'
            : 'max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8'
        }`}
      >
        {activeLessonId ? (
          <LessonView
            key={activeLessonId}
            lessonId={activeLessonId}
            onBack={handleBackFromLesson}
            onSelectLesson={handleOpenLesson}
            onOpenGeometryStudio={handleOpenGeometryStudio}
            status={progressMap[activeLessonId] || 'not_started'}
            onChangeStatus={handleLessonStatusChange}
            mastery={masteryMap[activeLessonId] || null}
            onChangeMastery={(level) => setMastery(activeLessonId, level)}
            note={notesMap[activeLessonId] || ''}
            onSaveNote={handleLessonSaveNote}
            savedQuiz={quizMap[activeLessonId]}
            onSaveQuiz={(ans) => saveQuizAnswers(activeLessonId, ans)}
            onAddMistake={addMistake}
          />
        ) : activeTab === 'dashboard' ? (
          <Dashboard
            progressMap={progressMap}
            masteryMap={masteryMap}
            targetMode={targetMode}
            onChangeTargetMode={setTargetMode}
            mistakes={mistakes}
            studyDates={studyDates}
            streak={streak}
            todayCount={todayCount}
            dailyGoal={dailyGoal}
            lastLessonId={lastLessonId}
            onOpenLesson={handleOpenLesson}
            onOpenPart={handleOpenPartRoadmap}
            onNavigateTab={handleSelectTab}
          />
        ) : activeTab === 'roadmap' ? (
          <Roadmap
            progressMap={progressMap}
            masteryMap={masteryMap}
            targetMode={targetMode}
            notesMap={notesMap}
            initialStage={roadmapStageFilter}
            onOpenLesson={handleOpenLesson}
          />
        ) : activeTab === 'cheatsheets' ? (
          <CheatSheetHub />
        ) : activeTab === 'mistakes' ? (
          <MistakeLog
            mistakes={mistakes}
            onAddMistake={addMistake}
            onDeleteMistake={deleteMistake}
          />
        ) : activeTab === 'lab-hub' || activeTab === 'lab' ? (
          <LabHub
            mistakes={mistakes}
            onAddMistake={addMistake}
            onDeleteMistake={deleteMistake}
            onOpenLesson={handleOpenLesson}
            onOpenGeometryStudio={handleOpenGeometryStudio}
          />
        ) : activeTab === 'mock-exams' ? (
          <MockExamRoom onOpenLesson={handleOpenLesson} />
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
    </div>
  );
}
