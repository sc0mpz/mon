import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AuthModal } from './components/auth/AuthModal';
import { OnboardingFlow } from './components/onboarding/OnboardingFlow';
import { MobileDashboard } from './components/dashboard/MobileDashboard';
import { useAppStore } from './store/useAppStore';

function AppContent() {
  const { user, loading } = useAuth();
  const { isOnboarded } = useAppStore();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#090D16] flex items-center justify-center text-emerald-400 font-bold text-sm">
        <div className="animate-pulse flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-slate-950 font-black">
            G
          </div>
          <span>Carregando GLP-1 Companion...</span>
        </div>
      </div>
    );
  }

  // 1. If NOT authenticated: Show Login / Register Modal
  if (!user) {
    return <AuthModal />;
  }

  // 2. If NEW user (Profile incomplete / Onboarding pending): Show Onboarding Flow
  if (!isOnboarded) {
    return <OnboardingFlow />;
  }

  // 3. If AUTHENTICATED & Onboarded: Show Main Mobile Dashboard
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
