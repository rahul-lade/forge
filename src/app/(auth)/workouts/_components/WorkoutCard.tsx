import Link from 'next/link';
import { Calendar, Clock, Dumbbell, Trophy } from 'lucide-react';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatRelativeDate, formatDuration } from '@/utils/formatters/dateFormatter';
import { type IWorkoutListItem } from '@/interfaces/workout';

interface IWorkoutCardProps {
  workout: IWorkoutListItem;
}

const WorkoutCard = ({ workout }: IWorkoutCardProps) => {
  const hasPR = workout.sets.some((set) => set.isPersonalRecord);
  
  // Get unique muscle groups trained in this workout
  const muscleGroups = Array.from(new Set(workout.sets.map((set) => set.exercise.muscleGroup)));

  return (
    <Link href={`/workouts/${workout.id}`}>
      <Card className="flex flex-col gap-4 p-5 hover:border-forge-orange/50 transition-colors bg-black/40 border-white/5 cursor-pointer h-full backdrop-blur-sm">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h3 className="font-semibold text-lg text-white line-clamp-1">{workout.name}</h3>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                {formatRelativeDate(workout.startedAt)}
              </span>
              {workout.duration ? (
                <span className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  {formatDuration(workout.duration)}
                </span>
              ) : null}
            </div>
          </div>
          
          {hasPR ? (
            <Badge variant="secondary" className="bg-amber-500/10 text-amber-500 border-amber-500/20 shrink-0 gap-1.5 px-2.5">
              <Trophy className="h-3 w-3" />
              PR
            </Badge>
          ) : null}
        </div>

        <div className="flex items-center gap-4 text-sm mt-auto pt-4 border-t border-white/5">
          <div className="flex items-center gap-1.5 text-white/80">
            <Dumbbell className="h-4 w-4 text-forge-orange" />
            <span className="font-medium">{workout._count.sets} sets</span>
          </div>
          
          {muscleGroups.length > 0 ? (
            <div className="flex gap-1.5 flex-wrap">
              {muscleGroups.slice(0, 3).map((mg) => (
                <Badge key={mg} variant="outline" className="text-[10px] px-2 py-0 h-5 border-white/10 uppercase font-medium tracking-wider">
                  {mg.replace('_', ' ')}
                </Badge>
              ))}
              {muscleGroups.length > 3 ? (
                <span className="text-xs text-muted-foreground ml-1">+{muscleGroups.length - 3}</span>
              ) : null}
            </div>
          ) : null}
        </div>
      </Card>
    </Link>
  );
};

export default WorkoutCard;
