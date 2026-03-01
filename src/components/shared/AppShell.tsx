import Sidebar from './Sidebar';
import Topbar from './Topbar';
import MobileNav from './MobileNav';

interface IAppShellProps {
  children: React.ReactNode;
  currentStreak?: number;
}

const AppShell = ({ children, currentStreak }: IAppShellProps) => {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar — hidden on mobile */}
      <div className="hidden md:flex">
        <Sidebar />
      </div>

      {/* Main content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <Topbar currentStreak={currentStreak} />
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
