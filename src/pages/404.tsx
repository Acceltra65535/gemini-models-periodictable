import { Link } from 'waku';

export default async function NotFoundPage() {
  return (
    <>
      <title>页面未找到 · Gemini Models 元素周期表</title>
      <div className="py-16 text-center">
        <p className="font-mono text-sm font-semibold text-[#3252ea]">404</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">页面未找到</h1>
        <p className="mt-3 text-sm text-slate-500">
          请求的路径不存在，请返回元素周期表首页。
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center rounded-full bg-[#e4edfe] px-4 py-2 text-sm font-medium text-[#3252ea] transition-all hover:brightness-96"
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
