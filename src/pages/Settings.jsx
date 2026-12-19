import { useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  HardDrive,
  ShieldAlert,
  Target,
  Trash2,
  Upload,
} from 'lucide-react';
import { getLocalDateString } from '../hooks/useProgress';
import { CURRICULUM } from '../data/curriculum';

const GOAL_OPTIONS = [
  { value: 1, label: '1 bài', desc: 'Nhẹ nhàng' },
  { value: 2, label: '2 bài', desc: 'Đều đặn' },
  { value: 3, label: '3 bài', desc: 'Tăng tốc' },
  { value: 4, label: '4 bài', desc: 'Cường độ cao' },
  { value: 5, label: '5 bài', desc: 'Nước rút' },
];

export function Settings({
  dailyGoal = 2,
  onChangeDailyGoal,
  progressMap = {},
  notesMap = {},
  mistakes = [],
  streak = 0,
  onExportData,
  onImportData,
  onResetData,
}) {
  const fileInputRef = useRef(null);
  const [feedback, setFeedback] = useState(null);
  const [isImporting, setIsImporting] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const completedCount = Object.values(progressMap).filter((s) => s === 'completed').length;
  const notesCount = Object.values(notesMap).filter((txt) => Boolean(txt && txt.trim())).length;

  const handleSelectGoal = (val) => {
    onChangeDailyGoal?.(val);
    setFeedback({
      type: 'success',
      message: `Đã cập nhật mục tiêu học tập thành ${val} bài/ngày.`,
    });
  };

  const handleExport = () => {
    try {
      onExportData?.();
      setFeedback({
        type: 'success',
        message: `Đã xuất bản sao lưu vao10-hub-backup-${getLocalDateString()}.json thành công.`,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err?.message || 'Không thể xuất file sao lưu.',
      });
    }
  };

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setIsImporting(true);
    try {
      await onImportData?.(file);
      setFeedback({
        type: 'success',
        message: `Khôi phục dữ liệu từ "${file.name}" thành công!`,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err?.message || 'File backup không hợp lệ.',
      });
    } finally {
      setIsImporting(false);
    }
  };

  const handleReset = () => {
    onResetData?.();
    setConfirmReset(false);
    setFeedback({
      type: 'success',
      message: 'Đã đặt lại toàn bộ tiến độ về trạng thái ban đầu.',
    });
  };

  return (
    <div className="space-y-6">
      {feedback && (
        <div
          role="status"
          className={`rounded-xl border px-4 py-3 flex items-start gap-2.5 text-sm font-semibold ${
            feedback.type === 'success'
              ? 'border-[var(--mastery-mastered-border)] bg-[var(--mastery-mastered-soft)] text-[var(--mastery-mastered)]'
              : 'border-[var(--danger-border)] bg-[var(--danger-soft)] text-[var(--danger)]'
          }`}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}

      {/* Daily Goal */}
      <section className="notebook-surface p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Target className="h-5 w-5 text-[var(--brand)]" />
            <h2 className="text-base font-bold text-[var(--text-primary)]">
              Mục tiêu học tập mỗi ngày
            </h2>
          </div>
          <span className="font-mono text-xs font-bold text-[var(--brand)]">
            {dailyGoal} bài/ngày
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {GOAL_OPTIONS.map((opt) => {
            const active = dailyGoal === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => handleSelectGoal(opt.value)}
                className={`rounded-xl border p-3 text-left transition-colors ${
                  active
                    ? 'border-[var(--brand)] bg-[var(--brand)] text-[var(--brand-on)]'
                    : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="font-mono text-base font-bold">{opt.label}</div>
                <div className={`text-[11px] mt-0.5 ${active ? 'opacity-80' : 'text-[var(--text-muted)]'}`}>
                  {opt.desc}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Backup & Restore */}
      <section className="notebook-surface p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2">
          <HardDrive className="h-5 w-5 text-[var(--brand)]" />
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            Sao lưu &amp; Khôi phục dữ liệu cục bộ
          </h2>
        </div>

        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
          Toàn bộ tiến độ 84 chuyên đề, mức độ làm chủ, ghi chú cá nhân và sổ tay lỗi sai được lưu trên trình duyệt dưới tiền tố khóa{' '}
          <code className="font-mono text-xs text-[var(--brand)]">vao10_*</code> và tự động giữ nguyên tiến độ cũ.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 tabular-nums">
          <div>
            <div className="text-[11px] text-[var(--text-muted)]">Thành thạo</div>
            <div className="font-mono text-lg font-bold text-[var(--text-primary)]">
              {completedCount}/{CURRICULUM.length}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-[var(--text-muted)]">Ghi chú</div>
            <div className="font-mono text-lg font-bold text-[var(--text-primary)]">
              {notesCount} bài
            </div>
          </div>
          <div>
            <div className="text-[11px] text-[var(--text-muted)]">Sổ tay lỗi</div>
            <div className="font-mono text-lg font-bold text-[var(--text-primary)]">
              {mistakes.length} mục
            </div>
          </div>
          <div>
            <div className="text-[11px] text-[var(--text-muted)]">Chuỗi ngày</div>
            <div className="font-mono text-lg font-bold text-[var(--khtn)]">
              {streak} ngày
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--brand)] hover:bg-[var(--brand-hover)] px-4 py-2.5 text-sm font-semibold text-[var(--brand-on)]"
          >
            <Download className="h-4 w-4" />
            <span>Xuất file Backup (.json)</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleFileChange}
            className="hidden"
          />

          <button
            type="button"
            disabled={isImporting}
            onClick={() => fileInputRef.current?.click()}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] disabled:opacity-60"
          >
            <Upload className="h-4 w-4 text-[var(--brand)]" />
            <span>{isImporting ? 'Đang khôi phục...' : 'Nhập file Backup (.json)'}</span>
          </button>
        </div>
      </section>

      {/* Danger Zone (inline confirmation — no window.confirm/alert!) */}
      <section className="rounded-2xl border border-[var(--danger-border)] bg-[var(--danger-soft)] p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-sm font-bold text-[var(--danger)] flex items-center gap-1.5">
              <ShieldAlert className="h-4 w-4" />
              <span>Đặt lại toàn bộ dữ liệu học tập</span>
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              Xóa toàn bộ tiến độ, ghi chú và sổ tay lỗi sai trên trình duyệt hiện tại.
            </p>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--danger)] px-4 py-2 text-xs font-semibold text-[var(--danger)] hover:bg-[var(--danger)] hover:text-white transition-colors shrink-0"
            >
              <Trash2 className="h-4 w-4" />
              <span>Xóa toàn bộ tiến độ</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleReset}
                className="rounded-lg bg-[var(--danger)] px-3.5 py-2 text-xs font-semibold text-white"
              >
                Xác nhận xóa
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)]"
              >
                Hủy
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Settings;
