import { getWorkoutTemplates, getExercises } from '@/server/actions/workout';
import PageClient from './_components/PageClient';

const page = async () => {
  const [templatesRes, exercisesRes] = await Promise.all([
    getWorkoutTemplates(),
    getExercises(),
  ]);

  return (
    <PageClient 
      templates={templatesRes.data || []}
      exercises={exercisesRes.data || []}
    />
  );
};

export default page;
