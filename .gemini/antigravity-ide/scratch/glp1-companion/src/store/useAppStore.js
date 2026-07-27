import { create } from 'zustand';
import { calculateProteinTarget, calculateWaterTarget } from '../utils/glp1Calculators';

// Dados Iniciais em Português
const defaultProfile = {
  fullName: 'Alex Vance',
  gender: 'Feminino',
  birthDate: '1992-05-14',
  heightCm: 168,
  currentWeightKg: 78.5,
  targetWeightKg: 65.0,
  currentMedication: 'MOUNJARO',
  currentDoseMg: 5.0,
  injectionIntervalDays: 7,
  dailyProteinTargetG: 102, // Math.round(78.5 * 1.3)
  dailyWaterTargetMl: 2748, // Math.round(78.5 * 35)
  isPremium: false,
  trialEndsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
  mainGoals: ['Prevenção de Sarcopenia', 'Rotação de Locais'],
};

const defaultInjections = [
  {
    id: 'inj-1',
    applied_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 dias atrás
    medication: 'MOUNJARO',
    dose_mg: 5.0,
    body_site: 'ABDOMEN_LOWER_RIGHT',
    pain_level: 2,
    has_bruise: false,
    notes: 'Aplicação suave, desconforto mínimo.',
  },
  {
    id: 'inj-2',
    applied_at: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString(), // 9 dias atrás
    medication: 'MOUNJARO',
    dose_mg: 5.0,
    body_site: 'ABDOMEN_LOWER_LEFT',
    pain_level: 1,
    has_bruise: false,
    notes: 'Quadrante esquerdo em descanso',
  },
  {
    id: 'inj-3',
    applied_at: new Date(Date.now() - 16 * 24 * 60 * 60 * 1000).toISOString(), // 16 dias atrás
    medication: 'MOUNJARO',
    dose_mg: 2.5,
    body_site: 'THIGH_LEFT',
    pain_level: 3,
    has_bruise: true,
    notes: 'Pequena mancha arroxeada na coxa esquerda',
  }
];

const defaultDailyLogs = [
  {
    id: 'log-today',
    log_date: new Date().toISOString().split('T')[0],
    nausea_level: 2,
    energy_level: 4,
    bowel_status: 'NORMAL',
    protein_consumed_g: 65,
    water_consumed_ml: 1800,
    notes: 'Ingerindo água com eletrólitos.',
  }
];

export const useAppStore = create((set, get) => ({
  userProfile: defaultProfile,
  injections: defaultInjections,
  dailyLogs: defaultDailyLogs,
  isOnboarded: false,
  onboardingStep: 1,
  paywallOpen: false,
  notificationSettings: {
    enabled: typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted',
    reminderDose: true,
    reminderWater: true,
  },

  setNotificationEnabled: (enabled) => set((state) => ({
    notificationSettings: { ...state.notificationSettings, enabled }
  })),

  toggleNotificationSetting: (key) => set((state) => ({
    notificationSettings: {
      ...state.notificationSettings,
      [key]: !state.notificationSettings[key],
    }
  })),

  setOnboardingStep: (step) => set({ onboardingStep: step }),

  updateProfile: (updates) => set((state) => {
    const updatedProfile = { ...state.userProfile, ...updates };
    if (updates.currentWeightKg) {
      updatedProfile.dailyProteinTargetG = calculateProteinTarget(updates.currentWeightKg);
      updatedProfile.dailyWaterTargetMl = calculateWaterTarget(updates.currentWeightKg);
    }
    return { userProfile: updatedProfile };
  }),

  completeOnboarding: (onboardingData) => set((state) => {
    const weight = Number(onboardingData.currentWeightKg) || 75;
    const proteinTarget = calculateProteinTarget(weight);
    const waterTarget = calculateWaterTarget(weight);

    const newProfile = {
      ...state.userProfile,
      ...onboardingData,
      dailyProteinTargetG: proteinTarget,
      dailyWaterTargetMl: waterTarget,
      trialEndsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    };

    const initialInjection = onboardingData.lastInjectionDate ? [{
      id: `inj-${Date.now()}`,
      applied_at: new Date(onboardingData.lastInjectionDate).toISOString(),
      medication: onboardingData.currentMedication || 'MOUNJARO',
      dose_mg: Number(onboardingData.currentDoseMg) || 2.5,
      body_site: onboardingData.initialBodySite || 'ABDOMEN_LOWER_RIGHT',
      pain_level: 1,
      has_bruise: false,
      notes: 'Dose inicial registrada',
    }] : [];

    return {
      userProfile: newProfile,
      injections: initialInjection.length ? [...initialInjection, ...state.injections] : state.injections,
      isOnboarded: true,
    };
  }),

  addInjection: (injection) => set((state) => ({
    injections: [
      {
        id: `inj-${Date.now()}`,
        applied_at: new Date().toISOString(),
        medication: state.userProfile.currentMedication,
        dose_mg: state.userProfile.currentDoseMg,
        ...injection,
      },
      ...state.injections,
    ]
  })),

  logDailyCheckIn: (checkIn) => set((state) => {
    const today = new Date().toISOString().split('T')[0];
    const existingLogIndex = state.dailyLogs.findIndex(l => l.log_date === today);

    let updatedLogs = [...state.dailyLogs];
    if (existingLogIndex >= 0) {
      updatedLogs[existingLogIndex] = {
        ...updatedLogs[existingLogIndex],
        ...checkIn,
      };
    } else {
      updatedLogs.unshift({
        id: `log-${Date.now()}`,
        log_date: today,
        nausea_level: 1,
        energy_level: 5,
        bowel_status: 'NORMAL',
        protein_consumed_g: 0,
        water_consumed_ml: 0,
        ...checkIn,
      });
    }

    return { dailyLogs: updatedLogs };
  }),

  addNutrition: (proteinG = 0, waterMl = 0) => set((state) => {
    const today = new Date().toISOString().split('T')[0];
    const existingLogIndex = state.dailyLogs.findIndex(l => l.log_date === today);

    let updatedLogs = [...state.dailyLogs];
    if (existingLogIndex >= 0) {
      const currentLog = updatedLogs[existingLogIndex];
      updatedLogs[existingLogIndex] = {
        ...currentLog,
        protein_consumed_g: Math.max(0, (currentLog.protein_consumed_g || 0) + proteinG),
        water_consumed_ml: Math.max(0, (currentLog.water_consumed_ml || 0) + waterMl),
      };
    } else {
      updatedLogs.unshift({
        id: `log-${Date.now()}`,
        log_date: today,
        nausea_level: 1,
        energy_level: 5,
        bowel_status: 'NORMAL',
        protein_consumed_g: proteinG,
        water_consumed_ml: waterMl,
      });
    }

    return { dailyLogs: updatedLogs };
  }),

  setPaywallOpen: (isOpen) => set({ paywallOpen: isOpen }),
  setPremiumStatus: (isPremium) => set((state) => ({
    userProfile: { ...state.userProfile, isPremium }
  })),
  restartOnboarding: () => set({ isOnboarded: false, onboardingStep: 1 }),
}));
