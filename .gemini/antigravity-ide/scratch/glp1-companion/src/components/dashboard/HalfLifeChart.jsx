import React from 'react';
import { TrendingDown, Sparkles, Lock } from 'lucide-react';
import { Card } from '../ui/Card';
import { generateHalfLifeCurve } from '../../utils/glp1Calculators';

export function HalfLifeChart({ profile, lastInjection, onOpenPaywall }) {
  const isPremium = profile.isPremium;
  const dose = profile.currentDoseMg || 5.0;
  const curveData = generateHalfLifeCurve(dose, 7, 5);

  let currentDay = 2;
  if (lastInjection?.applied_at) {
    const diffMs = Date.now() - new Date(lastInjection.applied_at).getTime();
    currentDay = Math.min(7, Math.max(0, Math.round((diffMs / (1000 * 60 * 60 * 24)) * 2) / 2));
  }

  const chartWidth = 320;
  const chartHeight = 130;
  const padding = 20;

  const points = curveData.map((d, i) => {
    const x = padding + (i / (curveData.length - 1)) * (chartWidth - padding * 2);
    const y = chartHeight - padding - (d.percentage / 100) * (chartHeight - padding * 2);
    return { x, y, ...d };
  });

  const pathD = points.reduce((acc, p, i) => (
    i === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`
  ), '');

  const activePoint = points.find(p => p.day === currentDay) || points[4];

  return (
    <Card className="bg-slate-900/60 border-white/10 space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[11px] font-semibold tracking-wider uppercase text-teal-400 block mb-0.5">
            Farmacocinética GLP-1
          </span>
          <h3 className="text-xl font-bold tracking-tight text-white">Curva de Meia-Vida</h3>
        </div>
        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-teal-500/10 text-teal-300 border border-teal-500/20">
          t½ = 5 dias
        </span>
      </div>

      {/* SVG Smooth Area Chart */}
      <div className="relative bg-slate-950/60 backdrop-blur-md rounded-3xl p-3 border border-white/5 flex flex-col items-center overflow-hidden">
        <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className={`w-full h-auto overflow-visible ${!isPremium ? 'filter blur-[3px] opacity-40' : ''}`}>
          <defs>
            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.45" />
              <stop offset="70%" stopColor="#0d9488" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          <path
            d={`${pathD} L ${chartWidth - padding} ${chartHeight - padding} L ${padding} ${chartHeight - padding} Z`}
            fill="url(#areaGradient)"
          />

          <line x1={padding} y1={chartHeight - padding} x2={chartWidth - padding} y2={chartHeight - padding} stroke="#334155" strokeWidth="1" strokeDasharray="2 2" />

          <path d={pathD} fill="none" stroke="#10b981" strokeWidth="3.5" strokeLinecap="round" />

          {/* Hunger Return Highlight Window */}
          <rect
            x={padding + (8 / 14) * (chartWidth - padding * 2)}
            y={padding}
            width={(4 / 14) * (chartWidth - padding * 2)}
            height={chartHeight - padding * 2}
            fill="#f59e0b"
            fillOpacity="0.1"
            rx="6"
          />

          {activePoint && (
            <g>
              <line x1={activePoint.x} y1={padding} x2={activePoint.x} y2={chartHeight - padding} stroke="#14b8a6" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx={activePoint.x} cy={activePoint.y} r="7" fill="#10b981" className="animate-pulse" />
              <circle cx={activePoint.x} cy={activePoint.y} r="3" fill="#ffffff" />
            </g>
          )}
        </svg>

        {!isPremium && (
          <div
            onClick={onOpenPaywall}
            className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/75 backdrop-blur-[2px] cursor-pointer p-4 text-center group"
          >
            <div className="p-2.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 mb-1.5 shadow-lg group-hover:scale-110 transition-all">
              <Lock className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold text-white mb-0.5">
              Previsão de Retorno do Apetite Exclusiva PRO
            </span>
            <span className="text-[10px] text-slate-400">
              Acompanhe a meia-vida exata e a janela de fome em tempo real
            </span>
          </div>
        )}

        <div className="flex justify-between w-full text-[9px] font-semibold text-slate-400 px-2 mt-1">
          <span>D+0 (Pico)</span>
          <span>D+2,5</span>
          <span className="text-amber-400 font-bold">D+5 (Meia-Vida)</span>
          <span>D+7 (Próxima)</span>
        </div>
      </div>

      {/* Active Phase Pill */}
      <div className="bg-slate-950/40 p-3 rounded-2xl border border-white/5 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          <span className="text-slate-300 font-medium">
            Concentração: <strong className="text-white">{activePoint?.concentration} mg</strong> ({activePoint?.percentage}%)
          </span>
        </div>
        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
          {activePoint?.phase || 'Estado Estável'}
        </span>
      </div>
    </Card>
  );
}
