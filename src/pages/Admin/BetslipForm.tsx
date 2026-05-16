import React, { useEffect, useState } from 'react';
import { AdminShell } from '../../components/Admin/AdminShell';
import { useAdmin } from '../../context/AdminContext';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Plus, Trash2, CheckCircle, XCircle } from 'lucide-react';
import { toast } from 'sonner';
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
export function AdminBetslipForm() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { tipsters, addBetslip, updateBetslip, betslips } = useAdmin();
  const isEdit = Boolean(id);
  const presetTipsterId = searchParams.get('tipsterId') || '';
  const presetCategory = searchParams.get('category') || '';
  const existingSlip = isEdit ? betslips.find((b) => b.id === id) : null;
  const [formData, setFormData] = useState({
    tipsterId:
    existingSlip?.tipster?.id || presetTipsterId || tipsters[0]?.id || '',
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
    existingSlip?.bookingCodes?.length ?
    existingSlip.bookingCodes :
    [
    {
      company: 'sportybet',
      code: ''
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
    const tipster = tipsters.find((t) => t.id === formData.tipsterId);
    if (!tipster) {
      toast.error('Chagua Tipster');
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
    navigate(`/admin/tipsters/${formData.tipsterId}`);
  };
  const selectedTipster = tipsters.find((t) => t.id === formData.tipsterId);
  return (
    <AdminShell title={isEdit ? 'Edit Betslip' : 'New Betslip'} showBack>
      <div className="p-4 space-y-6 pb-32">
        {/* Tipster + Category */}
        <div className="space-y-4 bg-brand-primary p-4 rounded-2xl border border-brand-secondary/20">
          <h3 className="text-sm font-bold text-brand-secondary uppercase">
            Slip Owner & Type
          </h3>

          <div>
            <label className="text-xs font-bold text-brand-muted mb-1 block">
              Tipster {isEdit && '(locked)'}
            </label>
            {isEdit ?
            <div className="flex items-center space-x-3 bg-brand-primaryDark border border-brand-secondary/20 rounded-xl px-3 py-2.5">
                <img
                src={selectedTipster?.avatar}
                alt=""
                className="w-8 h-8 rounded-full object-cover" />
              
                <span className="text-sm font-bold text-white">
                  {selectedTipster?.name}
                </span>
              </div> :

            <select
              value={formData.tipsterId}
              onChange={(e) =>
              setFormData({
                ...formData,
                tipsterId: e.target.value
              })
              }
              className="w-full bg-brand-primaryDark border border-brand-secondary/30 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-brand-secondary">
              
                {tipsters.map((t) =>
              <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
              )}
              </select>
            }
          </div>

          <div>
            <label className="text-xs font-bold text-brand-muted mb-1.5 block">
              Slip Category
            </label>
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
            
            <span className="text-sm font-bold text-white">Slip Status</span>
            <span
              className={`flex items-center text-[11px] font-extrabold px-3 py-1.5 rounded-full ${formData.isActive ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/50' : 'bg-white/5 text-brand-muted border border-white/10'}`}>
              
              <span
                className={`w-2 h-2 rounded-full mr-2 ${formData.isActive ? 'bg-emerald-400 animate-pulse' : 'bg-brand-muted'}`} />
              
              {formData.isActive ? 'ACTIVE' : 'INACTIVE'}
            </span>
          </button>
        </div>

        {/* Pricing & Timing */}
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

        {/* Booking Codes — main content of slip */}
        <div className="space-y-3 bg-brand-primary p-4 rounded-2xl border border-brand-secondary/20">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-sm font-bold text-brand-secondary uppercase">
                Booking Codes
              </h3>
              <p className="text-[10px] text-brand-muted mt-0.5">
                Codes users get when they unlock this slip
              </p>
            </div>
            <button
              onClick={() =>
              setBookingCodes([
              ...bookingCodes,
              {
                company: 'sportybet',
                code: ''
              }]
              )
              }
              className="text-xs text-brand-secondary flex items-center">
              
              <Plus className="w-3 h-3 mr-1" /> Add
            </button>
          </div>

          {bookingCodes.map((bc: any, idx: number) =>
          <div key={idx} className="flex space-x-2 items-center">
              <select
              value={bc.company}
              onChange={(e) => {
                const newB = [...bookingCodes];
                newB[idx].company = e.target.value;
                setBookingCodes(newB);
              }}
              className="w-1/3 bg-brand-primaryDark border border-brand-secondary/30 rounded-lg px-2 py-1.5 text-xs text-white focus:outline-none">
              
                <option value="sportybet">SportyBet</option>
                <option value="pigabet">PigaBet</option>
                <option value="sokabet">Sokabet</option>
                <option value="betway">Betway</option>
                <option value="betika">Betika</option>
                <option value="onexbet">1xBet</option>
              </select>
              <input
              placeholder="Code"
              value={bc.code}
              onChange={(e) => {
                const newB = [...bookingCodes];
                newB[idx].code = e.target.value;
                setBookingCodes(newB);
              }}
              className="flex-1 bg-brand-primaryDark border border-brand-secondary/30 rounded-lg px-2 py-1.5 text-xs text-white focus:outline-none" />
            
              <button
              onClick={() =>
              setBookingCodes(
                bookingCodes.filter((_: any, i: number) => i !== idx)
              )
              }
              className="p-1 text-red-400 hover:bg-red-500/10 rounded">
              
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="fixed bottom-16 left-0 right-0 max-w-[480px] mx-auto p-4 bg-brand-primaryDark/95 backdrop-blur-md border-t border-brand-secondary/20 z-40">
        <Button onClick={handleSave} fullWidth>
          {isEdit ? 'Update Betslip' : 'Save Betslip'}
        </Button>
      </div>
    </AdminShell>);

}