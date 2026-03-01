'use client';

import { Check, MoreHorizontal, CheckCircle2, Circle } from 'lucide-react';
import { type IActiveExercise, type IActiveSet } from '@/interfaces/workout';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface ISetLoggerProps {
  exercise: IActiveExercise;
  onUpdateSet: (setId: string, field: keyof IActiveSet, value: number | boolean) => void;
  onAddSet: () => void;
  onRemoveExercise: () => void;
}

const SetLogger = ({ exercise, onUpdateSet, onAddSet, onRemoveExercise }: ISetLoggerProps) => {

  const handleComplete = (set: IActiveSet) => {
    // If we're completing it and it doesn't have reps/weight, maybe don't allow?
    // For now, assume users input > 0 if completing.
    onUpdateSet(set.id, 'isCompleted', !set.isCompleted);
  };

  return (
    <Card className="flex flex-col overflow-hidden bg-black/40 border-white/10 backdrop-blur-sm shadow-xl">
      {/* Exercise Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/5 bg-white/5">
        <div className="flex flex-col gap-1">
          <h3 className="font-bold text-lg text-white">{exercise.name}</h3>
          <div className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-widest font-semibold">
            {exercise.muscleGroup.replace('_', ' ')}
            {exercise.equipment ? <span>• {exercise.equipment}</span> : null}
          </div>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-red-400" onClick={onRemoveExercise}>
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </div>

      {/* Sets Table */}
      <div className="flex flex-col p-2 sm:p-4 gap-2">
        {/* Table Header */}
        <div className="grid grid-cols-[40px_1fr_1fr_40px] sm:grid-cols-[60px_1fr_1fr_1fr_60px] gap-2 md:gap-4 px-2 py-1 text-xs font-medium text-muted-foreground uppercase tracking-wider text-center">
          <div>Set</div>
          <div>KG</div>
          <div>Reps</div>
          <div className="hidden sm:block">RPE</div>
          <div><Check className="h-4 w-4 mx-auto" /></div>
        </div>

        {/* Set Rows */}
        {exercise.sets.map((set, idx) => (
          <div 
            key={set.id}
            className={`grid grid-cols-[40px_1fr_1fr_40px] sm:grid-cols-[60px_1fr_1fr_1fr_60px] gap-2 md:gap-4 items-center p-2 rounded-lg transition-colors ${set.isCompleted ? 'bg-green-500/5' : 'bg-white/5 hover:bg-white/10'}`}
          >
            {/* Set Number */}
            <div className="text-center font-mono font-bold text-white/50">
              {idx + 1}
            </div>

            {/* Weight Input */}
            <div>
              <Input 
                type="number"
                inputMode="decimal"
                value={set.weight || ''}
                onChange={(e) => onUpdateSet(set.id, 'weight', parseFloat(e.target.value) || 0)}
                disabled={set.isCompleted}
                className={`h-10 text-center font-mono font-bold text-lg bg-black/50 border-white/10 focus-visible:ring-forge-orange ${set.isCompleted ? 'text-green-500/80 border-transparent opacity-80' : 'text-white'}`}
                placeholder="-"
              />
            </div>

            {/* Reps Input */}
            <div>
              <Input 
                type="number"
                inputMode="numeric"
                value={set.reps || ''}
                onChange={(e) => onUpdateSet(set.id, 'reps', parseInt(e.target.value, 10) || 0)}
                disabled={set.isCompleted}
                className={`h-10 text-center font-mono font-bold text-lg bg-black/50 border-white/10 focus-visible:ring-forge-orange ${set.isCompleted ? 'text-green-500/80 border-transparent opacity-80' : 'text-white'}`}
                placeholder="-"
              />
            </div>

            {/* RPE Input (Hidden on tiny mobile) */}
            <div className="hidden sm:block">
              <Input 
                type="number"
                inputMode="numeric"
                min={1} max={10}
                value={set.rpe || ''}
                onChange={(e) => onUpdateSet(set.id, 'rpe', parseFloat(e.target.value) || 0)}
                disabled={set.isCompleted}
                className={`h-10 text-center font-mono text-sm bg-black/50 border-white/10 focus-visible:ring-forge-orange ${set.isCompleted ? 'text-green-500/80 border-transparent opacity-80' : 'text-white'}`}
                placeholder="-"
              />
            </div>

            {/* Complete Button */}
            <div className="flex justify-center">
              <button 
                onClick={() => handleComplete(set)}
                className={`h-10 w-10 flex items-center justify-center rounded-lg transition-all ${set.isCompleted ? 'bg-green-500/20 text-green-500' : 'bg-white/10 text-white/40 hover:bg-white/20 hover:text-white'}`}
              >
                {set.isCompleted ? <CheckCircle2 className="h-6 w-6" /> : <Circle className="h-6 w-6" />}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 pt-2">
        <Button variant="ghost" onClick={onAddSet} className="w-full text-muted-foreground hover:text-white border border-dashed border-white/10 bg-transparent hover:bg-white/5">
          + Add Set
        </Button>
      </div>

    </Card>
  );
};

export default SetLogger;
