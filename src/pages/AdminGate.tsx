import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Lock, ArrowLeft, Crown } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
export function AdminGate() {
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { user } = useAuth();
  // Only admin_owner should even see this page
  if (user?.role !== 'admin_owner') {
    navigate('/', {
      replace: true
    });
    return null;
  }
  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '1961') {
      sessionStorage.setItem('betkitaa_admin_gate_passed', 'true');
      toast.success('Welcome, Owner');
      navigate('/admin', {
        replace: true
      });
    } else {
      toast.error('Incorrect passcode');
    }
  };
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
      className="min-h-screen bg-brand-primaryDark p-6 flex flex-col relative overflow-hidden items-center justify-center">
      
      <div className="absolute inset-0 bg-gradient-to-b from-brand-secondary/5 to-transparent pointer-events-none" />

      <div className="w-full max-w-sm relative z-10">
        <button
          onClick={() => navigate('/profile')}
          className="w-10 h-10 bg-brand-primary border border-brand-secondary/15 rounded-full flex items-center justify-center mb-8 hover:bg-brand-primaryLight transition-colors">
          
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>

        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-brand-primary border-2 border-brand-secondary/30 rounded-full flex items-center justify-center mx-auto mb-4 shadow-[0_0_30px_rgba(10,244,175,0.15)]">
            <Crown className="w-8 h-8 text-brand-secondary" />
          </div>
          <div className="inline-flex items-center px-2.5 py-1 rounded-full bg-yellow-400/10 border border-yellow-400/30 mb-3">
            <Shield className="w-3 h-3 text-yellow-400 mr-1" />
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-yellow-400">
              Owner Only
            </span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight mb-2">
            Owner Passcode
          </h1>
          <p className="text-brand-muted text-sm">
            Enter your 4-digit passcode to unlock the owner panel.
          </p>
        </div>

        <form
          onSubmit={handleVerify}
          className="space-y-4 bg-brand-primary p-6 rounded-3xl border border-brand-secondary/20 shadow-2xl">
          
          <Input
            label="Passcode"
            type="password"
            placeholder="• • • •"
            icon={<Lock className="w-5 h-5" />}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="off"
            autoFocus />
          
          <Button type="submit" fullWidth className="mt-6 py-4">
            Unlock Owner Panel
          </Button>
        </form>
      </div>
    </motion.div>);

}