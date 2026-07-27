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
    <div className="max-w-md mx-auto min-h-screen bg-[#090D16] text-slate-100 flex flex-col justify-between p-4 sm:p-6 relative overflow-hidden">
      {/* Ambient Light Effects */}
      <div className="absolute -top-32 -left-32 w-72 h-72 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-32 w-72 h-72 bg-teal-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Bar */}
      <header className="flex items-center justify-between pt-2 pb-4 z-10">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-slate-950 font-black text-base shadow-lg shadow-emerald-500/20">
            G
          </div>
          <div>
            <span className="font-extrabold text-white text-base tracking-tight block leading-none">
              GLP-1 Companion
            </span>
            <span className="text-[10px] text-emerald-400 font-semibold uppercase tracking-wider">
              SaaS PWA Oficial
            </span>
          </div>
        </div>

        <button
          onClick={onLoginClick}
          className="text-xs font-bold text-slate-300 hover:text-white bg-slate-900/80 border border-white/10 px-3.5 py-1.5 rounded-full transition-all"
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
          className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500/20 via-teal-500/15 to-emerald-500/20 border border-emerald-500/30 text-emerald-300 px-3 py-1.5 rounded-full text-xs font-semibold shadow-md"
        >
          <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span>Protocolo Clínico para Mounjaro, Ozempic & Wegovy</span>
        </motion.div>

        {/* Hero Title & Subtitle */}
        <div className="space-y-3">
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
            Seu Tratamento GLP-1 Seguro, Sem Perda de Massa Magra
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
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
            className="text-slate-950 font-extrabold text-base py-4 shadow-xl shadow-emerald-500/25 flex items-center justify-center gap-2 group"
          >
            <span>Montar Meu Protocolo Personalizado</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>

          <p className="text-[11px] text-center text-slate-400 font-medium">
            ⚡ Diagnóstico gratuito em 2 minutos • Sem cartão de crédito
          </p>
        </div>

        {/* 4 Feature Pillars Grid */}
        <div className="grid grid-cols-2 gap-2.5 pt-2">
          <div className="bg-slate-950/60 backdrop-blur-md p-3.5 rounded-3xl border border-white/10 space-y-1.5">
            <div className="p-2 rounded-2xl bg-emerald-500/20 text-emerald-400 w-fit">
              <MapPin className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-white text-xs">Rotação 21 Dias</h4>
            <p className="text-[10px] text-slate-400 leading-snug">Prevenção de fibrose e nódulos com mapa corporal 3D.</p>
          </div>

          <div className="bg-slate-950/60 backdrop-blur-md p-3.5 rounded-3xl border border-white/10 space-y-1.5">
            <div className="p-2 rounded-2xl bg-teal-500/20 text-teal-400 w-fit">
              <Dumbbell className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-white text-xs">Anti-Sarcopenia</h4>
            <p className="text-[10px] text-slate-400 leading-snug">Meta proteica de 1,3g/kg para defesa muscular.</p>
          </div>

          <div className="bg-slate-950/60 backdrop-blur-md p-3.5 rounded-3xl border border-white/10 space-y-1.5">
            <div className="p-2 rounded-2xl bg-purple-500/20 text-purple-400 w-fit">
              <TrendingDown className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-white text-xs">Curva Meia-Vida</h4>
            <p className="text-[10px] text-slate-400 leading-snug">Previsão exata do retorno do apetite pós-dose.</p>
          </div>

          <div className="bg-slate-950/60 backdrop-blur-md p-3.5 rounded-3xl border border-white/10 space-y-1.5">
            <div className="p-2 rounded-2xl bg-blue-500/20 text-blue-400 w-fit">
              <FileText className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-white text-xs">Relatório PDF</h4>
            <p className="text-[10px] text-slate-400 leading-snug">Exportação em 1 toque para seu médico endocrinologista.</p>
          </div>
        </div>

        {/* Social Proof Card */}
        <div className="bg-slate-950/40 backdrop-blur-md p-3.5 rounded-2xl border border-white/5 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              ))}
              <span className="text-xs font-bold text-white ml-1">4.9/5.0</span>
            </div>
            <span className="text-[10px] font-semibold text-slate-400 uppercase">
              +4.200 Pacientes Ativos
            </span>
          </div>

          <p className="text-xs text-slate-300 italic">
            "Eliminei a náusea mantendo minha ingestão proteica diária no alvo. O mapa de rotação mudou meu tratamento!"
          </p>
        </div>
      </main>

      {/* Footer Safety Assurance */}
      <footer className="pt-2 pb-2 z-10 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-500 font-medium">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Privacidade HIPAA/LGPD Garantida</span>
        </div>
        <span>v1.0 PWA</span>
      </footer>
    </div>
  );
}
