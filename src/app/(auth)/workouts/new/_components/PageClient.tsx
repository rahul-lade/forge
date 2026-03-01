'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useAtom } from 'jotai';
import { toast } from 'sonner';
import { Clock } from 'lucide-react';

import { type ITemplateData, type IExerciseData, type IActiveExercise, type IActiveSet } from '@/interfaces/workout';
import { activeWorkoutAtom, restTimerAtom } from '@/jotai/atoms';
import { startWorkout, logSet, completeWorkout } from '@/server/actions/workout';
import { ROUTES } from '@/constants/appConstants';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import TemplateSelector from './TemplateSelector';
import ExercisePicker from './ExercisePicker';
import SetLogger from './SetLogger';
import RestTimer from './RestTimer';

interface IPageClientProps {
  templates: Array<ITemplateData>;
  exercises: Array<IExerciseData>;
}

const generateId = () => Math.random().toString(36).substring(2, 9);

const PageClient = ({ templates, exercises }: IPageClientProps) => {
  const router = useRouter();
  const [activeWorkout, setActiveWorkout] = useAtom(activeWorkoutAtom);
  const [, setRestTimer] = useAtom(restTimerAtom);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ─── INITIALIZATION ───

  const handleSelectTemplate = (templateId: string | null) => {
    let newExercises: Array<IActiveExercise> = [];
    let name = 'Custom Workout';

    if (templateId) {
      const template = templates.find((t) => t.id === templateId);
      if (template) {
        name = template.name;
        newExercises = template.exercises.map((te) => ({
          id: generateId(),
          exerciseId: te.exercise.id,
          name: te.exercise.name,
          muscleGroup: te.exercise.muscleGroup,
          equipment: te.exercise.equipment,
          restSeconds: te.restSeconds,
          sets: Array.from({ length: te.defaultSets }).map((_, i) => ({
            id: generateId(),
            setNumber: i + 1,
            reps: te.defaultReps,
            weight: te.defaultWeight || 0,
            rpe: null,
            isCompleted: false,
            isPersonalRecord: false,
          })),
        }));
      }
    }

    setActiveWorkout({
      id: null,
      name,
      templateId,
      startedAt: new Date(),
      isActive: true,
      exercises: newExercises,
    });
  };

  // ─── STATE MUTATIONS ───

  const handleAddExercise = (exercise: IExerciseData) => {
    if (!activeWorkout) return;
    
    const newEx: IActiveExercise = {
      id: generateId(),
      exerciseId: exercise.id,
      name: exercise.name,
      muscleGroup: exercise.muscleGroup,
      equipment: exercise.equipment,
      restSeconds: 90,
      sets: [
        {
          id: generateId(),
          setNumber: 1,
          reps: 0,
          weight: 0,
          rpe: null,
          isCompleted: false,
          isPersonalRecord: false,
        }
      ],
    };

    setActiveWorkout({
      ...activeWorkout,
      exercises: [...activeWorkout.exercises, newEx],
    });
  };

  const handleRemoveExercise = (exId: string) => {
    if (!activeWorkout) return;
    setActiveWorkout({
      ...activeWorkout,
      exercises: activeWorkout.exercises.filter((ex) => ex.id !== exId),
    });
  };

  const handleAddSet = (exId: string) => {
    if (!activeWorkout) return;
    setActiveWorkout({
      ...activeWorkout,
      exercises: activeWorkout.exercises.map((ex) => {
        if (ex.id !== exId) return ex;
        const lastSet = ex.sets[ex.sets.length - 1];
        return {
          ...ex,
          sets: [
            ...ex.sets,
            {
              id: generateId(),
              setNumber: ex.sets.length + 1,
              reps: lastSet ? lastSet.reps : 0,
              weight: lastSet ? lastSet.weight : 0,
              rpe: null,
              isCompleted: false,
              isPersonalRecord: false,
            }
          ]
        };
      }),
    });
  };

  const handleUpdateSet = useCallback((setId: string, field: keyof IActiveSet, value: number | boolean) => {
    if (!activeWorkout) return;

    setActiveWorkout((prev) => {
      if (!prev) return prev;
      let restTimeToTrigger = 0;

      const updatedExercises = prev.exercises.map((ex) => {
        const setIndex = ex.sets.findIndex(s => s.id === setId);
        if (setIndex === -1) return ex;

        const updatedSets = [...ex.sets];
        const prevIsCompleted = updatedSets[setIndex].isCompleted;
        
        updatedSets[setIndex] = { ...updatedSets[setIndex], [field]: value };

        // If transitioning from incomplete -> complete, trigger rest timer
        if (field === 'isCompleted' && value === true && !prevIsCompleted) {
          restTimeToTrigger = ex.restSeconds;
        }

        return { ...ex, sets: updatedSets };
      });

      if (restTimeToTrigger > 0) {
        setRestTimer({
          isActive: true,
          initialSeconds: restTimeToTrigger,
          remainingSeconds: restTimeToTrigger,
          lastTick: Date.now(),
        });
      }

      return { ...prev, exercises: updatedExercises };
    });
  }, [activeWorkout, setActiveWorkout, setRestTimer]);

  // ─── SUBMISSION ───

  const handleCancelWorkout = () => {
    if (window.confirm("Are you sure you want to cancel this workout? All progress will be lost.")) {
      setActiveWorkout(null);
      setRestTimer({ isActive: false, remainingSeconds: 0, initialSeconds: 90, lastTick: 0 });
      router.push(ROUTES.WORKOUTS);
    }
  };

  const handleFinishWorkout = async () => {
    if (!activeWorkout) return;
    setIsSubmitting(true);

    try {
      // 1. Filter out completely empty exercises / uncompleted sets
      const completedExercises = activeWorkout.exercises.map(ex => ({
        ...ex,
        sets: ex.sets.filter(s => s.isCompleted && s.reps > 0)
      })).filter(ex => ex.sets.length > 0);

      if (completedExercises.length === 0) {
        toast.error("You need to complete at least one set to finish the workout.");
        setIsSubmitting(false);
        return;
      }

      // 2. Start Workout API
      const startRes = await startWorkout({
        name: activeWorkout.name,
        templateId: activeWorkout.templateId,
      });

      if (!startRes.success || !startRes.data) throw new Error(startRes.error);
      const dbWorkoutId = startRes.data.id;

      // 3. Log all sets sequentially (or in Promise.all batches)
      for (const ex of completedExercises) {
        for (let i = 0; i < ex.sets.length; i++) {
          const set = ex.sets[i];
          await logSet({
            workoutId: dbWorkoutId,
            exerciseId: ex.exerciseId,
            setNumber: i + 1,
            reps: set.reps,
            weight: set.weight,
            rpe: set.rpe || undefined,
          });
        }
      }

      // 4. Complete Workout
      await completeWorkout({ workoutId: dbWorkoutId });

      toast.success("Workout completed successfully!");
      setActiveWorkout(null);
      setRestTimer({ isActive: false, remainingSeconds: 0, initialSeconds: 90, lastTick: 0 });
      router.push(`/workouts/${dbWorkoutId}`);

    } catch (error) {
      console.error(error);
      toast.error("Failed to save workout. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // ─── RENDER ───

  if (!activeWorkout || !activeWorkout.isActive) {
    return <TemplateSelector templates={templates} onSelect={handleSelectTemplate} />;
  }

  // Calculate elapsed time locally for display (no setInterval needed just simple calc on render is fine for MVP)
  const elapsedMins = Math.floor((new Date().getTime() - new Date(activeWorkout.startedAt).getTime()) / 60000);

  return (
    <div className="flex flex-col gap-6 w-full max-w-5xl mx-auto p-4 md:p-6 lg:p-8 animate-in fade-in duration-500 pb-32 sm:pb-8">
      
      {/* Top Bar for Active Workout */}
      <div className="sticky top-0 z-40 bg-black/80 backdrop-blur-md pb-4 pt-2 -mx-4 px-4 sm:mx-0 sm:px-0 border-b border-white/5 sm:border-none flex items-center justify-between gap-4">
        <div className="flex flex-col gap-1 w-full max-w-sm">
          <Input 
            value={activeWorkout.name}
            onChange={(e) => setActiveWorkout({ ...activeWorkout, name: e.target.value })}
            className="text-xl sm:text-2xl font-bold tracking-tight text-white border-transparent bg-transparent hover:bg-white/5 focus-visible:bg-white/5 focus-visible:ring-forge-orange px-2 h-auto py-1 -ml-2"
          />
          <div className="flex items-center gap-2 text-sm text-muted-foreground ml-1">
            <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {Math.max(1, elapsedMins)} min</span>
            <span>•</span>
            <span>{activeWorkout.exercises.length} Exercises</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={handleCancelWorkout} className="hidden sm:flex text-muted-foreground hover:text-red-400">
            Cancel
          </Button>
          <Button onClick={handleFinishWorkout} disabled={isSubmitting} className="bg-forge-orange text-white hover:bg-forge-orange/90 shadow-lg shadow-forge-orange/20">
            {isSubmitting ? "Saving..." : "Finish"}
          </Button>
        </div>
      </div>

      {/* Main Exercises List */}
      <div className="flex flex-col gap-8">
        {activeWorkout.exercises.map((ex) => (
          <SetLogger 
            key={ex.id}
            exercise={ex}
            onUpdateSet={handleUpdateSet}
            onAddSet={() => handleAddSet(ex.id)}
            onRemoveExercise={() => handleRemoveExercise(ex.id)}
          />
        ))}

        <ExercisePicker exercises={exercises} onAddExercise={handleAddExercise} />
      </div>

      <RestTimer />
    </div>
  );
};

export default PageClient;
