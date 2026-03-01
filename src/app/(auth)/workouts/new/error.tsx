'use client';

import { useEffect } from 'react';
import { AlertCircle, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { ROUTES } from '@/constants/appConstants';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();

  useEffect(() => {
    // Optionally log to Sentry
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 p-6 text-center">
      <div className="h-16 w-16 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center">
        <AlertCircle className="h-8 w-8" />
      </div>
      <h2 className="text-2xl font-bold tracking-tight text-white">Couldn&apos;t load templates</h2>
      <p className="text-muted-foreground max-w-md">
        We ran into an issue loading the workout data.
      </p>
      <div className="flex items-center gap-4 mt-4">
        <Button variant="outline" onClick={() => router.push(ROUTES.WORKOUTS)} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Go Back
        </Button>
        <Button onClick={() => reset()} className="bg-forge-orange text-white hover:bg-forge-orange/90">
          Try again
        </Button>
      </div>
    </div>
  );
}
