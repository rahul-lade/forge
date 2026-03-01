'use client';

import { useEffect, useState } from 'react';
import { useAtom } from 'jotai';
import { Minimize2, Maximize2, X, Plus, Minus } from 'lucide-react';

import { restTimerAtom, isRestTimerMinimizedAtom } from '@/jotai/atoms';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export const formatTime = (seconds: number) => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
};

const RestTimer = () => {
  const [timer, setTimer] = useAtom(restTimerAtom);
  const [isMinimized, setIsMinimized] = useAtom(isRestTimerMinimizedAtom);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!timer.isActive || timer.remainingSeconds <= 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => {
        const now = Date.now();
        const delta = Math.floor((now - prev.lastTick) / 1000);
        
        if (delta >= 1) {
          const newRemaining = Math.max(0, prev.remainingSeconds - delta);
          if (newRemaining === 0) {
            // Play sound? (could add Web Audio API here later)
            return { ...prev, isActive: false, remainingSeconds: 0, lastTick: now };
          }
          return { ...prev, remainingSeconds: newRemaining, lastTick: now };
        }
        return prev;
      });
    }, 250); // Tick 4 times a second for better precision catching Background tabs

    return () => clearInterval(interval);
  }, [timer.isActive, timer.remainingSeconds, setTimer]);

  if (!mounted || (!timer.isActive && timer.remainingSeconds === 0)) return null;

  const progress = (timer.remainingSeconds / timer.initialSeconds) * 100;
  const isWarning = timer.remainingSeconds <= 10 && timer.remainingSeconds > 0;

  const handleAdjustTime = (seconds: number) => {
    setTimer((prev) => ({
      ...prev,
      initialSeconds: Math.max(10, prev.initialSeconds + seconds),
      remainingSeconds: Math.max(0, prev.remainingSeconds + seconds),
    }));
  };

  const handleClose = () => {
    setTimer({ isActive: false, remainingSeconds: 0, initialSeconds: 90, lastTick: 0 });
  };

  if (isMinimized) {
    return (
      <div 
        onClick={() => setIsMinimized(false)}
        className={cn(
          "fixed bottom-20 right-4 sm:bottom-6 sm:right-6 bg-black/80 backdrop-blur-md rounded-full shadow-2xl border flex items-center gap-3 px-4 py-2 cursor-pointer transition-all hover:scale-105 z-50",
          isWarning ? "border-amber-500/50" : "border-white/10"
        )}
      >
        <div className="relative h-4 w-4 shrink-0">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="2" fill="none" className="text-white/10" />
            <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="2" fill="none"
              strokeDasharray={2 * Math.PI * 7}
              strokeDashoffset={2 * Math.PI * 7 * (1 - progress / 100)}
              className={cn("transition-all duration-1000", isWarning ? "text-amber-500" : "text-forge-orange")}
            />
          </svg>
        </div>
        <span className={cn("font-mono font-bold text-sm", isWarning ? "text-amber-500" : "text-white")}>
          {formatTime(timer.remainingSeconds)}
        </span>
        <Maximize2 className="h-3 w-3 text-muted-foreground ml-1" />
      </div>
    );
  }

  return (
    <div className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 bg-black/90 backdrop-blur-md rounded-2xl shadow-2xl border border-white/10 w-72 flex flex-col p-4 z-50 animate-in slide-in-from-bottom-5">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-semibold text-sm text-white">Rest Timer</h4>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-white" onClick={() => setIsMinimized(true)}>
            <Minimize2 className="h-3 w-3" />
          </Button>
          <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-red-400" onClick={handleClose}>
            <X className="h-3 w-3" />
          </Button>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center py-4">
        <div className="relative h-32 w-32 flex items-center justify-center">
          <svg className="absolute inset-0 w-full h-full transform -rotate-90">
            <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="4" fill="none" className="text-white/10" />
            <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="4" fill="none"
              strokeDasharray={2 * Math.PI * 60}
              strokeDashoffset={2 * Math.PI * 60 * (1 - progress / 100)}
              className={cn("transition-all duration-1000", isWarning ? "text-amber-500" : "text-forge-orange")}
            />
          </svg>
          <span className={cn(
            "font-mono text-4xl font-bold transition-colors", 
            isWarning ? "text-amber-500" : "text-white",
            timer.remainingSeconds === 0 && "animate-pulse"
          )}>
            {formatTime(timer.remainingSeconds)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-4">
        <Button variant="secondary" size="sm" onClick={() => handleAdjustTime(-15)} className="gap-1 bg-white/5 hover:bg-white/10 border border-white/5">
          <Minus className="h-3 w-3" /> 15s
        </Button>
        <Button variant="secondary" size="sm" onClick={() => handleAdjustTime(15)} className="gap-1 bg-white/5 hover:bg-white/10 border border-white/5">
          <Plus className="h-3 w-3" /> 15s
        </Button>
      </div>
    </div>
  );
};

export default RestTimer;
