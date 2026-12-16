// Funções e constantes compartilhadas por Credentials.tsx e BadgeGrid.tsx.
// Ficam fora dos componentes para não criar import circular e manter o Fast Refresh.

export const MONO = "'Space Grotesk', -apple-system, sans-serif";  // labels in sans (warm editorial style)

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export const asset = (p: string) => (p.startsWith('http') ? p : `${BASE}${p}`);

// Nome do site de verificação a partir do link (Credly para a AWS, Databricks Academy, Anthropic, Google Skills)
export const verifierName = (url: string) => {
  const host = new URL(url).hostname;
  if (host.includes('credly')) return 'Credly';
  if (host.includes('databricks')) return 'Databricks';
  if (host.includes('claude') || host.includes('anthropic')) return 'Anthropic';
  if (host.includes('skills.google')) return 'Google Skills';
  return host.replace(/^www\./, '');
};
