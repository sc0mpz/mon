import React from 'react';
import { calculateProteinTarget, calculateWaterTarget } from '../../utils/glp1Calculators';
import { Dumbbell, Droplets } from 'lucide-react';

export function StepBiometrics({ data, onChange }) {
  const { gender, heightCm, currentWeightKg, targetWeightKg, fullName } = data;

  const weight = Number(currentWeightKg) || 75;
  const protein = calculateProteinTarget(weight);
  const water = calculateWaterTarget(weight);

  return (
    <div className="space-y-4">
      <div className="text-center space-y-1">
        <h2 className="text-2xl font-extrabold text-white tracking-tight">Suas Métricas Corporais</h2>
        <p className="text-slate-400 text-xs">Dados essenciais para calcular o motor de proteção de massa magra.</p>
      </div>

      <div className="space-y-3">
        <div>
          <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-1">Seu Nome</label>
          <input
            type="text"
            placeholder="Alex Vance"
            value={fullName || ''}
            onChange={(e) => onChange({ fullName: e.target.value })}
            className="w-full bg-slate-950/60 border border-white/10 rounded-2xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-1">Gênero</label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'Feminino', label: 'Feminino' },
              { id: 'Masculino', label: 'Masculino' },
              { id: 'Outro', label: 'Outro' }
            ].map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => onChange({ gender: g.id })}
                className={`py-2.5 rounded-2xl text-xs font-bold border transition-all ${
                  gender === g.id
                    ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-md'
                    : 'bg-slate-950/60 text-slate-300 border-white/10'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div>
            <label className="text-[11px] font-semibold text-slate-300 uppercase block mb-1">Altura (cm)</label>
            <input
              type="number"
              placeholder="168"
              value={heightCm || ''}
              onChange={(e) => onChange({ heightCm: e.target.value })}
              className="w-full bg-slate-950/60 border border-white/10 rounded-2xl px-2 py-3 text-white text-center font-bold text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="text-[11px] font-semibold text-slate-300 uppercase block mb-1">Atual (kg)</label>
            <input
              type="number"
              step="0.1"
              placeholder="78.5"
              value={currentWeightKg || ''}
              onChange={(e) => onChange({ currentWeightKg: e.target.value })}
              className="w-full bg-slate-950/60 border border-white/10 rounded-2xl px-2 py-3 text-white text-center font-bold text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="text-[11px] font-semibold text-slate-300 uppercase block mb-1">Meta (kg)</label>
            <input
              type="number"
              step="0.1"
              placeholder="65.0"
              value={targetWeightKg || ''}
              onChange={(e) => onChange({ targetWeightKg: e.target.value })}
              className="w-full bg-slate-950/60 border border-white/10 rounded-2xl px-2 py-3 text-white text-center font-bold text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>
      </div>

      {/* Cálculo Diário de Metas */}
      <div className="bg-slate-950/60 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 grid grid-cols-2 gap-3 text-center">
        <div className="bg-emerald-500/10 p-2.5 rounded-xl border border-emerald-500/20">
          <span className="text-[10px] font-bold text-emerald-400 uppercase flex items-center justify-center gap-1 mb-0.5">
            <Dumbbell className="w-3 h-3" /> Meta Proteica
          </span>
          <span className="text-lg font-extrabold text-white">{protein}g <span className="text-[10px] font-normal text-slate-400">/dia</span></span>
        </div>

        <div className="bg-cyan-500/10 p-2.5 rounded-xl border border-cyan-500/20">
          <span className="text-[10px] font-bold text-cyan-400 uppercase flex items-center justify-center gap-1 mb-0.5">
            <Droplets className="w-3 h-3" /> Hidratação
          </span>
          <span className="text-lg font-extrabold text-white">{water}ml <span className="text-[10px] font-normal text-slate-400">/dia</span></span>
        </div>
      </div>
    </div>
  );
}
