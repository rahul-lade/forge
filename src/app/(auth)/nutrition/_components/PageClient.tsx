'use client';

import { useState } from 'react';
import { Utensils, Droplets, Flame, Activity, Plus, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { LogMealDialog } from './LogMealDialog';
import { WeeklyReport } from './WeeklyReport';
import { logWaterAction } from '@/server/actions/nutrition.actions';

interface IMealEntry {
  id: string;
  quantity: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  foodItem: { name: string; nameHindi?: string | null } | null;
  customName: string | null;
}

interface IMeal {
  id: string;
  type: string;
  date: Date;
  notes: string | null;
  entries: IMealEntry[];
}

import type { IWeeklyMeal, IWeeklyWaterLog } from './WeeklyReport';

interface IPageClientProps {
  initialMeals: Array<IMeal>;
  initialWater: number;
  weeklyReport: { meals: IWeeklyMeal[]; waterLogs: IWeeklyWaterLog[] };
}

const PageClient = ({ initialMeals, initialWater, weeklyReport }: IPageClientProps) => {
  const [waterAmount, setWaterAmount] = useState(initialWater);
  const [isLoggingWater, setIsLoggingWater] = useState(false);

  const handleAddWater = async (amount: number) => {
    setIsLoggingWater(true);
    try {
      const result = await logWaterAction(amount);
      if (result.success) {
        setWaterAmount((prev) => prev + amount);
        toast.success(`Logged ${amount}ml of water`);
      } else {
        toast.error('Failed to log water');
      }
    } catch {
      toast.error('An error occurred');
    } finally {
      setIsLoggingWater(false);
    }
  };

  // Calculate daily totals
  const totals = initialMeals.reduce(
    (acc, meal) => {
      meal.entries.forEach((entry) => {
        acc.calories += entry.calories * entry.quantity;
        acc.protein += entry.protein * entry.quantity;
        acc.carbs += entry.carbs * entry.quantity;
        acc.fat += entry.fat * entry.quantity;
      });
      return acc;
    },
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  return (
    <div className="flex flex-col gap-6 p-4 md:p-8 max-w-5xl mx-auto w-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-heading">Nutrition</h1>
          <p className="text-foreground/60">Log your meals, track macros, and stay fueled.</p>
        </div>
        <div className="flex items-center gap-3">
          <LogMealDialog />
        </div>
      </div>

      {/* Daily Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
        <div className="flex flex-col gap-2 p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex items-center gap-2 text-foreground/60">
            <Flame className="w-4 h-4 text-orange-500" />
            <span className="text-sm font-medium">Calories</span>
          </div>
          <div className="flex items-end gap-1">
            <span className="text-2xl font-bold">{Math.round(totals.calories)}</span>
            <span className="text-xs text-foreground/50 mb-1">/ 2500 kcal</span>
          </div>
          <Progress value={(totals.calories / 2500) * 100} className="h-1.5 mt-1" />
        </div>
        <div className="flex flex-col gap-2 p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex items-center gap-2 text-foreground/60">
            <Activity className="w-4 h-4 text-blue-500" />
            <span className="text-sm font-medium">Protein</span>
          </div>
          <div className="flex items-end gap-1">
            <span className="text-2xl font-bold">{Math.round(totals.protein)}g</span>
            <span className="text-xs text-foreground/50 mb-1">/ 180g</span>
          </div>
          <Progress value={(totals.protein / 180) * 100} className="h-1.5 mt-1 [&>div]:bg-blue-500" />
        </div>
        <div className="flex flex-col gap-2 p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex items-center gap-2 text-foreground/60">
            <Utensils className="w-4 h-4 text-green-500" />
            <span className="text-sm font-medium">Carbs</span>
          </div>
          <div className="flex items-end gap-1">
            <span className="text-2xl font-bold">{Math.round(totals.carbs)}g</span>
            <span className="text-xs text-foreground/50 mb-1">/ 300g</span>
          </div>
          <Progress value={(totals.carbs / 300) * 100} className="h-1.5 mt-1 [&>div]:bg-green-500" />
        </div>
        <div className="flex flex-col gap-2 p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex items-center gap-2 text-foreground/60">
            <Droplets className="w-4 h-4 text-yellow-500" />
            <span className="text-sm font-medium">Fat</span>
          </div>
          <div className="flex items-end gap-1">
            <span className="text-2xl font-bold">{Math.round(totals.fat)}g</span>
            <span className="text-xs text-foreground/50 mb-1">/ 70g</span>
          </div>
          <Progress value={(totals.fat / 70) * 100} className="h-1.5 mt-1 [&>div]:bg-yellow-500" />
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        
        {/* Left Column: Meals */}
        <div className="md:col-span-2 flex flex-col gap-4">
          <h2 className="text-xl font-semibold">Today&apos;s Meals</h2>
          
          {initialMeals.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-12 bg-card border border-border rounded-xl text-center">
              <Utensils className="w-12 h-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-1">No meals logged yet</h3>
              <p className="text-foreground/60 text-sm max-w-sm">
                Start tracking your food intake to ensure you are hitting your macroscopic goals.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {initialMeals.map((meal) => {
                const mealCals = meal.entries.reduce((acc, curr) => acc + (curr.calories * curr.quantity), 0);
                
                return (
                  <div key={meal.id} className="flex flex-col p-4 rounded-xl bg-card border border-border shadow-sm gap-4">
                    <div className="flex items-center justify-between border-b border-border pb-3">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <Utensils className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">{meal.type.replace('_', ' ')}</h3>
                          {meal.notes && <p className="text-xs text-foreground/60">{meal.notes}</p>}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg">{Math.round(mealCals)} <span className="text-sm font-normal text-foreground/60">kcal</span></p>
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-2">
                      {meal.entries.map((entry) => (
                        <div key={entry.id} className="flex items-center justify-between py-1">
                          <div className="flex items-center gap-2">
                            <span className="w-6 text-center text-xs font-medium bg-muted rounded p-0.5 px-1">{entry.quantity}x</span>
                            <span className="text-sm">{entry.foodItem?.name || entry.customName}</span>
                            {entry.foodItem?.nameHindi && (
                              <span className="text-xs text-foreground/50">({entry.foodItem.nameHindi})</span>
                            )}
                          </div>
                          <span className="text-sm text-foreground/70">{Math.round(entry.calories * entry.quantity)} kcal</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column: Water Tracker */}
        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold">Hydration</h2>
          <div className="flex flex-col p-6 rounded-xl bg-card border border-border shadow-sm text-center items-center justify-center gap-4">
            <div className="relative flex items-center justify-center w-32 h-32 rounded-full border-8 border-muted mt-2">
              <Droplets className="w-10 h-10 text-blue-500 absolute" />
              <svg className="w-full h-full transform -rotate-90 absolute" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="46" fill="transparent" stroke="currentColor" strokeWidth="8" className="text-blue-500" strokeDasharray="289" strokeDashoffset={289 - (Math.min(waterAmount / 3000, 1) * 289)} strokeLinecap="round" />
              </svg>
            </div>
            
            <div className="flex flex-col gap-1">
              <span className="text-3xl font-bold font-heading">{waterAmount} <span className="text-lg text-foreground/50 font-sans">ml</span></span>
              <span className="text-sm text-foreground/60">Daily Goal: 3000 ml</span>
            </div>

            <div className="flex items-center gap-2 mt-2 w-full">
              <Button 
                variant="outline" 
                className="flex-1 flex gap-2" 
                onClick={() => handleAddWater(250)}
                disabled={isLoggingWater}
              >
                {isLoggingWater ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                250ml
              </Button>
              <Button 
                variant="outline" 
                className="flex-1 flex gap-2" 
                onClick={() => handleAddWater(500)}
                disabled={isLoggingWater}
              >
                {isLoggingWater ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                500ml
              </Button>
            </div>
          </div>
        </div>

      </div>

      {/* Full Width Weekly Report */}
      <WeeklyReport report={weeklyReport} />
    </div>
  );
};

export default PageClient;
