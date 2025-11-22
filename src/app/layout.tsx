
'use client';

import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { Header } from '@/components/dashboard/header';
import * as React from 'react';
import { AppProvider } from '@/context/app-context';
import { ThemeProvider } from '@/components/theme-provider';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>Mintable</title>
        <meta name="description" content="Take control of your personal finances." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <AppProvider>
          <ThemeProvider
              attribute="class"
              defaultTheme="system"
              enableSystem
              disableTransitionOnChange
          >
              <div className="flex min-h-screen w-full flex-col bg-background">
              <Header />
              <main className="flex-1 p-4 sm:p-6 md:p-8">
                  {children}
              </main>
              </div>
              <Toaster />
          </ThemeProvider>
        </AppProvider>
      </body>
    </html>
  );
}
