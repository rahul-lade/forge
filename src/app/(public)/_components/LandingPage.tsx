'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Flame,
  Dumbbell,
  UtensilsCrossed,
  BarChart3,
  Bot,
  Camera,
  Zap,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { APP_NAME, ROUTES } from '@/constants/appConstants';

const FEATURES = [
  {
    icon: Dumbbell,
    title: 'Workout Tracker',
    description: 'Log sets, reps, weight. Offline-first. Personal records auto-detected.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Nutrition Tracker',
    description: 'Indian food database. Macro tracking. Daily targets vs actuals.',
  },
  {
    icon: Camera,
    title: 'Gym Gallery',
    description: 'Private progress photos. Before/after comparison. AI enhancement.',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    description: 'Weight trends. Strength progress. Consistency heatmaps.',
  },
  {
    icon: Bot,
    title: 'AI Coach',
    description: 'Contextual workout & diet plans based on your history. Not a chatbot.',
  },
  {
    icon: Zap,
    title: 'Gamification',
    description: 'Streaks, badges, XP. Stay motivated. Discipline is forged daily.',
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.3 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const LandingPage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-background overflow-hidden">
      {/* Ambient effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-forge-orange/3 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full bg-forge-ember/3 blur-3xl" />
      </div>

      {/* Navbar */}
      <nav className="relative flex items-center justify-between px-6 py-4 md:px-12">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-9 h-9 rounded-lg forge-gradient">
            <Flame className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">{APP_NAME}</span>
        </div>
        <div className="flex items-center gap-6">
          <Link href={ROUTES.BLOG} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden sm:block">
            Blog
          </Link>
          <Link href={ROUTES.LOGIN}>
            <Button className="forge-gradient text-white font-medium hover:opacity-90 transition-opacity">
              Get Started
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative flex flex-col items-center gap-8 px-6 pt-20 pb-24 md:pt-32 md:pb-32 text-center">
        <motion.div
          className="flex flex-col items-center gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' as const }}
        >
          <motion.div
            className="flex items-center justify-center w-20 h-20 rounded-2xl forge-gradient forge-glow"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' as const }}
          >
            <Flame className="w-10 h-10 text-white" />
          </motion.div>

          <h1 className="text-4xl font-bold tracking-tight leading-tight md:text-6xl lg:text-7xl max-w-4xl">
            Forge Your Body.
            <br />
            <span className="forge-text-gradient">Forge Your Discipline.</span>
          </h1>

          <p className="text-base text-muted-foreground max-w-xl md:text-lg leading-relaxed">
            The AI-powered fitness operating system for athletes who take training seriously.
            Track workouts, meals, and progress — offline, intelligent, beautiful.
          </p>

          <div className="flex items-center gap-4 mt-2">
            <Link href={ROUTES.LOGIN}>
              <Button
                size="lg"
                className="forge-gradient text-white font-semibold text-base px-8 shadow-lg forge-glow hover:opacity-90 transition-opacity"
              >
                Start Forging
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>

          {/* Social proof */}
          <div className="flex items-center gap-6 mt-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-forge-success" />
              Free to start
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-forge-success" />
              Offline-first
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-forge-success" />
              AI-powered
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="relative px-6 py-20 md:px-12">
        <motion.div
          className="flex flex-col items-center gap-12 max-w-6xl mx-auto"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
        >
          <div className="flex flex-col items-center gap-3 text-center">
            <h2 className="text-2xl font-bold tracking-tight md:text-4xl">
              Everything You Need. Nothing You Don&apos;t.
            </h2>
            <p className="text-muted-foreground max-w-lg">
              Built for serious athletes. Designed by engineers who lift.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => (
              <motion.div key={feature.title} variants={item}>
                <Card className="h-full border-border/50 bg-card/60 hover:bg-card/80 transition-colors forge-hover-lift">
                  <CardContent className="flex flex-col gap-4 p-6">
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-forge-orange/10">
                      <feature.icon className="w-6 h-6 text-forge-orange" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <h3 className="text-base font-semibold">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="relative px-6 py-20 md:px-12">
        <motion.div
          className="flex flex-col items-center gap-6 p-12 rounded-3xl forge-gradient-subtle border border-forge-orange/10 max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-bold md:text-3xl">
            Ready to Forge?
          </h2>
          <p className="text-muted-foreground max-w-md">
            Join athletes who refuse to settle. Track, analyze, improve. Every single day.
          </p>
          <Link href={ROUTES.LOGIN}>
            <Button
              size="lg"
              className="forge-gradient text-white font-semibold px-8 shadow-lg forge-glow hover:opacity-90 transition-opacity"
            >
              Get Started — It&apos;s Free
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="flex items-center justify-center px-6 py-8 border-t border-border/50">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Flame className="w-4 h-4 text-forge-orange" />
          <span>Forge © {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
