import { ELEMENTS, DEFAULT_SELECTED_ATOMIC_NUMBER, type ChemicalElement } from './elements';

export type GeminiModelAccess = 'public' | 'enterprise' | 'restricted';

type AccessMeta = {
  readonly labelZh: string;
  readonly badgeClass: string;
};

export const ACCESS_META: Record<GeminiModelAccess, AccessMeta> = {
  public: {
    labelZh: '公开可用',
    badgeClass: 'border-cyan-400/40 bg-cyan-500/15 text-cyan-200',
  },
  enterprise: {
    labelZh: '企业版',
    badgeClass: 'border-indigo-400/40 bg-indigo-500/15 text-indigo-200',
  },
  restricted: {
    labelZh: '受限访问',
    badgeClass: 'border-amber-400/40 bg-amber-500/15 text-amber-200',
  },
};

export type GeminiElementModel = {
  readonly atomicNumber: number;
  readonly shortLabel: string;
  readonly modelName: string;
  readonly modelId: string;
  readonly releaseDate: string;
  readonly access: GeminiModelAccess;
  readonly availabilityLabel: string;
  readonly roleLabel: string;
  readonly thinkingLevels: readonly string[];
  readonly contextWindow: string;
  readonly summaryZh: string;
  readonly tileClass: string;
  readonly dotClass: string;
  readonly pillClass: string;
};

export const RELEASED_GEMINI_MODELS: readonly GeminiElementModel[] = [
  {
    atomicNumber: 1,
    shortLabel: 'Hydrogen',
    modelName: 'Gemini Hydrogen',
    modelId: 'gemini-4-hydrogen',
    releaseDate: '2026-11-12',
    access: 'public',
    availabilityLabel: '全计划可用',
    roleLabel: '高速日常与智能体执行模型 (Executor)',
    thinkingLevels: ['Low', 'Medium', 'High', 'Extra (xhigh)'],
    contextWindow: '1M Unified Tokens (Antigravity 512K)',
    summaryZh: '面向日常编码、多模态任务与高频智能体工作流的高速高性价比执行模型。',
    tileClass:
      'border-cyan-400/75 bg-gradient-to-br from-cyan-500/30 via-sky-500/20 to-slate-900/95 text-cyan-50 shadow-[0_0_22px_rgba(34,211,238,0.32)] hover:border-cyan-300 hover:shadow-[0_0_28px_rgba(34,211,238,0.48)]',
    dotClass: 'bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,0.95)]',
    pillClass:
      'border-cyan-400/50 bg-cyan-500/15 text-cyan-100 hover:border-cyan-300 hover:bg-cyan-500/25',
  },
  {
    atomicNumber: 2,
    shortLabel: 'Helium',
    modelName: 'Gemini Helium',
    modelId: 'gemini-helium',
    releaseDate: '2026-12-18',
    access: 'public',
    availabilityLabel: '全计划可用 · 默认执行器',
    roleLabel: '高吞吐并行子智能体执行模型 (Default Executor)',
    thinkingLevels: ['Low', 'Medium', 'High (默认)', 'Extra (xhigh)'],
    contextWindow: '1M Unified Tokens (Antigravity 512K)',
    summaryZh: '专为专注执行、高频编码与并行子智能体打造的高效模型，担任 Orchestrator 默认执行器。',
    tileClass:
      'border-sky-400/75 bg-gradient-to-br from-sky-500/30 via-cyan-500/20 to-slate-900/95 text-sky-50 shadow-[0_0_22px_rgba(56,189,248,0.32)] hover:border-sky-300 hover:shadow-[0_0_28px_rgba(56,189,248,0.48)]',
    dotClass: 'bg-sky-300 shadow-[0_0_10px_rgba(125,211,252,0.95)]',
    pillClass:
      'border-sky-400/50 bg-sky-500/15 text-sky-100 hover:border-sky-300 hover:bg-sky-500/25',
  },
  {
    atomicNumber: 6,
    shortLabel: 'Carbon',
    modelName: 'Gemini Carbon',
    modelId: 'gemini-4-carbon',
    releaseDate: '2026-11-10',
    access: 'public',
    availabilityLabel: 'Pro / Ultra / Team / Enterprise',
    roleLabel: '旗舰深度推理前沿模型 (Frontier Planner)',
    thinkingLevels: ['Low', 'Medium', 'High'],
    contextWindow: '1M Unified Tokens',
    summaryZh: '面向长周期软件工程、复杂系统架构、科学探索与深度安全分析的重量级前沿推理模型。',
    tileClass:
      'border-violet-400/75 bg-gradient-to-br from-violet-500/30 via-indigo-500/20 to-slate-900/95 text-violet-50 shadow-[0_0_22px_rgba(167,139,250,0.32)] hover:border-violet-300 hover:shadow-[0_0_28px_rgba(167,139,250,0.48)]',
    dotClass: 'bg-violet-300 shadow-[0_0_10px_rgba(196,181,253,0.95)]',
    pillClass:
      'border-violet-400/50 bg-violet-500/15 text-violet-100 hover:border-violet-300 hover:bg-violet-500/25',
  },
  {
    atomicNumber: 10,
    shortLabel: 'Neon',
    modelName: 'Gemini Neon',
    modelId: 'gemini-4-neon',
    releaseDate: '2026-11-18',
    access: 'public',
    availabilityLabel: 'Pro / Ultra / Team / Enterprise · 默认主力',
    roleLabel: '均衡前沿与默认规划模型 (Default Planner)',
    thinkingLevels: ['Low', 'Medium', 'High (默认)', 'Extra (xhigh)'],
    contextWindow: '1M Unified Tokens (Antigravity 512K)',
    summaryZh: '兼顾深度多步推理与低延迟吞吐的旗舰主力模型，担任 Orchestrator 默认规划器。',
    tileClass:
      'border-blue-400/80 bg-gradient-to-br from-blue-500/35 via-indigo-500/25 to-slate-900/95 text-blue-50 shadow-[0_0_24px_rgba(96,165,250,0.38)] hover:border-blue-300 hover:shadow-[0_0_32px_rgba(96,165,250,0.55)]',
    dotClass: 'bg-blue-300 shadow-[0_0_10px_rgba(147,197,253,0.95)]',
    pillClass:
      'border-blue-400/50 bg-blue-500/15 text-blue-100 hover:border-blue-300 hover:bg-blue-500/25',
  },
  {
    atomicNumber: 18,
    shortLabel: 'Argon',
    modelName: 'Gemini Argon',
    modelId: 'gemini-4-argon',
    releaseDate: '2026-10-13',
    access: 'enterprise',
    availabilityLabel: 'Gemini Enterprise / GCP',
    roleLabel: '企业级高复杂度推理先驱模型 (Enterprise Planner)',
    thinkingLevels: ['Low', 'Medium', 'High'],
    contextWindow: '1M Unified Tokens',
    summaryZh: '元素命名系列首发前沿推理模型，专攻高复杂度软件工程与知识工作，曾自主构建著名的 3D 元素周期表演示。',
    tileClass:
      'border-indigo-400/75 bg-gradient-to-br from-indigo-500/30 via-purple-500/20 to-slate-900/95 text-indigo-50 shadow-[0_0_22px_rgba(129,140,248,0.32)] hover:border-indigo-300 hover:shadow-[0_0_28px_rgba(129,140,248,0.48)]',
    dotClass: 'bg-indigo-300 shadow-[0_0_10px_rgba(165,180,252,0.95)]',
    pillClass:
      'border-indigo-400/50 bg-indigo-500/15 text-indigo-100 hover:border-indigo-300 hover:bg-indigo-500/25',
  },
  {
    atomicNumber: 22,
    shortLabel: 'Titanium',
    modelName: 'Gemini Titanium',
    modelId: 'Fairwind Beacon (受限授权)',
    releaseDate: '2026-12-16',
    access: 'restricted',
    availabilityLabel: '受限访问 · Fairwind Beacon',
    roleLabel: '专精网络安全防御前沿模型 (Cyber Defense)',
    thinkingLevels: ['专有安全推理配额'],
    contextWindow: '未公开 (受限安全部署)',
    summaryZh: '面向关键基础设施与授权安全合作伙伴的网络安全专精前沿模型，用于漏洞挖掘、自动补丁修复与红队测试。',
    tileClass:
      'border-amber-400/75 bg-gradient-to-br from-amber-500/30 via-orange-500/20 to-slate-900/95 text-amber-50 shadow-[0_0_22px_rgba(251,191,36,0.30)] hover:border-amber-300 hover:shadow-[0_0_28px_rgba(251,191,36,0.46)]',
    dotClass: 'bg-amber-300 shadow-[0_0_10px_rgba(252,211,77,0.95)]',
    pillClass:
      'border-amber-400/50 bg-amber-500/15 text-amber-100 hover:border-amber-300 hover:bg-amber-500/25',
  },
];

