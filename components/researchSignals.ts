import { SignalSpec } from './SignalScene';

// ─── Ilustrações da Pesquisa (mesma ideia das cenas anteriores, no desenho novo) ─
// Rótulos alternam acima e abaixo da faixa do sinal para não se encostarem.

const bump = (u: number, a: number, b: number) => (u <= a || u >= b ? 0 : Math.sin(Math.PI * (u - a) / (b - a)));

export const RESEARCH_SIGNALS: Record<string, SignalSpec> = {
  // Tensão de saída do Buck: falha → detecção → agentes LLM especificam a receita → troca sem salto → recupera
  'research:ufabc': {
    title: ['TENSÃO DE SAÍDA · BUCK', 'OUTPUT VOLTAGE · BUCK'],
    signal: u => {
      let v = Math.sin(u * 140) * 0.03;
      if (u > 0.3 && u <= 0.5) v -= 0.72 * (1 - Math.exp(-(u - 0.3) * 30)) - Math.sin(u * 90) * 0.08;
      if (u > 0.5) v -= 0.72 * Math.exp(-(u - 0.5) * 22) * Math.cos((u - 0.5) * 55);
      return v;
    },
    band: [0.3, 0.5],
    events: [
      { u: 0.3,  name: ['FALHA', 'FAULT'], sub: ['queda na saída', 'output sag'], neg: true },
      { u: 0.4,  name: ['DETECÇÃO', 'DETECTION'], short: ['DETECTA', 'DETECT'], sub: ['UKF · CUSUM', 'UKF · CUSUM'], below: true },
      { u: 0.5,  name: ['AGENTES LLM', 'LLM AGENTS'], short: ['LLM', 'LLM'], sub: ['receita + gate', 'recipe + safety gate'] },
      { u: 0.84, name: ['RECUPERA', 'RECOVERS'], short: ['OK', 'OK'], sub: ['troca sem salto', 'bumpless swap'], ring: true, below: true },
    ],
    aria: [
      'Tensão de saída do conversor Buck: a falha derruba a tensão, a detecção (filtro de Kalman unscented e CUSUM) aciona os agentes LLM, que especificam uma receita aprovada por um gate de segurança, e a troca sem salto recupera a referência.',
      'Buck converter output voltage: the fault pulls the voltage down, detection (unscented Kalman filter and CUSUM) triggers the LLM agents, which specify a recipe approved by a safety gate, and a bumpless swap brings it back to the reference.',
    ],
  },

  // Corrente do inversor seguindo a referência; variação paramétrica; RLS reidentifica
  'research:ufpa': {
    title: ['CORRENTE DE REDE · FCS-MPC', 'GRID CURRENT · FCS-MPC'],
    ref: u => 0.78 * Math.sin(u * Math.PI * 9),
    signal: u => {
      const e = 0.36 * bump(u, 0.45, 0.64);
      return (0.78 - e) * Math.sin(u * Math.PI * 9 - e * 0.9);
    },
    band: [0.45, 0.64],
    events: [
      { u: 0.45, name: ['PARÂMETROS MUDAM', 'PARAMETERS DRIFT'], short: ['DERIVA', 'DRIFT'], sub: ['L e R da rede', 'grid L and R'], neg: true },
      { u: 0.64, name: ['ARX VIA RLS', 'ARX VIA RLS'], short: ['RLS', 'RLS'], sub: ['reidentifica online', 're-identified online'], below: true },
      { u: 0.88, name: ['SEGUE A REF', 'TRACKS REF'], short: ['OK', 'OK'], sub: ['P-Q robusto', 'robust P-Q'], ring: true },
    ],
    aria: [
      'Corrente de rede do inversor com FCS-MPC: a medida segue a referência até os parâmetros da rede mudarem; o modelo ARX é reidentificado online por RLS e a corrente volta a seguir a referência.',
      'Inverter grid current with FCS-MPC: the measurement tracks the reference until the grid parameters drift; the ARX model is re-identified online by RLS and the current tracks the reference again.',
    ],
  },
};
