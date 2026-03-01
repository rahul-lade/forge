import { redirect } from 'next/navigation';

import { auth } from '@/server/auth';
import { ROUTES } from '@/constants/appConstants';
import AppShell from '@/components/shared/AppShell';

const AuthLayout = async ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const session = await auth();
  if (!session?.user) redirect(ROUTES.LOGIN);

  return <AppShell>{children}</AppShell>;
};

export default AuthLayout;
