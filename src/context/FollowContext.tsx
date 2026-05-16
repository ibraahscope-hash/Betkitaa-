import React, { useState, createContext, useContext } from 'react';
interface FollowContextType {
  followedIds: Set<string>;
  toggleFollow: (id: string) => void;
  isFollowing: (id: string) => boolean;
  followerCount: (id: string, baseCountStr: string) => string;
}
const FollowContext = createContext<FollowContextType | undefined>(undefined);
export function FollowProvider({ children }: {children: ReactNode;}) {
  const [followedIds, setFollowedIds] = useState<Set<string>>(new Set());
  const toggleFollow = (id: string) => {
    setFollowedIds((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };
  const isFollowing = (id: string) => followedIds.has(id);
  const followerCount = (id: string, baseCountStr: string) => {
    const baseCount = parseInt(baseCountStr.replace(/,/g, ''), 10);
    if (isNaN(baseCount)) return baseCountStr;
    const currentCount = baseCount + (isFollowing(id) ? 1 : 0);
    return currentCount.toLocaleString();
  };
  return (
    <FollowContext.Provider
      value={{
        followedIds,
        toggleFollow,
        isFollowing,
        followerCount
      }}>
      
      {children}
    </FollowContext.Provider>);

}
export function useFollow() {
  const context = useContext(FollowContext);
  if (context === undefined) {
    throw new Error('useFollow must be used within a FollowProvider');
  }
  return context;
}