import '../styles.css';
import type { ReactNode } from 'react';
import { Link } from 'waku';

type RootLayoutProps = { children: ReactNode };

export default async function RootLayout({ children }: RootLayoutProps) {
  return (
    <div className="min-h-svh bg-slate-950 text-slate-100 antialiased selection:bg-cyan-400/30 selection:text-cyan-100">
      <meta
        name="description"
        content="Gemini models elemental periodic table featuring all 118 IUPAC elements and highlighting the 6 released Gemini element models."
      />
      <link rel="icon" type="image/png" href="/images/favicon.png" />
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between gap-4 border-b border-slate-800/80 py-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-slate-100 hover:text-white"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,0.95)]" />
            <span>Gemini Models Periodic Table</span>
          </Link>
          <span className="rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1 text-xs font-medium text-slate-300 tabular-nums">
            118 Elements · 6 Released
          </span>
        </header>
        <main className="py-6 sm:py-8">{children}</main>
      </div>
    </div>
  );
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const;
};
