import '../styles.css';
import type { ReactNode } from 'react';

type RootLayoutProps = { children: ReactNode };

export default async function RootLayout({ children }: RootLayoutProps) {
  return (
    <div className="min-h-svh bg-white text-slate-900 antialiased selection:bg-[#e4edfe] selection:text-[#3252ea]">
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
