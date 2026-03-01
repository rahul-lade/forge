import { redirect } from 'next/navigation';

import { auth } from '@/server/auth';
import { ROUTES } from '@/constants/appConstants';
import { getGamificationStatsAction } from '@/server/actions/gamification.actions';

import PageClient from './_components/PageClient';

const page = async () => {
  const session = await auth();
  if (!session?.user?.id) redirect(ROUTES.LOGIN);

  const gamificationStats = await getGamificationStatsAction();

  return <PageClient userName={session.user.name ?? 'Athlete'} gamificationStats={gamificationStats} />;
};

export default page;
