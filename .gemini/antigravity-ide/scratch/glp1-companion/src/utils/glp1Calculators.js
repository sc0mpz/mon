/**
 * Calcula a meta diária de proteína anti-sarcopenia em gramas.
 * Fórmula: Math.round(peso_kg * 1.3)
 */
export function calculateProteinTarget(weightKg) {
  if (!weightKg || weightKg <= 0) return 90;
  return Math.round(weightKg * 1.3);
}

/**
 * Calcula a meta diária recomendada de ingestão de água em ml.
 * Fórmula: Math.round(peso_kg * 35)
 */
export function calculateWaterTarget(weightKg) {
  if (!weightKg || weightKg <= 0) return 2500;
  return Math.round(weightKg * 35);
}

/**
 * Estima o nível de medicamento ativo com base no decaimento de meia-vida.
 * C(t) = C0 * (0.5)^(t / t_half)
 * t_half padrão é ~5 dias para Tirzepatida (Mounjaro) / Semaglutida (Ozempic/Wegovy).
 */
export function calculateActiveConcentration(c0, tDays, tHalfLife = 5) {
  if (!c0 || tDays < 0) return 0;
  return c0 * Math.pow(0.5, tDays / tHalfLife);
}

/**
 * Gera pontos de dados para o gráfico de meia-vida de 7 dias.
 */
export function generateHalfLifeCurve(c0 = 5.0, daysCount = 7, tHalfLife = 5) {
  const points = [];
  for (let d = 0; d <= daysCount; d += 0.5) {
    const concentration = calculateActiveConcentration(c0, d, tHalfLife);
    const percentage = Math.round((concentration / c0) * 100);
    let phase = 'Pico de Efeito';
    if (d >= 4 && d < 6) phase = 'Janela de Retorno da Fome';
    else if (d >= 6) phase = 'Janela da Próxima Dose';
    else if (d > 1 && d < 4) phase = 'Eliminação Contínua';

    points.push({
      day: d,
      dayLabel: `Dia ${d}`,
      concentration: Number(concentration.toFixed(2)),
      percentage,
      phase,
    });
  }
  return points;
}

/**
 * Calcula a string de exibição do dia do ciclo, ex: "D+2 Pós-Injeção"
 */
export function calculateCycleDay(lastInjectionDate) {
  if (!lastInjectionDate) return 'D+0 Pós-Injeção';
  const now = new Date();
  const injected = new Date(lastInjectionDate);
  const diffTime = Math.abs(now - injected);
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  return `D+${diffDays} Pós-Injeção`;
}

/**
 * Utilitário para estimar gramas de proteína a partir de texto natural.
 * Exemplo: "100g de frango e 2 ovos" -> ~43g proteína
 */
export function parseProteinFromText(text = '') {
  if (!text) return 0;
  const lower = text.toLowerCase();
  let totalProtein = 0;

  // Tabela de correspondências por palavra-chave
  const database = [
    { keywords: ['frango', 'peito de frango', 'chicken'], baseGrams: 31 },
    { keywords: ['ovo', 'ovos', 'egg', 'eggs'], baseGrams: 12 },
    { keywords: ['whey', 'proteina em po', 'shake proteico'], baseGrams: 24 },
    { keywords: ['carne', 'carne vermelha', 'bife', 'patinho'], baseGrams: 26 },
    { keywords: ['peixe', 'salmao', 'tilapia', 'atum', 'fish'], baseGrams: 22 },
    { keywords: ['cottage', 'queijo', 'iogurte', 'yogurt'], baseGrams: 12 },
  ];

  database.forEach(({ keywords, baseGrams }) => {
    if (keywords.some(k => lower.includes(k))) {
      totalProtein += baseGrams;
    }
  });

  // Tentar encontrar número direto se o usuário digitou ex: "35g"
  const directGramMatch = lower.match(/(\d+)\s*g\b/);
  if (directGramMatch && directGramMatch[1] && totalProtein === 0) {
    totalProtein = parseInt(directGramMatch[1], 10);
  }

  return totalProtein || 15; // Fallback inteligente
}
