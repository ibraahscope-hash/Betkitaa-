import React, { useState } from 'react';
import { Receipt, CheckCircle2 } from 'lucide-react';
import { betslips, isSlipLive, betCompanies } from '../data/mockData';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CountdownTimer } from '../components/Betslips/CountdownTimer';
const TABS = [
{
  id: 'certified',
  label: 'CERTIFIED BET ✅'
},
{
  id: 'storm',
  label: 'ODDS STORM ⚡'
}] as
const;
type TabId = (typeof TABS)[number]['id'];
// Determine a slip's category — prefer explicit category from the form, fall back to odds-based heuristic
function getSlipCategory(slip: (typeof betslips)[number]): TabId {
  const cat = (slip as any).category;
  if (cat === 'storm' || cat === 'certified') return cat;
  const oddsNum = parseFloat(String(slip.odds));
  return oddsNum > 3.0 ? 'storm' : 'certified';
}
function getCategoryLabel(cat: TabId): string {
  return TABS.find((t) => t.id === cat)?.label ?? '';
}
// Compact logo-plate used inside the card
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
// Category pill replacing the old status pill — shows the slip's category
function CategoryPill({ category }: {category: TabId;}) {
  const isStorm = category === 'storm';
  return (
    <span
      className={`inline-flex items-center gap-1 text-[10px] font-extrabold tracking-wider rounded-full px-3 py-1 border ${isStorm ? 'text-amber-200 bg-amber-700/20 border-amber-400' : 'text-emerald-300 bg-emerald-700/20 border-emerald-400'}`}>
      
      {getCategoryLabel(category)}
    </span>);

}
export function Betslips() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabId>('certified');
  const visibleSlips = betslips.
  filter(isSlipLive).
  filter((slip) => getSlipCategory(slip) === activeTab);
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
      className="p-4 bg-brand-primaryDark min-h-screen pb-24">
      
      {/* Title */}
      <div className="mb-5 pt-2">
        <h1 className="text-2xl font-extrabold text-white tracking-tight">
          Betslips
        </h1>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2.5 mb-4 overflow-x-auto no-scrollbar">
        {TABS.map((t) => {
          const isActive = activeTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`shrink-0 px-5 py-3 rounded-full text-[11px] font-extrabold tracking-wider transition-all ${isActive ? 'bg-brand-secondary text-white shadow-[0_4px_16px_rgba(245,124,0,0.35)]' : 'bg-transparent text-white border border-white/15 hover:border-white/30'}`}>
              
              {t.label}
            </button>);

        })}
      </div>

      {/* Section label */}
      <p className="text-brand-secondary text-sm font-extrabold mb-3">
        Premium Tipsters
      </p>

      <div className="space-y-4">
        {visibleSlips.length > 0 ?
        visibleSlips.map((slip, idx) => {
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
                      Tzs 200/=
                    </p>
                  </div>

                  {/* Company logos */}
                  <div className="flex items-center flex-wrap gap-2 mb-3.5">
                    {slip.companies.map((cid) =>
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

        }) :

        <div className="text-center py-16 bg-brand-primary rounded-3xl border border-brand-secondary/10 border-dashed">
            <div className="w-16 h-16 rounded-full bg-brand-primaryDark flex items-center justify-center mx-auto mb-4">
              <Receipt className="w-8 h-8 text-brand-muted" />
            </div>
            <p className="text-white font-bold mb-1">
              No betslips in this category
            </p>
            <p className="text-sm text-brand-muted">
              Try the other tab or check back later.
            </p>
          </div>
        }
      </div>
    </motion.div>);

}