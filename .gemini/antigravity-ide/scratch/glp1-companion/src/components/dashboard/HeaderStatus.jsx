import React from 'react';
import { Pill, Bell, Search, Crown, LogOut } from 'lucide-react';
import { calculateCycleDay } from '../../utils/glp1Calculators';
import { useAppStore } from '../../store/useAppStore';

export function HeaderStatus({ profile, lastInjection, onOpenPaywall, onOpenNotifications }) {
  const cycleDay = calculateCycleDay(lastInjection?.applied_at);
  const { notificationSettings, restartOnboarding } = useAppStore();
  const isNotificationActive = notificationSettings?.enabled !== false;

  return (
    <header className="flex items-center justify-between py-3.5 px-1 mb-3">
      {/* Avatar Circle + Greeting */}
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className="w-11 h-11 rounded-full bg-[#E2F1D8] text-slate-900 font-extrabold text-sm flex items-center justify-center shadow-sm">
            {profile.fullName ? profile.fullName.charAt(0) : 'A'}
          </div>
          {profile.isPremium && (
            <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-[#FDF0A6] rounded-full flex items-center justify-center ring-2 ring-white shadow-sm">
              <Crown className="w-2.5 h-2.5 text-slate-900 fill-current" />
            </span>
          )}
        </div>

        <div>
          <h2 className="text-base font-extrabold text-slate-900 tracking-tight">
            Olá, {profile.fullName ? profile.fullName.split(' ')[0] : 'Usuário'}!
          </h2>
          <p className="text-xs font-medium text-slate-400">{cycleDay}</p>
        </div>
      </div>

      {/* Action Controls: Search Icon + Notification Bell with Red Dot */}
      <div className="flex items-center gap-2">
        <button
          onClick={onOpenPaywall}
          className="bg-[#FDF0A6] text-slate-900 font-extrabold px-3 py-1.5 rounded-full text-xs flex items-center gap-1.5 hover:brightness-95 transition-all active:scale-95 shadow-sm"
        >
          <Pill className="w-3.5 h-3.5 text-slate-900 fill-slate-900/20" />
          <span>{profile.currentMedication || 'GLP-1'} {profile.currentDoseMg || '5.0'}mg</span>
        </button>

        <button
          type="button"
          aria-label="Buscar"
          className="w-9 h-9 rounded-full bg-white shadow-[0_4px_12px_rgba(0,0,0,0.03)] flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-all active:scale-95"
        >
          <Search className="w-4 h-4 text-slate-700" />
        </button>

        <button
          type="button"
          onClick={onOpenNotifications}
          aria-label="Notificações"
          className="relative w-9 h-9 rounded-full bg-white shadow-[0_4px_12px_rgba(0,0,0,0.03)] flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-all active:scale-95"
        >
          <Bell className="w-4 h-4 text-slate-700" />
          {isNotificationActive && (
            <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white" />
          )}
        </button>

        <button
          type="button"
          onClick={restartOnboarding}
          title="Sair / Ver Landing Page"
          className="w-9 h-9 rounded-full bg-white shadow-[0_4px_12px_rgba(0,0,0,0.03)] flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-slate-50 transition-all active:scale-95"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}

