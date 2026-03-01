'use client';

import { Flame } from 'lucide-react';

import { Button } from '@/components/ui/button';

const GlobalError = ({
  error: err,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) => {
  return (
    <div className="flex flex-col items-center justify-center gap-6 min-h-screen bg-background">
      <Flame className="w-12 h-12 text-destructive" />
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="text-muted-foreground text-sm max-w-md text-center">{err.message}</p>
      <Button onClick={reset} variant="outline">
        Try again
      </Button>
    </div>
  );
};

export default GlobalError;
