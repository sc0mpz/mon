import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Flame,
  Check,
  CreditCard,
  Zap,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  QrCode,
  ArrowRight
} from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { useAppStore } from '../../store/useAppStore';
import { createStripeCheckoutSession, generatePixPayment } from '../../services/stripeAsaas';
import { PixPaymentModal } from './PixPaymentModal';

export function PaywallModal({ isOpen, onClose }) {
  const { setPremiumStatus } = useAppStore();

  const [secondsLeft, setSecondsLeft] = useState(14 * 60 + 39);
  const [selectedPlan, setSelectedPlan] = useState('annual'); // 'annual' | 'monthly'
  const [paymentMethod, setPaymentMethod] = useState('credit'); // 'credit' | 'pix'
  const [showFeatures, setShowFeatures] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [pixModalOpen, setPixModalOpen] = useState(false);
  const [pixData, setPixData] = useState(null);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen]);

  const formatTimer = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleCheckout = async () => {
    setIsProcessing(true);
    try {
      if (paymentMethod === 'pix') {
        const response = await generatePixPayment({ plan: selectedPlan, amount: 226.86 });
        setPixData(response);
        setIsProcessing(false);
        setPixModalOpen(true);
      } else {
        await createStripeCheckoutSession({ plan: selectedPlan });
        setPremiumStatus(true);
        setIsProcessing(false);
        onClose();
      }
    } catch (err) {
      console.error('Erro no checkout:', err);
      setIsProcessing(false);
    }
  };

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} title="" maxWidth="max-w-md">
        <div className="space-y-4 -mt-2">
          {/* 1. TOP BANNER */}
          <div className="bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs py-2 px-3 rounded-2xl flex items-center justify-between font-semibold shadow-sm">
            <div className="flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-amber-400 animate-pulse flex-shrink-0" />
              <span>Oferta de Boas-Vindas: 50% OFF expira em</span>
            </div>
            <span className="font-mono font-bold bg-amber-500/20 px-2 py-0.5 rounded-lg border border-amber-500/30">
              {formatTimer(secondsLeft)}
            </span>
          </div>

          {/* HEADLINE & SUB-HEADLINE */}
          <div className="text-center space-y-1">
            <h2 className="text-xl font-extrabold text-white tracking-tight">
              Desbloqueie Seu Acompanhamento GLP-1 Completo
            </h2>
            <p className="text-xs text-slate-400">
              Acelere resultados e evite a perda de massa magra
            </p>
          </div>

          {/* 2. PLAN SELECTION CONTROL */}
          <div className="space-y-3">
            {/* Segment Control */}
            <div className="bg-slate-950 p-1 rounded-2xl border border-white/10 flex">
              <button
                onClick={() => setSelectedPlan('annual')}
                className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                  selectedPlan === 'annual'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Anual (Recomendado)
              </button>
              <button
                onClick={() => setSelectedPlan('monthly')}
                className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                  selectedPlan === 'monthly'
                    ? 'bg-slate-800 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Mensal
              </button>
            </div>

            {/* Plano Anual Card */}
            {selectedPlan === 'annual' && (
              <div
                onClick={() => setSelectedPlan('annual')}
                className="bg-slate-900/80 border-2 border-emerald-400 rounded-3xl p-4 space-y-2 relative overflow-hidden shadow-xl ring-2 ring-emerald-500/20 cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                    {paymentMethod === 'pix' ? '⚡ DESCONTO EXTRA PIX (+5% OFF)' : '⭐ MAIS POPULAR • 50% OFF'}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">
                    {paymentMethod === 'pix' ? 'À vista no Pix' : '12x sem juros'}
                  </span>
                </div>

                <div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-extrabold text-white">
                      {paymentMethod === 'pix' ? 'R$ 18,90' : 'R$ 19,90'}
                    </span>
                    <span className="text-xs text-slate-400">/ mês</span>
                  </div>
                  <p className="text-xs text-slate-300 font-medium mt-0.5">
                    {paymentMethod === 'pix'
                      ? 'R$ 226,86 à vista no Pix (Desconto extra de +5% aplicado)'
                      : 'Cobrado anualmente (12x de R$ 19,90 ou R$ 238,80 à vista)'}
                  </p>
                </div>
              </div>
            )}

            {/* Plano Mensal Card */}
            {selectedPlan === 'monthly' && (
              <div
                onClick={() => setSelectedPlan('monthly')}
                className="bg-slate-900/80 border border-white/10 rounded-3xl p-4 space-y-1 cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400 uppercase">Plano Mensal</span>
                  <span className="text-[10px] font-bold text-slate-500">Sem fidelidade</span>
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl font-bold text-white">R$ 39,90</span>
                  <span className="text-xs text-slate-400">/ mês</span>
                </div>
              </div>
            )}
          </div>

          {/* 3. PAYMENT METHOD TABS */}
          <div className="space-y-2 pt-1">
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setPaymentMethod('credit')}
                className={`p-2.5 rounded-2xl border text-xs flex items-center justify-center gap-2 transition-all ${
                  paymentMethod === 'credit'
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 font-bold shadow-lg shadow-emerald-900/30 ring-1 ring-emerald-400/60'
                    : 'bg-slate-800/60 border-slate-700/50 text-slate-400 hover:text-slate-200'
                }`}
              >
                <CreditCard className="w-4 h-4 text-emerald-400" />
                <span>Cartão de Crédito</span>
              </button>

              <button
                onClick={() => setPaymentMethod('pix')}
                className={`p-2.5 rounded-2xl border text-xs flex items-center justify-center gap-2 transition-all ${
                  paymentMethod === 'pix'
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 font-bold shadow-lg shadow-emerald-900/30 ring-1 ring-emerald-400/60'
                    : 'bg-slate-800/60 border-slate-700/50 text-slate-400 hover:text-slate-200'
                }`}
              >
                <QrCode className="w-4 h-4 text-teal-400" />
                <span>Pix (+5% OFF)</span>
              </button>
            </div>

            {/* Dynamic Payment Subtitle Badge */}
            {paymentMethod === 'credit' ? (
              <div className="bg-emerald-500/10 border border-emerald-500/20 p-2 rounded-xl text-[11px] text-emerald-300 text-center font-medium">
                ✨ 7 dias grátis. Cancele quando quiser no app.
              </div>
            ) : (
              <div className="bg-teal-500/10 border border-teal-500/20 p-2 rounded-xl text-[11px] text-teal-300 text-center font-medium">
                ⚡ +5% de Desconto Extra no Pix (Sem Teste Grátis)
              </div>
            )}
          </div>

          {/* DYNAMIC PRIMARY CTA BUTTON */}
          <div className="space-y-1.5 pt-1">
            <Button
              variant="primary"
              fullWidth
              size="lg"
              disabled={isProcessing}
              onClick={handleCheckout}
              className="text-slate-950 font-extrabold text-base py-3.5 shadow-lg shadow-emerald-500/20"
            >
              {isProcessing ? (
                <span>Processando...</span>
              ) : paymentMethod === 'credit' ? (
                <span className="flex items-center justify-center gap-2">
                  <span>Iniciar Teste Grátis de 7 Dias</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <span>Pagar {selectedPlan === 'annual' ? 'R$ 226,86' : 'R$ 37,90'} via Pix</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              )}
            </Button>

            {/* Dynamic Subtext Binding */}
            <p className="text-[10px] text-center text-slate-400 font-medium">
              {paymentMethod === 'credit'
                ? selectedPlan === 'annual'
                  ? 'Você não será cobrado hoje. A cobrança de R$ 238,80/ano inicia em 7 dias.'
                  : 'Você não será cobrado hoje. A cobrança de R$ 39,90/mês inicia em 7 dias.'
                : 'Acesso liberado instantaneamente após a confirmação do pagamento.'}
            </p>
          </div>

          {/* 4. FEATURES ACCORDION */}
          <div className="bg-slate-950/40 border border-white/10 rounded-2xl overflow-hidden">
            <button
              onClick={() => setShowFeatures(!showFeatures)}
              className="w-full p-2.5 flex items-center justify-between text-xs font-bold text-slate-300 hover:text-white transition-colors"
            >
              <span>Ver o que está incluso no Premium</span>
              {showFeatures ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            <AnimatePresence>
              {showFeatures && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-3 pb-3 space-y-1.5 border-t border-white/5 pt-2 text-xs text-slate-300"
                >
                  {[
                    'Relatório Médico Ilimitado em PDF para seu Doutor',
                    'Curva de Meia-Vida e Previsão do Retorno da Fome',
                    'Rotação Inteligente em 21 Dias (Prevenção de Fibrose)',
                    'Somador de Proteínas & Dicas de Refeição Anti-Sarcopenia',
                    'Alertas Automáticos para Colaterais (Náusea/Constipação)',
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs">
                      <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* GUARANTEE BADGE & LEGAL FOOTER */}
          <div className="bg-slate-950/60 border border-white/5 p-2.5 rounded-2xl flex items-center justify-center gap-2 text-xs text-slate-300 font-medium">
            <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>Garantia de 7 Dias: Devolução de 100% do valor com 1 clique.</span>
          </div>

          <div className="flex items-center justify-between text-[10px] text-slate-500 font-medium px-1">
            <button onClick={() => { setPremiumStatus(true); onClose(); }} className="hover:text-emerald-400 flex items-center gap-1">
              <RotateCcw className="w-3 h-3" />
              <span>Restaurar Assinatura</span>
            </button>
            <div className="flex gap-2">
              <span className="hover:underline cursor-pointer">Termos</span>
              <span>•</span>
              <span className="hover:underline cursor-pointer">Privacidade</span>
            </div>
          </div>
        </div>
      </Modal>

      {/* Pix Payment Modal */}
      <PixPaymentModal
        isOpen={pixModalOpen}
        onClose={() => setPixModalOpen(false)}
        pixData={pixData}
        onConfirmSuccess={() => {
          setPixModalOpen(false);
          onClose();
        }}
      />
    </>
  );
}
