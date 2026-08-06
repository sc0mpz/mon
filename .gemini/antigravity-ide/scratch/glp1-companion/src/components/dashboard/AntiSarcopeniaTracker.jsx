import React, { useState } from 'react';
import { Dumbbell, Droplets, Lightbulb, Sparkles, Lock, Plus, ChevronDown } from 'lucide-react';
import { Card } from '../ui/Card';
import { SmartProteinModal } from './SmartProteinModal';

export function AntiSarcopeniaTracker({ profile, todayLog, onAddNutrition, onOpenPaywall }) {
  const [proteinModalOpen, setProteinModalOpen] = useState(false);
  const [selectedDay, setSelectedDay] = useState('Hoje');
  const isPremium = profile.isPremium;

  const proteinTarget = profile.dailyProteinTargetG || 100;
  const waterTarget = profile.dailyWaterTargetMl || 2500;

  const proteinConsumed = todayLog?.protein_consumed_g || 0;
  const waterConsumed = todayLog?.water_consumed_ml || 0;

  const proteinPercent = Math.min(100, Math.round((proteinConsumed / proteinTarget) * 100));
  const waterPercent = Math.min(100, Math.round((waterConsumed / waterTarget) * 100));

  const proteinDeficit = Math.max(0, proteinTarget - proteinConsumed);

  let foodTip = 'Iogurte Grego (17g de proteína por porção de 170g)';
  if (proteinDeficit > 40) {
    foodTip = 'Shake de Whey Protein Isolate + 2 ovos cozidos (~35g de proteína)';
  } else if (proteinDeficit > 20) {
    foodTip = 'Peito de Frango Grelhado (100g) ou Queijo Cottage (~25g de proteína)';
  } else if (proteinDeficit === 0) {
    foodTip = 'Meta Atingida! Excelente defesa de massa magra hoje 🎉';
  }

  const handleOpenLog = () => {
    if (!isPremium) {
      onOpenPaywall();
    } else {
      setProteinModalOpen(true);
    }
  };

  return (
    <div className="bg-[#E2F1D8] text-slate-900 rounded-[32px] p-5 space-y-4 shadow-[0_10px_30px_rgba(0,0,0,0.03)] border-none relative">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700 block mb-0.5">
              Preservação Muscular
            </span>
            {/* Pill-shaped selector button: Today ∨ */}
            <button
              type="button"
              className="bg-white/80 hover:bg-white text-slate-900 font-extrabold text-[11px] px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-sm transition-all"
            >
              <span>{selectedDay} ∨</span>
            </button>
          </div>
          <h3 className="text-lg font-extrabold tracking-tight text-slate-900">Nutrição Anti-Sarcopenia</h3>
        </div>

        {/* Botão Registrar Alimento Inteligente */}
        <button
          onClick={handleOpenLog}
          className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold flex items-center gap-1.5 transition-all active:scale-95 shadow-sm ${
            isPremium
              ? 'bg-[#FDF0A6] text-slate-900 hover:brightness-95'
              : 'bg-white/90 text-slate-800 hover:bg-white'
          }`}
        >
          {isPremium ? <Sparkles className="w-3.5 h-3.5 text-slate-900" /> : <Lock className="w-3.5 h-3.5 text-slate-700" />}
          <span>+ Registrar Alimento</span>
        </button>
      </div>

      {/* Metrics List with discrete dividers */}
      <div className="divide-y divide-slate-100/80 rounded-2xl bg-white/90 backdrop-blur-sm overflow-hidden shadow-sm">
        {/* Metric 1: Proteína */}
        <div className="p-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="p-2.5 rounded-full bg-[#E2F1D8] text-slate-900 flex-shrink-0">
              <Dumbbell className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Proteína</span>
              <p className="text-sm font-extrabold text-slate-900">
                {proteinConsumed}g <span className="text-xs font-semibold text-slate-400">/ {proteinTarget}g</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-20 bg-[#F4F5F0] rounded-full h-2.5 overflow-hidden">
              <div
                className="bg-[#2D5B1E] h-full rounded-full transition-all duration-500"
                style={{ width: `${proteinPercent}%` }}
              />
            </div>
            <button
              onClick={() => {
                if (!isPremium) onOpenPaywall();
                else onAddNutrition(25, 0);
              }}
              className="px-3 py-1 rounded-full bg-[#FDF0A6] text-slate-900 hover:brightness-95 active:scale-95 transition-all text-xs font-extrabold shadow-sm"
            >
              {isPremium ? '+25g' : 'PRO'}
            </button>
          </div>
        </div>

        {/* Metric 2: Hidratação */}
        <div className="p-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="p-2.5 rounded-full bg-[#D2F1F4] text-slate-900 flex-shrink-0">
              <Droplets className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Hidratação</span>
              <p className="text-sm font-extrabold text-slate-900">
                {waterConsumed}ml <span className="text-xs font-semibold text-slate-400">/ {waterTarget}ml</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-20 bg-[#F4F5F0] rounded-full h-2.5 overflow-hidden">
              <div
                className="bg-[#0D9488] h-full rounded-full transition-all duration-500"
                style={{ width: `${waterPercent}%` }}
              />
            </div>
            <button
              onClick={() => onAddNutrition(0, 500)}
              className="px-3 py-1 rounded-full bg-[#D2F1F4] text-slate-900 hover:brightness-95 active:scale-95 transition-all text-xs font-extrabold shadow-sm"
            >
              +500ml
            </button>
          </div>
        </div>
      </div>

      {/* Meal Tip Card */}
      {isPremium ? (
        <div className="bg-white/90 backdrop-blur-sm p-3.5 rounded-2xl flex items-start gap-2.5 shadow-sm">
          <div className="p-2 rounded-full bg-[#FDF0A6] text-slate-900 flex-shrink-0 mt-0.5">
            <Lightbulb className="w-3.5 h-3.5" />
          </div>
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-900 block mb-0.5">
              Recomendação Nutricional
            </span>
            <p className="text-xs text-slate-700 font-semibold leading-snug">{foodTip}</p>
          </div>
        </div>
      ) : (
        <div
          onClick={onOpenPaywall}
          className="bg-white/90 backdrop-blur-sm p-3.5 rounded-2xl flex items-center justify-between gap-3 cursor-pointer hover:bg-white transition-all shadow-sm"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="p-2 rounded-full bg-[#F4F5F0] text-slate-600 flex-shrink-0">
              <Lock className="w-3.5 h-3.5" />
            </div>
            <p className="text-xs text-slate-700 font-semibold leading-snug">
              Dicas de refeição inteligente para cobrir o déficit são exclusivas do Plano PRO.
            </p>
          </div>
        </div>
      )}

      {/* Floating Action + Button */}
      <button
        type="button"
        onClick={handleOpenLog}
        title="Adicionar Registro Rápido"
        className="absolute -top-3 -right-3 w-10 h-10 bg-[#FDF0A6] hover:bg-[#f6e790] text-slate-900 rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-all"
      >
        <Plus className="w-5 h-5 stroke-[3]" />
      </button>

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

