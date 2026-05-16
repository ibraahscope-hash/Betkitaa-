import React from 'react';
import { AdminShell } from '../../components/Admin/AdminShell';
import { useAdmin } from '../../context/AdminContext';
import { useNavigate } from 'react-router-dom';
import {
  Plus,
  Search,
  ChevronRight,
  TrendingUp,
  Users,
  DollarSign } from
'lucide-react';
export function AdminTipsters() {
  const { tipsters, getTipsterEarnings } = useAdmin();
  const navigate = useNavigate();
  return (
    <AdminShell title="Manage Tipsters">
      <div className="p-4 space-y-4">
        <div className="flex items-center space-x-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-muted" />
            <input
              type="text"
              placeholder="Search tipsters..."
              className="w-full bg-brand-primary border border-brand-secondary/20 rounded-full py-2.5 pl-9 pr-4 text-sm text-white placeholder-brand-muted focus:outline-none focus:border-brand-secondary/50" />
            
          </div>
          <button className="w-10 h-10 bg-brand-secondary rounded-full flex items-center justify-center text-brand-primaryDark hover:brightness-110 transition-all shadow-[0_0_10px_rgba(10,244,175,0.3)]">
            <Plus className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3 pb-20">
          {tipsters.map((tipster) => {
            const earnings = getTipsterEarnings(tipster.id);
            return (
              <div
                key={tipster.id}
                onClick={() => navigate(`/admin/tipsters/${tipster.id}`)}
                className="bg-brand-primary border border-brand-secondary/15 rounded-2xl p-4 cursor-pointer hover:border-brand-secondary/40 transition-all shadow-lg">
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <img
                        src={tipster.avatar}
                        alt=""
                        className="w-12 h-12 rounded-full object-cover border-2 border-brand-secondary/50" />
                      
                      {tipster.verified &&
                      <div className="absolute -bottom-1 -right-1 bg-brand-primary rounded-full p-0.5">
                          <div className="w-3.5 h-3.5 bg-brand-secondary rounded-full flex items-center justify-center">
                            <span className="text-brand-primaryDark text-[8px] font-bold">
                              ✓
                            </span>
                          </div>
                        </div>
                      }
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold text-white tracking-tight">
                        {tipster.name}
                      </h3>
                      <p className="text-xs text-brand-secondary font-medium mt-0.5">
                        {tipster.specialty}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-brand-muted" />
                </div>

                <div className="grid grid-cols-3 gap-2 border-t border-white/5 pt-3">
                  <div className="text-center">
                    <div className="flex items-center justify-center text-brand-muted mb-1">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      <span className="text-[10px] uppercase">Win Rate</span>
                    </div>
                    <p className="text-sm font-bold text-white">
                      {tipster.winRate}%
                    </p>
                  </div>
                  <div className="text-center border-x border-white/5">
                    <div className="flex items-center justify-center text-brand-muted mb-1">
                      <Users className="w-3 h-3 mr-1" />
                      <span className="text-[10px] uppercase">Followers</span>
                    </div>
                    <p className="text-sm font-bold text-white">
                      {tipster.followers}
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center text-brand-secondary mb-1">
                      <DollarSign className="w-3 h-3 mr-0.5" />
                      <span className="text-[10px] uppercase">Revenue</span>
                    </div>
                    <p className="text-sm font-extrabold text-brand-secondary">
                      TSh {earnings.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>);

          })}
        </div>
      </div>
    </AdminShell>);

}