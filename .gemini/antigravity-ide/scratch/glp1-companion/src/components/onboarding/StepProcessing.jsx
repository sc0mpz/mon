import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, HeartPulse, Sparkles } from 'lucide-react';

export function StepProcessing({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);

  const loadingTexts = [
    'Analisando farmacocinética da sua dosagem...',
    'Gerando cronograma de rotação e prevenção de fibrose...',
    'Montando plano proteico anti-sarcopenia...',
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => onComplete(), 500);
          return 100;
        }
        const next = prev + 4;
        if (next > 35 && next < 70) setCurrentTextIndex(1);
        if (next >= 70) setCurrentTextIndex(2);
        return next;
      });
    }, 120);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="py-12 flex flex-col items-center justify-center text-center space-y-6">
      <div className="relative">
        <div className="w-24 h-24 rounded-full bg-[#E2F1D8] flex items-center justify-center shadow-sm">
          <HeartPulse className="w-12 h-12 text-[#2D5B1E] animate-pulse" />
        </div>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
          className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#2D5B1E] border-r-[#0D9488]"
        />
      </div>

      <div className="space-y-2 max-w-sm px-2">
        <h3 className="text-xl font-extrabold text-slate-900 leading-snug tracking-tight">
          Gerando seu Protocolo Personalizado...
        </h3>
        <p className="text-xs text-[#0D9488] font-bold min-h-[36px] flex items-center justify-center">
          {loadingTexts[currentTextIndex]}
        </p>
      </div>

      {/* Progress Bar */}
      <div className="w-full max-w-xs bg-slate-200/80 rounded-full h-2.5 overflow-hidden">
        <motion.div
          className="bg-[#2D5B1E] h-full rounded-full"
          initial={{ width: '0%' }}
          animate={{ width: `${progress}%` }}
          transition={{ ease: 'easeOut' }}
        />
      </div>

      <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold pt-2">
        <ShieldCheck className="w-4 h-4 text-[#2D5B1E]" />
        <span>Conformidade com fórmulas clínicas médicas</span>
      </div>
    </div>
  );
}
