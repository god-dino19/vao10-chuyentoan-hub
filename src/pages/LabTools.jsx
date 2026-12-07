import { useEffect, useMemo, useState } from 'react';
import {
  AlertOctagon,
  BookMarked,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Filter,
  History,
  Pause,
  Play,
  PlusCircle,
  RotateCcw,
  ShieldAlert,
  Timer,
  Trash2,
} from 'lucide-react';
import MathMarkdown from '../components/MathMarkdown';
import QuickQuizPanel from '../components/QuickQuizPanel';

const EXAM_HISTORY_KEY = 'vao10_exam_history';

const TIMER_PRESETS = [
  {
    id: 'toan-v1',
    label: 'Toán V1 / Toán Sở',
    minutes: 120,
    milestones: [
      '0–15p: Đọc toàn đề, làm gọn Câu I (Rút gọn / Biểu thức) & Câu II (Giải toán).',
      '15–55p: Xử lý Câu III (HPT / Vi-et) & các ý đầu Câu IV (Hình học a, b).',
      '55–95p: Ý c Hình học & Câu thực tế / Thống kê – Xác suất.',
      '95–120p: Câu V (0.5đ BĐT/Cực trị) + Rà soát điều kiện xác định & đơn vị.',
    ],
  },
  {
    id: 'toan-v2',
    label: 'Toán V2 (Chuyên)',
    minutes: 150,
    milestones: [
      '0–25p: Câu 1 (Số học / Đại số cơ bản) — ăn trọn điểm nền tảng.',
      '25–75p: Câu 2 (Hệ PT / Đa thức / Số học nâng cao) & Câu 3a, 3b (Hình học).',
      '75–120p: Câu 3c (Hình học phân loại) hoặc Câu 4 (BĐT / Tổ hợp).',
      '120–150p: Kiểm tra dấu bằng BĐT, trường hợp biên, chia hết $p=2$.',
    ],
  },
  {
    id: 'van',
    label: 'Ngữ văn',
    minutes: 120,
    milestones: [
      '0–30p: Phần I Đọc hiểu (4.0đ) — trả lời ngắn gọn, trúng từ khóa, đủ 3 bước tu từ.',
      '30–65p: Đoạn NLVH 200 chữ (2.0đ) — đúng dung lượng, đủ luận điểm nghệ thuật.',
      '65–110p: Bài NLXH (4.0đ) — Mở bài ấn tượng, 2–3 luận điểm + dẫn chứng thực tế.',
      '110–120p: Đọc lại chính tả, liên kết câu và gạch chân ý chính.',
    ],
  },
  {
    id: 'anh',
    label: 'Tiếng Anh ĐK',
    minutes: 60,
    milestones: [
      '0–15p: Ngữ âm + Trắc nghiệm ngữ pháp, từ vựng cốt lõi.',
      '15–35p: Đọc điền từ & Đọc hiểu (gạch chân từ khóa trong đoạn văn).',
      '35–50p: Viết lại câu & Ghép câu (câu điều kiện, bị động, gián tiếp).',
      '50–60p: Tô lại phiếu trả lời, kiểm tra các câu dễ mất điểm liệt.',
    ],
  },
  {
    id: 'hard-problem',
    label: 'Tự nghĩ bài khó',
    minutes: 45,
    milestones: [
      '0–10p: Thử trường hợp nhỏ ($n=1,2,3$), vẽ hình chính xác, dự đoán kết quả.',
      '10–30p: Thử các công cụ quen thuộc (mod, kẹp chính phương, góc nội tiếp, Dirichlet).',
      '30–45p: Nếu bế tắc, ghi lại điểm tắc vào Sổ tay trước khi xem Gợi ý.',
    ],
  },
];

const SUBJECT_CATEGORIES = [
  'Số học (KHTN)',
  'Đại số & BĐT (KHTN)',
  'Hình học phẳng (KHTN)',
  'Tổ hợp (KHTN)',
  'Toán Sở HN',
  'Ngữ văn 2018',
  'Tiếng Anh ĐK',
];

