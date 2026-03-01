// prisma/seed.ts
// Seeds the database with exercise library and default workout templates.
// Run: npx prisma db seed

import { PrismaClient } from '../src/generated/prisma/client/client';
import { PrismaPg } from '@prisma/adapter-pg';
import 'dotenv/config';

import { EXERCISE_LIBRARY } from '../src/constants/exercises';
import { INDIAN_FOOD_LIBRARY } from '../src/constants/foods';

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL,
});
const prisma = new PrismaClient({ adapter });

const seedExercises = async () => {
    console.log('🏋️ Seeding exercises...');

    const exercises = EXERCISE_LIBRARY.map((ex) => ({
        name: ex.name,
        muscleGroup: ex.muscleGroup as 'CHEST' | 'BACK' | 'SHOULDERS' | 'BICEPS' | 'TRICEPS' | 'LEGS' | 'CORE' | 'CARDIO' | 'FULL_BODY',
        equipment: ex.equipment,
        instructions: ex.instructions,
    }));

    // Upsert to avoid duplicates on re-seed
    const results = await Promise.all(
        exercises.map((ex) =>
            prisma.exercise.upsert({
                where: { name: ex.name },
                update: { muscleGroup: ex.muscleGroup, equipment: ex.equipment, instructions: ex.instructions },
                create: ex,
            })
        )
    );

    console.log(`  ✅ ${results.length} exercises seeded`);
    return results;
};

const seedTemplates = async () => {
    console.log('📋 Seeding workout templates...');

    const templates = [
        {
            name: 'Push Day',
            description: 'Chest, shoulders, and triceps. Classic push movement pattern.',
            muscleGroups: ['CHEST', 'SHOULDERS', 'TRICEPS'] as Array<'CHEST' | 'SHOULDERS' | 'TRICEPS'>,
            exercises: [
                { name: 'Barbell Bench Press', sets: 4, reps: 8, rest: 120 },
                { name: 'Incline Dumbbell Press', sets: 3, reps: 10, rest: 90 },
                { name: 'Overhead Press', sets: 3, reps: 10, rest: 90 },
                { name: 'Lateral Raise', sets: 3, reps: 15, rest: 60 },
                { name: 'Tricep Pushdown', sets: 3, reps: 12, rest: 60 },
                { name: 'Overhead Tricep Extension', sets: 3, reps: 12, rest: 60 },
            ],
        },
        {
            name: 'Pull Day',
            description: 'Back and biceps. All pulling movements.',
            muscleGroups: ['BACK', 'BICEPS'] as Array<'BACK' | 'BICEPS'>,
            exercises: [
                { name: 'Barbell Deadlift', sets: 3, reps: 5, rest: 180 },
                { name: 'Pull-Up', sets: 4, reps: 8, rest: 120 },
                { name: 'Barbell Bent-Over Row', sets: 3, reps: 10, rest: 90 },
                { name: 'Seated Cable Row', sets: 3, reps: 12, rest: 90 },
                { name: 'Face Pull', sets: 3, reps: 15, rest: 60 },
                { name: 'Barbell Curl', sets: 3, reps: 10, rest: 60 },
                { name: 'Hammer Curl', sets: 3, reps: 12, rest: 60 },
            ],
        },
        {
            name: 'Leg Day',
            description: 'Quads, hamstrings, glutes, and calves. Build the foundation.',
            muscleGroups: ['LEGS'] as Array<'LEGS'>,
            exercises: [
                { name: 'Barbell Back Squat', sets: 4, reps: 8, rest: 180 },
                { name: 'Romanian Deadlift', sets: 3, reps: 10, rest: 120 },
                { name: 'Leg Press', sets: 3, reps: 12, rest: 90 },
                { name: 'Bulgarian Split Squat', sets: 3, reps: 10, rest: 90 },
                { name: 'Leg Curl', sets: 3, reps: 12, rest: 60 },
                { name: 'Calf Raise', sets: 4, reps: 15, rest: 60 },
            ],
        },
    ];

    const results = await Promise.all(
        templates.map(async (tpl) => {
            // Delete existing template if re-seeding
            const existing = await prisma.workoutTemplate.findFirst({ where: { name: tpl.name, creatorId: null } });
            if (existing) {
                await prisma.workoutTemplate.delete({ where: { id: existing.id } });
            }

            // Resolve exercise IDs
            const exerciseRecords = await Promise.all(
                tpl.exercises.map((ex) => prisma.exercise.findUnique({ where: { name: ex.name } }))
            );

            return prisma.workoutTemplate.create({
                data: {
                    name: tpl.name,
                    description: tpl.description,
                    muscleGroups: tpl.muscleGroups,
                    isPublic: true,
                    creatorId: null,
                    exercises: {
                        create: tpl.exercises.map((ex, idx) => {
                            const exerciseRecord = exerciseRecords[idx];
                            if (!exerciseRecord) throw new Error(`Exercise not found: ${ex.name}`);
                            return {
                                exerciseId: exerciseRecord.id,
                                order: idx + 1,
                                defaultSets: ex.sets,
                                defaultReps: ex.reps,
                                restSeconds: ex.rest,
                            };
                        }),
                    },
                },
            });
        })
    );

    console.log(`  ✅ ${results.length} templates seeded`);
};

const seedFoods = async () => {
    console.log('🍛 Seeding Indian Food Database...');

    // Clear existing Indian foods to avoid duplicates on re-seed
    await prisma.foodItem.deleteMany({
        where: { isIndian: true }
    });

    const results = await Promise.all(
        INDIAN_FOOD_LIBRARY.map((food) =>
            prisma.foodItem.create({
                data: food,
            })
        )
    );

    console.log(`  ✅ ${results.length} Indian food items seeded`);
};

const main = async () => {
    console.log('🌱 Starting seed...\n');
    await seedExercises();
    await seedTemplates();
    await seedFoods();
    console.log('\n🎉 Seed complete!');
};

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error('❌ Seed failed:', e);
        await prisma.$disconnect();
        process.exit(1);
    });
