'use client';

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

import { WeightTrend } from './WeightTrend';
import { StrengthProgress } from './StrengthProgress';
import { ConsistencyHeatmap } from './ConsistencyHeatmap';

export interface IWeightLogData {
  id: string;
  weight: number;
  date: Date;
}

export interface IStrengthLogData {
  date: Date;
  exercise: string;
  weight: number;
}

interface IPageClientProps {
  weightLogs: IWeightLogData[];
  strengthLogs: IStrengthLogData[];
  activeDates: Date[];
}

const PageClient = ({ weightLogs, strengthLogs, activeDates }: IPageClientProps) => {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="flex flex-col gap-6 p-4 md:p-8 max-w-5xl mx-auto w-full">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold font-heading">Analytics & Gamification</h1>
        <p className="text-foreground/60">Visualize your progress, track consistency, and view stats.</p>
      </div>

      <Tabs defaultValue="overview" className="w-full" onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3 md:w-[400px]">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="strength">Strength</TabsTrigger>
          <TabsTrigger value="body">Body Metrics</TabsTrigger>
        </TabsList>

        <div className="mt-6">
          <TabsContent value="overview" className="m-0 flex flex-col gap-6">
            {/* Heatmap Component */}
            <ConsistencyHeatmap dates={activeDates} />
          </TabsContent>

          <TabsContent value="strength" className="m-0 flex flex-col gap-6">
            {/* Strength Line Chart */}
            <StrengthProgress logs={strengthLogs} />
          </TabsContent>

          <TabsContent value="body" className="m-0 flex flex-col gap-6">
            {/* Weight Trend Chart */}
            <WeightTrend logs={weightLogs} />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
};

export default PageClient;
