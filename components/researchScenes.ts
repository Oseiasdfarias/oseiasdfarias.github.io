import { Kit, Pt, clamp, mix, seg } from './kitParts';
import { ending, Scene } from './projectScenes';

// ─── Cenas da Pesquisa e do Roadmap com as peças do kit ─────────────────────────
// Pesquisa: um sinal medido é traçado da esquerda para a direita; o trecho com falha é
// hachurado em laranja e o traço espera enquanto o modelo trabalha.

type Txt = [string, string];
type Ev = { u: number; kind: 'fault' | 'mark' | 'ok'; name: Txt; short?: Txt; sub: Txt; below?: boolean };
type Signal = {
  title: Txt; aria: [string, string];
  signal: (u: number) => number; ref?: (u: number) => number;     // valores em -1..1
  fault: [number, number];
  model: { u: number; name: Txt; short: Txt; sub: Txt; below?: boolean; gate?: boolean };
  events: Ev[];
};

const signalScene = (s: Signal): Scene => ({
  period: 10.5, still: 9, aria: s.aria,
  draw(k, { W, t, small, pt }) {
    const { P } = k, L = pt ? 0 : 1, X0 = 18, X1 = W - 18, top = 62, bot = 150, mid = 106, amp = 38, M = s.model;
    const X = (u: number) => mix(X0, X1, u), Y = (v: number) => mid - v * amp;
    const { a, live } = ending(t, this.period), T1 = .3 + M.u * 6, T2 = T1 + 1.5, T3 = T2 + (1 - M.u) * 6;
    const head = t < T1 ? clamp((t - .3) / (T1 - .3)) * M.u : t < T2 ? M.u : mix(M.u, 1, clamp((t - T2) / (T3 - T2)));
    const on = (u: number) => head >= u && t > .3 && live;

    k.text(s.title[L], X0, 15);
    // trecho com falha
    const [f0, f1] = s.fault, fx = X(f0), fw = X(Math.min(head, f1)) - fx;
    if (fw > 0) k.fade(a, () => { k.hatch(fx, top, fw, bot - top, 8, 1, 1, P.err); });
    // referência em traço de eixo e, por cima, o que foi medido
    const n = Math.round((X1 - X0) / 2), curve = (f: (u: number) => number, to: number) => Array.from({ length: Math.max(2, Math.round(n * to) + 1) }, (_, i): Pt => [X(i / n), Y(f(i / n))]);
    k.rail(...curve(s.ref ?? (() => 0), 1));
    if (head > .003) k.fade(a, () => { const c = curve(s.signal, head); k.line(c, 5, P.bg); k.line(c, 2, P.ink); });

    // o modelo que corrige: com `gate`, a receita passa por uma chapa antes de voltar ao sinal
    const S = small ? 26 : 32, mx = X(M.u), my = M.below ? 184 : 35, busy = t > T1 && t < T2;
    if (M.gate) k.plate(mx, top - 2, bot + 2, small ? 10 : 12, [Y(s.signal(M.u))], on(M.u), 11);
    k.rail(M.below ? [mx, Y(s.signal(M.u)) + 9] : [mx, my + S / 2 + 1], M.below ? [mx, my - S / 2 - 1] : [mx, top - 3]);
    k.model(mx, my, S, on(M.u), busy ? t - T1 : null);
    k.label((small ? M.short : M.name)[L], small ? null : M.sub[L], mx + S / 2 + 7, small ? my + 4 : my - 3);

    s.events.forEach(e => {
      const x = X(e.u), y = Y(s.signal(e.u)), lit = on(e.u), ly = e.below ? 176 : 32;
      k.line(e.below ? [[x, y + 8], [x, ly - 11]] : [[x, ly + (small ? 5 : 18)], [x, y - 8]], 1, P.idle);
      const c = lit ? (e.kind === 'fault' ? P.err : P.ink) : P.idle;
      if (lit && e.kind !== 'mark') k.fade(a, () => k.packet(x, y, e.kind === 'ok' ? 'ok' : 'error', .62));
      else { k.rect(x - 6, y - 6, 12, 12, P.bg); lit ? k.rect(x - 4.5, y - 4.5, 9, 9, c) : k.frame(x - 4.5, y - 4.5, 9, 9, 1.75, c); }
      const right = x > W - 70, tx = right ? W - 18 : x;
      k.label((small && e.short ? e.short : e.name)[L], small ? null : e.sub[L], tx, ly, right ? 'right' : 'center', lit && e.kind === 'fault' ? P.err : P.ink);
    });
    if (head > .003 && head < 1 && live) { const x = X(head), y = Y(s.signal(head)); k.rect(x - 5, y - 5, 10, 10, P.bg); k.rect(x - 3.5, y - 3.5, 7, 7, P.ink); }
  },
});

