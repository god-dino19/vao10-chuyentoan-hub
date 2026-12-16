import { useMemo, useState } from 'react';
import {
  BookOpen,
  Calculator,
  Compass,
  FlaskConical,
  Grid2x2,
  Layers,
  Shapes,
  Sparkles,
  Timer,
} from 'lucide-react';
import { CURRICULUM } from '../data/curriculum';
import { getLessonById } from '../data/lessons';
import { GEOMETRY_PRESETS } from '../data/geometryPresets';
import MathVisualWidget from '../components/MathVisualWidget';
import VisualDiagram from '../components/interactive/VisualDiagram';
import RhetoricMatrix from '../components/interactive/RhetoricMatrix';
import TemplateBuilder from '../components/interactive/TemplateBuilder';
import OutlineStepper from '../components/interactive/OutlineStepper';
import GeometryStudio from './GeometryStudio';
import LabTools from './LabTools';
import { INTERACTIVE_LAB_MAP, InteractiveLabRenderer } from '../components/labs';

const LAB_GROUPS = [
  { id: 'sh-bdt', label: 'Số học & BĐT (10)', Icon: Calculator },
  { id: 'hinh-hoc', label: 'Hình học phẳng (8)', Icon: Compass },
  { id: 'to-hop', label: 'Tổ hợp (3)', Icon: Grid2x2 },
  { id: 'toan-so', label: 'Toán Sở thực tế (13)', Icon: Shapes },
  { id: 'ngu-van', label: 'Công cụ Ngữ văn (4)', Icon: BookOpen },
  { id: 'luyen-tap', label: 'Bấm giờ & Tính điểm (2)', Icon: Timer },
];

const SH_BDT_LAB_IDS = ['sh-1', 'sh-2', 'sh-3', 'sh-4', 'sh-7', 'sh-9a', 'ds-3', 'ds-5', 'ds-8a', 'ds-9'];
const NEW_GEO_LABS = [
  { id: 'hh-6-menelaus-ceva', lessonId: 'hh-9', title: 'Menelaus & Ceva (Thẳng hàng – Đồng quy)' },
  { id: 'hh-7-radical-axis', lessonId: 'hh-10', title: 'Trục đẳng phương & Phương tích' },
  { id: 'hh-8-symmedian', lessonId: 'hh-11a', title: 'Đường đối trung & BĐT Ptolemy' },
];
const COMB_LABS = [
  { id: 'comb-chessboard', lessonId: 'th-2', title: 'Bàn cờ Bất biến & Phủ Domino' },
  { id: 'comb-monovariant-game', lessonId: 'th-7', title: 'Trò chơi Đối xứng & Bảng Đơn biến' },
  { id: 'comb-convex-hull', lessonId: 'th-8', title: 'Bao lồi & Tách điểm KHTN 2025' },
];
const TOAN_SO_DIAGRAM_IDS = [
  'so-1',
  'so-2',
  'so-5',
  'so-8',
  'so-9',
  'so-11',
  'so-12',
  'so-13',
  'so-14',
  'so-15',
  'so-16',
  'so-18',
  'so-19a',
];

