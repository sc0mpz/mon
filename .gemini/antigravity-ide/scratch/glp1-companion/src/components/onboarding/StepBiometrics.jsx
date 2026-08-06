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
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Suas Métricas Corporais</h2>
        <p className="text-slate-500 font-medium text-xs">Dados essenciais para calcular o motor de proteção de massa magra.</p>
      </div>

      <div className="space-y-3">
        <div>
          <label className="text-xs font-extrabold text-slate-400 uppercase tracking-wider block mb-1">Seu Nome</label>
          <input
            type="text"
            placeholder="Alex Vance"
            value={fullName || ''}
            onChange={(e) => onChange({ fullName: e.target.value })}
            className="w-full bg-white border-none rounded-full px-4 py-3 text-sm font-semibold text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FDF0A6] shadow-sm"
          />
        </div>

        <div>
          <label className="text-xs font-extrabold text-slate-400 uppercase tracking-wider block mb-1">Gênero</label>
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
                className={`py-2.5 rounded-full text-xs font-bold transition-all ${
                  gender === g.id
                    ? 'bg-[#E2F1D8] text-[#2D5B1E] font-extrabold shadow-sm'
                    : 'bg-[#F6F7F2] text-slate-700 hover:bg-slate-100'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div>
            <label className="text-[11px] font-extrabold text-slate-400 uppercase block mb-1">Altura (cm)</label>
            <input
              type="number"
              placeholder="168"
              value={heightCm || ''}
              onChange={(e) => onChange({ heightCm: e.target.value })}
              className="w-full bg-white border-none rounded-2xl px-2 py-3 text-slate-900 text-center font-extrabold text-sm focus:outline-none focus:ring-2 focus:ring-[#FDF0A6] shadow-sm"
            />
          </div>

          <div>
            <label className="text-[11px] font-extrabold text-slate-400 uppercase block mb-1">Atual (kg)</label>
            <input
              type="number"
              step="0.1"
              placeholder="78.5"
              value={currentWeightKg || ''}
              onChange={(e) => onChange({ currentWeightKg: e.target.value })}
              className="w-full bg-white border-none rounded-2xl px-2 py-3 text-slate-900 text-center font-extrabold text-sm focus:outline-none focus:ring-2 focus:ring-[#FDF0A6] shadow-sm"
            />
          </div>

          <div>
            <label className="text-[11px] font-extrabold text-slate-400 uppercase block mb-1">Meta (kg)</label>
            <input
              type="number"
              step="0.1"
              placeholder="65.0"
              value={targetWeightKg || ''}
              onChange={(e) => onChange({ targetWeightKg: e.target.value })}
              className="w-full bg-white border-none rounded-2xl px-2 py-3 text-slate-900 text-center font-extrabold text-sm focus:outline-none focus:ring-2 focus:ring-[#FDF0A6] shadow-sm"
            />
          </div>
        </div>
      </div>

      {/* Cálculo Diário de Metas */}
      <div className="grid grid-cols-2 gap-3 text-center pt-1">
        <div className="bg-[#E2F1D8] p-3 rounded-2xl shadow-sm text-[#2D5B1E]">
          <span className="text-[10px] font-extrabold uppercase flex items-center justify-center gap-1 mb-0.5">
            <Dumbbell className="w-3.5 h-3.5" /> Meta Proteica
          </span>
          <span className="text-lg font-extrabold text-slate-900">{protein}g <span className="text-[10px] font-bold text-[#2D5B1E]">/dia</span></span>
        </div>

        <div className="bg-[#D2F1F4] p-3 rounded-2xl shadow-sm text-[#134E4A]">
          <span className="text-[10px] font-extrabold uppercase flex items-center justify-center gap-1 mb-0.5">
            <Droplets className="w-3.5 h-3.5" /> Hidratação
          </span>
          <span className="text-lg font-extrabold text-slate-900">{water}ml <span className="text-[10px] font-bold text-[#134E4A]">/dia</span></span>
        </div>
      </div>
    </div>
  );
}
