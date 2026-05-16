import React from 'react';
import { AdminShell } from '../../components/Admin/AdminShell';
import { useAdmin } from '../../context/AdminContext';
import { useNavigate } from 'react-router-dom';
import {
  Plus,
  Search,
  Filter,
  Clock,
  CheckCircle2,
  XCircle } from
'lucide-react';
import { isSlipLive } from '../../data/mockData';
export function AdminBetslips() {
  const { betslips } = useAdmin();
  const navigate = useNavigate();
  return (
    <AdminShell title="Manage Betslips">
      <div className="p-4 space-y-4">
        <div className="flex items-center space-x-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-muted" />
            <input
              type="text"
              placeholder="Search betslips..."
              className="w-full bg-brand-primary border border-brand-secondary/20 rounded-full py-2.5 pl-9 pr-4 text-sm text-white placeholder-brand-muted focus:outline-none focus:border-brand-secondary/50" />
            
          </div>
          <button className="w-10 h-10 bg-brand-primary border border-brand-secondary/30 rounded-full flex items-center justify-center text-brand-secondary hover:bg-brand-secondary/10 transition-all">
            <Filter className="w-4 h-4" />
          </button>
          <button
            onClick={() => navigate('/admin/betslips/new')}
            className="w-10 h-10 bg-brand-secondary rounded-full flex items-center justify-center text-brand-primaryDark hover:brightness-110 transition-all shadow-[0_0_10px_rgba(10,244,175,0.3)]">
            
            <Plus className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3 pb-20">
          {betslips.map((slip) => {
            const active = isSlipLive(slip);
            return (
              <div
                key={slip.id}
                onClick={() => navigate(`/admin/betslips/${slip.id}/edit`)}
                className={`bg-brand-primary border rounded-2xl p-4 cursor-pointer transition-colors ${active ? 'border-brand-secondary/30 shadow-[0_0_15px_rgba(10,244,175,0.05)]' : 'border-white/10 opacity-75'}`}>
                
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center space-x-3">
                    <img
                      src={slip.tipster.avatar}
                      alt=""
                      className="w-8 h-8 rounded-full object-cover border border-white/10" />
                    
                    <div>
                      <span className="text-sm font-bold text-white">
                        {slip.tipster.name}
                      </span>
                      <div className="flex items-center mt-0.5">
                        {active ?
                        <span className="flex items-center text-[10px] font-bold text-brand-secondary">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-secondary mr-1 animate-pulse" />
                            ACTIVE
                          </span> :

                        <span className="flex items-center text-[10px] font-bold text-brand-muted">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-muted mr-1" />
                            INACTIVE
                          </span>
                        }
                      </div>
                    </div>
                  </div>
                  <span
                    className={`text-[10px] font-extrabold px-2.5 py-1 rounded-md uppercase ${slip.status === 'Won' ? 'bg-brand-secondary/20 text-brand-secondary' : slip.status === 'Lost' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                    
                    {slip.status}
                  </span>
                </div>

                <div className="bg-brand-primaryDark/50 rounded-xl p-3 mb-3 border border-white/5">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-white">
                      {slip.league}
                    </span>
                    <span
                      className={`text-[10px] font-extrabold px-2 py-0.5 rounded uppercase tracking-wider ${slip.category === 'storm' ? 'bg-amber-500/20 text-amber-300 border border-amber-400/40' : slip.category === 'certified' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40' : 'bg-white text-brand-primaryDark'}`}>
                      
                      {slip.category === 'storm' ?
                      'ODDS STORM ⚡' :
                      slip.category === 'certified' ?
                      'CERTIFIED BET ✅' :
                      slip.category}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    {slip.matches?.slice(0, 2).map((m: any, i: number) =>
                    <div key={i} className="flex justify-between text-xs">
                        <span className="text-brand-muted truncate pr-2">
                          {m.match}
                        </span>
                        <span className="text-white font-bold shrink-0">
                          {m.pick}
                        </span>
                      </div>
                    )}
                    {slip.matches?.length > 2 &&
                    <p className="text-[10px] text-brand-muted/60 pt-1">
                        +{slip.matches.length - 2} more
                      </p>
                    }
                  </div>
                </div>

                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] text-brand-muted uppercase tracking-wider">
                      Total Odds
                    </p>
                    <p className="text-lg font-black text-white mt-0.5">
                      {slip.odds}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-brand-muted uppercase tracking-wider">
                      Price
                    </p>
                    <p className="text-base font-black text-brand-secondary">
                      TSh {slip.price}
                    </p>
                  </div>
                </div>
              </div>);

          })}
        </div>
      </div>
    </AdminShell>);

}