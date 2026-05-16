import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Eye, EyeOff, User, Phone, ArrowLeft } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
export function SignUp() {
  const [username, setUsername] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const isFormValid = username && phone && password && agreed;
  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid || submitting) return;
    setSubmitting(true);
    const result = signUp(username, phone, password);
    setSubmitting(false);
    if (!result.success) {
      toast.error(result.error || 'Could not create account');
      return;
    }
    toast.success('Account created successfully!');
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
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-brand-secondary/15 rounded-full blur-[100px] pointer-events-none" />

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
          className="w-10 h-10 bg-brand-primary border border-brand-secondary/15 rounded-full flex items-center justify-center mb-8 hover:bg-brand-primaryLight transition-colors">
          
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>

        <div className="mb-10">
          <h2 className="text-3xl font-extrabold text-white mb-2 tracking-tight">
            Create Account
          </h2>
          <p className="text-brand-muted font-medium">
            Join thousands of winners on BetKitaa
          </p>
        </div>

        <form onSubmit={handleSignUp} className="space-y-5">
          <Input
            label="Username"
            placeholder="Choose a username"
            icon={<User className="w-5 h-5" />}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username" />
          

          <Input
            label="Phone Number"
            type="tel"
            placeholder="+254 7XX XXX XXX"
            icon={<Phone className="w-5 h-5" />}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            autoComplete="tel" />
          

          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="At least 6 characters"
            icon={<Lock className="w-5 h-5" />}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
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
          

          <label className="flex items-start space-x-3 mt-6 cursor-pointer group">
            <div className="relative flex items-center justify-center w-5 h-5 mt-0.5 shrink-0 rounded border border-brand-secondary/30 bg-brand-primary group-hover:border-brand-secondary transition-colors">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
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
            <span className="text-sm text-brand-muted font-medium leading-relaxed">
              I agree to the{' '}
              <button
                type="button"
                className="text-brand-secondary hover:brightness-110 font-semibold">
                
                Terms of Service
              </button>{' '}
              and{' '}
              <button
                type="button"
                className="text-brand-secondary hover:brightness-110 font-semibold">
                
                Privacy Policy
              </button>
            </span>
          </label>

          <Button
            type="submit"
            fullWidth
            disabled={!isFormValid || submitting}
            className="mt-8 py-4 text-base">
            
            {submitting ? 'Creating Account...' : 'Create Account'}
          </Button>

          <div className="text-center mt-8">
            <span className="text-brand-muted text-sm font-medium">
              Already have an account?{' '}
            </span>
            <Link
              to="/signin"
              className="text-brand-secondary text-sm font-bold hover:brightness-110 transition-all">
              
              Sign In
            </Link>
          </div>
        </form>
      </div>
    </motion.div>);

}