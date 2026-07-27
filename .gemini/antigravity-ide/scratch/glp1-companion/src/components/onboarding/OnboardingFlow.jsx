import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { StepMedication } from './StepMedication';
import { StepBiometrics } from './StepBiometrics';
import { StepPainPoint } from './StepPainPoint';
import { StepDoseHistory } from './StepDoseHistory';
import { StepActivityLevel } from './StepActivityLevel';
import { StepProcessing } from './StepProcessing';
import { StepSummary } from './StepSummary';
import { Button } from '../ui/Button';
import { useAppStore } from '../../store/useAppStore';

export function OnboardingFlow() {
  const { completeOnboarding, setPaywallOpen } = useAppStore();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: 'Alex Vance',
    currentMedication: 'MOUNJARO',
    currentDoseMg: '5.0',
    gender: 'Feminino',
    heightCm: 168,
    currentWeightKg: 78.5,
    targetWeightKg: 65.0,
    mainChallenge: 'SARCOPENIA',
    lastInjectionDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    initialBodySite: 'ABDOMEN_LOWER_RIGHT',
    activityLevel: 'MODERATE',
  });

  const updateFormData = (fields) => {
    setFormData((prev) => ({ ...prev, ...fields }));
  };

  const nextStep = () => setStep((prev) => Math.min(7, prev + 1));
  const prevStep = () => setStep((prev) => Math.max(1, prev - 1));

  const handleFinish = () => {
    completeOnboarding(formData);
    setPaywallOpen(true);
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-[#090D16] text-slate-100 flex flex-col justify-between p-4 sm:p-6 relative overflow-hidden">
      {/* Ambient Glow */}
      <div className="absolute -top-32 -left-32 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -right-32 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header & Progress Bar */}
      <div className="pt-2 pb-3 z-10">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-slate-950 font-black text-sm shadow-md">
              G
            </div>
            <span className="font-extrabold text-white text-base tracking-tight">GLP-1 Companion</span>
          </div>

          {step <= 5 && (
            <span className="text-xs font-bold text-slate-400">Passo {step} de 5</span>
          )}
        </div>

        {/* Step Progress Dots */}
        {step <= 5 && (
          <div className="flex gap-1.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                  i <= step ? 'bg-gradient-to-r from-emerald-500 to-teal-400' : 'bg-slate-800'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Main Step Body */}
      <div className="flex-1 flex flex-col justify-center py-2 z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            {step === 1 && (
              <StepMedication
                data={formData}
                onChange={updateFormData}
              />
            )}
            {step === 2 && (
              <StepBiometrics
                data={formData}
                onChange={updateFormData}
              />
            )}
            {step === 3 && (
              <StepPainPoint
                selectedChallenge={formData.mainChallenge}
                onChange={(challenge) => updateFormData({ mainChallenge: challenge })}
              />
            )}
            {step === 4 && (
              <StepDoseHistory
                data={formData}
                onChange={updateFormData}
              />
            )}
            {step === 5 && (
              <StepActivityLevel
                value={formData.activityLevel}
                onChange={(level) => updateFormData({ activityLevel: level })}
              />
            )}
            {step === 6 && (
              <StepProcessing onComplete={nextStep} />
            )}
            {step === 7 && (
              <StepSummary data={formData} onFinish={handleFinish} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer Navigation */}
      {step <= 5 && (
        <div className="pt-4 pb-2 flex items-center gap-3 z-10">
          {step > 1 && (
            <Button variant="secondary" onClick={prevStep} className="px-3">
              <ChevronLeft className="w-5 h-5" />
            </Button>
          )}
          <Button variant="primary" fullWidth size="lg" onClick={nextStep}>
            <span>Continuar</span>
            <ChevronRight className="w-5 h-5 ml-1" />
          </Button>
        </div>
      )}
    </div>
  );
}
