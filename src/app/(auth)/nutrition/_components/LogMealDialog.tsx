'use client';

import { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { MealType } from '@/generated/prisma/client/enums';
import type { FoodItem } from '@/generated/prisma/client/client';
import { Plus, Trash2, Search, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

import { searchFoodsAction, logMealAction } from '@/server/actions/nutrition.actions';

const logMealSchema = z.object({
  type: z.nativeEnum(MealType),
  date: z.date(),
  notes: z.string().optional(),
  entries: z.array(
    z.object({
      foodItemId: z.string().optional(),
      customName: z.string().optional(),
      quantity: z.number().min(1, 'Quantity must be greater than 0'),
      calories: z.number().min(0),
      protein: z.number().min(0),
      carbs: z.number().min(0),
      fat: z.number().min(0),
    })
  ).min(1, 'Add at least one food item'),
});

type LogMealFormValues = z.infer<typeof logMealSchema>;

export const LogMealDialog = () => {
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Array<FoodItem>>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [aiDescription, setAiDescription] = useState('');
  const [isAIParsing, setIsAIParsing] = useState(false);

  const form = useForm<LogMealFormValues>({
    resolver: zodResolver(logMealSchema),
    defaultValues: {
      type: MealType.LUNCH,
      date: new Date(),
      entries: [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'entries',
  });

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    setHasSearched(false);
    try {
      const results = await searchFoodsAction(searchQuery);
      setSearchResults(results);
      setHasSearched(true);
    } catch (_error) {
      toast.error('Failed to search foods');
    } finally {
      setIsSearching(false);
    }
  };

  const addFoodEntry = (food: FoodItem) => {
    // Add default serving size
    append({
      foodItemId: food.id,
      customName: food.name,
      quantity: 1, // 1 serving
      calories: food.calories,
      protein: food.protein,
      carbs: food.carbs,
      fat: food.fat,
    });
    setSearchQuery('');
    setSearchResults([]);
  };

  const handleAIParse = async () => {
    if (!aiDescription.trim()) return;
    setIsAIParsing(true);
    try {
      const { parseMealWithAIAction } = await import('@/server/actions/nutrition.actions');
      const result = await parseMealWithAIAction(aiDescription);
      
      if (result.success && result.data && Array.isArray(result.data)) {
        result.data.forEach((item: { customName: string; quantity?: number; calories?: number; protein?: number; carbs?: number; fat?: number }) => {
          append({
            customName: item.customName,
            quantity: item.quantity || 1,
            calories: item.calories || 0,
            protein: item.protein || 0,
            carbs: item.carbs || 0,
            fat: item.fat || 0,
          });
        });
        toast.success('Meal parsed by AI!');
        setAiDescription('');
      } else {
        toast.error(result.error || 'AI could not parse the meal');
      }
    } catch (_error) {
      toast.error('AI parse failed');
    } finally {
      setIsAIParsing(false);
    }
  };

  const onSubmit = async (data: LogMealFormValues) => {
    setIsSubmitting(true);
    try {
      const result = await logMealAction(data);
      if (result.success) {
        toast.success('Meal logged successfully!');
        setOpen(false);
        form.reset();
      } else {
        toast.error(result.error || 'Failed to log meal');
      }
    } catch (_error) {
      toast.error('An unexpected error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Log Meal
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto bg-card text-card-foreground border-border">
        <DialogHeader>
          <DialogTitle>Log a Meal</DialogTitle>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-6 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium">Meal Type</label>
              <Select
                value={form.watch('type')}
                onValueChange={(val) => form.setValue('type', val as MealType)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {Object.values(MealType).map((type) => (
                    <SelectItem key={type} value={type}>
                      {type.replace('_', ' ')}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium">Date</label>
              <Input
                type="date"
                value={form.watch('date').toISOString().split('T')[0]}
                onChange={(e) => form.setValue('date', new Date(e.target.value))}
              />
            </div>
          </div>

          {/* Search Section */}
          <div className="flex flex-col gap-2 bg-muted/50 p-4 rounded-lg border border-border">
            <label className="text-sm font-medium">Search Food Database</label>
            <div className="flex gap-2">
              <Input
                placeholder="Search food by name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleSearch())}
              />
              <Button type="button" variant="secondary" onClick={handleSearch} disabled={isSearching}>
                {isSearching ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
              </Button>
            </div>

            {hasSearched && searchResults.length === 0 && (
              <div className="text-center py-6 text-sm text-muted-foreground bg-muted/20 rounded-md border border-border mt-2">
                No food found for &quot;{searchQuery}&quot;. Try the AI parser below!
              </div>
            )}

            {searchResults.length > 0 && (
              <div className="flex flex-col gap-2 mt-2 max-h-48 overflow-y-auto">
                {searchResults.map((food) => (
                  <div
                    key={food.id}
                    className="flex items-center justify-between p-2 rounded-md hover:bg-muted cursor-pointer transition-colors"
                    onClick={() => addFoodEntry(food)}
                  >
                    <div>
                      <p className="font-medium text-sm">
                        {food.name} {food.nameHindi && <span className="text-foreground/60">({food.nameHindi})</span>}
                      </p>
                      <p className="text-xs text-foreground/60">
                        {food.calories}kcal • {food.protein}g P • {food.carbs}g C • {food.fat}g F (per {food.servingSize}{food.servingUnit})
                      </p>
                    </div>
                    <Plus className="w-4 h-4 text-primary" />
                  </div>
                ))}
              </div>
            )}
            
            <div className="mt-4 border-t border-border pt-4">
              <label className="text-sm font-medium flex items-center gap-2">
                <span className="bg-primary/20 text-primary p-1 rounded">✨</span>
                AI Meal Parsing (Fallback)
              </label>
              <div className="flex gap-2 mt-2">
                <Input
                  placeholder="e.g. 2 slices of pepperoni pizza and a coke"
                  value={aiDescription}
                  onChange={(e) => setAiDescription(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAIParse())}
                />
                <Button type="button" variant="secondary" onClick={handleAIParse} disabled={isAIParsing}>
                  {isAIParsing ? <Loader2 className="w-4 h-4 animate-spin" /> : "Parse"}
                </Button>
              </div>
              <p className="text-xs text-foreground/50 mt-1 italic">
                Describe what you ate, and AI will estimate macros.
              </p>
            </div>
          </div>

          {/* Added Entries Section */}
          {fields.length > 0 && (
            <div className="flex flex-col gap-3">
              <h3 className="text-sm font-medium">Items to Log</h3>
              {fields.map((field, index) => (
                <div key={field.id} className="flex items-center gap-4 bg-muted/30 p-3 rounded-md border border-border relative">
                  <div className="flex-1">
                    <p className="text-sm font-medium">{field.customName}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <label className="text-xs text-foreground/60">Servings:</label>
                      <Input
                        type="number"
                        step="0.1"
                        className="h-7 w-20 text-xs"
                        {...form.register(`entries.${index}.quantity`, { valueAsNumber: true })}
                        onChange={(e) => {
                          const quantity = parseFloat(e.target.value) || 0;
                          const baseQuantity = field.quantity || 1;
                          if(baseQuantity > 0 && quantity > 0) {
                             // const ratio = quantity / baseQuantity;
                             // Just naive scaling for UI, ignoring complex recalcs right now
                          }
                          form.setValue(`entries.${index}.quantity`, quantity);
                        }}
                      />
                    </div>
                  </div>
                  <div className="text-right text-xs text-foreground/60 flex flex-col gap-1">
                    <span>{Math.round(field.calories * form.watch(`entries.${index}.quantity`))} kcal</span>
                    <span>P: {Math.round(field.protein * form.watch(`entries.${index}.quantity`))}g</span>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 text-destructive hover:bg-destructive/10 hover:text-destructive absolute right-2 top-2"
                    onClick={() => remove(index)}
                  >
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              ))}
              
              <div className="flex justify-between items-center px-2 py-2 border-t border-border mt-2">
                <span className="text-sm font-medium">Total:</span>
                <span className="text-sm font-bold text-primary">
                  {fields.reduce((acc, field, idx) => acc + (field.calories * (form.watch(`entries.${idx}.quantity`) || 1)), 0).toFixed(0)} kcal
                </span>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Notes (Optional)</label>
            <Textarea
              placeholder="How did you feel? Was this a cheat meal?"
              {...form.register('notes')}
              className="resize-none"
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting || fields.length === 0}>
              {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
              Log Meal
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
