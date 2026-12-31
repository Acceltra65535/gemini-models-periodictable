import { Link } from 'waku';

export default async function NotFoundPage() {
  return (
    <>
      <title>页面未找到 · Gemini Models 元素周期表</title>
      <meta name="robots" content="noindex" />
      <div className="py-16 text-center 3xl:py-24 4xl:py-32">
        <p className="font-mono text-sm font-semibold text-[#3252ea] 3xl:text-base 4xl:text-xl dark:text-[#93b4ff]">
          404
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 3xl:text-4xl 4xl:text-5xl dark:text-slate-100">
          页面未找到
        </h1>
        <p className="mt-3 text-sm text-slate-500 3xl:text-base 4xl:text-xl dark:text-slate-400">
          请求的路径不存在，请返回元素周期表首页。
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center rounded-full bg-[#e4edfe] px-4 py-2 text-sm font-medium text-[#3252ea] transition-all hover:brightness-96 3xl:px-5 3xl:py-2.5 3xl:text-base 4xl:px-6 4xl:py-3 4xl:text-xl dark:bg-[#18233d] dark:text-[#93b4ff] dark:hover:brightness-115"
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
