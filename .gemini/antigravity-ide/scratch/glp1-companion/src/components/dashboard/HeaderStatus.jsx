import React from 'react';
import { Pill, Bell, Crown, LogOut } from 'lucide-react';
import { calculateCycleDay } from '../../utils/glp1Calculators';
import { useAppStore } from '../../store/useAppStore';

export function HeaderStatus({ profile, lastInjection, onOpenPaywall, onOpenNotifications }) {
  const cycleDay = calculateCycleDay(lastInjection?.applied_at);
  const { notificationSettings, restartOnboarding } = useAppStore();
  const isNotificationActive = notificationSettings?.enabled;

  return (
    <header className="flex items-center justify-between py-2 px-1 mb-2">
      {/* Avatar + Olá, Nome */}
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-slate-950 font-black text-base shadow-lg shadow-emerald-500/20 ring-2 ring-white/10">
            {profile.fullName.charAt(0)}
          </div>
          {profile.isPremium && (
            <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-amber-400 rounded-full flex items-center justify-center ring-2 ring-[#090D16]">
              <Crown className="w-2.5 h-2.5 text-slate-950 fill-current" />
            </span>
          )}
        </div>

        <div>
          <div className="flex items-center gap-1.5">
            <h2 className="text-base font-bold text-white tracking-tight">Olá, {profile.fullName.split(' ')[0]}</h2>
          </div>
          <p className="text-[11px] font-medium text-slate-400">{cycleDay}</p>
        </div>
      </div>

      {/* Medicamento Pill & Notificações & Ver Landing */}
      <div className="flex items-center gap-2">
        <button
          onClick={onOpenPaywall}
          className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 hover:bg-emerald-500/20 transition-all active:scale-95"
        >
          <Pill className="w-3.5 h-3.5" />
          <span>{profile.currentMedication} {profile.currentDoseMg}mg</span>
        </button>

        <button
          onClick={onOpenNotifications}
          title="Notificações & Lembretes"
          className="relative w-9 h-9 rounded-full bg-slate-900/60 backdrop-blur-md border border-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-all active:scale-95"
        >
          <Bell className={`w-4 h-4 ${isNotificationActive ? 'text-emerald-400' : 'text-slate-400'}`} />
          {isNotificationActive && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-400 rounded-full ring-2 ring-[#090D16]" />
          )}
        </button>

        <button
          onClick={restartOnboarding}
          title="Sair / Ver Landing Page"
          className="w-9 h-9 rounded-full bg-slate-900/60 backdrop-blur-md border border-white/10 flex items-center justify-center text-slate-400 hover:text-rose-400 transition-all active:scale-95"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
