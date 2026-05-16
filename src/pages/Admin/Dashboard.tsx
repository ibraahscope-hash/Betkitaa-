import React from 'react';
import { AdminShell } from '../../components/Admin/AdminShell';
import { useAdmin } from '../../context/AdminContext';
import {
  Users,
  FileText,
  DollarSign,
  Activity,
  TrendingUp,
  Plus,
  Crown,
  ChevronRight } from
'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';
import { isSlipLive } from '../../data/mockData';
const mockChartData = [
{
  name: 'Mon',
  value: 12000
},
{
  name: 'Tue',
  value: 19000
},
{
  name: 'Wed',
  value: 15000
},
{
  name: 'Thu',
  value: 25000
},
{
  name: 'Fri',
  value: 22000
},
{
  name: 'Sat',
  value: 35000
},
{
  name: 'Sun',
  value: 42000
}];

export function AdminDashboard() {
  const { getDashboardStats, tipsters, betslips, getTipsterEarnings } =
  useAdmin();
  const stats = getDashboardStats();
  const navigate = useNavigate();
  const activeSlipsCount = betslips.filter(isSlipLive).length;
  // Calculate top tipsters by earnings
  const topTipsters = [...tipsters].
  map((t) => ({
    ...t,
    earnings: getTipsterEarnings(t.id)
  })).
  sort((a, b) => b.earnings - a.earnings);
  return (
    <AdminShell title="Owner Dashboard">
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
                Total Revenue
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
              TSh {stats.totalRevenue.toLocaleString()}
            </h2>
            <div className="flex items-center space-x-2">
              <span className="flex items-center text-xs font-extrabold text-emerald-600 bg-emerald-100 px-2 py-1 rounded-md">
                <TrendingUp className="w-3 h-3 mr-1" /> +12.5%
              </span>
              <span className="text-xs font-medium text-brand-primaryDark/50">
                vs last week
              </span>
            </div>
          </div>

          {/* Mini sparkline in the card */}
          <div className="h-16 w-full mt-4 -mx-2 relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockChartData}>
                <defs>
                  <linearGradient
                    id="colorWhiteCard"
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
                  fill="url(#colorWhiteCard)" />
                
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <StatCard
            icon={<Users />}
            label="Total Tipsters"
            value={stats.totalTipsters}
            trend="+2" />
          
          <StatCard
            icon={<FileText />}
            label="Active Slips"
            value={activeSlipsCount}
            trend="+5" />
          
          <StatCard
            icon={<Activity />}
            label="Total Users"
            value={stats.totalUsers}
            trend="+18" />
          
          <StatCard icon={<Crown />} label="VIP Subs" value="142" trend="+12" />
        </div>

        {/* Quick Actions */}
        <div>
          <h3 className="text-sm font-extrabold text-white mb-3 uppercase tracking-wider">
            Quick Actions
          </h3>
          <div className="flex space-x-3 overflow-x-auto hide-scrollbar pb-2">
            <button
              onClick={() => navigate('/admin/admins')}
              className="flex-shrink-0 flex items-center space-x-2 bg-brand-primary border border-brand-secondary/40 rounded-full px-4 py-2 hover:bg-brand-secondary/10 transition-colors">
              
              <Crown className="w-4 h-4 text-brand-secondary" />
              <span className="text-xs font-bold text-white">
                Manage Admins
              </span>
            </button>
            <button
              onClick={() => navigate('/admin/settings')}
              className="flex-shrink-0 flex items-center space-x-2 bg-brand-primary border border-brand-secondary/40 rounded-full px-4 py-2 hover:bg-brand-secondary/10 transition-colors">
              
              <Plus className="w-4 h-4 text-brand-secondary" />
              <span className="text-xs font-bold text-white">
                Update Banners
              </span>
            </button>
          </div>
        </div>

        {/* Tipster Admins Leaderboard */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-extrabold text-white uppercase tracking-wider">
              Tipster Admins Performance
            </h3>
            <button
              onClick={() => navigate('/admin/tipsters')}
              className="text-xs font-bold text-brand-secondary">
              
              View All
            </button>
          </div>
          <div className="space-y-2">
            {topTipsters.map((tipster, idx) =>
            <div
              key={tipster.id}
              onClick={() => navigate(`/admin/tipsters/${tipster.id}`)}
              className="flex items-center justify-between bg-brand-primary border border-brand-secondary/10 rounded-xl p-3 cursor-pointer hover:border-brand-secondary/30 transition-colors">
              
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <img
                    src={tipster.avatar}
                    alt=""
                    className="w-10 h-10 rounded-full object-cover border border-brand-secondary/50" />
                  
                    <div className="absolute -top-1 -left-1 w-4 h-4 rounded-full bg-brand-secondary text-brand-primaryDark text-[9px] font-bold flex items-center justify-center">
                      {idx + 1}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white flex items-center">
                      {tipster.name}
                    </p>
                    <p className="text-[10px] text-brand-muted flex items-center mt-0.5">
                      <Users className="w-3 h-3 mr-1" /> {tipster.followers}{' '}
                      followers
                    </p>
                  </div>
                </div>
                <div className="text-right flex items-center space-x-3">
                  <div>
                    <p className="text-sm font-extrabold text-brand-secondary">
                      TSh {tipster.earnings.toLocaleString()}
                    </p>
                    <p className="text-[10px] text-brand-muted">Revenue</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-brand-muted" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminShell>);

}
function StatCard({
  icon,
  label,
  value,
  trend





}: {icon: React.ReactNode;label: string;value: string | number;trend: string;}) {
  return (
    <div className="bg-brand-primary border border-brand-secondary/20 rounded-2xl p-3 relative overflow-hidden">
      <div className="absolute -right-4 -top-4 w-16 h-16 bg-brand-secondary/5 rounded-full blur-xl" />
      <div className="text-brand-secondary mb-2 w-6 h-6">{icon}</div>
      <p className="text-xl font-extrabold text-white mb-0.5">{value}</p>
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-medium text-brand-muted uppercase">
          {label}
        </p>
        <span className="text-[10px] font-bold text-brand-secondary bg-brand-secondary/10 px-1.5 py-0.5 rounded">
          {trend}
        </span>
      </div>
    </div>);

}