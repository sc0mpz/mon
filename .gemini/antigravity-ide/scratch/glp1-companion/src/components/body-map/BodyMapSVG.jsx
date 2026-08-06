import React from 'react';
import { ShieldAlert, Navigation } from 'lucide-react';
import { Card } from '../ui/Card';

export function BodyMapSVG({ sitesStatus = [], onSelectSite }) {
  const getSite = (id) => sitesStatus.find(s => s.id === id) || { status: 'GREEN', colorHex: '#2D5B1E', isRecommended: false };

  const renderZonePill = (siteId, cx, cy, rx, ry, label) => {
    const site = getSite(siteId);
    const isLocked = site.status === 'RED';
    const isResting = site.status === 'YELLOW';
    const isRec = site.isRecommended;

    let fill = '#E2F1D8';
    let stroke = '#2D5B1E';
    let opacity = 0.95;

    if (isLocked) {
      fill = '#FFE5D9';
      stroke = '#E11D48';
      opacity = 0.85;
    } else if (isResting) {
      fill = '#FDF0A6';
      stroke = '#D97706';
      opacity = 0.9;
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
            rx={rx + 6}
            ry={ry + 6}
            fill="none"
            stroke="#0D9488"
            strokeWidth="3"
            className="animate-ping"
            opacity="0.5"
          />
        )}

        <ellipse
          cx={cx}
          cy={cy}
          rx={rx}
          ry={ry}
          fill={fill}
          stroke={isRec ? '#0F172A' : stroke}
          strokeWidth={isRec ? 2.5 : 1.5}
          className={isRec ? 'animate-pulse' : ''}
        />

        {/* High-Contrast Crisp Label */}
        <text
          x={cx}
          y={cy + 3.5}
          textAnchor="middle"
          fill="#0F172A"
          fontSize="9.5"
          fontWeight="800"
          className="select-none pointer-events-none drop-shadow-sm"
        >
          {label}
        </text>
      </g>
    );
  };

  return (
    <Card className="bg-white shadow-[0_10px_30px_rgba(0,0,0,0.03)] rounded-[32px] p-5 space-y-4 border-none">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0D9488] block mb-0.5">
            Motor de Rotação 21 Dias
          </span>
          <h3 className="text-base font-extrabold tracking-tight text-slate-900">Mapa Corporal Interativo</h3>
        </div>
      </div>

      {/* Modern Soft Pastel Status Legend */}
      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="bg-[#FFE5D9] py-1.5 px-2 rounded-full text-slate-900 font-extrabold flex items-center justify-center gap-1.5 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-rose-500" />
          &lt;7d Bloqueado
        </div>
        <div className="bg-[#FDF0A6] py-1.5 px-2 rounded-full text-slate-900 font-extrabold flex items-center justify-center gap-1.5 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-amber-500" />
          7-14d Descanso
        </div>
        <div className="bg-[#E2F1D8] py-1.5 px-2 rounded-full text-slate-900 font-extrabold flex items-center justify-center gap-1.5 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-600" />
          &gt;21d Ideal
        </div>
      </div>

      {/* Vector Body Figure Container */}
      <div className="relative bg-[#F4F5F0] rounded-2xl p-4 flex justify-center items-center">
        <svg viewBox="0 0 300 400" className="w-full max-w-[240px] h-auto drop-shadow-sm">
          {/* Sleek Vector Silhouette (#CBD5E1) */}
          <g fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1">
            <circle cx="150" cy="40" r="22" />
            <rect x="143" y="60" width="14" height="16" rx="4" />
            <path d="M 108 76 C 108 76, 150 72, 192 76 C 195 120, 185 210, 178 220 C 160 225, 140 225, 122 220 C 115 210, 105 120, 108 76 Z" />
            <path d="M 194 78 Q 220 120 216 190 Q 202 192 198 130 Q 186 100 186 85 Z" />
            <path d="M 106 78 Q 80 120 84 190 Q 98 192 102 130 Q 114 100 114 85 Z" />
            <path d="M 152 222 L 180 220 C 182 280, 175 350, 172 365 C 158 365, 152 360, 154 300 Z" />
            <path d="M 148 222 L 120 220 C 118 280, 125 350, 128 365 C 142 365, 148 360, 146 300 Z" />
          </g>

          {/* Umbigo Safety Ring (5cm) */}
          <circle cx="150" cy="155" r="18" fill="none" stroke="#E11D48" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.7" />
          <circle cx="150" cy="155" r="2.5" fill="#E11D48" />

          {/* ABDOMEN QUADRANTS */}
          {renderZonePill('ABDOMEN_UPPER_LEFT', 168, 128, 14, 18, 'SE')}
          {renderZonePill('ABDOMEN_UPPER_RIGHT', 132, 128, 14, 18, 'SD')}
          {renderZonePill('ABDOMEN_LOWER_LEFT', 168, 178, 14, 18, 'IE')}
          {renderZonePill('ABDOMEN_LOWER_RIGHT', 132, 178, 14, 18, 'ID')}

          {/* COXAS */}
          {renderZonePill('THIGH_LEFT', 166, 260, 12, 30, 'Coxa E')}
          {renderZonePill('THIGH_RIGHT', 134, 260, 12, 30, 'Coxa D')}

          {/* BRAÇOS */}
          {renderZonePill('ARM_LEFT', 205, 135, 10, 26, 'Braço E')}
          {renderZonePill('ARM_RIGHT', 95, 135, 10, 26, 'Braço D')}
        </svg>
      </div>

      {/* Vertical Capsule Progress Indicators for Zone Adherence */}
      <div className="space-y-2 pt-1">
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
          Recuperação por Zona Anatômica
        </span>
        <div className="grid grid-cols-4 gap-2 text-center">
          {[
            { name: 'Abdômen', pct: 100, color: 'bg-[#E2F1D8]' },
            { name: 'Coxa D', pct: 80, color: 'bg-[#E2F1D8]' },
            { name: 'Coxa E', pct: 40, color: 'bg-[#FDF0A6]' },
            { name: 'Braços', pct: 90, color: 'bg-[#D2F1F4]' },
          ].map((zone, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <div className="w-full bg-[#F4F5F0] rounded-full h-24 flex flex-col justify-end p-1 overflow-hidden">
                <div
                  className={`${zone.color} rounded-full w-full transition-all duration-700`}
                  style={{ height: `${zone.pct}%` }}
                />
              </div>
              <span className="text-[10px] font-extrabold text-slate-700">{zone.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Fixed Footer Safety Notice */}
      <div className="bg-[#F4F5F0] p-3 rounded-full flex items-center justify-center gap-2 text-xs text-slate-700 font-bold">
        <span className="text-sm">📍</span>
        <span>Mantenha 5cm de distância do umbigo</span>
      </div>
    </Card>
  );
}

