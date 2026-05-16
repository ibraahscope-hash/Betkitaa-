import React, { useState, cloneElement } from 'react';
import { AdminShell } from '../../components/Admin/AdminShell';
import { useAdmin } from '../../context/AdminContext';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Edit,
  Trash2,
  DollarSign,
  Users,
  Activity,
  Target,
  Plus,
  Power,
  PowerOff,
  FileText,
  CheckCircle2,
  XCircle,
  Save,
  Zap,
  Award } from
'lucide-react';
import { isSlipLive } from '../../data/mockData';
import { toast } from 'sonner';
type Tab = 'slots' | 'history' | 'buyers' | 'stats';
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
export function AdminTipsterDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    tipsters,
    getTipsterEarnings,
    getSlipBuyers,
    getTipsterSlips,
    deleteTipster,
    updateBetslip,
    deleteBetslip,
    updateTipsterLast10
  } = useAdmin();
  const [activeTab, setActiveTab] = useState<Tab>('slots');
  const tipster = tipsters.find((t) => t.id === id);
  if (!tipster)
  return (
    <AdminShell title="Not Found" showBack>
        <div className="p-4 text-white">Tipster not found</div>
      </AdminShell>);

  const earnings = getTipsterEarnings(tipster.id);
  const buyers = getSlipBuyers(tipster.id);
  const slips = getTipsterSlips(tipster.id);
  const activeSlipsCount = slips.filter(isSlipLive).length;
  // Get the most recent slip per category
  const getSlotSlip = (category: 'certified' | 'storm') => {
    const matching = slips.filter((s) => s.category === category);
    if (matching.length === 0) return null;
    return matching[matching.length - 1];
  };
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this tipster?')) {
      deleteTipster(tipster.id);
      navigate('/admin/tipsters');
    }
  };
  const handleToggleActive = (slip: any) => {
    const nextActive = !(slip.isActive !== false);
    updateBetslip(slip.id, {
      isActive: nextActive
    });
    toast.success(nextActive ? 'Slip activated' : 'Slip deactivated');
  };
  const handleDeleteSlip = (slipId: string) => {
    if (window.confirm('Delete this slip permanently?')) {
      deleteBetslip(slipId);
      toast.success('Slip deleted');
    }
  };
  return (
    <AdminShell title="Tipster Profile" showBack>
      <div className="p-4 space-y-5 pb-24">
        {/* Header Profile */}
        <div className="bg-brand-primary border border-brand-secondary/20 rounded-3xl p-5 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-brand-secondary/10 to-transparent opacity-50" />
          <div className="relative flex justify-between items-start w-full mb-2">
            <div className="w-8" />
            <div className="w-20 h-20 rounded-full border-2 border-brand-secondary overflow-hidden mx-auto shadow-[0_0_15px_rgba(10,244,175,0.3)]">
              <img
                src={tipster.avatar}
                alt=""
                className="w-full h-full object-cover" />
              
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => navigate(`/admin/tipsters/${tipster.id}/edit`)}
                className="p-1.5 bg-brand-primaryDark rounded-full text-brand-muted hover:text-white border border-brand-secondary/20"
                aria-label="Edit profile">
                
                <Edit className="w-4 h-4" />
              </button>
              <button
                onClick={handleDelete}
                className="p-1.5 bg-brand-primaryDark rounded-full text-red-400 hover:text-red-300 border border-red-500/20"
                aria-label="Delete tipster">
                
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
          <h2 className="text-xl font-extrabold text-white relative z-10">
            {tipster.name}
          </h2>
          <p className="text-brand-secondary text-xs font-bold relative z-10">
            {tipster.specialty}
          </p>
          <p className="text-brand-muted text-[11px] mt-2 px-4 relative z-10 line-clamp-2">
            {tipster.bio}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <StatBox
            icon={<DollarSign />}
            label="Total Earnings"
            value={`TSh ${earnings.toLocaleString()}`} />
          
          <StatBox
            icon={<Users />}
            label="Followers"
            value={tipster.followers} />
          
          <StatBox
            icon={<Target />}
            label="Win Rate"
            value={`${tipster.winRate}%`} />
          
          <StatBox
            icon={<FileText />}
            label="Active Slips"
            value={`${activeSlipsCount}/${slips.length}`} />
          
        </div>

        {/* Tabs */}
        <div>
          <div className="flex space-x-1 bg-brand-primary border border-brand-secondary/15 rounded-xl p-1 mb-4 overflow-x-auto no-scrollbar">
            {(['slots', 'history', 'buyers', 'stats'] as Tab[]).map((tab) =>
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 px-3 text-xs font-bold uppercase rounded-lg transition-all whitespace-nowrap ${activeTab === tab ? 'bg-brand-secondary text-brand-primaryDark shadow-[0_0_10px_rgba(10,244,175,0.25)]' : 'text-brand-muted hover:text-white'}`}>
              
                {tab === 'slots' && 'Slips'}
                {tab === 'history' && 'History'}
                {tab === 'buyers' && `Buyers (${buyers.length})`}
                {tab === 'stats' && 'Stats'}
              </button>
            )}
          </div>

          {activeTab === 'slots' &&
          <div className="space-y-4">
              {CATEGORY_SLOTS.map((slot) => {
              const slip = getSlotSlip(slot.value);
              const live = slip ? isSlipLive(slip) : false;
              const accentClasses =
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
                  className={`bg-brand-primary rounded-2xl border ${accentClasses.border} ${accentClasses.glow} overflow-hidden`}>
                  
                    {/* Slot header */}
                    <div
                    className={`flex items-center justify-between px-4 py-3 border-b border-white/5 ${accentClasses.bg}`}>
                    
                      <div className="flex items-center space-x-2">
                        <Icon className={`w-4 h-4 ${accentClasses.text}`} />
                        <span
                        className={`text-[11px] font-extrabold tracking-wider ${accentClasses.text}`}>
                        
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

                    {/* Slot body */}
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

                        {/* Actions */}
                        <div className="flex space-x-2 pt-2 border-t border-white/5">
                          <button
                        onClick={() =>
                        navigate(`/admin/betslips/${slip.id}/edit`)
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
                    navigate(
                      `/admin/betslips/new?tipsterId=${tipster.id}&category=${slot.value}`
                    )
                    }
                    className="w-full p-6 flex flex-col items-center justify-center space-y-2 hover:bg-white/5 transition-colors">
                    
                        <div
                      className={`w-10 h-10 rounded-full ${accentClasses.bg} border ${accentClasses.border} flex items-center justify-center`}>
                      
                          <Plus className={`w-5 h-5 ${accentClasses.text}`} />
                        </div>
                        <p className="text-sm font-bold text-white">
                          Post {slot.label}
                        </p>
                        <p className="text-[10px] text-brand-muted">
                          No slip uploaded for this slot
                        </p>
                      </button>
                  }
                  </div>);

            })}
            </div>
          }

          {activeTab === 'history' &&
          <HistoryEditor
            last10={tipster.last10 || []}
            onSave={(next) => updateTipsterLast10(tipster.id, next)} />

          }

          {activeTab === 'buyers' &&
          <div className="space-y-2">
              {buyers.length === 0 ?
            <p className="text-brand-muted text-sm text-center py-8">
                  No buyers yet.
                </p> :

            buyers.map((buyer) =>
            <div
              key={buyer.id}
              className="bg-brand-primary border border-brand-secondary/10 rounded-xl p-3 flex justify-between items-center">
              
                    <div>
                      <p className="text-sm font-bold text-white">
                        @{buyer.username}
                      </p>
                      <p className="text-[10px] text-brand-muted">
                        {buyer.date}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-extrabold text-brand-secondary">
                        TSh {buyer.amount}
                      </p>
                      <span className="text-[8px] px-1.5 py-0.5 rounded bg-brand-secondary/10 text-brand-secondary uppercase">
                        {buyer.status}
                      </span>
                    </div>
                  </div>
            )
            }
            </div>
          }

          {activeTab === 'stats' &&
          <div className="bg-brand-primary rounded-xl p-4 border border-brand-secondary/10">
              <p className="text-brand-muted text-sm text-center">
                Performance charts coming soon.
              </p>
            </div>
          }
        </div>
      </div>
    </AdminShell>);

}
function HistoryEditor({
  last10,
  onSave



}: {last10: string[];onSave: (next: string[]) => void;}) {
  // Ensure exactly 10 slots (pad with W if missing)
  const initial = Array.from(
    {
      length: 10
    },
    (_, i) => (last10[i] === 'L' ? 'L' : 'W') as 'W' | 'L'
  );
  const [results, setResults] = useState<('W' | 'L')[]>(initial);
  const toggle = (idx: number) =>
  setResults((r) =>
  r.map((v, i) => i === idx ? v === 'W' ? 'L' : 'W' : v)
  );
  const handleSave = () => {
    onSave(results);
    toast.success('History imeupdate');
  };
  const wins = results.filter((r) => r === 'W').length;
  return (
    <div className="bg-brand-primary border border-brand-secondary/15 rounded-2xl p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-extrabold text-white">Last 10 History</h3>
          <p className="text-[11px] text-brand-muted mt-0.5">
            Tap kila duara — kijani (✓) = Win, nyekundu (✕) = Lost
          </p>
        </div>
        <span className="text-[11px] font-bold text-brand-secondary bg-brand-secondary/15 px-2.5 py-1 rounded-full">
          {wins}/10 Wins
        </span>
      </div>

      <div className="grid grid-cols-5 gap-2.5">
        {results.map((res, idx) => {
          const isWin = res === 'W';
          return (
            <button
              key={idx}
              onClick={() => toggle(idx)}
              className={`aspect-square rounded-full flex items-center justify-center transition-all border-2 ${isWin ? 'bg-emerald-500/15 border-emerald-400 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.25)]' : 'bg-red-500/15 border-red-400 text-red-400 shadow-[0_0_12px_rgba(239,68,68,0.2)]'}`}
              aria-label={`Match ${idx + 1}: ${isWin ? 'Win' : 'Loss'}`}>
              
              {isWin ?
              <CheckCircle2 className="w-6 h-6" strokeWidth={2.5} /> :

              <XCircle className="w-6 h-6" strokeWidth={2.5} />
              }
            </button>);

        })}
      </div>

      <p className="text-[10px] text-brand-muted text-center">
        Oldest <span className="text-brand-muted/60">→</span> Latest
      </p>

      <button
        onClick={handleSave}
        className="w-full py-3 rounded-xl bg-brand-secondary text-brand-primaryDark font-extrabold text-sm hover:brightness-110 transition-all flex items-center justify-center">
        
        <Save className="w-4 h-4 mr-2" /> Save History
      </button>
    </div>);

}
function StatBox({
  icon,
  label,
  value




}: {icon: React.ReactNode;label: string;value: string | number;}) {
  return (
    <div className="bg-brand-primary border border-brand-secondary/15 rounded-xl p-3 flex items-center space-x-3">
      <div className="w-8 h-8 rounded-full bg-brand-secondary/10 flex items-center justify-center text-brand-secondary">
        {cloneElement(icon as React.ReactElement, {
          className: 'w-4 h-4'
        })}
      </div>
      <div>
        <p className="text-[10px] text-brand-muted uppercase">{label}</p>
        <p className="text-sm font-extrabold text-white">{value}</p>
      </div>
    </div>);

}