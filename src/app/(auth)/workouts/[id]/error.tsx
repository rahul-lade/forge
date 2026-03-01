'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/constants/appConstants';

export default function ErrorBoundary({
  error,
// eslint-disable-next-line @typescript-eslint/no-unused-vars
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 p-6 text-center">
      <div className="h-16 w-16 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center">
        <AlertCircle className="h-8 w-8" />
      </div>
      <h2 className="text-2xl font-bold tracking-tight text-white">Workout Not Found</h2>
      <p className="text-muted-foreground max-w-md">
        We couldn&apos;t load this workout. It might have been deleted or the link is invalid.
      </p>
      <div className="flex items-center gap-4 mt-4">
        <Button variant="outline" onClick={() => router.push(ROUTES.WORKOUTS)} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to History
        </Button>
      </div>
    </div>
  );
}
