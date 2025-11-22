
"use client";
import dynamic from 'next/dynamic';

const StatisticsPageWithNoSSR = dynamic(
  () => import('@/components/statistics/statistics-page'),
  { ssr: false }
);

export default function StatisticsPage() {
  return <StatisticsPageWithNoSSR />;
}
