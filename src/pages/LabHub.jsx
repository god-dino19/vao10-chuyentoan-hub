import React, { useEffect, useState } from 'react';
import {
  CircleDot,
  Compass,
  Grid2x2,
  Hash,
  Scale,
  Sigma,
  TrendingUp,
} from 'lucide-react';
import { LAB_CATALOG } from '../utils/studyEngine';
import ParabolaLab from '../components/mathLabs/ParabolaLab';
import CircleLab from '../components/mathLabs/CircleLab';
import InequalityLab from '../components/mathLabs/InequalityLab';
import NumberTheoryLab from '../components/mathLabs/NumberTheoryLab';
import RadicalsLab from '../components/mathLabs/RadicalsLab';
import CombinatoricsLab from '../components/mathLabs/CombinatoricsLab';

const LAB_ICONS = {
  parabola: TrendingUp,
  circle: CircleDot,
  inequality: Scale,
  'number-theory': Hash,
  radicals: Sigma,
  combinatorics: Grid2x2,
};

export default function LabHub({ initialLabId, initialPresetId, onNavigate }) {
  const [activeLabId, setActiveLabId] = useState(initialLabId || 'parabola');
  const [activePresetId, setActivePresetId] = useState(initialPresetId || undefined);

  useEffect(() => {
    if (initialLabId) {
      setActiveLabId(initialLabId);
      setActivePresetId(initialPresetId || undefined);
    }
  }, [initialLabId, initialPresetId]);

  const activeLab = LAB_CATALOG.find((l) => l.id === activeLabId) || LAB_CATALOG[0];

  const handleSelectLab = (id) => {
    setActiveLabId(id);
    setActivePresetId(undefined);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      {/* Header Banner */}
      <div className="studio-card-featured overflow-hidden">
        <div aria-hidden="true" className="h-1 w-full bg-[var(--volt)]" />
        <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h1 className="font-display text-2xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)]">
              Phòng Thí Nghiệm Toán <span className="highlighter-swipe">Trực Quan</span> (6 Lab Cốt Lõi)
            </h1>
            <p className="text-sm text-[var(--text-secondary)]">
              Chạm, kéo và thử sai ngay trên hình vẽ — hiểu bản chất trong 15 giây trước khi chép công thức.
            </p>
          </div>

          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('geometry-studio')}
              className="studio-chip inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl px-3.5 py-2 text-xs font-bold sm:self-center"
            >
              <Compass className="h-4 w-4 text-[var(--brand)]" />
              Mở Xưởng dựng hình tự do
            </button>
          )}
        </div>
      </div>

      {/* 6 Lab Switcher Cards */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
        {LAB_CATALOG.map((lab) => {
          const Icon = LAB_ICONS[lab.id] || Sigma;
          const isActive = lab.id === activeLabId;
          return (
            <button
              key={lab.id}
              type="button"
              onClick={() => handleSelectLab(lab.id)}
              className={`flex flex-col items-start gap-2 rounded-xl border-[1.5px] p-3 text-left transition-all ${
                isActive
                  ? 'border-[#111110] bg-[var(--volt)] text-[#111110] shadow-[0_3px_0_#111110] dark:border-[#C8F135] dark:shadow-[0_3px_0_#000000]'
                  : 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[var(--shadow-subtle)] hover:border-[var(--border-ink)] hover:-translate-y-0.5'
              }`}
            >
              <div className="flex w-full items-center justify-between">
                <Icon
                  className={`h-4 w-4 ${isActive ? 'text-[#111110]' : 'text-[var(--text-muted)]'}`}
                />
                <span
                  className={`rounded-sm px-1.5 py-0.5 font-mono text-[10px] font-bold leading-none ${
                    lab.track === 'khtn'
                      ? 'studio-khtn-stamp'
                      : isActive
                        ? 'bg-[#111110]/12 text-[#111110]'
                        : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                  }`}
                >
                  {lab.track === 'khtn' ? 'KHTN' : lab.track === 'so_hn' ? 'Sở HN' : 'Chung'}
                </span>
              </div>
              <span
                className={`text-xs font-extrabold leading-snug ${
                  isActive ? 'text-[#111110]' : 'text-[var(--text-primary)]'
                }`}
              >
                {lab.shortTitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Lab Container */}
      <section className="notebook-surface p-4 sm:p-5 space-y-4">
        <div className="border-b border-[var(--border)] pb-3">
          <h2 className="font-display text-lg font-extrabold tracking-[-0.025em] text-[var(--text-primary)]">
            {activeLab.title}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">{activeLab.tagline15s}</p>
        </div>

        {activeLabId === 'parabola' && <ParabolaLab initialPresetId={activePresetId} />}
        {activeLabId === 'circle' && <CircleLab initialPresetId={activePresetId} />}
        {activeLabId === 'inequality' && <InequalityLab initialPresetId={activePresetId} />}
        {activeLabId === 'number-theory' && <NumberTheoryLab initialPresetId={activePresetId} />}
        {activeLabId === 'radicals' && <RadicalsLab initialPresetId={activePresetId} />}
        {activeLabId === 'combinatorics' && <CombinatoricsLab initialPresetId={activePresetId} />}
      </section>
    </div>
  );
}
