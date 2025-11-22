
'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { SplashScreen } from '@/components/dashboard/splash-screen';

// Dynamically import the dashboard page without SSR
const DashboardPageWithNoSSR = dynamic(
  () => import('@/components/dashboard/dashboard-page'),
  { ssr: false }
);

export default function DashboardPage() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2000); // Show splash for 2 seconds

    return () => clearTimeout(timer);
  }, []);


  if (showSplash) {
    return <SplashScreen />;
  }

  return <DashboardPageWithNoSSR />;
}
