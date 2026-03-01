import { type MuscleGroup, type WorkoutStatus } from '@/generated/prisma/client/client';

// ─── DATABASE RESULT SHAPES ──────────────────────

export interface IExerciseData {
    id: string;
    name: string;
    muscleGroup: MuscleGroup;
    equipment: string | null;
    instructions: string | null;
}

export interface IWorkoutSetData {
    id: string;
    setNumber: number;
    reps: number;
    weight: number;
    rpe: number | null;
    isPersonalRecord: boolean;
    notes: string | null;
    exerciseId: string;
    exercise: IExerciseData;
}

export interface IWorkoutData {
    id: string;
    name: string;
    status: WorkoutStatus;
    notes: string | null;
    duration: number | null;
    startedAt: Date;
    completedAt: Date | null;
    sets: Array<IWorkoutSetData>;
}

export interface IWorkoutListItem {
    id: string;
    name: string;
    status: WorkoutStatus;
    duration: number | null;
    startedAt: Date;
    completedAt: Date | null;
    _count: { sets: number };
    sets: Array<{
        exercise: { muscleGroup: MuscleGroup };
        isPersonalRecord: boolean;
    }>;
}

export interface ITemplateData {
    id: string;
    name: string;
    description: string | null;
    muscleGroups: Array<MuscleGroup>;
    exercises: Array<{
        id: string;
        order: number;
        defaultSets: number;
        defaultReps: number;
        defaultWeight: number | null;
        restSeconds: number;
        exercise: IExerciseData;
    }>;
}

// ─── ACTIVE WORKOUT (CLIENT STATE) ──────────────

export interface IActiveSet {
    id: string;
    setNumber: number;
    reps: number;
    weight: number;
    rpe: number | null;
    isCompleted: boolean;
    isPersonalRecord: boolean;
}

export interface IActiveExercise {
    id: string;
    exerciseId: string;
    name: string;
    muscleGroup: MuscleGroup;
    equipment: string | null;
    sets: Array<IActiveSet>;
    restSeconds: number;
}

export interface IActiveWorkout {
    id: string | null;
    name: string;
    templateId: string | null;
    exercises: Array<IActiveExercise>;
    startedAt: Date;
    isActive: boolean;
}
