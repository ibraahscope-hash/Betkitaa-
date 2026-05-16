import React from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  FileText,
  User,
  Settings,
  LogOut,
  Search,
  Menu,
  ChevronLeft,
  Crown,
  ShieldCheck } from
'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
interface AdminShellProps {
  children: React.ReactNode;
  title: string;
  showBack?: boolean;
}
export function AdminShell({
  children,
  title,
  showBack = false
}: AdminShellProps) {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const handleLogout = () => {
    logout();
    navigate('/signin');
  };
  const navItems = [
  {
    to: '/admin',
    icon: LayoutDashboard,
    label: 'Dash',
    end: true
  },
  {
    to: '/admin/tipsters',
    icon: Users,
    label: 'Tipsters',
    end: false
  },
  {
    to: '/admin/betslips',
    icon: FileText,
    label: 'Slips',
    end: false
  },
  {
    to: '/admin/admins',
    icon: ShieldCheck,
    label: 'Admins',
    end: false
  },
  {
    to: '/admin/users',
    icon: User,
    label: 'Users',
    end: false
  }];

  return (
    <div className="min-h-screen bg-brand-primaryDark flex flex-col pb-20">
      {/* Admin Header */}
      <header className="sticky top-0 z-40 bg-brand-primary/95 backdrop-blur-md border-b border-brand-secondary/20 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          {showBack ?
          <button
            onClick={() => navigate(-1)}
            className="p-1.5 rounded-full bg-brand-primaryDark border border-brand-secondary/30 text-brand-secondary">
            
              <ChevronLeft className="w-5 h-5" />
            </button> :

          <div className="p-1.5 rounded-full bg-yellow-400/10 border border-yellow-400/30 text-yellow-400">
              <Crown className="w-5 h-5" />
            </div>
          }
          <h1 className="text-lg font-extrabold text-white tracking-tight">
            {title}
          </h1>
        </div>
        <div className="flex items-center space-x-2">
          <button className="p-2 rounded-full text-brand-muted hover:text-brand-secondary transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <button
            onClick={handleLogout}
            className="p-2 rounded-full text-red-400 hover:text-red-300 transition-colors bg-red-500/10">
            
            <LogOut className="w-4 h-4" />
          </button>
        </div>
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

      {/* Admin Bottom Nav */}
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
                  layoutId="admin-nav-indicator"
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