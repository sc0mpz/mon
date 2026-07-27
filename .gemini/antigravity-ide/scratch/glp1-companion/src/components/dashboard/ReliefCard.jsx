import React from 'react';
import { ShieldAlert, Coffee, CupSoda } from 'lucide-react';
import { Card } from '../ui/Card';

export function ReliefCard({ todayLog }) {
  const isHighNausea = todayLog?.nausea_level >= 3;
  const isConstipated = todayLog?.bowel_status === 'CONSTIPATED';

  if (!isHighNausea && !isConstipated) return null;

  return (
    <Card className="bg-gradient-to-r from-amber-950/40 via-slate-850 to-amber-950/20 border-amber-500/40 shadow-2xl relative overflow-hidden animate-fade-in">
      <div className="flex items-start gap-3">
        <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 flex-shrink-0 mt-0.5 border border-amber-500/30">
          <ShieldAlert className="w-5 h-5 animate-pulse" />
        </div>

        <div className="space-y-2 flex-1">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-amber-300 text-sm">Protocolo de Alívio Dinâmico Acionado</h3>
              <span className="text-[9px] font-extrabold uppercase bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full border border-amber-500/30">
                Ação Necessária
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-0.5">
              {isHighNausea && isConstipated
                ? 'Náusea elevada e constipação detectadas no registro de hoje.'
                : isHighNausea
                ? `Náusea Elevada (Nível ${todayLog?.nausea_level}/5) detectada.`
                : 'Constipação detectada no registro de hoje.'}
            </p>
          </div>

          <div className="space-y-1.5 pt-1">
            {isHighNausea && (
              <div className="bg-slate-900/80 p-2.5 rounded-xl border border-amber-500/20 space-y-1">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-200">
                  <Coffee className="w-4 h-4 text-amber-400" />
                  <span>Passos para Alívio da Náusea</span>
                </div>
                <ul className="text-[11px] text-slate-300 space-y-1 pl-5 list-disc">
                  <li>Beba chá de gengibre ou hortelã gelado em pequenos goles.</li>
                  <li>Mantenha postura ereta por 45 minutos após comer.</li>
                  <li>Inale sachê de álcool isopropílico ou masque chiclete de hortelã.</li>
                </ul>
              </div>
            )}

            {isConstipated && (
              <div className="bg-slate-900/80 p-2.5 rounded-xl border border-amber-500/20 space-y-1">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-200">
                  <CupSoda className="w-4 h-4 text-amber-400" />
                  <span>Protocolo de Constipação</span>
                </div>
                <ul className="text-[11px] text-slate-300 space-y-1 pl-5 list-disc">
                  <li>Beba 500ml de água com citrato de magnésio ou eletrólitos.</li>
                  <li>Incorpore 5g de fibra solúvel (Psyllium Husk ou sementes de chia).</li>
                  <li>Faça uma caminhada leve de 15 minutos para estimular a motilidade.</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
