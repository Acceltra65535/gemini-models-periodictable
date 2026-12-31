import { PeriodicTable } from '../components/periodic-table';

export default async function HomePage() {
  return (
    <>
      <title>Gemini Models 元素周期表</title>
      <PeriodicTable />
    </>
  );
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const;
};
