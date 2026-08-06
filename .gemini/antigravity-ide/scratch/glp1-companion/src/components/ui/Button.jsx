import React from 'react';

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false, 
  disabled = false, 
  onClick, 
  className = '',
  icon: Icon,
  type = 'button'
}) {
  const baseStyles = 'inline-flex items-center justify-center font-extrabold rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#F6F7F2] disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]';

  const variants = {
    primary: 'bg-[#FDF0A6] hover:bg-[#f6e790] text-slate-900 font-extrabold shadow-sm focus:ring-[#FDF0A6]',
    secondary: 'bg-[#F4F5F0] hover:bg-slate-200 text-slate-800 font-semibold focus:ring-slate-300',
    teal: 'bg-[#D2F1F4] hover:bg-[#b8e9ee] text-[#134E4A] font-extrabold shadow-sm focus:ring-[#D2F1F4]',
    matcha: 'bg-[#E2F1D8] hover:bg-[#d1e8c3] text-[#2D5B1E] font-extrabold shadow-sm focus:ring-[#E2F1D8]',
    outline: 'border border-slate-200 hover:border-slate-300 hover:bg-white text-slate-700 bg-white/80 focus:ring-slate-300',
    ghost: 'bg-transparent hover:bg-slate-200/50 text-slate-600 hover:text-slate-900 focus:ring-slate-300',
    danger: 'bg-rose-500 hover:bg-rose-600 text-white font-extrabold shadow-sm focus:ring-rose-400',
  };

  const sizes = {
    sm: 'px-3.5 py-1.5 text-xs gap-1.5',
    md: 'px-5 py-2.5 text-sm gap-2',
    lg: 'px-6 py-4 text-base gap-2.5 font-bold',
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {Icon && <Icon className={size === 'sm' ? 'w-4 h-4' : 'w-5 h-5'} />}
      <span>{children}</span>
    </button>
  );
}

