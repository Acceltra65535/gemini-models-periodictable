'use client';

import { useRef, useState, useSyncExternalStore } from 'react';
import { CATEGORY_ORDER, CATEGORY_STYLE, type ChemicalElement } from '../data/elements';
import {
  DEFAULT_SELECTED_CELL,
  PERIODIC_CELLS,
  type PeriodicCell,
} from '../data/gemini-models';
import { applyTheme, getClientTheme, getServerTheme, subscribeTheme } from '../data/theme';

type FilterMode = 'all' | 'released';
type ReadoutVariant = 'mobile' | 'desktop';
type ReleasedCell = Extract<PeriodicCell, { readonly kind: 'released' }>;

type ReadoutStyle = {
  readonly swatch: string;
  readonly number: string;
  readonly symbol: string;
  readonly nameZh: string;
  readonly detailWrap: string;
  readonly headerRow: string;
  readonly title: string;
  readonly secondaryName: string;
  readonly pill: string;
  readonly statusPill: string;
  readonly releasedSummary: string;
  readonly unreleasedSummary: string;
  readonly specs: string;
};

const READOUT_STYLE: Record<ReadoutVariant, ReadoutStyle> = {
  mobile: {
    swatch:
      'flex h-[72px] w-[72px] shrink-0 flex-col justify-between rounded-lg p-2 sm:h-20 sm:w-20',
    number: 'text-[11px] font-semibold leading-none tabular-nums',
    symbol: 'text-center text-[24px] font-semibold leading-none tracking-tight',
    nameZh: 'text-center text-xs font-medium leading-none',
    detailWrap: 'flex min-w-0 flex-1 flex-col justify-center gap-1.5',
    headerRow: 'flex flex-wrap items-center gap-x-2 gap-y-1',
    title: 'text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100',
    secondaryName: 'text-xs text-slate-500 dark:text-slate-400',
    pill: 'rounded-full px-2 py-0.5 text-xs font-medium',
    statusPill:
      'rounded-full bg-slate-200/70 px-2 py-0.5 text-xs text-slate-500 dark:bg-slate-800 dark:text-slate-400',
    releasedSummary: 'line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300',
    unreleasedSummary: 'text-xs text-slate-500 dark:text-slate-400',
    specs:
      'flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-slate-500 tabular-nums dark:text-slate-400',
  },
  desktop: {
    swatch:
      'flex h-24 w-24 shrink-0 flex-col justify-between rounded-xl p-2.5 3xl:h-36 3xl:w-36 3xl:rounded-2xl 3xl:p-4 4xl:h-52 4xl:w-52 4xl:rounded-3xl 4xl:p-5',
    number: 'text-xs font-semibold leading-none tabular-nums 3xl:text-base 4xl:text-2xl',
    symbol:
      'text-center text-[30px] font-semibold leading-none tracking-tight 3xl:text-[44px] 4xl:text-[64px]',
    nameZh: 'text-center text-[13px] font-medium leading-none 3xl:text-lg 4xl:text-2xl',
    detailWrap: 'flex min-w-0 flex-1 flex-col justify-center gap-2 3xl:gap-3 4xl:gap-4',
    headerRow: 'flex flex-wrap items-center gap-2 3xl:gap-3 4xl:gap-4',
    title:
      'text-xl font-semibold tracking-tight text-slate-900 3xl:text-[28px] 4xl:text-[40px] dark:text-slate-100',
    secondaryName: 'text-sm text-slate-500 3xl:text-lg 4xl:text-2xl dark:text-slate-400',
    pill: 'rounded-full px-2.5 py-0.5 text-xs font-medium 3xl:px-3 3xl:py-1 3xl:text-sm 4xl:px-4 4xl:py-1.5 4xl:text-xl',
    statusPill:
      'rounded-full bg-slate-200/70 px-2.5 py-0.5 text-xs text-slate-500 3xl:px-3 3xl:py-1 3xl:text-sm 4xl:px-4 4xl:py-1.5 4xl:text-xl dark:bg-slate-800 dark:text-slate-400',
    releasedSummary:
      'line-clamp-2 text-[13.5px] leading-relaxed text-slate-600 3xl:text-lg 4xl:text-2xl dark:text-slate-300',
    unreleasedSummary: 'text-[13.5px] text-slate-500 3xl:text-lg 4xl:text-2xl dark:text-slate-400',
    specs:
      'flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 tabular-nums 3xl:gap-x-2.5 3xl:text-[15px] 4xl:gap-x-3 4xl:text-xl dark:text-slate-400',
  },
};

