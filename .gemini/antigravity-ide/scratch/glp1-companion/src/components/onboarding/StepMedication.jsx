import React from 'react';
import { Pill, CheckCircle2 } from 'lucide-react';
import { Card } from '../ui/Card';

const MEDICATIONS = [
  { id: 'MOUNJARO', name: 'Mounjaro', desc: 'Tirzepatida (Duplo GIP/GLP-1)', color: 'from-emerald-500/20 to-teal-500/10 border-emerald-500/30' },
  { id: 'OZEMPIC', name: 'Ozempic', desc: 'Semaglutida (Caneta Semanal)', color: 'from-blue-500/20 to-cyan-500/10 border-blue-500/30' },
  { id: 'WEGOVY', name: 'Wegovy', desc: 'Semaglutida (Perda de Peso)', color: 'from-purple-500/20 to-indigo-500/10 border-purple-500/30' },
  { id: 'SAXENDA', name: 'Saxenda', desc: 'Liraglutida (Caneta Diária)', color: 'from-amber-500/20 to-orange-500/10 border-amber-500/30' },
  { id: 'RYBELSUS', name: 'Rybelsus', desc: 'Semaglutida Oral (Comprimidos)', color: 'from-teal-500/20 to-emerald-500/10 border-teal-500/30' },
  { id: 'OUTRO', name: 'Outro / Manipulado', desc: 'Fórmula Personalizada / Peptídeos', color: 'from-slate-700/40 to-slate-800/20 border-slate-600/30' },
];

const DOSES = ['0.25', '0.5', '1.0', '2.5', '5.0', '7.5', '10.0', '12.5', '15.0'];

export function StepMedication({ data, onChange }) {
  const { currentMedication, currentDoseMg } = data;

  return (
    <div className="space-y-4">
      <div className="text-center space-y-1">
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Qual medicamento você está utilizando?</h2>
        <p className="text-slate-500 font-medium text-xs">Selecione sua medicação e dosagem atual para ajustar a meia-vida farmacológica.</p>
      </div>

      {/* Grid de Medicamentos */}
      <div className="grid grid-cols-2 gap-2 pt-1">
        {MEDICATIONS.map((med) => {
          const isSelected = currentMedication === med.id;
          return (
            <Card
              key={med.id}
              onClick={() => onChange({ currentMedication: med.id })}
              className={`relative cursor-pointer transition-all p-3.5 rounded-[24px] shadow-sm ${
                isSelected ? 'ring-2 ring-[#2D5B1E] bg-[#E2F1D8]/40 border-[#2D5B1E]' : 'bg-white border-slate-200/80 hover:border-slate-300'
              }`}
            >
              <div className="flex items-start justify-between gap-1">
                <div className="space-y-0.5">
                  <h4 className="font-extrabold text-slate-900 text-sm">{med.name}</h4>
                  <p className="text-[10px] text-slate-500 font-medium leading-tight">{med.desc}</p>
                </div>
                {isSelected && (
                  <CheckCircle2 className="w-4 h-4 text-[#2D5B1E] flex-shrink-0 mt-0.5" />
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Dosagem Atual */}
      <div className="space-y-1.5 pt-2">
        <label className="text-xs font-extrabold text-slate-400 uppercase tracking-wider block">
          Dosagem Atual (mg)
        </label>
        <div className="grid grid-cols-3 gap-2">
          {DOSES.map((dose) => {
            const isSelected = String(currentDoseMg) === dose;
            return (
              <button
                key={dose}
                type="button"
                onClick={() => onChange({ currentDoseMg: dose })}
                className={`py-2.5 px-2 rounded-full text-xs font-bold transition-all ${
                  isSelected
                    ? 'bg-[#E2F1D8] text-[#2D5B1E] font-extrabold shadow-sm'
                    : 'bg-[#F6F7F2] text-slate-700 hover:bg-slate-100'
                }`}
              >
                {dose} mg
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
