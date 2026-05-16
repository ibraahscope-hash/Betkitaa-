import React from 'react';
import {
  Edit,
  Star,
  Users,
  Wallet,
  Bell,
  MessageSquare,
  ChevronRight,
  LogOut,
  Settings,
  Shield } from
'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAdmin } from '../context/AdminContext';
export function Profile() {
  const { user, logout } = useAuth();
  const { tipsters } = useAdmin();
  const navigate = useNavigate();
  const handleSignOut = () => {
    logout();
    sessionStorage.removeItem('betkitaa_splash_seen');
    toast.success('Signed out successfully');
    navigate('/signin');
  };
  const tipsterProfile =
  user?.role === 'admin_tipster' ?
  tipsters.find((t) => t.id === user.tipsterId) :
  null;
  const menuItems = [
  ...(user?.role === 'admin_owner' ?
  [
  {
    icon: Shield,
    title: 'Admin Owner Panel',
    subtitle: 'Manage app, tipsters & revenue',
    right:
    <span className="text-[10px] font-extrabold tracking-wider uppercase text-brand-primaryDark bg-white px-2 py-1 rounded-md shadow-sm">
                OWNER
              </span>,

    onClick: () => navigate('/admin-gate')
  }] :

  []),
  ...(user?.role === 'admin_tipster' ?
  [
  {
    icon: Shield,
    title: 'Tipster Dashboard',
    subtitle: 'Manage your slips & results',
    right:
    <span className="text-[10px] font-extrabold tracking-wider uppercase text-brand-secondary bg-brand-secondaryDim px-2 py-1 rounded-md border border-brand-secondary/30">
                TIPSTER
              </span>,

    onClick: () => navigate('/tipster-admin')
  }] :

  []),
  {
    icon: Wallet,
    title: 'My Credits',
    subtitle: 'Manage your balance',
    right: <span className="text-brand-secondary font-bold">TSh 5,000</span>,
    onClick: () => toast.success('Opening Credits...')
  },
  {
    icon: Users,
    title: 'Following',
    subtitle: '2 tipsters',
    right: null,
    onClick: () => navigate('/tipsters')
  },
  {
    icon: Bell,
    title: 'Notifications',
    subtitle: 'Manage alerts',
    right: null,
    onClick: () => toast.info('No new notifications')
  },
  {
    icon: MessageSquare,
    title: 'Customer Support',
    subtitle: 'Get help 24/7',
    right: null,
    onClick: () => toast.success('Connecting you to Support...')
  },
  {
    icon: Settings,
    title: 'Settings',
    subtitle: 'App preferences',
    right: null,
    onClick: () => toast.info('Settings coming soon')
  }];

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 10
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      className="p-4 bg-brand-primaryDark min-h-screen">
      
      <div className="flex items-center justify-between mb-6 pt-2">
        <h1 className="text-2xl font-extrabold text-white tracking-tight">
          Profile
        </h1>
        <button
          onClick={() => toast.info('Edit profile coming soon')}
          className="w-10 h-10 rounded-full bg-brand-primary border border-brand-secondary/15 flex items-center justify-center hover:bg-brand-primaryLight transition-colors">
          
          <Edit className="w-5 h-5 text-white" />
        </button>
      </div>

      {/* Premium Balance Card */}
      <div className="bg-gradient-to-br from-brand-secondary to-emerald-600 rounded-[2rem] p-6 mb-6 relative overflow-hidden shadow-2xl shadow-brand-secondary/20">
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-black/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-brand-primaryDark/70 text-xs font-extrabold uppercase tracking-wider mb-1">
                Total Balance
              </p>
              <h2 className="text-4xl font-black text-brand-primaryDark tracking-tight">
                TSh {user?.credits?.toLocaleString() || '0'}
              </h2>
            </div>
            <div className="w-10 h-10 bg-brand-primaryDark/10 rounded-full flex items-center justify-center">
              <Wallet className="w-5 h-5 text-brand-primaryDark" />
            </div>
          </div>

          <div className="flex space-x-3 mt-6">
            <button
              onClick={() => toast.success('Top up flow initiated')}
              className="flex-1 bg-brand-primaryDark text-brand-secondary font-extrabold py-3 rounded-xl text-sm hover:brightness-110 transition-all shadow-lg">
              
              Deposit
            </button>
            <button
              onClick={() => toast.success('Withdraw flow initiated')}
              className="flex-1 bg-white/20 text-brand-primaryDark font-extrabold py-3 rounded-xl text-sm border border-brand-primaryDark/10 hover:bg-white/30 transition-all">
              
              Withdraw
            </button>
          </div>
        </div>
      </div>

      {/* Profile Info */}
      <div className="bg-brand-primary rounded-3xl p-5 border border-brand-secondary/15 mb-6 flex items-center space-x-4 shadow-lg">
        <div className="p-1 rounded-full bg-gradient-to-br from-brand-secondary to-brand-primaryLight">
          <img
            src={
            tipsterProfile?.avatar ||
            'https://api.dicebear.com/7.x/avataaars/svg?seed=John'
            }
            alt="Profile"
            className="w-14 h-14 rounded-full bg-brand-primaryDark border-2 border-brand-primaryDark object-cover" />
          
        </div>
        <div className="flex-1">
          <h2 className="text-lg font-extrabold text-white tracking-tight">
            @{user?.username || 'johndoe'}
          </h2>
          <p className="text-xs font-medium text-brand-muted mb-1.5">
            {user?.phone || '+254 7XX XXX XXX'}
          </p>
          <div className="flex items-center space-x-3 text-xs font-semibold">
            <span className="flex items-center text-yellow-400 bg-yellow-400/10 px-2 py-0.5 rounded-md">
              <Star className="w-3 h-3 mr-1 fill-current" /> Member
            </span>
            <span className="flex items-center text-brand-secondary bg-brand-secondaryDim px-2 py-0.5 rounded-md">
              <Users className="w-3 h-3 mr-1" /> 2 Following
            </span>
          </div>
        </div>
      </div>

      {/* Menu List */}
      <div className="space-y-3 mb-8">
        {menuItems.map((item, idx) =>
        <button
          key={idx}
          onClick={item.onClick}
          className="w-full bg-brand-primary rounded-2xl p-4 border border-brand-secondary/10 flex items-center justify-between hover:border-brand-secondary/30 hover:bg-brand-primaryLight transition-all shadow-sm group">
          
            <div className="flex items-center space-x-4">
              <div className="w-11 h-11 rounded-xl bg-brand-primaryDark border border-brand-secondary/10 flex items-center justify-center group-hover:bg-brand-secondaryDim transition-colors">
                <item.icon className="w-5 h-5 text-brand-muted group-hover:text-brand-secondary transition-colors" />
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-white tracking-tight">
                  {item.title}
                </p>
                <p className="text-xs font-medium text-brand-muted mt-0.5">
                  {item.subtitle}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              {item.right}
              <ChevronRight className="w-5 h-5 text-brand-muted group-hover:text-brand-secondary transition-colors" />
            </div>
          </button>
        )}
      </div>

      <button
        onClick={handleSignOut}
        className="w-full bg-brand-primary rounded-2xl p-4 border border-red-500/20 flex items-center space-x-4 hover:bg-red-500/10 transition-all mb-8 shadow-sm group">
        
        <div className="w-11 h-11 rounded-xl bg-red-500/10 flex items-center justify-center group-hover:bg-red-500/20 transition-colors">
          <LogOut className="w-5 h-5 text-red-500" />
        </div>
        <span className="text-sm font-bold text-red-500">Sign Out</span>
      </button>
    </motion.div>);

}