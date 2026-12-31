import { ELEMENTS, DEFAULT_SELECTED_ATOMIC_NUMBER, type ChemicalElement } from './elements';

type GeminiElementModel = {
  readonly atomicNumber: number;
  readonly shortLabel: string;
  readonly modelName: string;
  readonly modelId: string;
  readonly releaseDate: string;
  readonly availabilityLabel: string;
  readonly contextWindow: string;
  readonly summaryZh: string;
};

const RELEASED_GEMINI_MODELS: readonly GeminiElementModel[] = [
  {
    atomicNumber: 1,
    shortLabel: 'Hydrogen',
    modelName: 'Gemini Hydrogen',
    modelId: 'gemini-4-hydrogen',
    releaseDate: '2026-11-12',
    availabilityLabel: '全计划可用',
    contextWindow: '1M 上下文',
    summaryZh: '面向日常编码与高频智能体工作流的高速执行模型。',
  },
  {
    atomicNumber: 2,
    shortLabel: 'Helium',
    modelName: 'Gemini Helium',
    modelId: 'gemini-helium',
    releaseDate: '2026-12-18',
    availabilityLabel: '全计划可用 · 默认执行器',
    contextWindow: '1M 上下文',
    summaryZh: '专为专注执行与并行子智能体打造的高效默认执行器。',
  },
  {
    atomicNumber: 6,
    shortLabel: 'Carbon',
    modelName: 'Gemini Carbon',
    modelId: 'gemini-4-carbon',
    releaseDate: '2026-11-10',
    availabilityLabel: 'Pro / Ultra / Enterprise',
    contextWindow: '1M 上下文',
    summaryZh: '面向长周期软件工程、复杂架构与深度推理的前沿模型。',
  },
  {
    atomicNumber: 10,
    shortLabel: 'Neon',
    modelName: 'Gemini Neon',
    modelId: 'gemini-4-neon',
    releaseDate: '2026-11-18',
    availabilityLabel: 'Pro / Ultra / Enterprise · 默认规划器',
    contextWindow: '1M 上下文',
    summaryZh: '兼顾深度多步推理与低延迟吞吐的默认规划主力模型。',
  },
  {
    atomicNumber: 18,
    shortLabel: 'Argon',
    modelName: 'Gemini Argon',
    modelId: 'gemini-4-argon',
    releaseDate: '2026-10-13',
    availabilityLabel: 'Gemini Enterprise / GCP',
    contextWindow: '1M 上下文',
    summaryZh: '元素命名系列首发前沿推理模型，专攻高复杂度工程与知识工作。',
  },
  {
    atomicNumber: 22,
    shortLabel: 'Titanium',
    modelName: 'Gemini Titanium',
    modelId: 'Fairwind Beacon',
    releaseDate: '2026-12-16',
    availabilityLabel: '受限访问 · Fairwind Beacon',
    contextWindow: '受限安全部署',
    summaryZh: '面向授权安全伙伴的网络安全前沿模型，专注漏洞挖掘与补丁修复。',
  },
];

const GEMINI_MODEL_BY_NUMBER: ReadonlyMap<number, GeminiElementModel> = new Map(
  RELEASED_GEMINI_MODELS.map((model) => [model.atomicNumber, model]),
);

export type PeriodicCell =
  | {
      readonly kind: 'released';
      readonly element: ChemicalElement;
      readonly model: GeminiElementModel;
    }
  | {
      readonly kind: 'unreleased';
      readonly element: ChemicalElement;
    };

export const PERIODIC_CELLS: readonly PeriodicCell[] = ELEMENTS.map((element): PeriodicCell => {
  const model = GEMINI_MODEL_BY_NUMBER.get(element.number);
  if (model !== undefined) {
    return { kind: 'released', element, model };
  }
  return { kind: 'unreleased', element };
});

const initialSelectedCell = PERIODIC_CELLS.find(
  (cell) => cell.element.number === DEFAULT_SELECTED_ATOMIC_NUMBER,
);

if (initialSelectedCell === undefined) {
  throw new Error(`Missing default periodic cell: ${DEFAULT_SELECTED_ATOMIC_NUMBER}`);
}

export const DEFAULT_SELECTED_CELL: PeriodicCell = initialSelectedCell;
