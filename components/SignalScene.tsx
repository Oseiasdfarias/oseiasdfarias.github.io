import React, { useEffect, useRef } from 'react';
import { Language } from '../types';

// ─── Cena de sinal no mesmo desenho dos fluxos (FIG.02 e cards de projeto) ──────
// Um sinal é traçado da esquerda para a direita por uma partícula com brilho e rastro;
// os eventos (falha, detecção, correção, recuperação) são nós com halo sobre a curva,
// com rótulo em mono e, se houver, uma etiqueta em pílula. Canvas 2D nas cores do tema,
// pausa fora da tela, quadro parado com "reduzir movimento", tema acompanhado ao vivo.

type Txt = [string, string];
export type SignalEvent = {
  u: number;                       // posição no eixo (0..1)
  name: Txt; short?: Txt; sub?: Txt;
  neg?: boolean;                   // evento ruim (tracejado, cor neutra)
  ring?: boolean;                  // anel pulsando (recuperação)
  tag?: Txt;                       // pílula acima do nó
  below?: boolean;                 // rótulo embaixo da faixa do sinal
};
export type SignalSpec = {
  title: Txt;
  signal: (u: number) => number;   // valor em -1..1 (0 = referência)
  ref?: (u: number) => number;     // referência tracejada (padrão: linha em 0)
  band?: [number, number];         // trecho destacado
  events: SignalEvent[];
  aria: Txt;
};

const CYCLE_MS = 7600, DRAW_MS = 4600, FADE_MS = 800;
const ease = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(1 - t, 3));

