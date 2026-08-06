import React from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Sparkles,
  ArrowRight,
  MapPin,
  Dumbbell,
  TrendingDown,
  FileText,
  Star,
  CheckCircle2,
  Lock
} from 'lucide-react';
import { Button } from '../ui/Button';

export function OnboardingWelcomePage({ onStartWizard, onLoginClick }) {
  return (
    <div className="max-w-md mx-auto min-h-screen bg-[#F6F7F2] text-slate-900 flex flex-col justify-between p-4 sm:p-6 relative overflow-hidden shadow-2xl border-x border-slate-200/50">
      {/* Header Bar */}
      <header className="flex items-center justify-between pt-2 pb-4 z-10 border-b border-slate-200/60">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-[#E2F1D8] text-[#2D5B1E] flex items-center justify-center font-black text-base shadow-sm">
            G
          </div>
          <div>
            <span className="font-extrabold text-slate-900 text-base tracking-tight block leading-none">
              GLP-1 Companion
            </span>
            <span className="text-[10px] text-[#0D9488] font-bold uppercase tracking-wider">
              SaaS PWA Oficial
            </span>
          </div>
        </div>

        <button
          onClick={onLoginClick}
          className="text-xs font-bold text-slate-700 hover:text-slate-900 bg-white border border-slate-200/80 px-3.5 py-1.5 rounded-full transition-all shadow-sm"
        >
          Entrar
        </button>
      </header>

      {/* Main Hero Content */}
      <main className="space-y-6 py-4 z-10">
        {/* Floating Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 bg-[#FDF0A6]/70 border border-amber-200/50 text-slate-800 px-3.5 py-1.5 rounded-full text-xs font-bold shadow-sm"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-700 animate-pulse" />
          <span>Protocolo Clínico para Mounjaro, Ozempic & Wegovy</span>
        </motion.div>

        {/* Hero Title & Subtitle */}
        <div className="space-y-3">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Seu Tratamento GLP-1 Seguro, Sem Perda de Massa Magra
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
            Acompanhe o decaimento da dose em tempo real, roteie locais de aplicação para prevenir fibrose e garanta a meta proteica diária anti-sarcopenia.
          </p>
        </div>

        {/* Dynamic CTA Button */}
        <div className="space-y-2 pt-2">
          <Button
            variant="primary"
            fullWidth
            size="lg"
            onClick={onStartWizard}
            className="bg-[#FDF0A6] hover:bg-[#FEE996] text-slate-900 font-extrabold text-base py-4 rounded-full shadow-md flex items-center justify-center gap-2 group"
          >
            <span>Montar Meu Protocolo Personalizado</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>

          <p className="text-[11px] text-center text-slate-500 font-medium">
            ⚡ Diagnóstico gratuito em 2 minutos • Sem cartão de crédito
          </p>
        </div>

        {/* 4 Feature Pillars Grid */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="bg-white p-4 rounded-[28px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-1.5 border-none">
            <div className="p-2.5 rounded-full bg-[#E2F1D8] text-[#2D5B1E] w-fit shadow-sm">
              <MapPin className="w-4 h-4" />
            </div>
            <h4 className="font-extrabold text-slate-900 text-xs">Rotação 21 Dias</h4>
            <p className="text-[10px] text-slate-500 font-medium leading-snug">Prevenção de fibrose e nódulos com mapa corporal.</p>
          </div>

          <div className="bg-white p-4 rounded-[28px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-1.5 border-none">
            <div className="p-2.5 rounded-full bg-[#D2F1F4] text-[#134E4A] w-fit shadow-sm">
              <Dumbbell className="w-4 h-4" />
            </div>
            <h4 className="font-extrabold text-slate-900 text-xs">Anti-Sarcopenia</h4>
            <p className="text-[10px] text-slate-500 font-medium leading-snug">Meta proteica diária de 1,3g/kg para músculos.</p>
          </div>
        </div>
      </main>

      {/* Footer Safety Assurance */}
      <footer className="pt-2 pb-2 z-10 border-t border-slate-200/60 flex items-center justify-between text-[11px] text-slate-500 font-medium">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-[#2D5B1E]" />
          <span>Privacidade HIPAA/LGPD Garantida</span>
        </div>
        <span>v1.0 PWA</span>
      </footer>
    </div>
  );
}
