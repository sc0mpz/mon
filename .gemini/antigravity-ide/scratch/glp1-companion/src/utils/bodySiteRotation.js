export const ALL_BODY_SITES = [
  { id: 'ABDOMEN_UPPER_LEFT', name: 'Abdômen Superior Esquerdo', region: 'Abdômen' },
  { id: 'ABDOMEN_UPPER_RIGHT', name: 'Abdômen Superior Direito', region: 'Abdômen' },
  { id: 'ABDOMEN_LOWER_LEFT', name: 'Abdômen Inferior Esquerdo', region: 'Abdômen' },
  { id: 'ABDOMEN_LOWER_RIGHT', name: 'Abdômen Inferior Direito', region: 'Abdômen' },
  { id: 'THIGH_LEFT', name: 'Coxa Esquerda', region: 'Coxas' },
  { id: 'THIGH_RIGHT', name: 'Coxa Direita', region: 'Coxas' },
  { id: 'ARM_LEFT', name: 'Braço Esquerdo', region: 'Braços' },
  { id: 'ARM_RIGHT', name: 'Braço Direito', region: 'Braços' },
];

/**
 * Calculador de status de rotação dos locais de aplicação.
 * Regras:
 * - Aplicação < 7 dias: VERMELHO (Bloqueado / Não Injetar)
 * - Aplicação entre 7 e 14 dias: AMARELO (Em Descanso)
 * - Aplicação > 21 dias (ou nunca): VERDE (Ideal / Pronto)
 * Local Recomendado (ALVO): Seleciona o local VERDE com o maior tempo decorrido desde a última aplicação.
 */
export function calculateSiteStatuses(injectionsHistory = []) {
  const now = new Date();

  // Mapear data da última aplicação por local
  const lastAppliedMap = {};
  injectionsHistory.forEach(injection => {
    const siteId = injection.body_site;
    const appliedDate = new Date(injection.applied_at);
    if (!lastAppliedMap[siteId] || appliedDate > new Date(lastAppliedMap[siteId])) {
      lastAppliedMap[siteId] = injection.applied_at;
    }
  });

  const siteResults = ALL_BODY_SITES.map(site => {
    const lastApplied = lastAppliedMap[site.id];
    let daysElapsed = 999; // Nunca aplicado
    if (lastApplied) {
      const diffMs = now - new Date(lastApplied);
      daysElapsed = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    }

    let status = 'GREEN';
    let statusLabel = 'Ideal';
    let colorHex = '#10b981'; // Esmeralda / Verde

    if (daysElapsed < 7) {
      status = 'RED';
      statusLabel = 'Bloqueado (Não Injetar)';
      colorHex = '#f43f5e'; // Rosa / Vermelho
    } else if (daysElapsed >= 7 && daysElapsed <= 14) {
      status = 'YELLOW';
      statusLabel = 'Em Descanso';
      colorHex = '#f59e0b'; // Âmbar / Amarelo
    } else {
      status = 'GREEN';
      statusLabel = daysElapsed >= 21 || daysElapsed === 999 ? 'Ideal' : 'Pronto';
      colorHex = '#10b981'; // Esmeralda
    }

    return {
      ...site,
      lastApplied,
      daysElapsed,
      status,
      statusLabel,
      colorHex,
    };
  });

  // Filtrar locais verdes para escolher o recomendado com maior tempo decorrido
  const greenSites = siteResults.filter(s => s.status === 'GREEN');
  let recommendedSiteId = null;

  if (greenSites.length > 0) {
    greenSites.sort((a, b) => b.daysElapsed - a.daysElapsed);
    recommendedSiteId = greenSites[0].id;
  } else {
    const sorted = [...siteResults].sort((a, b) => b.daysElapsed - a.daysElapsed);
    recommendedSiteId = sorted[0]?.id || 'ABDOMEN_LOWER_RIGHT';
  }

  return {
    sites: siteResults.map(site => ({
      ...site,
      isRecommended: site.id === recommendedSiteId,
    })),
    recommendedSite: siteResults.find(s => s.id === recommendedSiteId) || siteResults[0],
  };
}
