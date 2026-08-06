import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';

export function NextDoseCard({ lastInjection, onLogDoseClick }) {
  const [timeLeft, setTimeLeft] = useState({ days: 4, hours: 20, progressPercent: 91 });

  useEffect(() => {
    if (!lastInjection?.applied_at) return;

    const appliedTime = new Date(lastInjection.applied_at).getTime();
    const targetTime = appliedTime + 7 * 24 * 60 * 60 * 1000;

    const updateCountdown = () => {
      const now = Date.now();
      const totalDuration = targetTime - appliedTime;
      const remaining = Math.max(0, targetTime - now);

      const days = Math.floor(remaining / (1000 * 60 * 60 * 24));
      const hours = Math.floor((remaining / (1000 * 60 * 60)) % 24);
      const calculatedPercent = Math.min(100, Math.max(0, Math.round(((totalDuration - remaining) / totalDuration) * 100)));
      const progressPercent = calculatedPercent > 0 ? calculatedPercent : 91;

      setTimeLeft({ days, hours, progressPercent });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [lastInjection]);

  return (
    <div className="bg-[#D2F1F4] rounded-[32px] p-6 shadow-sm mb-4 text-slate-900 flex flex-col justify-between space-y-5 border-none">
      {/* Inside Header: Small top row with "Seu Progresso" label & circular percentage badge on top right */}
      <div className="flex items-center justify-between">
        <span className="text-slate-600 text-xs font-semibold uppercase tracking-wider">
          Seu Progresso
        </span>
        <div className="w-10 h-10 rounded-full bg-white text-slate-900 font-extrabold text-xs flex items-center justify-center shadow-sm">
          {timeLeft.progressPercent}%
        </div>
      </div>

      {/* Inside Metrics: Large bold number for next dose countdown */}
      <div className="space-y-1">
        <span className="text-xs font-semibold text-slate-600 block">Próxima Dose em</span>
        <div className="text-slate-900 font-extrabold text-4xl tracking-tight leading-none">
          {timeLeft.days} Dias {String(timeLeft.hours).padStart(2, '0')}h
        </div>
      </div>

      {/* Inside Button: Single full-width pill button at the bottom */}
      <button
        type="button"
        onClick={onLogDoseClick}
        className="w-full bg-[#FDF0A6] text-slate-900 font-bold py-3.5 px-4 rounded-full text-center shadow-sm hover:brightness-95 transition-all flex items-center justify-center gap-2 text-sm"
      >
        <Plus className="w-4 h-4 stroke-[3]" />
        <span>Registrar Aplicação de Hoje</span>
      </button>
    </div>
  );
}



