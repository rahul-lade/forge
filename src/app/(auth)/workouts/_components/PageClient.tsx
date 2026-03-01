'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Dumbbell } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { ROUTES } from '@/constants/appConstants';
import { type IWorkoutListItem } from '@/interfaces/workout';
import EmptyState from '@/components/shared/EmptyState';
import WorkoutCard from './WorkoutCard';

interface IWorkoutsResponse {
  workouts: Array<IWorkoutListItem>;
  total: number;
  page: number;
  totalPages: number;
}

interface IPageClientProps {
  initialData?: IWorkoutsResponse;
  error?: string;
}

const PageClient = ({ initialData, error }: IPageClientProps) => {
  const router = useRouter();
  const [data] = useState<IWorkoutsResponse | undefined>(initialData);

  if (error || !data) {
    return (
      <EmptyState
        icon={Dumbbell}
        title="Failed to load workouts"
        description={error || "Something went wrong while fetching your history."}
        action={{ label: "Try Again", onClick: () => window.location.reload() }}
      />
    );
  }

  const handleStartWorkout = () => {
    router.push(ROUTES.WORKOUTS_NEW);
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-5xl mx-auto p-4 md:p-6 lg:p-8 animate-in fade-in duration-500">
      
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold tracking-tight text-white">Workout Log</h1>
          <p className="text-muted-foreground">Review your training history and track progress.</p>
        </div>
        <Button onClick={handleStartWorkout} className="bg-forge-orange text-white hover:bg-forge-orange/90 gap-2 font-semibold">
          <Plus className="h-4 w-4" />
          Start Workout
        </Button>
      </div>

      {/* Main content area */}
      {data.workouts.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            icon={Dumbbell}
            title="No workouts yet"
            description="You haven&apos;t logged any workouts yet. Time to hit the iron!"
            action={{ label: "Start your first workout", onClick: handleStartWorkout }}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
          {data.workouts.map((workout) => (
            <WorkoutCard key={workout.id} workout={workout} />
          ))}
        </div>
      )}

      {/* Pagination control (Simple for Phase 1 MVP) */}
      {data.totalPages > 1 ? (
        <div className="flex items-center justify-center gap-4 mt-8 pt-4 border-t border-white/5">
          <Button variant="outline" disabled={data.page === 1} onClick={() => router.push(`${ROUTES.WORKOUTS}?page=${data.page - 1}`)}>
            Previous
          </Button>
          <span className="text-sm text-muted-foreground">
            Page {data.page} of {data.totalPages}
          </span>
          <Button variant="outline" disabled={data.page === data.totalPages} onClick={() => router.push(`${ROUTES.WORKOUTS}?page=${data.page + 1}`)}>
            Next
          </Button>
        </div>
      ) : null}
      
    </div>
  );
};

export default PageClient;
