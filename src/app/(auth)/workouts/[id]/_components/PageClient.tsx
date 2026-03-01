'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, Clock, Dumbbell, Trash2, Trophy, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ROUTES } from '@/constants/appConstants';
import { deleteWorkout } from '@/server/actions/workout';
import { formatDuration } from '@/utils/formatters/dateFormatter';
import EmptyState from '@/components/shared/EmptyState';

// Since we fetch the full Prisma model, we use a custom interface representing the returned data
interface IWorkoutDetail {
  id: string;
  name: string;
  startedAt: Date;
  duration: number | null;
  notes: string | null;
  sets: Array<{
    id: string;
    setNumber: number;
    reps: number;
    weight: number;
    rpe: number | null;
    isPersonalRecord: boolean;
    exercise: {
      id: string;
      name: string;
      muscleGroup: string;
      equipment: string | null;
    };
  }>;
}

interface IPageClientProps {
  initialData?: IWorkoutDetail;
  error?: string;
}

const PageClient = ({ initialData, error }: IPageClientProps) => {
  const router = useRouter();
  const [data] = useState<IWorkoutDetail | undefined>(initialData);
  const [isDeleting, setIsDeleting] = useState(false);

  if (error || !data) {
    return (
      <EmptyState
        icon={Dumbbell}
        title="Workout not found"
        description={error || "We couldn't load this workout. It might have been deleted."}
        action={{ label: "Back to Workouts", onClick: () => router.push(ROUTES.WORKOUTS) }}
      />
    );
  }

  // Group sets by exercise
  const exercisesMap = new Map<string, typeof data.sets>();
  const exerciseDetails = new Map<string, typeof data.sets[0]['exercise']>();
  
  data.sets.forEach((set) => {
    if (!exercisesMap.has(set.exercise.id)) {
      exercisesMap.set(set.exercise.id, []);
      exerciseDetails.set(set.exercise.id, set.exercise);
    }
    exercisesMap.get(set.exercise.id)?.push(set);
  });

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this workout? This action cannot be undone and will remove all associated PRs.")) {
      return;
    }

    setIsDeleting(true);
    try {
      const res = await deleteWorkout({ workoutId: data.id });
      if (!res.success) throw new Error(res.error);
      
      toast.success("Workout deleted successfully");
      router.push(ROUTES.WORKOUTS);
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete workout");
      setIsDeleting(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-4xl mx-auto p-4 md:p-6 lg:p-8 animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="flex flex-col gap-3">
          <Button variant="ghost" size="sm" onClick={() => router.push(ROUTES.WORKOUTS)} className="w-fit -ml-3 text-muted-foreground hover:text-white gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to History
          </Button>
          
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-1">{data.name}</h1>
          
          <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-forge-orange" />
              {new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }).format(new Date(data.startedAt)).replace(' at ', ' • ')}
            </span>
            {data.duration ? (
               <span className="flex items-center gap-1.5">
               <Clock className="h-4 w-4 text-forge-orange" />
               {formatDuration(data.duration)}
             </span>
            ) : null}
            <span className="flex items-center gap-1.5 border-l border-white/10 pl-4 ml-2">
              <Dumbbell className="h-4 w-4 text-forge-orange" />
              {data.sets.length} total sets
            </span>
          </div>
        </div>

        <Button 
          variant="outline" 
          size="sm" 
          onClick={handleDelete} 
          disabled={isDeleting}
          className="text-red-400 hover:bg-red-500/10 hover:text-red-500 border-white/10 shrink-0"
        >
          <Trash2 className="h-4 w-4 mr-2" />
          {isDeleting ? "Deleting..." : "Delete Workout"}
        </Button>
      </div>

      {data.notes && (
        <Card className="p-4 bg-white/5 border-white/10 mt-2">
          <h4 className="text-sm font-semibold text-white/70 mb-1 uppercase tracking-wider">Notes</h4>
          <p className="text-white/90 whitespace-pre-wrap text-sm">{data.notes}</p>
        </Card>
      )}

      {/* Exercises & Sets */}
      <div className="flex flex-col gap-6 mt-4">
        {Array.from(exercisesMap.entries()).map(([exerciseId, sets]) => {
          const exercise = exerciseDetails.get(exerciseId)!;
          
          return (
            <Card key={exerciseId} className="flex flex-col overflow-hidden bg-black/40 border-white/10 backdrop-blur-sm">
              {/* Exercise Header */}
              <div className="flex items-center justify-between p-4 border-b border-white/5 bg-white/5">
                <div className="flex flex-col gap-1">
                  <h3 className="font-bold text-lg text-white">{exercise.name}</h3>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-widest font-semibold">
                    {exercise.muscleGroup.replace('_', ' ')}
                    {exercise.equipment ? <span>• {exercise.equipment}</span> : null}
                  </div>
                </div>
              </div>

              {/* Sets Table */}
              <div className="flex flex-col p-2 sm:p-4 gap-2">
                <div className="grid grid-cols-[40px_1fr_1fr_1fr_60px] sm:grid-cols-[60px_1fr_1fr_1fr_100px] gap-2 md:gap-4 px-2 py-1 text-xs font-medium text-muted-foreground uppercase tracking-wider text-center">
                  <div>Set</div>
                  <div>KG</div>
                  <div>Reps</div>
                  <div>RPE</div>
                  <div></div>
                </div>

                {sets.map((set, idx) => (
                  <div 
                    key={set.id}
                    className="grid grid-cols-[40px_1fr_1fr_1fr_60px] sm:grid-cols-[60px_1fr_1fr_1fr_100px] gap-2 md:gap-4 items-center p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                  >
                    <div className="text-center font-mono font-bold text-white/50">
                      {set.setNumber || idx + 1}
                    </div>
                    
                    <div className="text-center font-mono font-bold text-lg text-white">
                      {set.weight > 0 ? set.weight : '-'}
                    </div>

                    <div className="text-center font-mono font-bold text-lg text-white">
                      {set.reps > 0 ? set.reps : '-'}
                    </div>

                    <div className="text-center font-mono text-sm text-white/70">
                      {set.rpe ? set.rpe : '-'}
                    </div>

                    <div className="flex justify-center sm:justify-end">
                      {set.isPersonalRecord ? (
                        <Badge variant="secondary" className="bg-amber-500/10 text-amber-500 border-amber-500/20 px-1.5 py-0.5 h-6">
                          <Trophy className="h-3 w-3 sm:mr-1" />
                          <span className="hidden sm:inline">PR</span>
                        </Badge>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          );
        })}
      </div>

    </div>
  );
};

export default PageClient;
