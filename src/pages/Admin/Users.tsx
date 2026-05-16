import React from 'react';
import { AdminShell } from '../../components/Admin/AdminShell';
import { useAdmin } from '../../context/AdminContext';
import { Search, Ban, CheckCircle } from 'lucide-react';
export function AdminUsers() {
  const { users } = useAdmin();
  return (
    <AdminShell title="Manage Users">
      <div className="p-4 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-muted" />
          <input
            type="text"
            placeholder="Search users by username..."
            className="w-full bg-brand-primary border border-brand-secondary/20 rounded-full py-2.5 pl-9 pr-4 text-sm text-white placeholder-brand-muted focus:outline-none focus:border-brand-secondary/50" />
          
        </div>

        <div className="space-y-2">
          {users.map((user) =>
          <div
            key={user.id}
            className="bg-brand-primary border border-brand-secondary/10 rounded-xl p-3 flex items-center justify-between">
            
              <div>
                <p className="text-sm font-bold text-white">@{user.username}</p>
                <p className="text-[10px] text-brand-muted">
                  Joined: {user.joined}
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <p className="text-xs font-extrabold text-brand-secondary">
                    TSh {user.spent.toLocaleString()}
                  </p>
                  <p className="text-[9px] text-brand-muted uppercase">Spent</p>
                </div>
                <button
                className={`p-1.5 rounded-full border ${user.status === 'Active' ? 'border-red-500/30 text-red-400 hover:bg-red-500/10' : 'border-brand-secondary/30 text-brand-secondary hover:bg-brand-secondary/10'}`}>
                
                  {user.status === 'Active' ?
                <Ban className="w-4 h-4" /> :

                <CheckCircle className="w-4 h-4" />
                }
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminShell>);

}