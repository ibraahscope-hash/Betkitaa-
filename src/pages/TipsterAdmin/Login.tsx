import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTipster } from '../../context/TipsterContext';
import { Lock, Mail, Eye, EyeOff, TrendingUp, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export function TipsterLogin() {
  const navigate = useNavigate();
  const { tipsterLogin, isTipsterLoggedIn, loading } = useTipster();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (isTipsterLoggedIn) {
      navigate('/tipster-admin');
    }
  }, [isTipsterLoggedIn, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error('Jaza email na password');
      return;
    }

    const success = await tipsterLogin(email, password);
    if (success) {
      toast.success('Karibu Tipster!');
      navigate('/tipster-admin');
    } else {
      toast.error('Email au password si sahihi');
    }
  };

  return (
    <div className="min-h-screen bg-brand-primaryDark flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-brand-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-brand-secondary/30">
            <TrendingUp className="w-8 h-8 text-brand-secondary" />
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight">Tipster Panel</h1>
          <p className="text-sm text-brand-muted mt-1">Post na Manage Slips Zako</p>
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
                  placeholder="tipster@betkitaa.com"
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
              'Ingia Tipster Panel'
            )}
          </button>
        </form>

        {/* Info */}
        <div className="mt-6 text-center">
          <p className="text-xs text-brand-muted">
            Huna account? Wasiliana na Admin ili upate access.
          </p>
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
