import React from 'react';
import { ShieldAlert, Coffee, CupSoda } from 'lucide-react';
import { Card } from '../ui/Card';

export function ReliefCard({ todayLog }) {
  const isHighNausea = todayLog?.nausea_level >= 3;
  const isConstipated = todayLog?.bowel_status === 'CONSTIPATED';

  if (!isHighNausea && !isConstipated) return null;

  return (
    <div className="bg-[#FFE5D9] rounded-[28px] p-5 relative overflow-hidden animate-fade-in space-y-3 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border-none">
      <div className="flex items-start gap-3">
        <div className="p-2.5 rounded-full bg-white/80 text-[#7C2D12] flex-shrink-0 mt-0.5 shadow-sm">
          <ShieldAlert className="w-4 h-4 text-[#7C2D12]" />
        </div>

        <div className="space-y-2 flex-1">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-extrabold text-[#7C2D12] text-xs uppercase tracking-wider">Protocolo de Alívio Clínico</h3>
              <span className="text-[10px] font-extrabold uppercase bg-white/80 text-[#7C2D12] px-2.5 py-0.5 rounded-full shadow-sm">
                Alerta
              </span>
            </div>
            <p className="text-xs font-semibold text-slate-800 mt-1">
              {isHighNausea && isConstipated
                ? 'Náusea elevada e constipação detectadas no registro de hoje.'
                : isHighNausea
                ? `Náusea Elevada (Nível ${todayLog?.nausea_level}/4) detectada.`
                : 'Constipação detectada no registro de hoje.'}
            </p>
          </div>

          <div className="space-y-2 pt-1">
            {isHighNausea && (
              <div className="bg-white/80 backdrop-blur-sm p-3 rounded-2xl space-y-1 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#7C2D12]">
                  <Coffee className="w-3.5 h-3.5 text-[#7C2D12]" />
                  <span>Passos para Alívio da Náusea</span>
                </div>
                <ul className="text-[11px] font-medium text-slate-700 space-y-1 pl-4 list-disc">
                  <li>Beba chá de gengibre ou hortelã gelado em pequenos goles.</li>
                  <li>Mantenha postura ereta por 45 minutos após comer.</li>
                </ul>
              </div>
            )}

            {isConstipated && (
              <div className="bg-white/80 backdrop-blur-sm p-3 rounded-2xl space-y-1 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#7C2D12]">
                  <CupSoda className="w-3.5 h-3.5 text-[#7C2D12]" />
                  <span>Protocolo de Constipação</span>
                </div>
                <ul className="text-[11px] font-medium text-slate-700 space-y-1 pl-4 list-disc">
                  <li>Beba 500ml de água com eletrólitos.</li>
                  <li>Incorpore 5g de fibra solúvel (Psyllium Husk).</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
