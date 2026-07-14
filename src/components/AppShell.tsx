import { Outlet } from 'react-router-dom';
import { BottomNav } from './BottomNav';

export function AppShell() {
  return (
    <div className="device-frame">
      <div className="device-shell flex flex-col bg-background text-on-surface">
        <div className="flex-1 flex flex-col">
          <Outlet />
        </div>
        <BottomNav />
      </div>
    </div>
  );
}
