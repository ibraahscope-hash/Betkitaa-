import React, { useMemo, useState } from 'react';
import { Filter, Search, Users, Sparkles, X } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { tipsters } from '../data/mockData';
import { TipsterCard } from '../components/Tipsters/TipsterCard';
import { motion, AnimatePresence } from 'framer-motion';
export function Tipsters() {
  const [search, setSearch] = useState('');
  const [activeSort, setActiveSort] = useState<
    'Win Rate' | 'Followers' | 'Predictions'>(
    'Win Rate');
  const [filterOpen, setFilterOpen] = useState(false);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [minWinRate, setMinWinRate] = useState(0);
  const sorts: Array<'Win Rate' | 'Followers' | 'Predictions'> = [
  'Win Rate',
  'Followers',
  'Predictions'];

  const filtered = useMemo(() => {
    const parseFollowers = (s: string) => parseInt(s.replace(/,/g, '')) || 0;
    let list = tipsters.filter((t) => {
      const matchesSearch =
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.specialty.toLowerCase().includes(search.toLowerCase());
      const matchesVerified = !verifiedOnly || t.verified;
      const matchesWinRate = t.winRate >= minWinRate;
      return matchesSearch && matchesVerified && matchesWinRate;
    });
    list = [...list].sort((a, b) => {
      if (activeSort === 'Win Rate') return b.winRate - a.winRate;
      if (activeSort === 'Followers')
      return parseFollowers(b.followers) - parseFollowers(a.followers);
      return b.totalPredictions - a.totalPredictions;
    });
    return list;
  }, [search, activeSort, verifiedOnly, minWinRate]);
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
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">
            Tipsters
          </h1>
          <p className="text-sm font-medium text-brand-muted mt-0.5">
            Follow the best predictors
          </p>
        </div>
        <button
          onClick={() => setFilterOpen(true)}
          className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors ${verifiedOnly || minWinRate > 0 ? 'bg-brand-secondary border-brand-secondary text-brand-primaryDark' : 'bg-brand-primary border-brand-secondary/15 text-white hover:bg-brand-primaryLight'}`}>
          
          <Filter className="w-5 h-5" />
        </button>
      </div>

      <div className="mb-5">
        <Input
          placeholder="Search tipsters..."
          icon={<Search className="w-5 h-5" />}
          value={search}
          onChange={(e) => setSearch(e.target.value)} />
        
      </div>

      <div className="flex space-x-2 mb-6 overflow-x-auto hide-scrollbar pb-2">
        {sorts.map((sort) =>
        <button
          key={sort}
          onClick={() => setActiveSort(sort)}
          className={`px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all ${activeSort === sort ? 'bg-brand-secondary text-brand-primaryDark shadow-[0_0_15px_rgba(10,244,175,0.2)]' : 'bg-brand-primary text-white border border-brand-secondary/15 hover:bg-brand-primaryLight'}`}>
          
            {sort}
          </button>
        )}
      </div>

      <div className="bg-brand-primary rounded-3xl p-6 border border-brand-secondary/15 mb-6 flex items-center justify-between relative overflow-hidden shadow-xl">
        <div className="absolute -right-8 -top-8 w-32 h-32 bg-brand-secondary/20 rounded-full blur-3xl" />
        <div className="relative z-10">
          <div className="flex items-center mb-1">
            <Sparkles className="w-4 h-4 text-brand-secondary mr-1.5" />
            <p className="text-xs font-bold text-brand-secondary uppercase tracking-wider">
              Join our community
            </p>
          </div>
          <h2 className="text-xl font-extrabold text-white mb-1 tracking-tight">
            {tipsters.length}+ Expert Tipsters
          </h2>
          <p className="text-sm font-medium text-brand-muted">
            Follow the best and win more
          </p>
        </div>
        <div className="w-14 h-14 rounded-2xl bg-brand-secondaryDim border border-brand-secondary/20 flex items-center justify-center relative z-10 shadow-inner">
          <Users className="w-7 h-7 text-brand-secondary" />
        </div>
      </div>

      <div className="space-y-4">
        {filtered.length > 0 ?
        filtered.map((tipster, idx) =>
        <motion.div
          key={tipster.id}
          initial={{
            opacity: 0,
            y: 10
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: idx * 0.05
          }}>
          
              <TipsterCard tipster={tipster} />
            </motion.div>
        ) :

        <div className="text-center py-12 bg-brand-primary rounded-3xl border border-brand-secondary/10 border-dashed">
            <Search className="w-10 h-10 text-brand-muted mx-auto mb-3" />
            <p className="text-white font-bold mb-1">No tipsters found</p>
            <p className="text-sm text-brand-muted">
              Try a different search or filter.
            </p>
          </div>
        }
      </div>

      {/* FILTER SHEET */}
      <AnimatePresence>
        {filterOpen &&
        <>
            <motion.div
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            exit={{
              opacity: 0
            }}
            onClick={() => setFilterOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40" />
          
            <motion.div
            initial={{
              y: '100%'
            }}
            animate={{
              y: 0
            }}
            exit={{
              y: '100%'
            }}
            transition={{
              type: 'spring',
              damping: 30,
              stiffness: 300
            }}
            className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-brand-primary rounded-t-3xl p-6 z-50 border-t border-brand-secondary/20 shadow-2xl">
            
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-extrabold text-white">Filters</h3>
                <button
                onClick={() => setFilterOpen(false)}
                className="w-9 h-9 rounded-full bg-brand-primaryDark flex items-center justify-center">
                
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="mb-6">
                <p className="text-sm font-bold text-white mb-3">
                  Min Win Rate
                </p>
                <div className="flex space-x-2">
                  {[0, 70, 75, 80].map((rate) =>
                <button
                  key={rate}
                  onClick={() => setMinWinRate(rate)}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${minWinRate === rate ? 'bg-brand-secondary text-brand-primaryDark' : 'bg-brand-primaryDark text-white border border-brand-secondary/15'}`}>
                  
                      {rate === 0 ? 'Any' : `${rate}%+`}
                    </button>
                )}
                </div>
              </div>

              <label className="flex items-center justify-between p-4 bg-brand-primaryDark rounded-xl mb-6 cursor-pointer">
                <span className="text-sm font-semibold text-white">
                  Verified tipsters only
                </span>
                <div
                className={`w-12 h-7 rounded-full p-1 transition-colors ${verifiedOnly ? 'bg-brand-secondary' : 'bg-brand-primary'}`}>
                
                  <input
                  type="checkbox"
                  checked={verifiedOnly}
                  onChange={(e) => setVerifiedOnly(e.target.checked)}
                  className="opacity-0 absolute" />
                
                  <motion.div
                  animate={{
                    x: verifiedOnly ? 20 : 0
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 500,
                    damping: 30
                  }}
                  className="w-5 h-5 bg-white rounded-full shadow-md" />
                
                </div>
              </label>

              <div className="flex space-x-3">
                <button
                onClick={() => {
                  setVerifiedOnly(false);
                  setMinWinRate(0);
                }}
                className="flex-1 py-3.5 rounded-xl font-bold text-white bg-brand-primaryDark border border-brand-secondary/15">
                
                  Reset
                </button>
                <button
                onClick={() => setFilterOpen(false)}
                className="flex-1 py-3.5 rounded-xl font-bold text-brand-primaryDark bg-brand-secondary shadow-[0_0_15px_rgba(10,244,175,0.2)]">
                
                  Apply
                </button>
              </div>
            </motion.div>
          </>
        }
      </AnimatePresence>
    </motion.div>);

}