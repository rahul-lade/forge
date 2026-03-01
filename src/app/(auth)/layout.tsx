import { redirect } from 'next/navigation';

import { auth } from '@/server/auth';
import { ROUTES } from '@/constants/appConstants';
import AppShell from '@/components/shared/AppShell';
import { getGamificationStatsAction } from '@/server/actions/gamification.actions';

const AuthLayout = async ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const session = await auth();
  if (!session?.user) redirect(ROUTES.LOGIN);

  const stats = await getGamificationStatsAction();

  return <AppShell currentStreak={stats?.currentStreak || 0}>{children}</AppShell>;
};

export default AuthLayout;
