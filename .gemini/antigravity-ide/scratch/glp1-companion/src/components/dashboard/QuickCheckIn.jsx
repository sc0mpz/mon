import React, { useState } from 'react';
import { Activity, Check, Lock, Calendar } from 'lucide-react';
import { Card } from '../ui/Card';

const NAUSEA_EMOJIS = [
  { level: 1, emoji: '😊', label: 'Nenhum' },
  { level: 2, emoji: '😐', label: 'Leve' },
  { level: 3, emoji: '🤢', label: 'Moderado' },
  { level: 4, emoji: '🤮', label: 'Severo' },
  { level: 5, emoji: '😫', label: 'Extremo' },
];

const ENERGY_EMOJIS = [
  { level: 1, emoji: '😴', label: 'Exausto' },
  { level: 2, emoji: '🥱', label: 'Baixo' },
  { level: 3, emoji: '😐', label: 'Normal' },
  { level: 4, emoji: '⚡', label: 'Bom' },
  { level: 5, emoji: '🚀', label: 'Alto' },
];

const BOWEL_OPTIONS = [
  { id: 'NORMAL', label: 'Normal 🟢' },
  { id: 'CONSTIPATED', label: 'Constipado 🟡' },
  { id: 'LOOSE', label: 'Solto 🔴' },
];

export function QuickCheckIn({ todayLog, isPremium, onSaveCheckIn, onOpenPaywall }) {
  const [nausea, setNausea] = useState(todayLog?.nausea_level || 1);
  const [energy, setEnergy] = useState(todayLog?.energy_level || 5);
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
    <Card className="bg-slate-900/60 border-white/10 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[11px] font-semibold tracking-wider uppercase text-purple-400 block mb-0.5">
            Check-in Rápido de Hoje
          </span>
          <h3 className="text-xl font-bold tracking-tight text-white">Sintomas de Hoje</h3>
        </div>
        {saved && (
          <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full animate-fade-in">
            <Check className="w-3.5 h-3.5" /> Salvo
          </span>
        )}
      </div>

      {/* Escala de Náusea */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs">
          <span className="font-semibold text-slate-300">Nível de Náusea</span>
          <span className="text-purple-400 font-bold">{NAUSEA_EMOJIS.find(e => e.level === nausea)?.label}</span>
        </div>
        <div className="flex justify-between items-center bg-slate-950/40 p-2 rounded-2xl border border-white/5">
          {NAUSEA_EMOJIS.map((item) => (
            <button
              key={item.level}
              type="button"
              onClick={() => selectNausea(item.level)}
              className={`w-11 h-11 rounded-full flex flex-col items-center justify-center transition-all ${
                nausea === item.level
                  ? 'ring-2 ring-purple-400 bg-purple-500/20 scale-110 shadow-lg shadow-purple-500/20'
                  : 'hover:bg-slate-800/60 opacity-60 hover:opacity-100'
              }`}
            >
              <span className="text-xl leading-none">{item.emoji}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Escala de Energia */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs">
          <span className="font-semibold text-slate-300">Nível de Energia</span>
          <span className="text-teal-400 font-bold">{ENERGY_EMOJIS.find(e => e.level === energy)?.label}</span>
        </div>
        <div className="flex justify-between items-center bg-slate-950/40 p-2 rounded-2xl border border-white/5">
          {ENERGY_EMOJIS.map((item) => (
            <button
              key={item.level}
              type="button"
              onClick={() => selectEnergy(item.level)}
              className={`w-11 h-11 rounded-full flex flex-col items-center justify-center transition-all ${
                energy === item.level
                  ? 'ring-2 ring-teal-400 bg-teal-500/20 scale-110 shadow-lg shadow-teal-500/20'
                  : 'hover:bg-slate-800/60 opacity-60 hover:opacity-100'
              }`}
            >
              <span className="text-xl leading-none">{item.emoji}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Trânsito Intestinal */}
      <div className="space-y-2">
        <span className="text-xs font-semibold text-slate-300 block">Trânsito Intestinal</span>
        <div className="grid grid-cols-3 gap-2">
          {BOWEL_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => selectBowel(opt.id)}
              className={`py-2 px-3 rounded-2xl text-xs font-semibold border transition-all text-center ${
                bowel === opt.id
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-lg shadow-emerald-500/10'
                  : 'bg-slate-950/40 text-slate-400 border-white/5 hover:border-slate-700'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Historical Symptoms View (Gated for Free users) */}
      {!isPremium && (
        <div
          onClick={onOpenPaywall}
          className="relative rounded-2xl border border-white/5 bg-slate-950/80 p-3 cursor-pointer overflow-hidden group hover:border-amber-500/40 transition-all"
        >
          <div className="filter blur-[3px] opacity-30 select-none pointer-events-none space-y-1 text-[10px]">
            <div className="flex justify-between"><span>Ontem (D+1)</span><span>Náusea: Leve</span><span>Energia: Boa</span></div>
            <div className="flex justify-between"><span>Anteontem (D+0)</span><span>Náusea: Nenhum</span><span>Energia: Alta</span></div>
          </div>
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/80 backdrop-blur-[2px] text-center p-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300 mb-0.5">
              <Lock className="w-3.5 h-3.5" />
              <span>Histórico de Sintomas Exclusivo PRO</span>
            </div>
            <span className="text-[10px] text-slate-400">Verifique tendências de colaterais acumulados de 30 dias</span>
          </div>
        </div>
      )}
    </Card>
  );
}
