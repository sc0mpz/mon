import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Star,
  ShieldCheck,
  Activity,
  Flame,
  Syringe,
  Pill,
  Dumbbell,
  Clock,
  Target,
  ChevronLeft,
  Lock
} from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { PaywallModal } from '../paywall/PaywallModal';
import { useAppStore } from '../../store/useAppStore';

const QUIZ_STEPS = [
  {
    id: 'medication',
    title: 'Qual medicação você utiliza atualmente?',
    subtitle: 'Selecione para calcularmos o decaimento de meia-vida exato',
    options: [
      { id: 'OZEMPIC', label: 'Ozempic (Semaglutida)', icon: Syringe, badge: 'Mais Comum' },
      { id: 'MOUNJARO', label: 'Mounjaro (Tirzepatida)', icon: Sparkles, badge: 'Mais Eficaz' },
      { id: 'WEGOVY', label: 'Wegovy (Semaglutida 2.4mg)', icon: ShieldCheck },
      { id: 'SAXENDA', label: 'Saxenda / Victoza (Liraglutida)', icon: Activity },
      { id: 'RYBELSUS', label: 'Rybelsus (Oral)', icon: Pill },
      { id: 'STARTING', label: 'Ainda vou começar o tratamento', icon: Flame },
    ],
  },
  {
    id: 'painPoint',
    title: 'Qual o seu maior desafio no tratamento hoje?',
    subtitle: 'Nossa inteligência vai personalizar suas recomendações diárias',
    options: [
      { id: 'sarcopenia', label: 'Medo de perder massa magra (flacidez)', icon: Dumbbell },
      { id: 'hunger_returns', label: 'Efeito sanfona / Fome voltando no 5º dia', icon: Clock },
      { id: 'side_effects', label: 'Náuseas, constipação ou colaterais', icon: Activity },
      { id: 'site_rotation', label: 'Esqueço o local de rotação da injeção', icon: Target },
    ],
  },
  {
    id: 'experience',
    title: 'Há quanto tempo você aplica o GLP-1?',
    subtitle: 'Utilizado para definir a fase do seu protocolo',
    options: [
      { id: 'less_1m', label: 'Menos de 1 mês (Fase Inicial)' },
      { id: '1_3m', label: '1 a 3 meses (Fase de Ajuste)' },
      { id: '3_6m', label: '3 a 6 meses (Fase de Cruzeiro)' },
      { id: 'more_6m', label: 'Mais de 6 meses (Manutenção)' },
    ],
  },
  {
    id: 'goal',
    title: 'Qual a sua meta principal?',
    subtitle: 'Focaremos o seu dashboard neste objetivo principal',
    options: [
      { id: 'weight_muscle', label: 'Emagrecer rápido preservando músculos' },
      { id: 'side_effects_free', label: 'Eliminar enjoos e colaterais' },
      { id: 'medical_report', label: 'Gerar relatórios para meu médico' },
    ],
  },
];

