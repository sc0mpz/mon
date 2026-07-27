import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dumbbell, Check, Lock, Utensils, X } from 'lucide-react';
import { Button } from '../ui/Button';
import { parseProteinFromText } from '../../utils/glp1Calculators';

const PRESET_PROTEINS = [
  { id: 'frango', label: '100g Frango', emoji: '🍗', grams: 31 },
  { id: 'ovos', label: '2 Ovos Cozidos', emoji: '🥚', grams: 12 },
  { id: 'whey', label: '1 Dose Whey', emoji: '🥛', grams: 24 },
  { id: 'carne', label: '100g Carne', emoji: '🥩', grams: 26 },
  { id: 'peixe', label: '1 Filé Peixe', emoji: '🐟', grams: 22 },
  { id: 'cottage', label: '100g Cottage', emoji: '🧀', grams: 12 },
];

export function SmartProteinModal({ isOpen, onClose, currentProtein, proteinTarget, isPremium, onAddProtein, onOpenPaywall }) {
  const [selectedPresets, setSelectedPresets] = useState([]);
  const [customText, setCustomText] = useState('');

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const togglePreset = (preset) => {
    if (selectedPresets.some(p => p.id === preset.id)) {
      setSelectedPresets(selectedPresets.filter(p => p.id !== preset.id));
    } else {
      setSelectedPresets([...selectedPresets, preset]);
    }
  };

  const presetGrams = selectedPresets.reduce((sum, p) => sum + p.grams, 0);
  const textGrams = customText ? parseProteinFromText(customText) : 0;
  const newGramsToAdd = presetGrams + textGrams;
  const newTotalGrams = currentProtein + newGramsToAdd;
  const newPercentage = Math.min(100, Math.round((newTotalGrams / proteinTarget) * 100));

  const handleSave = () => {
    if (!isPremium) {
      onClose();
      onOpenPaywall();
      return;
    }

    if (newGramsToAdd > 0) {
      onAddProtein(newGramsToAdd);
      setSelectedPresets([]);
      setCustomText('');
      onClose();
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end justify-center">
        {/* Backdrop Backdrop Blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm"
        />

        {/* iOS Bottom Sheet Drawer */}
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed inset-x-0 bottom-0 z-50 max-w-md mx-auto bg-slate-900 border-t border-white/10 rounded-t-3xl p-5 sm:p-6 shadow-2xl max-h-[85vh] overflow-y-auto custom-scrollbar"
        >
          {/* Top Center Drag Handle Bar */}
          <div className="w-12 h-1.5 bg-slate-700 rounded-full mx-auto mb-4 flex-shrink-0" />

          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-white tracking-tight">Somador Inteligente de Proteína</h3>
              <p className="text-xs text-slate-400">Registre alimentos em 1-toque ou digite em texto livre</p>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-slate-400 hover:text-white bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-4">
            {/* Banner de Recurso Premium */}
            {!isPremium && (
              <div className="bg-amber-500/10 border border-amber-500/30 p-3 rounded-2xl flex items-center gap-2.5 text-amber-300 text-xs font-medium">
                <Lock className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>
                  O Somador Inteligente e Dicas Anti-Sarcopenia são exclusivos do Plano Premium.
                </span>
              </div>
            )}

            {/* 1. Quick-Add Presets (2 Columns Grid) */}
            <div className="space-y-2">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                Alimentos Prontos (1-Toque)
              </span>
              <div className="grid grid-cols-2 gap-2">
                {PRESET_PROTEINS.map((item) => {
                  const isSelected = selectedPresets.some(p => p.id === item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => togglePreset(item)}
                      className={`p-2.5 rounded-2xl border text-xs font-semibold flex items-center justify-between transition-all ${
                        isSelected
                          ? 'bg-emerald-500/20 border-emerald-400 text-white ring-1 ring-emerald-400/80 shadow-md'
                          : 'bg-slate-950/60 border-white/10 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 min-w-0 pr-1">
                        <span className="text-sm flex-shrink-0">{item.emoji}</span>
                        <span className="truncate text-xs">{item.label}</span>
                      </div>
                      <span className="text-emerald-400 font-bold text-[11px] flex-shrink-0">+{item.grams}g</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Custom Text Input */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                Digite sua Refeição em Texto Livre
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Ex: 100g de frango e 2 ovos mexidos..."
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  className="w-full bg-slate-950/60 border border-white/10 rounded-2xl py-3 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <Utensils className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              </div>
            </div>

            {/* 3. Live Progress Preview */}
            <div className="bg-slate-950/60 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                  <Dumbbell className="w-4 h-4 text-emerald-400" /> Prévia do Progresso
                </span>
                <span className="font-bold text-white">
                  {currentProtein}g <span className="text-emerald-400">➔ +{newGramsToAdd}g</span> ({newTotalGrams}g / {proteinTarget}g)
                </span>
              </div>

              <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden border border-slate-700">
                <div
                  className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full transition-all duration-300 shadow-md shadow-emerald-500/50"
                  style={{ width: `${newPercentage}%` }}
                />
              </div>
            </div>

            {/* CTA Button */}
            <Button
              variant="primary"
              fullWidth
              size="lg"
              icon={isPremium ? Check : Lock}
              onClick={handleSave}
              disabled={newGramsToAdd === 0 && isPremium}
            >
              {isPremium
                ? `Salvar +${newGramsToAdd}g no Progresso Diário`
                : 'Desbloquear Somador de Proteína (PRO)'}
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