const RELEASED_CELLS: readonly ReleasedCell[] = PERIODIC_CELLS.filter(
  (cell): cell is ReleasedCell => cell.kind === 'released',
);

const GEMINI_SPARK_PATH =
  'M8 0C8.4 4.4 11.6 7.6 16 8C11.6 8.4 8.4 11.6 8 16C7.6 11.6 4.4 8.4 0 8C4.4 7.6 7.6 4.4 8 0Z';

function formatGroupLabel(element: ChemicalElement): string {
  return element.group === null ? 'f 区' : `第 ${element.group} 族`;
}

function renderReadoutDetail(cell: PeriodicCell, variant: ReadoutVariant) {
  const readout = READOUT_STYLE[variant];
  switch (cell.kind) {
    case 'released': {
      const { element, model } = cell;
      const style = CATEGORY_STYLE[element.category];
      return (
        <>
          <div className={readout.headerRow}>
            <span className={readout.title}>{model.modelName}</span>
            <span className={readout.secondaryName}>
              {element.nameZh} · {element.nameEn}
            </span>
            <span className={`${readout.pill} ${style.tileBgClass} ${style.inkClass}`}>
              已发布模型
            </span>
          </div>
          <p className={readout.releasedSummary}>{model.summaryZh}</p>
          <div className={readout.specs}>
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
          <div className={readout.headerRow}>
            <span className={readout.title}>
              {element.nameZh} · {element.nameEn}
            </span>
            <span className={`${readout.pill} ${style.tileBgClass} ${style.inkClass}`}>
              {style.labelZh}
            </span>
            <span className={readout.statusPill}>未发布模型</span>
          </div>
          <p className={readout.unreleasedSummary}>尚未发布对应的 Gemini 元素命名模型。</p>
          <div className={readout.specs}>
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

function ReadoutContent({
  cell,
  variant,
}: {
  readonly cell: PeriodicCell;
  readonly variant: ReadoutVariant;
}) {
  const { element } = cell;
  const style = CATEGORY_STYLE[element.category];
  const readout = READOUT_STYLE[variant];
  const swatchBorderClass = cell.kind === 'released' ? `border-2 ${style.borderClass}` : '';

  return (
    <>
      <div className={`${readout.swatch} ${style.tileBgClass} ${style.inkClass} ${swatchBorderClass}`}>
        <span className={readout.number}>{element.number}</span>
        <span className={readout.symbol}>{element.symbol}</span>
        <span className={readout.nameZh}>{element.nameZh}</span>
      </div>
      <div className={readout.detailWrap}>{renderReadoutDetail(cell, variant)}</div>
    </>
  );
}

export function PeriodicTable() {
  const [selectedCell, setSelectedCell] = useState<PeriodicCell>(DEFAULT_SELECTED_CELL);
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const gridScrollRef = useRef<HTMLDivElement | null>(null);
  const theme = useSyncExternalStore(subscribeTheme, getClientTheme, getServerTheme);

  const selectedNumber = selectedCell.element.number;

  function handleMobileQuickSelect(cell: ReleasedCell) {
    setSelectedCell(cell);
    const container = gridScrollRef.current;
    if (!container) {
      return;
    }
    const target = container.querySelector<HTMLElement>(
      `[data-atomic-number="${cell.element.number}"]`,
    );
    if (!target) {
      return;
    }
    const containerRect = container.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const targetOffsetLeft = targetRect.left - containerRect.left + container.scrollLeft;
    const centeredLeft = Math.max(
      0,
      targetOffsetLeft - (container.clientWidth - targetRect.width) / 2,
    );
    container.scrollTo({ left: centeredLeft, behavior: 'smooth' });
  }

  return (
    <div>
      <div className="mb-3 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between 3xl:mb-5 4xl:mb-7">
        <div className="flex items-center justify-between gap-2.5 sm:justify-start 3xl:gap-4 4xl:gap-5">
          <h1 className="text-lg font-semibold tracking-tight text-slate-900 sm:text-[22px] 3xl:text-[30px] 4xl:text-[42px] dark:text-slate-100">
            Gemini Models 元素周期表
          </h1>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#e4edfe] px-2.5 py-0.5 text-xs font-medium text-[#3252ea] tabular-nums sm:px-3 sm:text-[13px] 3xl:px-4 3xl:py-1 3xl:text-base 4xl:px-5 4xl:py-1.5 4xl:text-xl dark:bg-[#18233d] dark:text-[#93b4ff]">
            已发布 {RELEASED_CELLS.length} / {PERIODIC_CELLS.length}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2 sm:justify-end 3xl:gap-3 4xl:gap-4">
          <div
            role="group"
            aria-label="元素筛选"
            className="inline-flex rounded-lg bg-[#f1f3f5] p-0.5 text-xs sm:text-[13px] 3xl:rounded-xl 3xl:p-1 3xl:text-base 4xl:rounded-2xl 4xl:p-1.5 4xl:text-xl dark:bg-[#1a1e29]"
          >
            <button
              type="button"
              aria-pressed={filterMode === 'all'}
              onClick={() => setFilterMode('all')}
              className={`touch-manipulation cursor-pointer rounded-md px-2.5 py-1 transition-all sm:px-3 3xl:rounded-lg 3xl:px-4 3xl:py-1.5 4xl:rounded-xl 4xl:px-5 4xl:py-2 ${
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
              className={`touch-manipulation cursor-pointer rounded-md px-2.5 py-1 transition-all sm:px-3 3xl:rounded-lg 3xl:px-4 3xl:py-1.5 4xl:rounded-xl 4xl:px-5 4xl:py-2 ${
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
            className="inline-flex rounded-lg bg-[#f1f3f5] p-0.5 text-xs sm:text-[13px] 3xl:rounded-xl 3xl:p-1 3xl:text-base 4xl:rounded-2xl 4xl:p-1.5 4xl:text-xl dark:bg-[#1a1e29]"
          >
            <button
              type="button"
              aria-pressed={theme === 'light'}
              onClick={() => applyTheme('light')}
              className={`inline-flex touch-manipulation cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 transition-all sm:px-3 3xl:rounded-lg 3xl:px-4 3xl:py-1.5 4xl:rounded-xl 4xl:px-5 4xl:py-2 ${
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
                className="h-3.5 w-3.5 3xl:h-4 3xl:w-4 4xl:h-5 4xl:w-5"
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
              className={`inline-flex touch-manipulation cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 transition-all sm:px-3 3xl:rounded-lg 3xl:px-4 3xl:py-1.5 4xl:rounded-xl 4xl:px-5 4xl:py-2 ${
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
                className="h-3.5 w-3.5 3xl:h-4 3xl:w-4 4xl:h-5 4xl:w-5"
              >
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
              <span>黑夜</span>
            </button>
          </div>
        </div>
      </div>

      <div
        role="group"
        aria-label="已发布模型快捷定位"
        className="-mx-1 mb-2.5 flex items-center gap-1.5 overflow-x-auto px-1 py-1.5 lg:hidden"
      >
        {RELEASED_CELLS.map((cell) => {
          const style = CATEGORY_STYLE[cell.element.category];
          const isSelected = selectedNumber === cell.element.number;
          const activeRingClass = isSelected
            ? 'ring-2 ring-slate-900 ring-offset-1 ring-offset-white dark:ring-white dark:ring-offset-[#0f1117]'
            : '';

          return (
            <button
              key={cell.element.number}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleMobileQuickSelect(cell)}
              className={`inline-flex shrink-0 touch-manipulation cursor-pointer items-center gap-1 rounded-full border-2 px-2.5 py-1 text-xs font-medium tabular-nums transition-all ${style.tileBgClass} ${style.inkClass} ${style.borderClass} ${activeRingClass}`}
            >
              <span>
                {cell.element.number} {cell.element.symbol}
              </span>
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className="h-2.5 w-2.5 shrink-0 fill-current"
              >
                <path d={GEMINI_SPARK_PATH} />
              </svg>
            </button>
          );
        })}
      </div>

      <section
        aria-label="当前选中元素详情"
        aria-live="polite"
        className="mb-2.5 flex items-center gap-3.5 rounded-xl bg-[#f7f8f9] p-3.5 sm:gap-4 sm:p-4 lg:hidden dark:bg-[#181b24]"
      >
        <ReadoutContent cell={selectedCell} variant="mobile" />
      </section>

      <p className="mb-1.5 text-[11px] text-slate-400 lg:hidden dark:text-slate-500">
        左右滑动浏览完整 18 列周期表，点击任意元素查看详情
      </p>

      <div
        ref={gridScrollRef}
        className="-mx-1 overflow-x-auto overscroll-x-contain px-1 py-1 4xl:-mx-2 4xl:px-2 4xl:py-2"
      >
        <div className="min-w-[1240px] sm:min-w-[1040px]">
          <div className="grid grid-cols-[repeat(18,minmax(0,1fr))] gap-[3px] 3xl:gap-[5px] 4xl:gap-2">
            <section
              aria-live="polite"
              style={{ gridRow: '1 / span 3', gridColumn: '3 / span 10' }}
              className="hidden h-full items-center gap-5 overflow-hidden rounded-xl bg-[#f7f8f9] px-6 py-4 lg:flex 3xl:gap-7 3xl:rounded-2xl 3xl:px-8 3xl:py-5 4xl:gap-9 4xl:rounded-3xl 4xl:px-11 4xl:py-7 dark:bg-[#181b24]"
            >
              <ReadoutContent cell={selectedCell} variant="desktop" />
            </section>

            <div
              aria-hidden="true"
              className="h-4 sm:h-5 3xl:h-7 4xl:h-10"
              style={{ gridRow: 8, gridColumn: '1 / -1' }}
            />

            {PERIODIC_CELLS.map((cell) => {
              const { element } = cell;
              const style = CATEGORY_STYLE[element.category];
              const isSelected = selectedNumber === element.number;
              const selectedRingClass = isSelected
                ? 'z-20 ring-2 ring-slate-900 ring-offset-1 ring-offset-white 4xl:ring-[3px] 4xl:ring-offset-2 dark:ring-white dark:ring-offset-[#0f1117]'
                : '';

              if (cell.kind === 'released') {
                return (
                  <button
                    key={element.number}
                    type="button"
                    data-atomic-number={element.number}
                    aria-pressed={isSelected}
                    aria-label={`${element.number} ${element.symbol} ${element.nameZh} ${cell.model.modelName}`}
                    onClick={() => setSelectedCell(cell)}
                    style={{ gridRow: element.gridRow, gridColumn: element.gridCol }}
                    className={`relative flex h-[62px] min-w-0 touch-manipulation cursor-pointer flex-col justify-between rounded-[7px] border-2 px-0.5 py-1.5 transition-all hover:brightness-97 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-1 focus-visible:ring-offset-white sm:h-[66px] 3xl:h-[96px] 3xl:rounded-[10px] 3xl:px-1 3xl:py-2 4xl:h-[136px] 4xl:rounded-[14px] 4xl:border-[3px] 4xl:px-1.5 4xl:py-3 4xl:focus-visible:ring-[3px] 4xl:focus-visible:ring-offset-2 dark:hover:brightness-115 dark:focus-visible:ring-white dark:focus-visible:ring-offset-[#0f1117] ${style.tileBgClass} ${style.inkClass} ${style.borderClass} ${selectedRingClass}`}
                  >
                    <div className="flex w-full items-center justify-between px-1 3xl:px-1.5 4xl:px-2">
                      <span className="text-[10px] font-semibold leading-none tabular-nums sm:text-[11px] 3xl:text-[14px] 4xl:text-[19px]">
                        {element.number}
                      </span>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 16 16"
                        className="h-2.5 w-2.5 shrink-0 fill-current 3xl:h-3.5 3xl:w-3.5 4xl:h-5 4xl:w-5"
                      >
                        <path d={GEMINI_SPARK_PATH} />
                      </svg>
                    </div>
                    <span className="w-full text-center text-[19px] font-semibold leading-none tracking-tight sm:text-[21px] 3xl:text-[30px] 4xl:text-[42px]">
                      {element.symbol}
                    </span>
                    <span className="font-condensed w-full truncate text-center text-[9.5px] font-medium leading-none sm:text-[10px] 3xl:text-[13.5px] 4xl:text-[18px]">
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
                  className={`relative flex h-[62px] min-w-0 touch-manipulation cursor-pointer flex-col justify-between rounded-[4px] border-2 border-transparent px-0.5 py-1.5 transition-all hover:brightness-96 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-1 focus-visible:ring-offset-white sm:h-[66px] 3xl:h-[96px] 3xl:rounded-[7px] 3xl:px-1 3xl:py-2 4xl:h-[136px] 4xl:rounded-[10px] 4xl:border-[3px] 4xl:px-1.5 4xl:py-3 4xl:focus-visible:ring-[3px] 4xl:focus-visible:ring-offset-2 dark:hover:brightness-115 dark:focus-visible:ring-white dark:focus-visible:ring-offset-[#0f1117] ${style.tileBgClass} ${style.inkClass} ${dimmedClass} ${selectedRingClass}`}
                >
                  <span className="px-1 text-left text-[10px] font-normal leading-none opacity-85 tabular-nums sm:text-[10.5px] 3xl:px-1.5 3xl:text-[13.5px] 4xl:px-2 4xl:text-[18px]">
                    {element.number}
                  </span>
                  <span className="w-full text-center text-[19px] font-medium leading-none tracking-tight sm:text-[21px] 3xl:text-[30px] 4xl:text-[42px]">
                    {element.symbol}
                  </span>
                  <span className="font-condensed w-full truncate text-center text-[9.5px] font-normal leading-none opacity-90 sm:text-[10px] 3xl:text-[13.5px] 4xl:text-[18px]">
                    {element.nameEn}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-xs text-slate-700 sm:mt-5 sm:gap-x-5 sm:gap-y-2 sm:text-[13px] 3xl:mt-7 3xl:gap-x-7 3xl:text-base 4xl:mt-9 4xl:gap-x-9 4xl:text-xl dark:text-slate-300">
        <span className="inline-flex items-center gap-1.5 font-medium text-slate-900 dark:text-slate-100">
          <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-[4px] border-2 border-[#3252ea] bg-[#e4edfe] text-[#3252ea] 3xl:h-4 3xl:w-4 4xl:h-5 4xl:w-5 4xl:rounded-[6px] 4xl:border-[2.5px] dark:border-[#5e8bff] dark:bg-[#18233d] dark:text-[#93b4ff]">
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="h-2 w-2 fill-current 3xl:h-2.5 3xl:w-2.5 4xl:h-3 4xl:w-3"
            >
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
                className={`h-2.5 w-2.5 rounded-full border-2 sm:h-3 sm:w-3 3xl:h-3.5 3xl:w-3.5 4xl:h-[18px] 4xl:w-[18px] 4xl:border-[2.5px] ${meta.borderClass}`}
              />
              {meta.labelZh}
            </span>
          );
        })}
      </div>
    </div>
  );
}
