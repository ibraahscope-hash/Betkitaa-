import React from 'react';
import { TipsterShell } from '../../components/TipsterAdmin/TipsterShell';
import { useAdmin } from '../../context/AdminContext';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit, Trash2, Power, PowerOff, Award, Zap } from 'lucide-react';
import { isSlipLive } from '../../data/mockData';
import { toast } from 'sonner';
const CATEGORY_SLOTS = [
{
  value: 'certified',
  label: 'CERTIFIED BET ✅',
  accent: 'emerald',
  icon: Award
},
{
  value: 'storm',
  label: 'ODDS STORM ⚡',
  accent: 'amber',
  icon: Zap
}] as
const;
export function TipsterAdminSlips() {
  const { user } = useAuth();
  const { getTipsterSlips, updateBetslip, deleteBetslip } = useAdmin();
  const navigate = useNavigate();
  const slips = getTipsterSlips(user?.tipsterId || '');
  const getSlotSlip = (category: 'certified' | 'storm') => {
    const matching = slips.filter((s) => s.category === category);
    if (matching.length === 0) return null;
    return matching[matching.length - 1];
  };
  const handleToggleActive = (slip: any) => {
    const nextActive = !(slip.isActive !== false);
    updateBetslip(slip.id, {
      isActive: nextActive
    });
    toast.success(nextActive ? 'Slip activated' : 'Slip deactivated');
  };
  const handleDeleteSlip = (slipId: string) => {
    if (window.confirm('Futa slip hii kabisa?')) {
      deleteBetslip(slipId);
      toast.success('Slip imefutwa');
    }
  };
  return (
    <TipsterShell title="My Betslips">
      <div className="p-4 space-y-4">
        <div className="text-center mb-2">
          <p className="text-brand-muted text-xs">
            Una slots <span className="text-white font-bold">mbili tu</span> —
            kila category na slip yake
          </p>
        </div>

        {CATEGORY_SLOTS.map((slot) => {
          const slip = getSlotSlip(slot.value);
          const live = slip ? isSlipLive(slip) : false;
          const accent =
          slot.accent === 'emerald' ?
          {
            border: 'border-emerald-400/40',
            bg: 'bg-emerald-500/10',
            text: 'text-emerald-300',
            glow: 'shadow-[0_0_20px_rgba(16,185,129,0.15)]'
          } :
          {
            border: 'border-amber-400/40',
            bg: 'bg-amber-500/10',
            text: 'text-amber-300',
            glow: 'shadow-[0_0_20px_rgba(245,158,11,0.15)]'
          };
          const Icon = slot.icon;
          return (
            <div
              key={slot.value}
              className={`bg-brand-primary rounded-2xl border ${accent.border} ${accent.glow} overflow-hidden`}>
              
              <div
                className={`flex items-center justify-between px-4 py-3 border-b border-white/5 ${accent.bg}`}>
                
                <div className="flex items-center space-x-2">
                  <Icon className={`w-4 h-4 ${accent.text}`} />
                  <span
                    className={`text-[11px] font-extrabold tracking-wider ${accent.text}`}>
                    
                    {slot.label}
                  </span>
                </div>
                {slip &&
                <span
                  className={`flex items-center text-[9px] font-bold px-2 py-0.5 rounded ${live ? 'bg-emerald-500/20 text-emerald-300' : 'bg-white/5 text-brand-muted'}`}>
                  
                    <span
                    className={`w-1.5 h-1.5 rounded-full mr-1 ${live ? 'bg-emerald-400 animate-pulse' : 'bg-brand-muted'}`} />
                  
                    {live ? 'ACTIVE' : 'INACTIVE'}
                  </span>
                }
              </div>

              {slip ?
              <div className="p-4 space-y-3">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[10px] text-brand-muted uppercase tracking-wider">
                        Odds
                      </p>
                      <p className="text-2xl font-black text-white leading-none mt-0.5">
                        {slip.odds}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-brand-muted uppercase tracking-wider">
                        Price
                      </p>
                      <p className="text-base font-extrabold text-brand-secondary leading-none mt-0.5">
                        TSh {slip.price}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-brand-muted">
                      Codes:{' '}
                      <span className="text-white font-bold">
                        {slip.bookingCodes?.length || 0}
                      </span>
                    </span>
                    <span
                    className={`font-bold uppercase px-2 py-0.5 rounded ${slip.status === 'Won' ? 'bg-emerald-500/20 text-emerald-300' : slip.status === 'Lost' ? 'bg-red-500/20 text-red-300' : 'bg-yellow-500/20 text-yellow-300'}`}>
                    
                      {slip.status}
                    </span>
                  </div>

                  <div className="flex space-x-2 pt-2 border-t border-white/5">
                    <button
                    onClick={() =>
                    navigate(`/tipster-admin/slips/${slip.id}/edit`)
                    }
                    className="flex-1 py-2 rounded-lg bg-brand-primaryDark border border-brand-secondary/30 text-brand-secondary text-[11px] font-bold hover:bg-brand-secondary/10 transition-colors flex items-center justify-center">
                    
                      <Edit className="w-3 h-3 mr-1" /> Edit
                    </button>
                    <button
                    onClick={() => handleToggleActive(slip)}
                    className={`flex-1 py-2 rounded-lg border text-[11px] font-bold transition-colors flex items-center justify-center ${live ? 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/20' : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20'}`}>
                    
                      {live ?
                    <>
                          <PowerOff className="w-3 h-3 mr-1" /> Off
                        </> :

                    <>
                          <Power className="w-3 h-3 mr-1" /> On
                        </>
                    }
                    </button>
                    <button
                    onClick={() => handleDeleteSlip(slip.id)}
                    className="py-2 px-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 transition-colors"
                    aria-label="Delete slip">
                    
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div> :

              <button
                onClick={() =>
                navigate(`/tipster-admin/slips/new?category=${slot.value}`)
                }
                className="w-full p-6 flex flex-col items-center justify-center space-y-2 hover:bg-white/5 transition-colors">
                
                  <div
                  className={`w-10 h-10 rounded-full ${accent.bg} border ${accent.border} flex items-center justify-center`}>
                  
                    <Plus className={`w-5 h-5 ${accent.text}`} />
                  </div>
                  <p className="text-sm font-bold text-white">
                    Post {slot.label}
                  </p>
                  <p className="text-[10px] text-brand-muted">
                    Hujapload slip ya category hii
                  </p>
                </button>
              }
            </div>);

        })}
      </div>
    </TipsterShell>);

}