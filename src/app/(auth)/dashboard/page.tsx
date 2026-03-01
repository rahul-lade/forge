import { redirect } from 'next/navigation';

import { auth } from '@/server/auth';
import { ROUTES } from '@/constants/appConstants';

import PageClient from './_components/PageClient';

const page = async () => {
  const session = await auth();
  if (!session?.user?.id) redirect(ROUTES.LOGIN);

  return <PageClient userName={session.user.name ?? 'Athlete'} />;
};

export default page;
