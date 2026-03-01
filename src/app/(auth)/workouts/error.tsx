'use client';

import { useEffect } from 'react';
import { AlertCircle, RefreshCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Optionally log to Sentry
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 p-6 text-center">
      <div className="h-16 w-16 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center">
        <AlertCircle className="h-8 w-8" />
      </div>
      <h2 className="text-2xl font-bold tracking-tight text-white">Something went wrong</h2>
      <p className="text-muted-foreground max-w-md">
        We couldn&apos;t load your workout history. This might be a temporary issue.
      </p>
      <Button onClick={() => reset()} className="mt-4 gap-2 bg-forge-orange text-white hover:bg-forge-orange/90">
        <RefreshCcw className="h-4 w-4" />
        Try again
      </Button>
    </div>
  );
}
