import React from 'react';
import { Check } from 'lucide-react';
import { Card } from '../ui/Card';

const CHALLENGES = [
  { id: 'SARCOPENIA', emoji: '🍗', title: 'Preservar massa magra e evitar flacidez/sarcopenia' },
  { id: 'NAUSEA', emoji: '🤢', title: 'Lidar com enjoos, estufamento e constipação' },
  { id: 'HUNGER', emoji: '📈', title: 'Medo de voltar a engordar ou sentir fome intensa' },
  { id: 'ROTATION', emoji: '📍', title: 'Saber onde e quando aplicar sem repetir pontos' },
];

export function StepPainPoint({ selectedChallenge, onChange }) {
  return (
    <div className="space-y-4">
      <div className="text-center space-y-1">
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          Qual é o seu maior desafio no tratamento atual?
        </h2>
        <p className="text-slate-500 font-medium text-xs">Selecione o ponto principal para priorizarmos no seu protocolo.</p>
      </div>

      <div className="space-y-2.5 pt-1">
        {CHALLENGES.map((item) => {
          const isSelected = selectedChallenge === item.id;
          return (
            <Card
              key={item.id}
              onClick={() => onChange(item.id)}
              className={`relative cursor-pointer transition-all p-4 rounded-[28px] shadow-sm ${
                isSelected
                  ? 'border-[#2D5B1E] bg-[#E2F1D8]/40 ring-2 ring-[#2D5B1E]'
                  : 'bg-white border-slate-200/80 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl flex-shrink-0">{item.emoji}</span>
                <span className="text-xs font-extrabold text-slate-900 flex-1 leading-snug">{item.title}</span>
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                  isSelected ? 'bg-[#E2F1D8] border-[#2D5B1E] text-[#2D5B1E] font-bold' : 'border-slate-300'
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
