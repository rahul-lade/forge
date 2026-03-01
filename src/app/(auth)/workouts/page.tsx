import { getWorkouts } from '@/server/actions/workout';
import PageClient from './_components/PageClient';

const page = async ({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) => {
  const resolvedParams = await searchParams;
  const currentPage = Number(resolvedParams.page) || 1;
  
  const response = await getWorkouts(currentPage, 15);

  return (
    <PageClient 
      initialData={response.success ? response.data : undefined} 
      error={response.error}
    />
  );
};

export default page;
