import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import useLMS from '../../hooks/useLMS';

export default function AppLayout() {
  const { collapsed } = useLMS();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <div className="min-h-screen">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className={`flex min-h-screen min-w-0 flex-col transition-[padding] duration-200 ${collapsed ? 'lg:pl-[76px]' : 'lg:pl-[264px]'}`}>
        <Topbar onMenu={() => setMobileOpen(true)} />
        <main className="fade-up mx-auto w-full max-w-[1400px] flex-1 px-4 py-6 sm:px-6 lg:px-8" key={pathname.split('/')[1]}>
          <Outlet />
        </main>
        <footer className="px-6 pb-6 text-center text-xs text-ink-400">© 2026 VPro Skills EduTech. All rights reserved.</footer>
      </div>
    </div>
  );
}
