import { PeriodicTable } from '../components/periodic-table';

export default async function HomePage() {
  return (
    <>
      <title>Gemini Models 元素周期表</title>
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Gemini Models 元素周期表
        </h1>
        <p className="mt-1.5 text-sm text-slate-400">
          完整收录 118 个 IUPAC 化学元素，并高亮截至 2026 年 12 月已正式发布的 6 款元素命名 Gemini 模型。
        </p>
      </div>
      <PeriodicTable />
    </>
  );
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const;
};
