import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Eye, EyeOff, ArrowLeft, User } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
export function SignIn() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    const result = signIn(username, password);
    setSubmitting(false);
    if (!result.success) {
      toast.error(result.error || 'Sign in failed');
      return;
    }
    toast.success('Welcome back!');
    navigate('/', {
      replace: true
    });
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
      className="min-h-screen bg-brand-primaryDark p-6 flex flex-col relative overflow-hidden">
      
      {/* Ambient glow */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-brand-secondary/15 rounded-full blur-[100px] pointer-events-none" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
          'linear-gradient(rgba(10,244,175,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(10,244,175,0.4) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />
      

      <div className="relative z-10">
        <button
          onClick={() => navigate(-1)}
          className="w-10 h-10 bg-brand-primary border border-brand-secondary/15 rounded-full flex items-center justify-center mb-10 hover:bg-brand-primaryLight transition-colors">
          
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>

        <div className="flex items-center space-x-4 mb-12">
          <div className="w-14 h-14 bg-brand-primary border-2 border-brand-secondary/30 rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(10,244,175,0.15)]">
            <span className="text-2xl font-extrabold text-white tracking-tight">
              BK
            </span>
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              <span className="text-white">Bet</span>
              <span className="text-brand-secondary">Kitaa</span>
            </h1>
            <p className="text-brand-muted text-sm font-medium mt-0.5">
              Welcome back, let's win.
            </p>
          </div>
        </div>

        <form onSubmit={handleSignIn} className="space-y-5">
          <Input
            label="Username"
            placeholder="Enter your username"
            icon={<User className="w-5 h-5" />}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username" />
          

          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter your password"
            icon={<Lock className="w-5 h-5" />}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            rightElement={
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="hover:text-white transition-colors">
              
                {showPassword ?
              <EyeOff className="w-5 h-5" /> :

              <Eye className="w-5 h-5" />
              }
              </button>
            } />
          

          <div className="flex items-center justify-between text-sm pt-2">
            <label className="flex items-center space-x-2.5 cursor-pointer group">
              <div className="relative flex items-center justify-center w-5 h-5 rounded border border-brand-secondary/30 bg-brand-primary group-hover:border-brand-secondary transition-colors">
                <input
                  type="checkbox"
                  className="opacity-0 absolute inset-0 cursor-pointer peer" />
                
                <div className="absolute inset-0 bg-brand-secondary rounded opacity-0 peer-checked:opacity-100 transition-opacity flex items-center justify-center">
                  <svg
                    className="w-3 h-3 text-brand-primaryDark"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}>
                    
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7" />
                    
                  </svg>
                </div>
              </div>
              <span className="text-brand-muted font-medium group-hover:text-white transition-colors">
                Remember me
              </span>
            </label>
            <button
              type="button"
              className="text-brand-secondary font-semibold hover:brightness-110 transition-all">
              
              Forgot Password?
            </button>
          </div>

          <Button
            type="submit"
            fullWidth
            disabled={submitting}
            className="mt-8 py-4 text-base">
            
            {submitting ? 'Signing in...' : 'Sign In'}
          </Button>
        </form>

        <div className="text-center mt-10">
          <span className="text-brand-muted text-sm font-medium">
            New to BetKitaa?{' '}
          </span>
          <Link
            to="/signup"
            className="text-brand-secondary text-sm font-bold hover:brightness-110 transition-all">
            
            Create Account
          </Link>
        </div>
      </div>
    </motion.div>);

}