const GEMINI_MODEL_BY_NUMBER: ReadonlyMap<number, GeminiElementModel> = new Map(
  RELEASED_GEMINI_MODELS.map((model) => [model.atomicNumber, model]),
);

export type ReleasedPeriodicCell = {
  readonly kind: 'released';
  readonly element: ChemicalElement;
  readonly model: GeminiElementModel;
};

export type PeriodicCell =
  | ReleasedPeriodicCell
  | { readonly kind: 'unreleased'; readonly element: ChemicalElement };

export const PERIODIC_CELLS: readonly PeriodicCell[] = ELEMENTS.map((element): PeriodicCell => {
  const model = GEMINI_MODEL_BY_NUMBER.get(element.number);
  if (model !== undefined) {
    return { kind: 'released', element, model };
  }
  return { kind: 'unreleased', element };
});

export const RELEASED_CELLS: readonly ReleasedPeriodicCell[] = PERIODIC_CELLS.filter(
  (cell): cell is ReleasedPeriodicCell => cell.kind === 'released',
);

const initialSelectedCell = PERIODIC_CELLS.find(
  (cell) => cell.element.number === DEFAULT_SELECTED_ATOMIC_NUMBER,
);

if (initialSelectedCell === undefined) {
  throw new Error(`Missing default periodic cell: ${DEFAULT_SELECTED_ATOMIC_NUMBER}`);
}

export const DEFAULT_SELECTED_CELL: PeriodicCell = initialSelectedCell;
