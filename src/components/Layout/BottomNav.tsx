import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, FileText, Users, User } from 'lucide-react';
import { motion } from 'framer-motion';
export function BottomNav() {
  const navItems = [
  {
    to: '/',
    icon: Home,
    label: 'Home'
  },
  {
    to: '/betslips',
    icon: FileText,
    label: 'Betslips'
  },
  {
    to: '/tipsters',
    icon: Users,
    label: 'Tipsters'
  },
  {
    to: '/profile',
    icon: User,
    label: 'Profile'
  }];

  return (
    <div className="fixed bottom-0 w-full max-w-[480px] bg-brand-primaryDark/95 backdrop-blur-md border-t border-brand-secondary/10 pb-safe z-50">
      <div className="flex justify-around items-center h-16 px-2">
        {navItems.map((item) =>
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
          `flex flex-col items-center justify-center w-16 h-full space-y-1 transition-colors ${isActive ? 'text-brand-secondary' : 'text-brand-muted hover:text-white/80'}`
          }>
          
            {({ isActive }) =>
          <>
                <div className="relative flex items-center justify-center w-10 h-8">
                  {isActive &&
              <motion.div
                layoutId="nav-indicator"
                className="absolute inset-0 bg-brand-secondaryDim rounded-xl"
                transition={{
                  type: 'spring',
                  stiffness: 300,
                  damping: 30
                }} />

              }
                  <item.icon
                className={`w-5 h-5 relative z-10 ${isActive ? 'drop-shadow-[0_0_8px_rgba(10,244,175,0.4)]' : ''}`} />
              
                </div>
                <span className="text-[10px] font-bold tracking-wide">
                  {item.label}
                </span>
              </>
          }
          </NavLink>
        )}
      </div>
    </div>);

}