const bump = (u: number, a: number, b: number) => (u <= a || u >= b ? 0 : Math.sin(Math.PI * (u - a) / (b - a)));

// Tensão de saída do Buck: falha → detecção → agentes especificam a receita → troca sem salto
const buck = signalScene({
  title: ['TENSÃO DE SAÍDA · BUCK', 'OUTPUT VOLTAGE · BUCK'],
  aria: [
    'Tensão de saída do conversor Buck: a falha derruba a tensão, a detecção (filtro de Kalman unscented e CUSUM) aciona os agentes LLM, que especificam uma receita aprovada por um gate de segurança, e a troca sem salto recupera a referência.',
    'Buck converter output voltage: the fault pulls the voltage down, detection (unscented Kalman filter and CUSUM) triggers the LLM agents, which specify a recipe approved by a safety gate, and a bumpless swap brings it back to the reference.',
  ],
  signal: u => {
    let v = Math.sin(u * 140) * 0.03;
    if (u > 0.3 && u <= 0.5) v -= 0.72 * (1 - Math.exp(-(u - 0.3) * 30)) - Math.sin(u * 90) * 0.08;
    if (u > 0.5) v -= 0.72 * Math.exp(-(u - 0.5) * 22) * Math.cos((u - 0.5) * 55);
    return v;
  },
  fault: [.3, .5],
  model: { u: .5, name: ['AGENTES LLM', 'LLM AGENTS'], short: ['LLM', 'LLM'], sub: ['receita + gate', 'recipe + safety gate'], gate: true },
  events: [
    { u: .3, kind: 'fault', name: ['FALHA', 'FAULT'], sub: ['queda na saída', 'output sag'] },
    { u: .4, kind: 'mark', name: ['DETECÇÃO', 'DETECTION'], short: ['DETECTA', 'DETECT'], sub: ['UKF · CUSUM', 'UKF · CUSUM'], below: true },
    { u: .84, kind: 'ok', name: ['RECUPERA', 'RECOVERS'], sub: ['troca sem salto', 'bumpless swap'], below: true },
  ],
});

// Corrente do inversor seguindo a referência; os parâmetros mudam; o RLS reidentifica
const inverter = signalScene({
  title: ['CORRENTE DE REDE · FCS-MPC', 'GRID CURRENT · FCS-MPC'],
  aria: [
    'Corrente de rede do inversor com FCS-MPC: a medida segue a referência até os parâmetros da rede mudarem; o modelo ARX é reidentificado online por RLS e a corrente volta a seguir a referência.',
    'Inverter grid current with FCS-MPC: the measurement tracks the reference until the grid parameters drift; the ARX model is re-identified online by RLS and the current tracks the reference again.',
  ],
  ref: u => .78 * Math.sin(u * Math.PI * 9),
  signal: u => { const e = .36 * bump(u, .45, .64); return (.78 - e) * Math.sin(u * Math.PI * 9 - e * .9); },
  fault: [.45, .64],
  model: { u: .64, name: ['ARX VIA RLS', 'ARX VIA RLS'], short: ['RLS', 'RLS'], sub: ['reidentifica online', 're-identified online'], below: true },
  events: [
    { u: .45, kind: 'fault', name: ['PARÂMETROS MUDAM', 'PARAMETERS DRIFT'], short: ['DERIVA', 'DRIFT'], sub: ['L e R da rede', 'grid L and R'] },
    { u: .88, kind: 'ok', name: ['SEGUE A REF', 'TRACKS REF'], short: ['SEGUE', 'TRACKS'], sub: ['P-Q robusto', 'robust P-Q'] },
  ],
});

