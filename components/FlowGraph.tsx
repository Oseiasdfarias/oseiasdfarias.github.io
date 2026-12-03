import React, { useEffect, useRef } from 'react';
import { Language } from '../types';

// ─── Motor dos fluxogramas animados (FIG.02 e cards de projeto) ─────────────────
// Canvas 2D em tinta (cores do tema): nós no desenho dos neurônios do topo (halo,
// preenchimento pela ativação, contorno), conexões em curva cúbica que crescem quando
// a partícula passa, partículas com dois rastros e etiquetas que viajam na linha.
// Pausa fora da tela e com a aba oculta; com "reduzir movimento" desenha um quadro
// parado com tudo aceso. O tema é lido do [data-theme-root] e acompanhado ao vivo.

type Txt = [string, string];                       // [pt, en]
export type FlowNode = {
  id: string;
  at: number;                                      // ms em que o nó acende
  name: Txt;
  short?: Txt;                                     // nome curto para telas estreitas (cards)
  sub?: Txt;
  neg?: boolean;                                   // caminho barrado (tracejado, cor neutra)
  big?: boolean;
  ring?: boolean;                                  // anel pulsando (resultado final)
  pos: [number, number];                           // posição normalizada nas telas largas
  posTall?: [number, number];                      // posição no celular (só na figura)
  above?: boolean;                                 // rótulo acima do nó (telas largas)
  side?: boolean;                                  // rótulo à direita do nó (pilhas de nós nos cards)
  subTall?: boolean;                               // mostra a legenda também no celular
};
export type FlowEdge = { a: string; b: string; at: number; neg?: boolean; tag?: Txt; tagMuted?: boolean };
export type FlowSpec = { nodes: FlowNode[]; edges: FlowEdge[]; aria: Txt; hold?: number };

const TRAVEL_MS = 750;
const FADE_MS = 900;
const ease = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(1 - t, 3));

