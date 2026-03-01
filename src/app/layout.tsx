import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';

import Providers from './providers';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Forge — AI-Powered Fitness OS',
  description: 'Forge your body and discipline. Track workouts, meals, and progress with AI-powered intelligence.',
  keywords: ['fitness', 'workout tracker', 'meal tracker', 'AI coach', 'gym'],
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`} suppressHydrationWarning>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
};

export default RootLayout;
