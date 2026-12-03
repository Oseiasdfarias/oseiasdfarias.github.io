import React, { useEffect, useRef } from 'react';
import { Language } from '../types';

// ─── Fluxograma animado de um agente, no estilo da rede neural do topo ──────────
// Mostra o fluxo real do Secure Agentic Supply Chain: a pergunta passa pelo guardrail
// (o CPF vira pseudônimo antes do modelo), o orquestrador chama uma ferramenta por MCP
// com escopo OAuth2, delega a um especialista por A2A (que põe em quarentena um trecho
// envenenado) e consulta a memória; tudo converge na resposta com fontes.
// Canvas 2D em tinta (cores do tema), partículas pelas conexões, pausa fora da tela e
// com a aba oculta; com "reduzir movimento" desenha um quadro parado com tudo aceso.

type NodeId = 'user' | 'guard' | 'orch' | 'mcp' | 'a2a' | 'mem' | 'quar' | 'out';
type Node = { id: NodeId; at: number; name: [string, string]; sub: [string, string]; neg?: boolean; big?: boolean };
type Edge = { a: NodeId; b: NodeId; at: number; neg?: boolean; tag?: [string, string] };

// at = instante (ms) em que o nó acende ou a partícula sai
const NODES: Node[] = [
  { id: 'user',  at: 0,    name: ['PERGUNTA', 'QUESTION'],          sub: ['com CPF do cliente', 'with a customer CPF'] },
  { id: 'guard', at: 900,  name: ['GUARDRAIL', 'GUARDRAIL'],        sub: ['dado pessoal → pseudônimo', 'personal data → pseudonym'] },
  { id: 'orch',  at: 1800, name: ['ORQUESTRADOR', 'ORCHESTRATOR'],  sub: ['planeja e delega', 'plans and delegates'], big: true },
  { id: 'mcp',   at: 2800, name: ['FERRAMENTA · MCP', 'TOOL · MCP'], sub: ['escopo OAuth2 por ferramenta', 'OAuth2 scope per tool'] },
  { id: 'a2a',   at: 3000, name: ['ESPECIALISTA · A2A', 'SPECIALIST · A2A'], sub: ['busca k-NN nos documentos', 'k-NN search over documents'] },
  { id: 'mem',   at: 3200, name: ['MEMÓRIA', 'MEMORY'],             sub: ['guarda só pseudônimos', 'stores pseudonyms only'] },
  { id: 'quar',  at: 4000, name: ['QUARENTENA', 'QUARANTINE'],      sub: ['injeção de prompt barrada', 'prompt injection blocked'], neg: true },
  { id: 'out',   at: 4700, name: ['RESPOSTA', 'ANSWER'],            sub: ['com fontes e trace de segurança', 'with sources and a security trace'], big: true },
];
const EDGES: Edge[] = [
  { a: 'user',  b: 'guard', at: 150,  tag: ['CPF 123.456.789-09', 'CPF 123.456.789-09'] },
  { a: 'guard', b: 'orch',  at: 1050, tag: ['PSN_7f3a', 'PSN_7f3a'] },
  { a: 'orch',  b: 'mcp',   at: 1950 },
  { a: 'orch',  b: 'a2a',   at: 2150 },
  { a: 'orch',  b: 'mem',   at: 2350 },
  { a: 'a2a',   b: 'quar',  at: 3150, neg: true },
  { a: 'mcp',   b: 'out',   at: 3850 },
  { a: 'a2a',   b: 'out',   at: 3950 },
  { a: 'mem',   b: 'out',   at: 4050 },
];
const TRAVEL_MS = 750;     // tempo de uma partícula numa conexão
const HOLD_MS = 3200;      // a resposta fica na tela
const FADE_MS = 900;
const CYCLE_MS = 4700 + 500 + HOLD_MS;

