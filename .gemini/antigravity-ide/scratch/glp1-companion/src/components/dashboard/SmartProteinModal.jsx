import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dumbbell, Check, Lock, Utensils, X } from 'lucide-react';
import { Button } from '../ui/Button';
import { parseProteinFromText } from '../../utils/glp1Calculators';

const PRESET_PROTEINS = [
  { id: 'frango', label: '100g Peito de Frango', grams: 31 },
  { id: 'ovos', label: '2 Ovos Cozidos', grams: 12 },
  { id: 'whey', label: '1 Dose Whey Protein', grams: 24 },
  { id: 'carne', label: '100g Carne Magra', grams: 26 },
  { id: 'peixe', label: '1 Filé de Peixe', grams: 22 },
  { id: 'cottage', label: '100g Queijo Cottage', grams: 12 },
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
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed inset-x-0 bottom-0 z-50 max-w-md mx-auto bg-white rounded-t-[32px] p-6 shadow-2xl border-none max-h-[85vh] overflow-y-auto custom-scrollbar"
        >
          {/* Top Center Drag Handle Bar */}
          <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-4 flex-shrink-0" />

          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-extrabold text-slate-900 tracking-tight">Somador Inteligente de Proteína</h3>
              <p className="text-xs font-semibold text-slate-400">Registre refeições em 1-toque ou em texto livre</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full text-slate-400 hover:text-slate-700 bg-slate-100 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-4">
            {/* Banner de Recurso Premium */}
            {!isPremium && (
              <div className="bg-[#E2F1D8] p-3.5 rounded-2xl flex items-center gap-2.5 text-[#2D5B1E] text-xs font-bold shadow-sm">
                <Lock className="w-4 h-4 text-[#2D5B1E] flex-shrink-0" />
                <span>
                  O Somador Inteligente e Dicas Nutricionais são exclusivos do Plano PRO.
                </span>
              </div>
            )}

            {/* 1. Quick-Add Presets (2 Columns Grid) */}
            <div className="space-y-2">
              <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider block">
                Alimentos Frequentes
              </span>
              <div className="grid grid-cols-2 gap-2">
                {PRESET_PROTEINS.map((item) => {
                  const isSelected = selectedPresets.some(p => p.id === item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => togglePreset(item)}
                      className={`p-3 rounded-full text-xs font-bold flex items-center justify-between transition-all ${
                        isSelected
                          ? 'bg-[#E2F1D8] text-[#2D5B1E] font-extrabold shadow-sm'
                          : 'bg-[#F6F7F2] text-slate-700 hover:bg-slate-100 font-semibold'
                      }`}
                    >
                      <span className="truncate text-xs px-1">{item.label}</span>
                      <span className="text-[#2D5B1E] font-extrabold text-[11px] flex-shrink-0">+{item.grams}g</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Custom Text Input */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider block">
                Texto Livre
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Ex: 100g de frango e 2 ovos mexidos..."
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  className="w-full bg-[#F6F7F2] border-none rounded-full py-3 pl-10 pr-4 text-xs font-semibold text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FDF0A6]"
                />
                <Utensils className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              </div>
            </div>

            {/* 3. Live Progress Preview */}
            <div className="bg-[#F6F7F2] p-4 rounded-2xl space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                  <Dumbbell className="w-4 h-4 text-[#2D5B1E]" /> Prévia do Progresso
                </span>
                <span className="font-extrabold text-slate-900">
                  {currentProtein}g <span className="text-[#2D5B1E]">➔ +{newGramsToAdd}g</span> ({newTotalGrams}g / {proteinTarget}g)
                </span>
              </div>

              <div className="w-full bg-slate-200/80 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-[#2D5B1E] h-full rounded-full transition-all duration-300"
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
                ? `Salvar +${newGramsToAdd}g no Registro`
                : 'Desbloquear Somador de Proteína (PRO)'}
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
