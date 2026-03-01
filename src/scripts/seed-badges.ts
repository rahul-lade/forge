import dotenv from 'dotenv';
dotenv.config({ path: '.env.local', override: true });

import { prisma } from '@/lib/prisma';

const badges = [
    {
        name: '10-Day Streak',
        description: 'Log a workout for 10 consecutive days.',
        icon: '🔥',
        type: 'STREAK',
        threshold: 10,
        xpReward: 50,
    },
    {
        name: '30-Day Streak',
        description: 'Log a workout for 30 consecutive days. True discipline.',
        icon: '🌋',
        type: 'STREAK',
        threshold: 30,
        xpReward: 200,
    },
    {
        name: 'First PR',
        description: 'Hit your very first Personal Record!',
        icon: '💪',
        type: 'MILESTONE',
        threshold: 1,
        xpReward: 100,
    },
    {
        name: 'Volume King',
        description: 'Lift a total of 10,000 kg across all workouts.',
        icon: '👑',
        type: 'VOLUME',
        threshold: 10000,
        xpReward: 150,
    },
    {
        name: 'Consistent Logger',
        description: 'Log 50 workouts total.',
        icon: '📅',
        type: 'CONSISTENCY',
        threshold: 50,
        xpReward: 100,
    }
];

async function main() {
    console.log('Seeding Badge table...');

    for (const badge of badges) {
        await prisma.badge.upsert({
            where: { name: badge.name },
            update: {},
            create: {
                name: badge.name,
                description: badge.description,
                icon: badge.icon,
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                type: badge.type as any,
                threshold: badge.threshold,
                xpReward: badge.xpReward,
            },
        });
    }

    console.log('Badges seeded successfully!');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
