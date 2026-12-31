'use client';

import { useState } from 'react';
import { CATEGORY_LABEL_ZH, type ChemicalElement } from '../data/elements';
import {
  DEFAULT_SELECTED_CELL,
  PERIODIC_CELLS,
  type PeriodicCell,
} from '../data/gemini-models';

type FilterMode = 'all' | 'released';

const GROUP_NUMBERS: readonly number[] = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18,
];

function formatGroupLabel(element: ChemicalElement): string {
  return element.group === null ? 'f 区' : `第 ${element.group} 族`;
}

function renderReadoutDetail(cell: PeriodicCell) {
  switch (cell.kind) {
    case 'released': {
      const { element, model } = cell;
      return (
        <>
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-baseline gap-2.5">
              <span className="font-mono text-xs text-cyan-400 tabular-nums">
                #{element.number}
              </span>
              <span className="text-2xl font-bold leading-none text-white">
                {element.symbol}
              </span>
              <span className="truncate text-sm font-medium text-slate-100">
                {element.nameZh} · {model.modelName}
              </span>
            </div>
            <span className="shrink-0 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 text-[11px] font-medium text-cyan-300">
              已发布
            </span>
          </div>
          <p className="line-clamp-2 text-xs leading-relaxed text-slate-300">
            {model.summaryZh}
          </p>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-slate-400 tabular-nums">
            <span className="font-mono text-cyan-200/90">{model.modelId}</span>
            <span aria-hidden="true">·</span>
            <span>{model.releaseDate} 发布</span>
            <span aria-hidden="true">·</span>
            <span>{model.contextWindow}</span>
            <span aria-hidden="true">·</span>
            <span>{model.availabilityLabel}</span>
          </div>
        </>
      );
    }
    case 'unreleased': {
      const { element } = cell;
      return (
        <>
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-baseline gap-2.5">
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                #{element.number}
              </span>
              <span className="text-2xl font-bold leading-none text-slate-100">
                {element.symbol}
              </span>
              <span className="truncate text-sm font-medium text-slate-300">
                {element.nameZh} · {element.nameEn}
              </span>
            </div>
            <span className="shrink-0 rounded-full border border-slate-800 bg-slate-900 px-2.5 py-0.5 text-[11px] font-medium text-slate-500">
              未发布
            </span>
          </div>
          <p className="text-xs text-slate-500">尚未发布对应的 Gemini 元素命名模型。</p>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-slate-400 tabular-nums">
            <span>{CATEGORY_LABEL_ZH[element.category]}</span>
            <span aria-hidden="true">·</span>
            <span>
              第 {element.period} 周期 · {formatGroupLabel(element)}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">原子量 {element.atomicMass}</span>
          </div>
        </>
      );
    }
    default: {
      const _exhaustive: never = cell;
      throw new Error(`Unhandled PeriodicCell kind: ${String(_exhaustive)}`);
    }
  }
}

const RELEASED_COUNT = PERIODIC_CELLS.filter((cell) => cell.kind === 'released').length;

