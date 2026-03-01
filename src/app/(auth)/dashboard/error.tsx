'use client';

import { Button } from '@/components/ui/button';

const error = ({
  error: err,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) => {
  return (
    <div className="flex flex-col items-center justify-center gap-4 min-h-[400px]">
      <h2 className="text-xl font-semibold">Something went wrong</h2>
      <p className="text-muted-foreground text-sm">{err.message}</p>
      <Button onClick={reset} variant="outline">
        Try again
      </Button>
    </div>
  );
};

export default error;