export const FlowGraph: React.FC<{
  spec: FlowSpec; lang: Language; variant?: 'figure' | 'card'; className?: string; style?: React.CSSProperties;
}> = ({ spec, lang, variant = 'figure', className, style }) => {
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const L = lang === 'pt' ? 0 : 1;
  const card = variant === 'card';

  useEffect(() => {
    const canvas = cv.current!, host = wrap.current!;
    const ctx = canvas.getContext('2d')!;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = (host.closest('[data-theme-root]') as HTMLElement) ?? document.documentElement;
    const { nodes: NODES, edges: EDGES } = spec;
    const CYCLE_MS = Math.max(...NODES.map(n => n.at)) + 500 + (spec.hold ?? 3200);

    let dark = true, POS = '', NEG = '', INK = '', SOFT = '', BG = '';
    const readTheme = () => {
      dark = root.classList.contains('theme-dark') || (!root.classList.contains('theme-light') && document.documentElement.classList.contains('dark'));
      const cs = getComputedStyle(root);
      const read = (n: string, f: string) => cs.getPropertyValue(n).trim() || f;
      POS = read('--accent', dark ? '#f5f4ef' : '#141413');
      NEG = read('--c-sky', dark ? '#8b8a85' : '#87867f');
      INK = read('--fg', dark ? '#f4f4f3' : '#111');
      SOFT = read('--fg-soft', dark ? '#8a8a86' : '#6b6b66');
      BG = read(card ? '--panel' : '--bg', dark ? '#050505' : '#f5f5f4');
      if (card && /^rgba|transparent/.test(BG)) BG = read('--bg', dark ? '#050505' : '#f5f5f4');
    };
    const MONO = "'JetBrains Mono', monospace";

    let Wd = 0, Hd = 0, tall = false, narrow = false;
    const pos: Record<string, { x: number; y: number }> = {};
    const layout = () => {
      tall = !card && Wd < 620;
      narrow = card && Wd < 440;
      for (const n of NODES) {
        const P = tall && n.posTall ? n.posTall : n.pos;
        pos[n.id] = { x: P[0] * Wd, y: P[1] * Hd };
      }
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
    type P = { x: number; y: number };
    const ctrl = (a: P, b: P) => tall
      ? { c1: { x: a.x, y: a.y + (b.y - a.y) * 0.5 }, c2: { x: b.x, y: b.y - (b.y - a.y) * 0.5 } }
      : { c1: { x: a.x + (b.x - a.x) * 0.5, y: a.y }, c2: { x: b.x - (b.x - a.x) * 0.5, y: b.y } };
    const at = (a: P, b: P, t: number) => {
      const { c1, c2 } = ctrl(a, b), u = 1 - t;
      return {
        x: u * u * u * a.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * b.x,
        y: u * u * u * a.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * b.y,
      };
    };
    const curve = (a: P, b: P, g = 1) => {
      ctx.beginPath(); ctx.moveTo(a.x, a.y);
      if (g >= 1) { const { c1, c2 } = ctrl(a, b); ctx.bezierCurveTo(c1.x, c1.y, c2.x, c2.y, b.x, b.y); }
      else for (let s = 1; s <= 24; s++) { const q = at(a, b, (s / 24) * g); ctx.lineTo(q.x, q.y); }
      ctx.stroke();
    };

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

    const text = (s: string, x: number, y: number, fill: string, alpha: number) => {
      ctx.strokeStyle = BG; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.globalAlpha = 0.9;
      ctx.strokeText(s, x, y);
      ctx.fillStyle = fill; ctx.globalAlpha = alpha; ctx.fillText(s, x, y);
    };

    const draw = (age: number) => {
      const fade = 1 - ease((age - (CYCLE_MS - FADE_MS)) / FADE_MS);
      const kOn = (t0: number) => ease((age - t0) / 380) * fade;
      ctx.clearRect(0, 0, Wd, Hd);
      const base = Math.min(Wd, Hd);
      const rad = card ? Math.max(4, Math.min(6.5, Wd / 80)) : Math.max(5, Math.min(9, base / 40));
      const fsName = card ? (narrow ? 8.5 : 9.5) : Math.max(9, Math.min(11.5, Wd / (tall ? 34 : 80)));
      const fsSub = card ? 8.5 : Math.max(8, Math.min(10, Wd / (tall ? 40 : 96)));
      const showSub = !narrow;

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
          ctx.globalAlpha = (dark ? 0.75 : 0.85) * fade; ctx.lineWidth = card ? 1.4 : 1.6;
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
          ctx.globalAlpha = 0.28 * s * fade; ctx.beginPath(); ctx.arc(q.x, q.y, card ? 4 : 5, 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = 0.95 * s * fade; ctx.beginPath(); ctx.arc(q.x, q.y, card ? 1.7 : 1.9, 0, Math.PI * 2); ctx.fill();
        }
        // Etiqueta do dado que viaja, numa pílula sobre a própria linha
        if (e.tag && !tall && !narrow) {
          const k = kOn(e.at) * (1 - ease((age - e.at - TRAVEL_MS - 1500) / 500));
          if (k > 0) {
            const m = at(pos[e.a], pos[e.b], 0.5);
            ctx.font = `500 ${fsSub}px ${MONO}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            const tw = ctx.measureText(e.tag[L]).width + 12, th = fsSub + 8;
            const col = e.tagMuted ? SOFT : e.neg ? NEG : POS;
            ctx.globalAlpha = k; ctx.fillStyle = BG;
            ctx.beginPath(); ctx.roundRect(m.x - tw / 2, m.y - th / 2, tw, th, th / 2); ctx.fill();
            ctx.globalAlpha = k * 0.8; ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.stroke();
            ctx.globalAlpha = k; ctx.fillStyle = col;
            ctx.fillText(e.tag[L], m.x, m.y + 0.5);
          }
        }
      }

      // Nós e rótulos
      for (const n of NODES) {
        const p = pos[n.id], a = kOn(n.at), r = n.big ? rad * 1.35 : rad;
        if (n.ring && a > 0) {                                // anel pulsando no resultado
          for (let k = 0; k < 2; k++) {
            const ph = (((age - n.at) + k * 550) % 1100) / 1100;
            ctx.globalAlpha = (1 - ph) * 0.6 * a; ctx.strokeStyle = POS; ctx.lineWidth = 1.3;
            ctx.beginPath(); ctx.arc(p.x, p.y, r + 3 + ph * (card ? 11 : 16), 0, Math.PI * 2); ctx.stroke();
          }
        }
        node(p.x, p.y, a, r, !!n.neg);

        const name = narrow && n.short ? n.short[L] : n.name[L];
        if (!name) continue;
        const P = tall && n.posTall ? n.posTall : n.pos;
        const sub = n.sub && showSub && (!tall || n.subTall) ? n.sub[L] : '';
        const side = !tall && n.side;
        const left = side || (!tall && P[0] < 0.1), right = !side && !tall && P[0] > 0.9;
        ctx.textAlign = left ? 'left' : right ? 'right' : 'center';
        const tx = side ? p.x + r + 7 : left ? Math.max(4, p.x - r) : right ? Math.min(Wd - 4, p.x + r) : p.x;
        const above = !tall && n.above;
        const ly = side ? p.y + (sub ? -1 : fsName * 0.36)
          : above ? p.y - r - (sub ? fsSub + 12 : 7) : p.y + r + fsName + (card ? 4 : 6);
        ctx.textBaseline = 'alphabetic';
        ctx.font = `600 ${fsName}px ${MONO}`;
        text(name, tx, ly, n.neg ? NEG : INK, 0.45 + 0.55 * a);
        if (sub) {
          ctx.font = `400 ${fsSub}px ${MONO}`;
          text(sub, tx, ly + fsSub + (card ? 3 : 4), SOFT, 0.35 + 0.6 * a);
        }
      }
      ctx.globalAlpha = 1;
    };

    let raf = 0, running = false, t0 = 0;
    const loop = (now: number) => { draw((now - t0) % CYCLE_MS); raf = requestAnimationFrame(loop); };
    const start = () => { if (!running && !still) { running = true; t0 = performance.now(); raf = requestAnimationFrame(loop); } };
    const stop = () => { running = false; cancelAnimationFrame(raf); };
    const paintStill = () => draw(CYCLE_MS - FADE_MS - 400);

    readTheme(); resize();
    if (still) paintStill();
    const ro = new ResizeObserver(() => { resize(); if (still) paintStill(); });
    ro.observe(host);
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
    io.observe(host);
    const vis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', vis);
    // troca de tema sem recriar o componente
    const mo = new MutationObserver(() => { readTheme(); if (still || !running) paintStill(); });
    mo.observe(root, { attributes: true, attributeFilter: ['class', 'style'] });
    return () => { stop(); ro.disconnect(); io.disconnect(); mo.disconnect(); document.removeEventListener('visibilitychange', vis); };
  }, [spec, L, card]);

  return (
    <div ref={wrap} role="img" className={className} aria-label={spec.aria[L]}
      style={{ position: 'relative', width: '100%', ...style }}>
      <canvas ref={cv} aria-hidden="true" style={{ display: 'block' }} />
    </div>
  );
};
