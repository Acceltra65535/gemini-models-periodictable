import '../styles.css';
import type { ReactNode } from 'react';
import { THEME_INIT_SCRIPT } from '../data/theme';

type RootLayoutProps = { children: ReactNode };

export default async function RootLayout({ children }: RootLayoutProps) {
  return (
    <div className="min-h-svh bg-white text-slate-900 antialiased transition-colors selection:bg-[#e4edfe] selection:text-[#3252ea] dark:bg-[#0f1117] dark:text-slate-100 dark:selection:bg-[#1e2a4a] dark:selection:text-[#93b4ff]">
      <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      <meta
        name="description"
        content="Gemini models elemental periodic table featuring all 118 IUPAC elements and highlighting the 6 released Gemini element models."
      />
      <link rel="icon" type="image/png" href="/images/favicon.png" />
      <main className="mx-auto max-w-[1400px] px-4 py-5 sm:px-6 sm:py-6">{children}</main>
    </div>
  );
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const;
};
