import React, { useEffect, useState } from 'react';
import { TipsterShell } from '../../components/TipsterAdmin/TipsterShell';
import { useAdmin } from '../../context/AdminContext';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/Button';
import { toast } from 'sonner';
import { CheckCircle2, XCircle } from 'lucide-react';
export function TipsterAdminResults() {
  const { user } = useAuth();
  const { tipsters, updateTipsterLast10 } = useAdmin();
  const tipsterId = user?.tipsterId || '';
  const tipster = tipsters.find((t) => t.id === tipsterId);
  const [results, setResults] = useState<('W' | 'L')[]>([]);
  useEffect(() => {
    if (tipster) {
      const base = tipster.last10 || [];
      const padded = Array.from(
        {
          length: 10
        },
        (_, i) => (base[i] === 'L' ? 'L' : 'W') as 'W' | 'L'
      );
      setResults(padded);
    }
  }, [tipster]);
  const toggleResult = (index: number) => {
    setResults((r) =>
    r.map((v, i) => i === index ? v === 'W' ? 'L' : 'W' : v)
    );
  };
  const handleSave = () => {
    updateTipsterLast10(tipsterId, results);
    toast.success('History imeupdate');
  };
  if (!tipster) return null;
  const wins = results.filter((r) => r === 'W').length;
  return (
    <TipsterShell title="Update History" showBack>
      <div className="p-4 space-y-6">
        <div className="bg-brand-primary p-5 rounded-3xl border border-brand-secondary/20">
          <div className="text-center mb-6">
            <h2 className="text-lg font-extrabold text-white">
              Last 10 Betslips History
            </h2>
            <p className="text-xs text-brand-muted mt-1">
              Bonyeza kila duara — kijani (✓) = Win, nyekundu (✕) = Lost
            </p>
            <p className="text-[11px] font-bold text-brand-secondary mt-2 inline-block bg-brand-secondary/15 px-3 py-1 rounded-full">
              {wins}/10 Wins
            </p>
          </div>

          <div className="grid grid-cols-5 gap-3 mb-8">
            {results.map((res, idx) => {
              const isWin = res === 'W';
              return (
                <button
                  key={idx}
                  onClick={() => toggleResult(idx)}
                  className={`aspect-square rounded-full flex items-center justify-center transition-all border-2 ${isWin ? 'bg-emerald-500/15 border-emerald-400 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.25)]' : 'bg-red-500/15 border-red-400 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.2)]'}`}
                  aria-label={`Match ${idx + 1}: ${isWin ? 'Win' : 'Lost'}`}>
                  
                  {isWin ?
                  <CheckCircle2 className="w-8 h-8" strokeWidth={2.5} /> :

                  <XCircle className="w-8 h-8" strokeWidth={2.5} />
                  }
                </button>);

            })}
          </div>

          <p className="text-[10px] text-brand-muted text-center mb-4">
            Oldest <span className="text-brand-muted/60">→</span> Latest
          </p>

          <Button onClick={handleSave} fullWidth className="py-4">
            Save History
          </Button>
        </div>
      </div>
    </TipsterShell>);

}