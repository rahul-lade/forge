'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';

const ErrorBoundary = ({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) => {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="flex flex-col items-center justify-center p-8 text-center min-h-[50vh]">
            <h2 className="text-2xl font-bold mb-4 text-white">Something went wrong!</h2>
            <p className="text-zinc-400 mb-6">{error.message || 'Failed to load AI Coach.'}</p>
            <Button
                onClick={() => reset()}
                variant="default"
            >
                Try again
            </Button>
        </div>
    );
};

export default ErrorBoundary;
