import React from 'react';
import { ALL_BODY_SITES } from '../../utils/bodySiteRotation';

export function StepDoseHistory({ data, onChange }) {
  const { lastInjectionDate, initialBodySite } = data;

  return (
    <div className="space-y-4">
      <div className="text-center space-y-1">
        <h2 className="text-2xl font-extrabold text-white tracking-tight">Última Aplicação Realizada</h2>
        <p className="text-slate-400 text-xs">Necessário para iniciar o motor de rotação e descanso de 21 dias.</p>
      </div>

      {/* Date Picker */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
          Data da Última Injeção
        </label>
        <input
          type="date"
          value={lastInjectionDate || ''}
          onChange={(e) => onChange({ lastInjectionDate: e.target.value })}
          className="w-full bg-slate-950/60 border border-white/10 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
      </div>

      {/* Body Zone Selector */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
          Local da Última Injeção
        </label>
        <div className="grid grid-cols-2 gap-2">
          {ALL_BODY_SITES.map((site) => {
            const isSelected = initialBodySite === site.id;
            return (
              <button
                key={site.id}
                type="button"
                onClick={() => onChange({ initialBodySite: site.id })}
                className={`p-3 rounded-2xl text-xs font-bold border text-left transition-all ${
                  isSelected
                    ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-md'
                    : 'bg-slate-950/60 text-slate-300 border-white/10 hover:border-slate-700'
                }`}
              >
                <span className="block truncate">{site.name}</span>
                <span className={`text-[10px] ${isSelected ? 'text-slate-900' : 'text-slate-500'}`}>
                  {site.region}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
