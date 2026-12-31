import { PeriodicTable } from '../components/periodic-table';

export default async function HomePage() {
  return (
    <>
      <title>Gemini Models 元素周期表</title>
      <link rel="canonical" href="https://gemini.heyzp.com/" />
      <meta
        name="description"
        content="收录全部 118 个 IUPAC 化学元素的扁平化交互周期表，高亮展示已发布的 Hydrogen、Helium、Carbon、Neon、Argon、Titanium 六款 Google Gemini 元素模型。"
      />
      <meta property="og:url" content="https://gemini.heyzp.com/" />
      <meta property="og:title" content="Gemini Models 元素周期表 · 已点亮 6 / 118" />
      <meta
        property="og:description"
        content="收录全部 118 个 IUPAC 化学元素的扁平化交互周期表，高亮展示已发布的 Hydrogen (H)、Helium (He)、Carbon (C)、Neon (Ne)、Argon (Ar)、Titanium (Ti) 六款 Gemini 模型。"
      />
      <meta name="twitter:url" content="https://gemini.heyzp.com/" />
      <meta name="twitter:title" content="Gemini Models 元素周期表 · 已点亮 6 / 118" />
      <meta
        name="twitter:description"
        content="收录全部 118 个 IUPAC 化学元素的扁平化交互周期表，高亮展示已发布的 Hydrogen、Helium、Carbon、Neon、Argon、Titanium 六款 Gemini 模型。"
      />
      <PeriodicTable />
    </>
  );
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const;
};
