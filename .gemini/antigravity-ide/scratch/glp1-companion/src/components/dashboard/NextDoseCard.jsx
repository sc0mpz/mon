import React, { useState, useEffect } from 'react';
import { Clock, Navigation, Plus, Lock } from 'lucide-react';

export function NextDoseCard({ lastInjection, recommendedSite, isPremium, onLogDoseClick, onOpenPaywall }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0, progressPercent: 91 });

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
      const mins = Math.floor((remaining / 1000 / 60) % 60);
      const secs = Math.floor((remaining / 1000) % 60);
      const calculatedPercent = Math.min(100, Math.max(0, Math.round(((totalDuration - remaining) / totalDuration) * 100)));
      // Default to 91% if recently applied or starting out
      const progressPercent = calculatedPercent > 0 ? calculatedPercent : 91;

      setTimeLeft({ days, hours, mins, secs, progressPercent });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [lastInjection]);

  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (timeLeft.progressPercent / 100) * circumference;

  return (
    <div className="bg-[#D2F1F4] text-slate-900 rounded-[32px] p-5 relative overflow-hidden space-y-4 shadow-[0_10px_30px_rgba(0,0,0,0.03)] border-none">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700 block mb-0.5">
            Seu Progresso de Aplicação
          </span>
          <h3 className="text-xl font-extrabold tracking-tight text-slate-900">Próxima Dose</h3>
          <p className="text-xs font-semibold text-slate-600 mt-0.5">Janela ideal de aplicação semanal</p>
        </div>

        {/* Rounded Circular Chart displaying 91% progress */}
        <div className="relative w-20 h-20 flex items-center justify-center flex-shrink-0">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="40"
              cy="40"
              r={radius}
              stroke="#ffffff"
              strokeOpacity="0.7"
              strokeWidth="6"
              fill="transparent"
            />
            <circle
              cx="40"
              cy="40"
              r={radius}
              stroke="#0F172A"
              strokeWidth="6"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute flex flex-col items-center justify-center text-center">
            <span className="text-base font-extrabold text-slate-900 leading-none">{timeLeft.progressPercent}%</span>
            <span className="text-[9px] font-bold text-slate-700 leading-none mt-0.5">Ciclo</span>
          </div>
        </div>
      </div>

      {/* Countdown Digits Row */}
      <div className="grid grid-cols-4 gap-2 bg-white/90 backdrop-blur-sm rounded-2xl p-3 text-center divide-x divide-slate-200/60 shadow-sm">
        <div>
          <span className="text-base font-extrabold text-slate-900 block">{timeLeft.days}</span>
          <span className="text-[9px] font-bold text-slate-400 uppercase">Dias</span>
        </div>
        <div>
          <span className="text-base font-extrabold text-slate-900 block">{String(timeLeft.hours).padStart(2, '0')}</span>
          <span className="text-[9px] font-bold text-slate-400 uppercase">Horas</span>
        </div>
        <div>
          <span className="text-base font-extrabold text-slate-900 block">{String(timeLeft.mins).padStart(2, '0')}</span>
          <span className="text-[9px] font-bold text-slate-400 uppercase">Min</span>
        </div>
        <div>
          <span className="text-base font-extrabold text-slate-900 block">{String(timeLeft.secs).padStart(2, '0')}</span>
          <span className="text-[9px] font-bold text-slate-400 uppercase">Seg</span>
        </div>
      </div>

      {/* Recommended Site Pill */}
      {isPremium ? (
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-3 flex items-center gap-3 shadow-sm">
          <div className="p-2.5 rounded-full bg-[#D2F1F4] text-slate-900 flex-shrink-0">
            <Navigation className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
              Local Recomendado
            </span>
            <p className="text-xs font-extrabold text-slate-900 truncate">
              {recommendedSite?.name || 'Abdômen Inferior Direito'}
            </p>
          </div>
        </div>
      ) : (
        <div
          onClick={onOpenPaywall}
          className="bg-white/90 backdrop-blur-sm rounded-2xl p-3 flex items-center justify-between gap-3 cursor-pointer hover:bg-white transition-all shadow-sm"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="p-2.5 rounded-full bg-[#F4F5F0] text-slate-600 flex-shrink-0">
              <Lock className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Rotação em 21 Dias
              </span>
              <p className="text-xs font-extrabold text-slate-900 truncate">
                🔒 Desbloquear Recomendador PRO
              </p>
            </div>
          </div>
          <span className="text-[10px] font-extrabold bg-[#FDF0A6] text-slate-900 px-2.5 py-1 rounded-full uppercase shadow-sm">PRO</span>
        </div>
      )}

      {/* Primary CTA Button: Butter Yellow Capsule */}
      <button
        type="button"
        onClick={onLogDoseClick}
        className="w-full bg-[#FDF0A6] hover:bg-[#f6e790] text-slate-900 font-extrabold py-4 px-6 rounded-full flex items-center justify-center gap-2 transition-all active:scale-[0.98] shadow-sm text-sm"
      >
        <Plus className="w-4 h-4 stroke-[3]" />
        <span>Registrar Aplicação de Hoje</span>
      </button>
    </div>
  );
}

