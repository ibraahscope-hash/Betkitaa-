import React from 'react';
import { TipsterShell } from '../../components/TipsterAdmin/TipsterShell';
import { useAdmin } from '../../context/AdminContext';
import { useAuth } from '../../context/AuthContext';
import { useFollow } from '../../context/FollowContext';
import {
  Users,
  FileText,
  DollarSign,
  Target,
  TrendingUp,
  Plus,
  Activity } from
'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
const mockChartData = [
{
  name: 'Mon',
  value: 2000
},
{
  name: 'Tue',
  value: 4500
},
{
  name: 'Wed',
  value: 3000
},
{
  name: 'Thu',
  value: 8000
},
{
  name: 'Fri',
  value: 6500
},
{
  name: 'Sat',
  value: 12000
},
{
  name: 'Sun',
  value: 15000
}];

export function TipsterAdminDashboard() {
  const { user } = useAuth();
  const { tipsters, getTipsterEarnings, getTipsterSlips, getSlipBuyers } =
  useAdmin();
  const { followerCount } = useFollow();
  const navigate = useNavigate();
  const tipsterId = user?.tipsterId || '';
  const tipster = tipsters.find((t) => t.id === tipsterId);
  const earnings = getTipsterEarnings(tipsterId);
  const slips = getTipsterSlips(tipsterId);
  const buyers = getSlipBuyers(tipsterId).slice(0, 5); // recent 5
  const followers = followerCount(tipsterId, tipster?.followers || '0');
  if (!tipster) return null;
  return (
    <TipsterShell title="Dashboard">
      <div className="p-4 space-y-6">
        {/* WHITE BALANCE CARD - PREMIUM DESIGN */}
        <div className="bg-white rounded-[2rem] p-6 shadow-2xl relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-brand-secondary/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex items-center justify-between mb-4 relative z-10">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-brand-primaryDark/5 flex items-center justify-center">
                <DollarSign className="w-4 h-4 text-brand-primaryDark" />
              </div>
              <span className="text-sm font-bold text-brand-primaryDark/60 uppercase tracking-wider">
                My Earnings
              </span>
            </div>
            <select className="bg-brand-primaryDark/5 border-none text-xs font-bold text-brand-primaryDark rounded-full px-3 py-1.5 focus:outline-none">
              <option>This Week</option>
              <option>This Month</option>
              <option>All Time</option>
            </select>
          </div>

          <div className="relative z-10">
            <h2 className="text-4xl font-black text-brand-primaryDark tracking-tight mb-2">
              TSh {earnings.toLocaleString()}
            </h2>
            <div className="flex items-center space-x-2">
              <span className="flex items-center text-xs font-extrabold text-emerald-600 bg-emerald-100 px-2 py-1 rounded-md">
                <TrendingUp className="w-3 h-3 mr-1" /> +8.4%
              </span>
              <span className="text-xs font-medium text-brand-primaryDark/50">
                vs last week
              </span>
            </div>
          </div>

          <div className="h-16 w-full mt-4 -mx-2 relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockChartData}>
                <defs>
                  <linearGradient
                    id="colorWhiteCardTipster"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1">
                    
                    <stop offset="5%" stopColor="#0AF4AF" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#0AF4AF" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#0AF4AF"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorWhiteCardTipster)" />
                
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <StatCard icon={<Users />} label="Followers" value={followers} />
          <StatCard
            icon={<Target />}
            label="Win Rate"
            value={`${tipster.winRate}%`} />
          
          <StatCard
            icon={<FileText />}
            label="Total Slips"
            value={slips.length} />
          
          <StatCard
            icon={<Activity />}
            label="Active Slips"
            value={slips.filter((s) => s.status === 'Pending').length} />
          
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => navigate('/tipster-admin/slips/new')}
            className="bg-brand-secondary text-brand-primaryDark rounded-2xl p-4 font-bold flex flex-col items-center justify-center hover:brightness-110 transition-all shadow-lg shadow-brand-secondary/20">
            
            <Plus className="w-6 h-6 mb-2" />
            Post New Slip
          </button>
          <button
            onClick={() => navigate('/tipster-admin/results')}
            className="bg-brand-primary border border-brand-secondary/30 text-white rounded-2xl p-4 font-bold flex flex-col items-center justify-center hover:bg-brand-secondary/10 transition-all">
            
            <Activity className="w-6 h-6 mb-2 text-brand-secondary" />
            Update Results
          </button>
        </div>

        {/* Recent Form */}
        <div className="bg-brand-primary border border-brand-secondary/10 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-white">
              Recent Form (Last 10)
            </h3>
            <button
              onClick={() => navigate('/tipster-admin/results')}
              className="text-xs text-brand-secondary font-bold">
              
              Edit
            </button>
          </div>
          <div className="flex space-x-1.5">
            {tipster.last10.map((result, idx) =>
            <div
              key={idx}
              className={`flex-1 h-8 rounded flex items-center justify-center text-xs font-extrabold ${result === 'W' ? 'bg-brand-secondary/20 text-brand-secondary border border-brand-secondary/30' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
              
                {result}
              </div>
            )}
          </div>
        </div>

        {/* Recent Buyers */}
        <div>
          <h3 className="text-sm font-extrabold text-white mb-3 uppercase tracking-wider">
            Recent Buyers
          </h3>
          {buyers.length === 0 ?
          <p className="text-brand-muted text-sm text-center py-4 bg-brand-primary rounded-xl border border-white/5">
              No buyers yet.
            </p> :

          <div className="space-y-2">
              {buyers.map((buyer) =>
            <div
              key={buyer.id}
              className="bg-brand-primary border border-brand-secondary/10 rounded-xl p-3 flex justify-between items-center">
              
                  <div>
                    <p className="text-sm font-bold text-white">
                      @{buyer.username}
                    </p>
                    <p className="text-[10px] text-brand-muted">{buyer.date}</p>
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
            )}
            </div>
          }
        </div>
      </div>
    </TipsterShell>);

}
function StatCard({
  icon,
  label,
  value




}: {icon: React.ReactNode;label: string;value: string | number;}) {
  return (
    <div className="bg-brand-primary border border-brand-secondary/20 rounded-2xl p-3 relative overflow-hidden">
      <div className="absolute -right-4 -top-4 w-16 h-16 bg-brand-secondary/5 rounded-full blur-xl" />
      <div className="text-brand-secondary mb-2 w-6 h-6">{icon}</div>
      <p className="text-xl font-extrabold text-white mb-0.5">{value}</p>
      <p className="text-[10px] font-medium text-brand-muted uppercase">
        {label}
      </p>
    </div>);

}