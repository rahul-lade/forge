'use client';

import { useState } from 'react';
import { Search, Plus, Dumbbell } from 'lucide-react';

import { type IExerciseData } from '@/interfaces/workout';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';

interface IExercisePickerProps {
  exercises: Array<IExerciseData>;
  onAddExercise: (exercise: IExerciseData) => void;
}

const ExercisePicker = ({ exercises, onAddExercise }: IExercisePickerProps) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<string | null>(null);

  // Group and filter exercises
  const filtered = exercises.filter((ex) => {
    const matchesSearch = ex.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter ? ex.muscleGroup === filter : true;
    return matchesSearch && matchesFilter;
  });

  const muscleGroups = Array.from(new Set(exercises.map(e => e.muscleGroup))).sort();

  const handleAdd = (ex: IExerciseData) => {
    onAddExercise(ex);
    setOpen(false);
    setSearch('');
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="w-full border-dashed border-2 py-8 bg-transparent hover:bg-white/5 border-white/20 text-muted-foreground hover:text-white transition-colors group">
          <Plus className="h-5 w-5 mr-2 text-forge-orange group-hover:scale-110 transition-transform" />
          Add Exercise
        </Button>
      </DialogTrigger>
      
      <DialogContent className="max-w-2xl bg-black border border-white/10 text-white p-0 gap-0 overflow-hidden sm:rounded-xl">
        <DialogHeader className="p-6 pb-4 bg-black/50 border-b border-white/5 backdrop-blur-md">
          <DialogTitle className="text-xl flex items-center gap-2">
            <Dumbbell className="h-5 w-5 text-forge-orange" />
            Select Exercise
          </DialogTitle>
          <div className="flex flex-col gap-3 pt-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search exercises..." 
                className="pl-9 bg-white/5 border-white/10 text-white focus-visible:ring-forge-orange"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            
            <ScrollArea className="w-full whitespace-nowrap pb-2">
              <div className="flex w-max space-x-2">
                <Badge
                  variant={filter === null ? "default" : "secondary"}
                  className={`cursor-pointer ${filter === null ? 'bg-forge-orange hover:bg-forge-orange/90' : 'bg-white/10 hover:bg-white/20'}`}
                  onClick={() => setFilter(null)}
                >
                  All
                </Badge>
                {muscleGroups.map((mg) => (
                  <Badge
                    key={mg}
                    variant={filter === mg ? "default" : "secondary"}
                    className={`cursor-pointer capitalize tracking-wide ${filter === mg ? 'bg-forge-orange hover:bg-forge-orange/90' : 'bg-white/10 hover:bg-white/20'}`}
                    onClick={() => setFilter(mg)}
                  >
                    {mg.replace('_', ' ')}
                  </Badge>
                ))}
              </div>
            </ScrollArea>
          </div>
        </DialogHeader>

        <ScrollArea className="h-[50vh] sm:h-[60vh] p-4">
          <div className="flex flex-col gap-2">
            {filtered.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                No exercises found matching &quot;{search}&quot;
              </div>
            ) : null}
            
            {filtered.map((ex) => (
              <div 
                key={ex.id} 
                className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 transition-colors gap-4 group cursor-pointer"
                onClick={() => handleAdd(ex)}
              >
                <div className="flex flex-col gap-1">
                  <h4 className="font-medium text-white group-hover:text-forge-orange transition-colors">{ex.name}</h4>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="uppercase tracking-wider font-semibold">{ex.muscleGroup.replace('_', ' ')}</span>
                    {ex.equipment ? (
                      <>
                        <span>•</span>
                        <span className="capitalize">{ex.equipment}</span>
                      </>
                    ) : null}
                  </div>
                </div>
                <Button size="sm" variant="ghost" className="shrink-0 bg-white/5 hover:bg-forge-orange/20 hover:text-forge-orange sm:opacity-0 sm:group-hover:opacity-100 transition-all">
                  <Plus className="h-4 w-4 mr-1" /> Add
                </Button>
              </div>
            ))}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default ExercisePicker;
