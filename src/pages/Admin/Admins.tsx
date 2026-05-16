import React, { useState } from 'react';
import { AdminShell } from '../../components/Admin/AdminShell';
import { TIPSTER_ADMINS } from '../../context/AuthContext';
import { useAdmin } from '../../context/AdminContext';
import { ShieldAlert, Eye, EyeOff, Ban, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
export function AdminAdmins() {
  const { tipsters } = useAdmin();
  const [showPasswords, setShowPasswords] = useState<Record<string, boolean>>(
    {}
  );
  const togglePassword = (username: string) => {
    setShowPasswords((prev) => ({
      ...prev,
      [username]: !prev[username]
    }));
  };
  const handleSuspend = (username: string) => {
    toast.success(`Admin account ${username} status updated`);
  };
  return (
    <AdminShell title="Manage Admins" showBack>
      <div className="p-4 space-y-4">
        <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-4 flex items-start space-x-3">
          <ShieldAlert className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-bold text-red-400">Classified Area</h3>
            <p className="text-xs text-red-400/80 mt-1">
              These are the credentials for the Tipster Admins. Do not share
              this information.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {TIPSTER_ADMINS.map((admin) => {
            const tipster = tipsters.find((t) => t.id === admin.tipsterId);
            if (!tipster) return null;
            return (
              <div
                key={admin.username}
                className="bg-brand-primary border border-brand-secondary/20 rounded-2xl p-4">
                
                <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-3">
                  <div className="flex items-center space-x-3">
                    <img
                      src={tipster.avatar}
                      alt=""
                      className="w-10 h-10 rounded-full border border-brand-secondary/30" />
                    
                    <div>
                      <p className="text-sm font-bold text-white">
                        {tipster.name}
                      </p>
                      <p className="text-[10px] text-brand-secondary uppercase tracking-wider">
                        Tipster Admin
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleSuspend(admin.username)}
                    className="p-1.5 rounded-full border border-brand-secondary/30 text-brand-secondary hover:bg-brand-secondary/10">
                    
                    <CheckCircle className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-3">
                  <div>
                    <p className="text-[10px] text-brand-muted uppercase mb-1">
                      Username
                    </p>
                    <div className="bg-brand-primaryDark rounded-lg px-3 py-2 text-sm text-white font-mono border border-white/5">
                      {admin.username}
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] text-brand-muted uppercase mb-1">
                      Password
                    </p>
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 bg-brand-primaryDark rounded-lg px-3 py-2 text-sm text-white font-mono border border-white/5">
                        {showPasswords[admin.username] ?
                        admin.password :
                        '••••••••••••'}
                      </div>
                      <button
                        onClick={() => togglePassword(admin.username)}
                        className="p-2 rounded-lg bg-brand-primaryDark border border-white/5 text-brand-muted hover:text-white">
                        
                        {showPasswords[admin.username] ?
                        <EyeOff className="w-4 h-4" /> :

                        <Eye className="w-4 h-4" />
                        }
                      </button>
                    </div>
                  </div>
                </div>
              </div>);

          })}
        </div>
      </div>
    </AdminShell>);

}