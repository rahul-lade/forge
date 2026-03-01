'use server';

import { revalidatePath } from 'next/cache';

import { auth } from '@/server/auth';
import { prisma } from '@/lib/prisma';
import { isPersonalRecord } from '@/helpers/prDetector';
import {
    type StartWorkoutInput,
    type LogSetInput,
    type CompleteWorkoutInput,
    type DeleteWorkoutInput,
    startWorkoutSchema,
    logSetSchema,
    completeWorkoutSchema,
    deleteWorkoutSchema,
} from '@/utils/validators/workoutSchema';

export const getExercises = async () => {
    try {
        const exercises = await prisma.exercise.findMany({
            orderBy: [{ muscleGroup: 'asc' }, { name: 'asc' }],
        });
        return { success: true, data: exercises };
    } catch (error) {
        console.error('getExercises error:', error);
        return { success: false, error: 'Failed to fetch exercises' };
    }
};

export const getWorkoutTemplates = async () => {
    try {
        const templates = await prisma.workoutTemplate.findMany({
            where: { OR: [{ isPublic: true }] }, // In the future, add user-specific templates
            include: {
                exercises: {
                    include: { exercise: true },
                    orderBy: { order: 'asc' },
                },
            },
        });
        return { success: true, data: templates };
    } catch (error) {
        console.error('getWorkoutTemplates error:', error);
        return { success: false, error: 'Failed to fetch templates' };
    }
};

export const startWorkout = async (input: StartWorkoutInput) => {
    try {
        const session = await auth();
        if (!session?.user?.id) throw new Error('Unauthorized');

        const parsed = startWorkoutSchema.parse(input);

        const workout = await prisma.workout.create({
            data: {
                userId: session.user.id,
                name: parsed.name,
                templateId: parsed.templateId,
            },
            include: { sets: true },
        });

        revalidatePath('/workouts');
        revalidatePath('/dashboard');
        return { success: true, data: workout };
    } catch (error) {
        console.error('startWorkout error:', error);
        return { success: false, error: 'Failed to start workout' };
    }
};

export const logSet = async (input: LogSetInput) => {
    try {
        const session = await auth();
        if (!session?.user?.id) throw new Error('Unauthorized');

        const parsed = logSetSchema.parse(input);

        // Get historical sets for PR detection
        const historySets = await prisma.workoutSet.findMany({
            where: {
                workout: { userId: session.user.id, status: 'COMPLETED' },
                exerciseId: parsed.exerciseId,
            },
            select: { weight: true, reps: true },
        });

        const isPR = isPersonalRecord({ weight: parsed.weight, reps: parsed.reps }, historySets);

        const set = await prisma.workoutSet.create({
            data: {
                ...parsed,
                isPersonalRecord: isPR,
            },
            include: { exercise: true },
        });

        revalidatePath(`/workouts/${parsed.workoutId}`, 'page');
        return { success: true, data: set };
    } catch (error) {
        console.error('logSet error:', error);
        return { success: false, error: 'Failed to log set' };
    }
};

export const completeWorkout = async (input: CompleteWorkoutInput) => {
    try {
        const session = await auth();
        if (!session?.user?.id) throw new Error('Unauthorized');

        const parsed = completeWorkoutSchema.parse(input);

        const workout = await prisma.workout.findUnique({
            where: { id: parsed.workoutId },
        });

        if (!workout || workout.userId !== session.user.id) throw new Error('Not found');

        const durationRaw = Math.round((new Date().getTime() - workout.startedAt.getTime()) / 60000);
        const duration = Math.max(1, durationRaw);

        const updated = await prisma.workout.update({
            where: { id: parsed.workoutId },
            data: {
                status: 'COMPLETED',
                completedAt: new Date(),
                duration,
                notes: parsed.notes,
            },
        });

        revalidatePath('/workouts');
        revalidatePath('/dashboard');
        return { success: true, data: updated };
    } catch (error) {
        console.error('completeWorkout error:', error);
        return { success: false, error: 'Failed to complete workout' };
    }
};

export const getWorkouts = async (page = 1, limit = 20) => {
    try {
        const session = await auth();
        if (!session?.user?.id) throw new Error('Unauthorized');

        const skip = (page - 1) * limit;

        const [workouts, total] = await Promise.all([
            prisma.workout.findMany({
                where: { userId: session.user.id },
                orderBy: { startedAt: 'desc' },
                skip,
                take: limit,
                include: {
                    _count: { select: { sets: true } },
                    sets: {
                        select: {
                            isPersonalRecord: true,
                            exercise: { select: { muscleGroup: true } },
                        },
                    },
                },
            }),
            prisma.workout.count({ where: { userId: session.user.id } }),
        ]);

        return { success: true, data: { workouts, total, page, totalPages: Math.ceil(total / limit) } };
    } catch (error) {
        console.error('getWorkouts error:', error);
        return { success: false, error: 'Failed to fetch workouts' };
    }
};

export const getWorkoutById = async (id: string) => {
    try {
        const session = await auth();
        if (!session?.user?.id) throw new Error('Unauthorized');

        const workout = await prisma.workout.findUnique({
            where: { id },
            include: {
                sets: {
                    include: { exercise: true },
                    orderBy: [{ exerciseId: 'asc' }, { setNumber: 'asc' }],
                },
            },
        });

        if (!workout || workout.userId !== session.user.id) throw new Error('Not found');

        return { success: true, data: workout };
    } catch (error) {
        console.error('getWorkoutById error:', error);
        return { success: false, error: 'Failed to fetch workout' };
    }
};

export const deleteWorkout = async (input: DeleteWorkoutInput) => {
    try {
        const session = await auth();
        if (!session?.user?.id) throw new Error('Unauthorized');

        const parsed = deleteWorkoutSchema.parse(input);

        const workout = await prisma.workout.findUnique({
            where: { id: parsed.workoutId },
        });

        if (!workout || workout.userId !== session.user.id) throw new Error('Not found');

        await prisma.workout.delete({ where: { id: parsed.workoutId } });

        revalidatePath('/workouts');
        revalidatePath('/dashboard');
        return { success: true };
    } catch (error) {
        console.error('deleteWorkout error:', error);
        return { success: false, error: 'Failed to delete workout' };
    }
};
