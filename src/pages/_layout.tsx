import '../styles.css';
import type { ReactNode } from 'react';
import { Footer } from '../components/footer';
import { THEME_INIT_SCRIPT } from '../data/theme';

type RootLayoutProps = { children: ReactNode };

export default async function RootLayout({ children }: RootLayoutProps) {
  return (
    <div className="flex min-h-svh flex-col bg-white font-sans text-slate-900 antialiased transition-colors selection:bg-[#e4edfe] selection:text-[#3252ea] dark:bg-[#0f1117] dark:text-slate-100 dark:selection:bg-[#1e2a4a] dark:selection:text-[#93b4ff]">
      <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      <meta
        name="description"
        content="Gemini models elemental periodic table featuring all 118 IUPAC elements and highlighting the 6 released Gemini element models."
      />
      <link rel="icon" type="image/png" href="/images/favicon.png" />
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 pt-5 pb-2 sm:px-6 sm:pt-6">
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
