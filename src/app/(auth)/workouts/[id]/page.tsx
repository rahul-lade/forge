import { getWorkoutById } from '@/server/actions/workout';
import PageClient from './_components/PageClient';

const page = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const resolvedParams = await params;
  const response = await getWorkoutById(resolvedParams.id);

  return (
    <PageClient 
      initialData={response.success ? response.data : undefined}
      error={response.error}
    />
  );
};

export default page;
