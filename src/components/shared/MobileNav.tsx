'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Dumbbell,
  UtensilsCrossed,
  ImageIcon,
  MoreHorizontal,
} from 'lucide-react';

import { cn } from '@/lib/utils';
import { ROUTES } from '@/constants/appConstants';

const MOBILE_TABS = [
  { label: 'Home', href: ROUTES.DASHBOARD, icon: LayoutDashboard },
  { label: 'Workout', href: ROUTES.WORKOUTS, icon: Dumbbell },
  { label: 'Nutrition', href: ROUTES.NUTRITION, icon: UtensilsCrossed },
  { label: 'Gallery', href: ROUTES.GALLERY, icon: ImageIcon },
  { label: 'More', href: ROUTES.SETTINGS, icon: MoreHorizontal },
] as const;

const MobileNav = () => {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around h-16 border-t border-border bg-background/95 backdrop-blur-md md:hidden">
      {MOBILE_TABS.map((tab) => {
        const isActive = pathname === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className="flex flex-col items-center gap-0.5 relative"
          >
            <motion.div
              className={cn(
                'flex items-center justify-center w-10 h-10 rounded-xl transition-colors',
                isActive ? 'text-forge-orange' : 'text-muted-foreground'
              )}
              whileTap={{ scale: 0.9 }}
            >
              <tab.icon className="w-5 h-5" />
            </motion.div>
            <span
              className={cn(
                'text-[10px] font-medium',
                isActive ? 'text-forge-orange' : 'text-muted-foreground'
              )}
            >
              {tab.label}
            </span>
            {isActive ? (
              <motion.div
                className="absolute -top-px left-1/2 -translate-x-1/2 w-5 h-0.5 rounded-full bg-forge-orange"
                layoutId="mobile-indicator"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
};

export default MobileNav;
