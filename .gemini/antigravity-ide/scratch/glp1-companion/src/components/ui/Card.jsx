import React from 'react';

export function Card({ children, className = '', onClick, hover = false }) {
  return (
    <div
      onClick={onClick}
      className={`bg-white shadow-[0_10px_30px_rgba(0,0,0,0.03)] rounded-[32px] border-none p-5 transition-all duration-200 ${
        hover ? 'hover:shadow-[0_15px_40px_rgba(0,0,0,0.06)] cursor-pointer active:scale-[0.99]' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}