function formatClock(totalSeconds) {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function loadExamHistory() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(EXAM_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function LabTools({ mistakes = [], onAddMistake, onDeleteMistake }) {
  const [activeTool, setActiveTool] = useState('timer');

  // --- 1. Exam Timer State ---
  const [selectedPresetId, setSelectedPresetId] = useState(TIMER_PRESETS[0].id);
  const [secondsLeft, setSecondsLeft] = useState(TIMER_PRESETS[0].minutes * 60);
  const [isRunning, setIsRunning] = useState(false);

  const currentPreset = useMemo(
    () => TIMER_PRESETS.find((p) => p.id === selectedPresetId) || TIMER_PRESETS[0],
    [selectedPresetId]
  );

  useEffect(() => {
    if (!isRunning) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [isRunning]);

  const handleSelectPreset = (preset) => {
    setIsRunning(false);
    setSelectedPresetId(preset.id);
    setSecondsLeft(preset.minutes * 60);
  };

  const handleResetTimer = () => {
    setIsRunning(false);
    setSecondsLeft(currentPreset.minutes * 60);
  };

  const totalPresetSeconds = currentPreset.minutes * 60;
  const elapsedPercent = Math.min(
    100,
    Math.round(((totalPresetSeconds - secondsLeft) / totalPresetSeconds) * 100)
  );

  // --- 2. Score Calculator State ---
  const [calcTab, setCalcTab] = useState('khtn');
  const [khtnScores, setKhtnScores] = useState({
    toan1: '7.5',
    toan2: '7.0',
    van: '6.5',
    anh: '6.0',
  });
  const [soScores, setSoScores] = useState({
    toan: '8.5',
    van: '8.0',
    anh: '8.5',
  });
  const [examHistory, setExamHistory] = useState(loadExamHistory);

  useEffect(() => {
    try {
      window.localStorage.setItem(EXAM_HISTORY_KEY, JSON.stringify(examHistory));
    } catch {
      // Ignore storage error
    }
  }, [examHistory]);

  const khtnResult = useMemo(() => {
    const t1 = parseFloat(khtnScores.toan1);
    const t2 = parseFloat(khtnScores.toan2);
    const v = parseFloat(khtnScores.van);
    const a = parseFloat(khtnScores.anh);
    const valid = [t1, t2, v, a].every((n) => Number.isFinite(n) && n >= 0 && n <= 10);
    if (!valid) return null;

    const total = Number((t1 + 2 * t2).toFixed(2));
    const failedSubjects = [];
    if (t1 < 4) failedSubjects.push(`Toán V1 (${t1})`);
    if (t2 < 4) failedSubjects.push(`Toán V2 (${t2})`);
    if (v < 4) failedSubjects.push(`Ngữ văn (${v})`);
    if (a < 4) failedSubjects.push(`Tiếng Anh (${a})`);

    let status = 'warning';
    let badge = 'Cần tăng tốc';
    let desc = 'Điểm tổng chưa vào vùng cạnh tranh KHTN (cần ≥ 19.25).';

    if (failedSubjects.length > 0) {
      status = 'danger';
      badge = 'LOẠI TRỰC TIẾP (Điểm liệt < 4.0)';
      desc = `Có môn dưới 4.0: ${failedSubjects.join(', ')}. Theo quy chế KHTN sẽ bị loại dù tổng điểm cao.`;
    } else if (total >= 21.0) {
      status = 'safe';
      badge = 'AN TOÀN (≥ 21.0 điểm)';
      desc = 'Vùng điểm an toàn vào lớp Chuyên Toán KHTN các năm gần đây.';
    } else if (total >= 19.25) {
      status = 'competitive';
      badge = 'CẠNH TRANH (19.25 – 20.99)';
      desc = 'Nằm trong vùng điểm chuẩn cạnh tranh; cần giữ chắc không sẩy chân môn điều kiện.';
    }

    return { total, t1, t2, v, a, status, badge, desc };
  }, [khtnScores]);

  const soResult = useMemo(() => {
    const t = parseFloat(soScores.toan);
    const v = parseFloat(soScores.van);
    const a = parseFloat(soScores.anh);
    const valid = [t, v, a].every((n) => Number.isFinite(n) && n >= 0 && n <= 10);
    if (!valid) return null;

    const total = Number((t + v + a).toFixed(2));
    const hasZero = t === 0 || v === 0 || a === 0;
    return { total, t, v, a, hasZero };
  }, [soScores]);

  const handleSaveExamHistory = () => {
    if (calcTab === 'khtn' && khtnResult) {
      const entry = {
        id: `${Date.now()}`,
        mode: 'KHTN',
        date: new Date().toLocaleDateString('vi-VN'),
        total: khtnResult.total,
        detail: `V1: ${khtnResult.t1} · V2: ${khtnResult.t2} · Văn: ${khtnResult.v} · Anh: ${khtnResult.a}`,
        status: khtnResult.badge,
      };
      setExamHistory((prev) => [entry, ...prev].slice(0, 20));
    } else if (calcTab === 'so' && soResult) {
      const entry = {
        id: `${Date.now()}`,
        mode: 'Sở HN',
        date: new Date().toLocaleDateString('vi-VN'),
        total: soResult.total,
        detail: `Toán: ${soResult.t} · Văn: ${soResult.v} · Anh: ${soResult.a}`,
        status: soResult.hasZero ? 'Có môn 0 điểm' : 'Hợp lệ (/30)',
      };
      setExamHistory((prev) => [entry, ...prev].slice(0, 20));
    }
  };

  const handleClearHistory = () => {
    setExamHistory([]);
  };

  // --- 3. Quick Mistake Log State ---
  const [mSubject, setMSubject] = useState(SUBJECT_CATEGORIES[0]);
  const [mCause, setMCause] = useState('');
  const [mKey, setMKey] = useState('');
  const [mFilter, setMFilter] = useState('ALL');

  const filteredMistakes = useMemo(() => {
    if (mFilter === 'ALL') return mistakes;
    return mistakes.filter((m) => (m.errorType || '') === mFilter);
  }, [mistakes, mFilter]);

  const handleAddQuickMistake = (e) => {
    e.preventDefault();
    if (!mCause.trim() || !mKey.trim()) return;
    onAddMistake?.({
      problemName: mCause.trim(),
      errorType: mSubject,
      takeaway: mKey.trim(),
    });
    setMCause('');
    setMKey('');
  };

  const TABS = [
    { id: 'timer', label: 'Đồng hồ phòng thi', Icon: Timer },
    { id: 'quick-quiz', label: 'Luyện đề Chấm nhanh', Icon: ClipboardCheck },
    { id: 'calculator', label: 'Tính điểm KHTN & Sở HN', Icon: Calculator },
    { id: 'mistakes', label: 'Sổ tay Lỗi sai & Chìa khóa', Icon: BookMarked },
  ];

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <section className="card-hub-elevated p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
              <Clock className="w-6 h-6 text-[#065F46] dark:text-emerald-400" />
              Phòng Luyện Thi Vào 10
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Giả lập thời gian làm bài chuẩn, tính điểm xét tuyển KHTN / Sở Hà Nội &amp; lưu chìa khóa mở bài.
            </p>
          </div>
        </div>

        {/* Tool Tabs */}
        <div className="flex flex-wrap gap-2 p-1.5 rounded-xl bg-slate-100 dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C]">
          {TABS.map((t) => {
            const Icon = t.Icon;
            const active = activeTool === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTool(t.id)}
                className={`flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#065F46] text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/80 dark:hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* TOOL 1: EXAM TIMER */}
      {activeTool === 'timer' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 card-hub p-6 space-y-6">
            <div className="flex flex-wrap gap-2">
              {TIMER_PRESETS.map((preset) => {
                const isSelected = preset.id === selectedPresetId;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPreset(preset)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {preset.label} ({preset.minutes}p)
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl bg-slate-900 text-white p-8 text-center space-y-4">
              <div className="text-xs font-bold uppercase tracking-widest text-blue-300">
                {currentPreset.label} · Thời lượng {currentPreset.minutes} phút
              </div>
              <div
                className={`font-mono text-5xl sm:text-6xl font-extrabold tracking-tight ${
                  secondsLeft <= 300 ? 'text-rose-400' : 'text-white'
                }`}
              >
                {formatClock(secondsLeft)}
              </div>

              {/* Progress bar */}
              <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-400 transition-all duration-500"
                  style={{ width: `${elapsedPercent}%` }}
                />
              </div>

              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsRunning((r) => !r)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-extrabold transition-colors cursor-pointer ${
                    isRunning
                      ? 'bg-amber-500 hover:bg-amber-600 text-slate-950'
                      : 'bg-emerald-500 hover:bg-emerald-600 text-slate-950'
                  }`}
                >
                  {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{isRunning ? 'Tạm dừng' : 'Bắt đầu tính giờ'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetTimer}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-bold transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset</span>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <h2 className="text-base font-extrabold text-slate-900">
              Gợi ý chia mốc thời gian ({currentPreset.label})
            </h2>
            <div className="space-y-2.5">
              {currentPreset.milestones.map((m, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-sm text-slate-700"
                >
                  <MathMarkdown content={m} inline />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TOOL 2: SCORE CALCULATOR */}
      {activeTool === 'calculator' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 card-hub p-6 space-y-5">
            <div className="flex gap-2 p-1 rounded-xl bg-slate-100 border border-slate-200">
              <button
                type="button"
                onClick={() => setCalcTab('khtn')}
                className={`flex-1 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  calcTab === 'khtn'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Chuyên Toán KHTN (/30)
              </button>
              <button
                type="button"
                onClick={() => setCalcTab('so')}
                className={`flex-1 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  calcTab === 'so'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Công lập Sở Hà Nội (/30)
              </button>
            </div>

            {calcTab === 'khtn' ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { key: 'toan1', label: 'Toán V1 (×1)' },
                    { key: 'toan2', label: 'Toán V2 (×2)' },
                    { key: 'van', label: 'Văn (ĐK ≥ 4)' },
                    { key: 'anh', label: 'Anh (ĐK ≥ 4)' },
                  ].map((field) => (
                    <label key={field.key} className="block space-y-1">
                      <span className="text-xs font-bold text-slate-700">{field.label}</span>
                      <input
                        type="number"
                        step="0.25"
                        min="0"
                        max="10"
                        value={khtnScores[field.key]}
                        onChange={(e) =>
                          setKhtnScores((prev) => ({ ...prev, [field.key]: e.target.value }))
                        }
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm font-bold text-slate-900 focus:outline-none focus:border-[#2563EB] focus:bg-white"
                      />
                    </label>
                  ))}
                </div>

                {khtnResult && (
                  <div
                    className={`rounded-2xl border-2 p-5 space-y-2 ${
                      khtnResult.status === 'danger'
                        ? 'bg-rose-50 border-rose-500 text-rose-900'
                        : khtnResult.status === 'safe'
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                          : khtnResult.status === 'competitive'
                            ? 'bg-amber-50 border-amber-500 text-amber-900'
                            : 'bg-slate-50 border-slate-300 text-slate-800'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-extrabold text-sm">
                        {khtnResult.status === 'danger' ? (
                          <ShieldAlert className="w-5 h-5 text-rose-600" />
                        ) : (
                          <CheckCircle2 className="w-5 h-5" />
                        )}
                        {khtnResult.badge}
                      </span>
                      <span className="font-mono text-2xl font-extrabold">
                        {khtnResult.total} / 30
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed">{khtnResult.desc}</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { key: 'toan', label: 'Toán (×1)' },
                    { key: 'van', label: 'Ngữ văn (×1)' },
                    { key: 'anh', label: 'Tiếng Anh (×1)' },
                  ].map((field) => (
                    <label key={field.key} className="block space-y-1">
                      <span className="text-xs font-bold text-slate-700">{field.label}</span>
                      <input
                        type="number"
                        step="0.25"
                        min="0"
                        max="10"
                        value={soScores[field.key]}
                        onChange={(e) =>
                          setSoScores((prev) => ({ ...prev, [field.key]: e.target.value }))
                        }
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm font-bold text-slate-900 focus:outline-none focus:border-[#2563EB] focus:bg-white"
                      />
                    </label>
                  ))}
                </div>

                {soResult && (
                  <div className="rounded-2xl border-2 border-blue-200 bg-blue-50/70 p-5 space-y-1.5 text-slate-900">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-sm">
                        Tổng điểm xét tuyển Sở Hà Nội (Hệ số 1)
                      </span>
                      <span className="font-mono text-2xl font-extrabold text-[#2563EB]">
                        {soResult.total} / 30
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">
                      Công thức GDPT 2018: Toán + Văn + Anh (không có môn nào bị điểm 0).
                    </p>
                  </div>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={handleSaveExamHistory}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Lưu kết quả vào Lịch sử thi thử</span>
            </button>
          </div>

          {/* Exam History */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-extrabold text-slate-900 text-base">
                <History className="w-4 h-4 text-[#2563EB]" />
                <span>Lịch sử thi thử ({examHistory.length})</span>
              </div>
              {examHistory.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearHistory}
                  className="text-xs font-bold text-rose-600 hover:underline cursor-pointer"
                >
                  Xóa lịch sử
                </button>
              )}
            </div>

            {examHistory.length === 0 ? (
              <p className="text-xs text-slate-500">
                Chưa có bản ghi thi thử nào. Nhập điểm bên trái và bấm Lưu kết quả.
              </p>
            ) : (
              <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
                {examHistory.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-extrabold px-2 py-0.5 rounded bg-slate-900 text-white">
                        {item.mode} · {item.date}
                      </span>
                      <span className="font-mono text-sm font-extrabold text-[#2563EB]">
                        {item.total}/30
                      </span>
                    </div>
                    <div className="text-xs text-slate-600 font-mono">{item.detail}</div>
                    <div className="text-[11px] font-bold text-slate-700">{item.status}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* TOOL 3: MISTAKE LOG & KEYS */}
      {activeTool === 'mistakes' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleAddQuickMistake}
            className="lg:col-span-5 card-hub p-6 space-y-4 h-fit"
          >
            <div className="flex items-center gap-2 font-extrabold text-slate-900 text-base">
              <AlertOctagon className="w-5 h-5 text-rose-500" />
              <span>Ghi Lỗi sai &amp; Chìa khóa mở bài</span>
            </div>

            <label className="block space-y-1">
              <span className="text-xs font-bold text-slate-700">Môn / Chuyên đề</span>
              <select
                value={mSubject}
                onChange={(e) => setMSubject(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-800"
              >
                {SUBJECT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-bold text-slate-700">Bài toán / Nguyên nhân mất điểm</span>
              <input
                type="text"
                value={mCause}
                onChange={(e) => setMCause(e.target.value)}
                placeholder="VD: Câu 1 KHTN 2023 — Quên xét p = 2 khi dùng Fermat nhỏ"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-800"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-bold text-slate-700">
                Chìa khóa mở bài (Hỗ trợ gõ $LaTeX$)
              </span>
              <textarea
                rows={3}
                value={mKey}
                onChange={(e) => setMKey(e.target.value)}
                placeholder="VD: Luôn thử $p = 2, p = 3$ trước; với $p > 3$ mới có $(p, 6) = 1$."
                className="w-full rounded-xl border border-slate-300 bg-slate-50 p-3 text-sm text-slate-800"
              />
            </label>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold transition-colors cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Lưu vào Sổ tay</span>
            </button>
          </form>

          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-extrabold text-slate-900">
                Danh sách đã lưu ({filteredMistakes.length})
              </h2>
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-slate-400" />
                <select
                  value={mFilter}
                  onChange={(e) => setMFilter(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700"
                >
                  <option value="ALL">Tất cả chuyên đề</option>
                  {SUBJECT_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {filteredMistakes.length === 0 ? (
              <p className="text-sm text-slate-500 py-6 text-center">
                Chưa có bản ghi nào trong bộ lọc hiện tại.
              </p>
            ) : (
              <div className="space-y-3">
                {filteredMistakes.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded bg-rose-100 text-rose-800">
                          {item.errorType}
                        </span>
                        <h3 className="text-sm font-bold text-slate-900">{item.problemName}</h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteMistake?.(item.id)}
                        className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
                        aria-label="Xóa"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="rounded-lg bg-white border border-slate-200 p-3 text-sm">
                      <MathMarkdown content={item.takeaway || item.lessonLearned || ''} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* TOOL 4: QUICK QUIZ */}
      {activeTool === 'quick-quiz' && <QuickQuizPanel />}
    </div>
  );
}

export default LabTools;
