
"use client";
import dynamic from 'next/dynamic';

const SavingsPageWithNoSSR = dynamic(
  () => import('@/components/savings/savings-page'),
  { ssr: false }
);

export default function SavingsPage() {
  return <SavingsPageWithNoSSR />;
}
