import React from 'react';
import { Pill, Bell, Search, Crown, LogOut } from 'lucide-react';
import { calculateCycleDay } from '../../utils/glp1Calculators';
import { useAppStore } from '../../store/useAppStore';

export function HeaderStatus({ profile, lastInjection, onOpenPaywall, onOpenNotifications }) {
  const cycleDay = calculateCycleDay(lastInjection?.applied_at);
  const { notificationSettings, restartOnboarding } = useAppStore();
  const isNotificationActive = notificationSettings?.enabled !== false;

  return (
    <header className="flex items-center justify-between py-3 px-1 mb-4">
      {/* Left: Avatar pill container */}
      <div className="bg-white rounded-full p-1 flex items-center gap-2 pr-3 shadow-sm border-none">
        <div className="relative">
          <div className="w-9 h-9 rounded-full bg-[#E2F1D8] text-slate-900 font-extrabold text-sm flex items-center justify-center">
            {profile.fullName ? profile.fullName.charAt(0) : 'A'}
          </div>
          {profile.isPremium && (
            <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-[#FDF0A6] rounded-full flex items-center justify-center ring-2 ring-white shadow-sm">
              <Crown className="w-2 h-2 text-slate-900 fill-current" />
            </span>
          )}
        </div>

        <div>
          <h2 className="text-xs font-extrabold text-slate-900 tracking-tight leading-tight">
            Olá, {profile.fullName ? profile.fullName.split(' ')[0] : 'Usuário'}!
          </h2>
          <p className="text-[10px] font-medium text-slate-400 leading-tight">{cycleDay}</p>
        </div>
      </div>

      {/* Right: Search & Bell icons in bg-white p-2.5 rounded-full shadow-sm buttons */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onOpenPaywall}
          className="bg-[#FDF0A6] text-slate-900 font-extrabold px-3 py-1.5 rounded-full text-xs flex items-center gap-1 hover:brightness-95 transition-all shadow-sm"
        >
          <Pill className="w-3.5 h-3.5 text-slate-900 fill-slate-900/20" />
          <span>{profile.currentMedication || 'GLP-1'} {profile.currentDoseMg || '5.0'}mg</span>
        </button>

        <button
          type="button"
          aria-label="Buscar"
          className="bg-white p-2.5 rounded-full shadow-sm text-slate-700 hover:text-slate-900 transition-all flex items-center justify-center"
        >
          <Search className="w-4 h-4 text-slate-700" />
        </button>

        <button
          type="button"
          onClick={onOpenNotifications}
          aria-label="Notificações"
          className="relative bg-white p-2.5 rounded-full shadow-sm text-slate-700 hover:text-slate-900 transition-all flex items-center justify-center"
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
          className="bg-white p-2.5 rounded-full shadow-sm text-slate-400 hover:text-rose-600 transition-all flex items-center justify-center"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}


