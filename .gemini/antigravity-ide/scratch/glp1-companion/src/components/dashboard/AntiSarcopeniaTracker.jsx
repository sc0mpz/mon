import React, { useState } from 'react';
import { Dumbbell, Droplets, Plus } from 'lucide-react';
import { SmartProteinModal } from './SmartProteinModal';

export function AntiSarcopeniaTracker({ profile, todayLog, onAddNutrition, onOpenPaywall }) {
  const [proteinModalOpen, setProteinModalOpen] = useState(false);
  const isPremium = profile.isPremium;

  const proteinTarget = profile.dailyProteinTargetG || 102;
  const waterTarget = profile.dailyWaterTargetMl || 2500;

  const proteinConsumed = todayLog?.protein_consumed_g || 65;
  const waterConsumed = todayLog?.water_consumed_ml || 1800;

  const proteinPercent = Math.min(100, Math.round((proteinConsumed / proteinTarget) * 100));
  const waterPercent = Math.min(100, Math.round((waterConsumed / waterTarget) * 100));

  const handleOpenLog = () => {
    if (!isPremium) {
      onOpenPaywall();
    } else {
      setProteinModalOpen(true);
    }
  };

  return (
    <div className="bg-[#E2F1D8] rounded-[32px] p-6 shadow-sm mb-4 relative text-slate-900 space-y-5 border-none">
      {/* Top row: Bold title "Preservação Muscular" + floating Butter Yellow + button in the corner */}
      <div className="flex items-center justify-between pt-1">
        <div>
          <span className="text-slate-600 text-xs font-semibold uppercase tracking-wider block">
            Nutrição Anti-Sarcopenia
          </span>
          <h3 className="text-xl font-extrabold tracking-tight text-slate-900">Preservação Muscular</h3>
        </div>

        <button
          type="button"
          onClick={handleOpenLog}
          title="Adicionar Registro"
          className="bg-[#FDF0A6] text-slate-900 p-3 rounded-full shadow-md absolute -top-3 -right-2 hover:brightness-95 transition-all flex items-center justify-center"
        >
          <Plus className="w-5 h-5 stroke-[3]" />
        </button>
      </div>

      {/* Bottom progress indicators: Minimalist white capsule progress bars for Protein (65g / 102g) and Water (1800ml) */}
      <div className="space-y-4">
        {/* Metric 1: Proteína */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center text-xs">
            <div className="flex items-center gap-2">
              <Dumbbell className="w-4 h-4 text-slate-900" />
              <span className="font-extrabold text-slate-900">Proteína</span>
            </div>
            <span className="font-extrabold text-slate-900">
              {proteinConsumed}g <span className="text-slate-500 font-semibold">/ {proteinTarget}g</span>
            </span>
          </div>

          <div className="bg-white/80 rounded-full h-3 overflow-hidden p-0.5 shadow-inner">
            <div
              className="bg-[#2D5B1E] h-full rounded-full transition-all duration-500"
              style={{ width: `${proteinPercent}%` }}
            />
          </div>
        </div>

        {/* Metric 2: Hidratação */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center text-xs">
            <div className="flex items-center gap-2">
              <Droplets className="w-4 h-4 text-slate-900" />
              <span className="font-extrabold text-slate-900">Hidratação</span>
            </div>
            <span className="font-extrabold text-slate-900">
              {waterConsumed}ml <span className="text-slate-500 font-semibold">/ {waterTarget}ml</span>
            </span>
          </div>

          <div className="bg-white/80 rounded-full h-3 overflow-hidden p-0.5 shadow-inner">
            <div
              className="bg-[#0D9488] h-full rounded-full transition-all duration-500"
              style={{ width: `${waterPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Modal Somador Inteligente de Proteína */}
      <SmartProteinModal
        isOpen={proteinModalOpen}
        onClose={() => setProteinModalOpen(false)}
        currentProtein={proteinConsumed}
        proteinTarget={proteinTarget}
        isPremium={profile.isPremium}
        onAddProtein={(g) => onAddNutrition(g, 0)}
        onOpenPaywall={onOpenPaywall}
      />
    </div>
  );
}



