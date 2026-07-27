import React from 'react';
import { Activity, Check } from 'lucide-react';
import { Card } from '../ui/Card';

const ACTIVITIES = [
  { id: 'SEDENTARY', title: 'Sedentário', desc: 'Pouca ou nenhuma atividade física semanal', emoji: '🪑' },
  { id: 'MODERATE', title: 'Moderado (1-3x/sem)', desc: 'Caminhadas ou treinos leves 1 a 3 vezes por semana', emoji: '🚶' },
  { id: 'ACTIVE', title: 'Ativo (4-5x/sem)', desc: 'Exercícios regulares ou musculação de 4 a 5 vezes', emoji: '🏃' },
  { id: 'ATHLETE', title: 'Atleta (6-7x/sem)', desc: 'Treinos intensos diários com alta demanda física', emoji: '⚡' },
];

export function StepActivityLevel({ value, onChange }) {
  return (
    <div className="space-y-4">
      <div className="text-center space-y-1">
        <h2 className="text-2xl font-extrabold text-white tracking-tight">Qual seu nível de atividade física?</h2>
        <p className="text-slate-400 text-xs">Utilizado para ajustar o gasto calórico e meta proteica exata.</p>
      </div>

      <div className="space-y-2.5 pt-1">
        {ACTIVITIES.map((act) => {
          const isSelected = value === act.id;
          return (
            <Card
              key={act.id}
              onClick={() => onChange(act.id)}
              className={`relative cursor-pointer transition-all p-3.5 ${
                isSelected
                  ? 'border-emerald-400 bg-slate-800 ring-2 ring-emerald-400/80 shadow-lg shadow-emerald-500/20'
                  : 'hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl flex-shrink-0">{act.emoji}</span>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-white text-sm">{act.title}</h4>
                  <p className="text-[11px] text-slate-400 leading-tight">{act.desc}</p>
                </div>
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all flex-shrink-0 ${
                  isSelected ? 'bg-emerald-500 border-emerald-500 text-slate-950' : 'border-slate-700'
                }`}>
                  {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