export const SignalScene: React.FC<{ spec: SignalSpec; lang: Language; style?: React.CSSProperties }> = ({ spec, lang, style }) => {
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const L = lang === 'pt' ? 0 : 1;

  useEffect(() => {
    const canvas = cv.current!, host = wrap.current!;
    const ctx = canvas.getContext('2d')!;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = (host.closest('[data-theme-root]') as HTMLElement) ?? document.documentElement;
    const MONO = "'JetBrains Mono', monospace";

    let dark = true, POS = '', NEG = '', INK = '', SOFT = '', BG = '';
    const readTheme = () => {
      dark = root.classList.contains('theme-dark');
      const cs = getComputedStyle(root);
      const read = (n: string, f: string) => cs.getPropertyValue(n).trim() || f;
      POS = read('--accent', dark ? '#f5f4ef' : '#141413');
      NEG = read('--c-sky', dark ? '#8b8a85' : '#87867f');
      INK = read('--fg', dark ? '#f4f4f3' : '#111');
      SOFT = read('--fg-soft', dark ? '#8a8a86' : '#6b6b66');
      BG = read('--panel', '');
      if (!BG || /^rgba|transparent/.test(BG)) BG = read('--bg', dark ? '#050505' : '#f5f5f4');
    };

    let Wd = 0, Hd = 0;
    const resize = () => {
      const rc = host.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      Wd = rc.width; Hd = rc.height;
      canvas.width = Wd * dpr; canvas.height = Hd * dpr;
      canvas.style.width = `${Wd}px`; canvas.style.height = `${Hd}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const text = (s: string, x: number, y: number, fill: string, alpha: number) => {
      ctx.strokeStyle = BG; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.globalAlpha = 0.9; ctx.strokeText(s, x, y);
      ctx.fillStyle = fill; ctx.globalAlpha = alpha; ctx.fillText(s, x, y);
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
      ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    };

    const draw = (age: number) => {
      ctx.clearRect(0, 0, Wd, Hd);
      const narrow = Wd < 440;
      const fade = 1 - ease((age - (CYCLE_MS - FADE_MS)) / FADE_MS);
      const head = Math.min(1, age / DRAW_MS);                  // até onde o sinal já foi traçado
      const X0 = 8, X1 = Wd - 8;
      const top = 48, bot = Hd - 34, mid = (top + bot) / 2, amp = (bot - top) / 2;
      const X = (u: number) => X0 + (X1 - X0) * u;
      const Y = (v: number) => mid - v * amp;
      const fsName = narrow ? 8.5 : 9.5, fsSub = 8.5;

      // título
      ctx.font = `500 ${fsSub + 0.5}px ${MONO}`; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      text(spec.title[L], X0, 14, SOFT, 0.9);

      // trecho destacado
      if (spec.band) {
        const k = ease((head - spec.band[0]) / 0.04) * fade;
        if (k > 0) {
          const g = ctx.createLinearGradient(0, top, 0, bot);
          g.addColorStop(0, 'transparent'); g.addColorStop(0.5, NEG); g.addColorStop(1, 'transparent');
          ctx.globalAlpha = 0.12 * k; ctx.fillStyle = g;
          ctx.fillRect(X(spec.band[0]), top - 6, X(spec.band[1]) - X(spec.band[0]), bot - top + 12);
        }
      }

      // referência tracejada (sombra fixa)
      const N = Math.max(120, Math.round(Wd));
      ctx.strokeStyle = INK; ctx.globalAlpha = dark ? 0.2 : 0.22; ctx.lineWidth = 1; ctx.setLineDash([3, 4]);
      ctx.beginPath();
      for (let i = 0; i <= N; i++) { const u = i / N; const v = spec.ref ? spec.ref(u) : 0; i ? ctx.lineTo(X(u), Y(v)) : ctx.moveTo(X(u), Y(v)); }
      ctx.stroke(); ctx.setLineDash([]);

      // sinal traçado até a cabeça
      ctx.strokeStyle = POS; ctx.lineWidth = 1.5; ctx.lineJoin = 'round'; ctx.globalAlpha = (dark ? 0.8 : 0.9) * fade;
      ctx.beginPath();
      const n = Math.round(N * head);
      for (let i = 0; i <= n; i++) { const u = i / N; const y = Y(spec.signal(u)); i ? ctx.lineTo(X(u), y) : ctx.moveTo(X(u), y); }
      ctx.stroke();

      // cabeça: partícula com brilho e dois rastros, como nos fluxos
      if (head < 1) {
        for (let k = 0; k < 3; k++) {
          const u = head - k * 0.012; if (u < 0) continue;
          const s = k === 0 ? 1 : 0.45 / k, x = X(u), y = Y(spec.signal(u));
          ctx.fillStyle = POS;
          ctx.globalAlpha = 0.28 * s; ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = 0.95 * s; ctx.beginPath(); ctx.arc(x, y, 1.9, 0, Math.PI * 2); ctx.fill();
        }
      }

      // eventos
      const rad = narrow ? 4 : 5;
      spec.events.forEach(e => {
        const a = ease((head - e.u) / 0.05) * fade;
        const x = X(e.u), y = Y(spec.signal(e.u));
        if (e.ring && a > 0) {
          for (let k = 0; k < 2; k++) {
            const ph = (((age - e.u * DRAW_MS) + k * 550) % 1100) / 1100;
            ctx.globalAlpha = (1 - ph) * 0.6 * a; ctx.strokeStyle = POS; ctx.lineWidth = 1.3;
            ctx.beginPath(); ctx.arc(x, y, rad + 3 + ph * 11, 0, Math.PI * 2); ctx.stroke();
          }
        }
        // guia vertical até o rótulo
        ctx.strokeStyle = e.neg ? NEG : INK; ctx.globalAlpha = 0.25 * (0.3 + 0.7 * a); ctx.lineWidth = 1; ctx.setLineDash([2, 3]);
        const ly = e.below ? bot + 14 : top - 16;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, e.below ? ly - fsName : top); ctx.stroke(); ctx.setLineDash([]);
        node(x, y, a, rad, !!e.neg);

        const right = x > Wd - 70, left = x < 70;
        ctx.textAlign = right ? 'right' : left ? 'left' : 'center';
        const tx = right ? Math.min(Wd - 4, x + 30) : left ? Math.max(4, x - 30) : x;
        ctx.font = `600 ${fsName}px ${MONO}`;
        const name = narrow && e.short ? e.short[L] : e.name[L];
        text(name, tx, e.below ? ly : ly, e.neg ? NEG : INK, 0.45 + 0.55 * a);
        if (e.sub && !narrow) {
          ctx.font = `400 ${fsSub}px ${MONO}`;
          text(e.sub[L], tx, ly + fsSub + 3, SOFT, 0.35 + 0.6 * a);
        }
        // pílula (ex.: receita do LLM) logo ao lado do nó
        if (e.tag && !narrow && a > 0) {
          ctx.font = `500 ${fsSub}px ${MONO}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          const tw = ctx.measureText(e.tag[L]).width + 12, th = fsSub + 8;
          const px = x + tw / 2 + rad + 8, py = y;
          ctx.globalAlpha = a; ctx.fillStyle = BG;
          ctx.beginPath(); ctx.roundRect(px - tw / 2, py - th / 2, tw, th, th / 2); ctx.fill();
          ctx.globalAlpha = a * 0.8; ctx.strokeStyle = POS; ctx.lineWidth = 1; ctx.stroke();
          ctx.globalAlpha = a; ctx.fillStyle = POS; ctx.fillText(e.tag[L], px, py + 0.5);
          ctx.textBaseline = 'alphabetic';
        }
      });
      ctx.globalAlpha = 1;
    };

    let raf = 0, running = false, t0 = 0;
    const loop = (now: number) => { draw((now - t0) % CYCLE_MS); raf = requestAnimationFrame(loop); };
    const start = () => { if (!running && !still) { running = true; t0 = performance.now(); raf = requestAnimationFrame(loop); } };
    const stop = () => { running = false; cancelAnimationFrame(raf); };
    const paintStill = () => draw(CYCLE_MS - FADE_MS - 300);

    readTheme(); resize();
    if (still) paintStill();
    const ro = new ResizeObserver(() => { resize(); if (still || !running) paintStill(); });
    ro.observe(host);
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
    io.observe(host);
    const vis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', vis);
    const mo = new MutationObserver(() => { readTheme(); if (still || !running) paintStill(); });
    mo.observe(root, { attributes: true, attributeFilter: ['class', 'style'] });
    return () => { stop(); ro.disconnect(); io.disconnect(); mo.disconnect(); document.removeEventListener('visibilitychange', vis); };
  }, [spec, L]);

  return (
    <div ref={wrap} role="img" aria-label={spec.aria[L]} style={{ position: 'relative', width: '100%', ...style }}>
      <canvas ref={cv} aria-hidden="true" style={{ display: 'block' }} />
    </div>
  );
};
