import React, { useState } from 'react';
import { ShieldCheck, Droplets, Dumbbell, Bell, Sparkles, CheckCircle } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { calculateProteinTarget, calculateWaterTarget } from '../../utils/glp1Calculators';

export function StepSummary({ data, onFinish }) {
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const weight = Number(data.currentWeightKg) || 75;
  const proteinTarget = calculateProteinTarget(weight);
  const waterTarget = calculateWaterTarget(weight);

  const handleEnableNotifications = () => {
    if ('Notification' in window) {
      Notification.requestPermission().then((perm) => {
        if (perm === 'granted') {
          setNotificationsEnabled(true);
        }
      });
    } else {
      setNotificationsEnabled(true);
    }
  };

  return (
    <div className="space-y-5">
      <div className="text-center space-y-1">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FDF0A6]/70 border border-amber-200/50 text-slate-800 text-xs font-extrabold mb-2 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-amber-700" />
          <span>Protocolo Gerado com Sucesso</span>
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900">Seu Protocolo Personalizado</h2>
        <p className="text-slate-500 font-medium text-sm">Ajustado especificamente para o tratamento com {data.currentMedication || 'Mounjaro'}.</p>
      </div>

      {/* Cards de Metas */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-[#E2F1D8] text-[#2D5B1E] rounded-[28px] p-4 space-y-1.5 shadow-sm">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-full bg-white/80 text-[#2D5B1E] shadow-sm">
              <Dumbbell className="w-4 h-4" />
            </div>
            <span className="text-xs font-extrabold text-slate-900">Proteína</span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900">{proteinTarget} <span className="text-xs font-bold text-[#2D5B1E]">g/dia</span></p>
          <p className="text-[10px] font-semibold text-slate-700">1,3g por kg (Anti-sarcopenia)</p>
        </div>

        <div className="bg-[#D2F1F4] text-[#134E4A] rounded-[28px] p-4 space-y-1.5 shadow-sm">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-full bg-white/80 text-[#134E4A] shadow-sm">
              <Droplets className="w-4 h-4" />
            </div>
            <span className="text-xs font-extrabold text-slate-900">Hidratação</span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900">{waterTarget} <span className="text-xs font-bold text-[#134E4A]">ml/dia</span></p>
          <p className="text-[10px] font-semibold text-slate-700">35ml por kg de água</p>
        </div>
      </div>

      {/* Badge de Trial */}
      <div className="bg-white rounded-[28px] p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-2 border-none">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-full bg-[#E2F1D8] text-[#2D5B1E] shadow-sm">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h4 className="font-extrabold text-slate-900 text-sm">7 Dias Grátis Ativados</h4>
            </div>
            <p className="text-xs font-medium text-slate-500">Acesso completo à Rotação de Locais, Exportação PDF e Alívio de Sintomas.</p>
          </div>
        </div>
      </div>

      {/* Lembretes de Notificação */}
      <div className="bg-[#F6F7F2] rounded-2xl p-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-full bg-[#FDF0A6] text-slate-900 shadow-sm">
            <Bell className="w-4 h-4" />
          </div>
          <div>
            <h5 className="text-xs font-extrabold text-slate-900">Lembretes de Rotação</h5>
            <p className="text-[11px] font-medium text-slate-500">Avisar quando um local estiver ideal.</p>
          </div>
        </div>

        {notificationsEnabled ? (
          <span className="flex items-center gap-1 text-xs text-[#2D5B1E] font-extrabold bg-[#E2F1D8] px-3 py-1 rounded-full shadow-sm">
            <CheckCircle className="w-4 h-4" /> Ativado
          </span>
        ) : (
          <Button variant="secondary" size="sm" onClick={handleEnableNotifications}>
            Ativar
          </Button>
        )}
      </div>

      {/* CTA Button */}
      <Button
        variant="primary"
        size="lg"
        fullWidth
        onClick={onFinish}
        className="bg-[#FDF0A6] hover:bg-[#FEE996] text-slate-900 font-extrabold py-4 rounded-full shadow-md"
      >
        Ativar Protocolo e Iniciar Teste Grátis de 7 Dias
      </Button>
    </div>
  );
}
