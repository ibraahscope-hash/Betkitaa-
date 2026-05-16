import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdmin } from '../../context/AdminContext';
import { Lock, Mail, Eye, EyeOff, Shield, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { api } from '../../services/api';

export function AdminLogin() {
  const navigate = useNavigate();
  const { adminLogin, isAdminLoggedIn, loading } = useAdmin();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);

  useEffect(() => {
    if (isAdminLoggedIn) {
      navigate('/admin');
    }
  }, [isAdminLoggedIn, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error('Jaza email na password');
      return;
    }

    const success = await adminLogin(email, password);
    if (success) {
      toast.success('Umeingia vizuri!');
      navigate('/admin');
    } else {
      toast.error('Email au password si sahihi');
    }
  };

  const handleSeedAdmin = async () => {
    setIsSeeding(true);
    try {
      const data = await api.seedAdmin();
      toast.success(`Admin ameundwa! Email: ${data.credentials.email}, Password: ${data.credentials.password}`);
      setEmail(data.credentials.email);
      setPassword(data.credentials.password);
    } catch (err: any) {
      if (err.message.includes('already exists')) {
        toast.info('Admin tayari yupo. Tumia login.');
      } else {
        toast.error(err.message);
      }
    } finally {
      setIsSeeding(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-primaryDark flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-brand-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-brand-secondary/30">
            <Shield className="w-8 h-8 text-brand-secondary" />
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight">Admin Panel</h1>
          <p className="text-sm text-brand-muted mt-1">Betkitaa Management</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="bg-brand-primary rounded-2xl p-6 border border-brand-secondary/20 space-y-4">
            {/* Email */}
            <div>
              <label className="text-xs font-bold text-brand-muted uppercase tracking-wider block mb-2">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-muted" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@betkitaa.com"
                  className="w-full bg-brand-primaryDark border border-brand-secondary/20 rounded-xl py-3 pl-11 pr-4 text-white placeholder-brand-muted/50 focus:outline-none focus:border-brand-secondary/50 transition-colors"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-xs font-bold text-brand-muted uppercase tracking-wider block mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-muted" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="********"
                  className="w-full bg-brand-primaryDark border border-brand-secondary/20 rounded-xl py-3 pl-11 pr-12 text-white placeholder-brand-muted/50 focus:outline-none focus:border-brand-secondary/50 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-muted hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-brand-secondary text-brand-primaryDark font-bold py-4 rounded-xl hover:brightness-110 transition-all shadow-[0_0_20px_rgba(10,244,175,0.3)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Inaingia...
              </>
            ) : (
              'Ingia Admin Panel'
            )}
          </button>
        </form>

        {/* First Time Setup */}
        <div className="mt-6 text-center">
          <p className="text-xs text-brand-muted mb-2">Mara ya kwanza? Setup admin account</p>
          <button
            onClick={handleSeedAdmin}
            disabled={isSeeding}
            className="text-sm text-brand-secondary hover:underline font-medium disabled:opacity-50"
          >
            {isSeeding ? 'Inaunda...' : 'Unda Admin Account'}
          </button>
        </div>

        {/* Back to App */}
        <div className="mt-8 text-center">
          <button
            onClick={() => navigate('/')}
            className="text-sm text-brand-muted hover:text-white transition-colors"
          >
            Rudi kwenye App
          </button>
        </div>
      </div>
    </div>
  );
}
