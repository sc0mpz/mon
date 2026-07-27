import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AuthModal } from './components/auth/AuthModal';
import { OnboardingWelcomePage } from './components/onboarding/OnboardingWelcomePage';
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
      <div className="min-h-screen bg-[#090D16] flex items-center justify-center text-emerald-400 font-bold text-sm">
        <div className="animate-pulse flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-slate-950 font-black">
            G
          </div>
          <span>Carregando GLP-1 Companion PWA...</span>
        </div>
      </div>
    );
  }

  // 1. Force Auth Modal if user clicked Login explicitly
  if (showAuthModal && !user) {
    return <AuthModal onClose={() => setShowAuthModal(false)} />;
  }

  // 2. If NOT authenticated & NOT started wizard: Show High-Converting Onboarding Welcome Page
  if (!user && !isOnboarded) {
    if (!showWizard) {
      return (
        <OnboardingWelcomePage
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
      <div className="min-h-screen bg-[#090D16] text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950">
        <AppContent />
      </div>
    </AuthProvider>
  );
}
