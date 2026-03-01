import { redirect } from 'next/navigation';

import { auth } from '@/server/auth';
import { ROUTES } from '@/constants/appConstants';
import { getMealsByDateAction, getWaterByDateAction, getWeeklyNutritionReportAction } from '@/server/actions/nutrition.actions';

import PageClient from './_components/PageClient';

const page = async () => {
  const session = await auth();
  if (!session?.user?.id) redirect(ROUTES.LOGIN);

  const today = new Date();
  const [todaysMeals, todaysWater, weeklyReport] = await Promise.all([
    getMealsByDateAction(today),
    getWaterByDateAction(today),
    getWeeklyNutritionReportAction(),
  ]);

  return <PageClient initialMeals={todaysMeals} initialWater={todaysWater} weeklyReport={weeklyReport} />;
};

export default page;
