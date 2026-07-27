import React, { useState, useEffect } from 'react';
import { QrCode, Copy, Check, ShieldCheck, RefreshCw, Sparkles } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { useAppStore } from '../../store/useAppStore';

export function PixPaymentModal({ isOpen, onClose, pixData, onConfirmSuccess }) {
  const { setPremiumStatus } = useAppStore();
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState('PENDING'); // 'PENDING' | 'CONFIRMED'
  const [secondsLeft, setSecondsLeft] = useState(900);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    // Simulador de confirmação automática após 8 segundos para testar experiência fluida
    const confirmTimer = setTimeout(() => {
      setStatus('CONFIRMED');
      setPremiumStatus(true);
      setTimeout(() => {
        onConfirmSuccess();
      }, 1500);
    }, 8000);

    return () => {
      clearInterval(timer);
      clearTimeout(confirmTimer);
    };
  }, [isOpen, onConfirmSuccess, setPremiumStatus]);

  if (!isOpen || !pixData) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(pixData.copyPasteCode || '');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const formatTimer = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Pagamento via Pix" maxWidth="max-w-md">
      <div className="space-y-4 text-center">
        {status === 'PENDING' ? (
          <>
            <div className="bg-teal-500/10 border border-teal-500/20 p-2.5 rounded-2xl text-xs text-teal-300 font-semibold flex items-center justify-center gap-2">
              <RefreshCw className="w-4 h-4 text-teal-400 animate-spin" />
              <span>Aguardando confirmação do Pix em tempo real...</span>
            </div>

            {/* QR Code Container */}
            <div className="bg-white p-4 rounded-3xl inline-block shadow-xl border border-slate-700">
              <img
                src={pixData.qrCodeUrl}
                alt="QR Code Pix"
                className="w-48 h-48 mx-auto"
              />
            </div>

            <div className="space-y-1">
              <span className="text-xs text-slate-400 block font-medium">Valor com Desconto de 5%</span>
              <p className="text-2xl font-extrabold text-white">R$ 226,86</p>
              <span className="text-[10px] text-slate-500 font-mono">Chave expira em {formatTimer(secondsLeft)}</span>
            </div>

            {/* Copia e Cola */}
            <div className="space-y-1.5 pt-1">
              <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                Código Pix Copia e Cola
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={pixData.copyPasteCode}
                  className="w-full bg-slate-950/80 border border-white/10 rounded-2xl py-2.5 px-3 text-[10px] text-slate-400 font-mono truncate focus:outline-none"
                />
                <button
                  onClick={handleCopy}
                  className={`px-3 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-1.5 transition-all flex-shrink-0 ${
                    copied
                      ? 'bg-emerald-500 text-slate-950 shadow-md'
                      : 'bg-slate-800 text-white hover:bg-slate-700 border border-white/10'
                  }`}
                >
                  {copied ? <Check className="w-4 h-4 stroke-[3]" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copiado!' : 'Copiar'}</span>
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="py-6 space-y-4 animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto shadow-xl">
              <Sparkles className="w-8 h-8 animate-bounce" />
            </div>
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-white">Pagamento Confirmado!</h3>
              <p className="text-xs text-emerald-400 font-medium">Seu Plano PRO foi ativado com sucesso.</p>
            </div>
          </div>
        )}

        <div className="bg-slate-950/60 border border-white/5 p-2.5 rounded-2xl flex items-center justify-center gap-2 text-[11px] text-slate-400">
          <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span>Liberação automática em menos de 10 segundos</span>
        </div>
      </div>
    </Modal>
  );
}
