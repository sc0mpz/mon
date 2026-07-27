import React from 'react';
import { ShieldAlert, Navigation } from 'lucide-react';
import { Card } from '../ui/Card';

export function BodyMapSVG({ sitesStatus = [], onSelectSite }) {
  const getSite = (id) => sitesStatus.find(s => s.id === id) || { status: 'GREEN', colorHex: '#10b981', isRecommended: false };

  const renderZonePill = (siteId, cx, cy, rx, ry, label) => {
    const site = getSite(siteId);
    const isLocked = site.status === 'RED';
    const isResting = site.status === 'YELLOW';
    const isRec = site.isRecommended;

    let fill = '#10b981';
    let stroke = '#059669';
    let opacity = 0.9;

    if (isLocked) {
      fill = '#f43f5e';
      stroke = '#e11d48';
      opacity = 0.75;
    } else if (isResting) {
      fill = '#f59e0b';
      stroke = '#d97706';
      opacity = 0.85;
    }

    return (
      <g
        onClick={() => onSelectSite(site)}
        className="cursor-pointer transition-all duration-300 hover:opacity-100"
      >
        {/* Soft Glowing Pulsing Ring for Recommended Target Site */}
        {isRec && (
          <ellipse
            cx={cx}
            cy={cy}
            rx={rx + 5}
            ry={ry + 5}
            fill="none"
            stroke="#10b981"
            strokeWidth="3"
            className="animate-ping"
            opacity="0.6"
          />
        )}

        <ellipse
          cx={cx}
          cy={cy}
          rx={rx}
          ry={ry}
          fill={fill}
          fillOpacity={opacity}
          stroke={isRec ? '#ffffff' : stroke}
          strokeWidth={isRec ? 2.5 : 1.5}
          className={isRec ? 'animate-pulse' : ''}
        />

        {/* High-Contrast Crisp Label */}
        <text
          x={cx}
          y={cy + 3.5}
          textAnchor="middle"
          fill="#ffffff"
          fontSize="9.5"
          fontWeight="800"
          className="select-none pointer-events-none drop-shadow-md"
        >
          {label}
        </text>
      </g>
    );
  };

  return (
    <Card className="bg-slate-900/60 border-white/10 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[11px] font-semibold tracking-wider uppercase text-emerald-400 block mb-0.5">
            Motor de Rotação 21 Dias
          </span>
          <h3 className="text-xl font-bold tracking-tight text-white">Mapa Corporal Interativo</h3>
        </div>
      </div>

      {/* Modern Status Legend */}
      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="bg-rose-500/10 border border-rose-500/20 py-1.5 px-2 rounded-full text-rose-300 font-semibold flex items-center justify-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-rose-500" />
          &lt;7d Bloqueado
        </div>
        <div className="bg-amber-500/10 border border-amber-500/20 py-1.5 px-2 rounded-full text-amber-300 font-semibold flex items-center justify-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-amber-500" />
          7-14d Descanso
        </div>
        <div className="bg-emerald-500/10 border border-emerald-500/20 py-1.5 px-2 rounded-full text-emerald-300 font-semibold flex items-center justify-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          &gt;21d Ideal
        </div>
      </div>

      {/* Vector Body Figure Container */}
      <div className="relative bg-slate-950/60 backdrop-blur-md rounded-3xl p-4 border border-white/5 flex justify-center items-center">
        <svg viewBox="0 0 300 400" className="w-full max-w-[240px] h-auto drop-shadow-xl">
          {/* Sleek Vector Silhouette (#1E293B) */}
          <g fill="#1E293B" stroke="#334155" strokeWidth="1">
            <circle cx="150" cy="40" r="22" />
            <rect x="143" y="60" width="14" height="16" rx="4" />
            <path d="M 108 76 C 108 76, 150 72, 192 76 C 195 120, 185 210, 178 220 C 160 225, 140 225, 122 220 C 115 210, 105 120, 108 76 Z" />
            <path d="M 194 78 Q 220 120 216 190 Q 202 192 198 130 Q 186 100 186 85 Z" />
            <path d="M 106 78 Q 80 120 84 190 Q 98 192 102 130 Q 114 100 114 85 Z" />
            <path d="M 152 222 L 180 220 C 182 280, 175 350, 172 365 C 158 365, 152 360, 154 300 Z" />
            <path d="M 148 222 L 120 220 C 118 280, 125 350, 128 365 C 142 365, 148 360, 146 300 Z" />
          </g>

          {/* Umbigo Safety Ring (5cm) */}
          <circle cx="150" cy="155" r="18" fill="none" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.7" />
          <circle cx="150" cy="155" r="2.5" fill="#f43f5e" />

          {/* ABDOMEN QUADRANTS (Clean Spacing & High Contrast Typography) */}
          {/* Superior Esquerdo (Direita da Tela) */}
          {renderZonePill('ABDOMEN_UPPER_LEFT', 168, 128, 14, 18, 'SE')}
          {/* Superior Direito (Esquerda da Tela) */}
          {renderZonePill('ABDOMEN_UPPER_RIGHT', 132, 128, 14, 18, 'SD')}
          {/* Inferior Esquerdo (Direita da Tela) */}
          {renderZonePill('ABDOMEN_LOWER_LEFT', 168, 178, 14, 18, 'IE')}
          {/* Inferior Direito (Esquerda da Tela) */}
          {renderZonePill('ABDOMEN_LOWER_RIGHT', 132, 178, 14, 18, 'ID')}

          {/* COXAS */}
          {/* Coxa Esquerda (Direita da Tela) */}
          {renderZonePill('THIGH_LEFT', 166, 260, 12, 30, 'Coxa E')}
          {/* Coxa Direita (Esquerda da Tela) */}
          {renderZonePill('THIGH_RIGHT', 134, 260, 12, 30, 'Coxa D')}

          {/* BRAÇOS */}
          {/* Braço Esquerdo (Direita da Tela) */}
          {renderZonePill('ARM_LEFT', 205, 135, 10, 26, 'Braço E')}
          {/* Braço Direito (Esquerda da Tela) */}
          {renderZonePill('ARM_RIGHT', 95, 135, 10, 26, 'Braço D')}
        </svg>
      </div>

      {/* Fixed Footer Safety Notice */}
      <div className="bg-slate-950/60 border border-white/5 p-3 rounded-2xl flex items-center justify-center gap-2 text-xs text-rose-300 font-medium">
        <span className="text-sm">📍</span>
        <span>Mantenha 5cm de distância do umbigo</span>
      </div>
    </Card>
  );
}
