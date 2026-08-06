import React, { useState } from 'react';
import { Check, Lock } from 'lucide-react';
import { Card } from '../ui/Card';

const NAUSEA_OPTIONS = [
  { level: 1, label: 'Nenhum' },
  { level: 2, label: 'Leve' },
  { level: 3, label: 'Moderado' },
  { level: 4, label: 'Severo' },
];

const ENERGY_OPTIONS = [
  { level: 1, label: 'Baixo' },
  { level: 2, label: 'Normal' },
  { level: 3, label: 'Bom' },
  { level: 4, label: 'Alto' },
];

const BOWEL_OPTIONS = [
  { id: 'NORMAL', label: 'Normal' },
  { id: 'CONSTIPATED', label: 'Constipado' },
  { id: 'LOOSE', label: 'Solto' },
];

export function QuickCheckIn({ todayLog, isPremium, onSaveCheckIn, onOpenPaywall }) {
  const [nausea, setNausea] = useState(todayLog?.nausea_level || 1);
  const [energy, setEnergy] = useState(todayLog?.energy_level || 3);
  const [bowel, setBowel] = useState(todayLog?.bowel_status || 'NORMAL');
  const [saved, setSaved] = useState(false);

  const handleSubmit = (newNausea = nausea, newEnergy = energy, newBowel = bowel) => {
    onSaveCheckIn({
      nausea_level: newNausea,
      energy_level: newEnergy,
      bowel_status: newBowel,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const selectNausea = (lvl) => {
    setNausea(lvl);
    handleSubmit(lvl, energy, bowel);
  };

  const selectEnergy = (lvl) => {
    setEnergy(lvl);
    handleSubmit(nausea, lvl, bowel);
  };

  const selectBowel = (id) => {
    setBowel(id);
    handleSubmit(nausea, energy, id);
  };

  return (
    <Card className="bg-white rounded-[28px] p-5 space-y-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#2D5B1E] block mb-0.5">
            Registro Clínico Diário
          </span>
          <h3 className="text-base font-extrabold tracking-tight text-slate-900">Sintomas de Hoje</h3>
        </div>
        {saved && (
          <span className="text-xs font-bold text-[#2D5B1E] flex items-center gap-1 bg-[#E2F1D8] px-3 py-1 rounded-full animate-fade-in shadow-sm">
            <Check className="w-3.5 h-3.5" /> Salvo
          </span>
        )}
      </div>

      <div className="space-y-3.5 divide-y divide-slate-100 pt-1">
        {/* Nível de Náusea */}
        <div className="space-y-2 pt-1">
          <div className="flex justify-between text-xs">
            <span className="font-semibold text-slate-500">Nível de Náusea</span>
            <span className="text-[#2D5B1E] font-bold">{NAUSEA_OPTIONS.find(e => e.level === nausea)?.label || 'Nenhum'}</span>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {NAUSEA_OPTIONS.map((item) => (
              <button
                key={item.level}
                type="button"
                onClick={() => selectNausea(item.level)}
                className={`py-2 px-1 rounded-full text-xs transition-all text-center ${
                  nausea === item.level
                    ? 'bg-[#E2F1D8] text-[#2D5B1E] font-extrabold shadow-sm'
                    : 'bg-slate-100/70 text-slate-600 hover:text-slate-900 hover:bg-slate-100 font-medium'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Nível de Energia */}
        <div className="space-y-2 pt-3">
          <div className="flex justify-between text-xs">
            <span className="font-semibold text-slate-500">Nível de Energia</span>
            <span className="text-[#2D5B1E] font-bold">{ENERGY_OPTIONS.find(e => e.level === energy)?.label || 'Normal'}</span>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {ENERGY_OPTIONS.map((item) => (
              <button
                key={item.level}
                type="button"
                onClick={() => selectEnergy(item.level)}
                className={`py-2 px-1 rounded-full text-xs transition-all text-center ${
                  energy === item.level
                    ? 'bg-[#E2F1D8] text-[#2D5B1E] font-extrabold shadow-sm'
                    : 'bg-slate-100/70 text-slate-600 hover:text-slate-900 hover:bg-slate-100 font-medium'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Trânsito Intestinal */}
        <div className="space-y-2 pt-3">
          <span className="text-xs font-semibold text-slate-500 block">Trânsito Intestinal</span>
          <div className="grid grid-cols-3 gap-1.5">
            {BOWEL_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => selectBowel(opt.id)}
                className={`py-2 px-2 rounded-full text-xs transition-all text-center ${
                  bowel === opt.id
                    ? 'bg-[#E2F1D8] text-[#2D5B1E] font-extrabold shadow-sm'
                    : 'bg-slate-100/70 text-slate-600 hover:text-slate-900 hover:bg-slate-100 font-medium'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Historical Symptoms View (Gated for Free users) */}
      {!isPremium && (
        <div
          onClick={onOpenPaywall}
          className="relative rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 cursor-pointer overflow-hidden group hover:bg-slate-50 transition-all mt-2"
        >
          <div className="filter blur-[3px] opacity-40 select-none pointer-events-none space-y-1 text-[10px]">
            <div className="flex justify-between"><span>Ontem (D+1)</span><span>Náusea: Leve</span><span>Energia: Boa</span></div>
            <div className="flex justify-between"><span>Anteontem (D+0)</span><span>Náusea: Nenhum</span><span>Energia: Alta</span></div>
          </div>
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/90 text-center p-2">
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#2D5B1E] mb-0.5">
              <Lock className="w-3.5 h-3.5 text-[#2D5B1E]" />
              <span>Histórico Clínico de 30 Dias (PRO)</span>
            </div>
            <span className="text-[10px] font-medium text-slate-400">Acompanhe tendências de efeitos colaterais</span>
          </div>
        </div>
      )}
    </Card>
  );
}
