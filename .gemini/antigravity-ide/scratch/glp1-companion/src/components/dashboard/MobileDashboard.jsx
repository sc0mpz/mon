import React, { useState, useEffect } from 'react';
import { Home, MapPin, UtensilsCrossed, FileText, Lock, FileSpreadsheet, Scale, Activity, TrendingDown, Zap } from 'lucide-react';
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
    <div className="max-w-md mx-auto min-h-screen bg-[#F6F7F2] text-slate-900 relative pb-32 shadow-2xl border-x border-slate-200/50 overflow-x-hidden px-4 pt-3">
      {/* Top Header Bar */}
      <HeaderStatus
        profile={userProfile}
        lastInjection={lastInjection}
        onOpenPaywall={() => setPaywallOpen(true)}
        onOpenNotifications={() => setNotificationModalOpen(true)}
      />

      {/* Dynamic Screen View per Tab */}
      <main className="space-y-4 pt-1 animate-fade-in pb-32">
        {/* ABA 1: INÍCIO */}
        {activeTab === 'home' && (
          <div className="space-y-4 pb-32">
            {/* Top Card (Aqua #D2F1F4): Main Progress Metric 91% + Countdown */}
            <NextDoseCard
              lastInjection={lastInjection}
              recommendedSite={recommendedSite}
              isPremium={isPremium}
              onLogDoseClick={handleLogRecommendedDose}
              onOpenPaywall={() => setPaywallOpen(true)}
            />

            {/* Mid Row Split Cards (White #FFFFFF): Current Weight + Half-Life Level */}
            <div className="grid grid-cols-2 gap-3">
              {/* Card 1: Current Weight */}
              <div className="bg-white shadow-[0_10px_30px_rgba(0,0,0,0.03)] rounded-[32px] p-4 flex flex-col justify-between space-y-2 border-none">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Peso Atual</span>
                  <button type="button" className="p-1.5 rounded-full bg-[#F4F5F0] text-slate-700 hover:bg-slate-200 transition-all">
                    <Scale className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-xl font-extrabold tracking-tight text-slate-900">{userProfile.currentWeightKg || '78.5'}</span>
                    <span className="text-xs font-bold text-slate-400">kg</span>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-0.5 mt-0.5">
                    <TrendingDown className="w-3 h-3" /> -1.2kg esta semana
                  </span>
                </div>
                {/* Mini Sparkline SVG */}
                <div className="h-6 w-full pt-1">
                  <svg className="w-full h-full overflow-visible" viewBox="0 0 100 24">
                    <path
                      d="M 0 18 Q 25 14, 50 10 T 100 4"
                      fill="none"
                      stroke="#0D9488"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Card 2: Today's Half-Life Level */}
              <div className="bg-white shadow-[0_10px_30px_rgba(0,0,0,0.03)] rounded-[32px] p-4 flex flex-col justify-between space-y-2 border-none">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Nível Meia-Vida</span>
                  <button type="button" className="p-1.5 rounded-full bg-[#F4F5F0] text-slate-700 hover:bg-slate-200 transition-all">
                    <Activity className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-xl font-extrabold tracking-tight text-slate-900">3.8</span>
                    <span className="text-xs font-bold text-slate-400">mg</span>
                  </div>
                  <span className="text-[10px] font-extrabold text-[#0D9488] flex items-center gap-0.5 mt-0.5">
                    <Zap className="w-3 h-3" /> 76% Ativo (Fase Plana)
                  </span>
                </div>
                {/* Mini Sparkline SVG */}
                <div className="h-6 w-full pt-1">
                  <svg className="w-full h-full overflow-visible" viewBox="0 0 100 24">
                    <path
                      d="M 0 4 Q 25 6, 50 14 T 100 20"
                      fill="none"
                      stroke="#0D9488"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <ReliefCard todayLog={todayLog} />

            {/* Bottom Card (Pistachio #E2F1D8): Nutrition & Muscle Retention */}
            <AntiSarcopeniaTracker
              profile={userProfile}
              todayLog={todayLog}
              onAddNutrition={addNutrition}
              onOpenPaywall={() => setPaywallOpen(true)}
            />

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
          </div>
        )}

        {/* ABA 2: MAPA CORPORAL */}
        {activeTab === 'map' && (
          <div className="space-y-4 pb-32">
            <BodyMapSVG
              sitesStatus={sites}
              onSelectSite={handleSelectSite}
            />

            {isPremium ? (
              <Card className="bg-white shadow-[0_10px_30px_rgba(0,0,0,0.03)] rounded-[32px] p-5 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0D9488] block">
                    Local Recomendado
                  </span>
                  <p className="text-xs font-extrabold text-slate-900">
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
                className="bg-white shadow-[0_10px_30px_rgba(0,0,0,0.03)] rounded-[32px] p-5 flex items-center justify-between cursor-pointer hover:bg-slate-50/80 transition-all"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="p-2.5 rounded-full bg-[#F4F5F0] text-slate-600 flex-shrink-0">
                    <Lock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      Rotação de 21 Dias
                    </span>
                    <p className="text-xs font-extrabold text-slate-900">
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
          <div className="space-y-4 pb-32">
            <AntiSarcopeniaTracker
              profile={userProfile}
              todayLog={todayLog}
              onAddNutrition={addNutrition}
              onOpenPaywall={() => setPaywallOpen(true)}
            />

            {/* Vertical Capsule Progress Charts */}
            <Card className="bg-white shadow-[0_10px_30px_rgba(0,0,0,0.03)] rounded-[32px] p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
                    Metas Semanais de Nutrição
                  </span>
                  <h4 className="font-extrabold text-slate-900 text-sm">Histórico de Proteína Diária</h4>
                </div>
                <span className="text-xs font-extrabold text-slate-900 bg-[#E2F1D8] px-2.5 py-1 rounded-full">
                  1.3g/kg
                </span>
              </div>

              {/* Vertical Capsule Progress Bars */}
              <div className="grid grid-cols-7 gap-2 pt-2 text-center">
                {[
                  { day: 'Seg', val: 85, color: 'bg-[#D2F1F4]' },
                  { day: 'Ter', val: 95, color: 'bg-[#E2F1D8]' },
                  { day: 'Qua', val: 70, color: 'bg-[#D2F1F4]' },
                  { day: 'Qui', val: 100, color: 'bg-[#E2F1D8]' },
                  { day: 'Sex', val: 90, color: 'bg-[#E2F1D8]' },
                  { day: 'Sáb', val: 65, color: 'bg-[#D2F1F4]' },
                  { day: 'Dom', val: 92, color: 'bg-[#E2F1D8]' },
                ].map((item, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-1.5">
                    <div className="w-full bg-[#F4F5F0] rounded-full h-24 flex flex-col justify-end p-1 overflow-hidden">
                      <div
                        className={`${item.color} rounded-full w-full transition-all duration-700`}
                        style={{ height: `${item.val}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-extrabold text-slate-600">{item.day}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="bg-white shadow-[0_10px_30px_rgba(0,0,0,0.03)] rounded-[32px] p-5 space-y-1.5">
              <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider">Diretriz Nutricional GLP-1</h4>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                A meta diária de 1,3g de proteína por kg de peso corporal é recomendada para pacientes em tratamento com análogos de GLP-1 para prevenção da sarcopenia e preservação musculoesquelética.
              </p>
            </Card>
          </div>
        )}

        {/* ABA 4: RELATÓRIO & PERFIL */}
        {activeTab === 'report' && (
          <div className="space-y-4 pb-32">
            {/* Card 1: Perfil do Paciente */}
            <Card className="bg-white shadow-[0_10px_30px_rgba(0,0,0,0.03)] rounded-[32px] p-5 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-[#E2F1D8] text-slate-900 font-extrabold flex items-center justify-center text-sm shadow-sm">
                  {userProfile.fullName ? userProfile.fullName.charAt(0) : 'A'}
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-sm">{userProfile.fullName}</h3>
                  <p className="text-xs font-medium text-slate-400">{userProfile.gender} • {userProfile.heightCm}cm • {userProfile.currentWeightKg}kg</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-xs">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Medicação</span>
                  <span className="font-extrabold text-[#0D9488]">{userProfile.currentMedication} {userProfile.currentDoseMg}mg</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Meta de Peso</span>
                  <span className="font-extrabold text-slate-900">{userProfile.targetWeightKg} kg</span>
                </div>
              </div>
            </Card>

            {/* Card 2: Prévia do Relatório PDF */}
            <Card className="bg-white shadow-[0_10px_30px_rgba(0,0,0,0.03)] rounded-[32px] p-5 space-y-3 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-extrabold tracking-wider uppercase text-[#0D9488] block mb-0.5">
                    Exportador Clínico em PDF
                  </span>
                  <h4 className="font-extrabold text-slate-900 text-sm">Relatório Completo em PDF:</h4>
                </div>
                <FileSpreadsheet className="w-5 h-5 text-[#0D9488]" />
              </div>

              <div className="grid grid-cols-3 gap-2 bg-[#F4F5F0] p-3 rounded-2xl text-center divide-x divide-slate-200">
                <div>
                  <span className="text-[9px] text-slate-400 font-bold uppercase block">Adesão</span>
                  <span className="text-xs font-extrabold text-slate-900">100% (4/4)</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 font-bold uppercase block">Locais</span>
                  <span className="text-xs font-extrabold text-slate-900">3 Quadrantes</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 font-bold uppercase block">Sintomas</span>
                  <span className="text-xs font-extrabold text-slate-700">Leve (D+1)</span>
                </div>
              </div>

              <div className="relative rounded-2xl overflow-hidden bg-[#F4F5F0] p-3.5 space-y-2">
                <div className="filter blur-[3px] opacity-40 select-none pointer-events-none space-y-1.5 text-[10px]">
                  <div className="flex justify-between font-bold text-slate-700 border-b border-slate-200 pb-1">
                    <span>Data Aplicação</span>
                    <span>Dose / Medicamento</span>
                    <span>Local Quadrante</span>
                  </div>
                  <div className="flex justify-between text-slate-500 font-medium">
                    <span>24/07/2026</span>
                    <span>Mounjaro 5.0mg</span>
                    <span>Abdômen Sup. Dir.</span>
                  </div>
                </div>

                <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/90">
                  <div className="p-2 rounded-full bg-[#E2F1D8] text-slate-900 mb-1 shadow-sm">
                    <Lock className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-extrabold text-slate-900">Relatório Clínico Pró</span>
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

      {/* Floating Pill Navigation Bar (Component Spec 4) */}
      <div className="fixed bottom-4 left-0 right-0 max-w-md mx-auto z-50 pointer-events-none px-6">
        <nav className="bg-white/90 backdrop-blur-md rounded-full shadow-lg p-2 flex justify-around items-center border border-slate-100/50 pointer-events-auto">
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className={`flex items-center justify-center p-2.5 transition-all rounded-full ${
              activeTab === 'home'
                ? 'bg-[#FDF0A6] text-slate-900 shadow-sm font-extrabold scale-105'
                : 'text-slate-400 hover:text-slate-700'
            }`}
            title="Início"
          >
            <Home className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('map')}
            className={`flex items-center justify-center p-2.5 transition-all rounded-full ${
              activeTab === 'map'
                ? 'bg-[#FDF0A6] text-slate-900 shadow-sm font-extrabold scale-105'
                : 'text-slate-400 hover:text-slate-700'
            }`}
            title="Mapa"
          >
            <MapPin className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('nutrition')}
            className={`flex items-center justify-center p-2.5 transition-all rounded-full ${
              activeTab === 'nutrition'
                ? 'bg-[#FDF0A6] text-slate-900 shadow-sm font-extrabold scale-105'
                : 'text-slate-400 hover:text-slate-700'
            }`}
            title="Nutrição"
          >
            <UtensilsCrossed className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('report')}
            className={`flex items-center justify-center p-2.5 transition-all rounded-full ${
              activeTab === 'report'
                ? 'bg-[#FDF0A6] text-slate-900 shadow-sm font-extrabold scale-105'
                : 'text-slate-400 hover:text-slate-700'
            }`}
            title="Relatório"
          >
            <FileText className="w-5 h-5" />
          </button>
        </nav>
      </div>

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

