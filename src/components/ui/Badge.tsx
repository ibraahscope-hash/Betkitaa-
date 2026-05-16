import React from 'react';
interface BadgeProps {
  children: ReactNode;
  variant?: 'mint' | 'outline' | 'red' | 'green';
  className?: string;
}
export function Badge({
  children,
  variant = 'mint',
  className = ''
}: BadgeProps) {
  const variants = {
    mint: 'bg-brand-secondaryDim text-brand-secondary',
    outline:
    'border border-brand-secondary/30 text-brand-secondary bg-transparent',
    red: 'bg-red-500/15 text-red-400',
    green: 'bg-brand-secondaryDim text-brand-secondary' // Using mint for green to stay on brand
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold tracking-wide ${variants[variant]} ${className}`}>
      
      {children}
    </span>);

}