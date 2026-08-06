import React from 'react';

export function Card({ children, className = '', onClick, hover = false }) {
  return (
    <div
      onClick={onClick}
      className={`bg-white shadow-[0_12px_24px_rgba(0,0,0,0.03)] rounded-[32px] border-none p-5 transition-all duration-200 ${
        hover ? 'hover:shadow-[0_16px_36px_rgba(0,0,0,0.06)] cursor-pointer active:scale-[0.99]' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}


