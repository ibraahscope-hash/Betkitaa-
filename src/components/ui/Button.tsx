import React from 'react';
import { motion } from 'framer-motion';
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  fullWidth?: boolean;
}
export function Button({
  children,
  variant = 'primary',
  fullWidth = false,
  className = '',
  ...props
}: ButtonProps) {
  const baseStyles =
  'inline-flex items-center justify-center font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed';
  const variants = {
    primary:
    'bg-brand-secondary text-brand-primaryDark rounded-xl py-3.5 px-6 hover:brightness-110 shadow-[0_0_20px_rgba(10,244,175,0.15)]',
    outline:
    'border border-brand-secondary/30 bg-brand-primary text-white rounded-xl py-3.5 px-6 hover:bg-brand-secondary/5',
    ghost: 'text-brand-secondary hover:text-white bg-transparent p-0'
  };
  return (
    <motion.button
      whileTap={{
        scale: props.disabled ? 1 : 0.98
      }}
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}>
      
      {children}
    </motion.button>);

}