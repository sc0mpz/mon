import React from 'react';

export function Card({ children, className = '', onClick, hover = false }) {
  return (
    <div
      onClick={onClick}
      className={`bg-slate-900/60 backdrop-blur-md border border-white/10 rounded-3xl p-5 shadow-2xl transition-all duration-300 ${
        hover ? 'hover:border-emerald-500/40 hover:bg-slate-900/80 cursor-pointer active:scale-[0.98]' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
