import { z } from 'zod';

import { MAX_WORKOUT_SETS } from '@/constants/appConstants';

// ─── SET LOGGING ─────────────────────────────────

export const logSetSchema = z.object({
    workoutId: z.string().cuid(),
    exerciseId: z.string().cuid(),
    setNumber: z.number().int().min(1).max(MAX_WORKOUT_SETS),
    reps: z.number().int().min(1).max(999),
    weight: z.number().min(0).max(9999),
    rpe: z.number().min(1).max(10).nullable().optional(),
    notes: z.string().max(500).nullable().optional(),
});

export type LogSetInput = z.infer<typeof logSetSchema>;

// ─── WORKOUT CREATION ────────────────────────────

export const startWorkoutSchema = z.object({
    name: z.string().min(1).max(100),
    templateId: z.string().cuid().nullable().optional(),
});

export type StartWorkoutInput = z.infer<typeof startWorkoutSchema>;

// ─── WORKOUT COMPLETION ──────────────────────────

export const completeWorkoutSchema = z.object({
    workoutId: z.string().cuid(),
    notes: z.string().max(2000).nullable().optional(),
});

export type CompleteWorkoutInput = z.infer<typeof completeWorkoutSchema>;

// ─── WORKOUT DELETION ────────────────────────────

export const deleteWorkoutSchema = z.object({
    workoutId: z.string().cuid(),
});

export type DeleteWorkoutInput = z.infer<typeof deleteWorkoutSchema>;
