'use client';

import { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { format } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { IStrengthLogData } from './PageClient';

interface IStrengthProgressProps {
  logs: IStrengthLogData[];
}

export const StrengthProgress = ({ logs }: IStrengthProgressProps) => {
  const chartData = useMemo(() => {
    // Group logs by date, mapping exercise to weight
    const grouped = logs.reduce((acc, log) => {
      const dateStr = format(new Date(log.date), 'MMM dd');
      if (!acc[dateStr]) acc[dateStr] = { date: dateStr };
      
      // Keep highest weight for that day if multiple exist
      const existingWeight = typeof acc[dateStr][log.exercise] === 'number' ? acc[dateStr][log.exercise] as number : 0;
      acc[dateStr][log.exercise] = Math.max(existingWeight, log.weight);
      return acc;
    }, {} as Record<string, Record<string, string | number>>);

    return Object.values(grouped);
  }, [logs]);

  const COLORS = {
    'Barbell Squat': 'hsl(var(--destructive))', // Red-ish
    'Bench Press': 'hsl(var(--forge-orange))', // Orange
    'Deadlift': 'hsl(var(--success))', // Green-ish
    'Overhead Press': 'hsl(var(--chart-4))', // Blue/Purple
  };

  return (
    <Card className="border-border/50 bg-card/80">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">1RM Progress Tracker</CardTitle>
        <p className="text-sm text-muted-foreground">Your max working load for big lifts.</p>
      </CardHeader>
      <CardContent>
        {chartData.length === 0 ? (
          <div className="flex items-center justify-center h-64 text-muted-foreground text-sm">
            Not enough data. Keep hitting Personal Records to see your progress here!
          </div>
        ) : (
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="date" tick={{ fill: 'hsl(var(--muted-foreground))' }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fill: 'hsl(var(--muted-foreground))' }} tickLine={false} axisLine={false} domain={['auto', 'auto']} />
                
                <Tooltip 
                  cursor={{ stroke: 'hsl(var(--muted))', strokeWidth: 1, strokeDasharray: '3 3' }}
                  contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }}
                />
                <Legend iconType="circle" />
                
                <Line type="monotone" dataKey="Barbell Squat" stroke={COLORS['Barbell Squat']} strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} connectNulls />
                <Line type="monotone" dataKey="Bench Press" stroke={COLORS['Bench Press']} strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} connectNulls />
                <Line type="monotone" dataKey="Deadlift" stroke={COLORS['Deadlift']} strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} connectNulls />
                <Line type="monotone" dataKey="Overhead Press" stroke={COLORS['Overhead Press']} strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} connectNulls />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
