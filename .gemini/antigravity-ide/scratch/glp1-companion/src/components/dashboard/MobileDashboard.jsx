import React, { useState, useEffect } from 'react';
import { Home, MapPin, UtensilsCrossed, FileText, Lock, FileSpreadsheet } from 'lucide-react';
import { HeaderStatus } from './HeaderStatus';
import { NextDoseCard } from './NextDoseCard';
import { QuickCheckIn } from './QuickCheckIn';
import { ReliefCard } from './ReliefCard';
import { AntiSarcopeniaTracker } from './AntiSarcopeniaTracker';
import { HalfLifeChart } from './HalfLifeChart';
import { BodyMapSVG } from '../body-map/BodyMapSVG';
import { SiteHistoryModal } from '../body-map/SiteHistoryModal';
import { DownloadMedicalReportButton } from '../reports/MedicalReportPDF';
import { PaywallModal } from '../paywall/PaywallModal';
import { NotificationModal } from './NotificationModal';
import { useAppStore } from '../../store/useAppStore';
import { calculateSiteStatuses } from '../../utils/bodySiteRotation';
import { checkAndNotifyNextDose, checkAndNotifyWaterIntake } from '../../services/notificationService';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

export function MobileDashboard() {
  const {
    userProfile,
    injections,
    dailyLogs,
    addInjection,
    logDailyCheckIn,
    addNutrition,
    paywallOpen,
    setPaywallOpen,
    restartOnboarding,
    notificationSettings,
  } = useAppStore();

  const [activeTab, setActiveTab] = useState('home');
  const [selectedSite, setSelectedSite] = useState(null);
  const [siteModalOpen, setSiteModalOpen] = useState(false);
  const [notificationModalOpen, setNotificationModalOpen] = useState(false);

  const { sites, recommendedSite } = calculateSiteStatuses(injections);
  const lastInjection = injections[0];
  const todayDate = new Date().toISOString().split('T')[0];
  const todayLog = dailyLogs.find(l => l.log_date === todayDate) || dailyLogs[0];
  const isPremium = userProfile.isPremium;

  useEffect(() => {
    if (notificationSettings?.enabled) {
      if (notificationSettings.reminderDose) {
        checkAndNotifyNextDose(lastInjection, userProfile.injectionIntervalDays || 7);
      }
      if (notificationSettings.reminderWater && todayLog) {
        checkAndNotifyWaterIntake(todayLog.water_consumed_ml || 0, userProfile.dailyWaterTargetMl || 2500);
      }
    }
  }, [notificationSettings, lastInjection, todayLog, userProfile]);

  const handleSelectSite = (site) => {
    setSelectedSite(site);
    setSiteModalOpen(true);
  };

  const handleLogRecommendedDose = () => {
    handleSelectSite(recommendedSite);
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-[#090D16] text-slate-100 relative pb-28 shadow-2xl overflow-x-hidden px-4 pt-3">
      {/* Top Header Bar */}
      <HeaderStatus
        profile={userProfile}
        lastInjection={lastInjection}
        onOpenPaywall={() => setPaywallOpen(true)}
        onOpenNotifications={() => setNotificationModalOpen(true)}
      />

      {/* Dynamic Screen View per Tab */}
      <main className="space-y-4 pt-1 animate-fade-in">
        {/* ABA 1: INÍCIO */}
        {activeTab === 'home' && (
          <>
            <NextDoseCard
              lastInjection={lastInjection}
              recommendedSite={recommendedSite}
              isPremium={isPremium}
              onLogDoseClick={handleLogRecommendedDose}
              onOpenPaywall={() => setPaywallOpen(true)}
            />

            <ReliefCard todayLog={todayLog} />

            <QuickCheckIn
              todayLog={todayLog}
              isPremium={isPremium}
              onSaveCheckIn={logDailyCheckIn}
              onOpenPaywall={() => setPaywallOpen(true)}
            />

            <HalfLifeChart
              profile={userProfile}
              lastInjection={lastInjection}
              onOpenPaywall={() => setPaywallOpen(true)}
            />
          </>
        )}

        {/* ABA 2: MAPA CORPORAL */}
        {activeTab === 'map' && (
          <div className="space-y-4">
            <BodyMapSVG
              sitesStatus={sites}
              onSelectSite={handleSelectSite}
            />

            {isPremium ? (
              <Card className="bg-gradient-to-r from-emerald-950/60 to-slate-900/60 border-emerald-500/30 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400 block">
                    Local Recomendado
                  </span>
                  <p className="text-sm font-bold text-white">
                    {recommendedSite?.name}
                  </p>
                </div>
                <Button variant="primary" size="sm" onClick={handleLogRecommendedDose}>
                  Aplicar Aqui
                </Button>
              </Card>
            ) : (
              <Card
                onClick={() => setPaywallOpen(true)}
                className="bg-amber-500/10 border-amber-500/30 flex items-center justify-between cursor-pointer hover:bg-amber-500/20 transition-all"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 flex-shrink-0">
                    <Lock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 block">
                      Recomendação de Rotação em 21 Dias
                    </span>
                    <p className="text-xs font-bold text-white">
                      🔒 Desbloquear com Plano PRO
                    </p>
                  </div>
                </div>
                <Button variant="primary" size="sm">
                  PRO
                </Button>
              </Card>
            )}
          </div>
        )}

        {/* ABA 3: NUTRIÇÃO */}
        {activeTab === 'nutrition' && (
          <div className="space-y-4">
            <AntiSarcopeniaTracker
              profile={userProfile}
              todayLog={todayLog}
              onAddNutrition={addNutrition}
              onOpenPaywall={() => setPaywallOpen(true)}
            />

            <Card className="bg-slate-900/60 border-white/10 space-y-2">
              <h4 className="font-bold text-white text-sm">Resumo da Ingestão Diária</h4>
              <p className="text-xs text-slate-400">
                A meta diária de 1,3g de proteína por kg de peso corporal é recomendada para pacientes em tratamento com análogos de GLP-1 para prevenção da sarcopenia e perda musculoesquelética.
              </p>
            </Card>
          </div>
        )}

        {/* ABA 4: RELATÓRIO & PERFIL */}
        {activeTab === 'report' && (
          <div className="space-y-4">
            {/* Card 1: Perfil do Paciente */}
            <Card className="bg-gradient-to-br from-slate-900/90 to-slate-850/90 border-white/10 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-extrabold text-lg">
                  {userProfile.fullName.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-white text-base">{userProfile.fullName}</h3>
                  <p className="text-xs text-slate-400">{userProfile.gender} • {userProfile.heightCm}cm • {userProfile.currentWeightKg}kg</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 text-xs">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-semibold">Medicação</span>
                  <span className="font-bold text-emerald-400">{userProfile.currentMedication} {userProfile.currentDoseMg}mg</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-semibold">Meta de Peso</span>
                  <span className="font-bold text-white">{userProfile.targetWeightKg} kg</span>
                </div>
              </div>
            </Card>

            {/* Card 2: Prévia do Relatório PDF (Blur / Lock Effect) */}
            <Card className="bg-slate-900/60 border-white/10 space-y-3 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-semibold tracking-wider uppercase text-teal-400 block mb-0.5">
                    Exportador Clínico em PDF
                  </span>
                  <h4 className="font-bold text-white text-sm">O que seu médico vai ver neste PDF:</h4>
                </div>
                <FileSpreadsheet className="w-5 h-5 text-teal-400" />
              </div>

              <div className="grid grid-cols-3 gap-2 bg-slate-950/60 p-3 rounded-2xl border border-white/5 text-center">
                <div>
                  <span className="text-[10px] text-slate-400 font-semibold uppercase block">Adesão</span>
                  <span className="text-xs font-bold text-emerald-400">100% (4/4)</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-semibold uppercase block">Locais</span>
                  <span className="text-xs font-bold text-white">3 Quadrantes</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-semibold uppercase block">Sintomas</span>
                  <span className="text-xs font-bold text-teal-300">Leve (D+1)</span>
                </div>
              </div>

              <div className="relative rounded-2xl overflow-hidden border border-white/5 bg-slate-950/80 p-3 space-y-2">
                <div className="filter blur-[3px] opacity-40 select-none pointer-events-none space-y-1.5 text-[10px]">
                  <div className="flex justify-between font-bold text-slate-300 border-b border-slate-800 pb-1">
                    <span>Data Aplicação</span>
                    <span>Dose / Medicamento</span>
                    <span>Local Quadrante</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>24/07/2026</span>
                    <span>Mounjaro 5.0mg</span>
                    <span>Abdômen Sup. Dir.</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>17/07/2026</span>
                    <span>Mounjaro 5.0mg</span>
                    <span>Abdômen Inf. Esq.</span>
                  </div>
                </div>

                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/70 backdrop-blur-[2px]">
                  <div className="p-2 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 mb-1 shadow-lg">
                    <Lock className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-white">Relatório Completo Gerado</span>
                </div>
              </div>
            </Card>

            <div className="pt-1">
              <DownloadMedicalReportButton
                profile={userProfile}
                injections={injections}
                dailyLogs={dailyLogs}
                onOpenPaywall={() => setPaywallOpen(true)}
              />
            </div>
          </div>
        )}
      </main>

      {/* Bottom Tab Bar Fixa (Estilo iOS) */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-[#111827]/80 backdrop-blur-xl border-t border-white/10 px-6 py-3 flex justify-between items-center z-50">
        <button
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center gap-1 transition-all ${
            activeTab === 'home' ? 'text-emerald-400 scale-105' : 'text-slate-500 hover:text-slate-300'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-semibold">Início</span>
        </button>

        <button
          onClick={() => setActiveTab('map')}
          className={`flex flex-col items-center gap-1 transition-all ${
            activeTab === 'map' ? 'text-emerald-400 scale-105' : 'text-slate-500 hover:text-slate-300'
          }`}
        >
          <MapPin className="w-5 h-5" />
          <span className="text-[10px] font-semibold">Mapa</span>
        </button>

        <button
          onClick={() => setActiveTab('nutrition')}
          className={`flex flex-col items-center gap-1 transition-all ${
            activeTab === 'nutrition' ? 'text-emerald-400 scale-105' : 'text-slate-500 hover:text-slate-300'
          }`}
        >
          <UtensilsCrossed className="w-5 h-5" />
          <span className="text-[10px] font-semibold">Nutrição</span>
        </button>

        <button
          onClick={() => setActiveTab('report')}
          className={`flex flex-col items-center gap-1 transition-all ${
            activeTab === 'report' ? 'text-emerald-400 scale-105' : 'text-slate-500 hover:text-slate-300'
          }`}
        >
          <FileText className="w-5 h-5" />
          <span className="text-[10px] font-semibold">Relatório</span>
        </button>
      </nav>

      {/* Modals */}
      <SiteHistoryModal
        isOpen={siteModalOpen}
        onClose={() => setSiteModalOpen(false)}
        selectedSite={selectedSite}
        onSaveInjection={addInjection}
      />

      <PaywallModal
        isOpen={paywallOpen}
        onClose={() => setPaywallOpen(false)}
      />

      <NotificationModal
        isOpen={notificationModalOpen}
        onClose={() => setNotificationModalOpen(false)}
      />
    </div>
  );
}
