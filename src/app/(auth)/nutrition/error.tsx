'use client';

import { AlertCircle } from 'lucide-react';

const NutritionError = ({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center h-[50vh]">
      <AlertCircle className="w-12 h-12 text-destructive mb-4" />
      <h2 className="text-xl font-bold mb-2">Failed to load nutrition data</h2>
      <p className="text-foreground/60 mb-6">{error.message || 'Something went wrong while fetching your meals.'}</p>
      <button
        onClick={reset}
        className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
      >
        Try again
      </button>
    </div>
  );
};

export default NutritionError;
