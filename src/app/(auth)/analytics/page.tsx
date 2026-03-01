import { redirect } from 'next/navigation';

import { auth } from '@/server/auth';
import { prisma } from '@/lib/prisma';
import { ROUTES } from '@/constants/appConstants';
import PageClient from './_components/PageClient';

const page = async () => {
  const session = await auth();
  if (!session?.user?.id) redirect(ROUTES.LOGIN);

  const userId = session.user.id;

  // 1. Fetch Weight Logs
  const weightLogs = await prisma.weightLog.findMany({
    where: { userId },
    orderBy: { date: 'asc' },
  });

  // 2. Fetch Strength Progress (PRs for major lifts)
  const strengthLogs = await prisma.workoutSet.findMany({
    where: {
      workout: { userId },
      isPersonalRecord: true,
      exercise: {
        name: { in: ['Barbell Squat', 'Bench Press', 'Deadlift', 'Overhead Press'] }
      }
    },
    include: {
      workout: { select: { completedAt: true, startedAt: true } },
      exercise: { select: { name: true } }
    },
    orderBy: { createdAt: 'asc' }
  });

  // 3. Fetch Workout Consistency (dates of all completed/in progress workouts)
  const workoutDates = await prisma.workout.findMany({
    where: { userId },
    select: { startedAt: true },
    orderBy: { startedAt: 'asc' },
  });

  // Normalize strength data for chart: { date: Date, exercise: string, weight: number }
  const normalizedStrengthLogs = strengthLogs.map(log => ({
    date: log.workout.completedAt || log.workout.startedAt,
    exercise: log.exercise.name,
    weight: log.weight
  }));

  // Normalize workout dates for heatmap
  const activeDates = workoutDates.map(w => w.startedAt);

  return (
    <PageClient 
      weightLogs={weightLogs} 
      strengthLogs={normalizedStrengthLogs}
      activeDates={activeDates}
    />
  );
};

export default page;
