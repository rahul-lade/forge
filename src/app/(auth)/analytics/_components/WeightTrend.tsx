'use client';

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { IWeightLogData } from './PageClient';

interface IWeightTrendProps {
  logs: IWeightLogData[];
}

export const WeightTrend = ({ logs }: IWeightTrendProps) => {
  const chartData = logs.map(log => ({
    date: format(new Date(log.date), 'MMM dd'),
    weight: log.weight,
  }));

  return (
    <Card className="border-border/50 bg-card/80">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Body Weight Trend</CardTitle>
        <p className="text-sm text-muted-foreground">Based on manual logs and gallery photos.</p>
      </CardHeader>
      <CardContent>
        {chartData.length < 2 ? (
          <div className="flex items-center justify-center h-64 text-muted-foreground text-sm">
            Not enough data. Add at least two weigh-ins to see a trend chart.
          </div>
        ) : (
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--forge-orange))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--forge-orange))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="date" tick={{ fill: 'hsl(var(--muted-foreground))' }} tickLine={false} axisLine={false} />
                <YAxis domain={['auto', 'auto']} tick={{ fill: 'hsl(var(--muted-foreground))' }} tickLine={false} axisLine={false} />
                
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }}
                />
                
                <Area 
                  type="monotone" 
                  dataKey="weight" 
                  name="Weight (kg)"
                  stroke="hsl(var(--forge-orange))" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorWeight)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
