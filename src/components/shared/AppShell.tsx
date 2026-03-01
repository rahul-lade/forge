import Sidebar from './Sidebar';
import Topbar from './Topbar';
import MobileNav from './MobileNav';

interface IAppShellProps {
  children: React.ReactNode;
  stats?: {
    currentStreak: number;
    longestStreak: number;
    xp: number;
    recentBadges: any[];
  } | null;
}

const AppShell = ({ children, stats }: IAppShellProps) => {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar — hidden on mobile */}
      <div className="hidden md:flex">
        <Sidebar stats={stats} />
      </div>

      {/* Main content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <Topbar currentStreak={stats?.currentStreak || 0} />
        <main className="flex-1 overflow-y-auto pb-20 md:pb-0">
          {children}
        </main>
      </div>

      {/* Mobile bottom nav */}
      <MobileNav />
    </div>
  );
};

export default AppShell;
