import React from 'react';
import { TipsterShell } from '../../components/TipsterAdmin/TipsterShell';
import { useAuth } from '../../context/AuthContext';
import { useFollow } from '../../context/FollowContext';
import { useAdmin } from '../../context/AdminContext';
import { Search, Users } from 'lucide-react';
// Generate some mock followers for the UI
const MOCK_FOLLOWERS = [
{
  id: 1,
  username: 'johndoe',
  joined: '2 days ago',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John'
},
{
  id: 2,
  username: 'miketyson',
  joined: '1 week ago',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike'
},
{
  id: 3,
  username: 'sarah_w',
  joined: '2 weeks ago',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah'
},
{
  id: 4,
  username: 'betking99',
  joined: '1 month ago',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=King'
},
{
  id: 5,
  username: 'winner2024',
  joined: '2 months ago',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Win'
}];

export function TipsterAdminFollowers() {
  const { user } = useAuth();
  const { tipsters } = useAdmin();
  const { followerCount } = useFollow();
  const tipsterId = user?.tipsterId || '';
  const tipster = tipsters.find((t) => t.id === tipsterId);
  const totalFollowers = followerCount(tipsterId, tipster?.followers || '0');
  return (
    <TipsterShell title="My Followers">
      <div className="p-4 space-y-4">
        <div className="bg-brand-primary border border-brand-secondary/20 rounded-3xl p-6 text-center">
          <div className="w-16 h-16 bg-brand-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3">
            <Users className="w-8 h-8 text-brand-secondary" />
          </div>
          <h2 className="text-3xl font-black text-white">{totalFollowers}</h2>
          <p className="text-sm text-brand-muted font-medium">
            Total Followers
          </p>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-muted" />
          <input
            type="text"
            placeholder="Search followers..."
            className="w-full bg-brand-primary border border-brand-secondary/20 rounded-full py-2.5 pl-9 pr-4 text-sm text-white placeholder-brand-muted focus:outline-none focus:border-brand-secondary/50" />
          
        </div>

        <div className="space-y-2 pt-2">
          <h3 className="text-xs font-bold text-brand-muted uppercase px-2">
            Recent Followers
          </h3>
          {MOCK_FOLLOWERS.map((follower) =>
          <div
            key={follower.id}
            className="bg-brand-primary border border-white/5 rounded-xl p-3 flex items-center justify-between">
            
              <div className="flex items-center space-x-3">
                <img
                src={follower.avatar}
                alt=""
                className="w-10 h-10 rounded-full bg-brand-primaryDark border border-brand-secondary/20" />
              
                <div>
                  <p className="text-sm font-bold text-white">
                    @{follower.username}
                  </p>
                  <p className="text-[10px] text-brand-muted">
                    Followed {follower.joined}
                  </p>
                </div>
              </div>
              <button className="text-[10px] font-bold text-brand-secondary bg-brand-secondary/10 px-3 py-1.5 rounded-full">
                Message
              </button>
            </div>
          )}
        </div>
      </div>
    </TipsterShell>);

}