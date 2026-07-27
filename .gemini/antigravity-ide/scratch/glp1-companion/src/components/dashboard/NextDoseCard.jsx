import React, { useState, useEffect } from 'react';
import { Clock, Navigation, Plus, Lock } from 'lucide-react';
import { Card } from '../ui/Card';

export function NextDoseCard({ lastInjection, recommendedSite, isPremium, onLogDoseClick, onOpenPaywall }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0, progressPercent: 100 });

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
      const progressPercent = Math.min(100, Math.max(0, Math.round(((totalDuration - remaining) / totalDuration) * 100)));

      setTimeLeft({ days, hours, mins, secs, progressPercent });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [lastInjection]);

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (timeLeft.progressPercent / 100) * circumference;

  return (
    <Card className="bg-gradient-to-br from-slate-900/90 via-[#0B132B]/80 to-emerald-950/40 border-white/10 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-36 h-36 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="text-[11px] font-semibold tracking-wider uppercase text-emerald-400 block mb-1">
            Ciclo Semanal de Aplicação
          </span>
          <h3 className="text-xl font-bold tracking-tight text-white">Próxima Dose</h3>
        </div>

        {/* Circular Progress Ring Indicator */}
        <div className="relative w-20 h-20 flex items-center justify-center flex-shrink-0">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="40"
              cy="40"
              r={radius}
              stroke="#1e293b"
              strokeWidth="6"
              fill="transparent"
            />
            <circle
              cx="40"
              cy="40"
              r={radius}
              stroke="url(#emeraldGradient)"
              strokeWidth="6"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-1000"
            />
            <defs>
              <linearGradient id="emeraldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#14b8a6" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute flex flex-col items-center justify-center text-center">
            <span className="text-base font-black text-white leading-none">{timeLeft.days}d</span>
            <span className="text-[9px] font-medium text-slate-400 leading-none mt-0.5">restantes</span>
          </div>
        </div>
      </div>

      {/* Countdown Digits Pill */}
      <div className="flex items-center justify-around bg-slate-950/60 backdrop-blur-md rounded-2xl py-2.5 px-3 border border-white/5 mb-4">
        <div className="text-center">
          <span className="text-sm font-bold text-white block">{timeLeft.days}</span>
          <span className="text-[9px] font-medium text-slate-400 uppercase">Dias</span>
        </div>
        <span className="text-slate-600 font-bold">:</span>
        <div className="text-center">
          <span className="text-sm font-bold text-white block">{String(timeLeft.hours).padStart(2, '0')}</span>
          <span className="text-[9px] font-medium text-slate-400 uppercase">Horas</span>
        </div>
        <span className="text-slate-600 font-bold">:</span>
        <div className="text-center">
          <span className="text-sm font-bold text-white block">{String(timeLeft.mins).padStart(2, '0')}</span>
          <span className="text-[9px] font-medium text-slate-400 uppercase">Min</span>
        </div>
        <span className="text-slate-600 font-bold">:</span>
        <div className="text-center">
          <span className="text-sm font-bold text-white block">{String(timeLeft.secs).padStart(2, '0')}</span>
          <span className="text-[9px] font-medium text-slate-400 uppercase">Seg</span>
        </div>
      </div>

      {/* Recommended Site Glowing Pill (Gated for Premium) */}
      {isPremium ? (
        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-3 flex items-center gap-3 mb-4">
          <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 flex-shrink-0 animate-pulse">
            <Navigation className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <span className="text-[10px] font-medium text-emerald-300/80 uppercase tracking-wider block">
              Próxima Aplicação Recomendada
            </span>
            <p className="text-xs font-bold text-white truncate">
              {recommendedSite?.name || 'Abdômen Inferior Direito'}
            </p>
          </div>
        </div>
      ) : (
        <div
          onClick={onOpenPaywall}
          className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-3 flex items-center justify-between gap-3 mb-4 cursor-pointer hover:bg-amber-500/20 transition-all"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 flex-shrink-0">
              <Lock className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-bold text-amber-300 uppercase tracking-wider block">
                Recomendação Inteligente de Rotação (21d)
              </span>
              <p className="text-xs font-bold text-white truncate">
                🔒 Desbloquear com o Plano PRO
              </p>
            </div>
          </div>
          <span className="text-[10px] font-extrabold bg-amber-400 text-slate-950 px-2 py-1 rounded-full uppercase">PRO</span>
        </div>
      )}

      {/* Big Glowing CTA Button */}
      <button
        onClick={onLogDoseClick}
        className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold py-3.5 px-5 rounded-2xl shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
      >
        <Plus className="w-5 h-5 stroke-[2.5]" />
        <span>Registrar Aplicação de Hoje</span>
      </button>
    </Card>
  );
}
