import React, { useEffect, useState } from 'react';
import { TipsterShell } from '../../components/TipsterAdmin/TipsterShell';
import { useAdmin } from '../../context/AdminContext';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import {
  Plus,
  Trash2,
  Palette,
  CheckCircle,
  XCircle,
  CheckCircle2 } from
'lucide-react';
import { toast } from 'sonner';
const PRESET_COLORS = [
'#ef4444',
'#3b82f6',
'#22c55e',
'#eab308',
'#a855f7',
'#f97316',
'#ffffff',
'#000000'];

const CATEGORY_OPTIONS = [
{
  value: 'certified',
  label: 'CERTIFIED BET ✅'
},
{
  value: 'storm',
  label: 'ODDS STORM ⚡'
}] as
const;
export function TipsterAdminSlipForm() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { tipsters, addBetslip, betslips, updateBetslip } = useAdmin();
  const isEdit = Boolean(id);
  const existingSlip = isEdit ? betslips.find((b) => b.id === id) : null;
  const tipster = tipsters.find((t) => t.id === user?.tipsterId);
  const presetCategory = searchParams.get('category') || '';
  const [formData, setFormData] = useState({
    category:
    existingSlip?.category as string || (
    presetCategory === 'storm' || presetCategory === 'certified' ?
    presetCategory :
    'certified'),
    odds: existingSlip?.odds || '',
    price: existingSlip?.price || '',
    status: existingSlip?.status || 'Pending',
    validityHours: existingSlip?.validityHours?.toString() || '24',
    validityMinutes: existingSlip?.validityMinutes?.toString() || '0',
    isActive: existingSlip?.isActive !== false
  });
  const [bookingCodes, setBookingCodes] = useState(
    existingSlip?.bookingCodes || [
    {
      company: 'sportybet',
      code: '',
      iconColor: '#ef4444'
    }]

  );
  useEffect(() => {
    if (!CATEGORY_OPTIONS.some((c) => c.value === formData.category)) {
      const oddsNum = parseFloat(String(formData.odds || '0'));
      setFormData((f) => ({
        ...f,
        category: oddsNum > 3.0 ? 'storm' : 'certified'
      }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const handleSave = () => {
    if (!formData.odds || !formData.price) {
      toast.error('Total Odds na Price ni lazima');
      return;
    }
    if (!bookingCodes.some((bc: any) => bc.code?.trim())) {
      toast.error('Weka angalau Booking Code moja');
      return;
    }
    const slipData = {
      ...formData,
      tipster,
      bookingCodes,
      companies: bookingCodes.map((bc: any) => bc.company),
      validityHours: parseInt(formData.validityHours || '0', 10),
      validityMinutes: parseInt(formData.validityMinutes || '0', 10),
      validitySeconds: 0
    };
    if (isEdit && id) {
      updateBetslip(id, slipData);
      toast.success('Betslip imeupdate');
    } else {
      addBetslip(slipData);
      toast.success('Betslip imepostiwa');
    }
    navigate('/tipster-admin/slips');
  };
  return (
    <TipsterShell title={isEdit ? 'Edit Slip' : 'Post New Slip'} showBack>
      <div className="p-4 space-y-6 pb-32">
        {/* Locked tipster identity */}
        {tipster &&
        <div className="bg-brand-primary p-4 rounded-2xl border border-brand-secondary/20 flex items-center space-x-3">
            <img
            src={tipster.avatar}
            alt=""
            className="w-12 h-12 rounded-full object-cover border border-white/10" />
          
            <div className="flex-1">
              <div className="flex items-center space-x-1">
                <p className="text-sm font-extrabold text-white">
                  {tipster.name}
                </p>
                {tipster.verified &&
              <CheckCircle2 className="w-4 h-4 text-sky-400 fill-sky-400/20" />
              }
              </div>
              <p className="text-[11px] text-brand-muted">
                Posting as you · cannot be changed
              </p>
            </div>
          </div>
        }

        {/* Category */}
        <div className="space-y-3 bg-brand-primary p-4 rounded-2xl border border-brand-secondary/20">
          <h3 className="text-sm font-bold text-brand-secondary uppercase">
            Slip Category
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {CATEGORY_OPTIONS.map((opt) => {
              const isSelected = formData.category === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() =>
                  setFormData({
                    ...formData,
                    category: opt.value
                  })
                  }
                  className={`py-3 rounded-xl text-[11px] font-extrabold tracking-wider transition-all ${isSelected ? opt.value === 'storm' ? 'bg-amber-500/20 border-2 border-amber-400 text-amber-200' : 'bg-emerald-500/20 border-2 border-emerald-400 text-emerald-200' : 'bg-brand-primaryDark border-2 border-white/10 text-white/70 hover:border-white/20'}`}>
                  
                  {opt.label}
                </button>);

            })}
          </div>

          {/* Active toggle */}
          <button
            type="button"
            onClick={() =>
            setFormData({
              ...formData,
              isActive: !formData.isActive
            })
            }
            className="w-full flex items-center justify-between bg-brand-primaryDark border border-brand-secondary/20 rounded-xl px-3 py-2.5">
            
            <span className="text-sm font-bold text-white">
              Slip Visibility
            </span>
            <span
              className={`flex items-center text-[11px] font-extrabold px-3 py-1.5 rounded-full ${formData.isActive ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/50' : 'bg-white/5 text-brand-muted border border-white/10'}`}>
              
              <span
                className={`w-2 h-2 rounded-full mr-2 ${formData.isActive ? 'bg-emerald-400 animate-pulse' : 'bg-brand-muted'}`} />
              
              {formData.isActive ? 'ACTIVE' : 'INACTIVE'}
            </span>
          </button>
        </div>

        {/* Pricing + Time */}
        <div className="space-y-4 bg-brand-primary p-4 rounded-2xl border border-brand-secondary/20">
          <h3 className="text-sm font-bold text-brand-secondary uppercase">
            Pricing & Time
          </h3>

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Total Odds"
              value={formData.odds}
              onChange={(e) =>
              setFormData({
                ...formData,
                odds: e.target.value
              })
              }
              placeholder="e.g. 2.15" />
            
            <Input
              label="Price (TSh)"
              value={formData.price}
              onChange={(e) =>
              setFormData({
                ...formData,
                price: e.target.value
              })
              }
              placeholder="e.g. 3000" />
            
            <Input
              label="Hours"
              value={formData.validityHours}
              onChange={(e) =>
              setFormData({
                ...formData,
                validityHours: e.target.value
              })
              }
              placeholder="24" />
            
            <Input
              label="Minutes"
              value={formData.validityMinutes}
              onChange={(e) =>
              setFormData({
                ...formData,
                validityMinutes: e.target.value
              })
              }
              placeholder="0" />
            
          </div>

          {/* History Status */}
          <div>
            <label className="text-xs font-bold text-brand-muted mb-1.5 block">
              History Result
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
              {
                v: 'Pending',
                label: 'Pending',
                cls: 'bg-yellow-500/15 border-yellow-400/60 text-yellow-300',
                icon: null
              },
              {
                v: 'Won',
                label: 'Won ✓',
                cls: 'bg-emerald-500/15 border-emerald-400/60 text-emerald-300',
                icon: <CheckCircle className="w-3.5 h-3.5 mr-1" />
              },
              {
                v: 'Lost',
                label: 'Lost ✕',
                cls: 'bg-red-500/15 border-red-400/60 text-red-300',
                icon: <XCircle className="w-3.5 h-3.5 mr-1" />
              }].
              map((opt) => {
                const isSelected = formData.status === opt.v;
                return (
                  <button
                    key={opt.v}
                    type="button"
                    onClick={() =>
                    setFormData({
                      ...formData,
                      status: opt.v
                    })
                    }
                    className={`py-2 rounded-xl text-[11px] font-extrabold tracking-wider transition-all border-2 flex items-center justify-center ${isSelected ? opt.cls : 'bg-brand-primaryDark border-white/10 text-white/60'}`}>
                    
                    {opt.icon}
                    {opt.label}
                  </button>);

              })}
            </div>
          </div>
        </div>

        {/* Booking Codes */}
        <div className="space-y-3 bg-brand-primary p-4 rounded-2xl border border-brand-secondary/20">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-sm font-bold text-brand-secondary uppercase">
                Booking Codes
              </h3>
              <p className="text-[10px] text-brand-muted mt-0.5">
                What users get when unlocking this slip
              </p>
            </div>
            <button
              onClick={() =>
              setBookingCodes([
              ...bookingCodes,
              {
                company: 'sportybet',
                code: '',
                iconColor: '#ef4444'
              }]
              )
              }
              className="text-xs text-brand-secondary flex items-center bg-brand-secondary/10 px-2 py-1 rounded">
              
              <Plus className="w-3 h-3 mr-1" /> Add Code
            </button>
          </div>

          {bookingCodes.map((bc: any, idx: number) =>
          <div
            key={idx}
            className="bg-brand-primaryDark p-3 rounded-xl border border-brand-secondary/10 space-y-3">
            
              <div className="flex space-x-2 items-center">
                <select
                value={bc.company}
                onChange={(e) => {
                  const newB = [...bookingCodes];
                  newB[idx].company = e.target.value;
                  setBookingCodes(newB);
                }}
                className="w-1/3 bg-brand-primary border border-brand-secondary/30 rounded-lg px-2 py-2 text-xs text-white focus:outline-none">
                
                  <option value="sportybet">SportyBet</option>
                  <option value="pigabet">PigaBet</option>
                  <option value="sokabet">Sokabet</option>
                  <option value="betway">Betway</option>
                  <option value="betika">Betika</option>
                  <option value="onexbet">1xBet</option>
                </select>
                <input
                placeholder="Booking Code"
                value={bc.code}
                onChange={(e) => {
                  const newB = [...bookingCodes];
                  newB[idx].code = e.target.value;
                  setBookingCodes(newB);
                }}
                className="flex-1 bg-brand-primary border border-brand-secondary/30 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-secondary" />
              
                <button
                onClick={() =>
                setBookingCodes(
                  bookingCodes.filter((_: any, i: number) => i !== idx)
                )
                }
                className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg">
                
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center space-x-2 pt-2 border-t border-white/5">
                <Palette className="w-4 h-4 text-brand-muted" />
                <span className="text-[10px] text-brand-muted uppercase mr-2">
                  Icon Color:
                </span>
                <div className="flex space-x-1.5 flex-1 overflow-x-auto hide-scrollbar">
                  {PRESET_COLORS.map((color) =>
                <button
                  key={color}
                  type="button"
                  onClick={() => {
                    const newB = [...bookingCodes];
                    newB[idx].iconColor = color;
                    setBookingCodes(newB);
                  }}
                  className={`w-6 h-6 rounded-full shrink-0 border-2 ${bc.iconColor === color ? 'border-brand-secondary scale-110' : 'border-transparent'}`}
                  style={{
                    backgroundColor: color
                  }} />

                )}
                  <input
                  type="color"
                  value={bc.iconColor || '#ffffff'}
                  onChange={(e) => {
                    const newB = [...bookingCodes];
                    newB[idx].iconColor = e.target.value;
                    setBookingCodes(newB);
                  }}
                  className="w-6 h-6 rounded-full shrink-0 border-0 p-0 overflow-hidden cursor-pointer" />
                
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="fixed bottom-16 left-0 right-0 max-w-[480px] mx-auto p-4 bg-brand-primaryDark/95 backdrop-blur-md border-t border-brand-secondary/20 z-40">
        <Button onClick={handleSave} fullWidth className="py-4 text-base">
          {isEdit ? 'Update Betslip' : 'Post Betslip'}
        </Button>
      </div>
    </TipsterShell>);

}