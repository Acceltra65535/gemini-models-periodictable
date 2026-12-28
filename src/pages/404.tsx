import { Link } from 'waku';

export default async function NotFoundPage() {
  return (
    <>
      <title>页面未找到 · Gemini Models 元素周期表</title>
      <div className="py-16 text-center">
        <p className="font-mono text-sm font-semibold text-cyan-300">404</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-white">页面未找到</h1>
        <p className="mt-3 text-sm text-slate-400">
          请求的路径不存在，请返回元素周期表首页。
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center rounded-full border border-cyan-400/50 bg-cyan-500/15 px-4 py-2 text-sm font-medium text-cyan-100 transition-colors hover:border-cyan-300 hover:bg-cyan-500/25"
        >
          返回首页
        </Link>
      </div>
    </>
  );
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const;
};
