import Link from 'next/link';
import { Flame } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { ROUTES } from '@/constants/appConstants';

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-6 min-h-screen bg-background">
      <Flame className="w-12 h-12 text-forge-orange" />
      <h1 className="text-4xl font-bold tracking-tight">404</h1>
      <p className="text-muted-foreground">This page doesn&apos;t exist. Yet.</p>
      <Link href={ROUTES.DASHBOARD}>
        <Button variant="outline">Back to Dashboard</Button>
      </Link>
    </div>
  );
};

export default NotFound;