export default function LabHub({
  mistakes = [],
  onAddMistake,
  onDeleteMistake,
  onOpenLesson,
  onOpenGeometryStudio,
}) {
  const [activeGroup, setActiveGroup] = useState('sh-bdt');
  const [selectedShBdtId, setSelectedShBdtId] = useState(SH_BDT_LAB_IDS[0]);
  const [selectedNewGeoId, setSelectedNewGeoId] = useState(NEW_GEO_LABS[0].id);
  const [selectedCombLabId, setSelectedCombLabId] = useState(COMB_LABS[0].id);
  const [selectedToanSoId, setSelectedToanSoId] = useState(TOAN_SO_DIAGRAM_IDS[0]);
  const [selectedVanTool, setSelectedVanTool] = useState('rhetoric');

  const shBdtLessons = useMemo(
    () =>
      SH_BDT_LAB_IDS.map((id) => ({
        meta: CURRICULUM.find((c) => c.id === id),
        lesson: getLessonById(id),
      })).filter((item) => item.lesson?.visual || (item.lesson?.labId && INTERACTIVE_LAB_MAP[item.lesson.labId])),
    []
  );

  const activeShBdt = useMemo(
    () => shBdtLessons.find((x) => x.lesson.id === selectedShBdtId) || shBdtLessons[0],
    [shBdtLessons, selectedShBdtId]
  );

  const toanSoLessons = useMemo(
    () =>
      TOAN_SO_DIAGRAM_IDS.map((id) => ({
        meta: CURRICULUM.find((c) => c.id === id),
        lesson: getLessonById(id),
      })).filter((item) => item.lesson?.visualDiagram || (item.lesson?.labId && INTERACTIVE_LAB_MAP[item.lesson.labId])),
    []
  );

  const activeToanSo = useMemo(
    () => toanSoLessons.find((x) => x.lesson.id === selectedToanSoId) || toanSoLessons[0],
    [toanSoLessons, selectedToanSoId]
  );

  const combinatoricsLessons = useMemo(
    () => CURRICULUM.filter((c) => c.subject === 'Tổ hợp'),
    []
  );

  const van5 = useMemo(() => getLessonById('van-5'), []);
  const van7 = useMemo(() => getLessonById('van-7'), []);
  const van8 = useMemo(() => getLessonById('van-8'), []);

  return (
    <div className="space-y-6 pb-14">
      {/* Header */}
      <section className="card-hub-elevated math-grid-bg p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#065F46] text-white flex items-center justify-center shadow-xs shrink-0">
              <FlaskConical className="w-5 h-5" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#065F46] dark:text-emerald-400">
                <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
                <span>Xưởng Lab &amp; Trực quan hóa V2.0 (40 Công cụ)</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                Phòng Thí Nghiệm Toán &amp; Ngữ Văn Tương Tác
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-3xl">
                Mở nhanh toàn bộ Lab kéo thả, sơ đồ trực quan, Xưởng Hình học phẳng, công cụ Ngữ văn và đồng hồ bấm giờ thi thử.
              </p>
            </div>
          </div>
        </div>

        {/* 6 Group Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200/80 dark:border-[#1E322C]">
          {LAB_GROUPS.map((g) => {
            const Icon = g.Icon;
            const active = activeGroup === g.id;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => setActiveGroup(g.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#065F46] text-white border-[#065F46] shadow-xs'
                    : 'bg-white dark:bg-[#0B1311] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-[#1E322C] hover:border-emerald-400'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{g.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 1. SỐ HỌC & BĐT */}
      {activeGroup === 'sh-bdt' && (
        <section className="space-y-4">
          <div className="card-hub p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                Chọn 1 trong {shBdtLessons.length} Lab trực quan Số học &amp; Bất đẳng thức
              </h2>
              {activeShBdt?.lesson && onOpenLesson && (
                <button
                  type="button"
                  onClick={() => onOpenLesson(activeShBdt.lesson.id)}
                  className="text-xs font-bold text-[#065F46] dark:text-emerald-300 hover:underline cursor-pointer"
                >
                  Mở bài học {activeShBdt.lesson.id} →
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {shBdtLessons.map(({ lesson }) => {
                const active = activeShBdt?.lesson.id === lesson.id;
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => setSelectedShBdtId(lesson.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 text-[#065F46] dark:text-emerald-300 border-[#065F46]'
                        : 'bg-slate-50 dark:bg-[#0B1311] text-slate-600 dark:text-slate-400 border-slate-200 dark:border-[#1E322C]'
                    }`}
                  >
                    <span className="font-mono mr-1">{lesson.id}</span>
                    {lesson.visual?.title || lesson.title}
                  </button>
                );
              })}
            </div>
          </div>

          {activeShBdt?.lesson?.visual ? (
            <MathVisualWidget visual={activeShBdt.lesson.visual} />
          ) : (
            activeShBdt?.lesson?.labId && <InteractiveLabRenderer labId={activeShBdt.lesson.labId} />
          )}
        </section>
      )}

      {/* 2. HÌNH HỌC PHẲNG */}
      {activeGroup === 'hinh-hoc' && (
        <section className="space-y-4">
          <div className="card-hub p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#065F46]" />
                <span>Xưởng Hình học Phẳng &amp; 5 Mô hình Kinh điển KHTN</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Kéo thả điểm động trực tiếp bên dưới hoặc mở chế độ toàn màn hình để vẽ &amp; xuất GeoGebra.
              </p>
            </div>
            {onOpenGeometryStudio && (
              <button
                type="button"
                onClick={() => onOpenGeometryStudio('hh-1')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white text-xs sm:text-sm font-bold cursor-pointer"
              >
                <Compass className="w-4 h-4" />
                <span>Mở Xưởng Hình học toàn màn hình →</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {GEOMETRY_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onOpenGeometryStudio?.(p.id)}
                className="card-hub p-3.5 text-left hover:border-[#065F46] transition-all cursor-pointer space-y-1"
              >
                <div className="font-mono text-[11px] font-bold text-[#065F46] dark:text-emerald-300">
                  {p.badge || p.id}
                </div>
                <div className="text-xs font-bold text-slate-900 dark:text-white line-clamp-2">
                  {p.shortTitle || p.title}
                </div>
              </button>
            ))}
          </div>

          <div className="card-hub p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                3 Lab Chuyên đề Hình học nâng cao (Menelaus/Ceva, Trục đẳng phương, Đối trung/Ptolemy)
              </h3>
              {onOpenLesson && (
                <button
                  type="button"
                  onClick={() => onOpenLesson(NEW_GEO_LABS.find((g) => g.id === selectedNewGeoId)?.lessonId || 'hh-9')}
                  className="text-xs font-bold text-[#065F46] dark:text-emerald-300 hover:underline cursor-pointer"
                >
                  Mở bài học {NEW_GEO_LABS.find((g) => g.id === selectedNewGeoId)?.lessonId} →
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {NEW_GEO_LABS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setSelectedNewGeoId(g.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                    selectedNewGeoId === g.id
                      ? 'bg-[#065F46] text-white border-[#065F46]'
                      : 'bg-slate-50 dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
                  }`}
                >
                  <span className="font-mono mr-1">{g.lessonId}</span>
                  {g.title}
                </button>
              ))}
            </div>
          </div>

          <InteractiveLabRenderer labId={selectedNewGeoId} />

          <GeometryStudio initialPresetId="hh-1" />
        </section>
      )}

      {/* 3. TỔ HỢP */}
      {activeGroup === 'to-hop' && (
        <section className="space-y-4">
          <div className="card-hub p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                3 Lab Tương tác Tổ hợp KHTN (Bàn cờ Bất biến, Đơn biến, Bao lồi)
              </h2>
              {onOpenLesson && (
                <button
                  type="button"
                  onClick={() => onOpenLesson(COMB_LABS.find((c) => c.id === selectedCombLabId)?.lessonId || 'th-2')}
                  className="text-xs font-bold text-[#065F46] dark:text-emerald-300 hover:underline cursor-pointer"
                >
                  Mở bài học {COMB_LABS.find((c) => c.id === selectedCombLabId)?.lessonId} →
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {COMB_LABS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCombLabId(c.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                    selectedCombLabId === c.id
                      ? 'bg-[#065F46] text-white border-[#065F46]'
                      : 'bg-slate-50 dark:bg-[#0B1311] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
                  }`}
                >
                  <span className="font-mono mr-1">{c.lessonId}</span>
                  {c.title}
                </button>
              ))}
            </div>
          </div>

          <InteractiveLabRenderer labId={selectedCombLabId} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {combinatoricsLessons.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenLesson?.(item.id)}
                className="card-hub p-4 text-left space-y-2 hover:border-[#065F46] transition-all cursor-pointer flex flex-col justify-between"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-[#065F46] dark:text-emerald-300">
                      {item.id}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500">{item.difficulty}</span>
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                    {item.title}
                  </div>
                </div>
                <div className="text-xs font-bold text-[#065F46] dark:text-emerald-300 pt-2 border-t border-slate-100 dark:border-[#1E322C]">
                  Mở bài học &amp; MindMap →
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* 4. TOÁN SỞ THỰC TẾ */}
      {activeGroup === 'toan-so' && (
        <section className="space-y-4">
          <div className="card-hub p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                Chọn Sơ đồ trực quan Toán Công lập Sở Hà Nội ({toanSoLessons.length} mô hình)
              </h2>
              {activeToanSo?.lesson && onOpenLesson && (
                <button
                  type="button"
                  onClick={() => onOpenLesson(activeToanSo.lesson.id)}
                  className="text-xs font-bold text-[#0284C7] dark:text-sky-300 hover:underline cursor-pointer"
                >
                  Mở bài học {activeToanSo.lesson.id} →
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {toanSoLessons.map(({ lesson }) => {
                const active = activeToanSo?.lesson.id === lesson.id;
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => setSelectedToanSoId(lesson.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-sky-50 dark:bg-sky-950/60 text-[#0284C7] dark:text-sky-300 border-[#0284C7]'
                        : 'bg-slate-50 dark:bg-[#0B1311] text-slate-600 dark:text-slate-400 border-slate-200 dark:border-[#1E322C]'
                    }`}
                  >
                    <span className="font-mono mr-1">{lesson.id}</span>
                    {lesson.visualDiagram?.title || lesson.title}
                  </button>
                );
              })}
            </div>
          </div>

          {activeToanSo?.lesson?.visualDiagram ? (
            <VisualDiagram
              key={`hub-vd-${activeToanSo.lesson.id}`}
              diagram={activeToanSo.lesson.visualDiagram}
            />
          ) : (
            activeToanSo?.lesson?.labId && <InteractiveLabRenderer labId={activeToanSo.lesson.labId} />
          )}
        </section>
      )}

      {/* 5. CÔNG CỤ NGỮ VĂN */}
      {activeGroup === 'ngu-van' && (
        <section className="space-y-4">
          <div className="card-hub p-4 sm:p-5 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedVanTool('rhetoric')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                selectedVanTool === 'rhetoric'
                  ? 'bg-[#BE123C] text-white border-[#BE123C]'
                  : 'bg-white dark:bg-[#0B1311] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
              }`}
            >
              Ma trận 14 Biện pháp tu từ (van-5)
            </button>
            <button
              type="button"
              onClick={() => setSelectedVanTool('template')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                selectedVanTool === 'template'
                  ? 'bg-[#BE123C] text-white border-[#BE123C]'
                  : 'bg-white dark:bg-[#0B1311] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
              }`}
            >
              Bộ khung Mở–Kết lắp ghép (van-7)
            </button>
            <button
              type="button"
              onClick={() => setSelectedVanTool('outline')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                selectedVanTool === 'outline'
                  ? 'bg-[#BE123C] text-white border-[#BE123C]'
                  : 'bg-white dark:bg-[#0B1311] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
              }`}
            >
              Dàn ý Bình 3 nhịp 200 chữ (van-8)
            </button>
            <button
              type="button"
              onClick={() => setSelectedVanTool('builder2tier')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                selectedVanTool === 'builder2tier'
                  ? 'bg-[#BE123C] text-white border-[#BE123C]'
                  : 'bg-white dark:bg-[#0B1311] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-[#1E322C]'
              }`}
            >
              Lắp ghép Câu Vận dụng 2 tầng (van-17)
            </button>
          </div>

          {selectedVanTool === 'rhetoric' && van5?.rhetoricMatrix && (
            <RhetoricMatrix data={van5.rhetoricMatrix} />
          )}
          {selectedVanTool === 'template' && van7?.templateBuilder && (
            <TemplateBuilder data={van7.templateBuilder} />
          )}
          {selectedVanTool === 'outline' && van8?.outlineStepper && (
            <OutlineStepper data={van8.outlineStepper} />
          )}
          {selectedVanTool === 'builder2tier' && <InteractiveLabRenderer labId="van-2tier-builder" />}
        </section>
      )}

      {/* 6. BẤM GIỜ & TÍNH ĐIỂM */}
      {activeGroup === 'luyen-tap' && (
        <LabTools
          mistakes={mistakes}
          onAddMistake={onAddMistake}
          onDeleteMistake={onDeleteMistake}
        />
      )}
    </div>
  );
}
