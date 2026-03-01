import { redirect } from 'next/navigation';

import { auth } from '@/server/auth';
import { ROUTES } from '@/constants/appConstants';
import { getGamificationStatsAction } from '@/server/actions/gamification.actions';
import { getWorkouts } from '@/server/actions/workout';
import { getMealsByDateAction, getWaterByDateAction } from '@/server/actions/nutrition.actions';

import PageClient from './_components/PageClient';

const page = async () => {
  const session = await auth();
  if (!session?.user?.id) redirect(ROUTES.LOGIN);

  const [gamificationStats, workoutsRes, meals, waterIntake] = await Promise.all([
    getGamificationStatsAction(),
    getWorkouts(1, 10),
    getMealsByDateAction(new Date()),
    getWaterByDateAction(new Date()),
  ]);

  const today = new Date();
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay());
  startOfWeek.setHours(0, 0, 0, 0);

  const workouts = (workoutsRes?.success && workoutsRes.data?.workouts) ? workoutsRes.data.workouts : [];
  
  const recentWorkouts = workouts.slice(0, 3).map((w: any) => {
    const durationMs = w.endTime ? w.endTime.getTime() - w.startedAt.getTime() : 0;
    return {
      name: w.name || 'Workout',
      duration: `${Math.round(durationMs / 60000)} min`,
      sets: w._count?.sets || 0,
      date: new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(new Date(w.startedAt)),
    };
  });

  const workoutsThisWeek = workouts.filter((w: any) => new Date(w.startedAt) >= startOfWeek).length;

  let caloriesToday = 0;
  let protein = 0;
  let carbs = 0;
  let fat = 0;

  (meals || []).forEach((m: any) => {
    (m.entries || []).forEach((e: any) => {
      const multiplier = e.amount / (e.foodItem?.servingSize || 100);
      caloriesToday += (e.foodItem?.calories || 0) * multiplier;
      protein += (e.foodItem?.protein || 0) * multiplier;
      carbs += (e.foodItem?.carbs || 0) * multiplier;
      fat += (e.foodItem?.fat || 0) * multiplier;
    });
  });

  const dashboardData = {
    workoutsThisWeek,
    caloriesToday: Math.round(caloriesToday),
    macros: {
      protein: Math.round(protein),
      carbs: Math.round(carbs),
      fat: Math.round(fat),
    },
    water: waterIntake || 0,
    recentWorkouts,
  };

  return <PageClient userName={session.user.name ?? 'Athlete'} gamificationStats={gamificationStats} dashboardData={dashboardData} />;
};

export default page;
