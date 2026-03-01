'use server';

import { revalidatePath } from 'next/cache';

import { prisma } from '@/lib/prisma';
import { auth } from '@/server/auth';
import { ROUTES } from '@/constants/appConstants';

export const updateStreakAction = async () => {
    const session = await auth();
    if (!session?.user?.id) throw new Error('Unauthorized');

    try {
        const user = await prisma.user.findUnique({
            where: { id: session.user.id },
            select: { currentStreak: true, longestStreak: true, lastActiveDate: true },
        });

        if (!user) throw new Error('User not found');

        const now = new Date();
        now.setHours(0, 0, 0, 0);

        const activeDate = user.lastActiveDate;
        const pActiveDate = activeDate ? new Date(activeDate).setHours(0, 0, 0, 0) : 0;
        const today = now.getTime();
        const yesterday = new Date(now).setDate(now.getDate() - 1);

        let newStreak = user.currentStreak;
        let newLongestStreak = user.longestStreak;
        let xpGained = 0;

        if (!activeDate) {
            // First time active
            newStreak = 1;
            newLongestStreak = 1;
            xpGained = 10;
        } else if (pActiveDate === today) {
            // Already active today, no change to streak
        } else if (pActiveDate === yesterday) {
            // Active yesterday, increment streak
            newStreak += 1;
            xpGained = 15;
            if (newStreak > newLongestStreak) {
                newLongestStreak = newStreak;
            }
        } else {
            // Missed a day, reset streak
            newStreak = 1;
            xpGained = 5;
        }

        await prisma.user.update({
            where: { id: session.user.id },
            data: {
                currentStreak: newStreak,
                longestStreak: Math.max(newStreak, newLongestStreak),
                lastActiveDate: now,
                xp: { increment: xpGained },
            },
        });

        // Background evaluation of badges based on new streak
        evaluateBadgesAction();

        revalidatePath(ROUTES.DASHBOARD);
        return { success: true, streak: newStreak, xpGained };
    } catch (error) {
        console.error('Error updating streak:', error);
        return { success: false, error: 'Failed to update streak' };
    }
}

export const evaluateBadgesAction = async () => {
    const session = await auth();
    if (!session?.user?.id) return { success: false };

    try {
        const user = await prisma.user.findUnique({
            where: { id: session.user.id },
            include: { badges: true, workouts: { include: { sets: true } } },
        });

        if (!user) return { success: false };

        const allBadges = await prisma.badge.findMany();
        const earnedBadgeIds = new Set(user.badges.map(b => b.badgeId));

        let totalVolume = 0;
        let prCount = 0;

        user.workouts.forEach(workout => {
            workout.sets.forEach(set => {
                totalVolume += set.weight * set.reps;
                if (set.isPersonalRecord) prCount++;
            });
        });

        const newBadges: string[] = [];
        let newXp = 0;

        for (const badge of allBadges) {
            if (earnedBadgeIds.has(badge.id)) continue;

            let earned = false;
            if (badge.type === 'STREAK' && user.currentStreak >= badge.threshold) {
                earned = true;
            } else if (badge.type === 'MILESTONE' && badge.name === 'First PR' && prCount >= badge.threshold) {
                earned = true;
            } else if (badge.type === 'VOLUME' && totalVolume >= badge.threshold) {
                earned = true;
            } else if (badge.type === 'CONSISTENCY' && user.workouts.length >= badge.threshold) {
                earned = true;
            }

            if (earned) {
                newBadges.push(badge.id);
                newXp += badge.xpReward;
            }
        }

        if (newBadges.length > 0) {
            const userId = session.user.id as string;
            await prisma.userBadge.createMany({
                data: newBadges.map(badgeId => ({
                    userId,
                    badgeId,
                })),
                skipDuplicates: true,
            });

            await prisma.user.update({
                where: { id: session.user.id },
                data: { xp: { increment: newXp } },
            });
        }

        return { success: true, newBadgesCount: newBadges.length };
    } catch (error) {
        console.error('Error evaluating badges:', error);
        return { success: false };
    }
}

export const getGamificationStatsAction = async () => {
    const session = await auth();
    if (!session?.user?.id) throw new Error('Unauthorized');

    try {
        const user = await prisma.user.findUnique({
            where: { id: session.user.id },
            select: {
                currentStreak: true,
                longestStreak: true,
                xp: true,
                badges: {
                    include: { badge: true },
                    orderBy: { earnedAt: 'desc' },
                    take: 5
                }
            },
        });

        if (!user) return null;

        return {
            currentStreak: user.currentStreak,
            longestStreak: user.longestStreak,
            xp: user.xp,
            recentBadges: user.badges.map(b => b.badge)
        };
    } catch (error) {
        console.error('Error fetching gamification stats:', error);
        return null;
    }
}
