'use client';

import { format, subDays, startOfWeek, addDays, isSameDay } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface IConsistencyHeatmapProps {
  dates: Date[];
}

export const ConsistencyHeatmap = ({ dates }: IConsistencyHeatmapProps) => {
  // Generate the last 12 weeks of data
  const WEEKS = 12;
  const DAYS_IN_WEEK = 7;
  
  const today = new Date();
  const startDate = startOfWeek(subDays(today, (WEEKS - 1) * DAYS_IN_WEEK));
  
  const grid: { date: Date; isActive: boolean }[][] = Array.from({ length: WEEKS }).map((_, wIndex) => {
    return Array.from({ length: DAYS_IN_WEEK }).map((_, dIndex) => {
      const currentDate = addDays(startDate, (wIndex * DAYS_IN_WEEK) + dIndex);
      const isActive = dates.some(d => isSameDay(new Date(d), currentDate));
      return { date: currentDate, isActive };
    });
  });

  return (
    <Card className="border-border/50 bg-card/80">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Consistency Heatmap</CardTitle>
        <p className="text-sm text-muted-foreground">Workout activity over the last 12 weeks.</p>
      </CardHeader>
      <CardContent>
        <div className="flex gap-2 overflow-x-auto pb-4">
          {grid.map((week, wIndex) => (
            <div key={wIndex} className="flex flex-col gap-2">
              {week.map((day, dIndex) => (
                <div 
                  key={dIndex}
                  title={format(day.date, 'MMM do, yyyy')}
                  className={`w-4 h-4 rounded-sm transition-colors ${
                    day.isActive 
                      ? 'bg-forge-orange shadow-[0_0_8px_rgba(249,115,22,0.6)]' 
                      : 'bg-muted/50'
                  }`}
                />
              ))}
            </div>
          ))}
        </div>
        <div className="flex justify-end items-center gap-2 text-xs text-muted-foreground mt-4">
          <span>Less</span>
          <div className="flex gap-1">
            <div className="w-3 h-3 rounded-sm bg-muted/50" />
            <div className="w-3 h-3 rounded-sm bg-forge-orange/60" />
            <div className="w-3 h-3 rounded-sm bg-forge-orange" />
          </div>
          <span>More</span>
        </div>
      </CardContent>
    </Card>
  );
};
