'use client';

import { type Variants, motion } from 'framer-motion';
import {
  Dumbbell,
  UtensilsCrossed,
  Camera,
  Flame,
  TrendingUp,
  Trophy,
  Droplets,
  Target,
  Plus,
  ArrowRight,
  Zap,
} from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

export interface IBadgeData {
  id: string;
  name: string;
  icon: string;
  xpReward: number;
}

export interface IDashboardData {
  workoutsThisWeek: number;
  caloriesToday: number;
  macros: {
    protein: number;
    carbs: number;
    fat: number;
  };
  water: number;
  recentWorkouts: {
    name: string;
    duration: string;
    sets: number;
    date: string;
  }[];
}

interface IPageClientProps {
  userName: string;
  gamificationStats: {
    currentStreak: number;
    longestStreak: number;
    xp: number;
    recentBadges: IBadgeData[];
  } | null;
  dashboardData: IDashboardData;
}

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
};

const STATS = [
  {
    label: 'Workouts This Week',
    value: '4',
    sub: '/ 5 goal',
    icon: Dumbbell,
    color: 'text-forge-orange',
    bg: 'bg-forge-orange/10',
  },
  {
    label: 'Calories Today',
    value: '1,840',
    sub: '/ 2,200 target',
    icon: UtensilsCrossed,
    color: 'text-forge-success',
    bg: 'bg-forge-success/10',
  },
  {
    icon: Flame,
    color: 'text-forge-orange',
    bg: 'bg-forge-orange/10',
  },
  {
    label: 'Total XP',
    value: '0', // Overridden in component
    sub: 'xp',
    icon: Trophy,
    color: 'text-forge-warning',
    bg: 'bg-forge-warning/10',
  },
];