export function PeriodicTable() {
  const [selectedCell, setSelectedCell] = useState<PeriodicCell>(DEFAULT_SELECTED_CELL);
  const [filterMode, setFilterMode] = useState<FilterMode>('all');

  const selectedNumber = selectedCell.element.number;
  const fBlockDimClass = filterMode === 'released' ? 'opacity-15' : 'opacity-100';

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-baseline gap-3">
          <h1 className="text-xl font-semibold tracking-tight text-white">
            Gemini Models 元素周期表
          </h1>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 tabular-nums">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.85)]"
            />
            已发布模型 {RELEASED_COUNT} / {PERIODIC_CELLS.length}
          </span>
        </div>

        <div
          role="group"
          aria-label="元素筛选"
          className="inline-flex rounded-lg border border-slate-800 bg-slate-900/90 p-0.5 text-xs"
        >
          <button
            type="button"
            aria-pressed={filterMode === 'all'}
            onClick={() => setFilterMode('all')}
            className={`cursor-pointer rounded-md px-2.5 py-1 transition-colors ${
              filterMode === 'all'
                ? 'bg-slate-100 text-slate-950 font-medium'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            全部
          </button>
          <button
            type="button"
            aria-pressed={filterMode === 'released'}
            onClick={() => setFilterMode('released')}
            className={`cursor-pointer rounded-md px-2.5 py-1 transition-colors ${
              filterMode === 'released'
                ? 'bg-cyan-400 text-slate-950 font-medium'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            仅已发布
          </button>
        </div>
      </div>

      <div className="overflow-x-auto px-1.5 py-1.5 -mx-1.5">
        <div className="min-w-[980px]">
          <div className="mb-1 grid grid-cols-[repeat(18,minmax(0,1fr))] gap-1.5 text-center text-[10px] text-slate-600 tabular-nums">
            {GROUP_NUMBERS.map((group) => (
              <div key={group}>{group}</div>
            ))}
          </div>

          <div className="grid grid-cols-[repeat(18,minmax(0,1fr))] gap-1.5">
            <section
              aria-live="polite"
              style={{ gridRow: '1 / span 3', gridColumn: '3 / span 10' }}
              className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-800/80 bg-slate-900/45 px-5 py-3.5"
            >
              {renderReadoutDetail(selectedCell)}
            </section>

            <div aria-hidden="true" className="h-2.5" style={{ gridRow: 8, gridColumn: '1 / -1' }} />

            <div
              className={`flex h-16 flex-col items-center justify-center rounded-lg border border-dashed border-slate-800/80 bg-slate-900/20 px-1 text-center text-slate-500 transition-opacity ${fBlockDimClass}`}
              style={{ gridRow: 6, gridColumn: 3 }}
            >
              <span className="text-[10px] tabular-nums">57-71</span>
              <span className="text-[10px]">镧系</span>
            </div>

            <div
              className={`flex h-16 flex-col items-center justify-center rounded-lg border border-dashed border-slate-800/80 bg-slate-900/20 px-1 text-center text-slate-500 transition-opacity ${fBlockDimClass}`}
              style={{ gridRow: 7, gridColumn: 3 }}
            >
              <span className="text-[10px] tabular-nums">89-103</span>
              <span className="text-[10px]">锕系</span>
            </div>

            <div
              className={`flex items-center justify-end pr-2 text-[11px] text-slate-500 tabular-nums transition-opacity ${fBlockDimClass}`}
              style={{ gridRow: 9, gridColumn: '1 / span 3' }}
            >
              57-71 镧系
            </div>

            <div
              className={`flex items-center justify-end pr-2 text-[11px] text-slate-500 tabular-nums transition-opacity ${fBlockDimClass}`}
              style={{ gridRow: 10, gridColumn: '1 / span 3' }}
            >
              89-103 锕系
            </div>

            {PERIODIC_CELLS.map((cell) => {
              const { element } = cell;
              const isSelected = selectedNumber === element.number;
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
                    className={`relative flex h-16 min-w-0 cursor-pointer flex-col justify-between rounded-lg border border-cyan-400/75 bg-gradient-to-b from-cyan-500/20 to-cyan-950/35 p-1.5 text-left text-white shadow-[0_0_16px_-4px_rgba(34,211,238,0.45)] transition-all hover:border-cyan-300 hover:from-cyan-400/28 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-1 focus-visible:ring-offset-slate-950 ${selectedRingClass}`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10px] font-medium leading-none text-cyan-200/80 tabular-nums">
                        {element.number}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300 shadow-[0_0_6px_rgba(103,232,249,0.9)]"
                      />
                    </div>
                    <div className="flex items-baseline justify-between gap-1">
                      <span className="text-[15px] font-bold leading-none text-white">
                        {element.symbol}
                      </span>
                      <span className="text-[10px] leading-none text-cyan-100/75">
                        {element.nameZh}
                      </span>
                    </div>
                    <span className="truncate text-[9px] font-medium leading-none text-cyan-200/95">
                      {cell.model.shortLabel}
                    </span>
                  </button>
                );
              }

              const dimmedClass =
                filterMode === 'released' ? 'opacity-15 hover:opacity-45' : 'opacity-100';

              return (
                <button
                  key={element.number}
                  type="button"
                  aria-pressed={isSelected}
                  aria-label={`${element.number} ${element.symbol} ${element.nameZh} ${CATEGORY_LABEL_ZH[element.category]}`}
                  onClick={() => setSelectedCell(cell)}
                  style={{ gridRow: element.gridRow, gridColumn: element.gridCol }}
                  className={`relative flex h-16 min-w-0 cursor-pointer flex-col justify-between rounded-lg border border-slate-800/70 bg-slate-900/35 p-1.5 text-left transition-all hover:border-slate-700 hover:bg-slate-800/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-1 focus-visible:ring-offset-slate-950 ${dimmedClass} ${selectedRingClass}`}
                >
                  <span className="text-[10px] leading-none text-slate-600 tabular-nums">
                    {element.number}
                  </span>
                  <span className="text-sm font-semibold leading-none text-slate-300">
                    {element.symbol}
                  </span>
                  <span className="truncate text-[10px] leading-none text-slate-500">
                    {element.nameZh}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
