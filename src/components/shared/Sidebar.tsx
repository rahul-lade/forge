'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Flame, Lock } from 'lucide-react';

import { cn } from '@/lib/utils';
import { TRAINEE_SIDEBAR } from '@/configs/sidebarConfig';
import { APP_NAME } from '@/constants/appConstants';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

interface ISidebarProps {
  stats?: {
    xp: number;
    currentStreak?: number;
    longestStreak?: number;
    recentBadges?: any[];
  } | null;
}

const Sidebar = ({ stats }: ISidebarProps) => {
  const pathname = usePathname();
  const xp = stats?.xp || 0;
  const level = Math.floor(xp / 1000) + 1;
  const xpInLevel = xp % 1000;
  const progress = (xpInLevel / 1000) * 100;

  return (
    <aside className="flex flex-col w-64 h-screen border-r border-sidebar-border bg-sidebar">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5">
        <div className="flex items-center justify-center w-9 h-9 rounded-lg forge-gradient">
          <Flame className="w-5 h-5 text-white" />
        </div>
        <span className="text-xl font-bold tracking-tight text-sidebar-foreground">
          {APP_NAME}
        </span>
      </div>

      <Separator className="bg-sidebar-border" />

      {/* Navigation */}
      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="flex flex-col gap-6">
          {TRAINEE_SIDEBAR.map((section) => (
            <div key={section.title} className="flex flex-col gap-1">
              <p className="px-3 text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                {section.title}
              </p>
              {section.items.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link key={item.href} href={item.href}>
                    <motion.div
                      className={cn(
                        'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-sidebar-accent text-sidebar-primary'
                          : 'text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground'
                      )}
                      whileHover={{ x: 2 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <item.icon className={cn('w-4.5 h-4.5', isActive ? 'text-sidebar-primary' : '')} />
                      <span>{item.label}</span>
                      {item.proOnly ? (
                        <Lock className="ml-auto w-3.5 h-3.5 text-muted-foreground" />
                      ) : null}
                      {item.badge ? (
                        <Badge variant="secondary" className="ml-auto text-xs">
                          {item.badge}
                        </Badge>
                      ) : null}
                      {isActive ? (
                        <motion.div
                          className="absolute left-0 w-0.5 h-6 rounded-r-full bg-sidebar-primary"
                          layoutId="sidebar-indicator"
                          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        />
                      ) : null}
                    </motion.div>
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
      </ScrollArea>

      {/* Bottom: XP Bar */}
      <div className="flex flex-col gap-2 px-4 py-4 border-t border-sidebar-border">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Level {level}</span>
          <span>{xpInLevel} / 1,000 XP</span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-muted overflow-hidden">
          <motion.div
            className="h-full rounded-full forge-gradient"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, delay: 0.5, ease: 'easeOut' as const }}
          />
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
