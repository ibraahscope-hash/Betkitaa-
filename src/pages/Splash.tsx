import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
export function Splash() {
  const navigate = useNavigate();
  const { user } = useAuth();
  useEffect(() => {
    const timer = setTimeout(() => {
      sessionStorage.setItem('betkitaa_splash_seen', '1');
      navigate(user ? '/' : '/signup', {
        replace: true
      });
    }, 5000);
    return () => clearTimeout(timer);
  }, [navigate, user]);
  return (
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden bg-brand-primaryDark">
      {/* Ambient glows */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-brand-secondary/20 rounded-full blur-[120px]" />
      <div className="absolute -bottom-32 -right-32 w-[28rem] h-[28rem] bg-brand-secondary/10 rounded-full blur-[140px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(10,244,175,0.08),transparent_70%)]" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
          'linear-gradient(rgba(10,244,175,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(10,244,175,0.4) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />
      

      <div className="relative z-10 flex flex-col items-center">
        {/* Animated logo container */}
        <motion.div
          initial={{
            scale: 0.6,
            opacity: 0
          }}
          animate={{
            scale: 1,
            opacity: 1
          }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1]
          }}
          className="relative mb-6">
          
          {/* Rotating ring */}
          <motion.div
            animate={{
              rotate: 360
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'linear'
            }}
            className="absolute -inset-4 rounded-3xl border-2 border-dashed border-brand-secondary/30" />
          

          {/* Pulse rings */}
          <motion.div
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.5, 0, 0.5]
            }}
            transition={{
              duration: 2,
              repeat: Infinity
            }}
            className="absolute inset-0 rounded-3xl border-2 border-brand-secondary" />
          

          {/* Logo tile */}
          <div className="relative w-28 h-28 bg-brand-primary border-2 border-brand-secondary/40 rounded-3xl flex items-center justify-center shadow-2xl glow-secondary">
            <span className="text-4xl font-extrabold text-white tracking-tight">
              BK
            </span>
          </div>
        </motion.div>

        {/* Wordmark */}
        <motion.h1
          initial={{
            y: 20,
            opacity: 0
          }}
          animate={{
            y: 0,
            opacity: 1
          }}
          transition={{
            delay: 0.4,
            duration: 0.6
          }}
          className="text-4xl font-extrabold tracking-tight">
          
          <span className="text-white">Bet</span>
          <span className="text-brand-secondary">Kitaa</span>
        </motion.h1>

        <motion.p
          initial={{
            y: 10,
            opacity: 0
          }}
          animate={{
            y: 0,
            opacity: 1
          }}
          transition={{
            delay: 0.7,
            duration: 0.6
          }}
          className="text-sm text-brand-muted mt-2">
          
          Tips za wataalam. Ushindi wa kweli.
        </motion.p>

        {/* Loading bar */}
        <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          transition={{
            delay: 1
          }}
          className="mt-10 w-40 h-1 bg-brand-primary/60 rounded-full overflow-hidden">
          
          <motion.div
            initial={{
              x: '-100%'
            }}
            animate={{
              x: '100%'
            }}
            transition={{
              duration: 1.6,
              ease: 'easeInOut',
              repeat: Infinity
            }}
            className="h-full w-1/2 bg-gradient-to-r from-transparent via-brand-secondary to-transparent" />
          
        </motion.div>
      </div>

      <div className="absolute bottom-8 text-[11px] text-brand-muted tracking-wider uppercase">
        Powered by BetKitaa © 2026
      </div>
    </div>);

}