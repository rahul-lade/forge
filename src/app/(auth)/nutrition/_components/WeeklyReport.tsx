'use client';

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { format, subDays } from 'date-fns';

export interface IWeeklyMealEntry { calories: number; quantity: number; }
export interface IWeeklyMeal { date: Date | string; entries: IWeeklyMealEntry[]; }
export interface IWeeklyWaterLog { date: Date | string; amount: number; }

interface IWeeklyReportProps {
  report: {
    meals: IWeeklyMeal[];
    waterLogs: IWeeklyWaterLog[];
  }
}

export const WeeklyReport = ({ report }: IWeeklyReportProps) => {
  // Generate last 7 days starting from today
  const last7Days = Array.from({ length: 7 }).map((_, i) => {
    const d = subDays(new Date(), 6 - i);
    return format(d, 'yyyy-MM-dd');
  });

  const chartData = last7Days.map((dateStr) => {
    // Find meals for this date
    const dayMeals = report.meals.filter((m) => format(new Date(m.date), 'yyyy-MM-dd') === dateStr);
    
    // Sum calories
    const calories = dayMeals.reduce((acc, meal) => {
      const mealCals = meal.entries.reduce((c: number, entry: IWeeklyMealEntry) => c + (entry.calories * entry.quantity), 0);
      return acc + mealCals;
    }, 0);

    // Find water for this date
    const dayWaterLog = report.waterLogs.find((w) => format(new Date(w.date), 'yyyy-MM-dd') === dateStr);
    const water = (dayWaterLog?.amount || 0) / 1000; // convert to Liters for scale
    
    return {
      name: format(new Date(dateStr), 'EEE'),
      calories: Math.round(calories),
      water: water.toFixed(1),
    };
  });

  return (
    <div className="flex flex-col p-6 rounded-xl bg-card border border-border shadow-sm mt-6">
      <h2 className="text-xl font-semibold mb-6">Weekly Overview</h2>
      
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
            <XAxis dataKey="name" tick={{ fill: 'hsl(var(--muted-foreground))' }} tickLine={false} axisLine={false} />
            <YAxis yAxisId="left" tick={{ fill: 'hsl(var(--muted-foreground))' }} tickLine={false} axisLine={false} />
            <YAxis yAxisId="right" orientation="right" tick={{ fill: 'hsl(var(--muted-foreground))' }} tickLine={false} axisLine={false} />
            
            <Tooltip 
              cursor={{ fill: 'hsl(var(--muted)/0.3)' }}
              contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }}
            />
            
            <Bar yAxisId="left" dataKey="calories" name="Calories (kcal)" fill="hsl(var(--orange-500))" radius={[4, 4, 0, 0]} maxBarSize={40} />
            <Bar yAxisId="right" dataKey="water" name="Water (L)" fill="hsl(var(--blue-500))" radius={[4, 4, 0, 0]} maxBarSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="flex justify-center gap-6 mt-4">
        <div className="flex items-center gap-2 text-sm text-foreground/70">
          <div className="w-3 h-3 rounded-sm bg-orange-500"></div> Calories
        </div>
        <div className="flex items-center gap-2 text-sm text-foreground/70">
          <div className="w-3 h-3 rounded-sm bg-blue-500"></div> Water Intake
        </div>
      </div>
    </div>
  );
};
