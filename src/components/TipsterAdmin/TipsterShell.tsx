import React from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Activity,
  Users,
  User,
  LogOut,
  Menu,
  ChevronLeft } from
'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useAdmin } from '../../context/AdminContext';
interface TipsterShellProps {
  children: React.ReactNode;
  title: string;
  showBack?: boolean;
}
export function TipsterShell({
  children,
  title,
  showBack = false
}: TipsterShellProps) {
  const { logout, user } = useAuth();
  const { tipsters } = useAdmin();
  const navigate = useNavigate();
  const location = useLocation();
  const tipster = tipsters.find((t) => t.id === user?.tipsterId);
  const handleLogout = () => {
    logout();
    navigate('/signin');
  };
  const navItems = [
  {
    to: '/tipster-admin',
    icon: LayoutDashboard,
    label: 'Dash',
    end: true
  },
  {
    to: '/tipster-admin/slips',
    icon: FileText,
    label: 'Slips',
    end: false
  },
  {
    to: '/tipster-admin/results',
    icon: Activity,
    label: 'Results',
    end: false
  },
  {
    to: '/tipster-admin/followers',
    icon: Users,
    label: 'Fans',
    end: false
  },
  {
    to: '/tipster-admin/profile',
    icon: User,
    label: 'Profile',
    end: false
  }];

  return (
    <div className="min-h-screen bg-brand-primaryDark flex flex-col pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-brand-primary/95 backdrop-blur-md border-b border-brand-secondary/20 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          {showBack ?
          <button
            onClick={() => navigate(-1)}
            className="p-1.5 rounded-full bg-brand-primaryDark border border-brand-secondary/30 text-brand-secondary">
            
              <ChevronLeft className="w-5 h-5" />
            </button> :

          <img
            src={tipster?.avatar}
            alt=""
            className="w-8 h-8 rounded-full border border-brand-secondary/50 object-cover" />

          }
          <div>
            <h1 className="text-sm font-extrabold text-white tracking-tight leading-tight">
              {title}
            </h1>
            <p className="text-[10px] text-brand-secondary font-bold uppercase tracking-wider">
              Tipster Admin
            </p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="p-2 rounded-full text-red-400 hover:text-red-300 transition-colors bg-red-500/10">
          
          <LogOut className="w-4 h-4" />
        </button>
      </header>

      {/* Main Content */}
      <motion.main
        key={location.pathname}
        initial={{
          opacity: 0,
          y: 10
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        exit={{
          opacity: 0,
          y: -10
        }}
        className="flex-1 overflow-x-hidden">
        
        {children}
      </motion.main>

      {/* Bottom Nav */}
      <div className="fixed bottom-0 w-full max-w-[480px] bg-brand-primaryDark/95 backdrop-blur-md border-t border-brand-secondary/20 pb-safe z-50">
        <div className="flex justify-around items-center h-16 px-1">
          {navItems.map((item) =>
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
            `flex flex-col items-center justify-center w-14 h-full space-y-1 transition-colors ${isActive ? 'text-brand-secondary' : 'text-brand-muted hover:text-white/80'}`
            }>
            
              {({ isActive }) =>
            <>
                  <div className="relative flex items-center justify-center w-10 h-8">
                    {isActive &&
                <motion.div
                  layoutId="tipster-nav-indicator"
                  className="absolute inset-0 bg-brand-secondary/15 border border-brand-secondary/30 rounded-xl"
                  transition={{
                    type: 'spring',
                    stiffness: 300,
                    damping: 30
                  }} />

                }
                    <item.icon
                  className={`w-5 h-5 relative z-10 ${isActive ? 'drop-shadow-[0_0_8px_rgba(10,244,175,0.4)]' : ''}`} />
                
                  </div>
                  <span className="text-[9px] font-bold tracking-wide">
                    {item.label}
                  </span>
                </>
            }
            </NavLink>
          )}
        </div>
      </div>
    </div>);

}