// Roadmap: quatro níveis de estudo se preenchem, cada um liga a uma fase da carreira, até o agente no ar
const LEVELS: Txt[] = [['BASE', 'BASE'], ['CONCEITOS', 'CONCEPTS'], ['CONSTRUÇÃO', 'BUILD'], ['PRODUÇÃO', 'PRODUCTION']];
const PHASE_OF = [0, 1, 1, 2];
const roadmap: Scene = {
  period: 10.5, still: 9,
  aria: [
    'Roadmap AI Engineer: quatro níveis de estudo (base, conceitos, construção e produção) se completam em sequência, ligados às cinco fases da carreira, até o agente entrar no ar.',
    'Roadmap AI Engineer: four study levels (base, concepts, build and production) complete in sequence, linked to the five career phases, until the agent goes live.',
  ],
  draw(k: Kit, { W, t, small, pt }) {
    const { P } = k, L = pt ? 0 : 1, Y1 = 78, Y2 = 164, bw = Math.min(64, W * .135), bh = 36, S = small ? 44 : 62;
    const { a, live } = ending(t, this.period), XM = W - 20 - S / 2, lx = [0, 1, 2, 3].map(i => 20 + bw / 2 + i * (XM - S / 2 - 16 - 20 - bw / 2) / 3.75);
    const px = [0, 1, 2, 3, 4].map(i => 27 + i * (XM - 27) / 4), x = mix(20, XM, seg(t, .4, 7)), done = t > 7 && live;
    k.rail([20 + bw, Y1], [XM - S / 2 - 5, Y1]); k.rail([px[0] + 12, Y2], [px[4] - 12, Y2]);
    lx.forEach((cx, i) => { const y = 121, p = px[PHASE_OF[i]] + (i === 1 ? -3 : i === 2 ? 3 : 0); k.rail([cx, Y1 + bh / 2 + 3], [cx, y + (i - 1.5) * 4], [p, y + (i - 1.5) * 4], [p, Y2 - 11]); });
    lx.forEach((cx, i) => {
      const f = clamp((x - (cx - bw / 2)) / bw) * a, l = cx - bw / 2, full = f > .98;
      k.rect(l - 3, Y1 - bh / 2 - 3, bw + 6, bh + 6, P.bg);
      k.hatch(l, Y1 - bh / 2, bw * f, bh, 5, 1.2 + i * .45, 1, P.ink);
      k.frame(l, Y1 - bh / 2, bw, bh, 1.75, full ? P.ink : P.idle);
      k.text(W < 400 ? `0${i + 1}` : LEVELS[i][L], cx, Y1 - bh / 2 - 9, P.ink, 'center', true);
    });
    px.forEach((cx, i) => {
      const lit = i === 4 ? done : i === 3 ? x > lx[3] + bw / 2 && live : PHASE_OF.some((p, j) => p === i && x > lx[j] + bw / 2) && live;
      k.rect(cx - 10, Y2 - 10, 20, 20, P.bg); if (lit) k.rect(cx - 7, Y2 - 7, 14, 14, P.ink); else k.frame(cx - 7, Y2 - 7, 14, 14, 1.75, P.idle);
      k.text(`F${i + 1}`, cx, Y2 + 22, P.mid, 'center');
    });
    k.model(XM, Y1, S, done, t > 6.8 && t < 8.6 ? t - 6.8 : null);
    if (t > 8.6) k.fade(a, () => k.packet(XM + S / 2 - 3, Y1 - S / 2, 'ok', .62));
    k.text(pt ? 'ESTUDO' : 'STUDY', 20, 20); k.text(pt ? 'CARREIRA' : 'CAREER', 20, 202);
    k.text(W < 400 ? (pt ? 'NO AR' : 'LIVE') : pt ? 'AGENTE NO AR' : 'AGENT LIVE', XM + S / 2, Y1 + S / 2 + 16, P.ink, 'right', true);
  },
};

export const RESEARCH_SCENES: Record<string, Scene> = { 'research:ufabc': buck, 'research:ufpa': inverter, 'roadmap-ai-engineer': roadmap };