export function LandingQuizPage({ onStartWizard, onLoginClick }) {
  const { updateProfile, completeOnboarding } = useAppStore();
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [checklist, setChecklist] = useState([false, false, false]);
  const [showResult, setShowResult] = useState(false);
  const [paywallOpen, setPaywallOpen] = useState(false);

  // Animação de Análise Diagnostic Screen (2.5s)
  useEffect(() => {
    if (!isAnalyzing) return;

    const interval = setInterval(() => {
      setAnalysisProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsAnalyzing(false);
          setShowResult(true);
          setPaywallOpen(true);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    const check1 = setTimeout(() => setChecklist([true, false, false]), 600);
    const check2 = setTimeout(() => setChecklist([true, true, false]), 1400);
    const check3 = setTimeout(() => setChecklist([true, true, true]), 2100);

    return () => {
      clearInterval(interval);
      clearTimeout(check1);
      clearTimeout(check2);
      clearTimeout(check3);
    };
  }, [isAnalyzing]);

  const handleSelectOption = (optionId) => {
    const currentQuestion = QUIZ_STEPS[currentStep];
    const newAnswers = { ...answers, [currentQuestion.id]: optionId };
    setAnswers(newAnswers);

    if (currentStep < QUIZ_STEPS.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      updateProfile({
        currentMedication: newAnswers.medication !== 'STARTING' ? newAnswers.medication : 'MOUNJARO',
        mainGoals: [newAnswers.goal, newAnswers.painPoint],
      });
      setIsAnalyzing(true);
    }
  };

  const handleBackStep = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    } else {
      setQuizStarted(false);
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-[#F6F7F2] text-slate-900 relative pb-12 shadow-2xl border-x border-slate-200/50 overflow-x-hidden px-4 pt-4 font-sans">
      {/* TOP HEADER BAR */}
      <header className="flex items-center justify-between pb-4 border-b border-slate-200/60 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-[#E2F1D8] text-slate-900 flex items-center justify-center font-black text-sm shadow-sm">
            G
          </div>
          <div>
            <h1 className="text-sm font-extrabold text-slate-900 tracking-tight leading-none">GLP-1 Companion</h1>
            <span className="text-[10px] text-[#0D9488] font-bold">Protocolo Personalizado</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onLoginClick}
          className="text-xs font-extrabold text-slate-900 bg-white border border-slate-200 hover:bg-slate-50 px-4 py-1.5 rounded-full transition-all shadow-sm"
        >
          Entrar
        </button>
      </header>

      {/* TELA 1: HERO SECTION & CTA INICIAL */}
      {!quizStarted && !isAnalyzing && !showResult && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6 pt-2"
        >
          {/* Social Proof Badge */}
          <div className="inline-flex items-center gap-2 bg-[#FDF0A6] px-3.5 py-1.5 rounded-full text-xs font-extrabold text-slate-900 shadow-sm">
            <span className="text-slate-900 font-extrabold">⭐ 4.9/5</span>
            <span className="text-slate-400">•</span>
            <span>+4.200 pacientes acompanhados</span>
          </div>

          {/* Headlines */}
          <div className="space-y-3">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Acelere seus resultados com <span className="bg-[#E2F1D8] text-slate-900 px-2 py-0.5 rounded-xl">GLP-1</span> e proteja sua massa magra.
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              Descubra em 1 minuto o seu protocolo ideal de proteína, curva de meia-vida e rotação de injeção.
            </p>
          </div>

          {/* Key Value Bullets wrapped in white rounded container rounded-[32px] */}
          <div className="bg-white rounded-[32px] p-5 space-y-4 shadow-[0_10px_30px_rgba(0,0,0,0.03)] border-none">
            {[
              { icon: ShieldCheck, title: 'Prevenção de Sarcopenia', desc: 'Cálculo da meta diária de 1,3g/kg de proteína anti-flacidez', bg: 'bg-[#D2F1F4]', text: 'text-slate-900' },
              { icon: Clock, title: 'Previsão do Retorno da Fome', desc: 'Gráfico de meia-vida com janela de término da medicação', bg: 'bg-[#E2F1D8]', text: 'text-slate-900' },
              { icon: Target, title: 'Rotação Corporal em 21 Dias', desc: 'Mapa anatômico interativo para evitar acúmulo de tecido fibroso', bg: 'bg-[#FDF0A6]', text: 'text-slate-900' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 text-xs">
                <div className={`p-2.5 rounded-full ${item.bg} ${item.text} flex-shrink-0 mt-0.5 shadow-sm`}>
                  <item.icon className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-xs">{item.title}</h4>
                  <p className="text-[11px] text-slate-500 font-medium leading-tight">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Primary CTA Button: Butter Yellow */}
          <div className="space-y-2 pt-2">
            <button
              type="button"
              onClick={() => setQuizStarted(true)}
              className="w-full bg-[#FDF0A6] hover:bg-[#f6e790] text-slate-900 font-extrabold text-base py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-md transition-all active:scale-[0.98]"
            >
              <span>Criar Meu Protocolo Personalizado</span>
              <ArrowRight className="w-5 h-5 ml-1" />
            </button>
            <p className="text-[11px] text-center text-slate-400 font-medium">
              ⚡ Teste diagnóstico rápido e gratuito • 100% online
            </p>
          </div>
        </motion.div>
      )}

      {/* TELA 2: INTERACTIVE QUIZ WIZARD (4 STEPS) */}
      {quizStarted && !isAnalyzing && !showResult && (
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="space-y-5 pt-1"
        >
          {/* Progress Bar & Back Button */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={handleBackStep}
                className="flex items-center gap-1 text-slate-500 hover:text-slate-900 transition-colors font-extrabold"
              >
                <ChevronLeft className="w-4 h-4" /> Voltar
              </button>
              <span className="font-extrabold text-slate-900">
                Passo {currentStep + 1} de {QUIZ_STEPS.length}
              </span>
            </div>

            <div className="w-full bg-[#F4F5F0] rounded-full h-2 overflow-hidden">
              <div
                className="bg-slate-900 h-full rounded-full transition-all duration-300"
                style={{ width: `${((currentStep + 1) / QUIZ_STEPS.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Main Question wrapped in white rounded-[32px] container */}
          <div className="bg-white rounded-[32px] p-6 space-y-5 shadow-[0_10px_30px_rgba(0,0,0,0.03)] border-none">
            <div className="space-y-1">
              <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
                {QUIZ_STEPS[currentStep].title}
              </h3>
              <p className="text-xs text-slate-400 font-medium">
                {QUIZ_STEPS[currentStep].subtitle}
              </p>
            </div>

            {/* Options Grid */}
            <div className="space-y-2.5">
              {QUIZ_STEPS[currentStep].options.map((option) => {
                const Icon = option.icon;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleSelectOption(option.id)}
                    className="w-full bg-[#F4F5F0] hover:bg-[#E2F1D8] border border-transparent hover:border-[#2D5B1E] p-4 rounded-full flex items-center justify-between text-left transition-all active:scale-[0.99] group shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      {Icon && (
                        <div className="p-2.5 rounded-full bg-white text-slate-800 shadow-sm group-hover:bg-[#E2F1D8] transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                      )}
                      <span className="font-extrabold text-sm text-slate-900 group-hover:text-slate-900 transition-colors">
                        {option.label}
                      </span>
                    </div>

                    {option.badge && (
                      <span className="text-[10px] font-extrabold uppercase bg-[#FDF0A6] text-slate-900 px-2.5 py-0.5 rounded-full">
                        {option.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}

      {/* TELA 3: DIAGNOSTIC "ANALYSIS" SCREEN */}
      {isAnalyzing && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-6 pt-8 text-center"
        >
          <div className="relative w-20 h-20 mx-auto">
            <div className="w-20 h-20 rounded-full border-4 border-slate-200 border-t-slate-900 animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center text-slate-900 font-extrabold text-sm">
              {analysisProgress}%
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-extrabold text-slate-900">Analisando dosagem e perfil metabólico...</h3>
            <p className="text-xs text-slate-400 font-medium">Criando sua curva personalizada de meia-vida e rotação de injeção</p>
          </div>

          {/* Checklist Animation */}
          <div className="bg-white rounded-[32px] p-6 space-y-3.5 text-left shadow-[0_10px_30px_rgba(0,0,0,0.03)] border-none">
            {[
              'Curva de meia-vida calculada',
              'Meta proteica anti-sarcopenia definida',
              'Mapa de rotação gerado',
            ].map((text, idx) => (
              <div key={idx} className="flex items-center gap-3 text-xs">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center transition-all ${
                  checklist[idx] ? 'bg-[#E2F1D8] text-slate-900 font-extrabold scale-110 shadow-sm' : 'bg-[#F4F5F0] text-slate-400'
                }`}>
                  {checklist[idx] ? <CheckCircle2 className="w-3.5 h-3.5" /> : '•'}
                </div>
                <span className={`font-semibold ${checklist[idx] ? 'text-slate-900' : 'text-slate-400'}`}>
                  {text}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* TELA 4: RESULT SUMMARY & PAYWALL OVERLAY */}
      {showResult && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4 pt-2"
        >
          <div className="bg-[#E2F1D8] text-slate-900 rounded-[32px] p-6 space-y-4 text-center shadow-[0_10px_30px_rgba(0,0,0,0.03)] border-none">
            <div className="w-12 h-12 rounded-full bg-white text-slate-900 flex items-center justify-center mx-auto text-xl font-extrabold shadow-sm">
              ✓
            </div>
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-700 block mb-1">
                Análise Metabólica Concluída
              </span>
              <h3 className="text-lg font-extrabold text-slate-900">
                Sua análise está pronta! Desbloqueie seu protocolo completo abaixo.
              </h3>
            </div>

            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 text-left space-y-2 text-xs shadow-sm">
              <div className="flex justify-between border-b border-slate-100 pb-1.5">
                <span className="text-slate-500 font-medium">Medicação Selecionada:</span>
                <span className="font-extrabold text-[#0D9488]">{answers.medication || 'GLP-1'}</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-1.5">
                <span className="text-slate-500 font-medium">Meta Principal:</span>
                <span className="font-extrabold text-slate-900">Preservar Massa Magra</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Status da Rotação:</span>
                <span className="font-extrabold text-[#0D9488]">Mapa 8 Zonas Pronto</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setPaywallOpen(true)}
              className="w-full bg-[#FDF0A6] hover:bg-[#f6e790] text-slate-900 font-extrabold text-sm py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-md transition-all active:scale-[0.98]"
            >
              <Lock className="w-4 h-4" />
              <span>Desbloquear Protocolo Completo</span>
            </button>
          </div>
        </motion.div>
      )}

      {/* PAYWALL MODAL OVERLAY */}
      <PaywallModal
        isOpen={paywallOpen}
        onClose={() => {
          setPaywallOpen(false);
          if (onStartWizard) onStartWizard();
        }}
      />
    </div>
  );
}

