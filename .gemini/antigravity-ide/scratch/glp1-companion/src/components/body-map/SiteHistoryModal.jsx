import React, { useState } from 'react';
import { AlertCircle } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';

export function SiteHistoryModal({ isOpen, onClose, selectedSite, onSaveInjection }) {
  const [painLevel, setPainLevel] = useState(1);
  const [hasBruise, setHasBruise] = useState(false);
  const [notes, setNotes] = useState('');

  if (!selectedSite) return null;

  const handleSave = () => {
    onSaveInjection({
      body_site: selectedSite.id,
      pain_level: painLevel,
      has_bruise: hasBruise,
      notes,
      applied_at: new Date().toISOString(),
    });
    onClose();
  };

  const isLocked = selectedSite.status === 'RED';

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Protocolo do Local: ${selectedSite.name}`}>
      <div className="space-y-4">
        {/* Banner de Status */}
        <div className={`p-4 rounded-2xl border-none flex items-center justify-between shadow-sm ${
          selectedSite.status === 'RED'
            ? 'bg-[#FFE5D9] text-[#7C2D12]'
            : selectedSite.status === 'YELLOW'
            ? 'bg-[#FDF0A6] text-slate-900'
            : 'bg-[#E2F1D8] text-[#2D5B1E]'
        }`}>
          <div>
            <p className="text-[10px] uppercase tracking-wider font-extrabold opacity-75">Status do Local</p>
            <h4 className="text-base font-extrabold">{selectedSite.statusLabel}</h4>
          </div>
          <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-white/80 shadow-sm">
            {selectedSite.daysElapsed === 999 ? 'Nunca Usado' : `há ${selectedSite.daysElapsed} dias`}
          </span>
        </div>

        {isLocked && (
          <div className="bg-[#FFE5D9] p-3.5 rounded-2xl flex items-start gap-2 text-[#7C2D12] shadow-sm">
            <AlertCircle className="w-4 h-4 text-[#7C2D12] mt-0.5 flex-shrink-0" />
            <p className="text-xs font-semibold leading-snug">
              Este local foi utilizado há menos de 7 dias. Para prevenir lipohipertrofia e tecido cicatricial, escolha um local VERDE.
            </p>
          </div>
        )}

        {/* Formulário de Registro */}
        <div className="space-y-3 pt-1">
          <div>
            <label className="text-xs font-extrabold text-slate-400 uppercase tracking-wider block mb-1.5">Nível de Dor (1 = Sem dor, 5 = Severa)</label>
            <div className="grid grid-cols-5 gap-1.5">
              {[1, 2, 3, 4, 5].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setPainLevel(lvl)}
                  className={`py-2.5 rounded-full text-sm font-extrabold transition-all ${
                    painLevel === lvl
                      ? 'bg-[#E2F1D8] text-[#2D5B1E] shadow-sm'
                      : 'bg-[#F6F7F2] text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between bg-[#F6F7F2] p-3.5 rounded-2xl border-none">
            <div>
              <h5 className="text-xs font-extrabold text-slate-900">Presença de Hematoma / Mancha?</h5>
              <p className="text-[11px] font-medium text-slate-500">Marcar se houver roxo ou hematoma local</p>
            </div>
            <button
              type="button"
              onClick={() => setHasBruise(!hasBruise)}
              className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
                hasBruise ? 'bg-rose-500' : 'bg-slate-300'
              }`}
            >
              <span className={`w-5 h-5 rounded-full bg-white transition-transform inline-block ${
                hasBruise ? 'translate-x-5' : 'translate-x-0'
              }`} />
            </button>
          </div>

          <div>
            <label className="text-xs font-extrabold text-slate-400 uppercase tracking-wider block mb-1.5">Notas da Aplicação</label>
            <textarea
              rows="2"
              placeholder="Ex: Aplicação a 45 graus, área limpa com álcool..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-[#F6F7F2] border-none rounded-2xl p-3.5 text-slate-900 text-xs font-medium placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FDF0A6]"
            />
          </div>
        </div>

        <Button variant={isLocked ? "secondary" : "primary"} fullWidth size="lg" onClick={handleSave}>
          Confirmar e Registrar Injeção
        </Button>
      </div>
    </Modal>
  );
}
