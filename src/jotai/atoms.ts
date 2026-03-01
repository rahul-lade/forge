import { atom } from 'jotai';
import { type IActiveWorkout } from '@/interfaces/workout';

// ─── WORKOUT TRACKER ─────────────────────────────

export const activeWorkoutAtom = atom<IActiveWorkout | null>(null);

export const restTimerAtom = atom<{
    isActive: boolean;
    remainingSeconds: number;
    initialSeconds: number;
    lastTick: number; // For background accurate tick calculation
}>({
    isActive: false,
    remainingSeconds: 0,
    initialSeconds: 90,
    lastTick: 0,
});

export const isRestTimerMinimizedAtom = atom<boolean>(false);

// ─── OFFLINE SYNC ────────────────────────────────

export const offlineQueueAtom = atom<Array<{ id: string; action: string; payload: unknown }>>([]);
export const isOfflineHandlingAtom = atom<boolean>(false);
