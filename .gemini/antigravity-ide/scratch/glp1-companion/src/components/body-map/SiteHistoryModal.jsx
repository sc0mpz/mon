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
        <div className={`p-3.5 rounded-xl border flex items-center justify-between ${
          selectedSite.status === 'RED'
            ? 'bg-rose-950/40 border-rose-500/30 text-rose-200'
            : selectedSite.status === 'YELLOW'
            ? 'bg-amber-950/40 border-amber-500/30 text-amber-200'
            : 'bg-emerald-950/40 border-emerald-500/30 text-emerald-200'
        }`}>
          <div>
            <p className="text-xs uppercase tracking-wider font-semibold opacity-80">Status do Local</p>
            <h4 className="text-base font-bold">{selectedSite.statusLabel}</h4>
          </div>
          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-900 border border-current">
            {selectedSite.daysElapsed === 999 ? 'Nunca Usado' : `há ${selectedSite.daysElapsed} dias`}
          </span>
        </div>

        {isLocked && (
          <div className="bg-rose-500/10 border border-rose-500/20 p-3 rounded-xl flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-rose-300 leading-snug">
              Este local foi utilizado há menos de 7 dias. Para prevenir lipohipertrofia e tecido cicatricial, escolha um local VERDE.
            </p>
          </div>
        )}

        {/* Formulário de Registro */}
        <div className="space-y-3 pt-2">
          <div>
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-1">Nível de Dor (1 = Sem dor, 5 = Severa)</label>
            <div className="grid grid-cols-5 gap-1.5">
              {[1, 2, 3, 4, 5].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setPainLevel(lvl)}
                  className={`py-2 rounded-xl text-sm font-bold border transition-all ${
                    painLevel === lvl
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                      : 'bg-slate-850 text-slate-300 border-slate-800'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between bg-slate-850 p-3 rounded-xl border border-slate-800">
            <div>
              <h5 className="text-xs font-semibold text-white">Presença de Hematoma / Mancha?</h5>
              <p className="text-[11px] text-slate-400">Marcar se houver roxo ou hematoma local</p>
            </div>
            <button
              type="button"
              onClick={() => setHasBruise(!hasBruise)}
              className={`w-12 h-6 rounded-full transition-colors relative ${
                hasBruise ? 'bg-rose-500' : 'bg-slate-700'
              }`}
            >
              <span className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-all ${
                hasBruise ? 'right-0.5' : 'left-0.5'
              }`} />
            </button>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-1">Notas da Aplicação</label>
            <textarea
              rows="2"
              placeholder="Ex: Aplicação a 45 graus, área limpa com álcool..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-slate-850 border border-slate-800 rounded-xl p-3 text-white text-xs placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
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
