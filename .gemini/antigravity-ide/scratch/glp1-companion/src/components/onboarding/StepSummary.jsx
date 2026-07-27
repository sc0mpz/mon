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
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Protocolo Gerado com Sucesso</span>
        </div>
        <h2 className="text-2xl font-bold text-white">Seu Protocolo Personalizado</h2>
        <p className="text-slate-400 text-sm">Ajustado especificamente para o tratamento com {data.currentMedication || 'Mounjaro'}.</p>
      </div>

      {/* Cards de Metas */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="bg-slate-900/60 border-white/10">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
              <Dumbbell className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold text-slate-300">Proteína Diária</span>
          </div>
          <p className="text-2xl font-bold text-white">{proteinTarget} <span className="text-xs font-normal text-slate-400">g/dia</span></p>
          <p className="text-[10px] text-slate-400 mt-1">1,3g por kg (Anti-sarcopenia)</p>
        </Card>

        <Card className="bg-slate-900/60 border-white/10">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400">
              <Droplets className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold text-slate-300">Água Diária</span>
          </div>
          <p className="text-2xl font-bold text-white">{waterTarget} <span className="text-xs font-normal text-slate-400">ml/dia</span></p>
          <p className="text-[10px] text-slate-400 mt-1">35ml por kg de hidratação</p>
        </Card>
      </div>

      {/* Badge de Trial */}
      <Card className="bg-gradient-to-r from-emerald-950/60 to-slate-900 border-emerald-500/30">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <h4 className="font-semibold text-white text-sm">7 Dias Grátis Ativados</h4>
            </div>
            <p className="text-xs text-slate-300">Acesso completo à Rotação de Locais, Exportação PDF e Alívio de Sintomas.</p>
          </div>
        </div>
      </Card>

      {/* Lembretes de Notificação */}
      <div className="bg-slate-900/60 border border-white/10 rounded-2xl p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-slate-800 text-amber-400">
            <Bell className="w-5 h-5" />
          </div>
          <div>
            <h5 className="text-xs font-semibold text-white">Lembretes de Rotação</h5>
            <p className="text-[11px] text-slate-400">Avisar quando um local estiver ideal.</p>
          </div>
        </div>

        {notificationsEnabled ? (
          <span className="flex items-center gap-1 text-xs text-emerald-400 font-medium">
            <CheckCircle className="w-4 h-4" /> Ativado
          </span>
        ) : (
          <Button variant="secondary" size="sm" onClick={handleEnableNotifications}>
            Ativar
          </Button>
        )}
      </div>

      {/* CTA Button */}
      <Button variant="primary" size="lg" fullWidth onClick={onFinish}>
        Ativar Protocolo e Iniciar Teste Grátis de 7 Dias
      </Button>
    </div>
  );
}
