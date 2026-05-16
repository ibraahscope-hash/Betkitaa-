import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Share2,
  BarChart3,
  Bell,
  MessageCircle,
  Target,
  Zap,
  UserMinus,
  UserPlus,
  Receipt,
  Check,
  X } from
'lucide-react';
import { tipsters, betslips, betCompanies } from '../data/mockData';
import { motion, AnimatePresence } from 'framer-motion';
import { useFollow } from '../context/FollowContext';
import { BetCompanyBadge } from '../components/Betslips/BetCompanyBadge';
import { CountdownTimer } from '../components/Betslips/CountdownTimer';
type Tab = 'predictions' | 'stats' | 'about';
// Mirror the Betslips page helpers so cards look identical
type SlipCategory = 'certified' | 'storm';
const CATEGORY_LABELS: Record<SlipCategory, string> = {
  certified: 'CERTIFIED BET ✅',
  storm: 'ODDS STORM ⚡'
};
function getSlipCategory(slip: any): SlipCategory {
  const cat = slip?.category;
  if (cat === 'storm' || cat === 'certified') return cat;
  const oddsNum = parseFloat(String(slip.odds));
  return oddsNum > 3.0 ? 'storm' : 'certified';
}
function CompanyLogoPlate({ companyId }: {companyId: string;}) {
  const company = betCompanies[companyId as keyof typeof betCompanies];
  if (!company) return null;
  return (
    <div
      className={`h-7 px-2.5 rounded-md flex items-center justify-center shadow-sm ${company.bg}`}>
      
      <span className={`text-[11px] font-extrabold italic ${company.text}`}>
        {company.name}
      </span>
    </div>);

}
function CategoryPill({ category }: {category: SlipCategory;}) {
  const isStorm = category === 'storm';
  return (
    <span
      className={`inline-flex items-center gap-1 text-[10px] font-extrabold tracking-wider rounded-full px-3 py-1 border ${isStorm ? 'text-amber-200 bg-amber-700/20 border-amber-400' : 'text-emerald-300 bg-emerald-700/20 border-emerald-400'}`}>
      
      {CATEGORY_LABELS[category]}
    </span>);

}
export function TipsterDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toggleFollow, isFollowing, followerCount } = useFollow();
  const tipster = tipsters.find((t) => t.id === id);
  const [activeTab, setActiveTab] = useState<Tab>('predictions');
  const following = id ? isFollowing(id) : false;
  if (!tipster) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Tipster not found
      </div>);

  }
  const winCount = tipster.last10.filter((r) => r === 'W').length;
  // Calculate current win streak
  let currentStreak = 0;
  for (const result of tipster.last10) {
    if (result === 'W') currentStreak++;else
    break;
  }
  const handleFollowToggle = () => {
    if (id) toggleFollow(id);
  };
  // Get betslips belonging to this tipster
  const { isSlipLive } = require('../data/mockData');
  const tipsterBetslips = betslips.filter(
    (b) => b.tipster.id === tipster.id && isSlipLive(b)
  );
  return (
    <motion.div
      initial={{
        opacity: 0
      }}
      animate={{
        opacity: 1
      }}
      className="min-h-screen bg-brand-primaryDark pb-24">
      
      {/* TOP BAR */}
      <div className="sticky top-0 z-20 bg-brand-primaryDark/95 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center space-x-3 min-w-0">
            <button
              onClick={() => navigate(-1)}
              className="w-10 h-10 bg-brand-primary rounded-full flex items-center justify-center border border-white/10 hover:bg-brand-primaryLight transition-colors shrink-0"
              aria-label="Back">
              
              <ArrowLeft className="w-5 h-5 text-white" />
            </button>
            <h1 className="text-base font-extrabold text-white tracking-tight truncate">
              Tipster Profile
            </h1>
          </div>
          <div className="flex space-x-2 shrink-0">
            <button
              onClick={() => {}}
              className="w-10 h-10 bg-brand-primary rounded-full flex items-center justify-center border border-white/10 hover:bg-brand-primaryLight transition-colors"
              aria-label="Notifications">
              
              <Bell className="w-5 h-5 text-white" />
            </button>
            <button
              onClick={() => {
                navigator.clipboard?.
                writeText(window.location.href).
                catch(() => {});
              }}
              className="w-10 h-10 bg-brand-primary rounded-full flex items-center justify-center border border-white/10 hover:bg-brand-primaryLight transition-colors"
              aria-label="Share">
              
              <Share2 className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* PROFILE CARD */}
      <div className="px-4 pt-4 relative z-10">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.1
          }}
          className="bg-gradient-to-br from-brand-primary to-brand-primaryDark border border-brand-secondary/20 rounded-3xl p-6 shadow-2xl relative overflow-hidden">
          
          {/* Decorative ambient glow */}
          <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-56 h-56 bg-brand-secondary/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -right-10 w-40 h-40 bg-sky-400/10 rounded-full blur-3xl pointer-events-none" />

          {/* Centered avatar + name */}
          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Avatar with soft glow halo (no ring) */}
            <div className="relative shrink-0 mb-4">
              <div className="absolute inset-0 bg-brand-secondary/30 rounded-full blur-xl scale-110 pointer-events-none" />
              <img
                src={tipster.avatar}
                alt={tipster.name}
                className="relative w-28 h-28 rounded-full object-cover shadow-2xl shadow-brand-secondary/30" />
              
            </div>

            {/* Name + solid blue verified badge */}
            <div className="flex items-center justify-center gap-1.5">
              <h1 className="text-2xl font-extrabold text-white tracking-tight">
                {tipster.name}
              </h1>
              {tipster.verified &&
              <span
                aria-label="Verified tipster"
                className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-sky-500 shrink-0 shadow-sm shadow-sky-500/40">
                
                  <Check className="w-3 h-3 text-white" strokeWidth={3.5} />
                </span>
              }
            </div>
          </div>

          {/* Action buttons */}
          <div className="grid grid-cols-2 gap-3 mt-5 relative z-10">
            <motion.button
              whileTap={{
                scale: 0.97
              }}
              onClick={handleFollowToggle}
              className={`py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center ${following ? 'bg-brand-primaryLight text-white border border-brand-secondary/30 hover:bg-red-500/10 hover:border-red-500/30 hover:text-red-400' : 'bg-brand-secondary text-brand-primaryDark hover:brightness-110 shadow-lg shadow-brand-secondary/20'}`}>
              
              {following ?
              <>
                  <UserMinus className="w-4 h-4 mr-2" /> Unfollow
                </> :

              <>
                  <UserPlus className="w-4 h-4 mr-2" /> Follow
                </>
              }
            </motion.button>
            <motion.button
              whileTap={{
                scale: 0.97
              }}
              onClick={() => {}}
              className="py-3 rounded-xl font-bold text-sm border border-white/15 text-white hover:bg-white/5 transition-colors flex items-center justify-center">
              
              <MessageCircle className="w-4 h-4 mr-2" />
              Message
            </motion.button>
          </div>
        </motion.div>

        {/* STATS GRID — compact */}
        <div className="grid grid-cols-4 gap-1.5 mt-3">
          {[
          {
            label: 'Win Rate',
            value: `${tipster.winRate}%`,
            accent: true
          },
          {
            label: 'Followers',
            value: id ?
            followerCount(id, tipster.followers) :
            tipster.followers
          },
          {
            label: 'Tips',
            value: tipster.totalPredictions
          },
          {
            label: 'Profit',
            value: tipster.profit,
            accent: true
          }].
          map((stat, idx) =>
          <motion.div
            key={stat.label}
            initial={{
              opacity: 0,
              y: 8
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: 0.3 + idx * 0.05
            }}
            className={`bg-brand-primary border rounded-xl py-2 px-1 text-center ${stat.accent ? 'border-brand-secondary/25' : 'border-white/5'}`}>
            
              <p
              className={`text-[15px] font-black leading-tight ${stat.accent ? 'text-brand-secondary' : 'text-white'}`}>
              
                {stat.value}
              </p>
              <p className="text-[9px] text-brand-muted mt-0.5 font-semibold uppercase tracking-wide">
                {stat.label}
              </p>
            </motion.div>
          )}
        </div>

        {/* RECENT FORM — compact */}
        <motion.div
          initial={{
            opacity: 0,
            y: 8
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.5
          }}
          className="bg-brand-primary border border-white/5 rounded-xl px-3 py-2.5 mt-3">
          
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center">
              <Zap className="w-3.5 h-3.5 text-brand-secondary mr-1" />
              <h3 className="text-[11px] font-bold text-white uppercase tracking-wider">
                Recent Form
              </h3>
            </div>
            <span className="text-[10px] text-brand-secondary font-bold">
              {winCount}/10 Wins
            </span>
          </div>
          <div className="flex items-center justify-between gap-1.5">
            {tipster.last10.map((result, idx) => {
              const isWin = result === 'W';
              return (
                <motion.div
                  key={idx}
                  initial={{
                    scale: 0,
                    opacity: 0
                  }}
                  animate={{
                    scale: 1,
                    opacity: 1
                  }}
                  transition={{
                    delay: 0.5 + idx * 0.04,
                    type: 'spring',
                    stiffness: 400,
                    damping: 18
                  }}
                  className={`w-6 h-6 rounded-full flex items-center justify-center shadow-sm ${isWin ? 'bg-emerald-500 shadow-emerald-500/40' : 'bg-red-500 shadow-red-500/40'}`}
                  aria-label={isWin ? 'Win' : 'Loss'}>
                  
                  {isWin ?
                  <Check
                    className="w-3.5 h-3.5 text-white"
                    strokeWidth={3.5} /> :


                  <X className="w-3.5 h-3.5 text-white" strokeWidth={3.5} />
                  }
                </motion.div>);

            })}
          </div>
          <p className="text-[9px] text-brand-muted mt-1.5 text-center font-medium">
            Oldest → Latest
          </p>
        </motion.div>

        {/* TABS */}
        <div className="mt-6 mb-4 bg-brand-primary border border-brand-secondary/10 rounded-2xl p-1.5 flex relative">
          {(['predictions', 'stats', 'about'] as Tab[]).map((tab) =>
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="flex-1 py-2.5 text-xs font-bold relative z-10 capitalize transition-colors">
            
              {activeTab === tab &&
            <motion.div
              layoutId="detail-tab-indicator"
              className="absolute inset-0 bg-brand-secondary rounded-xl shadow-lg shadow-brand-secondary/20"
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 30
              }} />

            }
              <span
              className={`relative z-10 ${activeTab === tab ? 'text-brand-primaryDark' : 'text-white/70'}`}>
              
                {tab}
              </span>
            </button>
          )}
        </div>

        {/* TAB CONTENT */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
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
            transition={{
              duration: 0.2
            }}>
            
            {activeTab === 'predictions' &&
            <div className="space-y-4">
                {tipsterBetslips.length === 0 ?
              <div className="text-center py-12 bg-brand-primary rounded-2xl border border-brand-secondary/10 border-dashed">
                    <div className="w-14 h-14 rounded-full bg-brand-primaryDark flex items-center justify-center mx-auto mb-3">
                      <Receipt className="w-7 h-7 text-brand-muted" />
                    </div>
                    <p className="text-white font-bold mb-1">
                      No active betslips
                    </p>
                    <p className="text-xs text-brand-muted">
                      Check back soon for fresh predictions
                    </p>
                  </div> :

              tipsterBetslips.map((slip, idx) => {
                const category = getSlipCategory(slip);
                return (
                  <motion.div
                    initial={{
                      opacity: 0,
                      y: 8
                    }}
                    animate={{
                      opacity: 1,
                      y: 0
                    }}
                    transition={{
                      delay: idx * 0.05
                    }}
                    key={slip.id}
                    onClick={() => navigate(`/betslips/${slip.id}`)}
                    className="bg-brand-primary rounded-2xl border border-white/5 shadow-lg overflow-hidden cursor-pointer hover:border-brand-secondary/30 transition-colors">
                    
                        {/* Header: avatar + name + category pill */}
                        <div className="flex items-center justify-between px-4 py-3">
                          <div className="flex items-center space-x-3 min-w-0">
                            <img
                          src={slip.tipster.avatar}
                          alt={slip.tipster.name}
                          className="w-11 h-11 rounded-full bg-brand-primaryDark object-cover shrink-0" />
                        
                            <div className="min-w-0">
                              <div className="flex items-center space-x-1">
                                <p className="text-[15px] font-extrabold text-white tracking-tight truncate">
                                  {slip.tipster.name}
                                </p>
                                {slip.tipster.verified &&
                            <CheckCircle2 className="w-4 h-4 text-sky-400 fill-sky-400/20 shrink-0" />
                            }
                              </div>
                              <p className="text-[12px] font-medium text-brand-muted truncate">
                                Followers • {slip.tipster.followers}
                              </p>
                            </div>
                          </div>
                          <CategoryPill category={category} />
                        </div>

                        <div className="h-px bg-white/10" />

                        {/* Body */}
                        <div className="px-4 pt-3 pb-4">
                          {/* Odds */}
                          <div className="mb-2.5">
                            <p className="text-2xl font-black text-white leading-none">
                              {slip.odds}
                            </p>
                            <p className="text-[12px] font-semibold text-white/80 mt-1">
                              Odds
                            </p>
                          </div>

                          {/* Validity + Price row */}
                          <div className="flex items-center justify-between mb-3">
                            <p className="text-[13px] font-semibold text-white/90">
                              Validity Time •{' '}
                              <CountdownTimer
                            hours={slip.validityHours}
                            minutes={slip.validityMinutes}
                            seconds={slip.validitySeconds}
                            className="text-white" />
                          
                            </p>
                            <p className="text-[15px] font-extrabold text-white whitespace-nowrap">
                              Tzs {slip.price}/=
                            </p>
                          </div>

                          {/* Company logos */}
                          <div className="flex items-center flex-wrap gap-2 mb-3.5">
                            {slip.companies.map((cid: string) =>
                        <CompanyLogoPlate key={cid} companyId={cid} />
                        )}
                          </div>

                          {/* CTA */}
                          <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/betslips/${slip.id}`);
                        }}
                        className="w-full py-3.5 rounded-full font-extrabold text-white text-[15px] bg-gradient-to-r from-teal-500 via-emerald-400 to-green-400 hover:brightness-110 transition-all shadow-[0_6px_20px_rgba(16,185,129,0.35)]"
                        style={{
                          textShadow: '0 1px 2px rgba(0,0,0,0.25)'
                        }}>
                        
                            View betslips
                          </button>
                        </div>
                      </motion.div>);

              })
              }
              </div>
            }

            {activeTab === 'stats' &&
            <div className="space-y-4">
                <div className="bg-brand-primary border border-brand-secondary/10 rounded-2xl p-5">
                  <h4 className="text-sm font-bold text-white mb-4 flex items-center">
                    <BarChart3 className="w-4 h-4 mr-1.5 text-brand-secondary" />
                    Performance Overview
                  </h4>
                  <div className="space-y-4">
                    {[
                  {
                    label: 'Win Rate',
                    value: tipster.winRate,
                    max: 100,
                    color: 'bg-brand-secondary'
                  },
                  {
                    label: 'Consistency',
                    value: 85,
                    max: 100,
                    color: 'bg-brand-secondary'
                  },
                  {
                    label: 'Avg Odds Skill',
                    value: 72,
                    max: 100,
                    color: 'bg-brand-secondary'
                  },
                  {
                    label: 'ROI Score',
                    value: 91,
                    max: 100,
                    color: 'bg-brand-secondary'
                  }].
                  map((bar) =>
                  <div key={bar.label}>
                        <div className="flex justify-between text-xs mb-1.5">
                          <span className="text-brand-muted font-medium">
                            {bar.label}
                          </span>
                          <span className="text-white font-bold">
                            {bar.value}%
                          </span>
                        </div>
                        <div className="h-2 bg-brand-primaryDark rounded-full overflow-hidden">
                          <motion.div
                        initial={{
                          width: 0
                        }}
                        animate={{
                          width: `${bar.value / bar.max * 100}%`
                        }}
                        transition={{
                          duration: 0.8,
                          ease: 'easeOut'
                        }}
                        className={`h-full ${bar.color} rounded-full`} />
                      
                        </div>
                      </div>
                  )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {[
                {
                  label: 'Avg Odds',
                  value: tipster.avgOdds
                },
                {
                  label: 'Total Profit',
                  value: tipster.profit
                },
                {
                  label: 'Total Tips',
                  value: tipster.totalPredictions
                },
                {
                  label: 'Subscription',
                  value: tipster.price
                }].
                map((stat) =>
                <div
                  key={stat.label}
                  className="bg-brand-primary border border-brand-secondary/10 rounded-2xl p-4">
                  
                      <p className="text-xs text-brand-muted mb-1 font-medium">
                        {stat.label}
                      </p>
                      <p className="text-lg font-extrabold text-white">
                        {stat.value}
                      </p>
                    </div>
                )}
                </div>
              </div>
            }

            {activeTab === 'about' &&
            <div className="bg-brand-primary border border-brand-secondary/10 rounded-2xl p-5 space-y-4">
                <div>
                  <h4 className="text-sm font-bold text-white mb-2">
                    Biography
                  </h4>
                  <p className="text-sm text-white/70 leading-relaxed">
                    {tipster.bio}
                  </p>
                </div>
                {(tipster as any).goal &&
              <div className="pt-4 border-t border-white/5">
                    <h4 className="text-sm font-bold text-white mb-2 flex items-center">
                      <Target className="w-4 h-4 mr-1.5 text-brand-secondary" />
                      Goal
                    </h4>
                    <div className="bg-brand-secondary/10 border border-brand-secondary/20 rounded-xl p-3">
                      <p className="text-sm text-brand-secondary leading-relaxed font-medium italic">
                        " {(tipster as any).goal} "
                      </p>
                    </div>
                  </div>
              }
                <div className="pt-4 border-t border-white/5">
                  <h4 className="text-sm font-bold text-white mb-3">Details</h4>
                  <div className="space-y-2.5 text-sm">
                    <div className="flex justify-between">
                      <span className="text-brand-muted font-medium">
                        Specialty
                      </span>
                      <span className="text-white font-semibold">
                        {tipster.specialty}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-brand-muted font-medium">
                        Location
                      </span>
                      <span className="text-white font-semibold">
                        {tipster.location}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-brand-muted font-medium">
                        Member Since
                      </span>
                      <span className="text-white font-semibold">
                        {tipster.joinedDate}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-brand-muted font-medium">
                        Status
                      </span>
                      <span className="text-brand-secondary font-bold">
                        {tipster.verified ? 'Verified Pro' : 'Standard'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-brand-muted font-medium">
                        Current Streak
                      </span>
                      <span
                      className={`font-bold ${currentStreak >= 3 ? 'text-orange-400' : 'text-white'}`}>
                      
                        {currentStreak > 0 ?
                      `${currentStreak} Wins` :
                      'No streak'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            }
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>);

}