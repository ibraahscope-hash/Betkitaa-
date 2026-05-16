import React, { lazy } from 'react';
import {
  Mail,
  Search,
  Instagram,
  Facebook,
  CircleDot,
  TrainFront,
  Crown,
  ChevronRight,
  MessageCircle,
  Eye } from
'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useFollow } from '../context/FollowContext';
import { HeroCarousel } from '../components/Home/HeroCarousel';
import { tipsters } from '../data/mockData';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
const BRAND_LOGO = 'https://files.catbox.moe/nnvxut.jpg';
interface TipsterTileProps {
  tipster: any;
  actionLabel: 'Follow' | 'View';
  onAction: (e: React.MouseEvent) => void;
  onClick: () => void;
  delay?: number;
  index?: number;
}
const CARD_BG_PALETTE = [
'bg-gradient-to-br from-amber-300 to-amber-500',
'bg-gradient-to-br from-purple-300 to-purple-500',
'bg-gradient-to-br from-slate-700 to-slate-900',
'bg-gradient-to-br from-violet-500 to-fuchsia-600' // purple
];
function TipsterTile({
  tipster,
  actionLabel,
  onAction,
  onClick,
  delay = 0
}: TipsterTileProps) {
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
      transition={{
        delay
      }}
      onClick={onClick}
      className="relative cursor-pointer group">
      
      {/* Outer mint ring with glow */}
      <div className="absolute -inset-[1.5px] rounded-2xl bg-brand-secondary/90 shadow-[0_0_18px_rgba(10,244,175,0.5)]" />

      {/* Card */}
      <div className="relative rounded-2xl overflow-hidden aspect-[3/4] bg-brand-primaryDark">
        {/* Foggy/hazy background = same tipster image, lightly blurred */}
        <img
          src={tipster.avatar}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover scale-110 blur-[2.5px] opacity-100"
          loading="lazy" />
        
        {/* Bottom darken so name strip reads */}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

        {/* Sharp circular avatar centered upper — no visible ring */}
        <div className="absolute inset-x-0 top-2.5 flex justify-center z-10">
          <div className="relative">
            {/* Very soft outer glow only, no border */}
            <div className="absolute -inset-2 rounded-full bg-brand-secondary/25 blur-lg" />
            <div className="relative w-[68px] h-[68px] rounded-full overflow-hidden">
              <img
                src={tipster.avatar}
                alt={tipster.name}
                className="w-full h-full object-cover"
                loading="lazy" />
              
            </div>
          </div>
        </div>

        {/* Action pill (top-right) */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onAction(e);
          }}
          className="absolute top-1.5 right-1.5 px-2 py-[2px] rounded-full text-[8px] font-bold bg-brand-primaryDark/85 backdrop-blur-md text-brand-secondary border border-brand-secondary/60 hover:bg-brand-secondary hover:text-brand-primaryDark transition-colors z-20">
          
          {actionLabel}
        </button>

        {/* Bottom name + win rate */}
        <div className="absolute inset-x-0 bottom-0 px-1.5 pb-1.5 pt-2 text-center z-10">
          <p className="text-white text-[10px] font-extrabold tracking-tight leading-tight truncate drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
            {tipster.name.replace(/[^\w\s]/g, '').trim()}
          </p>
          <p className="text-brand-secondary text-[8px] font-bold leading-tight mt-0.5 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
            Win rate - {tipster.winRate}%
          </p>
        </div>
      </div>
    </motion.div>);

}
// WhatsApp-status style circular avatar with animated gradient ring + bouncing
interface StatusAvatarProps {
  tipster: any;
  onClick: () => void;
  delay?: number;
  index?: number;
}
function StatusAvatar({
  tipster,
  onClick,
  delay = 0,
  index = 0
}: StatusAvatarProps) {
  const firstName = tipster.name.
  replace(/[^\w\s]/g, '').
  trim().
  split(' ')[0];
  return (
    <motion.button
      initial={{
        opacity: 0,
        y: 14,
        scale: 0.85
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1
      }}
      transition={{
        delay,
        type: 'spring',
        stiffness: 280,
        damping: 16
      }}
      whileTap={{
        scale: 0.92
      }}
      onClick={onClick}
      className="flex flex-col items-center justify-start gap-1.5 py-1.5 focus:outline-none"
      aria-label={`View ${firstName}`}>
      
      {/* Bouncing wrapper — dunda dunda */}
      <motion.div
        animate={{
          y: [0, -4, 0, -2, 0]
        }}
        transition={{
          duration: 2.2,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: index * 0.18
        }}
        className="relative">
        
        {/* Outer pulsing glow */}
        <motion.div
          animate={{
            opacity: [0.45, 0.85, 0.45],
            scale: [1, 1.12, 1]
          }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: index * 0.12
          }}
          className="absolute -inset-2 rounded-full bg-brand-secondary/40 blur-md"
          aria-hidden="true" />
        

        {/* Rotating conic gradient ring (story-style) */}
        <motion.div
          animate={{
            rotate: 360
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'linear'
          }}
          className="relative w-[72px] h-[72px] rounded-full p-[2.5px]"
          style={{
            background:
            'conic-gradient(from 0deg, #0AF4AF, #34d399, #0AF4AF, #064e3b, #0AF4AF)'
          }}>
          
          {/* Inner dark gap (gives the WA-status double-ring look) */}
          <div className="w-full h-full rounded-full bg-brand-primaryDark p-[2px]">
            <div className="w-full h-full rounded-full overflow-hidden">
              <img
                src={tipster.avatar}
                alt={tipster.name}
                className="w-full h-full object-cover"
                loading="lazy" />
              
            </div>
          </div>
        </motion.div>

        {/* Live dot — bottom-right */}
        <motion.div
          animate={{
            scale: [1, 1.25, 1],
            opacity: [0.85, 1, 0.85]
          }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: index * 0.1
          }}
          className="absolute bottom-0.5 right-0.5 w-3 h-3 rounded-full bg-brand-secondary border-2 border-brand-primaryDark shadow-[0_0_8px_rgba(10,244,175,0.9)]"
          aria-hidden="true" />
        
      </motion.div>

      {/* Name */}
      <p className="text-[10px] font-extrabold text-white leading-tight truncate max-w-[72px] tracking-tight">
        {firstName}
      </p>
      <p className="text-[8px] font-bold text-brand-secondary leading-none -mt-0.5">
        {tipster.winRate}% WR
      </p>
    </motion.button>);

}
interface StatTileProps {
  title: string;
  value: string;
  cta: string;
  onClick: () => void;
  delay?: number;
}
function StatTile({ title, value, cta, onClick, delay = 0 }: StatTileProps) {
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
      transition={{
        delay
      }}
      className="relative rounded-3xl px-2 py-2.5 bg-brand-primaryDark border border-brand-secondary/60 shadow-[0_0_12px_rgba(10,244,175,0.15)] flex flex-col items-center justify-between text-center min-h-[88px]"
      style={{
        outline: '1px solid rgba(10,244,175,0.25)',
        outlineOffset: '3px'
      }}>
      
      <div className="flex-1 flex flex-col items-center justify-center">
        <p className="text-[10px] font-extrabold text-white leading-[1.1] uppercase tracking-tight">
          {title}
        </p>
        {value &&
        <p className="text-[10px] font-extrabold text-white leading-[1.1] uppercase tracking-tight">
            {value}
          </p>
        }
      </div>
      <button
        onClick={onClick}
        className="mt-1.5 px-2.5 py-[3px] rounded-full bg-brand-secondary text-brand-primaryDark text-[9px] font-extrabold hover:brightness-110 transition-all shadow-[0_0_8px_rgba(10,244,175,0.4)] whitespace-nowrap">
        
        {cta}
      </button>
    </motion.div>);

}
interface SectionHeaderProps {
  title: string;
  onAll: () => void;
}
function SectionHeader({ title, onAll }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-2.5">
      <h3 className="text-[15px] font-extrabold text-brand-secondary tracking-tight uppercase">
        {title}
      </h3>
      <button
        onClick={onAll}
        className="px-2.5 py-[3px] rounded-full border border-brand-secondary/60 text-brand-secondary text-[10px] font-bold hover:bg-brand-secondary/10 transition-colors flex items-center">
        
        All <ChevronRight className="w-3 h-3 ml-0.5" />
      </button>
    </div>);

}
interface BetslipTileProps {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  delay?: number;
}
function BetslipTile({ icon, label, onClick, delay = 0 }: BetslipTileProps) {
  return (
    <motion.button
      initial={{
        opacity: 0,
        y: 10
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      transition={{
        delay
      }}
      whileTap={{
        scale: 0.97
      }}
      onClick={onClick}
      className="flex-1 bg-brand-secondary rounded-2xl py-5 px-3 flex flex-col items-center justify-center shadow-[0_0_20px_rgba(10,244,175,0.3)] hover:brightness-110 transition-all">
      
      <div className="text-brand-primaryDark mb-2">{icon}</div>
      <div className="bg-brand-primaryDark/15 px-3 py-1 rounded-md">
        <span className="text-brand-primaryDark text-xs font-extrabold tracking-wide">
          {label}
        </span>
      </div>
    </motion.button>);

}
export function Home() {
  const { user } = useAuth();
  const { toggleFollow, isFollowing } = useFollow();
  const navigate = useNavigate();
  // 4 tipsters per row in each section
  const trendingTipsters = tipsters.slice(0, 4);
  const actualFollowed = tipsters.filter((t) => isFollowing(t.id));
  const suggested = tipsters.filter((t) => !isFollowing(t.id));
  const followedTipsters = [...actualFollowed, ...suggested].slice(0, 4);
  const handleFollowAction = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (isFollowing(id)) {
      navigate(`/tipsters/${id}`);
    } else {
      toggleFollow(id);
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
      className="bg-brand-primaryDark min-h-screen pb-24">
      
      {/* Header */}
      <header className="flex items-center justify-between px-4 pt-4 pb-3">
        <button
          onClick={() => navigate('/profile')}
          className="w-11 h-11 rounded-full bg-brand-primary border border-brand-secondary/30 flex items-center justify-center shadow-[0_0_12px_rgba(10,244,175,0.2)] overflow-hidden"
          aria-label="Open profile">
          
          <img
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=John"
            alt="You"
            className="w-full h-full object-cover" />
          
        </button>

        <button
          onClick={() => navigate('/')}
          className="flex items-center space-x-2"
          aria-label="BetKitaa">
          
          <img
            src={BRAND_LOGO}
            alt="BetKitaa"
            className="w-9 h-9 rounded-lg object-cover" />
          
          <span className="text-white text-xl font-extrabold tracking-tight">
            Bet<span className="text-brand-secondary">Kitaa</span>
          </span>
        </button>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => {}}
            className="w-10 h-10 rounded-full bg-brand-primary border border-brand-secondary/30 flex items-center justify-center hover:bg-brand-primaryLight transition-colors"
            aria-label="Messages">
            
            <Mail className="w-5 h-5 text-brand-secondary" />
          </button>
          <button
            onClick={() => navigate('/tipsters')}
            className="w-10 h-10 rounded-full bg-brand-primary border border-brand-secondary/30 flex items-center justify-center hover:bg-brand-primaryLight transition-colors"
            aria-label="Search">
            
            <Search className="w-5 h-5 text-brand-secondary" />
          </button>
        </div>
      </header>

      <div className="px-4">
        <HeroCarousel />
      </div>

      {/* Stat tiles - 4 columns small */}
      <div className="grid grid-cols-4 gap-2.5 px-4 mt-6">
        <StatTile
          title="DAILY"
          value="TIPS"
          cta="View Slips"
          onClick={() => navigate('/betslips')}
          delay={0.05} />
        
        <StatTile
          title={`${tipsters.length}+`}
          value="TIPSTERS"
          cta="Follow"
          onClick={() => navigate('/tipsters')}
          delay={0.1} />
        
        <StatTile
          title="REFER"
          value="& EARN"
          cta="Share App"
          onClick={() => {
            navigator.clipboard?.
            writeText(window.location.origin).
            catch(() => {});
          }}
          delay={0.15} />
        
        <StatTile
          title="98%+"
          value="WIN RATE"
          cta="Bet Slips"
          onClick={() => navigate('/betslips')}
          delay={0.2} />
        
      </div>

      {/* TRENDING TIPSTERS */}
      <section className="mt-7 px-4">
        <SectionHeader
          title="Trending Tipsters"
          onAll={() => navigate('/tipsters')} />
        
        <div className="grid grid-cols-4 gap-2">
          {trendingTipsters.map((tipster, idx) =>
          <TipsterTile
            key={tipster.id}
            tipster={tipster}
            actionLabel={isFollowing(tipster.id) ? 'View' : 'Follow'}
            onAction={(e) => handleFollowAction(e, tipster.id)}
            onClick={() => navigate(`/tipsters/${tipster.id}`)}
            delay={0.05 * idx}
            index={idx} />

          )}
        </div>
      </section>

      {/* TOP TIPSTERS — WhatsApp-status style */}
      <section className="mt-7 px-4">
        <SectionHeader
          title="Top Tipsters"
          onAll={() => navigate('/tipsters')} />
        
        <div className="grid grid-cols-4 gap-2">
          {followedTipsters.map((tipster, idx) =>
          <StatusAvatar
            key={tipster.id}
            tipster={tipster}
            onClick={() => navigate(`/tipsters/${tipster.id}`)}
            delay={0.05 * idx}
            index={idx} />

          )}
        </div>
      </section>

      {/* ACTIVE BETSLIPS */}
      <section className="mt-7 px-4">
        <SectionHeader
          title="Active Betslips"
          onAll={() => navigate('/betslips')} />
        
        <div className="flex space-x-3">
          <BetslipTile
            icon={<CircleDot className="w-9 h-9" strokeWidth={2.5} />}
            label="DAILY BET"
            onClick={() => navigate('/betslips')}
            delay={0.05} />
          
          <BetslipTile
            icon={<TrainFront className="w-9 h-9" strokeWidth={2.5} />}
            label="TRENI"
            onClick={() => navigate('/betslips')}
            delay={0.1} />
          
          <BetslipTile
            icon={<Crown className="w-9 h-9" strokeWidth={2.5} />}
            label="SPECIAL BET"
            onClick={() => navigate('/betslips')}
            delay={0.15} />
          
        </div>
      </section>

      {/* Footer follow + support */}
      <section className="mt-6 px-4">
        <div className="bg-brand-primary border border-brand-secondary/40 rounded-full px-4 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center space-x-2.5 min-w-0">
            <span className="text-[11px] font-bold text-white whitespace-nowrap">
              Tap to follow us
            </span>
            <div className="flex items-center space-x-2 text-brand-secondary">
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="hover:brightness-125 transition"
                aria-label="Instagram">
                
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="hover:brightness-125 transition"
                aria-label="Facebook">
                
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="hover:brightness-125 transition"
                aria-label="WhatsApp">
                
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>
          <div className="flex items-center space-x-1.5 whitespace-nowrap">
            <span className="text-[10px] font-bold text-white">
              Customer Support
            </span>
            <button
              onClick={() => {}}
              className="px-2.5 py-[3px] rounded-full bg-brand-secondary text-brand-primaryDark text-[9px] font-extrabold hover:brightness-110 transition-all shadow-[0_0_10px_rgba(10,244,175,0.4)]">
              
              Live Chat
            </button>
          </div>
        </div>
      </section>
    </motion.div>);

}