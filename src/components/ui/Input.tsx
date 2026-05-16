import React from 'react';
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: ReactNode;
  rightElement?: ReactNode;
  label?: string;
}
export function Input({
  icon,
  rightElement,
  label,
  className = '',
  ...props
}: InputProps) {
  return (
    <div className="flex flex-col space-y-2 w-full">
      {label &&
      <label className="text-sm font-semibold text-white/90">{label}</label>
      }
      <div className="relative flex items-center">
        {icon && <div className="absolute left-4 text-brand-muted">{icon}</div>}
        <input
          className={`w-full bg-brand-primary border border-brand-secondary/15 rounded-xl py-3.5 text-white placeholder:text-brand-muted focus:outline-none focus:border-brand-secondary focus:ring-2 focus:ring-brand-secondary/20 transition-all ${icon ? 'pl-11' : 'pl-4'} ${rightElement ? 'pr-12' : 'pr-4'} ${className}`}
          {...props} />
        
        {rightElement &&
        <div className="absolute right-4 text-brand-muted">
            {rightElement}
          </div>
        }
      </div>
    </div>);

}