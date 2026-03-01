'use client';

import { useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { format } from 'date-fns';
import { TrendingUp, AlertCircle } from 'lucide-react';

interface IPhoto {
  takenAt: Date;
  bodyWeight?: number | null;
}

interface IProgressTimelineProps {
  photos: IPhoto[];
}

export const ProgressTimeline = ({ photos }: IProgressTimelineProps) => {
  const chartData = useMemo(() => {
    // Filter to only photos with bodyWeight that are sorted by date
    const weightLogs = photos
      .filter((p) => p.bodyWeight !== null && p.bodyWeight !== undefined)
      .sort((a, b) => new Date(a.takenAt).getTime() - new Date(b.takenAt).getTime())
      .map((p) => ({
        date: format(new Date(p.takenAt), 'MMM d, yyyy'),
        rawDate: p.takenAt,
        weight: p.bodyWeight,
      }));

    // Deduplicate by date (take the newest per day)
    const uniqueLogsMap = new Map();
    weightLogs.forEach(log => {
        uniqueLogsMap.set(log.date, log);
    });

    return Array.from(uniqueLogsMap.values()).sort((a,b) => new Date(a.rawDate).getTime() - new Date(b.rawDate).getTime());
  }, [photos]);

  if (chartData.length < 2) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center h-[400px]">
        <AlertCircle className="w-12 h-12 text-muted-foreground mb-4" />
        <h3 className="text-xl font-medium">Not enough data</h3>
        <p className="text-sm text-muted-foreground mt-2 max-w-sm">
          You need to log your weight with at least two progress photos to see your chart.
        </p>
      </div>
    );
  }

  const startWeight = chartData[0].weight;
  const currentWeight = chartData[chartData.length - 1].weight;
  const diff = currentWeight - startWeight;

  return (
    <div className="flex flex-col">
      <div className="flex flex-wrap items-center justify-between gap-6 mb-8 px-2">
        <div className="flex flex-col gap-1">
          <h3 className="text-xl font-semibold">Body Weight Timeline</h3>
          <p className="text-sm text-muted-foreground">Tracked via your progress photos</p>
        </div>
        
        <div className="flex items-center gap-4 bg-card/50 border border-border p-3 rounded-xl">
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground uppercase font-semibold">Change</span>
            <div className={`flex items-center gap-2 font-bold text-lg ${diff <= 0 ? 'text-green-500' : 'text-red-500'}`}>
              <TrendingUp className={`w-5 h-5 ${diff <= 0 ? 'rotate-180' : ''}`} />
              {diff > 0 ? '+' : ''}{diff.toFixed(1)} kg
            </div>
          </div>
          <div className="w-px h-8 bg-border" />
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground uppercase font-semibold">Current</span>
            <span className="text-foreground font-bold text-lg">{currentWeight.toFixed(1)} kg</span>
          </div>
        </div>
      </div>

      <div className="h-[400px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
            <XAxis dataKey="date" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} tickMargin={10} tickLine={false} axisLine={false} />
            <YAxis tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} tickMargin={10} tickLine={false} axisLine={false} domain={['dataMin - 2', 'dataMax + 2']} />
            
            <Tooltip 
              cursor={{ stroke: 'hsl(var(--muted))', strokeWidth: 1, strokeDasharray: '3 3' }}
              contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            />
            
            <Line 
              type="monotone" 
              dataKey="weight" 
              name="Weight (kg)" 
              stroke="hsl(var(--orange-500))" 
              strokeWidth={3}
              dot={{ fill: 'hsl(var(--background))', stroke: 'hsl(var(--orange-500))', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, fill: 'hsl(var(--orange-500))' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
