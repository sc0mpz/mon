import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AuthModal } from './components/auth/AuthModal';
import { LandingQuizPage } from './components/landing/LandingQuizPage';
import { OnboardingFlow } from './components/onboarding/OnboardingFlow';
import { MobileDashboard } from './components/dashboard/MobileDashboard';
import { useAppStore } from './store/useAppStore';

function AppContent() {
  const { user, loading } = useAuth();
  const { isOnboarded } = useAppStore();
  const [showWizard, setShowWizard] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F6F7F2] flex items-center justify-center text-[#2D5B1E] font-bold text-sm">
        <div className="animate-pulse flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[#E2F1D8] text-[#2D5B1E] flex items-center justify-center font-black shadow-sm text-lg">
            G
          </div>
          <span className="font-extrabold text-slate-900">Carregando GLP-1 Companion PWA...</span>
        </div>
      </div>
    );
  }

  // 1. Force Auth Modal if user clicked Login explicitly
  if (showAuthModal && !user) {
    return <AuthModal onClose={() => setShowAuthModal(false)} />;
  }

  // 2. If NOT authenticated & NOT started wizard: Show High-Converting Landing Page with Interactive Quiz
  if (!user && !isOnboarded) {
    if (!showWizard) {
      return (
        <LandingQuizPage
          onStartWizard={() => setShowWizard(true)}
          onLoginClick={() => setShowAuthModal(true)}
        />
      );
    }
    return <OnboardingFlow />;
  }

  // 3. If authenticated BUT incomplete onboarding
  if (user && !isOnboarded) {
    return <OnboardingFlow />;
  }

  // 4. If AUTHENTICATED & Onboarded: Show Main Mobile Dashboard
  return <MobileDashboard />;
}

export default function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-[#F4F5F0] text-slate-900 font-sans selection:bg-[#FDF0A6] selection:text-slate-900">
        <div className="max-w-[414px] mx-auto min-h-screen bg-[#F4F5F0] shadow-2xl relative pb-28 border-x border-slate-200/50">
          <AppContent />
        </div>
      </div>
    </AuthProvider>
  );
}

