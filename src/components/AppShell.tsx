import { Outlet } from 'react-router-dom';
import { BottomNav } from './BottomNav';

export function AppShell() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface">
      <div className="flex-1 flex flex-col pb-20">
        <Outlet />
      </div>
      <BottomNav />
    </div>
  );
}