const PageClient = ({ userName, gamificationStats, dashboardData }: IPageClientProps) => {
  const firstName = userName.split(' ')[0];
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  const dynamicStats = STATS.map(stat => {
    if (stat.label === 'Current Streak') {
      return { ...stat, value: gamificationStats?.currentStreak.toString() || '0' };
    }
    if (stat.label === 'Total XP') {
      return { ...stat, value: gamificationStats?.xp.toString() || '0' };
    }
    if (stat.label === 'Workouts This Week') {
      return { ...stat, value: dashboardData.workoutsThisWeek.toString() };
    }
    if (stat.label === 'Calories Today') {
      return { ...stat, value: dashboardData.caloriesToday.toString() };
    }
    return stat;
  });

  return (
    <motion.div
      className="flex flex-col gap-6 p-4 md:p-6 max-w-7xl mx-auto"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {/* Header */}
      <motion.div className="flex flex-col gap-1" variants={item}>
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
          {greeting}, <span className="forge-text-gradient">{firstName}</span>
        </h1>
        <p className="text-muted-foreground text-sm">
          Forge ahead. Every rep counts.
        </p>
      </motion.div>

      {/* Quick Actions */}
      <motion.div className="flex items-center gap-3 overflow-x-auto pb-1" variants={item}>
        <Button className="flex items-center gap-2 forge-gradient text-white font-medium shadow-lg forge-glow hover:opacity-90 transition-opacity shrink-0">
          <Plus className="w-4 h-4" />
          Start Workout
        </Button>
        <Button variant="outline" className="flex items-center gap-2 shrink-0">
          <UtensilsCrossed className="w-4 h-4" />
          Log Meal
        </Button>
        <Button variant="outline" className="flex items-center gap-2 shrink-0">
          <Camera className="w-4 h-4" />
          Add Photo
        </Button>
        <Button variant="outline" className="flex items-center gap-2 shrink-0">
          <Droplets className="w-4 h-4" />
          Log Water
        </Button>
      </motion.div>

      {/* Stats Grid */}
      <motion.div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4" variants={item}>
        {dynamicStats.map((stat) => (
          <Card key={stat.label} className="forge-hover-lift border-border/50 bg-card/80">
            <CardContent className="flex flex-col gap-3 p-4">
              <div className={`flex items-center justify-center w-10 h-10 rounded-xl ${stat.bg}`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div className="flex flex-col gap-0.5">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl font-bold tracking-tight">{stat.value}</span>
                  <span className="text-xs text-muted-foreground">{stat.sub}</span>
                </div>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      {/* Main Grid — Macros + Recent Workouts */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        {/* Macro Rings */}
        <motion.div className="lg:col-span-2" variants={item}>
          <Card className="h-full border-border/50 bg-card/80">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-sm font-semibold">Today&apos;s Macros</CardTitle>
              <Badge variant="secondary" className="text-xs">
                <Target className="w-3 h-3 mr-1" />
                84% daily goal
              </Badge>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              {[
                { label: 'Protein', current: dashboardData.macros.protein, target: 150, unit: 'g', color: 'bg-chart-1' },
                { label: 'Carbs', current: dashboardData.macros.carbs, target: 250, unit: 'g', color: 'bg-chart-2' },
                { label: 'Fat', current: dashboardData.macros.fat, target: 70, unit: 'g', color: 'bg-chart-4' }
              ].map((macro) => (
                <div key={macro.label} className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{macro.label}</span>
                    <span className="text-muted-foreground">
                      {macro.current}{macro.unit} / {macro.target}{macro.unit}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full ${macro.color}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min((macro.current / macro.target) * 100, 100)}%` }}
                      transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' as const }}
                    />
                  </div>
                </div>
              ))}

              {/* Water */}
              <div className="flex flex-col gap-2 pt-2 border-t border-border/50">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-blue-400" />
                    <span className="font-medium">Water</span>
                  </div>
                  <span className="text-muted-foreground">{dashboardData.water}L / 3.0L</span>
                </div>
                <Progress value={Math.min((dashboardData.water / 3) * 100, 100)} className="h-2" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Workouts */}
        <motion.div className="lg:col-span-3" variants={item}>
          <Card className="h-full border-border/50 bg-card/80">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-sm font-semibold">Recent Workouts</CardTitle>
              <Button variant="ghost" size="sm" className="text-xs text-muted-foreground">
                View all
                <ArrowRight className="w-3 h-3 ml-1" />
              </Button>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {dashboardData.recentWorkouts.map((workout) => (
                <div
                  key={workout.name}
                  className="flex items-center gap-4 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-forge-orange/10 shrink-0">
                    <Dumbbell className="w-5 h-5 text-forge-orange" />
                  </div>
                  <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                    <p className="text-sm font-medium truncate">{workout.name}</p>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span>{workout.duration}</span>
                      <span>·</span>
                      <span>{workout.sets} sets</span>
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground shrink-0">{workout.date}</span>
                </div>
              ))}

              {/* Start workout CTA */}
              <Button
                variant="outline"
                className="flex items-center gap-2 w-full mt-1 border-dashed border-border/50"
              >
                <Plus className="w-4 h-4" />
                Start new workout
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Bottom Row — Streak + Achievements */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Streak Card */}
        <motion.div className="lg:col-span-2" variants={item}>
          <Card className="border-border/50 bg-card/80 overflow-hidden">
            <CardContent className="flex items-center gap-6 p-6">
              <div className="flex flex-col items-center gap-2">
                <motion.div
                  className="flex items-center justify-center w-20 h-20 rounded-2xl forge-gradient forge-glow"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' as const }}
                >
                  <Flame className="w-10 h-10 text-white" />
                </motion.div>
                <span className="text-3xl font-bold">{gamificationStats?.currentStreak || 0}</span>
                <span className="text-xs text-muted-foreground">day streak</span>
              </div>
              <div className="flex flex-col gap-2 flex-1">
                <p className="text-sm font-semibold">Consistency is Key</p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  You&apos;ve been training for {gamificationStats?.currentStreak || 0} consecutive days. Your longest streak is {gamificationStats?.longestStreak || 0} days.
                  Keep pushing — discipline forges champions.
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-forge-success/10 text-forge-success text-xs">
                    <TrendingUp className="w-3 h-3" />
                    +{gamificationStats?.xp || 0} XP earned
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Achievements */}
        <motion.div variants={item}>
          <Card className="h-full border-border/50 bg-card/80">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold">Recent Achievements</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {gamificationStats?.recentBadges && gamificationStats.recentBadges.length > 0 ? (
                gamificationStats.recentBadges.map((badge) => (
                  <div key={badge.id} className="flex items-center gap-3">
                    <span className="text-lg">{badge.icon}</span>
                    <div className="flex flex-col gap-0.5 flex-1">
                      <p className="text-sm font-medium">{badge.name}</p>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      <Zap className="w-3 h-3 mr-1 text-forge-warning" />
                      +{badge.xpReward} XP
                    </Badge>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center h-24 text-center">
                  <p className="text-sm text-muted-foreground mb-1">No badges yet</p>
                  <p className="text-xs text-muted-foreground">Keep training to earn rewards!</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default PageClient;
