import { redirect } from 'next/navigation';

import { auth } from '@/server/auth';
import { ROUTES } from '@/constants/appConstants';
import { getGalleryPhotosAction, checkGalleryPinSetupAction } from '@/server/actions/gallery.actions';

import PageClient from './_components/PageClient';

const page = async () => {
  const session = await auth();
  if (!session?.user?.id) redirect(ROUTES.LOGIN);

  const [photos, { hasPin }] = await Promise.all([
    getGalleryPhotosAction(),
    checkGalleryPinSetupAction(),
  ]);

  return <PageClient initialPhotos={photos} hasPinSetup={hasPin} />;
};

export default page;
