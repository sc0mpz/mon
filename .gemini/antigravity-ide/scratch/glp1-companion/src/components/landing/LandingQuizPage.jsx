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
      // Salvar respostas preliminares no perfil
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
    <div className="max-w-md mx-auto min-h-screen bg-[#090D16] text-slate-100 relative pb-12 shadow-2xl overflow-x-hidden px-4 pt-4 font-sans">
      {/* TOP HEADER BAR */}
      <header className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-slate-950 font-black text-sm shadow-md shadow-emerald-500/20">
            G
          </div>
          <div>
            <h1 className="text-sm font-extrabold text-white tracking-tight leading-none">GLP-1 Companion</h1>
            <span className="text-[10px] text-emerald-400 font-semibold">Protocolo Personalizado</span>
          </div>
        </div>

        <button
          onClick={onLoginClick}
          className="text-xs font-semibold text-slate-300 hover:text-white bg-slate-900 border border-white/10 px-3 py-1.5 rounded-full transition-all"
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
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full text-xs font-bold text-emerald-300 shadow-sm">
            <span className="text-amber-400 font-bold">⭐ 4.9/5</span>
            <span className="text-slate-400">•</span>
            <span>+4.200 pacientes acompanhados</span>
          </div>

          {/* Headlines */}
          <div className="space-y-3">
            <h2 className="text-2xl font-black text-white tracking-tight leading-tight">
              Acelere seus resultados com <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">GLP-1</span> e proteja sua massa magra.
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed font-medium">
              Descubra em 1 minuto o seu protocolo ideal de proteína, curva de meia-vida e rotação de injeção.
            </p>
          </div>

          {/* Key Value Bullets */}
          <div className="bg-slate-900/60 border border-white/10 rounded-3xl p-4 space-y-3 shadow-lg">
            {[
              { icon: ShieldCheck, title: 'Prevenção de Sarcopenia', desc: 'Cálculo da meta diária de 1,3g/kg de proteína anti-flacidez' },
              { icon: Clock, title: 'Previsão do Retorno da Fome', desc: 'Gráfico de meia-vida com janela de término da medicação' },
              { icon: Target, title: 'Rotação Corporal em 21 Dias', desc: 'Mapa anatômico interativo para evitar acúmulo de tecido fibroso' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 text-xs">
                <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 flex-shrink-0 mt-0.5">
                  <item.icon className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-xs">{item.title}</h4>
                  <p className="text-[11px] text-slate-400 leading-tight">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Primary CTA Button */}
          <div className="space-y-2 pt-2">
            <Button
              variant="primary"
              fullWidth
              size="lg"
              onClick={() => setQuizStarted(true)}
              className="text-slate-950 font-extrabold text-base py-4 shadow-xl shadow-emerald-500/25 group"
            >
              <span>Criar Meu Protocolo Personalizado</span>
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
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
                onClick={handleBackStep}
                className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors font-medium"
              >
                <ChevronLeft className="w-4 h-4" /> Voltar
              </button>
              <span className="font-bold text-emerald-400">
                Passo {currentStep + 1} de {QUIZ_STEPS.length}
              </span>
            </div>

            <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-white/5">
              <div
                className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full transition-all duration-300"
                style={{ width: `${((currentStep + 1) / QUIZ_STEPS.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Step Header */}
          <div className="space-y-1">
            <h3 className="text-xl font-extrabold text-white tracking-tight">
              {QUIZ_STEPS[currentStep].title}
            </h3>
            <p className="text-xs text-slate-400">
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
                  onClick={() => handleSelectOption(option.id)}
                  className="w-full bg-slate-900/80 hover:bg-slate-800 border border-white/10 hover:border-emerald-500/50 p-4 rounded-2xl flex items-center justify-between text-left transition-all active:scale-[0.99] group shadow-md"
                >
                  <div className="flex items-center gap-3">
                    {Icon && (
                      <div className="p-2.5 rounded-xl bg-slate-800 group-hover:bg-emerald-500/20 text-emerald-400 transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                    )}
                    <span className="font-bold text-sm text-white group-hover:text-emerald-300 transition-colors">
                      {option.label}
                    </span>
                  </div>

                  {option.badge && (
                    <span className="text-[10px] font-extrabold uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                      {option.badge}
                    </span>
                  )}
                </button>
              );
            })}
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
            <div className="w-20 h-20 rounded-full border-4 border-emerald-500/20 border-t-emerald-400 animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center text-emerald-400 font-extrabold text-sm">
              {analysisProgress}%
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-extrabold text-white">Analisando dosagem e perfil metabólico...</h3>
            <p className="text-xs text-slate-400">Criando sua curva personalizada de meia-vida e rotação de injeção</p>
          </div>

          {/* Checklist Animation */}
          <div className="bg-slate-900/80 border border-white/10 rounded-3xl p-5 space-y-3 text-left shadow-xl">
            {[
              'Curva de meia-vida calculada',
              'Meta proteica anti-sarcopenia definida',
              'Mapa de rotação gerado',
            ].map((text, idx) => (
              <div key={idx} className="flex items-center gap-3 text-xs">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center transition-all ${
                  checklist[idx] ? 'bg-emerald-500 text-slate-950 font-bold scale-110' : 'bg-slate-800 text-slate-600'
                }`}>
                  {checklist[idx] ? <CheckCircle2 className="w-3.5 h-3.5" /> : '•'}
                </div>
                <span className={`font-medium ${checklist[idx] ? 'text-white' : 'text-slate-500'}`}>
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
          <Card className="bg-gradient-to-br from-emerald-950/60 to-slate-900/90 border-emerald-500/40 space-y-3 text-center p-5 shadow-2xl">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto text-xl font-black">
              ✓
            </div>
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-400 block mb-1">
                Análise Metabólica Concluída
              </span>
              <h3 className="text-lg font-black text-white">
                Sua análise está pronta! Desbloqueie seu protocolo completo abaixo.
              </h3>
            </div>

            <div className="bg-slate-950/80 border border-white/10 rounded-2xl p-3 text-left space-y-2 text-xs">
              <div className="flex justify-between border-b border-white/10 pb-1.5">
                <span className="text-slate-400">Medicação Selecionada:</span>
                <span className="font-bold text-emerald-400">{answers.medication || 'GLP-1'}</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-1.5">
                <span className="text-slate-400">Meta Principal:</span>
                <span className="font-bold text-white">Preservar Massa Magra</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Status do Rotação:</span>
                <span className="font-bold text-teal-300">Mapa 8 Zonas Pronto</span>
              </div>
            </div>

            <Button
              variant="primary"
              fullWidth
              size="lg"
              onClick={() => setPaywallOpen(true)}
              className="text-slate-950 font-extrabold text-sm py-3.5"
            >
              <Lock className="w-4 h-4 mr-2" />
              <span>Desbloquear Protocolo Completo</span>
            </Button>
          </Card>
        </motion.div>
      )}

      {/* PAYWALL MODAL OVERLAY */}
      <PaywallModal
        isOpen={paywallOpen}
        onClose={() => {
          setPaywallOpen(false);
          // Caso feche o modal, permite navegar para onboarding ou dashboard
          if (onStartWizard) onStartWizard();
        }}
      />
    </div>
  );
}