// Posições normalizadas: horizontal (telas largas) e vertical (celular)
const WIDE: Record<NodeId, [number, number]> = {
  user: [0.05, 0.5], guard: [0.2, 0.5], orch: [0.4, 0.5],
  mcp: [0.62, 0.18], a2a: [0.62, 0.5], mem: [0.62, 0.82],
  quar: [0.8, 0.82], out: [0.92, 0.5],
};
const TALL: Record<NodeId, [number, number]> = {
  user: [0.5, 0.05], guard: [0.5, 0.19], orch: [0.5, 0.36],
  mcp: [0.16, 0.56], a2a: [0.5, 0.56], mem: [0.84, 0.56],
  quar: [0.84, 0.74], out: [0.5, 0.9],
};

const ease = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(1 - t, 3));

export const AgentFlow: React.FC<{ dark: boolean; lang: Language }> = ({ dark, lang }) => {
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const pt = lang === 'pt';
  const L = pt ? 0 : 1;

  useEffect(() => {
    const canvas = cv.current!, host = wrap.current!;
    const ctx = canvas.getContext('2d')!;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = (host.closest('[data-theme-root]') as HTMLElement) ?? document.documentElement;
    const read = (n: string, f: string) => getComputedStyle(root).getPropertyValue(n).trim() || f;
    const POS = read('--accent', dark ? '#f5f4ef' : '#141413');
    const NEG = read('--c-sky', dark ? '#8b8a85' : '#87867f');
    const INK = read('--fg', dark ? '#f4f4f3' : '#111');
    const SOFT = read('--fg-soft', dark ? '#8a8a86' : '#6b6b66');
    const BG = read('--bg', dark ? '#050505' : '#f5f5f4');
    const MONO = "'JetBrains Mono', monospace";

    let Wd = 0, Hd = 0, tall = false;
    const pos: Record<string, { x: number; y: number }> = {};
    const layout = () => {
      tall = Wd < 620;
      const P = tall ? TALL : WIDE;
      for (const n of NODES) pos[n.id] = { x: P[n.id][0] * Wd, y: P[n.id][1] * Hd };
    };
    const resize = () => {
      const rc = host.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      Wd = rc.width; Hd = rc.height;
      canvas.width = Wd * dpr; canvas.height = Hd * dpr;
      canvas.style.width = `${Wd}px`; canvas.style.height = `${Hd}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      layout();
    };

    // Curva cúbica: horizontal nas telas largas, vertical no celular
    const ctrl = (a: { x: number; y: number }, b: { x: number; y: number }) => tall
      ? { c1: { x: a.x, y: a.y + (b.y - a.y) * 0.5 }, c2: { x: b.x, y: b.y - (b.y - a.y) * 0.5 } }
      : { c1: { x: a.x + (b.x - a.x) * 0.5, y: a.y }, c2: { x: b.x - (b.x - a.x) * 0.5, y: b.y } };
    const at = (a: { x: number; y: number }, b: { x: number; y: number }, t: number) => {
      const { c1, c2 } = ctrl(a, b), u = 1 - t;
      return {
        x: u * u * u * a.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * b.x,
        y: u * u * u * a.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * b.y,
      };
    };
    const curve = (a: { x: number; y: number }, b: { x: number; y: number }, g = 1) => {
      ctx.beginPath(); ctx.moveTo(a.x, a.y);
      if (g >= 1) { const { c1, c2 } = ctrl(a, b); ctx.bezierCurveTo(c1.x, c1.y, c2.x, c2.y, b.x, b.y); }
      else for (let s = 1; s <= 20; s++) { const q = at(a, b, (s / 20) * g); ctx.lineTo(q.x, q.y); }
      ctx.stroke();
    };

    // Nó no mesmo desenho dos neurônios do topo: halo, preenchimento pela ativação e contorno
    const node = (x: number, y: number, a: number, rad: number, neg: boolean) => {
      const C = neg ? NEG : POS;
      if (a > 0.05) {
        const R = rad * (dark ? 3.4 : 2.4);
        const g = ctx.createRadialGradient(x, y, 0, x, y, R);
        g.addColorStop(0, C); g.addColorStop(1, 'transparent');
        ctx.globalAlpha = a * (dark ? 0.4 : 0.16); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1; ctx.fillStyle = BG; ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 0.1 + a * 0.85; ctx.fillStyle = C; ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = (dark ? 0.45 : 0.6) + a * 0.4; ctx.strokeStyle = a > 0.35 ? C : INK; ctx.lineWidth = 1.1;
      if (neg) ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      if (neg && a > 0.3) {                                   // um × dentro do nó barrado
        const k = rad * 0.45; ctx.globalAlpha = a; ctx.strokeStyle = BG; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(x - k, y - k); ctx.lineTo(x + k, y + k); ctx.moveTo(x + k, y - k); ctx.lineTo(x - k, y + k); ctx.stroke();
      }
    };

    const draw = (age: number) => {
      const fade = 1 - ease((age - (CYCLE_MS - FADE_MS)) / FADE_MS);
      const kOn = (t0: number) => ease((age - t0) / 380) * fade;
      ctx.clearRect(0, 0, Wd, Hd);
      const base = Math.min(Wd, Hd);
      const rad = Math.max(5, Math.min(9, base / 40));
      const fsName = Math.max(9, Math.min(11.5, Wd / (tall ? 34 : 80)));
      const fsSub = Math.max(8, Math.min(10, Wd / (tall ? 40 : 96)));

      // Conexões: sombra fixa + traço que cresce quando a partícula passa
      for (const e of EDGES) {
        const a = pos[e.a], b = pos[e.b];
        ctx.strokeStyle = e.neg ? NEG : INK;
        ctx.globalAlpha = dark ? 0.16 : 0.18; ctx.lineWidth = 1;
        if (e.neg) ctx.setLineDash([4, 4]);
        curve(a, b);
        const g = ease((age - e.at) / TRAVEL_MS) * fade;
        if (g > 0) {
          ctx.strokeStyle = e.neg ? NEG : POS;
          ctx.globalAlpha = (dark ? 0.75 : 0.85) * fade; ctx.lineWidth = 1.6;
          curve(a, b, g);
        }
        ctx.setLineDash([]);
      }

      // Partículas: um pulso principal e dois rastros por conexão
      for (const e of EDGES) {
        const t = (age - e.at) / TRAVEL_MS;
        for (let k = 0; k < 3; k++) {
          const tk = t - k * 0.12;
          if (tk < 0 || tk > 1) continue;
          const q = at(pos[e.a], pos[e.b], tk);
          ctx.fillStyle = e.neg ? NEG : POS;
          const s = k === 0 ? 1 : 0.45 / k;
          ctx.globalAlpha = 0.28 * s * fade; ctx.beginPath(); ctx.arc(q.x, q.y, 5, 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = 0.95 * s * fade; ctx.beginPath(); ctx.arc(q.x, q.y, 1.9, 0, Math.PI * 2); ctx.fill();
        }
        // Rótulo do dado que viaja (CPF antes do guardrail, pseudônimo depois)
        if (e.tag && !tall) {
          const k = kOn(e.at) * (1 - ease((age - e.at - TRAVEL_MS - 1500) / 500));
          if (k > 0) {
            // Etiqueta sobre a própria linha, numa pílula com o fundo, para não encostar nas legendas
            const m = at(pos[e.a], pos[e.b], 0.5);
            ctx.font = `500 ${fsSub}px ${MONO}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            const tw = ctx.measureText(e.tag[L]).width + 12, th = fsSub + 8;
            ctx.globalAlpha = k; ctx.fillStyle = BG;
            ctx.beginPath(); ctx.roundRect(m.x - tw / 2, m.y - th / 2, tw, th, th / 2); ctx.fill();
            ctx.globalAlpha = k * 0.8; ctx.strokeStyle = e.a === 'user' ? SOFT : POS; ctx.lineWidth = 1; ctx.stroke();
            ctx.globalAlpha = k; ctx.fillStyle = e.a === 'user' ? SOFT : POS;
            ctx.fillText(e.tag[L], m.x, m.y + 0.5);
          }
        }
      }

      // Nós e rótulos
      for (const n of NODES) {
        const p = pos[n.id], a = kOn(n.at), r = n.big ? rad * 1.35 : rad;
        if (n.id === 'out' && a > 0) {                       // anel pulsando na resposta, como o dígito vencedor
          for (let k = 0; k < 2; k++) {
            const ph = (((age - n.at) + k * 550) % 1100) / 1100;
            ctx.globalAlpha = (1 - ph) * 0.6 * a; ctx.strokeStyle = POS; ctx.lineWidth = 1.3;
            ctx.beginPath(); ctx.arc(p.x, p.y, r + 3 + ph * 16, 0, Math.PI * 2); ctx.stroke();
          }
        }
        node(p.x, p.y, a, r, !!n.neg);

        const labelBelow = !tall || n.id === 'user' || n.id === 'out' || n.id === 'orch' || n.id === 'guard';
        const lx = labelBelow ? p.x : p.x;
        let ly = labelBelow ? p.y + r + fsName + 6 : p.y + r + fsName + 6;
        if (!tall && (n.id === 'mcp' || n.id === 'guard')) ly = p.y - r - fsSub - 12;   // acima do nó, para não encostar no vizinho
        ctx.textAlign = !tall && n.id === 'user' ? 'left' : !tall && n.id === 'out' ? 'right' : 'center';
        const tx = !tall && n.id === 'user' ? Math.max(4, lx - r) : !tall && n.id === 'out' ? Math.min(Wd - 4, lx + r) : lx;
        ctx.textBaseline = 'alphabetic';
        ctx.font = `600 ${fsName}px ${MONO}`;
        // halo na cor do fundo: a legenda continua legível quando passa sobre uma conexão
        ctx.strokeStyle = BG; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.globalAlpha = 0.9;
        ctx.strokeText(n.name[L], tx, ly);
        ctx.fillStyle = n.neg ? NEG : INK; ctx.globalAlpha = 0.45 + 0.55 * a;
        ctx.fillText(n.name[L], tx, ly);
        ctx.font = `400 ${fsSub}px ${MONO}`;
        ctx.fillStyle = SOFT; ctx.globalAlpha = 0.35 + 0.6 * a;
        if (!tall || n.id === 'orch' || n.id === 'out') {
          ctx.strokeStyle = BG; ctx.globalAlpha = 0.9; ctx.strokeText(n.sub[L], tx, ly + fsSub + 4);
          ctx.fillStyle = SOFT; ctx.globalAlpha = 0.35 + 0.6 * a; ctx.fillText(n.sub[L], tx, ly + fsSub + 4);
        }
      }
      ctx.globalAlpha = 1;
    };

    let raf = 0, running = false, t0 = 0;
    const loop = (now: number) => { draw((now - t0) % CYCLE_MS); raf = requestAnimationFrame(loop); };
    const start = () => { if (!running && !still) { running = true; t0 = performance.now(); raf = requestAnimationFrame(loop); } };
    const stop = () => { running = false; cancelAnimationFrame(raf); };
    const paintStill = () => draw(CYCLE_MS - FADE_MS - 400);

    resize();
    if (still) paintStill();
    const ro = new ResizeObserver(() => { resize(); if (still) paintStill(); });
    ro.observe(host);
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
    io.observe(host);
    const vis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', vis);
    return () => { stop(); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', vis); };
  }, [dark, L]);

  return (
    <div ref={wrap} role="img" className="agent-flow"
      aria-label={pt
        ? 'Fluxograma animado de um agente de IA: a pergunta com CPF passa pelo guardrail, que troca o dado pessoal por um pseudônimo; o orquestrador chama uma ferramenta por MCP com escopo OAuth2, delega a um especialista por A2A, que põe em quarentena um trecho com injeção de prompt, e consulta a memória, que guarda só pseudônimos; tudo converge na resposta com fontes e trace de segurança.'
        : 'Animated flowchart of an AI agent: the question with a CPF goes through the guardrail, which swaps personal data for a pseudonym; the orchestrator calls a tool over MCP with an OAuth2 scope, delegates to an A2A specialist that quarantines a chunk with a prompt injection, and checks memory, which stores only pseudonyms; everything converges into an answer with sources and a security trace.'}
      style={{ position: 'relative', width: '100%' }}>
      <canvas ref={cv} aria-hidden="true" style={{ display: 'block' }} />
    </div>
  );
};
