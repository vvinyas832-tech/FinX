
'use client';

import { CircleDollarSign } from 'lucide-react';

export function SplashScreen() {
  return (
    <div className="flex h-[calc(100vh-10rem)] w-full flex-col items-center justify-center gap-4">
      <CircleDollarSign className="h-24 w-24 animate-bounce text-primary" />
      <h1 className="text-4xl font-bold tracking-tight text-foreground">
        Welcome
      </h1>
    </div>
  );
}
