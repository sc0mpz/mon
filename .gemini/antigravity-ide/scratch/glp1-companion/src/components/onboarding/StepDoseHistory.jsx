import React from 'react';
import { ALL_BODY_SITES } from '../../utils/bodySiteRotation';

export function StepDoseHistory({ data, onChange }) {
  const { lastInjectionDate, initialBodySite } = data;

  return (
    <div className="space-y-4">
      <div className="text-center space-y-1">
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Última Aplicação Realizada</h2>
        <p className="text-slate-500 font-medium text-xs">Necessário para iniciar o motor de rotação e descanso de 21 dias.</p>
      </div>

      {/* Date Picker */}
      <div className="space-y-1.5">
        <label className="text-xs font-extrabold text-slate-400 uppercase tracking-wider block">
          Data da Última Injeção
        </label>
        <input
          type="date"
          value={lastInjectionDate || ''}
          onChange={(e) => onChange({ lastInjectionDate: e.target.value })}
          className="w-full bg-white border-none rounded-full px-4 py-3 text-sm font-semibold text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FDF0A6]"
        />
      </div>

      {/* Body Zone Selector */}
      <div className="space-y-1.5">
        <label className="text-xs font-extrabold text-slate-400 uppercase tracking-wider block">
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
                className={`p-3.5 rounded-[24px] text-xs font-bold text-left transition-all shadow-sm ${
                  isSelected
                    ? 'bg-[#E2F1D8] text-[#2D5B1E] font-extrabold ring-2 ring-[#2D5B1E]'
                    : 'bg-white border border-slate-200/80 text-slate-800 hover:bg-slate-50'
                }`}
              >
                <span className="block truncate">{site.name}</span>
                <span className={`text-[10px] font-medium ${isSelected ? 'text-[#2D5B1E]' : 'text-slate-400'}`}>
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
