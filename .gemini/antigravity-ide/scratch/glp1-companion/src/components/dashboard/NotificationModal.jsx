import React, { useState } from 'react';
import { Bell, BellOff, CheckCircle2, ShieldAlert, Send, Droplets, Syringe } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import {
  getNotificationPermission,
  requestNotificationPermission,
  sendLocalNotification
} from '../../services/notificationService';
import { useAppStore } from '../../store/useAppStore';

export function NotificationModal({ isOpen, onClose }) {
  const { notificationSettings, toggleNotificationSetting, setNotificationEnabled } = useAppStore();
  const [permission, setPermission] = useState(getNotificationPermission());
  const [isSendingTest, setIsSendingTest] = useState(false);
  const [testSuccess, setTestSuccess] = useState(false);

  const handleRequestPermission = async () => {
    const res = await requestNotificationPermission();
    setPermission(res.permission);
    if (res.success) {
      setNotificationEnabled(true);
      sendLocalNotification('🎉 Notificações Ativadas!', {
        body: 'Você receberá alertas da próxima aplicação e metas de hidratação.',
      });
    } else {
      setNotificationEnabled(false);
    }
  };

  const handleSendTestNotification = async () => {
    setIsSendingTest(true);
    setTestSuccess(false);
    const sent = await sendLocalNotification('🧪 Teste de Notificação GLP-1 Companion', {
      body: 'As notificações do seu navegador estão funcionando perfeitamente!',
    });
    setIsSendingTest(false);
    if (sent) {
      setTestSuccess(true);
      setTimeout(() => setTestSuccess(false), 4000);
    }
  };

  const isGranted = permission === 'granted';

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Lembretes & Notificações">
      <div className="space-y-4 pt-1">
        {/* Status de Permissão */}
        <Card className={`border ${isGranted ? 'bg-emerald-950/40 border-emerald-500/30' : 'bg-slate-900/80 border-amber-500/30'} space-y-3`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-2xl ${isGranted ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}>
                {isGranted ? <Bell className="w-5 h-5" /> : <BellOff className="w-5 h-5" />}
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Permissão no Navegador
                </span>
                <p className="text-sm font-bold text-white">
                  {isGranted ? 'Notificações Ativadas' : permission === 'denied' ? 'Permissão Bloqueada' : 'Permissão Pendente'}
                </p>
              </div>
            </div>

            {isGranted ? (
              <span className="text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-1 rounded-full flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Ativo
              </span>
            ) : (
              <Button variant="primary" size="sm" onClick={handleRequestPermission}>
                Ativar
              </Button>
            )}
          </div>

          {!isGranted && permission === 'denied' && (
            <p className="text-xs text-amber-300/90 flex items-start gap-1.5 pt-1 border-t border-amber-500/20">
              <ShieldAlert className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>As notificações foram bloqueadas no navegador. Clique no ícone de cadeado na barra de endereço para permitir.</span>
            </p>
          )}
        </Card>

        {/* Toggles de Configuração de Lembretes */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Configuração de Alertas</h4>

          {/* Lembrete de Dose */}
          <div className="bg-slate-900/60 border border-white/10 rounded-2xl p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
                <Syringe className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-white block">Dia da Injeção Semanal</span>
                <span className="text-[11px] text-slate-400 block">Alertar no dia da aplicação e na véspera</span>
              </div>
            </div>
            <button
              onClick={() => toggleNotificationSetting('reminderDose')}
              className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
                notificationSettings.reminderDose ? 'bg-emerald-500' : 'bg-slate-800'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  notificationSettings.reminderDose ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Lembrete de Água */}
          <div className="bg-slate-900/60 border border-white/10 rounded-2xl p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400">
                <Droplets className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-white block">Lembrete de Hidratação Diária</span>
                <span className="text-[11px] text-slate-400 block">Avisar se o consumo de água estiver abaixo da meta</span>
              </div>
            </div>
            <button
              onClick={() => toggleNotificationSetting('reminderWater')}
              className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
                notificationSettings.reminderWater ? 'bg-cyan-500' : 'bg-slate-800'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  notificationSettings.reminderWater ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Botão Testar Notificação */}
        {isGranted && (
          <div className="pt-2">
            <Button
              variant="secondary"
              className="w-full justify-center text-xs"
              onClick={handleSendTestNotification}
              disabled={isSendingTest}
            >
              <Send className="w-3.5 h-3.5 mr-1.5" />
              {isSendingTest ? 'Enviando Teste...' : 'Testar Notificação Agora'}
            </Button>
            {testSuccess && (
              <p className="text-[11px] text-emerald-400 text-center font-medium mt-1.5">
                ✓ Notificação de teste enviada para o seu dispositivo!
              </p>
            )}
          </div>
        )}

        <Button variant="ghost" className="w-full justify-center text-slate-400 text-xs" onClick={onClose}>
          Fechar
        </Button>
      </div>
    </Modal>
  );
}
