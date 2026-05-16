import React from 'react';
import { betCompanies } from '../../data/mockData';
interface BetCompanyBadgeProps {
  companyId: string;
  size?: 'sm' | 'md' | 'lg';
  iconColor?: string;
}
export function BetCompanyBadge({
  companyId,
  size = 'md',
  iconColor
}: BetCompanyBadgeProps) {
  const company = betCompanies[companyId as keyof typeof betCompanies];
  if (!company) return null;
  const sizeClasses = {
    sm: 'px-2 py-1 text-[10px] space-x-1.5',
    md: 'px-3 py-1.5 text-xs space-x-2',
    lg: 'px-4 py-2 text-sm space-x-2.5'
  };
  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };
  return (
    <div
      className={`flex items-center rounded-lg border border-white/10 shadow-sm ${company.bg} ${sizeClasses[size]}`}>
      
      <span className={`font-extrabold ${company.text}`}>{company.name}</span>
    </div>);

}