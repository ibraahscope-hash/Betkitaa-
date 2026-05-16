import React from 'react';
import {
  CheckCircle2,
  TrendingUp,
  ChevronRight,
  UserPlus,
  Eye } from
'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useFollow } from '../../context/FollowContext';
import { motion } from 'framer-motion';
interface TipsterCardProps {
  tipster: any;
}
export function TipsterCard({ tipster }: TipsterCardProps) {
  const navigate = useNavigate();
  const { toggleFollow, isFollowing, followerCount } = useFollow();
  const following = isFollowing(tipster.id);
  const handleActionClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (following) {
      navigate(`/tipsters/${tipster.id}`);
    } else {
      toggleFollow(tipster.id);
    }
  };
  return (
    <div
      className="bg-brand-primary rounded-2xl p-5 border border-brand-secondary/15 hover:border-brand-secondary/30 hover:bg-brand-primaryLight transition-all shadow-lg group cursor-pointer relative overflow-hidden"
      onClick={() => navigate(`/tipsters/${tipster.id}`)}>
      
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center space-x-3.5">
          <div className="relative">
            <div className="p-0.5 rounded-full bg-gradient-to-br from-brand-secondary/50 to-brand-primaryDark">
              <img
                src={tipster.avatar}
                alt={tipster.name}
                className="w-12 h-12 rounded-full bg-brand-primaryDark" />
              
            </div>
            {tipster.verified &&
            <div className="absolute -bottom-1 -right-1 bg-brand-primary rounded-full p-0.5 border border-brand-primary">
                <CheckCircle2 className="w-4 h-4 text-brand-secondary fill-brand-primaryDark" />
              </div>
            }
          </div>
          <div>
            <h4 className="text-base font-bold text-white tracking-tight">
              {tipster.name}
            </h4>
            <p className="text-xs font-medium text-brand-secondary mb-0.5">
              {tipster.specialty}
            </p>
            <p className="text-xs font-medium text-brand-muted flex items-center">
              <span className="mr-1 opacity-70">👥</span>{' '}
              {followerCount(tipster.id, tipster.followers)} followers
            </p>
          </div>
        </div>

        <motion.button
          whileTap={{
            scale: 0.95
          }}
          onClick={handleActionClick}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center ${following ? 'bg-brand-primaryLight text-white border border-brand-secondary/30 hover:bg-brand-primary' : 'bg-brand-secondary text-brand-primaryDark hover:brightness-110'}`}>
          
          {following ?
          <>
              <Eye className="w-3.5 h-3.5 mr-1" /> View Profile
            </> :

          <>
              <UserPlus className="w-3.5 h-3.5 mr-1" /> Follow
            </>
          }
        </motion.button>
      </div>

      <div className="flex items-center space-x-3 mb-5">
        <div className="bg-brand-secondaryDim px-2.5 py-1 rounded-lg flex items-center border border-brand-secondary/20">
          <TrendingUp className="w-3.5 h-3.5 text-brand-secondary mr-1" />
          <span className="text-xs font-extrabold text-brand-secondary">
            {tipster.winRate}%
          </span>
        </div>
        <div className="flex space-x-1.5 flex-1 justify-end">
          {tipster.last10.slice(0, 6).map((result: string, idx: number) =>
          <div
            key={idx}
            className={`w-5 h-5 flex items-center justify-center text-[9px] font-bold rounded-full ${result === 'W' ? 'bg-brand-secondary/20 text-brand-secondary border border-brand-secondary/30' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
            
              {result}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-brand-secondary/10">
        <p className="text-xs font-medium text-brand-muted line-clamp-1 flex-1 mr-4 leading-relaxed">
          {tipster.bio}
        </p>
        <button className="text-sm font-bold text-brand-secondary whitespace-nowrap flex items-center group-hover:brightness-110">
          Profile <ChevronRight className="w-4 h-4 ml-0.5" />
        </button>
      </div>
    </div>);

}