import React from 'react';
import { BottomNav } from './BottomNav';
import { useLocation } from 'react-router-dom';
interface AppShellProps {
  children: ReactNode;
}
export function AppShell({ children }: AppShellProps) {
  const location = useLocation();
  const isAuthPage =
  location.pathname === '/signin' ||
  location.pathname === '/signup' ||
  location.pathname === '/splash';
  const isAdminRoute = location.pathname.startsWith('/admin');
  return (
    <div className="min-h-screen bg-black flex justify-center">
      <div className="w-full max-w-[480px] bg-brand-primaryDark min-h-screen relative shadow-2xl flex flex-col">
        <main
          className={`flex-1 overflow-y-auto hide-scrollbar ${!isAuthPage && !isAdminRoute ? 'pb-20' : ''}`}>
          
          {children}
        </main>

        {!isAuthPage && !isAdminRoute && <BottomNav />}
      </div>
    </div>);

}