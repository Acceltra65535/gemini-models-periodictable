import '../styles.css';
import type { ReactNode } from 'react';
import { Footer } from '../components/footer';
import { THEME_INIT_SCRIPT } from '../data/theme';

type RootLayoutProps = { children: ReactNode };

export default async function RootLayout({ children }: RootLayoutProps) {
  return (
    <div className="flex min-h-svh flex-col bg-white font-sans text-slate-900 antialiased transition-colors selection:bg-[#e4edfe] selection:text-[#3252ea] dark:bg-[#0f1117] dark:text-slate-100 dark:selection:bg-[#1e2a4a] dark:selection:text-[#93b4ff]">
      <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      <meta name="theme-color" media="(prefers-color-scheme: light)" content="#ffffff" />
      <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0f1117" />
      <meta property="og:site_name" content="Gemini Models 元素周期表" />
      <meta property="og:locale" content="zh_CN" />
      <meta property="og:type" content="website" />
      <meta property="og:image" content="https://gemini.heyzp.com/og-image.png" />
      <meta property="og:image:secure_url" content="https://gemini.heyzp.com/og-image.png" />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta
        property="og:image:alt"
        content="Gemini Models 元素周期表预览图，展示 118 个化学元素并高亮 H、He、C、Ne、Ar、Ti 六款已发布模型"
      />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:domain" content="gemini.heyzp.com" />
      <meta name="twitter:image" content="https://gemini.heyzp.com/og-image.png" />
      <meta
        name="twitter:image:alt"
        content="Gemini Models 元素周期表预览图，高亮 H、He、C、Ne、Ar、Ti 六款已发布模型"
      />
      <link rel="icon" type="image/png" href="/images/favicon.png" />
      <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-3.5 pt-4 pb-2 sm:px-6 sm:pt-6 3xl:max-w-[2160px] 3xl:px-12 3xl:pt-10 4xl:max-w-[3200px] 4xl:px-16 4xl:pt-14">
        {children}
      </main>
      <Footer />
    </div>
  );
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const;
};
