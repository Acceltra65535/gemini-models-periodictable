'use client';

import { useState } from 'react';
import {
  CATEGORY_META,
  CATEGORY_ORDER,
  type ChemicalElement,
} from '../data/elements';
import {
  ACCESS_META,
  DEFAULT_SELECTED_CELL,
  PERIODIC_CELLS,
  RELEASED_CELLS,
  type PeriodicCell,
} from '../data/gemini-models';

type FilterMode = 'all' | 'released';

const GROUP_NUMBERS: readonly number[] = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18,
];

function formatGroupLabel(element: ChemicalElement): string {
  return element.group === null ? 'f 区' : `第 ${element.group} 族`;
}

function renderInspectorDetail(cell: PeriodicCell) {
  switch (cell.kind) {
    case 'released': {
      const { model } = cell;
      const accessMeta = ACCESS_META[model.access];
      return (
        <div className="flex flex-1 flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-xs font-medium text-white">
              <span className={`h-2 w-2 rounded-full ${model.dotClass}`} />
              已发布 Gemini 模型
            </span>
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${accessMeta.badgeClass}`}
            >
              {accessMeta.labelZh}
            </span>
            <span className="text-xs text-slate-300">{model.availabilityLabel}</span>
          </div>

          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white">{model.modelName}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{model.summaryZh}</p>
          </div>

          <dl className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2">
              <dt className="text-[11px] font-medium text-slate-400">模型 ID</dt>
              <dd className="mt-0.5 font-mono text-xs text-slate-100">{model.modelId}</dd>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2">
              <dt className="text-[11px] font-medium text-slate-400">发布日期</dt>
              <dd className="mt-0.5 text-xs font-medium text-slate-100 tabular-nums">
                {model.releaseDate}
              </dd>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2">
              <dt className="text-[11px] font-medium text-slate-400">上下文窗口</dt>
              <dd className="mt-0.5 text-xs text-slate-100">{model.contextWindow}</dd>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2">
              <dt className="text-[11px] font-medium text-slate-400">定位角色</dt>
              <dd className="mt-0.5 text-xs text-slate-100">{model.roleLabel}</dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-400">推理档位</span>
            {model.thinkingLevels.map((level) => (
              <span
                key={level}
                className="rounded-md border border-slate-700/80 bg-slate-800/80 px-2 py-0.5 text-xs text-slate-200"
              >
                {level}
              </span>
            ))}
          </div>
        </div>
      );
    }
    case 'unreleased': {
      const { element } = cell;
      const categoryMeta = CATEGORY_META[element.category];
      return (
        <div className="flex flex-1 flex-col justify-center gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800/80 px-2.5 py-0.5 text-xs font-medium text-slate-300">
              <span className="h-2 w-2 rounded-full bg-slate-500" />
              暂未发布对应 Gemini 模型
            </span>
          </div>
          <p className="text-sm text-slate-300">
            该元素目前尚未对应公开发布的 Gemini 元素命名模型。
          </p>
          <dl className="flex flex-wrap gap-3 text-xs text-slate-400">
            <div className="rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-1.5">
              <dt className="inline text-slate-500">化学分类：</dt>
              <dd className={`inline font-medium ${categoryMeta.subtleTextClass}`}>
                {categoryMeta.labelZh}
              </dd>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-1.5">
              <dt className="inline text-slate-500">位置：</dt>
              <dd className="inline text-slate-200">
                第 {element.period} 周期 · {formatGroupLabel(element)}
              </dd>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-1.5">
              <dt className="inline text-slate-500">原子量：</dt>
              <dd className="inline font-mono text-slate-200 tabular-nums">
                {element.atomicMass}
              </dd>
            </div>
          </dl>
        </div>
      );
    }
    default: {
      const _exhaustive: never = cell;
      throw new Error(`Unhandled PeriodicCell kind: ${String(_exhaustive)}`);
    }
  }
}

export function PeriodicTable() {
  const [selectedCell, setSelectedCell] = useState<PeriodicCell>(DEFAULT_SELECTED_CELL);
  const [filterMode, setFilterMode] = useState<FilterMode>('all');

  const selectedElement = selectedCell.element;
  const selectedCategory = CATEGORY_META[selectedElement.category];
  const badgeSurfaceClass =
    selectedCell.kind === 'released'
      ? selectedCell.model.tileClass
      : 'border-slate-700/90 bg-slate-900/90 text-slate-100';

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="元素筛选"
          className="inline-flex rounded-xl border border-slate-800 bg-slate-900/90 p-1"
        >
          <button
            type="button"
            aria-pressed={filterMode === 'all'}
            onClick={() => setFilterMode('all')}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors tabular-nums ${
              filterMode === 'all'
                ? 'bg-slate-100 text-slate-950 shadow-sm'
                : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
            }`}
          >
            全部元素 118
          </button>
          <button
            type="button"
            aria-pressed={filterMode === 'released'}
            onClick={() => setFilterMode('released')}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors tabular-nums ${
              filterMode === 'released'
                ? 'bg-cyan-400 text-slate-950 shadow-sm'
                : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
            }`}
          >
            仅高亮已发布 6
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {RELEASED_CELLS.map((cell) => {
            const { element, model } = cell;
            const isSelected = selectedElement.number === element.number;
            return (
              <button
                key={element.number}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedCell(cell)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-all tabular-nums ${model.pillClass} ${
                  isSelected ? 'ring-2 ring-white ring-offset-1 ring-offset-slate-950' : ''
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${model.dotClass}`} />
                <span>
                  {element.number} {element.symbol} · {model.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <section
        aria-live="polite"
        className="flex flex-col gap-5 rounded-2xl border border-slate-800/90 bg-slate-900/75 p-4 backdrop-blur-sm sm:flex-row sm:items-stretch sm:p-5"
      >
        <div
          className={`flex w-full shrink-0 flex-col justify-between rounded-xl border p-4 sm:w-48 ${badgeSurfaceClass}`}
        >
          <div className="flex items-start justify-between gap-2">
            <span className="font-mono text-sm font-semibold tabular-nums">
              {selectedElement.number}
            </span>
            <span className="text-[11px] font-medium text-slate-300 tabular-nums">
              {selectedElement.atomicMass}
            </span>
          </div>
          <div className="my-2">
            <div className="text-4xl font-bold leading-none tracking-tight text-white">
              {selectedElement.symbol}
            </div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="text-lg font-semibold text-white">{selectedElement.nameZh}</span>
              <span className="text-xs text-slate-300">{selectedElement.nameEn}</span>
            </div>
          </div>
          <div className="space-y-1 text-[11px] text-slate-300">
            <div>
              第 {selectedElement.period} 周期 · {formatGroupLabel(selectedElement)}
            </div>
            <div className="flex items-center gap-1.5">
              <span className={`h-2 w-2 rounded-full ${selectedCategory.dotClass}`} />
              <span className={selectedCategory.subtleTextClass}>{selectedCategory.labelZh}</span>
            </div>
          </div>
        </div>

        {renderInspectorDetail(selectedCell)}
      </section>

      <div className="overflow-x-auto px-1.5 pb-3 pt-1.5 -mx-1.5">
        <div className="min-w-[1040px]">
          <div className="mb-1.5 grid grid-cols-[repeat(18,minmax(0,1fr))] gap-1.5 text-center text-[10px] font-medium text-slate-500 tabular-nums">
            {GROUP_NUMBERS.map((group) => (
              <div key={group}>{group}</div>
            ))}
          </div>

          <div className="grid grid-cols-[repeat(18,minmax(0,1fr))] gap-1.5">
            <div aria-hidden="true" className="h-3" style={{ gridRow: 8, gridColumn: '1 / -1' }} />

            <div
              className="flex min-h-[68px] flex-col items-center justify-center rounded-lg border border-dashed border-fuchsia-500/35 bg-slate-900/40 px-1 text-center"
              style={{ gridRow: 6, gridColumn: 3 }}
            >
              <span className="text-[10px] font-medium text-fuchsia-300 tabular-nums">57–71</span>
              <span className="mt-0.5 text-[10px] text-slate-400">镧系</span>
            </div>

            <div
              className="flex min-h-[68px] flex-col items-center justify-center rounded-lg border border-dashed border-pink-500/35 bg-slate-900/40 px-1 text-center"
              style={{ gridRow: 7, gridColumn: 3 }}
            >
              <span className="text-[10px] font-medium text-pink-300 tabular-nums">89–103</span>
              <span className="mt-0.5 text-[10px] text-slate-400">锕系</span>
            </div>

            <div
              className="flex items-center justify-end pr-3 text-xs font-medium text-fuchsia-300/90 tabular-nums"
              style={{ gridRow: 9, gridColumn: '1 / span 3' }}
            >
              57–71 镧系元素
            </div>

            <div
              className="flex items-center justify-end pr-3 text-xs font-medium text-pink-300/90 tabular-nums"
              style={{ gridRow: 10, gridColumn: '1 / span 3' }}
            >
              89–103 锕系元素
            </div>

            {PERIODIC_CELLS.map((cell) => {
              const { element } = cell;
              const isSelected = selectedElement.number === element.number;
              const categoryMeta = CATEGORY_META[element.category];
              const selectedRingClass = isSelected
                ? 'z-10 ring-2 ring-white ring-offset-1 ring-offset-slate-950'
                : '';

              if (cell.kind === 'released') {
                return (
                  <button
                    key={element.number}
                    type="button"
                    aria-pressed={isSelected}
                    aria-label={`${element.number} ${element.symbol} ${element.nameZh} ${cell.model.modelName}`}
                    onClick={() => setSelectedCell(cell)}
                    style={{ gridRow: element.gridRow, gridColumn: element.gridCol }}
                    className={`relative flex min-h-[68px] min-w-0 cursor-pointer flex-col justify-between rounded-lg border p-1.5 text-left transition-all focus-visible:outline-none ${cell.model.tileClass} ${selectedRingClass}`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10px] font-semibold leading-none text-white/90 tabular-nums">
                        {element.number}
                      </span>
                      <span className={`h-2 w-2 shrink-0 rounded-full ${cell.model.dotClass}`} />
                    </div>
                    <div className="flex items-baseline justify-between gap-1">
                      <span className="text-base font-bold leading-none text-white">
                        {element.symbol}
                      </span>
                      <span className="text-[10px] leading-none text-white/85">
                        {element.nameZh}
                      </span>
                    </div>
                    <span className="truncate text-[9px] font-semibold leading-none text-white/95">
                      {cell.model.shortLabel}
                    </span>
                  </button>
                );
              }

              const dimmedClass =
                filterMode === 'released' ? 'opacity-20 hover:opacity-55' : 'opacity-100';

              return (
                <button
                  key={element.number}
                  type="button"
                  aria-pressed={isSelected}
                  aria-label={`${element.number} ${element.symbol} ${element.nameZh} ${categoryMeta.labelZh}`}
                  onClick={() => setSelectedCell(cell)}
                  style={{ gridRow: element.gridRow, gridColumn: element.gridCol }}
                  className={`relative flex min-h-[68px] min-w-0 cursor-pointer flex-col justify-between rounded-lg border border-slate-800/90 bg-slate-900/65 p-1.5 text-left text-slate-300 transition-all hover:border-slate-600 hover:bg-slate-800/80 focus-visible:outline-none ${dimmedClass} ${selectedRingClass}`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[10px] leading-none text-slate-500 tabular-nums">
                      {element.number}
                    </span>
                    <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${categoryMeta.dotClass}`} />
                  </div>
                  <div className="text-sm font-semibold leading-none text-slate-200">
                    {element.symbol}
                  </div>
                  <span className="truncate text-[10px] leading-none text-slate-400">
                    {element.nameZh}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <footer className="flex flex-col gap-3 rounded-xl border border-slate-800/80 bg-slate-900/50 px-4 py-3 text-xs text-slate-400 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <div className="flex items-center gap-2 font-medium text-slate-200">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(103,232,249,0.9)]" />
            <span>已发布 Gemini 模型 (6)</span>
          </div>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_6px_rgba(103,232,249,0.85)]" />
            公开可用
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-indigo-300 shadow-[0_0_6px_rgba(165,180,252,0.85)]" />
            企业版
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-amber-300 shadow-[0_0_6px_rgba(252,211,77,0.85)]" />
            受限访问
          </span>
          <span className="inline-flex items-center gap-1.5 text-slate-400">
            <span className="h-2.5 w-2.5 rounded-sm border border-slate-700 bg-slate-900" />
            未发布元素 (112)
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          {CATEGORY_ORDER.map((category) => {
            const meta = CATEGORY_META[category];
            return (
              <span key={category} className="inline-flex items-center gap-1.5">
                <span className={`h-2 w-2 rounded-full ${meta.dotClass}`} />
                <span className={meta.subtleTextClass}>{meta.labelZh}</span>
              </span>
            );
          })}
        </div>
      </footer>
    </div>
  );
}
