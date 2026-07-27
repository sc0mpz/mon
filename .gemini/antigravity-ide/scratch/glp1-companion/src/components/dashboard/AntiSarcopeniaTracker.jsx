import React, { useState } from 'react';
import { Dumbbell, Droplets, Lightbulb, Sparkles, Lock } from 'lucide-react';
import { Card } from '../ui/Card';
import { SmartProteinModal } from './SmartProteinModal';

export function AntiSarcopeniaTracker({ profile, todayLog, onAddNutrition, onOpenPaywall }) {
  const [proteinModalOpen, setProteinModalOpen] = useState(false);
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
    <Card className="bg-slate-900/60 border-white/10 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[11px] font-semibold tracking-wider uppercase text-emerald-400 block mb-0.5">
            Nutrição Anti-Sarcopenia
          </span>
          <h3 className="text-xl font-bold tracking-tight text-white">Preservação de Massa Magra</h3>
        </div>

        {/* Botão Registrar Alimento Inteligente */}
        <button
          onClick={handleOpenLog}
          className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all active:scale-95 shadow-md ${
            isPremium
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 shadow-emerald-500/10'
              : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
          }`}
        >
          {isPremium ? <Sparkles className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
          <span>+ Registrar Alimento</span>
        </button>
      </div>

      {/* Side-by-side Metric Cards */}
      <div className="grid grid-cols-2 gap-3">
        {/* Card Proteína */}
        <div className="bg-slate-950/50 backdrop-blur-md p-4 rounded-3xl border border-white/5 space-y-3 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="p-2 rounded-2xl bg-emerald-500/20 text-emerald-400">
              <Dumbbell className="w-4 h-4" />
            </div>
            <button
              onClick={() => {
                if (!isPremium) onOpenPaywall();
                else onAddNutrition(25, 0);
              }}
              className="p-1.5 rounded-full bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 active:scale-95 transition-all text-xs font-bold"
            >
              {isPremium ? '+25g' : '🔒 PRO'}
            </button>
          </div>

          <div>
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">Proteína</span>
            <p className="text-xl font-extrabold text-white">
              {proteinConsumed} <span className="text-xs font-normal text-slate-400">/ {proteinTarget}g</span>
            </p>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-slate-800/80 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full transition-all duration-500 shadow-md shadow-emerald-500/50"
              style={{ width: `${proteinPercent}%` }}
            />
          </div>
        </div>

        {/* Card Água */}
        <div className="bg-slate-950/50 backdrop-blur-md p-4 rounded-3xl border border-white/5 space-y-3 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="p-2 rounded-2xl bg-cyan-500/20 text-cyan-400">
              <Droplets className="w-4 h-4" />
            </div>
            <button
              onClick={() => onAddNutrition(0, 500)}
              className="p-1.5 rounded-full bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 active:scale-95 transition-all text-xs font-bold"
            >
              +500ml
            </button>
          </div>

          <div>
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">Hidratação</span>
            <p className="text-xl font-extrabold text-white">
              {waterConsumed} <span className="text-xs font-normal text-slate-400">/ {waterTarget}ml</span>
            </p>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-slate-800/80 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full transition-all duration-500 shadow-md shadow-cyan-500/50"
              style={{ width: `${waterPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Glassmorphic Tip Card (Gated for Free users) */}
      {isPremium ? (
        <div className="bg-gradient-to-r from-amber-500/10 to-slate-950/60 backdrop-blur-md p-3.5 rounded-2xl border border-amber-500/20 flex items-start gap-3">
          <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 flex-shrink-0 mt-0.5">
            <Lightbulb className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 block mb-0.5">
              Dica de Refeição Rápida
            </span>
            <p className="text-xs text-slate-300 leading-snug">{foodTip}</p>
          </div>
        </div>
      ) : (
        <div
          onClick={onOpenPaywall}
          className="bg-amber-500/10 border border-amber-500/30 p-3 rounded-2xl flex items-center justify-between gap-3 cursor-pointer hover:bg-amber-500/20 transition-all"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 flex-shrink-0">
              <Lock className="w-4 h-4" />
            </div>
            <p className="text-xs text-amber-200 font-semibold leading-snug">
              🥗 Dicas de Refeição para Cobrir o Déficit são exclusivas do Plano Premium.
            </p>
          </div>
        </div>
      )}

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
    </Card>
  );
}
