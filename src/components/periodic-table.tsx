'use client';

import { useState, useSyncExternalStore } from 'react';
import { CATEGORY_ORDER, CATEGORY_STYLE, type ChemicalElement } from '../data/elements';
import {
  DEFAULT_SELECTED_CELL,
  PERIODIC_CELLS,
  type PeriodicCell,
} from '../data/gemini-models';
import { applyTheme, getClientTheme, getServerTheme, subscribeTheme } from '../data/theme';

type FilterMode = 'all' | 'released';

const RELEASED_COUNT = PERIODIC_CELLS.filter((cell) => cell.kind === 'released').length;

const GEMINI_SPARK_PATH =
  'M8 0C8.4 4.4 11.6 7.6 16 8C11.6 8.4 8.4 11.6 8 16C7.6 11.6 4.4 8.4 0 8C4.4 7.6 7.6 4.4 8 0Z';

function formatGroupLabel(element: ChemicalElement): string {
  return element.group === null ? 'f 区' : `第 ${element.group} 族`;
}

function renderReadoutDetail(cell: PeriodicCell) {
  switch (cell.kind) {
    case 'released': {
      const { element, model } = cell;
      const style = CATEGORY_STYLE[element.category];
      return (
        <>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
              {model.modelName}
            </span>
            <span className="text-sm text-slate-500 dark:text-slate-400">
              {element.nameZh} · {element.nameEn}
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${style.tileBgClass} ${style.inkClass}`}
            >
              已发布模型
            </span>
          </div>
          <p className="line-clamp-2 text-[13.5px] leading-relaxed text-slate-600 dark:text-slate-300">
            {model.summaryZh}
          </p>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 tabular-nums dark:text-slate-400">
            <span className="font-mono font-medium text-slate-700 dark:text-slate-200">
              {model.modelId}
            </span>
            <span aria-hidden="true">·</span>
            <span>{model.releaseDate}</span>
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
      const style = CATEGORY_STYLE[element.category];
      return (
        <>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
              {element.nameZh} · {element.nameEn}
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${style.tileBgClass} ${style.inkClass}`}
            >
              {style.labelZh}
            </span>
            <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 text-xs text-slate-500 dark:bg-slate-800 dark:text-slate-400">
              未发布模型
            </span>
          </div>
          <p className="text-[13.5px] text-slate-500 dark:text-slate-400">
            尚未发布对应的 Gemini 元素命名模型。
          </p>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 tabular-nums dark:text-slate-400">
            <span>第 {element.period} 周期</span>
            <span aria-hidden="true">·</span>
            <span>{formatGroupLabel(element)}</span>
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

export function PeriodicTable() {
  const [selectedCell, setSelectedCell] = useState<PeriodicCell>(DEFAULT_SELECTED_CELL);
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const theme = useSyncExternalStore(subscribeTheme, getClientTheme, getServerTheme);

  const selectedElement = selectedCell.element;
  const selectedStyle = CATEGORY_STYLE[selectedElement.category];
  const selectedNumber = selectedElement.number;

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-[22px] dark:text-slate-100">
            Gemini Models 元素周期表
          </h1>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#e4edfe] px-3 py-0.5 text-[13px] font-medium text-[#3252ea] tabular-nums dark:bg-[#18233d] dark:text-[#93b4ff]">
            已发布 {RELEASED_COUNT} / {PERIODIC_CELLS.length}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="元素筛选"
            className="inline-flex rounded-lg bg-[#f1f3f5] p-0.5 text-[13px] dark:bg-[#1a1e29]"
          >
            <button
              type="button"
              aria-pressed={filterMode === 'all'}
              onClick={() => setFilterMode('all')}
              className={`cursor-pointer rounded-md px-3 py-1 transition-all ${
                filterMode === 'all'
                  ? 'bg-white font-medium text-slate-900 shadow-2xs dark:bg-[#282e3e] dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              全部
            </button>
            <button
              type="button"
              aria-pressed={filterMode === 'released'}
              onClick={() => setFilterMode('released')}
              className={`cursor-pointer rounded-md px-3 py-1 transition-all ${
                filterMode === 'released'
                  ? 'bg-white font-medium text-[#3252ea] shadow-2xs dark:bg-[#282e3e] dark:text-[#93b4ff]'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              仅已发布
            </button>
          </div>

          <div
            role="group"
            aria-label="主题切换"
            className="inline-flex rounded-lg bg-[#f1f3f5] p-0.5 text-[13px] dark:bg-[#1a1e29]"
          >
            <button
              type="button"
              aria-pressed={theme === 'light'}
              onClick={() => applyTheme('light')}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-3 py-1 transition-all ${
                theme === 'light'
                  ? 'bg-white font-medium text-slate-900 shadow-2xs dark:bg-[#282e3e] dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-3.5 w-3.5"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2" />
                <path d="M12 20v2" />
                <path d="m4.93 4.93 1.41 1.41" />
                <path d="m17.66 17.66 1.41 1.41" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="m6.34 17.66-1.41 1.41" />
                <path d="m19.07 4.93-1.41 1.41" />
              </svg>
              <span>白天</span>
            </button>
            <button
              type="button"
              aria-pressed={theme === 'dark'}
              onClick={() => applyTheme('dark')}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-3 py-1 transition-all ${
                theme === 'dark'
                  ? 'bg-white font-medium text-slate-900 shadow-2xs dark:bg-[#282e3e] dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-3.5 w-3.5"
              >
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
              <span>黑夜</span>
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto px-1 py-1 -mx-1">
        <div className="min-w-[1040px]">
          <div className="grid grid-cols-[repeat(18,minmax(0,1fr))] gap-[3px]">
            <section
              aria-live="polite"
              style={{ gridRow: '1 / span 3', gridColumn: '3 / span 10' }}
              className="flex h-full items-center gap-5 overflow-hidden rounded-xl bg-[#f7f8f9] px-6 py-4 dark:bg-[#181b24]"
            >
              <div
                className={`flex h-24 w-24 shrink-0 flex-col justify-between rounded-xl p-2.5 ${selectedStyle.tileBgClass} ${selectedStyle.inkClass} ${
                  selectedCell.kind === 'released'
                    ? `border-2 ${selectedStyle.borderClass}`
                    : ''
                }`}
              >
                <span className="text-xs font-semibold leading-none tabular-nums">
                  {selectedElement.number}
                </span>
                <span className="text-center text-[30px] font-semibold leading-none tracking-tight">
                  {selectedElement.symbol}
                </span>
                <span className="text-center text-[13px] font-medium leading-none">
                  {selectedElement.nameZh}
                </span>
              </div>
              <div className="flex min-w-0 flex-1 flex-col justify-center gap-2">
                {renderReadoutDetail(selectedCell)}
              </div>
            </section>

            <div aria-hidden="true" className="h-5" style={{ gridRow: 8, gridColumn: '1 / -1' }} />

            {PERIODIC_CELLS.map((cell) => {
              const { element } = cell;
              const style = CATEGORY_STYLE[element.category];
              const isSelected = selectedNumber === element.number;
              const selectedRingClass = isSelected
                ? 'z-20 ring-2 ring-slate-900 ring-offset-1 ring-offset-white dark:ring-white dark:ring-offset-[#0f1117]'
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
                    className={`relative flex h-[66px] min-w-0 cursor-pointer flex-col justify-between rounded-[7px] border-2 px-0.5 py-1.5 transition-all hover:brightness-97 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-1 focus-visible:ring-offset-white dark:hover:brightness-115 dark:focus-visible:ring-white dark:focus-visible:ring-offset-[#0f1117] ${style.tileBgClass} ${style.inkClass} ${style.borderClass} ${selectedRingClass}`}
                  >
                    <div className="flex w-full items-center justify-between px-1">
                      <span className="text-[11px] font-semibold leading-none tabular-nums">
                        {element.number}
                      </span>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 16 16"
                        className="h-2.5 w-2.5 shrink-0 fill-current"
                      >
                        <path d={GEMINI_SPARK_PATH} />
                      </svg>
                    </div>
                    <span className="w-full text-center text-[21px] font-semibold leading-none tracking-tight">
                      {element.symbol}
                    </span>
                    <span className="font-condensed w-full truncate text-center text-[10px] font-medium leading-none">
                      {element.nameEn}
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
                  aria-label={`${element.number} ${element.symbol} ${element.nameZh} ${style.labelZh}`}
                  onClick={() => setSelectedCell(cell)}
                  style={{ gridRow: element.gridRow, gridColumn: element.gridCol }}
                  className={`relative flex h-[66px] min-w-0 cursor-pointer flex-col justify-between rounded-[4px] border-2 border-transparent px-0.5 py-1.5 transition-all hover:brightness-96 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-1 focus-visible:ring-offset-white dark:hover:brightness-115 dark:focus-visible:ring-white dark:focus-visible:ring-offset-[#0f1117] ${style.tileBgClass} ${style.inkClass} ${dimmedClass} ${selectedRingClass}`}
                >
                  <span className="px-1 text-left text-[10.5px] font-normal leading-none opacity-85 tabular-nums">
                    {element.number}
                  </span>
                  <span className="w-full text-center text-[21px] font-medium leading-none tracking-tight">
                    {element.symbol}
                  </span>
                  <span className="font-condensed w-full truncate text-center text-[10px] font-normal leading-none opacity-90">
                    {element.nameEn}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-slate-700 dark:text-slate-300">
        <span className="inline-flex items-center gap-1.5 font-medium text-slate-900 dark:text-slate-100">
          <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-[4px] border-2 border-[#3252ea] bg-[#e4edfe] text-[#3252ea] dark:border-[#5e8bff] dark:bg-[#18233d] dark:text-[#93b4ff]">
            <svg aria-hidden="true" viewBox="0 0 16 16" className="h-2 w-2 fill-current">
              <path d={GEMINI_SPARK_PATH} />
            </svg>
          </span>
          已发布 Gemini 模型
        </span>
        {CATEGORY_ORDER.map((category) => {
          const meta = CATEGORY_STYLE[category];
          return (
            <span key={category} className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className={`h-3 w-3 rounded-full border-2 ${meta.borderClass}`}
              />
              {meta.labelZh}
            </span>
          );
        })}
      </div>
    </div>
  );
}
